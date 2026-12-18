/**
 * AP Math OS [js/timetable.js]
 * 시간표 - 기존 반 카드 데이터 기반 PC 풀스크린 엑셀형 시간표
 * 원본 데이터: state.allDb / state.db
 * 새 DB 테이블 없음. timetable_cells / timetable_cell_students 생성 금지.
 *
 * 반영 사항:
 * - 시간표 내부 햄버거 제거
 * - 모바일 가로 드래그 유지
 * - 탭 토글 전역 함수(window.ttSetSection, window.ttSetMyOnly) 분리로 호출 오류 해결
 * - 모바일/PC 공통으로 JS 실측 기반으로 화면 하단까지 표를 꽉 채우도록 통합 (applyTimetableFit)
 * - 중등부/고등부는 표시 교사 목록 기준으로 열을 생성
 * - 내 반 보기는 현재 로그인 교사 열만 남기고 다른 교사 열 제거
 * - 원장/admin은 내 반 보기 비활성화, 전체 보기 고정
 * - 모바일은 중등/고등, 전체보기/내반보기 모두 148px 고정
 * - 내 반 보기는 teacher_name과 현재 로그인 이름(t1->박준성 명시적 매핑 포함)만으로 필터링
 * - 전체보기 버튼 좌측 마진(margin-left: auto) 제거로 탭 스크롤 간섭 방지
 * - 와이드 모니터 해상도 대응(1440px 상한 및 가운데 정렬) 적용
 */

// ────────────────────────────────────────────
// 설정
// ────────────────────────────────────────────

var TIMETABLE_STUDENT_SLOT_COUNT = 8;
var TIMETABLE_FIXED_TEACHERS = ['정겨운', '정의한', '박준성'];
// 개편안에서 반이 없는 학생(미배정)을 서버가 저장하는 표식값. 서버 timetable-versions.js와 같아야 한다.
var TIMETABLE_UNASSIGNED_ID = '__unassigned__';
var TIMETABLE_MIDDLE_DAY_GROUPS = ['mwf', 'ttf'];
var TIMETABLE_MIDDLE_PERIODS = [
    { key: '1교시', label: '1교시', time: '4:50~6:20' },
    { key: '2교시', label: '2교시', time: '6:30~8:00' },
    { key: '3교시', label: '3교시', time: '8:00~9:30' }
];
var TIMETABLE_MIDDLE_DAY_GROUP_DAYS = {
    mwf: ['mon', 'wed', 'fri'],
    ttf: ['tue', 'thu', 'fri']
};
var TIMETABLE_MIDDLE_PERIOD_TIMES = {
    '1교시': { start: '16:50', end: '18:20', legacy: '1교시 4:50~6:20' },
    '2교시': { start: '18:30', end: '20:00', legacy: '2교시 6:30~8:00' },
    '3교시': { start: '20:00', end: '21:30', legacy: '3교시 8:00~9:30' }
};
var TIMETABLE_ELEMENTARY_DAYS = ['mon', 'wed', 'fri'];
var TIMETABLE_ELEMENTARY_TIME = { start: '15:10', end: '16:40', legacy: '15:10~16:40' };
var TIMETABLE_HIGH_GRADES = ['고1', '고2', '고3'];
var TIMETABLE_FIT_BOUND = false;
var TIMETABLE_FIT_TIMER = null;
var TIMETABLE_RENDER_CONTEXT = null;

function getTimetableMonthArchiveState() {
    if (typeof state === 'undefined') return { active: false, months: [], monthKey: '', detail: null, virtualDb: null, loading: false };
    if (!state.ui) state.ui = {};
    if (!state.ui.timetableMonthArchive) {
        state.ui.timetableMonthArchive = { active: false, months: [], monthKey: '', detail: null, virtualDb: null, loading: false };
    }
    return state.ui.timetableMonthArchive;
}

function isTimetableMonthArchiveMode() {
    var archive = getTimetableMonthArchiveState();
    return !!(archive && archive.active && archive.virtualDb);
}

// ────────────────────────────────────────────
// 렌더링 성능 캐시
// ────────────────────────────────────────────

function getTimetableRenderContext() {
    return TIMETABLE_RENDER_CONTEXT && TIMETABLE_RENDER_CONTEXT.active ? TIMETABLE_RENDER_CONTEXT : null;
}

function _ttMapPush(map, key, value) {
    key = String(key || '');
    if (!key) return;
    if (!map[key]) map[key] = [];
    map[key].push(value);
}

function getTimetableMiddleCellKey(dayGroup, teacherName, periodKey) {
    return [String(dayGroup || ''), String(teacherName || ''), String(periodKey || '')].join('|');
}

function getTimetableHighCellKey(teacherName, grade) {
    return [String(teacherName || ''), String(grade || '')].join('|');
}

function getTimetableClassesForMiddleCell(dayGroup, teacherName, periodKey, fallbackClasses) {
    var ctx = getTimetableRenderContext();
    var key = getTimetableMiddleCellKey(dayGroup, teacherName, periodKey);
    if (ctx && ctx.middleCellClasses && ctx.middleCellClasses[key]) {
        return ctx.middleCellClasses[key].slice();
    }
    return (Array.isArray(fallbackClasses) ? fallbackClasses : []).filter(function(cls) {
        return getTimetablePlacementRows(cls).some(function(row) {
            return row.day_group === dayGroup &&
                   row.teacher_name === teacherName &&
                   row.period_key === periodKey;
        });
    });
}

function getTimetableClassesForHighCell(teacherName, grade, fallbackClasses) {
    var ctx = getTimetableRenderContext();
    var key = getTimetableHighCellKey(teacherName, grade);
    if (ctx && ctx.highCellClasses && ctx.highCellClasses[key]) {
        return ctx.highCellClasses[key].slice();
    }
    return (Array.isArray(fallbackClasses) ? fallbackClasses : []).filter(function(cls) {
        return getTimetableClassTeacherName(cls) === teacherName && getTimetableHighGrade(cls) === grade;
    });
}

function buildTimetableRenderContext(allClasses, sectionClasses, section, visibleTeachers) {
    var ctx = {
        active: true,
        section: section || 'middle',
        visibleTeachers: Array.isArray(visibleTeachers) ? visibleTeachers.slice() : [],
        classesById: {},
        slotRowsByClassId: {},
        placementRowsByClassId: {},
        studentsById: null,
        classStudentsWithInfoByClassId: {},
        middleCellClasses: {},
        highCellClasses: {},
        unmappedMiddleCount: 0
    };

    (Array.isArray(allClasses) ? allClasses : []).forEach(function(cls) {
        if (!cls || !cls.id) return;
        ctx.classesById[String(cls.id)] = cls;
        if (cls.version_class_id) ctx.classesById[String(cls.version_class_id)] = cls;
        if (cls.source_class_id && !ctx.classesById[String(cls.source_class_id)]) ctx.classesById[String(cls.source_class_id)] = cls;
    });

    var previousContext = TIMETABLE_RENDER_CONTEXT;
    TIMETABLE_RENDER_CONTEXT = ctx;

    (Array.isArray(sectionClasses) ? sectionClasses : []).forEach(function(cls) {
        if (!cls || !cls.id) return;

        if (section === 'middle') {
            var rows = getTimetablePlacementRows(cls);
            var invalid = !rows.length || rows.some(function(row) {
                return TIMETABLE_MIDDLE_DAY_GROUPS.indexOf(row.day_group) === -1 ||
                    ctx.visibleTeachers.indexOf(row.teacher_name) === -1 ||
                    !row.period_key;
            });
            if (invalid) ctx.unmappedMiddleCount += 1;

            rows.forEach(function(row) {
                if (!row || TIMETABLE_MIDDLE_DAY_GROUPS.indexOf(row.day_group) === -1 || !row.period_key) return;
                _ttMapPush(ctx.middleCellClasses, getTimetableMiddleCellKey(row.day_group, row.teacher_name, row.period_key), cls);
            });
        } else {
            _ttMapPush(ctx.highCellClasses, getTimetableHighCellKey(getTimetableClassTeacherName(cls), getTimetableHighGrade(cls)), cls);
        }
    });

    TIMETABLE_RENDER_CONTEXT = previousContext;
    return ctx;
}


// ────────────────────────────────────────────
// 와이드 모드 및 CSS
// ────────────────────────────────────────────

function enterTimetableWideMode() {
    var root = document.getElementById('app-root');
    var main = root ? root.closest('main') : null;
    if (main) main.classList.add('ap-timetable-wide-main');
}

function leaveTimetableWideMode() {
    var main = document.querySelector('main.ap-timetable-wide-main');
    if (main) main.classList.remove('ap-timetable-wide-main');
}

function installTimetableStyle() {
    if (document.getElementById('ap-timetable-style')) return;

    var style = document.createElement('style');
    style.id = 'ap-timetable-style';
    style.textContent = [
        '@media (min-width:901px) {',
        '  main.ap-timetable-wide-main { max-width: 1440px !important; width:calc(100vw - 56px) !important; margin: 0 auto !important; padding-left:24px !important; padding-right:24px !important; }',
        '  body.ap-drawer-expanded main.ap-timetable-wide-main { width:calc(100vw - 260px) !important; margin: 0 auto !important; }',
        '}',
        '#timetable-root { max-width:none !important; width:100% !important; overflow:hidden; padding-bottom:0 !important; }',
        '.tt-page-title { font-size:17px; font-weight:700; color:var(--text); min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }',
        '.tt-tab-row { display:flex; align-items:center; gap:8px; padding:4px 0 14px; }',
        '.tt-tab-scroll { flex:1; min-width:0; display:flex; align-items:center; gap:8px; overflow-x:auto; -webkit-overflow-scrolling:touch; white-space:nowrap; scrollbar-width:none; }',
        '.tt-tab-scroll::-webkit-scrollbar { display:none; }',
        '.tt-tab-scroll .tab-btn, .tt-print-btn { flex:0 0 auto; white-space:nowrap; min-width:auto; padding:10px 16px; font-size:13px; font-weight:600; border-radius:8px; border:1px solid rgba(0,0,0,0.06); background:var(--surface); color:var(--secondary); transition:all 0.2s; cursor:pointer; font-family:inherit; }',
        '.tt-tab-scroll .tab-btn.active { background:var(--text); color:var(--surface); border-color:var(--text); font-weight:700; }',
        '.tt-print-btn { margin-left:auto; font-weight:800; color:var(--primary); background:rgba(26,92,255,0.07); border-color:rgba(26,92,255,0.16); }',
        '.tt-month-nav { display:flex; align-items:center; gap:4px; margin-left:auto; min-width:0; }',
        '.tt-month-icon { width:30px; height:30px; border:1px solid rgba(0,0,0,0.08); border-radius:8px; background:var(--surface); color:var(--secondary); font-size:18px; font-weight:800; cursor:pointer; }',
        '.tt-month-select { height:30px; max-width:118px; border:1px solid rgba(0,0,0,0.08); border-radius:8px; background:var(--surface); color:var(--text); font:inherit; font-size:12px; font-weight:700; padding:0 6px; }',
        '.tt-month-label { font-size:12px; font-weight:800; color:var(--secondary); white-space:nowrap; }',
        '.tt-search-wrap { flex:0 1 240px; min-width:180px; display:flex; align-items:center; gap:6px; min-height:38px; padding:0 9px 0 12px; border:1px solid rgba(0,0,0,0.08); border-radius:8px; background:var(--surface); }',
        '.tt-search-input { flex:1; min-width:0; border:0; outline:0; background:transparent; color:var(--text); font:inherit; font-size:13px; font-weight:600; }',
        '.tt-search-input::placeholder { color:var(--secondary); font-weight:600; }',
        '.tt-search-clear { flex:0 0 auto; width:22px; height:22px; border:0; border-radius:50%; background:var(--surface-2); color:var(--secondary); cursor:pointer; font-size:14px; font-weight:800; line-height:20px; padding:0; }',
        '@media (hover: hover) { .tt-search-clear:hover { color:var(--text); background:rgba(0,0,0,0.08); } }',
        '@media (max-width:640px) { .tt-tab-row { align-items:flex-start; flex-wrap:wrap; } .tt-tab-scroll { flex-basis:100%; } .tt-search-wrap { flex:1 1 100%; order:2; } .tt-print-btn { padding-left:14px; padding-right:14px; } }',

        '.tt-table-wrap { overflow-x:auto; overflow-y:hidden; border-radius:8px; border:1px solid rgba(0,0,0,0.08); background:var(--surface); -webkit-overflow-scrolling:touch; }',
        '@media (max-width:900px) { .tt-table-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; } }',
        '.tt-table { border-collapse:collapse; background:var(--surface); font-family:inherit; table-layout:fixed; width:auto; height:100%; }',
        '.tt-table tbody { overflow:hidden; }',
        '.tt-table-middle, .tt-table-high { width:auto; min-width:auto; }',
        '.tt-row-fixed { height:auto; min-height:0; }',

        '.tt-card { background:var(--surface); border:1px solid rgba(0,0,0,0.06); border-radius:8px; padding:6px 8px; margin-bottom:4px; width:100%; min-height:auto; display:flex; flex-direction:column; box-sizing:border-box; overflow:hidden; transition:border-color 0.2s, transform 0.2s; gap:2px; }',
        '.tt-card-grade-m1 { background:#F0F7FF; border-color:rgba(0,122,255,0.16); }',
        '.tt-card-grade-m2 { background:#F4FBF3; border-color:rgba(52,168,83,0.18); }',
        '.tt-card-grade-m3 { background:#FFF7EA; border-color:rgba(255,149,0,0.20); }',
        '.tt-card-grade-h1 { background:#FFF1F3; border-color:rgba(255,45,85,0.18); }',
        '.tt-card-grade-h2 { background:#F6F1FF; border-color:rgba(88,86,214,0.18); }',
        '.tt-card-grade-h3 { background:#EEF9F8; border-color:rgba(0,150,136,0.18); }',
        '@media (hover: hover) { .tt-card:hover { border-color:rgba(0,0,0,0.18); transform:translateY(-1px); box-shadow:0 2px 6px rgba(0,0,0,0.02); } }',
        '.tt-card-hdr { display:flex; align-items:center; gap:4px; margin-bottom:2px; flex-shrink:0; }',
        '.tt-cls-name { font-size:13px; font-weight:700; color:var(--text); cursor:pointer; flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; line-height:1.2; letter-spacing:-0.2px; }',
        '.tt-cls-name:hover { color:var(--primary); text-decoration:underline; }',
        '.tt-book { flex-shrink:0; display:flex; flex-direction:column; gap:1px; margin-bottom:2px; }',
        '.tt-book-line { font-size:10px; color:var(--text-soft); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; line-height:1.2; letter-spacing:-0.2px; }',
        '.tt-progress { font-size:10px; color:var(--primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; flex-shrink:0; display:block; line-height:1.2; letter-spacing:-0.2px; }',
        '.tt-std-list { display:grid; grid-template-columns:1fr 1fr; row-gap:2px; column-gap:4px; margin-top:2px; flex:1 1 auto; min-height:0; }',
        '.tt-std-slot { min-width:0; min-height:18px; display:flex; align-items:center; justify-content:flex-start; border-radius:4px; overflow:hidden; }',
        '.tt-std-name { display:block; width:100%; min-width:0; font-size:12px; font-weight:600; color:var(--text-soft); cursor:pointer; padding:2px 3px; border-radius:4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; text-align:left; line-height:1.2; letter-spacing:-0.2px; }',
        '@media (hover: hover) { .tt-std-name:hover { background:var(--surface-2); color:var(--text); } }',
        '.tt-status-student-chip.tt-new, .tt-std-name.tt-new { color:#1A5CFF !important; }',
        '.tt-status-student-chip.tt-leave, .tt-std-name.tt-leave { color:#FF8C00 !important; }',
        '.tt-status-student-chip.tt-withdrawn, .tt-std-name.tt-withdrawn { color:#F9A8B8 !important; background:transparent !important; border:0 !important; text-decoration:none !important; }',
        '.tt-std-name.tt-search-hit { background:#FFE66D !important; color:#111827 !important; box-shadow:0 0 0 2px rgba(245,158,11,0.45) inset; font-weight:900; }',
        '.tt-tab-row-draft { flex-wrap:wrap; }',
        '.tt-tab-row-draft .tt-tab-scroll { flex:1 1 auto; }',
        '.tt-draft-actions { display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-end; gap:6px; min-width:0; }',
        '.tt-draft-actions .btn { min-height:28px; white-space:nowrap; }',
        '.tt-draft-actions input[type="date"] { height:28px; }',
        '.tt-draft-actions-title { font-size:12px; font-weight:800; color:var(--text); white-space:nowrap; }',
        '.tt-draft-actions-status { font-size:11px; font-weight:700; color:var(--secondary); white-space:nowrap; }',
        '@media (max-width:640px) { .tt-draft-actions { flex:1 1 100%; justify-content:flex-start; } .tt-draft-actions .btn { min-height:36px; } .tt-draft-actions input[type="date"] { height:36px; } .tt-draft-actions-title { flex:1 1 100%; white-space:normal; overflow-wrap:anywhere; } .tt-print-btn { margin-left:0; } }',
        '.tt-draft-bar { display:flex; flex-wrap:wrap; align-items:center; gap:6px 10px; padding:10px 12px; margin-bottom:10px; border:1px solid var(--border); background:var(--surface); border-radius:10px; font-size:12px; font-weight:700; color:var(--text); line-height:1.5; box-sizing:border-box; max-width:100%; min-width:0; }',
        '.tt-draft-bar > span { min-width:0; overflow-wrap:anywhere; }',
        '.tt-draft-bar .tt-draft-bar-actions { margin-left:auto; display:flex; gap:6px; flex-shrink:0; }',
        '.tt-un-chip { display:inline-block; font-size:12px; font-weight:600; padding:3px 10px; min-height:24px; line-height:18px; border:1px solid var(--border); border-radius:999px; background:var(--surface-2); color:var(--text); cursor:pointer; max-width:100%; overflow-wrap:anywhere; }',
        '.tt-un-chip[draggable="true"] { cursor:grab; }',
        '#tt-unassigned-bar.tt-drop-ready { border-color:rgba(26,92,255,0.45); background:rgba(26,92,255,0.03); }',
        '.tt-card-del { flex-shrink:0; border:0; background:transparent; color:var(--secondary); font-size:12px; font-weight:600; line-height:1; padding:3px 4px; border-radius:4px; cursor:pointer; font-family:inherit; }',
        '@media (hover: hover) { .tt-card-del:hover { color:var(--text); background:var(--surface-2); } }',
        '.tt-std-name[draggable="true"] { cursor:grab; }',
        '.tt-std-name[draggable="true"]:active { cursor:grabbing; }',
        '.tt-std-empty { display:block; width:100%; min-height:18px; border:1px dashed rgba(0,0,0,0.1); border-radius:4px; cursor:pointer; background:transparent; color:var(--secondary); font-size:10.5px; font-weight:600; line-height:16px; text-align:left; padding:0 3px; font-family:inherit; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; grid-column:span 2; letter-spacing:-0.2px; }',
        '@media (hover: hover) { .tt-std-empty:hover { color:var(--primary); border-color:rgba(26,92,255,0.3); background:rgba(26,92,255,0.03); } }',
        '.tt-std-slot-more { display:flex; align-items:center; justify-content:flex-start; width:100%; min-height:18px; font-size:11px; font-weight:700; color:var(--primary); background:rgba(26,92,255,0.05); border-radius:4px; cursor:pointer; padding:0 3px; box-sizing:border-box; grid-column:span 2; letter-spacing:-0.2px; }',
        '.tt-card.tt-drop-ready { border-color:rgba(26,92,255,0.45); background:rgba(26,92,255,0.03); }',
        '.tt-card[draggable="true"] { cursor:grab; }',
        '.tt-card[draggable="true"]:active { cursor:grabbing; }',
        '.tt-cell-drop-ready { outline:2px solid rgba(26,92,255,0.32); outline-offset:-2px; background:rgba(26,92,255,0.04) !important; }',
        '.tt-add-class-cell { width:100%; min-height:30px; border:1px dashed rgba(26,92,255,0.28); border-radius:6px; background:rgba(26,92,255,0.035); color:var(--primary); font-size:11px; font-weight:800; cursor:pointer; font-family:inherit; }',
        '@media (hover: hover) { .tt-add-class-cell:hover { background:rgba(26,92,255,0.08); } }',
        '.tt-row-label { font-weight:700; font-size:13px; color:var(--text); text-align:center; white-space:nowrap; letter-spacing:-0.3px; line-height:1.3; }',
        '.tt-row-sublabel { font-size:10px; color:var(--secondary); text-align:center; margin-top:2px; white-space:nowrap; letter-spacing:-0.2px; line-height:1.3; }',
        '.tt-high-draft-workspace { display:grid; gap:10px; align-items:start; }',
        '@media (min-width:1200px) { .tt-high-draft-workspace { grid-template-columns:repeat(2, minmax(0, 1fr)); } }',
        '.tt-high-draft-workspace .tt-card[draggable="true"], .tt-high-draft-workspace .tt-high-time-chip[draggable="true"] { cursor:grab; }',
        '.tt-high-week-table tbody th { text-align:center; }',
        '.tt-high-draft-control { display:flex; flex-wrap:wrap; align-items:center; gap:6px; padding:6px 8px; color:var(--secondary); font-size:13px; }',
        '.tt-high-place-btn, .tt-high-time-chip, .tt-high-time-form .btn { min-height:44px; white-space:normal; }',
        '.tt-high-place-btn[aria-pressed="true"] { border-color:var(--primary); color:var(--primary); }',
        '.tt-high-day-cell { height:40px; padding:4px 6px; vertical-align:top; border:1px solid var(--border); }',
        '.tt-high-day-cell .tt-high-time-chip { width:100%; margin:0 0 4px; padding:6px; display:flex; flex-direction:column; align-items:start; text-align:left; }',
        '.tt-high-time-chip span { font-size:12px; color:var(--secondary); }',
        '.tt-high-day-cell .tt-high-drop-button[hidden], .tt-high-time-actions button[hidden] { display:none; }',
        '.tt-high-time-editor-row td { padding:6px; }',
        '.tt-high-time-form { box-sizing:border-box; position:sticky; left:6px; display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; width:min(100%, 420px, calc(100vw - 56px)); padding:10px; background:var(--surface-2); border-radius:8px; }',
        '.tt-high-time-form strong, .tt-high-form-wide, .tt-high-time-actions, .tt-high-time-error { grid-column:1 / -1; }',
        '.tt-high-time-form label { display:grid; gap:3px; font-size:12px; }',
        '.tt-high-time-form input, .tt-high-time-form select { box-sizing:border-box; width:100%; min-width:0; min-height:44px; padding:4px 6px; border:1px solid var(--control-border); border-radius:8px; color:var(--text); background:var(--surface); font-size:16px; }',
        '.tt-high-time-actions { display:flex; flex-wrap:wrap; gap:4px; }',
        '.tt-high-time-error { color:var(--error); font-size:12px; }',
        '#timetable-root[data-section="high"] .tt-draft-conflict-check { display:none; }',
        '.tt-high-class-wrap { display:flex; flex-direction:column; gap:2px; margin-bottom:4px; }',
        '.tt-card-grade-el { border-top:3px solid #057c71; }',
        '.tt-card-grade-el .tt-card-hdr { background:#e5f5ef; color:#12554b; }',
        '#timetable-root[data-section="elementary"] .tt-high-class-meta { color:#10695d; font-size:13px; line-height:1.5; padding:6px 4px; font-weight:700; }',
        '#timetable-root[data-section="elementary"] .tt-high-class-meta-line { white-space:normal; overflow-wrap:anywhere; }',
        '#timetable-root[data-section="elementary"] .tt-high-class-table { min-height:180px; }',
        '#timetable-root[data-section="elementary"] .tt-high-class-table .tt-card { padding:10px; }',
        '.tt-card-grade-el .tt-card-hdr { padding:6px; border-radius:6px; }',
        '.tt-card-grade-el .tt-std-list { grid-template-columns:repeat(auto-fit,minmax(min(100%,124px),1fr)); gap:5px; }',
        '.tt-card-grade-el .tt-std-name, .tt-card-grade-el .tt-std-empty { line-height:1.6; min-height:29px; white-space:normal; overflow-wrap:anywhere; }',
        '.tt-card-grade-el .tt-std-empty:after { content:" 학생 추가"; }',
        '.tt-card-grade-el .tt-elementary-note { grid-column:1/-1; word-break:keep-all; }',
        '.tt-high-draft-workspace .tt-table-wrap { min-width:0; }',
        '@media(max-width:900px) { #timetable-root .tt-title-line { flex-wrap:wrap; } #timetable-root .tt-tab-scroll { flex-wrap:wrap; gap:5px; } #timetable-root .tt-tab-scroll .tab-btn { padding:9px 11px; } }',
        '@media(max-width:1199px) { #timetable-root[data-section="elementary"] .tt-high-draft-workspace { grid-template-columns:minmax(0,1fr); } }',
        '#timetable-root[data-section="elementary"] .tt-high-class-wrap { min-height:0; }',
        '.tt-elementary-note { color:var(--secondary); font-size:12px; padding:6px; line-height:1.5; }',
        '.tt-high-class-wrap:last-child { margin-bottom:0; }',
        '.tt-high-class-meta { font-size:10px; font-weight:700; color:var(--secondary); line-height:1.2; padding:0 2px 2px; white-space:normal; word-break:keep-all; letter-spacing:-0.2px; }',
        '.tt-high-class-meta-line { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }'
    ].join('\n');

    document.head.appendChild(style);
}

// ────────────────────────────────────────────
// 화면 핏 (PC/모바일 공통)
// ────────────────────────────────────────────

function scheduleTimetableFit() {
    clearTimeout(TIMETABLE_FIT_TIMER);
    TIMETABLE_FIT_TIMER = setTimeout(function() {
        applyTimetableFit();
        setTimeout(applyTimetableFit, 120);
    }, 0);
}

function bindTimetableFitEvents() {
    if (TIMETABLE_FIT_BOUND) return;
    TIMETABLE_FIT_BOUND = true;

    window.addEventListener('resize', scheduleTimetableFit);
    window.addEventListener('orientationchange', function() {
        setTimeout(scheduleTimetableFit, 250);
    });
}

function applyTimetableFit() {
    var root = document.getElementById('timetable-root');
    var wrap = document.querySelector('#timetable-grid-wrapper .tt-table-wrap');
    var table = wrap ? wrap.querySelector('.tt-table') : null;
    var thead = table ? table.querySelector('thead') : null;
    var rows = table ? Array.prototype.slice.call(table.querySelectorAll('tbody .tt-row-fixed')) : [];

    if (!root || !wrap || !table) return;

    applyTimetableResponsiveWidth();
    if (!rows.length) return;
    if (root.dataset.section === 'elementary') {
        wrap.style.overflowY = 'auto';
        return;
    }

    var viewportHeight = (window.visualViewport && window.visualViewport.height)
        ? window.visualViewport.height
        : (window.innerHeight || document.documentElement.clientHeight || 0);
    var wrapTop = wrap.getBoundingClientRect().top;

    // [Fix] 가로 스크롤바가 화면 하단에 너무 딱 붙지 않도록 안전 여백 확보 (미세 세로 스크롤/드래그 방지)
    var isMobile = window.innerWidth <= 900;
    var bottomPadding = isMobile ? 10 : 14;

    var availableHeight = Math.floor(viewportHeight - wrapTop - bottomPadding);

    if (!Number.isFinite(availableHeight) || availableHeight < 280) {
        availableHeight = 280;
    }

    wrap.style.height = availableHeight + 'px';
    wrap.style.maxHeight = availableHeight + 'px';
    wrap.style.overflowX = 'auto';

    if (isMobile) {
        // 모바일: 세로 스크롤 허용 + 테이블 고정 높이 해제 → 마지막 교시 카드 잘림 방지
        wrap.style.overflowY = 'auto';
        table.style.height = 'auto';
        rows.forEach(function(row) {
            row.style.height = 'auto';
            row.style.minHeight = '60px';
        });
    } else {
        wrap.style.overflowY = 'hidden';
        table.style.height = availableHeight + 'px';

        var theadHeight = thead ? Math.ceil(thead.getBoundingClientRect().height) : 0;
        var bodyHeight = availableHeight - theadHeight;

        if (!Number.isFinite(bodyHeight) || bodyHeight < 180) {
            bodyHeight = availableHeight;
        }

        var rowHeight = Math.floor(bodyHeight / rows.length);
        if (rowHeight < 60) rowHeight = 60;

        rows.forEach(function(row) {
            row.style.height = rowHeight + 'px';
            row.style.minHeight = rowHeight + 'px';
        });
    }
}

// ────────────────────────────────────────────
// 전역 데이터 접근 및 권한
// ────────────────────────────────────────────

function _getAllDb() {
    var archive = getTimetableMonthArchiveState();
    if (archive && archive.active && archive.virtualDb) return archive.virtualDb;
    return (typeof state !== 'undefined') ? (state.allDb || state.db || {}) : {};
}

function _ttNormalizeTeacherName(name) {
    var str = String(name || '').trim();
    if (!str) return '';
    str = str.replace(/\s*선생님\s*$/g, '').trim();

    var map = {
        'teacher1': '박준성',
        '선생님1': '박준성',
        't1': '박준성',
        'teacher2': '정겨운',
        '선생님2': '정겨운',
        't2': '정겨운',
        'teacher3': '정의한',
        '선생님3': '정의한',
        't3': '정의한'
    };

    return map[str.toLowerCase()] || str;
}

function _ttFirstValidTeacherName(candidates) {
    var known = TIMETABLE_FIXED_TEACHERS;

    for (var i = 0; i < candidates.length; i++) {
        var value = _ttNormalizeTeacherName(candidates[i]);
        if (value && known.indexOf(value) !== -1) return value;
    }

    return '';
}

function _ttGetCurrentTeacherName() {
    var candidates = [];

    if (typeof getTeacherNameForUI === 'function') {
        candidates.push(getTeacherNameForUI());
    }

    if (typeof state !== 'undefined') {
        candidates.push(
            state.ui && state.ui.userName,
            state.ui && state.ui.teacherName,
            state.ui && state.ui.teacher_name,
            state.auth && state.auth.name,
            state.auth && state.auth.teacher_name,
            state.auth && state.auth.teacherName,
            state.auth && state.auth.display_name,
            state.auth && state.auth.displayName,
            state.auth && state.auth.user_name,
            state.auth && state.auth.userName,
            state.auth && state.auth.user && state.auth.user.name,
            state.auth && state.auth.user && state.auth.user.teacher_name,
            state.auth && state.auth.user && state.auth.user.teacherName,
            state.auth && state.auth.user && state.auth.user.display_name,
            state.auth && state.auth.user && state.auth.user.displayName,
            state.user && state.user.name,
            state.user && state.user.teacher_name,
            state.user && state.user.teacherName,
            state.user && state.user.display_name,
            state.user && state.user.displayName
        );

        var loginId = String(
            (state.auth && (state.auth.login_id || state.auth.loginId || state.auth.id || state.auth.username)) ||
            (state.auth && state.auth.user && (state.auth.user.login_id || state.auth.user.loginId || state.auth.user.id || state.auth.user.username)) ||
            ''
        ).trim();

        if (loginId) {
            candidates.push(loginId);
        }
    }

    try {
        var session = JSON.parse(localStorage.getItem('APMATH_SESSION') || 'null');
        if (session) {
            candidates.push(
                session.name,
                session.teacher_name,
                session.teacherName,
                session.display_name,
                session.displayName,
                session.user_name,
                session.userName,
                session.user && session.user.name,
                session.user && session.user.teacher_name,
                session.user && session.user.teacherName,
                session.user && session.user.display_name,
                session.user && session.user.displayName
            );

            var sessionLoginId = String(
                session.login_id || session.loginId || session.id || session.username ||
                (session.user && (session.user.login_id || session.user.loginId || session.user.id || session.user.username)) ||
                ''
            ).trim();

            if (sessionLoginId) {
                candidates.push(sessionLoginId);
            }
        }
    } catch (e) {}

    return _ttFirstValidTeacherName(candidates);
}

function getTimetableVisibleTeachers() {
    if (state.ui?.timetableSection === 'elementary') {
        const rows = isTimetableMonthArchiveMode() ? (_getAllDb().classes || []) : getTimetableClassList();
        const names = rows.filter(c => getTimetableSectionForClass(c) === 'elementary' && Number(c.is_active) !== 0)
            .map(getTimetableClassTeacherName).filter(Boolean);
        const teachers = [...new Set(TIMETABLE_FIXED_TEACHERS.concat(names))];
        if (showAllTimetableClasses() || !state.ui.timetableMyOnly) return teachers;
        const myTeachers = rows.filter(c => getTimetableSectionForClass(c) === 'elementary' &&
            Number(c.is_active) !== 0 && isTimetableMyClass(c)).map(getTimetableClassTeacherName).filter(Boolean);
        if (myTeachers.length) return [...new Set(myTeachers)];
        const me = _ttNormalizeTeacherName(state.auth?.name) || _ttGetCurrentTeacherName();
        return me ? [me] : [];
    }
    if (isTimetableDraftMode()) {
        const classTeachers = getTimetableClassList().map(getTimetableClassTeacherName).filter(Boolean);
        return [...new Set(TIMETABLE_FIXED_TEACHERS.concat(classTeachers))];
    }
    if (isTimetableAdminMode()) return TIMETABLE_FIXED_TEACHERS.slice();

    var isMyOnly = showAllTimetableClasses() ? false : !!(typeof state !== 'undefined' && state.ui && state.ui.timetableMyOnly);
    if (!isMyOnly) return TIMETABLE_FIXED_TEACHERS.slice();

    var current = _ttGetCurrentTeacherName();
    if (!current) return [];
    return TIMETABLE_FIXED_TEACHERS.indexOf(current) !== -1 ? [current] : [];
}

function getTimetableMergedClass(cls) {
    if (!cls) return cls;
    var db = _getAllDb();
    var realClass = (db.classes || []).find(function(c) {
        return String(c.id) === String(cls.id);
    });
    if (!realClass) return cls;

    var merged = Object.assign({}, realClass, cls);
    merged.teacher_name = cls.teacher_name || cls.teacherName || cls.teacher || realClass.teacher_name || realClass.teacherName || realClass.teacher || '';
    merged.grade = cls.grade || realClass.grade || '';
    merged.name = cls.name || realClass.name || '';
    merged.schedule_days = cls.schedule_days || realClass.schedule_days || '';
    merged.time_label = cls.time_label || realClass.time_label || '';
    merged.is_active = typeof cls.is_active !== 'undefined' ? cls.is_active : realClass.is_active;
    return merged;
}

function getTimetableViewportWidth() {
    var root = document.getElementById('timetable-root');
    var width = root ? root.getBoundingClientRect().width : 0;
    return Math.floor(width || window.innerWidth || document.documentElement.clientWidth || 390);
}

