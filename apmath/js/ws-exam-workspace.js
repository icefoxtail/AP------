/**
 * AP Math OS [js/ws-exam-workspace.js]
 * 원내평가·OMR 통합 작업 화면 (W 등급: .apms-modal--workspace). 2026-11-02 사용자 결정.
 *
 *   왼쪽: 시험 목록 (+ 새 시험)         오른쪽: 선택한 시험의 학생 표
 *   학생 줄의 [입력]/[수정]을 누르면 그 줄 바로 아래에 OMR 칸이 펼쳐지고, 저장하면 같은 표의 다음 미제출 학생으로 넘어간다.
 *
 * 원칙(apmath/DESIGN.md "통합 작업 화면 패턴"):
 *   - 모달을 갈아 끼우지 않는다. 시험 고르기·학생 입력·삭제는 모두 이 화면 안에서 끝난다.
 *   - 저장하면 응답으로 화면 자료를 고친다. 전체 initial-data를 다시 받지 않고 반 화면으로 나가지 않는다.
 *   - 저장 payload는 qr-omr.js의 submitOmrResult 한 곳에서 만든다(옛 "성적 직접 입력" 모달과 같다).
 *   - 늦게 온 응답이 새 화면을 덮지 않는다(reqId).
 * 자료 계산은 ws-exam-data.js, 옛 열기 함수(openExamGradeView/openExamDetail/openGlobalExamGradeView/openOMR)는 이 화면을 여는 얇은 진입이다.
 */

let wsx = null;

function wsxEsc(value) {
    return apEscapeHtml(String(value ?? ''));
}

function wsxToday() {
    return new Date().toLocaleDateString('sv-SE');
}

function wsxHasDom() {
    return typeof document !== 'undefined' && !!document.getElementById;
}

/** 이 화면이 아직 열려 있고(다른 모달로 바뀌거나 닫히지 않았고) 같은 요청인가. */
function wsxStale(req) {
    if (!wsx || wsx.reqId !== req) return true;
    if (!wsxHasDom()) return false;
    if (typeof isModalOpen === 'function' && !isModalOpen()) return true;
    return !document.getElementById('wsx-root');
}

function wsxClasses() {
    const list = (state.db.classes || []).filter(c => Number(c.is_active) !== 0);
    if (wsx && wsx.classId && !list.some(c => String(c.id) === String(wsx.classId))) {
        const current = (state.db.classes || []).find(c => String(c.id) === String(wsx.classId));
        if (current) list.unshift(current);
    }
    return list;
}

function wsxView() {
    return wsx ? wsx.drafts.concat(wsx.exams) : [];
}

function wsxSelectedExam() {
    return wsxView().find(e => e.key === wsx.selKey) || null;
}

function wsxAssignmentId(exam) {
    return String(exam?.assignment?.id || exam?.unresolvedAssignmentId || '').trim();
}

async function wsxOpenFromArchive() {
    const params = new URLSearchParams(location.search);
    const classId = params.get('gradingClass');
    const assignmentId = params.get('gradingAssignment');
    if (!classId || !assignmentId) return false;
    if (!(state.db.classes || []).some(row => String(row.id) === classId)) return false;
    const studentId = params.get('gradingStudent') || '';
    await openExamWorkspace(classId, { select: { assignmentId } });
    if (studentId && wsxAssignmentId(wsxSelectedExam()) === assignmentId) await wsxGradeHistory(studentId);
    return true;
}

function wsxRosterUnconfirmed(exam) {
    const aid = wsxAssignmentId(exam);
    return Boolean(exam && !exam.isDraft && aid &&
        (wsx?.gradeStatus?.assignment?.id !== aid || !wsx.gradeStatus.students.length));
}

function wsxDetail() {
    const exam = wsxSelectedExam();
    if (!exam || !wsx.source) return null;
    const detail = wsExamBuildDetail(wsx.source, exam);
    const status = wsx.gradeStatus?.assignment?.id === wsxAssignmentId(exam) ? wsx.gradeStatus : null;
    if (!status) return detail;
    detail.gradeStatus = status;
    if (!status.students.length) return detail;
    const managed = Boolean(status.grading);
    const roster = new Map(status.students.filter(student => !student.excluded && (!managed || student.grading))
        .map(student => [String(student.student_id), student]));
    detail.rows = detail.rows.filter(row => roster.has(row.sid));
    detail.rows.forEach(row => {
        row.current = roster.get(row.sid).grading;
        if (row.current && row.current.state !== 'legacy_hold') row.pending = row.current.state !== 'submitted';
    });
    detail.total = detail.rows.length;
    detail.submittedCount = detail.rows.filter(row => !row.pending).length;
    detail.pendingCount = detail.total - detail.submittedCount;
    Object.assign(detail, wsExamScoreSummary(detail.rows.map(row => row.current || row.session).filter(Boolean)));
    return detail;
}

function wsxDirty() {
    return !!(wsx && (wsx.dirty || wsx.newTouched));
}

function wsxConfirmLeave() {
    if (!wsxDirty()) return true;
    return confirm('입력한 내용이 저장되지 않았습니다. 이동할까요?');
}

function wsxKeepScroll(fn) {
    if (!wsxHasDom()) return fn();
    const ids = ['wsx-root', 'wsx-list', 'wsx-detail'];
    const saved = ids.map(id => { const el = document.getElementById(id); return el ? el.scrollTop : 0; });
    const out = fn();
    // 읽기는 위에서 한꺼번에, 쓰기는 여기서 한꺼번에 한다. 맨 위(0)였던 칸은 내용을 바꿔도 맨 위 그대로라
    // 다시 쓰지 않는다(쓰면 화면 배치를 그 자리에서 다시 계산해야 해서 처음 열 때 느려진다).
    ids.forEach((id, i) => {
        if (!(saved[i] > 0)) return;
        const el = document.getElementById(id);
        if (el) el.scrollTop = saved[i];
    });
    return out;
}

function wsxSet(id, html) {
    if (!wsxHasDom()) return false;
    const el = document.getElementById(id);
    if (!el) return false;
    el.innerHTML = html;
    return true;
}

// ───────────── 화면 조각 ─────────────

function wsxBarHtml() {
    const classes = wsxClasses();
    let left = '';
    if (classes.length < 2) {
        const only = classes[0];
        left = only ? `<span class="apms-unified-context__name wsx-bar__name">${wsxEsc(only.name)}</span>` : '';
    } else {
        left = `<div class="wsx-tabs" role="group" aria-label="반 전환">${classes.map(c => {
            const active = String(c.id) === String(wsx.classId);
            return `<button type="button" class="wsx-tab${active ? ' is-active' : ''}" aria-pressed="${active}" onclick="wsxSwitchClass(${apJsArg(c.id)})">${wsxEsc(c.name)}</button>`;
        }).join('')}</div>`;
    }
    const omrTable = '<button type="button" class="btn apms-unified-quiet wsx-btn wsx-bar__omr" id="wsx-omr-table" onclick="wsxOpenOmrTable()">표로 한 번에 입력</button>';
    const supply = globalThis.SimilarSupply && wsx.classId && ['admin', 'teacher'].includes(state.auth?.role)
        ? '<button type="button" class="btn apms-unified-quiet wsx-btn" data-open-supply onclick="wsxOpenSupply()">유사 제작 우선순위</button>' : '';
    return left + supply + omrTable;
}

function wsxOpenSupply() {
    if (!wsx || !wsx.classId || !globalThis.SimilarSupply) return;
    const current = wsxClasses().find(c => String(c.id) === String(wsx.classId));
    if (current) globalThis.SimilarSupply.open(document.getElementById('wsx-root'), wsx.classId, current.name);
}

// 작업 화면을 닫고 일괄 OMR 입력 화면(openOmrInput)을 연다. 그 화면의 "AP MATH" 버튼은 이 반의 작업 화면으로 돌아온다(goOmrInputHome).
function wsxOpenOmrTable() {
    if (typeof openOmrInput !== 'function') { if (typeof toast === 'function') toast('OMR 일괄 입력 화면을 불러오지 못했습니다.', 'warn'); return; }
    if (!wsxConfirmLeave()) return;
    const classId = wsx ? String(wsx.classId || '') : '';
    if (typeof state !== 'undefined' && state.ui) {
        state.ui.omrReturnClassId = classId;
        if (typeof ensureOmrInputState === 'function') {
            const omr = ensureOmrInputState();
            const currentClass = state.db.classes.find(row => String(row.id) === classId);
            omr.classId = classId;
            omr.grade = currentClass ? omrClassGrade(currentClass) : '';
        }
    }
    if (typeof closeModal === 'function') closeModal(true);
    window.setTimeout(() => openOmrInput(), 280);
}
window.wsxOpenOmrTable = wsxOpenOmrTable;

function wsxListHtml() {
    const exams = wsxView();
    const selected = wsx.gradeStatus?.students.length ? wsxDetail() : null;
    const items = exams.map((exam, idx) => {
        const active = exam.key === wsx.selKey;
        const known = active && selected?.gradeStatus;
        const count = known ? selected.submittedCount : exam.count;
        const total = known ? selected.total : exam.targetCount;
        const pct = known ? (total ? Math.round(count * 100 / total) : 0) : exam.pct;
        const average = known ? selected.avg : exam.avg;
        const participation = exam.similar ? `유사 · 자습용 · 응시 ${count}명` : `제출 ${count}/${total}명 (${pct}%)`;
        const summary = wsxRosterUnconfirmed(exam)
            ? `${exam.similar ? '유사 · 자습용 · 확인된 응시' : '확인된 제출'} ${exam.count}명 · 출제 당시 대상 미확인`
            : participation;
        const meta = `${wsxEsc(exam.date)} · ${exam.qCount}문항 · ${exam.isDraft ? '새 시험' : summary}`;
        return `<button type="button" class="apms-workspace__item wsx-exam-item${active ? ' is-active' : ''}" aria-current="${active ? 'true' : 'false'}" onclick="wsxSelectExam(${idx})">
            <span class="wsx-exam-item__main">
                <span class="wsx-exam-item__title">${wsxEsc(exam.displayTitle)}</span>
                <span class="wsx-exam-item__meta">${meta}${wsxSelfStudyListBadge(exam)}
                    ${exam.assignment?.id ? `<span class="wsx-visibility-badge" data-visibility-badge="${wsxEsc(exam.assignment.id)}"${exam.assignment.student_hidden ? '' : ' hidden'}>숨김</span>` : ''}
                </span>
            </span>
            <span class="wsx-exam-item__avg" aria-label="평균 ${average === null ? '없음' : average + '점'}"><b>${average === null ? '-' : average}</b><span>평균</span></span>
        </button>`;
    }).join('');
    return `<div class="wsx-list__head">
            <span class="wsx-list__count">시험 ${exams.length}개</span>
            <button type="button" class="btn apms-unified-quiet wsx-btn" id="wsx-new-open" onclick="wsxOpenNewForm()">+ 새 시험</button>
        </div>
        ${items || '<div class="wsx-empty">시험 기록 없음<br>＋ 새 시험으로 첫 시험을 만드세요.</div>'}`;
}

function wsxWrongChip(session, qid) {
    const bp = typeof findBlueprintForWrong === 'function' ? findBlueprintForWrong(session, qid) : null;
    const unit = bp ? (bp.standard_unit || bp.standard_unit_key || '') : '';
    return `<span class="wsx-chip">Q${wsxEsc(qid)}${unit ? ` · ${wsxEsc(unit)}` : ''}</span>`;
}

