const assert = require('assert');
const path = require('path');
const {
  parseAnswerChangesTsv, regradeItem, buildRegradePlan, buildApplySql
} = require(path.join(__dirname, '..', 'tools', 'assessment-regrade-preview.cjs'));

const tsv = [
  'packId\tno\tsourceFile\tsourceQuestionNo\tstemChoicesUnchanged\toldAnswer\tnewAnswer',
  'PACK_A\t2\tx.js\t13\tY\t④\t②',
  'PACK_A\t3\tx.js\t27\tY\t②\t⑤',
  'PACK_A\t5\tx.js\t9\tY\t③\t ③ '
].join('\n');
const changes = parseAnswerChangesTsv(tsv);
assert.strictEqual(changes.length, 3);
assert.deepStrictEqual(changes[0], { packId: 'PACK_A', no: 2, oldAnswer: '④', newAnswer: '②' });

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

// 전체 계획: 영향 없는 문항(4번)은 목록에 없고, 점수는 Worker 공식(round((n-오답)/n*100))
const rows = [
  row('s1', 1, 1), row('s1', 2, 1), row('s1', 3, 0, { student_answer: '⑤' }), row('s1', 4, 0),
  row('s2', 1, 1), row('s2', 2, 0), row('s2', 3, 1), row('s2', 4, 1)
];
const plan = buildRegradePlan(changes, rows, [
  { id: 's1', question_count: 4, score: 50 }, { id: 's2', question_count: 4, score: 75 }
]);
assert.ok(plan.items.every(item => item.orderNo !== 4));
assert.deepStrictEqual(plan.counts, { regraded: 1, inferred_wrong: 2, needs_paper: 1, unanswered: 0, same_answer: 0 });
const s1 = plan.sessionChanges.find(s => s.sessionId === 's1');
const s2 = plan.sessionChanges.find(s => s.sessionId === 's2');
assert.deepStrictEqual([s1.oldWrong, s1.newWrong, s1.oldScore, s1.newScore], [2, 2, 50, 50]);
assert.deepStrictEqual([s2.oldWrong, s2.newWrong, s2.oldScore, s2.newScore], [1, 2, 75, 50]);

const sql = buildApplySql(plan);
assert.ok(sql.startsWith('-- '));
assert.ok(/UPDATE assessment_result_items SET is_correct = 0, result_status = 'wrong'.*WHERE session_id = 's2' AND order_no = 3 AND is_correct = 1;/.test(sql));
assert.ok(/DELETE FROM wrong_answers WHERE session_id = 's1' AND question_id = '3';/.test(sql));
assert.ok(/UPDATE exam_sessions SET score = 50.*WHERE id = 's2';/.test(sql));
assert.ok(!/DROP|ALTER/i.test(sql));
assert.ok(buildApplySql(buildRegradePlan(changes, [], [])).includes('COMMIT;'));

console.log('assessment-regrade-preview: ok');
