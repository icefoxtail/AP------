'use strict';
// 클리닉 출제 공용 모듈(shared/clinic/clinic-issue-core.js) 검사.
// 1) 모듈은 state·document·window 없이 db만 받아 payload를 만든다(아카이브 출제 화면이 그대로 부를 수 있다).
// 2) APMS 출력 센터(clinic-print.js 감싸개)가 만드는 payload·POST 본문은 옮기기 전 clinic-print.js와 같다.
//    옮기기 전 원본은 git 이력(LEGACY_COMMIT)에서 읽는다. 얕은 checkout이라 그 커밋이 없으면 그 비교만 건너뛰고,
//    옮기기 전 원본에서 뽑아 둔 성질(학생별 packet 수·문항 식별자·순서·중복 없음)은 항상 검사한다.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const CORE_PATH = path.join(root, 'shared/clinic/clinic-issue-core.js');
const coreSrc = fs.readFileSync(CORE_PATH, 'utf8');
const clinicSrc = fs.readFileSync(path.join(root, 'apmath/js/clinic-print.js'), 'utf8');
const LEGACY_COMMIT = 'f401c0478d'; // 공용 모듈로 옮기기 직전 main
const NOW = '2026-11-29T12:00:00+09:00';

test('기출과 모의고사의 동일 UID는 한 문항이며 두 응시의 순번을 보존한다', () => {
  const core = require(CORE_PATH);
  const uid = 'qid_v1_' + 'a'.repeat(64);
  const original = { archiveFile: 'exams/original.js', questionNo: 8, sourceQuestionUid: uid,
    sourceArchiveFile: 'exams/original.js', sourceQuestionOrdinal: 8,
    sourceOriginRefs: [{ sessionId: 'original', assignmentId: 'a1', orderNo: 8 }] };
  const mock = { archiveFile: 'MIXED:assessment_mock', questionNo: 12,
    sourceOriginRefs: [{ sessionId: 'mock', assignmentId: 'a2', orderNo: 12 }] };
  const blueprint = { archive_file: mock.archiveFile, question_no: 12, source_question_uid: uid };
  for (const [items, blueprints] of [
    [[{ ...mock, sourceQuestionUid: uid }, original], []],
    [[mock, original], [blueprint]],
  ]) {
    const combined = core.dedupeWrongItemsBySource(items, { db: { exam_blueprints: blueprints } });
    assert.equal(combined.length, 1);
    assert.equal(combined[0].sourceQuestionUid, uid);
    assert.deepEqual(combined[0].sourceOriginRefs, [...mock.sourceOriginRefs, ...original.sourceOriginRefs]);
  }
  const conflicting = { ...blueprint, source_question_uid: 'qid_v1_' + 'b'.repeat(64) };
  assert.equal(core.dedupeWrongItemsBySource([mock, original], { db: { exam_blueprints: [blueprint, conflicting] } }).length, 2);
  assert.equal(core.dedupeWrongItemsBySource([{ ...mock, questionNo: 8 }, original]).length, 2);
});

test('저장된 모의고사 키와 원본 UID가 확인되면 과거 응시의 중복도 출제 전에 정리한다', async () => {
  const core = require(CORE_PATH);
  const packs = require('../archive/assessment/assessment-pack-core.js');
  const original = { archiveFile: 'exams/original.js', questionNo: 10,
    sourceQuestionUid: 'qid_v1_' + 'a'.repeat(64),
    sourceOriginRefs: [{ sessionId: 'original', orderNo: 10 }] };
  const pack = { id: 'MOCK_FIXTURE', questions: [{ _sourceFile: 'original.js', _sourceQuestionNo: 10 }] };
  const window = {
    APMATH_ASSESSMENT_PACKS_MOCK_2SEM_FINAL: { packs: [pack] },
    resolveQuestionIdentityReference(ref) {
      assert.equal(ref.sourceArchiveFile, 'original.js');
      assert.equal(ref.sourceQuestionNo, 10);
      return { status: 'RESOLVED_LEGACY_UNAMBIGUOUS', questionUid: original.sourceQuestionUid };
    },
  };
  const archiveFile = `MIXED:${packs.assignKey(pack)}`;
  const origin = 'https://archive.example/';
  const rows = await packs.loadAssignedSourceRows([archiveFile], window, origin);
  const mock = { archiveFile, questionNo: 1, sourceOriginRefs: [{ sessionId: 'mock', orderNo: 1 }] };
  const combined = core.dedupeWrongItemsBySource([mock, original], { db: { clinic_assessment_sources: rows } });
  assert.deepEqual(combined, [{ ...original, sourceOriginRefs: [...mock.sourceOriginRefs, ...original.sourceOriginRefs] }]);
  assert.deepEqual(await packs.loadAssignedSourceRows([archiveFile.replace(/_[a-f0-9]{8}$/, '_00000000')], window, origin), []);
});

