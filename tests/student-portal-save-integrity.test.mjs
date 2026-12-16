import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { handleAttendanceHomework } from '../apmath/worker-backup/worker/routes/attendance-homework.js';
import { handleCheckOmr } from '../apmath/worker-backup/worker/routes/check-omr.js';
import { handleHomeworkPhoto } from '../apmath/worker-backup/worker/routes/homework-photo.js';
import { handleStudentPortal } from '../apmath/worker-backup/worker/routes/student-portal.js';
import { handleOperations } from '../apmath/worker-backup/worker/routes/operations.js';
import { handleStudentRecordTrash } from '../apmath/worker-backup/worker/routes/student-record-trash.js';
import { resolveApmathWorkspaceTeacher } from '../apmath/worker-backup/worker/helpers/apmath-permissions.js';
import { handleTeachers } from '../apmath/worker-backup/worker/routes/teachers.js';

const schema = readFileSync(new URL('../apmath/worker-backup/worker/schema.sql', import.meta.url), 'utf8');

function twoRequests() {
  let waiting = 0;
  let release;
  const ready = new Promise(resolve => { release = resolve; });
  return async () => {
    if (++waiting === 2) release();
    await ready;
  };
}

function fixture(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(schema);
  db.exec(readFileSync(new URL('../apmath/worker-backup/worker/migrations/20260506_attendance_meta.sql', import.meta.url), 'utf8'));
  db.exec(`
    INSERT INTO teachers(id,name,login_id,password_hash) VALUES ('teacher','교사','teacher','fixture');
    INSERT INTO students(id,name,status,student_pin) VALUES ('learner','합성학생','재원','1234');
    INSERT INTO classes(id,name) VALUES ('class-a','가 반'),('class-b','나 반');
    INSERT INTO teacher_classes(teacher_id,class_id) VALUES ('teacher','class-a');
    INSERT INTO class_students(class_id,student_id) VALUES ('class-a','learner'),('class-b','learner');
    INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
    VALUES ('paper','class-a','시험 A','2026-12-01',5,'fixture-paper.js');
    INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES ('paper','learner');
    INSERT INTO homework_photo_assignments(id,class_id,teacher_id,title,due_date)
    VALUES ('homework','class-a','teacher','사진 과제','2026-12-01');
    INSERT INTO homework_photo_submissions(id,assignment_id,student_id)
    VALUES ('submission','homework','learner');
  `);
  const hooks = {};
  const objects = new Map();
  const run = ({ sql, args }) => {
    const stmt = db.prepare(sql);
    if (stmt.columns().length) return { results: stmt.all(...args) };
    return { results: [], meta: { changes: stmt.run(...args).changes } };
  };
  const prepare = (sql, args = []) => ({
    sql, args,
    bind: (...params) => prepare(sql, params),
    all: async () => {
      hooks.beforeAll?.(sql);
      return run({ sql, args });
    },
    first: async () => {
      const row = db.prepare(sql).get(...args) ?? null;
      if (hooks.afterRead) await hooks.afterRead(sql);
      return row;
    },
    run: async () => run({ sql, args }),
  });
  const env = {
    DB: {
      prepare,
      async batch(statements) {
        if (hooks.beforeBatch) await hooks.beforeBatch(statements);
        db.exec('BEGIN IMMEDIATE');
        let results;
        try {
          results = statements.map(statement => {
            if (hooks.inBatch) hooks.inBatch(statement.sql);
            return run(statement);
          });
          db.exec('COMMIT');
        } catch (error) {
          db.exec('ROLLBACK');
          throw error;
        }
        if (hooks.afterCommit) await hooks.afterCommit();
        return results;
      },
    },
    HOMEWORK_PHOTO_BUCKET: {
      async put(key, data) {
        objects.set(key, data);
        if (hooks.afterPut) await hooks.afterPut();
      },
      async get(key) { return objects.has(key) ? { body: objects.get(key) } : null; },
      async delete(key) { objects.delete(key); },
    }
  };
  const call = async (route, method, resource, body, token = null, teacher = null) => {
    const url = new URL('https://fixture.invalid/api/' + resource);
    const multipart = body instanceof FormData;
    const headers = new Headers(token ? { 'X-Student-Token': token } : {});
    if (body && !multipart) headers.set('Content-Type', 'application/json');
    const response = await route(
      new Request(url, { method, headers, body: multipart ? body : body && JSON.stringify(body) }),
      env, teacher, url.pathname.split('/').filter(Boolean), url,
    );
    const json = response.headers.get('Content-Type')?.includes('application/json');
    return { status: response.status, body: await (json ? response.json() : response.text()), headers: response.headers };
  };
  const portal = (...args) => call(handleStudentPortal, ...args);
  const photo = (...args) => call(handleHomeworkPhoto, ...args);
  const attendance = (method, resource, body, token, teacher) => call(
    (request, env, actor, path, url) => handleAttendanceHomework(request, env, actor, path, url, body),
    method, resource, body, token, teacher
  );
  const qr = (...args) => call(handleCheckOmr, ...args);
  const login = async () => {
    const result = await portal('POST', 'student-portal/auth', { name: '합성학생', pin: '1234' });
    assert.equal(result.status, 200);
    return result.body.student_token;
  };
  const submit = (token, wrongIds) => portal('POST', 'student-portal/omr-submit', {
    student_id: 'learner', student_token: token, assignment_id: 'paper', wrong_ids: wrongIds,
  });
  const upload = (name, text = name, token = null) => {
    const data = new FormData();
    data.set('assignment_id', 'homework');
    data.set('student_id', 'learner');
    if (!token) data.set('pin', '1234');
    data.set('files', new File([text], name, { type: 'image/png' }));
    return call(handleHomeworkPhoto, 'POST', 'homework-photo/upload', data, token);
  };
  return { db, env, hooks, objects, call, login, portal, photo, attendance, qr, submit, upload };
}