// 같은 출제 회차와 응시가 선택된 새 출제 결과 상담지를 연다.
function wsxCounselLink(row) {
    const assignmentId = String(row?.session?.assignment_id || '');
    const sessionId = String(row?.session?.id || '');
    if (!assignmentId || !sessionId || !wsx?.classId || !row.sid) return '';
    const query = new URLSearchParams({ counselClass: wsx.classId, counselAssignment: assignmentId,
        counselSession: sessionId, counselStudent: row.sid });
    return `<a class="wsx-counsel-link" href="./?${wsxEsc(query.toString())}" target="_blank" rel="noopener">상담지</a>`;
}

// 그 학생·그 시험의 오답 클리닉(기존 출력 센터, 시험 한 개·학생 한 명 선택된 채)으로 가는 단추. 틀린 문항이 있는 제출 학생에게만 단다.
function wsxClinicButton(row) {
    if (!row || row.pending || !row.session || !row.wrongs.length || typeof openClinicForStudentExam !== 'function') return '';
    return `<button type="button" class="wsx-clinic-link" data-wsx-clinic="${wsxEsc(row.sid)}" onclick="wsxOpenClinic(${apJsArg(row.sid)})" aria-label="${wsxEsc(row.name)} 학생 이 시험 오답 클리닉">오답 클리닉</button>`;
}

function wsxOpenClinic(sid) {
    const detail = wsxDetail();
    const row = detail && detail.rows.find(r => String(r.sid) === String(sid));
    const session = row && row.session;
    if (!session || typeof openClinicForStudentExam !== 'function') {
        toast('클리닉 화면을 불러오지 못했습니다. 새로고침 후 다시 시도하세요.', 'warn');
        return;
    }
    if (!wsxConfirmLeave()) return;
    const assignmentId = wsxAssignmentId(detail.exam) || String(session.assignment_id || '').trim();
    openClinicForStudentExam(wsx.classId, row.sid, {
        sessionId: session.id,
        ...(assignmentId ? { assignmentId } : {}),
        examDate: session.exam_date || detail.exam.date,
        examTitle: session.exam_title || detail.exam.title,
        archiveFile: session.archive_file || detail.exam.archiveFile || '',
        questionCount: session.question_count || detail.qCount
    });
}

// 이 시험을 본 반 전체의 학생별 오답 클리닉(기존 출력 센터, "학생별 오답" 모드·오답 있는 학생 전원 선택)으로 가는 한 줄.
// 목표 문항: 틀린 문항만(기본, 지금 단추와 같은 동작) / 20 / 30. 20·30을 고르면 센터가 열린 뒤 학생마다 부족한 만큼 유사 문항을 자동으로 채운다.
function wsxClassClinicRows(detail) {
    return detail ? detail.rows.filter(r => !r.pending && r.session && r.wrongs.length) : [];
}

function wsxClassClinicHtml(detail) {
    if (typeof openClinicForClassExams !== 'function' || detail.exam.isDraft) return '';
    const rows = wsxClassClinicRows(detail);
    if (!rows.length) return '';
    const target = String(wsx.classClinicTarget || '0');
    const opt = (value, label) => `<option value="${value}"${target === value ? ' selected' : ''}>${label}</option>`;
    return `<div class="wsx-classclinic">
        <label class="wsx-classclinic__label" for="wsx-classclinic-target">반 전체 · 학생별 오답 클리닉 <span class="wsx-classclinic__sub">오답 있는 ${rows.length}명</span></label>
        <div class="wsx-classclinic__row">
            <select id="wsx-classclinic-target" class="apms-unified-control wsx-classclinic__select" onchange="wsxSetClassClinicTarget(this.value)" aria-label="문항 수">
                ${opt('0', '틀린 문항만')}${opt('20', '20문항으로')}${opt('30', '30문항으로')}
            </select>
            <button type="button" class="btn apms-unified-quiet wsx-btn wsx-classclinic__open" onclick="wsxOpenClassClinic()">열기</button>
        </div>
    </div>`;
}

function wsxSetClassClinicTarget(value) {
    if (wsx) wsx.classClinicTarget = ['20', '30'].includes(String(value)) ? String(value) : '0';
}

function wsxOpenClassClinic() {
    const detail = wsxDetail();
    const rows = wsxClassClinicRows(detail);
    if (!rows.length || typeof openClinicForClassExams !== 'function') {
        toast('오답이 있는 제출 학생이 없거나 클리닉 화면을 불러오지 못했습니다.', 'warn');
        return;
    }
    if (!wsxConfirmLeave()) return;
    const session = rows[0].session;
    const targetCount = Number(wsx.classClinicTarget) >= 1 ? Number(wsx.classClinicTarget) : 0;
    const assignmentId = wsxAssignmentId(detail.exam) || String(session.assignment_id || '').trim();
    openClinicForClassExams(wsx.classId, [{
        sessionId: session.id,
        sessionIds: detail.rows.filter(row => row.session && !row.pending).map(row => row.session.id),
        ...(assignmentId ? { assignmentId } : {}),
        examDate: session.exam_date || detail.exam.date,
        examTitle: session.exam_title || detail.exam.title,
        archiveFile: session.archive_file || detail.exam.archiveFile || '',
        questionCount: session.question_count || detail.qCount
    }], targetCount ? { targetCount } : {});
}

function wsxWeakUnitsHtml(detail) {
    const items = wsExamWeakUnits(wsx.source, detail);
    if (!items.length) return '<div class="wsx-weak__empty">오답 단원 데이터 없음</div>';
    const cls = (state.db.classes || []).find(c => String(c.id) === String(wsx.classId));
    const context = { targetType: 'class', targetId: wsx.classId, targetLabel: cls?.name || '반', examTitle: detail.exam.title, examDate: detail.exam.date };
    const canOpen = typeof makeWeakUnitDetailKey === 'function' && typeof openWeakUnitDetail === 'function';
    return items.slice(0, 5).map((item, idx) => {
        const open = canOpen ? ` onclick="openWeakUnitDetail('${makeWeakUnitDetailKey(item, 'class', '반 취약 단원 상세', context)}')"` : '';
        const tag = canOpen ? 'button type="button"' : 'div';
        const end = canOpen ? 'button' : 'div';
        return `<${tag} class="wsx-weak__row"${open}>
            <span class="wsx-weak__label">${idx + 1}. ${wsxEsc(item.label)}${item.studentCount ? ` <span class="wsx-weak__sub">${item.studentCount}명</span>` : ''}</span>
            <span class="wsx-weak__count">${wsxEsc(item.count)}회${canOpen ? ' ›' : ''}</span>
        </${end}>`;
    }).join('');
}

function wsxReportQuestion() {
    const assignment = wsxDetail()?.matchedAssignment;
    if (!assignment?.id || assignment.cancelled_at || !state.db?.question_reports_enabled || !globalThis.QuestionQuality) return;
    const auth = captureWriteSession();
    QuestionQuality.report(Number(assignment.question_count), async (path, data) => {
        if (!isCurrentWriteSession(auth) || wsxDetail()?.matchedAssignment?.id !== assignment.id)
            throw new Error('시험을 다시 선택해 주세요.');
        return api.post(path, { ...data, assignment_id: assignment.id }, { onlineOnly: true });
    });
}

function wsxPdfButtonHtml(detail) {
    const a = detail.matchedAssignment;
    if (!a?.id) return '';
    const status = String(a.pdf_status || 'pending');
    if (status === 'ready') return `<button type="button" class="btn apms-unified-quiet wsx-btn" onclick="downloadClassExamPdf(${apJsArg(a.id)}, ${apJsArg(detail.exam.title)}, ${apJsArg(detail.exam.date)})">출제본 PDF</button>`;
    if (status === 'generating') return '<button type="button" class="btn apms-unified-quiet wsx-btn" disabled>PDF 생성 중</button>';
    return `<button type="button" class="btn apms-unified-quiet wsx-btn" onclick="wsxRegeneratePdf()">${status === 'failed' ? 'PDF 다시 생성' : 'PDF 생성'}</button>`;
}

function wsxGridHtml(q, checked, grade) {
    const numbers = grade ? grade.lines.filter(line => line.fmt === 'objective').map(line => line.n)
        : Array.from({ length: q }, (_, i) => i + 1);
    return numbers.map(number => {
        const n = String(number);
        const on = checked.has(n);
        const line = grade?.lines.find(line => line.n === number);
        const cap = line ? ` [${ArchiveExamGrading.formatPoints(line.cap)}점]` : '';
        const role = grade?.saved.get(number)?.input_role;
        const source = role === 'student' ? '학생 입력' : role === 'teacher' ? '교사 입력' : '';
        return `<label class="wsx-q" title="${source}"><input type="checkbox" value="${n}"${on ? ' checked' : ''} onchange="wsxToggleQ(this)">
            <span>${n}${cap ? `<small>${cap}</small>` : ''}${source ? `<small class="wsx-input-role">${source}</small>` : ''}</span></label>`;
    }).join('');
}

function wsxSummaryText(panel) {
    const wrong = panel.checked.size;
    if (panel.grade) return `객관식 오답 ${wrong}개`;
    return `틀린 ${wrong}개 · ${wsExamScore(panel.q, wrong)}점`;
}

function wsxPanelHtml(row) {
    const p = wsx.panel;
    if (p.loading) return '<div class="wsx-panel" id="wsx-panel"><div class="wsx-panel__loading">입력 칸을 불러오는 중…</div></div>';
    const statusText = typeof getOmrQuestionCountStatusText === 'function'
        ? getOmrQuestionCountStatusText(p.archiveFile, p.qSource, p.q) : '';
    return `<div class="wsx-panel" id="wsx-panel">
        <div class="wsx-panel__head">
            <div>
                <div class="wsx-panel__name">${wsxEsc(row.name)} ${p.sessionId ? '성적 수정' : '성적 입력'}</div>
                ${p.gradeConflict ? '<p role="status">최신 제출이 있어 이 초안을 바로 저장할 수 없습니다. 변경 이력과 입력 내용을 확인해 주세요.</p>' : ''}
                <div class="wsx-panel__hint">${p.grade ? '객관식은 틀린 번호를 누르고, 주관식은 받은 점수를 입력하세요.' : `틀린 번호를 누르세요. ${wsxEsc(statusText)}`}</div>
            </div>
            <button type="button" class="btn apms-unified-quiet wsx-btn" onclick="wsxClosePanel()">접기</button>
        </div>
        <div class="wsx-panel__qrow">
            <label for="wsx-q" class="apms-unified-label">문항 수</label>
            <input id="wsx-q" type="number" inputmode="numeric" class="apms-unified-control wsx-qcount" min="1" max="50" value="${p.q}" ${p.grade ? 'readonly' : 'oninput="wsxOnQCount(this.value)"'}>
            <button type="button" class="btn apms-unified-quiet wsx-btn" onclick="wsxClearWrong()">전부 맞음</button>
        </div>
        <div class="wsx-grid${p.grade ? ' wsx-grid--points' : ''}" id="wsx-grid" role="group" aria-label="틀린 번호 선택">${wsxGridHtml(p.q, p.checked, p.grade)}</div>
        ${p.grade ? omrGradePointFields(p.grade, n => `class="apms-unified-control wsx-qcount" oninput="wsxSetGradePoints(${n}, this.value)"`) : ''}
        <div class="wsx-panel__sum" id="wsx-sum" aria-live="polite">${wsxSummaryText(p)}</div>
        <div class="wsx-panel__foot">
            <button type="button" class="btn wsx-btn wsx-btn--danger" onclick="wsxExcludeStudent(${apJsArg(row.sid)})">출제 대상 제외·제출 기록 보존</button>
        </div>
    </div>`;
}

