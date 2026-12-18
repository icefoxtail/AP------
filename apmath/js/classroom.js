/**
 * AP Math OS 1.0 [js/classroom.js] - Classroom v4 FINAL
 * 학급 운영 관리, 개별 출결/숙제 처리 및 출석부(Ledger) 엔진
 * [Minimalism Polish]: 46px 1줄 압축 뷰, 파스텔 상태 뱃지, 모바일 핀포인트 렌더링
 * [Core Logic Preserved]: 기존 API 통신, 낙관적 롤백 방어, 상태 관리 보존
 * [V4 DESIGN RESET]: 이름 | 출결 | 숙제 | 지각 | 보강 | 상담 6열 재구성, 학교/상세/출석부 버튼 제거
 */

// ── 필수 유틸리티 (중복 선언 방어) ──────────────────────────────────
if (typeof apEscapeHtml !== 'function') {
    // core.js 판과 같은 동작(숫자 0은 '0', 작은따옴표도 escape). 앱에서는 core.js가 먼저 로드되어 쓰이지 않는다.
    window.apEscapeHtml = function(str) {
        return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    };
}

// [UI Standard]: 클래스룸 전용 스타일 주입
function injectClassroomStyles() {
    if (document.getElementById('classroom-style')) return;
    const style = document.createElement('style');
    style.id = 'classroom-style';
    style.textContent = `
        .cls-fade-in { animation: clsFadeIn 0.25s ease-out; }
        @keyframes clsFadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
        .cls-input { width: 100%; background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; color: var(--text); padding: 12px 14px; font-family: inherit; outline: none; font-size: 15px; font-weight: 500; line-height: 1.4; }
        .cls-v4-wrap { width: 100%; max-width: 1080px; margin: 0 auto; box-sizing: border-box; padding: 0 0 28px; background: linear-gradient(180deg, var(--surface) 0%, var(--surface-soft) 100%); min-height: 100vh; }
        .cls-v4-top { position: sticky; top: 0; z-index: 50; display:flex; justify-content:space-between; align-items:center; gap:10px; padding:12px 16px; min-height:54px; border-bottom:1px solid var(--border); background:rgba(255,255,255,0.92); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); }
        .dark .cls-v4-top, [data-theme="dark"] .cls-v4-top { background:rgba(28,28,30,0.92); }
        .cls-v4-title { min-width:0; flex:1; }
        .cls-v4-title-main { font-size:15px; font-weight:500; color:var(--text); letter-spacing:-0.35px; line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .cls-v4-title-sub { margin-top:3px; font-size:11px; font-weight:400; color:var(--secondary); line-height:1.35; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .cls-v4-summary { display:flex; gap:5px; justify-content:flex-end; flex:0 0 auto; }
        .cls-v4-pill { height:25px; display:inline-flex; align-items:center; justify-content:center; gap:4px; padding:0 8px; border-radius:8px; border:1px solid var(--border); background:var(--surface-2); color:var(--secondary); font-size:11px; font-weight:400; white-space:nowrap; }
        .cls-v4-pill b { color:var(--text); font-weight:500; }
        .cls-v4-pill.warn { color:var(--warning); background:rgba(var(--warning-rgb),0.10); border-color:rgba(var(--warning-rgb),0.20); }
        .cls-v4-tools { display:flex; gap:8px; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; touch-action:pan-x; padding:10px 16px; border-bottom:1px solid var(--border); background:var(--surface-alpha); backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px); }
        .cls-v4-tools::-webkit-scrollbar { display:none; }
        #classroom-exam-visibility-toggle { min-height:44px; }
        #classroom-exam-visibility-toggle[aria-expanded="true"] { border-color:var(--text); }
        .classroom-exam-visibility:not(:empty) { margin:6px 16px 10px; }
        .classroom-exam-visibility[hidden] { display:none; }
        .classroom-exam-visibility p { margin:8px 0; }
        .classroom-exam-visibility .ap-teacher-exam-title {
            display:inline-flex; flex-direction:column; align-items:flex-start; padding-block:6px;
        }
        .classroom-exam-time { color:var(--secondary); font-size:12px; font-weight:400; }
        .classroom-all-exams { min-height:44px; margin-top:4px; }
        .cls-v4-tools .btn,
        .cls-v4-tools .apms-button,
        .cls-v4-tools button {
            width:auto !important;
            flex:0 0 auto !important;
            align-self:center;
        }
        .cls-v4-tool { flex:0 0 auto; min-height:36px; padding:0 13px; border-radius:999px; border:1px solid var(--border); background:var(--surface); color:var(--text); font-size:12px; font-weight:500; box-shadow:0 1px 2px rgba(0,0,0,0.03); }
        .cls-v4-tool.primary, .cls-v4-tool.blue { background:var(--primary-soft); border-color:rgba(var(--primary-rgb),0.18); color:var(--primary); }
        .cls-v4-tool.orange { background:rgba(var(--warning-rgb),0.12); border-color:rgba(var(--warning-rgb),0.22); color:var(--warning); }
        .cls-v4-tool.purple, .cls-v4-tool.highlight { background:rgba(124,58,237,0.07); border-color:rgba(124,58,237,0.16); color:#7c3aed; }
        .cls-v4-tool.red { background:rgba(var(--error-rgb),0.10); border-color:rgba(var(--error-rgb),0.20); color:var(--error); }
        .cls-v4-tool.green { background:rgba(var(--success-rgb),0.10); border-color:rgba(var(--success-rgb),0.18); color:var(--success); }
        .cls-v4-date-input { flex:0 0 auto; width:138px; min-height:36px; height:36px; padding:0 10px; border-radius:999px; border:1px solid var(--border); background:var(--surface-2); color:var(--text); font-size:12px; font-weight:500; font-family:inherit; box-shadow:none; }
        .cls-v4-date-input::-webkit-calendar-picker-indicator { opacity:0.75; cursor:pointer; }
        .cls-v4-date-reset { flex:0 0 auto; min-height:36px; height:36px; padding:0 12px; border-radius:999px; border:1px solid rgba(var(--primary-rgb),0.18); background:var(--primary-soft); color:var(--primary); font-size:12px; font-weight:500; box-shadow:none; }
        .cls-v4-section { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:16px 16px 8px; }
        .cls-v4-section h3 { margin:0; font-size:14px; font-weight:500; color:var(--text); letter-spacing:-0.35px; }
        .cls-v4-section span { font-size:11px; font-weight:400; color:var(--secondary); }
        .cls-v4-board { border-top:1px solid var(--border); border-bottom:1px solid var(--border); background:var(--surface); box-shadow:var(--shadow-sm); }
        .cls-v4-board-head { display:grid; grid-template-columns:minmax(68px,1fr) 42px 42px 42px 42px 42px; align-items:center; gap:6px; min-height:30px; padding:4px 12px; border-bottom:1px solid var(--border); background:var(--surface-2); color:var(--secondary); font-size:10px; font-weight:500; text-align:center; }
        .cls-v4-board-head .name-spacer { text-align:left; }
        .cls-v4-row { display:grid; grid-template-columns:minmax(68px,1fr) 42px 42px 42px 42px 42px; align-items:center; gap:6px; min-height:46px; padding:5px 12px; border-bottom:1px solid var(--border); background:var(--surface); }
        .cls-v4-row:last-child { border-bottom:none; }
        .cls-v4-row:hover { background:rgba(var(--primary-rgb),0.035); }
        .cls-v4-row:active { background:var(--surface-2); }
        .cls-v4-name-col { min-width:0; display:flex; align-items:center; cursor:pointer; overflow:hidden; }
        .cls-v4-student { max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:14px; font-weight:500; color:var(--text); line-height:1.2; }
        .cls-v4-meta-mobile { display:none; }
        .cls-v4-badges { display:contents; }
        .cls-v4-status { width:42px; min-width:42px; height:36px; min-height:36px; padding:0; border-radius:12px; font-size:13px; font-weight:500; display:flex; align-items:center; justify-content:center; margin:0; box-shadow:none; }
        .cls-v4-status.hw { width:42px; min-width:42px; }
        .cls-v4-status.tag { background:transparent; color:var(--secondary); border:1px solid var(--border); font-size:14px; }
        .cls-v4-status.tag.on { background:var(--primary-soft); color:var(--primary); border-color:rgba(var(--primary-rgb),0.20); }
        .cls-v4-status.consult.on { background:rgba(124,58,237,0.10); color:#7c3aed; border-color:rgba(124,58,237,0.18); }
        .cls-v4-actions { display:none; }
        .cls-v4-pad-btns { display:none; gap:6px; }
        .cls-v4-pad-btn { height:32px; min-height:32px; padding:0 10px; border-radius:8px; border:1px solid var(--border); background:var(--surface-2); color:var(--text-soft); font-size:11px; font-weight:500; }
        .cls-v4-more { display:none; }
        .cls-v4-empty { padding:34px 12px; text-align:center; color:var(--secondary); font-size:13px; font-weight:400; }
        .cls-v4-legacy-table { padding:8px 0; border-radius:18px; border:1px solid var(--border); background:var(--surface); box-shadow:none; }
        .cls-v4-ledger-mode-active { background:var(--primary) !important; color:#fff !important; }
        @media (min-width:800px) {
            .cls-v4-wrap { max-width:1080px; padding-bottom:32px; }
            .cls-v4-top { border-left:1px solid var(--border); border-right:1px solid var(--border); border-radius:0 0 18px 18px; }
            .cls-v4-board { margin:0 16px; border:1px solid var(--border); border-radius:18px; overflow:hidden; }
            .cls-v4-tools { padding-left:16px; padding-right:16px; }
            .cls-v4-board-head { grid-template-columns:minmax(120px,1fr) 54px 54px 54px 54px 54px; padding-left:18px; padding-right:18px; gap:8px; }
            .cls-v4-row { grid-template-columns:minmax(120px,1fr) 54px 54px 54px 54px 54px; min-height:50px; padding:7px 18px; gap:8px; }
            .cls-v4-name-col { max-width:none; }
            .cls-v4-badges { display:contents; }
            .cls-v4-status { width:54px; min-width:54px; height:38px; }
            .cls-v4-status.hw { width:54px; min-width:54px; }
            .cls-v4-pad-btns { display:none; }
            .cls-v4-more { display:none; }
        }
        @media (max-width:380px) {
            .cls-v4-board-head { grid-template-columns:minmax(58px,1fr) 39px 39px 39px 39px 39px; padding-left:10px; padding-right:10px; gap:5px; }
            .cls-v4-row { grid-template-columns:minmax(58px,1fr) 39px 39px 39px 39px 39px; padding-left:10px; padding-right:10px; gap:5px; }
            .cls-v4-name-col { min-width:0; max-width:none; }
            .cls-v4-status { width:39px; min-width:39px; padding:0; font-size:14px; }
            .cls-v4-status.hw { width:39px; min-width:39px; }
            .cls-v4-more { width:32px; }
        }
    `;
    document.head.appendChild(style);
}

function formatClassScheduleDays(daysStr) {
    if (!daysStr) return '매일';
    const map = ['일','월','화','수','목','금','토'];
    return daysStr.split(',').map(d => map[parseInt(d)]).join('');
}

function isClassroomHoliday(dateStr) {
    return isApmsAcademyDayOff(dateStr);
}

function isClassScheduledOnDate(clsId, dateStr, rosterDays) {
    if (isClassroomHoliday(dateStr)) return false;
    const days = rosterDays || state.db.classes.find(cls => String(cls.id) === String(clsId))?.schedule_days;
    if (!days) return true;
    const dayIdx = String(new Date(dateStr + 'T00:00:00').getDay());
    return String(days).split(',').some(day => day.trim() === dayIdx);
}

// ── 출석 상태 헬퍼 ──────────────────────────────────────────────
// 정규 수업 여부와 확인 전 상태를 분리해 초등부만 명시적 입력을 받는다.
const EXPLICIT_CLASS_DAY = 'explicit';
function classroomIsElementary(cid) {
    return /^초[1-6]/.test(state.db.classes?.find(c => String(c.id) === String(cid))?.grade || '');
}

function elementaryHasStarted(student, cid, date) {
    if (!date || !/^초[1-6]/.test(student?.grade || '')) return true;
    const link = (state.db.class_students || []).find(m => String(m.student_id) === String(student.id) &&
        (!cid || String(m.class_id) === String(cid)));
    const start = link?.start_date || student.onboarding_started_at;
    return !start || String(start).slice(0,10) <= date;
}

function getAttendanceDisplayStatus(status, isClassDay = true) {
    const safe = String(status || '').trim();
    if (safe && safe !== '미기록') return safe;
    if (isClassDay === EXPLICIT_CLASS_DAY) return '미기록';
    return isClassDay ? '등원' : '수업 없음';
}

function getNextAttendanceStatus(status, isClassDay = true) {
    const cur = getAttendanceDisplayStatus(status, isClassDay);
    if (cur === '등원') return '결석';
    if (cur === '결석') return '수업 없음';
    return '등원'; 
}

function getAttendanceStatusLabel(status, isClassDay = true) {
    const cur = getAttendanceDisplayStatus(status, isClassDay);
    if (cur === '미기록') return '미기록';
    if (cur === '등원') return '○ 등원';
    if (cur === '결석') return '× 결석';
    if (cur === '지각') return '△ 지각';
    if (cur === '보강') return '＋ 보강';
    if (cur === '상담') return '★ 상담';
    if (cur === '수업 없음') return '-'; 
    return '○ 등원';
}

function getAttendanceStatusStyle(status, isClassDay = true) {
    const cur = getAttendanceDisplayStatus(status, isClassDay);
    if (cur === '등원') {
        return 'background: rgba(var(--success-rgb),0.10); color: var(--success); border: 1px solid rgba(0,208,132,0.15);';
    }
    if (cur === '결석') {
        return 'background: rgba(var(--error-rgb),0.10); color: var(--error); font-weight:500; border: 1px solid rgba(var(--error-rgb),0.18);';
    }
    if (cur === '지각') {
        return 'background: rgba(var(--warning-rgb),0.12); color: var(--warning); font-weight:500; border: 1px solid rgba(var(--warning-rgb),0.20);';
    }
    if (cur === '보강') {
        return 'background: var(--primary-soft); color: var(--primary); font-weight:500; border: 1px solid rgba(var(--primary-rgb),0.16);';
    }
    if (cur === '상담') {
        return 'background: rgba(124,58,237,0.10); color: #7c3aed; font-weight:500; border: 1px solid rgba(124,58,237,0.18);';
    }
    if (cur === '수업 없음') {
        return 'background: transparent; color: var(--border); font-weight:500; border: 1px dashed var(--border); box-shadow: none;'; 
    }
    return 'background: var(--surface-2); color: var(--secondary); border: 1px solid var(--border);';
}

// ── 숙제 상태 헬퍼 ──────────────────────────────────────────────
function getHomeworkDisplayStatus(status, isClassDay = true) {
    const safe = String(status || '').trim();
    if (safe && safe !== '미기록') return safe;
    if (isClassDay === EXPLICIT_CLASS_DAY) return '미기록';
    return isClassDay ? '완료' : '공란';
}

function getNextHomeworkStatus(status, isClassDay = true) {
    const cur = getHomeworkDisplayStatus(status, isClassDay);
    if (cur === '완료') return '미완료';
    if (cur === '미완료') return '공란';
    return '완료';
}

function getHomeworkStatusLabel(status, isClassDay = true) {
    const cur = getHomeworkDisplayStatus(status, isClassDay);
    if (cur === '미기록') return '미기록';
    if (cur === '완료') return '완료';
    if (cur === '미완료') return '미완료';
    if (cur === '공란') return '-'; 
    return '완료';
}

function getHomeworkStatusStyle(status, isClassDay = true) {
    const cur = getHomeworkDisplayStatus(status, isClassDay);
    if (cur === '완료') {
        return 'background: var(--primary-soft); color: var(--primary); border: 1px solid rgba(var(--primary-rgb),0.16);';
    }
    if (cur === '미완료') {
        return 'background: rgba(var(--warning-rgb),0.12); color: var(--warning); font-weight:500; border: 1px solid rgba(255,165,2,0.15);';
    }
    if (cur === '공란') {
        return 'background: transparent; color: var(--border); font-weight:500; border: 1px dashed var(--border); box-shadow: none;'; 
    }
    return 'background: var(--surface-2); color: var(--secondary); border: 1px solid var(--border);';
}


function getV4CompactAttendanceLabel(status, isClassDay = true) {
    const cur = getAttendanceDisplayStatus(status, isClassDay);
    if (cur === '미기록') return '미기록';
    if (cur === '등원' || cur === '지각' || cur === '보강' || cur === '상담') return '○';
    if (cur === '결석') return '×';
    return '';
}

function getV4CompactHomeworkLabel(status, isClassDay = true) {
    const cur = getHomeworkDisplayStatus(status, isClassDay);
    if (cur === '미기록') return '미기록';
    if (cur === '완료') return '○';
    if (cur === '미완료') return '×';
    return '';
}

function getV4BadgeStyle(type, status, isClassDay = true) {
    const safeType = String(type || '').trim();
    const cur = safeType === 'att'
        ? getAttendanceDisplayStatus(status, isClassDay)
        : safeType === 'hw'
            ? getHomeworkDisplayStatus(status, isClassDay)
            : String(status || '').trim();

    if (safeType === 'att') {
        if (cur === '등원' || cur === '지각' || cur === '보강' || cur === '상담') {
            return 'background:rgba(0,184,148,0.10); color:#008F72; border:1px solid transparent;';
        }
        if (cur === '결석') return 'background:rgba(232,65,79,0.10); color:#D92D3A; border:1px solid transparent;';
        return 'background:transparent; color:var(--secondary); border:1px solid var(--border);';
    }

    if (safeType === 'hw') {
        if (cur === '완료') return 'background:rgba(0,184,148,0.10); color:#008F72; border:1px solid transparent;';
        if (cur === '미완료') return 'background:rgba(232,65,79,0.10); color:#D92D3A; border:1px solid transparent;';
        return 'background:transparent; color:var(--secondary); border:1px solid var(--border);';
    }

    return 'background:transparent; color:var(--secondary); border:1px solid var(--border);';
}

function normalizeAttendanceTags(tags) {
    if (Array.isArray(tags)) return tags.map(v => String(v).trim()).filter(Boolean);
    return String(tags || '').split(',').map(v => v.trim()).filter(Boolean);
}

function stringifyAttendanceTags(tags) {
    return Array.from(new Set(normalizeAttendanceTags(tags))).join(',');
}

function getAttendanceMetaForStudentDate(studentId, date) {
    const sid = String(studentId);
    const d = String(date || '');
    const rec = typeof apmsGetAttendanceRecordForStudentDate === 'function'
        ? apmsGetAttendanceRecordForStudentDate(sid, d)
        : (state.db.attendance || []).find(a => String(a.student_id) === sid && String(a.date || '') === d);
    return {
        record: rec || null,
        tags: normalizeAttendanceTags(rec?.tags || ''),
        memo: String(rec?.memo || '')
    };
}

function hasAttendanceTag(studentId, date, tag) {
    return getAttendanceMetaForStudentDate(studentId, date).tags.includes(tag);
}

function renderAttendanceTagButton(studentId, date, tag) {
    const on = hasAttendanceTag(studentId, date, tag);
    const safeTag = apEscapeHtml(tag);
    return `<button class="btn cls-v4-status tag ${on ? 'on' : ''}" title="${safeTag}" onclick="toggleAttendanceTag('${studentId}', '${date}', '${safeTag}')">${on ? '○' : ''}</button>`;
}

// ── 보강 체크칩 시스템 ────────────────────────────────────────────────
var MAKEUP_TAG_DEFS = [
    { key: 'makeup:progress', label: '진도' },
    { key: 'makeup:homework', label: '숙제' },
    { key: 'makeup:absence', label: '결석' },
    { key: 'makeup:exam',    label: '시험' },
    { key: 'makeup:other',   label: '기타' },
];

function getActiveMakeupTags(studentId, date) {
    var tags = getAttendanceMetaForStudentDate(String(studentId), String(date)).tags;
    return MAKEUP_TAG_DEFS.filter(function(d) { return tags.includes(d.key); });
}

function hasAnyMakeupTag(studentId, date) {
    return getActiveMakeupTags(studentId, date).length > 0;
}

function renderMakeupExpandButton(studentId, date) {
    var sid = apEscapeHtml(String(studentId));
    var d   = apEscapeHtml(String(date));
    var on  = hasAnyMakeupTag(sid, d);
    return '<button id="makeup-btn-' + sid + '-' + d + '" class="btn cls-v4-status tag makeup-expand' + (on ? ' on' : '') + '" title="보강" aria-pressed="' + on + '" onclick="toggleMakeupPanel(\'' + sid + '\',\'' + d + '\')">' + (on ? '○' : '') + '</button>';
}

function toggleMakeupPanel(studentId, date) {
    var sid = String(studentId);
    var d   = String(date);
    var panelId = 'makeup-panel-' + sid + '-' + d;
    var existing = document.getElementById(panelId);
    if (existing) { existing.remove(); return; }
    var row = document.getElementById('class-row-' + sid);
    if (!row) return;
    var panel = document.createElement('div');
    panel.id = panelId;
    panel.className = 'makeup-chip-panel cls-fade-in';
    panel.innerHTML = renderMakeupChipPanelInner(sid, d);
    row.insertAdjacentElement('afterend', panel);
}

function renderMakeupChipPanelInner(studentId, date) {
    var sid  = apEscapeHtml(String(studentId));
    var d    = apEscapeHtml(String(date));
    var active = getActiveMakeupTags(studentId, date).map(function(t) { return t.key; });
    var chips = MAKEUP_TAG_DEFS.map(function(t) {
        var on  = active.includes(t.key);
        var key = apEscapeHtml(t.key);
        return '<button class="makeup-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" onclick="clickMakeupChip(\'' + sid + '\',\'' + d + '\',\'' + key + '\')">' + t.label + '</button>';
    }).join('');
    return '<div class="makeup-chip-list">' + chips + '</div>';
}

async function clickMakeupChip(studentId, date, key) {
    var sid     = String(studentId);
    var d       = normalizeClassroomDate(date) || getClassroomOperationDate();
    var safeKey = String(key || '');
    if (!sid || !d || !safeKey) return;
    if (!MAKEUP_TAG_DEFS.some(function(t) { return t.key === safeKey; })) return;

    var lockId = 'makeup-lock-' + sid + '-' + d + '-' + safeKey;
    if (window[lockId]) return;
    window[lockId] = true;

    var meta     = getAttendanceMetaForStudentDate(sid, d);
    var prevTags = stringifyAttendanceTags(meta.tags);
    var prevMemo = meta.memo;
    var nextTags = meta.tags.includes(safeKey)
        ? meta.tags.filter(function(v) { return v !== safeKey; })
        : meta.tags.concat(safeKey);
    var nextTagText = stringifyAttendanceTags(nextTags);

    // panel 존재 여부를 row 재렌더 전에 기억
    var panelWasOpen = !!document.getElementById('makeup-panel-' + sid + '-' + d);

    syncAttendanceMetaToState(sid, d, nextTags, prevMemo);
    renderAttendanceLedgerCellIfOpen(sid, d);
    if (state.ui.currentClassId) updateStudentRowDOM(sid, state.ui.currentClassId);
    refreshMakeupChipUi(sid, d, panelWasOpen);

    try {
        var r = await api.patch('attendance', { studentId: sid, date: d, tags: nextTagText });
        if (!r || !r.success) throw new Error('fail');
    } catch (e) {
        syncAttendanceMetaToState(sid, d, prevTags, prevMemo);
        renderAttendanceLedgerCellIfOpen(sid, d);
        if (state.ui.currentClassId) updateStudentRowDOM(sid, state.ui.currentClassId);
        refreshMakeupChipUi(sid, d, panelWasOpen);
        toast('저장 실패', 'warn');
    } finally {
        window[lockId] = false;
    }
}

function refreshMakeupChipUi(studentId, date, panelWasOpen) {
    var sid = String(studentId);
    var d   = String(date);
    // expand 버튼 상태 갱신
    var btn = document.getElementById('makeup-btn-' + sid + '-' + d);
    if (btn) {
        var on = hasAnyMakeupTag(sid, d);
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-pressed', String(on));
        btn.textContent = on ? '○' : '';
    }
    // 칩 패널 복구/갱신
    if (panelWasOpen) {
        var panel = document.getElementById('makeup-panel-' + sid + '-' + d);
        if (!panel) {
            var row = document.getElementById('class-row-' + sid);
            if (row) {
                panel = document.createElement('div');
                panel.id = 'makeup-panel-' + sid + '-' + d;
                panel.className = 'makeup-chip-panel';
                row.insertAdjacentElement('afterend', panel);
            }
        }
        if (panel) panel.innerHTML = renderMakeupChipPanelInner(sid, d);
    }
}

function hasConsultationForStudentDate(studentId, date) {
    if (typeof apmsHasConsultationForStudentDate === 'function') {
        return apmsHasConsultationForStudentDate(studentId, date);
    }
    const sid = String(studentId);
    const d = String(date || '').slice(0, 10);
    return (state.db.consultations || []).some(c =>
        String(c.student_id) === sid &&
        String(c.date || c.consultation_date || c.created_at || '').slice(0, 10) === d
    );
}

function renderClassroomConsultationButton(studentId, classId, date) {
    const on = hasConsultationForStudentDate(studentId, date);
    return `<button class="btn cls-v4-status tag consult ${on ? 'on' : ''}" title="상담" onclick="openClassroomConsultation('${studentId}', '${classId}', '${date}')">${on ? '○' : ''}</button>`;
}

function renderAttendanceLedgerCellIfOpen(studentId, date) {
    const sid = String(studentId);
    const d = String(date || '');
    const cell = document.getElementById(`att-cell-${sid}-${d}`);
    if (cell && typeof renderAttendanceCellContent === 'function') {
        cell.innerHTML = renderAttendanceCellContent(sid, d);
    }
}

