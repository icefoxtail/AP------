'use strict';
// 아카이브 클리닉 란 "출제" 단계 검사.
// 1) 서버 응답(exam-sessions/by-class) -> ClinicIssueCore db 옮기기, 최근 1달 시험 거르기, 고른 값 -> 요약(학생 수·문항 수·빠지는 학생).
// 2) 화면(archive2-clinic.js)이 서버로 보내는 POST wrong-clinics 본문은 ClinicIssueCore.buildWrongClinicRequest 결과 그대로다
//    (가짜 Archive2Api.request로 받는다. 실제 서버로는 아무 요청도 나가지 않는다). 두 번 눌러도 한 번만 보낸다. 실패하면 고른 값이 남는다.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const Core = require('../shared/clinic/clinic-issue-core.js');
const Model = require('../archive/archive2-clinic-model.js');

const FILE = 'original/middle/m2/2mid/25_school_m2_2mid.js';
const FILE2 = 'original/middle/m2/2mid/24_school_m2_2mid.js';
const TODAY = '2026-11-29';
const NOW = () => new Date('2026-11-29T12:00:00+09:00');

function byClassResponse() {
  const q = (assignmentId, orderNo, uid) => ({
    assignment_id: assignmentId, order_no: orderNo, question_uid: uid,
    source_archive_file: FILE, source_question_no: String(orderNo), source_question_ordinal: orderNo,
    resolution_status: 'VERIFIED', metadata_revision: 'rev-1', metadata_hash: `hash-${uid}`,
  });
  return {
    success: true,
    students: [
      { id: 's1', name: '김하늘', grade: '중2' },
      { id: 's2', name: '이도윤', grade: '중2' },
      { id: 's3', name: '박서준', grade: '중2' },
    ],
    sessions: [
      { id: 'e11', assignment_id: 'a1', class_id: 'c1', student_id: 's1', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: FILE, question_count: 5 },
      { id: 'e12', assignment_id: 'a1', class_id: 'c1', student_id: 's2', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: FILE, question_count: 5 },
      { id: 'e13', assignment_id: 'a1', class_id: 'c1', student_id: 's3', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: FILE, question_count: 5 },
      { id: 'e21', assignment_id: 'a2', class_id: 'c1', student_id: 's1', exam_date: '2026-09-10', exam_title: '9월 단원평가', archive_file: FILE2, question_count: 4 },
    ],
    wrong_answers: [
      { session_id: 'e11', question_id: 2 }, { session_id: 'e11', question_id: 4 },
      { session_id: 'e12', question_id: 2 },
      { session_id: 'e21', question_id: 1 },
      { session_id: 'e-other-class', question_id: 3 }, // 받은 응시가 아닌 오답(다른 반 응시)은 버린다
    ],
    blueprints: [],
    assignments: [
      { id: 'a1', class_id: 'c1', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: FILE, question_count: 5 },
      { id: 'a2', class_id: 'c1', exam_date: '2026-09-10', exam_title: '9월 단원평가', archive_file: FILE2, question_count: 4 },
    ],
    exclusions: [],
    result_items: [],
    assignment_questions: [1, 2, 3, 4, 5].map((n) => q('a1', n, `qid_v1_${n}`)),
  };
}
const CLASSES = [{ id: 'c1', name: '중2A', grade: '중2' }, { id: 'c2', name: '중2B', grade: '중2' }];
const ctxOf = (db) => ({ db, now: NOW });
const db = () => Model.buildIssueDb({ classId: 'c1', classes: CLASSES, byClass: byClassResponse() });

test('buildIssueDb: by-class 응답이 공용 모듈 db가 되고, 반 명단·받은 응시의 오답만 남는다', () => {
  const d = db();
  assert.deepEqual(d.class_students.map((r) => r.student_id), ['s1', 's2', 's3']);
  assert.ok(d.class_students.every((r) => r.class_id === 'c1'));
  assert.ok(d.students.every((s) => s.status === '재원'), '서버가 재원생만 주므로 상태를 재원으로 채운다');
  assert.equal(d.wrong_answers.length, 4);
  assert.ok(!d.wrong_answers.some((r) => r.session_id === 'e-other-class'));
  assert.equal(d.class_exam_assignment_questions.length, 5);
  assert.deepEqual(Model.buildIssueDb({}).exam_sessions, [], '빈 응답도 깨지지 않는다');
});