function wsxCanResetInput(detail, row) {
    const recoverable = row.current?.state === 'legacy_hold' ||
        (row.current?.state === 'withdrawn' && row.current.edits_used === 1);
    return Boolean((recoverable || row.current?.sid || row.sessionId) && detail.matchedAssignment?.id && !detail.matchedAssignment.cancelled_at &&
        (row.session?.grade_active === 1 || detail.matchedAssignment.grading_mode === 'actual100'));
}

function wsxStudentMatches(row, filter) {
    if (filter === 'pending') return row.pending;
    if (filter === 'done') return !row.pending;
    if (filter === 'written') return (row.current?.missing_count ?? row.session?.missing_count) > 0;
    if (filter === 'student-input') return row.current?.state === 'submitted' && !row.current.locked_at;
    if (filter === 'review') return row.current?.state === 'legacy_hold' ||
        row.current?.state === 'submitted' && !row.current.confirmed_at;
    return true;
}

function wsxStudentsHtml(detail) {
    const filter = wsx.filter;
    const rows = detail.rows.filter(r => wsxStudentMatches(r, filter));
    const selfStudy = wsxSelfStudySummary(detail);
    const review = wsxReviewSummary(detail);
    const unknownRoster = wsxRosterUnconfirmed(detail.exam);
    if (!rows.length) return '<div class="wsx-empty">해당하는 학생이 없습니다.</div>';
    return rows.map(r => {
        const open = wsx.panel && wsx.panel.sid === r.sid;
        const sess = r.session;
        const current = r.current;
        const pending = current ? current.state !== 'submitted' : r.pending;
        const score = current?.missing_count > 0
            ? `${ArchiveExamGrading.formatPoints(current.earned_x100)}점 · 서술형 ${current.missing_count}문항 미입력(잠정)`
            : current?.state === 'reset' ? '초기화됨·다시 제출' : current?.state === 'withdrawn' ? '철회됨'
                : current?.state === 'legacy_hold' ? '확인 필요' : pending ? (unknownRoster ? '제출 기록 없음' : '미제출')
                    : `${current?.score ?? r.score}점`;
        const chips = r.pending ? '' : (r.wrongs.length
            ? r.wrongs.map(qid => wsxWrongChip(sess, qid)).join('')
            : '<span class="wsx-student__none">오답 없음</span>') + wsxClinicButton(r) + wsxCounselLink(r);
        return `<div class="wsx-student${open ? ' is-open' : ''}" data-sid="${wsxEsc(r.sid)}" data-pending="${r.pending ? 1 : 0}">
            <div class="wsx-student__row">
                <span class="wsx-student__name">${wsxEsc(r.name)}${wsxSelfStudyBadge(selfStudy, r.sid)}</span>
                <span class="wsx-student__score${pending ? ' is-pending' : ''}">${wsxEsc(score)}
                    ${current?.confirmed_at ? '<small class="apms-chip">확인 완료</small>' : current?.locked_at ? '<small class="apms-chip">교사 채점 반영</small>' : ''}</span>
                <div class="wsx-student__actions">
                <button type="button" class="btn wsx-btn wsx-row-input${r.pending ? ' wsx-btn--primary' : ''}" aria-expanded="${open ? 'true' : 'false'}" onclick="wsxOpenPanel(${apJsArg(r.sid)})">${r.pending ? '입력' : '수정'}</button>
                ${wsxCanResetInput(detail, r) ? `<button type="button" class="btn wsx-btn wsx-btn--danger" ${wsx.busy ? 'disabled' : ''}
                    onclick="wsxResetInput(${apJsArg(r.sid)})">입력 초기화</button>` : ''}
                ${!detail.matchedAssignment?.cancelled_at && current?.state === 'submitted' && current.missing_count === 0 && !current.confirmed_at ?
                    `<button type="button" class="btn wsx-btn" onclick="wsxConfirmGrade(${apJsArg(r.sid)})" ${wsx.busy ? 'disabled' : ''}>확인 완료</button>` : ''}
                ${current ? `<button type="button" class="btn wsx-btn" onclick="wsxGradeHistory(${apJsArg(r.sid)})">변경 이력</button>` : ''}
                </div>
                ${chips ? `<span class="wsx-student__wrongs">${chips}</span>` : ''}
            </div>
            ${review?.has(String(r.sid)) ? globalThis.WsSelfStudy.renderReviewLineHtml(review.get(String(r.sid)), { esc: wsxEsc }) : ''}
            ${open ? wsxPanelHtml(r) : ''}
        </div>`;
    }).join('');
}

// ───────────── 학생 자습 기록(포털 오답 다시 풀기·유사 문항) ─────────────
// 기존 반 단위 시험 조회(by-class의 assignment 분기) 한 번으로 자습 세트와 오답 학습을 따로 읽는다.

function wsxSelfStudyAssignmentIds(detail) {
    if (!detail || !detail.exam || detail.exam.isDraft) return [];
    const ids = [detail.matchedAssignment && detail.matchedAssignment.id, ...(detail.sessions || []).map(s => s && s.assignment_id)]
        .map(id => String(id || '')).filter(Boolean);
    return [...new Set(ids)];
}

/** 이 시험의 자습 요약(그릴 것이 없으면 null). 불러오기 전·기능 꺼짐·필드 없음은 모두 null이다. */
function wsxSelfStudySummary(detail) {
    if (!detail || !wsx || !globalThis.WsSelfStudy) return null;
    const loaded = wsxSelfStudyAssignmentIds(detail).map(id => wsx.selfStudy[id]).filter(entry => entry && entry.available === true);
    if (!loaded.length) return null;
    return globalThis.WsSelfStudy.summarizeClass({
        rows: detail.rows,
        selfStudy: loaded.reduce((all, entry) => all.concat(entry.rows), []),
        available: true
    });
}

function wsxReviewSummary(detail) {
    if (!detail || detail.exam?.isDraft || !wsx) return null;
    return globalThis.WsSelfStudy?.summarizeReviewClass?.(detail.rows, wsx.selfStudy,
        typeof getWrongConceptFromSession === 'function' ? getWrongConceptFromSession : null,
        typeof reportCenterQuestionTypeLabel === 'function' ? reportCenterQuestionTypeLabel : null);
}

function wsxSelfStudyHtml(detail) {
    const summary = wsxSelfStudySummary(detail);
    const review = globalThis.WsSelfStudy?.renderReviewClassHtml?.(wsxReviewSummary(detail)) || '';
    const legacy = summary && (!review || summary.hasRecords)
        ? globalThis.WsSelfStudy.renderClassHtml(summary, { esc: wsxEsc, open: !!wsx.selfOpen, alongsideReview: !!review }) : '';
    return review + legacy;
}

function wsxSelfStudyBadge(summary, sid) {
    return summary ? globalThis.WsSelfStudy.renderBadgeHtml(summary, sid, { esc: wsxEsc }) : '';
}

/** 시험 목록 항목 끝의 작은 "자습 N명". 목록 응답의 self_study_students가 없거나 0이면(옛 서버 포함) 그리지 않는다. */
function wsxSelfStudyListBadge(exam) {
    if (!exam || exam.isDraft || !globalThis.WsSelfStudy) return '';
    const count = exam.assignment?.review_students;
    const text = [globalThis.WsSelfStudy.examListBadgeText(exam.assignment?.self_study_students),
        Number.isInteger(count) && count > 0 ? `오답 학습 ${count}명` : ''].filter(Boolean).join(' · ');
    return text ? ` <span class="wsx-exam-item__ss">${wsxEsc(text)}</span>` : '';
}

function wsxSelfStudyToggle(el) {
    if (wsx && el) wsx.selfOpen = !!el.open;
}
window.wsxSelfStudyToggle = wsxSelfStudyToggle;

async function wsxLoadSelfStudy() {
    if (!wsx || !globalThis.WsSelfStudy) return;
    const req = wsx.reqId;
    const classId = wsx.classId;
    const wanted = wsxSelfStudyAssignmentIds(wsxDetail()).filter(id => !wsx.selfStudy[id]);
    if (!wanted.length) return;
    // 목록 응답이 이미 "0명"이라고 알려 준 시험은 추가 호출 없이 빈 기록으로 둔다(오답 있는 학생이 있으면 "자습 기록 없음" 한 줄이 그려진다).
    const assignments = wsx.source && wsx.source.assignments;
    const plan = globalThis.WsSelfStudy.planLoad(wanted, assignments);
    plan.empty.forEach(id => {
        const reviewAvailable = globalThis.WsSelfStudy.listCount(assignments, id, 'review_students') === 0;
        wsx.selfStudy[id] = { available: true, rows: [], reviewAvailable, review: [] };
    });
    const ids = plan.fetch;
    if (!ids.length) {
        if (!wsxStale(req) && !wsx.newForm) {
            if (wsx.panel) wsxSet('wsx-selfstudy', wsxSelfStudyHtml(wsxDetail()));
            else wsxPaint(['detail']);
        }
        return;
    }
    ids.forEach(id => { wsx.selfStudy[id] = { loading: true, available: false, rows: [] }; });
    await Promise.all(ids.map(async id => {
        try {
            const res = await api.get(`exam-sessions/by-class?class=${encodeURIComponent(classId)}&assignment=${encodeURIComponent(id)}`);
            const ok = !!res && res.self_study_available === true && Array.isArray(res.self_study);
            const reviewAvailable = res?.review_available === true && Array.isArray(res.review);
            if (wsx && wsx.reqId === req) wsx.selfStudy[id] = { available: ok, rows: ok ? res.self_study : [],
                reviewAvailable, review: reviewAvailable ? res.review : [] };
        } catch (e) {
            // 일시 실패는 기억하지 않는다(다음에 같은 시험을 고르면 다시 시도).
            if (wsx && wsx.reqId === req) delete wsx.selfStudy[id];
        }
    }));
    if (wsxStale(req) || wsx.newForm) return;
    const now = wsxDetail();
    if (!now || !wsxSelfStudyAssignmentIds(now).some(id => ids.includes(id))) return; // 그 사이 다른 시험을 골랐다.
    // 입력 칸이 펼쳐져 있으면 그 칸을 건드리지 않도록 자습 칸만 바꾼다(학생 줄 표시는 다음에 그릴 때 붙는다).
    if (wsx.panel) wsxSet('wsx-selfstudy', wsxSelfStudyHtml(now));
    else wsxPaint(['detail']);
    if (ids.some(id => globalThis.WsSelfStudy.needsReviewTypes?.(wsx.selfStudy[id]?.review)) &&
        typeof reportCenterLoadQuestionTypeLabels === 'function') {
        const key = wsx.selKey;
        void reportCenterLoadQuestionTypeLabels().then(labels => {
            if (labels && !wsxStale(req) && wsx.selKey === key && !wsx.panel && !wsx.newForm) wsxPaint(['detail']);
        }).catch(() => {});
    }
}