function syncClassroomAttendanceStatusToState(studentId, date, status) {
    const sid = String(studentId);
    const d = String(date || '');
    if (!d) return null;

    if (!state.db.attendance) state.db.attendance = [];
    let rec = state.db.attendance.find(a => String(a.student_id) === sid && String(a.date || '') === d);
    if (!rec) {
        rec = { student_id: sid, date: d, status: status || '미기록', tags: '', memo: '' };
        state.db.attendance.push(rec);
    } else {
        rec.status = status;
    }
    rec.updated_at = new Date().toISOString();
    if (typeof apmsInvalidateDataIndexes === 'function') apmsInvalidateDataIndexes();

    const month = d.slice(0, 7);
    const cache = state.ui?.monthlyAttendanceCache?.[month];
    if (cache && Array.isArray(cache.attendance)) {
        let mRec = cache.attendance.find(a => String(a.student_id) === sid && String(a.date || '') === d);
        if (!mRec) {
            mRec = {
                student_id: sid,
                date: d,
                status: rec.status || '미기록',
                tags: rec.tags || '',
                memo: rec.memo || ''
            };
            cache.attendance.push(mRec);
        }
        mRec.status = rec.status;
        mRec.tags = rec.tags || mRec.tags || '';
        mRec.memo = rec.memo || mRec.memo || '';
        mRec.updated_at = rec.updated_at;
    }

    renderAttendanceLedgerCellIfOpen(sid, d);
    if (state.ui?.currentClassId) updateClassroomMonthlyStatusBoardDOM(state.ui.currentClassId, d);
    return rec;
}

function syncClassroomHomeworkStatusToState(studentId, date, status) {
    const sid = String(studentId);
    const d = String(date || '');
    if (!d) return null;

    if (!state.db.homework) state.db.homework = [];
    let rec = state.db.homework.find(h => String(h.student_id) === sid && String(h.date || '') === d);
    if (!rec) {
        rec = { student_id: sid, date: d, status: status || '미기록' };
        state.db.homework.push(rec);
    } else {
        rec.status = status;
    }
    rec.updated_at = new Date().toISOString();
    if (typeof apmsInvalidateDataIndexes === 'function') apmsInvalidateDataIndexes();

    const month = d.slice(0, 7);
    const cache = state.ui?.monthlyAttendanceCache?.[month];
    if (cache && Array.isArray(cache.homework)) {
        let mRec = cache.homework.find(h => String(h.student_id) === sid && String(h.date || '') === d);
        if (!mRec) {
            mRec = { student_id: sid, date: d, status: rec.status || '미기록' };
            cache.homework.push(mRec);
        }
        mRec.status = rec.status;
        mRec.updated_at = rec.updated_at;
    }

    renderAttendanceLedgerCellIfOpen(sid, d);
    if (state.ui?.currentClassId) updateClassroomMonthlyStatusBoardDOM(state.ui.currentClassId, d);
    return rec;
}

function openClassroomConsultation(studentId, classId, date) {
    const classReturn = { type: 'classDetail', classId: String(classId) };
    if (typeof setManagementReturnView === 'function') setManagementReturnView(classReturn);
    // A consultation opens the student detail as an intermediate step.
    // Pin its original class to avoid borrowing the last student's return context.
    if (!state.ui) state.ui = {};
    state.ui.currentStudentDetailReturnTo = classReturn;

    if (typeof openAddConsultationModal === 'function') {
        openAddConsultationModal(String(studentId));
        requestAnimationFrame(() => {
            const dateInput = document.getElementById('cns-date') || document.getElementById('consultation-date');
            if (dateInput) dateInput.value = String(date || '').slice(0, 10);
        });
        return;
    }

    if (typeof openStudentDetail === 'function') openStudentDetail(String(studentId), { mode: 'view', returnTo: { type: 'classDetail', classId: String(classId) } });
    else if (typeof renderStudentDetail === 'function') renderStudentDetail(String(studentId), { returnTo: { type: 'classDetail', classId: String(classId) } });
}

function syncAttendanceMetaToState(studentId, date, tags, memo) {
    const sid = String(studentId);
    const d = String(date || '');
    const tagText = stringifyAttendanceTags(tags);
    const memoText = memo === undefined ? undefined : String(memo || '');

    if (!state.db.attendance) state.db.attendance = [];
    let rec = state.db.attendance.find(a => String(a.student_id) === sid && String(a.date || '') === d);
    if (!rec) {
        rec = { student_id: sid, date: d, status: '미기록' };
        state.db.attendance.push(rec);
    }

    rec.tags = tagText;
    if (memoText !== undefined) rec.memo = memoText;
    rec.updated_at = new Date().toISOString();
    if (typeof apmsInvalidateDataIndexes === 'function') apmsInvalidateDataIndexes();

    const month = d.slice(0, 7);
    const cache = state.ui?.monthlyAttendanceCache?.[month];
    if (cache && Array.isArray(cache.attendance)) {
        let mRec = cache.attendance.find(a => String(a.student_id) === sid && String(a.date || '') === d);
        if (!mRec) {
            mRec = { student_id: sid, date: d, status: rec.status || '미기록' };
            cache.attendance.push(mRec);
        }
        mRec.status = rec.status || mRec.status || '미기록';
        mRec.tags = tagText;
        if (memoText !== undefined) mRec.memo = memoText;
        mRec.updated_at = rec.updated_at;
    }

    if (state.ui?.currentClassId) updateClassroomMonthlyStatusBoardDOM(state.ui.currentClassId, d);
    return rec;
}

async function toggleAttendanceTag(studentId, date, tag) {
    const sid = String(studentId);
    const d = normalizeClassroomDate(date) || getClassroomOperationDate();
    const meta = getAttendanceMetaForStudentDate(sid, d);
    const prevTags = stringifyAttendanceTags(meta.tags);
    const prevMemo = meta.memo;
    const nextTags = meta.tags.includes(tag)
        ? meta.tags.filter(v => v !== tag)
        : meta.tags.concat(tag);
    const nextTagText = stringifyAttendanceTags(nextTags);

    syncAttendanceMetaToState(sid, d, nextTags, prevMemo);
    renderAttendanceLedgerCellIfOpen(sid, d);
    if (state.ui.currentClassId) updateStudentRowDOM(sid, state.ui.currentClassId);

    try {
        const r = await api.patch('attendance', { studentId: sid, date: d, tags: nextTagText });
        if (!r?.success) throw new Error('fail');
    } catch (e) {
        syncAttendanceMetaToState(sid, d, prevTags, prevMemo);
        renderAttendanceLedgerCellIfOpen(sid, d);
        if (state.ui.currentClassId) updateStudentRowDOM(sid, state.ui.currentClassId);
        toast('저장 실패', 'warn');
    }
}

function rerenderClassPreserveScroll(classId) {
    const y = window.scrollY || window.pageYOffset || 0;
    renderClass(classId);
    requestAnimationFrame(() => window.scrollTo(0, y));
}

function getClassroomOperationDate() {
    if (typeof getOperationDate === 'function') return getOperationDate();
    if (typeof getBaseDate === 'function') return getBaseDate();
    return new Date().toLocaleDateString('sv-SE');
}

function getClassroomTodayDate() {
    return typeof getTodayStr === 'function' ? getTodayStr() : new Date().toLocaleDateString('sv-SE');
}

function normalizeClassroomDate(value) {
    if (typeof normalizeDateStr === 'function') return normalizeDateStr(value);
    const s = String(value || '').trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
}

function getClassroomStatusLookbackRange(today) {
    const to = normalizeClassroomDate(today) || getClassroomOperationDate();
    const [year, month, day] = to.split('-').map(Number);
    const prevMonthLastDay = new Date(year, month - 1, 0).getDate();
    const fromDate = new Date(year, month - 2, Math.min(day, prevMonthLastDay));
    const from = fromDate.toLocaleDateString('sv-SE');
    return { from, to };
}

function isClassroomDateInRange(date, range) {
    const safeDate = normalizeClassroomDate(date);
    if (!safeDate) return false;
    return safeDate >= range.from && safeDate <= range.to;
}

function mergeClassroomDateRecords(date, attendanceRows = [], homeworkRows = []) {
    const d = normalizeClassroomDate(date);
    if (!d) return;

    if (!state.db.attendance) state.db.attendance = [];
    if (!state.db.homework) state.db.homework = [];

    const mergeRows = function(target, rows) {
        if (!Array.isArray(rows)) return;
        rows.forEach(row => {
            if (!row || String(row.date || '') !== d) return;
            const sid = String(row.student_id || row.studentId || '');
            if (!sid) return;
            const idx = target.findIndex(item => String(item.student_id) === sid && String(item.date || '') === d);
            if (idx > -1) target[idx] = { ...target[idx], ...row, student_id: sid, date: d };
            else target.push({ ...row, student_id: sid, date: d });
        });
    };

    mergeRows(state.db.attendance, attendanceRows);
    mergeRows(state.db.homework, homeworkRows);
    if (typeof apmsInvalidateDataIndexes === 'function') apmsInvalidateDataIndexes();
}

async function loadClassroomOperationDateData(date, force = false) {
    const d = normalizeClassroomDate(date);
    if (!d) return false;
    if (!state.ui) state.ui = {};
    if (!state.ui.classOperationDateCache) state.ui.classOperationDateCache = {};
    if (!force && state.ui.classOperationDateCache[d]) return true;

    try {
        const data = await api.get(`attendance-history?date=${encodeURIComponent(d)}`);
        const attendanceRows = Array.isArray(data.attendance) ? data.attendance : [];
        const homeworkRows = Array.isArray(data.homework) ? data.homework : [];
        mergeClassroomDateRecords(d, attendanceRows, homeworkRows);
        state.ui.classOperationDateCache[d] = true;
        return true;
    } catch (e) {
        console.warn('[loadClassroomOperationDateData] failed:', e);
        return false;
    }
}

async function changeClassOperationDate(cid, dateStr) {
    const safeDate = normalizeClassroomDate(dateStr);
    if (!safeDate) {
        toast('날짜를 선택하세요.', 'warn');
        return;
    }

    if (typeof setBaseDate === 'function') setBaseDate(safeDate);
    else {
        if (!state.ui) state.ui = {};
        state.ui.baseDate = safeDate;
    }

    await loadClassroomOperationDateData(safeDate, true);
    // A delayed date fetch must not bring back a class the teacher has left.
    if (String(state.ui?.currentClassId || '') !== String(cid)) return;
    renderClass(cid);
}

// [Phase 4/5] 요약 계산
function computeClassTodaySummary(classId, dateStr = '') {
    const today = normalizeClassroomDate(dateStr) || getClassroomOperationDate();
    const todayExam = typeof getTodayExamConfig === 'function' ? getTodayExamConfig() : null;
    const active = getClassroomActiveStudents(classId, today);
    const total = active.length;

    const { todayAttMap, todayHwMap } = buildClassroomTodayMaps(active, today);
    const hasActiveAttendance = active.some(s => todayAttMap[String(s.id)] === '등원');
    const isRegularClassDay = isClassScheduledOnDate(classId, today);
    const isScheduled = hasActiveAttendance || isRegularClassDay;
    const useScheduledDefaults = classroomIsElementary(classId)
        ? (isRegularClassDay ? EXPLICIT_CLASS_DAY : false)
        : isScheduled && (isRegularClassDay || !isClassroomHoliday(today));

    if (!total) return { att: 0, hw: 0, test: 0, total: 0, isScheduled, useScheduledDefaults };

    let attCount = 0; let hwCount = 0;
    active.forEach(s => {
        const sid = String(s.id);
        const attStatus = getAttendanceDisplayStatus(todayAttMap[sid], useScheduledDefaults);
        if (attStatus === '등원' || (useScheduledDefaults === EXPLICIT_CLASS_DAY && (
            ['지각','보강','상담'].includes(attStatus) || (attStatus !== '결석' && String(state.db.attendance.find(a => String(a.student_id) === sid && a.date === today)?.tags || '').includes('지각'))
        ))) attCount++;
        const hwStatus = getHomeworkDisplayStatus(todayHwMap[sid], useScheduledDefaults);
        if (hwStatus === '완료') hwCount++;
    });

    let test = 0;
    if (todayExam) {
        const testedIds = new Set();
        active.forEach(s => {
            const sid = String(s.id);
            const rows = typeof apmsGetExamSessionsForStudentDateTitle === 'function'
                ? apmsGetExamSessionsForStudentDateTitle(sid, today, todayExam.title)
                : (state.db.exam_sessions || []).filter(es =>
                    String(es.student_id) === sid &&
                    es.exam_date === today &&
                    es.exam_title === todayExam.title
                );
            if (rows.length) testedIds.add(sid);
        });
        test = testedIds.size;
    }
    return { att: attCount, hw: hwCount, test, total, isScheduled, useScheduledDefaults };
}

function getHomeworkPhotoQrSrc(url) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(url)}`;
}

function getHomeworkPhotoBaseUrl() {
    const origin = window.location.origin;
    let path = window.location.pathname || '/';
    path = path.replace(/\/index\.html$/, '/');
    if (!path.endsWith('/')) path = path.substring(0, path.lastIndexOf('/') + 1);
    return origin + path + 'homework/';
}

function buildHomeworkPhotoStudentUrl(assignmentId, studentId, fallbackUrl = '') {
    if (!assignmentId || !studentId) return fallbackUrl || '';
    const params = new URLSearchParams();
    params.set('assignment_id', assignmentId);
    params.set('student_id', studentId);
    return `${getHomeworkPhotoBaseUrl()}?${params.toString()}`;
}

async function copyHomeworkPhotoText(text, successMessage = '복사되었습니다.') {
    try {
        await navigator.clipboard.writeText(String(text || ''));
        toast(successMessage, 'info');
    } catch (e) {
        toast('복사에 실패했습니다.', 'warn');
    }
}

function formatHomeworkPhotoFileSize(value) {
    const size = Number(value || 0);
    if (!Number.isFinite(size) || size <= 0) return '-';
    if (size < 1024) return `${size}B`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)}KB`;
    return `${(size / (1024 * 1024)).toFixed(1)}MB`;
}

function isHomeworkPhotoImage(file = {}) {
    return ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/heic', 'image/heif']
        .includes(String(file.file_type || '').trim().toLowerCase());
}

async function openHomeworkPhotoSubmissionFilesModal(submissionId) {
    if (!submissionId) return toast('제출 정보를 찾을 수 없습니다.', 'warn');
    const auth = getAuthHeader();
    showModal('숙제 사진', `<div id="hw-photo-files" style="padding:28px 12px; color:var(--secondary); font-size:13px;">불러오는 중...</div>`);
    const root = document.getElementById('hw-photo-files');
    if (!root) return;
    const isCurrent = () => root.isConnected && auth.Authorization === getAuthHeader().Authorization;
    try {
        const data = await api.get(`homework-photo/files?submission_id=${encodeURIComponent(submissionId)}`);
        if (!isCurrent()) return;
        if (!data?.success) throw new Error(data?.message || data?.error || '숙제 사진 조회 실패');
        const files = Array.isArray(data.files) ? data.files : [];
        const submission = data.submission || {};
        root.innerHTML = `
            <div style="display:flex; flex-direction:column; gap:12px;">
                <div style="background:var(--surface-2); border-radius:14px; padding:12px; text-align:left;">
                    <div style="font-size:15px; color:var(--text);">${apEscapeHtml(submission.student_name || '학생')}</div>
                    <div style="font-size:12px; color:var(--secondary); margin-top:4px;">${apEscapeHtml(submission.title || '숙제')} · ${submission.submitted_at ? `제출 ${apEscapeHtml(submission.submitted_at)}` : '제출 시각 없음'}</div>
                </div>
                ${files.length ? files.map((file, index) => `
                    <div style="border:1px solid var(--border); border-radius:14px; padding:12px; background:var(--surface);">
                        <div data-hw-preview="${index}" aria-live="polite">사진을 불러오는 중...</div>
                        <div style="display:flex; justify-content:space-between; gap:10px; align-items:center; margin-top:10px;">
                            <div style="min-width:0;">
                                <div style="font-size:13px; overflow-wrap:anywhere;">${apEscapeHtml(file.file_name || `파일 ${index + 1}`)}</div>
                                <div style="font-size:11px; color:var(--secondary); margin-top:4px;">${apEscapeHtml(file.file_type || '타입 미기록')} · ${apEscapeHtml(formatHomeworkPhotoFileSize(file.file_size))}</div>
                            </div>
                            <a data-hw-open="${index}" class="btn apms-button apms-button--quiet" target="_blank" rel="noopener" hidden>열기</a>
                        </div>
                    </div>`).join('') : '<p>등록된 사진 파일이 없습니다.</p>'}
            </div>`;
        if (!files.length) return;

        const controller = new AbortController();
        const objectUrls = [];
        const observer = new MutationObserver(() => {
            if (isCurrent()) return;
            observer.disconnect();
            controller.abort();
            for (const url of objectUrls) URL.revokeObjectURL(url);
            if (root.isConnected) root.replaceChildren();
        });
        observer.observe(document.body, { childList: true, subtree: true });

        await Promise.all(files.map(async (file, index) => {
            const preview = root.querySelector(`[data-hw-preview="${index}"]`);
            const link = root.querySelector(`[data-hw-open="${index}"]`);
            const title = file.file_name || `숙제 사진 ${index + 1}`;
            try {
                if (!file.id) throw new Error('파일 식별자 없음');
                const response = await fetch(`${CONFIG.API_BASE}/homework-photo/file?file_id=${encodeURIComponent(file.id)}`, {
                    headers: auth, cache: 'no-store', signal: controller.signal
                });
                if (!response.ok) throw new Error('사진 조회 실패');
                const blob = await response.blob();
                if (!isCurrent()) return;
                const blobUrl = URL.createObjectURL(blob);
                objectUrls.push(blobUrl);
                link.href = blobUrl;
                link.hidden = false;
                if (!isHomeworkPhotoImage({ file_type: blob.type })) {
                    link.download = title;
                    preview.textContent = '이미지 미리보기를 지원하지 않는 파일';
                    return;
                }
                const button = document.createElement('button');
                button.type = 'button';
                button.style.cssText = 'display:block;width:100%;padding:0;border:0;background:transparent;cursor:pointer';
                button.onclick = () => openHomeworkPhotoImageViewer(blobUrl, title);
                const image = document.createElement('img');
                image.alt = title;
                image.style.cssText = 'width:100%;max-height:240px;object-fit:contain;border-radius:12px;background:var(--surface-2)';
                image.onerror = () => { preview.textContent = '사진 미리보기를 열 수 없습니다.'; };
                image.src = blobUrl;
                button.append(image);
                preview.replaceChildren(button);
            } catch {
                if (isCurrent()) preview.textContent = '사진을 불러오지 못했습니다.';
            }
        }));
    } catch {
        if (isCurrent()) root.textContent = '숙제 사진을 불러오지 못했습니다.';
    }
}

function openHomeworkPhotoImageViewer(url, title = '') {
    const root = document.getElementById('hw-photo-files');
    if (!root || !String(url).startsWith('blob:')) return;
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', title || '숙제 사진');
    dialog.style.cssText = 'max-width:95vw;max-height:94vh;padding:12px;border:1px solid var(--border);border-radius:16px;background:var(--surface);color:var(--text)';
    dialog.innerHTML = `
        <img src="${apEscapeHtml(url)}" alt="${apEscapeHtml(title || '숙제 사진')}" style="display:block;max-width:88vw;max-height:72vh;object-fit:contain;">
        <div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;">
            <a class="btn apms-button apms-button--quiet" href="${apEscapeHtml(url)}" target="_blank" rel="noopener">새 창에서 열기</a>
            <button type="button" class="btn apms-button apms-button--quiet" autofocus>닫기</button>
        </div>`;
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    dialog.addEventListener('keydown', event => {
        if (event.key === 'Escape') event.stopPropagation();
    });
    root.append(dialog);
    dialog.showModal();
}

function openHomeworkPhotoAssignmentModal(classId) {
    const cls = state.db.classes.find(c => String(c.id) === String(classId));
    const today = typeof getClassroomOperationDate === 'function' ? getClassroomOperationDate() : new Date().toLocaleDateString('sv-SE');
    showModal('숙제', `
        <div class="apms-modal apms-modal--form apms-unified-modal apms-unified-form">
            <div class="apms-unified-context"><div class="apms-unified-context__name">${apEscapeHtml(cls?.name || '반')}</div><div class="apms-unified-context__meta">숙제를 저장합니다.</div></div>
            <input id="hw-photo-title" class="cls-input apms-unified-control" placeholder="숙제 제목">
            <textarea id="hw-photo-desc" class="cls-input apms-unified-control" rows="4" placeholder="숙제 설명" style="resize:vertical;"></textarea>
            <div class="apms-unified-grid apms-unified-grid--date">
                <input id="hw-photo-date" type="date" class="cls-input apms-unified-control" value="${apEscapeHtml(today)}">
                <input id="hw-photo-time" type="time" class="cls-input apms-unified-control" value="23:00">
            </div>
            <div class="apms-unified-actions">
                <button class="btn apms-button apms-button--quiet apms-unified-quiet" onclick="openHomeworkPhotoAssignmentList('${classId}')">기존 숙제 보기</button>
                <button class="btn apms-button apms-button--primary btn-primary apms-unified-primary" onclick="handleCreateHomeworkPhotoAssignment('${classId}')">저장</button>
            </div>
        </div>
    `);
}

async function handleCreateHomeworkPhotoAssignment(classId) {
    const title = document.getElementById('hw-photo-title')?.value.trim() || '';
    const description = document.getElementById('hw-photo-desc')?.value.trim() || '';
    const dueDate = document.getElementById('hw-photo-date')?.value || '';
    const dueTime = document.getElementById('hw-photo-time')?.value || '';
    if (!title || !dueDate) return toast('숙제 제목과 마감일을 입력하세요.', 'warn');

    try {
        const res = api.createHomeworkPhotoAssignment
            ? await api.createHomeworkPhotoAssignment({ class_id: classId, title, description, due_date: dueDate, due_time: dueTime })
            : await api.post('homework-photo/assignments', { class_id: classId, title, description, due_date: dueDate, due_time: dueTime });
        if (!res?.success) return toast(res?.message || res?.error || '숙제 등록 실패', 'warn');
        toast('숙제가 등록되었습니다.', 'success');
        closeModal(true);
    } catch (e) {
        console.error('[handleCreateHomeworkPhotoAssignment] failed:', e);
        toast('숙제 등록 중 오류가 발생했습니다.', 'error');
    }
}

async function openHomeworkPhotoAssignmentList(classId) {
    showModal('숙제 목록', `<div id="hw-photo-assignment-list" style="padding:28px 12px; text-align:center; color:var(--secondary); font-size:13px; font-weight:500;">불러오는 중...</div>`);
    try {
        const data = api.getHomeworkPhotoAssignments
            ? await api.getHomeworkPhotoAssignments(classId)
            : await api.get(`homework-photo/assignments?class_id=${encodeURIComponent(classId)}`);
        const root = document.getElementById('hw-photo-assignment-list');
        if (!root) return;
        const list = Array.isArray(data.assignments) ? data.assignments : [];
        if (!data?.success || !list.length) {
            root.innerHTML = `<div style="padding:28px 12px; text-align:center; color:var(--secondary); font-size:13px; font-weight:500;">등록된 숙제가 없습니다.</div>`;
            return;
        }
        root.innerHTML = `<div style="display:flex; flex-direction:column; gap:10px;">${list.map(a => {
            const total = Number(a.total || 0);
            const submitted = Number(a.submitted || 0);
            return `
                <div style="border:1px solid var(--border); border-radius:14px; padding:13px; background:var(--surface);">
                    <div style="display:flex; justify-content:space-between; gap:10px; align-items:flex-start;">
                        <div style="min-width:0;">
                            <div style="font-size:14px; font-weight:500; color:var(--text); line-height:1.35;">${apEscapeHtml(a.title || '숙제')}</div>
                            <div style="font-size:12px; font-weight:500; color:var(--secondary); margin-top:4px;">마감 ${apEscapeHtml(a.due_date || '')}${a.due_time ? ` ${apEscapeHtml(a.due_time)}` : ''} · 제출 ${submitted}/${total}</div>
                        </div>
                        <div style="font-size:12px; font-weight:500; color:${a.status === 'closed' ? 'var(--secondary)' : 'var(--primary)'};">${a.status === 'closed' ? '마감' : '진행'}</div>
                    </div>
                    <div style="display:flex; flex-wrap:wrap; gap:8px; justify-content:flex-end; margin-top:12px;">
                        <button class="btn apms-button apms-button--quiet" style="width:auto; flex:0 0 auto; min-height:36px; padding:8px 12px; font-size:12px; font-weight:500; border-radius:12px; background:var(--surface-2); border:none;" onclick="openHomeworkPhotoOverviewModal('${a.id}')">현황</button>
                        <button class="btn apms-button apms-button--quiet" style="width:auto; flex:0 0 auto; min-height:36px; padding:8px 12px; font-size:12px; font-weight:500; border-radius:12px; background:rgba(232,65,79,0.08); border:none; color:var(--error);" onclick="deleteHomeworkPhotoAssignment('${a.id}', '${classId}')">삭제</button>
                    </div>
                </div>
            `;
        }).join('')}</div>`;
    } catch (e) {
        console.error('[openHomeworkPhotoAssignmentList] failed:', e);
        toast('숙제 목록 조회 중 오류가 발생했습니다.', 'error');
    }
}

async function loadHomeworkPhotoLinksModal(assignmentId) {
    showModal('학생별 링크', `<div style="padding:28px 12px; text-align:center; color:var(--secondary); font-size:13px; font-weight:500;">불러오는 중...</div>`);
    try {
        const data = api.getHomeworkPhotoStudentLinks
            ? await api.getHomeworkPhotoStudentLinks(assignmentId)
            : await api.get(`homework-photo/student-links?assignment_id=${encodeURIComponent(assignmentId)}`);
        if (!data?.success) return toast(data?.message || data?.error || '링크 조회 실패', 'warn');
        openHomeworkPhotoLinksModal(assignmentId, data.links || []);
    } catch (e) {
        console.error('[loadHomeworkPhotoLinksModal] failed:', e);
        toast('링크 조회 중 오류가 발생했습니다.', 'error');
    }
}

