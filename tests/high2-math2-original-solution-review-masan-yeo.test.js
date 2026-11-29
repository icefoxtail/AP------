const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const archiveFile = 'original/high/h2/2mid/25_매산여고_2학기_중간_고2_수학II.js';
const examPath = path.join(root, 'archive', 'exams', archiveFile);
const assetDir = path.join(root, 'archive', 'assets', 'images', '25_매산여고_2학기_중간_고2_수학II');

function load(file) {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), context, { filename: file, timeout: 3000 });
  return context.window.questionBank;
}

// Integrity only (no question count, unit key or figure file name is pinned: they may change by the normal
// fix flow). Every question has a solution, ids run 1..n, and every referenced figure exists.
test('25 매산여고 수학II 원본: 모든 문항에 해설이 있고, 참조한 그림이 있다', () => {
  const questions = load(examPath);
  assert.ok(Array.isArray(questions) && questions.length > 0);
  assert.deepEqual(Array.from(questions, q => Number(q.id)), Array.from({ length: questions.length }, (_, i) => i + 1));
  assert.ok(questions.every(q => String(q.solution || '').trim().length > 0), 'every question has a solution');
  for (const q of questions) {
    for (const ref of [q.image, q.solutionImage]) {
      if (typeof ref === 'string' && ref.startsWith('assets/')) {
        assert.ok(fs.existsSync(path.join(root, 'archive', ref)), `q${q.id}: missing ${ref}`);
      }
    }
  }
  assert.ok(fs.existsSync(assetDir));
});

test('q2/q13 visual semantic mutations fail the common comparator', async () => {
  const { compareVisualFacts } = await import('../archive/tools/pipeline-core/visual.mjs');
  const { fact } = await import('../archive/tools/pipeline-core/tests/fixture.mjs');
  for (const id of [2, 13]) {
    const expected = fact(`25-maesan-yeogo-math2-q${id}`);
    const observed = structuredClone(expected);
    observed.semantic.maximumIntersection += 1;
    assert.equal(compareVisualFacts(expected, observed).status, 'FAIL', `q${id} mutation must fail`);
  }
});
