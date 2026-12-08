import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import { gradingFixture, MAESAN, marksFor, mutation, studentKey, version } from './helpers/exam-grading-worker.mjs';

test('concurrent D1 first writes admit one winner and replay receipts for reordered requests', async t => {
  const { api, all, seedPaper } = await gradingFixture(t);
  await seedPaper('race', MAESAN);
  const items = marksFor(MAESAN);
  const payload = body => ({ assignment_id: 'race', student_id: 's01', student_token: studentKey('s01'), ...body });
  const dispatch = (body, method = 'POST') => api(method, 'student-portal/omr-submit', payload(body), null);
  const first = mutation({ items });
  const second = mutation({ items: marksFor(MAESAN, null) });
  const outcomes = await Promise.all([dispatch(first), dispatch(second)]);
  assert.deepEqual(outcomes.map(row => row.status).sort(), [201, 409], JSON.stringify(outcomes));
  const index = outcomes.findIndex(row => row.status === 201);
  const winner = outcomes[index].body;
  const key = [first, second][index];
  assert.equal(outcomes[1 - index].body.code, 'STALE_REVISION');
  assert.equal(outcomes[1 - index].body.current.sid, winner.id);
  const edited = await dispatch(mutation({ changes: [{ order_no: 21, points: '4' }] }, version(winner.current)), 'PATCH');
  assert.equal(edited.status, 200, JSON.stringify(edited));
  const replay = await dispatch({ ...key, items: [...key.items].reverse(), score: 12 });
  assert.equal(replay.status, 201);
  assert.deepEqual(replay.body.session, winner.session);
  assert.equal(replay.body.replayed, true);
  assert.equal(replay.body.current.revision, 2);
  const wrong = await dispatch({ ...key, items: marksFor(MAESAN, '0') });
  assert.equal(wrong.status, 409);
  assert.equal(wrong.body.code, 'MUTATION_KEY_REUSED');
  assert.equal(wrong.body.current.revision, 2);
  assert.equal((await all("SELECT id FROM exam_sessions WHERE assignment_id='race'")).length, 1);
  assert.equal((await all("SELECT op FROM exam_grade_event WHERE a='race'")).length, 2);
  const retry = mutation({ changes: [] }, version(edited.body.current));
  const concurrentReplay = await Promise.all([dispatch(retry, 'PATCH'), dispatch(retry, 'PATCH')]);
  assert.ok(concurrentReplay.every(r => r.status === 200 && r.body.no_change && r.body.revision === 2));
  assert.equal(concurrentReplay.filter(r => r.body.replayed).length, 1);

  for (const [student_id, action] of [['s02', 'confirm'], ['s03', 'reset-input']]) {
    const write = (method, body) => api(method, 'student-portal/omr-submit',
      { assignment_id: 'race', student_id, student_token: studentKey(student_id), ...body }, null);
    const entry = await write('POST', mutation({ items }));
    assert.equal(entry.status, 201);
    const path = action === 'confirm' ? `exam-sessions/${entry.body.id}/confirm`
      : `class-exam-assignments/race/students/${student_id}/reset-input`;
    const expected = version(entry.body.current);
    const [student, teacher] = await Promise.all([
      write('PATCH', mutation({ changes: [{ order_no: 21, points: '4' }] }, expected)),
      api('POST', path, mutation({}, expected)),
    ]);
    assert.deepEqual([student.status, teacher.status].sort(), [200, 409], JSON.stringify([student, teacher]));
    const current = (await all("SELECT revision,state,locked_at FROM exam_grade_head WHERE a='race' AND t=?", student_id))[0];
    assert.equal(current.revision, 2);
    assert.equal(current.state, teacher.status === 200 && action === 'reset-input' ? 'reset' : 'submitted');
    assert.equal(Boolean(current.locked_at), teacher.status === 200 && action === 'confirm');
  }
});

