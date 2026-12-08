import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import model from '../apmath/js/archive-counsel-model.js';
import { handleCounselReports, COUNSEL_PUBLICATION } from '../apmath/worker-backup/worker/routes/counsel-reports.js';
import { handleOperations } from '../apmath/worker-backup/worker/routes/operations.js';

function fixture() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../apmath/worker-backup/worker/migrations/20260620_student_report_archives.sql', import.meta.url), 'utf8'));
  db.exec(`
    CREATE TABLE teacher_classes(teacher_id, class_id);
    CREATE TABLE class_students(class_id, student_id);
    CREATE TABLE exam_sessions(id, class_id, assignment_id, student_id, archive_file, question_count, exam_date, created_at);
    CREATE TABLE assessment_result_items(session_id, order_no, result_status, source_archive_file);
    CREATE TABLE class_exam_assignments(id, class_id, archive_file, question_count, cancelled_at);
    CREATE TABLE class_exam_assignment_exclusions(assignment_id, student_id);
    CREATE TABLE class_exam_assignment_lifecycle_events(related_assignment_id, operation);
    INSERT INTO teacher_classes VALUES ('teacher','class');
    INSERT INTO class_students VALUES ('class','student');
    INSERT INTO exam_sessions VALUES
      ('session','class','a','student','exams/original/exam.js',2,'2026-12-02','2026-12-02'),
      ('session-b','class','b','student','exams/original/exam.js',2,'2026-12-03','2026-12-03');
    INSERT INTO class_exam_assignments VALUES ('a','class','exams/original/exam.js',2,NULL), ('b','class','exams/original/exam.js',2,NULL);
  `);
  const env = { DB: { prepare(sql) {
    const statement = db.prepare(sql);
    return { bind(...args) { return {
      first: async () => statement.get(...args) || null,
      all: async () => ({ results: statement.all(...args) }),
      run: async () => statement.run(...args)
    }; } };
  } } };
  const ids = { session_id: 'session', assignment_id: 'a', student_id: 'student' };
  const teacher = { id: 'teacher', role: 'teacher' };
  async function call(action, method = 'GET', body = {}, actor = teacher, legacy = false) {
    const data = legacy ? body : { ...ids, ...body };
    const url = new URL('https://worker.test/api/' + (legacy ? 'student-report-archives' : 'counsel-reports') + (action ? '/' + action : ''));
    if (method === 'GET') url.search = new URLSearchParams(data);
    const req = new Request(url, { method, body: method === 'GET' ? undefined : JSON.stringify(data) });
    const handler = legacy ? handleOperations : handleCounselReports;
    const res = await handler(req, env, actor, url.pathname.split('/').filter(Boolean), url);
    return { status: res.status, ...await res.json() };
  }
  function snapshot(memo) {
    const assignment = { id: 'a', classId: 'class', file: 'original/exam.js', className: '반', date: '', count: 2 };
    const session = { id: 'session', studentId: 'student', name: '학생', date: '', archived: false };
    const result = model.analyzeStudent({ assignment, questionRows: [] }, { ...session, count: 2, recordedCount: 2,
      items: [{ order_no: 1, result_status: 'wrong' }], wrongs: [] }, [], () => '');
    return model.publicationSnapshot({ file: assignment.file, title: '기말', kind: '기출', year: 2026 },
      { ...result, session, pack: { assignment } }, null, null, memo);
  }
  return { db, call, snapshot, teacher };
}

test('상담 초안은 응시별로 분리하고 같은 버전에서 경쟁하는 쓰기 하나만 반영한다', async () => {
  const { call } = fixture();
  assert.equal((await call('')).draft, null);
  const save = (memo, expected_version, scope = {}) => call('draft', 'POST', { memo, expected_version, ...scope });
  const a = await save(' 최초 ', 0);
  assert.equal(a.draft.memo, ' 최초 ');
  assert.equal((await save(' 최초 ', 0)).draft.version, 1);
  const race = await Promise.all([save('수정1', 1), save('수정2', 1)]);
  assert.deepEqual(race.map(r => r.status).sort(), [200, 409]);
  const other = { session_id: 'session-b', assignment_id: 'b' };
  assert.equal((await call('', 'GET', other)).draft, null);
  assert.equal((await save('별도', 0, other)).draft.version, 1);
  assert.equal((await call('', 'GET', { assignment_id: 'b' })).status, 404);
  assert.equal((await call('', 'GET', { student_id: 'unrelated' })).status, 404);
  assert.equal((await call('', 'GET', {}, { role: 'teacher', id: 'other' })).status, 403);
});

