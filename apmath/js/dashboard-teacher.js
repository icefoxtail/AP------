/**
 * AP Math OS [js/dashboard-teacher.js]
 * AP 선생님 전용 대시보드 렌더러
 * AP 선생님 화면 전용 — 타 시스템 게이트 없음
 */

function apTeacherRemoveSystemGate() {
    if (typeof document === 'undefined') return;
    document.querySelectorAll('#ap-system-gate, .ap-system-gate, .ap-admin-app-gate, [data-ap-system-gate="true"]').forEach(el => el.remove());
}

let apTeacherExamVisibility = null;
const AP_TEACHER_EXAM_LIMIT = 3;
const AP_TEACHER_EXAM_DATE = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul', dateStyle: 'short', timeStyle: 'short', hourCycle: 'h23',
});

function apTeacherOpenExamWorkspace(classId, assignmentId) {
    const opened = openExamWorkspace(classId, assignmentId ? { select: { assignmentId } } : {});
    if (typeof setModalReturnView === 'function') setModalReturnView({ type: 'dashboard' });
    return opened;
}

function apTeacherExamPanelHtml(panel) {
    const control = globalThis.AssignmentStudentVisibility;
    const items = control && panel.rows?.map(row => {
        const title = typeof getClassroomExamDisplayTitle === 'function'
            ? getClassroomExamDisplayTitle(row) : row.exam_title || '시험지';
        const timestamp = String(row.created_at || '');
        const issuedAt = new Date(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(timestamp)
            ? timestamp.replace(' ', 'T') + 'Z' : timestamp);
        const issuedLabel = Number.isNaN(issuedAt.getTime()) ? '' : AP_TEACHER_EXAM_DATE.format(issuedAt);
        return `<div class="ap-teacher-exam-row">
            <button class="btn ap-teacher-exam-title" type="button"
                onclick="apTeacherOpenExamWorkspace(${apJsArg(panel.classId)}, ${apJsArg(row.id)})">
                <span>${apEscapeHtml(title)}</span>
                ${issuedLabel ? `<span class="ap-teacher-exam-time">출제 ${apEscapeHtml(issuedLabel)}</span>` : ''}
            </button>
            ${control.markup(row, { buttonClass: 'btn apms-unified-quiet', name: title })}
        </div>`;
    }).join('');
    const message = panel.error
        ? '<p role="status">시험을 불러오지 못했습니다. <button type="button" class="btn" onclick="apTeacherRefreshExamVisibility()">다시 시도</button></p>'
        : panel.rows === null ? '<p role="status">시험을 불러오는 중…</p>'
            : !items ? '<p>오늘 출제한 시험과 숨긴 시험이 없습니다.</p>' : '';
    return `${items || ''}${message}
        <button type="button" class="btn ap-teacher-all-exams"
            onclick="apTeacherOpenExamWorkspace(${apJsArg(panel.classId)})">전체 시험 보기</button>`;
}

function apTeacherPaintExams() {
    const open = apTeacherExamVisibility;
    for (const button of document.querySelectorAll('[data-ap-teacher-exam-toggle]')) {
        const el = document.getElementById(button.getAttribute('aria-controls'));
        if (!el) continue;
        const expanded = open?.teacherId === state.auth?.id && open?.classId === button.dataset.apTeacherExamToggle;
        button.setAttribute('aria-expanded', String(expanded));
        el.hidden = !expanded;
        const html = expanded ? apTeacherExamPanelHtml(open) : '';
        if (el.dataset.lastHtml !== html) {
            el.innerHTML = html;
            el.dataset.lastHtml = html;
        }
    }
}

function apTeacherToggleExamPanel(button) {
    const classId = button.dataset.apTeacherExamToggle;
    const teacherId = state.auth?.id;
    if (!teacherId) return;
    const panel = apTeacherExamVisibility;
    apTeacherExamVisibility = panel?.classId === classId && panel.teacherId === teacherId
        ? null : { classId, teacherId, rows: null, kept: new Set(), revision: 0, startedAt: 0, pending: false, error: false };
    apTeacherPaintExams();
    void apTeacherRefreshExamVisibility();
}

