const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const archive = require('../apmath/student/archive-review-output.js');
const study = require('../apmath/student/self-study-view.js');
const journal = require('../apmath/student/wrong-review-record.js');
const html = fs.readFileSync(path.join(__dirname, '../apmath/student/index.html'), 'utf8');

function helpers() {
  const ctx = vm.createContext({
    escapeHtml: value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
    localStorage: { setItem: () => assert.fail('no assignment may be written to localStorage') },
  });
  for (const name of ['assignmentPaperUnavailable', 'assignmentPaperBody', 'isOmrReviewAvailable',
    'buildOmrReviewUrl', 'restoreMixedOmrPayload', 'renderOmrPdfAction', 'renderOmrReviewActions']) {
    const source = html.match(new RegExp('function ' + name + '\\([^\\n]+\\{[\\s\\S]*?\\n    \\}'));
    assert.ok(source, name);
    vm.runInContext(source[0], ctx);
  }
  return ctx;
}
function exam(released = false) {
  const question = { id: 1, content: '', question: '\\(x < y\\)일 때', choices: ['1', '② 2'], long: false };
  if (released) Object.assign(question, { answer: '답안', solution: '풀이' });
  return {
    assignment_id: 'fixture', question_count: 1, source_type: 'd09_restricted_v1',
    archive_file: 'MIXED:stale', pdf_ready: true, pdf_status: 'ready',
    answer_visibility: released ? 'released' : 'withheld',
    mixed_payload_json: JSON.stringify({ meta: {
      sourceKind: released ? 'assignment-answers-released-v1' : 'assignment-exam-only-v1',
      includeQr: false, qpp: 4, title: '시험',
    }, questions: [question] }),
  };
}

test('only the exact view for the current disclosure state is shown', () => {
  const page = helpers(), held = exam(), released = exam(true);
  const problem = page.assignmentPaperBody(held, 'exam');
  assert.match(problem, /선생님이 정답·해설을 공개하면 채점할 수 있어요/);
  assert.match(problem, /\$x &lt; y\$/);
  assert.match(problem, /① 1/);
  assert.match(problem, /② 2/);
  assert.doesNotMatch(problem, /② ②|답안|풀이/);
  for (const mode of ['ans', 'sol', 'other']) assert.equal(page.assignmentPaperBody(held, mode), '');
  assert.equal(page.renderOmrReviewActions(held), '');
  assert.equal(page.assignmentPaperBody({ ...held, mixed_payload_json: released.mixed_payload_json }, 'exam'), '');
  assert.equal(page.assignmentPaperBody({ ...released, mixed_payload_json: held.mixed_payload_json }, 'ans'), '');
  assert.equal(page.assignmentPaperBody({ ...released, answer_visibility: undefined }, 'exam'), '');
  for (const key of ['is_excluded', 'is_review_only', 'is_cancelled', 'is_replaced', 'student_hidden']) {
    assert.equal(page.assignmentPaperBody({ ...released, [key]: true }, 'sol'), '');
  }
  assert.match(page.renderOmrReviewActions(released), /시험지 보기.*정답 보기.*해설 보기/);
  assert.doesNotMatch(page.assignmentPaperBody(released, 'exam'), /답안|풀이/);
  assert.match(page.assignmentPaperBody(released, 'ans'), /답안/);
  assert.doesNotMatch(page.assignmentPaperBody(released, 'ans'), /풀이/);
  assert.match(page.assignmentPaperBody(released, 'sol'), /풀이/);
});

test('restricted views never publish to the archive, fetch a source, restore old storage or use a stale PDF', async () => {
  const page = helpers();
  for (const row of [exam(), exam(true)]) {
    for (const mode of ['exam', 'ans', 'sol']) {
      assert.equal(page.buildOmrReviewUrl(row, mode), '');
      await assert.rejects(archive.prepare(row, mode), /STUDENT_VIEW_ONLY/);
      await assert.rejects(archive.prepare({ mixed_payload_json: row.mixed_payload_json }, mode), /STUDENT_VIEW_ONLY/);
    }
    assert.equal(page.restoreMixedOmrPayload(row), false);
    assert.equal(page.renderOmrPdfAction(row), '');
    await assert.rejects(study.loadExamFile(row), /STUDENT_VIEW_ONLY/);
  }
  await assert.rejects(study.loadExamQuestions(exam()), /STUDENT_VIEW_ONLY/);
  const [question] = await study.loadExamQuestions(exam(true), { fetchImpl: () => assert.fail('no source fetch') });
  assert.equal(question.content, '\\(x < y\\)일 때');
  assert.equal(question.answer, '답안');
  assert.equal(question.solution, '풀이');
});

test('only current released attempts can enter the journal, without changing ordinary attempts', () => {
  const submission = { assignment_id: 'fixture', is_submitted: 1, session_id: 'session' };
  assert.equal(journal.writable({ ...submission, archive_file: 'existing.js' }), true);
  assert.equal(journal.writable({ ...exam(), ...submission }), false);
  assert.equal(journal.writable({ ...exam(true), ...submission, archive_file: '' }), true);
  assert.equal(journal.writable({ ...exam(true), ...submission, session_id: null }), false);
  assert.equal(journal.writable({ ...exam(true), ...submission, is_replaced: true }), false);
});