test('발행본은 당시 초안과 일치해야 하며 재시도·재열기와 기존 보관함 보호를 적용한다', async () => {
  const { call, snapshot, teacher, db } = fixture();
  const draft = await call('draft', 'POST', { expected_version: 0, memo: '당시 의견' });
  const body = { expected_version: draft.draft.version, request_id: 'unique-request-1', snapshot: snapshot('당시 의견') };
  assert.equal((await call('publish', 'POST', { ...body, snapshot: snapshot('다른 의견') })).status, 409);
  const created = await call('publish', 'POST', body);
  assert.equal(created.status, 200);
  const pub = created.published;
  assert.equal((await call('publish', 'POST', body)).published.id, pub.id);
  const modified = structuredClone(body);
  modified.snapshot.entry.summary = '변경';
  assert.equal((await call('publish', 'POST', modified)).status, 409);
  await call('draft', 'POST', { expected_version: 1, memo: '새 의견' });
  assert.equal((await call('publish', 'POST', { ...body, request_id: 'unique-request-2' })).status, 409);
  assert.deepEqual((await call('publish', 'POST', body)).published, pub);
  assert.deepEqual((await call('published/' + pub.id)).published, pub);
  assert.equal((await call('published/' + pub.id, 'GET', { session_id: 'session-b', assignment_id: 'b' })).status, 404);
  assert.equal((await call('')).published.length, 1);
  const legacy = (action, method, data) => call(action, method, data, teacher, true);
  assert.deepEqual((await legacy('', 'GET', { student_id: 'student' })).data, []);
  assert.equal((await legacy(pub.id, 'PATCH', { final_message: '수정' })).status, 403);
  assert.equal((await legacy('', 'POST', { student_id: 'student', final_message: '문구', report_type: COUNSEL_PUBLICATION })).status, 403);
  const normal = await legacy('', 'POST', { student_id: 'student', final_message: '기존 기록' });
  assert.equal(normal.status, 200);
  assert.equal((await legacy(normal.id, 'PATCH', { reportType: COUNSEL_PUBLICATION })).status, 403);
  db.exec("INSERT INTO class_exam_assignment_exclusions VALUES('a','student')");
  assert.deepEqual((await call('published/' + pub.id)).published, pub);
  assert.equal((await call('draft', 'POST', { expected_version: 2, memo: '열람용' })).status, 403);
});

test('a stored v1 publication remains readable without changing its snapshot', async () => {
  const { call, snapshot } = fixture();
  await call('draft', 'POST', { expected_version: 0, memo: '이전 상담 기록' });
  const old = snapshot('이전 상담 기록');
  old.schema_version = 1;
  delete old.entry.session.school_exam_score;
  delete old.entry.session.school_exam_score_source;
  const made = await call('publish', 'POST', { expected_version: 1, request_id: 'legacy-v1-record', snapshot: old });
  assert.equal(made.status, 200);
  const read = await call('published/' + made.published.id);
  assert.equal(read.status, 200);
  assert.deepEqual(read.published.snapshot, old);
});

test('학원 전체의 최신 명시 정오를 집계하며 4/30은 13으로 반올림한다', async () => {
  const { call, db } = fixture();
  db.exec(`
    INSERT INTO class_exam_assignments VALUES
      ('other','elsewhere','original/exam.js',2,NULL),
      ('cancelled','elsewhere','exams/original/exam.js',2,'2026-12-03'),
      ('foreign','elsewhere','exams/original/other.js',2,NULL);
    INSERT INTO assessment_result_items VALUES
      ('session',1,'wrong',NULL), ('session-b',1,'correct',NULL), ('session-b',2,'wrong',NULL);
    INSERT INTO exam_sessions VALUES
      ('cancelled-session','elsewhere','cancelled','extra1','original/exam.js',2,'2026-12-03',''),
      ('excluded-session','elsewhere','other','extra2','original/exam.js',2,'2026-12-03',''),
      ('foreign-session','elsewhere','foreign','extra3','original/other.js',2,'2026-12-03','');
    INSERT INTO class_exam_assignment_exclusions VALUES ('other','extra2');
    INSERT INTO assessment_result_items VALUES
      ('cancelled-session',1,'correct',NULL), ('excluded-session',1,'correct',NULL),
      ('foreign-session',1,'correct',NULL);
  `);
  const addExam = db.prepare("INSERT INTO exam_sessions VALUES (?,'elsewhere','other',?,'./exams/original/exam.js',2,'2026-12-03','')");
  const addItem = db.prepare("INSERT INTO assessment_result_items VALUES (?,?,?,?)");
  for (let index = 1; index < 30; index++) {
    const id = 'other-' + index;
    addExam.run(id, id);
    addItem.run(id, 1, index <= 3 ? 'correct' : 'wrong', 'original/exam.js');
    addItem.run(id, 2, 'unchecked', null);
  }
  const result = await call('academy-rates');
  assert.deepEqual(result.rates, [{ ordinal: 1, correct_rate: 13 }, { ordinal: 2, correct_rate: 0 }]);
  assert.equal((await call('academy-rates', 'GET', {}, { role: 'teacher', id: 'no-class' })).status, 403);
});

