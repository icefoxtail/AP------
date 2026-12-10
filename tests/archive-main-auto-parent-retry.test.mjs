import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { CANONICAL_PARENT_MASTER, CANONICAL_PARENT_RETRY_INDEX, canonicalParentRetryHash,
  canonicalParentRetryRequests, inspectCanonicalParentRetry, loadCanonicalParentRetry, canonicalParentRetryTargets,
  resolveCanonicalParentRetry } from '../archive/tools/meta-foundation/canonical-parent-retry.mjs';
import { planQuestion, sourceFingerprint, contentFingerprint } from '../archive/tools/meta-foundation/auto-register-merged-source.mjs';

const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const blob = value => crypto.createHash('sha1').update(`blob ${Buffer.byteLength(value)}\0`).update(value).digest('hex');
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'main-auto-parent-retry-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const write = (relative, value) => {
    const raw = typeof value === 'string' || Buffer.isBuffer(value) ? value : JSON.stringify(value) + '\n';
    fs.mkdirSync(path.dirname(path.join(root, relative)), { recursive: true });
    fs.writeFileSync(path.join(root, relative), raw); return { path: relative, sha256: sha(raw) };
  };
  const source = 'original/middle/m1/2final/24_parent_fixture.js', uid = 'qid_v1_' + sha(source + '#1');
  const question = { id: 1, questionUid: uid, content: 'Invented fixture question', primaryMethod: 'fixture', decisiveStep: 'fixture',
    standardCourse: '중1 수학', standardUnitKey: 'M1-06', subUnitKey: 'M1-06-TEST', problemTypeKey: 'PT_TEST', templateKey: 'TPL_TEST',
    crossConceptKeys: [], conditionKeys: [], integrationPattern: 'SINGLE', difficultyBucket: 2,
    difficultyConfidence: 'high', difficultyBoundaryFlag: 'NONE', legacyLevelCompatibility: 'NORMAL' };
  const previous = structuredClone(question), bytes = Buffer.from('window.questionBank=' + JSON.stringify([question]) + ';\n');
  write('archive/exams/' + source, bytes);
  const identity = { questionUid: uid, sourceArchiveFile: source, sourceOrdinal: 1, sourceQuestionNo: 1,
    status: 'VERIFIED', sourceFingerprint: sourceFingerprint(question) };
  const current = { ...identity, ...question, sourceFingerprint: sourceFingerprint(question), contentFingerprint: contentFingerprint(question),
    metadataStatus: 'registration_pending_semantic_review', reviewStatus: 'review_required', fieldStatus: { standardUnit: 'approved_source', subUnit: 'approved_source' } };
  const master = [{ key: 'M1-06', keyType: 'standardUnitKey', status: 'active', labelKo: 'Fixture unit' },
    { key: 'M1-06-TEST', keyType: 'subUnitKey', parentKey: 'M1-06', standardUnitKey: 'M1-06', status: 'active', labelKo: 'Fixture subunit' }];
  const masterRef = write(CANONICAL_PARENT_MASTER, master), reviewRef = write('docs/operations/parent-retry-fixture/review.json', { scope: 'METADATA_ONLY', selectedOrdinals: [1] });
  const binding = { status: 'ACTIVE', ownerPack: 'MIDDLE1', curriculum: '2015', standardCourse: '중1 수학', standardUnitKey: 'M1-06', subUnitKey: 'M1-06-TEST', problemTypeKey: 'PT_TEST' };
  const pack = { id: 'MIDDLE1', version: '1.0.0', status: 'ACTIVE', packId: 'MIDDLE1', packVersion: '1.0.0', curricula: ['2015'], standardCourses: ['중1 수학'] };
  const registry = { status: 'ACTIVE', registrySha: 'sha256:' + 'a'.repeat(64), bindingRows: [binding], activePacks: new Map([['MIDDLE1', pack]]),
    problemTypes: new Map([['PT_TEST', { ownerPack: 'MIDDLE1', status: 'ACTIVE', canonicalLabelKo: 'Fixture type' }]]),
    templates: new Map([['TPL_TEST', { ownerPack: 'MIDDLE1', status: 'ACTIVE', parentProblemTypeKey: 'PT_TEST', canonicalLabelKo: 'Fixture template' }]]) };
  const row = { questionUid: uid, sourceOrdinal: 1, metadataBeforeSha256: canonicalParentRetryHash(current), identitySha256: canonicalParentRetryHash(identity),
    curriculum: '2015', standardCourse: '중1 수학', standardUnitKey: 'M1-06', subUnitKey: 'M1-06-TEST', problemTypeKey: 'PT_TEST', templateKey: 'TPL_TEST',
    L1: 'Fixture unit', L2: 'Fixture subunit' };
  const request = { schemaVersion: 'archive-main-auto-canonical-parent-retry-v1', requestId: 'synthetic-parent-retry', scope: 'EXACT_UIDS',
    approvalBasis: 'MAIN_MERGED_EXPLICIT_METADATA', independentReviewClaim: false, sourceArchiveFile: source, sourceBlobSha1: blob(bytes), sourceSha256: sha(bytes),
    expectedQuestionCount: 1, baseCommit: 'b'.repeat(40), priorSourceBlobSha1: blob(bytes), priorSourceSha256: sha(bytes),
    registrySha: registry.registrySha, masterRef, evidenceRefs: [reviewRef], items: [row] };
  const requestPath = 'archive/data/meta-foundation/evidence/main-auto-parent-retry/v1/synthetic-parent-retry.json';
  let ref;
  const save = () => { ref = write(requestPath, request); write(CANONICAL_PARENT_RETRY_INDEX, { schemaVersion: 'archive-main-auto-canonical-parent-retry-index-v1', requests: [ref] }); return ref; };
  save();
  const nativeSource = { root, bytes, previousSourceBytes: bytes, bank: [question], identityMap: { records: [identity] } };
  const context = state => ({ state, source, ordinal: 1, question, previous, current, identity, registry, binding, candidate: current,
    nativeSource, studentChanged: false, validatedCurriculum: '2015' });
  const load = () => loadCanonicalParentRetry(root, ref.path, ref.sha256);
  const plan = state => planQuestion({ ...context(state), validate: () => ({ status: 'VALIDATED', errors: [], curriculum: '2015', activeBinding: true, difficultyComplete: true }),
    canonicalParentRetry: state });
  return { root, write, save, load, plan, context, request, requestPath, row, source, uid, current, identity, question, previous, master, binding, registry, nativeSource };
}