function getTimetableColumnPlan(section, visibleTeachers) {
    var teachers = visibleTeachers && visibleTeachers.length ? visibleTeachers : [];
    var isMobile = window.innerWidth <= 900;
    var labelWidth = isMobile ? 58 : 70;
    var teacherSlots = section === 'middle'
        ? TIMETABLE_MIDDLE_DAY_GROUPS.length * teachers.length
        : teachers.length;
    var teacherWidth = 200;

    if (isMobile) {
        teacherWidth = 148;
    }

    if (section === 'elementary' && teacherSlots) {
        teacherWidth = isMobile ? 176 : Math.max(210,Math.floor((getTimetableViewportWidth()-labelWidth-2)/teacherSlots));
    }
    var tableWidth = labelWidth + teacherWidth * teacherSlots;

    return {
        labelWidth: labelWidth,
        teacherWidth: teacherWidth,
        teacherSlots: teacherSlots,
        tableWidth: tableWidth
    };
}

function buildTimetableColgroup(section, visibleTeachers, columnPlan) {
    var plan = columnPlan || getTimetableColumnPlan(section, visibleTeachers);
    var html = '<colgroup><col style="width:' + plan.labelWidth + 'px">';
    for (var i = 0; i < plan.teacherSlots; i++) {
        html += '<col style="width:' + plan.teacherWidth + 'px">';
    }
    html += '</colgroup>';
    return html;
}

function applyTimetableResponsiveWidth() {
    var table = document.querySelector('#timetable-grid-wrapper .tt-table');
    if (!table || table.closest('.tt-high-draft-workspace')) return;

    var section = document.getElementById('timetable-root')?.dataset.section ||
        (table.classList.contains('tt-table-high') ? 'high' : 'middle');
    var visibleTeachers = getTimetableVisibleTeachers();
    if (!visibleTeachers.length) return;

    var plan = getTimetableColumnPlan(section, visibleTeachers);
    table.style.width = plan.tableWidth + 'px';
    table.style.minWidth = plan.tableWidth + 'px';

    var cols = table.querySelectorAll('colgroup col');
    if (cols.length > 0) {
        cols[0].style.width = plan.labelWidth + 'px';
        for (var i = 1; i < cols.length; i++) {
            cols[i].style.width = plan.teacherWidth + 'px';
        }
    }
}

function getTimetableClassTeacherName(cls) {
    if (!cls) return '';
    var direct = _ttNormalizeTeacherName(cls.teacher_name || cls.teacherName || cls.teacher || '');
    if (direct) return direct;

    var db = _getAllDb();
    var realClass = (db.classes || []).find(function(c) {
        return String(c.id) === String(cls.id);
    });
    return realClass ? _ttNormalizeTeacherName(realClass.teacher_name || realClass.teacherName || realClass.teacher || '') : '';
}

function getTimetableDayGroupDisplayLabel(value) {
    var raw = String(value || '').trim().toLowerCase();
    if (raw === 'mwf') return '월수금';
    if (raw === 'ttf') return '화목금';
    var dayMap = {
        '1': '월', mon: '월', monday: '월',
        '2': '화', tue: '화', tuesday: '화',
        '3': '수', wed: '수', wednesday: '수',
        '4': '목', thu: '목', thursday: '목',
        '5': '금', fri: '금', friday: '금',
        '6': '토', sat: '토', saturday: '토',
        '0': '일', '7': '일', sun: '일', sunday: '일'
    };
    var parts = raw.split(/[,\s\/|·]+/).map(function(part) {
        return dayMap[part] || '';
    }).filter(Boolean);
    return parts.length ? parts.join('') : String(value || '').trim();
}

function getTimetableReadableClock(value) {
    var m = String(value || '').trim().match(/^(\d{1,2}):(\d{2})/);
    if (!m) return '';
    var hour = Number(m[1]);
    if (hour > 12) hour -= 12;
    if (hour === 0) hour = 12;
    return String(hour) + ':' + m[2];
}

function getTimetableTimeDisplayLabel(rowOrCls) {
    var row = rowOrCls || {};
    var period = String(row.period_key || '').trim();
    if (period && TIMETABLE_MIDDLE_PERIOD_TIMES[period]) {
        var time = TIMETABLE_MIDDLE_PERIOD_TIMES[period];
        return getTimetableReadableClock(time.start) + '~' + getTimetableReadableClock(time.end);
    }

    var start = getTimetableReadableClock(row.start_time || row.start || '');
    var end = getTimetableReadableClock(row.end_time || row.end || '');
    if (start && end) return start + '~' + end;

    var raw = String(row.time_label || '').trim();
    if (!raw) return '';
    var range = raw.match(/(\d{1,2}:\d{2})\s*~\s*(\d{1,2}:\d{2})/);
    if (range) return getTimetableReadableClock(range[1]) + '~' + getTimetableReadableClock(range[2]);
    return raw.replace(/^\s*[123]교시\s*/, '').trim();
}

function getTimetableClassOptionPlacementRows(cls) {
    if (!cls) return [];
    var teacherName = getTimetableClassTeacherName(cls);
    var slots = getTimetableClassSlotRows(cls.id);
    if (slots.length) {
        var grouped = {};
        slots.forEach(function(slot) {
            var start = normalizeTimetableTime(slot.start_time || slot.start || '');
            var end = normalizeTimetableTime(slot.end_time || slot.end || '');
            var key = start + '~' + end;
            if (!start || !end) return;
            if (!grouped[key]) grouped[key] = { start_time: start, end_time: end, days: [] };
            grouped[key].days.push(slot.day_of_week || slot.day || '');
        });
        return Object.keys(grouped).map(function(key) {
            var group = grouped[key];
            var dayGroup = getTimetableMiddleGroupFromSlotDays(group.days);
            return {
                day_group: dayGroup,
                day_label: dayGroup ? getTimetableDayGroupDisplayLabel(dayGroup) : getTimetableDayGroupDisplayLabel(group.days.join(',')),
                period_key: getTimetableMiddlePeriodFromSlot(group),
                teacher_name: teacherName,
                start_time: group.start_time,
                end_time: group.end_time
            };
        }).filter(function(row) {
            return !!(row.day_label || row.period_key || row.start_time || row.end_time);
        });
    }

    return getTimetablePlacementRows(cls).map(function(row) {
        return Object.assign({}, row, {
            day_label: getTimetableDayGroupDisplayLabel(row.day_group),
            teacher_name: row.teacher_name || teacherName
        });
    });
}

function getTimetableClassScheduleOptionMeta(cls) {
    var rows = getTimetableClassOptionPlacementRows(cls);
    if (!rows.length) {
        return {
            teacher: getTimetableClassTeacherName(cls),
            dayGroup: getTimetableDayGroupDisplayLabel(cls && (cls.day_group || cls.schedule_days)),
            period: getTimetablePeriodKey(cls) !== 'unknown' ? getTimetablePeriodKey(cls) : '',
            time: getTimetableTimeDisplayLabel(cls),
            extraCount: 0
        };
    }
    var first = rows[0];
    return {
        teacher: first.teacher_name || getTimetableClassTeacherName(cls),
        dayGroup: first.day_label || getTimetableDayGroupDisplayLabel(first.day_group),
        period: first.period_key || '',
        time: getTimetableTimeDisplayLabel(first),
        extraCount: Math.max(0, rows.length - 1)
    };
}

function getTimetableClassOptionBaseLabel(cls) {
    var name = String(cls && cls.name || '').trim() || '미지정 반';
    var meta = getTimetableClassScheduleOptionMeta(cls);
    var parts = [name, meta.teacher, meta.dayGroup, meta.period, meta.time].filter(function(part) {
        return String(part || '').trim();
    });
    var label = parts.join(' · ');
    if (meta.extraCount > 0) label += ' 외 ' + meta.extraCount;
    return label;
}

function getTimetableClassOptionIdentity(cls) {
    return String(cls && (cls.version_class_id || cls.id || cls.source_class_id) || '').trim();
}

function getTimetableClassOptionDuplicateIndex(cls, label) {
    var targetId = getTimetableClassOptionIdentity(cls);
    if (!targetId || !label) return 1;

    var ctx = getTimetableRenderContext();
    var rows;
    if (ctx && ctx.classesById) {
        var seen = {};
        rows = Object.keys(ctx.classesById).map(function(key) {
            var row = ctx.classesById[key];
            var id = getTimetableClassOptionIdentity(row);
            if (!id || seen[id]) return null;
            seen[id] = true;
            return row;
        }).filter(Boolean);
    } else {
        rows = getTimetableClassList();
    }

    var duplicates = rows.filter(function(row) {
        return getTimetableClassOptionBaseLabel(row) === label;
    });
    if (duplicates.length <= 1) return 1;

    var index = duplicates.findIndex(function(row) {
        return getTimetableClassOptionIdentity(row) === targetId;
    });
    return index >= 0 ? index + 1 : 1;
}

function getTimetableClassOptionLabel(cls) {
    var label = getTimetableClassOptionBaseLabel(cls);
    var duplicateIndex = getTimetableClassOptionDuplicateIndex(cls, label);
    return duplicateIndex > 1 ? label + ' · #' + duplicateIndex : label;
}

function isTimetableMyClass(cls) {
    if (!cls) return false;
    // initial-data.classes is scoped by teacher_classes. timetable_classes is the shared overview.
    if (getTimetableSectionForClass(cls) === 'elementary' && state.auth?.role === 'teacher' &&
        !isTimetableDraftMode() && !isTimetableMonthArchiveMode()) {
        return (state.db.classes || []).some(c => String(c.id) === String(cls.id));
    }
    var current = getTimetableSectionForClass(cls) === 'elementary'
        ? _ttNormalizeTeacherName(state.auth?.name) || _ttGetCurrentTeacherName() : _ttGetCurrentTeacherName();
    var classTeacher = getTimetableClassTeacherName(cls);
    if (!current) return false;
    if (!classTeacher) return false;
    return classTeacher === current;
}

function openTimetableClass(classId) {
    if (isTimetableDraftMode()) return;
    const selected = findTimetableClassById(classId);
    if (selected && getTimetableSectionForClass(selected) === 'elementary' && !isTimetableDirectorView() && !isTimetableMyClass(selected)) {
        toast('담당 반만 운영할 수 있습니다.', 'warn');
        return;
    }
    if (typeof canCurrentUserAccessClass === 'function' && !canCurrentUserAccessClass(classId)) {
        if (typeof toast === 'function') toast('담당 반만 운영할 수 있습니다.', 'warn');
        return;
    }

    leaveTimetableWideMode();
    if (typeof state !== 'undefined' && state.ui) {
        state.ui.currentClassId = String(classId);
        state.ui.returnView = { type: 'timetable' };
    }

    if (typeof renderClass === 'function') renderClass(String(classId));
    else if (typeof toast === 'function') toast('반 화면을 불러오지 못했습니다.', 'warn');
}

// [라우트 안전장치] 시간표 학생명 클릭은 무조건 학생상세 보기모드.
function openStudentDetailFromTimetable(studentId) {
    if (typeof canCurrentUserAccessStudent === 'function' && !canCurrentUserAccessStudent(studentId)) {
        if (typeof toast === 'function') toast('담당 학생만 조회할 수 있습니다.', 'warn');
        return;
    }

    if (typeof state !== 'undefined' && state.ui) state.ui.returnView = { type: 'timetable' };

    if (typeof openStudentDetail === 'function') {
        openStudentDetail(String(studentId), { mode: 'view', returnTo: { type: 'timetable' } });
    } else if (typeof renderStudentDetail === 'function') {
        renderStudentDetail(String(studentId), { returnTo: { type: 'timetable' } });
    } else if (typeof toast === 'function') {
        toast('학생 화면을 불러오지 못했습니다.', 'warn');
    }
}

// 수정 진입 전용(학생명 클릭에서는 호출 금지). 호환 위해 유지.
function openEditStudentFromTimetable(studentId) {
    if (typeof canCurrentUserAccessStudent === 'function' && !canCurrentUserAccessStudent(studentId)) {
        if (typeof toast === 'function') toast('담당 학생만 수정할 수 있습니다.', 'warn');
        return;
    }

    if (typeof state !== 'undefined' && state.ui) state.ui.returnView = { type: 'timetable' };

    if (typeof openStudentDetail === 'function') {
        openStudentDetail(String(studentId), { mode: 'edit', returnTo: { type: 'timetable' } });
    } else if (typeof openEditStudent === 'function') {
        openEditStudent(String(studentId), { returnTo: { type: 'timetable' } });
    }
}

function openAddStudentToClass(classId) {
    if (typeof canCurrentUserAccessClass === 'function' && !canCurrentUserAccessClass(classId)) {
        if (typeof toast === 'function') toast('담당 반에만 학생을 추가할 수 있습니다.', 'warn');
        return;
    }

    if (typeof state !== 'undefined' && state.ui) state.ui.returnView = { type: 'timetable' };

    if (typeof openAddStudent === 'function') {
        openAddStudent(String(classId), { returnTo: { type: 'timetable' } });
    }
}

// ────────────────────────────────────────────
// 유틸리티
// ────────────────────────────────────────────

function isTimetableDirectorView() {
    if (typeof state === 'undefined') return false;
    var role = String(state.auth && state.auth.role || '').trim().toLowerCase();
    var scope = String(state.ui && state.ui.viewScope || '').trim().toLowerCase();
    var name = String(state.auth && state.auth.name || state.ui && state.ui.userName || '').trim();
    if (role) {
        return role === 'admin' ||
            role === 'owner' ||
            role === 'director' ||
            role === 'master';
    }
    return scope === 'admin' ||
        name === '원장' ||
        /원장/.test(name);
}

function canOpenTimetableDrafts() {
    if (isTimetableMonthArchiveMode()) return false;
    return isTimetableDirectorView() || (typeof state !== 'undefined' && state.auth?.role === 'teacher');
}

function canManageTimetableDrafts() {
    return isTimetableDirectorView() || ensureTimetableVersionUiState().canManageTimetableDrafts === true;
}

function isTimetableAdminMode() {
    if (isTimetableMonthArchiveMode()) return false;
    return isTimetableDirectorView() || (isTimetableDraftMode() && canManageTimetableDrafts());
}

function canEditTimetableClassTime(cls) {
    if (!cls || isTimetableMonthArchiveMode()) return false;
    if (!isTimetableDraftMode()) return isTimetableAdminMode();
    const ui = ensureTimetableVersionUiState();
    return canManageTimetableDrafts() ||
        ui.editableTimetableClassIds.includes(String(cls.version_class_id || cls.id));
}

function showAllTimetableClasses() {
    return isTimetableDraftMode() || isTimetableAdminMode();
}

function getTimetableAccountKey() {
    const auth = typeof state === 'undefined' ? null : state.auth;
    return String(auth?.id || auth?.login_id || '') + ':' + String(auth?.role || '');
}

function ensureTimetableVersionUiState() {
    if (typeof state === 'undefined') return {};
    if (!state.ui) state.ui = {};
    const accountKey = getTimetableAccountKey();
    if (state.ui.timetableAccountKey !== undefined && state.ui.timetableAccountKey !== accountKey) {
        resetTimetableDraftDetail(state.ui);
        Object.assign(state.ui, {
            canManageTimetableDrafts: false,
            timetableVersions: [],
            draftTimetableVersions: [],
            activeTimetableVersion: null,
            timetableVersionsLoaded: false,
            timetableVersionsLoading: null,
            timetableVersionsLoadFailedAt: 0,
            timetableVersionsLoadError: '',
            timetableAutoApplyLoaded: false,
            timetableAutoApplyLoading: null,
            timetableAutoApplyResult: null
        });
        TIMETABLE_RENDER_CONTEXT = null;
    }
    state.ui.timetableAccountKey = accountKey;
    if (!Array.isArray(state.ui.editableTimetableClassIds)) state.ui.editableTimetableClassIds = [];
    if (!Array.isArray(state.ui.timetableVersions)) state.ui.timetableVersions = [];
    if (!Array.isArray(state.ui.draftTimetableVersions)) state.ui.draftTimetableVersions = [];
    if (!Array.isArray(state.ui.selectedTimetableVersionSlots)) state.ui.selectedTimetableVersionSlots = [];
    if (!Array.isArray(state.ui.selectedTimetableVersionClasses)) state.ui.selectedTimetableVersionClasses = [];
    if (!Array.isArray(state.ui.selectedTimetableVersionNewStudents)) state.ui.selectedTimetableVersionNewStudents = [];
    if (!Array.isArray(state.ui.selectedTimetableVersionUnassigned)) state.ui.selectedTimetableVersionUnassigned = [];
    if (!Array.isArray(state.ui.selectedTimetableVersionRemovedClasses)) state.ui.selectedTimetableVersionRemovedClasses = [];
    if (!Array.isArray(state.ui.timetableRosterMulti)) state.ui.timetableRosterMulti = [];
    if (typeof state.ui.timetableRosterNotice === 'undefined') state.ui.timetableRosterNotice = null;
    if (!state.ui.timetableViewMode) state.ui.timetableViewMode = 'active';
    if (typeof state.ui.selectedTimetableVersionId === 'undefined') state.ui.selectedTimetableVersionId = null;
    if (typeof state.ui.selectedTimetableVersion === 'undefined') state.ui.selectedTimetableVersion = null;
    if (typeof state.ui.activeTimetableVersion === 'undefined') state.ui.activeTimetableVersion = null;
    if (typeof state.ui.timetableDraftPreviewResult === 'undefined') state.ui.timetableDraftPreviewResult = null;
    if (typeof state.ui.timetableVersionsLoadFailedAt === 'undefined') state.ui.timetableVersionsLoadFailedAt = 0;
    if (typeof state.ui.timetableVersionsLoadError === 'undefined') state.ui.timetableVersionsLoadError = '';
    return state.ui;
}

function getTimetableTodayString() {
    if (typeof getTodayStr === 'function') return getTodayStr();
    return new Date().toLocaleDateString('sv-SE');
}

function isTimetableDraftMode() {
    if (isTimetableMonthArchiveMode()) return false;
    var ui = ensureTimetableVersionUiState();
    return canOpenTimetableDrafts() && ui.timetableViewMode === 'draft' && !!ui.selectedTimetableVersionId;
}

function isTimetableDraftSection(section) {
    return isTimetableDraftMode() && (section === 'middle' || section === 'high' || section === 'elementary');
}

function getTimetableVersionList() {
    return ensureTimetableVersionUiState().timetableVersions || [];
}

function getActiveTimetableVersionForView() {
    var ui = ensureTimetableVersionUiState();
    if (ui.activeTimetableVersion) return ui.activeTimetableVersion;
    return getTimetableVersionList().find(function(version) {
        return String(version && version.status || '') === 'active';
    }) || null;
}

function getDraftTimetableVersionsForView() {
    return getTimetableVersionList()
        .filter(function(version) {
            var status = String(version && version.status || '');
            return status === 'draft' || status === 'scheduled';
        })
        .sort(function(a, b) {
            return Number(a && a.school_year || 0) - Number(b && b.school_year || 0);
        });
}

function getSelectedTimetableVersionForView() {
    var ui = ensureTimetableVersionUiState();
    if (ui.selectedTimetableVersion && String(ui.selectedTimetableVersion.id || '') === String(ui.selectedTimetableVersionId || '')) {
        return ui.selectedTimetableVersion;
    }
    return getTimetableVersionList().find(function(version) {
        return String(version && version.id || '') === String(ui.selectedTimetableVersionId || '');
    }) || null;
}

function getTimetableDraftSlotRows(classId) {
    var ui = ensureTimetableVersionUiState();
    var identities = getTimetableClassIdentityValues(classId);
    return (ui.selectedTimetableVersionSlots || [])
        .filter(function(slot) {
            if (!classId) return true;
            var rowIds = [slot.version_class_id, slot.class_id, slot.source_class_id].map(function(v) { return String(v || '').trim(); });
            return rowIds.some(function(v) { return v && identities.indexOf(v) !== -1; });
        })
        .map(function(slot) {
            var classKey = String(slot.version_class_id || slot.class_id || slot.source_class_id || '').trim();
            return {
                id: slot.id || '',
                class_id: classKey,
                version_class_id: slot.version_class_id || null,
                source_class_id: slot.source_class_id || null,
                version_id: slot.version_id || '',
                day_of_week: normalizeTimetableSlotDay(slot.day_of_week || slot.day || ''),
                start_time: normalizeTimetableTime(slot.start_time || ''),
                end_time: normalizeTimetableTime(slot.end_time || ''),
                room_name: slot.room_name || null,
                memo: slot.memo || null
            };
        })
        .filter(function(slot) { return slot.day_of_week && slot.start_time && slot.end_time; });
}

function getTimetableStatusLabel(status) {
    var map = {
        active: '운영 중 ✓',
        draft: '초안 ✓',
        scheduled: '적용 예정',
        cancelled: '취소됨 ✓',
        archived: '보관됨'
    };
    return map[String(status || '').toLowerCase()] || String(status || '-');
}

function shouldShowNextYearDraftPrompt(now) {
    var date = now instanceof Date ? now : new Date();
    return date.getMonth() === 11;
}

function getNextTimetableDraftYear(now) {
    var date = now instanceof Date ? now : new Date();
    return date.getFullYear() + 1;
}

function getTimetableDueDraftVersions(now) {
    var today = (now instanceof Date ? now : new Date()).toLocaleDateString('sv-SE');
    // [적용 예약]으로 예약돼 서버가 알아서 적용하는 개편안(auto_apply_armed)은 띠를 띄우지 않는다.
    // draft와, 예전에 scheduled로만 남은(자동 적용 대상이 아닌) 개편안은 원장이 직접 적용해야 하므로 띠로 알린다.
    return getDraftTimetableVersionsForView().filter(function(version) {
        var effectiveFrom = String(version && version.effective_from || '').trim();
        return !isTimetableVersionAutoApplyArmed(version) && !!effectiveFrom && effectiveFrom <= today;
    });
}

async function loadTimetableVersionsForView(options) {
    options = options || {};
    var ui = ensureTimetableVersionUiState();
    var shouldRerender = false;
    if (!canOpenTimetableDrafts()) return [];
    if (ui.timetableVersionsLoading) return ui.timetableVersionsLoading;
    if (!options.force && ui.timetableVersionsLoaded && Array.isArray(ui.timetableVersions)) {
        return ui.timetableVersions;
    }

    const accountKey = getTimetableAccountKey();
    ui.timetableVersionsLoading = api.get('timetable-versions')
        .then(function(res) {
            if (accountKey !== getTimetableAccountKey()) return [];
            if (!res || res.success === false || !Array.isArray(res.timetable_versions)) {
                throw new Error((res && res.error) || 'timetable versions load failed');
            }
            var rows = Array.isArray(res && res.timetable_versions) ? res.timetable_versions : [];
            ui.canManageTimetableDrafts = res.can_manage_timetable_drafts === true;
            ui.timetableVersions = rows;
            ui.activeTimetableVersion = rows.find(function(version) { return String(version && version.status || '') === 'active'; }) || null;
            ui.draftTimetableVersions = getDraftTimetableVersionsForView();
            if (ui.selectedTimetableVersionId) {
                ui.selectedTimetableVersion = rows.find(function(version) {
                    return String(version && version.id || '') === String(ui.selectedTimetableVersionId || '');
                }) || ui.selectedTimetableVersion || null;
            }
            ui.timetableVersionsLoaded = true;
            ui.timetableVersionsLoadFailedAt = 0;
            ui.timetableVersionsLoadError = '';
            shouldRerender = true;
            return rows;
        })
        .catch(function(err) {
            if (accountKey !== getTimetableAccountKey()) return [];
            console.warn('[loadTimetableVersionsForView] failed:', err);
            ui.timetableVersionsLoadFailedAt = Date.now();
            ui.timetableVersionsLoadError = String(err && err.message ? err.message : err || 'timetable versions load failed');
            return ui.timetableVersions || [];
        })
        .finally(function() {
            if (accountKey !== getTimetableAccountKey()) return;
            ui.timetableVersionsLoading = null;
            // 개편안 조회 결과로 진입 버튼과 관리 권한을 함께 갱신한다.
            if (shouldRerender && document.getElementById('timetable-root')) renderTimetable();
        });

    return ui.timetableVersionsLoading;
}

function ensureTimetableVersionsLoaded() {
    var ui = ensureTimetableVersionUiState();
    var failedAt = Number(ui.timetableVersionsLoadFailedAt || 0);
    if (!canOpenTimetableDrafts()) return Promise.resolve([]);
    if (ui.timetableVersionsLoading) return ui.timetableVersionsLoading;
    if (ui.timetableVersionsLoaded && Array.isArray(ui.timetableVersions)) return Promise.resolve(ui.timetableVersions);
    if (failedAt && Date.now() - failedAt < 60000) return Promise.resolve(ui.timetableVersions || []);
    return loadTimetableVersionsForView();
}


// 개편안 상세 응답(GET timetable-versions/{id})을 화면 상태에 반영한다.
// 서버는 이 응답을 만들 때마다 현재 운영 명단으로 개편안을 자동 갱신(roster sync)하고 결과를 roster_sync로 알려 준다.
function mergeTimetableRosterNotice(sync) {
    var ui = ensureTimetableVersionUiState();
    if (!sync || !Number(sync.changed || 0)) return;
    var prev = ui.timetableRosterNotice || { added: [], removed: [], moved: [], addedClasses: [], closedClasses: [] };
    ui.timetableRosterNotice = {
        added: prev.added.concat(Array.isArray(sync.added) ? sync.added : []),
        removed: prev.removed.concat(Array.isArray(sync.removed) ? sync.removed : []),
        ended: (prev.ended || []).concat(Array.isArray(sync.ended_enrollments) ? sync.ended_enrollments : []),
        moved: prev.moved.concat(Array.isArray(sync.moved) ? sync.moved : []),
        addedClasses: (prev.addedClasses || []).concat(Array.isArray(sync.added_classes) ? sync.added_classes : []),
        closedClasses: (prev.closedClasses || []).concat(Array.isArray(sync.closed_classes) ? sync.closed_classes : [])
    };
}

function applyTimetableDraftDetail(res) {
    var ui = ensureTimetableVersionUiState();
    ui.timetableViewMode = 'draft';
    ui.canManageTimetableDrafts = res.can_manage_timetable_drafts === true;
    ui.editableTimetableClassIds = Array.isArray(res.editable_timetable_class_ids) ? res.editable_timetable_class_ids : [];
    ui.selectedTimetableVersionId = res.timetable_version.id;
    ui.selectedTimetableVersion = res.timetable_version;
    ui.selectedTimetableVersionClasses = Array.isArray(res.timetable_version_classes) ? res.timetable_version_classes : [];
    ui.selectedTimetableVersionSlots = Array.isArray(res.timetable_version_slots) ? res.timetable_version_slots : [];
    ui.selectedTimetableVersionStudentAssignments = Array.isArray(res.timetable_version_student_assignments) ? res.timetable_version_student_assignments : [];
    ui.selectedTimetableVersionNewStudents = Array.isArray(res.timetable_version_new_students) ? res.timetable_version_new_students : [];
    ui.selectedTimetableVersionUnassigned = Array.isArray(res.timetable_version_unassigned_students) ? res.timetable_version_unassigned_students : [];
    ui.selectedTimetableVersionRemovedClasses = Array.isArray(res.timetable_version_removed_classes) ? res.timetable_version_removed_classes : [];
    ui.timetableRosterMulti = Array.isArray(res.roster_multi_class) ? res.roster_multi_class : [];
    mergeTimetableRosterNotice(res.roster_sync);
}

// 학생 배치·미배정·삭제한 반 목록만 돌려주는 응답(assign/unassign/remove/restore)을 반영한다.
function applyTimetableDraftListsPayload(res) {
    var ui = ensureTimetableVersionUiState();
    if (!res) return;
    if (Array.isArray(res.timetable_version_student_assignments)) syncSelectedTimetableVersionStudentAssignmentsInState(res.timetable_version_student_assignments);
    if (Array.isArray(res.timetable_version_unassigned_students)) ui.selectedTimetableVersionUnassigned = res.timetable_version_unassigned_students;
    if (Array.isArray(res.timetable_version_removed_classes)) ui.selectedTimetableVersionRemovedClasses = res.timetable_version_removed_classes;
}

async function openTimetableDraftVersion(versionId) {
    var ui = ensureTimetableVersionUiState();
    var targetId = String(versionId || '').trim();
    if (!targetId || !canOpenTimetableDrafts()) return;
    const accountKey = getTimetableAccountKey();
    var res = await api.get('timetable-versions/' + encodeURIComponent(targetId));
    if (accountKey !== getTimetableAccountKey()) return;
    if (!res || res.success === false || !res.timetable_version) {
        if (typeof toast === 'function') toast('개편안을 열지 못했습니다.', 'warn');
        return;
    }
    if (String(ui.selectedTimetableVersionId || '') !== String(res.timetable_version.id || '')) {
        ui.pendingTimetableHighTime = null;
        ui.selectedTimetableHighClassId = '';
        ui.timetableRosterNotice = null;
    }
    applyTimetableDraftDetail(res);
    ui.timetableDraftPreviewResult = null;
    renderTimetable();
}

// 열어 둔 채 작업하는 동안 바뀐 명단을 다시 반영한다(서버 GET이 자동 갱신을 겸한다).
async function reloadTimetableDraftDetail(options) {
    options = options || {};
    var ui = ensureTimetableVersionUiState();
    var targetId = String(ui.selectedTimetableVersionId || '').trim();
    if (!targetId || !isTimetableDraftMode()) return null;
    const accountKey = getTimetableAccountKey();
    var res = await api.get('timetable-versions/' + encodeURIComponent(targetId));
    if (accountKey !== getTimetableAccountKey()) return null;
    if (!res || res.success === false || !res.timetable_version) {
        if (typeof toast === 'function') toast('현재 명단을 불러오지 못했습니다.', 'warn');
        return null;
    }
    // 응답을 기다리는 사이 다른 개편안으로 옮겼으면 버린다.
    if (String(ui.selectedTimetableVersionId || '') !== targetId) return null;
    applyTimetableDraftDetail(res);
    if (options.rerender !== false) renderTimetable();
    return res;
}

async function refreshTimetableDraftRoster() {
    if (!isTimetableAdminMode() || !isTimetableDraftMode()) return;
    var res = await reloadTimetableDraftDetail();
    if (res && !Number(res.roster_sync && res.roster_sync.changed || 0)) {
        if (typeof toast === 'function') toast('현재 명단과 같습니다.', 'info');
    }
}


function resetTimetableDraftDetail(ui) {
    ui.timetableViewMode = 'active';
    ui.editableTimetableClassIds = [];
    ui.pendingTimetableHighTime = null;
    ui.selectedTimetableHighClassId = '';
    ui.selectedTimetableVersionId = null;
    ui.selectedTimetableVersion = null;
    ui.selectedTimetableVersionClasses = [];
    ui.selectedTimetableVersionSlots = [];
    ui.selectedTimetableVersionStudentAssignments = [];
    ui.selectedTimetableVersionNewStudents = [];
    ui.selectedTimetableVersionUnassigned = [];
    ui.selectedTimetableVersionRemovedClasses = [];
    ui.timetableRosterMulti = [];
    ui.timetableRosterNotice = null;
    ui.timetableDraftPreviewResult = null;
}

function returnToActiveTimetableView() {
    resetTimetableDraftDetail(ensureTimetableVersionUiState());
    renderTimetable();
}

function getTimetableDraftVersionClassRows(renderableOnly) {
    var ui = ensureTimetableVersionUiState();
    var rows = Array.isArray(ui.selectedTimetableVersionClasses) ? ui.selectedTimetableVersionClasses.slice() : [];
    if (!renderableOnly) return rows;
    return rows.filter(function(row) {
        var status = String(row && row.status || 'draft').trim().toLowerCase();
        return status !== 'excluded' && status !== 'graduating_excluded' && status !== 'removed';
    });
}

function parseTimetableJsonValue(value) {
    if (!value) return {};
    if (typeof value === 'object') return value;
    if (typeof value !== 'string') return {};
    try {
        var parsed = JSON.parse(value);
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
        return {};
    }
}

function buildTimetableClassFromVersionClass(row) {
    row = row || {};
    var memo = parseTimetableJsonValue(row.memo);
    var versionClassId = String(row.id || row.version_class_id || '').trim();
    var sourceClassId = String(row.source_class_id || '').trim();
    return {
        id: versionClassId || sourceClassId,
        version_class_id: versionClassId || null,
        source_class_id: sourceClassId || null,
        name: row.name_snapshot || row.source_name || '',
        grade: row.next_grade || row.grade_snapshot || row.source_grade || '',
        subject: row.subject_snapshot || '수학',
        teacher_name: row.teacher_name_snapshot || '',
        schedule_days: row.schedule_days_snapshot || '',
        time_label: row.time_label_snapshot || '',
        day_group: memo.day_group || row.day_group || '',
        textbook: memo.textbook || row.textbook_snapshot || '',
        is_active: 1,
        timetable_version_status: row.status || 'draft',
        timetable_version_excluded_reason: row.excluded_reason || null,
        is_new: Number(row.is_new || 0),
        __timetable_version_class: 1
    };
}

function getTimetableDraftVersionClassByAnyId(classId) {
    var cid = String(classId || '').trim();
    if (!cid) return null;
    return getTimetableDraftVersionClassRows(false).find(function(row) {
        return String(row.id || '') === cid ||
            String(row.version_class_id || '') === cid ||
            String(row.source_class_id || '') === cid;
    }) || null;
}

function getTimetableClassIdentityValues(classId, cls) {
    var values = [];
    var push = function(value) {
        var text = String(value || '').trim();
        if (text && values.indexOf(text) === -1) values.push(text);
    };
    push(classId);
    if (cls) {
        push(cls.id);
        push(cls.version_class_id);
        push(cls.source_class_id);
    }
    var versionClass = getTimetableDraftVersionClassByAnyId(classId || (cls && cls.id));
    if (versionClass) {
        push(versionClass.id);
        push(versionClass.version_class_id);
        push(versionClass.source_class_id);
    }
    return values;
}

function getTimetableCurrentClassIdentityValues(classId, cls) {
    var values = [];
    var push = function(value) {
        var text = String(value || '').trim();
        if (text && values.indexOf(text) === -1) values.push(text);
    };
    push(classId);
    if (cls) {
        push(cls.id);
        push(cls.version_class_id);
    }
    var versionClass = getTimetableDraftVersionClassByAnyId(classId || (cls && cls.id));
    if (versionClass) {
        push(versionClass.id);
        push(versionClass.version_class_id);
        push(versionClass.source_class_id || versionClass.id);
    }
    return values;
}

function isTimetableDraftClassRow(cls) {
    return !!(cls && (cls.__timetable_version_class || cls.version_class_id));
}

function getTimetableDraftRowClassId(row) {
    return String(row && (row.version_class_id || row.class_id || row.source_class_id) || '').trim();
}