function wsxNewFormHtml() {
    const f = wsx.newForm;
    const chips = ['쪽지시험', '단원평가', '월말평가', '모의고사'].map(name =>
        `<button type="button" class="btn apms-unified-quiet wsx-btn" onclick="wsxPickTitle(${apJsArg(name)})">${name}</button>`).join('');
    const who = f.studentName ? `<div class="apms-unified-context__meta">${wsxEsc(f.studentName)} 학생의 성적을 먼저 입력합니다.</div>` : '';
    return `<form class="wsx-new apms-unified-form" onsubmit="wsxCreateExam(); return false;">
        <div class="apms-unified-context"><div class="apms-unified-context__name">새 시험 입력</div>${who}</div>
        <label class="apms-unified-label" for="wsx-new-title">시험명</label>
        <div class="wsx-new__chips">${chips}</div>
        <input id="wsx-new-title" class="apms-unified-control" value="${wsxEsc(f.title)}" placeholder="시험명 입력" oninput="wsxNewTouched()">
        <div class="apms-unified-grid">
            <div><label class="apms-unified-label" for="wsx-new-count">문항 수 (1~50)</label>
            <input id="wsx-new-count" type="number" inputmode="numeric" class="apms-unified-control" min="1" max="50" value="${wsxEsc(f.count)}" oninput="wsxNewTouched()"></div>
            <div><label class="apms-unified-label" for="wsx-new-date">시험 날짜</label>
            <input id="wsx-new-date" type="date" class="apms-unified-control" value="${wsxEsc(f.date)}" oninput="wsxNewTouched()"></div>
        </div>
        <div class="wsx-new__actions">
            ${wsxView().length ? '<button type="button" class="btn apms-unified-quiet wsx-btn" onclick="wsxCloseNewForm()">시험 목록으로</button>' : ''}
            <button type="submit" id="wsx-new-create" class="btn btn-primary apms-unified-primary wsx-btn">${f.studentName ? '시험 만들고 입력' : '시험 만들기'}</button>
        </div>
    </form>`;
}

function wsxDetailHtml() {
    if (wsx.loading) return '<div class="wsx-empty">시험 기록을 불러오는 중…</div>';
    if (wsx.newForm) return wsxNewFormHtml();
    const detail = wsxDetail();
    if (!detail) return '<div class="wsx-empty">왼쪽에서 시험을 고르면 학생별 점수와 입력 칸이 여기에 나옵니다.</div>';
    const exam = detail.exam;
    const unknownRoster = wsxRosterUnconfirmed(exam);
    const participation = exam.similar ? `유사 · 자습용 · 응시 ${detail.submittedCount}명` : `제출 ${detail.submittedCount}/${detail.total}명`;
    const summary = unknownRoster
        ? `${exam.similar ? '유사 · 자습용 · 확인된 응시' : '확인된 제출'} ${detail.submittedCount}명 · 출제 당시 대상 미확인`
        : participation;
    const meta = [exam.date, `${detail.qCount}문항`, summary, detail.provisionalCount ? `채점 대기 ${detail.provisionalCount}명` : '', detail.avg === null ? '' : `평균 ${detail.avg}점`].filter(Boolean).join(' · ');
    const f = wsx.filter;
    const managed = detail.gradeStatus?.grading?.mode === 'actual100';
    const blocked = detail.gradeStatus?.grading?.mode === 'blocked';
    const blockedOrders = blocked ? wsxBlockedOrders(detail.gradeStatus.grading.reason) : [];
    const resyncing = detail.gradeStatus?.grading?.mode === 'resyncing';
    const reviewTabs = [['written', '미채점 서술형'], ['student-input', '학생 입력 확인'], ['review', '확인 필요']];
    const excluded = detail.gradeStatus?.students.filter(student =>
        student.exclusion_reason === 'manual' && (!detail.gradeStatus.grading || student.grading))
        || wsx.source.exclusions.filter(ex => ex.assignment_id === detail.matchedAssignment?.id && ex.reason === 'manual')
            .map(ex => ({ student_id: ex.student_id, name: state.db.students?.find(s => s.id === ex.student_id)?.name }));
    const tab = (id, label, n) => `<button type="button" class="wsx-filter__btn${f === id ? ' is-active' : ''}" aria-pressed="${f === id}" onclick="wsxSetFilter('${id}')">${label} ${n}</button>`;
    return `<div class="wsx-detail__head">
            <div class="wsx-detail__title">${wsxEsc(exam.displayTitle)}</div>
            <div class="wsx-detail__meta">${wsxEsc(meta)}</div>
            <div class="wsx-detail__tools">
                ${wsxPdfButtonHtml(detail)}
                ${globalThis.QuestionQuality && state.db?.question_reports_enabled && !exam.isDraft &&
                    detail.matchedAssignment?.id && !detail.matchedAssignment.cancelled_at &&
                    detail.matchedAssignment.question_count > 0 && detail.matchedAssignment.question_count <= 80 ?
                    '<button type="button" class="btn apms-unified-quiet wsx-btn" onclick="wsxReportQuestion()">문항 오류 신고</button>' : ''}
                ${!exam.isDraft && !unknownRoster ? globalThis.AssignmentStudentVisibility?.markup(
                    detail.gradeStatus?.assignment || detail.matchedAssignment,
                    { buttonClass: 'btn apms-unified-quiet wsx-btn', name: exam.displayTitle }
                ) || '' : ''}
                ${(managed || blocked) && !detail.matchedAssignment.cancelled_at ? `<button type="button" class="btn wsx-btn" onclick="wsxPreviewGradeSync()">${blocked ? '배점 다시 확인' : '배점 변경 확인'}</button>
                  ${blocked ? `<span role="status">배점 확인 필요${blockedOrders.length ? ` · ${blockedOrders.join(', ')}번` : ''}</span>` : ''}
                  ${detail.gradeStatus.rollback_job_id ? '<button type="button" class="btn wsx-btn" onclick="wsxRollbackGradeSync()">배점 변경 되돌리기</button>' : ''}` : ''}
                ${resyncing ? `<span role="status">배점 변경 준비 중</span>
                  ${!detail.matchedAssignment.cancelled_at ? '<button type="button" class="btn wsx-btn" onclick="wsxContinueGradeSync()">배점 변경 계속</button>' : ''}
                  <button type="button" class="btn wsx-btn" onclick="wsxContinueGradeSync(true)">배점 변경 취소</button>` : ''}
                ${exam.isDraft || detail.matchedAssignment?.grading_mode ? '' : '<button type="button" class="btn wsx-btn wsx-btn--danger" onclick="wsxDeleteExam()">시험 기록 전체 삭제</button>'}
            </div>
            ${wsxClassClinicHtml(detail)}
            <div id="wsx-selfstudy">${wsxSelfStudyHtml(detail)}</div>
        </div>
        <div class="wsx-filter" role="group" aria-label="학생 보기">${tab('all', unknownRoster ? '현재 반' : '전체', detail.total)}${tab('pending', unknownRoster ? '입력 후보' : '미제출', detail.pendingCount)}${tab('done', '제출', detail.submittedCount)}${managed ? reviewTabs.map(([id, label]) => tab(id, label, detail.rows.filter(row => wsxStudentMatches(row, id)).length)).join('') : ''}</div>
        ${unknownRoster ? '<p class="wsx-empty">현재 반의 제출 기록 없는 학생은 입력 후보이며, 출제 당시 대상인지 확인되지 않았습니다.</p>' : ''}
        <div class="wsx-students" id="wsx-students">${wsxStudentsHtml(detail)}</div>
        ${excluded.length && !detail.matchedAssignment?.cancelled_at ? `<details><summary>제외한 학생 ${excluded.length}명</summary>
          ${excluded.map(student => `<p>${wsxEsc(student.name || '학생')} <button type="button" class="btn wsx-btn"
            onclick="wsxRestoreStudent(${apJsArg(student.student_id)})">복원</button></p>`).join('')}</details>` : ''}
        <div class="wsx-weak"><div class="wsx-weak__title">반 취약 단원 TOP</div>${wsxWeakUnitsHtml(detail)}</div>`;
}

function wsxActionsHtml() {
    if (wsx.loading || wsx.newForm) return { html: '', hidden: true };
    if (wsx.panel && !wsx.panel.loading) {
        const detail = wsxDetail();
        const next = detail && wsx.panel.isPendingInput ? wsExamNextPendingStudent(detail.rows, wsx.panel.sid) : null;
        const dis = wsx.busy || wsx.panel.gradeConflict ? ' disabled' : '';
        return {
            hidden: false,
            html: `${next ? `<button type="button" id="wsx-skip" class="btn apms-unified-quiet"${dis} onclick="wsxSkipToNext()">건너뛰기</button>` : ''}
                <button type="button" id="wsx-save" class="btn ${next ? 'apms-unified-quiet' : 'btn-primary apms-unified-primary'}"${dis} onclick="wsxSavePanel(false)">저장</button>
                ${next ? `<button type="button" id="wsx-save-next" class="btn btn-primary apms-unified-primary"${dis} onclick="wsxSavePanel(true)">저장하고 다음</button>` : ''}`
        };
    }
    const detail = wsxDetail();
    if (detail && detail.pendingCount > 0 && !wsx.panel) {
        return { hidden: false, html: `<button type="button" id="wsx-next-pending" class="btn btn-primary apms-unified-primary" onclick="wsxStartPending()">${wsxRosterUnconfirmed(detail.exam) ? '다음 입력 후보 (현재 반 ' : '다음 미제출 입력 ('}${detail.pendingCount}명)</button>` };
    }
    return { html: '', hidden: true };
}

function wsxShellHtml() {
    const actions = wsxActionsHtml();
    return `<div class="apms-modal apms-modal--workspace wsx" id="wsx-root">
        <div class="apms-workspace__bar" id="wsx-bar">${wsxBarHtml()}</div>
        <div class="apms-workspace">
            <div class="apms-workspace__list wsx-list" id="wsx-list">${wsx.loading ? '<div class="wsx-empty">불러오는 중…</div>' : wsxListHtml()}</div>
            <div class="apms-workspace__detail wsx-detail" id="wsx-detail">${wsxDetailHtml()}</div>
        </div>
        <div class="apms-modal__actions wsx-actions" id="wsx-actions"${actions.hidden ? ' hidden' : ''}>${actions.html}</div>
    </div>`;
}

function wsxMount() {
    showModal('원내평가', wsxShellHtml());
    if (typeof setModalDirtyChecker === 'function') setModalDirtyChecker(() => wsxDirty());
}

function wsxPaint(parts = ['bar', 'list', 'detail', 'actions']) {
    if (!wsx) return;
    if (!wsxHasDom() || !document.getElementById('wsx-root')) return wsxMount();
    wsxKeepScroll(() => {
        if (parts.includes('bar')) wsxSet('wsx-bar', wsxBarHtml());
        if (parts.includes('list')) wsxSet('wsx-list', wsx.loading ? '<div class="wsx-empty">불러오는 중…</div>' : wsxListHtml());
        if (parts.includes('detail')) wsxSet('wsx-detail', wsxDetailHtml());
        if (parts.includes('actions')) {
            const actions = wsxActionsHtml();
            const el = document.getElementById('wsx-actions');
            if (el) { el.innerHTML = actions.html; el.hidden = !!actions.hidden; }
        }
    });
}

function wsxScrollTo(id, block = 'nearest') {
    if (!wsxHasDom()) return;
    const el = document.getElementById(id);
    if (el && typeof el.scrollIntoView === 'function') {
        const calm = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ block, behavior: calm ? 'auto' : 'smooth' });
    }
}

function wsxIsPhone() {
    return typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(max-width: 600px)').matches;
}