test('a known legacy OMR attempt follows its assignment in list, detail and submission retry', async t => {
  const f = fixture(t);
  const token = await f.login();
  f.db.exec(`
    INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
    VALUES ('other-paper','class-b','시험 A','2026-12-01',5,'fixture-paper.js');
    INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES ('other-paper','learner');
    INSERT INTO exam_sessions(id,student_id,exam_title,exam_date,question_count,class_id,archive_file,score)
    VALUES ('old-attempt','learner','시험 A','2026-12-01',5,'class-a','fixture-paper.js',80);
    INSERT INTO wrong_answers(session_id,question_id,student_id) VALUES ('old-attempt','1','learner');
  `);
  for (const query of ['', '&assignment_id=paper']) {
    const result = await f.portal('GET', 'student-portal/exams?student_id=learner' + query, null, token);
    const exam = result.body.exams.find(row => row.assignment_id === 'paper');
    assert.equal(exam.session_id, 'old-attempt');
    assert.equal(exam.is_submitted, 1);
    assert.deepEqual(exam.wrong_ids, [1]);
    if (!query) assert.equal(result.body.exams.find(row => row.assignment_id === 'other-paper').is_submitted, 0);
  }
  const repeated = await f.submit(token, [1]);
  assert.equal(repeated.body.already_submitted, true);
  assert.equal(repeated.body.session.id, 'old-attempt');
  f.db.exec("UPDATE exam_sessions SET class_id = NULL WHERE id = 'old-attempt'");
  const ambiguous = await f.portal('GET', 'student-portal/exams?student_id=learner&assignment_id=paper', null, token);
  assert.equal(ambiguous.body.exams[0].is_submitted, null);
  assert.equal((await f.submit(token, [1])).body.code, 'OMR_HISTORY_AMBIGUOUS');
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM exam_sessions').get().n, 1);
});

test('simultaneous legacy submissions commit only one complete set of scores and answers', async t => {
  const f = fixture(t);
  const token = await f.login();
  f.hooks.beforeBatch = twoRequests();
  const [a, b] = await Promise.all([f.submit(token, [1]), f.submit(token, [2, 3])]);
  const winner = a.status === 200 ? a : b;
  const loser = winner === a ? b : a;
  assert.equal(winner.status, 200);
  assert.equal(loser.status, 409);
  assert.equal(loser.body.code, 'OMR_ALREADY_SUBMITTED');
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM exam_sessions').get().n, 1);
  const wrong = f.db.prepare('SELECT question_id FROM wrong_answers WHERE session_id = ? ORDER BY id')
    .all(winner.body.session.id).map(row => Number(row.question_id));
  assert.deepEqual(wrong, winner.body.session.wrong_ids);
  const items = f.db.prepare('SELECT order_no FROM assessment_result_items WHERE session_id = ? AND result_status = ? ORDER BY order_no')
    .all(winner.body.session.id, 'wrong').map(row => row.order_no);
  assert.deepEqual(items, wrong);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM assessment_result_items').get().n, 5);
  assert.equal((await f.submit(token, wrong)).body.session.id, winner.body.session.id);
});

test('a changed question count does not store a score from the previous assignment', async t => {
  const f = fixture(t);
  const token = await f.login();
  f.hooks.beforeBatch = () => f.db.exec("UPDATE class_exam_assignments SET question_count = 8 WHERE id = 'paper'");
  const result = await f.submit(token, [1]);
  assert.equal(result.status, 409);
  assert.equal(result.body.code, 'OMR_ASSIGNMENT_CHANGED');
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM exam_sessions').get().n, 0);
});

test('a grade detail failure rolls back the legacy score and its wrong answers', async t => {
  const f = fixture(t);
  const token = await f.login();
  f.hooks.inBatch = sql => {
    if (sql.includes('INSERT INTO assessment_result_items')) throw new Error('fixture detail write failure');
  };
  await assert.rejects(f.submit(token, [1]), /fixture detail write failure/);
  for (const table of ['exam_sessions', 'wrong_answers', 'assessment_result_items']) {
    assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM ' + table).get().n, 0);
  }
});

test('the winning photo upload has a receipt and only its files and homework status are stored', async t => {
  const f = fixture(t);
  f.hooks.beforeBatch = twoRequests();
  const [a, b] = await Promise.all([f.upload('first.png'), f.upload('second.png')]);
  const winner = a.status === 200 ? a : b;
  const winnerName = winner === a ? 'first.png' : 'second.png';
  const loser = winner === a ? b : a;
  assert.equal(winner.status, 200);
  assert.equal(loser.status, 409);
  const files = f.db.prepare('SELECT file_key, file_name FROM homework_photo_files').all();
  assert.equal(files.length, 1);
  assert.equal(files[0].file_name, winnerName);
  assert.deepEqual([...f.objects.keys()], [files[0].file_key]);
  const row = f.db.prepare("SELECT submitted_at FROM homework_photo_submissions WHERE id = 'submission'").get();
  assert.equal(row.submitted_at, winner.body.submitted_at);
  assert.equal(f.db.prepare("SELECT status FROM homework WHERE student_id = 'learner'").get().status, '완료');
});