function openHomeworkPhotoLinksModal(assignmentId, links) {
    const list = Array.isArray(links) ? links : [];
    const normalized = list.map(x => ({
        ...x,
        url: buildHomeworkPhotoStudentUrl(assignmentId, x.student_id, x.url)
    }));
    const allText = normalized.map(x => `${x.name}: ${x.url}`).join('\n');
    showModal('학생별 링크', `
        <div style="display:flex; flex-direction:column; gap:12px;">
            <div style="display:flex; gap:8px;">
                <button class="btn apms-button apms-button--primary btn-primary" style="flex:1; min-height:42px; font-size:12px; font-weight:500;" onclick="openHomeworkPhotoOverviewModal('${assignmentId}')">제출 현황</button>
                <button class="btn apms-button apms-button--quiet" style="flex:1; min-height:42px; font-size:12px; font-weight:500; background:var(--surface-2); border:1px solid var(--border);" onclick="copyHomeworkPhotoText(document.getElementById('hw-photo-all-links')?.value || '', '전체 링크가 복사되었습니다.')">전체 복사</button>
            </div>
            <textarea id="hw-photo-all-links" style="position:absolute; left:-9999px; width:1px; height:1px;">${apEscapeHtml(allText)}</textarea>
            ${normalized.length ? normalized.map(item => {
                const safeUrl = apJsArg(item.url || '');
                return `
                    <div style="border:1px solid var(--border); border-radius:14px; padding:12px; background:var(--surface);">
                        <div style="display:flex; justify-content:space-between; gap:10px; align-items:center;">
                            <div style="min-width:0;">
                                <div style="font-size:14px; font-weight:500; color:var(--text);">${apEscapeHtml(item.name || '학생')}</div>
                                <div style="font-size:11px; font-weight:500; color:var(--secondary); word-break:break-all; margin-top:4px;">${apEscapeHtml(item.url || '')}</div>
                            </div>
                            <button class="btn apms-button apms-button--quiet" style="flex:0 0 auto; min-height:36px; width:auto; padding:8px 10px; font-size:11px; font-weight:500; border-radius:12px; background:var(--primary-soft); color:var(--primary); border:none;" onclick="copyHomeworkPhotoText(${safeUrl}, '링크가 복사되었습니다.')">복사</button>
                        </div>
                        <div style="margin-top:10px; text-align:center;">
                            <img src="${getHomeworkPhotoQrSrc(item.url || '')}" alt="QR" style="width:128px; height:128px; background:#fff; border:1px solid var(--border); border-radius:12px; padding:8px;">
                        </div>
                    </div>
                `;
            }).join('') : `<div style="padding:28px 12px; text-align:center; color:var(--secondary); font-size:13px; font-weight:500;">생성된 링크가 없습니다.</div>`}
        </div>
    `);
}

async function openHomeworkPhotoOverviewModal(assignmentId) {
    showModal('제출 현황', `<div id="hw-photo-overview" style="padding:28px 12px; text-align:center; color:var(--secondary); font-size:13px; font-weight:500;">불러오는 중...</div>`);
    try {
        const data = api.getHomeworkPhotoOverview
            ? await api.getHomeworkPhotoOverview(assignmentId)
            : await api.get(`homework-photo/overview?assignment_id=${encodeURIComponent(assignmentId)}`);
        const root = document.getElementById('hw-photo-overview');
        if (!root) return;
        if (!data?.success) {
            root.innerHTML = `<div style="padding:28px 12px; text-align:center; color:var(--error); font-size:13px; font-weight:500;">현황을 불러오지 못했습니다.</div>`;
            return toast(data?.message || data?.error || '현황 조회 실패', 'warn');
        }
        const rows = Array.isArray(data.students) ? data.students : [];
        const total = rows.length;
        const submitted = rows.filter(r => Number(r.is_submitted || 0) === 1).length;
        root.innerHTML = `
            <div style="display:flex; flex-direction:column; gap:12px;">
                <div style="background:var(--surface-2); border-radius:14px; padding:12px;">
                    <div style="font-size:15px; font-weight:500; color:var(--text);">${apEscapeHtml(data.assignment?.title || '숙제')}</div>
                    <div style="font-size:12px; font-weight:500; color:var(--secondary); margin-top:4px;">전체 ${total} · 제출 ${submitted} · 미제출 ${total - submitted}</div>
                </div>
                <div style="display:flex; gap:8px;">
                    <button class="btn apms-button apms-button--quiet" style="width:auto; flex:0 0 auto; min-height:38px; padding:8px 12px; font-size:12px; font-weight:500; color:var(--error); background:rgba(232,65,79,0.08); border:1px solid rgba(232,65,79,0.16);" onclick="closeHomeworkPhotoAssignment('${assignmentId}')">마감 처리</button>
                    <button class="btn apms-button apms-button--quiet" style="width:auto; flex:0 0 auto; min-height:38px; padding:8px 12px; font-size:12px; font-weight:500; color:var(--error); background:rgba(232,65,79,0.08); border:1px solid rgba(232,65,79,0.16);" onclick="deleteHomeworkPhotoAssignment('${assignmentId}', '${apEscapeHtml(data.assignment?.class_id || '')}')">삭제</button>
                </div>
                ${rows.map(r => {
                    const done = Number(r.is_submitted || 0) === 1;
                    const studentUrl = buildHomeworkPhotoStudentUrl(assignmentId, r.student_id, r.url);
                    const safeUrl = apJsArg(studentUrl || '');
                    const safeSubmissionId = apJsArg(r.submission_id || '');
                    const canViewFiles = done && Number(r.file_count || 0) > 0 && String(r.submission_id || '').trim();
                    return `
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; border:1px solid var(--border); border-radius:14px; padding:12px; background:var(--surface);">
                            <div style="min-width:0;">
                                <div style="font-size:14px; font-weight:500; color:var(--text);">${apEscapeHtml(r.name || '')}</div>
                                <div style="font-size:11px; font-weight:500; color:var(--secondary); margin-top:4px;">${done ? `제출 ${apEscapeHtml(r.submitted_at || '')}` : '미제출'} · 사진 ${Number(r.file_count || 0)}장</div>
                            </div>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <span style="font-size:13px; font-weight:500; color:${done ? 'var(--success)' : 'var(--error)'};">${done ? '완료' : '미제출'}</span>
                                ${canViewFiles ? `<button class="btn apms-button apms-button--quiet" style="width:auto; min-height:34px; padding:7px 9px; font-size:11px; font-weight:500; border-radius:9px; background:var(--surface-2); border:1px solid var(--border); color:var(--text);" onclick="openHomeworkPhotoSubmissionFilesModal(${safeSubmissionId})">사진</button>` : ''}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    } catch (e) {
        console.error('[openHomeworkPhotoOverviewModal] failed:', e);
        toast('제출 현황 조회 중 오류가 발생했습니다.', 'error');
    }
}

async function closeHomeworkPhotoAssignment(assignmentId) {
    if (!confirm('미제출 학생을 기존 숙제 칸에 미완료로 반영하고 마감할까요?')) return;
    try {
        const res = api.closeHomeworkPhotoAssignment
            ? await api.closeHomeworkPhotoAssignment(assignmentId)
            : await api.patch(`homework-photo/${encodeURIComponent(assignmentId)}/close`, {});
        if (!res?.success) return toast(res?.message || res?.error || '마감 처리 실패', 'warn');
        toast('마감 처리되었습니다.', 'success');
        if (typeof refreshDataOnly === 'function') await refreshDataOnly();
        openHomeworkPhotoOverviewModal(assignmentId);
    } catch (e) {
        console.error('[closeHomeworkPhotoAssignment] failed:', e);
        toast('마감 처리 중 오류가 발생했습니다.', 'error');
    }
}

async function deleteHomeworkPhotoAssignment(assignmentId, classId = '') {
    const safeClassId = String(classId || '').trim();
    if (!assignmentId) return toast('삭제할 숙제를 찾을 수 없습니다.', 'warn');
    if (!confirm('이 숙제를 삭제할까요? 학생 제출 링크와 목록에서 더 이상 보이지 않습니다.')) return;

    try {
        const res = api.deleteHomeworkPhotoAssignment
            ? await api.deleteHomeworkPhotoAssignment(assignmentId)
            : await api.delete('homework-photo', assignmentId);
        if (!res?.success) return toast(res?.message || res?.error || '숙제 삭제 실패', 'warn');
        toast('숙제가 삭제되었습니다.', 'success');
        if (typeof refreshDataOnly === 'function') await refreshDataOnly();
        if (safeClassId) openHomeworkPhotoAssignmentList(safeClassId);
        else closeModal(true);
    } catch (e) {
        console.error('[deleteHomeworkPhotoAssignment] failed:', e);
        toast('숙제 삭제 중 오류가 발생했습니다.', 'error');
    }
}

// [UI Standard Applied]: 학급 메인 화면
function getClassroomActiveStudents(cid, date = '') {
    const classId = String(cid || '');
    if (typeof apmsGetDataIndexes === 'function') {
        const idx = apmsGetDataIndexes();
        const maps = idx.classStudentRowsByClassId.get(classId) || [];
        return maps
            .map(row => idx.studentsById.get(String(row.student_id || '')))
            .filter(student => student && isActiveStudentStatus(student.status) && elementaryHasStarted(student,classId,date));
    }

    const mIds = state.db.class_students
        .filter(m => String(m.class_id) === classId)
        .map(m => String(m.student_id));
    const idSet = new Set(mIds);
    const orderMap = new Map(mIds.map((id, idx) => [String(id), idx]));
    return state.db.students
        .filter(s => idSet.has(String(s.id)) && isActiveStudentStatus(s.status) && elementaryHasStarted(s,classId,date))
        .sort((a, b) => (orderMap.get(String(a.id)) ?? 9999) - (orderMap.get(String(b.id)) ?? 9999));
}

const CLASS_PLANNER_DISCHARGED_VISIBLE_DAYS = 31;

function isClassPlannerDischargedStudent(student) {
    return isWithdrawnStudentStatus(student?.status);
}

function getClassPlannerStudentUpdatedDate(student) {
    const raw = String(student?.updated_at || student?.status_updated_at || '').trim();
    const dateText = raw.match(/^\d{4}-\d{2}-\d{2}/)?.[0] || '';
    return dateText ? parseClassPlannerDate(dateText) : null;
}

function isClassPlannerRecentlyDischargedForMonth(student, monthStart) {
    if (!isClassPlannerDischargedStudent(student)) return false;
    const dischargedAt = getClassPlannerStudentUpdatedDate(student);
    const monthFirst = parseClassPlannerDate(getClassPlannerMonthStart(monthStart));
    if (!dischargedAt || !monthFirst) return false;
    const monthLast = new Date(monthFirst.getFullYear(), monthFirst.getMonth() + 1, 0);
    const visibleUntil = new Date(
        dischargedAt.getFullYear(),
        dischargedAt.getMonth(),
        dischargedAt.getDate() + CLASS_PLANNER_DISCHARGED_VISIBLE_DAYS
    );
    return dischargedAt <= monthLast && monthFirst <= visibleUntil;
}

function getClassroomMonthlyPlannerStudents(cid, monthStart) {
    const classId = String(cid || '');
    let rows = [];
    if (typeof apmsGetDataIndexes === 'function') {
        const idx = apmsGetDataIndexes();
        rows = (idx.classStudentRowsByClassId.get(classId) || [])
            .map((row, order) => ({ order, student: idx.studentsById.get(String(row.student_id || '')) }))
            .filter(entry => {
                const student = entry.student;
                if (!student) return false;
                if (isActiveStudentStatus(student.status)) return true;
                return isClassPlannerRecentlyDischargedForMonth(student, monthStart);
            });
    } else {
        const mIds = state.db.class_students
            .filter(m => String(m.class_id) === classId)
            .map(m => String(m.student_id));
        const idSet = new Set(mIds);
        const orderMap = new Map(mIds.map((id, idx) => [String(id), idx]));
        rows = state.db.students
            .filter(student => {
                if (!idSet.has(String(student.id))) return false;
                if (isActiveStudentStatus(student.status)) return true;
                return isClassPlannerRecentlyDischargedForMonth(student, monthStart);
            })
            .map(student => ({ student, order: orderMap.get(String(student.id)) ?? 9999 }));
    }
    return rows
        .sort((a, b) => a.order - b.order)
        .map(entry => {
            const student = entry.student;
            return Object.assign({}, student, {
                isPlannerDischarged: isClassPlannerRecentlyDischargedForMonth(student, monthStart)
            });
        });
}

function buildClassroomTodayMaps(students, today) {
    const todayAttMap = {};
    const todayHwMap = {};

    (Array.isArray(students) ? students : []).forEach(student => {
        const sid = String(student && student.id || '');
        if (!sid) return;
        const att = typeof apmsGetAttendanceRecordForStudentDate === 'function'
            ? apmsGetAttendanceRecordForStudentDate(sid, today)
            : (state.db.attendance || []).find(a => String(a.student_id) === sid && String(a.date || '') === String(today || ''));
        const hw = typeof apmsGetHomeworkRecordForStudentDate === 'function'
            ? apmsGetHomeworkRecordForStudentDate(sid, today)
            : (state.db.homework || []).find(h => String(h.student_id) === sid && String(h.date || '') === String(today || ''));
        if (att) todayAttMap[sid] = att.status;
        if (hw) todayHwMap[sid] = hw.status;
    });

    return { todayAttMap, todayHwMap };
}

function getClassroomMonthLabel(month) {
    const safe = String(month || '').trim();
    if (!/^\d{4}-\d{2}$/.test(safe)) return '';
    const [year, monthNo] = safe.split('-').map(Number);
    return `${year}년 ${monthNo}월`;
}

function formatClassroomMonthDay(dateStr) {
    const safe = normalizeClassroomDate(dateStr);
    if (!safe) return '';
    return `${Number(safe.slice(5, 7))}/${Number(safe.slice(8, 10))}`;
}

function isClassroomMonthlyMakeupRecord(row) {
    const status = String(row?.status || '').trim();
    if (status === '보강') return true;
    return normalizeAttendanceTags(row?.tags).some(tag => tag === '보강' || String(tag || '').startsWith('makeup:'));
}

function isClassroomMonthlyHomeworkIssue(row) {
    return String(row?.status || '').trim() === '미완료';
}

function isClassroomMonthlyConsultationAttendanceRecord(row) {
    const status = String(row?.status || '').trim();
    if (status === '상담') return true;
    return normalizeAttendanceTags(row?.tags).includes('상담');
}

function getClassroomMonthlyRows(type, month) {
    const cache = state.ui?.monthlyAttendanceCache?.[month] || {};
    if (type === 'attendance') {
        return Array.isArray(cache.attendance) ? cache.attendance : (state.db.attendance || []);
    }
    if (type === 'homework') {
        return Array.isArray(cache.homework) ? cache.homework : (state.db.homework || []);
    }
    return [];
}

function addClassroomMonthlyIssue(groupMap, studentId, date) {
    const sid = String(studentId || '');
    const safeDate = normalizeClassroomDate(date);
    if (!sid || !safeDate) return;
    if (!groupMap.has(sid)) groupMap.set(sid, new Set());
    groupMap.get(sid).add(safeDate);
}

function buildClassroomMonthlyStatusBoardData(classId, students, today) {
    const month = (normalizeClassroomDate(today) || getClassroomOperationDate()).slice(0, 7);
    const classStudents = Array.isArray(students) ? students : getClassroomActiveStudents(classId);
    const studentIds = new Set(classStudents.map(student => String(student?.id || '')).filter(Boolean));
    const groups = {
        absent: new Map(),
        makeup: new Map(),
        homework: new Map(),
        consultation: new Map()
    };

    getClassroomMonthlyRows('attendance', month).forEach(row => {
        const sid = String(row?.student_id || '');
        const date = normalizeClassroomDate(row?.date);
        if (!studentIds.has(sid) || !date || date.slice(0, 7) !== month) return;
        if (String(row?.status || '').trim() === '결석') addClassroomMonthlyIssue(groups.absent, sid, date);
        if (isClassroomMonthlyMakeupRecord(row)) addClassroomMonthlyIssue(groups.makeup, sid, date);
        if (isClassroomMonthlyConsultationAttendanceRecord(row)) addClassroomMonthlyIssue(groups.consultation, sid, date);
    });

    getClassroomMonthlyRows('homework', month).forEach(row => {
        const sid = String(row?.student_id || '');
        const date = normalizeClassroomDate(row?.date);
        if (!studentIds.has(sid) || !date || date.slice(0, 7) !== month) return;
        if (isClassroomMonthlyHomeworkIssue(row)) addClassroomMonthlyIssue(groups.homework, sid, date);
    });

    (state.db.consultations || []).forEach(row => {
        const sid = String(row?.student_id || row?.studentId || '');
        const date = normalizeClassroomDate(String(row?.date || row?.consultation_date || row?.created_at || '').slice(0, 10));
        if (!studentIds.has(sid) || !date || date.slice(0, 7) !== month) return;
        addClassroomMonthlyIssue(groups.consultation, sid, date);
    });

    return { month, students: classStudents, groups };
}

function normalizeClassroomStatusArchiveFile(raw = '') {
    const value = String(raw || '').trim();
    if (!value) return '';
    if (value.startsWith('MIXED:')) return value;
    if (/^https?:\/\//i.test(value)) return value;
    let path = value.replace(/^archive\//, '').replace(/^\.\//, '').replace(/^\/+/, '');
    if (!path) return '';
    if (/^(exams|assets|data)\//.test(path)) return path;
    if (!path.endsWith('.js')) path += '.js';
    return `exams/${path}`;
}

function getClassroomStatusArchiveDisplayTitle(raw = '') {
    const value = String(raw || '').trim();
    if (!value) return '';
    const compact = value.replace(/^MIXED:/, '');
    const leaf = compact.split(/[\\/]/).pop() || compact;
    const name = leaf
        .replace(/\.js(?:\?.*)?$/i, '')
        .replace(/^exams\//, '')
        .replace(/^archive\//, '')
        .trim();
    // 보이는 제목은 한글 제목(공용 archive/exam-display-title.js)
    return globalThis.ExamDisplayTitle?.displayTitleOf?.(name) || name;
}

function getClassroomStatusExamDisplayTitle(row = {}) {
    const given = String(row.exam_title || row.title || '').trim();
    return (given && (globalThis.ExamDisplayTitle?.displayTitleOf?.(given) || given)) ||
        getClassroomStatusArchiveDisplayTitle(row.archiveFile || row.archive_file || '') ||
        '출제 시험';
}

function makeClassroomStatusExamKey(row = {}) {
    const date = String(row.exam_date || row.date || '').slice(0, 10);
    const archive = normalizeClassroomStatusArchiveFile(row.archive_file || '');
    if (archive) return `${date}||${archive}`;
    return `${date}||${String(row.exam_title || row.title || '')}`;
}

function isClassroomStatusQuestionCountCompatible(assignment, row) {
    const assignmentCount = Number(assignment?.question_count || 0);
    const rowCount = Number(row?.question_count || 0);
    return !assignmentCount || !rowCount || assignmentCount === rowCount;
}

function isClassroomStatusSessionForAssignment(session, assignment) {
    if (!session || !assignment) return false;
    const assignmentId = String(assignment.id || '');
    if (assignmentId && String(session.assignment_id || '') === assignmentId) return true;
    if (String(session.exam_date || '').slice(0, 10) !== String(assignment.exam_date || '').slice(0, 10)) return false;
    if (!isClassroomStatusQuestionCountCompatible(assignment, session)) return false;

    const assignmentArchive = normalizeClassroomStatusArchiveFile(assignment.archive_file || '');
    const sessionArchive = normalizeClassroomStatusArchiveFile(session.archive_file || '');
    if (assignmentArchive) return assignmentArchive === sessionArchive;
    return String(session.exam_title || '') === String(assignment.exam_title || '');
}

function buildClassroomAssignmentStatusRows(classId, students) {
    const classStudents = Array.isArray(students) ? students : getClassroomActiveStudents(classId);
    const studentIds = new Set(classStudents.map(student => String(student?.id || '')).filter(Boolean));
    const activeCount = classStudents.length || studentIds.size;
    const range = getClassroomStatusLookbackRange(getClassroomOperationDate());
    const assignments = (state.db.class_exam_assignments || [])
        .filter(row => String(row?.class_id || '') === String(classId || ''))
        .filter(row => isClassroomDateInRange(String(row?.exam_date || row?.date || '').slice(0, 10), range));
    if (!assignments.length) return [];

    const groups = new Map();
    assignments.forEach(assignment => {
        const key = makeClassroomStatusExamKey(assignment);
        if (!groups.has(key)) {
            groups.set(key, {
                key,
                title: assignment.exam_title || '',
                displayTitle: getClassroomStatusExamDisplayTitle(assignment),
                date: String(assignment.exam_date || '').slice(0, 10),
                archiveFile: assignment.archive_file || '',
                questionCount: Number(assignment.question_count || 0),
                assignments: [],
                sessions: []
            });
        }
        const group = groups.get(key);
        group.assignments.push(assignment);
        if (!group.title && assignment.exam_title) group.title = assignment.exam_title;
        if (!group.displayTitle) group.displayTitle = getClassroomStatusExamDisplayTitle(assignment);
        if (!group.date && assignment.exam_date) group.date = String(assignment.exam_date || '').slice(0, 10);
        if (!group.archiveFile && assignment.archive_file) group.archiveFile = assignment.archive_file;
        if (!group.questionCount && assignment.question_count) group.questionCount = Number(assignment.question_count || 0);
    });

    const assignmentList = Array.from(groups.values()).flatMap(group => group.assignments);
    (state.db.exam_sessions || []).forEach(session => {
        const sid = String(session?.student_id || '');
        if (!studentIds.has(sid)) return;
        const matched = assignmentList.find(assignment => isClassroomStatusSessionForAssignment(session, assignment));
        if (!matched) return;
        const group = groups.get(makeClassroomStatusExamKey(matched));
        if (!group) return;
        if (!group.sessions.some(row => String(row.id || '') === String(session.id || ''))) group.sessions.push(session);
    });

    const wrongs = state.db.wrong_answers || [];
    const exclusions = state.db.class_exam_assignment_exclusions || [];
    return Array.from(groups.values())
        .map(group => {
            const sessionIds = new Set(group.sessions.map(session => String(session.id || '')).filter(Boolean));
            const assignmentIds = new Set(group.assignments.map(assignment => String(assignment.id || '')).filter(Boolean));
            const excludedStudents = new Set(
                exclusions
                    .filter(row => assignmentIds.has(String(row?.assignment_id || '')))
                    .map(row => String(row?.student_id || ''))
                    .filter(id => id && studentIds.has(id))
            );
            return {
                ...group,
                submittedCount: group.sessions.length,
                similar: globalThis.ApSimilarExam?.isSimilarExamFile(group.archiveFile) === true,
                targetCount: Math.max(0, activeCount - excludedStudents.size),
                wrongCount: wrongs.filter(row => sessionIds.has(String(row?.session_id || ''))).length
            };
        })
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || String(b.title || '').localeCompare(String(a.title || ''), 'ko'));
}

function renderClassroomAssignmentStatusCategory(classId, students) {
    const rows = buildClassroomAssignmentStatusRows(classId, students);
    const body = rows.length
        ? rows.map(row => {
            const title = row.displayTitle || getClassroomStatusExamDisplayTitle(row);
            const examTitleForOpen = row.title || title;
            const date = row.date || '';
            const qCount = Number(row.questionCount || 0);
            const meta = [
                date,
                qCount ? `${qCount}문항` : '',
                row.similar ? `유사 · 자습용 · 응시 ${row.submittedCount}명` : `제출 ${row.submittedCount}/${row.targetCount}`,
                `오답 ${row.wrongCount}문항`
            ].filter(Boolean).join(' · ');
            return `
                <div class="ap-classroom-monthly-row ap-classroom-monthly-row--exam" role="button" tabindex="0" onclick="if(typeof openExamDetail==='function') openExamDetail('${apEscapeHtml(String(classId || ''))}', ${apJsArg(examTitleForOpen)}, '${apEscapeHtml(date)}', ${apJsArg(row.archiveFile || '')})">
                    <div class="ap-classroom-monthly-student">${apEscapeHtml(title)}</div>
                    <div class="ap-classroom-monthly-dates">${apEscapeHtml(meta)}</div>
                </div>
            `;
        }).join('')
        : '';

    return `
        <section class="ap-classroom-monthly-category is-exam" aria-label="출제">
            <div class="ap-classroom-monthly-category-head">
                <span>출제</span>
                <strong>${rows.length}건</strong>
            </div>
            ${body}
        </section>
    `;
}

function getClassroomWrongClinicStatusRows(classId) {
    const range = getClassroomStatusLookbackRange(getClassroomOperationDate());
    return (state.db.wrong_clinic_status || [])
        .filter(row => String(row?.class_id || '') === String(classId || ''))
        .filter(row => isClassroomDateInRange(String(row?.created_at || row?.set_created_at || '').slice(0, 10), range))
        .sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));
}

function scheduleClassroomWrongClinicStatusRefresh(classId) {
    const cid = String(classId || '').trim();
    if (!cid || typeof api === 'undefined' || typeof api.get !== 'function') return;
    if (!state.ui) state.ui = {};
    if (!state.ui.classroomWrongClinicStatus) state.ui.classroomWrongClinicStatus = {};
    const range = getClassroomStatusLookbackRange(getClassroomOperationDate());
    const cache = state.ui.classroomWrongClinicStatus[cid] || {};
    if (cache.loading) return;
    if (cache.loadedAt && cache.from === range.from && cache.to === range.to && Date.now() - cache.loadedAt < 60000) return;
    state.ui.classroomWrongClinicStatus[cid] = { ...cache, loading: true, from: range.from, to: range.to };
    setTimeout(async () => {
        try {
            const params = new URLSearchParams({ class_id: cid, from: range.from, to: range.to });
            const res = await api.get(`wrong-clinics/class-status?${params.toString()}`);
            const rows = (res?.clinics || []).map(row => ({ ...row, class_id: cid }));
            const keep = (state.db.wrong_clinic_status || []).filter(row => String(row?.class_id || '') !== cid);
            state.db.wrong_clinic_status = [...keep, ...rows];
            state.ui.classroomWrongClinicStatus[cid] = { loading: false, loadedAt: Date.now(), from: range.from, to: range.to };
            updateClassroomMonthlyStatusBoardDOM(cid);
        } catch (e) {
            console.warn('[classroom] wrong clinic status refresh failed:', e);
            state.ui.classroomWrongClinicStatus[cid] = { loading: false, loadedAt: Date.now(), from: range.from, to: range.to };
        }
    }, 0);
}

// 학생별 줄에는 문항 목록을 나열하지 않고 "학생이름 : 클리닉제목(N문항)" 형태로만 보여준다.
function renderClassroomClinicStudentPackets(row = {}) {
    const packets = Array.isArray(row.student_packets) ? row.student_packets : [];
    if (!packets.length) return '';
    const title = row.title || '오답 클리닉';
    return `
        <div class="ap-classroom-monthly-dates" style="margin-top:4px;padding-left:8px;display:grid;gap:2px;">
            ${packets.map(packet => {
                return `<div>${apEscapeHtml(packet.student_name || '학생')} : ${apEscapeHtml(title)}(${Number(packet.item_count || 0)}문항)</div>`;
            }).join('')}
        </div>
    `;
}

function renderClassroomWrongClinicStatusCategory(classId) {
    const rows = getClassroomWrongClinicStatusRows(classId);
    const loading = !!state.ui?.classroomWrongClinicStatus?.[String(classId || '')]?.loading;
    const body = rows.length
        ? rows.map(row => {
            const title = row.title || '오답 클리닉';
            const createdDate = String(row.created_at || '').slice(0, 10);
            const reviewWrongCount = Number(row.review_wrong_count || 0);
            const meta = [
                createdDate,
                `${Number(row.packet_count || 0)}명`,
                `제출 ${Number(row.submitted_count || 0)}/${Number(row.packet_count || 0)}`,
                `${Number(row.total_item_count || 0)}문항`,
                reviewWrongCount ? `재오답 ${reviewWrongCount}문항` : ''
            ].filter(Boolean).join(' · ');
            return `
                <div class="ap-classroom-monthly-row ap-classroom-monthly-row--exam" role="button" tabindex="0" onclick="if(typeof openClinicCenter==='function') openClinicCenter('${apEscapeHtml(String(classId || ''))}', {by:'set'})">
                    <div class="ap-classroom-monthly-student">${apEscapeHtml(title)}</div>
                    <div class="ap-classroom-monthly-dates">${apEscapeHtml(meta)}</div>
                    ${renderClassroomClinicStudentPackets(row)}
                </div>
            `;
        }).join('')
        : (loading ? '<div class="ap-classroom-monthly-dates">불러오는 중</div>' : '');

    return `
        <section class="ap-classroom-monthly-category is-clinic" aria-label="오답">
            <div class="ap-classroom-monthly-category-head">
                <span>오답</span>
                <strong>${rows.length}건</strong>
            </div>
            ${body}
        </section>
    `;
}

function renderClassroomMonthlyStatusCategory(title, rows, tone, classId) {
    const total = rows.reduce((sum, row) => sum + row.dates.length, 0);
    const toneClass = tone ? ` is-${apEscapeHtml(tone)}` : '';
    const detailClassId = String(classId || state.ui?.currentClassId || '');
    const body = rows.length
        ? rows.map(row => `
            <div class="ap-classroom-monthly-row">
                <div class="ap-classroom-monthly-student" style="cursor:pointer;" onclick="setManagementReturnView({ type: 'classDetail', classId: '${apEscapeHtml(detailClassId)}' }); openStudentDetail('${apEscapeHtml(String(row.sid || ''))}', { mode: 'view', returnTo: { type: 'classDetail', classId: '${apEscapeHtml(detailClassId)}' } })">${apEscapeHtml(row.name)}</div>
                <div class="ap-classroom-monthly-dates">${row.dates.map(formatClassroomMonthDay).filter(Boolean).join(' · ')}</div>
            </div>
        `).join('')
        : '';

    return `
        <section class="ap-classroom-monthly-category${toneClass}" aria-label="${apEscapeHtml(title)}">
            <div class="ap-classroom-monthly-category-head">
                <span>${apEscapeHtml(title)}</span>
                <strong>${total}건</strong>
            </div>
            ${body}
        </section>
    `;
}

function renderClassroomMonthlyStatusBoard(classId, students, today) {
    const data = buildClassroomMonthlyStatusBoardData(classId, students, today);
    scheduleClassroomWrongClinicStatusRefresh(classId);
    const nameMap = new Map(data.students.map((student, order) => [String(student.id), { name: student.name || '학생', order }]));
    const toRows = function(group) {
        return Array.from(group.entries())
            .map(([sid, dates]) => ({
                sid,
                name: nameMap.get(sid)?.name || '학생',
                order: nameMap.get(sid)?.order ?? 9999,
                dates: Array.from(dates).sort()
            }))
            .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, 'ko'));
    };

    const absentRows = toRows(data.groups.absent);
    const makeupRows = toRows(data.groups.makeup);
    const homeworkRows = toRows(data.groups.homework);
    const consultationRows = toRows(data.groups.consultation);

    return `
        <div class="ap-classroom-monthly-board apms-card ap-classroom-card" id="classroom-monthly-status-board">
            <div class="ap-classroom-monthly-list">
                ${renderClassroomAssignmentStatusCategory(classId, data.students)}
                ${renderClassroomWrongClinicStatusCategory(classId)}
                ${renderClassroomMonthlyStatusCategory('결석', absentRows, 'absent', classId)}
                ${renderClassroomMonthlyStatusCategory('보강', makeupRows, 'makeup', classId)}
                ${renderClassroomMonthlyStatusCategory('숙제', homeworkRows, 'homework', classId)}
                ${renderClassroomMonthlyStatusCategory('상담', consultationRows, 'consultation', classId)}
            </div>
        </div>
    `;
}