function syncSelectedTimetableVersionSlotsInState(classId, slots) {
    var ui = ensureTimetableVersionUiState();
    var versionId = String(ui.selectedTimetableVersionId || '');
    var classRows = Array.isArray(slots) ? slots : [];
    var identities = getTimetableClassIdentityValues(classId);
    ui.selectedTimetableVersionSlots = (ui.selectedTimetableVersionSlots || [])
        .filter(function(row) {
            if (String(row.version_id || versionId) !== versionId) return true;
            var rowIds = [row.version_class_id, row.class_id, row.source_class_id].map(function(v) { return String(v || '').trim(); });
            return !rowIds.some(function(v) { return v && identities.indexOf(v) !== -1; });
        })
        .concat(classRows.map(function(row) {
            return Object.assign({}, row, { version_id: row.version_id || versionId });
        }));
}

function syncTimetableDraftSlotResult(classId, result) {
    syncSelectedTimetableVersionSlotsInState(classId, result.timetable_version_slots);
    if (result.timetable_version_class) syncTimetableDraftClassInState(result.timetable_version_class);
    ensureTimetableVersionUiState().timetableDraftPreviewResult = null;
}

function getTimetableDraftAssignmentRows(classId) {
    var ui = ensureTimetableVersionUiState();
    var rows = Array.isArray(ui.selectedTimetableVersionStudentAssignments) ? ui.selectedTimetableVersionStudentAssignments : [];
    if (!classId) return rows.slice();
    var identities = getTimetableCurrentClassIdentityValues(classId);
    return rows.filter(function(row) {
        var rowIds = [row.version_class_id, row.class_id].map(function(v) { return String(v || '').trim(); });
        return rowIds.some(function(v) { return v && identities.indexOf(v) !== -1; });
    });
}

function syncSelectedTimetableVersionStudentAssignmentsInState(assignments, classId) {
    var ui = ensureTimetableVersionUiState();
    var rows = Array.isArray(assignments) ? assignments.slice() : [];
    if (!classId) {
        ui.selectedTimetableVersionStudentAssignments = rows;
        return;
    }
    var identities = getTimetableCurrentClassIdentityValues(classId);
    ui.selectedTimetableVersionStudentAssignments = (ui.selectedTimetableVersionStudentAssignments || [])
        .filter(function(row) {
            var rowIds = [row.version_class_id, row.class_id].map(function(v) { return String(v || '').trim(); });
            return !rowIds.some(function(v) { return v && identities.indexOf(v) !== -1; });
        })
        .concat(rows);
}

function mergeTimetableArrayById(target, row) {
    if (!row || !row.id) return Array.isArray(target) ? target : [];
    var arr = Array.isArray(target) ? target.slice() : [];
    arr = arr.filter(function(item) { return String(item && item.id || '') !== String(row.id); });
    arr.push(row);
    return arr;
}

function syncTimetableDraftClassInState(versionClass) {
    if (!versionClass || !versionClass.id || typeof state === 'undefined') return;
    var ui = ensureTimetableVersionUiState();
    ui.selectedTimetableVersionClasses = mergeTimetableArrayById(ui.selectedTimetableVersionClasses, versionClass);
}

function syncTimetableDraftStudentInState(student) {
    if (!student || !student.id || typeof state === 'undefined') return;
    var ui = ensureTimetableVersionUiState();
    ui.selectedTimetableVersionNewStudents = mergeTimetableArrayById(ui.selectedTimetableVersionNewStudents, student);
    if (!state.db) state.db = {};
    state.db.timetable_students = mergeTimetableArrayById(state.db.timetable_students, student);
    if (state.allDb) state.allDb.timetable_students = mergeTimetableArrayById(state.allDb.timetable_students, student);
}

function getSelectedTimetableDraftSchoolYear() {
    var version = getSelectedTimetableVersionForView();
    return Number(version && version.school_year || 0);
}

function parseTimetableAssignmentMemo(row) {
    var raw = row && row.memo;
    if (!raw) return {};
    if (typeof raw === 'object') return raw;
    if (typeof raw !== 'string') return {};
    try {
        var parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
        if (typeof console !== 'undefined' && console.warn) console.warn('[parseTimetableAssignmentMemo] invalid memo JSON ignored');
        return {};
    }
}

function getTimetableAssignmentSnapshotName(row, memoInfo) {
    var memo = memoInfo || parseTimetableAssignmentMemo(row);
    return String(
        (row && row.student_name_snapshot) ||
        memo.student_name_snapshot ||
        memo.student_name ||
        memo.name ||
        ''
    ).trim();
}

function getTimetableAssignmentDisplayGrade(row, student, memoInfo) {
    var memo = memoInfo || parseTimetableAssignmentMemo(row);
    var raw =
        memo.next_grade ||
        (row && row.next_grade) ||
        (student && student.grade) ||
        memo.source_grade ||
        (row && row.source_grade) ||
        '';
    return normalizeTimetableGradeLabel(raw);
}

function timetableElementaryGrade(value) {
    const match = String(value || '').trim().match(/^(?:예비\s*)?초(?:등(?:학교)?)?\s*([1-6])(?!\d)/);
    return match ? '초' + match[1] : '';
}

function timetableSectionGrades(section, classes) {
    if (section !== 'elementary') return TIMETABLE_HIGH_GRADES;
    const present = (classes || []).map(getTimetableHighGrade).filter(g => /^초[1-6]$/.test(g));
    return [...new Set(['초6', ...present])].sort();
}

function normalizeTimetableGradeLabel(value) {
    if (timetableElementaryGrade(value)) return timetableElementaryGrade(value);
    var text = String(value || '').trim();
    if (/중\s*1|중1|예비\s*중\s*1/.test(text)) return '중1';
    if (/중\s*2|중2|예비\s*중\s*2/.test(text)) return '중2';
    if (/중\s*3|중3|예비\s*중\s*3/.test(text)) return '중3';
    if (/고\s*1|고1|예비\s*고\s*1/.test(text)) return '고1';
    if (/고\s*2|고2|예비\s*고\s*2/.test(text)) return '고2';
    if (/고\s*3|고3|예비\s*고\s*3/.test(text)) return '고3';
    return text;
}

function shouldHideGraduatingMiddleClassInDraft(cls, baseDate) {
    if (!isTimetableDraftMode() || !cls) return false;
    var now = baseDate || new Date();
    var draftYear = getSelectedTimetableDraftSchoolYear();
    if (now.getMonth() !== 11) return false;
    if (draftYear !== now.getFullYear() + 1) return false;
    if (Number(cls.is_active) === 0) return false;
    var assignmentRows = getTimetableDraftAssignmentRows(cls.id);
    var sourceGrades = assignmentRows
        .map(function(row) {
            var memoInfo = parseTimetableAssignmentMemo(row);
            return normalizeTimetableGradeLabel(memoInfo.source_grade || row.source_grade || '');
        })
        .filter(Boolean);
    if (sourceGrades.length && sourceGrades.length === assignmentRows.length) {
        return sourceGrades.every(function(grade) { return grade === '고3'; });
    }
    return false;
}

async function saveTimetableDraftEffectiveDate() {
    var ui = ensureTimetableVersionUiState();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId) return;
    var input = document.getElementById('tt-draft-effective-from');
    var value = input ? String(input.value || '').trim() : '';
    if (!value) {
        if (typeof toast === 'function') toast('적용일을 선택하세요.', 'warn');
        return;
    }
    try {
        var res = await api.patch('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId), { effective_from: value });
        if (!res || res.success === false) throw new Error((res && res.error) || 'effective date save failed');
        ui.selectedTimetableVersion = res.timetable_version || Object.assign({}, ui.selectedTimetableVersion || {}, { effective_from: value });
        ui.timetableVersions = (ui.timetableVersions || []).map(function(version) {
            return String(version.id) === String(ui.selectedTimetableVersionId) ? ui.selectedTimetableVersion : version;
        });
        if (typeof toast === 'function') toast('적용일이 저장되었습니다.', 'info');
        renderTimetable();
    } catch (e) {
        console.error('[saveTimetableDraftEffectiveDate] failed:', e);
        if (typeof toast === 'function') toast(e.message || '적용일 저장에 실패했습니다.', 'warn');
    }
}

function getTimetableDraftUnassignedName(row) {
    var info = findTimetableStudentById(String(row && (row.student_id || row.temp_student_id) || ''));
    return String((info && info.name) || getTimetableAssignmentSnapshotName(row) || '이름 없음').trim();
}

function formatTimetableNameList(names, limit) {
    names = (names || []).filter(Boolean);
    var max = limit || names.length;
    var text = names.slice(0, max).join(', ');
    if (names.length > max) text += ' 외 ' + (names.length - max) + '명';
    return text;
}

// 적용·예약 확인 창이 함께 쓰는 요약(반 수·학생 수·삭제한 반·미배정). 호출 전에 명단을 먼저 갱신해 둔다.
function buildTimetableDraftApplySummaryHtml() {
    var ui = ensureTimetableVersionUiState();
    var warnStyle = 'padding:10px 12px; border:1px solid rgba(255,149,0,0.24); background:rgba(255,149,0,0.08); border-radius:8px; font-size:12px; font-weight:700; line-height:1.5;';
    var classCount = getTimetableClassList().length;
    var assigned = getTimetableDraftAssignmentRows();
    var studentCount = new Set(assigned.filter(function(row) { return !row.temp_student_id; }).map(function(row) { return row.student_id; }).filter(Boolean)).size;
    var newCount = new Set(assigned.map(function(row) { return row.temp_student_id; }).filter(Boolean)).size;
    var unassigned = ui.selectedTimetableVersionUnassigned || [];
    var removed = ui.selectedTimetableVersionRemovedClasses || [];
    var rosterNotice = ui.timetableRosterNotice;
    var rosterNoticeHtml = rosterNotice && (rosterNotice.added.length || rosterNotice.removed.length || (rosterNotice.ended || []).length || rosterNotice.moved.length || (rosterNotice.addedClasses || []).length || (rosterNotice.closedClasses || []).length)
        ? '<div style="padding:10px 12px; border:1px solid var(--border); background:var(--surface-2); border-radius:8px; font-size:12px; font-weight:700; color:var(--secondary); line-height:1.5;">방금 현재 명단으로 갱신했습니다. 상단의 갱신 알림에서 바뀐 내용을 확인할 수 있습니다.</div>'
        : '';
    // 개편안에서 새로 등록한 학생(temp)은 반이 없으면 적용 때 학생으로 등록되지 않으므로 일반 미배정과 따로 경고한다.
    var unassignedTemp = unassigned.filter(function(row) { return !!String(row.temp_student_id || '').trim(); });
    var unassignedPlain = unassigned.filter(function(row) { return !String(row.temp_student_id || '').trim(); });
    var unassignedHtml = (unassignedPlain.length
        ? '<div style="' + warnStyle + '">미배정 ' + unassignedPlain.length + '명은 반 없이 적용됩니다: ' + apEscapeHtml(formatTimetableNameList(unassignedPlain.map(getTimetableDraftUnassignedName), 12)) + '</div>'
        : '') + (unassignedTemp.length
        ? '<div style="' + warnStyle + '">신규 등록 학생 ' + unassignedTemp.length + '명(' + apEscapeHtml(formatTimetableNameList(unassignedTemp.map(getTimetableDraftUnassignedName), 12)) + ')은 반이 없어 등록되지 않습니다.</div>'
        : '');
    var removedHtml = removed.length
        ? '<div>삭제한 반 ' + removed.length + '개: ' + apEscapeHtml(formatTimetableNameList(removed.map(function(row) { return row.name_snapshot || row.source_name || ''; }), 8)) + ' (운영에서도 닫힙니다)</div>'
        : '';
    // 졸업 대상(고3) 반은 개편안에 없고, 적용하면 운영에서도 닫힌다. 적용 전에 어떤 반이 닫히는지 보여 준다.
    var graduated = (ui.selectedTimetableVersionClasses || []).filter(function(row) {
        return String(row && row.status || '').toLowerCase() === 'excluded' && String(row.excluded_reason || '') === 'high_school_graduation';
    });
    var graduatedHtml = graduated.length
        ? '<div>졸업 반 ' + graduated.length + '개: ' + apEscapeHtml(formatTimetableNameList(graduated.map(function(row) {
            // 교사마다 같은 이름(중3A)의 반이 있어 담당을 붙여 구분한다.
            var teacherName = String(row.teacher_name_snapshot || '').trim();
            return (row.source_name || row.name_snapshot || '') + (teacherName ? '(' + teacherName + ')' : '');
        }), 8)) + ' (운영에서 닫히고 학생은 반 없이 남습니다)</div>'
        : '';
    return '' +
        '<div style="display:flex; flex-direction:column; gap:4px; padding:10px 12px; border:1px solid var(--border); background:var(--surface-2); border-radius:8px; font-size:13px; font-weight:700; color:var(--text); line-height:1.5;">' +
            '<div>반 ' + classCount + '개 · 학생 ' + studentCount + '명' + (newCount ? ' · 신규 등록 ' + newCount + '명' : '') + '</div>' +
            removedHtml +
            graduatedHtml +
        '</div>' +
        rosterNoticeHtml +
        unassignedHtml;
}

async function openTimetableDraftActivateConfirm() {
    var ui = ensureTimetableVersionUiState();
    var version = getSelectedTimetableVersionForView();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId || !version) return;
    // 열기 전에 먼저 현재 운영 명단으로 갱신한다. 그 결과가 반영된 숫자를 보여 줘야 낡은 명단으로 적용하지 않는다.
    var fresh = await reloadTimetableDraftDetail();
    if (!fresh) return;
    version = getSelectedTimetableVersionForView() || version;
    var effective = String(version.effective_from || '').trim() || '미지정';
    var isFuture = /^\d{4}-\d{2}-\d{2}$/.test(effective) && effective > getTimetableTodayString();
    var warnStyle = 'padding:10px 12px; border:1px solid rgba(255,149,0,0.24); background:rgba(255,149,0,0.08); border-radius:8px; font-size:12px; font-weight:700; line-height:1.5;';
    var futureWarn = isFuture
        ? '<div style="' + warnStyle + '">적용일이 아직 지나지 않았습니다. 그래도 적용하면 지금 운영 시간표로 반영됩니다. 적용일에 자동으로 반영하려면 [적용 예약]을 쓰세요.</div>'
        : '';
    var body = '' +
        '<div style="display:flex; flex-direction:column; gap:12px; padding:0 4px 4px;">' +
            '<div style="font-size:14px; font-weight:800; color:var(--text); line-height:1.5;">' + apEscapeHtml(version.title || '시간표 초안') + '</div>' +
            '<div style="font-size:13px; font-weight:700; color:var(--secondary); line-height:1.5;">적용일: ' + apEscapeHtml(effective) + '</div>' +
            futureWarn +
            buildTimetableDraftApplySummaryHtml() +
            '<div style="padding:10px 12px; border:1px solid var(--border); background:var(--surface-2); border-radius:8px; font-size:12px; font-weight:700; color:var(--secondary); line-height:1.5;">초등부는 월·수·금 수업과 담당·강의실을 확인하세요. 초등 신입은 적용 후 등록합니다.</div>' +
            '<div style="display:flex; justify-content:flex-end; gap:8px; padding-top:4px;">' +
                '<button class="btn" onclick="closeModal()">취소</button>' +
                '<button class="btn btn-primary" onclick="window.ttActivateDraftVersion()">개편 시간표 적용</button>' +
            '</div>' +
        '</div>';
    if (typeof showModalStep === 'function') showModalStep('개편 시간표 적용', body); else showModal('개편 시간표 적용', body);
}

// "○월 ○일" (YYYY-MM-DD 입력). 형식이 아니면 원문을 돌려준다.
function formatTimetableMonthDay(dateText) {
    var m = String(dateText || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? Number(m[2]) + '월 ' + Number(m[3]) + '일' : String(dateText || '');
}

function isTimetableVersionAutoApplyArmed(version) {
    return !!version && String(version.status || '') === 'scheduled' && Number(version.auto_apply_armed || 0) === 1;
}

function getTimetableDraftStatusText(version) {
    if (isTimetableVersionAutoApplyArmed(version)) {
        return formatTimetableMonthDay(version.effective_from) + ' 자동 적용 예약';
    }
    return getTimetableStatusLabel(version && version.status);
}

// [적용 예약]: 적용일이 되면 서버가 매일 0시 5분(한국 시간)에 명단을 맞춘 뒤 자동 적용한다.
async function openTimetableDraftScheduleConfirm() {
    var ui = ensureTimetableVersionUiState();
    var version = getSelectedTimetableVersionForView();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId || !version) return;
    var fresh = await reloadTimetableDraftDetail();
    if (!fresh) return;
    version = getSelectedTimetableVersionForView() || version;
    var effective = String(version.effective_from || '').trim();
    var validDate = /^\d{4}-\d{2}-\d{2}$/.test(effective);
    var warnStyle = 'padding:10px 12px; border:1px solid rgba(255,149,0,0.24); background:rgba(255,149,0,0.08); border-radius:8px; font-size:12px; font-weight:700; line-height:1.5;';
    var tooLate = !validDate || effective <= getTimetableTodayString();
    var message = !validDate
        ? '적용일을 먼저 정하고 [저장]을 눌러 주세요.'
        : (tooLate ? '적용일이 오늘이거나 이미 지났습니다. 예약 대신 [개편 시간표 적용]으로 바로 적용해 주세요.' : '');
    var body = '' +
        '<div style="display:flex; flex-direction:column; gap:12px; padding:0 4px 4px;">' +
            '<div style="font-size:14px; font-weight:800; color:var(--text); line-height:1.5;">' + apEscapeHtml(version.title || '시간표 초안') + '</div>' +
            '<div style="font-size:13px; font-weight:700; color:var(--secondary); line-height:1.5;">적용일: ' + apEscapeHtml(validDate ? effective : '미지정') + '</div>' +
            (message ? '<div style="' + warnStyle + '">' + apEscapeHtml(message) + '</div>' : '') +
            buildTimetableDraftApplySummaryHtml() +
            '<div style="padding:10px 12px; border:1px solid var(--border); background:var(--surface-2); border-radius:8px; font-size:12px; font-weight:700; color:var(--secondary); line-height:1.5;">예약해 두면 적용일 한국 시간 0시 5분에 그때의 현재 명단으로 맞춰 운영 시간표에 자동 반영됩니다. 예약한 뒤에도 배치와 적용일은 바꿀 수 있고, [예약 취소]로 되돌릴 수 있습니다. 초등부 시간 누락과 충돌은 예약 및 적용 전에 해소하세요.</div>' +
            '<div style="display:flex; justify-content:flex-end; gap:8px; padding-top:4px;">' +
                '<button class="btn" onclick="closeModal()">취소</button>' +
                (tooLate ? '' : '<button class="btn btn-primary" onclick="window.ttScheduleDraftConfirmed()">적용 예약</button>') +
            '</div>' +
        '</div>';
    if (typeof showModalStep === 'function') showModalStep('적용 예약', body); else showModal('적용 예약', body);
}

async function setTimetableDraftScheduledState(scheduled) {
    var ui = ensureTimetableVersionUiState();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId) return;
    var actionBtn = document.querySelector('#modal-body .btn-primary');
    if (actionBtn && actionBtn.disabled) return;
    if (actionBtn) actionBtn.disabled = true;
    try {
        var res = await api.patch('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId), { status: scheduled ? 'scheduled' : 'draft' });
        if (!res || res.success === false || !res.timetable_version) throw new Error((res && res.error) || 'schedule failed');
        ui.selectedTimetableVersion = res.timetable_version;
        ui.timetableVersions = (ui.timetableVersions || []).map(function(version) {
            return String(version.id) === String(res.timetable_version.id) ? res.timetable_version : version;
        });
        if (typeof closeModal === 'function') closeModal(true);
        if (typeof toast === 'function') toast(scheduled ? formatTimetableMonthDay(res.timetable_version.effective_from) + ' 자동 적용으로 예약했습니다.' : '적용 예약을 취소했습니다.', 'info');
        renderTimetable();
    } catch (e) {
        console.error('[setTimetableDraftScheduledState] failed:', e);
        if (typeof toast === 'function') toast(e.message || (scheduled ? '적용 예약에 실패했습니다. 적용일을 확인하세요.' : '예약 취소에 실패했습니다.'), 'warn');
        if (actionBtn) actionBtn.disabled = false;
    }
}

function openTimetableDraftScheduleCancelConfirm() {
    var version = getSelectedTimetableVersionForView();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !version) return;
    showModal('예약 취소', '' +
        '<div style="display:flex; flex-direction:column; gap:12px; padding:0 4px 4px;">' +
            '<div style="font-size:13px; font-weight:700; color:var(--text); line-height:1.6;">' + apEscapeHtml(formatTimetableMonthDay(version.effective_from)) + ' 자동 적용 예약을 취소합니다. 개편안은 그대로 남고 자동으로 적용되지 않습니다.</div>' +
            '<div style="display:flex; justify-content:flex-end; gap:8px; padding-top:4px;">' +
                '<button class="btn" onclick="closeModal(true)">닫기</button>' +
                '<button class="btn btn-primary" onclick="window.ttScheduleDraftCancelConfirmed()">예약 취소</button>' +
            '</div>' +
        '</div>');
}

// 최근 자동 적용 결과 띠(원장이 시간표를 열면 한 번 보여 준다. 닫으면 로그 id를 브라우저에 기억해 다시 안 뜬다).
var TIMETABLE_AUTO_APPLY_SEEN_KEY = 'ap_tt_auto_apply_seen';

function getTimetableAutoApplySeenId() {
    try { return String(localStorage.getItem(TIMETABLE_AUTO_APPLY_SEEN_KEY) || ''); } catch (e) { return ''; }
}

function setTimetableAutoApplySeenId(id) {
    try { localStorage.setItem(TIMETABLE_AUTO_APPLY_SEEN_KEY, String(id || '')); } catch (e) { /* 저장소를 못 써도 화면은 동작한다 */ }
}

function ensureTimetableAutoApplyLoaded() {
    var ui = ensureTimetableVersionUiState();
    if (!isTimetableAdminMode() || ui.timetableAutoApplyLoaded || ui.timetableAutoApplyLoading) return;
    ui.timetableAutoApplyLoading = true;
    api.get('timetable-versions/auto-apply-latest')
        .then(function(res) {
            ui.timetableAutoApply = res && res.success !== false && res.auto_apply ? res.auto_apply : null;
            ui.timetableAutoApplyLoaded = true;
            if (ui.timetableAutoApply && getTimetableAutoApplySeenId() !== String(ui.timetableAutoApply.id)) {
                if (document.getElementById('timetable-root') && typeof renderTimetable === 'function') renderTimetable();
            }
        })
        .catch(function(e) { console.warn('[ensureTimetableAutoApplyLoaded] failed:', e); })
        .finally(function() { ui.timetableAutoApplyLoading = false; });
}

function buildTimetableAutoApplyBannerHtml() {
    var ui = ensureTimetableVersionUiState();
    var log = ui.timetableAutoApply;
    if (!log || !log.id || getTimetableAutoApplySeenId() === String(log.id)) return '';
    var summary = log.summary || {};
    var btnStyle = getTimetableHeaderActionButtonStyle();
    var closeBtn = '<button class="btn" style="' + btnStyle + '" onclick="window.ttCloseAutoApplyNotice()">닫기</button>';
    if (String(log.status) === 'auto_failed') {
        return '<div class="tt-draft-bar" style="border-color:rgba(255,59,48,0.28);"><span>자동 적용에 실패했습니다. 개편안을 열어 직접 적용해 주세요.</span>' +
            '<span class="tt-draft-bar-actions">' +
                (log.version_id ? '<button class="btn" style="' + btnStyle + '" onclick="window.ttOpenDraftVersion(\'' + apEscapeHtml(String(log.version_id)) + '\')">개편안 보기</button>' : '') +
                closeBtn +
            '</span></div>';
    }
    var names = Array.isArray(summary.unassigned_students) ? summary.unassigned_students : [];
    return '<div class="tt-draft-bar"><span>개편안이 ' + apEscapeHtml(formatTimetableMonthDay(summary.applied_on || String(log.created_at || '').slice(0, 10))) + ' 자동 적용되었습니다' +
        (names.length ? ' · 반 없는 학생 ' + names.length + '명(' + apEscapeHtml(formatTimetableNameList(names, 5)) + ')' : '') + '</span>' +
        '<span class="tt-draft-bar-actions">' + closeBtn + '</span></div>';
}

window.ttCloseAutoApplyNotice = function() {
    var log = ensureTimetableVersionUiState().timetableAutoApply;
    if (log && log.id) setTimetableAutoApplySeenId(log.id);
    renderTimetable();
};
window.ttScheduleDraft = function() { openTimetableDraftScheduleConfirm(); };
window.ttScheduleDraftConfirmed = function() { setTimetableDraftScheduledState(true); };
window.ttScheduleDraftCancel = function() { openTimetableDraftScheduleCancelConfirm(); };
window.ttScheduleDraftCancelConfirmed = function() { setTimetableDraftScheduledState(false); };

async function confirmTimetableDraftActivate() {
    var ui = ensureTimetableVersionUiState();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId) return;
    var actionBtn = document.querySelector('#modal-body .btn-primary');
    if (actionBtn && actionBtn.disabled) return;
    if (actionBtn) actionBtn.disabled = true;
    try {
        var res = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/activate', {});
        if (res && Number(res.status) === 409 && res.error === 'roster_mismatch') {
            // 안전장치: 서버가 현재 명단과 다른 개편안은 적용하지 않는다.
            showModal('먼저 현재 명단과 맞춰 주세요', '' +
                '<div style="display:flex; flex-direction:column; gap:12px; padding:0 4px 4px;">' +
                    '<div style="font-size:13px; font-weight:700; color:var(--text); line-height:1.5;">개편안을 짜는 동안 운영 명단이 바뀌었습니다. 현재 명단과 맞춘 뒤 다시 적용해 주세요.</div>' +
                    '<div style="display:flex; justify-content:flex-end; gap:8px;">' +
                        '<button class="btn" onclick="closeModal(true)">닫기</button>' +
                        '<button class="btn btn-primary" onclick="closeModal(true);window.ttRefreshDraftRoster()">맞추기</button>' +
                    '</div>' +
                '</div>');
            return;
        }
        if (!res || res.success === false) throw new Error((res && res.error) || 'activate failed');
        var unassignedCount = Number(res.unassigned_student_count || 0);
        if (typeof toast === 'function') toast(unassignedCount ? '운영 시간표에 적용되었습니다. 미배정 ' + unassignedCount + '명은 반 없이 적용되었습니다.' : '운영 시간표에 적용되었습니다.', unassignedCount ? 'warn' : 'info');
        if (typeof closeModal === 'function') closeModal(true);
        await loadTimetableVersionsForView({ force: true });
        if (typeof refreshDataOnly === 'function') {
            const refreshed = await refreshDataOnly().catch(() => false);
            if (!refreshed) toast('적용되었습니다. 새 명단을 확인하려면 새로고침하세요.', 'warn');
        }
        returnToActiveTimetableView();
    } catch (e) {
        console.error('[confirmTimetableDraftActivate] failed:', e);
        if (typeof toast === 'function') toast(e.message || '개편 시간표 적용에 실패했습니다.', 'warn');
        if (actionBtn) actionBtn.disabled = false;
    }
}

function openTimetableDraftAddStudentModal(classId) {
    if (timetableElementaryGrade(findTimetableClassById(classId)?.grade)) return;
    if (!isTimetableAdminMode() || !isTimetableDraftMode()) return;
    var cls = findTimetableClassById(classId);
    if (!cls) return;
    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        state.ui.pendingTimetableDraftAddStudent = { classId: String(classId) };
    }
    showModal('학생 추가', '' +
        '<div style="display:flex; flex-direction:column; gap:10px;">' +
            '<div style="font-size:13px; font-weight:800; color:var(--text); line-height:1.5;">' + apEscapeHtml(getTimetableClassOptionLabel(cls)) + '</div>' +
            '<input id="tt-draft-student-name" class="btn" placeholder="학생 이름" style="text-align:left; background:var(--surface-2); border:none;">' +
            '<input id="tt-draft-student-school" class="btn" placeholder="학교" style="text-align:left; background:var(--surface-2); border:none;">' +
            '<select id="tt-draft-student-grade" class="btn" style="background:var(--surface-2); border:none;">' +
                ['중1','중2','중3','고1','고2','고3'].map(function(g) { return '<option value="' + g + '"' + (String(cls.grade || '') === g ? ' selected' : '') + '>' + g + '</option>'; }).join('') +
            '</select>' +
            '<input id="tt-draft-student-pin" class="btn" placeholder="PIN은 비워두면 자동 발급" style="text-align:left; background:var(--surface-2); border:none;">' +
            '<input id="tt-draft-student-memo" class="btn" placeholder="메모" style="text-align:left; background:var(--surface-2); border:none;">' +
        '</div>',
        '추가',
        confirmTimetableDraftAddStudent
    );
}

async function confirmTimetableDraftAddStudent() {
    var ui = ensureTimetableVersionUiState();
    var pending = (typeof state !== 'undefined' && state.ui) ? state.ui.pendingTimetableDraftAddStudent : null;
    var classId = pending ? String(pending.classId || '').trim() : '';
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId || !classId) return;
    var name = String((document.getElementById('tt-draft-student-name') || {}).value || '').trim();
    if (!name) {
        if (typeof toast === 'function') toast('학생 이름을 입력하세요.', 'warn');
        return;
    }
    var payload = {
        class_id: classId,
        version_class_id: classId,
        name: name,
        school_name: String((document.getElementById('tt-draft-student-school') || {}).value || '').trim(),
        grade: String((document.getElementById('tt-draft-student-grade') || {}).value || '').trim(),
        student_pin: String((document.getElementById('tt-draft-student-pin') || {}).value || '').trim(),
        memo: String((document.getElementById('tt-draft-student-memo') || {}).value || '').trim()
    };
    var actionBtn = document.querySelector('#modal-body .btn-primary');
    if (actionBtn && actionBtn.disabled) return;
    if (actionBtn) actionBtn.disabled = true;
    try {
        var res = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/students/draft-create', payload);
        if (!res || res.success === false || !res.student) throw new Error((res && (res.message || res.error)) || 'student create failed');
        syncTimetableDraftStudentInState(res.student);
        syncSelectedTimetableVersionStudentAssignmentsInState(res.timetable_version_student_assignments || [{
            version_id: ui.selectedTimetableVersionId,
            class_id: classId,
            version_class_id: classId,
            student_id: res.student.id,
            student_name_snapshot: res.student.name
        }], classId);
        if (state && state.ui) state.ui.pendingTimetableDraftAddStudent = null;
        if (typeof closeModal === 'function') closeModal(true);
        if (typeof toast === 'function') toast('학생이 추가되었습니다.', 'info');
        renderTimetable();
    } catch (e) {
        console.error('[confirmTimetableDraftAddStudent] failed:', e);
        if (typeof toast === 'function') toast('학생 추가에 실패했습니다.', 'warn');
        if (actionBtn) actionBtn.disabled = false;
    }
}

async function createNextYearTimetableDraft() {
    if (isTimetableMonthArchiveMode() || !canManageTimetableDrafts()) return;
    await loadTimetableVersionsForView({ force: true });
    var existingDraft = getDraftTimetableVersionsForView()[0];
    if (existingDraft) return openTimetableDraftVersion(existingDraft.id);

    var targetYear = getNextTimetableDraftYear(new Date());
    var res = await api.post('timetable-versions/create-next-draft', { school_year: targetYear });
    if (!res || res.success === false || !res.timetable_version) return;
    await loadTimetableVersionsForView({ force: true });
    await openTimetableDraftVersion(res.timetable_version.id);
}

async function runTimetableDraftScanPreview() {
    var ui = ensureTimetableVersionUiState();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId) return;
    var res = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/scan-preview', {});
    if (!res || res.success === false) return;
    ui.timetableDraftPreviewResult = {
        version_id: res.version_id || ui.selectedTimetableVersionId,
        counts: res.counts || { student: 0, teacher: 0, room: 0, total: 0 },
        conflicts: Array.isArray(res.conflicts) ? res.conflicts : []
    };
    var counts = ui.timetableDraftPreviewResult.counts || {};
    if (typeof toast === 'function') {
        toast(
            '충돌 확인 결과: 학생 ' + Number(counts.student || 0) + '건 · 선생님 ' + Number(counts.teacher || 0) + '건 · 교실 ' + Number(counts.room || 0) + '건' +
            (res.adjacent ? ' · 초등부 이동 시간 없음 ' + res.adjacent + '건' : ''),
            counts.total || res.adjacent ? 'warn' : 'info'
        );
    }
    renderTimetable();
}

function getTimetableConflictDayLabel(day) {
    var map = { mon: '월', tue: '화', wed: '수', thu: '목', fri: '금', sat: '토', sun: '일' };
    var normalized = normalizeTimetableSlotDay(day);
    return map[normalized] || String(day || '-');
}

function getTimetableConflictClassLabel(classId) {
    var cls = findTimetableClassById(classId);
    if (cls) return getTimetableClassOptionLabel(cls);
    return String(classId || '-');
}

function getTimetableConflictTargetLabel(conflict) {
    var type = String(conflict && conflict.conflict_type || '');
    var target = String(conflict && conflict.target_id || '').trim();
    if (type === 'student') {
        var student = findTimetableStudentById(target);
        return student && student.name ? student.name : (target || '학생 확인');
    }
    if (type === 'teacher') return target || '선생님 확인';
    if (type === 'room') return target || '교실 확인';
    return target || '대상 확인';
}

function getTimetableConflictTypeMeta(type) {
    if (type === 'student') {
        return {
            title: '학생 충돌',
            badge: '위험',
            tone: 'danger',
            guide: '같은 시간에 두 반 이상 배정된 학생이 있습니다. 운영 전 반드시 해소해야 합니다.',
            border: 'rgba(255,59,48,0.22)',
            bg: 'rgba(255,59,48,0.06)',
            color: '#C2410C'
        };
    }
    if (type === 'teacher') {
        return {
            title: '선생님 확인',
            badge: '운영 예외 가능',
            tone: 'warning',
            guide: '합반·클리닉·격주 수업 등 운영상 허용되는 경우도 있습니다. 학생 충돌과 구분해서 검토하세요.',
            border: 'rgba(255,149,0,0.24)',
            bg: 'rgba(255,149,0,0.08)',
            color: '#B45309'
        };
    }
    if (type === 'room') {
        return {
            title: '교실 확인',
            badge: '교실 배정 확인',
            tone: 'info',
            guide: '같은 교실에 시간이 겹치는 수업이 있습니다. 배정을 확인해주세요.',
            border: 'rgba(0,122,255,0.20)',
            bg: 'rgba(0,122,255,0.06)',
            color: 'var(--primary)'
        };
    }
    return {
        title: '기타 확인',
        badge: '확인',
        tone: 'info',
        guide: '시간표 충돌 후보입니다.',
        border: 'var(--border)',
        bg: 'var(--surface-2)',
        color: 'var(--text)'
    };
}

