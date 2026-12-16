import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { applyD1Script } from './helpers/d1-fixture-sql.cjs';
import { gradingFixture, MAESAN, marksFor, mutation, studentKey, version } from './helpers/exam-grading-worker.mjs';
import { reviewProtection, listReviewEvents, reviewScope, teacherReview } from '../apmath/worker-backup/worker/helpers/student-wrong-review.js';
import journal from '../apmath/student/wrong-review-record.js';

const route = 'student-portal/wrong-review';
const assignment = 'wrong-note';
const detail = 'students/s01/detail-data';
const byClass = 'exam-sessions/by-class?class=c';
const exact = byClass + '&assignment=' + assignment;
const table = 'student_wrong_review_events';
const migration = readFileSync(new URL('../apmath/worker-backup/worker/migrations/20261216_student_wrong_review_events.sql', import.meta.url), 'utf8');
const learner = { student_id: 's01', student_token: studentKey('s01'), assignment_id: assignment };

function expect(result, status = 200) {
  assert.equal(result.status, status, JSON.stringify(result.body).slice(0, 600));
  return result.body;
}

function event(i, outcome = 'correct', extra = {}) {
  return { event_id: 'event-' + i, attempted_at: new Date(Date.UTC(2025, 11, 10, 9, 0, i)).toISOString(),
    mode: 'single', round_id: 'day1', original_no: 1, original_uid: 'w:1', question_uid: 'w:1',
    kind: 'original', outcome, ...extra };
}