function updateClassroomMonthlyStatusBoardDOM(classId, today = '') {
    const root = document.getElementById('classroom-monthly-status-board');
    if (!root) return false;
    const cid = String(classId || state.ui?.currentClassId || '');
    if (!cid) return false;
    const renderDate = normalizeClassroomDate(today) || getClassroomOperationDate();
    root.outerHTML = renderClassroomMonthlyStatusBoard(cid, getClassroomActiveStudents(cid), renderDate);
    return true;
}

function mergeClassroomMonthlyStatusRows(month, attendanceRows = [], homeworkRows = []) {
    if (!/^\d{4}-\d{2}$/.test(String(month || ''))) return;
    if (!state.ui) state.ui = {};
    if (!state.ui.monthlyAttendanceCache) state.ui.monthlyAttendanceCache = {};
    const cache = state.ui.monthlyAttendanceCache[month] || { attendance: [], homework: [] };
    const mergeClassroomMonthlyRows = (target, rows) => {
        if (!Array.isArray(rows)) return target;
        rows.forEach(row => {
            const sid = String(row?.student_id || row?.studentId || '');
            const date = normalizeClassroomDate(row?.date);
            if (!sid || !date || date.slice(0, 7) !== month) return;
            const idx = target.findIndex(item => String(item.student_id) === sid && String(item.date || '') === date);
            const normalized = { ...row, student_id: sid, date };
            if (idx > -1) target[idx] = { ...target[idx], ...normalized };
            else target.push(normalized);
        });
        return target;
    };
    cache.attendance = mergeClassroomMonthlyRows(Array.isArray(cache.attendance) ? cache.attendance : [], attendanceRows);
    cache.homework = mergeClassroomMonthlyRows(Array.isArray(cache.homework) ? cache.homework : [], homeworkRows);
    state.ui.monthlyAttendanceCache[month] = cache;
}

async function ensureClassroomMonthlyStatusCache(classId, today, students) {
    const safeDate = normalizeClassroomDate(today) || getClassroomOperationDate();
    const month = safeDate.slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(month)) return false;
    if (!state.ui) state.ui = {};
    if (!state.ui.classroomMonthlyStatusCache) state.ui.classroomMonthlyStatusCache = {};
    if (state.ui.classroomMonthlyStatusCache[month]) return true;

    try {
        const initialDb = state.db;
        const data = await api.get(`attendance-month?month=${encodeURIComponent(month)}`);
        if (!data?.success) return false;
        const wasHoliday = isClassroomHoliday(safeDate);
        mergeClassroomMonthlyStatusRows(month, data?.attendance || [], data?.homework || []);
        const cached = state.ui.monthlyAttendanceCache[month];
        if (initialDb === state.db) {
            if (Array.isArray(data.public_holidays)) cached.public_holidays = data.public_holidays;
            if (Array.isArray(data.academy_schedules)) cached.academy_schedules = data.academy_schedules;
            state.ui.classroomMonthlyStatusCache[month] = true;
        }
        const selectedDate = getClassroomOperationDate();
        if (String(state.ui.currentClassId || '') === String(classId) && selectedDate === safeDate && wasHoliday !== isClassroomHoliday(safeDate)) {
            rerenderClassPreserveScroll(classId);
            return true;
        }
        const root = document.getElementById('classroom-monthly-status-board');
        if (root && String(state.ui.currentClassId || '') === String(classId) && selectedDate.slice(0, 7) === month) {
            root.outerHTML = renderClassroomMonthlyStatusBoard(classId, students, safeDate);
        }
        return true;
    } catch (e) {
        console.warn('[ensureClassroomMonthlyStatusCache] failed:', e);
        return false;
    }
}

function renderClassTopBarV4B(cls, summary, today) {
    const realToday = getClassroomTodayDate();
    const dateLabel = today === realToday ? '오늘 운영' : '선택일 운영';
    const statusHtml = summary.isScheduled
        ? `<div class="cls-v4-summary ap-classroom-summary" id="v4-summary-root">
            <span class="cls-v4-pill apms-chip ap-classroom-chip">출석 <span class="ap-classroom-chip__value">${summary.att}/${summary.total}</span></span>
            <span class="cls-v4-pill apms-chip ap-classroom-chip">숙제 <span class="ap-classroom-chip__value">${summary.hw}/${summary.total}</span></span>
          </div>`
        : `<div class="cls-v4-summary ap-classroom-summary" id="v4-summary-root"><span class="cls-v4-pill warn apms-chip ap-classroom-chip">정규 수업일 아님</span></div>`;

    return `
        <div class="cls-v4-top apms-card__header ap-classroom-section">
            <div class="cls-v4-title">
                <div class="cls-v4-title-main apms-card__title">${apEscapeHtml(cls.name)}</div>
                <div class="cls-v4-title-sub apms-card__meta">${dateLabel} · ${today} · ${formatClassScheduleDays(cls.schedule_days)}</div>
            </div>
            ${statusHtml}
        </div>
    `;
}

let classroomExamVisibility = null;
const CLASSROOM_EXAM_LIMIT = 3;
const CLASSROOM_EXAM_DATE = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul', dateStyle: 'short', timeStyle: 'short', hourCycle: 'h23',
});

function getClassroomExamVisibility(classId) {
    const panel = classroomExamVisibility;
    return panel?.classId === String(classId) && panel.teacherId === state.auth?.id ? panel : null;
}

function renderClassroomExamVisibility(panel) {
    const control = globalThis.AssignmentStudentVisibility;
    const items = control && panel.rows?.map(row => {
        const title = typeof getClassroomExamDisplayTitle === 'function'
            ? getClassroomExamDisplayTitle(row) : row.exam_title || '시험지';
        const timestamp = String(row.created_at || '');
        const issuedAt = new Date(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(timestamp)
            ? timestamp.replace(' ', 'T') + 'Z' : timestamp);
        const issuedLabel = Number.isNaN(issuedAt.getTime()) ? '' : CLASSROOM_EXAM_DATE.format(issuedAt);
        return `<div class="ap-teacher-exam-row">
            <button class="btn ap-teacher-exam-title" type="button"
                onclick="openExamWorkspace(${apJsArg(panel.classId)}, { select: { assignmentId: ${apJsArg(row.id)} } })">
                <span>${apEscapeHtml(title)}</span>
                ${issuedLabel ? `<span class="classroom-exam-time">출제 ${apEscapeHtml(issuedLabel)}</span>` : ''}
            </button>
            ${control.markup(row, { buttonClass: 'btn apms-unified-quiet', name: title })}
        </div>`;
    }).join('');
    const message = panel.error
        ? '<p role="status">시험을 불러오지 못했습니다. <button type="button" class="btn" onclick="refreshClassroomExamVisibility()">다시 시도</button></p>'
        : panel.rows === null ? '<p role="status">시험을 불러오는 중…</p>'
            : !items ? '<p>오늘 출제한 시험과 숨긴 시험이 없습니다.</p>' : '';
    return `${items || ''}${message}
        <button type="button" class="btn classroom-all-exams"
            onclick="openClassroomFeature(${apJsArg(panel.classId)}, 'exam')">전체 시험 보기</button>`;
}

function paintClassroomExamVisibility() {
    const root = document.getElementById('classroom-exam-visibility');
    const button = document.getElementById('classroom-exam-visibility-toggle');
    if (!root || !button) return;
    const panel = getClassroomExamVisibility(root.dataset.classId);
    button.setAttribute('aria-expanded', String(Boolean(panel)));
    root.hidden = !panel;
    const html = panel ? renderClassroomExamVisibility(panel) : '';
    if (html !== root.dataset.lastHtml) {
        root.innerHTML = html;
        root.dataset.lastHtml = html;
    }
}

function toggleClassroomExamVisibility(classId) {
    const teacherId = state.auth?.id;
    if (!teacherId) return;
    classroomExamVisibility = getClassroomExamVisibility(classId)
        ? null : { classId, teacherId, rows: null, kept: new Set(), revision: 0, startedAt: 0, pending: false, error: false };
    paintClassroomExamVisibility();
    void refreshClassroomExamVisibility();
}

async function refreshClassroomExamVisibility() {
    const root = document.getElementById('classroom-exam-visibility');
    const panel = root && getClassroomExamVisibility(root.dataset.classId);
    if (!panel || document.visibilityState === 'hidden' ||
        panel.pending || (!panel.error && Date.now() - panel.startedAt < 300)) return;

    panel.pending = true;
    panel.error = false;
    panel.startedAt = Date.now();
    const revision = panel.revision;
    if (panel.rows === null) paintClassroomExamVisibility();
    const response = await api.get(`class-exam-assignments/student-visibility?class=${encodeURIComponent(panel.classId)}`)
        .catch(() => null);
    panel.pending = false;
    if (getClassroomExamVisibility(panel.classId) !== panel || panel.revision !== revision) return;
    if (!Array.isArray(response?.assignments)) {
        panel.error = true;
    } else {
        const fetched = response.assignments;
        const fetchedIds = new Set(fetched.map(row => row.id));
        const retained = panel.rows?.filter(row => panel.kept.has(row.id) && !fetchedIds.has(row.id)) || [];
        panel.rows = fetched.slice(0, CLASSROOM_EXAM_LIMIT - retained.length).concat(retained);
        panel.kept = new Set(panel.rows.filter(row => panel.kept.has(row.id)).map(row => row.id));
    }
    paintClassroomExamVisibility();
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
        const panel = getClassroomExamVisibility(saved.class_id);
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
    document.addEventListener?.('visibilitychange', refreshClassroomExamVisibility);
    if (typeof window !== 'undefined') window.addEventListener?.('focus', refreshClassroomExamVisibility);
}

// Centralize feature navigation from the currently selected class.
// Keep the existing feature implementations and their save contracts unchanged.
function openClassroomFeature(cid, feature) {
    const classId = String(cid || '');
    if (String(state.ui?.currentClassId || '') !== classId || !isClassroomClassAccessible(classId)) {
        toast('현재 반 정보를 확인한 뒤 다시 시도해주세요.', 'warn');
        return false;
    }
    const featureHandlers = {
        progress: () => openClassRecordModal(classId),
        homework: () => openHomeworkPhotoAssignmentModal(classId),
        qr: () => openQrGenerator(classId),
        exam: () => openExamGradeView(classId),
        clinic: () => typeof openClinicCenter === 'function'
            ? openClinicCenter(classId) : toast('클리닉 준비중', 'warn'),
        planner: () => renderPlannerControl(classId),
        'exam-visibility': () => toggleClassroomExamVisibility(classId)
    };
    if (!Object.prototype.hasOwnProperty.call(featureHandlers, feature)) return false;
    const returnTo = { type: 'classDetail', classId };
    if (typeof setManagementReturnView === 'function') setManagementReturnView(returnTo);
    if (typeof setModalReturnView === 'function') setModalReturnView(returnTo);
    featureHandlers[feature]();
    return true;
}

function renderClassToolBarV4B(cid, plannerEnabled, today) {
    const realToday = getClassroomTodayDate();
    const panel = getClassroomExamVisibility(cid);
    return `
        <div class="cls-v4-tools apms-toolbar ap-classroom-toolbar">
            <input type="date" class="cls-v4-date-input" value="${apEscapeHtml(today)}" onchange="changeClassOperationDate('${cid}', this.value)" title="운영 날짜 선택">
            <button class="btn cls-v4-date-reset" onclick="changeClassOperationDate('${cid}', '${realToday}')">오늘</button>
            <button class="btn cls-v4-tool red apms-button apms-button--quiet" onclick="openClassroomFeature('${cid}', 'progress')">진도</button>
            <button class="btn cls-v4-tool green apms-button apms-button--quiet" onclick="openClassroomFeature('${cid}', 'homework')">숙제</button>
            <button class="btn cls-v4-tool orange apms-button apms-button--quiet" onclick="openClassroomFeature('${cid}', 'exam')">원내평가/OMR</button>
            <button class="btn cls-v4-tool purple apms-button apms-button--quiet" onclick="openClassroomFeature('${cid}', 'clinic')">클리닉</button>
            ${plannerEnabled ? `<button class="btn cls-v4-tool green apms-button apms-button--quiet" onclick="openClassroomFeature('${cid}', 'planner')">플래너</button>` : ''}
            <button id="classroom-exam-visibility-toggle" type="button" class="btn cls-v4-tool apms-button apms-button--quiet"
                aria-expanded="${Boolean(panel)}" aria-controls="classroom-exam-visibility"
                onclick="openClassroomFeature('${cid}', 'exam-visibility')">시험 공개</button>
        </div>
        <div id="classroom-exam-visibility" class="ap-teacher-exam-list classroom-exam-visibility"
            data-class-id="${apEscapeHtml(String(cid))}"${panel ? '' : ' hidden'}>${panel ? renderClassroomExamVisibility(panel) : ''}</div>
    `;
}

async function confirmElementaryRecords(resource, button) {
    const cid = state.ui.currentClassId;
    const date = getClassroomOperationDate();
    if (button.disabled || !classroomIsElementary(cid) || !isClassScheduledOnDate(cid,date) ||
        !['attendance','homework'].includes(resource)) return;
    const attendance = resource === 'attendance';
    const label = attendance ? '등원' : '숙제 완료';
    const entries = getClassroomActiveStudents(cid,date).filter(student => {
        const record = (state.db[resource] || []).find(r => r.student_id === student.id && r.date === date);
        return (!record?.status || record.status === '미기록') && !(attendance && String(record?.tags || '').includes('지각'));
    }).map(s => ({studentId:s.id,date,status:attendance ? '등원' : '완료'}));
    if (!entries.length) return toast('미기록 학생이 없습니다.', 'info');
    if (!window.confirm(date + ' 미기록 ' + entries.length + '명을 ' + label + ' 처리할까요?')) return;
    const account = state.auth?.id;
    button.disabled = true;
    try {
        const result = await api.post(resource+'-batch',{class_id:cid,date,entries,only_unrecorded:true},{onlineOnly:true});
        if (!result?.success) throw new Error(result?.message || '저장되지 않았습니다.');
        if (account !== state.auth?.id) return;
        const latest = await api.get('attendance-history?date='+encodeURIComponent(date));
        if (account !== state.auth?.id) return;
        if (!Array.isArray(latest?.attendance) || !Array.isArray(latest?.homework)) throw new Error('기록을 다시 열어 저장 결과를 확인하세요.');
        mergeClassroomDateRecords(date,latest.attendance,latest.homework);
        if (typeof mergeAttendanceLedgerDateRecords === 'function') mergeAttendanceLedgerDateRecords(date,latest.attendance,latest.homework);
        if (state.ui.currentClassId === cid && getClassroomOperationDate() === date) rerenderClassPreserveScroll(cid);
        toast(label+' '+result.confirmed+'명 저장', 'success');
    } catch (e) {
        toast(e.message || '저장 결과를 확인하세요.', 'warn');
    } finally { button.disabled = false; }
}

function renderClassStudentBoardV4B(cid, students, todayAttMap, todayHwMap, isScheduled, plannerEnabled, today) {
    if (!students.length) {
        return `<div class="cls-v4-board apms-card ap-classroom-card ap-classroom-roster"><div class="cls-v4-empty apms-empty ap-classroom-empty">재원생이 없습니다.</div></div>`;
    }

    return `
        ${isScheduled === EXPLICIT_CLASS_DAY && today <= getClassroomTodayDate() ? `
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px">
            <button class="btn" onclick="confirmElementaryRecords('attendance',this)">미기록 일괄 등원</button>
            <button class="btn" onclick="confirmElementaryRecords('homework',this)">미기록 숙제 완료</button>
          </div>` : ''}
        <div class="cls-v4-board apms-card ap-classroom-card ap-classroom-roster">
            <div class="cls-v4-board-head apms-line-row ap-classroom-row">
                <div class="name-spacer"></div>
                <div>출결</div>
                <div>숙제</div>
                <div>지각</div>
                <div>보강</div>
                <div>상담</div>
            </div>
            ${students.map(s => renderClassStudentRowV4B(cid, s, todayAttMap[s.id], todayHwMap[s.id], isScheduled, plannerEnabled, today)).join('')}
        </div>
    `;
}

function renderClassStudentRowV4B(cid, s, attStatus, hwStatus, isScheduled, plannerEnabled, today) {
    const rowDate = normalizeClassroomDate(today) || getClassroomOperationDate();
    const attStyle = getV4BadgeStyle('att', attStatus, isScheduled);
    const late = isScheduled === EXPLICIT_CLASS_DAY && (!attStatus || attStatus === '미기록') &&
        String(state.db.attendance.find(a=>a.student_id===s.id && a.date===today)?.tags || '').includes('지각');
    const attLabel = late ? '지각' : getV4CompactAttendanceLabel(attStatus, isScheduled);
    const hwStyle = getV4BadgeStyle('hw', hwStatus, isScheduled);
    const hwLabel = getV4CompactHomeworkLabel(hwStatus, isScheduled);

    return `
        <div class="cls-v4-row apms-line-row apms-line-row--clickable ap-classroom-row" id="class-row-${s.id}">
            <div class="cls-v4-name-col apms-line-row__main ap-classroom-row__main" onclick="setManagementReturnView({ type: 'classDetail', classId: '${cid}' }); openStudentDetail('${s.id}', { mode: 'view', returnTo: { type: 'classDetail', classId: '${cid}' } })">
                <div class="cls-v4-student apms-line-row__title ap-classroom-row__title">${apEscapeHtml(s.name)}</div>
            </div>
            <div class="cls-v4-badges apms-line-row__actions ap-classroom-row__actions">
                <button class="btn cls-v4-status class-att-toggle" style="${attStyle}" onclick="toggleAtt('${s.id}', '${rowDate}')">${attLabel}</button>
                <button class="btn cls-v4-status hw class-hw-toggle" style="${hwStyle}" onclick="toggleHw('${s.id}', '${rowDate}')">${hwLabel}</button>
                ${renderAttendanceTagButton(s.id, rowDate, '지각')}
                ${renderMakeupExpandButton(s.id, rowDate)}
                ${renderClassroomConsultationButton(s.id, cid, rowDate)}
            </div>
        </div>
    `;
}


function updateClassSummaryDOM(cid) {
    const root = document.getElementById('v4-summary-root');
    if (!root) return;
    const summary = computeClassTodaySummary(cid, getClassroomOperationDate());
    root.innerHTML = summary.isScheduled
        ? `<span class="cls-v4-pill apms-chip ap-classroom-chip">출석 <span class="ap-classroom-chip__value">${summary.att}/${summary.total}</span></span>
           <span class="cls-v4-pill apms-chip ap-classroom-chip">숙제 <span class="ap-classroom-chip__value">${summary.hw}/${summary.total}</span></span>`
        : `<span class="cls-v4-pill warn apms-chip ap-classroom-chip">정규 수업일 아님</span>`;
}

function updateStudentRowDOM(sid, cid) {
    const row = document.getElementById('class-row-' + sid);
    if (!row) return false;

    const cls = typeof apmsGetClassById === 'function'
        ? apmsGetClassById(cid)
        : state.db.classes.find(c => String(c.id) === String(cid));
    const student = typeof apmsGetStudentById === 'function'
        ? apmsGetStudentById(sid)
        : state.db.students.find(st => String(st.id) === String(sid));
    if (!cls || !student) return false;

    const today = getClassroomOperationDate();
    const summary = computeClassTodaySummary(cid, today);
    const attCur = typeof apmsGetAttendanceRecordForStudentDate === 'function'
        ? apmsGetAttendanceRecordForStudentDate(sid, today)
        : state.db.attendance.find(a => String(a.student_id) === String(sid) && a.date === today);
    const hwCur = typeof apmsGetHomeworkRecordForStudentDate === 'function'
        ? apmsGetHomeworkRecordForStudentDate(sid, today)
        : state.db.homework.find(h => String(h.student_id) === String(sid) && h.date === today);
    const plannerEnabled = isPlannerTargetClass(cls);
    const newHtml = renderClassStudentRowV4B(cid, student, attCur?.status, hwCur?.status, summary.useScheduledDefaults, plannerEnabled, today);

    row.insertAdjacentHTML('afterend', newHtml);
    row.remove();
    updateClassSummaryDOM(cid);
    return true;
}

function isClassroomClassAccessible(classId) {
    const id = String(classId || '');
    const cls = (state.db?.classes || []).find(row => String(row.id) === id);
    if (!id || !cls || Number(cls.is_active) === 0) return false;
    if (typeof canCurrentUserAccessClass === 'function' && !canCurrentUserAccessClass(id)) return false;
    if (typeof isClassVisibleForCurrentTeacher === 'function') return isClassVisibleForCurrentTeacher(cls);

    if (state.auth?.role === 'admin' || state.ui?.viewScope === 'all') return true;
    const currentTeacher = typeof getTeacherNameForUI === 'function'
        ? getTeacherNameForUI()
        : (state.ui?.userName || state.auth?.name || '');
    const classTeacher = String(cls.teacher_name || '').replace(/\s*선생님\s*$/g, '').trim();
    const teacher = String(currentTeacher || '').replace(/\s*선생님\s*$/g, '').trim();
    return !classTeacher || classTeacher === teacher;
}

// Classroom step 1: same-screen navigation among accessible active classes.
// Reuse the progress screen's teacher class roster, but never offer a class
// denied by the actual class access guard.
function getClassroomSwitchableClasses(currentClassId) {
    return getClassProgressAssignedClasses(currentClassId).filter(cls => isClassroomClassAccessible(cls.id));
}

function renderClassroomSwitchTabs(classId) {
    const classes = getClassroomSwitchableClasses(classId);
    if (!classes.length) return '';
    return `<nav class="ap-classroom-switcher" aria-label="반 관리 담당 반 전환">
        <div class="ap-classroom-class-tabs" role="group">${classes.map(cls => {
            const selected = String(cls.id) === String(classId);
            return `<button type="button" class="ap-classroom-class-tab${selected ? ' is-active' : ''}" data-class-id="${apEscapeHtml(String(cls.id))}" aria-pressed="${selected ? 'true' : 'false'}" onclick="switchClassroomClass(${classProgressJsArg(cls.id)})">${apmsClassLabelHtml(cls, classes)}</button>`;
        }).join('')}</div>
    </nav>`;
}

function switchClassroomClass(targetClassId) {
    const targetId = String(targetClassId || '');
    const currentId = String(state.ui?.currentClassId || '');
    if (!targetId || targetId === currentId) return false;
    if (!getClassroomSwitchableClasses(currentId).some(cls => String(cls.id) === targetId)) return false;
    // The date is shared intentionally. Do not return through the dashboard.
    renderClass(targetId, { preserveClassTabs: true });
    return true;
}

