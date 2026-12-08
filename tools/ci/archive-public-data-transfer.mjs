import fs from 'node:fs';
import { createRequire } from 'node:module';
import { digest } from '../lib/archive-public-data.mjs';
import { readLiveReceipt, receiptUrl, validateReleaseIdentity } from './archive-pages-live-inputs.mjs';

const data = createRequire(import.meta.url)('../../archive/archive-data-delivery.js');
const sha = /^[a-f0-9]{64}$/;

function read(path) {
  return JSON.parse(fs.readFileSync(path, 'utf8'));
}

async function obtain(key, expected) {
  const response = await fetch(data.R2_BASE + key, { redirect: 'error', signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error('Archive object HTTP ' + response.status + ': ' + key);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (digest(bytes) !== expected) throw new Error('Archive object digest mismatch: ' + key);
  return JSON.parse(bytes);
}

async function inParallel(items, work, count = 24) {
  let cursor = 0;
  const workers = Array.from({ length: Math.min(items.length, count) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      await work(items[index]);
    }
  });
  await Promise.all(workers);
}

async function verifiedKeysOfLiveRelease() {
  const url = receiptUrl({ repo: process.env.GITHUB_REPOSITORY });
  try {
    const live = await readLiveReceipt(url);
    if (!validateReleaseIdentity(live, { requireGate: true }) || !live.publicDataManifest) return new Set();
    const manifest = data.manifestKey(live.publicDataManifest);
    const index = await obtain(manifest, live.publicDataManifest);
    if (index.schemaVersion !== data.SCHEMA || index.lookups.length !== 256) throw new Error('Invalid public index');
    const keys = new Set([manifest]);
    await inParallel(index.lookups.filter(Boolean), async hash => {
      const key = data.bucketKey(hash);
      const lookup = await obtain(key, hash);
      if (lookup.schemaVersion !== data.SCHEMA) throw new Error('Invalid public archive path lookup');
      keys.add(key);
      for (const [path, [id]] of Object.entries(lookup.files)) keys.add(data.objectKey(path, id));
    });
    return keys;
  } catch (error) {
    console.warn('Previous archive objects could not be proven; this run checks its full public file set: ' + error.message);
    return new Set();
  }
}

function expectedObjects(report) {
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

async function prepare(report, transferFile, fileList) {
  const publication = expectedObjects(report);
  if (!publication) return;
  const known = await verifiedKeysOfLiveRelease();
  const keys = [...publication.objects.keys()].filter(key => !known.has(key));
  fs.writeFileSync(transferFile, JSON.stringify({ manifest: publication.manifest, keys }) + '\n');
  fs.writeFileSync(fileList, keys.join('\0') + (keys.length ? '\0' : ''));
  console.log('Archive R2 upload plan: ' + keys.length + ' objects, ' +
    (publication.objects.size - keys.length) + ' reused from the verified live release.');
}

async function verifyPublicObject(entry, origin) {
  const response = await fetch(data.R2_BASE + entry.key, {
    redirect: 'error', signal: AbortSignal.timeout(30000), headers: { Origin: origin },
  });
  if (!response.ok) throw new Error('HTTP ' + response.status + ': ' + entry.key);
  const cors = response.headers.get('access-control-allow-origin');
  if (cors !== origin && cors !== '*') throw new Error('The Pages origin cannot read ' + entry.key);
  const type = String(response.headers.get('content-type') || '').split(';')[0].toLowerCase();
  const expected = entry.type.split(';')[0];
  if (type !== expected && !(expected === 'text/javascript' && type === 'application/javascript'))
    throw new Error('Unexpected MIME ' + type + ' for ' + entry.key);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length !== entry.bytes || digest(bytes) !== entry.sha256) throw new Error('Content mismatch: ' + entry.key);
}

async function verify(report, transferFile, evidence) {
  const publication = expectedObjects(report);
  if (!publication) return;
  const plan = read(transferFile);
  if (plan.manifest !== publication.manifest || !Array.isArray(plan.keys) || new Set(plan.keys).size !== plan.keys.length ||
      plan.keys.some(key => !publication.objects.has(key))) throw new Error('Archive upload plan does not match the staged publication');
  const origin = new URL(receiptUrl({ repo: process.env.GITHUB_REPOSITORY })).origin;
  const keys = [...new Set([...plan.keys, data.manifestKey(plan.manifest)])];
  await inParallel(keys, async key => {
    for (let attempt = 1; ; attempt++) {
      try {
        await verifyPublicObject(publication.objects.get(key), origin);
        return;
      } catch (error) {
        if (attempt === 3) throw error;
        await new Promise(resolve => setTimeout(resolve, attempt * 1000));
      }
    }
  });
  fs.appendFileSync(evidence, 'public_data_manifest=' + publication.manifest + '\n');
  console.log('Verified ' + keys.length + ' public archive R2 objects with the Pages origin. The manifest matches the package.');
}

const [command, reportPath, transferFile, output] = process.argv.slice(2);
if (command === 'prepare') await prepare(read(reportPath), transferFile, output);
else if (command === 'verify') await verify(read(reportPath), transferFile, output);
else throw new Error('Usage: archive-public-data-transfer.mjs prepare|verify REPORT TRANSFER OUTPUT');