test('a photo assignment closed during upload cannot be completed and staged files are removed', async t => {
  const f = fixture(t);
  f.hooks.beforeBatch = () => f.db.exec("UPDATE homework_photo_assignments SET status = 'closed' WHERE id = 'homework'");
  const result = await f.upload('closed.png');
  assert.equal(result.status, 409);
  assert.equal(f.db.prepare('SELECT is_submitted FROM homework_photo_submissions').get().is_submitted, 0);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM homework_photo_files').get().n, 0);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM homework').get().n, 0);
  assert.equal(f.objects.size, 0);
});

test('photos referenced by a committed submission survive a lost database reply', async t => {
  const f = fixture(t);
  f.hooks.afterCommit = () => { throw new Error('fixture lost batch response'); };
  assert.equal((await f.upload('saved.png')).status, 500);
  const row = f.db.prepare('SELECT file_key FROM homework_photo_files').get();
  assert.equal(f.db.prepare('SELECT is_submitted FROM homework_photo_submissions').get().is_submitted, 1);
  assert.equal(f.objects.has(row.file_key), true);
  const saved = await f.photo('POST', 'homework-photo/auth', { assignment_id: 'homework', student_id: 'learner', pin: '1234' });
  assert.equal(saved.status, 200);
  assert.equal(saved.body.submission.is_submitted, 1);
  const retry = await f.upload('retry.png');
  assert.deepEqual(retry.body, {
    success: true, submitted: true, already_submitted: true, submitted_at: saved.body.submission.submitted_at
  });
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM homework_photo_files').get().n, 1);
  assert.deepEqual([...f.objects.keys()], [row.file_key]);
});

test('partial photo staging failure removes objects before database confirmation', async t => {
  const f = fixture(t);
  f.hooks.afterPut = () => { throw new Error('fixture object put response failed'); };
  assert.equal((await f.upload('unsaved.png')).status, 500);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM homework_photo_files').get().n, 0);
  assert.equal(f.objects.size, 0);
});

test('two self-study writes based on the same snapshot retain both sets of answers', async t => {
  const f = fixture(t);
  const token = await f.login();
  const firstReads = twoRequests();
  let reads = 0;
  f.hooks.afterRead = sql => {
    if (sql.includes('SELECT items_json FROM student_self_study_sets') && ++reads <= 2) return firstReads();
  };
  const save = (k, r) => f.portal('POST', 'student-portal/self-study', {
    student_id: 'learner', student_token: token, assignment_id: 'paper', kind: 'wrong', items: [{ k, r }]
  });
  const results = await Promise.all([save('문항-1', 'c'), save('문항-2', 'w')]);
  assert.ok(results.every(response => response.status === 200));
  const saved = await f.portal('GET', 'student-portal/self-study?student_id=learner&assignment_id=paper', null, token);
  assert.deepEqual(saved.body.sets[0].items.map(item => item.k).sort(), ['문항-1', '문항-2']);
  assert.deepEqual([saved.body.sets[0].total, saved.body.sets[0].correct, saved.body.sets[0].wrong], [2, 1, 1]);
});

test('unavailable result item schema keeps a new OMR fully unsubmitted and the same worker can retry', async t => {
  const f = fixture(t);
  const token = await f.login();
  f.hooks.beforeAll = sql => {
    if (sql === 'PRAGMA table_info(assessment_result_items)') throw new Error('fixture schema lookup failure');
  };
  const failed = await f.submit(token, [2]);
  assert.equal(failed.status, 503);
  assert.equal(failed.body.code, 'OMR_RESULT_ITEMS_UNAVAILABLE');
  for (const table of ['exam_sessions', 'wrong_answers', 'assessment_result_items']) {
    assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM ' + table).get().n, 0);
  }
  f.hooks.beforeAll = null;
  const saved = await f.submit(token, [2]);
  assert.equal(saved.status, 200);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM assessment_result_items').get().n, 5);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM exam_sessions').get().n, 1);
});

test('a linked OMR receipt fills verified missing items while preserving stored marks', async t => {
  const f = fixture(t);
  const token = await f.login();
  const saved = await f.submit(token, [2]);
  const id = saved.body.session.id;
  f.db.prepare('DELETE FROM assessment_result_items WHERE session_id = ? AND order_no = 2').run(id);
  f.db.prepare("UPDATE assessment_result_items SET result_status = 'partial', score = 0.5 WHERE session_id = ? AND order_no = 1").run(id);
  const detail = () => f.portal('GET', 'student-portal/exams?student_id=learner&assignment_id=paper', null, token);
  assert.equal((await detail()).body.exams[0].result_items_pending, true);
  const retry = await f.submit(token, [2]);
  assert.equal(retry.status, 200);
  assert.deepEqual(retry.body.session, saved.body.session);
  assert.equal(retry.body.result_items_pending, false);
  const rows = f.db.prepare('SELECT result_status, score FROM assessment_result_items WHERE session_id = ? ORDER BY order_no').all(id);
  assert.equal(rows.length, 5);
  assert.equal(rows[0].result_status, 'partial');
  assert.equal(rows[0].score, 0.5);
  assert.equal(rows[1].result_status, 'wrong');
  assert.equal((await detail()).body.exams[0].result_items_pending, false);
  f.db.prepare('DELETE FROM assessment_result_items WHERE session_id = ? AND order_no = 2').run(id);
  f.db.prepare('UPDATE exam_sessions SET score = 79 WHERE id = ?').run(id);
  const inconsistent = await f.submit(token, [2]);
  assert.equal(inconsistent.status, 200);
  assert.equal(inconsistent.body.session.score, 79);
  assert.equal(inconsistent.body.result_items_pending, true);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM assessment_result_items').get().n, 4);
});