// Class-scoped management actions reuse existing editors and timetable contracts.
function openClassroomManagementAction(cid, action) {
    const classId = String(cid || '');
    const current = String(state.ui?.currentClassId || '');
    if (!classId || classId !== current ||
        !getClassroomSwitchableClasses(current).some(cls => String(cls.id) === classId)) {
        toast('현재 반을 확인한 뒤 다시 시도해주세요.', 'warn');
        return false;
    }
    const returnTo = { type: 'classDetail', classId };
    const goBackToClass = () => {
        if (typeof setManagementReturnView === 'function') setManagementReturnView(returnTo);
        if (typeof setModalReturnView === 'function') setModalReturnView(returnTo);
    };
    switch (action) {
        case 'edit':
            if (typeof openEditClassModal !== 'function') return false;
            goBackToClass();
            openEditClassModal(classId, { returnTo });
            return true;
        case 'addStudent':
            if (typeof openAddStudent !== 'function') return false;
            goBackToClass();
            openAddStudent(classId, { returnTo });
            return true;
        case 'moveStudent':
            return openClassroomStudentMovePicker(classId);
        case 'timetable':
            if (typeof renderTimetable !== 'function' && typeof openLiveTimetable !== 'function') return false;
            if (!state.ui) state.ui = {};
            state.ui.classroomTimetableReturnClassId = classId;
            if (typeof setManagementReturnView === 'function') setManagementReturnView(returnTo);
            if (typeof openLiveTimetable === 'function') openLiveTimetable();
            else renderTimetable();
            return true;
        default:
            return false;
    }
}

function openClassroomStudentMovePicker(cid) {
    const classId = String(cid || '');
    if (String(state.ui?.currentClassId || '') !== classId) return false;
    const students = getClassroomActiveStudents(classId);
    if (typeof openEditStudent !== 'function') {
        toast('학생 수정 기능을 불러오지 못했습니다.', 'warn');
        return false;
    }
    const returnTo = { type: 'classDetail', classId };
    if (typeof setManagementReturnView === 'function') setManagementReturnView(returnTo);
    if (typeof setModalReturnView === 'function') setModalReturnView(returnTo);
    showModal('학생 이동', `<div class="ap-classroom-move-picker">
        <p>학생을 선택한 다음 기본정보의 반을 변경하고 저장하세요. 기존 학생 수정 경로를 사용합니다.</p>
        ${students.length ? students.map(student => `<button type="button" class="ap-classroom-move-student" onclick="openEditStudent(${classProgressJsArg(student.id)}, { returnTo: { type: 'classDetail', classId: ${classProgressJsArg(classId)} } })">${apEscapeHtml(student.name || '학생')}</button>`).join('') : '<p>이 반에 재원생이 없습니다.</p>'}
    </div>`);
    return true;
}

function renderClassroomManagementToolbar(cid) {
    const classArg = classProgressJsArg(cid);
    const actions = [
        ['edit', '반 설정'],
        ['addStudent', '학생 추가'],
        ['moveStudent', '학생 이동'],
        ['timetable', '시간표']
    ];
    return `<div class="ap-classroom-management-actions" role="group" aria-label="반 운영 관리">
        ${actions.map(([action, label]) => `<button type="button" class="ap-classroom-management-action" onclick="openClassroomManagementAction(${classArg}, '${action}')">${label}</button>`).join('')}
    </div>`;
}

// [Classroom v4-B]: 안정형 현장 운영판
function renderClass(cid, options = {}) {
    const classId = String(cid || '');
    const cls = (state.db?.classes || []).find(row => String(row.id) === classId);
    if (!cls) {
        const root = document.getElementById('app-root');
        if (root) root.innerHTML = `<div class="card apms-card" style="max-width:850px; margin:0 auto; text-align:center; color:var(--secondary); font-size:13px; font-weight:500;">반 정보를 찾을 수 없습니다.</div>`;
        return false;
    }
    if (!isClassroomClassAccessible(classId)) {
        if (!state.ui) state.ui = {};
        const root = document.getElementById('app-root');
        const existingShell = root?.querySelector?.('.ap-classroom-shell');
        const existingClassId = String(existingShell?.getAttribute?.('data-class-id') || '');
        if (existingClassId && isClassroomClassAccessible(existingClassId)) {
            state.ui.currentClassId = existingClassId;
        } else if (existingShell) {
            state.ui.currentClassId = '';
            if (root) {
                root.innerHTML = `<div class="card apms-card" role="status" style="max-width:850px; margin:0 auto; text-align:center; color:var(--secondary); font-size:13px; font-weight:500;">이 반에 접근할 수 없습니다.</div>`;
            }
        } else if (String(state.ui.currentClassId || '') === classId) {
            state.ui.currentClassId = '';
        }
        toast('이 반에 접근할 수 없습니다.', 'warn');
        return false;
    }

    injectClassroomStyles();
    const defaultTab = state.ui.classDefaultTab || '';
    state.ui.classDefaultTab = null;
    if (String(state.ui.currentClassId || '') !== classId) classroomExamVisibility = null;
    state.ui.currentClassId = classId;

    if (typeof loadEnrollmentFoundation === 'function') {
        loadEnrollmentFoundation({ class_id: cid }, { silent: true }).catch(() => {});
    }

    const today = getClassroomOperationDate();
    const summary = computeClassTodaySummary(cid, today);
    const students = getClassroomActiveStudents(cid, today);
    const { todayAttMap, todayHwMap } = buildClassroomTodayMaps(students, today);
    const plannerEnabled = isPlannerTargetClass(cls);

    const workspaceHtml = `
        ${renderClassTopBarV4B(cls, summary, today)}
        ${renderClassToolBarV4B(cid, plannerEnabled, today)}
        ${renderClassroomManagementToolbar(cid)}
        <div class="cls-v4-section ap-classroom-section">
            <h3 class="apms-section-title">학생 명단</h3>
        </div>
        ${renderClassStudentBoardV4B(cid, students, todayAttMap, todayHwMap, summary.useScheduledDefaults, plannerEnabled, today)}
        ${renderClassroomMonthlyStatusBoard(cid, students, today)}
    `;
    const root = document.getElementById('app-root');
    const existingShell = options.preserveClassTabs && typeof root?.querySelector === 'function'
        ? root.querySelector('.ap-classroom-shell') : null;
    const tabs = existingShell?.querySelector('.ap-classroom-class-tabs');
    const workspace = existingShell?.querySelector('.ap-classroom-workspace');
    if (tabs && workspace) {
        // Keep the class selector DOM and its horizontal scroll/focus in place.
        existingShell.setAttribute('data-class-id', String(cid));
        workspace.innerHTML = workspaceHtml;
        tabs.querySelectorAll('.ap-classroom-class-tab').forEach(button => {
            const selected = button.getAttribute('data-class-id') === String(cid);
            button.classList.toggle('is-active', selected);
            button.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
    } else {
        root.innerHTML = `
            <div class="cls-fade-in cls-v4-wrap ap-classroom-shell" data-class-id="${apEscapeHtml(String(cid))}">
                ${renderClassroomSwitchTabs(cid)}
                <div class="ap-classroom-workspace">${workspaceHtml}</div>
            </div>
        `;
    }

    ensureClassroomMonthlyStatusCache(cid, today, students);

    if (defaultTab === 'att' || defaultTab === 'hw') {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                const selector = defaultTab === 'att' ? '.class-att-toggle' : '.class-hw-toggle';
                const target = document.querySelector(selector);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    target.focus({ preventScroll: true });
                }
            });
        });
    }
}

function _getClassGradeKey(cls) {
    if (!cls) return '';
    var text = String(cls.grade || '') + ' ' + String(cls.name || '');
    var match = text.match(/(중1|중2|중3|고1|고2|고3)/);
    return match ? match[1] : '';
}

function getClassProgressDbArray(name) {
    return state && state.db && Array.isArray(state.db[name]) ? state.db[name] : [];
}

function getClassProgressItemPath(item) {
    return String(item && (item.canonical_path_key || item.canonicalPathKey) || '').trim();
}

function getClassProgressItemGroupKey(item) {
    const curriculumKey = String(item && (item.curriculum_key || item.curriculumKey) || '').trim();
    const courseKey = String(item && (item.course_key || item.courseKey) || '').trim();
    const level = String(item && (item.level_key || item.level) || '').trim();
    return [curriculumKey, level, courseKey].join('|');
}

function getClassProgressCatalog() {
    return getClassProgressDbArray('class_progress_taxonomy').filter(item =>
        item && item.canonicalPathKey && item.curriculumKey && item.courseKey
    );
}

function getClassProgressCourseGroups() {
    const groups = new Map();
    getClassProgressCatalog().forEach(item => {
        const key = [item.curriculumKey, item.level, item.courseKey].join('|');
        if (!groups.has(key)) {
            groups.set(key, {
                key,
                curriculumKey: String(item.curriculumKey || ''),
                level: String(item.level || ''),
                courseKey: String(item.courseKey || ''),
                courseLabel: String(item.courseLabel || item.courseKey || ''),
                gradeKey: String(item.gradeKey || ''),
                items: []
            });
        }
        groups.get(key).items.push(item);
    });

    return Array.from(groups.values()).sort((a, b) =>
        (a.curriculumKey === '2022' ? 0 : 1) - (b.curriculumKey === '2022' ? 0 : 1) ||
        String(a.courseLabel).localeCompare(String(b.courseLabel)) ||
        String(a.courseKey).localeCompare(String(b.courseKey))
    );
}

function getClassProgressSnapshotForDate(cid, date) {
    const snapshots = getClassProgressDbArray('class_progress_snapshots')
        .filter(snapshot =>
            String(snapshot.class_id) === String(cid) &&
            String(snapshot.effective_date || '') <= String(date || '')
        )
        .sort((a, b) =>
            String(b.effective_date || '').localeCompare(String(a.effective_date || '')) ||
            String(b.updated_at || '').localeCompare(String(a.updated_at || '')) ||
            String(b.id || '').localeCompare(String(a.id || ''))
        );
    const snapshot = snapshots[0] || null;
    const items = snapshot
        ? getClassProgressDbArray('class_progress_items').filter(item => String(item.snapshot_id) === String(snapshot.id))
        : [];
    return { snapshot, items };
}

function getLegacyClassProgressRecord(cid, date) {
    return getClassProgressDbArray('class_daily_records')
        .filter(record =>
            String(record.class_id) === String(cid) &&
            String(record.date || '') <= String(date || '') &&
            /^\[단원선택\]/.test(String(record.special_note || '').trim())
        )
        .sort((a, b) =>
            String(b.date || '').localeCompare(String(a.date || '')) ||
            String(b.updated_at || '').localeCompare(String(a.updated_at || '')) ||
            String(b.id || '').localeCompare(String(a.id || ''))
        )[0] || null;
}

function parseLegacyClassProgressNote(rawNote) {
    const raw = String(rawNote || '');
    const match = raw.match(/^\[단원선택\]\s*([^\n]*)\n?/);
    if (!match) return { line: '', text: '', units: [] };
    return {
        line: match[0].trim(),
        text: match[1].trim(),
        units: match[1].split(',').map(unit => unit.trim()).filter(Boolean)
    };
}

function stripLegacyClassProgressNote(rawNote) {
    return String(rawNote || '').replace(/^\[단원선택\][^\n]*\n?/, '').trim();
}

function getClassProgressCache() {
    if (!state.ui) state.ui = {};
    if (!state.ui.classProgressCache) state.ui.classProgressCache = {};
    return state.ui.classProgressCache;
}

function invalidateClassProgressCacheFromDate(classId, effectiveDate) {
    const cid = String(classId || '');
    const date = String(effectiveDate || '');
    if (!cid || !date) return;

    const cache = getClassProgressCache();
    Object.keys(cache).forEach(cacheKey => {
        const separator = cacheKey.lastIndexOf('|');
        if (separator < 0) return;
        const cacheClassId = cacheKey.slice(0, separator);
        const queryDate = cacheKey.slice(separator + 1);
        if (cacheClassId === cid && queryDate >= date) delete cache[cacheKey];
    });
}

function invalidateClassJournalProgressCacheFromDate(classId, effectiveDate) {
    const cid = String(classId || '');
    const date = String(effectiveDate || '');
    const cache = state.ui?.journalProgressCache;
    if (!cid || !date || !cache || typeof cache !== 'object') return;

    Object.keys(cache).forEach(cacheKey => {
        const separator = cacheKey.lastIndexOf('|');
        if (separator < 0) return;
        const cacheClassId = cacheKey.slice(0, separator);
        const queryDate = cacheKey.slice(separator + 1);
        if (cacheClassId === cid && queryDate >= date) delete cache[cacheKey];
    });
}

function syncClassProgressToState(cid, date, snapshot, items) {
    if (!snapshot) return;
    if (!Array.isArray(state.db.class_progress_snapshots)) state.db.class_progress_snapshots = [];
    if (!Array.isArray(state.db.class_progress_items)) state.db.class_progress_items = [];

    const removedSnapshotIds = new Set(state.db.class_progress_snapshots
        .filter(row => String(row.class_id) === String(cid) && String(row.effective_date) === String(snapshot.effective_date))
        .map(row => String(row.id)));
    removedSnapshotIds.add(String(snapshot.id));
    state.db.class_progress_snapshots = state.db.class_progress_snapshots
        .filter(row => !removedSnapshotIds.has(String(row.id)))
        .concat([snapshot]);
    state.db.class_progress_items = state.db.class_progress_items
        .filter(row => !removedSnapshotIds.has(String(row.snapshot_id)))
        .concat(Array.isArray(items) ? items : []);

    invalidateClassProgressCacheFromDate(cid, snapshot.effective_date);
    invalidateClassJournalProgressCacheFromDate(cid, snapshot.effective_date);
    getClassProgressCache()[`${cid}|${date}`] = { snapshot, items: Array.isArray(items) ? items : [], legacy_record: null };
    if (typeof apmsInvalidateDataIndexes === 'function') apmsInvalidateDataIndexes();
}

async function loadClassProgressForDate(cid, date) {
    const d = normalizeClassroomDate(date) || getClassroomOperationDate();
    const cache = getClassProgressCache();
    const cacheKey = `${cid}|${d}`;
    if (Object.prototype.hasOwnProperty.call(cache, cacheKey)) return cache[cacheKey];

    if (String(state.db.class_progress_date || '') === String(d)) {
        const local = getClassProgressSnapshotForDate(cid, d);
        const legacyRecord = local.snapshot ? null : getLegacyClassProgressRecord(cid, d);
        const result = {
            ...local,
            legacy_record: legacyRecord
        };
        // A current batch may omit an old legacy record because initial-data is bounded.
        // Ask the date-scoped API when no structured state or local legacy fallback exists.
        if (local.snapshot || legacyRecord) {
            cache[cacheKey] = result;
            return result;
        }
    }

    try {
        const response = await api.get(`class-progress?class_id=${encodeURIComponent(cid)}&date=${encodeURIComponent(d)}`);
        if (response && response.success) {
            const result = {
                snapshot: response.snapshot || null,
                items: Array.isArray(response.items) ? response.items : [],
                legacy_record: response.legacy_record || null
            };
            if (result.snapshot) syncClassProgressToState(cid, d, result.snapshot, result.items);
            cache[cacheKey] = result;
            return result;
        }
    } catch (error) {
        console.warn('[loadClassProgressForDate] failed:', error);
    }

    const local = getClassProgressSnapshotForDate(cid, d);
    const result = {
        ...local,
        legacy_record: local.snapshot ? null : getLegacyClassProgressRecord(cid, d)
    };
    cache[cacheKey] = result;
    return result;
}

function getClassDailyRecordCache() {
    if (!state.ui) state.ui = {};
    if (!state.ui.classDailyRecordCache) state.ui.classDailyRecordCache = {};
    return state.ui.classDailyRecordCache;
}

function mergeClassDailyRecordReadToState(cid, date, record, progressRows) {
    if (!Array.isArray(state.db.class_daily_records)) state.db.class_daily_records = [];
    if (!Array.isArray(state.db.class_daily_progress)) state.db.class_daily_progress = [];
    const staleIds = new Set(state.db.class_daily_records
        .filter(row => String(row.class_id) === String(cid) && String(row.date || '') === String(date))
        .map(row => String(row.id || '')));
    if (record) staleIds.add(String(record.id || ''));
    state.db.class_daily_records = state.db.class_daily_records
        .filter(row => !(String(row.class_id) === String(cid) && String(row.date || '') === String(date)))
        .concat(record ? [record] : []);
    state.db.class_daily_progress = state.db.class_daily_progress
        .filter(row => !staleIds.has(String(row.record_id || '')))
        .concat(Array.isArray(progressRows) ? progressRows : []);
    if (typeof apmsInvalidateDataIndexes === 'function') apmsInvalidateDataIndexes();
}

async function loadClassDailyRecordForDate(cid, date) {
    const d = normalizeClassroomDate(date) || getClassroomOperationDate();
    const cache = getClassDailyRecordCache();
    const cacheKey = `${cid}|${d}`;
    if (Object.prototype.hasOwnProperty.call(cache, cacheKey)) return cache[cacheKey];

    const localRecord = (state.db.class_daily_records || []).find(record =>
        String(record.class_id) === String(cid) && String(record.date || '') === String(d)
    ) || null;
    const localProgress = localRecord
        ? (state.db.class_daily_progress || []).filter(row => String(row.record_id) === String(localRecord.id))
        : [];
    try {
        const response = await api.get(`class-daily-records?class=${encodeURIComponent(cid)}&date=${encodeURIComponent(d)}`);
        if (response && response.success) {
            const record = Array.isArray(response.records)
                ? response.records.find(row => String(row.class_id) === String(cid) && String(row.date || '') === String(d)) || null
                : null;
            const progress = record && Array.isArray(response.progress)
                ? response.progress.filter(row => String(row.record_id) === String(record.id))
                : [];
            mergeClassDailyRecordReadToState(cid, d, record, progress);
            const result = { record, progress, loadFailed: false };
            cache[cacheKey] = result;
            return result;
        }
    } catch (error) {
        console.warn('[loadClassDailyRecordForDate] failed:', error);
    }

    const result = { record: localRecord, progress: localProgress, loadFailed: true };
    cache[cacheKey] = result;
    return result;
}

function getClassProgressCourseOptionLabel(group) {
    return `${group.curriculumKey} 개정 · ${group.courseLabel}`;
}

function getClassProgressDefaultCourseKeys(gradeKey) {
    const courseKeysByGrade = {
        중1: ['M1-1', 'M1-2', 'M2-1', 'M2-2', 'M3-1', 'M3-2'],
        중2: ['M2-1', 'M2-2', 'M3-1', 'M3-2', '공통수학1', '공통수학2'],
        중3: ['M3-1', 'M3-2', '공통수학1', '공통수학2', '대수', '미적분I', '미적분II', '확률과통계', '기하'],
        고1: ['공통수학1', '공통수학2', '대수', '미적분I', '미적분II', '확률과통계', '기하'],
        고2: ['대수', '미적분I', '미적분II', '확률과통계', '기하'],
        고3: ['대수', '미적분I', '미적분II', '확률과통계', '기하']
    };
    return courseKeysByGrade[String(gradeKey || '')] || null;
}

function getClassProgressSelectableCourseGroups(groups, gradeKey, showAllCourses = false) {
    const courses2022 = (Array.isArray(groups) ? groups : [])
        .filter(group => group?.curriculumKey === '2022');
    if (showAllCourses) return courses2022;

    const defaultCourseKeys = getClassProgressDefaultCourseKeys(gradeKey);
    if (!defaultCourseKeys) return courses2022;
    const courseOrder = new Map(defaultCourseKeys.map((courseKey, index) => [courseKey, index]));
    return courses2022
        .filter(group => courseOrder.has(group.courseKey))
        .sort((left, right) => courseOrder.get(left.courseKey) - courseOrder.get(right.courseKey));
}

function classProgressJsArg(value) {
    if (typeof apJsArg === 'function') return apJsArg(value);
    return `'${apEscapeHtml(String(value ?? '')).replace(/'/g, '&#39;')}'`;
}

function getClassProgressModalState() {
    if (!state.ui) state.ui = {};
    if (!state.ui.classProgressModalState) state.ui.classProgressModalState = {};
    return state.ui.classProgressModalState;
}

function getClassProgressDraftFingerprint(noteOverride) {
    const modalState = getClassProgressModalState();
    const noteInput = document.getElementById('record-special-note');
    const progressByTextbook = modalState.progressByTextbook || {};
    const note = typeof noteOverride === 'string'
        ? noteOverride.trim()
        : String(noteInput?.value || '').trim();
    const inlineClassId = String(document.getElementById('new-tb-class')?.value || '');
    const inlineTitle = String(document.getElementById('new-tb-title')?.value || '').trim();
    const inlineStartDate = String(document.getElementById('new-tb-start')?.value || '');
    return JSON.stringify({
        classId: String(modalState.classId || ''),
        date: String(modalState.date || ''),
        // 비어 있고 체크 안 된 기본 행은 뺀다: 교재를 새로 추가·복구해도 "변경됨"이 되지 않게.
        progressByTextbook: Object.keys(progressByTextbook).sort().map(id => {
            const draft = progressByTextbook[id] || {};
            return [String(id), !!draft.isChecked, String(draft.progressText || '').trim()];
        }).filter(row => row[1] || row[2]),
        selectedPaths: Array.from(new Set(getClassProgressSelectedPathDraft())).sort(),
        activeGroupKeys: Array.from(new Set(modalState.activeGroupKeys || [])).map(String).sort(),
        selectedPhase: normalizeClassProgressPhase(modalState.selectedPhase ?? modalState.loadedPhase),
        courseAddGroupKey: String(modalState.courseAddSelectedGroupKey || ''),
        courseAddBookIds: Array.from(new Set(modalState.courseAddBookIds || [])).map(String).sort(),
        courseAddTextbookTitle: String(modalState.courseAddNewTextbookTitle || '').trim(),
        courseAddTextbookStartDate: String(modalState.courseAddNewTextbookStartDate || '') === String(modalState.date || '')
            ? ''
            : String(modalState.courseAddNewTextbookStartDate || ''),
        inlineTextbookDraft: [
            inlineClassId && inlineClassId !== String(modalState.classId || '') ? inlineClassId : '',
            inlineTitle,
            inlineStartDate && inlineStartDate !== String(modalState.date || '') ? inlineStartDate : ''
        ],
        specialNote: note
    });
}

function hasUnsavedClassProgressChanges() {
    const modalState = getClassProgressModalState();
    const meta = state.ui?.classProgressModalMeta;
    if (!meta || String(meta.classId || '') !== String(modalState.classId || '') ||
        String(meta.date || '') !== String(modalState.date || '') || typeof meta.draftBaseline !== 'string') return false;

    try {
        syncClassProgressTextbookDraftsFromDom();
        syncClassProgressUnitDraftsFromDom();
        syncClassProgressPhaseDraftFromDom();
        syncClassProgressCourseAddDraftFromDom();
    } catch (error) {
        console.warn('[hasUnsavedClassProgressChanges] could not sync the current draft:', error);
    }
    if (getClassProgressDraftFingerprint() !== meta.draftBaseline) return true;
    // 교재 관리 모드에서 이름·날짜를 고치다 만 칸도 "저장 안 한 변경"이다.
    return typeof hasPendingWsProgressTextbookEdit === 'function' && hasPendingWsProgressTextbookEdit();
}

function getClassProgressAssignedClasses(currentClassId) {
    // 서랍 "교재관리"로 열었으면 담당 반이 아니라 모든 반(숨김 반은 맨 뒤)을 탭에 올린다.
    if (getClassProgressModalState().classScope === 'all' && typeof getWsProgressAllClasses === 'function') {
        return getWsProgressAllClasses();
    }
    const classes = (state.db?.classes || []).filter(cls => Number(cls?.is_active) !== 0);
    let visible = classes.filter(cls => {
        if (typeof isClassVisibleForCurrentTeacher === 'function') return isClassVisibleForCurrentTeacher(cls);
        const currentTeacher = typeof getTeacherNameForUI === 'function'
            ? getTeacherNameForUI()
            : (state.ui?.userName || state.auth?.name || '');
        const classTeacher = String(cls?.teacher_name || '').replace(/\s*선생님\s*$/g, '').trim();
        const teacher = String(currentTeacher || '').replace(/\s*선생님\s*$/g, '').trim();
        return !classTeacher || classTeacher === teacher;
    });

    const current = classes.find(cls => String(cls.id) === String(currentClassId));
    if (current && !visible.some(cls => String(cls.id) === String(current.id))) visible = [current, ...visible];
    if (typeof sortClassesForDashboard === 'function') return sortClassesForDashboard(visible);
    return visible.sort((a, b) =>
        String(a.grade || '').localeCompare(String(b.grade || '')) ||
        String(a.name || '').localeCompare(String(b.name || ''))
    );
}

function renderClassProgressClassTabs(currentClassId) {
    const modalState = getClassProgressModalState();
    const classes = getClassProgressAssignedClasses(currentClassId);
    if (!classes.length) return '';
    return `<nav class="ap-class-progress-class-tabs" aria-label="담당 반 전환" role="group">${classes.map(cls => {
        const selected = String(cls.id) === String(currentClassId);
        const hidden = Number(cls?.is_active) === 0 ? ' (숨김)' : '';
        return `<button type="button" class="ap-class-progress-class-tab${selected ? ' is-active' : ''}" data-class-id="${apEscapeHtml(String(cls.id))}" aria-pressed="${selected ? 'true' : 'false'}"${modalState.isSaving ? ' disabled' : ''} onclick="requestClassProgressClassSwitch(${classProgressJsArg(cls.id)})">${apmsClassLabelHtml(cls, classes)}${hidden}</button>`;
    }).join('')}</nav>`;
}

function requestClassProgressClassSwitch(targetClassId) {
    const modalState = getClassProgressModalState();
    const currentClassId = String(modalState.classId || '');
    const targetId = String(targetClassId || '');
    if (!targetId || targetId === currentClassId || modalState.isSaving) return;
    if (!getClassProgressAssignedClasses(currentClassId).some(cls => String(cls.id) === targetId)) return;

    const hasChanges = hasUnsavedClassProgressChanges();
    if (hasChanges) {
        const message = '저장하지 않은 변경사항이 있습니다. 저장하지 않고 반을 전환할까요?';
        const confirmSwitch = typeof window !== 'undefined' && typeof window.confirm === 'function'
            ? window.confirm(message)
            : (typeof confirm === 'function' ? confirm(message) : false);
        if (!confirmSwitch) return;
    }

    openClassRecordModal(targetId, modalState.date || getClassroomOperationDate(), {
        mode: modalState.manageMode ? 'manage' : '',
        classScope: modalState.classScope || ''
    });
}