test('ordinary AutoMeta retains its old refusal; only the exact request supplies ACTIVE master parents', t => {
  const f = fixture(t), before = structuredClone(f.current);
  assert.deepEqual(f.plan(null).reasons, ['CANONICAL_LABELS_MISSING']);
  const state = f.load(), result = f.plan(state);
  assert.equal(result.status, 'APPLY'); assert.equal(result.final.L1, 'Fixture unit'); assert.equal(result.final.L2, 'Fixture subunit');
  assert.equal(result.final.metadataRegistrationBasis, 'MAIN_MERGED_EXPLICIT_METADATA');
  assert.equal(result.final.reviewStatus, 'review_required'); assert.equal(result.final.metadataApprovalType, undefined);
  assert.deepEqual(f.current, before);
  assert.deepEqual(canonicalParentRetryTargets(state).map(([key]) => key), [f.source + '#1']);
  assert.deepEqual(canonicalParentRetryRequests(f.root).map(r => r.path), [f.requestPath]);
});
test('an absent request index preserves the normal lane, while an empty configured index fails closed', t => {
  const f = fixture(t); fs.unlinkSync(path.join(f.root, CANONICAL_PARENT_RETRY_INDEX)); assert.deepEqual(canonicalParentRetryRequests(f.root), []);
  f.write(CANONICAL_PARENT_RETRY_INDEX, { schemaVersion: 'archive-main-auto-canonical-parent-retry-index-v1', requests: [] });
  assert.throws(() => canonicalParentRetryRequests(f.root), /CANONICAL_PARENT_RETRY:INDEX/);
});
test('request inspection authenticates exact declarations without requiring the source edition to remain current', t => {
  const f = fixture(t);
  fs.appendFileSync(path.join(f.root, 'archive/exams/' + f.source), '\n');
  const requestSha = sha(fs.readFileSync(path.join(f.root, f.requestPath)));
  const inspected = inspectCanonicalParentRetry(f.root, f.requestPath, requestSha);
  assert.equal(inspected.requestSha256, requestSha);
  assert.equal(inspected.request.sourceArchiveFile, f.source);
  assert.deepEqual(inspected.request.items.map(item => [item.questionUid, item.sourceOrdinal]), [[f.uid, 1]]);
  assert.throws(f.load, /SOURCE_EDITION/,'the full loader still checks current source bytes');
});
for (const [name, mutate, expected] of [
  ['changed master bytes', f => fs.appendFileSync(path.join(f.root, CANONICAL_PARENT_MASTER), ' '), /EVIDENCE_DIGEST/],
  ['changed source edition', f => fs.appendFileSync(path.join(f.root, 'archive/exams/' + f.source), '\n'), /SOURCE_EDITION/],
  ['changed review evidence', f => fs.appendFileSync(path.join(f.root, f.request.evidenceRefs[0].path), ' '), /EVIDENCE_DIGEST/],
  ['duplicate requested UID', f => { f.request.items.push(structuredClone(f.row)); f.save(); }, /ITEMS|ITEM_IDENTITY/],
  ['manufactured native authority', f => { f.request.approvalBasis = 'FINAL_QA'; f.save(); }, /REQUEST_AUTHORITY/],
]) test('request loading rejects ' + name, t => { const f = fixture(t); mutate(f); assert.throws(f.load, expected); });
for (const [name, mutate, expected] of [
  ['inactive master unit', f => { f.master[0].status = 'inactive'; f.request.masterRef = f.write(CANONICAL_PARENT_MASTER, f.master); f.save(); }, /MASTER_PARENT/],
  ['invalid subunit parent', f => { f.master[1].parentKey = 'M1-99'; f.request.masterRef = f.write(CANONICAL_PARENT_MASTER, f.master); f.save(); }, /MASTER_PARENT/],
  ['explicit current label conflict', f => { f.current.L1 = 'Different reviewed parent'; f.row.metadataBeforeSha256 = canonicalParentRetryHash(f.current); f.save(); }, /EXPLICIT_LABEL_CONFLICT/],
  ['identity drift', f => { f.identity.sourceFingerprint = 'd'.repeat(64); }, /IDENTITY_DRIFT/],
  ['metadata drift', f => { f.current.reviewStatus = 'reviewed_pass'; }, /METADATA_DRIFT/],
  ['ACTIVE binding parent mismatch', f => { f.binding.subUnitKey = 'M1-06-OTHER'; }, /BINDING_PARENT/],
  ['explicit curriculum conflict', f => { f.current.curriculum = '2022'; f.row.metadataBeforeSha256 = canonicalParentRetryHash(f.current); f.save(); }, /CANDIDATE_COURSE/],
]) test('parent resolution rejects ' + name, t => { const f = fixture(t); mutate(f); assert.throws(() => resolveCanonicalParentRetry(f.context(f.load())), expected); });
test('a new master digest changes the bounded input hash and cannot reuse the old registration proof', t => {
  const f = fixture(t), oldState = f.load(), oldResult = f.plan(oldState), proof = oldResult.canonicalParentRetry;
  f.master[0].description = 'New public-master revision with unchanged labels';
  f.request.masterRef = f.write(CANONICAL_PARENT_MASTER, f.master); f.save();
  const nextState = f.load(), nextResult = f.plan(nextState);
  assert.equal(nextResult.status, 'APPLY'); assert.notEqual(nextResult.inputHash, oldResult.inputHash);
  const registered = { ...oldResult.final, metadataRevision: 'bounded-fixture' };
  const priorReceipt = { metadataRegistrationStatus: 'REGISTERED', canonicalParentRetry: proof,
    registeredMetadataSha256: canonicalParentRetryHash(registered), questionUid: f.uid,
    sourceArchiveFile: f.source, sourceOrdinal: 1, sourceSha256: f.request.sourceSha256 };
  assert.throws(() => resolveCanonicalParentRetry({ ...f.context(nextState), current: registered, candidate: registered, priorReceipt }), /METADATA_DRIFT/);
});
test('same request/master may replay only the exact registered row and exact prior source edition', t => {
  const f = fixture(t), state = f.load(), result = f.plan(state), registered = { ...result.final, metadataRevision: 'bounded-fixture' };
  const priorReceipt = { metadataRegistrationStatus: 'REGISTERED', canonicalParentRetry: result.canonicalParentRetry,
    registeredMetadataSha256: canonicalParentRetryHash(registered), questionUid: f.uid,
    sourceArchiveFile: f.source, sourceOrdinal: 1, sourceSha256: f.request.sourceSha256 };
  const context = { ...f.context(state), current: registered, candidate: registered, priorReceipt };
  assert.equal(resolveCanonicalParentRetry(context).L1, 'Fixture unit');
  assert.throws(() => resolveCanonicalParentRetry({ ...context, nativeSource: { ...f.nativeSource, previousSourceBytes: Buffer.from('different prior source') } }), /PRIOR_SOURCE_EDITION/);
  assert.throws(() => resolveCanonicalParentRetry({ ...context, current: { ...registered, difficultyBucket: 5 } }), /METADATA_DRIFT/);
});
test('a completed exact batch is not automatically selected again; explicit replay still rejects master drift', t => {
  const f = fixture(t), state = f.load(), result = f.plan(state);
  const receipt = f.write('.archive-meta-register/auto/receipts/fixture-registered.json', {
    metadataRegistrationStatus: 'REGISTERED', questionUid: f.uid, sourceArchiveFile: f.source, sourceOrdinal: 1,
    canonicalParentRetry: result.canonicalParentRetry,
  });
  f.write('.archive-meta-register/auto/state.json', { completedCanonicalParentRetries: {
    [state.requestSha256]: { requestPath: f.requestPath, requestSha256: state.requestSha256,
      receipts: [{ questionUid: f.uid, ...receipt }] },
  } });
  assert.deepEqual(canonicalParentRetryRequests(f.root), []);
  fs.appendFileSync(path.join(f.root, CANONICAL_PARENT_MASTER), ' ');
  assert.deepEqual(canonicalParentRetryRequests(f.root), [], 'closed historical requests confer no new current-edition approval');
  assert.throws(f.load, /EVIDENCE_DIGEST/);
});
test('a tampered completion receipt cannot hide an outstanding bounded request', t => {
  const f = fixture(t), state = f.load(), result = f.plan(state);
  const receipt = f.write('.archive-meta-register/auto/receipts/fixture-registered.json', {
    metadataRegistrationStatus: 'REGISTERED', questionUid: f.uid, sourceArchiveFile: f.source, sourceOrdinal: 1,
    canonicalParentRetry: result.canonicalParentRetry,
  });
  f.write('.archive-meta-register/auto/state.json', { completedCanonicalParentRetries: {
    [state.requestSha256]: { requestPath: f.requestPath, requestSha256: state.requestSha256,
      receipts: [{ questionUid: f.uid, ...receipt }] },
  } });
  fs.appendFileSync(path.join(f.root, receipt.path), ' ');
  assert.throws(() => canonicalParentRetryRequests(f.root), /COMPLETION_RECEIPT_DIGEST/);
});