async function start(t, graded = false) {
  const fixture = await gradingFixture(t, { size: 2, ready: graded });
  const { api, db, seedPaper } = fixture;
  if (graded) {
    await seedPaper(assignment, MAESAN);
  } else {
    await db.batch([
      db.prepare(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
        VALUES (?,'c','학생 복습','2026-12-16',4,'exams/original/paper.js')`).bind(assignment),
      db.prepare('INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES (?,?), (?,?)')
        .bind(assignment, 's01', assignment, 's02'),
    ]);
  }
  const submitted = expect(await api('POST', 'student-portal/omr-submit',
    { ...learner, ...(graded ? mutation({ items: marksFor(MAESAN, '4') }) : { wrong_ids: [1, 3] }) }, null), graded ? 201 : 200);
  const exam = expect(await api('GET', 'student-portal/exams?student_id=s01&assignment_id=' + assignment,
    undefined, null, learner.student_token)).exams[0];
  const sid = exam.session_id;
  const scope = graded ? { grade_scope: { round_no: exam.round_no, session_id: sid, input_hash: exam.grading.input_hash } } : { session_id: sid };
  const post = (events, extra = {}, who = null) => api('POST', route, { ...learner, ...scope, events, ...extra }, who);
  const read = (extra = '', id = 's01', token = studentKey(id)) => api('GET', route + '?student_id=' + id + extra, undefined, null, token);
  return { ...fixture, submitted, exam, read, post, sid, scope };
}

test('wrong review: a single legacy OMR feeds both modes, retries do not alter marks, and teachers see aggregates only', async t => {
  const { api, all, db, read, post, sid } = await start(t);
  const marks = () => all('SELECT * FROM exam_sessions WHERE id=?', sid);
  const before = await marks();
  assert.deepEqual(expect(await read()).events, []);
  const seen = event(1, 'started');
  expect(await post([seen]));
  assert.deepEqual(expect(await api('GET', exact)).review, []);
  const practice = { kind: 'direct', question_uid: 's:1:유사3.js:8', mode: 'batch', round_id: 'day2', pt: 'PT31', tpl: 'TPL23' };
  const batch = [event(2, 'unknown'), event(3, 'wrong', { picked: 3 }), event(4, 'viewed', { reason: 'calc', explanation_viewed: true }),
    event(5), event(6, 'wrong', practice), event(7, 'correct', practice),
    event(8, 'correct', { ...practice, kind: 'tpl', question_uid: 'ALITE-duplicate-safe' }),
    event(9, 'completed')];
  const ids = batch.map(e => e.event_id);
  for (const result of await Promise.all([post(batch), post(batch)])) assert.deepEqual(expect(result).event_ids, ids);
  expect(await post([batch[0], batch[0]]));
  const restored = expect(await read('&assignment_id=' + assignment)).events;
  assert.equal(restored.length, 9);
  assert.equal(restored[0].source_uid, 'qid_v1_' + createHash('sha256').update('original/paper.js#1').digest('hex'));
  assert.equal(restored[2].picked, 3);
  assert.equal(restored[3].reason, 'calc');
  assert.equal(restored[5].mode, 'batch');
  assert.equal(restored[5].round_id, 'day2');
  assert.ok(restored.every(e => e.session_id === sid && e.assignment_id === assignment && !e.grade_scope));
  const clash = await post([event(10), { ...batch[0], outcome: 'wrong' }]);
  assert.equal(expect(clash, 409).code, 'REVIEW_CONFLICT');
  assert.equal(expect(await read()).events.length, 9, 'an ID collision must not save the other events either');
  const observed = expect(await api('GET', exact));
  assert.equal(observed.review_available, true);
  assert.equal(observed.review.length, 1);
  const row = observed.review[0];
  assert.deepEqual([row.original_attempts,row.original_correct,row.practice_attempts,row.practice_correct,
    row.fresh_attempts,row.fresh_correct,row.unknown_count,row.wrong_count,row.repeat_wrong,row.last_reason,
    row.last_outcome,row.explanation_viewed,row.pt,row.tpl], [3,1,3,2,2,1,1,2,true,'calc','correct',true,'PT31','TPL23']);
  assert.deepEqual([row.direct_attempts,row.direct_correct,row.tpl_attempts,row.tpl_correct,row.pt_attempts,row.pt_correct],
    [2,1,1,1,0,0]);
  assert.equal(row.result_source, 'student_practice');
  assert.equal(row.session_id, sid);
  assert.ok(!('picked' in row) && !('body' in row));
  assert.deepEqual(expect(await api('GET', detail)).review, observed.review);
  assert.equal(expect(await api('GET', byClass)).assignments[0].review_students, 1);
  assert.deepEqual(await marks(), before);
  assert.deepEqual((await all('SELECT question_id FROM wrong_answers WHERE session_id=? ORDER BY question_id', sid))
    .map(row => String(row.question_id)), ['1', '3']);
  assert.deepEqual(await all('SELECT * FROM student_self_study_sets WHERE student_id=?', 's01'), []);
  expect(await post([event(10, 'viewed', { explanation_viewed: true })]));
  assert.equal(expect(await api('GET', detail)).review[0].last_reason, 'calc');
  expect(await post([event(11, 'viewed', { explanation_viewed: false, reason: null })]));
  assert.equal(expect(await api('GET', detail)).review[0].last_reason, null);
  const skewed = event(12, 'unknown', { attempted_at: '2099-11-01T00:00:00.000Z' });
  expect(await post([skewed]));
  const corrected = expect(await read()).events.at(-1);
  assert.ok(Math.abs(Date.parse(corrected.attempted_at) - Date.now()) < 60000);
  expect(await post([skewed]));
  assert.deepEqual(expect(await read()).events.at(-1), corrected);
  await db.prepare('UPDATE class_exam_assignments SET student_hidden=1 WHERE id=?').bind(assignment).run();
  assert.deepEqual(expect(await read()).events, []);
  expect(await post([event(13)]), 404);
});

test('wrong review: a legacy original tried on another assignment is not a new practice success', async t => {
  const { api, db, all, read, post } = await start(t);
  const uid = 'qid_v1_' + createHash('sha256').update('original/paper.js#1').digest('hex');
  const original = event(1, 'wrong');
  expect(await post([original]));
  const stored = () => all('SELECT question_uid,body FROM ' + table + ' WHERE event_id=?', original.event_id);
  const [saved] = await stored();
  assert.equal(saved.question_uid, uid);
  assert.equal(JSON.parse(saved.body).question_uid, 'w:1'); // original retry identity must be stable
  expect(await post([original]));
  assert.deepEqual(await stored(), [saved]);

  await db.batch([
    db.prepare(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
      VALUES ('second','c','다른 시험','2026-12-17',4,'exams/original/other.js')`),
    db.prepare("INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES ('second','s01')"),
  ]);
  const other = { ...learner, assignment_id: 'second' };
  expect(await api('POST', 'student-portal/omr-submit', { ...other, wrong_ids: [1] }, null));
  const session_id = expect(await api('GET', 'student-portal/exams?student_id=s01&assignment_id=second',
    undefined, null, learner.student_token)).exams[0].session_id;
  const repeat = event(2, 'correct', { kind: 'tpl', question_uid: uid });
  const unseen = event(3, 'correct', { kind: 'pt', question_uid: 'ALIVE-NEW' });
  expect(await post([repeat, unseen], { assignment_id: 'second', session_id }));
  const check = async () => {
    const events = expect(await read()).events;
    assert.equal(events[0].question_uid, uid);
    assert.deepEqual([...journal.firstAttempts(events)], [original.event_id, unseen.event_id]);
    const [row] = expect(await api('GET', byClass + '&assignment=second')).review;
    assert.deepEqual([row.practice_correct, row.fresh_attempts, row.fresh_correct], [2, 1, 1]);
  };
  await check();
  // An early journal may already hold the ordinal in its index as well as its body.
  await db.prepare("UPDATE " + table + " SET question_uid='w:1' WHERE event_id=?").bind(original.event_id).run();
  await check();
  expect(await post([original]));
  assert.equal((await stored())[0].body, saved.body);
});