function groupTimetableDraftPreviewConflicts(conflicts) {
    var grouped = { student: [], teacher: [], room: [] };
    (Array.isArray(conflicts) ? conflicts : []).forEach(function(conflict) {
        var type = String(conflict && conflict.conflict_type || '');
        if (!grouped[type]) grouped[type] = [];
        grouped[type].push(conflict);
    });
    return grouped;
}

function buildTimetableConflictRowHtml(conflict) {
    var classA = getTimetableConflictClassLabel(conflict && conflict.class_a_id);
    var classB = getTimetableConflictClassLabel(conflict && conflict.class_b_id);
    var day = getTimetableConflictDayLabel(conflict && conflict.day_of_week);
    var time = String(conflict && conflict.overlap_start || '-').slice(0, 5) + '~' + String(conflict && conflict.overlap_end || '-').slice(0, 5);
    var target = getTimetableConflictTargetLabel(conflict);
    return '' +
        '<div style="padding:12px 0; border-top:1px solid rgba(0,0,0,0.06);">' +
            '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:6px;">' +
                '<div style="font-size:13px; font-weight:800; color:var(--text); line-height:1.5;">' + apEscapeHtml(target) + '</div>' +
                '<div style="font-size:12px; font-weight:800; color:var(--secondary); white-space:nowrap; line-height:1.5;">' + apEscapeHtml(day + ' ' + time) + '</div>' +
            '</div>' +
            '<div style="display:grid; grid-template-columns:1fr; gap:6px; font-size:12px; font-weight:700; color:var(--secondary); line-height:1.5;">' +
                '<div><span style="color:var(--text);">반 A</span> · ' + apEscapeHtml(classA) + '</div>' +
                '<div><span style="color:var(--text);">반 B</span> · ' + apEscapeHtml(classB) + '</div>' +
            '</div>' +
        '</div>';
}

function buildTimetableConflictSectionHtml(type, rows) {
    var meta = getTimetableConflictTypeMeta(type);
    rows = Array.isArray(rows) ? rows : [];
    return '' +
        '<section style="border:1px solid ' + meta.border + '; background:' + meta.bg + '; border-radius:14px; padding:14px;">' +
            '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:8px;">' +
                '<div>' +
                    '<div style="font-size:14px; font-weight:900; color:var(--text); line-height:1.4;">' + apEscapeHtml(meta.title) + ' ' + apEscapeHtml(String(rows.length)) + '건</div>' +
                    '<div style="font-size:12px; font-weight:700; color:var(--secondary); line-height:1.5; margin-top:4px;">' + apEscapeHtml(meta.guide) + '</div>' +
                '</div>' +
                '<span class="std-badge" style="background:rgba(255,255,255,0.75); color:' + meta.color + '; border:1px solid ' + meta.border + '; white-space:nowrap;">' + apEscapeHtml(meta.badge) + '</span>' +
            '</div>' +
            (rows.length ? rows.map(buildTimetableConflictRowHtml).join('') : '<div style="padding:12px 0 2px; font-size:12px; color:var(--secondary); font-weight:700;">충돌 없음</div>') +
        '</section>';
}

function buildTimetableDraftConflictDetailsHtml() {
    var ui = ensureTimetableVersionUiState();
    var result = ui.timetableDraftPreviewResult || {};
    var counts = result.counts || { student: 0, teacher: 0, room: 0, total: 0 };
    var grouped = groupTimetableDraftPreviewConflicts(result.conflicts || []);
    var total = Number(counts.total || (result.conflicts || []).length || 0);
    var summaryTone = Number(counts.student || 0) > 0
        ? 'border:1px solid rgba(255,59,48,0.22); background:rgba(255,59,48,0.06); color:#C2410C;'
        : 'border:1px solid rgba(0,122,255,0.20); background:rgba(0,122,255,0.06); color:var(--primary);';
    return '' +
        '<div style="display:flex; flex-direction:column; gap:12px;">' +
            '<div style="padding:12px 14px; border-radius:14px; ' + summaryTone + ' font-size:13px; font-weight:800; line-height:1.5;">' +
                '총 ' + apEscapeHtml(String(total)) + '건 · 학생 ' + apEscapeHtml(String(Number(counts.student || 0))) + '건 · 선생님 ' + apEscapeHtml(String(Number(counts.teacher || 0))) + '건 · 교실 ' + apEscapeHtml(String(Number(counts.room || 0))) + '건' +
            '</div>' +
            buildTimetableConflictSectionHtml('student', grouped.student || []) +
            buildTimetableConflictSectionHtml('teacher', grouped.teacher || []) +
            buildTimetableConflictSectionHtml('room', grouped.room || []) +
        '</div>';
}

function openTimetableDraftConflictDetailsModal() {
    var ui = ensureTimetableVersionUiState();
    if (!ui.timetableDraftPreviewResult) {
        if (typeof toast === 'function') toast('충돌 확인을 먼저 실행해주세요.', 'warn');
        return;
    }
    if (typeof showModalStep === 'function') showModalStep('충돌 확인 결과', buildTimetableDraftConflictDetailsHtml()); else showModal('충돌 확인 결과', buildTimetableDraftConflictDetailsHtml());
}




// ────────────────────────────────────────────
// 개편안 편집: 새로 만들기 · 반 수정/삭제/복원 · 학생 빼기/이동 · 현재 명단 갱신 알림
// ────────────────────────────────────────────

function openTimetableDraftRestartConfirm() {
    if (!isTimetableAdminMode() || !isTimetableDraftMode()) return;
    showModal('개편안 새로 만들기', '' +
        '<div style="display:flex; flex-direction:column; gap:12px; padding:0 4px 4px;">' +
            '<div style="font-size:13px; font-weight:700; color:var(--text); line-height:1.6;">지금 개편안의 배치를 모두 버리고 현재 운영 명단으로 다시 만듭니다. 되돌릴 수 없습니다.</div>' +
            '<div style="display:flex; justify-content:flex-end; gap:8px; padding-top:4px;">' +
                '<button class="btn" onclick="closeModal(true)">취소</button>' +
                '<button class="btn btn-primary" onclick="window.ttRestartDraftConfirmed()">새로 만들기</button>' +
            '</div>' +
        '</div>');
}

async function confirmTimetableDraftRestart() {
    var ui = ensureTimetableVersionUiState();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId) return;
    var actionBtn = document.querySelector('#modal-body .btn-primary');
    if (actionBtn && actionBtn.disabled) return;
    if (actionBtn) actionBtn.disabled = true;
    try {
        var res = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/restart', {});
        if (!res || res.success === false || !res.timetable_version) throw new Error((res && res.error) || 'restart failed');
        if (typeof closeModal === 'function') closeModal(true);
        await loadTimetableVersionsForView({ force: true });
        await openTimetableDraftVersion(res.timetable_version.id);
        if (typeof toast === 'function') toast('현재 운영 명단으로 개편안을 새로 만들었습니다.', 'info');
    } catch (e) {
        console.error('[confirmTimetableDraftRestart] failed:', e);
        if (typeof toast === 'function') toast('개편안을 새로 만들지 못했습니다.', 'warn');
        if (actionBtn) actionBtn.disabled = false;
    }
}

function openTimetableDraftClassEditModal(classId) {
    if (!isTimetableAdminMode() || !isTimetableDraftMode()) return;
    var cls = findTimetableClassById(classId);
    if (!cls) return;
    var cid = String(cls.id);
    var teachers = TIMETABLE_FIXED_TEACHERS.slice();
    var currentTeacher = String(cls.teacher_name || '').trim();
    if (currentTeacher && teachers.indexOf(currentTeacher) === -1) teachers.unshift(currentTeacher);
    var currentGrade = normalizeTimetableGradeLabel(cls.grade);
    var grades = ['초6', '중1', '중2', '중3', '고1', '고2', '고3'];
    if (currentGrade && grades.indexOf(currentGrade) === -1) grades.unshift(currentGrade);
    var teacherOptions = '<option value=""' + (currentTeacher ? '' : ' selected') + '>미지정</option>' + teachers.map(function(name) {
        return '<option value="' + apEscapeHtml(name) + '"' + (name === currentTeacher ? ' selected' : '') + '>' + apEscapeHtml(name) + '</option>';
    }).join('');
    // 학년이 비어 있는 반은 빈 선택지를 유지해야 저장할 때 중1로 바뀌지 않는다.
    var gradeOptions = (currentGrade ? '' : '<option value="" selected>미지정</option>') + grades.map(function(g) {
        return '<option value="' + apEscapeHtml(g) + '"' + (g === currentGrade ? ' selected' : '') + '>' + apEscapeHtml(g) + '</option>';
    }).join('');
    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        state.ui.pendingTimetableDraftClassEdit = { classId: cid };
    }
    showModal('반 수정', '' +
        '<div class="apms-unified-form">' +
            '<label class="apms-unified-label" for="tt-draft-class-name">반 이름</label>' +
            '<input id="tt-draft-class-name" class="apms-unified-control" value="' + apEscapeHtml(cls.name || '') + '" placeholder="반 이름">' +
            '<label class="apms-unified-label" for="tt-draft-class-grade">학년</label>' +
            '<select id="tt-draft-class-grade" class="apms-unified-control">' + gradeOptions + '</select>' +
            '<label class="apms-unified-label" for="tt-draft-class-teacher">담당 선생님</label>' +
            '<select id="tt-draft-class-teacher" class="apms-unified-control">' + teacherOptions + '</select>' +
            '<label class="apms-unified-label" for="tt-draft-class-textbook">교재</label>' +
            '<input id="tt-draft-class-textbook" class="apms-unified-control" value="' + apEscapeHtml(cls.textbook || '') + '" placeholder="교재">' +
            '<div style="font-size:12px; font-weight:700; color:var(--secondary); line-height:1.5;">요일·교시는 반 카드를 시간표 칸으로 끌어서 옮깁니다.</div>' +
            '<div><button type="button" class="btn" onclick="window.ttDraftClassRemoveConfirm(\'' + apEscapeHtml(cid) + '\')">이 반 삭제</button></div>' +
        '</div>',
        '저장',
        confirmTimetableDraftClassEdit
    );
}

async function confirmTimetableDraftClassEdit() {
    var ui = ensureTimetableVersionUiState();
    var pending = (typeof state !== 'undefined' && state.ui) ? state.ui.pendingTimetableDraftClassEdit : null;
    var classId = pending ? String(pending.classId || '').trim() : '';
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId || !classId) return;
    var name = String((document.getElementById('tt-draft-class-name') || {}).value || '').trim();
    if (!name) {
        if (typeof toast === 'function') toast('반 이름을 입력하세요.', 'warn');
        return;
    }
    var actionBtn = document.querySelector('#modal-body .btn-primary');
    if (actionBtn && actionBtn.disabled) return;
    if (actionBtn) actionBtn.disabled = true;
    try {
        var res = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/classes/update', {
            class_id: classId,
            name: name,
            grade: String((document.getElementById('tt-draft-class-grade') || {}).value || '').trim(),
            teacher_name: String((document.getElementById('tt-draft-class-teacher') || {}).value || '').trim(),
            textbook: String((document.getElementById('tt-draft-class-textbook') || {}).value || '').trim()
        });
        if (!res || res.success === false || !res.timetable_version_class) throw new Error((res && res.error) || 'class update failed');
        syncTimetableDraftClassInState(res.timetable_version_class);
        if (state && state.ui) state.ui.pendingTimetableDraftClassEdit = null;
        if (typeof closeModal === 'function') closeModal(true);
        if (typeof toast === 'function') toast('반 정보가 수정되었습니다.', 'info');
        renderTimetable();
    } catch (e) {
        console.error('[confirmTimetableDraftClassEdit] failed:', e);
        if (typeof toast === 'function') toast('반 수정에 실패했습니다.', 'warn');
        if (actionBtn) actionBtn.disabled = false;
    }
}

// 이름이 이미 "반"으로 끝나면(예: 중2 A반) 다시 붙이지 않는다("A반반" 방지).
function getTimetableClassNameWithBanSuffix(name) {
    var text = String(name || '').trim() || '이름 없는 ';
    return /반$/.test(text) ? text : text + '반';
}

function openTimetableDraftClassRemoveConfirm(classId) {
    if (!isTimetableAdminMode() || !isTimetableDraftMode()) return;
    var cls = findTimetableClassById(classId);
    if (!cls) return;
    var cid = String(cls.id);
    var studentCount = getTimetableDraftAssignmentRows(cid).length;
    showModal('반 삭제', '' +
        '<div style="display:flex; flex-direction:column; gap:12px; padding:0 4px 4px;">' +
            '<div style="font-size:13px; font-weight:700; color:var(--text); line-height:1.6;">' +
                apEscapeHtml(getTimetableClassNameWithBanSuffix(cls.name)) + '을 개편안에서 삭제합니다. 학생 ' + studentCount + '명은 미배정으로 옮겨집니다.' +
            '</div>' +
            '<div style="font-size:12px; font-weight:700; color:var(--secondary); line-height:1.5;">삭제한 반은 상단 "삭제한 반"에서 되살릴 수 있고, 개편안을 적용하면 운영에서도 닫힙니다.</div>' +
            '<div style="display:flex; justify-content:flex-end; gap:8px; padding-top:4px;">' +
                '<button class="btn" onclick="closeModal(true)">취소</button>' +
                '<button class="btn btn-primary" onclick="window.ttDraftClassRemoveConfirmed(\'' + apEscapeHtml(cid) + '\')">삭제</button>' +
            '</div>' +
        '</div>');
}

async function confirmTimetableDraftClassRemove(classId) {
    var ui = ensureTimetableVersionUiState();
    var cid = String(classId || '').trim();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId || !cid) return;
    var actionBtn = document.querySelector('#modal-body .btn-primary');
    if (actionBtn && actionBtn.disabled) return;
    if (actionBtn) actionBtn.disabled = true;
    try {
        var res = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/classes/remove', { class_id: cid });
        if (!res || res.success === false) throw new Error((res && res.error) || 'class remove failed');
        var removedId = String(res.version_class_id || cid);
        ui.selectedTimetableVersionClasses = (ui.selectedTimetableVersionClasses || []).map(function(row) {
            return String(row.id) === removedId ? Object.assign({}, row, { status: 'removed' }) : row;
        }).filter(function(row) { return !(res.deleted && String(row.id) === removedId); });
        applyTimetableDraftListsPayload(res);
        if (typeof closeModal === 'function') closeModal(true);
        if (typeof toast === 'function') toast('반을 개편안에서 삭제했습니다.', 'info');
        renderTimetable();
    } catch (e) {
        console.error('[confirmTimetableDraftClassRemove] failed:', e);
        if (typeof toast === 'function') toast('반 삭제에 실패했습니다.', 'warn');
        if (actionBtn) actionBtn.disabled = false;
    }
}

async function restoreTimetableDraftClass(classId) {
    var ui = ensureTimetableVersionUiState();
    var cid = String(classId || '').trim();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId || !cid) return;
    try {
        var res = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/classes/restore', { class_id: cid });
        if (!res || res.success === false || !res.timetable_version_class) throw new Error((res && res.error) || 'class restore failed');
        syncTimetableDraftClassInState(res.timetable_version_class);
        syncSelectedTimetableVersionSlotsInState(res.timetable_version_class.id, res.timetable_version_slots || []);
        applyTimetableDraftListsPayload(res);
        if (typeof toast === 'function') toast('삭제한 반을 되살렸습니다. 학생은 미배정에 남아 있습니다.', 'info');
        renderTimetable();
    } catch (e) {
        console.error('[restoreTimetableDraftClass] failed:', e);
        if (typeof toast === 'function') toast('반을 되살리지 못했습니다.', 'warn');
    }
}

async function unassignTimetableDraftStudent(studentId,sourceClassId) {
    var ui = ensureTimetableVersionUiState();
    var sid = String(studentId || '').trim();
    if (!isTimetableAdminMode() || !isTimetableDraftMode() || !ui.selectedTimetableVersionId || !sid) return false;
    try {
        var res = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/students/unassign', { student_id: sid, ...(sourceClassId ? {source_class_id:sourceClassId} : {}) });
        if (!res || res.success === false) throw new Error((res && res.error) || 'draft unassign failed');
        applyTimetableDraftListsPayload(res);
        if (typeof toast === 'function') toast('미배정으로 옮겼습니다.', 'info');
        renderTimetable();
        return true;
    } catch (e) {
        console.error('[unassignTimetableDraftStudent] failed:', e);
        if (typeof toast === 'function') toast('반에서 빼지 못했습니다.', 'warn');
        return false;
    }
}

// 학생 칩을 눌렀을 때(개편안 전용): 반에서 빼기 / 다른 반으로. 휴대폰에서는 끌어다 놓기가 어려워 이 창이 기본 수단이다.
function openTimetableDraftStudentActions(studentId, classId) {
    if (!isTimetableAdminMode() || !isTimetableDraftMode()) return;
    var sid = String(studentId || '').trim();
    var cid = String(classId || '').trim();
    var fromUnassigned = cid === TIMETABLE_UNASSIGNED_ID;
    var student = findTimetableStudentById(sid) || {};
    var currentClass = fromUnassigned ? null : findTimetableClassById(cid);
    var classes = getTimetableClassList()
        .filter(function(c) { return String(c.id) !== cid; })
        .sort(function(a, b) { return getTimetableClassOptionLabel(a).localeCompare(getTimetableClassOptionLabel(b), 'ko'); });
    var options = classes.map(function(c) {
        return '<option value="' + apEscapeHtml(String(c.id)) + '">' + apEscapeHtml(getTimetableClassOptionLabel(c)) + '</option>';
    }).join('');
    var name = String(student.name || '').trim() || '이름 없음';
    var showDetail = String(student.status || '') !== '입학예정';
    var currentLabel = fromUnassigned ? '미배정' : (currentClass ? getTimetableClassOptionLabel(currentClass) : '-');
    var moveLabel = fromUnassigned ? '반에 넣기' : '다른 반으로';
    showModal(name, '' +
        '<div class="apms-unified-form">' +
            '<div style="font-size:13px; font-weight:700; color:var(--secondary); line-height:1.5;">현재: ' + apEscapeHtml(currentLabel) + '</div>' +
            (options
                ? '<label class="apms-unified-label" for="tt-draft-move-target">' + moveLabel + '</label>' +
                  '<select id="tt-draft-move-target" class="apms-unified-control">' + options + '</select>' +
                  '<div><button type="button" class="btn btn-primary" onclick="window.ttDraftStudentMove(\'' + apEscapeHtml(sid) + '\',\'' + apEscapeHtml(cid) + '\')">' + moveLabel + '</button></div>'
                : '<div style="font-size:13px; font-weight:700; color:var(--secondary);">이동할 반이 없습니다.</div>') +
            '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
                (fromUnassigned ? '' : '<button type="button" class="btn" onclick="closeModal(true);window.ttDraftStudentUnassign(\'' + apEscapeHtml(sid) + '\',\'' + apEscapeHtml(cid) + '\')">반에서 빼기</button>') +
                (showDetail ? '<button type="button" class="btn" onclick="closeModal(true);openStudentDetailFromTimetable(\'' + apEscapeHtml(sid) + '\')">학생 상세 보기</button>' : '') +
            '</div>' +
        '</div>');
}

async function moveTimetableDraftStudentFromModal(studentId, sourceClassId) {
    var select = document.getElementById('tt-draft-move-target');
    var targetId = select ? String(select.value || '').trim() : '';
    if (!targetId) return;
    if (typeof closeModal === 'function') closeModal(true);
    await assignTimetableDraftStudent(String(studentId || ''), sourceClassId === TIMETABLE_UNASSIGNED_ID ? '' : String(sourceClassId || ''), targetId);
}

function buildTimetableRosterSummaryParts(notice) {
    var parts = [];
    var added = notice.added || [];
    var removed = notice.removed || [];
    var ended = notice.ended || [];
    var moved = notice.moved || [];
    var addedClasses = notice.addedClasses || [];
    var closedClasses = notice.closedClasses || [];
    if (closedClasses.length) {
        parts.push('운영에서 닫힌 반 ' + closedClasses.length + '개 삭제(' + formatTimetableNameList(closedClasses.map(function(row) { return row.name; }), 3) + ')');
    }
    if (addedClasses.length) {
        parts.push('새 반 ' + addedClasses.length + '개 추가(' + formatTimetableNameList(addedClasses.map(function(row) { return row.name; }), 3) + ')');
    }
    if (added.length) {
        parts.push('신입 ' + added.length + '명 추가(' + formatTimetableNameList(added.map(function(row) {
            return row.student_name + ' → ' + (row.unassigned ? '미배정' : row.class_name);
        }), 3) + ')');
    }
    if (removed.length) {
        parts.push('퇴원 ' + removed.length + '명 제외(' + formatTimetableNameList(removed.map(function(row) { return row.student_name; }), 3) + ')');
    }
    if (ended.length) {
        parts.push('수강 종료 ' + ended.length + '건 반영');
    }
    if (moved.length) {
        parts.push('운영에서 반을 옮긴 ' + moved.length + '명 반영(' + formatTimetableNameList(moved.map(function(row) { return row.student_name; }), 3) + ')');
    }
    return parts;
}

function buildTimetableDraftRosterBannerHtml() {
    var ui = ensureTimetableVersionUiState();
    var notice = ui.timetableRosterNotice;
    var multi = ui.timetableRosterMulti || [];
    var unassigned = ui.selectedTimetableVersionUnassigned || [];
    var removed = ui.selectedTimetableVersionRemovedClasses || [];
    var btnStyle = getTimetableHeaderActionButtonStyle();
    var html = '';

    var noticeParts = notice ? buildTimetableRosterSummaryParts(notice) : [];
    if (noticeParts.length || multi.length) {
        html += '<div id="tt-roster-notice" class="tt-draft-bar">';
        if (noticeParts.length) html += '<span>현재 명단으로 갱신했습니다: ' + apEscapeHtml(noticeParts.join(' · ')) + '</span>';
        if (multi.length) html += '<span style="color:var(--secondary);">복수 수강 ' + multi.length + '명</span>';
        html += '<span class="tt-draft-bar-actions">' +
            '<button class="btn" style="' + btnStyle + '" onclick="window.ttOpenRosterDetail()">자세히</button>' +
            (noticeParts.length ? '<button class="btn" style="' + btnStyle + '" onclick="window.ttCloseRosterNotice()">닫기</button>' : '') +
        '</span></div>';
    }

    // 미배정 줄은 개편안에서 항상 보인다(0명이어도). 끌기 시작할 때 나타나면 표가 밀려 놓을 자리가 움직이기 때문이다.
    html += '<div id="tt-unassigned-bar" class="tt-draft-bar"' +
        ' ondragover="handleTimetableUnassignedDragOver(event)" ondragleave="handleTimetableClassDragLeave(event)" ondrop="handleTimetableUnassignedDrop(event)">' +
        '<span>미배정 ' + unassigned.length + '명' + (unassigned.length ? '' : ' ·') + '</span>' +
        (unassigned.length
            ? unassigned.map(function(row) {
                var sid = String(row.student_id || row.temp_student_id || '');
                return '<span class="tt-un-chip" draggable="true" data-student-id="' + apEscapeHtml(sid) + '" data-source-class-id="' + TIMETABLE_UNASSIGNED_ID + '"' +
                    ' ondragstart="handleTimetableStudentDragStart(event)" ondragend="handleTimetableStudentDragEnd(event)"' +
                    ' onclick="openTimetableDraftStudentActions(\'' + apEscapeHtml(sid) + '\',\'' + TIMETABLE_UNASSIGNED_ID + '\')">' + apEscapeHtml(getTimetableDraftUnassignedName(row)) + '</span>';
            }).join('')
            : '') +
        '<span style="color:var(--secondary);">' + (unassigned.length ? '학생을 눌러 반에 넣거나 반 카드로 끌어 넣으세요. 반 안의 학생을 여기로 끌면 반에서 빠집니다.' : '학생을 여기로 끌면 반에서 빠집니다') + '</span>' +
        '</div>';

    if (removed.length) {
        html += '<div class="tt-draft-bar"><span>삭제한 반 ' + removed.length + '개</span>' +
            removed.map(function(row) {
                return '<button class="btn" style="' + btnStyle + ' max-width:100%; white-space:normal; text-align:left;" onclick="window.ttRestoreDraftClass(\'' + apEscapeHtml(String(row.id)) + '\')" title="되살리기">' +
                    apEscapeHtml(row.name_snapshot || row.source_name || '이름 없음') + ' 되살리기</button>';
            }).join('') +
        '</div>';
    }
    return html;
}

function openTimetableDraftRosterDetailModal() {
    var ui = ensureTimetableVersionUiState();
    var notice = ui.timetableRosterNotice || { added: [], removed: [], moved: [], addedClasses: [], closedClasses: [] };
    var multi = ui.timetableRosterMulti || [];
    var sectionStyle = 'display:flex; flex-direction:column; gap:4px; padding:10px 12px; border:1px solid var(--border); background:var(--surface-2); border-radius:8px; font-size:13px; font-weight:700; color:var(--text); line-height:1.5;';
    var section = function(title, rows, unit) {
        if (!rows.length) return '';
        return '<div style="' + sectionStyle + '"><div style="font-size:12px; color:var(--secondary);">' + apEscapeHtml(title) + ' ' + rows.length + (unit || '명') + '</div>' +
            rows.map(function(text) { return '<div>' + apEscapeHtml(text) + '</div>'; }).join('') + '</div>';
    };
    var html = '<div style="display:flex; flex-direction:column; gap:10px; padding:0 4px 4px;">' +
        section('운영에서 닫혀 삭제한 반(되살리기 가능, 남은 학생은 미배정)', (notice.closedClasses || []).map(function(row) { return row.name; }), '개') +
        section('새 반 추가(운영에서 새로 연 반)', (notice.addedClasses || []).map(function(row) { return row.name; }), '개') +
        section('신입 추가', (notice.added || []).map(function(row) {
            return row.student_name + ' → ' + (row.unassigned ? '미배정 (현재 운영 반: ' + (row.ops_class_names || []).join(', ') + ')' : row.class_name);
        })) +
        section('퇴원·제적 제외', (notice.removed || []).map(function(row) { return row.student_name + ' (' + (row.class_name || '미배정') + '에서 제외)'; })) +
        section('운영에서 반을 옮겨 따라감', (notice.moved || []).map(function(row) { return row.student_name + ': ' + row.from_class_name + ' → ' + row.to_class_name; })) +
        section('수강 종료 반영', (notice.ended || []).map(function(row) { return row.student_name + ' · ' + row.class_name; }), '건') +
        section('복수 수강 중인 운영 반', multi.map(function(row) { return row.student_name + ': ' + (row.class_names || []).join(', '); })) +
        '<div style="font-size:12px; font-weight:700; color:var(--secondary); line-height:1.5;">원장님이 개편안에서 직접 옮기거나 미배정으로 뺀 학생, 삭제한 반은 갱신해도 되돌리지 않습니다.</div>' +
        '</div>';
    if (typeof showModalStep === 'function') showModalStep('현재 명단 갱신 내용', html); else showModal('현재 명단 갱신 내용', html);
}

function handleTimetableStudentDragEnd(event) {
    if (event && event.stopPropagation) event.stopPropagation();
}

function handleTimetableUnassignedDragOver(event) {
    if (!isTimetableAdminMode() || !isTimetableDraftMode()) return false;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    if (event.currentTarget) event.currentTarget.classList.add('tt-drop-ready');
    return false;
}

function handleTimetableUnassignedDrop(event) {
    if (!isTimetableAdminMode() || !isTimetableDraftMode()) return false;
    if (event && event.preventDefault) event.preventDefault();
    if (event && event.stopPropagation) event.stopPropagation();
    if (event && event.currentTarget) event.currentTarget.classList.remove('tt-drop-ready');
    var payload = readTimetableDropPayload(event);
    var studentId = String(payload.student_id || '').trim();
    var sourceClassId = String(payload.source_class_id || '').trim();
    if (payload.drag_type !== 'student' || !studentId || !sourceClassId || sourceClassId === TIMETABLE_UNASSIGNED_ID) return false;
    unassignTimetableDraftStudent(studentId, sourceClassId);
    return false;
}

window.ttRefreshDraftRoster = function() { refreshTimetableDraftRoster(); };
window.ttOpenRosterDetail = function() { openTimetableDraftRosterDetailModal(); };
window.ttCloseRosterNotice = function() {
    ensureTimetableVersionUiState().timetableRosterNotice = null;
    renderTimetable();
};
window.ttRestartDraft = function() { openTimetableDraftRestartConfirm(); };
window.ttRestartDraftConfirmed = function() { confirmTimetableDraftRestart(); };
window.ttDraftClassEdit = function(classId) { openTimetableDraftClassEditModal(classId); };
window.ttDraftClassRemoveConfirm = function(classId) { openTimetableDraftClassRemoveConfirm(classId); };
window.ttDraftClassRemoveConfirmed = function(classId) { confirmTimetableDraftClassRemove(classId); };
window.ttRestoreDraftClass = function(classId) { restoreTimetableDraftClass(classId); };
window.ttDraftStudentUnassign = function(studentId,sourceClassId) { unassignTimetableDraftStudent(studentId,sourceClassId); };
window.ttReloadDraft = function() { reloadTimetableDraftDetail(); };
window.ttDraftStudentMove = function(studentId, sourceClassId) { moveTimetableDraftStudentFromModal(studentId, sourceClassId); };

function getTimetableHeaderActionButtonStyle() {
    return 'min-height:28px; padding:5px 9px; font-size:11px; font-weight:700; border-radius:999px; ' +
        'background:var(--surface); color:var(--secondary); border:1px solid var(--border); box-shadow:none;';
}


function buildTimetableVersionHeaderActionsHtml() {
    if (!canOpenTimetableDrafts()) return '';
    var canManage = canManageTimetableDrafts();

    var draftVersions = getDraftTimetableVersionsForView();
    var selectedVersion = getSelectedTimetableVersionForView();
    var primaryDraft = draftVersions[0] || null;
    var btnStyle = getTimetableHeaderActionButtonStyle();

    if (!isTimetableDraftMode()) {
        var activeHtml = '<div style="display:flex; align-items:center; justify-content:flex-end; gap:6px; min-width:0;">';
        if (primaryDraft) {
            activeHtml += '<button class="btn" style="' + btnStyle + '" onclick="window.ttOpenDraftVersion(\'' + apEscapeHtml(String(primaryDraft.id || '')) + '\')">시간표 수정</button>';
        } else if (canManage) {
            activeHtml += '<button class="btn" style="' + btnStyle + '" onclick="window.ttCreateNextDraft()">내년시간표</button>';
        }
        activeHtml += '</div>';
        return activeHtml;
    }

    // 좁은 화면(휴대폰)에서는 버튼이 여러 줄에 놓이고 글자는 한 줄로 유지된다(.tt-draft-actions, installTimetableStyle).
    var html = '<div class="tt-draft-actions">';
    var draftBtnStyle = btnStyle.replace('min-height:28px; ', '') + ' white-space:nowrap;';

    if (isTimetableDraftMode() && selectedVersion) {
        html += '<span class="tt-draft-actions-title">' + apEscapeHtml(selectedVersion.title || '시간표 초안') + '</span>';
        html += '<span class="tt-draft-actions-status">' + apEscapeHtml(getTimetableDraftStatusText(selectedVersion)) + '</span>';
        if (!canManage) {
            html += '<span class="tt-draft-actions-status">적용일 ' + apEscapeHtml(selectedVersion.effective_from || '미정') + '</span>';
            html += '<button type="button" class="btn" style="' + draftBtnStyle + '" onclick="window.ttReloadDraft()">시간표 새로고침</button>';
            return html + '<button type="button" class="btn" style="' + draftBtnStyle + '" onclick="window.ttReturnActiveView()">운영 시간표로 이동</button></div>';
        }
        html += '<input id="tt-draft-effective-from" type="date" value="' + apEscapeHtml(selectedVersion.effective_from || '') + '" style="width:132px; padding:0 8px; border:1px solid var(--border); border-radius:999px; background:var(--surface); font-size:11px; font-weight:800; color:var(--text);">';
        html += '<button class="btn" style="' + draftBtnStyle + '" onclick="window.ttSaveDraftEffectiveDate()">저장</button>';
        html += '<button class="btn" style="' + draftBtnStyle + '" onclick="window.ttReturnActiveView()">운영 시간표로 이동</button>';
        html += '<button class="btn" style="' + draftBtnStyle + '" onclick="window.ttRefreshDraftRoster()" title="현재 운영 명단으로 개편안을 다시 맞춥니다">명단 새로고침</button>';
        html += '<button class="btn" style="' + draftBtnStyle + '" onclick="window.ttRestartDraft()" title="개편안을 버리고 현재 운영 명단으로 다시 만듭니다">새로 만들기</button>';
        html += '<button class="btn tt-draft-conflict-check" style="' + draftBtnStyle + '" onclick="window.ttScanDraftPreview()">충돌 확인</button>';
        html += isTimetableVersionAutoApplyArmed(selectedVersion)
            ? '<button class="btn" style="' + draftBtnStyle + '" onclick="window.ttScheduleDraftCancel()" title="적용일 자동 적용 예약을 취소합니다">예약 취소</button>'
            : '<button class="btn" style="' + draftBtnStyle + '" onclick="window.ttScheduleDraft()" title="적용일이 되면 자동으로 운영 시간표에 반영합니다">적용 예약</button>';
        html += '<button class="btn btn-primary" style="padding:5px 10px; font-size:11px; font-weight:800; border-radius:999px; white-space:nowrap;" onclick="window.ttOpenDraftActivateConfirm()">개편 시간표 적용</button>';
    } else if (primaryDraft) {
        html += '<button class="btn" style="' + btnStyle + '" onclick="window.ttOpenDraftVersion(\'' + apEscapeHtml(String(primaryDraft.id || '')) + '\')">개편시간표</button>';
    } else {
        html += '<button class="btn" style="' + btnStyle + '" onclick="window.ttCreateNextDraft()">개편시간표</button>';
    }

    html += '</div>';
    return html;
}

