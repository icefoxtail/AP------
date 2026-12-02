import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { previewUidMetadata, projectUidMetadata } from '../archive/tools/meta-foundation/uid-metadata-projection.mjs';
import { SHARD_DIR, shardKey } from '../archive/tools/meta-foundation/question-metadata-format.mjs';

const uid1 = 'qid_v1_' + '1'.repeat(64);
const uid2 = 'qid_v1_' + '2'.repeat(64);
const file = 'original/example.js';
const id = { questionUid: uid1, sourceArchiveFile: file, sourceOrdinal: 1, sourceQuestionNo: '1' };
const registry = {
  status: 'ACTIVE',
  bindings: new Set([['2022', 'UNIT', '<DIRECT>', 'PT_A'].join('\0')]),
  templates: new Map([['TPL_A', { parentProblemTypeKey: 'PT_A' }]]),
};
const apply = (source, published, options = {}) =>
  projectUidMetadata(id, source, { ...id, ...published }, { registry, ...options });

test('unwritten, null and empty source metadata retain all published values and provenance', () => {
  const published = {
    ...id, problemTypeKey: 'PT_A', templateKey: 'TPL_A', difficultyBucket: 4,
    approvalEvidence: ['historical-record'], extensionField: { set: true },
  };
  for (const source of [{}, { problemTypeKey: null, templateKey: '', difficultyBucket: 'UNKNOWN' }]) {
    const result = projectUidMetadata(id, source, published, { registry });
    assert.deepEqual(result.metadata, published);
    assert.deepEqual(result.exceptions, []);
  }
});

test('first migration fills genuine gaps while keeping the original form in evidence', () => {
  const source = {
    curriculum: '2022', problemTypeKey: 'PT_A', templateKey: 'TPL_A', difficultyBucket: 3,
    integrationPattern: 'NONE', conditionKeys: [], level: '상', originalCategory: '원문 분류',
  };
  const result = apply(source, { problemTypeKey: null, templateKey: '', difficultyBucket: 'UNKNOWN' });
  for (const [field, state] of Object.entries({
    curriculum: 'absent', problemTypeKey: 'null', templateKey: 'empty', difficultyBucket: 'unknown',
  })) {
    assert.deepEqual(result.metadata[field], source[field]);
    assert.equal(result.backfills.find(entry => entry.field === field).published.state, state);
  }
  assert.deepEqual(result.metadata.conditionKeys, []);
  assert.equal(result.metadata.integrationPattern, 'NONE');
  assert.deepEqual(result.sourceMetadata, { originalCategory: '원문 분류', level: '상' });
  assert.ok(!Object.hasOwn(result.metadata, 'level'));
});

test('different concrete values retain published values including empty lists, NONE and false', () => {
  const result = apply({
    problemTypeKey: 'PT_JS', conditionKeys: ['COND_JS'], integrationPattern: 'OTHER', defaultSelectable: true,
  }, { problemTypeKey: 'PT_SHARD', conditionKeys: [], integrationPattern: 'NONE', defaultSelectable: false });
  assert.equal(result.metadata.problemTypeKey, 'PT_SHARD');
  assert.deepEqual(result.metadata.conditionKeys, []);
  assert.equal(result.metadata.integrationPattern, 'NONE');
  assert.equal(result.metadata.defaultSelectable, false);
  assert.deepEqual(result.exceptions.map(entry => entry.field), [
    'problemTypeKey', 'conditionKeys', 'integrationPattern', 'defaultSelectable',
  ]);
  assert.deepEqual(result.exceptions[1].source.value, ['COND_JS']);
  assert.deepEqual(result.exceptions[1].published.value, []);
});

test('explicit clear prevents resurrection, invalid clear preserves concrete fields, current values need no migration', () => {
  const result = apply({ problemTypeKey: 'PT_JS', templateKey: 'TPL_JS' }, {
    problemTypeKey: 'PT_A', clearedMetadataFields: ['templateKey', 'problemTypeKey', 'sourceOrdinal'],
  });
  assert.equal(result.metadata.templateKey, null);
  assert.deepEqual(result.clearedFields, ['templateKey']);
  assert.equal(result.metadata.problemTypeKey, 'PT_A');
  assert.deepEqual(result.exceptions.filter(row => row.code === 'INVALID_CLEAR_FIELD').map(row => row.field),
    ['problemTypeKey', 'sourceOrdinal']);
  const source = { problemTypeKey: 'PT_JS', templateKey: 'TPL_JS' };
  const current = apply(source, { problemTypeKey: 'PT_NEW', clearedMetadataFields: ['templateKey'] }, { migration: false });
  assert.equal(current.metadata.problemTypeKey, 'PT_NEW');
  assert.equal(current.metadata.templateKey, null);
  assert.deepEqual(current.backfills, []);
  assert.deepEqual(current.exceptions, []);
});