function getClassProgressSelectedPathDraft() {
    const modalState = getClassProgressModalState();
    if (!Array.isArray(modalState.selectedPathDraft)) {
        modalState.selectedPathDraft = Array.from(new Set(
            (Array.isArray(modalState.savedPaths) ? modalState.savedPaths : [])
                .map(path => String(path || '').trim())
                .filter(Boolean)
        ));
    }
    return modalState.selectedPathDraft;
}

function syncClassProgressUnitDraftsFromDom() {
    const modalState = getClassProgressModalState();
    const root = document.getElementById('record-progress-course-panels');
    const previousDraft = new Set(getClassProgressSelectedPathDraft());
    if (!root) return Array.from(previousDraft);

    const groups = Array.isArray(modalState.groups) ? modalState.groups : [];
    const groupByKey = new Map(groups.map(group => [String(group?.key || ''), group]));
    const pathToGroupKey = new Map();
    groups.forEach(group => {
        const groupKey = String(group?.key || '');
        (Array.isArray(group?.items) ? group.items : []).forEach(item => {
            const pathKey = String(item?.canonicalPathKey || '').trim();
            if (pathKey) pathToGroupKey.set(pathKey, groupKey);
        });
    });

    const renderedGroupKeys = new Set(
        Array.from(root.querySelectorAll('[data-progress-group]'))
            .map(panel => String(panel.getAttribute('data-progress-group') || '').trim())
            .filter(Boolean)
    );
    if (!renderedGroupKeys.size) return Array.from(previousDraft);

    // DOM is only authoritative for course panels that are actually rendered.
    // Keep draft selections for active-but-unrendered courses so a partial rerender
    // can never collapse a full persistent snapshot into the visible subset.
    renderedGroupKeys.forEach(groupKey => {
        const group = groupByKey.get(groupKey);
        if (!group) return;
        (Array.isArray(group.items) ? group.items : []).forEach(item => {
            const pathKey = String(item?.canonicalPathKey || '').trim();
            if (pathKey) previousDraft.delete(pathKey);
        });
    });

    Array.from(root.querySelectorAll('.record-unit-check:checked')).forEach(input => {
        const pathKey = String(input.getAttribute('data-canonical-path-key') || input.value || '').trim();
        if (!pathKey) return;
        const ownerGroupKey = pathToGroupKey.get(pathKey);
        if (!ownerGroupKey || !renderedGroupKeys.has(ownerGroupKey)) return;
        previousDraft.add(pathKey);
    });

    const orderedKnownPaths = [];
    groups.forEach(group => {
        (Array.isArray(group?.items) ? group.items : []).forEach(item => {
            const pathKey = String(item?.canonicalPathKey || '').trim();
            if (pathKey && previousDraft.has(pathKey)) orderedKnownPaths.push(pathKey);
        });
    });
    const unknownPaths = Array.from(previousDraft).filter(pathKey => !pathToGroupKey.has(pathKey));
    modalState.selectedPathDraft = orderedKnownPaths.concat(unknownPaths);
    return modalState.selectedPathDraft;
}

function buildClassProgressSnapshotItems() {
    const modalState = getClassProgressModalState();
    const groups = Array.isArray(modalState.groups) ? modalState.groups : [];
    const activeGroupKeys = new Set(
        (Array.isArray(modalState.activeGroupKeys) ? modalState.activeGroupKeys : [])
            .map(key => String(key || '').trim())
            .filter(Boolean)
    );
    const selectedPaths = getClassProgressSelectedPathDraft()
        .map(path => String(path || '').trim())
        .filter(Boolean);

    const pathIndex = new Map();
    groups.forEach((group, groupIndex) => {
        const groupKey = String(group?.key || '').trim();
        (Array.isArray(group?.items) ? group.items : []).forEach((item, itemIndex) => {
            const pathKey = String(item?.canonicalPathKey || '').trim();
            if (!pathKey || pathIndex.has(pathKey)) return;
            pathIndex.set(pathKey, { group, groupKey, groupIndex, item, itemIndex });
        });
    });

    const errors = [];
    const entries = [];
    const seenPaths = new Set();
    selectedPaths.forEach(pathKey => {
        if (seenPaths.has(pathKey)) return;
        seenPaths.add(pathKey);
        const indexed = pathIndex.get(pathKey);
        if (!indexed) {
            errors.push({ code: 'UNKNOWN_CANONICAL_PATH', pathKey });
            return;
        }
        if (!activeGroupKeys.has(indexed.groupKey)) {
            errors.push({ code: 'PATH_OUTSIDE_ACTIVE_COURSE', pathKey, groupKey: indexed.groupKey });
            return;
        }
        entries.push(indexed);
    });

    entries.sort((left, right) =>
        left.groupIndex - right.groupIndex ||
        left.itemIndex - right.itemIndex ||
        left.groupKey.localeCompare(right.groupKey) ||
        String(left.item?.canonicalPathKey || '').localeCompare(String(right.item?.canonicalPathKey || ''))
    );

    return {
        errors,
        items: entries.map((entry, index) => ({
            curriculum_key: String(entry.item?.curriculumKey || entry.group?.curriculumKey || ''),
            level_key: String(entry.item?.level || entry.group?.level || ''),
            course_key: String(entry.item?.courseKey || entry.group?.courseKey || ''),
            canonical_path_key: String(entry.item?.canonicalPathKey || ''),
            l1_snapshot: String(entry.item?.l1 || ''),
            l2_snapshot: String(entry.item?.l2 || ''),
            sort_order: index
        }))
    };
}

function removeClassProgressGroupPathsFromDraft(groupKey) {
    const modalState = getClassProgressModalState();
    const group = (Array.isArray(modalState.groups) ? modalState.groups : [])
        .find(item => String(item?.key || '') === String(groupKey || ''));
    if (!group) return getClassProgressSelectedPathDraft();

    const removedPaths = new Set(
        (Array.isArray(group.items) ? group.items : [])
            .map(item => String(item?.canonicalPathKey || '').trim())
            .filter(Boolean)
    );
    modalState.selectedPathDraft = getClassProgressSelectedPathDraft()
        .filter(path => !removedPaths.has(String(path || '')));
    return modalState.selectedPathDraft;
}

const CLASS_PROGRESS_PHASE_OPTIONS = Object.freeze([
    { key: 'regular', label: '정규 진도' },
    { key: 'semester1_midterm', label: '1학기 중간고사 대비' },
    { key: 'semester1_final', label: '1학기 기말고사 대비' },
    { key: 'semester2_midterm', label: '2학기 중간고사 대비' },
    { key: 'semester2_final', label: '2학기 기말고사 대비' }
]);
const CLASS_PROGRESS_PHASE_KEYS = new Set(CLASS_PROGRESS_PHASE_OPTIONS.map(option => option.key));

function normalizeClassProgressPhase(value) {
    const phase = String(value || '').trim();
    return CLASS_PROGRESS_PHASE_KEYS.has(phase) ? phase : 'regular';
}

function getClassProgressPhaseCache() {
    if (!state.ui) state.ui = {};
    if (!state.ui.classProgressPhaseCache) state.ui.classProgressPhaseCache = {};
    return state.ui.classProgressPhaseCache;
}

function getClassProgressPhaseInitialDataInvalidMap() {
    if (!state.ui) state.ui = {};
    if (!state.ui.classProgressPhaseInitialDataInvalid) state.ui.classProgressPhaseInitialDataInvalid = {};
    return state.ui.classProgressPhaseInitialDataInvalid;
}

async function loadClassProgressPhaseForDate(classId, date) {
    const cid = String(classId || '').trim();
    const requestedDate = normalizeClassroomDate(date);
    if (!cid || !requestedDate) return { phase: 'regular', effectiveDate: null, loadFailed: true };

    const cache = getClassProgressPhaseCache();
    const cacheKey = `${cid}|${requestedDate}`;
    if (Object.prototype.hasOwnProperty.call(cache, cacheKey)) return { ...cache[cacheKey] };

    const currentDate = String(state.db?.class_progress_date || '');
    const invalidInitialData = getClassProgressPhaseInitialDataInvalidMap();
    if (requestedDate === currentDate && !invalidInitialData[cid]) {
        const initialRow = (Array.isArray(state.db?.class_progress_phases) ? state.db.class_progress_phases : [])
            .find(row => String(row?.class_id || '') === cid);
        if (initialRow) {
            const result = {
                phase: normalizeClassProgressPhase(initialRow.phase),
                effectiveDate: initialRow.effective_date || null,
                loadFailed: false
            };
            cache[cacheKey] = result;
            return { ...result };
        }
    }

    try {
        const response = await api.get(`class-progress-phase?class_id=${encodeURIComponent(cid)}&date=${encodeURIComponent(requestedDate)}`);
        if (!response || response.error || response.success === false) {
            throw new Error(response?.message || response?.error || 'phase lookup failed');
        }
        const result = {
            phase: normalizeClassProgressPhase(response.phase),
            effectiveDate: response.effective_date || null,
            loadFailed: false
        };
        cache[cacheKey] = result;
        return { ...result };
    } catch (error) {
        console.error('[loadClassProgressPhaseForDate] failed:', error);
        return { phase: 'regular', effectiveDate: null, loadFailed: true };
    }
}

function setClassProgressPhaseSelection(phase) {
    const modalState = getClassProgressModalState();
    const selectedPhase = normalizeClassProgressPhase(phase);
    modalState.selectedPhase = selectedPhase;
    const meta = state.ui?.classProgressModalMeta;
    if (meta && String(meta.classId || '') === String(modalState.classId || '')
        && String(meta.date || '') === String(modalState.date || '')) {
        meta.selectedPhase = selectedPhase;
    }
}

function syncClassProgressPhaseDraftFromDom() {
    const select = document.getElementById('record-progress-phase-select');
    if (select) setClassProgressPhaseSelection(select.value);
}

function syncClassProgressPhaseToState(classId, effectiveDate, response = {}) {
    const cid = String(classId || '').trim();
    const date = normalizeClassroomDate(effectiveDate);
    if (!cid || !date) return false;

    const phase = normalizeClassProgressPhase(response.phase);
    const row = {
        id: response.id || null,
        class_id: cid,
        effective_date: response.effective_date || date,
        phase,
        updated_by_teacher_id: response.updated_by_teacher_id || null,
        updated_by_teacher_name: response.updated_by_teacher_name || null,
        created_at: response.created_at || null,
        updated_at: response.updated_at || null
    };
    const cache = getClassProgressPhaseCache();
    const cachePrefix = `${cid}|`;
    Object.keys(cache).forEach(cacheKey => {
        if (!cacheKey.startsWith(cachePrefix)) return;
        const cachedDate = cacheKey.slice(cachePrefix.length);
        if (cachedDate >= date) delete cache[cacheKey];
    });
    cache[`${cid}|${date}`] = {
        phase,
        effectiveDate: row.effective_date,
        loadFailed: false
    };

    const currentDate = String(state.db?.class_progress_date || '');
    const invalidInitialData = getClassProgressPhaseInitialDataInvalidMap();
    if (date === currentDate) {
        const rows = Array.isArray(state.db.class_progress_phases)
            ? state.db.class_progress_phases.slice()
            : [];
        const existingIndex = rows.findIndex(item => String(item?.class_id || '') === cid);
        if (existingIndex >= 0) rows[existingIndex] = row;
        else rows.push(row);
        state.db.class_progress_phases = rows;
        delete invalidInitialData[cid];
    } else if (currentDate && date < currentDate) {
        // Editing history can change the current as-of phase, so bypass the initial-data row next time.
        invalidInitialData[cid] = true;
    }
    return true;
}

function getClassProgressStatusLabel(status) {
    if (status === 'complete') return '완료';
    if (status === 'current') return '현재';
    return '미학습';
}

function renderClassProgressStatusChip(status) {
    return `<span class="ap-class-progress-status ap-class-progress-status--${apEscapeHtml(status)}">${apEscapeHtml(getClassProgressStatusLabel(status))}</span>`;
}

function getClassProgressCurrentItemIndex(group, selectedPaths) {
    const active = new Set(selectedPaths || []);
    const currentIndexes = (Array.isArray(group?.items) ? group.items : [])
        .map((candidate, index) => active.has(String(candidate?.canonicalPathKey || '')) ? index : -1)
        .filter(index => index >= 0);
    return currentIndexes.length ? Math.max(...currentIndexes) : -1;
}

function getClassProgressItemStatus(group, itemIndex, selectedPaths) {
    const currentIndex = getClassProgressCurrentItemIndex(group, selectedPaths);
    if (currentIndex < 0) return 'unlearned';
    if (itemIndex === currentIndex) return 'current';
    return itemIndex < currentIndex ? 'complete' : 'unlearned';
}

function setClassProgressCurrentUnit(groupKey, pathKey, selected) {
    const modalState = getClassProgressModalState();
    const key = String(groupKey || '');
    const path = String(pathKey || '');
    const group = (Array.isArray(modalState.groups) ? modalState.groups : [])
        .find(item => String(item?.key || '') === key);
    if (!group) return;

    const draft = new Set(getClassProgressSelectedPathDraft());
    (Array.isArray(group.items) ? group.items : []).forEach(item => {
        const candidatePath = String(item?.canonicalPathKey || '');
        if (candidatePath) draft.delete(candidatePath);
    });
    if (selected && path) draft.add(path);

    const ordered = [];
    (Array.isArray(modalState.groups) ? modalState.groups : []).forEach(candidateGroup => {
        (Array.isArray(candidateGroup?.items) ? candidateGroup.items : []).forEach(item => {
            const candidatePath = String(item?.canonicalPathKey || '');
            if (candidatePath && draft.has(candidatePath)) ordered.push(candidatePath);
        });
    });
    modalState.selectedPathDraft = ordered;
    rerenderClassProgressTextbookDetail();
}

function getClassProgressL1Groups(group, selectedPaths) {
    const buckets = new Map();
    group.items.forEach((item, index) => {
        const l1 = String(item.l1 || '').trim() || '미분류';
        if (!buckets.has(l1)) buckets.set(l1, { label: l1, items: [] });
        buckets.get(l1).items.push({
            item,
            index,
            status: getClassProgressItemStatus(group, index, selectedPaths)
        });
    });
    return Array.from(buckets.values());
}

function renderClassProgressCoursePanel(group, selectedPaths) {
    const selected = new Set(selectedPaths || []);
    const l1Groups = getClassProgressL1Groups(group, selectedPaths);
    const groupStats = group.items.reduce((stats, item, index) => {
        const status = getClassProgressItemStatus(group, index, selectedPaths);
        stats[status] += 1;
        return stats;
    }, { complete: 0, current: 0, unlearned: 0 });
    const groupStatus = groupStats.current > 0
        ? 'current'
        : groupStats.complete === group.items.length && group.items.length > 0
            ? 'complete'
            : 'unlearned';
    const groupOpen = groupStats.current > 0;

    const l1Html = l1Groups.map(bucket => {
        const stats = bucket.items.reduce((result, entry) => {
            result[entry.status] += 1;
            return result;
        }, { complete: 0, current: 0, unlearned: 0 });
        const l1Status = stats.current > 0
            ? 'current'
            : stats.complete === bucket.items.length && bucket.items.length > 0
                ? 'complete'
                : 'unlearned';
        const open = stats.current > 0;
        const itemHtml = bucket.items.map(({ item, index, status }) => {
            const pathKey = String(item.canonicalPathKey || '');
            const checked = status === 'current' ? ' checked' : '';
            const l1 = String(item.l1 || '');
            const l2 = String(item.l2 || '');
            const itemLabel = l2 || l1 || '-';
            return `<label class="ap-class-progress-unit ap-class-progress-unit--${apEscapeHtml(status)}">
                <input type="checkbox" class="record-unit-check" value="${apEscapeHtml(pathKey)}" data-canonical-path-key="${apEscapeHtml(pathKey)}" data-curriculum-key="${apEscapeHtml(String(item.curriculumKey || ''))}" data-level-key="${apEscapeHtml(String(item.level || ''))}" data-course-key="${apEscapeHtml(String(item.courseKey || ''))}" data-l1="${apEscapeHtml(l1)}" data-l2="${apEscapeHtml(l2)}"${checked} onchange="setClassProgressCurrentUnit(${classProgressJsArg(group.key)}, ${classProgressJsArg(pathKey)}, this.checked)">
                <span class="ap-class-progress-unit__main">
                    <span class="ap-class-progress-unit__index">${apEscapeHtml(String(index + 1))}</span>
                    <span class="ap-class-progress-unit__label">${apEscapeHtml(itemLabel)}</span>
                </span>
                ${renderClassProgressStatusChip(status)}
            </label>`;
        }).join('');
        return `<details class="ap-class-progress-subunit ap-class-progress-subunit--${apEscapeHtml(l1Status)}"${open ? ' open' : ''}>
            <summary>
                <span class="ap-class-progress-subunit__title">${apEscapeHtml(bucket.label)}</span>
                <span class="ap-class-progress-subunit__meta">${stats.complete}/${bucket.items.length} 완료</span>
                ${renderClassProgressStatusChip(l1Status)}
            </summary>
            <div class="ap-class-progress-unit-list">${itemHtml}</div>
        </details>`;
    }).join('');

    return `<details class="record-course-panel ap-class-progress-course ap-class-progress-course--${apEscapeHtml(groupStatus)}" data-progress-group="${apEscapeHtml(group.key)}"${groupOpen ? ' open' : ''}>
        <summary>
            <span class="ap-class-progress-course__title">${apEscapeHtml(getClassProgressCourseOptionLabel(group))}</span>
            <span class="ap-class-progress-course__meta">${groupStats.complete}/${group.items.length} 완료</span>
            ${renderClassProgressStatusChip(groupStatus)}
            <button type="button" class="btn apms-button apms-button--quiet ap-class-progress-course__remove" onclick="event.preventDefault();event.stopPropagation();removeClassProgressCourse(${classProgressJsArg(group.key)})">제거</button>
        </summary>
        <div class="ap-class-progress-subunit-list">${l1Html}</div>
    </details>`;
}

function getClassProgressTextbookStatus(tb) {
    return tb?.status === 'completed' ? 'complete' : 'current';
}

function getClassProgressTextbookGroupKey(tb) {
    const curriculumKey = String(tb?.progress_curriculum_key || tb?.progressCurriculumKey || '').trim();
    const levelKey = String(tb?.progress_level_key || tb?.progressLevelKey || '').trim();
    const courseKey = String(tb?.progress_course_key || tb?.progressCourseKey || '').trim();
    return curriculumKey && levelKey && courseKey ? [curriculumKey, levelKey, courseKey].join('|') : '';
}

function syncClassProgressTextbookBindingToState(item) {
    if (!item?.id) return;
    const textbookId = String(item.id);
    const replace = list => (Array.isArray(list) ? list : []).map(book =>
        String(book?.id || '') === textbookId ? { ...book, ...item } : book
    );
    if (Array.isArray(state.db?.class_textbooks)) state.db.class_textbooks = replace(state.db.class_textbooks);
    const modalState = getClassProgressModalState();
    modalState.allBooks = replace(modalState.allBooks);
    modalState.books = replace(modalState.books);
}

async function persistClassProgressTextbookBindings(textbookIds, group) {
    const modalState = getClassProgressModalState();
    const ids = Array.from(new Set((Array.isArray(textbookIds) ? textbookIds : [])
        .map(id => String(id || '').trim())
        .filter(Boolean)));
    if (!ids.length || !group) return true;

    const payload = {
        progress_curriculum_key: String(group.curriculumKey || ''),
        progress_level_key: String(group.level || ''),
        progress_course_key: String(group.courseKey || '')
    };
    const previousGroupKeys = new Set();

    for (const textbookId of ids) {
        const book = (modalState.allBooks || modalState.books || [])
            .find(item => String(item?.id || '') === textbookId);
        if (!book || book.isFallback) continue;
        const previousGroupKey = getClassProgressTextbookGroupKey(book);
        if (previousGroupKey && previousGroupKey !== group.key) previousGroupKeys.add(previousGroupKey);

        let response;
        try {
            response = await api.patch(`class-textbooks/${textbookId}`, payload);
        } catch (error) {
            console.error('[persistClassProgressTextbookBindings] failed:', error);
            toast('교재와 과정 연결 저장에 실패했습니다. 다시 시도해주세요.', 'warn');
            return false;
        }
        if (!response?.success || !response.item) {
            toast(response?.message || response?.error || '교재와 과정 연결 저장에 실패했습니다.', 'warn');
            return false;
        }
        syncClassProgressTextbookBindingToState(response.item);
    }

    // If rebinding moved the last textbook away from an old course, drop only
    // that orphan course from the current draft. Courses still used by another
    // textbook remain intact.
    previousGroupKeys.forEach(previousGroupKey => {
        const stillBound = (Array.isArray(modalState.books) ? modalState.books : [])
            .some(book => getClassProgressTextbookGroupKey(book) === previousGroupKey);
        if (stillBound) return;
        removeClassProgressGroupPathsFromDraft(previousGroupKey);
        modalState.activeGroupKeys = (Array.isArray(modalState.activeGroupKeys) ? modalState.activeGroupKeys : [])
            .filter(key => String(key || '') !== previousGroupKey);
    });
    return true;
}

function renderClassProgressTextbookRow(tb, progressInfo, selected) {
    const isCompleted = tb?.status === 'completed';
    const textbookId = String(tb?.id || '');
    const title = String(tb?.title || '');
    const progressText = String(progressInfo?.progressText || '').trim();
    const status = getClassProgressTextbookStatus(tb);
    const selectedClass = selected ? ' is-selected' : '';
    const checked = progressInfo?.isChecked ? ' checked' : '';
    const idAttr = apEscapeHtml(textbookId);
    const titleAttr = apEscapeHtml(title);
    const inputHtml = isCompleted
        ? `<div class="ap-class-progress-book__readonly">
            <span class="ap-class-progress-book__editor-date">${apEscapeHtml(tb?.start_date || '-')}</span>
            <span class="ap-class-progress-book__editor-value">${apEscapeHtml(progressText || '미기록')}</span>
        </div>`
        : `<label class="ap-class-progress-book__editor" onclick="event.stopPropagation()">
            <span class="ap-class-progress-book__editor-date">${apEscapeHtml(tb?.start_date || '-')}</span>
            <span class="ap-class-progress-book__editor-label">
            <input type="checkbox" class="record-tb-check" value="${idAttr}" data-title="${titleAttr}"${checked}>
                <span>진도</span>
            </span>
            ${selected
                ? `<span class="ap-class-progress-book__editor-value">${apEscapeHtml(progressText || '미기록')}</span>`
                : `<input type="hidden" class="record-tb-progress" id="progress_${idAttr}" value="${apEscapeHtml(progressText)}"> <span class="ap-class-progress-book__editor-value">${apEscapeHtml(progressText || '미기록')}</span>`}
        </label>`;
    return `<article class="ap-class-progress-book${selectedClass}" data-textbook-id="${idAttr}">
        <button type="button" class="ap-class-progress-book__select" aria-pressed="${selected ? 'true' : 'false'}" onclick="selectClassProgressTextbook(${classProgressJsArg(textbookId)})">
            <span class="ap-class-progress-book__topline">
                <strong class="ap-class-progress-book__title">${apEscapeHtml(title)}</strong>
                <span class="ap-class-progress-status ap-class-progress-status--${apEscapeHtml(status)}">${apEscapeHtml(getClassProgressStatusLabel(status === 'complete' ? 'complete' : 'current') === '완료' ? '완료' : '진행 중')}</span>
            </span>
        </button>
        ${inputHtml}
    </article>`;
}

function getClassProgressTextbookGroups() {
    const modalState = getClassProgressModalState();
    const books = Array.isArray(modalState.allBooks) && modalState.allBooks.length
        ? modalState.allBooks
        : (Array.isArray(modalState.books) ? modalState.books : []);
    return {
        active: books.filter(tb => tb?.status === 'active'),
        completed: books.filter(tb => tb?.status === 'completed'),
        hidden: books.filter(tb => tb?.status === 'hidden')
    };
}

const CLASS_PROGRESS_COURSE_TEXTBOOK_INPUT_IDS = Object.freeze({
    classId: 'class-progress-course-new-tb-class',
    title: 'class-progress-course-new-tb-title',
    startDate: 'class-progress-course-new-tb-start'
});

function renderClassProgressInlineAddForm() {
    const modalState = getClassProgressModalState();
    return renderTextbookInlineAddForm({
        classId: modalState.classId || '',
        date: modalState.date || getClassroomOperationDate(),
        submitAction: 'submitClassProgressTextbookAdd()',
        cancelAction: 'cancelClassProgressTextbookInlineAction()'
    });
}

function renderClassProgressTextbookPanel() {
    const modalState = getClassProgressModalState();
    const groups = getClassProgressTextbookGroups();
    const progressByTextbook = modalState.progressByTextbook || {};
    const selectedId = String(modalState.selectedTextbookId || '');
    const addHtml = modalState.inlineAddOpen ? renderClassProgressInlineAddForm() : '';

    // 교재 관리 모드: 모든 상태의 교재를 고르는 목록(ws-progress-books.js). 편집은 오른쪽(상세) 칸.
    if (modalState.manageMode && typeof renderWsProgressManageList === 'function') {
        return `${addHtml}${renderWsProgressManageList()}`;
    }

    const activeHtml = groups.active.length
        ? groups.active.map(tb => renderClassProgressTextbookRow(tb, progressByTextbook[String(tb.id)], String(tb.id) === selectedId)).join('')
        : '<div class="apms-empty ap-class-progress-empty">등록된 교재가 없습니다. 위의 "교재 추가"로 이 반의 교재를 등록하세요.</div>';
    const completedHtml = groups.completed.length
        ? `<details class="ap-class-progress-completed-books"${modalState.completedBooksOpen ? ' open' : ''}><summary><span>완료 교재</span><span>${groups.completed.length}</span></summary><div class="ap-class-progress-completed-list">${groups.completed.map(tb => renderClassProgressTextbookRow(tb, progressByTextbook[String(tb.id)], String(tb.id) === selectedId)).join('')}</div></details>`
        : '';
    return `${addHtml}${activeHtml}${completedHtml}`;
}