test('homework assignment and image require an owner or assigned staff, and missing PINs never authenticate', async t => {
  const f = fixture(t);
  const token = await f.login();
  f.db.exec("INSERT INTO students(id,name,status,student_pin) VALUES ('other','다른 학생','재원','2345')");
  const other = await f.portal('POST', 'student-portal/auth', { name: '다른 학생', pin: '2345' });
  assert.equal(other.status, 200);
  const staff = { id: 'teacher', role: 'teacher' };
  const unrelated = { id: 'unrelated', role: 'teacher' };
  const assignment = 'homework-photo/assignment?assignment_id=homework&student_id=learner';
  assert.equal((await f.photo('GET', assignment)).status, 401);
  assert.equal((await f.photo('GET', assignment, null, other.body.student_token)).status, 404);
  assert.equal((await f.photo('GET', assignment, null, token)).body.student.name, '합성학생');
  const photoAuth = { assignment_id: 'homework', student_id: 'learner' };
  assert.equal((await f.photo('POST', 'homework-photo/auth', photoAuth, token)).status, 200);
  assert.equal((await f.photo('POST', 'homework-photo/auth', photoAuth, other.body.student_token)).status, 401);
  assert.equal((await f.upload('secured.png', 'test photo', token)).status, 200);
  const fileId = f.db.prepare('SELECT id FROM homework_photo_files').get().id;
  const file = 'homework-photo/file?file_id=' + encodeURIComponent(fileId);
  assert.equal((await f.photo('GET', file)).status, 401);
  assert.equal((await f.photo('GET', file, null, other.body.student_token)).status, 404);
  assert.equal((await f.photo('GET', file, null, null, unrelated)).status, 404);
  for (const [studentToken, teacher] of [[token, null], [null, staff]]) {
    const response = await f.photo('GET', file, null, studentToken, teacher);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Cache-Control'), 'private, no-store');
    assert.equal(response.body, 'test photo');
  }
  const body = { assignment_id: 'homework', student_id: 'learner' };
  assert.equal((await f.photo('POST', 'homework-photo/cancel', body, token)).status, 200);
  f.db.exec("UPDATE students SET student_pin = NULL WHERE id = 'learner'");
  assert.equal((await f.photo('POST', 'homework-photo/auth', { ...body, pin: '' })).status, 401);
  assert.equal((await f.upload('missing-pin.png')).status, 401);
  assert.equal(f.db.prepare('SELECT is_submitted FROM homework_photo_submissions').get().is_submitted, 0);
});

test('legacy QR lookup returns the selected class results for a shared student', async t => {
  const f = fixture(t);
  f.db.exec(`
    DROP VIEW exam_sessions_live;
    INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
    VALUES ('other-paper','class-b','시험 A','2026-12-01',5,'fixture-paper.js');
    INSERT INTO exam_sessions(id,student_id,exam_title,exam_date,score,class_id,assignment_id) VALUES
      ('class-a-attempt','learner','시험 A','2026-12-01',80,'class-a',NULL),
      ('class-b-attempt','learner','시험 A','2026-12-01',40,'class-b','other-paper'),
      ('linked-attempt','learner','시험 A','2026-12-01',60,NULL,'paper'),
      ('unknown-attempt','learner','시험 A','2026-12-01',20,NULL,NULL);
  `);
  const out = await f.qr('GET', 'check-init?class=class-a&exam=' + encodeURIComponent('시험 A') + '&date=2026-12-01',
    null, null, { id: 'teacher', role: 'teacher' });
  assert.equal(out.status, 200);
  assert.deepEqual(out.body.submitted_sessions.map(row => row.id).sort(), ['class-a-attempt', 'linked-attempt']);
});

test('class teachers can read and correct both past and current records for their students', async t => {
  const f = fixture(t);
  f.db.exec(`
    UPDATE students SET created_at = '2026-11-01' WHERE id = 'learner';
    INSERT INTO students(id,name,status,student_pin,created_at) VALUES ('outside','다른 학생','재원','9876','2026-11-01');
    INSERT INTO student_enrollments (id,student_id,class_id,status,start_date,end_date)
    VALUES ('before','learner','class-b','ended','2026-11-01','2026-11-10'),
           ('after','learner','class-a','ended','2026-11-11','2026-12-09');
    INSERT INTO rollover_class_rosters(version_id,effective_date,class_id,class_name,teacher_id,student_id,grade)
    VALUES ('v','2026-12-10','class-b','승급 전 반','prior-lead','learner','중1');
    INSERT INTO rollover_class_roster_teachers(version_id,class_id,teacher_id)
    VALUES ('v','class-b','prior-co');
  `);
  const before = '2026-11-09';
  const cutover = '2026-12-10';
  const entry = (date, status, studentId = 'learner') => ({ studentId, date, status });
  const staff = id => ({ id, name: id, role: 'teacher' });
  const admin = { id: 'admin', role: 'admin' };

  for (const [resource, status, updated] of [['attendance','등원','결석'], ['homework','완료','미완료']]) {
    const patch = (date, value, actor) => f.attendance('PATCH', resource, entry(date, value), null, actor);
    const batch = (entries, actor) => f.attendance('POST', resource + '-batch', { entries }, null, actor);
    const count = () => f.db.prepare('SELECT COUNT(*) AS n FROM ' + resource).get().n;
    const mixed = await batch([entry(before, status), entry(cutover, status, 'outside')], staff('teacher'));
    assert.equal(mixed.status, 403);
    assert.equal(count(), 0);
    assert.equal((await patch(before, status, staff('unrelated'))).status, 403);
    assert.equal((await patch(before, status, staff('prior-lead'))).status, 200);
    assert.equal((await batch([entry(before, updated)], staff('prior-co'))).status, 200);
    assert.equal((await patch(cutover, status, staff('prior-lead'))).status, 403);
    assert.equal((await patch(before, status, staff('teacher'))).status, 200);
    assert.equal((await batch([entry(before, updated), entry(cutover, status)], staff('teacher'))).status, 200);
    assert.equal((await patch('2026-02-30', status, admin)).status, 400);
    assert.equal(count(), 2);
    for (const actor of [staff('teacher'), staff('prior-co')]) {
      const day = await f.attendance('GET', 'attendance-history?date=' + before, null, null, actor);
      const month = await f.attendance('GET', 'attendance-month?month=2026-11', null, null, actor);
      assert.equal(day.status, 200);
      assert.ok(day.body.roster.some(row => row.id === 'learner'));
      assert.deepEqual(day.body[resource].map(row => row.status), [updated]);
      assert.deepEqual(month.body[resource].map(row => row.status), [updated]);
    }
    const outside = await f.attendance('GET', 'attendance-history?date=' + before, null, null, staff('unrelated'));
    assert.deepEqual(outside.body[resource], []);
  }
});