test('시험 목록: 기본은 최근 1달, 더 보기는 1달 반(45일)까지만, 그보다 오래된 시험은 보이지 않는다', () => {
  const groups = Core.getClassExamGroups(ctxOf(db()), 'c1');
  assert.equal(groups.length, 2);
  const recent = Model.recentExams(groups, { today: TODAY });
  assert.deepEqual(recent.rows.map((g) => g.examTitle), ['2학기 중간 대비']);
  assert.equal(recent.moreCount, 0, '9월 시험은 45일보다 오래돼 더 보기에도 없다');
  assert.deepEqual(Model.recentExams(groups, { today: TODAY, showMore: true }).rows.map((g) => g.examTitle), ['2학기 중간 대비']);
  assert.equal(Model.examTakers(groups.find((g) => g.examTitle === '2학기 중간 대비')), 3);

  // 경계: 한 달 전(10-29)은 기본에 보이고, 45일 전(10-15)은 더 보기에만, 10-14는 어디에도 없다. 날짜 없는 시험은 늘 보인다.
  const g = (examTitle, examDate) => ({ examKey: examTitle, examTitle, examDate });
  const sample = [g('a', '2026-11-28'), g('b', '2026-10-29'), g('c', '2026-10-28'), g('d', '2026-10-15'), g('e', '2026-10-14'), g('f', '')];
  const base = Model.recentExams(sample, { today: TODAY });
  assert.deepEqual(base.rows.map((r) => r.examTitle), ['a', 'b', 'f']);
  assert.equal(base.moreCount, 2);
  assert.deepEqual(Model.recentExams(sample, { today: TODAY, showMore: true }).rows.map((r) => r.examTitle), ['a', 'b', 'c', 'd', 'f']);
  assert.deepEqual(Model.examWindow(TODAY), { from: '2026-10-29', to: TODAY });
  assert.deepEqual(Model.examWindow(TODAY, true), { from: '2026-10-15', to: TODAY });
});

test('issuePlan 학생별: 오답 없는 학생은 빠지고 요약 숫자가 모듈 payload와 같다', () => {
  const ctx = ctxOf(db());
  const [exam] = Core.getClassExamGroups(ctx, 'c1');
  const plan = Model.issuePlan(Core, ctx, 'c1', { mode: 'student', examKeys: [exam.examKey], studentIds: ['s1', 's2', 's3'], title: '중2A 오답 클리닉 · 11/29' });
  assert.equal(plan.canIssue, true);
  assert.deepEqual(plan.recipients, ['s1', 's2']);
  assert.deepEqual(plan.skipped.map((s) => s.name), ['박서준']);
  const payload = Core.buildPayload(ctx, 'c1', { mode: 'student', selectedExamKeys: [exam.examKey], selectedStudentIds: ['s1', 's2', 's3'], headerOptions: { title: '중2A 오답 클리닉 · 11/29' } });
  const moduleItems = payload.students.reduce((sum, row) => sum + row.wrongItems.length, 0);
  assert.equal(plan.itemCount, moduleItems);
  assert.equal(plan.itemCount, 3);
  assert.deepEqual(plan.perStudent.map((s) => [s.name, s.count]), [['김하늘', 2], ['이도윤', 1]]);
  // 본문은 모듈이 만든 그대로(받는 학생 = 오답이 있는 학생)
  assert.deepEqual(plan.request, Core.buildWrongClinicRequest(ctx, 'c1', payload, ['s1', 's2']));
  assert.equal(plan.request.title, '중2A 오답 클리닉 · 11/29');
  assert.deepEqual(plan.request.targets.map((t) => t.student_id), ['s1', 's2']);
  // 미리보기는 한 학생 것만
  assert.deepEqual(Model.previewPayload(plan, 's2').students.map((r) => r.studentId), ['s2']);
  assert.deepEqual(Model.previewPayload(plan, '').students.map((r) => r.studentId), ['s1']);
});

