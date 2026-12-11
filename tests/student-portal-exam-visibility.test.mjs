import assert from 'node:assert/strict';
import test from 'node:test';
import { gradingFixture, MAESAN, marksFor, mutation, studentKey } from './helpers/exam-grading-worker.mjs';
import { gradingPaper, writeGrades } from '../apmath/worker-backup/worker/helpers/exam-grading-store.js';

const assignmentRoot = 'class-exam-assignments';
const visibility = id => `${assignmentRoot}/${id}/student-visibility`;
const studentRoot = 'student-portal';
const check = (result, status) => {
  assert.equal(result.status, status, JSON.stringify(result.body));
  return result.body;
};

test('a stored unit assignment releases only the selected class and roster', async t => {
  const { api, all, db, fetch } = await gradingFixture(t);
  await db.prepare("UPDATE students SET status='재원'").run();
  const issue = async (class_id, student_ids, student_hidden) => {
    const response = await fetch('http://localhost/api/' + assignmentRoot, {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + Buffer.from('admin:grading-test-password').toString('base64'),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        class_id, student_ids, student_hidden, exam_title: '선택 출제',
        exam_date: '2026-12-08', question_count: 1, archive_file: 'MIXED:visibility-test',
        source_type: 'mixed', mixed_payload_json: JSON.stringify({ questions: [{ qid: 1, question: 'Fixture' }], meta: {} }),
      }),
    });
    return { status: response.status, body: await response.json() };
  };
  const list = async (student, query = '') => check(await api('GET',
    `${studentRoot}/exams?student_id=${student}${query}`, undefined, null, studentKey(student)), 200).exams;
  const d1Roster = id => all('SELECT student_id FROM class_exam_assignment_recipients WHERE assignment_id=?', id);

  check(await issue('c', ['foreign'], false), 409);
  assert.equal((await all('SELECT id FROM class_exam_assignments')).length, 0);
  const first = await issue('c', ['s01'], true);
  assert.ok([200, 502].includes(first.status), JSON.stringify(first.body));
  const a = first.body.assignment.id;
  assert.equal(first.body.saved, true);
  assert.equal(first.body.assignment.student_hidden, 1);
  assert.deepEqual(await d1Roster(a), [{ student_id: 's01' }]);
  const second = await issue('other', ['foreign'], false);
  assert.ok([200, 502].includes(second.status), JSON.stringify(second.body));
  const b = second.body.assignment.id;
  assert.notEqual(a, b);
  const panel = classId => `${assignmentRoot}/student-visibility?class=${classId}`;
  check(await api('GET', `${assignmentRoot}/student-visibility`), 400);
  check(await api('GET', panel('other')), 403);
  const digest = await api('GET', panel('c'));
  assert.deepEqual(check(digest, 200).assignments.map(row => row.id), [a]);
  assert.deepEqual(await list('s01'), []);
  assert.deepEqual(await list('s01', '&assignment_id=' + a), []);
  const home = await api('GET', `${studentRoot}/home?student_id=s01`, undefined, null, studentKey('s01'));
  assert.deepEqual(check(home, 200).class_exam_assignments, []);
  assert.equal((await list('foreign'))[0].assignment_id, b);
  check(await api('GET', `${studentRoot}/exam-pdf?student_id=s01&assignment_id=${a}`,
    undefined, null, studentKey('s01')), 404);
  check(await api('PATCH', visibility(a), { student_hidden: false }, 'outsider'), 403);
  check(await api('PATCH', visibility(a), { student_hidden: 1 }), 400);

  for (let attempt = 0; attempt < 2; attempt++) {
    assert.equal(check(await api('PATCH', visibility(a), { student_hidden: false }), 200).assignment.student_hidden, 0);
  }
  const publishedExam = (await list('s01'))[0];
  assert.equal(publishedExam.assignment_id, a);
  assert.deepEqual(JSON.parse(publishedExam.mixed_payload_json).questions, [{ qid: 1, question: 'Fixture' }]);
  assert.deepEqual(check(await api('GET', panel('c')), 200).assignments.map(row => [row.id, row.student_hidden]), [[a, 0]]);
  assert.deepEqual(await list('s02'), []);
  const replay = await issue('c', ['s01'], true);
  assert.ok([200, 502].includes(replay.status));
  assert.equal(replay.body.assignment.id, a);
  assert.equal(replay.body.assignment.student_hidden, 0);
  check(await issue('c', ['s01', 's02'], true), 409);
  assert.deepEqual(await d1Roster(a), [{ student_id: 's01' }]);

  check(await api('PATCH', visibility(a), { student_hidden: true }), 200);
  assert.deepEqual(await list('s01'), []);
  assert.equal((await list('foreign'))[0].assignment_id, b);

  const history = JSON.stringify(Array.from({ length: 80 }, (_, i) => i + 1));
  await db.batch([
    db.prepare(`INSERT INTO class_exam_assignments
      (id, class_id, exam_title, exam_date, created_at, student_hidden)
      SELECT 'past-' || value, 'c', '지난 시험 ' || value, '2000-01-01',
             datetime('2000-01-01', '+' || value || ' seconds'), value % 2
      FROM json_each(?)`).bind(history),
    db.prepare(`INSERT INTO class_exam_assignment_recipients (assignment_id, student_id)
      SELECT 'past-' || value, 's03' FROM json_each(?)`).bind(history),
  ]);
  const shortlist = check(await api('GET', panel('c')), 200).assignments;
  assert.deepEqual(shortlist.map(row => row.id), [a, 'past-79', 'past-77']);
  assert.ok(shortlist.every(row => row.class_id === 'c'));
  assert.deepEqual(check(await api('GET', panel('other'), undefined, 'outsider'), 200).assignments.map(row => row.id), [b]);
});