test('학년 분석은 다른 반과 다른 출제 날짜를 합산하고 같은 학생의 최신 응시만 집계한다', async () => {
  const { call, db } = fixture();
  db.exec(`
    ALTER TABLE exam_sessions ADD COLUMN score;
    CREATE TABLE classes(id, grade);
    CREATE TABLE students(id, grade);
    CREATE TABLE wrong_answers(session_id, question_id);
    INSERT INTO classes VALUES('class','중1'),('other-class','중학교 1학년'),('other-grade','중2');
    INSERT INTO students VALUES('advanced-student','중1'),('different-grade-in-room','중2');
    INSERT INTO class_exam_assignments VALUES
      ('other','other-class','./archive/exams/original/exam.js',2,NULL),
      ('different','other-grade','original/exam.js',2,NULL),
      ('other-paper','other-class','original/other.js',2,NULL),
      ('cancelled','other-class','original/exam.js',2,'2026-12-04'),
      ('excluded','other-class','original/exam.js',2,NULL),
      ('replaced','other-class','original/exam.js',2,NULL);
    INSERT INTO exam_sessions VALUES
      ('own-session','class','b','own-student','original/exam.js',2,'2026-12-03','',NULL),
      ('other-session','other-class','other','other-student','original/exam.js',2,'2026-12-04','',50),
      ('newest','other-class','other','student','original/exam.js',2,'2026-12-06','',NULL),
      ('grade-session','other-grade','different','different-grade-student','original/exam.js',2,'2026-12-04','',100),
      ('advanced-session','other-grade','different','advanced-student','original/exam.js',2,'2026-12-04','',NULL),
      ('offgrade-session','class','a','different-grade-in-room','original/exam.js',2,'2026-12-04','',100),
      ('paper-session','other-class','other-paper','different-paper-student','original/other.js',2,'2026-12-04','',100),
      ('cancelled-session','other-class','cancelled','cancelled-student','original/exam.js',2,'2026-12-04','',100),
      ('excluded-session','other-class','excluded','excluded-student','original/exam.js',2,'2026-12-04','',100),
      ('replaced-session','other-class','replaced','replaced-student','original/exam.js',2,'2026-12-04','',100);
    INSERT INTO assessment_result_items VALUES
      ('session',1,'correct',NULL), ('session-b',1,'wrong',NULL),
      ('newest',1,'correct',NULL), ('newest',2,'correct','original/other.js');
    INSERT INTO wrong_answers VALUES('other-session','q01');
    INSERT INTO class_exam_assignment_exclusions VALUES('excluded','excluded-student');
    INSERT INTO class_exam_assignment_lifecycle_events VALUES('replaced','REPLACEMENT_ASSIGNMENT');
  `);
  const result = await call('grade-analysis');
  assert.deepEqual(result, { status: 200, success: true, grade: '중1', classCount: 3, report: {
    students: 4, duplicateCount: 0, completeCount: 1, average: 50,
    questions: [{ no: 1, correct: 1, wrong: 1 }, { no: 2, correct: 1, wrong: 0 }]
  } });
  assert.equal((await call('grade-analysis', 'GET', { assignment_id: 'other' })).status, 403);
  assert.equal((await call('grade-analysis', 'GET', {}, { role: 'student', id: 'student' })).status, 403);
  assert.equal((await call('grade-analysis', 'GET', {}, null)).status, 401);
  db.exec(`
    INSERT INTO class_exam_assignments VALUES ('mixed','class','MIXED:one',2,NULL), ('different-mix','class','MIXED:two',2,NULL);
    INSERT INTO exam_sessions VALUES
      ('mix-session','class','mixed','student','MIXED:one',2,'2026-12-07','',NULL),
      ('another-mix-session','class','different-mix','another','MIXED:two',2,'2026-12-07','',NULL);
    INSERT INTO assessment_result_items VALUES
      ('mix-session',1,'wrong','original/exam.js'), ('another-mix-session',1,'correct','original/exam.js');
  `);
  const mixed = await call('grade-analysis', 'GET', { assignment_id: 'mixed' });
  assert.equal(mixed.report.students, 1);
  assert.deepEqual(mixed.report.questions[0], { no: 1, correct: 0, wrong: 1 });
});