async function openRolloverPreview() {
    if (!isTimetableDraftMode() || !canManageTimetableDrafts()) return;
    const version = ensureTimetableVersionUiState().selectedTimetableVersionId;
    if (!version) return;
    const base = 'timetable-versions/' + encodeURIComponent(version);
    try {
        const data = await api.get(base + '/rollover-preview');
        const showFees = data.fees_included === true;
        const grades = ['초6', '중1', '중2', '중3', '고1', '고2', '고3'];
        const rows = data.students
            .map(
                (s, i) =>
                    `<tr><td>${apEscapeHtml(s.name)}</td><td>${apEscapeHtml(s.grade || '')}</td><td>${apEscapeHtml(s.classes.join(', ') || (s.graduate ? '졸업' : '미배정'))}${!s.classes.length && !s.graduate ? '<select data-place="' + i + '"><option value="">반 배정</option>' + data.classes.map((c) => '<option value="' + apEscapeHtml(c.id) + '">' + apEscapeHtml([c.name, c.teacher].filter(Boolean).join(' · ')) + '</option>').join('') + '</select>' : ''}</td>${showFees ? `<td>${Number(s.fee_before).toLocaleString()} → ${Number(s.fee_after).toLocaleString()}원</td>` : ''}<td><select data-index="${i}"><option value="">기본값 · ${apEscapeHtml(s.graduate ? '졸업' : s.next_grade || '확인 필요')}</option>${grades.map((g) => '<option ' + (s.target_grade === g ? 'selected' : '') + '>' + g + '</option>').join('')}</select></td></tr>`
            )
            .join('');
        showModal(
            '학년·수강 전환 미리보기',
            `<p>${apEscapeHtml(data.issues.join(' / '))}</p><p>${apEscapeHtml([data.summary, ...(data.scheduleNotes || [])].join(' / '))}</p><table id="rollover-preview"><thead><tr><th>학생</th><th>현재</th><th>새 반</th>${showFees ? '<th>수강료·부가항목</th>' : ''}<th>적용 학년</th></tr></thead><tbody>${rows}</tbody></table>`
        );
        document.getElementById('rollover-preview').onchange = async (e) => {
            const s = data.students[e.target.dataset.index];
            if (e.target.dataset.place !== undefined && e.target.value) {
                try {
                    const student = data.students[Number(e.target.dataset.place)];
                    const assigned = await api.post(base + '/students/assign', {
                        student_id: student.id,
                        target_class_id: e.target.value
                    });
                    if (!assigned.success) throw new Error(assigned.error || '반 배정 실패');
                    await openRolloverPreview();
                } catch (err) {
                    toast(err.message, 'warn');
                }
                return;
            }
            if (!s) return;
            try {
                const res = await api.post(base + '/grade-decision', { student_id: s.id, grade: e.target.value });
                if (!res.success) throw new Error(res.error || '저장 실패');
                await openRolloverPreview();
            } catch (err) {
                toast(err.message, 'warn');
            }
        };
    } catch (err) {
        toast(err.message, 'warn');
    }
}

function buildTimetableVersionBannerHtml() {
    if (!isTimetableAdminMode()) return '';

    var ui = ensureTimetableVersionUiState();
    var dueVersions = getTimetableDueDraftVersions(new Date());
    var previewCounts = ui.timetableDraftPreviewResult && ui.timetableDraftPreviewResult.counts
        ? ui.timetableDraftPreviewResult.counts
        : null;
    var html = buildTimetableAutoApplyBannerHtml();

    if (dueVersions.length > 0) {
        var dueVersion = dueVersions[0];
        html += '' +
            '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px 10px; padding:10px 12px; margin-bottom:10px; border:1px solid rgba(255,149,0,0.24); background:rgba(255,149,0,0.08); border-radius:10px;">' +
                '<div style="font-size:12px; font-weight:800; color:var(--text);">적용 예정일이 지났습니다. 초안을 확인하고 운영 시간표에 반영해주세요.</div>' +
                '<button class="btn" style="' + getTimetableHeaderActionButtonStyle() + '" onclick="window.ttOpenDraftVersion(\'' + apEscapeHtml(String(dueVersion.id || '')) + '\')">개편안 보기</button>' +
            '</div>';
    }

    if (previewCounts) {
        html += '' +
            '<div style="display:flex; flex-wrap:wrap; gap:8px 12px; padding:10px 12px; margin-bottom:10px; border:1px solid rgba(0,0,0,0.08); background:var(--surface); border-radius:10px; font-size:12px; font-weight:700; color:var(--text);">' +
                '<span>충돌 확인 결과</span>' +
                '<span>학생 충돌 ' + apEscapeHtml(String(Number(previewCounts.student || 0))) + '건</span>' +
                '<span>선생님 확인 ' + apEscapeHtml(String(Number(previewCounts.teacher || 0))) + '건</span>' +
                '<span>교실 확인 ' + apEscapeHtml(String(Number(previewCounts.room || 0))) + '건</span>' +
                (Number(previewCounts.student || 0) > 0 ? '<span style="color:#C2410C;">확인 필요</span>' : '') +
                (Number(previewCounts.total || 0) > 0 ? '<button class="btn" style="margin-left:auto; ' + getTimetableHeaderActionButtonStyle() + '" onclick="window.ttOpenDraftConflictDetails()">상세 보기</button>' : '') +
            '</div>';
    }

    if (isTimetableDraftMode()) html += buildTimetableDraftRosterBannerHtml();

    return html;
}

window.ttOpenDraftVersion = function(versionId) {
    openTimetableDraftVersion(versionId);
};

window.ttReturnActiveView = function() {
    returnToActiveTimetableView();
};

window.ttCreateNextDraft = function() {
    createNextYearTimetableDraft();
};

window.ttScanDraftPreview = function() {
    runTimetableDraftScanPreview();
};

window.ttOpenDraftConflictDetails = function() {
    openTimetableDraftConflictDetailsModal();
};

window.ttSaveDraftEffectiveDate = function() {
    saveTimetableDraftEffectiveDate();
};

window.ttOpenDraftActivateConfirm = function() {
    openTimetableDraftActivateConfirm();
};

window.ttActivateDraftVersion = function() {
    confirmTimetableDraftActivate();
};


function getTimetableClassList() {
    if (isTimetableMonthArchiveMode()) return (_getAllDb().classes || []).slice();
    if (isTimetableDraftMode()) {
        return getTimetableDraftVersionClassRows(true)
            .map(buildTimetableClassFromVersionClass)
            .filter(function(cls) { return !!(cls && cls.id); });
    }
    var db = _getAllDb();
    var mainDb = (typeof state !== 'undefined' && state.db) ? state.db : {};
    var allDb = (typeof state !== 'undefined' && state.allDb) ? state.allDb : {};
    var sources = [
        mainDb.timetable_classes,
        db.timetable_classes,
        allDb.timetable_classes,
        mainDb.classes,
        db.classes,
        allDb.classes
    ];
    var byId = {};
    sources.forEach(function(source) {
        (Array.isArray(source) ? source : []).forEach(function(row) {
            if (!row || !row.id) return;
            var id = String(row.id);
            byId[id] = Object.assign({}, byId[id] || {}, row);
        });
    });
    return Object.keys(byId).map(function(id) {
        return getTimetableMergedClass(byId[id]);
    });
}

function findTimetableClassById(classId) {
    var cid = String(classId || '');
    var ctx = getTimetableRenderContext();
    if (ctx && ctx.classesById && ctx.classesById[cid]) return ctx.classesById[cid];
    return getTimetableClassList().find(function(c) { return String(c.id) === cid; }) || null;
}

function findTimetableStudentById(studentId) {
    var sid = String(studentId || '');
    if (isTimetableDraftMode()) {
        var ui = ensureTimetableVersionUiState();
        var draftStudent = (ui.selectedTimetableVersionNewStudents || []).find(function(s) {
            return String(s.id || s.temp_student_id || '') === sid;
        });
        if (draftStudent) return draftStudent;
        var assignment = getTimetableDraftAssignmentRows().concat(ui.selectedTimetableVersionUnassigned || []).find(function(row) {
            return String(row.student_id || row.temp_student_id || '') === sid;
        });
        if (assignment) {
            var snapshot = parseTimetableJsonValue(assignment.student_snapshot);
            return {
                id: sid,
                name: (snapshot && snapshot.name) || getTimetableAssignmentSnapshotName(assignment) || assignment.student_name_snapshot || '',
                grade: (snapshot && snapshot.grade) || assignment.next_grade || assignment.source_grade || '',
                status: assignment.temp_student_id ? '입학예정' : ''
            };
        }
    }
    var db = _getAllDb();
    var mainDb = (typeof state !== 'undefined' && state.db) ? state.db : {};
    var allDb = (typeof state !== 'undefined' && state.allDb) ? state.allDb : {};
    var ctx = getTimetableRenderContext();
    if (ctx && ctx.studentsById && ctx.studentsById[sid]) return ctx.studentsById[sid];

    var source = _ttFirstNonEmptyArray(
        mainDb.timetable_students,
        db.timetable_students,
        allDb.timetable_students,
        mainDb.students,
        db.students,
        allDb.students
    );
    return source.find(function(s) { return String(s.id) === sid; }) || null;
}


function getTimetableClassStudentRows() {
    if (isTimetableMonthArchiveMode()) return _getAllDb().class_students || [];
    if (isTimetableDraftMode()) {
        return getTimetableDraftAssignmentRows();
    }
    var db = _getAllDb();
    var mainDb = (typeof state !== 'undefined' && state.db) ? state.db : {};
    var allDb = (typeof state !== 'undefined' && state.allDb) ? state.allDb : {};
    return _ttFirstNonEmptyArray(
        mainDb.timetable_class_students,
        db.timetable_class_students,
        allDb.timetable_class_students,
        mainDb.class_students,
        db.class_students,
        allDb.class_students
    );
}

function getTimetableStudentClassIds(studentId) {
    var sid = String(studentId || '');
    var seen = {};
    return getTimetableClassStudentRows()
        .filter(function(row) { return String(row.student_id) === sid; })
        .map(function(row) { return getTimetableDraftRowClassId(row); })
        .filter(function(classId) {
            if (!classId || seen[classId]) return false;
            seen[classId] = true;
            return true;
        });
}

function getTimetableClassSlots(classId) {
    var cls = findTimetableClassById(classId);
    var db = _getAllDb();
    var mainDb = (typeof state !== 'undefined' && state.db) ? state.db : {};
    var allDb = (typeof state !== 'undefined' && state.allDb) ? state.allDb : {};
    var slots = [];

    if (isTimetableDraftSection(getTimetableSectionForClass(cls))) {
        slots = getTimetableDraftSlotRows(classId).map(function(slot) {
            return {
                day: String(slot.day_of_week || '').trim(),
                start: String(slot.start_time || '').trim(),
                end: String(slot.end_time || '').trim()
            };
        });
    } else {
        slots = _ttFirstNonEmptyArray(mainDb.class_time_slots, db.class_time_slots, allDb.class_time_slots)
            .filter(function(slot) { return String(slot.class_id) === String(classId); })
            .map(function(slot) {
                return {
                    day: String(slot.day_of_week || slot.day || '').trim(),
                    start: String(slot.start_time || '').trim(),
                    end: String(slot.end_time || '').trim()
                };
            })
            .filter(function(slot) { return slot.day && slot.start && slot.end; });
    }

    if (slots.length) return slots;
    if (isTimetableDraftSection(getTimetableSectionForClass(cls))) return [];
    if (!cls) return [];
    return getTimetableClassFallbackDays(cls).map(function(day) {
        return {
            day: day,
            start: getTimetablePeriodKey(cls),
            end: getTimetablePeriodKey(cls),
            fallback: true
        };
    }).filter(function(slot) { return slot.day && slot.start && slot.start !== 'unknown'; });
}

function ensureTimetableClassTimeSlotsLoaded() {
    if (typeof state === 'undefined' || !state.db || typeof api === 'undefined' || typeof api.get !== 'function') return;
    if (state.ui && state.ui.timetableSlotsLoaded) return;
    if (state.ui && state.ui.timetableSlotsLoading) return;
    if (Array.isArray(state.db.class_time_slots) && state.db.class_time_slots.length) return;

    if (!state.ui) state.ui = {};
    state.ui.timetableSlotsLoading = true;
    api.get('class-time-slots')
        .then(function(res) {
            var rows = Array.isArray(res && res.class_time_slots) ? res.class_time_slots : [];
            state.db.class_time_slots = rows;
            if (state.allDb) state.allDb.class_time_slots = rows;
            state.ui.timetableSlotsLoaded = true;
            state.ui.timetableSlotsLoading = false;
            // [깜박임 핫픽스] 시간표가 이미 떠 있으면 전체 재렌더 대신 grid만 다시 그린다.
            if (document.getElementById('timetable-root') && typeof renderTimetableGridOnly === 'function') renderTimetableGridOnly();
            else if (typeof renderTimetable === 'function') renderTimetable();
        })
        .catch(function(e) {
            console.warn('[ensureTimetableClassTimeSlotsLoaded] failed:', e);
            state.ui.timetableSlotsLoading = false;
        });
}

function getTimetableClassSlotRows(classId) {
    var cid = String(classId || '').trim();
    var ctx = getTimetableRenderContext();
    if (ctx && ctx.slotRowsByClassId && Object.prototype.hasOwnProperty.call(ctx.slotRowsByClassId, cid)) {
        return ctx.slotRowsByClassId[cid].slice();
    }

    var cls = findTimetableClassById(classId);
    var rows;
    if (isTimetableDraftSection(getTimetableSectionForClass(cls))) {
        rows = getTimetableDraftSlotRows(classId);
    } else {
        var db = _getAllDb();
        var mainDb = (typeof state !== 'undefined' && state.db) ? state.db : {};
        var allDb = (typeof state !== 'undefined' && state.allDb) ? state.allDb : {};
        // 월별 이력 화면은 저장 당시의 슬롯만 사용해야 한다. 현재 운영 슬롯을 먼저 읽으면
        // 과거 반의 교시/요일이 현재 시간표와 섞여 보관 화면이 달라질 수 있다.
        var slotSource = isTimetableMonthArchiveMode()
            ? _ttFirstNonEmptyArray(db.class_time_slots, mainDb.class_time_slots, allDb.class_time_slots)
            : _ttFirstNonEmptyArray(mainDb.class_time_slots, db.class_time_slots, allDb.class_time_slots);
        rows = slotSource
            .filter(function(slot) { return String(slot.class_id) === String(classId); })
            .map(function(slot) {
                return {
                    id: slot.id || '',
                    class_id: slot.class_id,
                    day_of_week: normalizeTimetableSlotDay(slot.day_of_week || slot.day || ''),
                    start_time: normalizeTimetableTime(slot.start_time || ''),
                    end_time: normalizeTimetableTime(slot.end_time || ''),
                    period_key: slot.period_key || '',
                    period_label: slot.period_label || '',
                    room_name: slot.room_name || null,
                    memo: slot.memo || null
                };
            })
            .filter(function(slot) { return slot.day_of_week && slot.start_time && slot.end_time; });
    }

    if (ctx && ctx.slotRowsByClassId && cid) ctx.slotRowsByClassId[cid] = rows.slice();
    return rows;
}

function normalizeTimetableSlotDay(day) {
    var raw = String(day || '').trim().toLowerCase();
    var map = {
        '1': 'mon', '2': 'tue', '3': 'wed', '4': 'thu', '5': 'fri', '6': 'sat', '0': 'sun', '7': 'sun',
        월: 'mon', 화: 'tue', 수: 'wed', 목: 'thu', 금: 'fri', 토: 'sat', 일: 'sun',
        monday: 'mon', mon: 'mon',
        tuesday: 'tue', tue: 'tue',
        wednesday: 'wed', wed: 'wed',
        thursday: 'thu', thu: 'thu',
        friday: 'fri', fri: 'fri',
        saturday: 'sat', sat: 'sat',
        sunday: 'sun', sun: 'sun'
    };
    return map[raw] || raw;
}

function normalizeTimetableTime(value) {
    var m = String(value || '').trim().match(/^(\d{1,2}):(\d{2})/);
    if (!m) return '';
    return String(Number(m[1])).padStart(2, '0') + ':' + m[2];
}

function getTimetableMiddlePeriodFromSlot(slot) {
    var start = normalizeTimetableTime(slot && slot.start_time);
    var end = normalizeTimetableTime(slot && slot.end_time);
    var archiveMode = isTimetableMonthArchiveMode();
    var label = String(slot && (slot.period_key || slot.period_label) || '').trim();
    if (archiveMode && label.indexOf('1교시') !== -1) return '1교시';
    if (archiveMode && label.indexOf('2교시') !== -1) return '2교시';
    if (archiveMode && label.indexOf('3교시') !== -1) return '3교시';
    if ((start === '16:50' || start === '04:50') && (end === '18:20' || end === '06:20')) return '1교시';
    if ((start === '18:30' || start === '06:30') && (end === '20:00' || end === '08:00')) return '2교시';
    if ((start === '20:00' || start === '08:00') && (end === '21:30' || end === '09:30')) return '3교시';
    // 월별 이력에서는 선생님별 실제 시간이 달라도 같은 1·2·3교시 행에 표시한다.
    if (archiveMode && start === '16:40' && end === '18:10') return '1교시';
    if (archiveMode && start === '18:20' && end === '19:50') return '2교시';
    if (archiveMode && start === '19:50' && end === '21:20') return '3교시';
    if (start === '16:50' || start === '04:50') return '1교시';
    if (start === '18:30' || start === '06:30') return '2교시';
    if (start === '20:00' || start === '08:00') return '3교시';
    return '';
}

function getTimetableMiddleGroupFromSlotDays(days) {
    var set = {};
    days.forEach(function(day) { set[normalizeTimetableSlotDay(day)] = true; });
    if (set.mon && set.wed && set.fri) return 'mwf';
    if (set.tue && set.thu && set.fri) return 'ttf';
    return '';
}

function getTimetableFallbackPlacementRows(cls) {
    var dg = getTimetableDayGroup(cls);
    var period = getTimetablePeriodKey(cls);
    if (TIMETABLE_MIDDLE_DAY_GROUPS.indexOf(dg) === -1 || period === 'unknown') return [];
    return [{
        class_id: cls.id,
        section: getTimetableSectionForClass(cls),
        day_group: dg,
        period_key: period,
        teacher_name: getTimetableClassTeacherName(cls),
        source: 'fallback'
    }];
}

function getTimetablePlacementRows(cls) {
    var classId = String(cls && cls.id || '').trim();
    var ctx = getTimetableRenderContext();
    if (ctx && ctx.placementRowsByClassId && Object.prototype.hasOwnProperty.call(ctx.placementRowsByClassId, classId)) {
        return ctx.placementRowsByClassId[classId].slice();
    }

    var finalRows = [];
    var slots = getTimetableClassSlotRows(cls && cls.id);
    if (!slots.length) {
        finalRows = getTimetableFallbackPlacementRows(cls);
        if (ctx && ctx.placementRowsByClassId && classId) ctx.placementRowsByClassId[classId] = finalRows.slice();
        return finalRows;
    }

    var grouped = {};
    slots.forEach(function(slot) {
        var period = getTimetableMiddlePeriodFromSlot(slot);
        if (!period) return;
        var key = period;
        if (!grouped[key]) grouped[key] = [];
        grouped[key].push(slot.day_of_week);
    });

    var rows = Object.keys(grouped).map(function(period) {
        var dg = getTimetableMiddleGroupFromSlotDays(grouped[period]);
        if (!dg) return null;
        return {
            class_id: cls.id,
            section: 'middle',
            day_group: dg,
            period_key: period,
            teacher_name: getTimetableClassTeacherName(cls),
            source: 'class_time_slots'
        };
    }).filter(Boolean);

    if (!rows.length) {
        finalRows = getTimetableFallbackPlacementRows(cls);
        if (ctx && ctx.placementRowsByClassId && classId) ctx.placementRowsByClassId[classId] = finalRows.slice();
        return finalRows;
    }
    if (rows.length > 1 && typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        if (!state.ui.timetablePlacementWarnings) state.ui.timetablePlacementWarnings = {};
        state.ui.timetablePlacementWarnings[String(cls.id)] = rows.length;
    }
    finalRows = [rows[0]];
    if (ctx && ctx.placementRowsByClassId && classId) ctx.placementRowsByClassId[classId] = finalRows.slice();
    return finalRows;
}

function getTimetableClassFallbackDays(cls) {
    var raw = String(cls && cls.schedule_days || '').trim();
    if (!raw) return [];
    return raw.split(/[,\s\/|]+/)
        .map(function(day) { return String(day || '').trim(); })
        .filter(Boolean);
}

function parseTimetableMinutes(value) {
    var m = String(value || '').match(/(\d{1,2}):(\d{2})/);
    if (!m) return null;
    return Number(m[1]) * 60 + Number(m[2]);
}

function doTimetableSlotsOverlap(a, b) {
    if (!a || !b || String(a.day) !== String(b.day)) return false;
    if (a.fallback || b.fallback) return String(a.start || '') === String(b.start || '');
    var aStart = parseTimetableMinutes(a.start);
    var aEnd = parseTimetableMinutes(a.end);
    var bStart = parseTimetableMinutes(b.start);
    var bEnd = parseTimetableMinutes(b.end);
    if (aStart === null || aEnd === null || bStart === null || bEnd === null) return false;
    return aStart < bEnd && bStart < aEnd;
}

function hasTimetableTransferTimeConflict(studentId, sourceClassId, targetClassId) {
    var targetSlots = getTimetableClassSlots(targetClassId);
    if (!targetSlots.length) return false;
    return getTimetableStudentClassIds(studentId)
        .filter(function(classId) {
            return String(classId) !== String(sourceClassId) && String(classId) !== String(targetClassId);
        })
        .some(function(classId) {
            var otherSlots = getTimetableClassSlots(classId);
            return targetSlots.some(function(targetSlot) {
                return otherSlots.some(function(otherSlot) {
                    return doTimetableSlotsOverlap(targetSlot, otherSlot);
                });
            });
        });
}


function handleTimetableStudentDragStart(event) {
    if (!isTimetableAdminMode()) {
        if (event && event.preventDefault) event.preventDefault();
        return false;
    }
    if (event && event.stopPropagation) event.stopPropagation();
    var el = event && event.currentTarget;
    if (!el || !event.dataTransfer) return true;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', JSON.stringify({
        drag_type: 'student',
        student_id: el.getAttribute('data-student-id') || '',
        source_class_id: el.getAttribute('data-source-class-id') || ''
    }));
    return true;
}

function handleTimetableClassDragOver(event) {
    if (!isTimetableAdminMode()) return false;
    var targetClassId = event && event.currentTarget ? event.currentTarget.getAttribute('data-drop-class-id') : '';
    if (!targetClassId) return false;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    event.currentTarget.classList.add('tt-drop-ready');
    return false;
}

function handleTimetableClassDragLeave(event) {
    if (event && event.currentTarget) event.currentTarget.classList.remove('tt-drop-ready');
}

function readTimetableDropPayload(event) {
    if (!event || !event.dataTransfer) return {};
    try {
        return JSON.parse(event.dataTransfer.getData('text/plain') || '{}') || {};
    } catch (e) {
        return {};
    }
}

async function assignTimetableDraftStudent(studentId, sourceClassId, targetClassId) {
    var ui = ensureTimetableVersionUiState();
    if (!ui.selectedTimetableVersionId || !studentId || !targetClassId) return false;
    try {
        var res = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/students/assign', {
            student_id: studentId,
            source_class_id: sourceClassId || '',
            target_class_id: targetClassId,
            version_class_id: targetClassId
        });
        if (!res || res.success === false) throw new Error((res && res.error) || 'draft assign failed');
        applyTimetableDraftListsPayload(res);
        if (typeof toast === 'function') toast('새학기 학생 배치가 변경되었습니다.', 'info');
        renderTimetable();
        return true;
    } catch (e) {
        console.error('[assignTimetableDraftStudent] failed:', e);
        if (typeof toast === 'function') toast('학생 배치에 실패했습니다.', 'warn');
        return false;
    }
}


function handleTimetableClassDrop(event) {
    if (!isTimetableAdminMode()) return false;
    if (event && event.preventDefault) event.preventDefault();
    if (event && event.stopPropagation) event.stopPropagation();
    if (event && event.currentTarget) event.currentTarget.classList.remove('tt-drop-ready');

    var payload = readTimetableDropPayload(event);
    if (payload.drag_type === 'class-card') {
        var cellEl = event && event.currentTarget && event.currentTarget.closest
            ? event.currentTarget.closest('[data-timetable-cell]')
            : null;
        if (cellEl) {
            var target = getTimetableCellContext(cellEl);
            var movingClassId = String(payload.class_id || '').trim();
            var movingClass = findTimetableClassById(movingClassId);
            if (movingClassId && target && movingClass) {
                openTimetableClassMoveConfirmModal({ classId: movingClassId, cls: movingClass, target: target });
            }
        }
        return false;
    }

    if (payload.drag_type && payload.drag_type !== 'student') return false;
    var studentId = String(payload.student_id || '').trim();
    var sourceClassId = String(payload.source_class_id || '').trim();
    var targetClassId = event && event.currentTarget ? String(event.currentTarget.getAttribute('data-drop-class-id') || '').trim() : '';

    if (!studentId || !sourceClassId || !targetClassId) return false;
    if (sourceClassId === targetClassId) return false;

    var fromUnassigned = isTimetableDraftMode() && sourceClassId === TIMETABLE_UNASSIGNED_ID;
    var student = findTimetableStudentById(studentId);
    var sourceClass = fromUnassigned ? null : findTimetableClassById(sourceClassId);
    var targetClass = findTimetableClassById(targetClassId);
    if (!student || (!sourceClass && !fromUnassigned) || !targetClass) {
        if (typeof toast === 'function') toast('학생 또는 반 정보를 찾을 수 없습니다.', 'warn');
        return false;
    }

    if (isTimetableDraftMode()) {
        assignTimetableDraftStudent(studentId, fromUnassigned ? '' : sourceClassId, targetClassId);
        return false;
    }

    openTimetableTransferConfirmModal({
        studentId: studentId,
        sourceClassId: sourceClassId,
        targetClassId: targetClassId,
        student: student,
        sourceClass: sourceClass,
        targetClass: targetClass,
        hasConflict: hasTimetableTransferTimeConflict(studentId, sourceClassId, targetClassId)
    });
    return false;
}


function handleTimetableClassCardDragStart(event) {
    const el = event.currentTarget;
    const classId = el?.dataset.dragClassId || '';
    if (!event.dataTransfer || !canEditTimetableClassTime(findTimetableClassById(classId)) ||
        event.target?.closest?.('.tt-std-name, .tt-std-empty, .tt-std-slot, [data-tt-high-select]')) {
        event.preventDefault();
        return false;
    }
    event.stopPropagation();
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', JSON.stringify({
        drag_type: el.dataset.slotId ? 'high-slot' : 'class-card',
        class_id: classId,
        slot_id: el.dataset.slotId || ''
    }));
    return true;
}

function handleTimetableCellDragOver(event) {
    if (!isTimetableDraftMode() && !isTimetableAdminMode()) return false;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    event.currentTarget?.classList.add('tt-cell-drop-ready');
    return false;
}

function handleTimetableCellDragLeave(event) {
    if (event && event.currentTarget) event.currentTarget.classList.remove('tt-cell-drop-ready');
}

function getTimetableCellContext(el) {
    if (!el) return null;
    return {
        section: el.getAttribute('data-section') || '',
        day_group: el.getAttribute('data-day-group') || '',
        day_of_week: el.getAttribute('data-day-of-week') || '',
        period_key: el.getAttribute('data-period-key') || '',
        teacher_name: el.getAttribute('data-teacher-name') || '',
        grade: el.getAttribute('data-grade') || '',
        start_time: el.getAttribute('data-start-time') || '',
        end_time: el.getAttribute('data-end-time') || ''
    };
}

function handleTimetableCellDrop(event) {
    event.preventDefault();
    event.currentTarget?.classList.remove('tt-cell-drop-ready');
    const payload = readTimetableDropPayload(event);
    if (!['class-card', 'high-slot'].includes(payload.drag_type)) return false;
    const cls = findTimetableClassById(payload.class_id);
    const target = getTimetableCellContext(event.currentTarget);
    if (!target || !canEditTimetableClassTime(cls) || target.section !== getTimetableSectionForClass(cls)) return false;

    if ((target.section === 'high' || target.section === 'elementary') && isTimetableDraftMode()) {
        openTimetableHighTimeEditor(cls, target, payload.slot_id);
    } else if (target.section === 'middle') {
        if (isTimetableDraftMode() && !canManageTimetableDrafts() &&
            target.teacher_name !== getTimetableClassTeacherName(cls)) return false;
        openTimetableClassMoveConfirmModal({ classId: cls.id, cls, target });
    }
    return false;
}

function describeTimetablePlacement(row) {
    if (!row) return '-';
    var dg = getTimetableDayGroupDisplayLabel(row.day_group) || '-';
    var time = getTimetableTimeDisplayLabel(row);
    return [dg, row.period_key || '-', time || '', row.teacher_name || '-'].filter(Boolean).join(' / ');
}

function openTimetableClassMoveConfirmModal(ctx) {
    var current = getTimetablePlacementRows(ctx.cls)[0] || null;
    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        state.ui.pendingTimetableClassMove = {
            classId: ctx.classId,
            versionId: ensureTimetableVersionUiState().selectedTimetableVersionId,
            target: ctx.target
        };
    }
    showModal('반 시간표 이동 확인', '' +
        '<div style="display:flex; flex-direction:column; gap:12px; padding:0 4px 4px;">' +
            '<div style="font-size:14px; font-weight:800; color:var(--text); line-height:1.5;">' + apEscapeHtml(getTimetableClassOptionLabel(ctx.cls)) + '</div>' +
            '<div style="display:grid; grid-template-columns:86px 1fr; gap:8px 10px; font-size:13px; line-height:1.5;">' +
                '<div style="color:var(--secondary); font-weight:700;">현재 위치</div>' +
                '<div style="font-weight:700;">' + apEscapeHtml(describeTimetablePlacement(current)) + '</div>' +
                '<div style="color:var(--secondary); font-weight:700;">이동할 위치</div>' +
                '<div style="font-weight:700;">' + apEscapeHtml(describeTimetablePlacement({ day_group: ctx.target.day_group, period_key: ctx.target.period_key, teacher_name: ctx.target.teacher_name })) + '</div>' +
                '<div style="color:var(--secondary); font-weight:700;">담당 선생님</div>' +
                '<div style="font-weight:700;">' + apEscapeHtml(ctx.target.teacher_name || '') + '</div>' +
            '</div>' +
            '<div style="padding:10px 12px; border:1px solid var(--border); background:var(--surface-2); color:var(--secondary); border-radius:8px; font-size:13px; font-weight:700; line-height:1.5;">저장 후 충돌 여부가 확인됩니다.</div>' +
            '<div style="display:flex; justify-content:flex-end; gap:8px; padding-top:4px;">' +
                '<button class="btn" onclick="closeModal(true)">취소</button>' +
                '<button class="btn btn-primary" onclick="confirmTimetableClassMove()">이동하기</button>' +
            '</div>' +
        '</div>');
}

function buildTimetableSlotsForCell(classId, target) {
    var time = TIMETABLE_MIDDLE_PERIOD_TIMES[target.period_key] || null;
    var days = TIMETABLE_MIDDLE_DAY_GROUP_DAYS[target.day_group] || [];
    if (!time || !days.length) return [];
    return days.map(function(day) {
        return {
            class_id: classId,
            day_of_week: day,
            start_time: time.start,
            end_time: time.end,
            room_name: null,
            memo: isTimetableDraftMode() ? 'draft timetable placement' : 'timetable cell placement'
        };
    });
}

function syncTimetableClassSlotsInState(classId, slots) {
    if (typeof state === 'undefined' || !state.db) return;
    var applyRows = function(dbObj) {
        if (!dbObj) return;
        var existing = Array.isArray(dbObj.class_time_slots) ? dbObj.class_time_slots : [];
        dbObj.class_time_slots = existing.filter(function(row) {
            return String(row.class_id) !== String(classId);
        }).concat(slots || []);
    };
    applyRows(state.db);
    if (state.allDb) applyRows(state.allDb);
}

function syncTimetableClassCompatInState(classId, target) {
    if (typeof state === 'undefined' || !state.db) return;
    var days = target.day_group === 'mwf' ? '1,3,5' : '2,4,5';
    var time = TIMETABLE_MIDDLE_PERIOD_TIMES[target.period_key] || {};
    var patchClass = function(dbObj) {
        if (!dbObj || !Array.isArray(dbObj.classes)) return;
        dbObj.classes.forEach(function(cls) {
            if (String(cls.id) === String(classId)) {
                cls.schedule_days = days;
                cls.day_group = target.day_group;
                cls.time_label = time.legacy || cls.time_label || '';
                cls.teacher_name = target.teacher_name || cls.teacher_name || '';
            }
        });
    };
    patchClass(state.db);
    if (state.allDb) patchClass(state.allDb);
}

async function updateTimetableClassCompat(classId, target) {
    var cls = findTimetableClassById(classId);
    if (!cls || typeof api === 'undefined' || typeof api.patch !== 'function') return;
    var time = TIMETABLE_MIDDLE_PERIOD_TIMES[target.period_key] || {};
    await api.patch('classes/' + encodeURIComponent(classId), {
        name: cls.name || '',
        grade: cls.grade || '',
        subject: cls.subject || '수학',
        teacher_name: target.teacher_name || cls.teacher_name || '',
        schedule_days: target.day_group === 'mwf' ? '1,3,5' : '2,4,5',
        day_group: target.day_group,
        time_label: time.legacy || cls.time_label || ''
    });
}

async function confirmTimetableClassMove() {
    var pending = (typeof state !== 'undefined' && state.ui) ? state.ui.pendingTimetableClassMove : null;
    const ui = ensureTimetableVersionUiState();
    if (!pending || !pending.classId || !pending.target ||
        pending.versionId !== ui.selectedTimetableVersionId ||
        !canEditTimetableClassTime(findTimetableClassById(pending.classId))) return;
    var slots = buildTimetableSlotsForCell(pending.classId, pending.target);
    if (!slots.length) {
        if (typeof toast === 'function') toast('이동에 실패했습니다. 다시 시도해주세요.', 'warn');
        return;
    }
    var actionBtn = document.querySelector('#modal-body .btn-primary');
    if (actionBtn && actionBtn.disabled) return;
    if (actionBtn) actionBtn.disabled = true;

    try {
        var result = null;
        if (isTimetableDraftMode()) {
            if (!ui.selectedTimetableVersionId) throw new Error('draft version id missing');
            result = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/slots/replace-class-slots', {
                class_id: pending.classId,
                version_class_id: pending.classId,
                slots: slots
            });
        } else {
            result = await api.post('class-time-slots/replace-class-slots', {
                class_id: pending.classId,
                slots: slots
            });
        }
        if (!result || !result.success) throw new Error((result && result.error) || 'replace failed');
        if (isTimetableDraftMode()) {
            if (ui.selectedTimetableVersionId !== pending.versionId) return;
            syncTimetableDraftSlotResult(pending.classId, result);
        } else {
            await updateTimetableClassCompat(pending.classId, pending.target);
            syncTimetableClassSlotsInState(pending.classId, result.class_time_slots || slots);
            syncTimetableClassCompatInState(pending.classId, pending.target);
            if (!elementary) try {
                var scan = await api.post('timetable-conflicts/scan', {});
                if (scan && Number(scan.count || 0) > 0 && typeof toast === 'function') toast('시간 충돌이 감지되었습니다.', 'warn');
            } catch (scanError) {
                console.warn('[confirmTimetableClassMove] conflict scan failed:', scanError);
            }
        }
        if (state && state.ui) state.ui.pendingTimetableClassMove = null;
        if (typeof closeModal === 'function') closeModal(true);
        if (typeof toast === 'function') toast(isTimetableDraftMode() ? '초안이 저장되었습니다.' : '이동이 완료되었습니다.', 'info');
        renderTimetable();
    } catch (e) {
        console.error('[confirmTimetableClassMove] failed:', e);
        if (typeof toast === 'function') toast(isTimetableDraftMode() ? '초안 저장에 실패했습니다.' : '이동에 실패했습니다. 다시 시도해주세요.', 'warn');
        if (actionBtn) actionBtn.disabled = false;
    }
}

