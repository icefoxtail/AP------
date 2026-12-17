import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import delivery from '../archive/archive-data-delivery.js';
import { planPublicData, digest } from '../tools/lib/archive-public-data.mjs';
import { expectedObjects, verifyPublicObject, confirmCoverage, prepare, verify } from '../tools/ci/archive-public-data-transfer.mjs';
import { collectProof, planKeys, verificationKeys, approvedFiles } from '../tools/ci/archive-release/transfer-proof.mjs';

const entry = (path, body) => ({ path: 'archive/exams/' + path + '.js', bytes: body.length, content: Buffer.from(body) });
const docs = [entry('a', 'A'),entry('b', 'B')];
const receipt = manifest => ({ schemaVersion: 'ARCHIVE_PAGES_RELEASE_V1', registeredMainSHA: '1'.repeat(40),
  packageDigest: digest('a'), externalDependencyDigest: digest('b'), validatorDigest: digest('c'),
  archiveValidationDigest: digest('d'), totalBytes: 20, fileCount: 1,
  releaseGate: 'RELEASE_GATE_PASS', publicDataManifest: manifest });
function transfer(plan) {
  return expectedObjects({ publicData: { ...plan, objects: [...plan.objects.values()], objectCount: plan.objects.size } });
}
async function probe(previous, fault, partial = true) {
  const fail = () => { throw new DOMException('timeout', 'TimeoutError'); };
  return collectProof({
    readReceipt: () => fault === 'receipt' ? fail() : receipt(previous.manifest),
    getBytes: key => key === fault ? fail() : previous.objects.get(key).source.content,
    partial,
  });
}

test('transfer isolates one timeout with complete coverage and preserves the strict full-inventory option', async () => {
  const source = await planPublicData(docs), pub = transfer(source);
  const manifest = delivery.manifestKey(source.manifest);
  const bucket = [...source.objects.keys()].find(k => k.startsWith('lookups/'));
  assert.equal(source.objects.size, 5);
  for (const [fault, stage, count] of [[null,null,1],['receipt','receipt',5],[manifest,'manifest',5],[bucket,'lookup',3]]) {
    const { proof, failures } = await probe(source, fault);
    assert.equal(failures[0]?.stage ?? null, stage);
    const plan = { proof, keys: planKeys(pub, proof), manifest: source.manifest };
    const checks = verificationKeys(pub, plan, source.manifest);
    assert.equal(checks.length, count);
    assert.ok(checks.includes(manifest));
    if (stage === 'lookup') {
      assert.ok(checks.includes(bucket));
      assert.throws(() => approvedFiles(proof, receipt(source.manifest)), /INCOMPLETE_INVENTORY/);
    }
    if (plan.keys.length) {
      for (const keys of [plan.keys.slice(1),[...plan.keys,plan.keys[0]],['unknown',...plan.keys.slice(1)]])
        assert.throws(() => verificationKeys(pub, { ...plan, keys }, source.manifest), /INCOMPLETE_COVERAGE/);
    }
  }
  assert.equal((await probe(source, bucket, false)).proof, null);
});

test('changed bytes, duplicate object addresses and missing or tampered previous proof', async () => {
  const old = await planPublicData(docs);
  const next = await planPublicData([docs[0],entry('b','C'),entry('c','A')]);
  const pub = transfer(next);
  const { proof } = await probe(old);
  const plan = { proof, manifest: next.manifest, keys: planKeys(pub, proof) };
  const checks = verificationKeys(pub, plan, old.manifest);
  assert.deepEqual(await confirmCoverage(pub, plan, proof, () => receipt(old.manifest)), checks);
  assert.equal((await confirmCoverage(pub,plan,proof,()=>receipt(next.manifest))).length,pub.objects.size);
  assert.equal((await confirmCoverage(pub,plan,proof,()=>{throw Error('unavailable');})).length,pub.objects.size);
  assert.ok(checks.includes(delivery.objectKey('archive/exams/b.js',digest('C'))));
  assert.ok(!checks.includes(delivery.objectKey('archive/exams/a.js',digest('A'))));
  assert.throws(() => verificationKeys(pub,plan,next.manifest), /UNBOUND/);
  assert.throws(() => verificationKeys(pub,{ ...plan, proof: null },old.manifest), /INCOMPLETE/);
  proof.buckets[Object.keys(proof.buckets)[0]] = Buffer.from('{}').toString('base64');
  assert.throws(() => verificationKeys(pub,plan,old.manifest), /DIGEST/);
});

test('real transfer verifier rejects origin, MIME, HTTP, byte length and digest faults', async () => {
  const origin = 'https://example.test';
  const source = await planPublicData(docs);
  const entry = [...source.objects.values()][0];
  const verify = ({ cors = origin, mime = entry.type, body = 'A', status = 200 } = {}) =>
    verifyPublicObject(entry, origin, async (url, options) => {
      assert.equal(url, delivery.R2_BASE + entry.key);
      assert.equal(options.headers.Origin, origin);
      return new Response(body, { status, headers: { 'access-control-allow-origin': cors, 'content-type': mime } });
    });
  await verify();
  for (const fault of [{cors:'https://other.test'},{mime:'text/plain'},{status:404},{body:'X'},{body:'AX'}])
    await assert.rejects(verify(fault));
});