// ───────────── 열기·불러오기 ─────────────

function wsxFreshState(classId) {
    return {
        classId: String(classId), reqId: wsx ? wsx.reqId + 1 : 1, panelReq: 0, reloadSeq: 0, source: null, exams: [], drafts: [], draftSeq: 0,
        selKey: '', filter: 'all', panel: null, dirty: false, newForm: null, newTouched: false, loading: true, busy: false, focusSid: '',
        selfStudy: {}, selfOpen: false
    };
}

function wsxDefaultNewForm(preset = {}, studentId = '') {
    const student = studentId ? (state.db.students || []).find(s => String(s.id) === String(studentId)) : null;
    return {
        title: String(preset.title || '단원평가'), date: String(preset.date || wsxToday()), count: String(preset.count || 20),
        studentId: studentId ? String(studentId) : '', studentName: student?.name || ''
    };
}

/**
 * 원내평가·OMR 작업 화면 열기.
 * opts.select      {title,date,archive}  그 시험을 고른 채로 연다(옛 openExamDetail).
 * opts.studentId   그 학생의 입력 칸을 바로 연다.
 * opts.newExam     {title,date,count}    새 시험 입력 칸을 미리 채워 연다(옛 "새 시험 입력", 학생 메뉴의 OMR).
 */
async function openExamWorkspace(classId, opts = {}) {
    let cid = String(classId || '');
    if (!cid) {
        const list = wsxClasses();
        const current = state.ui?.currentClassId ? list.find(c => String(c.id) === String(state.ui.currentClassId)) : null;
        cid = String((current || list[0] || {}).id || '');
    }
    if (!cid) {
        showModal('원내평가', '<div class="apms-modal apms-modal--confirm"><div class="apms-unified-context"><div class="apms-unified-context__name">담당 반이 없습니다.</div></div></div>');
        return false;
    }
    wsx = wsxFreshState(cid);
    if (typeof setModalReturnView === 'function') setModalReturnView({ type: 'classDetail', classId: cid });
    wsxMount();
    await wsxLoadClass(cid, opts);
    return true;
}

async function wsxLoadClass(cid, opts = {}) {
    const req = wsx.reqId;
    let res = null;
    try {
        res = await api.get(`exam-sessions/by-class?class=${encodeURIComponent(cid)}`);
        if (res && Array.isArray(res.blueprints) && typeof setExamBlueprintsForFiles === 'function') setExamBlueprintsForFiles(res.blueprints);
    } catch (e) { console.warn('[openExamWorkspace] fail', e); }
    if (wsxStale(req)) return;
    wsx.source = wsExamBuildSource(cid, res);
    wsx.exams = wsExamBuildExams(wsx.source);
    wsx.loading = false;
    wsxApplyOpenOptions(opts);
    wsxPaint();
    await wsxAfterSelect();
    if (wsxStale(req)) return;
    if (opts.studentId && wsx.selKey && !wsx.newForm) await wsxOpenPanel(String(opts.studentId), { skipConfirm: true });
}

function wsxFindExam(select) {
    if (!select) return null;
    const view = wsxView();
    const assignmentId = String(select.assignmentId || '').trim();
    const sessionId = String(select.sessionId || '').trim();
    if (sessionId) {
        const studentId = String(select.studentId || '').trim();
        const matches = view.filter(exam => exam.sessions.some(session =>
            String(session.id || '') === sessionId && (!studentId || String(session.student_id || '') === studentId)));
        if (matches.length !== 1 || (assignmentId && wsxAssignmentId(matches[0]) !== assignmentId)) return null;
        return matches[0];
    }
    if (assignmentId) return view.find(exam => wsxAssignmentId(exam) === assignmentId) || null;
    const sameDate = view.filter(exam => String(exam.date) === String(select.date || ''));
    const archive = normalizeClassroomArchiveFile(select.archive || '');
    if (archive) {
        const matchingArchive = sameDate.filter(exam => normalizeClassroomArchiveFile(exam.archiveFile || '') === archive);
        if (matchingArchive.length) return matchingArchive.length === 1 ? matchingArchive[0] : null;
    }
    const matchingTitle = sameDate.filter(exam => String(exam.title) === String(select.title || ''));
    return matchingTitle.length === 1 ? matchingTitle[0] : null;
}

function wsxApplyOpenOptions(opts) {
    const found = wsxFindExam(opts.select);
    if (found) {
        wsx.selKey = found.key;
    } else if (opts.select?.assignmentId || opts.select?.sessionId) {
        wsx.selKey = '';
        toast('요청한 시험 결과 또는 출제 건을 찾지 못했거나 일치하지 않습니다.', 'warn');
        return;
    } else if (opts.newExam) {
        // 같은 이름·날짜의 시험이 이미 있으면 새로 만들지 않고 그 시험에서 입력한다.
        const existing = wsxFindExam({ title: opts.newExam.title, date: opts.newExam.date || wsxToday() });
        if (existing) wsx.selKey = existing.key;
        else { wsx.newForm = wsxDefaultNewForm(opts.newExam, opts.studentId); wsx.focusSid = opts.studentId ? String(opts.studentId) : ''; }
    } else if (opts.select && opts.studentId) {
        // 시험을 못 찾았지만 학생 입력으로 온 경우: 넘겨 받은 시험 정보로 새 시험 칸을 연다.
        wsx.newForm = wsxDefaultNewForm({ title: opts.select.title, date: opts.select.date }, opts.studentId);
        wsx.focusSid = String(opts.studentId);
    } else {
        const first = wsxView()[0];
        if (first) wsx.selKey = first.key;
    }
    if (!wsx.selKey && !wsx.newForm && !wsxView().length) wsx.newForm = wsxDefaultNewForm();
}

/** 시험을 고른 뒤: 오답 칩에 단원 이름이 붙도록 원문 청사진을 받는다(없어도 화면은 먼저 보인다). */
async function wsxAfterSelect() {
    const req = wsx.reqId;
    void wsxLoadSelfStudy();
    void wsxLoadGradeStatus();
    const detail = wsxDetail();
    if (!detail || typeof ensureBlueprintsForSessions !== 'function') return;
    const targets = detail.sessions.filter(s => s.archive_file);
    const files = targets.length ? targets : (detail.matchedAssignment?.archive_file
        ? [{ archive_file: detail.matchedAssignment.archive_file, question_count: detail.matchedAssignment.question_count }] : []);
    if (!files.length) return;
    try { await ensureBlueprintsForSessions(files); } catch (e) { console.warn(e); }
    if (wsxStale(req) || wsx.panel || wsx.newForm) return;
    wsxPaint(['detail']);
}

async function wsxLoadGradeStatus() {
    const assignment = wsxDetail()?.matchedAssignment;
    if (!assignment?.id) return;
    const req = wsx.reqId;
    const seq = wsx.gradeStatusSeq = (wsx.gradeStatusSeq || 0) + 1;
    const status = await api.get(`class-exam-assignments/${encodeURIComponent(assignment.id)}/status`).catch(() => null);
    if (wsxStale(req) || seq !== wsx.gradeStatusSeq || wsxAssignmentId(wsxSelectedExam()) !== assignment.id) return;
    if (status?.success && Array.isArray(status.students)) {
        wsx.gradeStatus = status;
        if (globalThis.AssignmentStudentVisibility?.known(status.assignment?.student_hidden))
            assignment.student_hidden = status.assignment.student_hidden;
        wsxPaint(['list', 'detail', 'actions']);
    }
}

async function wsxReload() {
    const req = wsx.reqId;
    const classId = wsx.classId;
    const seq = ++wsx.reloadSeq;
    let res = null;
    try { res = await api.get(`exam-sessions/by-class?class=${encodeURIComponent(classId)}`); } catch (e) { console.warn(e); }
    if (wsxStale(req) || wsx.reloadSeq !== seq) return false;
    if (res && Array.isArray(res.blueprints) && typeof setExamBlueprintsForFiles === 'function') setExamBlueprintsForFiles(res.blueprints);
    wsx.source = wsExamBuildSource(wsx.classId, res);
    wsxRebuild();
    await wsxLoadGradeStatus();
    return true;
}

/** 자료가 바뀐 뒤 시험 목록을 다시 만들고, 고른 시험을 이어서 고른다(고른 시험이 사라지면 같은 이름의 새 시험 줄로 남긴다). */
function wsxRebuild(preferSessionId = '') {
    const prev = wsxSelectedExam();
    wsx.exams = wsExamBuildExams(wsx.source);
    let found = null;
    if (preferSessionId) found = wsx.exams.find(e => e.sessions.some(s => String(s.id) === String(preferSessionId))) || null;
    const previousAssignmentId = wsxAssignmentId(prev);
    if (!found && prev && !prev.isDraft) {
        found = wsx.exams.find(e => e.key === prev.key) || (previousAssignmentId
            ? wsxFindExam({ assignmentId: previousAssignmentId })
            : wsxFindExam({ title: prev.title, date: prev.date, archive: prev.archiveFile }));
        if (!found && !previousAssignmentId) {
            const draft = wsExamMakeDraft({ title: prev.title, date: prev.date, questionCount: prev.qCount, seq: ++wsx.draftSeq });
            wsx.drafts.unshift(draft);
            found = draft;
        }
    }
    if (found && preferSessionId) wsx.drafts = wsx.drafts.filter(d => !(String(d.date) === String(found.date) && String(d.title) === String(found.title)));
    if (!found && wsx.selKey) found = wsxView().find(e => e.key === wsx.selKey) || null;
    wsx.selKey = found?.key || (previousAssignmentId ? '' : (wsxView()[0]?.key || ''));
}

// ───────────── 목록·표 조작 ─────────────

async function wsxSwitchClass(classId) {
    if (String(classId) === String(wsx.classId)) return;
    if (!wsxConfirmLeave()) return;
    wsx = wsxFreshState(classId);
    if (typeof setModalReturnView === 'function') setModalReturnView({ type: 'classDetail', classId: String(classId) });
    wsxPaint();
    await wsxLoadClass(String(classId), {});
}

async function wsxSelectExam(idx) {
    const exam = wsxView()[idx];
    if (!exam || (exam.key === wsx.selKey && !wsx.newForm)) {
        if (exam && wsxIsPhone()) wsxScrollTo('wsx-detail', 'start');
        return;
    }
    if (!wsxConfirmLeave()) return;
    wsx.selKey = exam.key;
    wsx.panel = null;
    wsx.dirty = false;
    wsx.newForm = null;
    wsx.newTouched = false;
    wsx.filter = 'all';
    wsxPaint();
    if (wsxIsPhone()) wsxScrollTo('wsx-detail', 'start');
    await wsxAfterSelect();
}

function wsxSetFilter(id) {
    wsx.filter = id;
    wsxPaint(['detail']);
}

// ───────────── 새 시험 ─────────────

function wsxOpenNewForm() {
    if (!wsxConfirmLeave()) return;
    wsx.panel = null;
    wsx.dirty = false;
    wsx.newForm = wsxDefaultNewForm();
    wsx.newTouched = false;
    wsxPaint(['detail', 'actions']);
    if (wsxIsPhone()) wsxScrollTo('wsx-detail', 'start');
}

function wsxCloseNewForm() {
    wsx.newForm = null;
    wsx.newTouched = false;
    if (!wsx.selKey) wsx.selKey = wsxView()[0]?.key || '';
    wsxPaint(['detail', 'actions']);
}

function wsxNewTouched() { if (wsx) wsx.newTouched = true; }