function buildTimetableCellAttrs(section, data) {
    if (isTimetableMonthArchiveMode() || (!isTimetableDraftMode() && !isTimetableAdminMode())) return '';
    return ' data-timetable-cell="1"' +
        ' data-section="' + apEscapeHtml(section || '') + '"' +
        ' data-day-group="' + apEscapeHtml(data.day_group || '') + '"' +
        ' data-day-of-week="' + apEscapeHtml(data.day_of_week || '') + '"' +
        ' data-period-key="' + apEscapeHtml(data.period_key || '') + '"' +
        ' data-teacher-name="' + apEscapeHtml(data.teacher_name || '') + '"' +
        ' data-grade="' + apEscapeHtml(data.grade || '') + '"' +
        ' data-start-time="' + apEscapeHtml(data.start_time || '') + '"' +
        ' data-end-time="' + apEscapeHtml(data.end_time || '') + '"' +
        ' ondragover="handleTimetableCellDragOver(event)"' +
        ' ondragleave="handleTimetableCellDragLeave(event)"' +
        ' ondrop="handleTimetableCellDrop(event)"';
}


// The same editor is used by a new cell and by 운영 > 반 관리.
function elementarySlotFields(prefix, classId = '') {
    const rows = (state.db?.class_time_slots || []).filter(s => String(s.class_id) === String(classId));
    const field = (day, key, type, value, title) =>
        `<input type="${type}" aria-label="${title}" id="${prefix}-el-${day}-${key}" class="btn apms-unified-control"
            style="min-width:0;width:100%;padding:6px" placeholder="${title}" value="${apEscapeHtml(value)}">`;
    return '<div class="apms-unified-label">월·수·금 수업 시간 / 강의실</div>' +
        TIMETABLE_ELEMENTARY_DAYS.map((day,i) => {
            const slot = rows.find(s => normalizeTimetableSlotDay(s.day_of_week) === day);
            const label = ['월','수','금'][i];
            return `<div style="display:grid;align-items:center;grid-template-columns:20px minmax(0,1fr) minmax(0,1fr);gap:5px;margin:6px 0">
                <b>${label}</b>
                ${field(day,'start','time',slot?.start_time || TIMETABLE_ELEMENTARY_TIME.start,label+' 시작')}
                ${field(day,'end','time',slot?.end_time || TIMETABLE_ELEMENTARY_TIME.end,label+' 종료')}
                <div style="grid-column:2/-1">${field(day,'room','text',slot?.room_name || '',label+' 강의실')}</div>
            </div>`;
        }).join('') + '<div class="tt-elementary-note">같은 강의실이면 월요일에만 입력하세요. 수·금의 빈칸은 월요일 강의실을 사용합니다.</div>';
}

function collectElementarySlots(prefix) {
    const read = (day,key) => document.getElementById(prefix+'-el-'+day+'-'+key)?.value.trim() || '';
    const rows = TIMETABLE_ELEMENTARY_DAYS.map(day => ({
        day_of_week:day, start_time:read(day,'start'), end_time:read(day,'end'),
        room_name:read(day,'room') || read('mon','room')
    }));
    if (rows.some(s => !s.room_name || !s.start_time || !s.end_time || s.start_time >= s.end_time)) {
        toast('월·수·금 시작·종료 시간과 강의실을 확인하세요.', 'warn');
        return null;
    }
    return rows;
}

function buildTimetableAddClassButton(cell) {
    if (isTimetableMonthArchiveMode()) return '';
    if (!isTimetableAdminMode() || !['middle','elementary'].includes(cell.section)) return '';
    var encoded = encodeURIComponent(JSON.stringify(cell)).replace(/'/g, '%27');
    return '<button class="tt-add-class-cell" onclick="event.stopPropagation();openTimetableAddClassModal(\'' + encoded + '\')">+ 반 추가</button>';
}


function openTimetableAddClassModal(encodedCell) {
    if (!isTimetableAdminMode()) return;
    var cell = null;
    try {
        cell = JSON.parse(decodeURIComponent(encodedCell || ''));
    } catch (e) {
        cell = null;
    }
    if (!cell) return;
    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        state.ui.pendingTimetableAddClass = cell;
    }
    if (cell.section === 'elementary') {
        const grade = cell.grade || '초6';
        showModal('초등반 추가', `<div class="apms-unified-form">
            <label for="tt-add-class-name" class="apms-unified-label">반 이름</label>
            <input id="tt-add-class-name" class="btn apms-unified-control" maxlength="30" value="${apEscapeHtml(suggestTimetableClassName(grade))}">
            <input id="tt-add-class-grade" type="hidden" value="${apEscapeHtml(grade)}">
            <label class="apms-unified-label" for="tt-add-class-teacher">${apEscapeHtml(grade)} 수학 · 담당 선생님</label>
            <input id="tt-add-class-teacher" class="btn apms-unified-control" value="${apEscapeHtml(cell.teacher_name)}">
            <span class="tt-elementary-note">${isTimetableDraftMode() ? '개편안에 빈 반을 추가합니다.' : '현재 운영 반에 바로 추가합니다. 개강 전에는 개편시간표에서 준비하세요.'}</span>
            ${elementarySlotFields('tt')}
        </div>`, '추가', confirmTimetableAddClass);
        return;
    }
    var suggested = suggestTimetableClassName('중1');
    var dgLabel = cell.day_group === 'mwf' ? '월수금' : '화목금';
    showModal('반 추가', '' +
        '<div style="display:flex; flex-direction:column; gap:10px;">' +
            '<input id="tt-add-class-name" class="btn" value="' + apEscapeHtml(suggested) + '" placeholder="반 이름" style="text-align:left; background:var(--surface-2); border:none;">' +
            '<select id="tt-add-class-grade" class="btn" style="background:var(--surface-2); border:none;">' +
                ['중1','중2','중3'].map(function(g) { return '<option value="' + g + '"' + (g === '중1' ? ' selected' : '') + '>' + g + '</option>'; }).join('') +
            '</select>' +
            '<input id="tt-add-class-teacher" class="btn" value="' + apEscapeHtml(cell.teacher_name || '') + '" placeholder="담당 선생님" style="text-align:left; background:var(--surface-2); border:none;">' +
            '<input id="tt-add-class-subject" class="btn" value="수학" placeholder="과목" style="text-align:left; background:var(--surface-2); border:none;">' +
            '<div style="display:grid; grid-template-columns:80px 1fr; gap:8px 10px; font-size:13px; font-weight:700; color:var(--secondary);">' +
                '<div>요일 그룹</div><div style="color:var(--text);">' + apEscapeHtml(dgLabel) + '</div>' +
                '<div>교시</div><div style="color:var(--text);">' + apEscapeHtml(cell.period_key || '') + '</div>' +
            '</div>' +
        '</div>',
        '추가',
        confirmTimetableAddClass
    );
}

function suggestTimetableClassName(grade) {
    var existing = getTimetableClassList().map(function(c) { return String(c.name || ''); });
    var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    for (var i = 0; i < letters.length; i++) {
        var name = String(grade || '중1') + letters[i];
        if (existing.indexOf(name) === -1) return name;
    }
    return '';
}


async function confirmTimetableAddClass() {
    if (!isTimetableAdminMode()) return;
    var cell = (typeof state !== 'undefined' && state.ui) ? state.ui.pendingTimetableAddClass : null;
    if (!cell) return;
    var name = (document.getElementById('tt-add-class-name') || {}).value || '';
    var grade = (document.getElementById('tt-add-class-grade') || {}).value || '중1';
    var teacherName = (document.getElementById('tt-add-class-teacher') || {}).value || cell.teacher_name || '';
    var subject = (document.getElementById('tt-add-class-subject') || {}).value || '수학';
    name = String(name).trim();
    if (!name) {
        if (typeof toast === 'function') toast('반 이름을 입력하세요.', 'warn');
        return;
    }
    const elementary = cell.section === 'elementary';
    const elementarySlots = elementary ? collectElementarySlots('tt') : null;
    if (elementary && !elementarySlots) return;
    var time = elementary ? TIMETABLE_ELEMENTARY_TIME : TIMETABLE_MIDDLE_PERIOD_TIMES[cell.period_key] || {};
    var payload = {
        name: name,
        grade: grade,
        subject: subject,
        teacher_name: teacherName,
        schedule_days: cell.day_group === 'mwf' ? '1,3,5' : '2,4,5',
        day_group: cell.day_group,
        time_label: time.legacy || '',
        is_active: isTimetableDraftMode() ? 0 : 1,
        ...(elementary ? { slots:elementarySlots, day_group:'' } : {}),
        timetable_cell_create: true
    };
    var actionBtn = document.getElementById('modal-action-btn') || document.querySelector('#modal-body .btn-primary');
    if (cell.saving) return;
    cell.saving = true;
    if (actionBtn) actionBtn.disabled = true;
    try {
        var slots;
        var created;
        var classId;
        if (isTimetableDraftMode()) {
            var ui = ensureTimetableVersionUiState();
            if (!ui.selectedTimetableVersionId) throw new Error('selected version missing');
            classId = 'preview_' + Date.now();
            slots = elementarySlots || buildTimetableSlotsForCell(classId, cell);
            created = await api.post('timetable-versions/' + encodeURIComponent(ui.selectedTimetableVersionId) + '/classes/draft-create', Object.assign({}, payload, { slots: slots }));
            classId = created && (created.id || (created.class && created.class.id));
            if (!created || !created.success || !classId) throw new Error((created && created.error) || 'draft class create failed');
            syncTimetableDraftClassInState(created.timetable_version_class || created.class || Object.assign({ id: classId }, payload));
            syncSelectedTimetableVersionSlotsInState(classId, created.timetable_version_slots || []);
            syncSelectedTimetableVersionStudentAssignmentsInState((getTimetableDraftAssignmentRows()).concat(created.timetable_version_student_assignments || []));
        } else {
            created = await api.post('classes', payload);
            classId = created && (created.id || (created.class && created.class.id));
            if (!created || !created.success || !classId) throw new Error((created && created.error) || 'class create failed');
            slots = elementarySlots || buildTimetableSlotsForCell(classId, cell);
            var slotResult = elementary ? created : await api.post('class-time-slots/replace-class-slots', { class_id: classId, slots: slots });
            if (!slotResult || !slotResult.success) throw new Error((slotResult && slotResult.error) || 'slot create failed');
            if (!state.db.classes) state.db.classes = [];
            state.db.classes.push(created.class || Object.assign({ id: classId }, payload));
            syncTimetableClassSlotsInState(classId, slotResult.class_time_slots || slots);
            try {
                var scan = await api.post('timetable-conflicts/scan', {});
                if (scan && Number(scan.count || 0) > 0 && typeof toast === 'function') toast('시간 충돌이 감지되었습니다.', 'warn');
            } catch (scanError) {
                console.warn('[confirmTimetableAddClass] conflict scan failed:', scanError);
            }
        }
        if (state && state.ui) state.ui.pendingTimetableAddClass = null;
        if (typeof closeModal === 'function') closeModal(true);
        if (typeof toast === 'function') toast(isTimetableDraftMode() ? '개편안 반이 추가되었습니다.' : '반이 추가되었습니다.', 'info');
        renderTimetable();
    } catch (e) {
        cell.saving = false;
        console.error('[confirmTimetableAddClass] failed:', e);
        if (typeof toast === 'function') toast(elementary ? (e.message || '초등반을 저장하지 못했습니다.') : '이동에 실패했습니다. 다시 시도해주세요.', 'warn');
        if (actionBtn) actionBtn.disabled = false;
    }
}

function openTimetableTransferConfirmModal(ctx) {
    var warningHtml = ctx.hasConflict
        ? '<div style="padding:10px 12px; border:1px solid rgba(255,149,0,0.25); background:rgba(255,149,0,0.08); color:var(--text); border-radius:8px; font-size:13px; font-weight:700; line-height:1.5;">시간 충돌이 있을 수 있습니다. 이동 전 확인해주세요.</div>'
        : '<div style="padding:10px 12px; border:1px solid var(--border); background:var(--surface-2); color:var(--secondary); border-radius:8px; font-size:13px; font-weight:700; line-height:1.5;">시간 충돌 없음</div>';

    showModal('전반 확인', '' +
        '<div style="display:flex; flex-direction:column; gap:12px; padding:0 4px 4px;">' +
            '<div style="font-size:14px; font-weight:700; color:var(--text); line-height:1.5;">' + apEscapeHtml(ctx.student.name || '') + '</div>' +
            '<div style="display:grid; grid-template-columns:78px 1fr; gap:8px 10px; font-size:13px; line-height:1.5;">' +
                '<div style="color:var(--secondary); font-weight:700;">현재 반</div>' +
                '<div style="color:var(--text); font-weight:700;">' + apEscapeHtml(getTimetableClassOptionLabel(ctx.sourceClass)) + '</div>' +
                '<div style="color:var(--secondary); font-weight:700;">이동할 반</div>' +
                '<div style="color:var(--text); font-weight:700;">' + apEscapeHtml(getTimetableClassOptionLabel(ctx.targetClass)) + '</div>' +
            '</div>' +
            warningHtml +
            '<div style="display:flex; justify-content:flex-end; gap:8px; padding-top:4px;">' +
                '<button class="btn" onclick="closeModal(true)">취소</button>' +
                '<button class="btn btn-primary" onclick="confirmTimetableStudentTransfer()">전반하기</button>' +
            '</div>' +
        '</div>');

    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        state.ui.pendingTimetableTransfer = {
            studentId: ctx.studentId,
            sourceClassId: ctx.sourceClassId,
            targetClassId: ctx.targetClassId
        };
    }
}

function updateTimetableTransferClassRows(tableName, studentId, sourceClassId, targetClassId, serverRows, options) {
    options = options || {};
    if (typeof state === 'undefined' || !state.db) return;
    var skipCreateWhenEmpty = !!options.skipCreateWhenEmpty;
    var sid = String(studentId || '');
    var sourceCid = String(sourceClassId || '');
    var targetCid = String(targetClassId || '');
    var applyRows = function(dbObj) {
        if (!dbObj) return;
        if (skipCreateWhenEmpty && (!Array.isArray(dbObj[tableName]) || dbObj[tableName].length === 0)) return;
        var existing = Array.isArray(dbObj[tableName]) ? dbObj[tableName] : [];
        var otherRows = existing.filter(function(row) {
            if (String(row.student_id) !== sid) return true;
            return String(row.class_id) !== sourceCid && String(row.class_id) !== targetCid;
        });
        var targetRow = Array.isArray(serverRows)
            ? serverRows.find(function(row) { return String(row.student_id) === sid && String(row.class_id) === targetCid; })
            : null;
        dbObj[tableName] = otherRows.concat(targetRow || { class_id: targetCid, student_id: sid });
    };

    applyRows(state.db);
    if (state.allDb) applyRows(state.allDb);
}

function updateTimetableTransferEnrollmentRows(studentId, serverRows) {
    if (typeof state === 'undefined' || !state.db || !Array.isArray(serverRows)) return;
    var sid = String(studentId || '');
    var applyRows = function(dbObj) {
        if (!dbObj) return;
        var existing = Array.isArray(dbObj.student_enrollments) ? dbObj.student_enrollments : [];
        dbObj.student_enrollments = existing
            .filter(function(row) { return String(row.student_id || '') !== sid; })
            .concat(serverRows);
    };
    applyRows(state.db);
    if (state.allDb) applyRows(state.allDb);
}

async function confirmTimetableStudentTransfer() {
    if (!isTimetableAdminMode() || isTimetableDraftMode()) {
        if (typeof toast === 'function') toast('원장모드에서만 전반할 수 있습니다.', 'warn');
        return;
    }

    var pending = (typeof state !== 'undefined' && state.ui) ? state.ui.pendingTimetableTransfer : null;
    var studentId = pending ? String(pending.studentId || '').trim() : '';
    var sourceClassId = pending ? String(pending.sourceClassId || '').trim() : '';
    var targetClassId = pending ? String(pending.targetClassId || '').trim() : '';
    if (!studentId || !sourceClassId || !targetClassId || sourceClassId === targetClassId) {
        if (typeof toast === 'function') toast('전반에 실패했습니다. 다시 시도해주세요.', 'warn');
        return;
    }

    var actionBtn = document.querySelector('#modal-body .btn-primary');
    if (actionBtn && actionBtn.disabled) return;
    if (actionBtn) actionBtn.disabled = true;
    if (typeof toast === 'function') toast('전반 처리 중…', 'info');

    try {
        var result = await api.post('enrollments/transfer', {
            student_id: studentId,
            source_class_id: sourceClassId,
            target_class_id: targetClassId,
            memo: '전체시간표 드래그 전반'
        });

        if (result && result.success) {
            updateTimetableTransferClassRows('class_students', studentId, sourceClassId, targetClassId, result.class_students);
            updateTimetableTransferClassRows('timetable_class_students', studentId, sourceClassId, targetClassId, null, { skipCreateWhenEmpty: true });
            updateTimetableTransferEnrollmentRows(studentId, result.student_enrollments);
            if (state && state.ui) state.ui.pendingTimetableTransfer = null;
            if (typeof closeModal === 'function') closeModal(true);
            if (typeof toast === 'function') toast('전반이 완료되었습니다.', 'info');
            renderTimetable();
            return;
        }

        if (typeof toast === 'function') toast('전반에 실패했습니다. 다시 시도해주세요.', 'warn');
        if (actionBtn) actionBtn.disabled = false;
    } catch (e) {
        console.error('[confirmTimetableStudentTransfer] failed:', e);
        if (typeof toast === 'function') toast('전반에 실패했습니다. 다시 시도해주세요.', 'warn');
        if (actionBtn) actionBtn.disabled = false;
    }
}

function getTimetableDateTitle() {
    var now = new Date();
    var yy = String(now.getFullYear()).slice(2);
    var mm = now.getMonth() + 1;
    if (isTimetableMonthArchiveMode()) {
        var archive = getTimetableMonthArchiveState();
        var parts = String(archive.monthKey || '').split('-');
        if (parts.length === 2) return 'AP수학 시간표 (' + Number(parts[0]) + '년 ' + Number(parts[1]) + '월)';
    }
    if (isTimetableDraftMode()) {
        var version = getSelectedTimetableVersionForView();
        var effectiveFrom = String(version && version.effective_from || '').trim();
        var targetYear = Number(version && version.school_year || 0) || now.getFullYear() + 1;
        var targetMonth = 1;
        var matched = effectiveFrom.match(/^(\d{4})-(\d{2})-/);
        if (matched) {
            targetYear = Number(matched[1]) || targetYear;
            targetMonth = Number(matched[2]) || targetMonth;
        }
        return 'AP수학 시간표 (' + String(targetYear).slice(2) + '년 ' + targetMonth + '월 예정)';
    }
    return 'AP수학 시간표 (' + yy + '년 ' + mm + '월)';
}

function getTimetableSectionForClass(cls) {
    if (timetableElementaryGrade(cls?.grade || cls?.name)) return 'elementary';
    var text = String(cls.grade || '') + ' ' + String(cls.name || '');
    if (/고1|고2|고3|고등/.test(text)) return 'high';
    return 'middle';
}

function getTimetableHighGrade(cls) {
    const elementary = timetableElementaryGrade(cls?.grade || cls?.name);
    if (elementary) return elementary;
    var text = String(cls.grade || '') + ' ' + String(cls.name || '');
    if (/고3/.test(text)) return '고3';
    if (/고2/.test(text)) return '고2';
    if (/고1/.test(text)) return '고1';
    return '고등';
}

function getTimetableGradeToneClass(cls) {
    if (timetableElementaryGrade(cls?.grade || cls?.name)) return 'tt-card-grade-el';
    var text = String(cls && cls.grade || '') + ' ' + String(cls && cls.name || '');
    if (/중1/.test(text)) return 'tt-card-grade-m1';
    if (/중2/.test(text)) return 'tt-card-grade-m2';
    if (/중3/.test(text)) return 'tt-card-grade-m3';
    if (/고1/.test(text)) return 'tt-card-grade-h1';
    if (/고2/.test(text)) return 'tt-card-grade-h2';
    if (/고3/.test(text)) return 'tt-card-grade-h3';
    return '';
}

function normalizeTimetableStudentSearch(value) {
    return String(value || '').trim().toLowerCase().replace(/\s+/g, '');
}

function getTimetableStudentSearchTerm() {
    if (typeof state === 'undefined' || !state.ui) return '';
    return String(state.ui.timetableStudentSearch || '').trim();
}

function isTimetableStudentSearchMatch(student) {
    var term = normalizeTimetableStudentSearch(getTimetableStudentSearchTerm());
    if (!term || !student) return false;
    return normalizeTimetableStudentSearch(student.name || '').indexOf(term) !== -1;
}

function sortTimetableStudentsForSearch(students) {
    var list = Array.isArray(students) ? students.slice() : [];
    var term = normalizeTimetableStudentSearch(getTimetableStudentSearchTerm());
    if (!term) return list;
    return list.sort(function(a, b) {
        var aHit = isTimetableStudentSearchMatch(a) ? 1 : 0;
        var bHit = isTimetableStudentSearchMatch(b) ? 1 : 0;
        if (aHit !== bHit) return bHit - aHit;
        return String(a.name || '').localeCompare(String(b.name || ''), 'ko');
    });
}

function getTimetableDayGroup(cls) {
    var days = String(cls.schedule_days || '');
    if (!days) return 'custom';

    var arr = days.split(',').map(function(d) { return d.trim(); }).filter(Boolean);
    var has1 = arr.indexOf('1') !== -1;
    var has2 = arr.indexOf('2') !== -1;
    var has3 = arr.indexOf('3') !== -1;
    var has4 = arr.indexOf('4') !== -1;

    if (has1 && has3) return 'mwf';
    if (has2 && has4) return 'ttf';
    return 'custom';
}

function getTimetablePeriodKey(cls) {
    var tl = String(cls.time_label || '');
    if (!tl || tl === '시간 미지정') return 'unknown';

    if (tl.indexOf('1교시') !== -1 || tl.indexOf('4:50') !== -1 || tl.indexOf('4:50~6:20') !== -1) return '1교시';
    if (tl.indexOf('2교시') !== -1 || tl.indexOf('6:30') !== -1 || tl.indexOf('6:30~8:00') !== -1) return '2교시';
    if (tl.indexOf('3교시') !== -1 || tl.indexOf('8:00') !== -1 || tl.indexOf('8:00~9:30') !== -1) return '3교시';

    if (tl.indexOf('4:20') !== -1 || tl.indexOf('4:30') !== -1 || tl.indexOf('5:00') !== -1) return '1교시';
    if (tl.indexOf('6:00') !== -1) return '2교시';
    if (tl.indexOf('7:40') !== -1) return '3교시';

    return 'unknown';
}

function getTimetableActiveTextbooks(classId) {
    var db = _getAllDb();
    var mainDb = (typeof state !== 'undefined' && state.db) ? state.db : {};
    var archive = isTimetableMonthArchiveMode();
    var sources = archive
        ? [db.timetable_class_textbooks, db.class_textbooks]
        : [mainDb.timetable_class_textbooks, db.timetable_class_textbooks, mainDb.class_textbooks, db.class_textbooks];
    var source = sources.find(function(rows) { return Array.isArray(rows) && rows.length > 0; }) || [];
    var queryDate = getTimetableTodayDateString();
    var stagedOrHistorical = archive || isTimetableDraftMode();
    var books = source.filter(function(tb) {
        return String(tb.class_id) === String(classId) && tb.status === 'active' &&
            (stagedOrHistorical || ((!tb.start_date || String(tb.start_date).slice(0, 10) <= queryDate) &&
            (!tb.end_date || String(tb.end_date).slice(0, 10) >= queryDate)));
    });
    if (books.length) return books.slice().sort(function(a, b) {
        return Number(a.sort_order || 0) - Number(b.sort_order || 0) ||
            String(a.title || '').localeCompare(String(b.title || ''), 'ko');
    });

    var classSource = archive
        ? (db.timetable_classes || db.classes || [])
        : (mainDb.timetable_classes || db.timetable_classes || mainDb.classes || db.classes || []);
    var cls = classSource.find(function(c) { return String(c.id) === String(classId); });
    return cls && cls.textbook ? [{ title: String(cls.textbook), isFallback: true }] : [];
}

function getTimetableLegacyDailyProgress(classId, queryDate, db) {
    var recordById = {};
    (db.timetable_class_daily_records || []).concat(db.class_daily_records || []).forEach(function(row) {
        if (row && row.id) recordById[String(row.id)] = row;
    });
    var records = Object.keys(recordById).map(function(id) { return recordById[id]; })
        .filter(function(row) { return String(row.class_id) === String(classId) && String(row.date || '') <= String(queryDate || ''); })
        .sort(function(a, b) {
            return String(b.date || '').localeCompare(String(a.date || '')) ||
                String(b.updated_at || '').localeCompare(String(a.updated_at || ''));
        });
    var latest = records[0];
    if (!latest) return null;
    var progressById = {};
    (db.timetable_class_daily_progress || []).concat(db.class_daily_progress || []).forEach(function(row, index) {
        if (row) progressById[String(row.id || 'row-' + index)] = row;
    });
    var rows = Object.keys(progressById).map(function(id) { return progressById[id]; })
        .filter(function(row) { return String(row.record_id) === String(latest.id); })
        .map(function(row) {
            return {
                textbookId: String(row.textbook_id || ''),
                title: String(row.textbook_title_snapshot || '').trim(),
                unit: String(row.progress_text || '').trim().replace(/^\[단원선택\][^\n]*\n?/, '').trim()
            };
        }).filter(function(row) { return row.title || row.unit; });
    return rows.length ? {
        date: latest.date, legacy: true, rows: rows,
        text: rows.map(function(row) { return [row.title, row.unit].filter(Boolean).join(' '); }).join(' / ')
    } : null;
}

function getTimetableRecentProgress(classId) {
    // Current progress has no guaranteed historical/draft snapshot authority.
    if (isTimetableMonthArchiveMode()) return null;
    var db = _getAllDb();
    var queryDate = getTimetableTodayDateString();
    var snapshots = (db.class_progress_snapshots || [])
        .filter(function(snapshot) { return String(snapshot.class_id) === String(classId) &&
            String(snapshot.effective_date || '') <= queryDate; })
        .sort(function(a, b) {
            return String(b.effective_date || '').localeCompare(String(a.effective_date || '')) ||
                String(b.updated_at || '').localeCompare(String(a.updated_at || '')) ||
                String(b.id || '').localeCompare(String(a.id || ''));
        });
    var latest = snapshots[0];
    if (!latest) return getTimetableLegacyDailyProgress(classId, queryDate, db);
    var catalog = {};
    (db.class_progress_taxonomy || []).forEach(function(item) {
        var key = String(item && (item.canonicalPathKey || item.canonical_path_key) || '');
        if (key) catalog[key] = item;
    });
    var groups = {};
    (db.class_progress_items || [])
        .filter(function(item) { return String(item.snapshot_id) === String(latest.id); })
        .forEach(function(item, index) {
            var c = catalog[String(item.canonical_path_key || item.canonicalPathKey || '')] || {};
            var curriculum = String(item.curriculum_key || item.curriculumKey || c.curriculumKey || '');
            var level = String(item.level_key || item.level || c.level || '');
            var course = String(item.course_key || item.courseKey || c.courseKey || '');
            var unit = String(item.l2_snapshot || item.l2 || c.l2 ||
                item.l1_snapshot || item.l1 || c.l1 || '').trim();
            var order = Number.isFinite(Number(item.sort_order)) ? Number(item.sort_order) : index;
            var key = [curriculum, level, course].join('|');
            if (unit && (!groups[key] || order >= groups[key].order)) {
                groups[key] = { curriculum: curriculum, level: level, course: course, unit: unit, order: order };
            }
        });
    var rows = Object.keys(groups).map(function(key) { return groups[key]; });
    return rows.length ? {
        date: latest.effective_date, legacy: false, rows: rows,
        text: rows.map(function(row) { return row.unit; }).join(' / ')
    } : null;
}

function getTimetableTextbookProgressRows(classId) {
    var books = getTimetableActiveTextbooks(classId);
    var progress = isTimetableDraftMode() ? null : getTimetableRecentProgress(classId);
    var groups = progress && !progress.legacy ? progress.rows : [];
    var legacy = progress && progress.legacy ? progress.rows : [];
    if (!books.length) return progress && progress.rows ? progress.rows.map(function(row) {
        return { title: String(row.title || ''), unit: String(row.unit || ''), date: progress.date };
    }) : [];
    var boundCount = books.filter(function(book) { return !!String(book.progress_course_key || ''); }).length;
    return books.map(function(book) {
        var title = String(book.title || '').trim();
        var curriculum = String(book.progress_curriculum_key || '');
        var level = String(book.progress_level_key || '');
        var course = String(book.progress_course_key || '');
        var matched = groups.filter(function(group) {
            return curriculum && course && group.curriculum === curriculum && group.course === course &&
                (!level || !group.level || group.level === level);
        });
        var selected = matched.length === 1 ? matched[0] : null;
        // Unambiguous legacy case only: one course, one textbook, no binding.
        if (!selected && books.length === 1 && groups.length === 1 && boundCount === 0) selected = groups[0];
        var pageProgress = legacy.find(function(row) {
            return (row.textbookId && String(book.id || '') === row.textbookId) || row.title === title;
        });
        return { title: title, unit: selected ? selected.unit : (pageProgress ? pageProgress.unit : ''),
            date: progress ? progress.date : '' };
    }).filter(function(row) { return row.title || row.unit; });
}

// ────────────────────────────────────────────
// 학생 정보 및 배지
// ────────────────────────────────────────────

function _ttNormalizeDateString(value) {
    var raw = String(value || '').trim();
    if (!raw) return '';
    var m = raw.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
    if (!m) return '';
    return [m[1], String(m[2]).padStart(2, '0'), String(m[3]).padStart(2, '0')].join('-');
}

function _ttGetStudentJoinDate(s) {
    if (!s) return '';
    // 학생 정보의 등원일을 우선하고, 미등록 학생만 기존 등록 날짜를 사용한다.
    var startedAt = _ttNormalizeDateString(s.onboarding_started_at || s.onboardingStartedAt);
    if (startedAt) return startedAt;
    return _ttNormalizeDateString(
        s.join_date || s.joined_at || s.enrolled_at || s.enrollment_date ||
        s.registered_at || s.registration_date || s.created_at || s.createdAt || ''
    );
}

function _ttFormatMonthDay(value) {
    var date = _ttNormalizeDateString(value);
    if (!date) return '';
    var parts = date.split('-');
    return String(Number(parts[1])) + '/' + String(Number(parts[2]));
}

function _ttIsStudentNewByRecentEnrollment(s, today) {
    var joinDate = _ttGetStudentJoinDate(s);
    if (!joinDate) return false;
    var current = getTimetableTodayDateString(today);
    var cutoff = getTimetableTwoMonthsAgoDateString(today);
    return !!(current && cutoff && joinDate <= current && joinDate >= cutoff);
}

function _ttIsStudentNew(s) {
    if (!s) return false;
    if (_ttGetStudentJoinDate(s)) return _ttIsStudentNewByRecentEnrollment(s);
    if (typeof isStudentNewMember === 'function' && isStudentNewMember(s)) return true;
    if (String(s.memo || '').indexOf('#신입') !== -1) return true;
    return false;
}

function _ttIsStudentLeave(s) {
    if (typeof isStudentOnLeave === 'function') return isStudentOnLeave(s);
    return !!(s && (normalizeStudentStatus(s.status) === '휴원' || String(s.memo || '').indexOf('#휴원') !== -1));
}

function normalizeTimetableStudentStatus(value) {
    return normalizeStudentStatus(value).toLowerCase();
}

function isTimetableWithdrawnStatus(value) {
    var status = normalizeTimetableStudentStatus(value);
    return ['archived', 'inactive', '퇴원', '제적', 'withdrawn', 'left'].indexOf(status) !== -1;
}

function getTimetableTodayDateString(today) {
    return _ttNormalizeDateString(
        today ||
        (typeof window !== 'undefined' && window.TIMETABLE_WITHDRAWN_TODAY) ||
        new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' })
    );
}