test('wrong review: student, teacher, submission, wrong position, content and migration boundaries', async t => {
  const { api, db, post, all, read } = await start(t);
  expect(await post([event(1)], { student_token: '' }), 401);
  expect(await post([event(1)], {}, 'teacher'), 403);
  expect(await post([event(1)], { student_id: 's02', student_token: studentKey('s02') }), 409);
  expect(await post([event(1)], { student_id: 'foreign', student_token: studentKey('foreign') }), 404);
  expect(await post([event(1)], { session_id: 'no-such-session' }), 409);
  expect(await post([event(1, 'wrong', { original_no: 2, original_uid: 'w:2', question_uid: 'w:2' })]), 422);
  expect(await post([event(1, 'wrong', { original_uid: 'not-an-identity', question_uid: 'not-an-identity' })]), 422);
  for (const patch of [{ original_no: 0 }, { attempted_at: 'x' }, { question_uid: 'bad' },
    { picked: 0 }, { reason: 'a string' }, { outcome: 'maybe' }, { mode: 'bogus' }, { pt: '<script>' }])
    expect(await post([event(1, 'correct', patch)]), 400);
  expect(await post(Array.from({ length: 51 }, (_, i) => event(i))), 400);
  expect(await post([event(1, 'started', { payload: 'never-save-this', student_token: 'secret' })]));
  assert.ok(!JSON.stringify(expect(await read())).includes('never-save-this'));
  assert.deepEqual(expect(await read('', 's02')).events, []);
  expect(await read('', 's01', studentKey('s02')), 401);
  expect(await read('&cursor=-1'), 400);
  expect(await api('GET', exact, undefined, 'outsider'), 403);
  expect(await api('GET', detail, undefined, 'outsider'), 403);
  await db.prepare("INSERT INTO class_exam_assignment_exclusions(assignment_id,student_id) VALUES (?,'s01')").bind(assignment).run();
  expect(await post([event(3)]), 404);
  assert.deepEqual(expect(await read()).events, []);
  await db.prepare('DROP TABLE student_wrong_review_events').run(); // disposable local fixture only
  assert.equal(expect(await read()).code, 'FEATURE_UNAVAILABLE');
  assert.equal(expect(await post([event(1)])).code, 'FEATURE_UNAVAILABLE');
  assert.equal(expect(await api('GET', exact)).review_available, false);
  assert.equal(expect(await api('GET', detail)).review_available, false);
  assert.deepEqual(await all("SELECT name FROM sqlite_master WHERE name=?", table), []);
  const schema = readFileSync(new URL('../apmath/worker-backup/worker/schema.sql', import.meta.url), 'utf8');
  assert.ok(schema.includes(migration.trim()));
  await applyD1Script(db, migration);
  await applyD1Script(db, migration);
  assert.equal(expect(await api('GET', detail)).review_available, true);
  await db.prepare('DROP TABLE class_exam_assignment_recipients').run();
  assert.equal(expect(await read()).code, 'FEATURE_UNAVAILABLE');
});