test('concurrent past attendance corrections preserve separate status and memo edits', async t => {
  const f = fixture(t);
  f.db.exec("INSERT INTO teacher_classes (teacher_id,class_id) VALUES ('co','class-a')");
  const record = { studentId: 'learner', date: '2026-11-09' };
  const [status, memo] = await Promise.all([
    f.attendance('PATCH', 'attendance', { ...record, status: '등원' }, null, { id: 'teacher', role: 'teacher' }),
    f.attendance('PATCH', 'attendance', { ...record, memo: '합성 메모' }, null, { id: 'co', role: 'teacher' }),
  ]);
  assert.equal(status.status, 200);
  assert.equal(memo.status, 200);
  const rows = f.db.prepare('SELECT status, memo FROM attendance').all().map(row => ({ ...row }));
  assert.deepEqual(rows, [{ status: '등원', memo: '합성 메모' }]);
});

function recoveryFixture(t) {
  const f = fixture(t);
  const teacher = { id: 'teacher', name: '담당 교사', role: 'teacher' };
  const master = { id: 'master', name: '올마스터', role: 'admin' };
  const principal = { id: 'principal', name: '원장', role: 'admin' };
  const other = { id: 'other-admin', name: '다른 관리자', role: 'admin' };
  f.db.exec(`
    INSERT INTO teachers(id, name, login_id, password_hash, role) VALUES
      ('master', '올마스터', 'master', 'fixture', 'admin'),
      ('principal', '원장', 'principal', 'fixture', 'admin'),
      ('other-admin', '다른 관리자', 'other-admin', 'fixture', 'admin');
    INSERT INTO staff_permissions (id, teacher_id, branch, permission_key, allowed) VALUES
      ('sg-1', 'master', 'apmath', 'apms.student_records.restore', 1),
      ('sg-2', 'principal', 'apmath', 'apms.student_records.restore', 1),
      ('sg-3', 'other-admin', 'eie', 'apms.student_records.restore', 1);
  `);
  const ops = (method, path, body = null, actor = teacher) => f.call(handleOperations, method, path, body, null, actor);
  const trash = (method = 'GET', suffix = '', actor = master) => f.call(handleStudentRecordTrash, method, 'student-record-trash' + suffix, null, null, actor);
  const restore = (id, actor = master) => trash('POST', '/' + id + '/restore', actor);
  return { f, teacher, master, principal, other, ops, trash, restore };
}

test('a class teacher can add, edit and delete a consultation while only the two granted accounts can restore it', async t => {
  const { f, teacher, other, ops, trash, restore, principal } = recoveryFixture(t);
  const created = await ops('POST', 'consultations', {
    student_id: 'learner', date: '2026-11-17', content: '첫 기록', clientRequestId: 'fixture-consult'
  });
  const cid = created.body.id;
  assert.equal(created.status, 200);
  assert.equal((await ops('PATCH', 'consultations/' + cid, {
    date: '2026-11-17', type: '전화', content: '수정했어요', next_action: '다음 상담'
  })).status, 200);
  assert.equal((await ops('DELETE', 'consultations/' + cid, null, { ...teacher, id: 'unrelated' })).status, 403);
  assert.equal((await ops('DELETE', 'consultations/' + cid)).body.success, true);
  assert.equal((await ops('GET', 'consultations?student_id=learner')).body.consultations.length, 0);
  assert.equal((await trash('GET', '', null)).status, 401);
  assert.equal((await trash('GET', '', teacher)).status, 403);
  assert.equal((await trash('GET', '', other)).status, 403);
  const row = (await trash()).body.records[0];
  assert.equal(row.kind, 'consultation');
  assert.equal(row.record_detail, '전화');
  assert.equal(JSON.stringify(row).includes('수정했어요'), false);
  assert.equal((await restore(row.id, other)).status, 403);
  assert.equal((await restore(row.id, principal)).body.success, true);
  const data = (await ops('GET', 'consultations?student_id=learner')).body.consultations;
  assert.equal(data[0].content, '수정했어요');
  assert.equal(data[0].next_action, '다음 상담');
  assert.equal(data[0].client_request_id, 'fixture-consult');
  assert.equal((await restore(row.id)).body.already_restored, true);
  assert.equal((await trash()).body.records.length, 0);
  assert.deepEqual({ ...f.db.prepare('SELECT deleted_by, restored_by FROM student_record_trash').get() }, {
    deleted_by: 'teacher', restored_by: 'principal'
  });
});