function getTimetableTwoMonthsAgoDateString(today) {
    var base = getTimetableTodayDateString(today);
    if (!base) return '';
    var parts = base.split('-').map(function(part) { return Number(part); });
    // 월말에서 setMonth()를 바로 호출하면 8/31 - 2개월이 7/1로 넘어간다.
    // 오늘 날짜의 일을 보존하되, 대상 월의 마지막 날을 넘지 않도록 보정한다.
    var date = new Date(parts[0], parts[1] - 1, 1);
    date.setMonth(date.getMonth() - 2);
    var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    date.setDate(Math.min(parts[2], lastDay));
    return [
        String(date.getFullYear()).padStart(4, '0'),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('-');
}

function getTimetableWithdrawalCutoffDateString(today) {
    // 퇴원생은 퇴원일로부터 2개월 동안만 원장님 시간표에 표시한다.
    // 이 래퍼를 유지해 기존 호출부와 외부에서 참조하는 함수명을 보존한다.
    return getTimetableTwoMonthsAgoDateString(today);
}

function getTimetableStudentStatusHistoryRows(student) {
    if (!student || !student.id || typeof state === 'undefined') return [];
    var sid = String(student.id);
    var db = _getAllDb();
    var mainDb = state.db || {};
    var allDb = state.allDb || {};
    var rows = _ttFirstNonEmptyArray(
        mainDb.student_status_history,
        db.student_status_history,
        allDb.student_status_history
    );
    return rows.filter(function(row) {
        return String(row && row.student_id || '') === sid && isTimetableWithdrawnStatus(row && row.new_status);
    }).sort(function(a, b) {
        return String(b && b.changed_at || '').localeCompare(String(a && a.changed_at || ''));
    });
}

function getTimetableStudentWithdrawalDate(student, mapping) {
    if (!student) return '';
    var directDate = _ttNormalizeDateString(
        student.withdrawn_at ||
        student.withdrawal_date ||
        student.left_at ||
        student.left_date ||
        student.inactive_at ||
        student.archived_at ||
        student.status_changed_at ||
        student.student_status_changed_at ||
        student.end_date ||
        ''
    );
    if (directDate) return directDate;
    var historyRows = Array.isArray(mapping && mapping.statusHistoryRows)
        ? mapping.statusHistoryRows
        : getTimetableStudentStatusHistoryRows(student);
    var historyDate = _ttNormalizeDateString((historyRows[0] && historyRows[0].changed_at) || '');
    if (historyDate) return historyDate;
    // 실제 퇴원일이 없으면 updated_at을 퇴원일로 추정하지 않는다.
    // 학생 정보 수정일은 퇴원일이 아니므로 2개월 표시 기간을 오염시킬 수 있다.
    return '';
}

function isTimetableWithdrawnStudent(student, mapping) {
    if (!student) return false;
    return isTimetableWithdrawnStatus(student.status || student.student_status || (mapping && mapping.status));
}

function isRecentTimetableWithdrawnStudent(student, mapping, today) {
    if (!isTimetableWithdrawnStudent(student, mapping)) return false;
    var withdrawalDate = getTimetableStudentWithdrawalDate(student, mapping);
    var cutoff = getTimetableWithdrawalCutoffDateString(today);
    // 두 달 전 날짜와 같은 날에는 이미 2개월이 지난 상태이므로 숨긴다.
    return !!(withdrawalDate && cutoff && withdrawalDate > cutoff);
}

function shouldShowTimetableWithdrawnStudent(student, mapping, today) {
    return isTimetableDirectorView() && isRecentTimetableWithdrawnStudent(student, mapping, today);
}

function getTimetableStudentChipClass(student, mapping) {
    if (student && student.isWithdrawn) return ' tt-withdrawn';
    return isRecentTimetableWithdrawnStudent(student, mapping) ? ' tt-withdrawn' : '';
}

function getTimetableStudentChipTitle(student, mapping) {
    if (student && student.isWithdrawn && student.withdrawalDate) return '퇴원 / ' + student.withdrawalDate;
    if (!isRecentTimetableWithdrawnStudent(student, mapping)) return '클릭 → 학생 상세';
    return '퇴원 / ' + getTimetableStudentWithdrawalDate(student, mapping);
}

function _ttFirstNonEmptyArray() {
    for (var i = 0; i < arguments.length; i++) {
        if (Array.isArray(arguments[i]) && arguments[i].length > 0) return arguments[i];
    }
    return [];
}


function getTimetableClassStudentsWithInfo(classId) {
    var cacheKey = String(classId || '').trim();
    var ctx = getTimetableRenderContext();
    if (ctx && ctx.classStudentsWithInfoByClassId && Object.prototype.hasOwnProperty.call(ctx.classStudentsWithInfoByClassId, cacheKey)) {
        return ctx.classStudentsWithInfoByClassId[cacheKey].slice();
    }

    var db = _getAllDb();
    var mainDb = (typeof state !== 'undefined' && state.db) ? state.db : {};
    var allDb = (typeof state !== 'undefined' && state.allDb) ? state.allDb : {};

    var csSource = getTimetableClassStudentRows();

    var studentMap = ctx && ctx.studentsById ? ctx.studentsById : {};
    if (!ctx || !ctx.studentsById) {
        var stSources = isTimetableMonthArchiveMode() ? [db.students] : [
            mainDb.timetable_students,
            db.timetable_students,
            allDb.timetable_students,
            mainDb.students,
            db.students,
            allDb.students
        ];
        stSources.forEach(function(source) {
            (Array.isArray(source) ? source : []).forEach(function(s) {
                if (!s || !s.id) return;
                var id = String(s.id);
                studentMap[id] = Object.assign({}, studentMap[id] || {}, s);
            });
        });
        if (ctx) ctx.studentsById = studentMap;
    }
    var stSource = Object.keys(studentMap).map(function(id) { return studentMap[id]; });
    var result;

    if (isTimetableDraftMode()) {
        result = getTimetableDraftAssignmentRows(classId)
            .map(function(row) {
                var studentId = String(row.student_id || row.temp_student_id || '');
                var snapshot = parseTimetableJsonValue(row.student_snapshot);
                var s = studentMap[studentId] || (snapshot && snapshot.name ? Object.assign({ id: studentId, status: '입학예정' }, snapshot) : null);
                var memoInfo = parseTimetableAssignmentMemo(row);
                var name = String(
                    (s && s.name) ||
                    getTimetableAssignmentSnapshotName(row, memoInfo) ||
                    '이름 없음'
                ).trim();
                var displayGrade = getTimetableAssignmentDisplayGrade(row, s, memoInfo);
                if (!studentId || !name) return null;
                return {
                    id: studentId,
                    name: name,
                    grade: displayGrade,
                    sourceGrade: memoInfo.source_grade || row.source_grade || '',
                    nextGrade: memoInfo.next_grade || row.next_grade || displayGrade || '',
                    isNew: !!(row.temp_student_id || row.student_snapshot || (s && s.status === '입학예정') || String((s && s.memo) || row.memo || '').indexOf('#새학기') !== -1),
                    isLeave: _ttIsStudentLeave(s)
                };
            })
            .filter(Boolean)
            .sort(function(a, b) { return String(a.name || '').localeCompare(String(b.name || ''), 'ko'); });

        if (ctx && ctx.classStudentsWithInfoByClassId && cacheKey) ctx.classStudentsWithInfoByClassId[cacheKey] = result.slice();
        return result;
    }

    var sIds = csSource
        .filter(function(cs) { return String(cs.class_id) === String(classId); })
        .map(function(cs) { return String(cs.student_id); });

    result = stSource
        .filter(function(s) {
            if (sIds.indexOf(String(s.id)) === -1) return false;
            if (isActiveStudentStatus(s.status)) return true;
            if (normalizeStudentStatus(s.status) === '휴원') return true;
            if (shouldShowTimetableWithdrawnStudent(s)) return true;
            if (isTimetableDraftMode() && s.status === '입학예정') return true;
            if (!isTimetableWithdrawnStudent(s) && String(s.memo || '').indexOf('#휴원') !== -1) return true;
            if (isTimetableDraftMode() && String(s.memo || '').indexOf('#새학기') !== -1) return true;
            return false;
        })
        .map(function(s) {
            var isWithdrawn = shouldShowTimetableWithdrawnStudent(s);
            return {
                id: s.id,
                name: s.name,
                isNew: _ttIsStudentNew(s) || (isTimetableDraftMode() && s.status === '입학예정'),
                isLeave: !isWithdrawn && _ttIsStudentLeave(s),
                isWithdrawn: isWithdrawn,
                withdrawalDate: isWithdrawn ? getTimetableStudentWithdrawalDate(s) : '',
                enrollmentDate: _ttGetStudentJoinDate(s)
            };
        })
        .sort(function(a, b) { return String(a.name || '').localeCompare(String(b.name || ''), 'ko'); });

    if (ctx && ctx.classStudentsWithInfoByClassId && cacheKey) ctx.classStudentsWithInfoByClassId[cacheKey] = result.slice();
    return result;
}

// ────────────────────────────────────────────
// 반 카드
// ────────────────────────────────────────────


function getTimetableStudentStatusChipClass(student) {
    return [
        'tt-std-name',
        'tt-status-student-chip',
        student && student.isNew ? 'tt-new' : '',
        student && student.isLeave ? 'tt-leave' : '',
        student && student.isWithdrawn ? getTimetableStudentChipClass(student).trim() : '',
        isTimetableStudentSearchMatch(student) ? 'tt-search-hit' : ''
    ].filter(Boolean).join(' ');
}

function getTimetableStudentChipDisplayHtml(student) {
    var newDateText = student && student.isNew ? _ttFormatMonthDay(student.enrollmentDate || '') : '';
    return apEscapeHtml(student && student.name || '') +
        (student && student.isNew && newDateText
            ? '<span style="font-size:10px; margin-left:2px; font-weight:700;">(' + apEscapeHtml(newDateText) + ')</span>'
            : '');
}

function getTimetableStudentClickHandler(student, classId) {
    // 개편안에서는 칩을 누르면 "반에서 빼기 / 다른 반으로" 창이 열린다(휴대폰에서는 끌기가 어렵다).
    if (isTimetableDraftMode() && isTimetableAdminMode()) {
        return 'event.stopPropagation();openTimetableDraftStudentActions(\'' + apEscapeHtml(String(student.id)) + '\',\'' + apEscapeHtml(String(classId || '')) + '\')';
    }
    if (isTimetableDraftMode() && student.isNew) {
        return 'event.stopPropagation();if(typeof toast===\'function\')toast(\'\uc0c8\ud559\uae30\u0020\uc2e0\uc785\uc0dd\uc740\u0020\uc6b4\uc601\u0020\uc801\uc6a9\u0020\ud6c4\u0020\ud559\uc0dd\u0020\uc0c1\uc138\uc5d0\uc11c\u0020\ud655\uc778\ud560\u0020\uc218\u0020\uc788\uc2b5\ub2c8\ub2e4\u002e\',\'info\');';
    }
    return 'event.stopPropagation();openStudentDetailFromTimetable(\'' + apEscapeHtml(String(student.id)) + '\')';
}

function renderTimetableStudentStatusChip(student, classId) {
    var dragAttrs = isTimetableAdminMode()
        ? ' draggable="true" data-student-id="' + apEscapeHtml(String(student.id)) + '" data-source-class-id="' + apEscapeHtml(String(classId)) + '" ondragstart="handleTimetableStudentDragStart(event)" ondragend="handleTimetableStudentDragEnd(event)"'
        : '';

    var studentClick = getTimetableStudentClickHandler(student, classId);

    return '<span class="' + apEscapeHtml(getTimetableStudentStatusChipClass(student)) + '"' +
        dragAttrs +
        ' onclick="' + studentClick + '"' +
        ' title="' + apEscapeHtml(getTimetableStudentChipTitle(student)) + '">' +
            getTimetableStudentChipDisplayHtml(student) +
        '</span>';
}

function buildTimetableStudentSlot(student, classId) {
    if (!student) {
        if (isTimetableMonthArchiveMode()) return '';
        const cls = findTimetableClassById(classId);
        if (cls && getTimetableSectionForClass(cls) === 'elementary') {
            if (isTimetableDraftMode()) return '<div class="tt-elementary-note">학생 등록은 개편 적용 후</div>';
            if (!isTimetableAdminMode() && !(state.db.classes || []).some(c => c.id === classId)) return '';
        }
        var addHandler = isTimetableDraftMode()
            ? 'openTimetableDraftAddStudentModal(\'' + apEscapeHtml(String(classId)) + '\')'
            : 'openAddStudentToClass(\'' + apEscapeHtml(String(classId)) + '\')';
        return '' +
            '<div class="tt-std-slot">' +
                '<button class="tt-std-empty" onclick="event.stopPropagation();' + addHandler + '" title="빈칸 클릭 → 새 학생 추가">' +
                    '+' +
                '</button>' +
            '</div>';
    }

    return '' +
        '<div class="tt-std-slot">' +
            renderTimetableStudentStatusChip(student, classId) +
        '</div>';

}


function buildTimetableStudentSlots(students, classId) {
    var slots = [];
    var visibleStudents = sortTimetableStudentsForSearch(students);
    var displayCount = visibleStudents.length;

    for (var i = 0; i < displayCount; i++) {
        slots.push(buildTimetableStudentSlot(visibleStudents[i], classId));
    }

    if (!isTimetableMonthArchiveMode() && (!isTimetableDraftMode() || isTimetableAdminMode())) slots.push(buildTimetableStudentSlot(null, classId));
    return '<div class="tt-std-list">' + slots.join('') + '</div>';
}

function buildTimetableCard(cls, options) {
    options = options || {};
    var classId = cls.id;
    var textbookRows = getTimetableTextbookProgressRows(classId);
    var students = getTimetableClassStudentsWithInfo(classId);

    var draftEditable = isTimetableDraftMode() && isTimetableAdminMode();
    var headerClick = draftEditable
        ? 'event.stopPropagation();openTimetableDraftClassEditModal(\'' + apEscapeHtml(String(classId)) + '\')'
        : ((isTimetableDraftMode() || isTimetableMonthArchiveMode()) ? 'event.stopPropagation();' : 'event.stopPropagation();openTimetableClass(\'' + apEscapeHtml(String(classId)) + '\')');
    var hdrHtml = '<div class="tt-card-hdr">' +
        '<span class="tt-cls-name" onclick="' + headerClick + '"' + (draftEditable ? ' title="눌러서 반 정보 수정"' : '') + '>' +
            apEscapeHtml(cls.name) +
            (getTimetableSectionForClass(cls) === 'elementary'
                ? ' · ' + students.filter(s => !s.isWithdrawn && !s.isLeave).length + '명' : '') +
        '</span>' +
        (draftEditable ? '<button type="button" class="tt-card-del" onclick="event.stopPropagation();window.ttDraftClassRemoveConfirm(\'' + apEscapeHtml(String(classId)) + '\')" title="개편안에서 반 삭제" aria-label="반 삭제">삭제</button>' : '') +
    '</div>';

    var bookHtml = textbookRows.length
        ? '<div class="tt-book">' + textbookRows.map(function(row) {
            var label = [row.title, row.unit].filter(Boolean).join(' - ');
            return '<span class="tt-book-line" title="' + apEscapeHtml(label) + '">' + apEscapeHtml(label) + '</span>';
        }).join('') + '</div>'
        : '<div class="tt-book"><span class="tt-book-line">교재 미등록</span></div>';
    var cardDragAttrs = canEditTimetableClassTime(cls) && options.enableClassDrag !== false
        ? ' draggable="true" data-drag-class-id="' + apEscapeHtml(String(classId)) + '" ondragstart="handleTimetableClassCardDragStart(event)"'
        : '';
    var dropAttrs = !isTimetableMonthArchiveMode() && isTimetableAdminMode()
        ? ' data-drop-class-id="' + apEscapeHtml(String(classId)) + '" ondragover="handleTimetableClassDragOver(event)" ondragleave="handleTimetableClassDragLeave(event)" ondrop="handleTimetableClassDrop(event)"'
        : '';

    var cardClass = 'tt-card';
    var gradeToneClass = getTimetableGradeToneClass(cls);
    if (gradeToneClass) cardClass += ' ' + gradeToneClass;
    return '<div class="' + cardClass + '"' + cardDragAttrs + dropAttrs + '>' + hdrHtml + bookHtml + buildTimetableStudentSlots(students, classId) + '</div>';
}

function getTimetableHighScheduleLines(cls) {
    var slotRows = getTimetableClassSlotRows(cls && cls.id);
    if (slotRows.length) {
        var dayLabel = { mon: '월', tue: '화', wed: '수', thu: '목', fri: '금', sat: '토', sun: '일' };
        var groupedSlots = {};
        const elementary = getTimetableSectionForClass(cls) === 'elementary';
        if (elementary) slotRows.sort((a,b) => TIMETABLE_ELEMENTARY_DAYS.indexOf(a.day_of_week)-TIMETABLE_ELEMENTARY_DAYS.indexOf(b.day_of_week));
        slotRows.forEach(function(slot) {
            var key = slot.start_time + '~' + slot.end_time + (elementary && slot.room_name ? ' · ' + slot.room_name : '');
            if (!groupedSlots[key]) groupedSlots[key] = [];
            groupedSlots[key].push(dayLabel[slot.day_of_week] || slot.day_of_week);
        });
        return Object.keys(groupedSlots).map(function(time) {
            return groupedSlots[time].join('·') + ' ' + time;
        });
    }
    var raw = String(
        cls.schedule_text || cls.schedule_note || cls.schedule_detail || cls.high_schedule || cls.timetable_note || ''
    ).trim();

    if (raw) {
        return raw
            .replace(/\r\n/g, '\n')
            .replace(/\s*[\/|,]\s*/g, '\n')
            .split('\n')
            .map(function(line) { return String(line || '').trim(); })
            .filter(Boolean);
    }

    var dayFields = [
        { key: 'mon_time', label: '월' },
        { key: 'tue_time', label: '화' },
        { key: 'wed_time', label: '수' },
        { key: 'thu_time', label: '목' },
        { key: 'fri_time', label: '금' },
        { key: 'sat_time', label: '토' },
        { key: 'sun_time', label: '일' }
    ];
    var grouped = {};

    dayFields.forEach(function(item) {
        var time = String(cls[item.key] || '').trim();
        if (!time) return;
        if (!grouped[time]) grouped[time] = [];
        grouped[time].push(item.label);
    });

    var lines = Object.keys(grouped).map(function(time) {
        return grouped[time].join('·') + ' ' + time;
    });

    if (lines.length > 0) return lines;

    var fallbackTime = String(cls.time_label || '').trim();
    if (fallbackTime && fallbackTime !== '시간 미지정') {
        const showDays = getTimetableSectionForClass(cls) === 'elementary' && !/[월화수목금토일]/.test(fallbackTime);
        return [showDays ? '월·수·금 ' + fallbackTime : fallbackTime];
    }

    return [''];
}

function buildTimetableHighCardBlock(cls) {
    var lines = getTimetableHighScheduleLines(cls).filter(Boolean);
    var metaHtml = lines.map(function(line) {
        return '<span class="tt-high-class-meta-line">' + apEscapeHtml(line) + '</span>';
    }).join('');

    const draft = isTimetableDraftMode();
    const choose = draft && canEditTimetableClassTime(cls)
        ? '<button type="button" class="btn tt-high-place-btn" data-tt-high-select="' + apEscapeHtml(cls.id) +
          '" aria-label="' + apEscapeHtml((cls.name || '') + ' 시간 배치') + '" aria-pressed="false">시간 배치</button>'
        : '';
    return '<div class="tt-high-class-wrap">' +
        '<div class="tt-high-class-meta">' + (metaHtml || (draft ? '시간 미정' : '')) + '</div>' +
        buildTimetableCard(cls, { enableClassDrag: draft }) + choose +
    '</div>';
}

// ────────────────────────────────────────────
// 메인 렌더링 및 탭 전역 함수
// ────────────────────────────────────────────

function updateTimetableTabActiveState() {
    var root = document.getElementById('timetable-root');
    if (!root) return;
    var section = (typeof state !== 'undefined' && state.ui && state.ui.timetableSection) || 'middle';
    root.dataset.section = section;
    var myOnly = showAllTimetableClasses() ? false : !!(typeof state !== 'undefined' && state.ui && state.ui.timetableMyOnly);

    Array.prototype.slice.call(root.querySelectorAll('[data-tt-section-btn]')).forEach(function(btn) {
        var target = String(btn.getAttribute('data-tt-section-btn') || '');
        var active = target === section;
        btn.classList.toggle('active', active);
    });

    Array.prototype.slice.call(root.querySelectorAll('[data-tt-myonly-btn]')).forEach(function(btn) {
        var target = String(btn.getAttribute('data-tt-myonly-btn') || 'false') === 'true';
        btn.classList.toggle('active', target ? myOnly : !myOnly);
    });
}

function renderTimetableGridOnly() {
    var root = document.getElementById('timetable-root');
    var wrapper = document.getElementById('timetable-grid-wrapper');
    if (!root || !wrapper) {
        renderTimetable();
        return;
    }

    installTimetableStyle();
    bindTimetableFitEvents();
    enterTimetableWideMode();
    ensureTimetableClassTimeSlotsLoaded();
    ensureTimetableVersionUiState();

    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        if (!state.ui.timetableSection) state.ui.timetableSection = 'middle';
        state.ui.timetablePlacementWarnings = {};
        if (showAllTimetableClasses()) state.ui.timetableMyOnly = false;
        else if (typeof state.ui.timetableMyOnly === 'undefined') state.ui.timetableMyOnly = false;
    }

    updateTimetableTabActiveState();
    var section = (typeof state !== 'undefined' && state.ui && state.ui.timetableSection) || 'middle';
    renderTimetableGrid(section);
    bindApTimetableMonthNavigation();
}

window.ttSetSection = function(sec) {
    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        var next = String(sec || 'middle');
        var prev = state.ui.timetableSection || 'middle';
        if (prev !== next) {
            state.ui.pendingTimetableHighTime = null;
            state.ui.selectedTimetableHighClassId = '';
        }
        state.ui.timetableSection = next;
        if (prev === next && document.getElementById('timetable-grid-wrapper')) return;
    }
    renderTimetableGridOnly();
};

window.ttSetMyOnly = function(isMy) {
    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        var next = showAllTimetableClasses() ? false : !!isMy;
        var prev = showAllTimetableClasses() ? false : !!state.ui.timetableMyOnly;
        state.ui.timetableMyOnly = next;
        if (prev === next && document.getElementById('timetable-grid-wrapper')) return;
    }
    renderTimetableGridOnly();
};

window.ttSetStudentSearch = function(value) {
    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        state.ui.timetableStudentSearch = String(value || '');
    }
    renderTimetableGridOnly();
};

window.ttClearStudentSearch = function() {
    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        state.ui.timetableStudentSearch = '';
    }
    var input = document.getElementById('tt-student-search');
    if (input) input.value = '';
    renderTimetableGridOnly();
    if (input && typeof input.focus === 'function') input.focus();
};

function getTimetablePrintTimestamp() {
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    var hh = String(now.getHours()).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    return y + '-' + m + '-' + d + ' ' + hh + ':' + mm;
}

function getTimetablePrintableClasses(section) {
    var db = _getAllDb();
    var allClasses;

    if (isTimetableDraftMode()) {
        allClasses = getTimetableClassList().filter(function(c) {
            return !!(c && c.id);
        });
    } else {
        var timetableSource = (Array.isArray(db.timetable_classes) && db.timetable_classes.length > 0)
            ? db.timetable_classes
            : (db.classes || []);
        var sourceById = {};
        getTimetableClassList().forEach(function(cls) {
            if (cls && cls.id) sourceById[String(cls.id)] = cls;
        });
        timetableSource.forEach(function(cls) {
            if (cls && cls.id) sourceById[String(cls.id)] = getTimetableMergedClass(cls);
        });
        allClasses = Object.keys(sourceById)
            .map(function(id) { return sourceById[id]; })
            .filter(function(c) { return c && Number(c.is_active) !== 0; });
    }

    var isMyOnly = showAllTimetableClasses() ? false : !!(typeof state !== 'undefined' && state.ui && state.ui.timetableMyOnly);
    var visibleTeachers = getTimetableVisibleTeachers();
    var sectionClasses = allClasses.filter(function(cls) { return getTimetableSectionForClass(cls) === section; });

    if (isTimetableDraftMode()) {
        sectionClasses = sectionClasses.filter(function(cls) {
            return !shouldHideGraduatingMiddleClassInDraft(cls);
        });
    }
    if (isMyOnly) sectionClasses = sectionClasses.filter(isTimetableMyClass);

    return {
        allClasses: allClasses,
        sectionClasses: sectionClasses,
        visibleTeachers: visibleTeachers,
        isMyOnly: isMyOnly
    };
}

function buildTimetablePrintClassBlock(cls, includeSchedule) {
    var classId = cls && cls.id;
    var textbookRows = getTimetableTextbookProgressRows(classId);
    var students = getTimetableClassStudentsWithInfo(classId);
    var scheduleHtml = '';

    if (includeSchedule) {
        var lines = getTimetableHighScheduleLines(cls).filter(function(line) {
            return String(line || '').trim();
        });
        if (lines.length) {
            scheduleHtml = '<div class="pt-class-schedule">' + lines.map(function(line) {
                return apEscapeHtml(line);
            }).join(' / ') + '</div>';
        }
    }

    var bookHtml = textbookRows.length
        ? '<div class="pt-class-books">' + textbookRows.map(function(row) {
            var label = [row.title, row.unit].filter(Boolean).join(' - ');
            return '<div class="pt-class-book-line">' + apEscapeHtml(label) + '</div>';
        }).join('') + '</div>'
        : '<div class="pt-class-books">교재 미등록</div>';
    var studentHtml = students.length
        ? '<div class="pt-students">' + students.map(function(student) {
            return '<span>' + apEscapeHtml(student.name || '') + '</span>';
        }).join('') + '</div>'
        : '<div class="pt-students pt-students-empty">학생 없음</div>';

    var printClass = 'pt-class';
    var gradeToneClass = getTimetableGradeToneClass(cls);
    if (gradeToneClass) printClass += ' ' + gradeToneClass;

    return '<div class="' + printClass + '">' +
        scheduleHtml +
        '<div class="pt-class-name">' + apEscapeHtml(cls && cls.name || '') + '</div>' +
        bookHtml +
        studentHtml +
    '</div>';
}

function buildTimetablePrintTable(section, printData) {
    var teachers = printData.visibleTeachers && printData.visibleTeachers.length
        ? printData.visibleTeachers
        : TIMETABLE_FIXED_TEACHERS.slice();
    var previousContext = TIMETABLE_RENDER_CONTEXT;
    TIMETABLE_RENDER_CONTEXT = buildTimetableRenderContext(printData.allClasses, printData.sectionClasses, section, teachers);

    try {
        if (section === 'middle') {
            var middleHead1 = '<tr><th rowspan="2" class="pt-label-col">교시</th>';
            TIMETABLE_MIDDLE_DAY_GROUPS.forEach(function(dg) {
                middleHead1 += '<th colspan="' + teachers.length + '">' + (dg === 'mwf' ? '월수금' : '화목금') + '</th>';
            });
            middleHead1 += '</tr>';

            var middleHead2 = '<tr>';
            TIMETABLE_MIDDLE_DAY_GROUPS.forEach(function() {
                teachers.forEach(function(teacher) {
                    middleHead2 += '<th>' + apEscapeHtml(teacher) + '</th>';
                });
            });
            middleHead2 += '</tr>';

            var middleBody = TIMETABLE_MIDDLE_PERIODS.map(function(period) {
                var row = '<tr><th class="pt-period"><b>' + apEscapeHtml(period.label) + '</b><span>' + apEscapeHtml(period.time) + '</span></th>';
                TIMETABLE_MIDDLE_DAY_GROUPS.forEach(function(dg) {
                    teachers.forEach(function(teacher) {
                        var matched = getTimetableClassesForMiddleCell(dg, teacher, period.key, printData.sectionClasses);
                        row += '<td>' + matched.map(function(cls) {
                            return buildTimetablePrintClassBlock(cls, false);
                        }).join('') + '</td>';
                    });
                });
                return row + '</tr>';
            }).join('');

            return '<table class="pt-table pt-timetable-table"><thead>' + middleHead1 + middleHead2 + '</thead><tbody>' + middleBody + '</tbody></table>';
        }

        var highHead = '<tr><th class="pt-label-col">학년</th>' + teachers.map(function(teacher) {
            return '<th>' + apEscapeHtml(teacher) + '</th>';
        }).join('') + '</tr>';
        var highBody = timetableSectionGrades(section, printData.sectionClasses).map(function(grade) {
            var row = '<tr><th class="pt-period"><b>' + apEscapeHtml(grade) + '</b></th>';
            teachers.forEach(function(teacher) {
                var matched = getTimetableClassesForHighCell(teacher, grade, printData.sectionClasses);
                row += '<td>' + matched.map(function(cls) {
                    return buildTimetablePrintClassBlock(cls, true);
                }).join('') + '</td>';
            });
            return row + '</tr>';
        }).join('');

        return '<table class="pt-table pt-timetable-table"><thead>' + highHead + '</thead><tbody>' + highBody + '</tbody></table>';
    } finally {
        TIMETABLE_RENDER_CONTEXT = previousContext;
    }
}

function buildTimetablePrintDocument() {
    var section = (typeof state !== 'undefined' && state.ui && state.ui.timetableSection) || 'middle';
    var printData = getTimetablePrintableClasses(section);
    var sectionLabel = section === 'elementary' ? '초등부' : section === 'middle' ? '중등부' : '고등부';
    var viewLabel = printData.isMyOnly ? '내 반 보기' : '전체 보기';
    var title = getTimetableDateTitle();
    var modeLabel = isTimetableDraftMode() ? '초안 시간표' : '운영 시간표';
    var tableHtml = buildTimetablePrintTable(section, printData);

    return '<!doctype html><html lang="ko"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
        '<title>AP Math 시간표</title>' +
        '<style>' +
        '@page{size:A4 landscape;margin:10mm 12mm;}' +
        '*{box-sizing:border-box;}' +
        'body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#111827;background:#fff;}' +
        '.pt-page{width:100%;}' +
        '.pt-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:10px;border-bottom:2px solid #111827;padding-bottom:8px;}' +
        '.pt-title{font-size:20px;font-weight:800;line-height:1.2;}' +
        '.pt-subtitle{margin-top:3px;font-size:11px;font-weight:700;color:#4b5563;}' +
        '.pt-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;font-size:10px;font-weight:700;color:#374151;}' +
        '.pt-meta span{border:1px solid #d1d5db;border-radius:999px;padding:3px 7px;background:#f9fafb;}' +
        '.pt-table{width:100%;border-collapse:collapse;table-layout:fixed;}' +
        '.pt-table th,.pt-table td{border:1px solid #9ca3af;vertical-align:top;}' +
        '.pt-table thead th{background:#f3f4f6;font-size:11px;font-weight:800;text-align:center;padding:7px 4px;}' +
        '.pt-label-col{width:62px;}' +
        '.pt-period{background:#f9fafb;text-align:center;padding:8px 4px;font-size:11px;}' +
        '.pt-period b{display:block;font-size:12px;}' +
        '.pt-period span{display:block;margin-top:3px;color:#6b7280;font-size:9.5px;}' +
        '.pt-timetable-table td{height:134px;padding:6px;background:#fff;}' +
        '.pt-class{break-inside:avoid;border:1px solid #d1d5db;border-radius:4px;padding:6px;margin-bottom:5px;background:#fff;}' +
        '.pt-class.tt-card-grade-m1{background:#F0F7FF;border-color:#b8dafc;}' +
        '.pt-class.tt-card-grade-m2{background:#F4FBF3;border-color:#bce3c4;}' +
        '.pt-class.tt-card-grade-m3{background:#FFF7EA;border-color:#ffd59a;}' +
        '.pt-class.tt-card-grade-h1{background:#FFF1F3;border-color:#ffc3ce;}' +
        '.pt-class.tt-card-grade-h2{background:#F6F1FF;border-color:#d7c8ff;}' +
        '.pt-class.tt-card-grade-h3{background:#EEF9F8;border-color:#b9e4df;}' +
        '.pt-class-name{font-size:11px;font-weight:800;line-height:1.3;color:#111827;word-break:keep-all;}' +
        '.pt-class-schedule,.pt-class-books,.pt-class-progress{font-size:9.5px;font-weight:700;line-height:1.3;color:#4b5563;margin-top:3px;word-break:keep-all;}' +
        '.pt-class-progress{color:#1d4ed8;}' +
        '.pt-students{display:grid;grid-template-columns:1fr 1fr;gap:2px 5px;margin-top:4px;font-size:9.5px;font-weight:700;color:#1f2937;line-height:1.3;}' +
        '.pt-students span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}' +
        '.pt-students-empty{display:block;color:#9ca3af;}' +
        '.pt-footer{display:flex;justify-content:space-between;gap:12px;margin-top:8px;font-size:9px;font-weight:700;color:#6b7280;}' +
        '@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}.pt-header{break-after:avoid;}.pt-table thead{display:table-header-group;}.pt-class{break-inside:avoid;}}' +
        '</style></head><body><div class="pt-page">' +
        '<div class="pt-header"><div><div class="pt-title">AP Math 시간표</div><div class="pt-subtitle">' + apEscapeHtml(title) + '</div></div>' +
        '<div class="pt-meta"><span>' + apEscapeHtml(sectionLabel) + '</span><span>' + apEscapeHtml(viewLabel) + '</span><span>' + apEscapeHtml(modeLabel) + '</span><span>출력일 ' + apEscapeHtml(getTimetablePrintTimestamp()) + '</span></div></div>' +
        tableHtml +
        '<div class="pt-footer"><span>현재 화면 조건 기준 출력</span><span>확인: ____________________</span></div>' +
        '<script>window.addEventListener("load",function(){setTimeout(function(){window.print();},250);});<\/script>' +
        '</div></body></html>';
}

function printTimetableReport() {
    var win = window.open('', '_blank');
    if (!win) {
        if (typeof toast === 'function') toast('팝업 차단을 해제해 주세요.', 'warn');
        return;
    }

    try {
        win.document.open();
        win.document.write('<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>AP Math 시간표 인쇄</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#111827;background:#fff}.box{text-align:center}.title{font-size:18px;font-weight:800}.sub{margin-top:8px;font-size:13px;font-weight:700;color:#6b7280}</style></head><body><div class="box"><div class="title">시간표 인쇄 준비 중</div><div class="sub">잠시 후 인쇄 창이 열립니다.</div></div></body></html>');
        win.document.close();
        try { win.focus(); } catch (e) {}
        setTimeout(function() {
            try {
                win.document.open();
                win.document.write(buildTimetablePrintDocument());
                win.document.close();
                try { win.focus(); } catch (focusErr) {}
            } catch (writeErr) {
                console.error('[printTimetableReport] delayed write failed:', writeErr);
                if (typeof toast === 'function') toast('시간표 인쇄 문서를 만드는 중 오류가 발생했습니다.', 'warn');
                try { win.close(); } catch (closeErr) {}
            }
        }, 80);
    } catch (e) {
        console.error('[printTimetableReport] failed:', e);
        if (typeof toast === 'function') toast('시간표 인쇄 창을 여는 중 오류가 발생했습니다.', 'warn');
        try { win.close(); } catch (closeErr) {}
    }
}

window.ttPrintTimetableReport = printTimetableReport;

function apTimetableCurrentMonthKey() {
    var now = new Date();
    return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
}

function apTimetableMonthLabel(monthKey) {
    var parts = String(monthKey || '').split('-');
    if (parts.length !== 2) return '';
    return Number(parts[0]) + '년 ' + Number(parts[1]) + '월';
}

function apMonthCellDayGroup(dayLabel) {
    var text = String(dayLabel || '').toLowerCase();
    if (/tue|thu|화|목/.test(text)) return 'ttf';
    return 'mwf';
}

function apBuildArchiveVirtualDb(detail) {
    var cells = Array.isArray(detail && detail.timetable_cells) ? detail.timetable_cells : [];
    var classes = [];
    var slots = [];
    var students = [];
    var classStudents = [];
    var seenClasses = {};
    var seenStudents = {};

    cells.forEach(function(cell, index) {
        var classId = String(cell.source_class_id || cell.id || ('ap_month_class_' + index));
        if (!seenClasses[classId]) {
            seenClasses[classId] = true;
            classes.push({
                id: classId,
                name: cell.class_name || cell.class_name_raw || '수업',
                grade: cell.grade || '',
                subject: cell.subject || '',
                teacher_name: cell.teacher_name || cell.teacher_name_raw || '',
                schedule_days: cell.day_label || '',
                day_group: apMonthCellDayGroup(cell.day_label),
                time_label: cell.period_label || cell.start_time || '',
                textbook: '',
                is_active: 1
            });
        }
        slots.push({
            id: cell.source_cell_id || cell.id || ('ap_month_slot_' + index),
            class_id: classId,
            day_of_week: cell.day_label || '',
            start_time: cell.start_time || '',
            end_time: cell.end_time || '',
            period_label: cell.period_label || '',
            room_name: cell.room || '',
            memo: cell.memo || cell.period_label || ''
        });
        (Array.isArray(cell.assigned_students) ? cell.assigned_students : []).forEach(function(student, studentIndex) {
            var studentId = String(student.source_student_id || student.id || (classId + '_student_' + studentIndex));
            if (!seenStudents[studentId]) {
                seenStudents[studentId] = true;
                students.push({
                    id: studentId,
                    name: student.display_name || student.name || '',
                    grade: student.grade || cell.grade || '',
                    school_name: student.school_name || '',
                    status: student.student_status || '재원',
                    onboarding_started_at: student.enrollment_date || ''
                });
            }
            classStudents.push({ class_id: classId, student_id: studentId });
        });
    });

    return {
        classes: classes,
        timetable_classes: classes,
        class_time_slots: slots,
        class_students: classStudents,
        timetable_class_students: classStudents,
        students: students,
        timetable_students: students
    };
}