test('the native semantic launcher preflights all pinned requests after materialization and before planning', () => {
  const script = fs.readFileSync(new URL('../tools/ci/archive-main-auto-meta-pass.sh', import.meta.url), 'utf8');
  const materialize = script.indexOf('node archive/tools/meta-foundation/materialize-meta-v2-payloads.mjs --write');
  const inspect = script.indexOf('inspectCanonicalParentRetry');
  const active = script.indexOf('loadActiveMetaRegistry');
  const plan = script.indexOf('stage plan-targets');
  assert.ok(materialize >= 0 && inspect > materialize && active > inspect && plan > active,
    'preflight uses the post-materialize ACTIVE registry before the normal merge plan');
  for (const field of ['requests: open','requestPath: inspected.path','requestSha256: inspected.requestSha256',
    'sourceArchiveFile: request.sourceArchiveFile','questionUids: request.items.map','sourceOrdinals: request.items.map',
    'expectedRegistrySha: request.registrySha','activeRegistrySha: active.registrySha']) assert.ok(script.includes(field), field);
  assert.match(script, /retry_args=\(\)\s+echo 'CANONICAL_PARENT_RETRY_OPEN:/,
    'when every candidate is stale, clear retry flags and continue the ordinary lane');
  const writeStart = script.indexOf('if node archive/tools/meta-foundation/auto-register-merged-source.mjs --write');
  const batchRefusal = script.indexOf("reasonCode: 'BATCH_REFUSED'");
  assert.ok(writeStart > plan && batchRefusal > writeStart,'atomic refusal handling wraps only the bounded writer result');
  for (const field of ['report.status !== \'CANONICAL_PARENT_RETRY_OPEN\'', 'report.head !== head',
    'report.canonicalParentRetryRequest?.path !== request.path', 'report.registrySha !== expectedRegistrySha',
    'active.registrySha !== expectedRegistrySha', '!exactOrdinals', "!results.some(row => row.status === 'SUPPLEMENT_PENDING')",
    'expectedRegistrySha: request.request.registrySha','activeRegistrySha: active.registrySha',
    'questionUids: items.map(item => item.questionUid)','sourceOrdinals: items.map(item => item.sourceOrdinal)'])
    assert.ok(script.includes(field),field);
  assert.match(script,/retry_args=\(\)[\s\S]*?node archive\/tools\/meta-foundation\/auto-register-merged-source\.mjs --write --report "\$report"/,
    'verified atomic refusal is followed by ordinary write using the already-built inputs');
});