function renderClassProgressTextbookDetail(book) {
    const modalState = getClassProgressModalState();
    if (modalState.manageMode && typeof renderWsProgressTextbookEditor === 'function') {
        return renderWsProgressTextbookEditor(book);
    }
    const groups = Array.isArray(modalState.groups) ? modalState.groups : [];
    const selectedPaths = getClassProgressSelectedPathDraft();
    const meta = state.ui?.classProgressModalMeta || {};
    const progressInfo = modalState.progressByTextbook?.[String(book?.id || '')] || {};
    const activeKeys = new Set(Array.isArray(modalState.activeGroupKeys) ? modalState.activeGroupKeys : []);
    const selectedId = String(book?.id || '');
    const boundGroupKey = getClassProgressTextbookGroupKey(book);
    const hasAnyTextbookBinding = (Array.isArray(modalState.books) ? modalState.books : [])
        .some(item => !!getClassProgressTextbookGroupKey(item));
    const visibleGroups = groups.filter(group =>
        activeKeys.has(group.key) &&
        (boundGroupKey ? group.key === boundGroupKey : !hasAnyTextbookBinding)
    );
    const panels = visibleGroups.map(group => renderClassProgressCoursePanel(group, selectedPaths)).join('');
    const courseEmptyHtml = boundGroupKey
        ? '<div class="apms-empty ap-class-progress-course-empty">이 교재에 연결된 과정이 현재 진도에 없습니다. 과정 추가에서 다시 연결하세요.</div>'
        : '<div class="apms-empty ap-class-progress-course-empty">등록된 과정이 없습니다. 과정 추가를 눌러 선택하세요.</div>';
    const status = book ? getClassProgressTextbookStatus(book) : '';
    const statusLabel = status === 'complete' ? '완료' : '진행 중';
    const title = String(book?.title || '');
    const progressText = String(progressInfo.progressText || '').trim();
    const progressHtml = !book
        ? ''
        : status === 'complete'
            ? `<div class="ap-class-progress-detail-progress__row"><span class="apms-muted">교재 진도</span><strong>${apEscapeHtml(progressText || '미기록')}</strong></div>`
            : `<label class="ap-class-progress-detail-progress__row"><span class="apms-muted">교재 진도</span><input type="text" class="cls-input record-tb-progress" id="progress_${apEscapeHtml(selectedId)}" value="${apEscapeHtml(progressText)}" placeholder="예: p.10~25" aria-label="${apEscapeHtml(title)} 진도"></label>`;
    const headHtml = book
        ? `<div class="ap-class-progress-detail-head__main">
                <div class="ap-class-progress-detail-head__title">${apEscapeHtml(title)}</div>
                <div class="ap-class-progress-detail-head__meta">${apEscapeHtml(modalState.className || '')} · ${apEscapeHtml(meta.date || '')}</div>
            </div>
            <span class="ap-class-progress-status ap-class-progress-status--${apEscapeHtml(status)}">${statusLabel}</span>`
        : `<div class="ap-class-progress-detail-head__main">
                <div class="ap-class-progress-detail-head__title">등록된 교재가 없습니다</div>
                <div class="ap-class-progress-detail-head__meta">과정과 교재를 함께 추가할 수 있습니다.</div>
            </div>`;
    const courseAddHtml = renderClassProgressCourseAddControl();

    return `<div class="ap-class-progress-detail-inner" data-selected-textbook-id="${apEscapeHtml(selectedId)}">
        <div class="ap-class-progress-detail-head">
            ${headHtml}
        </div>
        ${book ? `<div class="ap-class-progress-detail-progress">${progressHtml}</div>` : ''}
        <section class="ap-class-progress-canonical">
            <div class="ap-class-progress-section-head">
                <div class="ap-class-progress-section-head__copy">
                    <h3>현재 수업 진도</h3>
                    <span>${apEscapeHtml(meta.date || '')}${meta.gradeKey ? ` · ${apEscapeHtml(String(meta.gradeKey))}` : ''}</span>
                </div>
                <div class="ap-class-progress-section-actions">
                    ${renderClassProgressPhaseSelect()}
                    ${modalState.courseAddOpen ? '' : courseAddHtml}
                </div>
            </div>
            ${modalState.courseAddOpen ? courseAddHtml : ''}
            <div id="record-progress-course-panels">${panels || courseEmptyHtml}</div>
        </section>
    </div>`;
}

function renderClassProgressPhaseSelect() {
    const modalState = getClassProgressModalState();
    const disabled = modalState.phaseLoadFailed || state.ui?.classProgressModalMeta?.phaseLoadFailed;
    const selected = normalizeClassProgressPhase(
        modalState.selectedPhase ?? state.ui?.classProgressModalMeta?.selectedPhase
    );
    const options = CLASS_PROGRESS_PHASE_OPTIONS.map(option =>
        `<option value="${option.key}"${option.key === selected ? ' selected' : ''}>${option.label}</option>`
    ).join('');
    return `<select id="record-progress-phase-select" class="cls-input ap-class-progress-phase-select" aria-label="수업 상태"${disabled ? ' disabled' : ''} onchange="setClassProgressPhaseSelection(this.value)">${options}</select>`;
}

function renderClassProgressCourseAddControl() {
    const modalState = getClassProgressModalState();
    if (!modalState.courseAddOpen) {
        return `<div class="ap-class-progress-course-add ap-class-progress-course-add--compact" id="record-progress-course-add">
            <button type="button" class="btn apms-button apms-button--quiet" aria-expanded="false" aria-controls="record-progress-course-select" onclick="toggleClassProgressCourseAdd()">과정 추가</button>
        </div>`;
    }

    const gradeKey = String(state.ui?.classProgressModalMeta?.gradeKey || modalState.gradeKey || '');
    const groups = getClassProgressSelectableCourseGroups(
        modalState.groups,
        gradeKey,
        !!modalState.courseAddShowAll
    );
    const activeKeys = new Set(Array.isArray(modalState.activeGroupKeys) ? modalState.activeGroupKeys : []);
    const selectedGroupKey = String(modalState.courseAddSelectedGroupKey || '');
    const options = groups.map(group => `<option value="${apEscapeHtml(group.key)}"${group.key === selectedGroupKey ? ' selected' : ''}>${apEscapeHtml(getClassProgressCourseOptionLabel(group))}</option>`).join('');
    const selectedBookIds = new Set(Array.isArray(modalState.courseAddBookIds) ? modalState.courseAddBookIds.map(String) : []);
    const activeBooks = (Array.isArray(modalState.books) ? modalState.books : [])
        .filter(book => book?.status === 'active' && !book?.isFallback);
    const bookOptions = activeBooks.length
        ? activeBooks.map(book => {
            const bookId = String(book.id || '');
            return `<label class="ap-class-progress-course-book-option">
                <input type="checkbox" class="ap-class-progress-course-book-choice" value="${apEscapeHtml(bookId)}"${selectedBookIds.has(bookId) ? ' checked' : ''} onchange="setClassProgressCourseBookSelected(${classProgressJsArg(bookId)}, this.checked)">
                <span>${apEscapeHtml(String(book.title || '이름 없는 교재'))}</span>
            </label>`;
        }).join('')
        : '<div class="apms-empty">선택 가능한 진행 중 교재가 없습니다.</div>';
    const isMiddle = /^중[1-3]$/.test(gradeKey);
    const catalogButton = isMiddle
        ? `<button type="button" class="btn apms-button apms-button--quiet" aria-expanded="${modalState.courseAddShowAll ? 'true' : 'false'}" onclick="toggleClassProgressCourseCatalog()">${modalState.courseAddShowAll ? '기본 범위 보기' : '교육과정 더보기'}</button>`
        : '';
    const newTextbookHtml = modalState.courseAddNewTextbookOpen
        ? `<div id="class-progress-course-textbook-inline">${renderTextbookInlineAddForm({
            classId: modalState.classId || '',
            date: modalState.courseAddNewTextbookStartDate || modalState.date || getClassroomOperationDate(),
            title: modalState.courseAddNewTextbookTitle || '',
            formId: 'class-progress-course-textbook-form',
            inputIds: CLASS_PROGRESS_COURSE_TEXTBOOK_INPUT_IDS,
            showSubmit: false,
            cancelAction: 'cancelClassProgressInlineNewTextbook()'
        })}</div>`
        : '';

    return `<div class="ap-class-progress-course-add ap-class-progress-course-add--panel" id="record-progress-course-add">
        <div class="ap-class-progress-course-add__field">
            <label for="record-progress-course-select">과정</label>
            <select id="record-progress-course-select" class="cls-input" aria-label="과정 선택" onchange="setClassProgressCourseSelection(this.value)">
                <option value="">과정 선택…</option>${options}
            </select>
        </div>
        <div class="ap-class-progress-course-add__books">
            <strong>사용 교재</strong>
            <div class="ap-class-progress-course-add__book-list">${bookOptions}</div>
        </div>
        <div class="ap-class-progress-course-add__secondary-actions">
            ${catalogButton}
            <button type="button" class="btn apms-button apms-button--quiet" aria-expanded="${modalState.courseAddNewTextbookOpen ? 'true' : 'false'}" onclick="toggleClassProgressInlineNewTextbook()">${modalState.courseAddNewTextbookOpen ? '새 교재 입력 닫기' : '+ 새 교재 등록'}</button>
        </div>
        ${newTextbookHtml}
        <div class="ap-class-progress-course-add__actions">
            <button type="button" class="btn apms-button apms-button--quiet" onclick="cancelClassProgressCourseAdd()">취소</button>
            <button type="button" class="btn apms-button apms-button--primary btn-primary" onclick="applyClassProgressCourseAndTextbooks()">적용</button>
        </div>
    </div>`;
}

function selectClassProgressTextbook(textbookId) {
    const modalState = getClassProgressModalState();
    const selectedId = String(textbookId || '');
    const book = (modalState.books || []).find(item => String(item?.id || '') === selectedId);
    if (!book) return;
    const completedPanel = document.querySelector('.ap-class-progress-completed-books');
    if (completedPanel) modalState.completedBooksOpen = !!completedPanel.open;
    syncClassProgressTextbookDraftsFromDom();
    syncClassProgressUnitDraftsFromDom();
    modalState.selectedTextbookId = selectedId;
    modalState.courseAddOpen = false;
    renderClassProgressTextbookPanelInPlace(false);
    const detail = document.getElementById('record-progress-detail');
    if (detail) detail.innerHTML = renderClassProgressTextbookDetail(book);
    if (typeof scrollWsProgressDetailIntoView === 'function') scrollWsProgressDetailIntoView();
}

function rerenderClassProgressTextbookDetail() {
    const modalState = getClassProgressModalState();
    const books = Array.isArray(modalState.books) ? modalState.books : [];
    let selectedBook = books.find(item => String(item?.id || '') === String(modalState.selectedTextbookId || '')) || null;
    if (!selectedBook && books.length) {
        // 교재 관리 모드에서 숨김·삭제한 교재가 선택돼 있었다면 진도 입력으로 돌아올 때 보이는 교재로 옮긴다.
        selectedBook = books.find(item => item?.status === 'active') || books[0];
        modalState.selectedTextbookId = String(selectedBook.id || '');
    }
    const detail = document.getElementById('record-progress-detail');
    if (detail) detail.innerHTML = renderClassProgressTextbookDetail(selectedBook);
}

function toggleClassProgressCourseAdd() {
    const modalState = getClassProgressModalState();
    syncClassProgressTextbookDraftsFromDom();
    syncClassProgressUnitDraftsFromDom();
    syncClassProgressPhaseDraftFromDom();
    syncClassProgressCourseAddDraftFromDom();
    const willOpen = !modalState.courseAddOpen;
    modalState.courseAddOpen = willOpen;
    if (willOpen && (!Array.isArray(modalState.courseAddBookIds) || modalState.courseAddBookIds.length === 0)) {
        const selectedBook = (Array.isArray(modalState.books) ? modalState.books : [])
            .find(book => String(book?.id || '') === String(modalState.selectedTextbookId || ''));
        if (selectedBook?.status === 'active' && !selectedBook?.isFallback && selectedBook?.id) {
            modalState.courseAddBookIds = [String(selectedBook.id)];
        }
    }
    rerenderClassProgressTextbookDetail();
}

function syncClassProgressCourseAddDraftFromDom() {
    const modalState = getClassProgressModalState();
    const select = document.getElementById('record-progress-course-select');
    if (select) modalState.courseAddSelectedGroupKey = String(select.value || '');

    const selectedBookIds = document.querySelectorAll('.ap-class-progress-course-book-choice:checked');
    if (selectedBookIds) {
        modalState.courseAddBookIds = Array.from(selectedBookIds)
            .map(input => String(input.value || ''))
            .filter(Boolean);
    }

    const titleInput = document.getElementById(CLASS_PROGRESS_COURSE_TEXTBOOK_INPUT_IDS.title);
    if (titleInput) modalState.courseAddNewTextbookTitle = String(titleInput.value || '');
    const startInput = document.getElementById(CLASS_PROGRESS_COURSE_TEXTBOOK_INPUT_IDS.startDate);
    if (startInput) modalState.courseAddNewTextbookStartDate = String(startInput.value || '');
}

function setClassProgressCourseSelection(groupKey) {
    const modalState = getClassProgressModalState();
    const key = String(groupKey || '');
    modalState.courseAddSelectedGroupKey = key;

    // Changing the course must never erase a teacher's textbook checkboxes.
    // Merge already-bound books into the current draft instead of replacing it.
    const selectedIds = new Set(
        (Array.isArray(modalState.courseAddBookIds) ? modalState.courseAddBookIds : [])
            .map(id => String(id || ''))
            .filter(Boolean)
    );
    (Array.isArray(modalState.books) ? modalState.books : [])
        .filter(book => getClassProgressTextbookGroupKey(book) === key)
        .forEach(book => {
            const id = String(book?.id || '');
            if (id) selectedIds.add(id);
        });
    modalState.courseAddBookIds = Array.from(selectedIds);
    document.querySelectorAll('.ap-class-progress-course-book-choice').forEach(input => {
        input.checked = selectedIds.has(String(input.value || ''));
    });
}

function setClassProgressCourseBookSelected(textbookId, selected) {
    const modalState = getClassProgressModalState();
    const id = String(textbookId || '');
    const selectedIds = new Set(Array.isArray(modalState.courseAddBookIds) ? modalState.courseAddBookIds.map(String) : []);
    if (selected && id) selectedIds.add(id);
    else selectedIds.delete(id);
    modalState.courseAddBookIds = Array.from(selectedIds);
}

function toggleClassProgressCourseCatalog() {
    syncClassProgressCourseAddDraftFromDom();
    const modalState = getClassProgressModalState();
    modalState.courseAddShowAll = !modalState.courseAddShowAll;
    const control = document.getElementById('record-progress-course-add');
    if (control) control.outerHTML = renderClassProgressCourseAddControl();
}

function toggleClassProgressInlineNewTextbook() {
    syncClassProgressCourseAddDraftFromDom();
    const modalState = getClassProgressModalState();
    modalState.courseAddNewTextbookOpen = !modalState.courseAddNewTextbookOpen;
    const control = document.getElementById('record-progress-course-add');
    if (control) control.outerHTML = renderClassProgressCourseAddControl();
}

function cancelClassProgressInlineNewTextbook() {
    const modalState = getClassProgressModalState();
    modalState.courseAddNewTextbookOpen = false;
    modalState.courseAddNewTextbookTitle = '';
    modalState.courseAddNewTextbookStartDate = String(modalState.date || getClassroomOperationDate());
    const control = document.getElementById('record-progress-course-add');
    if (control) control.outerHTML = renderClassProgressCourseAddControl();
}

function cancelClassProgressCourseAdd() {
    const modalState = getClassProgressModalState();
    syncClassProgressTextbookDraftsFromDom();
    syncClassProgressUnitDraftsFromDom();
    syncClassProgressPhaseDraftFromDom();
    modalState.courseAddOpen = false;
    modalState.courseAddShowAll = false;
    modalState.courseAddSelectedGroupKey = '';
    modalState.courseAddBookIds = [];
    modalState.courseAddNewTextbookOpen = false;
    modalState.courseAddNewTextbookTitle = '';
    modalState.courseAddNewTextbookStartDate = String(modalState.date || getClassroomOperationDate());
    rerenderClassProgressTextbookDetail();
}

function applyClassProgressCourseAndTextbooks() {
    syncClassProgressUnitDraftsFromDom();
    syncClassProgressCourseAddDraftFromDom();
    const modalState = getClassProgressModalState();
    const classId = String(modalState.classId || '');
    const date = String(modalState.date || '');
    const groupKey = String(modalState.courseAddSelectedGroupKey || '');
    const group = (modalState.groups || []).find(item =>
        String(item?.key || '') === groupKey && item?.curriculumKey === '2022'
    );
    if (!group) return toast('과정을 선택하세요.', 'warn');

    const draft = {
        classId,
        date,
        groupKey,
        curriculumKey: String(group.curriculumKey || ''),
        levelKey: String(group.level || ''),
        courseKey: String(group.courseKey || ''),
        selectedBookIds: Array.isArray(modalState.courseAddBookIds) ? modalState.courseAddBookIds.map(String) : [],
        newTextbookTitle: modalState.courseAddNewTextbookOpen
            ? String(modalState.courseAddNewTextbookTitle || '').trim()
            : '',
        newTextbookStartDate: String(modalState.courseAddNewTextbookStartDate || date || getClassroomOperationDate()),
        activeGroupKeys: Array.isArray(modalState.activeGroupKeys) ? modalState.activeGroupKeys.slice() : [],
        selectedPathDraft: getClassProgressSelectedPathDraft().slice()
    };

    if (draft.newTextbookTitle) {
        if (typeof handleAddTextbook !== 'function') return toast('교재관리 기능을 불러오지 못했습니다.', 'warn');
        return applyClassProgressCourseWithNewTextbook(draft, group);
    }

    return applyClassProgressCourseAndTextbookDraft(draft);
}

// 과정 선택 + 새 교재 등록 + 기존 교재 연결을 한 번에. 요청 순서·payload는 예전과 같다
// (POST class-textbooks(과정 연결 포함) → 기존 교재마다 PATCH 연결). 끝나면 loadData·모달 재오픈 없이 같은 자리에서 그린다.
async function applyClassProgressCourseWithNewTextbook(draft, group) {
    const binding = {
        progress_curriculum_key: String(draft.curriculumKey || ''),
        progress_level_key: String(draft.levelKey || ''),
        progress_course_key: String(draft.courseKey || '')
    };
    const added = await handleAddTextbook({
        inputIds: CLASS_PROGRESS_COURSE_TEXTBOOK_INPUT_IDS,
        binding,
        deferRefresh: true
    });
    if (!added) return false;
    const addedTextbookId = String(added.id || '');
    // 새 교재가 화면 상태(books·초안)에 들어오게 한 뒤, 이미 과정에 연결해 만든 새 교재는 다시 PATCH하지 않는다.
    if (typeof refreshClassProgressTextbooksFromDb === 'function') {
        refreshClassProgressTextbooksFromDb({ deferRender: true });
    }
    const existingBookIds = Array.from(new Set(
        (Array.isArray(draft.selectedBookIds) ? draft.selectedBookIds : [])
            .map(id => String(id || '').trim())
            .filter(id => id && id !== addedTextbookId)
    ));
    const bindingSaved = await persistClassProgressTextbookBindings(existingBookIds, group);
    if (!bindingSaved) {
        // 새 교재는 이미 만들어졌다. 같은 이름으로 다시 만들지 않도록 입력을 비우고 목록에 보이게 한다.
        const modalState = getClassProgressModalState();
        modalState.courseAddNewTextbookOpen = false;
        modalState.courseAddNewTextbookTitle = '';
        modalState.courseAddBookIds = existingBookIds.concat(addedTextbookId ? [addedTextbookId] : []);
        if (typeof refreshClassProgressTextbooksFromDb === 'function') refreshClassProgressTextbooksFromDb({});
        return false;
    }
    return applyClassProgressCourseAndTextbookDraft({
        ...draft,
        addedTextbookId,
        selectedBookIds: existingBookIds,
        skipBindingPersist: true
    });
}

async function applyClassProgressCourseAndTextbookDraft(draft = {}) {
    const modalState = getClassProgressModalState();
    if (String(draft.classId || '') !== String(modalState.classId || '')
        || String(draft.date || '') !== String(modalState.date || '')) return false;
    const groupKey = String(draft.groupKey || '');
    const group = (modalState.groups || []).find(item =>
        String(item?.key || '') === groupKey && item?.curriculumKey === '2022'
    );
    if (!group) return false;

    const selectedBookIds = new Set((Array.isArray(draft.selectedBookIds) ? draft.selectedBookIds : []).map(String));
    const addedTextbookId = String(draft.addedTextbookId || '');
    if (addedTextbookId) selectedBookIds.add(addedTextbookId);
    const bindingSaved = draft.skipBindingPersist
        ? true
        : await persistClassProgressTextbookBindings(Array.from(selectedBookIds), group);
    if (!bindingSaved) return false;

    if (!Array.isArray(modalState.activeGroupKeys)) modalState.activeGroupKeys = [];
    const root = document.getElementById('record-progress-course-panels');
    const alreadyRendered = root && Array.from(root.querySelectorAll('[data-progress-group]'))
        .some(node => String(node.getAttribute('data-progress-group') || '') === groupKey);
    if (!modalState.activeGroupKeys.includes(groupKey)) modalState.activeGroupKeys.push(groupKey);
    if (root && !alreadyRendered) {
        root.querySelector('.ap-class-progress-course-empty')?.remove();
        root.insertAdjacentHTML('beforeend', renderClassProgressCoursePanel(group, getClassProgressSelectedPathDraft()));
    }

    if (!modalState.progressByTextbook) modalState.progressByTextbook = {};
    selectedBookIds.forEach(textbookId => {
        if (modalState.progressByTextbook[textbookId]) modalState.progressByTextbook[textbookId].isChecked = true;
    });
    document.querySelectorAll('.record-tb-check').forEach(input => {
        if (selectedBookIds.has(String(input.value || ''))) input.checked = true;
    });

    modalState.courseAddOpen = false;
    modalState.courseAddShowAll = false;
    modalState.courseAddSelectedGroupKey = '';
    modalState.courseAddBookIds = [];
    modalState.courseAddNewTextbookOpen = false;
    modalState.courseAddNewTextbookTitle = '';
    modalState.courseAddNewTextbookStartDate = String(modalState.date || getClassroomOperationDate());
    syncClassProgressTextbookDraftsFromDom();
    renderClassProgressTextbookPanelInPlace(false);

    const selectedBook = (modalState.books || []).find(item => String(item?.id || '') === String(modalState.selectedTextbookId || ''));
    const detail = document.getElementById('record-progress-detail');
    if (detail) detail.innerHTML = renderClassProgressTextbookDetail(selectedBook);
    return true;
}

function openClassProgressTextbookAdd(cid) {
    const modalState = getClassProgressModalState();
    if (String(modalState.classId || '') !== String(cid)) return;
    modalState.inlineAddOpen = !modalState.inlineAddOpen;
    renderClassProgressTextbookPanelInPlace();
    if (modalState.inlineAddOpen) document.getElementById('new-tb-title')?.focus?.();
}

// 진도 입력 ↔ 교재 관리 모드 전환. 같은 모달 안에서 목록 열과 상세 열만 바뀌고, 입력 중이던 진도 초안은 그대로 둔다.
function openClassProgressTextbookManage(cid) {
    const modalState = getClassProgressModalState();
    if (String(modalState.classId || '') !== String(cid)) return;
    if (modalState.manageMode && typeof hasPendingWsProgressTextbookEdit === 'function' && hasPendingWsProgressTextbookEdit()
        && !window.confirm('저장하지 않은 교재 수정이 있습니다. 저장하지 않고 진도 입력으로 돌아갈까요?')) return;
    syncClassProgressTextbookDraftsFromDom();
    syncClassProgressUnitDraftsFromDom();
    syncClassProgressPhaseDraftFromDom();
    syncClassProgressCourseAddDraftFromDom();
    modalState.inlineAddOpen = false;
    modalState.manageMode = !modalState.manageMode;
    rerenderClassProgressTextbookDetail();
    renderClassProgressTextbookPanelInPlace(false);
}

function renderClassProgressTextbookPanelInPlace(syncDrafts = true) {
    const root = document.getElementById('record-progress-books-panel');
    if (syncDrafts) syncClassProgressTextbookDraftsFromDom();
    if (root) root.innerHTML = renderClassProgressTextbookPanel();
    const modalState = getClassProgressModalState();
    const addToggle = document.querySelector('[data-class-progress-add-toggle]');
    const manageToggle = document.querySelector('[data-class-progress-manage-toggle]');
    if (addToggle) addToggle.setAttribute('aria-pressed', modalState.inlineAddOpen ? 'true' : 'false');
    if (manageToggle) manageToggle.setAttribute('aria-pressed', modalState.manageMode ? 'true' : 'false');
    const shell = document.querySelector('.ap-class-progress-modal');
    if (shell && typeof shell.setAttribute === 'function') shell.setAttribute('data-ws-mode', modalState.manageMode ? 'manage' : 'progress');
    const heading = document.querySelector('[data-class-progress-books-title]');
    if (heading) heading.textContent = modalState.manageMode ? '교재 관리' : '교재별 진도';
    if (shell) {
        const title = document.getElementById('modal-title');
        if (title) title.textContent = modalState.manageMode ? '교재 관리' : '진도관리';
        const meta = shell.querySelector('.ap-class-progress-context__meta');
        if (meta) meta.textContent = modalState.manageMode ? '교재 관리' : `현재 수업 진도 · ${modalState.date || ''}`;
    }
}

function syncClassProgressTextbookDraftsFromDom() {
    const modalState = getClassProgressModalState();
    if (!modalState.progressByTextbook) modalState.progressByTextbook = {};
    document.querySelectorAll('.ap-class-progress-book').forEach(node => {
        const textbookId = String(node.getAttribute('data-textbook-id') || '');
        if (!textbookId) return;
        const input = node.querySelector('.record-tb-progress');
        const checkbox = node.querySelector('.record-tb-check');
        if (!input && !checkbox) return;
        modalState.progressByTextbook[textbookId] = {
            progressText: input ? String(input.value || '').trim() : String(modalState.progressByTextbook[textbookId]?.progressText || ''),
            isChecked: checkbox ? !!checkbox.checked : !!modalState.progressByTextbook[textbookId]?.isChecked
        };
    });
    const selectedId = String(modalState.selectedTextbookId || '');
    const selectedInput = document.querySelector('#record-progress-detail .record-tb-progress');
    if (selectedId && selectedInput) {
        if (!modalState.progressByTextbook[selectedId]) modalState.progressByTextbook[selectedId] = {};
        modalState.progressByTextbook[selectedId].progressText = String(selectedInput.value || '').trim();
    }
}

