import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import selfStudyRecord from '../apmath/student/self-study-record.js';
import grading from '../archive/exam-grading.js';
import { gradingFixture, MAESAN, JEIL, marksFor, mutation, studentKey, version, questionsFor } from './helpers/exam-grading-worker.mjs';

const studentInput = (assignment_id, student_id, body) => ({
  assignment_id, student_id, student_token: studentKey(student_id), ...body,
});
const studentWrite = (api, assignment, student, method, body, action = 'omr-submit') =>
  api(method, 'student-portal/' + action, studentInput(assignment, student, body), null);
const teacherStudent = (assignment, student, action) => `class-exam-assignments/${assignment}/students/${student}/${action}`;
const exams = 'exam-sessions/';

function expectStatus(result, status, code) {
  assert.equal(result.status, status, JSON.stringify(result.body));
  if (code) assert.equal(result.body.code, code);
  return result.body;
}

test('all three real Worker writers use the printed score and preserve states and attribution', async t => {
  const { api, all, seedPaper } = await gradingFixture(t);
  let bulk;
  const teacherUi = vm.createContext({
    api: {
      get: async route => expectStatus(await api('GET', route), 200),
      patch: async (route, body) => {
        assert.equal(Object.hasOwn(body, 'score'), false);
        return expectStatus(await api('PATCH', route, { ...body, score: 13 }), 200);
      },
      post: async (route, body) => {
        assert.equal(Object.hasOwn(body, 'score'), false);
        bulk = expectStatus(await api('POST', route, { ...body, score: 13 }), 200);
        return bulk;
      },
    },
    crypto: { randomUUID }, URLSearchParams, window: {}, ArchiveExamGrading: grading, confirm: () => true,
    document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
    state: { db: { class_students: [] }, ui: {} },
    toast(message, kind) { assert.notEqual(kind, 'error', message); },
  });
  vm.runInContext(readFileSync(new URL('../apmath/js/qr-omr.js', import.meta.url), 'utf8'), teacherUi);
  teacherUi.renderOmrInput = () => {};
  teacherUi.getOmrVisibleStudents = () => [{ id: 's01' }, { id: 's03' }];
  for (const [assignment, file, points, score] of [
    ['maesan', MAESAN, undefined, 96.4], ['maesan-partial', MAESAN, '4', 94.4], ['jeil', JEIL, undefined, 97.2],
  ]) {
    await seedPaper(assignment, file);
    const items = marksFor(file, points);
    const student = expectStatus(await studentWrite(api, assignment, 's01', 'POST', mutation({ items, score: 13 })), 201);
    const draft = await teacherUi.loadOmrGrade(assignment, 's02');
    for (const item of items) if (Object.hasOwn(item, 'points')) draft.points[item.order_no] = item.points;
    const teacher = await teacherUi.submitOmrResult({
      assignmentId: assignment, sid: 's02', classId: 'c', grade: draft,
      wrongIds: items.filter(item => item.correct === false).map(item => String(item.order_no)), score: 13,
    });
    assert.equal(teacher.success, true);
    const ui = teacherUi.ensureOmrInputState();
    Object.assign(ui, { classId: 'c', classAssignments: [{
      id: assignment, class_id: 'c', exam_title: assignment, exam_date: '2026-12-08', question_count: items.length,
    }] });
    await teacherUi.handleOmrHistoryChange(assignment);
    assert.equal(ui.examError, false);
    assert.equal(ui.selectedStudentIds.length, 0);
    teacherUi.toggleOmrStudentRecipient('s03', true);
    for (const item of items) {
      if (Object.hasOwn(item, 'points')) ui.grades.get('s03').points[item.order_no] = item.points;
      if (item.correct === false) teacherUi.toggleOmrCell('s03', item.order_no);
    }
    await teacherUi.saveOmrInputBulk();
    assert.equal(bulk.saved, 1);
    assert.deepEqual([student.session.score, teacher.score, bulk.results[0].session.score], [score, score, score]);
    assert.equal((await all('SELECT score FROM exam_sessions_live WHERE assignment_id=? AND student_id=?', assignment, 's03'))[0].score, score);
    assert.match(student.id, /^ex_[\da-f-]{36}$/);
    assert.equal((await all('SELECT locked_at FROM exam_grade_head WHERE sid=?', student.id))[0].locked_at, null);
  }

  const assignment = 'marks';
  await seedPaper(assignment, MAESAN);
  const submitted = expectStatus(await studentWrite(api, assignment, 's01', 'POST',
    mutation({ items: marksFor(MAESAN, null) })), 201);
  assert.deepEqual([submitted.session.score, submitted.session.earned_x100, submitted.session.missing_count], [null, 9040, 1]);
  assert.deepEqual(submitted.session.wrong_ids, [1]);
  assert.deepEqual((await all('SELECT score,earned_x100,result_status FROM assessment_result_items WHERE session_id=? AND order_no=21', submitted.id))[0],
    { score: null, earned_x100: null, result_status: 'unchecked' });
  expectStatus(await api('POST', exams + submitted.id + '/confirm', mutation({}, version(submitted.current))), 422, 'INCOMPLETE_CONFIRM');
  const zero = expectStatus(await studentWrite(api, assignment, 's01', 'PATCH',
    mutation({ changes: [{ order_no: 21, points: '0' }] }, version(submitted.current))), 200);
  assert.deepEqual([zero.session.score, zero.edits_used, zero.revision, zero.session.wrong_ids], [90.4, 1, 2, [1, 21]]);
  const noChange = expectStatus(await studentWrite(api, assignment, 's01', 'PATCH',
    mutation({ changes: [{ order_no: 21, points: '0.00' }] }, version(zero.current))), 200);
  assert.deepEqual([noChange.no_change, noChange.edits_used, noChange.revision], [true, 1, 2]);
  expectStatus(await studentWrite(api, assignment, 's01', 'PATCH',
    mutation({ changes: [{ order_no: 21, points: '6' }] }, version(zero.current))), 409, 'EDIT_USED');
  const history = await api('GET', teacherStudent(assignment, 's01', 'grade-history'));
  assert.equal(expectStatus(history, 200).events.length, 2);
  assert.equal(history.body.current.locked_at, null);

  const partial = expectStatus(await api('PATCH', exams + submitted.id, {
    assignment_id: assignment, student_id: 's01', ...mutation({ changes: [{ order_no: 21, points: '4' }] }, version(zero.current)),
  }), 200);
  assert.equal(partial.session.score, 94.4);
  assert.ok(partial.current.locked_at);
  expectStatus(await studentWrite(api, assignment, 's01', 'PATCH', mutation(
    { changes: [{ order_no: 21, points: '6' }] }, version(partial.current))), 409, 'TEACHER_PROCESSED');
  const attribution = await all('SELECT order_no,input_role,score,max_score,result_status FROM assessment_result_items WHERE session_id=? ORDER BY order_no', submitted.id);
  assert.deepEqual(attribution.filter(row => row.input_role === 'teacher'),
    [{ order_no: 21, input_role: 'teacher', score: 4, max_score: 6, result_status: 'partial' }]);
  const confirmed = expectStatus(await api('POST', exams + submitted.id + '/confirm', mutation({}, version(partial.current))), 200);
  assert.ok(confirmed.current.confirmed_at);
  assert.deepEqual(await all('SELECT order_no,input_role,score,max_score,result_status FROM assessment_result_items WHERE session_id=? ORDER BY order_no', submitted.id), attribution);
  for (const route of [exams + submitted.id, exams + submitted.id + '/wrongs',
    exams + 'by-exam?class=c&exam=marks&date=2026-12-08&assignment=marks']) {
    expectStatus(await api('DELETE', route), 409, 'USE_INPUT_RESET');
  }
  await api('GET', teacherStudent(assignment, 's01', 'grade-history'), undefined, 'admin').then(result => expectStatus(result, 200));
  expectStatus(await api('POST', exams + submitted.id + '/confirm', mutation({}, version(confirmed.current)), 'outsider'), 403);
  expectStatus(await api('POST', teacherStudent(assignment, 'foreign', 'reset-input'), mutation({})), 403);
});