test('issuePlan 반 공통: 고른 학생 모두가 같은 공통 문항을 받는다', () => {
  const ctx = ctxOf(db());
  const [exam] = Core.getClassExamGroups(ctx, 'c1');
  const plan = Model.issuePlan(Core, ctx, 'c1', { mode: 'class', examKeys: [exam.examKey], studentIds: ['s1', 's3'] });
  const payload = Core.buildPayload(ctx, 'c1', { mode: 'class', selectedExamKeys: [exam.examKey], selectedStudentIds: ['s1', 's3'], headerOptions: null });
  assert.equal(plan.itemCount, payload.classWrongItems.length);
  assert.equal(plan.itemCount, 2, '반 전체 오답 2·4번(통계는 반 전체 기준)');
  assert.deepEqual(plan.recipients, ['s1', 's3'], '오답이 없는 학생도 공통 문항을 받는다');
  assert.deepEqual(plan.skipped, []);
  assert.deepEqual(plan.request, Core.buildWrongClinicRequest(ctx, 'c1', payload, ['s1', 's3']));
  assert.equal(plan.request.mode, 'class');
});

test('issuePlan: 시험·학생을 안 골랐거나 오답이 0건이면 낼 수 없고 읽히는 문구가 있다', () => {
  const ctx = ctxOf(db());
  const [exam] = Core.getClassExamGroups(ctx, 'c1');
  const cases = [
    [{ examKeys: [], studentIds: ['s1'] }, 'no-exam'],
    [{ examKeys: [exam.examKey], studentIds: [] }, 'no-student'],
    [{ examKeys: [exam.examKey], studentIds: ['s3'] }, 'no-wrong'],
  ];
  for (const [input, reason] of cases) {
    const plan = Model.issuePlan(Core, ctx, 'c1', { mode: 'student', ...input });
    assert.equal(plan.canIssue, false);
    assert.equal(plan.reason, reason);
    assert.equal(plan.request, null, '낼 수 없으면 보낼 본문도 없다');
    assert.ok(Model.issueReasonText(reason).length > 5);
  }
});

test('출제 실패 문구: 로그인·권한·응답 늦음·서버 실패가 서로 다르고 "학생에게 가지 않았습니다"를 분명히 한다', () => {
  const login = Model.issueFailureText({ status: 401 });
  const notSent = Model.issueFailureText({ requestNotSent: true });
  const forbidden = Model.issueFailureText({ status: 403 });
  const timeout = Model.issueFailureText({ timeout: true });
  const server = Model.issueFailureText({ status: 400, data: { message: '배포 대상 학생이 없습니다.' } });
  assert.match(login, /로그인/);
  assert.equal(notSent, login);
  assert.match(forbidden, /권한/);
  assert.match(timeout, /확인하지 못했습니다/);
  assert.match(server, /배포 대상 학생이 없습니다/);
  for (const text of [login, forbidden, server]) assert.match(text, /학생에게 가지 않았습니다/);
  assert.equal(Model.defaultIssueTitle('중2A', TODAY), '중2A 오답 클리닉 · 11/29');
});

// ---- 화면 파일: 가짜 Archive2Api.request로 보낸 본문을 받는다 ----
function loadScreen(fakeRequest) {
  const listeners = {};
  const window = {
    addEventListener: (type, fn) => { listeners[type] = fn; },
    confirm: () => true,
    innerWidth: 1366,
    scrollTo() {},
  };
  const sandbox = {
    window, console, URLSearchParams, setTimeout, clearTimeout, Promise, Map, Set, Date,
    location: { search: '?view=clinic&clinic_class=c1&issue=1', origin: 'http://127.0.0.1' },
    history: { back() {} },
    localStorage: { getItem: () => null, setItem() {} },
  };
  sandbox.globalThis = sandbox;
  window.ClinicIssueCore = Core;
  window.Archive2ClinicModel = Model;
  window.Archive2Api = { request: fakeRequest };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, 'archive/archive2-clinic.js'), 'utf8'), sandbox, { filename: 'archive2-clinic.js' });
  const Screen = window.Archive2Clinic;
  const S = Screen.state;
  // 화면 그리기는 꺼 둔다(active false: draw가 아무것도 하지 않는다). 자료·고른 값은 직접 채운다.
  S.ctx = { active: () => false, urlState() {}, replaceUrlState() {} };
  S.classes = CLASSES; S.classesState = 'ready';
  S.classId = 'c1'; S.issue = true;
  S.issueData.set('c1', { state: 'ready', db: db() });
  return { Screen, S };
}
const stripTime = (body) => ({ ...body, payload: { ...body.payload, createdAt: '', createdDate: '' } });