// Run both production phases against a local fixture. Count HTTP calls, not
// just the copy list: a repeated lookup or a hidden full sweep costs reads.
function transferFixture(t, source) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r2-transfer-'));
  const prior = process.env.GITHUB_REPOSITORY;
  process.env.GITHUB_REPOSITORY = 'owner/repo';
  t.after(() => {
    if (prior === undefined) delete process.env.GITHUB_REPOSITORY;
    else process.env.GITHUB_REPOSITORY = prior;
    fs.rmSync(dir, { recursive: true, force: true });
  });
  const report = { publicData: { ...source, objectCount: source.objects.size, objects: [...source.objects.values()] } };
  const transfer = path.join(dir, 'plan.json'), list = path.join(dir, 'list'), evidence = path.join(dir, 'evidence');
  const calls = { reads: [], checks: [], receipts: 0 };
  const mock = { fail: () => false };
  const delay = async () => {};
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    if (!url.startsWith(delivery.R2_BASE)) {
      calls.receipts++;
      if (mock.fail('receipt', calls.receipts)) throw new DOMException('late', 'TimeoutError');
      return Response.json(receipt(source.manifest));
    }
    const key = url.slice(delivery.R2_BASE.length);
    const direct = Boolean(options.headers?.Origin);
    (direct ? calls.checks : calls.reads).push(key);
    const fault = mock.fail(key, calls.reads.length, direct);
    if (fault === 429) return new Response(null, { status: 429 });
    if (fault) throw new DOMException('late', 'TimeoutError');
    const obj = source.objects.get(key);
    return new Response(obj.source.content, { headers: {
      'Content-Type': obj.type, 'Access-Control-Allow-Origin': 'https://owner.github.io'
    } });
  });
  return { calls, mock, evidence,
    prepare: async () => {
      await prepare(report, transfer, list, { delay });
      return fs.readFileSync(list, 'utf8').split('\0').filter(Boolean);
    },
    verify: () => verify(report, transfer, evidence, { delay }) };
}

test('production transfer retries just the late lookup, then verifies only the uncovered partition plus the root', async t => {
  const source = await planPublicData(docs);
  const { calls, mock, prepare, verify, evidence } = transferFixture(t, source);
  const [bad, healthy] = [...source.objects.keys()].filter(k => k.startsWith('lookups/'));
  const root = delivery.manifestKey(source.manifest);
  mock.fail = (key, n, direct) => !direct && key === bad;
  const copy = await prepare();
  assert.equal(copy.length, 2);
  assert.ok(copy.includes(bad));
  assert.equal(calls.reads.filter(k => k === bad).length, 2);
  assert.equal(calls.reads.filter(k => k === healthy).length, 1);
  await verify();
  assert.deepEqual(new Set(calls.checks), new Set([...copy, root]));
  assert.equal(calls.checks.length, 3);
  assert.match(fs.readFileSync(evidence, 'utf8'), /public_data_manifest=/);
});

test('a recovered lookup and a changed receipt retry do not expand into an object sweep', async t => {
  const source = await planPublicData(docs);
  const { calls, mock, prepare, verify } = transferFixture(t, source);
  const bucket = [...source.objects.keys()].find(k => k.startsWith('lookups/'));
  let once = true;
  mock.fail = (key, number) => {
    if (key === bucket && once) { once = false; return true; }
    return key === 'receipt' && number === 2;
  };
  assert.deepEqual(await prepare(), []);
  await verify();
  assert.equal(calls.receipts, 3);
  assert.equal(calls.reads.length, 4);
  assert.deepEqual(calls.checks, [delivery.manifestKey(source.manifest)]);
});

test('a service outage, rate limit or failed trust recheck cannot create a bulk copy or a passing receipt', async t => {
  const source = await planPublicData(docs);
  const { calls, mock, prepare, verify, evidence } = transferFixture(t, source);
  for (const stage of ['receipt', 'manifests/', 'lookups/']) {
    mock.fail = key => key.startsWith(stage);
    await assert.rejects(prepare(), /R2_REUSE_UNAVAILABLE/);
  }
  mock.fail = key => key.startsWith('lookups/') && 429;
  await assert.rejects(prepare(), /R2_REUSE_UNAVAILABLE/);
  mock.fail = () => false;
  assert.deepEqual(await prepare(), []);
  mock.fail = key => key === 'receipt';
  await assert.rejects(verify(), /R2_REUSE_UNAVAILABLE/);
  assert.equal(calls.checks.length, 0);
  assert.equal(fs.existsSync(evidence), false);
});
