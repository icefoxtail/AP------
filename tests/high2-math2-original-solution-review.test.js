const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const archiveFile = 'original/high/h2/2mid/25_제일고_2학기_중간_고2_수학II.js';
const examPath = path.join(root, 'archive', 'exams', archiveFile);
const assetDir = path.join(root, 'archive', 'assets', 'images', '25_제일고_2학기_중간_고2_수학II');

function loadQuestionBank(file) {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), context, { filename: file, timeout: 3000 });
  return context.window.questionBank;
}

// Integrity only (no question count, wording, figure file name or unit key is pinned: they may change by the
// normal fix flow). Every question has a solution, ids run 1..n, every referenced figure exists, and the
// question index carries the same questions.
test('25 제일고 수학II 원본: 모든 문항에 해설이 있고, 참조한 그림이 있고, 색인이 같은 문항을 싣는다', () => {
  const questions = loadQuestionBank(examPath);
  assert.ok(Array.isArray(questions) && questions.length > 0);
  assert.deepEqual(Array.from(questions, question => Number(question.id)), Array.from({ length: questions.length }, (_, index) => index + 1));
  assert.ok(questions.every(question => String(question.solution || '').trim().length > 0), 'every question has a solution');
  for (const question of questions) {
    for (const ref of [question.image, question.solutionImage]) {
      if (typeof ref === 'string' && ref.startsWith('assets/')) {
        assert.ok(fs.existsSync(path.join(root, 'archive', ref)), `q${question.id}: missing ${ref}`);
      }
    }
  }
  assert.ok(fs.existsSync(assetDir));

  const indexContext = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'archive', 'question-index.js'), 'utf8'), indexContext, { timeout: 3000 });
  const indexed = indexContext.window.questionIndex.filter(question => question.sourceFile === archiveFile);
  assert.deepEqual(Array.from(indexed, question => Number(question.id)).sort((a, b) => a - b), Array.from(questions, question => Number(question.id)));
  for (const question of questions.filter(row => row.solutionImage)) {
    assert.equal(indexed.find(row => Number(row.id) === Number(question.id)).hasSolutionImage, true, `q${question.id}`);
  }
});

test('visual semantic mutation is rejected by the common comparator', async () => {
  const { compareVisualFacts } = await import('../archive/tools/pipeline-core/visual.mjs');
  const { fact } = await import('../archive/tools/pipeline-core/tests/fixture.mjs');
  for (const qid of [16, 17, 20]) {
    const expected = fact(`25-jeil-math2-q${qid}`);
    const observed = structuredClone(expected);
    observed.semantic.maximumIntersection += 1;
    assert.equal(compareVisualFacts(expected, observed).status, 'FAIL', `q${qid} mutation must fail`);
  }
});
