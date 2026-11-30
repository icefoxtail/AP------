'use strict';
// 클리닉 출제에 유사 문항 더하기(공용 모듈 shared/clinic/clinic-issue-core.js) 검사.
// 1) 목표 계산(틀린 a + 유사 b = 목표), 중복 제외, 한 학생이 실패해도 나머지 진행 — 모듈만으로(window·state 없이).
// 2) APMS 출력 센터 감싸개(clinicPrintApplySelectedRecommendations·PlanBatchTargets·BatchSummaryText)가
//    옮기기 전 clinic-print.js(LEGACY_COMMIT)와 같은 결과를 낸다. 얕은 checkout이라 그 커밋이 없으면 그 비교만 건너뛴다.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const coreSrc = fs.readFileSync(path.join(root, 'shared/clinic/clinic-issue-core.js'), 'utf8');
const clinicSrc = fs.readFileSync(path.join(root, 'apmath/js/clinic-print.js'), 'utf8');
const Core = require(path.join(root, 'shared/clinic/clinic-issue-core.js'));
const LEGACY_COMMIT = '9bd8a614f8'; // 유사 계산을 공용 모듈로 옮기기 직전 main

function legacySource() {
  try {
    return execFileSync('git', ['show', `${LEGACY_COMMIT}:apmath/js/clinic-print.js`], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
  } catch (error) {
    return null;
  }
}

const FILE = 'original/high/h1/1mid/25_school_h1_1mid.js';
const record = (uid, ordinal) => ({
  sourceFile: `exams/${FILE}`, sourceQuestionNo: String(ordinal), sourceOrdinal: ordinal, questionUid: uid,
  sourceIntegrityStatus: 'OK', sourceStatus: 'ACTIVE', sourceFingerprint: `fp-${uid}`,
  currentSourceJsSha256: `sha-${uid}`, canonicalProjectionVersion: 'cp-1', metadataRevision: 'rev-1'
});
const wrong = (uid, questionNo) => ({ sourceQuestionUid: uid, questionNo, examTitle: '25 학교 1학기 중간', archiveFile: FILE });
const cand = (uid, ordinal, extra = {}) => ({
  sourceQuestionUid: uid, sourceArchiveFile: FILE, sourceQuestionNo: String(ordinal), sourceQuestionOrdinal: ordinal,
  recommendationReason: { basis: 'wrong_type', baseQuestionUid: 'w1' }, canonicalMeta: { typeKey: 'T1' }, ...extra
});

function fixture() {
  const payload = {
    mode: 'student',
    students: [
      { studentId: 's1', name: '가', wrongItems: [wrong('w1', 3), wrong('w2', 5)] },
      { studentId: 's2', name: '나', wrongItems: [wrong('w3', 7)] },
      { studentId: 's3', name: '다', wrongItems: [wrong('w4', 1)] }
    ]
  };
  const selected = {
    // s1: 유사 둘 + 자기 틀린 문항과 같은 UID(w2, 빠져야 함) + 원본 확인 안 된 것(r9, 빠져야 함)
    s1: [cand('r1', 11), cand('w2', 5), cand('r2', 12, { recommendationReason: { baseQuestionUid: 'none' }, followUpMode: 'similar_uid' }), cand('r9', 19)],
    // s2: 다른 학생과 같은 유사 문항도 된다(학생별 인쇄물)
    s2: [cand('r1', 11, { recommendationReason: { baseQuestionUid: 'w3' } })],
    s3: []
  };
  const verified = new Set(['s1|r1', 's1|w2', 's1|r2', 's2|r1']);
  const records = { r1: record('r1', 11), w2: record('w2', 5), r2: record('r2', 12), r9: record('r9', 19) };
  return { payload, selected, verified, records };
}

test('목표 계산: 틀린 a + 유사 b = 목표, 틀린 것 없음은 빼고 목표 이상은 유사 없이', () => {
  const rows = [{ studentId: 's1', wrongItems: new Array(7) }, { studentId: 's2', wrongItems: new Array(25) }, { studentId: 's3', wrongItems: [] }];
  const plan = Core.planBatchTargets(20, rows, ['s1', 's2', 's3', 's4']);
  assert.deepEqual(plan, [
    { studentId: 's1', wrongCount: 7, need: 13, kind: 'need' },
    { studentId: 's2', wrongCount: 25, need: 0, kind: 'full' },
    { studentId: 's3', wrongCount: 0, need: 0, kind: 'skip' },
    { studentId: 's4', wrongCount: 0, need: 0, kind: 'skip' }
  ]);
  plan.filter(row => row.kind === 'need').forEach(row => assert.equal(row.wrongCount + row.need, 20));
  assert.equal(Core.planBatchTargets(1000, [{ studentId: 'x', wrongItems: [1] }], ['x'])[0].need, 400, '한 학생 최대 400');
  assert.equal(Core.batchSummaryText(20, plan, { s1: 13 }), '2명 중 2명 목표 채움 · 틀린 문항이 없는 2명은 뺌');
  assert.equal(Core.batchSummaryText(20, plan, { s1: 4 }, ['s1']), '2명 중 1명 목표 채움, 1명은 유사 부족 (1명은 오류로 못 채움) · 틀린 문항이 없는 2명은 뺌');
});

test('유사 더하기: 원본 확인된 것만, 자기 틀린 문항과 같은 UID는 빼고, 원 문항 옆 꼬리표(similarOf)', () => {
  const { payload, selected, verified, records } = fixture();
  const ctx = { getArchiveDisplayTitle: () => '25 학교 중간', metaFields: ['typeKey', 'typeKey', 'difficulty'] };
  const { addedCount, addedByStudent } = Core.appendRecommendationItems(ctx, payload,
    id => selected[id],
    (id, c) => verified.has(`${id}|${c.sourceQuestionUid}`) ? { status: 'VERIFIED', record: { ...records[c.sourceQuestionUid], canonicalProjectionVersion: 'older-row-version' }, projectionVersion: 'cp-1' } : undefined);
  assert.equal(addedCount, 3);
  assert.deepEqual(addedByStudent, { s1: 2, s2: 1 });
  const [s1, s2, s3] = payload.students;
  assert.deepEqual(s1.wrongItems.map(item => item.sourceQuestionUid), ['w1', 'w2', 'r1', 'r2']);
  assert.equal(s1.recommendedItemCount, 2);
  assert.deepEqual(s2.wrongItems.map(item => item.sourceQuestionUid), ['w3', 'r1']);
  assert.equal(s3.recommendedItemCount, undefined);
  const r1 = s1.wrongItems[2];
  assert.equal(r1.sourceIdentityStatus, 'VERIFIED');
  assert.equal(r1.canonicalProjectionVersion, 'cp-1');
  assert.equal(r1.sourceVerification.canonicalProjectionVersion, 'cp-1');
  assert.equal(r1.archiveFile, `exams/${FILE}`);
  assert.deepEqual(r1.similarOf, { examTitle: '25 학교 1학기 중간', questionNo: 3 });
  assert.equal(r1.examTitle, '유사 추천 · 25 학교 중간');
  assert.deepEqual(r1.canonicalMetaFields, ['typeKey', 'difficulty']);
  assert.equal(s1.wrongItems[3].similarOf, undefined, '기준 문항을 못 찾으면 꼬리표 없음');
  assert.equal(s1.wrongItems[3].examTitle, '다른 유사문항 · 25 학교 중간');
  assert.deepEqual(s2.wrongItems[1].similarOf, { examTitle: '25 학교 1학기 중간', questionNo: 7 });
  assert.equal(Core.buildRecommendationPrintItem(ctx, cand('r1', 11), [], { status: 'PENDING', record: records.r1 }), null);
  assert.deepEqual(Core.appendRecommendationItems(ctx, { mode: 'class', students: [] }, () => [], () => null), { addedCount: 0, addedByStudent: {} });
});

test('원본 확인을 학생마다 돌릴 때 한 학생이 실패해도 나머지는 진행', async () => {
  const progress = [];
  const errors = [];
  const out = await Core.verifyPerStudent(
    [{ studentId: 's1', items: [1, 2] }, { studentId: 's2', items: [1] }, { studentId: 's3', items: [1, 2, 3] }],
    async group => { if (group.studentId === 's2') throw new Error('원본 확인 실패'); return group.items.length; },
    { onProgress: (done, total) => progress.push(`${done}/${total}`), onError: (group, error) => errors.push([group.studentId, error.message]) });
  assert.deepEqual(out, { pickedByStudent: { s1: 2, s3: 3 }, failedIds: ['s2'] });
  assert.deepEqual(progress, ['1/3', '2/3', '3/3']);
  assert.deepEqual(errors, [['s2', '원본 확인 실패']]);
  let calls = 0;
  const stopped = await Core.verifyPerStudent([{ studentId: 'a' }, { studentId: 'b' }], async () => { calls += 1; return 1; }, { shouldStop: () => calls >= 1 });
  assert.equal(stopped, null, '화면이 바뀌면 멈춘다');
  assert.equal(calls, 1);
});

// APMS 화면 없이 clinic-print.js를 싣는다(옮기기 전/후 같은 방식).
function loadClinicPrint(source, withCore) {
  const context = {
    window: {
      addEventListener() {}, location: { href: 'https://fixture.local/apmath/index.html', origin: 'https://fixture.local' }, open() { return {}; },
      Archive2Core: { META_FIELDS: ['typeKey', 'standardUnitKey'], OPTIONAL_METADATA_FIELDS: ['difficulty', 'typeKey'] }
    },
    document: { getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; } },
    state: { db: {}, ui: {} },
    api: { async post() { return {}; } },
    localStorage: { getItem() { return null; }, setItem() {} },
    sessionStorage: { setItem() {} },
    URL, URLSearchParams, console, toast() {}
  };
  vm.createContext(context);
  if (withCore) vm.runInContext(coreSrc, context, { filename: 'clinic-issue-core.js' });
  vm.runInContext(source, context, { filename: 'clinic-print.js' });
  return context;
}