test('hiding a managed exam keeps its submitted score and blocks concurrent student writes', async t => {
  const { api, db, all, seedPaper } = await gradingFixture(t);
  const id = 'published-then-hidden';
  await seedPaper(id, MAESAN);
  const items = marksFor(MAESAN);
  const studentWrite = (method, student, body) => api(method, `${studentRoot}/omr-submit`, {
    assignment_id: id, student_id: student, student_token: studentKey(student), ...body,
  }, null);
  const score = check(await studentWrite('POST', 's01', mutation({ items })), 201).session.score;
  const assignment = await db.prepare('SELECT * FROM class_exam_assignments WHERE id=?').bind(id).first();
  const paper = await gradingPaper({ DB: db }, assignment);
  assert.equal(assignment.student_hidden, 0);

  const guardedDb = {
    prepare: db.prepare.bind(db),
    async batch(statements) {
      check(await api('PATCH', visibility(id), { student_hidden: true }), 200);
      return db.batch(statements);
    },
  };
  await assert.rejects(writeGrades({ DB: guardedDb }, {
    assignment, paper, studentId: 's02', operation: 'student_submit', input: mutation({ items }),
  }), /FORBIDDEN/);
  check(await studentWrite('POST', 's02', mutation({ items })), 404);
  check(await studentWrite('PATCH', 's01', mutation({ items })), 404);
  const result = check(await api('GET', `${studentRoot}/exams?student_id=s01&assignment_id=${id}`,
    undefined, null, studentKey('s01')), 200).exams[0];
  assert.equal(result.score, score);
  assert.equal(result.is_review_only, true);
  assert.equal(result.can_edit, false);
  assert.equal(result.mixed_payload_json, '');
  assert.equal(result.archive_file, '');
  assert.deepEqual(result.grading.rubric, []);
  assert.deepEqual(await all('SELECT student_id, score FROM exam_sessions WHERE assignment_id=?', id), [{ student_id: 's01', score }]);

  await db.prepare('UPDATE class_exam_assignments SET cancelled_at=CURRENT_TIMESTAMP WHERE id=?').bind(id).run();
  check(await api('PATCH', visibility(id), { student_hidden: false }), 409);
  await db.prepare("INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date) VALUES ('no-roster','c','미확정','2026-12-10')").run();
  check(await api('PATCH', visibility('no-roster'), { student_hidden: true }), 409);
});