test('past attendance and homework deletion preserves original data and never overwrites a replacement', async t => {
  const { f, teacher, trash, restore } = recoveryFixture(t);
  const date = '2026-11-15';
  const body = { studentId: 'learner', date };
  const day = kind => kind + '/learner?date=' + date;
  for (const [kind, status] of [['attendance', '결석'], ['homework', '미완료']]) {
    const record = kind === 'attendance' ? { ...body, status, tags: '상담', memo: '상담 메모' } : { ...body, status };
    assert.equal((await f.attendance('PATCH', kind, record, null, teacher)).status, 200);
    assert.equal((await f.attendance('DELETE', day(kind), null, null, { ...teacher, id: 'unrelated' })).status, 403);
    assert.equal((await f.attendance('DELETE', day(kind), null, null, teacher)).status, 200);
    const row = (await trash()).body.records.find(item => item.kind === kind);
    assert.equal(row.record_date, date);
    assert.equal((await f.attendance('PATCH', kind, { ...record, status: '다시 입력' }, null, teacher)).status, 200);
    assert.equal((await restore(row.id)).status, 409);
    assert.equal(f.db.prepare(`SELECT status FROM ${kind} WHERE student_id=? AND date=?`).get('learner', date).status, '다시 입력');
    assert.equal((await f.attendance('DELETE', day(kind), null, null, teacher)).status, 200);
    assert.equal((await restore(row.id)).status, 200);
    const restored = f.db.prepare(`SELECT * FROM ${kind} WHERE student_id=? AND date=?`).get('learner', date);
    assert.equal(restored.status, status);
    if (kind === 'attendance') assert.equal(restored.memo, '상담 메모');
  }
  assert.equal(f.db.prepare('SELECT 1 AS present FROM homework_photo_submissions WHERE id=?').get('submission').present, 1);
});

test('clearing a school score archives it and restoring it respects a new score in the same slot', async t => {
  const { f, ops, trash, restore } = recoveryFixture(t);
  const score = value => ops('POST', 'school-exam-records/batch', {
    examYear: 2026, semester: '2학기', examType: 'final', subject: '수학', records: [{ studentId: 'learner', score: value }]
  });
  assert.equal((await score(0)).status, 200);
  assert.equal((await score('잘못된 숫자')).status, 400);
  assert.equal((await ops('GET', 'school-exam-records?studentId=learner')).body.data[0].score, 0);
  const saved = await score(84);
  assert.equal(saved.status, 200);
  assert.equal(saved.body.records[0].score, 84);
  const cleared = await score(null);
  assert.equal(cleared.status, 200);
  assert.deepEqual(cleared.body.records, []);
  assert.deepEqual(cleared.body.deleted_ids, [saved.body.records[0].id]);
  assert.equal((await ops('GET', 'school-exam-records?studentId=learner')).body.data.length, 0);
  const row = (await trash()).body.records[0];
  assert.equal(row.kind, 'school_exam');
  assert.equal((await score(93)).status, 200);
  assert.equal((await restore(row.id)).status, 409);
  const second = (await ops('GET', 'school-exam-records?studentId=learner')).body.data[0];
  assert.equal(second.score, 93);
  assert.equal((await ops('DELETE', 'school-exam-records/' + second.id)).status, 200);
  assert.equal((await restore(row.id)).status, 200);
  const active = f.db.prepare('SELECT score FROM school_exam_records WHERE is_deleted=0').all();
  assert.deepEqual(active.map(item => item.score), [84]);
});

test('a saved report can be restored while protected counsel records stay outside the trash', async t => {
  const { f, ops, trash, restore } = recoveryFixture(t);
  const made = await ops('POST', 'student-report-archives', {
    student_id: 'learner', title: '학생 상담 안내', final_message: '저장한 안내문'
  });
  assert.equal(made.status, 200);
  const id = made.body.id;
  f.db.prepare(`
    INSERT INTO student_report_archives(id,system_type,student_id,report_type,title,payload_json,final_message)
    VALUES('protected','apmath','learner','archive_counsel_publication_v1','보호된 발행본','{}','발행문')
  `).run();
  assert.equal((await ops('DELETE', 'student-report-archives/protected')).status, 403);
  assert.equal((await ops('DELETE', 'student-report-archives/' + id)).status, 200);
  assert.equal((await ops('GET', 'student-report-archives?student_id=learner')).body.data.length, 0);
  const row = (await trash('GET', '?student_id=learner')).body.records[0];
  assert.equal(row.kind, 'student_report');
  assert.equal(row.record_detail, '학생 상담 안내');
  assert.equal((await restore(row.id)).status, 200);
  assert.equal((await ops('GET', 'student-report-archives?student_id=learner')).body.data[0].final_message, '저장한 안내문');
});

test('a failure saving a deletion leaves the original record intact', async t => {
  const { f, ops } = recoveryFixture(t);
  const made = await ops('POST', 'consultations', { student_id: 'learner', content: '삭제 실패 때 보관할 기록' });
  f.hooks.inBatch = sql => {
    if (sql.includes('DELETE FROM consultations')) throw new Error('test: deletion interruption');
  };
  await assert.rejects(ops('DELETE', 'consultations/' + made.body.id), /deletion interruption/);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS count FROM student_record_trash').get().count, 0);
  assert.equal((await ops('GET', 'consultations?student_id=learner')).body.consultations[0].content, '삭제 실패 때 보관할 기록');
});