function wsxPickTitle(name) {
    const input = wsxHasDom() ? document.getElementById('wsx-new-title') : null;
    if (input) input.value = name;
    wsx.newTouched = true;
}

async function wsxCreateExam() {
    const form = wsx.newForm;
    if (!form) return;
    const val = id => (wsxHasDom() && document.getElementById(id) ? document.getElementById(id).value : '');
    const title = (val('wsx-new-title') || form.title).trim() || '단원평가';
    const date = val('wsx-new-date') || form.date || wsxToday();
    const count = Math.max(1, Math.min(50, parseInt(val('wsx-new-count') || form.count, 10) || 20));
    const existing = wsxView().find(e => String(e.title) === title && String(e.date) === date && !e.archiveFile);
    let exam = existing;
    if (!exam) {
        exam = wsExamMakeDraft({ title, date, questionCount: count, seq: ++wsx.draftSeq });
        wsx.drafts.unshift(exam);
    } else if (!exam.qCount) exam.qCount = count;
    const focus = form.studentId || wsx.focusSid || '';
    wsx.selKey = exam.key;
    wsx.newForm = null;
    wsx.newTouched = false;
    wsx.filter = focus ? 'all' : 'pending';
    wsx.focusSid = '';
    wsxPaint();
    if (focus) await wsxOpenPanel(focus, { skipConfirm: true });
    else if (wsxIsPhone()) wsxScrollTo('wsx-detail', 'start');
}

// ───────────── OMR 입력 칸 ─────────────

async function wsxOpenPanel(sid, options = {}) {
    if (!wsx) return;
    if (wsx.panel && wsx.panel.sid === String(sid) && !options.skipConfirm) { wsxScrollTo('wsx-panel', 'nearest'); return; }
    if (!options.skipConfirm && wsx.panel && !wsxConfirmLeave()) return;
    const detail = wsxDetail();
    const row = detail && detail.rows.find(r => r.sid === String(sid));
    if (!row) return;
    if (row.current?.legacy_count > 1 && !options.legacyCandidate) return wsxChooseLegacyCandidate(detail, row);
    const req = wsx.reqId;
    const mine = ++wsx.panelReq;
    wsx.dirty = false;
    wsx.panel = { sid: row.sid, loading: true };
    if (wsx.filter === 'done' && row.pending) wsx.filter = 'all';
    wsxPaint(['detail', 'actions']);
    wsxScrollTo('wsx-panel', 'nearest');
    const exam = detail.exam;
    let ctx;
    try {
        ctx = await resolveOmrContext(row.sid, exam.title, detail.qCount, wsx.classId, row.sessionId || '',
            row.session?.archive_file || detail.archiveFile || '', 'examDetail', exam.date, wsxAssignmentId(exam),
            { session: row.session, wrongIds: row.wrongs, assignment: detail.matchedAssignment, legacyCandidate: options.legacyCandidate });
    } catch (e) {
        if (wsxStale(req) || wsx.panelReq !== mine || wsx.selKey !== exam.key || wsx.newForm) return;
        console.warn('[wsx] OMR context failed', e);
        toast(e.message || '입력 칸을 열지 못했습니다.', 'warn');
        wsx.panel = null;
        wsxPaint(['detail', 'actions']);
        return;
    }
    if (wsxStale(req) || wsx.panelReq !== mine || wsx.selKey !== exam.key || wsx.newForm) return;
    wsx.panel = {
        sid: row.sid, loading: false, name: row.name, title: ctx.defaultTitle, examDate: ctx.defaultExamDate,
        archiveFile: ctx.defaultArchiveFile, classId: ctx.classId || wsx.classId, sessionId: ctx.presetSessionId || '',
        assignmentId: ctx.selectedAssignmentId, q: ctx.defaultQ, qSource: ctx.defaultQResolved?.source || '',
        checked: new Set(ctx.checkedWrongIds), isPendingInput: row.pending, grade: ctx.grade
    };
    wsxPaint(['detail', 'actions']);
    wsxScrollTo('wsx-panel', 'nearest');
}

function wsxClosePanel() {
    if (wsx.panel && !wsxConfirmLeave()) return;
    wsx.panelReq += 1;
    wsx.panel = null;
    wsx.dirty = false;
    wsxPaint(['detail', 'actions']);
}

function wsxToggleQ(input) {
    const p = wsx && wsx.panel;
    if (!p || p.loading) return;
    if (input.checked) p.checked.add(String(input.value)); else p.checked.delete(String(input.value));
    wsx.dirty = true;
    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(20);
    wsxSet('wsx-sum', wsxSummaryText(p));
}

function wsxOnQCount(value) {
    const p = wsx && wsx.panel;
    if (!p || p.loading || p.grade) return;
    const q = Math.max(1, Math.min(50, parseInt(value, 10) || 0));
    if (!q || q === p.q) return;
    p.q = q;
    p.checked = new Set(Array.from(p.checked).filter(n => Number(n) <= q));
    wsx.dirty = true;
    wsxSet('wsx-grid', wsxGridHtml(q, p.checked));
    wsxSet('wsx-sum', wsxSummaryText(p));
}

function wsxSetGradePoints(orderNo, value) {
    const grade = wsx?.panel?.grade;
    if (!grade || wsx.busy) return;
    grade.points[orderNo] = value;
    wsx.dirty = true;
}

function wsxClearWrong() {
    const p = wsx && wsx.panel;
    if (!p || p.loading) return;
    p.checked = new Set();
    wsx.dirty = true;
    wsxSet('wsx-grid', wsxGridHtml(p.q, p.checked, p.grade));
    wsxSet('wsx-sum', wsxSummaryText(p));
}

async function wsxStartPending() {
    const detail = wsxDetail();
    const next = detail && detail.rows.find(r => r.pending);
    if (next) await wsxOpenPanel(next.sid, { skipConfirm: true });
}

async function wsxSkipToNext() {
    const detail = wsxDetail();
    const p = wsx.panel;
    if (!detail || !p) return;
    const next = wsExamNextPendingStudent(detail.rows, p.sid);
    if (!next) return;
    if (!wsxConfirmLeave()) return;
    await wsxOpenPanel(next.sid, { skipConfirm: true });
}

/** 저장: payload는 submitOmrResult가 만든다. 응답으로 화면 자료만 고치고 서버에서 전체를 다시 받지 않는다. */
async function wsxSavePanel(goNext) {
    const p = wsx && wsx.panel;
    if (!p || p.loading || wsx.busy || p.gradeConflict) return;
    const req = wsx.reqId;
    const wrongIds = Array.from(p.checked).sort((a, b) => Number(a) - Number(b));
    wsx.busy = true;
    wsxPaint(['actions']);
    let result = null;
    try {
        result = await submitOmrResult({
            sid: p.sid, title: p.title, wrongIds, examDate: p.examDate, sessionId: p.sessionId,
            assignmentId: p.assignmentId, classId: p.classId, archiveFile: p.archiveFile, questionCount: p.q, grade: p.grade
        });
    } catch (e) {
        console.warn('[wsx] save failed', e);
    }
    if (wsxStale(req)) return;
    wsx.busy = false;
    if (!result || !result.success) {
        if (result?.status === 409 && p.grade) {
            p.gradeConflict = true;
            const row = wsx.gradeStatus?.students.find(item => String(item.student_id) === p.sid);
            if (row && result.current) row.grading = result.current;
            wsxPaint(['detail', 'actions']);
            await wsxReload();
        }
        if (wsxStale(req)) return;
        toast(result?.message || '저장실패', 'warn');
        wsxPaint(['detail', 'actions']);
        return;
    }
    const payload = result.payload;
    const existing = wsx.source.sessions.find(s => String(s.id) === String(result.id));
    const row = {
        ...(existing || {}),
        ...(p.grade && payload),
        id: result.id, student_id: payload.student_id, class_id: payload.class_id, exam_title: payload.exam_title,
        exam_date: payload.exam_date, score: payload.score, question_count: payload.question_count,
        archive_file: payload.archive_file || existing?.archive_file || '',
        assignment_id: payload.assignment_id || existing?.assignment_id || ''
    };
    const savedWrongs = result.wrongIds ?? wrongIds;
    toast(result.score == null ? '저장완료 (채점 미완료)' : `저장완료 (${result.score}점)`, 'info');
    if (result.retiredSessionIds?.length) {
        result.retiredSessionIds.forEach(wsExamRemoveSessionFromAppState);
        if (!(await wsxReload())) return;
    }
    if (!result.id) {
        // 서버가 새 세션 ID를 주지 않은 예외 경우에만 이 시험의 기록을 다시 받는다(전체 initial-data는 아니다).
        if (!(await wsxReload())) return;
    } else {
        wsExamApplySavedSession(wsx.source, row, savedWrongs);
        wsExamMirrorSessionToAppState(row, savedWrongs);
        wsxRebuild(result.id);
        if (p.grade) await wsxLoadGradeStatus();
    }
    if (wsxStale(req)) return;
    if (typeof refreshClassroomStatusBoardAfterExamChange === 'function') refreshClassroomStatusBoardAfterExamChange(wsx.classId);
    const detail = wsxDetail();
    const next = goNext && p.isPendingInput && detail ? wsExamNextPendingStudent(detail.rows, p.sid) : null;
    wsx.panelReq += 1;
    wsx.panel = null;
    wsx.dirty = false;
    wsxPaint();
    if (next) await wsxOpenPanel(next.sid, { skipConfirm: true });
    else if (detail && detail.pendingCount === 0 && p.isPendingInput) toast(wsxRosterUnconfirmed(detail.exam) ? '현재 반 입력 후보를 모두 확인했습니다.' : '모든 학생의 성적이 입력되었습니다.', 'info');
}

// ───────────── 삭제·제외·PDF ─────────────

/** 확인 → 요청. 성공 여부만 돌려준다(화면 처리는 부르는 쪽). 옛 deleteExamSession도 이 함수를 쓴다. */
async function wsExamRequestExcludeStudent({ classId, studentId, examTitle, examDate, archiveFile = '', assignmentId = '' }) {
    if (!classId || !examTitle || !examDate || !studentId) return false;
    if (!confirm('출제 대상에서 제외할까요?\n제출 기록은 보존됩니다.')) return false;
    try {
        const r = await api.post('class-exam-assignments/exclude-student', {
            class_id: classId, student_id: studentId, exam_title: examTitle, exam_date: examDate,
            archive_file: archiveFile || '', assignment_id: assignmentId || ''
        });
        if (!r?.success) { toast('출제 대상에서 제외하지 못했습니다.', 'warn'); return false; }
        toast('출제 대상 제외·제출 기록 보존', 'info');
        return true;
    } catch (e) {
        console.warn(e);
        toast('출제 대상에서 제외하지 못했습니다.', 'warn');
        return false;
    }
}

async function wsExamRequestDeleteSession(sessionId) {
    if (!sessionId) return false;
    if (!confirm('이 성적 기록을 삭제하시겠습니까? 오답 정보도 함께 삭제됩니다.')) return false;
    const r = await api.delete('exam-sessions', sessionId);
    if (!r?.success) { toast('삭제 실패', 'warn'); return false; }
    toast('기록이 삭제되었습니다.', 'info');
    return true;
}