function applyIn(c) {
  const { payload, selected, verified, records } = fixture();
  c.__fx = { payload, selected, verified, records };
  return JSON.parse(vm.runInContext(`(() => {
    const fx = globalThis.__fx;
    const s = clinicPrintRecommendationState;
    s.status = 'ready'; s.classId = 'c1'; s.scope = 'student';
    s.contextKey = clinicPrintGetRecommendationContextKey('c1', 'student');
    s.result = { coverage: { total: 9 }, candidates: Object.keys(fx.selected).map(studentId => ({ studentId, items: fx.selected[studentId] })) };
    s.selectedKeys = new Set(); s.verifiedByKey = new Map();
    Object.keys(fx.selected).forEach(studentId => fx.selected[studentId].forEach(item => {
      const key = clinicPrintRecommendationKey(studentId, item.sourceQuestionUid);
      s.selectedKeys.add(key);
      if (fx.verified.has(studentId + '|' + item.sourceQuestionUid)) s.verifiedByKey.set(key, { status: 'VERIFIED', record: fx.records[item.sourceQuestionUid], projectionVersion: 'cp-1' });
    }));
    const out = clinicPrintApplySelectedRecommendations(fx.payload, 'c1');
    const rows = [{ studentId: 's1', wrongItems: [1, 2, 3] }, { studentId: 's2', wrongItems: new Array(30) }];
    const plan = clinicPrintPlanBatchTargets(20, rows, ['s1', 's2', 's3']);
    return JSON.stringify({ out, plan, summary: clinicPrintBatchSummaryText(20, plan, { s1: 5 }, ['s1']),
      title: clinicPrintBuildRecommendationPrintItem('s1', fx.selected.s1[0], fx.payload.students[0].wrongItems)?.examTitle,
      similar: clinicPrintFindSimilarBase(fx.selected.s2[0], fx.payload.students[1].wrongItems) });
  })()`, c));
}

test('APMS 감싸개가 옮기기 전 clinic-print.js와 같은 payload·목표 계산을 낸다', (t) => {
  const after = applyIn(loadClinicPrint(clinicSrc, true));
  assert.equal(after.out.recommendationInfo.selectedCount, 3);
  assert.deepEqual(after.out.recommendationInfo.selectedByStudent, { s1: 2, s2: 1 });
  assert.ok(after.out.students.every(student => new Set(student.wrongItems.map(item => item.sourceQuestionUid)).size === student.wrongItems.length), '학생 안에서 중복 없음');
  const legacy = legacySource();
  if (!legacy) {
    t.skip(`git 이력에 ${LEGACY_COMMIT}가 없어 옮기기 전 비교는 건너뜀(성질 검사는 위에서 함)`);
    return;
  }
  assert.ok(!legacy.includes('appendRecommendationItems'), '비교 기준은 옮기기 전 판이다');
  const before = applyIn(loadClinicPrint(legacy, true));
  assert.deepEqual(after, before);
});
