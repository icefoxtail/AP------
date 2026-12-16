// 원내평가·OMR 통합 작업 화면(M3, 2026-11-02) 결함 조건 테스트.
// 개수가 아니라 결함을 본다: 저장 뒤 반 화면으로 튀지 않는가, 같은 표의 다음 미제출 학생으로 넘어가는가,
// 저장 뒤 전체 재조회(initial-data)·모달 갈아 끼움이 없는가, 저장 payload가 옛 모달과 같은가,
// 늦게 온 응답이 새 화면을 덮지 않는가, 휴대폰에서 누르기 쉬운 크기인가.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const planner = read('apmath/js/classroom-planner.js');
const qrOmr = read('apmath/js/qr-omr.js');
const wsData = read('apmath/js/ws-exam-data.js');
const wsWorkspace = read('apmath/js/ws-exam-workspace.js');
const wsCss = read('apmath/css/ws-exam.css');
const indexHtml = read('apmath/index.html');
const classroom = read('apmath/js/classroom.js');
const dashboard = read('apmath/js/dashboard.js');
const sliceBetween = (src, begin, end) => {
    const i = src.indexOf(begin), j = src.indexOf(end, i + begin.length);
    assert.ok(i >= 0 && j > i, `boundary not found: ${begin}`);
    return src.slice(i, j);
};