function legacySource() {
  try {
    return execFileSync('git', ['show', `${LEGACY_COMMIT}:apmath/js/clinic-print.js`], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
  } catch (error) {
    return null;
  }
}

const A1 = 'original/middle/m2/2mid/25_school_m2_2mid.js';
const A2 = 'MIXED:unit-review-20261127';

function fixtureDb() {
  const q = (assignmentId, orderNo, uid, extra = {}) => ({
    assignment_id: assignmentId, order_no: orderNo, question_uid: uid,
    source_archive_file: A1, source_question_no: String(orderNo), source_question_ordinal: orderNo,
    resolution_status: 'VERIFIED', metadata_revision: 'rev-1', metadata_hash: `hash-${uid}`,
    metadata_json: JSON.stringify({ standardUnitKey: `unit-${orderNo}`, typeKey: `type-${uid}`, difficulty: 3 }), ...extra
  });
  return {
    classes: [
      { id: 'c1', name: '중2A', grade: '중2', is_active: 1 },
      { id: 'c2', name: '중2B', grade: '중2', is_active: 1 },
      { id: 'c3', name: '고1A', grade: '고1', is_active: 1 }
    ],
    students: [
      { id: 's1', name: '김하늘', status: '재원' },
      { id: 's2', name: '이도윤', status: '재원' },
      { id: 's3', name: '박서준', status: '재원' },
      { id: 's4', name: '최퇴원', status: '퇴원' },
      { id: 's5', name: '정다른반', status: '재원' }
    ],
    class_students: [
      { class_id: 'c1', student_id: 's1' }, { class_id: 'c1', student_id: 's2' }, { class_id: 'c1', student_id: 's3' },
      { class_id: 'c1', student_id: 's4' }, { class_id: 'c2', student_id: 's5' }
    ],
    class_exam_assignments: [
      { id: 'a1', class_id: 'c1', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 },
      { id: 'a2', class_id: 'c1', exam_date: '2026-11-27', exam_title: '단원평가', archive_file: A2, question_count: 3 },
      { id: 'a-old', class_id: 'c1', exam_date: '2026-05-10', exam_title: '옛 시험', archive_file: A1, question_count: 5 },
      { id: 'b1', class_id: 'c2', exam_date: '2026-11-21', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 }
    ],
    class_exam_assignment_exclusions: [],
    exam_sessions: [
      { id: 'e11', assignment_id: 'a1', class_id: 'c1', student_id: 's1', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5, updated_at: '2026-11-20T10:00:00Z' },
      { id: 'e12', assignment_id: 'a1', class_id: 'c1', student_id: 's2', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5, updated_at: '2026-11-20T10:05:00Z' },
      { id: 'e13', assignment_id: 'a1', class_id: 'c1', student_id: 's3', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5, updated_at: '2026-11-20T10:07:00Z' },
      { id: 'e14', assignment_id: 'a1', class_id: 'c1', student_id: 's4', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 },
      { id: 'e21', assignment_id: 'a2', class_id: 'c1', student_id: 's1', exam_date: '2026-11-27', exam_title: '단원평가', archive_file: A2, question_count: 3 },
      { id: 'e22', assignment_id: 'a2', class_id: 'c1', student_id: 's2', exam_date: '2026-11-27', exam_title: '단원평가', archive_file: A2, question_count: 3 },
      { id: 'e-old', assignment_id: 'a-old', class_id: 'c1', student_id: 's1', exam_date: '2026-05-10', exam_title: '옛 시험', archive_file: A1, question_count: 5 },
      { id: 'e51', assignment_id: 'b1', class_id: 'c2', student_id: 's5', exam_date: '2026-11-21', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 }
    ],
    wrong_answers: [
      { session_id: 'e11', question_id: 2 }, { session_id: 'e11', question_id: 4 },
      { session_id: 'e12', question_id: 2 }, { session_id: 'e12', question_id: 5 },
      { session_id: 'e14', question_id: 1 },
      // 단원평가 1번은 중간 대비 2번과 같은 원문(같은 uid·Meta)이라 학생별로 한 번만 나와야 한다.
      { session_id: 'e21', question_id: 1 },
      { session_id: 'e22', question_id: 1 }, { session_id: 'e22', question_id: 3 },
      { session_id: 'e-old', question_id: 3 },
      { session_id: 'e51', question_id: 2 }, { session_id: 'e51', question_id: 3 }
    ],
    class_exam_assignment_questions: [
      ...[1, 2, 3, 4, 5].map(no => q('a1', no, `uid-a${no}`)),
      ...[1, 2, 3, 4, 5].map(no => q('b1', no, `uid-a${no}`)),
      q('a2', 1, 'uid-a2', { source_question_no: '2', source_question_ordinal: 2, metadata_json: JSON.stringify({ standardUnitKey: 'unit-2', typeKey: 'type-uid-a2', difficulty: 3 }) }),
      q('a2', 2, 'uid-u2'),
      q('a2', 3, 'uid-u3')
    ],
    // 응시 결과 행이 있으면 배정 문항보다 먼저 쓴다(같은 문항이라도 학생이 본 판).
    assessment_result_items: [
      { session_id: 'e12', assignment_id: 'a1', order_no: 5, question_no: 5, source_question_uid: 'uid-a5', source_archive_file: A1, source_question_no: '5', source_question_ordinal: 5, source_identity_status: 'VERIFIED', metadata_revision: 'rev-2', metadata_hash: 'hash-uid-a5-v2', metadata_json: '{"difficulty":4}', metadata_snapshot_status: 'CAPTURED' }
    ],
    exam_blueprints: []
  };
}

function fixedDate(now) {
  return class extends Date { constructor(...args) { super(...(args.length ? args : [now])); } static now() { return new Date(now).getTime(); } };
}

// APMS 화면 없이 clinic-print.js를 싣는다(옮기기 전/후 같은 방식).
function loadClinicPrint(source, withCore, posts) {
  const context = {
    window: { addEventListener() {}, location: { href: 'https://fixture.local/apmath/index.html', origin: 'https://fixture.local' }, open() { return {}; } },
    document: { getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; } },
    state: { db: fixtureDb(), ui: {} },
    api: { async post(route, body) { posts.push({ route, body: JSON.parse(JSON.stringify(body)) }); return { success: true, public_set_key: 'SETKEY', packet_count: body.targets.length }; } },
    localStorage: { getItem() { return null; }, setItem() {} },
    sessionStorage: { setItem() {} },
    Date: fixedDate(NOW),
    URL, URLSearchParams, console, toast() {}
  };
  vm.createContext(context);
  if (withCore) vm.runInContext(coreSrc, context, { filename: 'clinic-issue-core.js' });
  vm.runInContext(source, context, { filename: 'clinic-print.js' });
  return context;
}