async function apTeacherRefreshExamVisibility() {
    const panel = apTeacherExamVisibility;
    if (!panel || panel.teacherId !== state.auth?.id || document.visibilityState === 'hidden' ||
        !document.getElementById(`ap-teacher-exams-${panel.classId}`)) return;
    if (panel.pending || (!panel.error && Date.now() - panel.startedAt < 300)) return;
    panel.pending = true;
    panel.error = false;
    panel.startedAt = Date.now();
    const revision = panel.revision;
    if (panel.rows === null) apTeacherPaintExams();
    const response = await api.get(`class-exam-assignments/student-visibility?class=${encodeURIComponent(panel.classId)}`)
        .catch(() => null);
    panel.pending = false;
    if (apTeacherExamVisibility !== panel || panel.teacherId !== state.auth?.id || panel.revision !== revision) return;
    if (!Array.isArray(response?.assignments)) {
        panel.error = true;
    } else {
        const fetched = response.assignments;
        const fetchedIds = new Set(fetched.map(row => row.id));
        const retained = panel.rows?.filter(row => panel.kept.has(row.id) && !fetchedIds.has(row.id)) || [];
        panel.rows = fetched.slice(0, AP_TEACHER_EXAM_LIMIT - retained.length).concat(retained);
        panel.kept = new Set(panel.rows.filter(row => panel.kept.has(row.id)).map(row => row.id));
    }
    apTeacherPaintExams();
}

if (typeof document !== 'undefined') {
    document.addEventListener?.('click', event => {
        const control = globalThis.AssignmentStudentVisibility;
        const button = control && event.target?.closest?.(control.selector);
        if (!button) return;
        void control.activate(button, (id, hidden) =>
            requestWrite('PATCH', `class-exam-assignments/${encodeURIComponent(id)}/student-visibility`,
                { student_hidden: hidden }, { onlineOnly: true }));
    }, true); // The exam workspace stops bubbling at the modal content.
    document.addEventListener?.('assignment-student-visibility', ({ detail: saved }) => {
        const panel = apTeacherExamVisibility;
        const row = panel?.rows?.find(item => item.id === saved.id);
        if (row) {
            panel.kept.add(row.id);
            row.student_hidden = saved.student_hidden;
            panel.revision++;
        }
        if (typeof wsx !== 'undefined' && wsx?.source) {
            const assignment = wsx.source.assignments.find(item => item.id === saved.id);
            if (assignment) assignment.student_hidden = saved.student_hidden;
            if (wsx.gradeStatus?.assignment?.id === saved.id) wsx.gradeStatus.assignment.student_hidden = saved.student_hidden;
        }
    });
    document.addEventListener?.('visibilitychange', apTeacherRefreshExamVisibility);
    if (typeof window !== 'undefined') window.addEventListener?.('focus', apTeacherRefreshExamVisibility);
}