test('선택한 부록을 발행본에 보관하며 풀이 필드나 잘못된 난도는 거부한다', async () => {
  const { call, snapshot } = fixture();
  const base = snapshot('');
  const appendix = [{ no: '1', difficulty: null, unit: '수와 연산', type: '', correctRate: 13 }];
  const frozen = model.publicationSnapshot(base.group, base.entry, null, null, '', appendix);
  appendix[0].difficulty = 4;
  appendix[0].correctRate = 100;
  await call('draft', 'POST', { expected_version: 0, memo: '' });
  const publish = snapshot => call('publish', 'POST', { expected_version: 1, request_id: 'appendix-request', snapshot });
  for (const row of [{ ...appendix[0], method: '풀이' }, { ...appendix[0], difficulty: 6 }, { ...appendix[0], correctRate: 101 }]) {
    assert.equal((await publish({ ...frozen, appendix: [row] })).status, 400);
  }
  const created = await publish(frozen);
  assert.equal(created.status, 200);
  const read = await call('published/' + created.published.id);
  assert.equal(read.published.snapshot.entry.parentCopyVersion, 1);
  assert.equal(read.published.snapshot.entry.summary, frozen.entry.summary);
  assert.deepEqual(read.published.snapshot.appendix, [{ no: '1', difficulty: null, unit: '수와 연산', type: '', correctRate: 13 }]);
});

test('발행 시 실제 응시와 문서의 배정·학생·원본, 자료 크기와 문항 정오를 검증한다', async () => {
  const { call, snapshot } = fixture();
  const s = snapshot('');
  await call('draft', 'POST', { expected_version: 0, memo: '' });
  const publish = snapshot => call('publish', 'POST', { expected_version: 1, request_id: 'another-request-id', snapshot });
  for (const change of [
    x => { x.entry.session.studentId = 'other'; },
    x => { x.entry.pack.assignment.classId = 'other'; },
    x => { x.group.file = 'other'; },
    x => { x.entry.marks.pop(); },
    x => { x.entry.questions[0].no = 'invalid'; },
    x => { x.entry.summary = '<p>문구</p>'; },
    x => { x.entry.report.byLevel[0].correct = '1'; }
  ]) {
    const changed = structuredClone(s);
    change(changed);
    assert.equal((await publish(changed)).status, 400);
  }
  assert.equal((await publish({ oversized: 'a'.repeat(1_500_000) })).status, 413);
});

test('응답 유실 뒤 배정 원본·명단이 바뀌어도 동일 발행은 복원하고 교사 권한 철회는 적용한다', async () => {
  const { call, snapshot, db } = fixture();
  await call('draft', 'POST', { expected_version: 0, memo: '' });
  const body = { expected_version: 1, request_id: 'replayed-request-1', snapshot: snapshot('') };
  const issued = (await call('publish', 'POST', body)).published;
  db.exec("UPDATE class_exam_assignments SET question_count=3,archive_file='updated.js' WHERE id='a'");
  assert.deepEqual((await call('publish', 'POST', body)).published, issued);
  assert.equal((await call('publish', 'POST', { ...body, request_id: 'fresh-request-id' })).status, 400);
  db.exec("INSERT INTO class_exam_assignment_exclusions VALUES ('a','student')");
  assert.deepEqual((await call('publish', 'POST', body)).published, issued);
  assert.equal((await call('publish', 'POST', { ...body, snapshot: snapshot('다른 내용') })).status, 409);
  assert.equal((await call('publish', 'POST', { ...body, request_id: 'fresh-request-id' })).status, 403);
  db.exec("DELETE FROM teacher_classes WHERE teacher_id='teacher'");
  assert.equal((await call('publish', 'POST', body)).status, 403);
});