function plain(value) { return JSON.parse(JSON.stringify(value)); }

// 공통 오답 목록(반·학년)의 성질: 오답 수 = 틀린 학생 수, 모수 ≥ 오답 수, 정답률은 둘에서 나온 값,
// 목록 순서는 옮기기 전과 같이 정답률 높은 순(화면이 고른 정렬로 다시 줄 세운다).
function assertCommonListShape(items, label) {
  items.forEach(item => {
    assert.equal(item.wrongCount, new Set(item.wrongStudents.map(row => String(row.studentId))).size, `${label}: 오답 수 = 틀린 학생 수`);
    assert.ok(item.totalCount >= item.wrongCount, `${label}: 모수 ${item.totalCount} ≥ 오답 수 ${item.wrongCount}`);
    const expected = item.totalCount ? Math.round(((item.totalCount - item.wrongCount) / item.totalCount) * 100) : null;
    assert.equal(item.correctRate, expected, `${label}: 정답률은 (모수-오답)/모수`);
  });
  for (let i = 1; i < items.length; i++) {
    assert.ok((items[i - 1].correctRate ?? -1) >= (items[i].correctRate ?? -1), `${label}: 정답률 높은 순`);
  }
}
const rowOf = item => [item.wrongCount, item.totalCount, item.correctRate];

const CASES = [
  { name: '학생별 · 학생 여러 명 · 시험 둘', mode: 'student', exams: 'both', students: ['s1', 's2', 's3'] },
  { name: '학생별 · 학생 한 명 · 시험 하나', mode: 'student', exams: 'a1', students: ['s2'] },
  { name: '반 공통 · 한 명에게만 배포(통계는 반 전체)', mode: 'class', exams: 'both', students: ['s1'] },
  { name: '반 공통 · 여러 명', mode: 'class', exams: 'both', students: ['s1', 's2', 's3'] },
  { name: '반 공통 · 시험 하나(공통 목록까지 옮기기 전과 같다)', mode: 'class', exams: 'a1', students: ['s1', 's2'] },
  { name: '학년 공통(같은 계산을 그대로 옮겼는지)', mode: 'grade', exams: 'grade', students: ['s1', 's5'] }
];

function examKeysFor(groups, which) {
  const a1 = groups.find(group => group.archiveFile === `exams/${A1}`);
  const a2 = groups.find(group => group.archiveFile === A2);
  if (which === 'a1') return [a1.examKey];
  return [a1.examKey, a2.examKey];
}

async function runCase(c, kase) {
  const posts = [];
  c.api.post = async (route, body) => { posts.push({ route, body: plain(body) }); return { success: true, public_set_key: 'SETKEY', packet_count: body.targets.length }; };
  const scope = kase.mode === 'grade' ? 'grade' : 'class';
  const groups = c.clinicPrintGetClassExamGroups('c1', scope);
  const selectedExamKeys = examKeysFor(groups, kase.exams);
  const config = { mode: kase.mode, selectedExamKeys, selectedStudentIds: kase.students, headerOptions: { title: `${kase.name} 제목` } };
  const payload = c.clinicPrintBuildPayload('c1', config);
  const targets = c.clinicPrintBuildWrongClinicTargets('c1', payload, kase.students);
  await c.clinicPrintSaveAndOpen('c1', payload, kase.students);
  return { groups: plain(groups), payload: plain(payload), targets: plain(targets), posts };
}