test('25-student D1 bulk chunk preserves untouched editors and rolls back on the final SQL mark', async t => {
  const { db, api, all, seedPaper, students } = await gradingFixture(t, { size: 26 });
  await seedPaper('bulk', MAESAN);
  const [untouched, ...rest] = students;
  const seed = await api('POST', 'student-portal/omr-submit', {
    ...mutation({ items: marksFor(MAESAN) }), assignment_id: 'bulk', student_id: untouched, student_token: studentKey(untouched),
  }, null);
  assert.equal(seed.status, 201, JSON.stringify(seed));
  const rows = rest.map(student_id => ({ student_id, ...mutation({ items: marksFor(MAESAN, '4') }) }));
  const bulk = (input, key = randomUUID()) => api('POST', 'exam-sessions/bulk-omr', {
    assignment_id: 'bulk', rows: input, client_mutation_id: key,
  });
  const limit = await bulk([...rows, { student_id: untouched, ...mutation({ changes: [{ order_no: 1, correct: true }] }, version(seed.body.current)) }]);
  assert.equal(limit.status, 413);
  assert.equal(limit.body.code, 'BULK_CHUNK_REQUIRED');
  const key = randomUUID();
  await db.prepare(`CREATE TRIGGER fixture_last_mark BEFORE INSERT ON assessment_result_items
    WHEN NEW.student_id='s26' AND NEW.order_no=23 BEGIN SELECT RAISE(ABORT,'fixture last mark'); END`).run();
  const failed = await bulk(rows, key);
  assert.equal(failed.status, 500, JSON.stringify(failed));
  assert.equal((await all('SELECT * FROM exam_grade_mutation WHERE k=?', key)).length, 0);
  for (const table of ['exam_sessions', 'exam_grade_head', 'exam_grade_projection', 'exam_grade_event'])
    assert.equal((await all(`SELECT COUNT(*) AS n FROM ${table}`))[0].n, 1, table);
  assert.equal((await all('SELECT COUNT(*) AS n FROM assessment_result_items'))[0].n, 23);
  await db.prepare('DROP TRIGGER fixture_last_mark').run();
  const success = await bulk([{ student_id: untouched }, ...rows], key);
  assert.equal(success.status, 200, JSON.stringify(success));
  assert.equal(success.body.saved, 25);
  assert.deepEqual(await all("SELECT score,COUNT(*) AS n FROM exam_sessions_live WHERE student_id<>'s01' GROUP BY score"), [{ score: 94.4, n: 25 }]);
  const replay = await bulk(rows.toReversed().map(row => ({ ...row, items: row.items.toReversed() })), key);
  assert.equal(replay.status, 200);
  assert.equal(replay.body.replayed, true);
  assert.deepEqual(await all("SELECT locked_at,edits_used FROM exam_grade_head WHERE t='s01'"), [{ locked_at: null, edits_used: 0 }]);
  const entry = success.body.results.find(row => row.student_id === 's02');
  const head = success.body.current.find(row => row.student_id === 's02');
  const sameTotal = mutation({ assignment_id: 'bulk', student_id: 's02',
    changes: [{ order_no: 21, points: '5' }, { order_no: 22, points: '6' }] }, version(head));
  await db.prepare(`CREATE TRIGGER fixture_skip_session BEFORE UPDATE OF result_hash ON exam_sessions
    WHEN OLD.assignment_id='bulk' AND OLD.student_id='s02' BEGIN SELECT RAISE(IGNORE); END`).run();
  const ignored = await api('PATCH', 'exam-sessions/' + entry.id, sameTotal);
  assert.equal(ignored.status, 500, JSON.stringify(ignored));
  assert.deepEqual(await all('SELECT s.result_hash,p.input_hash,s.score,h.revision FROM exam_sessions s JOIN exam_grade_projection p ON p.sid=s.id JOIN exam_grade_head h ON h.sid=s.id WHERE s.id=?', entry.id),
    [{ result_hash: head.input_hash, input_hash: head.input_hash, score: 94.4, revision: head.revision }]);
  assert.equal((await all('SELECT * FROM exam_grade_mutation WHERE k=?', sameTotal.client_mutation_id)).length, 0);
  assert.equal((await all("SELECT COUNT(*) AS n FROM exam_grade_event WHERE a='bulk' AND t='s02'"))[0].n, 1);
  assert.deepEqual(await all('SELECT earned_x100 FROM assessment_result_items WHERE session_id=? AND order_no IN (21,22) ORDER BY order_no', entry.id),
    [{ earned_x100: 400 }, { earned_x100: 700 }]);
  await db.prepare('DROP TRIGGER fixture_skip_session').run();
  const edited = await api('PATCH', 'exam-sessions/' + entry.id, sameTotal);
  assert.equal(edited.status, 200);
  const swap = mutation({ assignment_id: 'bulk', student_id: 's02',
    changes: [{ order_no: 21, points: '4.5' }, { order_no: 22, points: '6.5' }] }, version(edited.body.current));
  const storedMarks = () => all(`SELECT earned_x100,result_status FROM assessment_result_items
    WHERE session_id=? AND order_no IN (21,22) ORDER BY order_no`, entry.id);
  const stored = await storedMarks();
  assert.deepEqual(stored, [
    { earned_x100: 500, result_status: 'partial' }, { earned_x100: 600, result_status: 'partial' },
  ]);
  await db.prepare(`CREATE TRIGGER fixture_skip_item BEFORE UPDATE OF earned_x100 ON assessment_result_items
    WHEN OLD.session_id='${entry.id}' AND OLD.order_no IN (21,22) BEGIN SELECT RAISE(IGNORE); END`).run();
  const ignoredMarks = await api('PATCH', 'exam-sessions/' + entry.id, swap);
  assert.equal(ignoredMarks.status, 500, JSON.stringify(ignoredMarks));
  assert.deepEqual(await storedMarks(), stored);
  assert.deepEqual(await all(`SELECT s.result_hash,p.input_hash,s.score,h.revision FROM exam_sessions s
    JOIN exam_grade_projection p ON p.sid=s.id JOIN exam_grade_head h ON h.sid=s.id WHERE s.id=?`, entry.id),
  [{ result_hash: edited.body.current.input_hash, input_hash: edited.body.current.input_hash, score: 94.4, revision: edited.body.current.revision }]);
  assert.equal((await all('SELECT * FROM exam_grade_mutation WHERE k=?', swap.client_mutation_id)).length, 0);
  assert.equal((await all("SELECT COUNT(*) AS n FROM exam_grade_event WHERE a='bulk' AND t='s02'"))[0].n, 2);
  await db.prepare('DROP TRIGGER fixture_skip_item').run();
  assert.equal((await api('PATCH', 'exam-sessions/' + entry.id, swap)).status, 200);
  assert.deepEqual(await storedMarks(), [
    { earned_x100: 450, result_status: 'partial' }, { earned_x100: 650, result_status: 'partial' },
  ]);
  assert.deepEqual(await all('PRAGMA foreign_key_check'), []);
});

