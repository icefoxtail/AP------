import test from 'node:test';
import assert from 'node:assert/strict';
import delivery from '../archive/archive-data-delivery.js';
import { planPublicData, digest } from '../tools/lib/archive-public-data.mjs';
import { expectedObjects, verifyPublicObject, confirmCoverage } from '../tools/ci/archive-public-data-transfer.mjs';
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

test('verified v1 transfer keeps its original fallback; shadow isolates one timeout with complete coverage', async () => {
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