test('fallback preserves explicitly classified direct scope and does not join another PT to a published template', () => {
  const direct = apply({ subUnitKey: 'SUB' }, {
    curriculum: '2022', standardUnitKey: 'UNIT', subUnitKey: null, problemTypeKey: 'PT_A',
  });
  assert.equal(direct.metadata.subUnitKey, null);
  assert.equal(direct.exceptions[0].dependency, 'registeredDirectBinding');
  const wrongParent = apply({ problemTypeKey: 'PT_B' }, { templateKey: 'TPL_A' });
  assert.ok(!Object.hasOwn(wrongParent.metadata, 'problemTypeKey'));
  assert.equal(wrongParent.exceptions[0].dependency, 'templateParent');
  const incompatible = apply({ problemTypeKey: 'PT_B', templateKey: 'TPL_B', difficultyBucket: 1, difficultyConfidence: 'high' },
    { problemTypeKey: 'PT_A', templateKey: null, difficultyBucket: 5 });
  assert.equal(incompatible.metadata.templateKey, null);
  assert.ok(!Object.hasOwn(incompatible.metadata, 'difficultyConfidence'));
  assert.equal(incompatible.exceptions.find(row => row.field === 'templateKey').dependency, 'problemTypeKey');
  assert.equal(incompatible.exceptions.find(row => row.field === 'difficultyConfidence').dependency, 'difficultyBucket');
});

test('migration does not splice a source rationale or RPM ID into an incompatible registered path', () => {
  const source = { problemTypeKey: 'PT_B', decisiveStep: 'source explanation', rpmPrimaryRecordId: 'REC_B' };
  const published = { problemTypeKey: 'PT_A', rpmL4: 'published RPM label' };
  const result = apply(source, published);
  assert.ok(!Object.hasOwn(result.metadata, 'decisiveStep'));
  assert.ok(!Object.hasOwn(result.metadata, 'rpmPrimaryRecordId'));
  assert.equal(result.metadata.rpmL4, published.rpmL4);
  assert.equal(result.exceptions.find(row => row.field === 'rpmPrimaryRecordId').dependency, 'legacyPublishedRpmPath');
  assert.equal(result.exceptions.find(row => row.field === 'decisiveStep').dependency, 'problemTypeKey');
});

test('a scope conflict blocks its descendants even when intermediate keys are absent', () => {
  const source = {
    curriculum: '2015', problemTypeKey: 'PT_2015', templateKey: 'TPL_2015',
    decisiveStep: '2015 approach', conditionKeys: ['COND_2015'], rpmPrimaryRecordId: 'REC_2015',
    difficultyBucket: 2, difficultyConfidence: 'high', defaultSelectable: false,
  };
  const result = apply(source, { curriculum: '2022', crossConceptKeys: ['REGISTERED'] });
  for (const field of ['problemTypeKey', 'templateKey', 'decisiveStep', 'conditionKeys', 'rpmPrimaryRecordId']) {
    assert.ok(!Object.hasOwn(result.metadata, field));
    const exception = result.exceptions.find(row => row.field === field);
    assert.equal(exception.dependency, 'curriculum');
    assert.equal(exception.dependencyReason, 'differentValues');
  }
  assert.equal(result.metadata.curriculum, '2022');
  assert.deepEqual(result.metadata.crossConceptKeys, ['REGISTERED']);
  assert.equal(result.metadata.difficultyBucket, 2);
  assert.equal(result.metadata.difficultyConfidence, 'high');
  assert.equal(result.metadata.defaultSelectable, false);
});

test('an explicit clear or failed type-parent fallback also reaches dependent rationale and conditions', () => {
  const source = { problemTypeKey: 'PT_B', decisiveStep: 'B approach', conditionKeys: ['COND_B'] };
  const cleared = apply(source, { clearedMetadataFields: ['standardUnitKey'] });
  assert.equal(cleared.metadata.standardUnitKey, null);
  for (const field of ['problemTypeKey', 'decisiveStep', 'conditionKeys']) {
    const exception = cleared.exceptions.find(row => row.field === field);
    assert.equal(exception.dependency, 'standardUnitKey');
    assert.equal(exception.dependencyReason, 'explicitClear');
  }
  const registryConflict = apply(source, { templateKey: 'TPL_A' });
  assert.equal(registryConflict.metadata.templateKey, 'TPL_A');
  for (const field of ['problemTypeKey', 'decisiveStep', 'conditionKeys']) {
    assert.ok(!Object.hasOwn(registryConflict.metadata, field));
    assert.equal(registryConflict.exceptions.find(row => row.field === field).dependency, 'templateParent');
  }
});

