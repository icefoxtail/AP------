import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { comparePilotRows, PILOT_SOURCE, renderPilotSummary } from '../tools/ci/archive-uid-shadow-report.mjs';
import { SHARD_DIR, shardKey } from '../archive/tools/meta-foundation/question-metadata-format.mjs';

const uid = digit => 'qid_v1_' + digit.repeat(64);

test('reports measured UID, catalog and 4slot differences, including duplicate and missing rows', () => {
  const sameUid = { questionUid: uid('1'), sourceOrdinal: 1, sourceQuestionNo: 1 };
  const entry = { enrolled: true, rows: [
    { ...sameUid, metadata: { difficultyBucket: 3 }, compact: { given: ['written'] } },
    { questionUid: uid('2'), sourceOrdinal: 2, sourceQuestionNo: 2 },
  ] };
  const comparison = comparePilotRows(entry, {
    identity: [{ ...sameUid, sourceQuestionNo: '1' }, { questionUid: uid('3'), sourceOrdinal: 3 }],
    catalog: [{ ...sameUid, difficultyBucket: 4 }, { questionUid: uid('2') }, { questionUid: uid('2') }, {}],
    fourSlot: [{ ...sameUid, given: ['different'] }],
  });
  assert.deepEqual(comparison.identity.leftOnly, [uid('2')]);
  assert.deepEqual(comparison.identity.rightOnly, [uid('3')]);
  assert.deepEqual(comparison.identity.differences, []);
  assert.deepEqual(comparison.catalog.differences, [{ questionUid: uid('1'), fields: ['difficultyBucket'] }]);
  assert.deepEqual(comparison.catalog.rightDuplicateUids, [uid('2')]);
  assert.equal(comparison.catalog.rightInvalidUids, 1);
  assert.deepEqual(comparison.fourSlot.differences, [{ questionUid: uid('1'), fields: ['given'] }]);
});

test('compares the general search PT/TPL with catalog hint fallback and strict-value precedence', () => {
  const hintOnly = { questionUid: uid('1'), sourceOrdinal: 1, sourceQuestionNo: 1 };
  const strict = { questionUid: uid('2'), sourceOrdinal: 2, sourceQuestionNo: 2 };
  const entry = { enrolled: true, rows: [
    { ...hintOnly, metadata: { problemTypeKey: 'PT_A', templateKey: 'TPL_A' } },
    { ...strict, metadata: { problemTypeKey: 'PT_B', templateKey: 'TPL_B' } },
  ] };
  const comparison = comparePilotRows(entry, {
    identity: [hintOnly, strict],
    catalog: [
      { ...hintOnly, problemTypeKey: null, templateKey: '', metaHintPT: ' PT_A ', metaHintTPL: 'TPL_A' },
      { ...strict, problemTypeKey: 'PT_C', templateKey: 'TPL_B', metaHintPT: 'PT_B', metaHintTPL: 'TPL_C' },
    ],
    fourSlot: [],
  });
  assert.equal(comparison.catalog.differences.length, 2);
  assert.equal(comparison.effectiveSearch.compared, 2);
  assert.deepEqual(comparison.effectiveSearch.differences, [{ questionUid: uid('2'), fields: ['problemTypeKey'] }]);
});

test('labels an unenrolled 4slot comparison as unavailable and records both SHAs', () => {
  const item = { questionUid: uid('1'), sourceOrdinal: 1, sourceQuestionNo: '1' };
  const comparison = comparePilotRows({ enrolled: false, rows: [item] }, {
    identity: [item], catalog: [item], fourSlot: [item],
  });
  assert.deepEqual(comparison.fourSlot, {
    leftRows: 0, rightRows: 1, compared: 0, unavailable: 'shadow compact UID binding is not enrolled',
  });
  const report = renderPilotSummary({
    source: PILOT_SOURCE, from: 'a'.repeat(40), to: 'b'.repeat(40), enrolled: false,
    counts: { added: 0, updated: 0, preserved: 1, retired: 0 },
    inputs: { status: 'PRIOR_UIDS_PRESERVED_UNENROLLED', changed: [{ kind: 'shard' }] }, retirementCandidates: [],
    committedEnrollment: { before: false, after: true },
    committedInputEvidence: { after: { fourSlotCompact: { status: 'differs' } } },
    canonicalDelta: { identity: comparison.identity }, focusedComparison: comparison,
  });
  assert.match(report, new RegExp('Before .?' + 'a'.repeat(40)));
  assert.match(report, new RegExp('After .?' + 'b'.repeat(40)));
  assert.match(report, /shadow compact UID binding is not enrolled/);
  assert.match(report, /committed identity map false → true/);
  assert.match(report, /target commit may precede writer output/);
  assert.match(report, /does not establish catalog metadata freshness/);
  assert.match(report, /### General search PT\/TPL/);
});

test('the workflow uses the fixed source, exact shard and read-only runner contract', () => {
  const workflow = fs.readFileSync(new URL('../.github/workflows/archive-uid-shadow.yml', import.meta.url), 'utf8');
  const triggers = workflow.split('    paths:')[1].split('  workflow_dispatch:')[0]
    .split(/\r?\n/).map(line => line.match(/^\s+- '(.+)'$/)?.[1]).filter(Boolean);
  assert.deepEqual(triggers.filter(input => input.startsWith('archive/exams/') || input.startsWith('archive/data/')), [
    'archive/exams/' + PILOT_SOURCE,
    'archive/data/item-4slot/' + PILOT_SOURCE.replace(/\.js$/, '.4slot.json'),
    SHARD_DIR + '/' + shardKey(PILOT_SOURCE),
  ]);
  assert.match(workflow, /push:\s*branches: \[main\]/);
  assert.match(workflow, /runs-on: \[self-hosted, archive-registration-pilot\]/);
  assert.match(workflow, /permissions:\s*contents: read/);
  assert.match(workflow, /persist-credentials: false/);
  assert.match(workflow, /github\.ref == 'refs\/heads\/main'/);
  assert.match(workflow, /timeout-minutes: 45/);
  assert.match(workflow, /tee -a "\$GITHUB_STEP_SUMMARY" \| sed/);
});