test('wrong review: actual100 reset and stale devices cannot contaminate a new grade', async t => {
  const { db, api, all, read, post, scope, submitted } = await start(t, true);
  const grade = scope.grade_scope;
  expect(await post([event(0)], { grade_scope: { ...grade, input_hash: 'wrong' } }), 409);
  expect(await post([event(1, 'unknown')]));
  const restored = expect(await read()).events[0];
  assert.deepEqual(restored.grade_scope, grade);
  assert.match(restored.source_uid, /^qid_v1_[a-f0-9]{64}$/);
  expect(await post([event(2, 'wrong', { original_uid: restored.source_uid, question_uid: restored.source_uid })]));
  const rows = expect(await api('GET', detail)).review;
  assert.equal(rows.length, 1);
  assert.equal(rows[0].original_uid, restored.source_uid);
  assert.equal(rows[0].original_attempts, 2);
  assert.equal(rows[0].wrong_count, 1);
  expect(await api('POST', 'class-exam-assignments/' + assignment + '/students/s01/reset-input',
    mutation({}, version(submitted.current))));
  assert.equal(expect(await post([event(3)]), 409).code, 'STALE_ROUND');
  assert.deepEqual(expect(await read()).events, []);
  assert.deepEqual(expect(await api('GET', detail)).review, []);
  assert.equal((await all('SELECT COUNT(*) AS n FROM ' + table))[0].n, 2, 'previous journal retained, never rewritten');
});

