import fs from 'node:fs';
import { createRequire } from 'node:module';
import { digest } from '../lib/archive-public-data.mjs';
import { pathToFileURL } from 'node:url';
import { collectProof, planKeys, verificationKeys } from './archive-release/transfer-proof.mjs';
import { readLiveReceipt, receiptUrl, validateReleaseIdentity } from './archive-pages-live-inputs.mjs';

const data = createRequire(import.meta.url)('../../archive/archive-data-delivery.js');
const sha = /^[a-f0-9]{64}$/;

function read(path) {
  return JSON.parse(fs.readFileSync(path, 'utf8'));
}

async function obtain(key) {
  const response = await fetch(data.R2_BASE + key, { redirect: 'error', signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw Object.assign(new Error('Archive object HTTP ' + response.status + ': ' + key), { status: response.status });
  return Buffer.from(await response.arrayBuffer());
}

async function inParallel(items, work, count = 24) {
  let cursor = 0, failure;
  const workers = Array.from({ length: Math.min(items.length, count) }, async () => {
    while (!failure && cursor < items.length) {
      const index = cursor++;
      try { await work(items[index]); }
      catch (error) { failure ??= error; }
    }
  });
  await Promise.all(workers);
  if (failure) throw failure;
}

export function expectedObjects(report) {
  const publication = report.publicData;
  if (!publication) return null;
  if (!sha.test(publication.manifest) ||
      publication.objectCount !== publication.objects.length ||
      !publication.objects.some(({ key }) => key === data.manifestKey(publication.manifest))) throw new Error('Invalid archive data report');
  const objects = new Map();
  for (const entry of publication.objects) {
    const key = /^(objects|lookups|manifests)\/([a-f0-9]{64})\.([a-z0-9]+)$/.exec(entry.key);
    if (!key || key[2] !== entry.sha256 || !Number.isSafeInteger(entry.bytes) || entry.bytes < 0 || objects.has(entry.key))
      throw new Error('Invalid or duplicate archive object: ' + entry.key);
    objects.set(entry.key, entry);
  }
  return { manifest: publication.manifest, objects };
}

const transient = error => error?.name === 'TimeoutError' || error?.name === 'AbortError' ||
  error instanceof TypeError || error?.status === 408 || error?.status === 429 || error?.status >= 500;

// Retry only a failed read. A throttled origin must not get a second wave of requests.
async function readWithRetry(readOnce, onRetry, delay) {
  try { return await readOnce(); }
  catch (error) {
    if (!transient(error) || error.status === 429) throw error;
    onRetry();
    await delay(1000);
    return readOnce();
  }
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export async function prepare(report, transferFile, fileList, { delay = sleep } = {}) {
  const publication = expectedObjects(report);
  if (!publication) return;
  const url = receiptUrl({ repo: process.env.GITHUB_REPOSITORY });
  const reads = { manifest: 0, lookup: 0, retries: 0, receiptRetries: 0 };
  let throttled = false, unavailable = false;
  const { proof, failures } = await collectProof({
    partial: true,
    readReceipt: () => readWithRetry(() => readLiveReceipt(url), () => reads.receiptRetries++, delay)
      .catch(error => { unavailable = transient(error); throw error; }),
    getBytes: async key => {
      const stage = key.startsWith('lookups/') ? 'lookup' : 'manifest';
      try {
        return await readWithRetry(() => {
          if (throttled) throw Error('R2_THROTTLED');
          reads[stage]++;
          return obtain(key);
        }, () => reads.retries++, delay);
      } catch (error) {
        if (error.status === 429) throttled = true;
        if (transient(error)) unavailable = true;
        throw error;
      }
    },
  });
  console.log('Archive R2 proof GETs: ' + JSON.stringify(reads));
  for (const failure of failures) console.warn('Archive reuse fallback: ' + JSON.stringify(failure));
  // No success evidence on an outage. A later normal Pages run will retry,
  // without sending the entire inventory to rclone during the incident.
  if (throttled || (unavailable && (!proof || !Object.keys(proof.buckets).length)))
    throw Error('R2_REUSE_UNAVAILABLE: retry the release when the service recovers');
  const keys = planKeys(publication, proof);
  // Kept separately from the transport file passed to the uploader.
  fs.writeFileSync(transferFile + '.proof', JSON.stringify({ manifest: publication.manifest, proof }));
  fs.writeFileSync(transferFile, JSON.stringify({ manifest: publication.manifest, keys }) + '\n');
  fs.writeFileSync(fileList, keys.join('\0') + (keys.length ? '\0' : ''));
  console.log('Archive R2 upload plan: ' + keys.length + ' objects, ' +
    (publication.objects.size - keys.length) + ' reused from the verified live release.');
}

export async function verifyPublicObject(entry, origin, fetcher = fetch) {
  const response = await fetcher(data.R2_BASE + entry.key, {
    redirect: 'error', signal: AbortSignal.timeout(30000), headers: { Origin: origin },
  });
  if (!response.ok) throw Object.assign(new Error('HTTP ' + response.status + ': ' + entry.key), { status: response.status });
  const cors = response.headers.get('access-control-allow-origin');
  if (cors !== origin && cors !== '*') throw new Error('The Pages origin cannot read ' + entry.key);
  const type = String(response.headers.get('content-type') || '').split(';')[0].toLowerCase();
  const expected = entry.type.split(';')[0];
  if (type !== expected && !(expected === 'text/javascript' && type === 'application/javascript'))
    throw new Error('Unexpected MIME ' + type + ' for ' + entry.key);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length !== entry.bytes || digest(bytes) !== entry.sha256) throw new Error('Content mismatch: ' + entry.key);
}

export async function verify(report, transferFile, evidence, { delay = sleep } = {}) {
  const publication = expectedObjects(report);
  if (!publication) return;
  const plan = read(transferFile);
  const evidenceFile = read(transferFile + '.proof');
  if (evidenceFile.manifest !== publication.manifest) throw Error('R2_WRONG_EVIDENCE');
  const url = receiptUrl({ repo: process.env.GITHUB_REPOSITORY });
  const keys = await confirmCoverage(publication, plan, evidenceFile.proof, () =>
    readWithRetry(() => readLiveReceipt(url), () => console.warn('Retrying the Pages receipt only'), delay));
  const origin = new URL(url).origin;
  let requests = 0, retries = 0;
  await inParallel(keys, async key => {
    for (let attempt = 1; ; attempt++) {
      try {
        requests++;
        await verifyPublicObject(publication.objects.get(key), origin);
        return;
      } catch (error) {
        if (attempt === 3 || error.status === 429) throw error;
        retries++;
        await delay(attempt * 1000);
      }
    }
  }).finally(() => console.log('Archive R2 verification GETs: ' + JSON.stringify({ requests, retries,
    plannedDirect: keys.length, reused: publication.objects.size - keys.length })));
  fs.appendFileSync(evidence, 'public_data_manifest=' + publication.manifest + '\n');
  console.log('Verified ' + keys.length + ' public archive R2 objects with the Pages origin. The manifest matches the package.');
}

export async function confirmCoverage(publication, plan, proof, readCurrent) {
  const keys = verificationKeys(publication, { ...plan, proof }, proof?.manifest);
  if (!proof) return keys;
  // An uploaded plan and its local proof must never authorize their own trust anchor.
  // If the live receipt changed or became unreadable, check all bytes directly.
  try {
    const receipt = await readCurrent();
    if (validateReleaseIdentity(receipt, { requireGate: true }) && receipt.publicDataManifest === proof.manifest) return keys;
  } catch (error) {
    if (transient(error)) throw Error('R2_REUSE_UNAVAILABLE: live receipt recheck failed', { cause: error });
    console.warn('Archive receipt recheck failed:', error.message);
  }
  console.warn('Archive reuse anchor unavailable, verifying every candidate object');
  return [...publication.objects.keys()];
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command, reportPath, transferFile, output] = process.argv.slice(2);
  if (command === 'prepare') await prepare(read(reportPath), transferFile, output);
  else if (command === 'verify') await verify(read(reportPath), transferFile, output);
  else throw new Error('Usage: archive-public-data-transfer.mjs prepare|verify REPORT TRANSFER OUTPUT');
}