async function wsExamRequestDeleteExam({ classId, examTitle, examDate, archiveFile = '', assignmentId = '' }) {
    if (!confirm('이 시험의 제출 기록 전체를 삭제할까요?\n오답 기록도 모두 삭제됩니다.')) return false;
    try {
        const archiveQuery = archiveFile ? `&archive=${encodeURIComponent(archiveFile)}` : '';
        const assignmentQuery = assignmentId ? `&assignment=${encodeURIComponent(assignmentId)}` : '';
        const url = `${CONFIG.API_BASE}/exam-sessions/by-exam?class=${encodeURIComponent(classId)}&exam=${encodeURIComponent(examTitle)}&date=${encodeURIComponent(examDate)}${archiveQuery}${assignmentQuery}`;
        const r = await fetch(url, { method: 'DELETE', headers: { 'Content-Type': 'application/json', ...getAuthHeader() } });
        if (typeof handlePlannerDirectFetchAuthStatus === 'function' && handlePlannerDirectFetchAuthStatus(r)) return false;
        const data = await r.json();
        if (!r.ok || !data.success) { toast('시험 전체삭제 실패', 'warn'); return false; }
        toast('시험 전체 기록이 삭제되었습니다.', 'info');
        return true;
    } catch (e) { console.warn(e); toast('시험 전체삭제 실패', 'warn'); return false; }
}

async function wsxExcludeStudent(sid) {
    const detail = wsxDetail();
    const row = detail && detail.rows.find(r => r.sid === String(sid));
    if (!row) return;
    const req = wsx.reqId;
    const ok = await wsExamRequestExcludeStudent({
        classId: wsx.classId, studentId: row.sid, examTitle: detail.exam.title, examDate: detail.exam.date,
        archiveFile: row.session?.archive_file || detail.archiveFile || '', assignmentId: detail.matchedAssignment?.id || ''
    });
    if (!ok || wsxStale(req)) return;
    // 서버가 배정·제외 목록을 새로 만들 수 있으므로 이 반의 시험 기록만 다시 받는다(전체 initial-data는 아니다).
    wsx.panelReq += 1;
    wsx.panel = null;
    wsx.dirty = false;
    if (!(await wsxReload())) return;
    if (typeof refreshClassroomStatusBoardAfterExamChange === 'function') refreshClassroomStatusBoardAfterExamChange(wsx.classId);
    wsxPaint();
}

function wsxGradeDialog(title, body, action, run) {
    const dialog = document.createElement('dialog');
    dialog.className = 'card';
    dialog.setAttribute('aria-label', title);
    dialog.style.cssText = 'max-width:min(32rem,calc(100vw - 2rem));max-height:85vh;padding:1.25rem;';
    dialog.innerHTML = `<h2>${wsxEsc(title)}</h2><div>${body}</div>
        <form method="dialog"><button type="submit" class="btn">닫기</button>
        ${action ? `<button type="button" class="btn btn-primary" data-grade-action>${wsxEsc(action)}</button>` : ''}</form>`;
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    if (action) dialog.querySelector('[data-grade-action]').onclick = async event => {
        const button = event.currentTarget;
        button.disabled = true;
        try { if (await run(dialog)) dialog.close(); }
        finally { button.disabled = false; }
    };
    document.body.append(dialog);
    dialog.showModal();
    return dialog;
}

function wsxGradeFailure(result, fallback) {
    return result?.status === 409 ? '기록이 바뀌었습니다. 최신 내용을 확인해 주세요.'
        : result?.status === 428 ? '새로고침한 뒤 다시 시도해 주세요.'
            : result?.queued ? '연결 복구 후 다시 저장합니다.' : fallback;
}

async function wsxDoGradeAction(path, data, success, fallback, {
    clearPanel = false, invalidateStudy = false, advance = null, completed = 'applied'
} = {}) {
    if (!wsx || wsx.busy) return false;
    const req = wsx.reqId;
    const aid = wsxAssignmentId(wsxSelectedExam());
    wsx.busy = true;
    wsxPaint(['actions']);
    try {
        let result = await api.post(path, data);
        while (result?.success && advance && ['running', 'aborting'].includes(result.state)) {
            if (wsxStale(req) || aid !== wsxAssignmentId(wsxSelectedExam())) return false;
            result = await advance(result);
        }
        if (wsxStale(req) || aid !== wsxAssignmentId(wsxSelectedExam())) return false;
        if (result?.success && (!advance || result.state === completed)) {
            if (invalidateStudy) delete wsx.selfStudy[aid];
            if (clearPanel) {
                wsx.panelReq += 1;
                wsx.panel = null;
                wsx.dirty = false;
            }
            await wsxReload();
            if (typeof refreshClassroomStatusBoardAfterExamChange === 'function') refreshClassroomStatusBoardAfterExamChange(wsx.classId);
            toast(success, 'info');
            return true;
        }
        if (result?.status === 409 || advance) await wsxReload();
        toast(wsxGradeFailure(result, fallback), 'warn');
    } catch (_) {
        if (advance && !wsxStale(req)) await wsxReload();
        toast(fallback, 'warn');
    } finally {
        if (!wsxStale(req)) {
            wsx.busy = false;
            wsxPaint();
        }
    }
    return false;
}

async function wsxConfirmGrade(sid) {
    const current = wsxDetail()?.rows.find(row => row.sid === String(sid))?.current;
    if (!current?.sid || current.confirmed_at || current.missing_count !== 0) return;
    await wsxDoGradeAction(`exam-sessions/${encodeURIComponent(current.sid)}/confirm`,
        omrGradeMutation(current, { expected: omrGradeVersion(current) }), '확인 완료', '성적을 확인하지 못했습니다.');
}

function wsxLegacyCandidateLabel(candidate) {
    return [candidate.exam_date, candidate.updated_at, candidate.score == null ? '점수 없음' : `${candidate.score}점`,
        candidate.reason, candidate.sid].filter(Boolean).map(wsxEsc).join(' · ');
}

async function wsxChooseLegacyCandidate(detail, row) {
    const aid = detail.matchedAssignment.id;
    const req = wsx.reqId;
    const history = await api.get(omrGradeHistoryPath(aid, row.sid)).catch(() => null);
    if (wsxStale(req) || aid !== wsxAssignmentId(wsxSelectedExam())) return;
    if (!history?.candidates?.length) return toast('이전 제출을 확인하지 못했습니다.', 'warn');
    const options = history.candidates.map(candidate =>
        `<option value="${wsxEsc(candidate.sid)}">${wsxLegacyCandidateLabel(candidate)}</option>`).join('');
    wsxGradeDialog('이전 제출 선택',
        `<p>채점에 사용할 이전 제출을 고르세요. 기존 기록은 변경 이력에 남습니다.</p>
         <label>이전 제출 <select required><option value="">선택</option>${options}</select></label>`,
        '선택한 제출 열기', dialog => {
            const candidate = dialog.querySelector('select').value;
            if (!candidate || aid !== wsxAssignmentId(wsxSelectedExam())) return false;
            wsxOpenPanel(row.sid, { skipConfirm: true, legacyCandidate: candidate });
            return true;
        });
}

function wsxShowReset(assignmentId, studentId, current, submit, candidates = []) {
    const path = omrGradeHistoryPath(assignmentId, studentId);
    const hold = current.state === 'legacy_hold';
    wsxGradeDialog('입력 초기화', '<p>학생이 다시 제출할 수 있습니다. 기존 입력은 변경 이력에 남습니다.</p>' +
        (candidates.length > 1 ? `<p>이전 제출 ${candidates.length}건을 모두 초기화합니다.</p><ul>${candidates.map(candidate => `<li>${wsxLegacyCandidateLabel(candidate)}</li>`).join('')}</ul>` : '') +
        '<label>사유 (선택) <select name="reason"><option value="">기본 사유</option><option>다른 시험지 입력</option><option>채점 오류</option><option>학생 요청</option></select></label>',
    '입력 초기화', dialog => {
        const reason = dialog.querySelector('select').value;
        return submit(hold ? path : path.replace(/grade-history$/, 'reset-input'), omrGradeMutation(current, {
            expected: omrGradeVersion(current), ...(hold && { action: 'teacher_reset' }), ...(reason && { reason })
        }));
    });
}

async function wsxResetInput(sid) {
    const detail = wsxDetail();
    const row = detail?.rows.find(r => r.sid === String(sid));
    if (!row || wsx.busy || !wsxCanResetInput(detail, row) || !wsxConfirmLeave()) return;
    const aid = detail.matchedAssignment.id;
    const req = wsx.reqId;
    const history = row.current && row.current.state !== 'legacy_hold' ? null : await api.get(omrGradeHistoryPath(aid, sid)).catch(() => null);
    if (wsxStale(req) || aid !== wsxAssignmentId(wsxSelectedExam())) return;
    const current = history?.current || row.current;
    if (!current) return toast('현재 기록을 확인하지 못했습니다.', 'warn');
    wsxShowReset(aid, sid, current, async (path, payload) => {
        if (wsxStale(req) || aid !== wsxAssignmentId(wsxSelectedExam())) return false;
        const ok = await wsxDoGradeAction(path, payload, '입력을 초기화했습니다.', '입력을 초기화하지 못했습니다.',
            { clearPanel: true, invalidateStudy: true });
        if (ok) (history?.candidates?.length ? history.candidates.map(candidate => candidate.sid) : [current.sid])
            .filter(Boolean).forEach(wsExamRemoveSessionFromAppState);
        return ok;
    }, history?.candidates);
}

async function wsxGradeHistory(sid) {
    const aid = wsxAssignmentId(wsxSelectedExam());
    if (!aid) return;
    const path = omrGradeHistoryPath(aid, sid);
    const labels = { student_submit: '학생 제출', student_edit: '학생 수정', student_withdraw: '학생 철회',
        teacher_grade: '교사 채점', teacher_confirm: '교사 확인 완료', teacher_reset: '입력 초기화',
        resync: '배점 변경 적용', rollback: '배점 변경 되돌림', backfill: '이전 제출 기록 연결' };
    const dialog = wsxGradeDialog('변경 이력', '<ol data-grade-events></ol><p role="status" data-grade-status></p><button type="button" class="btn" data-grade-more hidden>더 보기</button>');
    const list = dialog.querySelector('[data-grade-events]');
    const info = dialog.querySelector('[data-grade-status]');
    const more = dialog.querySelector('[data-grade-more]');
    let cursor;
    async function load() {
        info.textContent = '변경 이력을 불러오는 중입니다.';
        more.disabled = true;
        const result = await api.get(path + (cursor == null ? '' : `?cursor=${encodeURIComponent(cursor)}`)).catch(() => null);
        if (!dialog.open) return;
        if (result?.success) {
            for (const event of result.events || []) {
                const li = document.createElement('li');
                const at = new Date(event.at);
                const points = event.after?.earned_x100;
                const score = Number.isInteger(points) ? `${ArchiveExamGrading.formatPoints(points)}점${event.after.missing_count ? ' (잠정)' : ''}` : '';
                li.textContent = [labels[event.op] || '기록 변경', score, Number.isNaN(+at) ? '' : at.toLocaleString('ko-KR'), event.reason].filter(Boolean).join(' · ');
                list.append(li);
            }
            cursor = result.next_cursor;
            info.textContent = list.children.length ? '' : '아직 변경 이력이 없습니다.';
            more.hidden = cursor == null;
        } else info.textContent = '변경 이력을 불러오지 못했습니다.';
        more.disabled = false;
    }
    more.onclick = load;
    await load();
}