test('APMS operations access uses a scoped grant without changing the teacher account role', async t => {
  const { f, teacher, principal, other, trash } = recoveryFixture(t);
  f.db.exec(`
    INSERT INTO staff_permissions (id, teacher_id, branch, permission_key, allowed) VALUES
      ('ops-main', 'teacher', 'apmath', 'apms.all_master', 1),
      ('ops-restore', 'teacher', 'apmath', 'apms.student_records.restore', 1);
  `);
  const request = (authorization = 'Bearer fixture-token', mode = 'operations') => new Request('https://fixture.invalid/api/initial-data', {
    headers: { Authorization: authorization, 'X-APMS-Workspace': mode }
  });
  const resolve = (actor, req = request()) => resolveApmathWorkspaceTeacher(req, f.env, actor);

  assert.equal(await resolve(null), null);
  assert.strictEqual(await resolve(teacher, request('Bearer fixture-token', 'teacher')), teacher);
  assert.strictEqual(await resolve(teacher, request('Basic fixture-credentials')), teacher);
  assert.strictEqual(await resolve(principal), principal);
  const operationsTeacher = await resolve(teacher);
  assert.deepEqual(operationsTeacher, { ...teacher, account_role: 'teacher', role: 'admin' });
  assert.equal(teacher.role, 'teacher');
  assert.equal((await trash('GET', '', teacher)).status, 403);
  assert.equal((await trash('GET', '', operationsTeacher)).status, 200);
  assert.equal((await trash('GET', '', principal)).status, 200);
  assert.equal((await trash('GET', '', other)).status, 403);

  const updateTeacher = async (req, env, actor, route, url) => handleTeachers(req, env, actor, route, url, await req.json());
  const change = await f.call(updateTeacher, 'PATCH', 'teachers/teacher', { name: teacher.name, role: 'admin' }, null, operationsTeacher);
  assert.equal(change.status, 409);
  assert.equal(f.db.prepare("SELECT role FROM teachers WHERE id='teacher'").get().role, 'teacher');
  assert.equal(f.db.prepare("SELECT class_id FROM teacher_classes WHERE teacher_id='teacher'").get().class_id, 'class-a');

  f.db.exec("UPDATE staff_permissions SET allowed=0 WHERE id='ops-main'");
  f.db.exec("INSERT INTO staff_permissions (id, teacher_id, branch, permission_key) VALUES ('ops-eie', 'teacher', 'eie', 'apms.all_master')");
  assert.strictEqual(await resolve(teacher), teacher);
});

async function manualReleaseFixture(t) {
  const f = fixture(t);
  const { projectAnswerVisibilitySnapshot, commitAnswerRelease, releaseScope } =
    await import('../apmath/worker-backup/worker/helpers/assignment-answer-policy.js');
  f.db.exec(`
    ALTER TABLE class_exam_assignments ADD COLUMN saved_paper_id TEXT;
    ALTER TABLE class_exam_assignments ADD COLUMN archive2_write_key TEXT;
    ALTER TABLE class_exam_assignments ADD COLUMN archive2_snapshot_hash TEXT;
    ALTER TABLE class_exam_assignments ADD COLUMN cancelled_at TEXT;
  `);
  f.db.exec(readFileSync(new URL('../apmath/worker-backup/worker/migrations/20261216_class_exam_answer_visibility.sql', import.meta.url), 'utf8'));
  const snapshot = projectAnswerVisibilitySnapshot({
    meta: { qpp: 4 }, questions: Array.from({ length: 5 }, (_, i) => ({
      content: '합성 발문 ' + (i + 1), choices: ['하나', '둘'],
      answer: 'PRIVATE-ANSWER', solution: 'PRIVATE-SOLUTION', sourceArchiveFile: 'source-key.js',
    })),
  }, '시험 A');
  f.db.prepare(`UPDATE class_exam_assignments SET archive_file='MIXED:private-key',
    source_type='d09_restricted_v1', mixed_payload_json=?, pdf_status='ready',
    pdf_object_key='not-distributable' WHERE id='paper'`).run(snapshot.examOnly);
  f.db.prepare(`INSERT INTO class_exam_answer_visibility_v1 (assignment_id, request_hash, release_payload_json)
    VALUES ('paper', ?, ?)`).run('0'.repeat(64), snapshot.afterRelease);
  const token = await f.login();
  const read = (query, teacher = null) => f.portal('GET', 'student-portal/' + query + '?student_id=learner',
    null, teacher ? null : token, teacher);
  const exact = (teacher = null) => f.portal('GET', 'student-portal/exams?student_id=learner&assignment_id=paper',
    null, teacher ? null : token, teacher);
  const release = async () => {
    const scope = await releaseScope(f.env, 'paper');
    assert.deepEqual(scope.targets, ['learner']);
    assert.equal(await commitAnswerRelease(f.env, scope, 'teacher', false), true);
  };
  return { ...f, token, read, exact, release };
}