test('모듈은 state·document·window 없이 db만으로 payload와 POST 본문을 만든다', () => {
  const bare = { console };
  vm.createContext(bare);
  vm.runInContext(coreSrc, bare, { filename: 'clinic-issue-core.js' });
  const Core = bare.ClinicIssueCore;
  assert.ok(Core, '전역 ClinicIssueCore로 실린다');
  assert.equal(typeof require(CORE_PATH).buildPayload, 'function', 'node require로도 실린다');
  assert.doesNotMatch(coreSrc, /\bstate\.|\bdocument\.|\bwindow\.|\bfetch\(|localStorage|sessionStorage/, '모듈 본문은 전역 화면·저장소·네트워크를 만지지 않는다');

  // 아카이브 출제 화면이 부를 모양 그대로
  const ctx = { db: fixtureDb(), now: () => new Date(NOW) };
  const groups = Core.getClassExamGroups(ctx, 'c1');
  assert.deepEqual(plain(groups.map(g => g.examTitle)), ['단원평가', '2학기 중간 대비'], '6월 1일 이전 시험은 빠지고 최근 시험이 먼저');
  const keys = examKeysFor(groups, 'both');
  const payload = Core.buildPayload(ctx, 'c1', { mode: 'student', selectedExamKeys: keys, selectedStudentIds: ['s1', 's2', 's3'] });
  const body = Core.buildWrongClinicRequest(ctx, 'c1', payload, ['s1', 's2', 's3']);

  // 학생별 packet: 오답 없는 박서준(s3)·퇴원생(s4)은 packet 없음, 이름순
  assert.deepEqual(plain(payload.students.map(s => s.studentName)), ['김하늘', '이도윤']);
  const uidsOf = student => plain(student.wrongItems.map(item => item.sourceQuestionUid));
  // 최근 시험 먼저, 같은 원문(uid-a2)은 학생마다 한 번만
  assert.deepEqual(uidsOf(payload.students[0]), ['uid-a2', 'uid-a4']);
  assert.deepEqual(uidsOf(payload.students[1]), ['uid-a2', 'uid-u3', 'uid-a5']);
  payload.students.forEach(student => assert.equal(new Set(uidsOf(student)).size, student.wrongItems.length, '학생 안 중복 없음'));
  // 같은 원문을 두 시험에서 틀리면 출처 두 개가 한 문항에 묶인다
  assert.deepEqual(plain(payload.students[0].wrongItems[0].sourceOriginRefs.map(ref => ref.sessionId).sort()), ['e11', 'e21']);
  // 응시 결과 행의 Meta 판이 배정 문항 판보다 먼저다
  assert.equal(payload.students[1].wrongItems[2].metadataHash, 'hash-uid-a5-v2');
  assert.ok(payload.students.every(s => s.wrongItems.every(item => item.sourceIdentityStatus === 'VERIFIED')));

  // 반 공통: 고른 학생과 무관하게 반 전체(재원) 응시자로 센다. 같은 원문이 두 시험에 있으면 그 문항을 본 학생의 합집합이 모수다.
  // uid-a2: 중간 대비 2번(s1·s2·s3 응시)과 단원평가 1번(s1·s2 응시)이 같은 원문 → 본 학생 3명, 틀린 학생 s1·s2 → 2/3, 정답률 33%.
  const classItems = new Map(payload.classWrongItems.map(item => [item.sourceQuestionUid, rowOf(item)]));
  assert.deepEqual(classItems.get('uid-a2'), [2, 3, 33], '두 시험에 걸친 문항은 본 학생 합집합(3명) 기준');
  assert.deepEqual(classItems.get('uid-a4'), [1, 3, 67], '중간 대비만 있는 문항은 반 응시 3명 기준');
  assert.deepEqual(classItems.get('uid-a5'), [1, 3, 67]);
  assert.deepEqual(classItems.get('uid-u3'), [1, 2, 50], '단원평가만 있는 문항은 단원평가 응시 2명 기준');
  assert.deepEqual(plain(payload.classWrongItems.map(item => item.sourceQuestionUid)), ['uid-a4', 'uid-a5', 'uid-u3', 'uid-a2'], '정답률 높은 순, 같으면 번호 순');
  assertCommonListShape(payload.classWrongItems, '반 공통');
  assert.equal(new Set(payload.classWrongItems.map(item => item.itemKey)).size, payload.classWrongItems.length, '반 공통 중복 없음');

  // 학년 공통: 중2A 재원 3명 + 중2B 1명(s5). uid-a2는 네 명이 봤고 s1·s2·s5가 틀림 → 3/4, 25%.
  const gradeKeys = Core.getClassExamGroups(ctx, 'c1', 'grade').map(g => g.examKey);
  const gradePayload = Core.buildPayload(ctx, 'c1', { mode: 'grade', selectedExamKeys: gradeKeys, selectedStudentIds: ['s1', 's5'] });
  const gradeItems = new Map(gradePayload.gradeWrongItems.map(item => [item.sourceQuestionUid, rowOf(item)]));
  assert.deepEqual(gradeItems.get('uid-a2'), [3, 4, 25]);
  assert.deepEqual(gradeItems.get('uid-a3'), [1, 4, 75], '중2B만 틀린 3번도 학년 응시 4명 기준');
  assertCommonListShape(gradePayload.gradeWrongItems, '학년 공통');

  // 대상은 고른 학생만(오답 없는 학생도 포함), 반 명단 이름순, POST 본문 모양
  assert.deepEqual(plain(body.targets.map(t => t.student_id)), ['s1', 's3', 's2']);
  assert.ok(body.targets.every(t => t.type === 'student' && t.class_id === 'c1' && t.class_name === '중2A'));
  assert.deepEqual(plain(body.source), { scope_type: 'class', class_id: 'c1', class_name: '중2A', grade: '중2' });
  assert.equal(body.title, '중2A 오답 클리닉');
  assert.equal(body.mode, 'student');
  assert.equal(body.payload, payload);
  assert.equal(payload.createdAt, new Date(NOW).toISOString());

  // 반 공통 모드는 한 명만 골라도 통계는 반 전체
  const one = Core.buildPayload(ctx, 'c1', { mode: 'class', selectedExamKeys: keys, selectedStudentIds: ['s1'] });
  assert.deepEqual(plain(one.students.map(s => s.studentId)), ['s1']);
  assert.deepEqual(plain(one.classWrongItems), plain(payload.classWrongItems));
  assert.equal(one.options.dedupeByQuestion, true);
  assert.deepEqual(plain(Core.buildWrongClinicTargets(ctx, 'c1', one, ['s1']).map(t => t.student_id)), ['s1']);
});

test('APMS 감싸개는 모듈과 같은 결과를 낸다(아카이브와 APMS가 한 벌)', async () => {
  const c = loadClinicPrint(clinicSrc, true, []);
  const Core = c.ClinicIssueCore;
  const ctx = { db: fixtureDb(), now: () => new Date(NOW) };
  for (const kase of CASES.filter(k => k.mode !== 'grade')) {
    const apms = await runCase(c, kase);
    const keys = examKeysFor(Core.getClassExamGroups(ctx, 'c1'), kase.exams);
    const payload = Core.buildPayload(ctx, 'c1', { mode: kase.mode, selectedExamKeys: keys, selectedStudentIds: kase.students, headerOptions: { title: `${kase.name} 제목` } });
    assert.deepEqual(apms.payload, plain(payload), kase.name);
    assert.deepEqual(apms.posts[0].body, plain(Core.buildWrongClinicRequest(ctx, 'c1', payload, kase.students)), kase.name);
  }
});

test('옮기기 전 clinic-print.js와 payload·대상·POST 본문이 같다', async (t) => {
  const legacy = legacySource();
  if (!legacy) {
    t.skip(`git 이력에 ${LEGACY_COMMIT}가 없어 옮기기 전 비교는 건너뜀(성질 검사는 위 테스트가 함)`);
    return;
  }
  assert.ok(!legacy.includes('ClinicIssueCore'), '비교 기준은 옮기기 전 판이다');
  // 집계 키(itemKey) 글자 모양은 2026-11-29 문항 UID 집계로 바뀌었다(uid:X|meta:… → uid:X). 그 밖은 옮기기 전과 같아야 한다.
  // 같은 UID인데 Meta 판만 다른 문항(재배정)은 옮기기 전엔 둘로 갈렸고 지금은 하나다. 공통 오답 목록은 "같은 문항 집합 + 중복 없음"으로 본다.
  const AGG = ['classWrongItems', 'gradeWrongItems'];
  const idOf = item => item.sourceQuestionUid || `${item.archiveFile}#${item.questionNo}`;
  const split = (run) => {
    const aggs = [];
    const rest = JSON.parse(JSON.stringify(run, (k, v) => {
      if (k === 'itemKey') return undefined;
      if (AGG.includes(k)) { aggs.push(JSON.parse(JSON.stringify(v || [], (kk, vv) => (kk === 'itemKey' ? undefined : vv)))); return undefined; }
      return v;
    }));
    return { rest, aggs };
  };
  for (const kase of CASES) {
    const b = split(await runCase(loadClinicPrint(legacy, false, []), kase));
    const a = split(await runCase(loadClinicPrint(clinicSrc, true, []), kase));
    assert.equal(a.aggs.length, b.aggs.length);
    a.aggs.forEach((items, i) => {
      const ids = items.map(idOf);
      assert.deepEqual([...new Set(ids)].sort(), [...new Set(b.aggs[i].map(idOf))].sort(), `${kase.name}: 공통 오답 문항 집합`);
      assert.equal(new Set(ids).size, ids.length, `${kase.name}: 공통 오답 중복 없음`);
      assertCommonListShape(items, kase.name);
      // 시험 하나만 고르면 같은 UID가 묶음 사이에 걸칠 일이 없으니 오답 수·모수·정답률·순서까지 옮기기 전과 같다.
      if (kase.exams === 'a1') assert.deepEqual(items, b.aggs[i], `${kase.name}: 공통 오답 목록 전체`);
    });
    const before = b.rest, after = a.rest;
    assert.ok(after.payload.students.length > 0 || kase.mode !== 'student', `${kase.name}: 표본에 오답이 있다`);
    assert.deepEqual(after.groups, before.groups, `${kase.name}: 시험 묶음`);
    assert.deepEqual(after.payload, before.payload, `${kase.name}: payload`);
    assert.deepEqual(after.targets, before.targets, `${kase.name}: 대상`);
    assert.equal(after.posts.length, 1);
    assert.deepEqual(after.posts, before.posts, `${kase.name}: POST wrong-clinics 본문`);
  }
});

// 옛 방식 자료: 응시에 배정 id·문항별 결과 기록이 없다. 같은 문항은 문항 UID(없으면 시험 파일+번호)로 한 번만 센다.
test('두 반이 같은 시험을 따로 배정받은 옛 방식 자료도 반·학년 공통에서 같은 문항은 한 번만 나온다', () => {
  const Core = require(CORE_PATH);
  const session = (id, classId, studentId) => ({ id, class_id: classId, student_id: studentId, exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 });
  const db = {
    classes: [{ id: 'c1', name: '중2A', grade: '중2', is_active: 1 }, { id: 'c2', name: '중2B', grade: '중2', is_active: 1 }],
    students: [{ id: 's1', name: '김하늘', status: '재원' }, { id: 's2', name: '이도윤', status: '재원' }, { id: 's5', name: '정다른반', status: '재원' }],
    class_students: [{ class_id: 'c1', student_id: 's1' }, { class_id: 'c1', student_id: 's2' }, { class_id: 'c2', student_id: 's5' }],
    class_exam_assignments: [
      { id: 'a1', class_id: 'c1', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 },
      { id: 'b1', class_id: 'c2', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 }
    ],
    class_exam_assignment_exclusions: [],
    exam_sessions: [session('o11', 'c1', 's1'), session('o12', 'c1', 's2'), session('o51', 'c2', 's5')],
    wrong_answers: [
      { session_id: 'o11', question_id: 2 }, { session_id: 'o12', question_id: 2 }, { session_id: 'o12', question_id: 3 },
      { session_id: 'o51', question_id: 2 }, { session_id: 'o51', question_id: 3 }
    ],
    // 2번은 문항 UID가 있고, 3번은 UID가 없다(시험 파일+번호로 센다).
    exam_blueprints: [{ archive_file: A1, question_no: 2, source_question_uid: 'uid-legacy-q2' }],
    assessment_result_items: [], class_exam_assignment_questions: []
  };
  const ctx = { db, now: () => new Date(NOW) };
  const keys = Core.getClassExamGroups(ctx, 'c1').map(g => g.examKey);
  assert.ok(keys.length > 0);
  const keyOf = items => items.map(item => `${item.archiveFile}#${item.questionNo}`);
  const noDup = (items, label) => assert.equal(new Set(keyOf(items)).size, items.length, label);

  const cls = Core.buildPayload(ctx, 'c1', { mode: 'class', selectedExamKeys: keys, selectedStudentIds: ['s1', 's2'] });
  noDup(cls.classWrongItems, '반 공통: 같은 문항 한 번');
  const q2 = cls.classWrongItems.find(item => item.questionNo === 2);
  assert.equal(q2.wrongCount, 2, '반 공통: 두 학생의 2번 오답이 한 문항에 모인다');
  assert.ok(cls.classWrongItems.some(item => item.questionNo === 3), 'UID 없는 3번도 빠지지 않는다');

  const grade = Core.buildPayload(ctx, 'c1', { mode: 'grade', selectedExamKeys: keys, selectedStudentIds: ['s1', 's5'] });
  noDup(grade.gradeWrongItems, '학년 공통: 반이 달라도 같은 문항 한 번');
  assert.equal(grade.gradeWrongItems.find(item => item.questionNo === 2)?.wrongCount, 3, '학년 공통: 두 반 세 학생');
  assert.equal(grade.gradeWrongItems.find(item => item.questionNo === 3)?.wrongCount, 2, '학년 공통: UID 없는 문항도 하나로 센다');

  // 학생별: 학생 한 명 안의 문항은 그대로, 문항의 출처 기록(얼린 결과만)은 바꾸지 않는다.
  const st = Core.buildPayload(ctx, 'c1', { mode: 'student', selectedExamKeys: keys, selectedStudentIds: ['s1', 's2'] });
  assert.deepEqual(st.students.map(s => [s.studentId, s.wrongItems.map(item => item.questionNo)]).sort(), [['s1', [2]], ['s2', [2, 3]]]);
  assert.ok(st.students.every(s => s.wrongItems.every(item => item.sourceQuestionUid === '')), '블루프린트 UID는 집계에만 쓰고 출처 기록으로 올리지 않는다');
});

// 문항별 결과 기록(result_items)은 있는데 UID·배정 문항이 없는 응시: 응시마다 갈리지 않고 같은 파일+번호로 하나로 센다.
test('result_items만 있고 UID·배정 문항이 없는 응시도 반·학년 공통에서 같은 문항은 한 번', () => {
  const Core = require(CORE_PATH);
  const session = (id, classId, studentId) => ({ id, assignment_id: classId === 'c1' ? 'a1' : 'b1', class_id: classId, student_id: studentId, exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 });
  const ri = (sessionId, no) => ({ session_id: sessionId, order_no: no, question_no: no, metadata_revision: `rev-${sessionId}`, metadata_hash: `hash-${sessionId}-${no}` });
  const sessions = [session('r11', 'c1', 's1'), session('r12', 'c1', 's2'), session('r51', 'c2', 's5')];
  const db = {
    classes: [{ id: 'c1', name: '중2A', grade: '중2', is_active: 1 }, { id: 'c2', name: '중2B', grade: '중2', is_active: 1 }],
    students: [{ id: 's1', name: '김하늘', status: '재원' }, { id: 's2', name: '이도윤', status: '재원' }, { id: 's5', name: '정다른반', status: '재원' }],
    class_students: [{ class_id: 'c1', student_id: 's1' }, { class_id: 'c1', student_id: 's2' }, { class_id: 'c2', student_id: 's5' }],
    class_exam_assignments: [
      { id: 'a1', class_id: 'c1', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 },
      { id: 'b1', class_id: 'c2', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 }
    ],
    class_exam_assignment_exclusions: [],
    exam_sessions: sessions,
    wrong_answers: [
      { session_id: 'r11', question_id: 2 }, { session_id: 'r11', question_id: 3 }, { session_id: 'r12', question_id: 2 },
      { session_id: 'r12', question_id: 5 }, { session_id: 'r51', question_id: 2 }, { session_id: 'r51', question_id: 5 }
    ],
    exam_blueprints: [],
    // 응시마다 결과 행(메타 판·해시도 응시마다 다름)은 있지만 UID·출처 확정 상태가 없다.
    assessment_result_items: sessions.flatMap(s => [1, 2, 3, 4, 5].map(no => ri(s.id, no))),
    class_exam_assignment_questions: []
  };
  const ctx = { db, now: () => new Date(NOW) };
  const keys = Core.getClassExamGroups(ctx, 'c1').map(g => g.examKey);
  const ids = items => items.map(item => `${item.archiveFile}#${item.questionNo}`);
  const grade = Core.buildPayload(ctx, 'c1', { mode: 'grade', selectedExamKeys: keys, selectedStudentIds: ['s1', 's5'] });
  assert.equal(new Set(ids(grade.gradeWrongItems)).size, grade.gradeWrongItems.length, '학년 공통 중복 없음');
  assert.deepEqual(ids(grade.gradeWrongItems).sort(), [`${A1}#2`, `${A1}#3`, `${A1}#5`].map(id => id.replace(/^(?!exams\/)/, 'exams/')).sort());
  assert.equal(grade.gradeWrongItems.find(item => item.questionNo === 2).wrongCount, 3);
  const cls = Core.buildPayload(ctx, 'c1', { mode: 'class', selectedExamKeys: keys, selectedStudentIds: ['s1', 's2'] });
  assert.equal(new Set(ids(cls.classWrongItems)).size, cls.classWrongItems.length, '반 공통 중복 없음');
  assert.equal(cls.classWrongItems.find(item => item.questionNo === 2).wrongCount, 2);
});

// 같은 시험 파일을 날짜를 달리해 다시 본(재시험) 경우: 두 시험 묶음에 걸친 문항의 모수는 "그 문항을 본 학생"의 합집합이다.
test('재시험으로 같은 문항이 두 시험 묶음에 걸치면 반·학년 공통 모수는 본 학생 합집합', () => {
  const Core = require(CORE_PATH);
  const session = (id, classId, studentId, date) => ({ id, class_id: classId, student_id: studentId, exam_date: date, exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 });
  const db = {
    classes: [{ id: 'c1', name: '중2A', grade: '중2', is_active: 1 }, { id: 'c2', name: '중2B', grade: '중2', is_active: 1 }],
    students: [
      { id: 's1', name: '김하늘', status: '재원' }, { id: 's2', name: '이도윤', status: '재원' },
      { id: 's3', name: '박서준', status: '재원' }, { id: 's5', name: '정다른반', status: '재원' }
    ],
    class_students: [{ class_id: 'c1', student_id: 's1' }, { class_id: 'c1', student_id: 's2' }, { class_id: 'c1', student_id: 's3' }, { class_id: 'c2', student_id: 's5' }],
    class_exam_assignments: [
      { id: 'a1', class_id: 'c1', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 },
      { id: 'a1r', class_id: 'c1', exam_date: '2026-11-25', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 },
      { id: 'b1', class_id: 'c2', exam_date: '2026-11-20', exam_title: '2학기 중간 대비', archive_file: A1, question_count: 5 }
    ],
    class_exam_assignment_exclusions: [],
    // 첫 시험은 s1·s2, 재시험은 s2·s3(s2는 두 번 봤다). 중2B s5는 첫 시험 날 봤다.
    exam_sessions: [
      session('p11', 'c1', 's1', '2026-11-20'), session('p12', 'c1', 's2', '2026-11-20'),
      session('p22', 'c1', 's2', '2026-11-25'), session('p23', 'c1', 's3', '2026-11-25'),
      session('p51', 'c2', 's5', '2026-11-20')
    ],
    wrong_answers: [
      { session_id: 'p11', question_id: 2 }, { session_id: 'p23', question_id: 2 },
      { session_id: 'p12', question_id: 3 }, { session_id: 'p22', question_id: 3 },
      { session_id: 'p51', question_id: 2 }
    ],
    exam_blueprints: [{ archive_file: A1, question_no: 2, source_question_uid: 'uid-retest-q2' }],
    assessment_result_items: [], class_exam_assignment_questions: []
  };
  const ctx = { db, now: () => new Date(NOW) };
  const classKeys = Core.getClassExamGroups(ctx, 'c1').map(g => g.examKey);
  assert.equal(classKeys.length, 2, '날짜가 다른 두 시험 묶음');
  const cls = Core.buildPayload(ctx, 'c1', { mode: 'class', selectedExamKeys: classKeys, selectedStudentIds: ['s1'] });
  const byNo = new Map(cls.classWrongItems.map(item => [item.questionNo, rowOf(item)]));
  // 2번: 본 학생 s1·s2·s3(3명), 틀린 학생 s1·s3 → 정답률 33%. 시험 모수 최댓값(2명)을 쓰면 0%로 잘못 나온다.
  assert.deepEqual(byNo.get(2), [2, 3, 33]);
  // 3번: s2가 두 번 다 틀려도 한 명, 본 학생 3명 → 67%.
  assert.deepEqual(byNo.get(3), [1, 3, 67]);
  assert.equal(cls.classWrongItems.length, 2, '같은 문항은 한 번');
  assertCommonListShape(cls.classWrongItems, '반 공통 재시험');

  const apms = loadClinicPrint(clinicSrc, true, []);
  apms.state.db = db;
  const typeByNo = new Map(apms.clinicPrintGetScopeWrongItems('c1', classKeys, 'class')
    .map(item => [item.questionNo, rowOf(item)]));
  assert.deepEqual(typeByNo, byNo, '반 유형 클리닉과 반 공통 오답의 문항별 모수·정답률이 같다');

  // 한 묶음만 고르면 그 묶음 응시자만 모수: 첫 시험 2번은 s1·s2 중 s1이 틀림 → 1/2.
  const firstOnly = Core.getClassExamGroups(ctx, 'c1').filter(g => g.examDate === '2026-11-20').map(g => g.examKey);
  const one = Core.buildPayload(ctx, 'c1', { mode: 'class', selectedExamKeys: firstOnly, selectedStudentIds: ['s1'] });
  assert.deepEqual(rowOf(one.classWrongItems.find(item => item.questionNo === 2)), [1, 2, 50]);

  // 학년 공통: 중2B s5까지 본 학생 4명, 2번은 s1·s3·s5가 틀림 → 3/4, 25%.
  const gradeKeys = Core.getClassExamGroups(ctx, 'c1', 'grade').map(g => g.examKey);
  const grade = Core.buildPayload(ctx, 'c1', { mode: 'grade', selectedExamKeys: gradeKeys, selectedStudentIds: ['s1'] });
  const gradeByNo = new Map(grade.gradeWrongItems.map(item => [item.questionNo, rowOf(item)]));
  assert.deepEqual(gradeByNo.get(2), [3, 4, 25]);
  assert.deepEqual(gradeByNo.get(3), [1, 4, 75]);
  assertCommonListShape(grade.gradeWrongItems, '학년 공통 재시험');
});


test('explicit assignment binding scopes individual, class and recommendation inputs without changing legacy or grade grouping', () => {
  const Core = require(CORE_PATH), db = fixtureDb();
  const template = db.class_exam_assignments.find(a => a.id === 'a1');
  db.class_exam_assignments.push({ ...template, id: 'a1b' });
  db.exam_sessions.push({ ...db.exam_sessions.find(s => s.id === 'e11'), id:'e11b', assignment_id:'a1b' });
  db.wrong_answers.push({ session_id:'e11b', question_id:3 });
  const ctx = { db, now: () => new Date(NOW) };
  const group = Core.getClassExamGroups(ctx, 'c1').find(g => g.assignments.some(a => a.id === 'a1'));
  const key = group.examKey, scope = { assignmentIdsByExamKey: { [key]: 'a1' } };
  const unscoped = Core.getSessionsForExamGroup(ctx, 'c1', key);
  assert.ok(unscoped.some(s => s.id === 'e11b'));
  assert.ok(!Core.getSessionsForExamGroup(ctx, 'c1', key, scope).some(s => s.id === 'e11b'));
  assert.equal(Core.getSessionsForExamGroup(ctx, 'c1', key, { assignmentIdsByExamKey: { [key]: '' } }).length, 0);
  assert.equal(Core.getSessionsForExamGroup(ctx, 'c1', key, { assignmentIdsByExamKey: { [key]: 'unknown' } }).length, 0);
  const student = Core.buildStudentWrongItems(ctx, 'c1', [key], ['s1'], scope);
  assert.deepEqual(student[0].wrongItems.map(i => i.questionNo), [2,4]);
  const forRecommendation = Core.buildStudentWrongItems(ctx, 'c1', [key], ['s1'], { ...scope, excludeEmpty: true });
  assert.deepEqual(forRecommendation[0].wrongItems.map(i => i.questionNo), [2,4]);
  for (const mode of ['student','class']) {
    const payload = Core.buildPayload(ctx, 'c1', { mode, selectedExamKeys:[key], selectedStudentIds:['s1'], ...scope });
    assert.deepEqual(payload.students[0].wrongItems.map(i => i.questionNo), [2,4]);
    assert.ok(!payload.classWrongItems.some(i => i.sourceOriginRefs.some(r => r.sessionId === 'e11b')));
    assert.ok(payload.classWrongItems.every(i => i.totalCount <= 3));
  }
  const gradeKey = Core.getClassExamGroups(ctx, 'c1', 'grade').find(g => g.archiveFile === group.archiveFile).examKey;
  const gradeBefore = Core.buildGradeWrongSource(ctx, 'c1', [gradeKey]);
  const gradeAfter = Core.buildPayload(ctx, 'c1', { mode:'grade', selectedExamKeys:[gradeKey], selectedStudentIds:['s1'], ...scope });
  assert.deepEqual(gradeAfter.gradeWrongItems, Core.buildClassWrongItems(gradeBefore.studentWrongItems, gradeBefore.cohortCounts, gradeBefore.sourceCohorts, ctx));
});