test('wrong review: server paging is scoped and a mixed pending exam projects provenance without content', async t => {
  const { db, api, read, post } = await start(t);
  await db.batch([
    db.prepare(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file,mixed_payload_json)
      VALUES ('pending','c','미제출','2026-12-17',1,'MIXED:fixture',?)`).bind(JSON.stringify({
      questions: [{ questionUid: 'qid_v1_' + '1'.repeat(64), sourceArchiveFile: 'original/school.js',
        sourceOrdinal: 2, content: 'private stem', answer: 4, solution: 'secret' }],
    })),
    db.prepare("INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES ('pending','s01')"),
  ]);
  const notebook = expect(await api('GET', 'student-portal/exams?student_id=s01&notebook_offset=0', undefined, null, learner.student_token));
  assert.equal(notebook.review_protected_complete, true);
  assert.deepEqual(notebook.exams.map(e => [e.assignment_id, e.question_count]), [[assignment, 4]]);
  assert.equal(notebook.review_protected.length, 1);
  assert.deepEqual(JSON.parse(notebook.review_protected[0].mixed_payload_json).questions, [
    { questionUid: 'qid_v1_' + '1'.repeat(64), sourceArchiveFile: 'original/school.js', sourceOrdinal: 2 },
  ]);
  assert.equal(reviewProtection([{ archive_file: 'MIXED:x', mixed_payload_json: 'invalid' }]).review_protected_complete, false);
  for (const question of [{ questionUid: 'bogus' }, { generatedUid: 'ALITE-' }, { sourceQid: 'Q1' },
    { sourceArchiveFile: 'not-a-file', sourceOrdinal: 1 }]) {
    const pending = { archive_file: 'MIXED:x', question_count: 1, mixed_payload_json: JSON.stringify({ questions: [question] }) };
    assert.equal(reviewProtection([pending]).review_protected_complete, false);
  }
  const archived = { archive_file: 'original/school.js', mixed_payload_json: JSON.stringify({
    meta: { sourceKind: 'archive2-original', sourceArchiveFile: 'original/school.js' }, questions: [{ answer: 2 }],
  }) };
  assert.equal(reviewProtection([archived]).review_protected[0].mixed_payload_json, '');
  const aliased = reviewProtection([{ archive_file: 'MIXED:aliases', is_submitted: '0', question_count: 3, mixed_payload_json: JSON.stringify({
    questions: [{ _questionUid: 'qid_v1_' + '9'.repeat(64) }, { _sourceArchiveFile: 'a.js', sourceOrdinal: 5 },
      { sourceTextbookFile: 'b.js', _sourceQuestionOrdinal: 6 }],
  }) }]);
  assert.equal(aliased.review_protected_complete, true);
  assert.deepEqual(JSON.parse(aliased.review_protected[0].mixed_payload_json).questions, [
    { questionUid: 'qid_v1_' + '9'.repeat(64) }, { sourceArchiveFile: 'a.js', sourceOrdinal: 5 },
    { sourceArchiveFile: 'b.js', sourceOrdinal: 6 },
  ]);
  for (let i = 0; i <= 500; i += 50)
    expect(await post(Array.from({ length: i === 500 ? 1 : 50 }, (_, j) => event(i + j))));
  const first = expect(await read());
  assert.equal(first.events.length, 500);
  const second = expect(await read('&cursor=' + first.next_cursor));
  assert.deepEqual(second.events.map(e => e.event_id), ['event-500']);
  assert.equal(second.next_cursor, null);
  const plan = [];
  const measured = { prepare(sql) {
    if (!sql.includes('FROM student_wrong_review_events e')) return db.prepare(sql);
    return { bind(...args) { return { async all() {
    const rows = await db.prepare('EXPLAIN QUERY PLAN ' + sql).bind(...args).all();
    plan.push(...rows.results.map(r => r.detail));
    return db.prepare(sql).bind(...args).all();
  } }; } }; } };
  await listReviewEvents(measured, await reviewScope(db), learner.student_id, '', 0);
  assert.ok(plan.some(d => /SEARCH e USING INDEX idx_wrong_review_student_page/.test(d)), plan.join('\n'));
  assert.ok(!plan.some(d => /SCAN (e|w|s|a)$/.test(d)), plan.join('\n'));
  for (const filter of [{ classId: 'c', assignmentId: assignment }, { classId: 'c', counts: true }, { studentId: 's01' }]) {
    plan.length = 0;
    const teacher = { id: 'teacher', role: 'teacher' };
    const result = await teacherReview({ DB: measured }, teacher, filter);
    assert.equal(result.available, true);
    assert.equal(result.rows.length, 1);
    assert.equal(filter.counts ? result.rows[0].students : result.rows[0].original_attempts, filter.counts ? 1 : 501);
    assert.ok(plan.some(d => /SEARCH e USING (?:COVERING )?INDEX idx_wrong_review_/.test(d)), plan.join('\n'));
    if (!filter.counts) {
      assert.ok(plan.some(d => /SEARCH prior USING INDEX idx_wrong_review_first/.test(d)), plan.join('\n'));
      assert.ok(plan.some(d => /SEARCH legacy USING INDEX idx_wrong_review_first/.test(d)), plan.join('\n'));
    }
    assert.ok(!plan.some(d => /SCAN (e|prior|w|s|a)$/.test(d)), plan.join('\n'));
  }
});

test('wrong review: ambiguous legacy links and superseded submissions do not leak into current history', async t => {
  const { api, db, read, post, sid } = await start(t);
  await db.prepare('UPDATE exam_sessions SET assignment_id=NULL WHERE id=?').bind(sid).run();
  expect(await post([event(1)]));
  assert.equal(expect(await read()).events.length, 1);
  await db.batch([
    db.prepare(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
      SELECT 'same-paper',class_id,' '||exam_title,exam_date,question_count,archive_file FROM class_exam_assignments WHERE id=?`).bind(assignment),
    db.prepare("INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES ('same-paper','s01')"),
  ]);
  assert.deepEqual(expect(await read()).events, []);
  assert.deepEqual(expect(await api('GET', detail)).review, []);
  expect(await post([event(2)]), 409);
  await db.prepare('UPDATE exam_sessions SET assignment_id=? WHERE id=?').bind(assignment, sid).run();
  assert.equal(expect(await read()).events.length, 1);
  await db.batch([
    db.prepare(`INSERT INTO exam_sessions(id,student_id,assignment_id,exam_date,updated_at)
      SELECT 'newest',student_id,assignment_id,exam_date,'2099-01-01' FROM exam_sessions WHERE id=?`).bind(sid),
    db.prepare("INSERT INTO wrong_answers(session_id,question_id,student_id) VALUES ('newest','1','s01')"),
  ]);
  assert.deepEqual(expect(await read()).events, []);
  expect(await post([event(3)]), 409);
  expect(await post([event(4, 'wrong')], { session_id: 'newest' }));
  assert.deepEqual(expect(await read()).events.map(e => e.session_id), ['newest']);
});