test('hidden answers: home/list/preview, detail, stale PDF and every OMR write wait for teacher release', async t => {
  const f = await manualReleaseFixture(t);
  const preview = { id: 'teacher', role: 'teacher' };
  const privateClues = /PRIVATE-ANSWER|PRIVATE-SOLUTION|private-key|source-key|not-distributable/;
  for (const result of [await f.read('home'), await f.read('exams'), await f.exact(), await f.exact(preview)]) {
    assert.equal(result.status, 200);
    assert.match(result.headers.get('Cache-Control'), /no-store/);
    assert.doesNotMatch(JSON.stringify(result.body), privateClues);
    const [exam] = result.body.exams || result.body.class_exam_assignments;
    assert.equal(exam.answer_visibility, 'withheld');
    assert.equal(exam.archive_file, '');
    assert.equal(exam.pdf_ready, false);
  }
  const question = JSON.parse((await f.exact()).body.exams[0].mixed_payload_json).questions[0];
  assert.equal(question.content, '합성 발문 1');
  assert.deepEqual(question.choices, ['하나', '둘']);
  assert(!('answer' in question) && !('solution' in question));
  const pdf = () => f.portal('GET', 'student-portal/exam-pdf?student_id=learner&assignment_id=paper', null, f.token);
  assert.equal((await pdf()).status, 403);
  for (const [method, op] of [['POST', 'omr-submit'], ['PATCH', 'omr-submit'], ['POST', 'omr-withdraw']]) {
    const blocked = await f.portal(method, 'student-portal/' + op,
      { student_id:'learner', student_token:f.token, assignment_id:'paper', wrong_ids:[2] });
    assert.equal(blocked.status, 409);
    assert.equal(blocked.body.code, 'ANSWER_RELEASE_REQUIRED');
  }
  for (const table of ['exam_sessions', 'wrong_answers', 'assessment_result_items'])
    assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM ' + table).get().n, 0);
  assert.equal(f.db.prepare('SELECT released_at FROM class_exam_answer_visibility_v1').get().released_at, null);

  await f.release();
  for (const result of [await f.read('home'), await f.read('exams')]) {
    assert.doesNotMatch(JSON.stringify(result.body), privateClues);
    assert.equal((result.body.exams || result.body.class_exam_assignments)[0].answer_visibility, 'released');
  }
  for (const result of [await f.exact(), await f.exact(preview)]) {
    assert.equal(result.status, 200);
    const [exam] = result.body.exams;
    const payload = JSON.parse(exam.mixed_payload_json);
    assert.equal(exam.answer_visibility, 'released');
    assert.equal(payload.questions[0].answer, 'PRIVATE-ANSWER');
    assert.equal(payload.questions[0].solution, 'PRIVATE-SOLUTION');
    assert.doesNotMatch(JSON.stringify(exam), /private-key|source-key|not-distributable/);
  }
  assert.equal((await pdf()).status, 403);
  const received = await f.submit(f.token, [2]);
  assert.equal(received.status, 200, JSON.stringify(received.body));
  assert.equal(received.body.session.score, 80);
  const replay = await f.submit(f.token, [2]);
  assert.equal(replay.body.already_submitted, true);
  assert.equal(replay.body.session.id, received.body.session.id);
  assert.equal((await f.submit(f.token, [1])).body.code, 'OMR_ALREADY_SUBMITTED');
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM assessment_result_items').get().n, 5);
  assert.deepEqual((await f.exact()).body.exams[0].wrong_ids, [2]);
  const notebook = await f.portal('GET', 'student-portal/exams?student_id=learner&notebook_offset=0', null, f.token);
  assert.equal(notebook.body.exams[0].has_snapshot, true);
  assert.equal(notebook.body.exams[0].answer_visibility, 'released');
  assert.doesNotMatch(JSON.stringify(notebook.body), privateClues);
  f.db.exec("UPDATE class_exam_assignments SET student_hidden=1 WHERE id='paper'");
  assert.doesNotMatch(JSON.stringify((await f.exact()).body), privateClues);
});

test('a restricted assignment cannot be graded on unavailable policy or a replacement during submission', async t => {
  const f = await manualReleaseFixture(t);
  await f.release();
  f.hooks.beforeBatch = () => {
    f.db.exec(`INSERT INTO class_exam_assignment_lifecycle_events
      (event_id, assignment_id, related_assignment_id, actor_teacher_id, operation, operation_identity)
      VALUES ('h', 'new-paper', 'paper', 'teacher', 'REPLACEMENT_ASSIGNMENT', 'h')`);
    f.hooks.beforeBatch = null;
  };
  assert.equal((await f.submit(f.token, [2])).status, 409);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM exam_sessions').get().n, 0);
  assert.doesNotMatch(JSON.stringify((await f.exact()).body), /PRIVATE-ANSWER|PRIVATE-SOLUTION/);
  f.db.exec('DROP TABLE class_exam_answer_visibility_v1');
  assert.equal((await f.submit(f.token, [2])).status, 409);
  assert.doesNotMatch(JSON.stringify((await f.exact()).body), /PRIVATE-ANSWER|PRIVATE-SOLUTION/);
});

test('held assignments do not surface linked or legacy score and wrong-answer metadata', async t => {
  const f = await manualReleaseFixture(t);
  f.db.exec(`
    INSERT INTO exam_sessions(id,student_id,exam_title,exam_date,question_count,class_id,archive_file,score,assignment_id)
    VALUES ('staff-session','learner','시험 A','2026-12-01',5,'class-a','MIXED:private-key',80,'paper');
    INSERT INTO wrong_answers(session_id,question_id,student_id) VALUES ('staff-session','2','learner');
  `);
  for (const assignment of ['paper', null]) {
    f.db.prepare("UPDATE exam_sessions SET assignment_id=? WHERE id='staff-session'").run(assignment);
    for (const response of [await f.read('home'), await f.read('exams'), await f.exact()]) {
      const [exam] = response.body.exams || response.body.class_exam_assignments;
      assert.equal(exam.answer_visibility, 'withheld');
      assert.equal(exam.is_submitted, 0);
      assert.equal(exam.has_live_session, false);
      assert.equal(exam.score, null);
      assert.equal(exam.session_id, null);
      assert.deepEqual(exam.wrong_ids, []);
      assert.doesNotMatch(JSON.stringify(response.body), /staff-session|private-key/);
    }
  }
  await f.release();
  const released = (await f.exact()).body.exams[0];
  assert.equal(released.is_submitted, 0);
  assert.equal(released.session_id, null);
});
