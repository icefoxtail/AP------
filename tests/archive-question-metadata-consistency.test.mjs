import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const runtime = fs.readFileSync(new URL('../archive/question-meta.js', import.meta.url), 'utf8');

test('runtime fills absent metadata and preserves authored fields when the sidecar disagrees', async () => {
  const recordedUnit = { subUnitKey: 'H15-SB-03-COMPOSITE_FUNCTION', subUnit: '합성함수' };
  const ref = {
    questionUid: 'fixture-composite-function',
    sourceArchiveFile: 'original/fixture.js',
    sourceOrdinal: 2,
  };
  const sidecar = {
    browserProjection: 'archive2-question-metadata-browser-v1',
    records: [{ ...ref, ...recordedUnit }],
  };
  const context = {
    window: {},
    document: { baseURI: 'https://archive.local/archive/mixer.html' },
    console,
    URL,
    fetch: async () => ({ ok: true, json: async () => sidecar }),
  };
  vm.runInNewContext(runtime, context, { filename: 'archive/question-meta.js' });
  assert.equal(await context.window.__ARCHIVE_METADATA_READY__, sidecar);
  const { getArchiveSubUnitLabel, mergeArchiveQuestionMetadata } = context.window;
  assert.equal(getArchiveSubUnitLabel(' H15-M2-03-DERIVATIVE ', 'fallback'), '미분');
  assert.equal(getArchiveSubUnitLabel('UNKNOWN', 'fallback'), 'fallback');

  const filled = mergeArchiveQuestionMetadata({}, { sourceArchiveFile: ref.sourceArchiveFile, sourceOrdinal: ref.sourceOrdinal });
  assert.equal(filled.subUnitKey, recordedUnit.subUnitKey);
  assert.equal(filled.subUnit, recordedUnit.subUnit);
  assert.equal(filled._archiveMetadataMergeStatus, undefined);

  const consistent = mergeArchiveQuestionMetadata(recordedUnit, { questionUid: ref.questionUid });
  assert.equal(consistent.subUnitKey, recordedUnit.subUnitKey);
  assert.equal(consistent.subUnit, recordedUnit.subUnit);
  assert.equal(consistent._archiveMetadataMergeStatus, undefined);

  const authored = { subUnitKey: 'AUTHOR-KEY', subUnit: '원문 소단원' };
  const conflict = mergeArchiveQuestionMetadata(authored, { questionUid: ref.questionUid });
  assert.equal(conflict.subUnitKey, 'AUTHOR-KEY');
  assert.equal(conflict.subUnit, '원문 소단원');
  assert.equal(conflict._archiveMetadataMergeStatus, 'SOURCE_CONFLICT_HOLD');
  assert.equal(conflict._archiveMetadataConflicts.subUnitKey.source, 'AUTHOR-KEY');
  assert.equal(conflict._archiveMetadataConflicts.subUnitKey.metadata, recordedUnit.subUnitKey);
  assert.equal(conflict._archiveMetadataConflicts.subUnit.source, '원문 소단원');
  assert.equal(conflict._archiveMetadataConflicts.subUnit.metadata, recordedUnit.subUnit);
  assert.equal(authored._archiveMetadataMergeStatus, undefined);
});