test('the core only accepts a resolved UID and matching stored or explicit identity', () => {
  assert.throws(() => projectUidMetadata({ ...id, questionUid: 'legacy' }, {}), /UNRESOLVED_QUESTION_IDENTITY/);
  assert.throws(() => projectUidMetadata(id, {}, { questionUid: uid2 }), /METADATA_UID_MISMATCH/);
  assert.throws(() => projectUidMetadata(id, { questionUid: uid2 }), /SOURCE_UID_MISMATCH/);
});

test('snapshot preview follows explicit moved UID, isolates unreadable source, and leaves tracked data untouched', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-uid-meta-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  function commit() {
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.test', 'commit', '-qm', 'test snapshot');
    return git('rev-parse', 'HEAD');
  }
  function write(name, contents) {
    const target = path.join(root, name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, contents);
  }
  const old = 'original/old.js';
  const broken = 'original/broken.js';
  const legacy = 'original/legacy.js';
  const uid3 = 'qid_v1_' + '3'.repeat(64);
  const id2 = { ...id, questionUid: uid2, sourceArchiveFile: legacy };
  git('init', '-q');
  write('archive/data/question_identity_map.json', JSON.stringify({
    schemaVersion: 'question-identity-map-v1', records: [{ ...id, sourceArchiveFile: old }, id2],
    explicitSourceFiles: [old, file],
  }));
  write(SHARD_DIR + '/' + shardKey(old), JSON.stringify([{ ...id, sourceArchiveFile: old, problemTypeKey: 'PT_A' }]));
  write('archive/exams/' + file, 'window.examData = { questions: [{ id: 3, questionUid: "' + uid1 + '" }] };');
  write('archive/exams/' + broken, 'window.questionBank = [{');
  write('archive/exams/' + legacy, 'window.questionBank = [{id: 1, difficultyBucket: 2}];');
  const snapshot = commit();
  // The reader must consume the exact Git snapshot even if worktree contents disagree.
  write('archive/exams/' + file, 'window.questionBank = [];');
  const before = git('status', '--porcelain');
  const report = previewUidMetadata(root, [file, broken, legacy], { registry });
  assert.equal(report.projected.length, 1);
  assert.equal(report.projected[0].questionUid, uid1);
  assert.equal(report.projected[0].metadata.sourceArchiveFile, file);
  assert.equal(report.projected[0].metadata.sourceQuestionNo, '3');
  assert.equal(report.projected[0].metadata.problemTypeKey, 'PT_A');
  assert.deepEqual(report.errors.map(error => error.sourceArchiveFile), [broken, legacy]);
  const legacyReport = previewUidMetadata(root, [legacy], { snapshot, legacySnapshot: true, registry });
  assert.deepEqual(legacyReport.errors, []);
  assert.equal(legacyReport.projected[0].questionUid, uid2);
  assert.equal(legacyReport.projected[0].hasPublishedMetadata, false);
  assert.equal(legacyReport.projected[0].metadata.difficultyBucket, 2);
  assert.equal(git('status', '--porcelain'), before);
  assert.throws(() => previewUidMetadata(root, [legacy], { legacySnapshot: true, registry }), /LEGACY_PREVIEW_REQUIRES_EXPLICIT_SNAPSHOT/);

  // The previous source is deliberately omitted from this preview selection.
  write('archive/exams/' + file, 'window.questionBank = [{ id: 3, questionUid: "' + uid1 + '" }];');
  write('archive/exams/' + old, 'window.questionBank = [{ id: 1, questionUid: "' + uid1 + '" }];');
  write('archive/exams/' + legacy, 'window.questionBank = [{ id: 1, questionUid: "' + uid3 + '" }];');
  commit();
  const collision = previewUidMetadata(root, [file], { registry });
  assert.equal(collision.projected.length, 0);
  assert.match(collision.errors[0].error, /UID_STILL_AT_PREVIOUS_SOURCE/);
  const wrongExplicitUid = previewUidMetadata(root, [legacy], { registry });
  assert.equal(wrongExplicitUid.projected.length, 0);
  assert.match(wrongExplicitUid.errors[0].error, /UNENROLLED_EXPLICIT_UID_DIFFERS/);

  write('archive/exams/' + old, 'window.questionBank = [{ id: 1, questionUid: "' + uid3 + '" }];');
  commit();
  const verifiedMove = previewUidMetadata(root, [file], { registry });
  assert.deepEqual(verifiedMove.errors, []);
  assert.equal(verifiedMove.projected[0].metadata.problemTypeKey, 'PT_A');
});