test('withdrawal, one-click reset, and legacy hold preserve prior sessions and current eligibility', async t => {
  const { api, all, db, seedPaper } = await gradingFixture(t);
  await seedPaper('reset', MAESAN);
  const items = marksFor(MAESAN);
  const first = expectStatus(await studentWrite(api, 'reset', 's01', 'POST', mutation({ items })), 201);
  const withdrawn = expectStatus(await studentWrite(api, 'reset', 's01', 'POST', mutation({}, version(first.current)), 'omr-withdraw'), 200);
  assert.deepEqual([withdrawn.current.state, withdrawn.current.round_no, withdrawn.edits_used], ['withdrawn', 2, 1]);
  const again = expectStatus(await studentWrite(api, 'reset', 's01', 'POST', mutation({ items }, version(withdrawn.current))), 201);
  assert.notEqual(again.id, first.id);
  expectStatus(await studentWrite(api, 'reset', 's01', 'PATCH', mutation({ changes: [{ order_no: 1, correct: true }] }, version(again.current))), 409, 'EDIT_USED');
  const currentBeforeReset = expectStatus(await api('GET', 'student-portal/exams?assignment_id=reset&student_id=s01',
    undefined, null, studentKey('s01')), 200).exams[0].grading;
  const studyScope = { round_no: currentBeforeReset.round_no, session_id: currentBeforeReset.sid, input_hash: currentBeforeReset.input_hash };
  const studyRequests = [];
  const recorder = selfStudyRecord.createRecorder({
    studentId: 's01', assignmentId: 'reset', kind: 'wrong', grading: studyScope,
    entries: [{ key: 'N:1', src: 1 }], remote: {
      enabled: () => true, async post(body) {
        const result = await studentWrite(api, 'reset', 's01', 'POST', body, 'self-study');
        studyRequests.push(result);
        return { ok: result.status === 200 };
      },
    },
  });
  recorder.record('N:1', { r: 'c', n: 1 });
  assert.equal(await recorder.flush(), true, JSON.stringify(studyRequests));
  const resetPath = teacherStudent('reset', 's01', 'reset-input');
  const reset = expectStatus(await api('POST', resetPath, mutation({}, version(again.current))), 200);
  assert.deepEqual([reset.current.state, reset.current.round_no, reset.edits_used], ['reset', 3, 0]);
  const repeat = expectStatus(await api('POST', resetPath, mutation({ reason: '' }, version(reset.current)), 'admin'), 200);
  assert.equal(repeat.no_change, true);
  assert.equal(repeat.revision, reset.revision);
  const history = expectStatus(await api('GET', teacherStudent('reset', 's01', 'grade-history')), 200);
  assert.equal(history.events[0].after.reason, '교사 입력 초기화');
  assert.deepEqual(await all("SELECT kind,round_no FROM exam_grade_study_history WHERE a='reset'"), [{ kind: 'wrong', round_no: 2 }]);
  assert.equal((await all("SELECT * FROM student_self_study_sets WHERE assignment_id='reset'")).length, 0);
  recorder.record('N:1', { r: 'w', n: 2 });
  assert.equal(await recorder.flush(), false);
  expectStatus(studyRequests.at(-1), 409, 'STALE_ROUND');
  assert.equal((await all("SELECT * FROM student_self_study_sets WHERE assignment_id='reset'")).length, 0);
  const stale = expectStatus(await studentWrite(api, 'reset', 's01', 'PATCH',
    mutation({ changes: [{ order_no: 1, correct: true }] }, version(again.current))), 409, 'STALE_ROUND');
  assert.equal(stale.current.round_no, 3);
  assert.equal((await all("SELECT * FROM exam_sessions_live WHERE assignment_id='reset'")).length, 0);
  assert.equal((await all("SELECT * FROM exam_sessions_history WHERE assignment_id='reset'")).length, 2);
  for (const route of ['by-class?class=c&assignment=reset', 'by-class?class=c', 'by-grade?class=c&from=2026-12-01&to=2026-12-31']) {
    const view = expectStatus(await api('GET', exams + route), 200);
    assert.deepEqual(view.sessions, [], route);
    assert.deepEqual(view.wrong_answers, [], route);
    assert.deepEqual(view.result_items, [], route);
  }
  const roster = expectStatus(await api('GET', 'class-exam-assignments/reset/status'), 200);
  assert.equal(roster.assignment.id, 'reset');
  assert.equal(roster.students.find(row => row.student_id === 's01').session_id, null);
  const next = expectStatus(await studentWrite(api, 'reset', 's01', 'POST', mutation({ items }, version(reset.current))), 201);
  const edited = expectStatus(await studentWrite(api, 'reset', 's01', 'PATCH',
    mutation({ changes: [{ order_no: 1, correct: true }] }, version(next.current))), 200);
  assert.equal(edited.session.score, 100);
  const currentRead = expectStatus(await api('GET', 'student-portal/exams?assignment_id=reset&student_id=s01',
    undefined, null, studentKey('s01')), 200);
  assert.equal(currentRead.exams[0].grading.sid, next.id);
  const historicalRead = expectStatus(await api('GET', exams + first.id), 200);
  assert.equal(historicalRead.read_only, true);

  await db.prepare("INSERT INTO exam_sessions(id,assignment_id,student_id,score) VALUES ('legacy','reset','s02',84)").run();
  await db.prepare(`INSERT INTO assessment_result_items(session_id,student_id,order_no,score,max_score,result_status)
    VALUES ('legacy','s02',21,4,6,'partial')`).run();
  expectStatus(await studentWrite(api, 'reset', 's02', 'POST', mutation({ items })), 409, 'LEGACY_HOLD_REVIEW_REQUIRED');
  const hold = expectStatus(await api('GET', teacherStudent('reset', 's02', 'grade-history')), 200);
  assert.deepEqual(hold.actions, ['teacher_grade', 'teacher_reset']);
  const rest = items.filter(row => row.order_no !== 21);
  const resolved = expectStatus(await api('POST', teacherStudent('reset', 's02', 'grade-history'),
    mutation({ action: 'teacher_grade', changes: rest })), 200);
  assert.equal(resolved.session.score, 94.4);
  assert.deepEqual(await all("SELECT score,grade_active FROM exam_sessions WHERE id='legacy'"), [{ score: 84, grade_active: 0 }]);
  assert.equal((await all('SELECT input_role FROM assessment_result_items WHERE session_id=? AND order_no=21', resolved.id))[0].input_role, 'legacy_unknown');

  await db.batch([
    db.prepare("INSERT INTO exam_sessions(id,student_id,score) VALUES ('unlinked','s03',81)"),
    db.prepare(`INSERT INTO exam_grade_case(a,t,sid,disposition,owned,reason,proof)
      VALUES ('reset','s03','unlinked','review',1,'verified class roster','{}')`),
    db.prepare(`INSERT INTO exam_grade_head(a,t,round_no,revision,state,edits_used)
      VALUES ('reset','s03',1,0,'legacy_hold',0)`),
  ]);
  const resetLegacy = expectStatus(await api('POST', teacherStudent('reset', 's03', 'grade-history'),
    mutation({ action: 'teacher_reset' })), 200);
  assert.equal(resetLegacy.current.state, 'reset');
  assert.deepEqual(await all("SELECT score,grade_active FROM exam_sessions WHERE id='unlinked'"), [{ score: 81, grade_active: 0 }]);
});