test('an unavailable grading schema gates a marked paper and keeps untracked OMR compatible', async t => {
  const { db, api } = await gradingFixture(t, { ready: false });
  await db.batch([
    db.prepare(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,mixed_payload_json)
      VALUES ('managed','c','managed','2026-12-08',2,'{"meta":{"actual100":true}}'),
        ('untracked','c','untracked','2026-12-08',2,'')`),
    db.prepare(`INSERT INTO class_exam_assignment_recipients(assignment_id,student_id)
      VALUES ('managed','s01'),('untracked','s01')`),
  ]);
  const legacy = { student_id: 's01', student_token: studentKey('s01'), wrong_ids: [1] };
  const submit = (assignment_id, extra = {}) => api('POST', 'student-portal/omr-submit', { ...legacy, ...extra, assignment_id }, null);
  const managed = await submit('managed');
  assert.equal(managed.status, 503);
  assert.equal(managed.body.code, 'GRADE_SCHEMA_REQUIRED');
  assert.equal((await submit('untracked')).status, 200);
  assert.equal((await submit('untracked')).body.already_submitted, true);
  const conflicting = await submit('untracked', { wrong_ids: [] });
  assert.equal(conflicting.status, 409);
  assert.equal(conflicting.body.code, 'OMR_ALREADY_SUBMITTED');
});