function renderTeacherDashboardView() {
    if (!state) return;

    state.ui.currentClassId = null;
    if (typeof document !== 'undefined') {
        document.body.classList.add('ap-teacher-dashboard-mode');
        document.body.classList.remove('ap-owner-dashboard-bg');
        apTeacherRemoveSystemGate();
    }
    if (typeof renderAppDrawer === 'function') {
        renderAppDrawer();
    }

    const data = computeDashboardData();
    const root = document.getElementById('app-root');
    if (!root.querySelector?.('[data-ap-teacher-exam-toggle]')) apTeacherExamVisibility = null;

    if (typeof injectDashboardRedesignStyles === 'function') injectDashboardRedesignStyles();

    const allActiveClasses = sortClassesForDashboard((state.db.classes || []).filter(c => Number(c.is_active) !== 0));
    const visibleClasses = allActiveClasses.filter(c => typeof isClassVisibleForCurrentTeacher === 'function' ? isClassVisibleForCurrentTeacher(c) : true);

    const shortcutPanel = `
        <section class="ap-dash-quick-panel" style="margin-top:0;" aria-label="출석부 시간표 아카이브">
            <div class="ap-dash-quick-grid">
                <button class="ap-dash-quick-card" type="button"
                        onclick="if(typeof openAttendanceLedger === 'function') openAttendanceLedger(); else toast('불러오기 실패','warn');">
                    <span class="ap-dash-quick-title">출석부</span>
                </button>
                <button class="ap-dash-quick-card" type="button"
                        onclick="if(typeof openLiveTimetable === 'function') openLiveTimetable(); else if(typeof renderTimetable === 'function') renderTimetable(); else toast('불러오기 실패','warn');">
                    <span class="ap-dash-quick-title">시간표</span>
                </button>
                <button class="ap-dash-quick-card" type="button" onclick="openDashboardArchiveWindow(event);">
                    <span class="ap-dash-quick-title">아카이브</span>
                </button>
            </div>
        </section>
    `;

    const todayJournalCard = typeof renderTodayJournalCard === 'function' ? renderTodayJournalCard(data) : '';
    const todoSections = typeof renderTodoSections === 'function' ? renderTodoSections() : '';

    if (!state.ui.dashboardClassTab) state.ui.dashboardClassTab = 'all';

    // E. 학급관리 탭 — 학교급이 단일이면 탭 숨김, 사라진 자리에 구분선
    const hasMiddle = visibleClasses.some(c => isMiddleSchoolClass(c));
    const hasHigh = visibleClasses.some(c => !isMiddleSchoolClass(c));
    const isMultiGrade = hasMiddle && hasHigh;
    const tab = isMultiGrade ? state.ui.dashboardClassTab : 'all';

    const tabBtn = (key, label) => `<button class="btn" style="flex:1; height:44px; min-height:44px; max-height:44px; padding:0 12px; border-radius:10px; font-size:13px; font-weight:500; background:${tab === key ? 'var(--surface)' : 'transparent'}; color:${tab === key ? 'var(--text)' : 'var(--secondary)'}; box-shadow:${tab === key ? '0 1px 2px rgba(0,0,0,0.05)' : 'none'}; border:none;" onclick="state.ui.dashboardClassTab='${key}'; renderDashboard()">${label}</button>`;

    const tabHtml = isMultiGrade ? `
        <div class="ap-dashboard-tabbar" style="display:flex; gap:8px; background:var(--surface-2); padding:4px; border-radius:12px; margin-bottom:12px;">
            ${tabBtn('all', '전체')}${tabBtn('middle', '중등')}${tabBtn('high', '고등')}
        </div>
    ` : `<div style="border-bottom:1px solid var(--border); margin-bottom:16px;"></div>`;

    const filteredClasses = visibleClasses.filter(c => {
        if (tab === 'middle') return isMiddleSchoolClass(c);
        if (tab === 'high') return !isMiddleSchoolClass(c);
        return true;
    });

    const classStatus = `
        <section class="ap-dash-card">
            <h3 class="ap-dash-card__title">반 관리</h3>
            ${tabHtml}
            <div class="ap-dashboard-class-list" style="display:flex; flex-direction:column; gap:8px;">${filteredClasses.map(c => {
                const summary = renderClassSummaryCard(c, data);
                if (!summary) return '';
                const classId = apEscapeHtml(String(c.id));
                return `<div class="ap-teacher-class">
                    <div class="ap-teacher-class-line">
                        ${summary}
                        <button type="button" class="btn apms-unified-quiet ap-teacher-exam-toggle"
                            aria-expanded="false" aria-controls="ap-teacher-exams-${classId}"
                            aria-label="${apEscapeHtml(c.name || '')} 시험 공개"
                            data-ap-teacher-exam-toggle="${classId}" onclick="apTeacherToggleExamPanel(this)">시험 공개</button>
                    </div>
                    <div id="ap-teacher-exams-${classId}" class="ap-teacher-exam-list" data-ap-teacher-exams="${classId}" hidden></div>
                </div>`;
            }).join('')}</div>
        </section>
    `;

    root.innerHTML = `<style>body.ap-teacher-dashboard-mode #ap-system-gate, body.ap-teacher-dashboard-mode .ap-system-gate, body.ap-teacher-dashboard-mode [data-ap-system-gate="true"]{display:none!important;}</style><div class="ap-dashboard-shell ap-dash-redesign">
        ${shortcutPanel}
        <div class="ap-dash-grid">
            <div class="ap-dash-main">
                ${classStatus}
            </div>
            <div class="ap-dash-side">
                ${todayJournalCard}
                ${todoSections}
                <div id="dashboard-onboarding-panel-root"></div>
            </div>
        </div>
    </div>`;

    if (apTeacherExamVisibility?.teacherId !== state.auth?.id ||
        (apTeacherExamVisibility && !document.getElementById(`ap-teacher-exams-${apTeacherExamVisibility.classId}`))) {
        apTeacherExamVisibility = null;
    }
    if (apTeacherExamVisibility) {
        apTeacherPaintExams();
        void apTeacherRefreshExamVisibility();
    }

    if (typeof queueDashboardOnboardingTasksLoad === 'function') {
        queueDashboardOnboardingTasksLoad();
    }

    if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(apTeacherRemoveSystemGate);
    }
    if (typeof setTimeout === 'function') {
        setTimeout(apTeacherRemoveSystemGate, 0);
    }
}