test('original issuance, history copy, resync and rollback use authorized versions', async t => {
  const { api, all, db, rebaseOriginal } = await gradingFixture(t);
  const original = questionsFor(JEIL);
  const index_version = await rebaseOriginal(JEIL, original);
  const issue = await api('POST', 'class-exam-assignments', {
    class_id: 'c', student_ids: ['s01', 's02'], contract_version: 'archive2-v1',
    exam_title: '제일고 정식 출제', exam_date: '2026-12-08',
    archive_file: 'exams/' + JEIL, question_count: original.length, index_version, pdf_qpp: 4,
    original_payload_json: { questions: original, meta: {} },
  });
  assert.equal(issue.body.saved, true, JSON.stringify(issue));
  const a = issue.body.assignment.id;
  const saved = (await all('SELECT * FROM exam_grade_paper WHERE a=?', a))[0];
  assert.equal(saved.mode, 'actual100');
  assert.equal((await all('SELECT cap FROM exam_grade_line WHERE a=? AND n=1', a))[0].cap, 280);
  const copied = await api('POST', 'class-exam-assignments', {
    class_id: 'c', student_ids: ['s01'], contract_version: 'archive2-v1',
    source_assignment_id: a, exam_date: '2026-12-09', assignment_batch_id: randomUUID(),
  });
  assert.equal(copied.body.saved, true, JSON.stringify(copied));
  assert.equal((await all('SELECT hash FROM exam_grade_seal WHERE a=?', copied.body.assignment.id))[0].hash,
    (await all('SELECT hash FROM exam_grade_seal WHERE a=?', a))[0].hash);
  const submitted = expectStatus(await studentWrite(api, a, 's01', 'POST', mutation({ items: marksFor(JEIL) })), 201);
  assert.equal(submitted.session.score, 97.2);
  const changed = structuredClone(original);
  for (const [i, before, after] of [[0, '2.8', '3.0'], [1, '2.9', '2.7']]) {
    const field = changed[i].content ? 'content' : 'question';
    assert.ok(changed[i][field].includes(before));
    changed[i][field] = changed[i][field].replace(before, after);
  }
  await rebaseOriginal(JEIL, changed);
  const prefix = 'class-exam-assignments/' + a + '/grading/';
  const data = { original_payload_json: { questions: changed } };
  expectStatus(await api('POST', prefix + 'resync-preview', data, 'outsider'), 403);
  const preview = expectStatus(await api('POST', prefix + 'resync-preview', data), 200);
  assert.deepEqual(preview.blockers, []);
  assert.deepEqual([preview.from_v, preview.to_v, preview.impact.students[0].to_earned_x100], [1, 2, 9700]);
  const request = { ...data, plan_hash: preview.plan_hash, client_mutation_id: randomUUID() };
  const applied = expectStatus(await api('POST', prefix + 'resync-apply', request), 200);
  assert.equal(applied.current.active_v, 2);
  assert.equal(expectStatus(await api('POST', prefix + 'resync-apply', request), 200).replayed, true);
  assert.equal(expectStatus(await api('GET', prefix + 'jobs/' + applied.job_id), 200).job.state, 'applied');
  const live = await all('SELECT id,score FROM exam_sessions_live WHERE assignment_id=?', a);
  assert.equal(live[0].score, 97);
  assert.notEqual(live[0].id, submitted.id);
  const rollbackPath = prefix + 'jobs/' + applied.job_id + '/rollback';
  const rollbackRequest = { client_mutation_id: randomUUID() };
  const undone = expectStatus(await api('POST', rollbackPath, rollbackRequest), 200);
  await db.prepare("DELETE FROM class_students WHERE class_id='c' AND student_id='s01'").run();
  for (const [method, route, input] of [
    ['POST', prefix + 'resync-apply', request], ['POST', rollbackPath, rollbackRequest],
    ['GET', prefix + 'jobs/' + applied.job_id], ['GET', prefix + 'jobs/' + undone.job_id],
  ]) {
    const denied = expectStatus(await api(method, route, input), 403, 'FORBIDDEN');
    assert.deepEqual(Object.keys(denied).sort(), ['code', 'error', 'success']);
  }
  await db.prepare("INSERT INTO class_students(class_id,student_id) VALUES ('c','s01')").run();
  assert.equal(expectStatus(await api('POST', rollbackPath, rollbackRequest), 200).replayed, true);
  assert.deepEqual([undone.current.active_v, undone.current.epoch], [1, 3]);
  assert.deepEqual(await all('SELECT id,score FROM exam_sessions_live WHERE assignment_id=?', a), [{ id: submitted.id, score: 97.2 }]);
  const invalid = structuredClone(changed);
  const field = invalid[0].content ? 'content' : 'question';
  invalid[0][field] = invalid[0][field].replace('3.0', '3.01');
  const invalidVersion = await rebaseOriginal(JEIL, invalid);
  const blocked = await api('POST', 'class-exam-assignments', {
    class_id: 'c', student_ids: ['s01'], contract_version: 'archive2-v1',
    exam_title: '배점 오류 원본', exam_date: '2026-12-10',
    archive_file: 'exams/' + JEIL, question_count: invalid.length, index_version: invalidVersion,
    original_payload_json: { questions: invalid, meta: {} },
  });
  assert.equal(blocked.body.saved, true, JSON.stringify(blocked));
  assert.equal(blocked.body.assignment.grading.mode, 'blocked');
  assert.ok(JSON.parse(blocked.body.assignment.grading.reason).some(row => row.code === 'TOTAL_NOT_10000'));
  expectStatus(await studentWrite(api, blocked.body.assignment.id, 's01', 'POST', mutation({ items: marksFor(JEIL) })),
    422, 'GRADE_RUBRIC_BLOCKED');
});