test('화면 출제: POST wrong-clinics 본문이 모듈 결과와 같고, 두 번 눌러도 한 번만 보내며, 끝나면 출제별 목록을 다시 읽는다', async () => {
  const calls = [];
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  const fake = async (route, body, method, options) => {
    calls.push({ route, body, method, options });
    if (route === '/wrong-clinics') { await gate; return { success: true, set_id: 'wcs_new', packet_count: 2, packets: [] }; }
    if (route.startsWith('/wrong-clinics/class-status')) return { success: true, clinics: [{ set_id: 'wcs_new', title: 't', mode: 'student', created_at: '2026-11-29 12:00:00', student_packets: [] }] };
    if (route.startsWith('/class-exam-assignments/roster')) return { success: true, students: [] };
    throw new Error(`unexpected ${route}`);
  };
  const { Screen, S } = loadScreen(fake);
  const ctx = ctxOf(S.issueData.get('c1').db);
  const [exam] = Core.getClassExamGroups(ctx, 'c1');
  S.pick = null;
  // pick()은 화면 안에서 만든다: 첫 submit 전에 값을 넣기 위해 한 번 만들어 둔다.
  S.pick = { classId: 'c1', students: new Set(['s1', 's2', 's3']), exams: new Set([exam.examKey]), mode: 'student', showMore: false, title: '', titleEdited: false, previewId: '', previewOpen: false, busy: false, error: '' };

  const first = Screen.submitIssue();
  const second = Screen.submitIssue(); // 진행 중에 또 누름
  release();
  await Promise.all([first, second]);

  const posts = calls.filter((c) => c.route === '/wrong-clinics');
  assert.equal(posts.length, 1, '같은 출제를 두 번 보내지 않는다');
  assert.equal(posts[0].method, 'POST');
  const title = Model.defaultIssueTitle('중2A', Model.todayKst());
  const payload = Core.buildPayload(ctx, 'c1', { mode: 'student', selectedExamKeys: [exam.examKey], selectedStudentIds: ['s1', 's2', 's3'], headerOptions: { title } });
  const expected = Core.buildWrongClinicRequest(ctx, 'c1', payload, ['s1', 's2']);
  assert.deepEqual(stripTime(JSON.parse(JSON.stringify(posts[0].body))), stripTime(JSON.parse(JSON.stringify(expected))));
  assert.ok(calls.some((c) => c.route.startsWith('/wrong-clinics/class-status?class_id=c1')), '출제 뒤 그 반 목록을 다시 읽는다');
  assert.equal(S.issue, false, '출제 화면을 닫고');
  assert.equal(S.by, 'set', '출제별 보기로');
  assert.ok(S.expanded.has('wcs_new'), '방금 낸 출제를 펼쳐 둔다');
  assert.match(S.notice, /2명에게 냈습니다/);
});

test('화면 출제 실패: 문구를 보이고 고른 값을 그대로 두며 출제 화면에 머문다(임시 출력으로 넘어가지 않는다)', async () => {
  const calls = [];
  const fake = async (route, body, method) => {
    calls.push({ route, method });
    const error = new Error('요청 실패 (500)'); error.status = 500; error.data = { success: false, message: 'D1 error' };
    throw error;
  };
  const { Screen, S } = loadScreen(fake);
  const [exam] = Core.getClassExamGroups(ctxOf(S.issueData.get('c1').db), 'c1');
  S.pick = { classId: 'c1', students: new Set(['s1']), exams: new Set([exam.examKey]), mode: 'class', showMore: false, title: '내 제목', titleEdited: true, previewId: '', previewOpen: false, busy: false, error: '' };
  await Screen.submitIssue();
  assert.equal(calls.length, 1);
  assert.equal(S.issue, true);
  assert.deepEqual([...S.pick.students], ['s1']);
  assert.deepEqual([...S.pick.exams], [exam.examKey]);
  assert.equal(S.pick.mode, 'class');
  assert.equal(S.pick.title, '내 제목');
  assert.equal(S.pick.busy, false, '다시 누를 수 있다');
  assert.match(S.pick.error, /학생에게 가지 않았습니다/);
});
