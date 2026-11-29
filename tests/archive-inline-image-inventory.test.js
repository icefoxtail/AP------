const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..');

test('archive/exams questionBank inline image inventory validates production image references', async () => {
  // Original exams use the student-facing assets/images contract. Textbook
  // source folders keep qNN image files beside their source JS.
  const { archiveRelativeImagePath, buildInlineImageInventoryReport } = await import('../archive/tools/build-inline-image-inventory.mjs');
  // 2026-10-30 user decision: this test validates defect invariants only. It
  // no longer pins snapshot totals (production/extension/qImage counts) and no
  // longer requires docs/reports/archive-inline-image-inventory-20260915.json to
  // equal the live inventory; that report stays as a historical snapshot, so an
  // exam publish that adds an inline image does not turn CI red without a defect.
  const generated = buildInlineImageInventoryReport();

  // 5 = the four earlier fixture images plus test-fixtures/render-image-fault.js (one inline figure for the missing-figure check).
  assert.equal(generated.testFixtureTotal, 5);
  assert.equal(generated.validation.relativePathInvalidCount, 0);
  assert.equal(generated.validation.errorCount, 0);
  assert.equal(generated.validation.missingProductionAssetCount,
    generated.records.filter(row => !row.testFixture && !row.assetExists).length);
  assert.ok(generated.records.every(row => row.relativePathValid));
  const textbookRows = generated.records.filter(row => row.file.startsWith('textbooks/'));
  assert.ok(textbookRows.length > 0);
  assert.ok(textbookRows.every(row => /^q\d+\.(?:png|jpe?g|webp|svg)$/i.test(row.src) && row.assetExists));
  const knownMissing = JSON.parse(fs.readFileSync(path.join(root, 'archive', 'data', 'inline-image-known-missing-v1.json'), 'utf8'));
  assert.equal(knownMissing.baselineMainSha, '96b40a5039d2457885b35f53e0482f334d110033');
  // Current missing production assets must be a subset (with multiplicity) of
  // the known list. Known entries that were restored are only warnings.
  const knownCounts = new Map();
  const keyOf = ({ file, questionId, src }) => JSON.stringify([file, String(questionId), src]);
  for (const reference of knownMissing.missing) knownCounts.set(keyOf(reference), (knownCounts.get(keyOf(reference)) || 0) + 1);
  const unlisted = [];
  for (const row of generated.records.filter(row => !row.testFixture && !row.assetExists)) {
    const key = keyOf(row);
    const left = knownCounts.get(key) || 0;
    if (left > 0) knownCounts.set(key, left - 1);
    else unlisted.push({ file: row.file, questionId: row.questionId, src: row.src });
  }
  assert.deepEqual(unlisted, [], 'missing production image assets must be listed in inline-image-known-missing-v1.json');
  if (generated.resolvedKnownMissing.length) {
    console.warn(`WARNING inline-image known-missing entries now resolved (owner may remove): ${JSON.stringify(generated.resolvedKnownMissing)}`);
  }
  assert.ok(generated.records.filter(row => !row.testFixture && row.assetExists).every(row => row.relativePathValid));
  const missingFixtureRows = generated.records.filter(row => row.testFixture && !row.assetExists);
  assert.equal(missingFixtureRows.length, 2,
    'missing images remain isolated to the two intentional test fixtures (readiness, missing-figure)');
  assert.ok(missingFixtureRows.some(row => row.file === 'test-fixtures/render-image-fault.js'),
    'the missing-figure fixture is one of them');

  const q9 = generated.records.find(row => row.file === 'original/high/h2/2mid/25_제일고_2학기_중간_고2_수학II.js' && row.questionId === 9);
  assert.deepEqual(q9, { file: 'original/high/h2/2mid/25_제일고_2학기_중간_고2_수학II.js', questionId: 9, sourceOrdinal: 9,
    src: 'assets/images/25_제일고_2학기_중간_고2_수학II/q9.png', extension: '.png', qImagePresent: false,
    contentInlineImage: true, testFixture: false, relativePathValid: true, assetExists: true });

  const correctedExamPath = 'original/high/h2/1mid/24_순천여고_1학기_중간_고2_확률과통계.js';
  const correctedWindow = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, 'archive', 'exams', correctedExamPath), 'utf8'),
    { window: correctedWindow }, { filename: correctedExamPath, timeout: 5000 });
  for (const questionId of [12, 16, 20, 23]) {
    const question = correctedWindow.questionBank.find(row => row.id === questionId);
    assert.ok(question, `q${questionId} is in the current source`);
    const inline = generated.records.filter(row => row.file === correctedExamPath && row.questionId === questionId);
    const fieldPath = question.image ? archiveRelativeImagePath(question.image) : null;
    // Q12's corrected text contains all of its own conditions. The other sample questions still need a figure.
    if (questionId !== 12) assert.ok(question.image || inline.length, `q${questionId} has a question image`);
    if (!question.image) continue;
    assert.ok(fieldPath && fs.statSync(fieldPath).isFile(), `q${questionId} question image exists`);
    assert.ok(inline.every(row => archiveRelativeImagePath(row.src) !== fieldPath), `q${questionId} does not duplicate its image in the stem`);
  }

  const q8 = generated.records.find(record => record.file === 'original/high/h2/1mid/24_순천고_1학기_중간_고2_확률과통계.js'
    && record.questionId === 8);
  assert.equal(q8?.src, 'assets/images/24_순천고_1학기_중간_고2_확률과통계/q08-source-correction.png');
  assert.equal(q8?.assetExists, true);

  assert.ok(generated.records.filter(record => record.qImagePresent).every(record => record.relativePathValid));

  // 반입 도구가 쓴 `archive/assets/images/…`도 화면이 같은 주소로 푸므로(tests/archive-asset-base.test.js) 같은 그림으로 센다.
  const sample = '24_순천고_1학기_중간_고2_확률과통계/q08-source-correction.png';
  assert.equal(archiveRelativeImagePath(`archive/assets/images/${sample}`), archiveRelativeImagePath(`assets/images/${sample}`));
  assert.ok(archiveRelativeImagePath(`assets/images/${sample}`));
  assert.equal(archiveRelativeImagePath('archive/assets/images/../../etc/passwd'), false);

  const check = spawnSync(process.execPath, ['archive/tools/build-inline-image-inventory.mjs', '--check'], {
    cwd: root,
    encoding: 'utf8'
  });
  assert.equal(check.status, 0, check.stdout || check.stderr);
});