test('the native semantic launcher continues only on an exactly bound pre-write batch refusal', t => {
  const script = fs.readFileSync(new URL('../tools/ci/archive-main-auto-meta-pass.sh', import.meta.url), 'utf8');
  const bash = process.platform === 'win32' ? 'C:/Program Files/Git/bin/bash.exe' : 'bash';
  const start = script.indexOf('rm -f "$report"', script.indexOf('stage auto-register-write'));
  const end = script.indexOf('# Existing build can reach its manifest fixed point', start);
  assert.ok(start > 0 && end > start);
  const writeBlock = script.slice(start, end);
  const runCase = badReport => {
    const f = fixture(t), requestBytes = fs.readFileSync(path.join(f.root, f.requestPath));
    const requestSha = sha(requestBytes), registrySha = f.request.registrySha;
    const moduleDir = path.join(f.root, 'archive/tools/meta-foundation'); fs.mkdirSync(moduleDir, { recursive: true });
    fs.copyFileSync(new URL('../archive/tools/meta-foundation/canonical-parent-retry.mjs', import.meta.url),
      path.join(moduleDir, 'canonical-parent-retry.mjs'));
    fs.writeFileSync(path.join(moduleDir, 'active-registry.mjs'),
      `export function loadActiveMetaRegistry(){return {status:'ACTIVE',registrySha:${JSON.stringify(registrySha)}}}\n`);
    const fakeWriter = `import fs from 'node:fs';import {execFileSync} from 'node:child_process';
const a=process.argv.slice(2),p=a[a.indexOf('--report')+1],i=a.indexOf('--canonical-parent-retry-request');
if(i>=0){const report={schemaVersion:'archive-main-merge-meta-v1',status:'CANONICAL_PARENT_RETRY_OPEN',
head:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
canonicalParentRetryRequest:{path:a[i+1],sha256:a[i+3]},registrySha:${JSON.stringify(registrySha)},
results:[{sourceOrdinal:1,status:'SUPPLEMENT_PENDING',reasons:['IDENTITY_DRIFT']}]};
if(process.env.FAKE_BAD_REPORT==='true')report.head='0'.repeat(40);
fs.writeFileSync(p,JSON.stringify(report));process.exit(23)}
fs.writeFileSync(process.env.RUNNER_TEMP+'/ordinary-called','yes');
fs.writeFileSync(p,JSON.stringify({schemaVersion:'archive-main-merge-meta-v1',status:'REGISTERED',applied:0,plannedPaths:[]}));\n`;
    fs.writeFileSync(path.join(moduleDir, 'auto-register-merged-source.mjs'), fakeWriter);
    execFileSync('git', ['init', '-q', '--initial-branch=main'], { cwd: f.root });
    execFileSync('git', ['config', 'user.name', 'fixture'], { cwd: f.root });
    execFileSync('git', ['config', 'user.email', 'fixture@example.invalid'], { cwd: f.root });
    execFileSync('git', ['add', '-A'], { cwd: f.root }); execFileSync('git', ['commit', '-qm', 'fixture'], { cwd: f.root });
    const work = path.join(f.root, 'runner'), report = path.join(work, 'report.json'); fs.mkdirSync(work);
    const harness = ['set -euo pipefail', 'node() { "$ARCHIVE_TEST_NODE" "$@"; }', 'work="$RUNNER_TEMP"',
      'report="$work/report.json"', 'selected_path="$ARCHIVE_TEST_REQUEST"', 'selected_sha="$ARCHIVE_TEST_SHA"',
      'selected_registry_sha="$ARCHIVE_TEST_REGISTRY"',
      'retry_args=(--canonical-parent-retry-request "$selected_path" --canonical-parent-retry-sha256 "$selected_sha")', writeBlock].join('\n');
    return { f, work, report, result: spawnSync(bash, ['-c', harness], { cwd: f.root, encoding: 'utf8',
      env: { ...process.env, RUNNER_TEMP: work.replace(/\\/g, '/'), FAKE_BAD_REPORT: String(badReport),
        ARCHIVE_TEST_NODE: fs.realpathSync(process.execPath).replace(/\\/g, '/'), ARCHIVE_TEST_REQUEST: f.requestPath,
        ARCHIVE_TEST_SHA: requestSha, ARCHIVE_TEST_REGISTRY: registrySha } }) };
  };

  const accepted = runCase(false);
  assert.equal(accepted.result.status, 0, accepted.result.stderr);
  assert.equal(fs.readFileSync(path.join(accepted.work, 'ordinary-called'), 'utf8'), 'yes');
  const ordinary = JSON.parse(fs.readFileSync(accepted.report, 'utf8'));
  assert.equal(ordinary.status, 'REGISTERED','the refused proof report is replaced by the ordinary write result');
  const open = JSON.parse(fs.readFileSync(path.join(accepted.work, 'canonical-parent-open.json'), 'utf8'));
  assert.equal(open.requests.length, 1);
  assert.deepEqual(open.requests[0], {
    reasonCode:'BATCH_REFUSED',reason:'CANONICAL_PARENT_RETRY:BATCH_REFUSED',requestPath:accepted.f.requestPath,
    requestSha256:sha(fs.readFileSync(path.join(accepted.f.root, accepted.f.requestPath))),
    sourceArchiveFile:accepted.f.source,questionUids:[accepted.f.uid],sourceOrdinals:[1],
    expectedRegistrySha:accepted.f.request.registrySha,activeRegistrySha:accepted.f.request.registrySha,
    observedReasons:[{questionUid:accepted.f.uid,sourceOrdinal:1,reasons:['IDENTITY_DRIFT']}],
  });

  const rejected = runCase(true);
  assert.equal(rejected.result.status, 23,'a mismatched structured report preserves the original writer failure');
  assert.equal(fs.existsSync(path.join(rejected.work, 'ordinary-called')), false,'unbound refusal cannot start ordinary registration');
  assert.equal(fs.existsSync(path.join(rejected.work, 'canonical-parent-open.json')), false,'unbound refusal does not create OPEN evidence');
});
