'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const runtime = require('../tools/4slot/build-4slot-runtime.cjs');
const H = require('../tools/4slot/m2s2-source-hold-resolution.cjs');
const R = require('../tools/4slot/registered-item-rebind.cjs');
const P = require('../tools/4slot/partial-submission.cjs');
const { DICT_FILES } = require('../tools/4slot/validate-4slot.cjs');
const { literalBindings } = require('../tools/4slot/import-registered-item-rebind.cjs');
const consumer = require('../archive/item-4slot.js');

const repo = path.resolve(__dirname, '..');
const source = 'archive/exams/' + H.SOURCE;
const compact = 'archive/data/item-4slot/' + H.SOURCE.replace(/\.js$/, '.4slot.json');

test('the E066 source hold resolution registers only the reviewed UID and rejects invalid evidence', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), '4slot-e066-hold-'));
  t.after(() => fs.rmSync(root, { force: true, recursive: true }));
  const write = (rel, bytes) => {
    const file = path.join(root, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, bytes);
  };
  const put = (rel, value) => write(rel, JSON.stringify(value) + '\n');
  const copy = rel => {
    const bytes = fs.readFileSync(path.join(repo, rel));
    write(rel, bytes);
    return bytes;
  };
  const sourceRaw = copy(source), compactRaw = copy(compact);
  const d = JSON.parse(compactRaw);
  const bank = runtime.loadBank(sourceRaw);
  const item = d.items.find(row => row.ordinal === H.ORDINAL);
  const question = bank[H.ORDINAL - 1];
  const dictRaw = copy(DICT_FILES[d.dictionaryVersion]);
  const identityPath = 'archive/data/question_identity_map.json';
  const identity = JSON.parse(fs.readFileSync(path.join(repo, identityPath)));
  put(identityPath, { records: identity.records.filter(row => row.sourceArchiveFile === H.SOURCE) });
  for (const field of ['evidence', 'reviewEvidence', 'independentEvidence', 'fourSlotEvidence']) copy(item.registrationHold[field].path);
  const allAssets = Object.fromEntries([...new Set(bank.flatMap(runtime.assetRefs))].map(rel => [rel, runtime.sha(copy(rel))]));
  for (const asset of [question.problemImageRef, question.solutionImage]) {
    const rel = asset.replace('assets/images/', 'archive/tools/geometry-equation/production/plans/').replace(/\.svg$/, '.plan.json');
    copy(rel);
  }
  const base = {
    schemaVersion: runtime.SCHEMA, records: [], pending: [],
    files: [{ path: compact, compactSha256: runtime.sha(compactRaw), baselineAssetDigests: allAssets,
      baselinePayloadHashes: Object.fromEntries(bank.map(q => [q.id, [1, H.ORDINAL].includes(q.id) ? runtime.sha('older payload of ' + q.id) : runtime.payloadHash(q)])) }],
  };
  const build = () => runtime.build(root, { previous: base, readBlob: () => null }).index;
  const before = build();
  assert.equal(before.pending.find(row => row.ordinal === 1)?.reason, 'STALE_STUDENT_PAYLOAD');
  assert.equal(before.pending.find(row => row.ordinal === H.ORDINAL)?.reason, 'STALE_STUDENT_PAYLOAD');
  const context = {
    sourceArchiveFile: H.SOURCE, sourceOrdinal: H.ORDINAL, question, item,
    source: { gitBlobSha: runtime.blob(sourceRaw), sha256: runtime.sha(sourceRaw), payloadSha256: runtime.payloadHash(question) },
    priorCompact: { path: compact, gitBlobSha: runtime.blob(compactRaw), sha256: runtime.sha(compactRaw) },
    dictionary: { version: d.dictionaryVersion, gitBlobSha: runtime.blob(dictRaw), sha256: runtime.sha(dictRaw) },
    assets: Object.fromEntries(runtime.assetRefs(question).map(rel => [rel, allAssets[rel]])),
  };
  const subject = H.subjectFor(context);
  const plans = H.visualPlans(root, context);
  const quoteBindings = literalBindings(P.SLOTS.flatMap(slot => item[slot].map((termId, entryIndex) => {
    const src = slot === 'method' ? 'solution' : 'stem';
    return { slot, termId, entryIndex, src, quote: P.textFor(question, { src }),
      ...(src === 'solution' ? { evidenceType: 'NAMED' } : {}) };
  })), item, question);
  const approval = { decision: H.DECISION, author: 'test author', reviewer: 'test independent reviewer',
    reviewedAtUtc: '2026-12-12T01:00:00Z', authorSha256: runtime.sha('test author bytes'),
    independentReviewSha256: runtime.sha('test independent bytes') };
  const proof = { schemaVersion: H.SCHEMA, subject, priorHoldSha256: runtime.sha(P.stable(item.registrationHold)), plans,
    screenEvidenceSha256: runtime.sha('test browser evidence'), quoteBindings, acceptance: approval,
    visualEvidence: H.ROLES.map(role => ({ role, pngSha256: runtime.sha('test PNG ' + role),
      renderEvidenceSha256: runtime.sha('test render report ' + role), opened: true })) };
  const oldRebind = R.receiptPath(subject);
  put(oldRebind, { schemaVersion: R.SCHEMA, ...subject, quoteBindings, acceptance: { ...approval, decision: R.DECISION } });
  assert.deepEqual(build().records, before.records);
  assert.deepEqual(build().pending, before.pending);

  const receipt = H.receiptPath(subject);
  put(receipt, proof);
  const after = build();
  const row = consumer.createIndex(after).get(H.UID);
  assert.equal(runtime.verify(after).verified, before.records.length + 1);
  assert.equal(row.sourceBinding, H.BINDING);
  assert.deepEqual(after.records.filter(row => row.questionUid !== H.UID), before.records);
  assert.deepEqual(after.pending, before.pending.filter(row => row.ordinal !== H.ORDINAL));
  assert.equal(after.records.length + after.pending.length, bank.length);
  assert.deepEqual(fs.readFileSync(path.join(root, compact)), compactRaw);
  for (const slot of P.SLOTS) assert.deepEqual(row[slot], item[slot]);
  assert.throws(() => consumer.createIndex({ ...after, records: [{ ...row, sourceOrdinal: 12 }] }), /SOURCE_HOLD_RESOLUTION_REF_INVALID/);

  const rejected = reason => {
    const result = build();
    assert.deepEqual(result.records, before.records);
    assert.deepEqual(result.pending.filter(row => row.ordinal !== H.ORDINAL), before.pending.filter(row => row.ordinal !== H.ORDINAL));
    assert.match(result.pending.find(row => row.ordinal === H.ORDINAL).reason, reason);
  };
  put(receipt, { ...proof, acceptance: { ...approval, reviewer: approval.author } });
  rejected(/INDEPENDENT_ACCEPTANCE/);
  put(receipt, { ...proof, priorHoldSha256: runtime.sha('incorrect cause') });
  rejected(/SUBJECT_OR_PRIOR_HOLD/);
  put(receipt, { ...proof, subject: { ...subject, sourceOrdinal: 12 } });
  rejected(/SUBJECT_OR_PRIOR_HOLD/);
  assert.throws(() => H.checkScope({ ...context, item: { ...item,
    registrationHold: { ...item.registrationHold, sourceContentStatus: 'SOURCE_VISUAL_CROP' } } }, []), /NATIVE_HOLD_SCOPE/);

  put(receipt, proof);
  fs.appendFileSync(path.join(root, plans.problem.plan), '\n');
  rejected(/VISUAL_PLAN_BINDING/);
  copy(plans.problem.plan);
  fs.appendFileSync(path.join(root, plans.solution.asset), '\n');
  rejected(/STALE_STUDENT_PAYLOAD/);
  copy(plans.solution.asset);
  assert.deepEqual(build().records, after.records);
});