async function wsxRestoreStudent(sid) {
    const aid = wsxAssignmentId(wsxSelectedExam());
    if (!aid) return;
    await wsxDoGradeAction('class-exam-assignments/restore-student', {
        assignment_id: aid, student_id: sid, operation_identity: crypto.randomUUID()
    }, '출제 대상에 복원했습니다.', '학생을 복원하지 못했습니다.');
}

function wsxBlockedOrders(reasons) {
    try {
        const rows = typeof reasons === 'string' ? JSON.parse(reasons) : reasons;
        return [...new Set((rows || []).flatMap(row => row.order_nos || [row.order_no ?? row.n]).filter(Number.isInteger))].sort((a, b) => a - b);
    } catch {
        return [];
    }
}

async function wsxPreviewGradeSync() {
    const detail = wsxDetail();
    const assignment = detail?.matchedAssignment;
    if (!assignment || wsx.busy) return;
    const req = wsx.reqId;
    const path = `class-exam-assignments/${encodeURIComponent(assignment.id)}/grading/`;
    let input, preview;
    wsx.busy = true;
    try {
        const file = detail.gradeStatus?.grading?.file || detail.gradeStatus?.rubric?.[0]?.file;
        const questions = normalizeOmrQuestionBank(await fetchOmrArchiveQuestionBank(file, 'no-store'));
        if (!questions.length) throw new Error();
        input = { original_payload_json: { questions } };
        preview = await api.post(path + 'resync-preview', input);
    } catch (_) {
        toast('현재 시험지의 배점을 확인하지 못했습니다.', 'warn');
        return;
    } finally {
        if (!wsxStale(req)) wsx.busy = false;
    }
    if (wsxStale(req) || wsxAssignmentId(wsxSelectedExam()) !== assignment.id) return;
    if (!preview?.success) return toast(wsxGradeFailure(preview, '배점 변경을 확인하지 못했습니다.'), 'warn');
    if (preview.blockers?.length) {
        const orders = wsxBlockedOrders(preview.blockers);
        const reasons = {
            CURRENT_SOURCE_SNAPSHOT_REQUIRED: '최신 시험지 원본을 확인할 수 없습니다.',
            LEGACY_HOLD_REVIEW_REQUIRED: '확인이 필요한 이전 제출 기록이 있습니다.',
            TOTAL_NOT_10000: '문항 배점의 합이 100점이 아닙니다.'
        };
        const messages = [...new Set(preview.blockers.map(row => reasons[row.code] || '문항 배점 또는 기존 채점 내용을 확인해 주세요.'))];
        return wsxGradeDialog('배점 반영 확인 필요', `<p>${messages.join(' ')}</p>${orders.length ? `<p>확인할 문항 ${orders.join(', ')}번</p>` : ''}`);
    }
    if (preview.no_change) return toast('현재 시험지와 배점이 같습니다.', 'info');
    const impact = preview.impact;
    const changed = impact.changes.map(row => `<li>${wsxEsc(row.order_no)}번 · ${row.from_x100 == null ? '' : `${row.from_x100 / 100}점 → `}${row.to_x100 / 100}점</li>`).join('');
    const names = new Map(detail.rows.map(row => [row.sid, row.name]));
    const scores = impact.students.map(row => `<li>${wsxEsc(names.get(row.student_id) || '학생')} · ${row.from_earned_x100 / 100}점 → ${row.to_earned_x100 / 100}점${row.missing_count ? ' (잠정)' : ''}</li>`).join('');
    const payload = { ...input, plan_hash: preview.plan_hash, client_mutation_id: crypto.randomUUID() };
    wsxGradeDialog('배점 변경 확인', `<p>출제 대상 ${impact.recipient_count}명 · 다시 계산할 제출 ${impact.students.length}건</p>
        <ul>${changed}</ul>${scores ? `<details><summary>학생별 점수 변화</summary><ul>${scores}</ul></details>` : ''}`,
    '배점 변경 적용', () => !wsxStale(req) && wsxAssignmentId(wsxSelectedExam()) === assignment.id &&
        wsxDoGradeAction(path + 'resync-apply', payload, '변경된 배점을 적용했습니다.', '배점 변경을 적용하지 못했습니다.', {
            invalidateStudy: true, advance: preview.staged ? result => api.post(path + 'jobs/' + encodeURIComponent(result.job_id) + '/resume',
                { plan_hash: result.plan_hash }) : null
        }));
}

async function wsxContinueGradeSync(abort = false) {
    const detail = wsxDetail();
    const id = detail?.gradeStatus?.grading?.job_id;
    const aid = detail?.matchedAssignment?.id;
    if (!id || !aid || wsx.busy || (abort && !confirm('진행 중인 배점 변경을 취소할까요?'))) return;
    const path = `class-exam-assignments/${encodeURIComponent(aid)}/grading/jobs/${encodeURIComponent(id)}`;
    if (abort) {
        const data = { abort: true, client_mutation_id: crypto.randomUUID() };
        await wsxDoGradeAction(path + '/rollback', data, '배점 변경을 취소했습니다.', '배점 변경을 취소하지 못했습니다.', {
            advance: () => api.post(path + '/rollback', data), completed: 'aborted'
        });
        return;
    }
    const result = await api.get(path);
    if (!result?.success) return toast('배점 변경 상태를 확인하지 못했습니다.', 'warn');
    if (aid !== wsxAssignmentId(wsxSelectedExam())) return;
    const data = { plan_hash: result.job.plan_hash };
    await wsxDoGradeAction(path + '/resume', data, '변경된 배점을 적용했습니다.', '배점 변경을 계속하지 못했습니다.', {
        invalidateStudy: true, advance: () => api.post(path + '/resume', data)
    });
}

async function wsxRollbackGradeSync() {
    const detail = wsxDetail();
    const id = detail?.gradeStatus?.rollback_job_id;
    const aid = detail?.matchedAssignment?.id;
    if (!id || !aid || !confirm('이 출제의 배점 변경을 되돌릴까요?')) return;
    await wsxDoGradeAction(`class-exam-assignments/${encodeURIComponent(aid)}/grading/jobs/${encodeURIComponent(id)}/rollback`,
        { client_mutation_id: crypto.randomUUID() }, '이전 배점으로 되돌렸습니다.', '배점 변경을 되돌리지 못했습니다.', { invalidateStudy: true });
}

async function wsxDeleteExam() {
    const detail = wsxDetail();
    if (!detail || detail.exam.isDraft) return;
    const req = wsx.reqId;
    const ok = await wsExamRequestDeleteExam({
        classId: wsx.classId, examTitle: detail.exam.title, examDate: detail.exam.date,
        archiveFile: detail.archiveFile || '', assignmentId: detail.matchedAssignment?.id || ''
    });
    if (!ok || wsxStale(req)) return;
    const gone = new Set(detail.sessions.map(s => String(s.id)));
    gone.forEach(id => wsExamRemoveSessionFromAppState(id));
    wsx.source.sessions = wsx.source.sessions.filter(s => !gone.has(String(s.id)));
    wsx.source.wrongAnswers = wsx.source.wrongAnswers.filter(w => !gone.has(String(w.session_id)));
    if (detail.matchedAssignment?.id) {
        const aid = String(detail.matchedAssignment.id);
        wsx.source.assignments = wsx.source.assignments.filter(a => String(a.id) !== aid);
        wsx.source.exclusions = wsx.source.exclusions.filter(ex => String(ex.assignment_id) !== aid);
    }
    wsx.exams = wsExamBuildExams(wsx.source);
    wsx.selKey = wsxView()[0]?.key || '';
    wsx.panelReq += 1;
    wsx.panel = null;
    wsx.dirty = false;
    wsx.filter = 'all';
    if (typeof refreshClassroomStatusBoardAfterExamChange === 'function') refreshClassroomStatusBoardAfterExamChange(wsx.classId);
    if (!wsx.selKey) wsx.newForm = wsxDefaultNewForm();
    wsxPaint();
}

/** 시험지 PDF 생성 요청. 성공하면 갱신된 배정 행을, 실패하면 null을 돌려준다(옛 regenerateClassExamPdf도 이 함수를 쓴다). */
async function wsExamRequestRegeneratePdf(assignmentId) {
    if (!assignmentId) { toast('출제 정보를 찾을 수 없습니다.', 'warn'); return null; }
    try {
        toast('시험지 PDF를 생성하고 있습니다.', 'info');
        const result = await api.post(`class-exam-assignments/${encodeURIComponent(assignmentId)}/pdf`, {});
        if (result?.assignment?.pdf_status !== 'ready') throw new Error(result?.assignment?.pdf_error || 'PDF 생성 실패');
        toast('시험지 PDF가 준비되었습니다.', 'success');
        return result.assignment;
    } catch (e) {
        console.warn('[class exam pdf] regeneration failed:', e);
        toast(e.message || 'PDF 생성에 실패했습니다.', 'warn');
        return null;
    }
}

async function wsxRegeneratePdf() {
    const detail = wsxDetail();
    const a = detail && detail.matchedAssignment;
    if (!a?.id) return toast('출제 정보를 찾을 수 없습니다.', 'warn');
    const req = wsx.reqId;
    const updated = await wsExamRequestRegeneratePdf(a.id);
    if (!updated || wsxStale(req)) return;
    wsx.source.assignments = wsx.source.assignments.map(x => String(x.id) === String(a.id) ? { ...x, ...updated } : x);
    wsxRebuild();
    wsxPaint(['list', 'detail']);
}

// ───────────── 옛 진입에서 오는 길 ─────────────

/**
 * openOMR(학생 메뉴의 "OMR / 성적 입력", 옛 시험 상세의 [입력]/[수정])이 부르는 길.
 * 처리했으면 true. 반을 알 수 없으면 false를 돌려 옛 "성적 직접 입력" 모달이 대신 열리게 한다.
 */
async function openExamWorkspaceForOmr(sid, title, questionCount, classId, sessionId, archive, returnMode, date, assignmentId) {
    const session = sessionId ? (state.db.exam_sessions || []).find(r => String(r.id || '') === String(sessionId)) : null;
    const mapped = sid ? (state.db.class_students || []).find(m => String(m.student_id) === String(sid)) : null;
    const cid = String(session?.class_id || classId || mapped?.class_id || '');
    if (!cid) return false;
    const examTitle = session?.exam_title || title || '';
    const examDate = session?.exam_date || date || '';
    const examArchive = session?.archive_file || archive || '';
    const requestedAssignmentId = String(assignmentId || '').trim();
    const sessionAssignmentId = String(session?.assignment_id || '').trim();
    if (requestedAssignmentId && sessionAssignmentId && requestedAssignmentId !== sessionAssignmentId) {
        toast('요청한 출제 건과 저장된 결과가 일치하지 않습니다.', 'warn');
        return true;
    }
    const exactAssignmentId = requestedAssignmentId || sessionAssignmentId;
    if (exactAssignmentId || session || (sessionId && examTitle && examDate)) {
        await openExamWorkspace(cid, { select: { title: examTitle, date: examDate, archive: examArchive, assignmentId: exactAssignmentId, sessionId, studentId: sid }, studentId: sid });
    } else if (sid && examTitle && examDate && examArchive) {
        await openExamWorkspace(cid, { select: { title: examTitle, date: examDate, archive: examArchive }, studentId: sid, newExam: { title: examTitle, date: examDate, count: questionCount } });
    } else {
        await openExamWorkspace(cid, { newExam: { title: examTitle || '단원평가', date: examDate || wsxToday(), count: questionCount || 20 }, studentId: sid });
    }
    return true;
}
