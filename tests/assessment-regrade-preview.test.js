const assert = require('assert');
const path = require('path');
const { spawnSync } = require('node:child_process');
const {
  parseAnswerChangesTsv, regradeItem, buildRegradePlan
} = require(path.join(__dirname, '..', 'tools', 'assessment-regrade-preview.cjs'));

const tsv = [
  'packId\tno\tsourceFile\tsourceQuestionNo\tstemChoicesUnchanged\toldAnswer\tnewAnswer',
  'PACK_A\t2\tx.js\t13\tY\t④\t②',
  'PACK_A\t3\tx.js\t27\tY\t②\t⑤',
  'PACK_A\t5\tx.js\t9\tY\t③\t ③ ',
  'PACK_A\t6\tx.js\t10\tN\t③\t④',
  'PACK_A\t7\tx.js\t11\t\t⑤\t⑤'
].join('\n');
const changes = parseAnswerChangesTsv(tsv);
assert.strictEqual(changes.length, 5);
assert.deepStrictEqual(changes[0], { packId: 'PACK_A', no: 2, oldAnswer: '④', newAnswer: '②', sameQuestionAndChoices: true });
assert.throws(() => parseAnswerChangesTsv(`${tsv}\nPACK_A\t2\tx.js\t13\tY\t④\t②`), /duplicate/);
assert.throws(() => parseAnswerChangesTsv(`${tsv}\nPACK_A\t8\tx.js\t13\tY\t\t②`), /invalid/);

const row = (session, order, isCorrect, extra = {}) => ({
  session_id: session, order_no: order, pack_id: 'PACK_A', student_id: 'stu_test',
  is_correct: isCorrect, result_status: isCorrect === 1 ? 'correct' : isCorrect === 0 ? 'wrong' : 'unchecked',
  student_answer: null, ...extra
});

// 학생 답이 있고 새 정답과 같으면: 오답 → 정답
assert.deepStrictEqual(
  [regradeItem(row('s1', 2, 0, { student_answer: '②' }), changes[0]).status,
    regradeItem(row('s1', 2, 0, { student_answer: '②' }), changes[0]).newCorrect],
  ['regraded', 1]);
// 학생 답이 있고 옛 정답이면: 정답 → 오답
const toWrong = regradeItem(row('s1', 2, 1, { student_answer: '④' }), changes[0]);
assert.strictEqual(toWrong.changed, true);
assert.strictEqual(toWrong.newCorrect, 0);
// 학생 답이 없고 옛 기준 정답: 학생 답 = 옛 정답으로 추론 → 오답
assert.strictEqual(regradeItem(row('s1', 2, 1), changes[0]).status, 'inferred_wrong');
// 학생 답이 없고 옛 기준 오답: 알 수 없음, 바꾸지 않음
const unknown = regradeItem(row('s1', 2, 0), changes[0]);
assert.strictEqual(unknown.status, 'needs_paper');
assert.strictEqual(unknown.changed, false);
// 답을 안 쓴(채점 안 된) 경우: 바꾸지 않음
assert.strictEqual(regradeItem(row('s1', 2, null), changes[0]).status, 'unanswered');
// 옛/새 정답이 공백만 다르면 영향 없음
assert.strictEqual(regradeItem(row('s1', 5, 1), changes[2]).status, 'same_answer');
for (const change of changes.slice(3)) {
  const review = regradeItem(row('s1', change.no, 1, { student_answer: change.oldAnswer }), change);
  assert.strictEqual(review.status, 'needs_review');
  assert.strictEqual(review.changed, false);
}
assert.strictEqual(regradeItem(row('s1', 2, 1, { student_answer: '②' }), changes[0]).reason, 'stored_grade_inconsistent');

// 전체 계획: 영향 없는 문항(4번)은 목록에 없고, 점수는 Worker 공식(round((n-오답)/n*100))
const rows = [
  row('s1', 1, 1), row('s1', 2, 1), row('s1', 3, 0, { student_answer: '⑤' }), row('s1', 4, 0),
  row('s2', 1, 1), row('s2', 2, 0), row('s2', 3, 1), row('s2', 4, 1)
];
const plan = buildRegradePlan(changes, rows, [
  { id: 's1', question_count: 4, score: 50 }, { id: 's2', question_count: 4, score: 75 }
]);
assert.ok(plan.items.every(item => item.orderNo !== 4));
assert.deepStrictEqual(plan.counts, { regraded: 1, inferred_wrong: 2, needs_paper: 1, unanswered: 0, same_answer: 0, needs_review: 0 });
const s1 = plan.sessionChanges.find(s => s.sessionId === 's1');
const s2 = plan.sessionChanges.find(s => s.sessionId === 's2');
assert.strictEqual(s1.status, 'projected');
assert.deepStrictEqual([s1.oldWrong, s1.newWrong, s1.oldScore, s1.newScore], [2, 2, 50, 50]);
assert.deepStrictEqual([s2.status, s2.reason, s2.oldScore, s2.newScore], ['needs_review', 'item_review_required', 75, null]);

const full = rows.slice(0, 4);
const session = { id: 's1', question_count: 4, score: 50 };
for (const input of [full.slice(0, 3), [...full.slice(0, 3), full[2]],
  [...full.slice(0, 3), { ...full[3], order_no: 5 }], [...full.slice(0, 3), { ...full[3], result_status: 'partial' }]]) {
  const [review] = buildRegradePlan(changes, input, [session]).sessionChanges;
  assert.deepStrictEqual([review.reason, review.newScore], ['incomplete_result_snapshot', null]);
}
for (const sessionRows of [[], [session, session]]) {
  const [review] = buildRegradePlan(changes, full, sessionRows).sessionChanges;
  assert.deepStrictEqual([review.reason, review.newScore], ['missing_or_duplicate_session', null]);
}
for (const score of [null, 75]) {
  const [review] = buildRegradePlan(changes, full, [{ ...session, score }]).sessionChanges;
  assert.deepStrictEqual([review.reason, review.newScore], ['stored_score_mismatch', null]);
}
const [reviewOnly] = buildRegradePlan(changes, [row('s3', 2, 0)], [{ id: 's3', question_count: 1, score: 0 }]).sessionChanges;
assert.strictEqual(reviewOnly.status, 'needs_review');
const run = spawnSync(process.execPath, [path.join(__dirname, '..', 'tools', 'assessment-regrade-preview.cjs'), '--sql', 'out.sql'], { encoding: 'utf8' });
assert.strictEqual(run.status, 2);
assert.match(run.stderr, /invalid preview option: --sql/);

console.log('assessment-regrade-preview: ok');