function apRenderMonthPickerOptions() {
    var archive = getTimetableMonthArchiveState();
    var saved = {};
    (archive.months || []).forEach(function(row) { if (row && row.month_key) saved[String(row.month_key)] = true; });
    var current = apTimetableCurrentMonthKey();
    var selected = archive.active ? archive.monthKey : current;
    var values = Object.keys(saved).sort().reverse();
    if (values.indexOf(current) === -1) values.unshift(current);
    return values.map(function(monthKey) {
        return '<option value="' + apEscapeHtml(monthKey) + '"' +
            (monthKey === selected ? ' selected' : '') +
            (monthKey !== current && !saved[monthKey] ? ' disabled' : '') +
            '>' + apEscapeHtml(apTimetableMonthLabel(monthKey)) + '</option>';
    }).join('');
}

function apTimetableMonthControlsHtml() {
    var archive = getTimetableMonthArchiveState();
    var label = archive.active ? apTimetableMonthLabel(archive.monthKey) : '';
    return '' +
        '<div class="tt-month-nav" aria-label="월 이동">' +
            '<button class="tt-month-icon" type="button" data-tt-month-prev title="이전 달">‹</button>' +
            '<select class="tt-month-select" data-tt-month-select title="월 선택">' + apRenderMonthPickerOptions() + '</select>' +
            '<button class="tt-month-icon" type="button" data-tt-month-next title="다음 달">›</button>' +
            (label ? '<span class="tt-month-label">' + apEscapeHtml(label) + '</span>' : '') +
        '</div>';
}

function apTimetableSavedMonthKeys() {
    var archive = getTimetableMonthArchiveState();
    var seen = {};
    return (archive.months || []).map(function(row) {
        return String(row && row.month_key || '');
    }).filter(function(monthKey) {
        if (!monthKey || seen[monthKey]) return false;
        seen[monthKey] = true;
        return true;
    }).sort();
}

function apTimetableNavigableMonthKeys() {
    var keys = apTimetableSavedMonthKeys();
    var current = apTimetableCurrentMonthKey();
    if (keys.indexOf(current) === -1) keys.push(current);
    return keys.sort();
}

function apFindAdjacentMonth(direction) {
    var keys = apTimetableNavigableMonthKeys();
    if (!keys.length) return '';
    var archive = getTimetableMonthArchiveState();
    var current = archive.active ? archive.monthKey : apTimetableCurrentMonthKey();
    var idx = keys.indexOf(current);
    if (idx === -1) idx = direction < 0 ? keys.length : -1;
    var next = keys[idx + direction];
    return next || '';
}

async function apEnsureTimetableMonthsLoaded() {
    var archive = getTimetableMonthArchiveState();
    if (archive.loaded || archive.loading || typeof api === 'undefined' || !api.getTimetableMonths) return archive.months || [];
    archive.loading = true;
    try {
        var res = await api.getTimetableMonths();
        archive.months = Array.isArray(res.months) ? res.months : (Array.isArray(res.data) ? res.data : []);
        archive.loaded = true;
    } catch (error) {
        archive.months = [];
    }
    archive.loading = false;
    return archive.months || [];
}

async function apSelectTimetableMonth(monthKey) {
    var archive = getTimetableMonthArchiveState();
    var current = apTimetableCurrentMonthKey();
    await apEnsureTimetableMonthsLoaded();
    if (!monthKey || monthKey === current) {
        archive.active = false;
        archive.monthKey = '';
        archive.detail = null;
        archive.virtualDb = null;
        renderTimetable();
        return;
    }
    var saved = (archive.months || []).some(function(row) { return String(row.month_key || '') === String(monthKey); });
    if (!saved || typeof api === 'undefined' || !api.getTimetableMonth) return;
    try {
        var detail = await api.getTimetableMonth(monthKey);
        if (!detail || detail.success === false) return;
        archive.active = true;
        archive.monthKey = monthKey;
        archive.detail = detail;
        archive.virtualDb = apBuildArchiveVirtualDb(detail);
        renderTimetable();
    } catch (error) {
        archive.active = false;
        archive.monthKey = '';
        archive.detail = null;
        archive.virtualDb = null;
        renderTimetable();
    }
}

function bindApTimetableMonthNavigation() {
    var root = document.getElementById('timetable-root');
    if (!root) return;
    apEnsureTimetableMonthsLoaded().then(function() {
        var select = root.querySelector('[data-tt-month-select]');
        if (select) select.innerHTML = apRenderMonthPickerOptions();
    });
    root.querySelector('[data-tt-month-select]')?.addEventListener('change', function(event) {
        apSelectTimetableMonth(event.target.value);
    });
    root.querySelector('[data-tt-month-prev]')?.addEventListener('click', function() {
        var next = apFindAdjacentMonth(-1);
        if (next) apSelectTimetableMonth(next);
    });
    root.querySelector('[data-tt-month-next]')?.addEventListener('click', function() {
        var next = apFindAdjacentMonth(1);
        if (next) apSelectTimetableMonth(next);
    });

    var wrapper = document.getElementById('timetable-grid-wrapper');
    if (!wrapper || wrapper.dataset.monthSwipeBound === '1') return;
    wrapper.dataset.monthSwipeBound = '1';
    var startX = 0;
    wrapper.addEventListener('pointerdown', function(event) { startX = event.clientX || 0; });
    wrapper.addEventListener('pointerup', function(event) {
        var dx = (event.clientX || 0) - startX;
        if (Math.abs(dx) < 70) return;
        var next = apFindAdjacentMonth(dx < 0 ? 1 : -1);
        if (next) apSelectTimetableMonth(next);
    });
}

let timetableLiveOpenInFlight = null;

async function openLiveTimetable() {
    if (timetableLiveOpenInFlight) return timetableLiveOpenInFlight;
    timetableLiveOpenInFlight = (async function() {
        if (typeof refreshDataOnly === 'function') {
            try {
                const refreshed = await refreshDataOnly();
                if (refreshed === false) throw new Error('initial-data refresh failed');
            } catch (error) {
                console.error('[openLiveTimetable] live refresh failed:', error);
                if (typeof toast === 'function') toast('최신 시간표를 불러오지 못해 저장된 화면을 표시합니다.', 'warn');
            }
        }
        return renderTimetable();
    })();
    try {
        return await timetableLiveOpenInFlight;
    } finally {
        timetableLiveOpenInFlight = null;
    }
}

if (typeof window !== 'undefined') window.openLiveTimetable = openLiveTimetable;

// Explicitly return to the originating classroom, without discarding the live
// timetable's own drag/drop, version and conflict-check workflows.
function returnToClassroomFromTimetable() {
    const classId = String(state.ui?.classroomTimetableReturnClassId || '');
    if (!classId || typeof renderClass !== 'function') return false;
    const cls = (state.db?.classes || []).find(row => String(row.id) === classId);
    const canReturn = typeof isClassroomClassAccessible === 'function'
        ? isClassroomClassAccessible(classId)
        : !!cls && Number(cls.is_active) !== 0 &&
            (typeof canCurrentUserAccessClass !== 'function' || canCurrentUserAccessClass(classId)) &&
            (typeof isClassVisibleForCurrentTeacher !== 'function' || isClassVisibleForCurrentTeacher(cls));
    if (!canReturn) {
        if (state.ui) state.ui.classroomTimetableReturnClassId = '';
        toast('현재 반으로 복귀할 수 없습니다.', 'warn');
        return false;
    }
    state.ui.classroomTimetableReturnClassId = '';
    if (typeof leaveTimetableWideMode === 'function') leaveTimetableWideMode();
    renderClass(classId);
    return true;
}

function renderTimetable() {
    var root = document.getElementById('app-root');
    if (!root) return;

    installTimetableStyle();
    bindTimetableFitEvents();
    enterTimetableWideMode();
    ensureTimetableClassTimeSlotsLoaded();
    ensureTimetableVersionUiState();
    if (canOpenTimetableDrafts()) ensureTimetableVersionsLoaded();
    if (isTimetableAdminMode()) ensureTimetableAutoApplyLoaded();

    if (typeof state !== 'undefined') {
        if (!state.ui) state.ui = {};
        if (!state.ui.timetableSection) state.ui.timetableSection = 'middle';
        state.ui.timetablePlacementWarnings = {};

        if (showAllTimetableClasses()) {
            state.ui.timetableMyOnly = false;
        } else if (typeof state.ui.timetableMyOnly === 'undefined') {
            state.ui.timetableMyOnly = false;
        }
    }

    var section = (typeof state !== 'undefined' && state.ui && state.ui.timetableSection) || 'middle';
    var myOnly = showAllTimetableClasses() ? false : !!(typeof state !== 'undefined' && state.ui && state.ui.timetableMyOnly);
    var title = getTimetableDateTitle();
    var isMid = section === 'middle';
    var studentSearch = getTimetableStudentSearchTerm();

    root.innerHTML =
        '<div id="timetable-root" data-section="' + apEscapeHtml(section) + '" style="width:100%; padding:0; box-sizing:border-box;">' +
            '<div class="tt-title-line" style="display:flex; align-items:center; gap:10px; padding:8px 0 12px;">' +
                (state.ui?.classroomTimetableReturnClassId
                    ? '<button type="button" class="tt-classroom-return" onclick="returnToClassroomFromTimetable()">← 반 관리로</button>'
                    : '') +
                '<div class="tt-page-title">' + apEscapeHtml(title) + '</div>' +
                apTimetableMonthControlsHtml() +
            '</div>' +
            (isTimetableDraftMode() && canManageTimetableDrafts() ? '<button class="btn" onclick="openRolloverPreview()">학년·수강 전환 미리보기</button>' : '') +
            buildTimetableVersionBannerHtml() +
            '<div class="tt-tab-row' + (isTimetableDraftMode() ? ' tt-tab-row-draft' : '') + '">' +
                '<div class="tt-tab-scroll">' +
                    '<button class="tab-btn' + (section === 'elementary' ? ' active' : '') + '" data-tt-section-btn="elementary" onclick="window.ttSetSection(\'elementary\')">초등부</button>' +
                    '<button class="tab-btn' + (isMid ? ' active' : '') + '" data-tt-section-btn="middle" onclick="window.ttSetSection(\'middle\')">중등부</button>' +
                    '<button class="tab-btn' + (section === 'high' ? ' active' : '') + '" data-tt-section-btn="high" onclick="window.ttSetSection(\'high\')">고등부</button>' +
                    '<button class="tab-btn' + (!myOnly ? ' active' : '') + '" data-tt-myonly-btn="false" onclick="window.ttSetMyOnly(false)">전체 보기</button>' +
                    (showAllTimetableClasses() ? '' : '<button class="tab-btn' + (myOnly ? ' active' : '') + '" data-tt-myonly-btn="true" onclick="window.ttSetMyOnly(true)">내 반 보기</button>') +
                '</div>' +
                '<div class="tt-search-wrap">' +
                    '<input id="tt-student-search" class="tt-search-input" value="' + apEscapeHtml(studentSearch) + '" placeholder="학생 검색" oninput="window.ttSetStudentSearch(this.value)">' +
                    '<button class="tt-search-clear" type="button" onclick="window.ttClearStudentSearch()" title="검색 지우기">×</button>' +
                '</div>' +
                buildTimetableVersionHeaderActionsHtml() +
                '<button class="tt-print-btn" type="button" onclick="window.ttPrintTimetableReport()">인쇄</button>' +
            '</div>' +
            '<div id="timetable-grid-wrapper"></div>' +
        '</div>';

    renderTimetableGrid(section);
    bindApTimetableMonthNavigation();
}


function renderTimetableGrid(section) {
    var wrapper = document.getElementById('timetable-grid-wrapper');
    if (!wrapper) return;

    var db = _getAllDb();
    var allClasses;
    if (isTimetableDraftMode()) {
        allClasses = getTimetableClassList().filter(function(c) {
            return !!(c && c.id);
        });
    } else {
        var timetableSource = (Array.isArray(db.timetable_classes) && db.timetable_classes.length > 0)
            ? db.timetable_classes
            : (db.classes || []);
        var sourceById = {};
        getTimetableClassList().forEach(function(cls) {
            if (cls && cls.id) sourceById[String(cls.id)] = cls;
        });
        timetableSource.forEach(function(cls) {
            if (cls && cls.id) sourceById[String(cls.id)] = getTimetableMergedClass(cls);
        });
        allClasses = Object.keys(sourceById)
            .map(function(id) { return sourceById[id]; })
            .filter(function(c) { return c && Number(c.is_active) !== 0; });
    }

    var visibleTeachers = getTimetableVisibleTeachers();
    var isMyOnly = showAllTimetableClasses() ? false : !!(typeof state !== 'undefined' && state.ui && state.ui.timetableMyOnly);
    var sClasses = allClasses.filter(function(cls) { return getTimetableSectionForClass(cls) === section; });
    if (isTimetableDraftMode()) {
        sClasses = sClasses.filter(function(cls) {
            return !shouldHideGraduatingMiddleClassInDraft(cls);
        });
    }
    if (isMyOnly) {
        sClasses = sClasses.filter(isTimetableMyClass);
    }

    if (isMyOnly && !visibleTeachers.length) {
        TIMETABLE_RENDER_CONTEXT = null;
        wrapper.innerHTML = '<div style="padding:28px;text-align:center;color:var(--secondary);font-size:13px;font-weight:700;background:var(--surface);border:1px solid rgba(0,0,0,0.08);border-radius:8px;">교사 정보를 불러올 수 없습니다.</div>';
        return;
    }

    TIMETABLE_RENDER_CONTEXT = buildTimetableRenderContext(allClasses, sClasses, section, visibleTeachers);

    if (section === 'middle') _renderMiddleGrid(sClasses, wrapper, visibleTeachers);
    else _renderHighGrid(sClasses, wrapper, visibleTeachers, section);

    scheduleTimetableFit();
}

// ────────────────────────────────────────────
// 중등부 그리드
// ────────────────────────────────────────────

function _renderMiddleGrid(sClasses, wrapper, visibleTeachers) {
    var teachers = visibleTeachers && visibleTeachers.length ? visibleTeachers : TIMETABLE_FIXED_TEACHERS.slice();
    var dgBg  = { mwf: 'rgba(255,71,87,0.015)', ttf: 'rgba(26,92,255,0.015)' };
    var dgHdr = { mwf: 'rgba(255,71,87,0.03)',  ttf: 'rgba(26,92,255,0.03)' };
    var plan = getTimetableColumnPlan('middle', teachers);
    var totalCols = 1 + (TIMETABLE_MIDDLE_DAY_GROUPS.length * teachers.length);

    var hr1 = '<th style="width:' + plan.labelWidth + 'px; position:sticky; left:0; top:0; z-index:31; background:var(--surface); padding:4px 6px; border:1px solid rgba(0,0,0,0.05); font-weight:700; color:var(--secondary); text-align:center;">교시</th>';
    TIMETABLE_MIDDLE_DAY_GROUPS.forEach(function(dg) {
        var lbl = dg === 'mwf' ? '월수금' : '화목금';
        hr1 += '<th colspan="' + teachers.length + '" style="position:sticky; top:0; z-index:20; background:' + dgHdr[dg] + '; padding:4px 6px; border:1px solid rgba(0,0,0,0.05); font-size:13px; font-weight:700; color:var(--text); text-align:center;">' + lbl + '</th>';
    });

    var hr2 = '<th style="width:' + plan.labelWidth + 'px; position:sticky; left:0; top:0; z-index:31; background:var(--surface); padding:4px 6px; border:1px solid rgba(0,0,0,0.05); font-size:11px; font-weight:600; color:var(--secondary); text-align:center;">담당 교사</th>';
    TIMETABLE_MIDDLE_DAY_GROUPS.forEach(function(dg) {
        teachers.forEach(function(t) {
            hr2 += '<th style="width:' + plan.teacherWidth + 'px; position:sticky; top:0; z-index:20; background:' + dgBg[dg] + '; padding:4px 6px; border:1px solid rgba(0,0,0,0.05); font-weight:700; color:var(--text); text-align:center;">' + apEscapeHtml(t) + '</th>';
        });
    });

    var colgroup = buildTimetableColgroup('middle', teachers);

    var bodyHtml = '';
    TIMETABLE_MIDDLE_PERIODS.forEach(function(p) {
        var cells = '<td style="width:' + plan.labelWidth + 'px; position:sticky; left:0; z-index:10; background:var(--surface); padding:6px 2px; border:1px solid rgba(0,0,0,0.05); text-align:center; vertical-align:middle;">' +
            '<div class="tt-row-label">' + apEscapeHtml(p.label) + '</div>' +
            '<div class="tt-row-sublabel">' + apEscapeHtml(p.time) + '</div>' +
        '</td>';

        TIMETABLE_MIDDLE_DAY_GROUPS.forEach(function(dg) {
            teachers.forEach(function(t) {
                var matched = getTimetableClassesForMiddleCell(dg, t, p.key, sClasses);
                var time = TIMETABLE_MIDDLE_PERIOD_TIMES[p.key] || {};
                var cell = {
                    section: 'middle',
                    day_group: dg,
                    period_key: p.key,
                    teacher_name: t,
                    grade: '',
                    start_time: time.start || '',
                    end_time: time.end || ''
                };
                var cellAttrs = buildTimetableCellAttrs('middle', cell);
                var addBtn = matched.length === 0 ? buildTimetableAddClassButton(cell) : '';

                if (matched.length === 0) {
                    cells += '<td' + cellAttrs + ' style="width:' + plan.teacherWidth + 'px; background:' + dgBg[dg] + '; padding:4px 6px; border:1px solid rgba(0,0,0,0.05); vertical-align:top;">' + addBtn + '</td>';
                } else {
                    var cards = matched.map(function(cls) { return buildTimetableCard(cls); }).join('');
                    cells += '<td' + cellAttrs + ' style="width:' + plan.teacherWidth + 'px; background:' + dgBg[dg] + '; padding:4px 6px; border:1px solid rgba(0,0,0,0.05); vertical-align:top;">' + cards + '</td>';
                }
            });
        });
        bodyHtml += '<tr class="tt-row-fixed">' + cells + '</tr>';
    });

    var renderCtx = getTimetableRenderContext();
    var unmappedCount = renderCtx && typeof renderCtx.unmappedMiddleCount === 'number'
        ? renderCtx.unmappedMiddleCount
        : sClasses.filter(function(cls) {
            var rows = getTimetablePlacementRows(cls);
            if (!rows.length) return true;
            return rows.some(function(row) {
                return TIMETABLE_MIDDLE_DAY_GROUPS.indexOf(row.day_group) === -1 ||
                    teachers.indexOf(row.teacher_name) === -1 ||
                    !row.period_key;
            });
        }).length;

    var warnHtml = unmappedCount > 0
        ? '<div style="color:var(--error); font-size:12px; font-weight:700; padding:10px 14px; background:rgba(255,71,87,0.06); border-radius:8px; margin-bottom:10px; border:1px solid rgba(255,71,87,0.1);">⚠️ 교시 미배정 반 ' + unmappedCount + '개</div>'
        : '';

    wrapper.innerHTML = warnHtml +
        '<div class="tt-table-wrap">' +
            '<table class="tt-table tt-table-middle" style="width:' + plan.tableWidth + 'px;min-width:' + plan.tableWidth + 'px;">' +
                colgroup +
                '<thead><tr>' + hr1 + '</tr><tr>' + hr2 + '</tr></thead>' +
                '<tbody>' + (bodyHtml || '<tr><td style="padding:32px;text-align:center;color:var(--secondary);font-size:13px;font-weight:600;" colspan="' + totalCols + '">해당하는 반이 없습니다.</td></tr>') + '</tbody>' +
            '</table>' +
        '</div>';
}

// ────────────────────────────────────────────
// 고등부 그리드
// ────────────────────────────────────────────

const TIMETABLE_HIGH_DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

function openTimetableHighTimeEditor(cls, target, slotId) {
    const ui = ensureTimetableVersionUiState();
    if (ui.timetableHighTimeSaving || !canEditTimetableClassTime(cls) ||
        getTimetableClassTeacherName(cls) !== target.teacher_name || !TIMETABLE_HIGH_DAYS.includes(target.day_of_week)) return;
    const slots = getTimetableDraftSlotRows(cls.id);
    const elementary = getTimetableSectionForClass(cls) === 'elementary';
    if (elementary && !TIMETABLE_ELEMENTARY_DAYS.includes(target.day_of_week)) {
        toast('초등부 수업은 월·수·금에 배치하세요.', 'warn');
        return;
    }
    const slot = slots.find(row => row.id === slotId) ||
        slots.find(row => row.day_of_week === target.day_of_week) || (!elementary && slots[0]);
    ui.selectedTimetableHighClassId = cls.id;
    ui.pendingTimetableHighTime = {
        versionId: ui.selectedTimetableVersionId,
        accountKey: getTimetableAccountKey(),
        classId: cls.id,
        teacher: target.teacher_name,
        day: target.day_of_week,
        slotId: slot?.id || '',
        start: slot?.start_time || (elementary ? TIMETABLE_ELEMENTARY_TIME.start : ''),
        end: slot?.end_time || (elementary ? TIMETABLE_ELEMENTARY_TIME.end : ''),
        room: slot?.room_name || '',
        requestId: crypto.randomUUID()
    };
    const grid = document.querySelector('.tt-high-draft-workspace');
    syncTimetableHighSelection(grid);
    renderTimetableHighTimeEditor(grid, true);
}

function syncTimetableHighSelection(grid) {
    if (!grid) return;
    const ui = ensureTimetableVersionUiState();
    const cls = findTimetableClassById(ui.selectedTimetableHighClassId);
    grid.querySelectorAll('[data-tt-high-select]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.ttHighSelect === cls?.id));
    });
    grid.querySelectorAll('[data-tt-high-day-choice]').forEach(button => {
        const day = button.closest('[data-day-of-week]').dataset.dayOfWeek;
        button.hidden = (cls && getTimetableSectionForClass(cls) === 'elementary' && !TIMETABLE_ELEMENTARY_DAYS.includes(day)) ||
            !!ui.pendingTimetableHighTime || !canEditTimetableClassTime(cls) ||
            button.closest('[data-day-of-week]').dataset.teacherName !== getTimetableClassTeacherName(cls);
    });
}

function renderTimetableHighTimeEditor(grid, focus = false) {
    if (!grid) return;
    grid.querySelector('.tt-high-time-editor-row')?.remove();
    const ui = ensureTimetableVersionUiState();
    const pending = ui.pendingTimetableHighTime;
    if (!pending || pending.versionId !== ui.selectedTimetableVersionId) return;
    const cls = findTimetableClassById(pending.classId);
    if (!canEditTimetableClassTime(cls)) return;
    const cell = Array.from(grid.querySelectorAll('[data-tt-high-day-cell]')).find(el =>
        el.dataset.dayOfWeek === pending.day && el.dataset.teacherName === pending.teacher
    );
    if (!cell) return;

    const slots = getTimetableDraftSlotRows(cls.id);
    const esc = apEscapeHtml;
    const form = document.createElement('form');
    form.className = 'tt-high-time-form';
    form.innerHTML =
        '<strong>' + esc(cls.name + ' · ' + getTimetableConflictDayLabel(pending.day) + '요일') + '</strong>' +
        (slots.length ? '<label class="tt-high-form-wide">수업<select name="lesson"><option value="">새 수업 시간</option>' +
            slots.map(slot => '<option value="' + esc(slot.id) + '">' +
                esc(getTimetableConflictDayLabel(slot.day_of_week) + ' ' + slot.start_time + '–' + slot.end_time) +
                '</option>').join('') + '</select></label>' : '') +
        '<label>시작<input type="time" name="start" required></label>' +
        '<label>종료<input type="time" name="end" required></label>' +
        '<label class="tt-high-form-wide">강의실<input type="text" name="room"></label>' +
        '<div class="tt-high-time-error" role="status" hidden></div>' +
        '<div class="tt-high-time-actions">' +
            '<button class="btn btn-primary" type="submit">저장</button>' +
            '<button class="btn" type="button" data-cancel>취소</button>' +
            '<button class="btn" type="button" data-remove>시간 비우기</button>' +
        '</div>';
    const fields = form.elements;
    if (getTimetableSectionForClass(cls) === 'elementary') fields.room.required = true;
    const remove = form.querySelector('[data-remove]');
    if (fields.lesson) fields.lesson.value = pending.slotId;
    const applyFields = () => {
        fields.start.value = pending.start;
        fields.end.value = pending.end;
        fields.room.value = pending.room;
        remove.hidden = !pending.slotId;
    };
    applyFields();
    if (fields.lesson) fields.lesson.onchange = () => {
        const slot = slots.find(row => row.id === fields.lesson.value);
        pending.slotId = slot?.id || '';
        pending.start = slot?.start_time || '';
        pending.end = slot?.end_time || '';
        pending.room = slot?.room_name || '';
        applyFields();
    };
    form.addEventListener('input', () => {
        pending.start = fields.start.value;
        pending.end = fields.end.value;
        pending.room = fields.room.value;
    });
    const editorRow = document.createElement('tr');
    editorRow.className = 'tt-high-time-editor-row';
    const editorCell = editorRow.insertCell();
    editorCell.colSpan = cell.parentElement.cells.length;
    editorCell.append(form);
    form.querySelector('[data-cancel]').onclick = () => {
        ui.pendingTimetableHighTime = null;
        editorRow.remove();
        syncTimetableHighSelection(grid);
    };
    remove.onclick = () => saveTimetableHighTime(form, pending, true);
    form.onsubmit = event => {
        event.preventDefault();
        saveTimetableHighTime(form, pending, false);
    };
    cell.parentElement.after(editorRow);
    if (focus) fields.start.focus();
}

async function saveTimetableHighTime(form, pending, remove) {
    const ui = ensureTimetableVersionUiState();
    if (ui.timetableHighTimeSaving || ui.selectedTimetableVersionId !== pending.versionId) return;
    const error = form.querySelector('[role="status"]');
    const controls = Array.from(form.elements);
    ui.timetableHighTimeSaving = true;
    controls.forEach(control => { control.disabled = true; });
    error.hidden = true;
    try {
        const result = await api.post('timetable-versions/' + encodeURIComponent(pending.versionId) + '/slots/save-class-slot', {
            class_id: pending.classId,
            slot_id: pending.slotId,
            slot_request_id: pending.requestId,
            day_of_week: pending.day,
            start_time: pending.start,
            end_time: pending.end,
            room_name: pending.room.trim() || null,
            remove
        });
        if (!result?.success) throw new Error(result?.error || '수업 시간을 저장하지 못했습니다.');
        if (ui.selectedTimetableVersionId !== pending.versionId || pending.accountKey !== getTimetableAccountKey()) return;
        syncTimetableDraftSlotResult(pending.classId, result);
        ui.pendingTimetableHighTime = null;
        ui.selectedTimetableHighClassId = '';
        if (document.getElementById('timetable-root')) renderTimetableGridOnly();
        if (typeof toast === 'function') toast(remove ? '수업 시간을 비웠습니다.' : '개편안에 시간을 저장했습니다.', 'info');
    } catch (err) {
        error.textContent = err.message || '수업 시간을 저장하지 못했습니다.';
        error.hidden = false;
    } finally {
        ui.timetableHighTimeSaving = false;
        controls.forEach(control => { control.disabled = false; });
    }
}

function buildTimetableHighDayRows(classes, teachers, section = 'high') {
    const entries = classes.flatMap(cls => getTimetableDraftSlotRows(cls.id).map(slot => ({
        cls, slot, teacher: getTimetableClassTeacherName(cls)
    })));
    const esc = apEscapeHtml;
    return TIMETABLE_HIGH_DAYS.map(day => {
        const cells = teachers.map(teacher => {
            const occurrences = entries.filter(entry => entry.teacher === teacher && entry.slot.day_of_week === day)
                .sort((a, b) => a.slot.start_time.localeCompare(b.slot.start_time));
            const chips = occurrences.map(({ cls, slot }) => {
                const canEdit = canEditTimetableClassTime(cls);
                const body = '<strong>' + esc(cls.name) + '</strong><span>' +
                    esc(slot.start_time + '–' + slot.end_time + (slot.room_name ? ' · ' + slot.room_name : '')) + '</span>';
                if (!canEdit) return '<div class="tt-high-time-chip">' + body + '</div>';
                return '<button type="button" class="btn tt-high-time-chip" data-tt-high-edit draggable="true" ' +
                    'data-drag-class-id="' + esc(cls.id) + '" data-slot-id="' + esc(slot.id) +
                    '" ondragstart="return handleTimetableClassCardDragStart(event)">' + body + '</button>';
            }).join('');
            return '<td class="tt-high-day-cell" data-tt-high-day-cell' +
                buildTimetableCellAttrs(section, { teacher_name: teacher, day_of_week: day }) + '>' + chips +
                '<button type="button" class="btn tt-high-place-btn tt-high-drop-button" data-tt-high-day-choice hidden>여기에 배치</button></td>';
        }).join('');
        return '<tr><th scope="row">' + getTimetableConflictDayLabel(day) + '</th>' + cells + '</tr>';
    }).join('');
}

function bindTimetableHighDraftGrid(grid) {
    grid.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        const ui = ensureTimetableVersionUiState();
        if (ui.timetableHighTimeSaving) return;
        if (button.hasAttribute('data-tt-high-select')) {
            ui.selectedTimetableHighClassId = button.dataset.ttHighSelect;
            syncTimetableHighSelection(grid);
            grid.querySelector('[data-tt-high-day-choice]:not([hidden])')?.focus();
        } else if (button.hasAttribute('data-tt-high-edit') || button.hasAttribute('data-tt-high-day-choice')) {
            const target = getTimetableCellContext(button.closest('[data-tt-high-day-cell]'));
            const cls = findTimetableClassById(button.dataset.dragClassId || ui.selectedTimetableHighClassId);
            if (cls && target) openTimetableHighTimeEditor(cls, target, button.dataset.slotId);
        }
    });
    syncTimetableHighSelection(grid);
    renderTimetableHighTimeEditor(grid);
}

function _renderHighGrid(sClasses, wrapper, visibleTeachers, section = 'high') {
    const elementary = section === 'elementary';
    const draft = isTimetableDraftMode();
    const teachers = (visibleTeachers && visibleTeachers.length ? visibleTeachers : TIMETABLE_FIXED_TEACHERS).slice();
    if (draft && sClasses.some(cls => !getTimetableClassTeacherName(cls))) teachers.push('');
    var highBg = 'rgba(0,0,0,0.01)';
    var highHdr = 'rgba(0,0,0,0.02)';
    const plan = getTimetableColumnPlan(section, teachers);
    if (draft) {
        plan.teacherWidth = elementary
            ? Math.max(151, Math.floor(((getTimetableViewportWidth()-12) / (window.innerWidth >= 1200 ? 2 : 1) - plan.labelWidth - 2) / Math.max(1, teachers.length)))
            : Math.min(plan.teacherWidth, 165);
        plan.tableWidth = plan.labelWidth + plan.teacherWidth * teachers.length;
    }
    var totalCols = 1 + teachers.length;

    var hr = '<th style="width:' + plan.labelWidth + 'px; position:sticky; left:0; top:0; z-index:31; background:var(--surface); padding:4px 6px; border:1px solid rgba(0,0,0,0.05); font-weight:700; color:var(--secondary); text-align:center;">학년</th>';
    teachers.forEach(function(t) {
        hr += '<th style="width:' + plan.teacherWidth + 'px; position:sticky; top:0; z-index:20; background:' + highHdr + '; padding:4px 6px; border:1px solid rgba(0,0,0,0.05); font-weight:700; color:var(--text); text-align:center;">' + apEscapeHtml(t || '미지정') + '</th>';
    });

    var colgroup = buildTimetableColgroup('high', teachers, plan);

    var bodyHtml = '';
    timetableSectionGrades(section, sClasses).forEach(function(grade) {
        var cells = '<td style="width:' + plan.labelWidth + 'px; position:sticky; left:0; z-index:10; background:var(--surface); padding:6px 2px; border:1px solid rgba(0,0,0,0.05); text-align:center; vertical-align:middle;">' +
            '<div class="tt-row-label" style="font-size:14px;">' + apEscapeHtml(grade) + '</div>' +
        '</td>';

        teachers.forEach(function(t) {
            var matched = getTimetableClassesForHighCell(t, grade, sClasses);
            const add = elementary && t ? buildTimetableAddClassButton({ section, grade, teacher_name:t, day_group:'mwf' }) : '';

            if (matched.length === 0) {
                cells += '<td style="width:' + plan.teacherWidth + 'px; background:' + highBg + '; padding:4px 6px; border:1px solid rgba(0,0,0,0.05); vertical-align:top;">' + add + '</td>';
            } else {
                var cards = matched.map(function(cls) { return buildTimetableHighCardBlock(cls); }).join('') + add;
                cells += '<td style="width:' + plan.teacherWidth + 'px; background:' + highBg + '; padding:4px 6px; border:1px solid rgba(0,0,0,0.05); vertical-align:top;">' + cards + '</td>';
            }
        });

        bodyHtml += '<tr' + (draft ? '' : ' class="tt-row-fixed"') + '>' + cells + '</tr>';
    });

    const renderTable = (header, rows, type) =>
        '<div class="tt-table-wrap">' +
            '<table class="tt-table tt-table-high ' + type + '" style="width:' +
                (draft ? '100%' : plan.tableWidth + 'px') + ';min-width:' + plan.tableWidth + 'px;">' +
                colgroup + '<thead><tr>' + header + '</tr></thead><tbody>' + rows + '</tbody>' +
            '</table>' +
        '</div>';

    const cards = renderTable(hr, bodyHtml, 'tt-high-class-table');
    if (!draft) {
        wrapper.innerHTML = cards;
        return;
    }
    const week = renderTable(hr.replace('>학년</th>', '>요일</th>'), buildTimetableHighDayRows(sClasses, teachers, section), 'tt-high-week-table');
    wrapper.innerHTML =
        '<div class="tt-high-draft-control">' + (elementary ? '월·수·금 15:10~16:40 · 반을 추가한 뒤 시간 배치에서 요일별로 수정하세요.' : '반 카드를 담당 선생님의 요일 칸에 놓거나 시간 배치 버튼을 누르세요.') + '</div>' +
        '<div class="tt-high-draft-workspace">' + cards + week + '</div>';
    bindTimetableHighDraftGrid(wrapper.querySelector('.tt-high-draft-workspace'));
}
