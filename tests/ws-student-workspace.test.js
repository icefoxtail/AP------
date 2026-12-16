// M4 반 관리 · M6 학생 상세 작업 화면 — 결함 조건 검사.
// 정확한 개수가 아니라 결함(저장 뒤 전체 재조회, 모달 연쇄, 라벨 없는 입력, payload 변경, dirty 확인 누락)이 없는지 본다.
// 화면 동작은 tests/ws-student-browser.cjs(실제 Chrome)가 본다.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const management = read('apmath/js/management.js');
const wsClass = read('apmath/js/ws-student-class.js');
const index = read('apmath/index.html');
const slice = (src, begin, end) => {
    const i = src.indexOf(begin), j = end ? src.indexOf(end, i + begin.length) : src.length;
    assert.ok(i >= 0 && j > i, 'function boundary: ' + begin);
    return src.slice(i, j);
};
const stripComments = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

test('ws-student files are loaded after student-edit.js, css after the shared modal css', () => {
    assert.ok(index.indexOf('js/student-edit.js') < index.indexOf('js/ws-student-class.js'));
    assert.ok(index.indexOf('apms-unified-modal.css') < index.indexOf('css/ws-student.css'));
});

test('M4 class workspace: no modal stacking and one modal shell', () => {
    const code = stripComments(wsClass);
    assert.doesNotMatch(code, /showModalStep|replaceModalStep/);
    assert.equal((code.match(/\bshowModal\(/g) || []).length, 1, 'only the workspace shell opens a modal');
    // 반 관리 안에서 모달을 다시 여는 호출이 없다(저장 뒤 목록 모달 재오픈 금지)
    assert.doesNotMatch(code, /openClassManageModal\(/);
});

test('M4 class save paths do not reload everything or reopen the list modal', () => {
    for (const [begin, end] of [
        ['async function handleEditClass(', 'async function toggleClassActive('],
        ['async function toggleClassActive(', 'async function handleDeleteClass('],
        ['async function handleDeleteClass(', 'function getBillingAccountingFoundationState(']
    ]) {
        const body = stripComments(slice(management, begin, end));
        assert.doesNotMatch(body, /loadData\(/, begin + ' must not call loadData');
        assert.doesNotMatch(body, /openClassManageModal\(/, begin + ' must not reopen the list modal');
        assert.match(body, /classMutationInFlight/, begin + ' guards double submit');
    }
    // 추가는 서버가 돌려주는 행이 없을 때만 전체 조회로 되돌아간다.
    const add = stripComments(slice(management, 'async function handleAddClass(', 'async function handleEditClass('));
    assert.match(add, /if \(row\) \{ wsClassAfterMutation\('add', row\); return; \}\s*await loadData\(\);/);
    assert.equal((add.match(/loadData\(/g) || []).length, 1);
    assert.match(add, /classMutationInFlight/);
});

test('M4 class payload fields and API paths are unchanged', () => {
    assert.match(management, /const payload = \{ name, grade, subject, teacher_name, schedule_days, is_active: 1, time_label \};/);
    assert.match(management, /const payload = \{ name, grade, subject, teacher_name, schedule_days, time_label \};/);
    assert.match(management, /const payload = \{ name: c\.name, grade: c\.grade, subject: c\.subject, teacher_name: c\.teacher_name, schedule_days: c\.schedule_days, is_active: status, time_label: c\.time_label \|\| '' \};/);
    assert.match(management, /api\.post\('classes', payload\)/);
    assert.match(management, /api\.patch\(`classes\/\$\{cid\}`, payload\)/);
    assert.match(management, /api\.delete\('classes', classId\)/);
});

test('M4 class form: every input has a label and mobile touch targets are sized in css', () => {
    const form = slice(wsClass, 'function wsClassFormHtml(', 'function wsClassFormValues(');
    const ids = [...form.matchAll(/<(?:input|select)\s+id="([^"]+)"/g)].map(m => m[1]);
    assert.ok(ids.length >= 6);
    for (const id of ids) assert.ok(form.includes(`for="${id}"`), 'label for ' + id);
    const css = read('apmath/css/ws-student.css');
    assert.match(css, /\.ws-class__days \.apms-unified-day \{[^}]*min-height: 44px/);
    assert.doesNotMatch(css, /font-size:\s*(?:[0-9]|10|11)(?:\.\d+)?px/, 'no text under 12px in ws-student.css');
});

test('M4 class workspace has dirty confirmation and a single cancel (header only)', () => {
    assert.match(wsClass, /setModalDirtyChecker\(wsClassIsDirty\)/);
    assert.match(wsClass, /function wsClassConfirmLeave\(\)[\s\S]*window\.confirm/);
    assert.match(wsClass, /wsClassSelect\(cid\)[\s\S]*wsClassConfirmLeave\(\)/);
    const actions = slice(wsClass, 'function wsClassActionsHtml(', 'function wsClassRenderDetail(');
    assert.doesNotMatch(actions, />\s*취소\s*</, 'the bottom action row has no second 취소 next to the header one');
});

test('M4 wsClassApplyRow mirrors server visibility (teacher cannot see classes of other teachers) and timetable list', () => {
    const ctx = {
        console, window: {},
        state: { auth: { role: 'teacher' }, ui: { userName: '김선생' }, db: { classes: [{ id: 'c1', name: 'A', teacher_name: '김선생', is_active: 1 }], timetable_classes: [{ id: 'c1', name: 'A', is_active: 1 }] } },
        isClassVisibleForCurrentTeacher: c => String(c.teacher_name || '') === '김선생'
    };
    vm.createContext(ctx);
    vm.runInContext(slice(wsClass, 'function wsClassFind(', 'function wsClassRoot(') + slice(wsClass, 'function wsClassSyncTimetableClass(', '// 저장 성공 뒤 이 화면을'), ctx);
    assert.equal(ctx.wsClassApplyRow({ id: 'c2', name: 'B', teacher_name: '박선생', is_active: 1 }), false);
    assert.equal(ctx.state.db.classes.length, 1, 'class of another teacher is not listed');
    assert.equal(ctx.wsClassApplyRow({ id: 'c3', name: 'C', teacher_name: '김선생', is_active: 1 }), true);
    assert.equal(ctx.state.db.classes.length, 2);
    assert.equal(ctx.state.db.timetable_classes.length, 2);
    assert.equal(ctx.wsClassApplyRow({ id: 'c3', is_active: 0 }), true);
    assert.equal(ctx.state.db.classes.find(c => c.id === 'c3').name, 'C', 'partial row keeps existing fields');
    assert.equal(ctx.state.db.timetable_classes.length, 1, 'hidden class leaves the timetable list');
});

test('class list filters keep hidden and active rows separate and deletion requires hiding', () => {
    const ctx = {
        state: { db: { classes: [
            { id: 'active', name: '정규반', is_active: 1 },
            { id: 'hidden', name: '숨긴 임시반', is_active: 0 },
            { id: 'legacy', name: '기존반', is_active: null }
        ] } },
        sortClassesForManagement: rows => rows,
        wsClassFormHtml: () => ''
    };
    vm.createContext(ctx);
    vm.runInContext(
        slice(wsClass, 'var wsClass =', 'function wsClassRoot(')
        + slice(wsClass, 'function wsClassRowHtml(', 'function wsClassFormHtml(')
        + slice(wsClass, 'function wsClassDetailHtml(', 'function wsClassActionsHtml('),
        ctx
    );
    assert.match(ctx.wsClassListHtml(), /정규반/);
    assert.match(ctx.wsClassListHtml(), /기존반/);
    assert.doesNotMatch(ctx.wsClassListHtml(), /숨긴 임시반/);
    ctx.wsClass.hiddenOnly = true;
    assert.match(ctx.wsClassListHtml(), /숨긴 임시반/);
    assert.doesNotMatch(ctx.wsClassListHtml(), /정규반|기존반/);
    ctx.wsClass.mode = 'edit';
    ctx.wsClass.selectedId = 'hidden';
    assert.match(ctx.wsClassDetailHtml(), />반 삭제<\/button>/);
    ctx.wsClass.hiddenOnly = false;
    ctx.wsClass.selectedId = 'active';
    assert.doesNotMatch(ctx.wsClassDetailHtml(), />반 삭제<\/button>/);
});

test('permanent class deletion asks for confirmation and cancelling sends no write', async () => {
    const prompts = [];
    const ctx = {
        classMutationInFlight: false,
        wsClassFind: () => ({ name: '임시반', is_active: 0 }),
        wsClassIsHidden: row => row.is_active === 0,
        confirm: message => { prompts.push(message); return false; },
        api: { post: () => assert.fail('cancelling must not send a request') }
    };
    vm.createContext(ctx);
    vm.runInContext(slice(management, 'async function handleDeleteClass(', 'function getBillingAccountingFoundationState('), ctx);
    await ctx.handleDeleteClass('hidden', true);
    assert.equal(prompts.length, 1);
    assert.match(prompts[0], /임시반.*정말로 삭제하시겠습니까\?/);
});

test('M4 re-enrollment opens inline in the withdrawal report instead of replacing the modal, same save and payload', () => {
    const restore = stripComments(read('apmath/js/ws-student-restore.js'));
    assert.doesNotMatch(restore, /showModal\(|showModalStep\(|closeModal\(/, 'inline form never swaps or closes the modal');
    for (const id of ['restore-class', 'restore-date']) {
        assert.ok(restore.includes(`id="${id}"`) && restore.includes(`for="${id}"`), id + ' has a label');
    }
    assert.match(restore, /data-student-reenrollment=/);
    assert.match(restore, /handleRestore\.confirm\(/);
    const edit = read('apmath/js/student-edit.js');
    assert.match(slice(edit, 'async function handleRestore(sid)', 'handleRestore.confirm = async'), /wsRestoreIsReportOpen\(\) && wsRestoreToggleInline\(sid\)/);
    // 저장 payload·API는 그대로
    assert.match(edit, /api\.patch\(`students\/\$\{sid\}\/restore`, \{\s*class_id: classId,\s*reenrollment_date: reenrollmentDate\s*\}\)/);
    // 목록 안 폼의 저장 성공은 모달을 닫았다 여는 대신 같은 목록을 다시 그린다
    assert.match(slice(edit, 'handleRestore.confirm = async', 'function sortClassesForStudentModal('), /if \(inlineSave && typeof wsRestoreAfterSave === 'function'\)/);
    assert.match(index, /js\/ws-student-restore\.js/);
});

// ------------------------------------------------------------ M6 학생 상세 · 상담 탭
const student = read('apmath/js/student.js');
const consult = read('apmath/js/ws-student-consult.js');

test('M6 consultation tab: inline form never opens a modal or closes the detail', () => {
    const code = stripComments(consult);
    assert.doesNotMatch(code, /showModal\(|showModalStep\(|replaceModalStep\(|closeModal\(/, 'no modal calls in the inline consultation module');
    // 열기 함수는 학생 상세가 열려 있으면 인라인으로 가고, 아니면(반 화면에서 직접 호출) 옛 단일 모달 폼으로 간다
    assert.match(slice(student, 'function openAddConsultationModal(sid)', 'const _consultSaveInFlight'), /wsConsultOpenInline\('add', sid\)\) return;[\s\S]*showStudentDetailSubModalStep\('consultation-add'/);
    assert.match(slice(student, 'function openEditConsultation(cid, sid)', 'async function handleEditConsultation('), /wsConsultOpenInline\('edit', sid, cid\)\) return;/);
});

test('M6 consultation save paths: inline success does not close the detail or refetch; payloads and dedupe unchanged', () => {
    const save = slice(student, 'async function handleSaveConsultation(sid)', 'async function generateConsultationAiSummary(');
    assert.match(save, /api\.post\('consultations', \{ studentId: sid, date, type, content, nextAction, clientRequestId \}\)/);
    assert.match(save, /_consultSaveInFlight\.has\(guardKey\)/);
    assert.match(save, /clientRequestId = \(typeof crypto/);
    const inlineBranch = slice(save, 'if (inline) {', 'closeModal(true);');
    assert.doesNotMatch(inlineBranch, /closeModal|ensureStudentConsultationsLoaded|renderStudentDetailTab\(/);
    assert.match(inlineBranch, /wsConsultAfterSave\(sid, 'add'/);
    const edit = slice(student, 'async function handleEditConsultation(cid, sid)', 'async function handleDeleteConsultation(');
    assert.match(edit, /api\.patch\(`consultations\/\$\{cid\}`, \{ date, type, content, nextAction \}\)/);
    assert.match(edit, /_consultSaveInFlight\.has\(cid\)/);
    assert.doesNotMatch(slice(edit, 'if (inline) {', 'closeModal(true);'), /closeModal|ensureStudentConsultationsLoaded/);
    const del = slice(student, 'async function handleDeleteConsultation(', 'async function handleDeleteSession(');
    assert.match(del, /api\.delete\('consultations', encodeURIComponent\(cid\), \{ onlineOnly: true \}\)/);
    assert.match(del, /wsConsultRemoveRow\(sid, cid\);\s*\} else \{\s*await ensureStudentConsultationsLoaded/, 'delete updates local state; refetch only as fallback');
});

test('M6 consultation inline form: every field labelled, AI panel and hooks present', () => {
    const form = slice(consult, 'function wsConsultFormHtml(', 'function wsConsultRefreshHost(');
    const ids = [...form.matchAll(/<(?:input|select|textarea)[^>]*\sid="([^"]+)"/g)].map(m => m[1]);
    assert.ok(ids.length >= 5);
    for (const id of ids) assert.ok(form.includes(`for="${id}"`), 'label for ' + id);
    assert.match(form, /consultation-ai-panel-wrap/);
    assert.match(student, /wsConsultFormHtml\(key\)/);
    assert.match(student, /wsConsultThreadHtml\(key\)/);
    assert.match(slice(student, 'function renderStudentDetailTab(', 'function renderStudentDetailTabInPlace('), /wsConsultGuardLeave/);
    assert.match(index, /js\/ws-student-consult\.js/);
});

test('M6 consultation edit/delete controls are real buttons (touch target), not clickable text', () => {
    for (const fn of ['renderStudentPinnedConsultationPreviewHtml', 'apStudentConsultationCardHtml']) {
        const body = slice(student, 'function ' + fn + '(', '\nfunction ');
        assert.match(body, /<button type="button" class="ws-link-btn" onclick="openEditConsultation/);
        assert.doesNotMatch(body, /<span[^>]*onclick="(?:openEditConsultation|handleDeleteConsultation)/);
    }
    assert.match(read('apmath/css/ws-student.css'), /\.ws-link-btn \{[^}]*min-height: 44px/);
});

// ------------------------------------------------------------ M6 학생 상세 · 이력
test('M6 history: status/transfer history are inline details, not modal steps', () => {
    const history = read('apmath/js/ws-student-history.js');
    assert.doesNotMatch(stripComments(history), /showModal\(|showModalStep\(|replaceModalStep\(|closeModal\(/);
    const section = slice(student, 'function renderStudentOperationHistorySection(', 'function openStudentPortalPreview(');
    assert.doesNotMatch(section, /openStudentStatusHistoryModal|openStudentClassTransferHistoryModal/, 'section no longer opens history modals');
    assert.match(section, /wsHistoryHtml\(sid\)/);
    // 옛 열기 함수는 이력 구역이 화면에 있으면 그 자리를 펼치고, 없을 때만 옛 모달로 간다(얇은 래퍼 규칙)
    assert.match(slice(student, 'async function openStudentStatusHistoryModal(', 'async function openStudentClassTransferHistoryModal('), /wsHistoryOpenInline\('status', sid\)\) return;/);
    assert.match(slice(student, 'async function openStudentClassTransferHistoryModal(', 'function resetConsultationAiUiState('), /wsHistoryOpenInline\('transfer', sid\)\) return;/);
    assert.match(index, /js\/ws-student-history\.js/);
    assert.match(read('apmath/css/ws-student.css'), /\.ws-history > summary \{[^}]*min-height: 44px/);
});

// ------------------------------------------------------------ M6 학생 상세 껍데기 (W 단열)
test('M6 student detail shell is a W single-column modal with one cancel and a working header', () => {
    const shell = slice(student, 'function renderStudentDetailShell(', 'function renderStudentDetailTab(');
    assert.match(shell, /apms-modal apms-modal--workspace-single ws-student-detail/);
    assert.match(shell, /apms-workspace apms-workspace--single/);
    assert.match(shell, /apms-workspace__detail ws-student-detail__body/);
    // 저장은 옛 방식(헤더 행동 → 공통 부품이 하단 줄로 옮김) 그대로, 같은 이름의 하단 취소만 지운다
    assert.match(shell, /showModal\(modalTitle, shellHtml, showSaveBtn \? '저장' : null, showSaveBtn \? \(\) => handleEditStudent\(sid\) : null\);/);
    assert.match(shell, /apms-modal__actions\[data-modal-action-proxy\] \.apms-unified-quiet'\)\?\.remove\(\)/);
    assert.match(shell, /cancelBtn\.onclick = mode === 'edit'/);
    // 머리줄(<header>)이 `body.ap-modal-open header { pointer-events: none }`에 잡혀 [수정]이 눌리지 않던 문제
    const css = read('apmath/css/ws-student.css');
    assert.match(css, /body\.ap-modal-open \.ap-student-detail-shell > \.ap-student-profile-head \{[^}]*pointer-events: auto/);
    // N2(2026-11-02): 전역 규칙을 앱 맨 위 헤더(`body > header`)로 좁혔다. 모달 안 <header>는 더 이상 잡히지 않으므로 위 우회는 남겨도 무해하다.
    const indexHtml = read('apmath/index.html');
    assert.match(indexHtml, /body\.ap-modal-open > header,[\s\S]*?pointer-events: none;/);
    assert.doesNotMatch(indexHtml, /body\.ap-modal-open header[,\s{]/, 'the global rule must not match <header> elements inside the modal');
});

// ------------------------------------------------------------ 반 이름 표기 규칙 (사용자 지시 2026-11-02)
test('class label: grade is not repeated in the name, teacher only when same name collides with another teacher', () => {
    const ctx = { window: {} };
    vm.createContext(ctx);
    vm.runInContext(slice(wsClass, 'function wsClassLabel(', 'function wsClassFind('), ctx);
    const A = { id: 'a', name: '중3A', grade: '중3', teacher_name: '김선생' };
    const B = { id: 'b', name: '중3A', grade: '중3', teacher_name: '박선생' };
    const C = { id: 'c', name: '심화반', grade: '고1', teacher_name: '김선생' };
    assert.equal(ctx.wsClassLabel(A, [A, C]).text, '중3A', 'no "중3 중3A"');
    assert.equal(ctx.wsClassLabel(C, [A, C]).text, '고1 심화반', 'grade added when the name lacks it');
    assert.equal(ctx.wsClassLabel(A, [A, C]).teacher, '');
    assert.equal(ctx.wsClassLabel(A, [A, B]).teacher, '김선생', 'same name, different teacher -> teacher shown');
    assert.equal(ctx.wsClassLabel(B, [A, B]).teacher, '박선생');
    // 공통 함수가 있으면 그것을 먼저 쓴다
    ctx.window.apmsClassLabel = () => ({ text: 'X', teacher: 'Y' });
    assert.deepEqual(ctx.wsClassLabel(A, [A]), { text: 'X', teacher: 'Y' });
    assert.doesNotMatch(wsClass, /ws-chip">\$\{wsClassEsc\(c\.grade/, 'grade chip next to the name was removed');
});

// ------------------------------------------------------------ 검수 지적 반영
test('review fixes: no window.X assignment look-alikes, save for another student keeps the current form, history open state is per student', () => {
    // 전역 표면 테스트 정규식(window.X =)이 비교(===)를 할당으로 세지 않도록 대괄호 표기를 쓴다
    for (const src of [student, wsClass, consult, read('apmath/js/ws-student-history.js'), read('apmath/js/ws-student-restore.js')]) {
        assert.doesNotMatch(stripComments(src), /window\.apmsClassLabel/);
    }
    assert.match(consult, /if \(wsConsult\.sid === key\) wsConsultReset\(\);/);
    const ctx = { window: {}, state: { db: { consultations: [] }, ui: {} }, getStudentDetailLazyState: () => ({ loadedAt: '' }),
        getStudentStatusHistoryRows: () => [], getStudentClassTransferHistoryRows: () => [],
        renderStudentStatusHistoryModalHtml: () => '', renderStudentClassTransferHistoryModalHtml: () => '', apmsStudentDetailEsc: v => String(v), apmsStudentJsString: v => JSON.stringify(v),
        document: { getElementById: () => null }, ensureStudentDetailLazyData: () => Promise.resolve() };
    vm.createContext(ctx);
    vm.runInContext(read('apmath/js/ws-student-history.js'), ctx);
    ctx.wsHistoryToggle('s1', 'status', true);
    assert.match(ctx.wsHistoryHtml('s1'), /data-ws-history="status" open/);
    assert.doesNotMatch(ctx.wsHistoryHtml('s2'), / open /, 'another student opens collapsed');
});

test('학생 상세: 늦은 복습 응답은 해당 응시의 자습 줄만 채우고, 다른 학생과 수동 클리닉 선택은 건드리지 않는다', async () => {
    const line = { innerHTML: '', getAttribute: key => key === 'data-ss-session' ? 'session-1' : 'a1' };
    const calls = [];
    const session = { id: 'session-1', assignment_id: 'a1', student_id: 's1', score: 80 };
    const ctx = {
        WsSelfStudy: require('../apmath/js/ws-self-study.js'),
        document: { querySelectorAll: selector => {
            assert.equal(selector, '[data-ss-assignment]', '수동 클리닉 체크박스는 다시 그리거나 변경하지 않는다');
            return [line];
        } },
        state: { ui: { currentStudentDetailId: 's1' }, db: {
            exam_sessions: [session], wrong_answers: [{ session_id: 'session-1', question_id: '9' }, { session_id: 'session-1', question_id: '3' }]
        } },
        api: { get: async url => {
            calls.push(url);
            return { success: true, self_study_available: true, self_study: [{ assignment_id: 'a1', kind: 'wrong', correct: 1, wrong: 0 }],
                review_available: true, review: [{ assignment_id: 'a1', student_id: 's1', session_id: 'session-1',
                    original_no: 3, original_attempts: 1, original_correct: 1 }] };
        } },
        apmsStudentDetailEsc: value => String(value)
    };
    vm.createContext(ctx);
    vm.runInContext([
        slice(student, 'function ensureStudentDetailLazyUiState()', 'function getStudentDetailLazyRows('),
        slice(student, 'async function ensureStudentDetailLazyData(', 'function mergeStudentRows('),
        slice(student, 'function studentSelfStudyLineHtml(', 'function openStudentReportOutputFromDetail('),
        slice(student, 'function getStudentWrongRowsForSession(', 'function readStudentExamClinicPicks(')
    ].join('\n'), ctx);
    await ctx.ensureStudentDetailLazyData('s1', { refresh: false });
    assert.deepEqual(calls, ['students/s1/detail-data']);
    assert.match(line.innerHTML, /data-review-student/);
    assert.match(line.innerHTML, /미학습 9번 · 원본 재해결 3번/);
    assert.match(line.innerHTML, /오답 다시 풀기 1문항 중 1개 맞음/);
    assert.equal(session.score, 80);
    ctx.state.ui.currentStudentDetailId = 's2';
    line.innerHTML = '다른 학생 화면';
    ctx.paintStudentSelfStudyLines('s1');
    assert.equal(line.innerHTML, '다른 학생 화면');
    assert.equal(ctx.studentSelfStudyLineHtml('s1', 'other', session, [{ question_id: 3 }]), '');
});