// ---------- 가짜 앱 위에서 실제 코드를 실행한다 ----------
function makeApp({ patchResult } = {}) {
    const log = { patch: [], get: [], post: [], delete: [], refreshDataOnly: 0, closeModal: 0, renderClass: 0, loadData: 0, modals: [], toasts: [], confirms: [] };
    const day = '2026-10-30';
    const students = ['s1', 's2', 's3', 's4', 's5'].map((id, i) => ({ id, name: `학생${i + 1}`, status: '재원' }));
    const byClass = {
        c1: {
            sessions: [{ id: 'sess-1', student_id: 's1', class_id: 'c1', assignment_id: 'a1', exam_title: '단원평가', exam_date: day, score: 90, question_count: 20, archive_file: '' }],
            wrong_answers: [{ session_id: 'sess-1', question_id: '3' }, { session_id: 'sess-1', question_id: '9' }],
            assignments: [{ id: 'a1', class_id: 'c1', exam_title: '단원평가', exam_date: day, archive_file: '', question_count: 20, pdf_status: 'pending' }],
            exclusions: [], blueprints: []
        },
        c2: { sessions: [], wrong_answers: [], assignments: [{ id: 'b1', class_id: 'c2', exam_title: '월말평가', exam_date: day, archive_file: '', question_count: 25 }], exclusions: [], blueprints: [] }
    };
    const pendingGets = [];
    const ctx = {
        console: { log() {}, warn() {}, error() {} }, Date, Set, Map, String, Number, Math, JSON, Promise, encodeURIComponent, parseInt, Array, Object, Boolean, URLSearchParams,
        window: {},
        ArchiveExamGrading: require('../archive/exam-grading.js'),
        crypto: require('node:crypto').webcrypto,
        fetch: async () => ({ ok: false, status: 404 }),
        CONFIG: { API_BASE: 'https://example.test/api' },
        getAuthHeader: () => ({}),
        state: {
            ui: { currentClassId: 'c1' },
            db: {
                classes: [{ id: 'c1', name: '중3A', is_active: 1 }, { id: 'c2', name: '중2B', is_active: 1 }],
                students,
                class_students: students.map(s => ({ class_id: 'c1', student_id: s.id })).concat([{ class_id: 'c2', student_id: 's9' }]),
                exam_sessions: byClass.c1.sessions.slice(), wrong_answers: byClass.c1.wrong_answers.slice(), class_exam_assignments: byClass.c1.assignments.slice(), exam_blueprints: []
            }
        },
        api: {
            get: async url => {
                log.get.push(url);
                if (url.startsWith('exam-sessions/by-class')) {
                    const cid = new URL('http://x/' + url).searchParams.get('class');
                    if (ctx.holdClass === cid) return new Promise(resolve => pendingGets.push(() => resolve({ success: true, ...byClass[cid] })));
                    return { success: true, ...byClass[cid] };
                }
                return { success: true, items: [] };
            },
            patch: async (url, payload) => { log.patch.push({ url, payload: JSON.parse(JSON.stringify(payload)) }); return patchResult ? patchResult(payload) : { success: true, id: `new-${log.patch.length}` }; },
            post: async (url, payload) => { log.post.push({ url, payload }); return { success: true }; },
            delete: async (resource, id) => { log.delete.push({ resource, id }); return { success: true }; }
        },
        apEscapeHtml: v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'),
        apJsArg: v => JSON.stringify(String(v ?? '')).replace(/"/g, '&quot;'),
        showModal: (title, html) => { log.modals.push({ title, html }); },
        closeModal: () => { log.closeModal += 1; },
        refreshDataOnly: async () => { log.refreshDataOnly += 1; },
        loadData: async () => { log.loadData += 1; },
        renderClass: () => { log.renderClass += 1; },
        renderDashboard: () => {},
        toast: (message, kind) => log.toasts.push([message, kind]),
        confirm: message => { log.confirms.push(message); return ctx.confirmAnswer; },
        confirmAnswer: true,
        setModalReturnView: () => {},
        setModalDirtyChecker: () => {},
        setExamBlueprintsForFiles: () => {},
        ensureBlueprintsForSessions: async () => {},
        findBlueprintForWrong: () => null,
        computeClassWeakUnits: () => [],
        getTodayExamConfig: () => null
    };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(planner, ctx, { filename: 'classroom-planner.js' });
    vm.runInContext(qrOmr, ctx, { filename: 'qr-omr.js' });
    vm.runInContext(wsData, ctx, { filename: 'ws-exam-data.js' });
    vm.runInContext(wsWorkspace, ctx, { filename: 'ws-exam-workspace.js' });
    return { ctx, log, release: () => pendingGets.splice(0).forEach(fn => fn()) };
}
const wsx = ctx => JSON.parse(JSON.stringify(vm.runInContext('wsx', ctx), (k, v) => (v instanceof Set ? Array.from(v) : v === undefined ? null : v)));
const lastHtml = log => log.modals[log.modals.length - 1].html;

test('저장하면 같은 작업 화면에 머물고, 같은 표의 다음 미제출 학생 입력 칸이 열린다', async () => {
    const { ctx, log } = makeApp();
    await ctx.openExamWorkspace('c1');
    assert.equal(wsx(ctx).classId, 'c1');
    await ctx.wsxOpenPanel('s2');
    assert.equal(wsx(ctx).panel.sid, 's2');
    for (const n of ['7', '3']) ctx.wsxToggleQ({ checked: true, value: n });
    const getsBefore = log.get.length;
    await ctx.wsxSavePanel(true);
    // 다음 미제출 학생(명단 순서 s3)의 입력 칸
    assert.equal(wsx(ctx).panel.sid, 's3', '저장한 학생 다음 미제출 학생으로 넘어간다');
    assert.equal(wsx(ctx).panel.loading, false);
    assert.equal(log.patch.length, 1);
    // 반 화면으로 나가지 않고, 모달을 닫거나 다시 열지 않고, 전체 재조회를 하지 않는다
    assert.equal(log.closeModal, 0, '저장 뒤 closeModal 호출 없음');
    assert.equal(log.renderClass, 0, '저장 뒤 반 화면 다시 그리기 없음');
    assert.equal(log.refreshDataOnly, 0, '저장 뒤 refreshDataOnly(전체 initial-data) 없음');
    assert.equal(log.loadData, 0);
    assert.deepEqual(log.get.slice(getsBefore).filter(u => /initial-data|by-class/.test(u)), [], '저장 뒤 서버 재조회 없음');
    // 화면 자료·앱 자료가 새 점수를 갖는다
    const saved = ctx.state.db.exam_sessions.find(s => s.student_id === 's2');
    assert.ok(saved && saved.score === 90, '앱 자료(state.db)에 새 점수가 반영된다');
    assert.ok(ctx.state.db.wrong_answers.some(w => w.session_id === saved.id && w.question_id === '7'));
    assert.match(lastHtml(log), /data-sid="s2" data-pending="0"/, '표에서 저장한 학생은 제출 상태');
    assert.match(lastHtml(log), /data-sid="s3" data-pending="0"|data-sid="s3" data-pending="1"/);
});

test('모든 미제출 학생을 끝내면 입력 칸이 닫히고 표에 점수가 남는다', async () => {
    const { ctx, log } = makeApp();
    await ctx.openExamWorkspace('c1');
    for (const sid of ['s2', 's3', 's4', 's5']) {
        await ctx.wsxOpenPanel(sid, { skipConfirm: true });
        await ctx.wsxSavePanel(true);
    }
    assert.equal(wsx(ctx).panel, null, '마지막 학생 저장 뒤 입력 칸이 닫힌다');
    assert.equal(log.patch.length, 4);
    assert.equal(log.closeModal, 0);
    assert.equal(log.get.filter(u => u.includes('initial-data')).length, 0);
    assert.match(lastHtml(log), /확인된 제출 5명/);
    assert.match(lastHtml(log), /출제 당시 대상 미확인/);
});

test('저장 실패하면 입력 칸과 입력 내용이 그대로 남는다', async () => {
    const { ctx, log } = makeApp({ patchResult: () => ({ success: false }) });
    await ctx.openExamWorkspace('c1');
    await ctx.wsxOpenPanel('s2');
    ctx.wsxToggleQ({ checked: true, value: '5' });
    await ctx.wsxSavePanel(true);
    const s = wsx(ctx);
    assert.equal(s.panel.sid, 's2');
    assert.deepEqual(s.panel.checked, ['5']);
    assert.equal(s.busy, false, '저장 실패 뒤 다시 누를 수 있다');
    assert.deepEqual(log.toasts.at(-1), ['저장실패', 'warn']);
    assert.equal(ctx.state.db.exam_sessions.length, 1, '실패한 저장은 앱 자료를 바꾸지 않는다');
});

test('새 제출과 기존 제출 저장은 선택한 배정 ID를 유지한다', async () => {
    const { ctx, log } = makeApp();
    await ctx.openExamWorkspace('c1');
    // 미제출 학생의 새 세션도 선택한 배정에 저장한다.
    await ctx.wsxOpenPanel('s2');
    for (const n of ['11', '3', '7']) ctx.wsxToggleQ({ checked: true, value: n });
    await ctx.wsxSavePanel(false);
    assert.deepEqual(log.patch[0], {
        url: 'exam-sessions/new',
        payload: { student_id: 's2', exam_title: '단원평가', score: 85, wrong_ids: ['3', '7', '11'], exam_date: '2026-10-30', question_count: 20, class_id: 'c1', assignment_id: 'a1' }
    });
    // 수정(기존 세션): session_id와 배정 ID를 그대로 보낸다
    await ctx.wsxOpenPanel('s1');
    assert.deepEqual(wsx(ctx).panel.checked, ['3', '9'], '기존 오답이 미리 채워진다');
    ctx.wsxToggleQ({ checked: true, value: '12' });
    await ctx.wsxSavePanel(false);
    assert.deepEqual(log.patch[1].payload, {
        student_id: 's1', exam_title: '단원평가', score: 85, wrong_ids: ['3', '9', '12'], exam_date: '2026-10-30', question_count: 20, class_id: 'c1',
        session_id: 'sess-1', assignment_id: 'a1'
    });
    assert.equal(log.patch.every(p => p.url === 'exam-sessions/new'), true);
});

test('payload를 만드는 곳은 submitOmrResult 하나이고 두 화면이 같이 쓴다', () => {
    const qrCode = qrOmr.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    assert.equal((qrCode.match(/exam-sessions\/new/g) || []).length, 1, 'qr-omr.js에서 단건 저장 경로는 한 곳');
    assert.doesNotMatch(wsWorkspace + wsData, /exam-sessions\/new/, '작업 화면은 payload를 따로 만들지 않는다');
    assert.match(sliceBetween(qrOmr, 'async function handleOMRSave(', '// ─────'), /submitOmrResult\(/);
    assert.match(sliceBetween(wsWorkspace, 'async function wsxSavePanel(', '// ───────────── 삭제'), /submitOmrResult\(/);
    // 점수 식도 같다
    const { ctx } = makeApp();
    for (const [q, wrong] of [[20, 3], [50, 7], [23, 5], [1, 1]]) {
        assert.equal(ctx.wsExamScore(q, wrong), Math.round((q - wrong) * (100 / q)));
    }
});

test('관리 시험 편집은 동결 배점의 변경 문항만 보내고 서버가 저장한 점수를 표시한다', async () => {
    const { ctx, log } = makeApp({ patchResult: () => ({ success: true, session: {
        id: 'sess-1', student_id: 's1', assignment_id: 'a1', exam_title: '단원평가',
        exam_date: '2026-10-30', question_count: 2, score: 90, wrong_ids: [2]
    } }) });
    const get = ctx.api.get;
    ctx.api.get = async url => {
        if (url.endsWith('/grade-history')) return {
            success: true, current: { mode: 'actual100', state: 'submitted', sid: 'sess-1', round_no: 2, revision: 3, rubric_v: 1, paper_epoch: 1 },
            rubric: [{ n: 1, fmt: 'objective', cap: 9000 }, { n: 2, fmt: 'essay', cap: 1000 }],
            items: [{ order_no: 1, earned_x100: 9000, result_status: 'correct' }, { order_no: 2, earned_x100: 400, result_status: 'partial' }],
        };
        const data = await get(url);
        return { ...data, assignments: data.assignments.map(a => ({ ...a, grading_mode: 'actual100' })) };
    };
    await ctx.openExamWorkspace('c1');
    await ctx.wsxOpenPanel('s1');
    assert.match(ctx.wsxPanelHtml(ctx.wsxDetail().rows[0]), /aria-label="2번 득점, 만점 10점" value="4"/);
    ctx.wsxSetGradePoints(2, '0');
    await ctx.wsxSavePanel(false);
    assert.deepEqual(log.patch[0].payload.changes, [{ order_no: 2, points_x100: 0 }]);
    assert.deepEqual(log.patch[0].payload.expected, { round_no: 2, revision: 3, rubric_v: 1, paper_epoch: 1 });
    assert.match(log.patch[0].payload.client_mutation_id, /^[\da-f-]{36}$/);
    assert.equal(log.patch[0].payload.score, undefined);
    assert.equal(log.patch[0].payload.session_id, 'sess-1');
    assert.equal(wsx(ctx).source.sessions[0].score, 90);
    assert.deepEqual(wsx(ctx).source.wrongAnswers.map(w => w.question_id), ['2']);
});

test('늦게 온 응답이 새로 연 반 화면을 덮지 않는다', async () => {
    const { ctx, release } = makeApp();
    ctx.holdClass = 'c1';
    const first = ctx.openExamWorkspace('c1');
    await Promise.resolve();
    ctx.holdClass = '';
    await ctx.openExamWorkspace('c2');
    assert.equal(wsx(ctx).classId, 'c2');
    release();
    await first;
    assert.equal(wsx(ctx).classId, 'c2', '느린 c1 응답이 c2 화면을 덮지 않는다');
    assert.equal(wsx(ctx).exams.length, 1);
    assert.equal(wsx(ctx).exams[0].title, '월말평가');
});

test('입력 중이면 반·시험을 바꿀 때 확인하고, 거절하면 그대로 있는다', async () => {
    const { ctx, log } = makeApp();
    await ctx.openExamWorkspace('c1');
    await ctx.wsxOpenPanel('s2');
    ctx.wsxToggleQ({ checked: true, value: '4' });
    ctx.confirmAnswer = false;
    await ctx.wsxSwitchClass('c2');
    assert.equal(wsx(ctx).classId, 'c1');
    assert.equal(log.confirms.length, 1);
    ctx.confirmAnswer = true;
    await ctx.wsxSwitchClass('c2');
    assert.equal(wsx(ctx).classId, 'c2');
});

test('시험 목록이 비어 있으면 새 시험 입력 칸이 바로 열린다', async () => {
    const { ctx, log } = makeApp();
    ctx.state.db.exam_sessions = [];
    ctx.api.get = async () => ({ success: true, sessions: [], assignments: [], exclusions: [], wrong_answers: [], blueprints: [] });
    await ctx.openExamWorkspace('c1');
    assert.match(lastHtml(log), /id="wsx-new-title"/);
    assert.match(lastHtml(log), /<label class="apms-unified-label" for="wsx-new-title">/);
    await ctx.wsxCreateExam();
    const s = wsx(ctx);
    assert.equal(s.drafts.length, 1);
    assert.equal(s.selKey, s.drafts[0].key);
    assert.match(lastHtml(log), /data-pending="1"/, '만든 시험의 모든 학생이 미제출로 보인다');
});

test('삭제·제외는 이 화면 안에서 끝난다(닫고 전체 재조회하고 다시 열지 않는다)', async () => {
    const { ctx, log } = makeApp();
    await ctx.openExamWorkspace('c1');
    await ctx.wsxExcludeStudent('s1');
    assert.equal(log.post.length, 1);
    assert.equal(log.post[0].url, 'class-exam-assignments/exclude-student');
    assert.deepEqual(Object.keys(log.post[0].payload).sort(), ['archive_file', 'assignment_id', 'class_id', 'exam_date', 'exam_title', 'student_id']);
    assert.equal(log.closeModal, 0);
    assert.equal(log.refreshDataOnly, 0);
    assert.equal(log.get.filter(u => u.includes('initial-data')).length, 0);
});

test('실제 배점 학생 줄의 초기화가 현행 회차로 요청하고 성적과 오답을 갱신한다', async () => {
    const { ctx, log } = makeApp();
    ctx.crypto = require('node:crypto').webcrypto;
    const get = ctx.api.get;
    const post = ctx.api.post;
    let reset = false;
    const expected = { round_no: 1, revision: 4, rubric_v: 1, paper_epoch: 1 };
    ctx.api.get = async url => {
        if (url.endsWith('/grade-history')) return { success: true, current: { ...expected, sid: 'sess-1' } };
        const response = await get(url);
        if (!url.startsWith('exam-sessions/by-class')) return response;
        return { ...response, sessions: reset ? [] : response.sessions,
            wrong_answers: reset ? [] : response.wrong_answers,
            assignments: response.assignments.map(row => ({ ...row, grading_mode: 'actual100' })) };
    };
    ctx.api.post = async (url, payload) => {
        reset = url.endsWith('/reset-input');
        return post(url, JSON.parse(JSON.stringify(payload)));
    };
    await ctx.openExamWorkspace('c1');
    assert.match(lastHtml(log), /onclick="wsxResetInput\([^)]*s1[^)]*\)">입력 초기화/);
    let confirmReset;
    ctx.wsxGradeDialog = (title, body, label, action) => {
        assert.equal(title, '입력 초기화');
        assert.match(body, /사유 \(선택\)/);
        confirmReset = () => action({ querySelector: () => ({ value: '' }) });
    };
    await ctx.wsxResetInput('s1');
    assert.equal(log.post.length, 0);
    await confirmReset();
    assert.equal(log.confirms.length, 0);
    assert.equal(log.post[0].url, 'class-exam-assignments/a1/students/s1/reset-input');
    assert.deepEqual(log.post[0].payload.expected, expected);
    assert.match(log.post[0].payload.client_mutation_id, /^[a-f0-9-]{36}$/);
    assert.equal(Object.hasOwn(log.post[0].payload, 'reason'), false);
    assert.deepEqual(wsx(ctx).source.sessions, []);
    assert.deepEqual(wsx(ctx).source.wrongAnswers, []);
    assert.match(lastHtml(log), /data-sid="s1" data-pending="1"/);
});

test('옛 진입은 얇은 래퍼다: 같은 이름으로 남아 작업 화면을 연다', async () => {
    const { ctx, log } = makeApp();
    await ctx.openExamGradeView('c1');
    assert.equal(wsx(ctx).classId, 'c1');
    await ctx.openExamDetail('c1', '단원평가', '2026-10-30', '');
    assert.equal(wsx(ctx).selKey, wsx(ctx).exams[0].key);
    await ctx.openGlobalExamGradeView?.();
    assert.match(sliceBetween(dashboard, 'function openGlobalExamGradeView() {', 'function openOperationMenu('), /openExamWorkspace\(''\)/);
    assert.doesNotMatch(sliceBetween(dashboard, 'function openGlobalExamGradeView() {', 'function openOperationMenu('), /showModal\(/, '반 고르기 모달은 없다(반 전환은 작업 화면의 탭)');
    assert.ok(log.modals.length > 0);
});

test('openOMR: 작업 화면이 있으면 그 화면의 학생 입력 칸으로, 없으면 옛 모달로 열린다', async () => {
    // 작업 화면 없이 qr-omr.js만 있는 환경: 옛 "성적 직접 입력" 모달이 열린다(테스트·비상용)
    const modals = [];
    const ctxOld = {
        console, Date, Set, Map, String, Number, Math, encodeURIComponent,
        state: { db: { classes: [], class_students: [{ class_id: 'c1', student_id: 's1' }], students: [], exam_sessions: [], wrong_answers: [] }, ui: {} },
        document: { getElementById: () => null }, localStorage: { setItem() {} },
        getTodayExamConfig: () => null, showModal: (t, h) => modals.push({ t, h }), api: {}
    };
    ctxOld.window = ctxOld;
    vm.createContext(ctxOld);
    vm.runInContext(qrOmr, ctxOld);
    await vm.runInContext("openOMR('s1', '단원평가', 20, 'c1', '', '', 'class')", ctxOld);
    assert.equal(modals.length, 1);
    assert.equal(modals[0].t, '성적 직접 입력');
    assert.match(modals[0].h, /id="omr-class-id-hidden"/);
    // 작업 화면이 있는 앱: 모달을 따로 열지 않고 작업 화면의 새 시험 칸(그 학생 먼저)으로 간다
    const { ctx, log } = makeApp();
    await ctx.openOMR('s2', '단원평가', 20, 'c1', '', '', 'class');
    assert.ok(log.modals.every(m => m.title === '원내평가'), '성적 직접 입력 모달은 열리지 않는다');
    assert.equal(wsx(ctx).newForm.studentId, 's2', '새 시험 칸이 그 학생 먼저로 열린다');
    await ctx.wsxCreateExam();
    assert.equal(wsx(ctx).panel.sid, 's2', '시험을 만들면 그 학생의 입력 칸이 바로 열린다');
    assert.equal(wsx(ctx).panel.title, '단원평가');
    assert.equal(log.closeModal, 0);
});

// ---------- 정적 결함 조건 ----------
test('작업 화면 코드는 모달을 갈아 끼우거나 닫고 다시 열지 않는다', () => {
    // 예외 하나: "표로 한 번에 입력"(wsxOpenOmrTable)은 다른 화면(일괄 OMR)으로 가므로 확인 뒤 닫는다(아래 N1 후속 테스트).
    const withoutOmrTable = wsWorkspace.replace(/function wsxOpenOmrTable\(\) \{[\s\S]*?\n\}\n/, '');
    const code = (withoutOmrTable + wsData).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    assert.doesNotMatch(code, /showModalStep|replaceModalStep/);
    assert.doesNotMatch(code, /closeModal\(/);
    assert.doesNotMatch(code, /refreshDataOnly|loadData\(|initial-data/);
    assert.doesNotMatch(code, /openExamDetail\(|openExamGradeView\(|openOMR\(/, '작업 화면이 옛 열기 함수를 되부르지 않는다');
});

test('W 등급 공통 부품 마크업을 쓰고 저장 위치는 하단 액션줄 하나다', () => {
    const shell = sliceBetween(wsWorkspace, 'function wsxShellHtml() {', 'function wsxMount() {');
    for (const cls of ['apms-modal apms-modal--workspace', 'apms-workspace__bar', 'apms-workspace__list', 'apms-workspace__detail', 'apms-modal__actions'])
        assert.ok(shell.includes(cls), cls);
    // 하단 액션줄에 헤더 "취소"와 같은 닫기 버튼을 따로 두지 않는다(취소·닫기 중복 금지)
    assert.doesNotMatch(sliceBetween(wsWorkspace, 'function wsxActionsHtml() {', 'function wsxShellHtml() {'), /closeModal|>닫기<|>취소</);
    // QR 생성기도 하단 닫기를 따로 두지 않는다
    assert.doesNotMatch(sliceBetween(qrOmr, 'function openQrGenerator(cid) {', 'function shareQrUrl('), /apms-modal__actions[\s\S]*closeModal\(\)/);
});

test('입력칸은 모두 라벨이 있고 문항 번호는 44px 이상 누르는 칸이다', () => {
    const html = wsWorkspace;
    const inputs = [...html.matchAll(/<input id="([^"]+)"/g)].map(m => m[1]);
    assert.ok(inputs.length >= 4);
    for (const id of inputs) assert.match(html, new RegExp(`for="${id}"`), `${id} 라벨`);
    assert.match(wsCss, /\.wsx \.wsx-grid\s*\{[^}]*minmax\(44px, 1fr\)/);
    assert.match(wsCss, /\.wsx \.wsx-q span\s*\{[^}]*min-height: 44px/);
    assert.match(wsCss, /\.wsx \.wsx-btn\s*\{[^}]*min-height: 44px/);
    assert.match(wsCss, /\.wsx \.wsx-qcount\s*\{[^}]*font-size: 16px/, '휴대폰 입력 글자 16px(자동 확대 방지)');
});

test('작업 화면 CSS: 12px 미만 글자 없음, 새 !important 없음, 색은 토큰만', () => {
    for (const m of wsCss.matchAll(/font-size:\s*(\d+(?:\.\d+)?)px/g)) assert.ok(Number(m[1]) >= 12, `font-size ${m[1]}px`);
    assert.equal((wsCss.match(/!important/g) || []).length, 1, 'hidden 속성 한 곳 말고는 !important 없음');
    const hex = [...wsCss.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map(m => m[0].toLowerCase());
    assert.ok(hex.every(c => c === '#fff'), `토큰이 아닌 색: ${hex.filter(c => c !== '#fff').join(', ')}`);
});

test('index.html: 새 파일은 qr-omr.js·apms-unified-modal.css 바로 다음 줄에만 추가했다', () => {
    const lines = indexHtml.split('\n');
    const at = re => lines.findIndex(l => re.test(l));
    const qr = at(/js\/qr-omr\.js/);
    assert.match(lines[qr + 1], /js\/ws-exam-data\.js/);
    assert.match(lines[qr + 2], /js\/ws-exam-workspace\.js/);
    const modalCss = at(/css\/apms-unified-modal\.css/);
    assert.match(lines[modalCss + 1], /css\/ws-exam\.css/);
});

test('반 화면 도구 줄: QR을 숨기고 시험 공개를 마지막에 둔다', () => {
    const bar = sliceBetween(classroom, 'function renderClassToolBarV4B(', 'function renderClassStudentBoardV4B(');
    assert.doesNotMatch(bar, /'qr'|QR 생성기|과거 도구 \/ 히스토리/);
    assert.match(bar, /openClassroomFeature\('\$\{cid\}', 'exam-visibility'\)">시험 공개<\/button>\s*<\/div>/);
    assert.match(bar, /openClassroomFeature\('\$\{cid\}', 'exam'\)">원내평가\/OMR<\/button>/);
    const actions = sliceBetween(classroom, 'function openClassroomFeature(', 'function renderClassToolBarV4B(');
    assert.match(actions, /qr: \(\) => openQrGenerator\(classId\)/);
    assert.match(actions, /exam: \(\) => openExamGradeView\(classId\)/);
    assert.match(sliceBetween(planner, 'async function openExamGradeView(', 'async function downloadClassExamPdf('), /openExamWorkspace\(classId\)/);
});

// ---------- N1 후속(2026-11-02): 서랍에서 빠진 "OMR 입력"(전체 학생 한 표 일괄 입력)의 입구를 작업 화면 상단 바에 둔다 ----------
function runBar(role, classes) {
    const code = sliceBetween(wsWorkspace, 'function wsxBarHtml() {', 'function wsxListHtml() {');
    const sandbox = {
        state: { auth: { role } }, wsx: { classId: 'c1' },
        wsxClasses: () => classes, wsxEsc: v => String(v), apJsArg: v => JSON.stringify(String(v)), window: {}, toast() {}
    };
    vm.createContext(sandbox);
    vm.runInContext(code, sandbox);
    return sandbox.wsxBarHtml();
}

test('상단 바: 선생님과 원장 모두 "표로 한 번에 입력"을 사용할 수 있다', () => {
    const one = [{ id: 'c1', name: '중3A' }];
    const two = one.concat([{ id: 'c2', name: '중2B' }]);
    for (const classes of [one, two]) {
        const teacher = runBar('teacher', classes);
        assert.match(teacher, /<button[^>]*id="wsx-omr-table"[^>]*onclick="wsxOpenOmrTable\(\)"[^>]*>표로 한 번에 입력<\/button>/);
        assert.equal((teacher.match(/wsx-omr-table/g) || []).length, 1);
        assert.equal(runBar('admin', classes), teacher);
    }
    assert.match(runBar('teacher', two), /aria-label="반 전환"/, '반 전환 탭은 그대로');
});

test('표로 한 번에 입력: 작업 화면을 닫고 openOmrInput을 열며, 일괄 화면의 AP MATH 버튼은 그 반 작업 화면으로 돌아온다', () => {
    const open = sliceBetween(wsWorkspace, 'function wsxOpenOmrTable() {', 'window.wsxOpenOmrTable');
    assert.match(open, /closeModal\(true\)/);
    assert.match(open, /openOmrInput\(\)/);
    assert.match(open, /omrReturnClassId = classId/);
    const home = sliceBetween(qrOmr, 'function goOmrInputHome() {', 'window.openOmrInput = openOmrInput;');
    assert.match(home, /omrReturnClassId/);
    assert.match(home, /renderClass\(returnClassId\)[\s\S]*openExamWorkspace\(returnClassId\)/);
    assert.match(home, /goHome\(\)/, '돌아갈 반이 없으면 옛 동작(홈) 그대로');
    assert.match(wsCss, /\.wsx \.wsx-bar__omr \{[^}]*margin-left: auto/);
});

test('시험 결과 화면: 틀린 문항이 있는 제출 학생에만 "오답 클리닉" 단추가 있고, 누르면 그 학생·그 시험으로 클리닉을 연다', async () => {
    const { ctx, log } = makeApp();
    const opened = [];
    ctx.openClinicForStudentExam = (classId, studentId, exam) => { opened.push({ classId, studentId, exam: JSON.parse(JSON.stringify(exam)) }); return true; };
    await ctx.openExamWorkspace('c1');
    const html = lastHtml(log);
    // s1만 제출·오답 있음. 미제출(s2~s5)에는 단추가 없다.
    assert.equal((html.match(/data-wsx-clinic="/g) || []).length, 1);
    assert.match(html, /data-wsx-clinic="s1"[^>]*onclick="wsxOpenClinic\(&quot;s1&quot;\)"[^>]*>오답 클리닉<\/button>/);
    ctx.wsxOpenClinic('s1');
    assert.equal(opened.length, 1);
    assert.equal(opened[0].classId, 'c1');
    assert.equal(opened[0].studentId, 's1');
    assert.equal(opened[0].exam.sessionId, 'sess-1');
    assert.equal(opened[0].exam.assignmentId, 'a1');
    const batch = [];
    ctx.openClinicForClassExams = (classId, exams) => { batch.push({ classId, exams }); return true; };
    ctx.wsxOpenClassClinic();
    assert.equal(batch.length, 1);
    assert.equal(batch[0].classId, 'c1');
    assert.equal(batch[0].exams[0].sessionId, 'sess-1');
    assert.equal(batch[0].exams[0].assignmentId, 'a1');
    assert.equal(opened[0].exam.examTitle, '단원평가');
    assert.equal(opened[0].exam.examDate, '2026-10-30');
    assert.equal(opened[0].exam.questionCount, 20);
    // 클리닉 화면 함수가 없으면(옛 번들) 단추를 달지 않는다
    const bare = makeApp();
    await bare.ctx.openExamWorkspace('c1');
    assert.doesNotMatch(lastHtml(bare.log), /data-wsx-clinic/);
});

test('시험 결과 화면: 입력한 내용이 저장되지 않았으면 클리닉으로 가기 전에 한 번 묻는다', async () => {
    const { ctx, log } = makeApp();
    const opened = [];
    ctx.openClinicForStudentExam = (...args) => { opened.push(args); return true; };
    await ctx.openExamWorkspace('c1');
    await ctx.wsxOpenPanel('s2');
    ctx.wsxToggleQ({ checked: true, value: '4' });
    ctx.confirmAnswer = false;
    ctx.wsxOpenClinic('s1');
    assert.equal(opened.length, 0, '취소하면 가지 않는다');
    assert.equal(log.confirms.length, 1);
    ctx.confirmAnswer = true;
    ctx.wsxOpenClinic('s1');
    assert.equal(opened.length, 1);
});


test('서로 다른 배정과 ID 없는 모호한 옛 기록을 합치지 않는다', () => {
    const { ctx } = makeApp();
    const base = { class_id: 'c1', exam_title: '동일 시험', exam_date: '2026-10-30', archive_file: 'same.js', question_count: 20 };
    const a = { ...base, id: 'A' }, b = { ...base, id: 'B' };
    const sessions = [
        { ...base, id: 'SA', student_id: 's1', assignment_id: 'A', score: 90 },
        { ...base, id: 'SB', student_id: 's2', assignment_id: 'B', score: 80 },
        { ...base, id: 'OLD', student_id: 's3', score: 70 },
        { ...base, id: 'UNKNOWN', student_id: 's4', assignment_id: 'missing', score: 60 },
    ];
    for (const assignments of [[a, b], [b, a]]) {
        const source = ctx.wsExamBuildSource('c1', { sessions, assignments, wrong_answers: [], exclusions: [] });
        const exams = ctx.wsExamBuildExams(source);
        for (const [id, sid] of [['A','SA'], ['B','SB']]) {
            const item = exams.find(x => x.assignment?.id === id);
            assert.ok(item); assert.deepEqual(Array.from(item.sessions, x => x.id), [sid]);
            assert.deepEqual(Array.from(ctx.wsExamBuildDetail(source, item).sessions, x => x.id), [sid]);
        }
        assert.ok(exams.some(x => !x.assignment && x.sessions.some(y => y.id === 'OLD')));
        const unknown = exams.find(x => !x.assignment && x.sessions.some(y => y.id === 'UNKNOWN'));
        assert.ok(unknown);
        assert.deepEqual(Array.from(ctx.wsExamBuildDetail(source, unknown).sessions, x => x.id), ['UNKNOWN']);
    }
    const single = ctx.wsExamBuildSource('c1', { sessions: [sessions[2]], assignments: [a] });
    const only = ctx.wsExamBuildExams(single).find(x => x.assignment?.id === 'A');
    assert.deepEqual(Array.from(only.sessions, x => x.id), ['OLD']);
});


test('같은 시험을 다시 출제해도 OMR이 요청한 배정 ID에만 저장된다', async () => {
    const { ctx, log } = makeApp();
    const get = ctx.api.get;
    ctx.api.get = async url => {
        const result = await get(url);
        if (!url.startsWith('exam-sessions/by-class') || !result.assignments?.length) return result;
        return { ...result, assignments: result.assignments.concat({ ...result.assignments[0], id: 'a2' }) };
    };
    const day = '2026-10-30';
    await ctx.openOMR('s2', '단원평가', 20, 'c1', '', '', 'examDetail', day, 'a2');
    assert.equal(ctx.wsxDetail().matchedAssignment.id, 'a2');
    assert.equal(wsx(ctx).panel.assignmentId, 'a2');
    assert.equal(ctx.wsxFindExam({ date: day, title: '단원평가' }), null, '배정이 둘이면 제목으로 고르지 않는다');
    await ctx.wsxSavePanel(false);
    assert.equal(log.patch[0].payload.assignment_id, 'a2');
    const modalCount = log.modals.length;
    await ctx.openOMR('s1', '단원평가', 20, 'c1', 'sess-1', '', 'examDetail', day, 'a2');
    assert.equal(log.modals.length, modalCount, '배정이 맞지 않으면 옛 모달도 열지 않는다');
    assert.match(log.toasts.at(-1)[0], /일치하지 않습니다/);
});


test('다른 배정을 고른 뒤에는 이전 배정의 느린 OMR 응답이 입력 칸을 열지 않는다', async () => {
    const { ctx } = makeApp();
    const get = ctx.api.get;
    ctx.api.get = async url => {
        const result = await get(url);
        if (!url.startsWith('exam-sessions/by-class') || !result.assignments?.length) return result;
        return { ...result, assignments: result.assignments.concat({ ...result.assignments[0], id: 'a2' }) };
    };
    await ctx.openExamWorkspace('c1', { select: { assignmentId: 'a1' } });
    const resolve = ctx.resolveOmrContext;
    let release;
    ctx.resolveOmrContext = (...args) => new Promise(resolveQueued => {
        release = () => resolveQueued(resolve(...args));
    });
    const opening = ctx.wsxOpenPanel('s2');
    const second = ctx.wsxView().findIndex(exam => exam.assignment?.id === 'a2');
    await ctx.wsxSelectExam(second);
    release();
    await opening;
    assert.equal(ctx.wsxDetail().matchedAssignment.id, 'a2');
    assert.equal(wsx(ctx).panel, null);
});


test('배정 수신자 미확인 시 제출 수와 현재 반 입력 후보를 구별한다', async () => {
    const { ctx, log } = makeApp();
    await ctx.openExamWorkspace('c1');
    const html = lastHtml(log);
    assert.match(html, /확인된 제출 1명/);
    assert.match(html, /출제 당시 대상 미확인/);
    assert.match(html, /현재 반의 제출 기록 없는 학생은 입력 후보/);
    assert.match(html, /제출 기록 없음/);
    assert.match(html, /입력 후보/);
    assert.doesNotMatch(html, /제출 1\/5명|\(20%\)|>미제출</);
    await ctx.wsxOpenPanel('s2');
    await ctx.wsxSavePanel(false);
    assert.equal(log.patch[0].payload.assignment_id, 'a1');
});


test('배정 ID 없는 옛 시험은 기존 반 기준 표시를 유지한다', async () => {
    const { ctx, log } = makeApp();
    await ctx.openExamWorkspace('c1');
    vm.runInContext("wsx.source.assignments=[]; wsx.source.sessions[0].assignment_id=''; wsx.exams=wsExamBuildExams(wsx.source); wsx.selKey=wsx.exams[0].key; wsxPaint()", ctx);
    const html = lastHtml(log);
    assert.match(html, /제출 1\/5명/);
    assert.match(html, /미제출/);
    assert.doesNotMatch(html, /출제 당시 대상 미확인/);
});

test('OMR locates the exact ambiguous legacy session and never creates an unrelated draft', async () => {
  const {ctx,log}=makeApp(), base={class_id:'c1',exam_title:'같은 시험',exam_date:'2026-10-30',archive_file:'same.js',question_count:20};
  const old={...base,id:'OLD',student_id:'s1',score:90}, assignments=[{...base,id:'A'},{...base,id:'B'}];
  ctx.state.db.exam_sessions=[old];const get=ctx.api.get;
  ctx.api.get=async url=>url.startsWith('exam-sessions/by-class')?{success:true,sessions:[old],assignments,wrong_answers:[],exclusions:[],blueprints:[]}:get(url);
  await ctx.openExamWorkspaceForOmr('s1','같은 시험',20,'c1','OLD','same.js','examDetail','2026-10-30','');
  assert.equal(wsx(ctx).newForm,null);assert.equal(wsx(ctx).panel.sessionId,'OLD');
  await ctx.wsxSavePanel(false);assert.equal(log.patch.at(-1).payload.session_id,'OLD');assert.ok(!log.patch.at(-1).payload.assignment_id);
  const before=log.patch.length;
  await ctx.openExamWorkspaceForOmr('s1','같은 시험',20,'c1','OLD','same.js','examDetail','2026-10-30','A');
  assert.equal(wsx(ctx).panel,null);assert.equal(wsx(ctx).newForm,null);assert.match(log.toasts.at(-1)[0],/찾지 못했|일치하지/);assert.equal(log.patch.length,before);
  await ctx.openExamWorkspaceForOmr('s1','같은 시험',20,'c1','MISSING','same.js','examDetail','2026-10-30','');
  assert.equal(wsx(ctx).panel,null);assert.equal(wsx(ctx).newForm,null);assert.match(log.toasts.at(-1)[0],/찾지 못했|일치하지/);
});

test('same-day legacy records with different question counts remain separate in list and detail', () => {
  const {ctx}=makeApp(),base={class_id:'c1',exam_title:'시험',exam_date:'2026-10-30',archive_file:'same.js',student_id:'s1'};
  const rows=[{...base,id:'OLD10',question_count:10},{...base,id:'OLD20',question_count:20}];
  const source=ctx.wsExamBuildSource('c1',{sessions:rows,assignments:[],wrong_answers:[],exclusions:[]});const exams=ctx.wsExamBuildExams(source);
  assert.equal(exams.length,2);
  for(const [count,id] of [[10,'OLD10'],[20,'OLD20']]){const exam=exams.find(e=>e.qCount===count);assert.ok(exam);assert.deepEqual(Array.from(exam.sessions,s=>s.id),[id]);assert.deepEqual(Array.from(ctx.wsExamBuildDetail(source,exam).sessions,s=>s.id),[id]);}
});

test('legacy session with one unambiguous assignment remains editable under that assignment', async () => {
  const {ctx,log}=makeApp(),base={class_id:'c1',exam_title:'시험',exam_date:'2026-10-30',archive_file:'same.js',question_count:20};
  const old={...base,id:'OLD',student_id:'s1',score:80},only={...base,id:'A'};ctx.state.db.exam_sessions=[old];const get=ctx.api.get;
  ctx.api.get=async url=>url.startsWith('exam-sessions/by-class')?{success:true,sessions:[old],assignments:[only],wrong_answers:[],exclusions:[],blueprints:[]}:get(url);
  await ctx.openExamWorkspaceForOmr('s1','시험',20,'c1','OLD','same.js','examDetail','2026-10-30','A');
  assert.equal(wsx(ctx).newForm,null);assert.equal(wsx(ctx).panel.sessionId,'OLD');
  await ctx.wsxSavePanel(false);assert.equal(log.patch.at(-1).payload.session_id,'OLD');
});

test('반별 시험 결과: 기존 자습과 독립적으로 오답 학습을 조회하고 수동 클리닉과 함께 표시한다', async () => {
    const { ctx, log } = makeApp();
    ctx.WsSelfStudy = require('../apmath/js/ws-self-study.js');
    ctx.openClinicForStudentExam = () => { throw new Error('조회만으로 클리닉 실행 금지'); };
    const get = ctx.api.get;
    ctx.api.get = async url => {
        const res = await get(url);
        if (url.endsWith('&assignment=a1')) return { ...res, self_study_available: false, review_available: true,
            review: [{ assignment_id: 'a1', student_id: 's1', session_id: 'sess-1', original_no: 3, original_attempts: 1,
                original_correct: 1, practice_attempts: 2, direct_attempts: 2, direct_correct: 1, practice_correct: 1, wrong_count: 1 }] };
        if (url === 'exam-sessions/by-class?class=c1') {
            res.assignments[0].self_study_students = 0;
            res.assignments[0].review_students = 1;
        }
        return res;
    };
    await ctx.openExamWorkspace('c1');
    await new Promise(resolve => setImmediate(resolve));
    const html = lastHtml(log);
    assert.equal(log.get.filter(url => url.endsWith('&assignment=a1')).length, 1);
    assert.match(html, /오답 학습 1명/);
    assert.match(html, /data-review-class/);
    assert.match(html, /data-review-row/);
    assert.match(html, /미학습 9번 · 원본 재해결 3번 · 유사문항 2회 중 1회 정답/);
    assert.match(html, /오답 클리닉/);
    assert.doesNotMatch(html, /자습 기록 없음/);
    assert.equal(log.patch.length + log.post.length + log.delete.length, 0);
    assert.equal(ctx.state.db.exam_sessions[0].score, 90);
});
