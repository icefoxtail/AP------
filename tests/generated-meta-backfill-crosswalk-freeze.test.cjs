'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { build } = require('../archive/tools/backfill-generated-meta.cjs');

const root = path.resolve(__dirname, '..');
const crosswalkPath = path.join(root, 'archive/data/meta-foundation/crosswalks/rpm-primary-v1.0/high1.json');
const ledgerPath = path.join(root, 'archive/data/generated-lite-consumer/v1/legacy-meta-evidence-323.json');
const crosswalk = () => JSON.parse(fs.readFileSync(crosswalkPath, 'utf8'));
const ledger = () => JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
// A legacy projection that is mapped to a crosswalk row (the row it depends on).
const dependentRecord = () => ledger().records.find(row => row.uid === 'ALITE-20261008-HYC26-Q05-002');

test('frozen legacy projections stay valid when crosswalk rows they do not depend on are added or changed', () => {
  const dependentIds = new Set(ledger().records.map(row => row.mappingAttempt?.candidateRecordId).filter(Boolean));
  const doc = crosswalk();
  const unrelated = doc.records.find(row => !dependentIds.has(row.id));
  assert.ok(unrelated);
  unrelated.problemTypeLabelKo = `${unrelated.problemTypeLabelKo || ''} (changed)`;
  doc.records.push({ ...structuredClone(unrelated), id: 'H1-RPM-999-TEST-ADDED' });
  const run = build({ write: false, crosswalkDocument: doc });
  assert.equal(run.projected, 323);
  // The digest the ledger was sealed with is kept (no re-certification), and no stored row changes.
  const stored = ledger();
  assert.deepEqual(run.ledger.crosswalk, stored.crosswalk);
  assert.deepEqual(run.ledger.records, stored.records);
});

test('a changed, retargeted or missing dependent crosswalk row is still EXISTING_PROJECTION_EVIDENCE_DRIFT', () => {
  const id = dependentRecord().mappingAttempt.candidateRecordId;
  assert.ok(id);
  const mutate = fn => {
    const doc = crosswalk();
    fn(doc.records, doc.records.find(row => row.id === id));
    return doc;
  };
  const drift = doc => assert.throws(() => build({ write: false, crosswalkDocument: doc }), /EXISTING_PROJECTION_EVIDENCE_DRIFT:.*:crosswalk/);
  drift(mutate((records, row) => { row.rpmPath = { ...row.rpmPath, l4: `${row.rpmPath.l4} (changed)` }; }));
  drift(mutate((records, row) => { row.standardUnitKey = 'H22-C-00-NOT-THE-FROZEN-UNIT'; }));
  drift(mutate((records, row) => { row.subUnitKey = 'H22-C-00-NOT-THE-FROZEN-SUB-UNIT'; }));
  drift(mutate((records, row) => { records.splice(records.indexOf(row), 1); }));
});

test('the shared crosswalk as committed reproduces every frozen legacy projection', () => {
  const run = build({ write: false });
  const stored = ledger();
  assert.equal(run.projected, 323);
  assert.deepEqual(run.ledger.records, stored.records);
  assert.deepEqual(run.ledger.crosswalk, stored.crosswalk);
});

test('the verified RPM-only to active transition cannot hide another mapping change', () => {
  const doc = crosswalk();
  const row = doc.records.find(item => item.id === 'H1-RPM-196');
  assert.equal(row.bindingStatus, 'ACTIVE');
  row.binding.ownerPack = 'UNREVIEWED';
  assert.throws(() => build({ crosswalkDocument: doc }), /EXISTING_PROJECTION_EVIDENCE_DRIFT:H1-RPM-196:crosswalk/);
});

test('source sync cannot excuse a forged source digest, Consumer digest or historical image', () => {
  const index = () => JSON.parse(fs.readFileSync(path.join(root, 'archive/data/generated-lite-consumer/v1/index.json'), 'utf8'));
  for (const [uid, field, expected] of [
    ['ALITE-20261008-HYC26-Q19-001', 'sourceShardGitSha', /EXISTING_PROJECTION_EVIDENCE_DRIFT:.*:source/],
    ['ALITE-20261008-HYC26-Q19-004', 'consumerShardSha256', /EXISTING_PROJECTION_STUDENT_PAYLOAD_DRIFT/],
    ['ALITE-BSG26-B06-Q18-S01', 'imagePath', /EXISTING_PROJECTION_STUDENT_PAYLOAD_DRIFT/],
  ]) {
    const indexDocument = index();
    indexDocument.records.find(row => row.uid === uid)[field] = 'forged';
    assert.throws(() => build({ indexDocument }), expected);
  }
});