function cancelClassProgressTextbookInlineAction() {
    const modalState = getClassProgressModalState();
    modalState.inlineAddOpen = false;
    renderClassProgressTextbookPanelInPlace();
}

// 교재 추가·상태 변경·삭제는 textbook.js의 handleAdd/Patch/DeleteTextbook 한 벌이다.
function submitClassProgressTextbookAdd() {
    if (typeof handleAddTextbook !== 'function') return toast('교재관리 기능을 불러오지 못했습니다.', 'warn');
    return handleAddTextbook();
}

// 상태 버튼(완료 처리·숨김·복구). payload는 예전 숨은 입력칸 방식과 같다: 저장된 제목·시작일·종료일 + status.
function submitClassProgressTextbookPatch(textbookId, targetStatus) {
    const modalState = getClassProgressModalState();
    const tb = (modalState.allBooks || []).find(item => String(item?.id || '') === String(textbookId));
    if (!tb || tb.isFallback || typeof patchTextbookWithPayload !== 'function') return;
    const status = String(targetStatus || 'active');
    const payload = {
        title: String(tb.title || '').trim(),
        start_date: String(tb.start_date || ''),
        end_date: String(tb.end_date || ''),
        status
    };
    if (!payload.title) return toast('교재명을 입력하세요.', 'warn');
    if (status === 'active') payload.clear_end_date = true;
    return patchTextbookWithPayload(String(textbookId), payload, true);
}

function submitClassProgressTextbookDelete(textbookId) {
    const modalState = getClassProgressModalState();
    const tb = (modalState.allBooks || []).find(item => String(item?.id || '') === String(textbookId));
    if (!tb || tb.isFallback || typeof handleDeleteTextbook !== 'function') return;
    return handleDeleteTextbook(String(textbookId));
}

async function removeClassProgressCourse(groupKey) {
    const modalState = getClassProgressModalState();
    syncClassProgressUnitDraftsFromDom();
    const key = String(groupKey || '');
    if (!key) return;

    const selectedBookId = String(modalState.selectedTextbookId || '');
    const selectedBook = (Array.isArray(modalState.books) ? modalState.books : [])
        .find(book => String(book?.id || '') === selectedBookId) || null;
    const isSelectedBookBinding = selectedBook && getClassProgressTextbookGroupKey(selectedBook) === key;

    if (isSelectedBookBinding && !selectedBook.isFallback) {
        let response;
        try {
            response = await api.patch(`class-textbooks/${selectedBookId}`, {
                progress_curriculum_key: '',
                progress_level_key: '',
                progress_course_key: ''
            });
        } catch (error) {
            console.error('[removeClassProgressCourse] failed:', error);
            toast('현재 교재의 과정 연결 해제에 실패했습니다.', 'warn');
            return;
        }
        if (!response?.success || !response.item) {
            toast(response?.message || response?.error || '현재 교재의 과정 연결 해제에 실패했습니다.', 'warn');
            return;
        }
        syncClassProgressTextbookBindingToState(response.item);
    }

    const stillBound = (Array.isArray(modalState.books) ? modalState.books : [])
        .some(book => getClassProgressTextbookGroupKey(book) === key);
    if (!stillBound) {
        removeClassProgressGroupPathsFromDraft(key);
        modalState.activeGroupKeys = (Array.isArray(modalState.activeGroupKeys) ? modalState.activeGroupKeys : [])
            .filter(item => String(item) !== key);
    }

    renderClassProgressTextbookPanelInPlace(false);
    rerenderClassProgressTextbookDetail();
}

// options.mode: 'manage'면 교재 관리 모드로 연다. options.classScope: 'all'이면 반 탭에 모든 반을 올린다(서랍 "교재관리").
// options.textbookId / options.addOpen: 교재 관리 모드에서 미리 고를 교재, 추가 폼을 열어 둘지.
async function openClassRecordModal(cid, requestedDate, options = {}) {
    const wantManage = options?.mode === 'manage';
    const classScope = options?.classScope === 'all' ? 'all' : '';
    const previousModalState = state.ui?.classProgressModalState;
    const openProgressModal = typeof document.querySelector === 'function'
        ? document.querySelector('.ap-class-progress-modal') : null;
    const switchingClass = !!(openProgressModal && previousModalState?.classId
        && String(previousModalState.classId) !== String(cid));
    const previousTabsLeft = switchingClass
        ? (openProgressModal.querySelector('.ap-class-progress-class-tabs')?.scrollLeft || 0) : 0;
    if (typeof setModalReturnView === 'function') {
        // 서랍에서 연 교재 관리는 닫으면 대시보드로, 반 화면에서 연 진도는 그 반 화면으로 돌아간다.
        setModalReturnView(classScope === 'all' ? { type: 'dashboard' } : { type: 'classDetail', classId: cid });
    }
    const cls = state.db.classes.find(c => String(c.id) === String(cid));
    const todayStr = normalizeClassroomDate(requestedDate) || getClassroomOperationDate();
    if (!cls) return;

    if (!state.ui) state.ui = {};
    const requestId = Number(state.ui.classProgressModalRequestId || 0) + 1;
    state.ui.classProgressModalRequestId = requestId;
    state.ui.classProgressModalState = { classId: String(cid), date: todayStr, loading: true, classScope };
    state.ui.classProgressModalMeta = { classId: String(cid), date: todayStr, loading: true };

    if (switchingClass) {
        // Keep the existing modal and class strip steady. Never show the old class data as the new class.
        openProgressModal.classList.add('is-class-switching');
        openProgressModal.setAttribute('aria-busy', 'true');
        const title = openProgressModal.querySelector('.ap-class-progress-context__title');
        if (title) title.textContent = apmsClassLabel(cls, getClassProgressAssignedClasses(cid)).text;
        const teacherNode = openProgressModal.querySelector('.ap-class-progress-context__teacher');
        if (teacherNode) teacherNode.textContent = cls.teacher_name ? `담당 ${String(cls.teacher_name).trim()}` : '';
        const subtitle = openProgressModal.querySelector('.ap-class-progress-context__meta');
        if (subtitle) subtitle.textContent = wantManage ? '교재 관리' : '현재 수업 진도 · ' + todayStr;
        const tabs = openProgressModal.querySelector('.ap-class-progress-class-tabs');
        if (tabs) tabs.querySelectorAll('.ap-class-progress-class-tab').forEach(button => {
            const selected = button.getAttribute('data-class-id') === String(cid);
            button.classList.toggle('is-active', selected);
            button.setAttribute('aria-pressed', selected ? 'true' : 'false');
            button.disabled = true;
        });
        const layout = openProgressModal.querySelector('.apms-workspace');
        if (layout) layout.innerHTML = '<div class="ap-class-progress-switch-loading" role="status">선택한 반의 진도를 불러오는 중…</div>';
        openProgressModal.querySelectorAll('[data-ws-footer]').forEach(node => { node.hidden = true; });
    } else {
        showModal(wantManage ? '교재 관리' : '진도관리', '<div style="padding:28px;text-align:center;color:var(--secondary);font-size:13px;">지속형 진도 상태를 불러오는 중…</div>');
    }
    const [resolvedProgress, dailyState, phaseState] = await Promise.all([
        loadClassProgressForDate(cid, todayStr),
        loadClassDailyRecordForDate(cid, todayStr),
        loadClassProgressPhaseForDate(cid, todayStr)
    ]);
    if (Number(state.ui.classProgressModalRequestId || 0) !== requestId) return;
    const allTextbooks = state.db.class_textbooks || [];
    const classBooks = allTextbooks.filter(tb => String(tb.class_id) === String(cid));
    const activeBooks = classBooks.filter(tb => tb.status === 'active');
    const completedBooks = classBooks.filter(tb => tb.status === 'completed');
    let visibleBooks = activeBooks.concat(completedBooks);
    if (visibleBooks.length === 0 && cls?.textbook) visibleBooks = [{ id: 'fallback', title: cls.textbook, status: 'active', isFallback: true }];
    const modalBooks = classBooks.concat(visibleBooks.filter(tb => tb?.isFallback));

    const existingRecord = dailyState.record || (state.db.class_daily_records || []).find(r =>
        String(r.class_id) === String(cid) && String(r.date || '') === String(todayStr)
    ) || null;
    // 교재별 페이지 진도는 기존 화면처럼 선택 날짜 이전의 최신 일지를 fallback으로 복원한다.
    // 특이사항은 날짜별 일지이므로 exact record에서만 복원해 새 날짜에 메모를 복사하지 않는다.
    const textbookRecord = existingRecord || (state.db.class_daily_records || [])
        .filter(record => String(record.class_id) === String(cid) && String(record.date || '') <= String(todayStr))
        .sort((a, b) =>
            String(b.date || '').localeCompare(String(a.date || '')) ||
            String(b.updated_at || '').localeCompare(String(a.updated_at || '')) ||
            String(b.id || '').localeCompare(String(a.id || ''))
        )[0] || null;
    const existingProgress = dailyState.record && String(textbookRecord?.id || '') === String(dailyState.record.id || '')
        ? dailyState.progress
        : textbookRecord
            ? (state.db.class_daily_progress || []).filter(p => String(p.record_id) === String(textbookRecord.id))
        : [];
    
    const progressByTextbook = {};
    visibleBooks.forEach(tb => {
        const prevP = existingProgress.find(p => String(p.textbook_id) === String(tb.id) || (tb.id === 'fallback' && p.textbook_title_snapshot === tb.title));
        const progVal = prevP ? prevP.progress_text : '';
        progressByTextbook[String(tb.id)] = { progressText: progVal, isChecked: !!(prevP || progVal) };
    });

    const rawNote = existingRecord ? (existingRecord.special_note || '') : '';
    const exactLegacy = parseLegacyClassProgressNote(rawNote);
    const fallbackLegacy = resolvedProgress.legacy_record
        ? parseLegacyClassProgressNote(resolvedProgress.legacy_record.special_note)
        : { line: '', text: '', units: [] };
    const legacyFallback = !resolvedProgress.snapshot && (exactLegacy.text || fallbackLegacy.text)
        ? (exactLegacy.text ? exactLegacy : fallbackLegacy)
        : null;
    const prevNote = stripLegacyClassProgressNote(rawNote);
    const savedItems = Array.isArray(resolvedProgress.items) ? resolvedProgress.items : [];
    const savedPaths = savedItems.map(getClassProgressItemPath).filter(Boolean);
    const groups = getClassProgressCourseGroups();
    const savedGroupKeys = new Set(savedItems.map(getClassProgressItemGroupKey).filter(Boolean));
    const gradeKey = _getClassGradeKey(cls);
    if (!state.ui) state.ui = {};
    state.ui.classProgressModalGroups = groups;
    state.ui.classProgressModalMeta = {
        classId: String(cid),
        date: todayStr,
        legacyLine: exactLegacy.line,
        legacyFallbackLine: legacyFallback ? legacyFallback.line : '',
        hasStructuredSnapshot: !!resolvedProgress.snapshot,
        previousNote: prevNote,
        dailyLoadFailed: !!dailyState.loadFailed,
        loadedPhase: phaseState.phase,
        selectedPhase: phaseState.phase,
        phaseLoadFailed: !!phaseState.loadFailed,
        gradeKey
    };

    const boundGroupKeys = new Set(
        visibleBooks.map(getClassProgressTextbookGroupKey).filter(Boolean)
    );
    const activeKeys = new Set(groups
        .filter(group => savedGroupKeys.has(group.key) || boundGroupKeys.has(group.key))
        .map(group => group.key));
    const selectedPathDraft = Array.from(new Set(
        savedPaths
            .map(path => String(path || '').trim())
            .filter(Boolean)
    ));
    const selectedTextbook = visibleBooks.find(tb => tb.status === 'active') || visibleBooks[0] || null;
    const requestedManageBookId = String(options?.textbookId || '');
    state.ui.classProgressModalState = {
        classId: String(cid),
        className: String(cls.name || ''),
        classScope,
        date: todayStr,
        gradeKey,
        allBooks: modalBooks,
        books: visibleBooks,
        savedProgressRows: existingProgress,
        progressByTextbook,
        selectedTextbookId: String(selectedTextbook?.id || ''),
        manageSelectedId: modalBooks.some(tb => String(tb.id) === requestedManageBookId) ? requestedManageBookId : '',
        groups,
        savedPaths,
        selectedPathDraft,
        activeGroupKeys: Array.from(activeKeys),
        loadedPhase: phaseState.phase,
        selectedPhase: phaseState.phase,
        phaseLoadFailed: !!phaseState.loadFailed,
        courseAddOpen: false,
        courseAddShowAll: false,
        courseAddSelectedGroupKey: '',
        courseAddBookIds: [],
        courseAddNewTextbookOpen: false,
        courseAddNewTextbookTitle: '',
        courseAddNewTextbookStartDate: todayStr,
        inlineAddOpen: wantManage && !!options?.addOpen,
        manageMode: wantManage,
        completedBooksOpen: false
    };
    state.ui.classProgressModalMeta.draftBaseline = getClassProgressDraftFingerprint(prevNote);

    const booksHtml = renderClassProgressTextbookPanel();
    const legacyHtml = '';
    const dailyLoadWarning = dailyState.loadFailed
        ? '<div style="margin-bottom:14px;padding:10px 12px;border-radius:12px;background:rgba(var(--warning-rgb),0.10);border:1px solid rgba(var(--warning-rgb),0.22);font-size:12px;line-height:1.5;color:var(--warning);">기존 일지 원본을 확인하지 못해 저장을 잠시 막았습니다. 네트워크를 확인한 뒤 다시 열어주세요.</div>'
        : '';
    const phaseLoadWarning = phaseState.loadFailed
        ? '<div style="margin-bottom:14px;padding:10px 12px;border-radius:12px;background:rgba(var(--warning-rgb),0.10);border:1px solid rgba(var(--warning-rgb),0.22);font-size:12px;line-height:1.5;color:var(--warning);">수업 상태를 불러오지 못했습니다. 네트워크를 확인한 뒤 다시 열어주세요.</div>'
        : '';
    const selectedBookHtml = renderClassProgressTextbookDetail(selectedTextbook);
    const cidArg = classProgressJsArg(cid);
    // 공통 W 등급 부품(.apms-modal--workspace / .apms-workspace*): 위 줄(반·탭) / 왼쪽 목록 + 오른쪽 상세 / 하단 액션줄.
    // 휴대폰에서는 목록 위 · 상세 아래로 쌓이고 모달 하나가 한 번에 스크롤한다. 저장은 하단 액션줄 한 곳이다.
    showModal(wantManage ? '교재 관리' : '진도관리', `<div class="apms-modal apms-modal--workspace ap-class-progress-modal ws-progress" data-ws-mode="${wantManage ? 'manage' : 'progress'}">
            <div class="apms-workspace__bar ws-progress__bar">
                <div class="ap-class-progress-context">
                    <div class="ap-class-progress-context__main">
                        <strong class="ap-class-progress-context__title">${apEscapeHtml(apmsClassLabel(cls, getClassProgressAssignedClasses(cid)).text)}</strong>
                        <span class="ap-class-progress-context__meta">${wantManage ? '교재 관리' : `현재 수업 진도 · ${apEscapeHtml(todayStr)}`}</span>
                    </div>
                    <span class="apms-muted ap-class-progress-context__teacher">${cls.teacher_name ? `담당 ${apEscapeHtml(String(cls.teacher_name).trim())}` : ''}</span>
                </div>
                ${renderClassProgressClassTabs(cid)}
            </div>
            ${legacyHtml}
            ${dailyLoadWarning}
            ${phaseLoadWarning}
            <div class="apms-workspace ws-progress__layout">
                <aside class="apms-workspace__list ws-progress__list" aria-label="교재 목록">
                    <div class="ap-class-progress-panel-head">
                        <h3 data-class-progress-books-title>${wantManage ? '교재 관리' : '교재별 진도'}</h3>
                        <div class="ap-class-progress-panel-actions">
                            <button type="button" class="btn apms-button apms-button--quiet" data-class-progress-add-toggle aria-pressed="${wantManage && options?.addOpen ? 'true' : 'false'}" onclick="openClassProgressTextbookAdd(${cidArg})">교재 추가</button>
                            <button type="button" class="btn apms-button apms-button--quiet" data-class-progress-manage-toggle aria-pressed="${wantManage ? 'true' : 'false'}" onclick="openClassProgressTextbookManage(${cidArg})">교재 관리</button>
                        </div>
                    </div>
                    <div id="record-progress-books-panel" class="ap-class-progress-books__list">${booksHtml}</div>
                </aside>
                <section class="apms-workspace__detail ws-progress__detail" aria-label="교재 상세">
                    <div id="record-progress-detail">${selectedBookHtml}</div>
                </section>
            </div>
            <section class="ws-progress__note" data-ws-footer>
                <label class="apms-unified-label" for="record-special-note">특이사항</label>
                <textarea id="record-special-note" class="apms-unified-control" rows="2" placeholder="수업 특이사항 메모">${apEscapeHtml(prevNote)}</textarea>
            </section>
            <div class="apms-modal__actions" data-ws-footer>
                <button type="button" class="btn apms-button apms-button--primary btn-primary apms-unified-primary ap-class-progress-save" ${dailyState.loadFailed ? 'disabled' : ''}${dailyState.loadFailed ? ' aria-disabled="true"' : ''} onclick="saveClassRecord(${cidArg}, ${classProgressJsArg(todayStr)})">진도 저장하기</button>
                <button type="button" class="btn apms-button apms-button--quiet apms-unified-quiet ws-progress-exit-manage" onclick="openClassProgressTextbookManage(${cidArg})">진도 입력으로</button>
            </div>
        </div>`);
    if (switchingClass) {
        const modalBody = document.getElementById('modal-body');
        if (modalBody) {
            modalBody.scrollTop = 0;
            const newTabs = modalBody.querySelector('.ap-class-progress-class-tabs');
            if (newTabs) newTabs.scrollLeft = previousTabsLeft;
        }
    }
}

function syncClassDailyRecordToState(classId, dateStr, record, progressRows) {
    const cid = String(classId);
    const d = normalizeClassroomDate(dateStr) || String(dateStr || '');
    if (!record || !cid || !d) return false;

    if (!Array.isArray(state.db.class_daily_records)) state.db.class_daily_records = [];
    if (!Array.isArray(state.db.class_daily_progress)) state.db.class_daily_progress = [];

    // 서버는 반·날짜당 기록 1건을 유지하고 진도는 지웠다가 새 id로 다시 넣으므로, 옛 진도는 record_id로 걷어내야 남지 않는다.
    const staleIds = new Set(state.db.class_daily_records
        .filter(r => String(r.class_id) === cid && String(r.date || '') === d)
        .map(r => String(r.id || '')));
    staleIds.add(String(record.id || ''));

    state.db.class_daily_records = state.db.class_daily_records
        .filter(r => !(String(r.class_id) === cid && String(r.date || '') === d))
        .concat([record]);
    state.db.class_daily_progress = state.db.class_daily_progress
        .filter(p => !staleIds.has(String(p.record_id || '')))
        .concat(Array.isArray(progressRows) ? progressRows : []);

    if (!Array.isArray(state.db.timetable_class_daily_records)) state.db.timetable_class_daily_records = [];
    if (!Array.isArray(state.db.timetable_class_daily_progress)) state.db.timetable_class_daily_progress = [];
    const timetableCandidates = state.db.timetable_class_daily_records
        .filter(r => String(r.class_id) === cid)
        .concat([record])
        .sort((a, b) =>
            String(b.date || '').localeCompare(String(a.date || '')) ||
            String(b.id || '').localeCompare(String(a.id || ''))
        );
    const timetableLatest = timetableCandidates[0] || record;
    state.db.timetable_class_daily_records = state.db.timetable_class_daily_records
        .filter(r => String(r.class_id) !== cid)
        .concat([timetableLatest]);
    if (String(timetableLatest.id || '') === String(record.id || '')) {
        state.db.timetable_class_daily_progress = state.db.timetable_class_daily_progress
            .filter(p => !staleIds.has(String(p.record_id || '')))
            .concat(Array.isArray(progressRows) ? progressRows : []);
    }

    if (state.ui?.classDailyRecordCache) {
        state.ui.classDailyRecordCache[`${cid}|${d}`] = {
            record,
            progress: Array.isArray(progressRows) ? progressRows : []
        };
    }

    if (typeof apmsInvalidateDataIndexes === 'function') apmsInvalidateDataIndexes();
    return true;
}

async function saveClassRecord(cid, dateStr) {
    if (state.ui?.classProgressModalMeta?.dailyLoadFailed) {
        toast('기존 일지 확인 전에는 저장할 수 없습니다.', 'warn');
        return;
    }
    const activeModalState = state.ui?.classProgressModalState;
    if (!activeModalState || String(activeModalState.classId || '') !== String(cid) || String(activeModalState.date || '') !== String(dateStr)) {
        toast('현재 선택된 반의 진도만 저장할 수 있습니다. 진도 창을 다시 확인해주세요.', 'warn');
        return;
    }
    if (activeModalState.isSaving) return;
    syncClassProgressTextbookDraftsFromDom();
    syncClassProgressUnitDraftsFromDom();
    syncClassProgressPhaseDraftFromDom();
    const modalState = state.ui?.classProgressModalState;
    const textbookDrafts = modalState?.progressByTextbook || {};
    const textbookBooks = Array.isArray(modalState?.books) ? modalState.books : [];
    const progresses = [];
    textbookBooks.filter(tb => tb?.status === 'active').forEach(tb => {
        const tbId = String(tb.id || '');
        const draft = textbookDrafts[tbId];
        if (!draft?.isChecked) return;
        progresses.push({
            textbook_id: tbId === 'fallback' ? '' : tbId,
            textbook_title_snapshot: String(tb.title || ''),
            progress_text: String(draft.progressText || '').trim()
        });
    });
    const snapshotDraft = buildClassProgressSnapshotItems();
    if (snapshotDraft.errors.length > 0) {
        console.error('[saveClassRecord] invalid full progress snapshot draft:', snapshotDraft.errors);
        toast('진도 상태가 완전하지 않아 저장을 중단했습니다. 진도 창을 다시 열어 확인해주세요.', 'warn');
        return;
    }
    const selectedItems = snapshotDraft.items;
    const meta = state.ui?.classProgressModalMeta;
    const loadedPhase = normalizeClassProgressPhase(meta?.loadedPhase ?? modalState?.loadedPhase);
    const selectedPhase = normalizeClassProgressPhase(modalState?.selectedPhase ?? meta?.selectedPhase ?? loadedPhase);
    const noteText = document.getElementById('record-special-note')?.value.trim() || '';
    const preservedLegacyLine = meta && String(meta.classId) === String(cid) && String(meta.date) === String(dateStr)
        ? String(meta.legacyLine || '')
        : '';
    const specialNote = [preservedLegacyLine, noteText].filter(Boolean).join('\n');
    const payload = { class_id: cid, date: dateStr, teacher_name: (typeof getTeacherNameForUI === 'function' ? getTeacherNameForUI() : (state.ui.userName || '담당')), special_note: specialNote, progress: progresses };

    modalState.isSaving = true;
    const saveButton = document.querySelector('.ap-class-progress-save');
    if (saveButton) {
        saveButton.disabled = true;
        saveButton.textContent = '저장 중…';
    }
    try {
        const r = await api.post('class-daily-records', payload);
        if (r?.success) {
            if (!syncClassDailyRecordToState(cid, dateStr, r.record, r.progress)) {
                await loadData();
            }

            const hasStructuredSnapshot = meta && String(meta.classId) === String(cid) && String(meta.date) === String(dateStr)
                ? !!meta.hasStructuredSnapshot
                : !!getClassProgressSnapshotForDate(cid, dateStr).snapshot;
            const shouldSaveCanonicalProgress = hasStructuredSnapshot || selectedItems.length > 0;
            if (shouldSaveCanonicalProgress) {
                const progressResponse = await api.post('class-progress', {
                    class_id: cid,
                    effective_date: dateStr,
                    items: selectedItems
                });
                if (!progressResponse?.success || !progressResponse.snapshot) {
                    toast('일지는 저장됐지만 지속형 진도 저장에 실패했습니다. 다시 시도해주세요.', 'warn');
                    return;
                }

                syncClassProgressToState(cid, dateStr, progressResponse.snapshot, progressResponse.items);
            }

            if (selectedPhase !== loadedPhase) {
                if (meta?.phaseLoadFailed) {
                    toast('일지/진도는 저장됐지만 수업 상태를 불러오지 못해 변경은 저장되지 않았습니다. 다시 시도해주세요.', 'warn');
                    return;
                }
                let phaseResponse;
                try {
                    phaseResponse = await api.post('class-progress-phase', {
                        class_id: cid,
                        effective_date: dateStr,
                        phase: selectedPhase
                    });
                } catch (error) {
                    console.error('[saveClassProgressPhase] failed:', error);
                    toast('일지/진도는 저장됐지만 수업 상태 저장에 실패했습니다. 다시 시도해주세요.', 'warn');
                    return;
                }

                if (!phaseResponse?.success || normalizeClassProgressPhase(phaseResponse.phase) !== selectedPhase) {
                    toast('일지/진도는 저장됐지만 수업 상태 저장에 실패했습니다. 다시 시도해주세요.', 'warn');
                    return;
                }
                syncClassProgressPhaseToState(cid, dateStr, phaseResponse);
            }

            modalState.savedPaths = selectedItems.map(getClassProgressItemPath).filter(Boolean);
            modalState.loadedPhase = selectedPhase;
            modalState.selectedPhase = selectedPhase;
            meta.hasStructuredSnapshot = shouldSaveCanonicalProgress;
            meta.loadedPhase = selectedPhase;
            meta.selectedPhase = selectedPhase;
            meta.previousNote = noteText;
            meta.draftBaseline = getClassProgressDraftFingerprint(noteText);
            toast('진도가 저장되었습니다.', 'success');
            if (document.getElementById('timetable-root') && typeof renderTimetable === 'function') renderTimetable();
            return;
        }
        toast(r?.message || r?.error || '저장 실패', 'error');
    } catch (e) {
        console.error('[saveClassRecord] failed:', e);
        toast('저장 중 오류가 발생했습니다.', 'error');
    } finally {
        const currentModalState = state.ui?.classProgressModalState;
        if (currentModalState && String(currentModalState.classId || '') === String(cid) && String(currentModalState.date || '') === String(dateStr)) {
            currentModalState.isSaving = false;
            const currentSaveButton = document.querySelector('.ap-class-progress-save');
            if (currentSaveButton) {
                currentSaveButton.disabled = false;
                currentSaveButton.textContent = '진도 저장하기';
            }
        }
    }
}
