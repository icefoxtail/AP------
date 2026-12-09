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

test('issuePlan 유사 포함: VERIFIED 원본만 중복 제거해 더하고 학생별 합계와 출제 본문이 일치한다', () => {
  const ctx = ctxOf(db());
  const [exam] = Core.getClassExamGroups(ctx, 'c1');
  const plan = Model.issuePlan(Core, ctx, 'c1', { mode: 'student', examKeys: [exam.examKey], studentIds: ['s1', 's2'] });
  const uid = `qid_v1_${'a'.repeat(64)}`;
  const record = {
    sourceFile: FILE, sourceOrdinal: 7, sourceQuestionNo: '7', questionUid: uid,
    identityStatus: 'VERIFIED', sourceIntegrityStatus: 'VERIFIED', sourceStatus: 'VERIFIED', sourceFingerprint: 'source-fingerprint',
    currentSourceJsSha256: 'source-js-sha',
  };
  const candidate = { sourceArchiveFile: FILE, sourceQuestionOrdinal: 7, sourceQuestionNo: '7', sourceQuestionUid: uid, sourceFingerprint: 'source-fingerprint' };
  const sameAsWrong = { ...candidate, sourceQuestionUid: 'qid_v1_2', sourceQuestionOrdinal: 2, sourceQuestionNo: '2' };
  const rejected = { ...candidate, sourceQuestionUid: `qid_v1_${'b'.repeat(64)}` };
  const verifiedByKey = {
    [JSON.stringify(['s1', uid])]: { status: 'VERIFIED', record, projectionVersion: 'projection-v1' },
    [JSON.stringify(['s1', 'qid_v1_2'])]: { status: 'VERIFIED', record: { ...record, sourceOrdinal: 2, sourceQuestionNo: '2', questionUid: 'qid_v1_2' }, projectionVersion: 'projection-v1' },
    [JSON.stringify(['s1', rejected.sourceQuestionUid])]: { status: 'FAILED', record },
  };
  const added = Model.appendIssueRecommendations(Core, ctx, 'c1', plan, {
    status: 'ready',
    itemsByStudent: { s1: [candidate, sameAsWrong, rejected] },
    verifiedByKey,
  });
  assert.deepEqual(added, { addedCount: 1, addedByStudent: { s1: 1 } });
  assert.deepEqual(plan.perStudent.map((row) => [row.id, row.wrongCount, row.similarCount, row.count]), [['s1', 2, 1, 3], ['s2', 1, 0, 1]]);
  assert.equal(plan.itemCount, 4);
  assert.equal(plan.request.payload.students.reduce((sum, student) => sum + student.wrongItems.length, 0), 4);
  const recommendation = plan.request.payload.students[0].wrongItems.at(-1);
  assert.equal(recommendation.sourceContentVerificationStatus, 'VERIFIED');
  assert.equal(recommendation.canonicalProjectionVersion, 'projection-v1');
  assert.equal(recommendation.sourceVerification.canonicalProjectionVersion, 'projection-v1');
  assert.deepEqual(plan.request.payload.students[1].wrongItems.map((item) => item.sourceQuestionUid), ['qid_v1_2']);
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
function loadScreen(fakeRequest, options = {}) {
  const listeners = {};
  const window = {
    addEventListener: (type, fn) => { listeners[type] = fn; },
    confirm: options.confirm || (() => true),
    innerWidth: 1366,
    scrollTo() {},
  };
  const sandbox = {
    window, console, URLSearchParams, setTimeout, clearTimeout, queueMicrotask: options.queueMicrotask || queueMicrotask, Promise, Map, Set, Date,
    location: { search: options.search || '?view=clinic&clinic_class=c1&issue=1', origin: 'http://127.0.0.1' },
    history: { back() {} },
    localStorage: { getItem: () => null, setItem() {} },
  };
  sandbox.globalThis = sandbox;
  window.ClinicIssueCore = Core;
  window.Archive2ClinicModel = { ...Model, todayKst: () => options.today || TODAY };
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

test('APMS에서 넘어온 출제 링크는 응시와 학생을 한 번만 골라 놓는다', async () => {
  const scheduled = [];
  const options = {
    confirm: () => false,
    queueMicrotask: callback => scheduled.push(callback),
  };
  const render = extra => {
    const { Screen, S } = loadScreen(() => assert.fail('the open clinic should not submit an assignment'), {
      ...options, search: '?view=clinic&clinic_class=c1&issue=1&' + extra,
    });
    const host = { addEventListener() {} };
    const ctx = { active: () => false, teacherOk: () => true, urlState() {}, replaceUrlState() {} };
    Screen.render(host, ctx);
    return { Screen, S, host, ctx };
  };
  const individual = render('clinic_student=s1&clinic_sessions=e11%2Ce21%2Cmissing');
  await individual.Screen.submitIssue();
  assert.deepEqual([...individual.S.pick.students], ['s1']);
  assert.equal(individual.S.pick.exams.size, 1);
  assert.equal(individual.S.pick.showMore, false);
  assert.match(individual.S.pick.error, /최근 출제 목록/);
  individual.S.pick.exams.clear();
  individual.Screen.render(individual.host, individual.ctx);
  await individual.Screen.submitIssue();
  assert.equal(individual.S.pick.exams.size, 0);

  const group = render('clinic_sessions=e11&clinic_target=30');
  await group.Screen.submitIssue();
  assert.deepEqual([...group.S.pick.students], ['s1']);
  assert.equal(group.S.pick.exams.size, 1);
  assert.equal(group.S.pick.recommendation.mode, 'target');
  assert.equal(group.S.pick.recommendation.target, 30);
  assert.equal(scheduled.length, 1);
});

test('응시 링크는 45일 경계를 지키고 기간 밖 시험을 출제 확인에 넘기지 않는다', async () => {
  const check = async (search, today) => {
    let confirmations = 0;
    const { Screen, S } = loadScreen(() => assert.fail('출제 요청이 전송되었습니다'), {
      search: '?view=clinic&clinic_class=c1&issue=1&clinic_student=s1&' + search,
      today,
      confirm: () => { confirmations++; return false; },
    });
    S.issueData.get('c1').assignmentId = new URLSearchParams(search).get('clinic_assignment') || '';
    Screen.render({ addEventListener() {} }, { active: () => false, teacherOk: () => true });
    await Screen.submitIssue();
    return { selected: S.pick.exams.size, showMore: S.pick.showMore, confirmations };
  };
  for (const linked of ['clinic_sessions=e21', 'clinic_assignment=a2', 'clinic_sessions=e21&clinic_assignment=a2']) {
    assert.deepEqual(await check(linked, TODAY), { selected: 0, showMore: false, confirmations: 0 });
  }
  for (const linked of ['clinic_sessions=e11', 'clinic_assignment=a1', 'clinic_sessions=e11&clinic_assignment=a1']) {
    assert.deepEqual(await check(linked, '2027-01-04'), { selected: 1, showMore: true, confirmations: 1 });
    assert.deepEqual(await check(linked, '2027-01-05'), { selected: 0, showMore: false, confirmations: 0 });
  }
});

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
  const title = Model.defaultIssueTitle('중2A', TODAY);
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

test('유사 모드에서 추천 상태가 idle·loading·error면 출제 핸들러가 오답만 몰래 보내지 않는다', async () => {
  const calls = [];
  const fake = async (route, body, method) => {
    calls.push({ route, method });
    return { success: true, set_id: 'unexpected', packet_count: 1 };
  };
  const { Screen, S } = loadScreen(fake);
  const [exam] = Core.getClassExamGroups(ctxOf(S.issueData.get('c1').db), 'c1');
  S.pick = {
    classId: 'c1', students: new Set(['s1']), exams: new Set([exam.examKey]), mode: 'student',
    showMore: false, title: '', titleEdited: false, previewId: '', previewOpen: false, busy: false, error: '',
    recommendation: { mode: 'target', status: 'idle' },
  };
  for (const status of ['idle', 'loading', 'error']) {
    S.pick.recommendation.status = status;
    await Screen.submitIssue();
    assert.equal(calls.some((call) => call.route === '/wrong-clinics'), false, `${status} 상태에서는 학생에게 보내지 않는다`);
    assert.equal(S.issue, true);
  }
});

// ---- 학년 공통: exam-sessions/by-grade 응답을 ctx.gradeData에 얹고, 본문은 공용 모듈 결과 그대로 ----
const GRADE_WINDOW = { from: '2026-10-29', to: TODAY };
function byGradeResponse() {
  const base = byClassResponse();
  const q = (assignmentId, orderNo) => ({ ...base.assignment_questions[orderNo - 1], assignment_id: assignmentId });
  return {
    success: true, grade: '중2', ...GRADE_WINDOW,
    classes: [{ id: 'c1', name: '중2A', grade: '중2' }, { id: 'c2', name: '중2B', grade: '중2' }],
    class_students: [
      { class_id: 'c1', student_id: 's1' }, { class_id: 'c1', student_id: 's2' }, { class_id: 'c1', student_id: 's3' },
      { class_id: 'c2', student_id: 's4' }, { class_id: 'c2', student_id: 's5' },
    ],
    students: [...base.students, { id: 's4', name: '최지우', grade: '중2' }, { id: 's5', name: '정민서', grade: '중2' }]
      .map((s) => ({ status: '재원', ...s })),
    assignments: [base.assignments[0], { id: 'a3', class_id: 'c2', exam_date: '2026-11-21', exam_title: '2학기 중간 대비', archive_file: FILE, question_count: 5 }],
    sessions: [
      ...base.sessions.slice(0, 3),
      { id: 'e31', assignment_id: 'a3', class_id: 'c2', student_id: 's4', exam_date: '2026-11-21', exam_title: '2학기 중간 대비', archive_file: FILE, question_count: 5 },
      { id: 'e32', assignment_id: 'a3', class_id: 'c2', student_id: 's5', exam_date: '2026-11-21', exam_title: '2학기 중간 대비', archive_file: FILE, question_count: 5 },
    ],
    wrong_answers: [
      { session_id: 'e11', question_id: 2 }, { session_id: 'e11', question_id: 4 }, { session_id: 'e12', question_id: 2 },
      { session_id: 'e31', question_id: 2 }, { session_id: 'e31', question_id: 5 }, { session_id: 'e32', question_id: 1 },
    ],
    blueprints: [], exclusions: [], result_items: [],
    assignment_questions: [...base.assignment_questions, ...[1, 2, 3, 4, 5].map((n) => q('a3', n))],
  };
}
const gradeCtxOf = (g) => ({ db: Model.withGradeClasses(db(), g, 'c1'), gradeData: new Map([['c1', g]]), now: NOW });

test('학년 공통 issuePlan: 학년 자료로 공용 모듈 payload·본문과 같고, 몇 반·몇 명에게 가는지 센다', () => {
  const g = Model.buildGradeData(byGradeResponse(), GRADE_WINDOW);
  const ctx = gradeCtxOf(g);
  const groups = Core.getClassExamGroups(ctx, 'c1', 'grade');
  const exam = groups.find((row) => row.archiveFile.endsWith(FILE));
  assert.ok(exam, '두 반의 같은 시험이 학년 시험 하나로 묶인다');
  const ids = ['s1', 's3', 's4', 's5'];
  const plan = Model.issuePlan(Core, ctx, 'c1', { mode: 'grade', examKeys: [exam.examKey], studentIds: ids, title: '중2 학년 클리닉' });
  const payload = Core.buildPayload(ctx, 'c1', { mode: 'grade', selectedExamKeys: [exam.examKey], selectedStudentIds: ids, headerOptions: { title: '중2 학년 클리닉' } });
  assert.equal(plan.canIssue, true);
  assert.equal(plan.itemCount, payload.gradeWrongItems.length);
  assert.ok(plan.itemCount > 0);
  assert.deepEqual(plan.recipients, ids);
  assert.equal(plan.classCount, 2);
  assert.deepEqual(plan.request, Core.buildWrongClinicRequest(ctx, 'c1', payload, ids));
  assert.equal(plan.request.mode, 'grade');
  assert.equal(plan.request.source.scope_type, 'grade');
  assert.deepEqual(plan.request.targets.map((t) => [t.student_id, t.class_id]), [['s1', 'c1'], ['s3', 'c1'], ['s5', 'c2'], ['s4', 'c2']], '반 이름·학생 이름 순');
  assert.deepEqual(Model.gradeRecipientsByClass(Core, ctx, 'c1', plan.recipients).map((c) => [c.className, c.count]), [['중2A', 2], ['중2B', 2]]);
  assert.equal(payload.range.from, GRADE_WINDOW.from, '기간은 받은 학년 자료의 창');
});

test('학년 공통: 학년 자료가 없거나 받는 중·실패면 낼 수 없고, 깨진 응답은 실패로 본다', () => {
  const ctx = ctxOf(db());
  const [exam] = Core.getClassExamGroups(ctx, 'c1');
  const input = { mode: 'grade', examKeys: [exam.examKey], studentIds: ['s1'] };
  const cases = [[undefined, 'grade-missing'], [{ status: 'loading' }, 'grade-loading'], [{ status: 'error' }, 'grade-error']];
  for (const [entry, reason] of cases) {
    const c = entry ? { ...ctx, gradeData: new Map([['c1', entry]]) } : ctx;
    const plan = Model.issuePlan(Core, c, 'c1', input);
    assert.equal(plan.canIssue, false);
    assert.equal(plan.reason, reason);
    assert.equal(plan.request, null);
    assert.ok(Model.issueReasonText(reason).length > 5);
  }
  assert.throws(() => Model.buildGradeData({ success: true, classes: [] }, GRADE_WINDOW), /학년/);
  assert.throws(() => Model.buildGradeData({ error: 'Forbidden' }, GRADE_WINDOW));
});

test('화면 학년 공통: by-grade를 출제 시험 목록 창으로 받고, 본문이 모듈 결과와 같으며 두 번 눌러도 1건, 학년 자료가 없으면 보내지 않는다', async () => {
  const calls = [];
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  const fake = async (route, body, method) => {
    calls.push({ route, body, method });
    if (route.startsWith('/exam-sessions/by-grade')) return byGradeResponse();
    if (route === '/wrong-clinics') { await gate; return { success: true, set_id: 'wcs_g', packet_count: 3, packets: [] }; }
    if (route.startsWith('/wrong-clinics/class-status')) return { success: true, clinics: [] };
    if (route.startsWith('/class-exam-assignments/roster')) return { success: true, students: [] };
    throw new Error(`unexpected ${route}`);
  };
  const { Screen, S } = loadScreen(fake);
  S.pick = { classId: 'c1', students: new Set(['s1']), exams: new Set(), mode: 'grade', showMore: false, title: '학년 제목', titleEdited: true, previewId: '', previewOpen: false, busy: false, error: '', examFiles: null };

  // 학년 자료를 받기 전: 출제 단추를 눌러도 아무것도 보내지 않는다
  await Screen.submitIssue();
  assert.equal(calls.filter((c) => c.route === '/wrong-clinics').length, 0);

  await Screen.loadGradeData('c1', false);
  const get = calls.find((c) => c.route.startsWith('/exam-sessions/by-grade'));
  const params = new URLSearchParams(get.route.split('?')[1]);
  const win = Model.examWindow(TODAY, false);
  assert.deepEqual([params.get('class'), params.get('grade'), params.get('from'), params.get('to')], ['c1', '중2', win.from, win.to]);
  assert.equal(S.gradeData.get('c1').status, 'ready');

  // 시험 날짜가 고정된 학년 자료로 다시 채운다(오늘 날짜와 무관하게 같은 결과)
  const g = { ...Model.buildGradeData(byGradeResponse(), GRADE_WINDOW), more: false, kind: '' };
  S.gradeData.set('c1', g);
  const ctx = gradeCtxOf(g);
  const exam = Core.getClassExamGroups(ctx, 'c1', 'grade').find((row) => row.archiveFile.endsWith(FILE));
  S.pick.students = new Set(['s1', 's2', 's4']);
  S.pick.exams = new Set([exam.examKey]);

  const first = Screen.submitIssue();
  const second = Screen.submitIssue();
  release();
  await Promise.all([first, second]);
  const posts = calls.filter((c) => c.route === '/wrong-clinics');
  assert.equal(posts.length, 1, '같은 출제를 두 번 보내지 않는다');
  const payload = Core.buildPayload(ctx, 'c1', { mode: 'grade', selectedExamKeys: [exam.examKey], selectedStudentIds: ['s1', 's2', 's4'], headerOptions: { title: '학년 제목' } });
  const expected = Core.buildWrongClinicRequest(ctx, 'c1', payload, ['s1', 's2', 's4']);
  assert.deepEqual(stripTime(JSON.parse(JSON.stringify(posts[0].body))), stripTime(JSON.parse(JSON.stringify(expected))));
  assert.match(S.notice, /3명에게 냈습니다/);

  // 학년 자료 실패: 다시 눌러도 보내지 않는다
  S.issue = true;
  S.pick = { classId: 'c1', students: new Set(['s1']), exams: new Set([exam.examKey]), mode: 'grade', showMore: false, title: '', titleEdited: false, previewId: '', previewOpen: false, busy: false, error: '', examFiles: null };
  S.gradeData.set('c1', { status: 'error', more: false, kind: 'failed' });
  await Screen.submitIssue();
  assert.equal(calls.filter((c) => c.route === '/wrong-clinics').length, 1);
});
