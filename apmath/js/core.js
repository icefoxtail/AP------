/**
 * AP Math OS v26.1.2 [js/core.js]
 * 핵심 설정 및 데이터 동기화 엔진
 * [Fixed Standard UI]: Typography(Fixed) & Spacing(Fixed) 전면 적용본
 */

const CONFIG = {
    API_BASE: 'https://ap-math-os-v2612.js-pdf.workers.dev/api'
};

const AUTH_KEY = 'APMATH_SESSION';

// ── vendor 지연 로드 (xlsx / Chart.js / html2canvas) ─────────────────────
// 첫 사용 시점에만 script를 주입한다. 같은 src는 한 번만 로드.
const __vendorScriptPromises = {};
function loadVendorScriptOnce(src, globalName) {
    if (globalName && window[globalName]) return Promise.resolve(window[globalName]);
    if (__vendorScriptPromises[src]) return __vendorScriptPromises[src];
    __vendorScriptPromises[src] = new Promise((resolve, reject) => {
        const el = document.createElement('script');
        el.src = src;
        el.onload = () => resolve(globalName ? window[globalName] : true);
        el.onerror = () => {
            delete __vendorScriptPromises[src];
            reject(new Error(`vendor script load failed: ${src}`));
        };
        document.head.appendChild(el);
    });
    return __vendorScriptPromises[src];
}
const VENDOR_SRC = {
    xlsx: 'vendor/xlsx.full.min.js',
    chart: 'https://cdn.jsdelivr.net/npm/chart.js',
    html2canvas: 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
};
function loadXlsxOnce() { return loadVendorScriptOnce(VENDOR_SRC.xlsx, 'XLSX'); }
function loadChartJsOnce() { return loadVendorScriptOnce(VENDOR_SRC.chart, 'Chart'); }
function loadHtml2CanvasOnce() { return loadVendorScriptOnce(VENDOR_SRC.html2canvas, 'html2canvas'); }

function getSession() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY)) || null; } catch { return null; }
}
function sanitizeSessionForStorage(data) {
    const safe = { ...(data || {}) };
    delete safe.raw_password;
    delete safe.password;
    delete safe.pw;
    return safe;
}
function setSession(data) { localStorage.setItem(AUTH_KEY, JSON.stringify(sanitizeSessionForStorage(data))); }
function clearSession() {
    localStorage.removeItem(AUTH_KEY);
    if (window.__APMATH_AUTH_MEMORY) window.__APMATH_AUTH_MEMORY = {};
}

function encodeBasicAuthUnicodeSafe(value) {
    const str = String(value || '');
    try {
        return btoa(unescape(encodeURIComponent(str)));
    } catch (e) {
        return btoa(str);
    }
}

function isApmathOperationsWorkspace() {
    return !!window.location?.search && new URLSearchParams(window.location.search).get('workspace') === 'operations';
}

function getAuthHeader(s = getSession()) {
    if (!s) return {};

    if (s.session_token) {
        const headers = { Authorization: 'Bearer ' + s.session_token };
        if (isApmathOperationsWorkspace()) headers['X-APMS-Workspace'] = 'operations';
        return headers;
    }

    const mem = window.__APMATH_AUTH_MEMORY || {};
    const loginId = mem.login_id || s.login_id;
    const rawPassword = mem.raw_password || s.raw_password;

    if (loginId && rawPassword) {
        return { 'Authorization': 'Basic ' + encodeBasicAuthUnicodeSafe(`${loginId}:${rawPassword}`) };
    }

    return {};
}

function handleUnauthorizedResponse() {
    clearSession();
    if (state && state.auth) state.auth = { id: null, name: null, role: null };
    if (typeof toast === 'function') toast('로그인이 만료되었습니다. 다시 로그인해주세요.', 'warn');
    if (typeof renderLogin === 'function') renderLogin();
}

async function parseApiResponse(r, writeSession) {
    const data = await r.json().catch(() => ({}));
    if (r.status === 401) {
        if (!writeSession || isCurrentWriteSession(writeSession)) handleUnauthorizedResponse();
        return { success: false, error: 'unauthorized', status: 401 };
    }
    return data;
}

const SEED_DATA = { classes: [], students: [], map: [] };

let state = {
    auth: { id: null, name: null, role: null },
    ui: {
        viewScope: 'teacher',
        userName: '',
        currentClassId: null,
        baseDate: null,
        enrollmentFoundation: { byScope: {}, inFlight: {} },
        timetableVersions: [],
        activeTimetableVersion: null,
        draftTimetableVersions: [],
        timetableViewMode: 'active',
        selectedTimetableVersionId: null,
        selectedTimetableVersion: null,
        selectedTimetableVersionSlots: [],
        timetableDraftPreviewResult: null,
        classProgressPhaseCache: {},
        classProgressPhaseInitialDataInvalid: {}
    },
    db: { 
        students: [], classes: [], class_students: [], attendance: [], homework: [], 
        exam_sessions: [], wrong_answers: [], class_exam_assignments: [], wrong_clinic_status: [], report_exam_cohort_stats: [], exam_blueprints: [], exam_question_reviews: [], exam_analysis_meta: [], attendance_history: [], homework_history: [],
        consultations: [], operation_memos: [], exam_schedules: [], academy_schedules: [], public_holidays: [], school_exam_records: [], journals: [],
        class_textbooks: [], class_daily_records: [], class_daily_progress: [],
        class_progress_date: '', class_progress_taxonomy_version: '', class_progress_taxonomy: [],
        class_progress_snapshots: [], class_progress_items: [], class_progress_phases: [], timetable_classes: [],
        timetable_class_students: [], timetable_students: [], timetable_class_textbooks: [],
        timetable_class_daily_records: [], timetable_class_daily_progress: [],
        parent_contacts: [], message_logs: [], student_status_history: [], class_transfer_history: [],
        timetable_conflict_logs: [], timetable_conflict_overrides: []
    }
};

function isApmsPublicHoliday(dateStr) {
    const month = String(dateStr || '').slice(0, 7);
    const dates = state.ui?.monthlyAttendanceCache?.[month]?.public_holidays ?? state.db.public_holidays ?? [];
    return dates.includes(dateStr);
}

function getApmsAcademySchedules(dateStr) {
    const month = String(dateStr || '').slice(0, 7);
    return state.ui?.monthlyAttendanceCache?.[month]?.academy_schedules ?? state.db.academy_schedules ?? [];
}

function isApmsAcademyDayOff(dateStr, schedules = getApmsAcademySchedules(dateStr)) {
    return Boolean(getApmsAcademyDayOffLabel(dateStr, schedules));
}

function getApmsAcademyDayOffLabel(dateStr, schedules = getApmsAcademySchedules(dateStr)) {
    if (isApmsPublicHoliday(dateStr)) return '공휴일';
    const sunday = new Date(`${dateStr}T00:00:00Z`).getUTCDay() === 0;
    const closed = sunday || schedules.some(row => Number(row.is_deleted || 0) !== 1 && row.schedule_date === dateStr &&
        row.schedule_type === 'closed' && row.target_scope !== 'student');
    return closed ? '휴무' : '';
}

function apmsInvalidateMonthlyCalendar(data) {
    for (const field of ['public_holidays', 'academy_schedules']) {
        if (!Array.isArray(data[field])) continue;
        for (const [month, cached] of Object.entries(state.ui?.monthlyAttendanceCache || {})) {
            if (!Array.isArray(cached[field])) continue;
            delete cached[field];
            cached.loaded = false;
            if (state.ui.classroomMonthlyStatusCache) delete state.ui.classroomMonthlyStatusCache[month];
        }
    }
}

let syncQueue = JSON.parse(localStorage.getItem('AP_SYNC_QUEUE') || '[]');
let syncQueueInFlight = false;

function normalizeStudentStatus(value) {
    const raw = String(value || '').trim();
    if (!raw) return '재원';
    if (raw === '제적' || raw === '퇴원' || raw === 'withdrawn' || raw === 'withdraw') return '퇴원';
    if (raw === '숨김' || raw === 'hidden') return '숨김';
    if (raw === '휴원' || raw === 'paused') return '휴원';
    if (raw === '재원' || raw === 'active') return '재원';
    return raw;
}

function isWithdrawnStudentStatus(value) {
    return normalizeStudentStatus(value) === '퇴원';
}

function isHiddenStudentStatus(value) {
    return normalizeStudentStatus(value) === '숨김';
}

function isActiveStudentStatus(value) {
    return normalizeStudentStatus(value) === '재원';
}

function normalizeStudentRow(row) {
    if (!row || typeof row !== 'object') return row;
    return { ...row, status: normalizeStudentStatus(row.status) };
}

function normalizeStudentRows(rows) {
    return (Array.isArray(rows) ? rows : []).map(normalizeStudentRow);
}

// ── 기준일(baseDate) 헬퍼 ─────────────────────────────────────────────
// 기본값: 오늘 날짜(sv-SE). 화면별 전면 교체는 다음 번들에서 진행.
function normalizeDateStr(value) {
    if (!value) return '';
    const s = String(value).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
}

function getTodayStr() {
    return new Date().toLocaleDateString('sv-SE');
}

function getBaseDate() {
    return normalizeDateStr(state.ui.baseDate) || getTodayStr();
}

function setBaseDate(dateStr) {
    state.ui.baseDate = normalizeDateStr(dateStr) || null;
}

function getOperationDate() {
    return getBaseDate();
}
// ─────────────────────────────────────────────────────────────────────

function ensureEnrollmentFoundationState() {
    if (!state.ui) state.ui = {};
    if (!state.ui.enrollmentFoundation) {
        state.ui.enrollmentFoundation = { byScope: {}, inFlight: {} };
    }
    if (!state.ui.enrollmentFoundation.byScope) state.ui.enrollmentFoundation.byScope = {};
    if (!state.ui.enrollmentFoundation.inFlight) state.ui.enrollmentFoundation.inFlight = {};
    return state.ui.enrollmentFoundation;
}

function normalizeEnrollmentFoundationScope(scope = {}) {
    const studentId = String(scope.student_id || scope.studentId || '').trim();
    const classId = String(scope.class_id || scope.classId || '').trim();
    if (studentId) return { type: 'student', key: `student:${studentId}`, query: `student_id=${encodeURIComponent(studentId)}` };
    if (classId) return { type: 'class', key: `class:${classId}`, query: `class_id=${encodeURIComponent(classId)}` };
    return { type: 'all', key: 'all', query: '' };
}

function getEnrollmentFoundationCache(scope = {}) {
    const store = ensureEnrollmentFoundationState();
    const normalized = normalizeEnrollmentFoundationScope(scope);
    return store.byScope[normalized.key] || null;
}

function getEnrollmentFoundationRows(scope = {}) {
    const cached = getEnrollmentFoundationCache(scope);
    return Array.isArray(cached?.rows) ? cached.rows : [];
}

async function loadEnrollmentFoundation(scope = {}, options = {}) {
    const store = ensureEnrollmentFoundationState();
    const normalized = normalizeEnrollmentFoundationScope(scope);
    const cached = store.byScope[normalized.key];
    const force = !!options.force;
    const maxAgeMs = Number.isFinite(Number(options.maxAgeMs)) ? Number(options.maxAgeMs) : 5 * 60 * 1000;

    if (!force && cached?.loadedAt && (Date.now() - cached.loadedAt) < maxAgeMs) {
        return cached.rows || [];
    }

    if (store.inFlight[normalized.key]) return store.inFlight[normalized.key];

    store.byScope[normalized.key] = {
        ...(cached || {}),
        scopeKey: normalized.key,
        scopeType: normalized.type,
        loading: true,
        error: ''
    };

    const requestPath = normalized.query ? `enrollments?${normalized.query}` : 'enrollments';
    const promise = api.get(requestPath)
        .then(res => {
            if (res?.error || res?.success === false) {
                throw new Error(res?.error || 'enrollments load failed');
            }
            const rows = Array.isArray(res?.enrollments) ? res.enrollments : [];
            store.byScope[normalized.key] = {
                scopeKey: normalized.key,
                scopeType: normalized.type,
                rows,
                loading: false,
                loadedAt: Date.now(),
                error: ''
            };
            return rows;
        })
        .catch(err => {
            store.byScope[normalized.key] = {
                ...(store.byScope[normalized.key] || {}),
                scopeKey: normalized.key,
                scopeType: normalized.type,
                rows: Array.isArray(cached?.rows) ? cached.rows : [],
                loading: false,
                loadedAt: cached?.loadedAt || 0,
                error: String(err?.message || err || 'enrollments load failed')
            };
            return store.byScope[normalized.key].rows;
        })
        .finally(() => {
            delete store.inFlight[normalized.key];
        });

    store.inFlight[normalized.key] = promise;
    return promise;
}

function ensureStudentFoundationDetailsState() {
    if (!state.ui) state.ui = {};
    if (!state.ui.studentFoundationDetails) {
        state.ui.studentFoundationDetails = { byStudent: {}, inFlight: {} };
    }
    if (!state.ui.studentFoundationDetails.byStudent) state.ui.studentFoundationDetails.byStudent = {};
    if (!state.ui.studentFoundationDetails.inFlight) state.ui.studentFoundationDetails.inFlight = {};
    return state.ui.studentFoundationDetails;
}

function readApiArray(res, keys = []) {
    for (const key of keys) {
        if (Array.isArray(res?.[key])) return res[key];
    }
    if (Array.isArray(res?.data)) return res.data;
    return [];
}

function mergeStudentScopedRows(tableName, studentId, rows = []) {
    if (!state.db) state.db = {};
    const sid = String(studentId || '');
    const existing = Array.isArray(state.db[tableName]) ? state.db[tableName] : [];
    const otherRows = existing.filter(row => String(row?.student_id || '') !== sid);
    const seen = new Set();
    const nextRows = [];

    for (const row of (Array.isArray(rows) ? rows : [])) {
        if (String(row?.student_id || '') !== sid) continue;
        const id = row?.id === undefined || row?.id === null ? '' : String(row.id);
        if (id) {
            if (seen.has(id)) continue;
            seen.add(id);
        }
        nextRows.push(row);
    }

    state.db[tableName] = otherRows.concat(nextRows);
    return nextRows;
}

async function loadStudentFoundationDetails(studentId, options = {}) {
    const sid = String(studentId || '').trim();
    if (!sid) return {
        student_status_history: [],
        class_transfer_history: []
    };

    const store = ensureStudentFoundationDetailsState();
    const cached = store.byStudent[sid];
    const force = !!options.force;
    const limit = Number.isFinite(Number(options.limit)) ? Math.max(1, Math.floor(Number(options.limit))) : 500;
    const maxAgeMs = Number.isFinite(Number(options.maxAgeMs)) ? Number(options.maxAgeMs) : 5 * 60 * 1000;

    if (!force && cached?.loadedAt && (Date.now() - cached.loadedAt) < maxAgeMs) {
        return cached.rows || {
            student_status_history: (state.db.student_status_history || []).filter(row => String(row?.student_id || '') === sid),
            class_transfer_history: (state.db.class_transfer_history || []).filter(row => String(row?.student_id || '') === sid)
        };
    }

    if (store.inFlight[sid]) {
        if (!force) return store.inFlight[sid];
        try { await store.inFlight[sid]; } catch (e) {}
    }

    store.byStudent[sid] = {
        ...(cached || {}),
        loading: true,
        error: ''
    };

    const query = `student_id=${encodeURIComponent(sid)}&limit=${encodeURIComponent(String(limit))}`;
    const targets = [
        { table: 'student_status_history', path: `foundation-logs/status-history?${query}`, keys: ['student_status_history', 'status_history'] },
        { table: 'class_transfer_history', path: `foundation-logs/class-transfers?${query}`, keys: ['class_transfer_history', 'class_transfers'] }
    ];

    const promise = Promise.allSettled(targets.map(target => api.get(target.path)))
        .then(results => {
            const rowsByTable = {};
            const errors = [];

            results.forEach((result, index) => {
                const target = targets[index];
                if (result.status === 'fulfilled' && !result.value?.error && result.value?.success !== false) {
                    rowsByTable[target.table] = mergeStudentScopedRows(target.table, sid, readApiArray(result.value, target.keys));
                } else {
                    errors.push(target.table);
                    rowsByTable[target.table] = (state.db[target.table] || []).filter(row => String(row?.student_id || '') === sid);
                }
            });

            store.byStudent[sid] = {
                rows: rowsByTable,
                loading: false,
                loadedAt: Date.now(),
                error: errors.join(',')
            };
            return rowsByTable;
        })
        .catch(err => {
            const fallback = {
                student_status_history: (state.db.student_status_history || []).filter(row => String(row?.student_id || '') === sid),
                class_transfer_history: (state.db.class_transfer_history || []).filter(row => String(row?.student_id || '') === sid)
            };
            store.byStudent[sid] = {
                rows: fallback,
                loading: false,
                loadedAt: Date.now(),
                error: String(err?.message || err || 'student foundation details load failed')
            };
            return fallback;
        })
        .finally(() => {
            delete store.inFlight[sid];
        });

    store.inFlight[sid] = promise;
    return promise;
}

function ensureTimetableConflictFoundationState() {
    if (!state.ui) state.ui = {};
    if (!state.ui.timetableConflictFoundation) {
        state.ui.timetableConflictFoundation = { loadedAt: 0, loading: false, inFlight: null, error: '' };
    }
    return state.ui.timetableConflictFoundation;
}

const RISK_LOOKBACK_DAYS = 14;
const RISK_ABSENCE_THRESHOLD = 2;
const RISK_HOMEWORK_THRESHOLD = 3;
const RISK_WRONG_THRESHOLD = 3;
const RISK_MUTE_DAYS = 2;
const RISK_MUTE_KEY = 'APMATH_MUTED_RISKS';

// API 호출 실패를 사용자에게 알린다. 화면 진입 시 여러 GET이 동시에 실패해도
// 토스트가 도배되지 않도록 8초에 1회만 표시한다.
let __apiFailureToastAt = 0;
function notifyApiFailure(res, err) {
    try {
        console.error('[api] 요청 실패:', res, err);
        const now = Date.now();
        if (now - __apiFailureToastAt < 8000) return;
        __apiFailureToastAt = now;
        const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
        const msg = offline
            ? '서버 요청에 실패했습니다. 브라우저가 오프라인으로 표시하고 있습니다.'
            : '서버 연결 요청에 실패했습니다. 표시된 데이터가 최신이 아닐 수 있습니다.';
        if (typeof window !== 'undefined' && typeof window.toast === 'function') window.toast(msg, 'error');
    } catch (e) { /* 알림 실패가 호출 흐름을 깨지 않도록 무시 */ }
}

const api = {
    async get(res) {
        try {
            const r = await fetch(`${CONFIG.API_BASE}/${res}`, { headers: { 'Content-Type': 'application/json', ...getAuthHeader() } });
            return await parseApiResponse(r);
        } catch (e) {
            notifyApiFailure(res, e);
            return {};
        }
    },
    async patch(res, d) {
        return requestWrite('PATCH', res, d);
    },
    async delete(res, id, options) {
        return requestWrite('DELETE', `${res}/${id}`, {}, options);
    },
    async post(res, d, options) {
        return requestWrite('POST', res, d, options);
    },
    async checkConnectivity() {
        try {
            const r = await fetch(`${CONFIG.API_BASE}/students`, { headers: { 'Content-Type': 'application/json', ...getAuthHeader() } });
            return { reachable: r.status !== 500 && r.status !== 502 && r.status !== 503 && r.status !== 504, status: r.status };
        } catch (error) {
            return { reachable: false, error };
        }
    },
    getPlannerOverview(classId, date) {
        return this.get(`planner/overview?class_id=${encodeURIComponent(classId)}&date=${encodeURIComponent(date)}`);
    },
    getPlannerStudentPlans(studentId, from, to) {
        return this.get(`planner?student_id=${encodeURIComponent(studentId)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
    },
    savePlannerFeedback(data) {
        return this.post('planner/feedback', data);
    },
    createHomeworkPhotoAssignment(data) {
        return this.post('homework-photo/assignments', data);
    },
    getHomeworkPhotoAssignments(classId) {
        return this.get(`homework-photo/assignments?class_id=${encodeURIComponent(classId)}`);
    },
    getHomeworkPhotoOverview(assignmentId) {
        return this.get(`homework-photo/overview?assignment_id=${encodeURIComponent(assignmentId)}`);
    },
    getHomeworkPhotoStudentLinks(assignmentId) {
        return this.get(`homework-photo/student-links?assignment_id=${encodeURIComponent(assignmentId)}`);
    },
    closeHomeworkPhotoAssignment(assignmentId) {
        return this.patch(`homework-photo/${encodeURIComponent(assignmentId)}/close`, {});
    },
    deleteHomeworkPhotoAssignment(assignmentId) {
        return this.delete('homework-photo', assignmentId);
    },
    getTimetableMonths() {
        return this.get('timetable-months');
    },
    getTimetableMonth(monthKey) {
        return this.get(`timetable-months/${encodeURIComponent(monthKey)}`);
    },
    saveTimetableMonthSnapshot(payload) {
        return this.post('timetable-months/snapshot', payload || {});
    },
    getTimetableMonthChanges(monthKey, compareMonthKey) {
        return this.get(`timetable-months/${encodeURIComponent(monthKey)}/changes?compare=${encodeURIComponent(compareMonthKey || '')}`);
    }
};

function currentQueueAccountId(session = getSession()) {
    const id = session?.id ?? session?.login_id;
    return id == null || id === '' ? '' : String(id);
}

function captureWriteSession() {
    const session = getSession();
    return { accountId: currentQueueAccountId(session), headers: getAuthHeader(session) };
}

function isCurrentWriteSession(writeSession) {
    const current = captureWriteSession();
    return current.accountId === writeSession.accountId && current.headers.Authorization === writeSession.headers.Authorization;
}

function isManagedGradeWrite(resource, data) {
    return Boolean(data?.client_mutation_id && /^(?:exam-sessions\/(?:new|bulk-omr|[^/]+\/confirm)|class-exam-assignments\/[^/]+\/(?:grading\/|students\/[^/]+\/(?:reset-input|grade-history)))/.test(resource)) ||
        Boolean(data?.expected && /^(?:exam-sessions\/new|class-exam-assignments\/)/.test(resource));
}

function holdGradeConflict(task, status) {
    const key = 'AP_SYNC_GRADE_CONFLICTS';
    const conflicts = JSON.parse(localStorage.getItem(key) || '[]');
    if (!conflicts.some(row => row.id === task.id)) {
        localStorage.setItem(key, JSON.stringify([...conflicts, { ...task, status }]));
    }
}

async function requestWrite(method, resource, data, options) {
    const writeSession = captureWriteSession();
    const managed = isManagedGradeWrite(resource, data);
    const onlineOnly = options?.onlineOnly || !!writeSession.headers['X-APMS-Workspace'];
    try {
        const options = { method, headers: { 'Content-Type': 'application/json', ...writeSession.headers } };
        if (method !== 'DELETE') options.body = JSON.stringify(data);
        const response = await fetch(`${CONFIG.API_BASE}/${resource}`, options);
        const result = await parseApiResponse(response, writeSession);
        if (managed && !onlineOnly && response.status === 503) {
            return { ...result, status: response.status, ...addToSyncQueue(method, resource, data, writeSession) };
        }
        if (response.ok && !isCurrentWriteSession(writeSession)) {
            return { success: false, error: 'session_changed', status: response.status };
        }
        return result && typeof result === 'object' ? { ...result, status: result.status ?? response.status } : result;
    } catch (error) {
        if (onlineOnly) {
            return { success: false, message: '서버에서 결과를 확인하지 못했습니다. 기록을 새로 불러와 확인해 주세요.' };
        }
        // A POST with no server-recognized idempotency key may have committed before
        // the connection failed. Keep the user's form intact and require explicit retry.
        const idempotentPost = method !== 'POST' || Boolean(data?.clientRequestId || data?.client_request_id || (managed && data?.client_mutation_id));
        if (idempotentPost) return addToSyncQueue(method, resource, data, writeSession);
        notifyApiFailure(resource, error);
        throw error;
    }
}

function persistSyncQueue() {
    localStorage.setItem('AP_SYNC_QUEUE', JSON.stringify(syncQueue));
}

function removeSyncQueueTask(task) {
    syncQueue = syncQueue.filter(t => t.id !== task.id);
    persistSyncQueue();
}

// [UI Standard Applied]: 로그인 화면
function renderLogin() {
    if (typeof apmsNavReset === 'function') apmsNavReset(); // 이전 사용자의 뒤로 가기 이력·모달 상태 폐기
    const root = document.getElementById('app-root');
    const scopeBtn = document.querySelector('header nav button');
    const logoutBtn = document.getElementById('btn-logout');

    if (scopeBtn) scopeBtn.style.display = 'none';
    if (logoutBtn) logoutBtn.remove();

    root.innerHTML = `
        <div class="ap-login-fullscreen" style="position:fixed; inset:0; z-index:3000; min-height:100vh; min-height:100dvh; overflow:hidden; display:flex; align-items:stretch; justify-content:center; background:linear-gradient(135deg,#4F46E5 0%,#7C3AED 46%,#DB2777 100%); color:#fff;">
            <div style="position:absolute; inset:0; background:
                radial-gradient(circle at 18% 18%, rgba(255,255,255,0.30) 0, rgba(255,255,255,0.10) 26%, transparent 48%),
                radial-gradient(circle at 88% 12%, rgba(255,255,255,0.20) 0, transparent 36%),
                radial-gradient(circle at 72% 86%, rgba(15,23,42,0.20) 0, transparent 42%); pointer-events:none;"></div>
            <div style="position:absolute; inset:0; background:rgba(15,23,42,0.08); pointer-events:none;"></div>

            <div style="position:relative; width:100%; max-width:1120px; min-height:100vh; min-height:100dvh; display:grid; grid-template-columns:minmax(0,1fr) 390px; align-items:center; gap:54px; padding:clamp(28px,5vw,72px); box-sizing:border-box;">
                <section style="min-width:0; display:flex; flex-direction:column; justify-content:center; gap:26px;">
                    <div style="display:flex; align-items:center; gap:18px;">
                        <img src="icon-192.png" alt="AP Math OS" style="width:82px; height:82px; border-radius:22px; box-shadow:0 18px 46px rgba(15,23,42,0.24); display:block;">
                        <div style="min-width:0;">
                            <div style="font-size:clamp(34px,5.2vw,64px); font-weight:800; line-height:0.95; letter-spacing:-2.8px; color:#fff;">AP Math</div>
                            <div style="margin-top:9px; font-size:clamp(18px,2.2vw,27px); font-weight:750; line-height:1.1; letter-spacing:-0.9px; color:rgba(255,255,255,0.88);">Operations System</div>
                        </div>
                    </div>

                    <div style="max-width:560px;">
                        <div style="font-size:clamp(18px,2.2vw,28px); font-weight:800; line-height:1.28; letter-spacing:-1px; color:#fff;">
                            선생님과 원장님을 위한<br>AP수학 운영 로그인
                        </div>
                        <div style="margin-top:16px; font-size:15px; font-weight:650; line-height:1.7; color:rgba(255,255,255,0.74);">
                            출결, 숙제, 성적, 시간표를 한 화면에서 관리합니다.
                        </div>
                    </div>
                </section>

                <section style="width:100%; background:rgba(255,255,255,0.94); color:#191F28; border:1px solid rgba(255,255,255,0.42); border-radius:30px; padding:30px 26px 26px; box-shadow:0 26px 70px rgba(15,23,42,0.28); backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px);">
                    <div style="margin-bottom:24px;">
                        <div style="font-size:22px; font-weight:800; line-height:1.25; letter-spacing:-0.8px; color:#191F28;">로그인</div>
                        <div style="margin-top:6px; font-size:13px; font-weight:700; line-height:1.5; color:#6B7684;">선생님 / 원장님 계정으로 접속하세요</div>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:12px;">
                        <div>
                            <label style="display:block; font-size:12px; font-weight:800; color:#6B7684; margin-bottom:7px; margin-left:4px; line-height:1.4;">아이디</label>
                            <input id="login-id" type="text" class="btn" autocomplete="username" placeholder="아이디 입력" style="width:100%; min-height:54px; text-align:left; cursor:text; padding:15px 16px; font-size:15px; font-weight:700; line-height:1.4; border-radius:16px; border:1px solid rgba(229,232,235,0.95); background:#F8FAFC; color:#191F28; box-shadow:none;">
                        </div>
                        <div>
                            <label style="display:block; font-size:12px; font-weight:800; color:#6B7684; margin-bottom:7px; margin-left:4px; line-height:1.4;">비밀번호</label>
                            <input id="login-pw" type="password" class="btn" autocomplete="current-password" placeholder="비밀번호 입력" style="width:100%; min-height:54px; text-align:left; cursor:text; padding:15px 16px; font-size:15px; font-weight:700; line-height:1.4; border-radius:16px; border:1px solid rgba(229,232,235,0.95); background:#F8FAFC; color:#191F28; box-shadow:none;" onkeyup="if(event.key==='Enter')handleLogin()">
                        </div>
                        <button class="btn btn-primary" style="width:100%; margin-top:10px; min-height:56px; padding:15px 16px; font-size:15px; font-weight:800; line-height:1.2; border-radius:18px; border:none; background:linear-gradient(135deg,#4F46E5 0%,#DB2777 100%); color:#fff; box-shadow:0 14px 28px rgba(79,70,229,0.26);" onclick="handleLogin()">로그인</button>
                    </div>

                    <div style="margin-top:18px; padding-top:16px; border-top:1px solid #E5E8EB; display:flex; align-items:center; justify-content:space-between; gap:10px;">
                        <span style="font-size:11px; font-weight:800; color:#8B95A1;">AP MATH OS</span>
                        <span style="font-size:11px; font-weight:800; color:#8B95A1;">Teacher · Admin</span>
                    </div>
                </section>
            </div>

            <style>
                @keyframes apLoginFluidBG {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .ap-login-fullscreen {
                    background:
                        radial-gradient(circle at 0% 0%, rgba(255,255,255,0.28) 0, rgba(255,255,255,0.08) 28%, transparent 56%),
                        radial-gradient(circle at 100% 0%, rgba(255,255,255,0.18) 0, transparent 48%),
                        radial-gradient(circle at 100% 100%, rgba(15,23,42,0.22) 0, transparent 54%),
                        linear-gradient(135deg,#4F46E5 0%,#7C3AED 46%,#DB2777 100%) !important;
                    background-size:220% 220% !important;
                    animation:apLoginFluidBG 25s ease infinite;
                }
                .ap-login-fullscreen section:first-of-type div[style*="font-size:clamp(34px"] {
                    text-shadow:0 8px 24px rgba(15,23,42,0.20) !important;
                }
                .ap-login-fullscreen section:first-of-type div[style*="font-size:clamp(18px"] {
                    color:rgba(255,255,255,0.94) !important;
                    text-shadow:0 5px 18px rgba(15,23,42,0.16) !important;
                }
                .ap-login-fullscreen section:first-of-type > div:last-child div:first-child {
                    text-shadow:0 7px 22px rgba(15,23,42,0.18) !important;
                }
                .ap-login-fullscreen section:first-of-type > div:last-child div:last-child {
                    color:rgba(255,255,255,0.84) !important;
                }
                .ap-login-fullscreen section:last-of-type {
                    border:1px solid rgba(255,255,255,0.60) !important;
                    box-shadow:0 28px 72px rgba(15,23,42,0.30), 0 0 0 1px rgba(124,58,237,0.06) !important;
                }
                @media (prefers-reduced-motion: reduce) {
                    .ap-login-fullscreen { animation:none !important; }
                }
                @media (max-width: 760px) {
                    .ap-login-fullscreen > div:nth-child(3) {
                        display:flex !important;
                        flex-direction:column !important;
                        justify-content:space-between !important;
                        gap:0 !important;
                        padding:calc(34px + env(safe-area-inset-top)) 20px calc(22px + env(safe-area-inset-bottom)) !important;
                    }
                    .ap-login-fullscreen section:first-of-type {
                        gap:18px !important;
                        padding-top:18px !important;
                    }
                    .ap-login-fullscreen section:first-of-type > div:first-child {
                        flex-direction:column !important;
                        align-items:flex-start !important;
                        gap:16px !important;
                    }
                    .ap-login-fullscreen section:first-of-type img {
                        width:76px !important;
                        height:76px !important;
                        border-radius:21px !important;
                    }
                    .ap-login-fullscreen section:first-of-type div[style*="font-size:clamp(34px"] {
                        font-size:42px !important;
                        letter-spacing:-2.2px !important;
                    }
                    .ap-login-fullscreen section:first-of-type div[style*="font-size:clamp(18px"] {
                        font-size:20px !important;
                    }
                    .ap-login-fullscreen section:first-of-type > div:last-child {
                        display:none !important;
                    }
                    .ap-login-fullscreen section:last-of-type {
                        border-radius:28px !important;
                        padding:26px 20px 22px !important;
                        background:rgba(255,255,255,0.96) !important;
                    }
                }
                @media (max-width: 380px) {
                    .ap-login-fullscreen > div:nth-child(3) {
                        padding-left:16px !important;
                        padding-right:16px !important;
                    }
                    .ap-login-fullscreen section:last-of-type {
                        padding-left:18px !important;
                        padding-right:18px !important;
                    }
                }
            </style>
        </div>
    `;
}

async function handleLogin() {
    const lid = document.getElementById('login-id').value.trim();
    const lpw = document.getElementById('login-pw').value.trim();
    if (!lid || !lpw) { toast('아이디와 비밀번호를 입력하세요.', 'warn'); return; }

    try {
        const r = await fetch(`${CONFIG.API_BASE}/auth/login`, {
            method: 'POST',
            body: JSON.stringify({ login_id: lid, password: lpw }),
            headers: { 'Content-Type': 'application/json' }
        });
        const data = await r.json();

        if (r.ok && data.success) {
            window.__APMATH_AUTH_MEMORY = { login_id: lid, raw_password: lpw };
            setSession({
                login_id: data.login_id || lid,
                id: data.id,
                name: data.name,
                role: data.role,
                session_token: data.session_token || '',
                expires_at: data.expires_at || ''
            });
            toast(`${data.name} 님, 환영합니다.`, 'info');
            if (window.WangjiOwnerAuthBridge) {
                WangjiOwnerAuthBridge.bridgeAfterApmathLogin(lid, lpw, data);
            }
            await loadData(true);
        } else {
            toast(data.message || '로그인 실패', 'error');
        }
    } catch (e) {
        toast('네트워크 오류. 다시 시도해주세요.', 'error');
    }
}

async function logout() {
    const authHeader = getAuthHeader();
    if (authHeader.Authorization) {
        fetch(`${CONFIG.API_BASE}/logout`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...authHeader }
        }).catch(() => {});
    }
    clearSession();
    if (window.WangjiOwnerAuthBridge) {
        WangjiOwnerAuthBridge.clearEieSession();
    } else {
        [
  'WANGJI_EIE_SESSION_TOKEN',
  'WANGJI_EIE_LOGIN_ID',
  'WANGJI_EIE_ROLE',
  'WANGJI_EIE_NAME',
  'WANGJI_EIE_EXPIRES_AT'
].forEach((key) => localStorage.removeItem(key));
    }
    state.auth = { id: null, name: null, role: null };
    state.ui.userName = '';
    if (typeof apmsClassHashForget === 'function') apmsClassHashForget(); // 주소 #class= 와 열린 반을 지운다(다른 계정이 로그인해도 앞 사용자의 반이 열리지 않게)
    renderLogin();
    toast('로그아웃 되었습니다.', 'info');
}

function renderInitialDataError(data) {
    const root = document.getElementById('app-root');
    if (!root) return;
    if (data?.error === 'operations_workspace_forbidden') {
        if (typeof removeAppDrawer === 'function') removeAppDrawer();
        root.innerHTML = `
            <section class="card" role="alert">
                <h2>운영 대시보드 접근 권한이 없습니다</h2>
                <a class="btn btn-primary" href="./">내 수업으로</a>
            </section>`;
        return;
    }
    const reset = data?.error === 'database_read_limit' ? new Date(data.retryAt) : null;
    const retryTime = reset && reset.getTime() > Date.now()
        ? new Intl.DateTimeFormat('ko-KR', {
            timeZone: 'Asia/Seoul', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
        }).format(reset)
        : '';

    root.innerHTML = `
        <section class="card" role="alert">
            <h2>운영 데이터를 불러올 수 없습니다</h2>
            <p></p>
            <button type="button" class="btn btn-primary">다시 불러오기</button>
        </section>`;
    root.querySelector('p').textContent = retryTime
        ? `데이터 조회 한도에 도달했습니다. 한국시간 ${retryTime}부터 다시 시도해 주세요.`
        : '서버 연결을 확인한 뒤 다시 불러와 주세요.';
    const button = root.querySelector('button');
    button.addEventListener('click', async () => {
        button.disabled = true;
        try {
            await loadData(true);
        } finally {
            button.disabled = false;
        }
    });
}

async function loadData(isInitial = false) {
    const session = getSession();
    if (typeof apmsClassHashNoteLoad === 'function') apmsClassHashNoteLoad(session); // N4: 첫 호출이 부팅. 새로고침 시 반 화면 복원 판단용
    if (!session) { renderLogin(); return; }

    state.auth = { id: session.id, name: session.name, role: session.role };
    state.ui.userName = session.name;

    const scopeBtn = document.querySelector('header nav button');
    if (scopeBtn) scopeBtn.style.display = 'none';

    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) logoutBtn.remove();

    if (isInitial) toast('데이터 동기화 중...', 'info');
    const data = await api.get('initial-data');
    if (data?.error === 'Unauthorized') { logout(); return; }
    if (data?.status === 401) return; // parseApiResponse already shows the sign-in screen.
    if (!data || data.error || data.success === false
        || !Array.isArray(data.students) || !Array.isArray(data.classes)
        || !Array.isArray(data.consultations)) {
        notifyApiFailure('initial-data', data?.error || 'invalid response');
        if (isInitial || data?.error === 'operations_workspace_forbidden') renderInitialDataError(data);
        return;
    }

    const role = data.viewer?.role || session.role;
    const accountRole = data.viewer?.account_role || session.role;
    const activeSession = getSession();
    if (!activeSession || activeSession.id !== session.id || activeSession.session_token !== session.session_token) return;
    if (accountRole !== activeSession.role) setSession({ ...activeSession, role: accountRole });
    const permissions = Array.isArray(data.staff_permissions) ? data.staff_permissions : [];
    const hasPermission = key => permissions.some(row =>
        String(row.teacher_id) === String(session.id) && row.branch === 'apmath' && row.permission_key === key && Number(row.allowed) === 1);
    const allMaster = hasPermission('apms.all_master');
    state.auth = {
        id: session.id,
        name: session.name,
        role,
        accountRole,
        canOpenOperations: role === 'teacher' && allMaster,
        canRestoreStudentRecords: role === 'admin' && hasPermission('apms.student_records.restore'),
        isAllMaster: role === 'admin' && allMaster
    };

    state.db = {
        classes: Array.isArray(data.classes) ? data.classes : [],
        class_time_slots: Array.isArray(data.class_time_slots) ? data.class_time_slots : [],
        timetable_classes: Array.isArray(data.timetable_classes) ? data.timetable_classes : [],
        timetable_class_students: Array.isArray(data.timetable_class_students) ? data.timetable_class_students : [],
        timetable_students: Array.isArray(data.timetable_students) ? data.timetable_students : [],
        timetable_class_textbooks: Array.isArray(data.timetable_class_textbooks) ? data.timetable_class_textbooks : [],
        timetable_class_daily_records: Array.isArray(data.timetable_class_daily_records) ? data.timetable_class_daily_records : [],
        timetable_class_daily_progress: Array.isArray(data.timetable_class_daily_progress) ? data.timetable_class_daily_progress : [],
        class_progress_date: data.class_progress_date || '',
        class_progress_taxonomy_version: data.class_progress_taxonomy_version || '',
        class_progress_taxonomy: Array.isArray(data.class_progress_taxonomy) ? data.class_progress_taxonomy : [],
        class_progress_snapshots: Array.isArray(data.class_progress_snapshots) ? data.class_progress_snapshots : [],
        class_progress_items: Array.isArray(data.class_progress_items) ? data.class_progress_items : [],
        class_progress_phases: Array.isArray(data.class_progress_phases) ? data.class_progress_phases : [],
        students: normalizeStudentRows(data.students),
        class_students: Array.isArray(data.class_students) ? data.class_students : [],
        attendance: Array.isArray(data.attendance) ? data.attendance : [],
        homework: Array.isArray(data.homework) ? data.homework : [],
        exam_sessions: Array.isArray(data.exam_sessions) ? data.exam_sessions : [],
        wrong_answers: Array.isArray(data.wrong_answers) ? data.wrong_answers : [],
        class_exam_assignments: Array.isArray(data.class_exam_assignments) ? data.class_exam_assignments : [],
        wrong_clinic_status: Array.isArray(data.wrong_clinic_status) ? data.wrong_clinic_status : [],
        report_exam_cohort_stats: Array.isArray(data.report_exam_cohort_stats) ? data.report_exam_cohort_stats : [],
        exam_blueprints: Array.isArray(data.exam_blueprints) ? data.exam_blueprints : [],
        question_reports_enabled: data.question_reports_enabled === true,
        exam_question_reviews: Array.isArray(data.exam_question_reviews) ? data.exam_question_reviews : [],
        exam_analysis_meta: Array.isArray(data.exam_analysis_meta) ? data.exam_analysis_meta : [],
        attendance_history: Array.isArray(data.attendance_history) ? data.attendance_history : [],
        homework_history: Array.isArray(data.homework_history) ? data.homework_history : [],
        consultations: Array.isArray(data.consultations) ? data.consultations : [],
        operation_memos: Array.isArray(data.operation_memos) ? data.operation_memos : [],
        exam_schedules: Array.isArray(data.exam_schedules) ? data.exam_schedules : [],
        academy_schedules: Array.isArray(data.academy_schedules) ? data.academy_schedules : [],
        public_holidays: Array.isArray(data.public_holidays) ? data.public_holidays : (state.db.public_holidays || []),
        school_exam_records: Array.isArray(data.school_exam_records) ? data.school_exam_records : [],
        journals: Array.isArray(data.journals) ? data.journals : [],
        class_textbooks: Array.isArray(data.class_textbooks) ? data.class_textbooks : [],
        class_daily_records: Array.isArray(data.class_daily_records) ? data.class_daily_records : [],
        class_daily_progress: Array.isArray(data.class_daily_progress) ? data.class_daily_progress : [],
        parent_contacts: Array.isArray(data.parent_contacts) ? data.parent_contacts : [],
        message_logs: Array.isArray(data.message_logs) ? data.message_logs : [],
        student_status_history: Array.isArray(data.student_status_history) ? data.student_status_history : [],
        class_transfer_history: Array.isArray(data.class_transfer_history) ? data.class_transfer_history : [],
        timetable_conflict_logs: Array.isArray(data.timetable_conflict_logs) ? data.timetable_conflict_logs : [],
        timetable_conflict_overrides: Array.isArray(data.timetable_conflict_overrides) ? data.timetable_conflict_overrides : []
    };
    if (state.ui) {
        state.ui.classProgressCache = {};
        state.ui.classDailyRecordCache = {};
        state.ui.classProgressPhaseCache = {};
        state.ui.classProgressPhaseInitialDataInvalid = {};
    }
    apmsInvalidateMonthlyCalendar(data);
    apmsInvalidateDataIndexes();
    apmsGetDataIndexes();
    
    // N4: 부팅·로그인 직후(isInitial)이고 열린 반이 없으면, 주소의 #class=<id>로 반 화면을 복원한다(접근 가능한 반만).
    const restoreClassId = (isInitial && !state.ui.currentClassId && typeof apmsClassHashRestoreTarget === 'function')
        ? apmsClassHashRestoreTarget(session) : '';
    if (state.ui.currentClassId) {
        renderClass(state.ui.currentClassId);
    } else if (restoreClassId) {
        apmsClassHashRestore(restoreClassId);
    } else {
        if (typeof apmsClassHashBootDone === 'function') apmsClassHashBootDone(false);
        if (state.auth.role === 'admin' && typeof renderAdminControlCenter === 'function') {
            renderAdminControlCenter();
        } else {
            renderDashboard();
        }
    }
    if (isInitial && ['admin', 'teacher'].includes(session.role)) {
        if (typeof wsxOpenFromArchive !== 'function' || !await wsxOpenFromArchive()) window.ArchiveCounselCenter?.openFromArchive?.();
    }
}

async function refreshDataOnly() {
    const session = getSession();
    if (!session) return false;
    const data = await api.get('initial-data');
    if (!data || data.error || data.success === false
        || (!Array.isArray(data.students) && !Array.isArray(data.timetable_students))) return false;

    state.db = { 
        ...state.db, 
        question_reports_enabled: data.question_reports_enabled === true,
        students: Array.isArray(data.students) ? normalizeStudentRows(data.students) : (state.db.students || []),
        classes: Array.isArray(data.classes) ? data.classes : (state.db.classes || []),
        class_time_slots: Array.isArray(data.class_time_slots) ? data.class_time_slots : (state.db.class_time_slots || []),
        class_students: Array.isArray(data.class_students) ? data.class_students : (state.db.class_students || []),
        timetable_classes: Array.isArray(data.timetable_classes) ? data.timetable_classes : (state.db.timetable_classes || []),
        timetable_class_students: Array.isArray(data.timetable_class_students) ? data.timetable_class_students : (state.db.timetable_class_students || []),
        timetable_students: Array.isArray(data.timetable_students) ? data.timetable_students : (state.db.timetable_students || []),
        timetable_class_textbooks: Array.isArray(data.timetable_class_textbooks) ? data.timetable_class_textbooks : (state.db.timetable_class_textbooks || []),
        timetable_class_daily_records: Array.isArray(data.timetable_class_daily_records) ? data.timetable_class_daily_records : (state.db.timetable_class_daily_records || []),
        timetable_class_daily_progress: Array.isArray(data.timetable_class_daily_progress) ? data.timetable_class_daily_progress : (state.db.timetable_class_daily_progress || []),
        class_progress_date: data.class_progress_date || state.db.class_progress_date || '',
        class_progress_taxonomy_version: data.class_progress_taxonomy_version || state.db.class_progress_taxonomy_version || '',
        class_progress_taxonomy: Array.isArray(data.class_progress_taxonomy) ? data.class_progress_taxonomy : (state.db.class_progress_taxonomy || []),
        class_progress_snapshots: Array.isArray(data.class_progress_snapshots) ? data.class_progress_snapshots : (state.db.class_progress_snapshots || []),
        class_progress_items: Array.isArray(data.class_progress_items) ? data.class_progress_items : (state.db.class_progress_items || []),
        class_progress_phases: Array.isArray(data.class_progress_phases) ? data.class_progress_phases : (state.db.class_progress_phases || []),
        attendance: Array.isArray(data.attendance) ? data.attendance : [], 
        homework: Array.isArray(data.homework) ? data.homework : [], 
        exam_sessions: Array.isArray(data.exam_sessions) ? data.exam_sessions : [], 
        wrong_answers: Array.isArray(data.wrong_answers) ? data.wrong_answers : [], 
        class_exam_assignments: Array.isArray(data.class_exam_assignments) ? data.class_exam_assignments : (state.db.class_exam_assignments || []),
        wrong_clinic_status: Array.isArray(data.wrong_clinic_status) ? data.wrong_clinic_status : (state.db.wrong_clinic_status || []),
        report_exam_cohort_stats: Array.isArray(data.report_exam_cohort_stats) ? data.report_exam_cohort_stats : [],
        exam_blueprints: Array.isArray(data.exam_blueprints) ? data.exam_blueprints : (state.db.exam_blueprints || []),
        attendance_history: Array.isArray(data.attendance_history) ? data.attendance_history : [], 
        homework_history: Array.isArray(data.homework_history) ? data.homework_history : [],
        consultations: Array.isArray(data.consultations) ? data.consultations : [],
        operation_memos: Array.isArray(data.operation_memos) ? data.operation_memos : [],
        exam_schedules: Array.isArray(data.exam_schedules) ? data.exam_schedules : [],
        academy_schedules: Array.isArray(data.academy_schedules) ? data.academy_schedules : (state.db.academy_schedules || []),
        public_holidays: Array.isArray(data.public_holidays) ? data.public_holidays : (state.db.public_holidays || []),
        school_exam_records: Array.isArray(data.school_exam_records) ? data.school_exam_records : (state.db.school_exam_records || []),
        journals: Array.isArray(data.journals) ? data.journals : (state.db.journals || []),
        class_textbooks: Array.isArray(data.class_textbooks) ? data.class_textbooks : (state.db.class_textbooks || []),
        class_daily_records: Array.isArray(data.class_daily_records) ? data.class_daily_records : (state.db.class_daily_records || []),
        class_daily_progress: Array.isArray(data.class_daily_progress) ? data.class_daily_progress : (state.db.class_daily_progress || []),
        parent_contacts: Array.isArray(data.parent_contacts) ? data.parent_contacts : (state.db.parent_contacts || []),
        message_logs: Array.isArray(data.message_logs) ? data.message_logs : (state.db.message_logs || []),
        student_status_history: Array.isArray(data.student_status_history) ? data.student_status_history : (state.db.student_status_history || []),
        class_transfer_history: Array.isArray(data.class_transfer_history) ? data.class_transfer_history : (state.db.class_transfer_history || []),
        timetable_conflict_logs: Array.isArray(data.timetable_conflict_logs) ? data.timetable_conflict_logs : (state.db.timetable_conflict_logs || []),
        timetable_conflict_overrides: Array.isArray(data.timetable_conflict_overrides) ? data.timetable_conflict_overrides : (state.db.timetable_conflict_overrides || [])
    };
    if (state.ui) {
        state.ui.classProgressCache = {};
        state.ui.classDailyRecordCache = {};
        state.ui.classProgressPhaseCache = {};
        state.ui.classProgressPhaseInitialDataInvalid = {};
    }
    apmsInvalidateMonthlyCalendar(data);
    apmsInvalidateDataIndexes();
    apmsGetDataIndexes();
    return true;
}


// ── APMS 공통 데이터 인덱스 / 빠른 조회 헬퍼 ─────────────────────────────
// 기존 state.db 원본 배열은 그대로 두고, 화면 렌더링 중 반복 find/filter 되는 조회만 Map 캐시로 보조한다.
// 배열 참조가 바뀌면 자동 재생성되므로 loadData/refreshDataOnly 이후에도 안전하게 따라간다.
function apmsGetDbArray(name) {
    return (state && state.db && Array.isArray(state.db[name])) ? state.db[name] : [];
}

function apmsGroupBy(rows, keyGetter) {
    const map = new Map();
    (Array.isArray(rows) ? rows : []).forEach(row => {
        const key = String(keyGetter(row) || '').trim();
        if (!key) return;
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(row);
    });
    return map;
}

function apmsMapById(rows) {
    const map = new Map();
    (Array.isArray(rows) ? rows : []).forEach(row => {
        const id = String(row && row.id || '').trim();
        if (id) map.set(id, row);
    });
    return map;
}

function apmsBuildDataIndexes() {
    const students = apmsGetDbArray('students');
    const classes = apmsGetDbArray('classes');
    const classStudents = apmsGetDbArray('class_students');
    const attendance = apmsGetDbArray('attendance');
    const homework = apmsGetDbArray('homework');
    const examSessions = apmsGetDbArray('exam_sessions');
    const consultations = apmsGetDbArray('consultations');
    const wrongAnswers = apmsGetDbArray('wrong_answers');
    const examBlueprints = apmsGetDbArray('exam_blueprints');
    const classDailyRecords = apmsGetDbArray('class_daily_records');
    const classDailyProgress = apmsGetDbArray('class_daily_progress');
    const academySchedules = apmsGetDbArray('academy_schedules');

    const studentsById = apmsMapById(students);
    const classesById = apmsMapById(classes);
    const classStudentByStudentId = new Map();
    const classStudentRowsByClassId = new Map();
    const studentIdsByClassId = new Map();
    const studentsByClassId = new Map();

    classStudents.forEach(row => {
        const studentId = String(row && row.student_id || '').trim();
        const classId = String(row && row.class_id || '').trim();
        if (!studentId || !classId) return;
        if (!classStudentByStudentId.has(studentId)) classStudentByStudentId.set(studentId, row);
        if (!classStudentRowsByClassId.has(classId)) classStudentRowsByClassId.set(classId, []);
        classStudentRowsByClassId.get(classId).push(row);
        if (!studentIdsByClassId.has(classId)) studentIdsByClassId.set(classId, []);
        studentIdsByClassId.get(classId).push(studentId);
        const student = studentsById.get(studentId);
        if (student) {
            if (!studentsByClassId.has(classId)) studentsByClassId.set(classId, []);
            studentsByClassId.get(classId).push(student);
        }
    });

    const attendanceByStudentDate = new Map();
    attendance.forEach(row => {
        const key = apmsStudentDateKey(row && row.student_id, row && row.date);
        if (key) attendanceByStudentDate.set(key, row);
    });

    const homeworkByStudentDate = new Map();
    homework.forEach(row => {
        const key = apmsStudentDateKey(row && row.student_id, row && row.date);
        if (key) homeworkByStudentDate.set(key, row);
    });

    const examSessionsByStudentId = apmsGroupBy(examSessions, row => row && row.student_id);
    examSessionsByStudentId.forEach(rows => rows.sort((a, b) =>
        String(b.exam_date || '').localeCompare(String(a.exam_date || '')) ||
        String(b.id || '').localeCompare(String(a.id || ''))
    ));

    const examSessionsByStudentDateTitle = new Map();
    examSessions.forEach(row => {
        const sid = String(row && row.student_id || '').trim();
        const date = String(row && row.exam_date || '').trim();
        const title = String(row && row.exam_title || '').trim();
        if (!sid || !date || !title) return;
        const key = [sid, date, title].join('|');
        if (!examSessionsByStudentDateTitle.has(key)) examSessionsByStudentDateTitle.set(key, []);
        examSessionsByStudentDateTitle.get(key).push(row);
    });

    const consultationsByStudentId = apmsGroupBy(consultations, row => row && row.student_id);
    consultationsByStudentId.forEach(rows => rows.sort((a, b) =>
        String(b.date || '').localeCompare(String(a.date || '')) ||
        String(b.created_at || '').localeCompare(String(a.created_at || ''))
    ));

    const wrongAnswersBySessionId = apmsGroupBy(wrongAnswers, row => row && row.session_id);

    const examBlueprintsByArchiveQuestion = new Map();
    examBlueprints.forEach(row => {
        const archiveFile = String(row && row.archive_file || '').trim();
        const questionNo = Number(row && row.question_no || 0);
        if (!archiveFile || !questionNo) return;
        examBlueprintsByArchiveQuestion.set([archiveFile, questionNo].join('|'), row);
    });

    const classDailyRecordsByClassId = apmsGroupBy(classDailyRecords, row => row && row.class_id);
    classDailyRecordsByClassId.forEach(rows => rows.sort((a, b) =>
        String(b.date || '').localeCompare(String(a.date || '')) ||
        String(b.created_at || '').localeCompare(String(a.created_at || ''))
    ));
    const classDailyProgressByRecordId = apmsGroupBy(classDailyProgress, row => row && row.record_id);

    return {
        _refs: { students, classes, classStudents, attendance, homework, examSessions, consultations, wrongAnswers, examBlueprints, classDailyRecords, classDailyProgress, academySchedules },
        studentsById,
        classesById,
        classStudentByStudentId,
        classStudentRowsByClassId,
        studentIdsByClassId,
        studentsByClassId,
        attendanceByStudentDate,
        homeworkByStudentDate,
        examSessionsByStudentId,
        examSessionsByStudentDateTitle,
        consultationsByStudentId,
        wrongAnswersBySessionId,
        examBlueprintsByArchiveQuestion,
        classDailyRecordsByClassId,
        classDailyProgressByRecordId,
        academySchedules
    };
}

function apmsGetDataIndexes() {
    if (!state) return apmsBuildDataIndexes();
    const idx = state.dataIndexes;
    const refs = idx && idx._refs;
    const sameRefs = refs &&
        refs.students === apmsGetDbArray('students') &&
        refs.classes === apmsGetDbArray('classes') &&
        refs.classStudents === apmsGetDbArray('class_students') &&
        refs.attendance === apmsGetDbArray('attendance') &&
        refs.homework === apmsGetDbArray('homework') &&
        refs.examSessions === apmsGetDbArray('exam_sessions') &&
        refs.consultations === apmsGetDbArray('consultations') &&
        refs.wrongAnswers === apmsGetDbArray('wrong_answers') &&
        refs.examBlueprints === apmsGetDbArray('exam_blueprints') &&
        refs.classDailyRecords === apmsGetDbArray('class_daily_records') &&
        refs.classDailyProgress === apmsGetDbArray('class_daily_progress') &&
        refs.academySchedules === apmsGetDbArray('academy_schedules');
    if (sameRefs) return idx;
    state.dataIndexes = apmsBuildDataIndexes();
    return state.dataIndexes;
}

function apmsInvalidateDataIndexes() {
    if (state) state.dataIndexes = null;
}

function apmsStudentDateKey(studentId, date) {
    const sid = String(studentId || '').trim();
    const d = String(date || '').slice(0, 10);
    return sid && d ? `${sid}|${d}` : '';
}

function apmsGetAttendanceRecordForStudentDate(studentId, date) {
    return apmsGetDataIndexes().attendanceByStudentDate.get(apmsStudentDateKey(studentId, date)) || null;
}

function apmsGetHomeworkRecordForStudentDate(studentId, date) {
    return apmsGetDataIndexes().homeworkByStudentDate.get(apmsStudentDateKey(studentId, date)) || null;
}

function apmsGetExamSessionsForStudentDateTitle(studentId, date, title) {
    const sid = String(studentId || '').trim();
    const d = String(date || '').slice(0, 10);
    const t = String(title || '').trim();
    if (!sid || !d || !t) return [];
    return (apmsGetDataIndexes().examSessionsByStudentDateTitle.get([sid, d, t].join('|')) || []).slice();
}

function apmsHasConsultationForStudentDate(studentId, date) {
    const d = String(date || '').slice(0, 10);
    if (!d) return false;
    return apmsGetConsultationsForStudent(studentId).some(c =>
        String(c && (c.date || c.consultation_date || c.created_at) || '').slice(0, 10) === d
    );
}

function apmsGetExamBlueprintByArchiveQuestion(archiveFile, questionNo) {
    const file = String(archiveFile || '').trim();
    const no = Number(questionNo || 0);
    if (!file || !no) return null;
    return apmsGetDataIndexes().examBlueprintsByArchiveQuestion.get([file, no].join('|')) || null;
}

function apmsGetStudentById(studentId) {
    return apmsGetDataIndexes().studentsById.get(String(studentId || '')) || null;
}

function apmsGetClassById(classId) {
    return apmsGetDataIndexes().classesById.get(String(classId || '')) || null;
}

function apmsGetClassOptionDayLabel(value) {
    const raw = String(value || '').trim().toLowerCase();
    if (!raw) return '';
    if (raw === 'mwf') return '월수금';
    if (raw === 'ttf') return '화목금';

    const dayMap = {
        '1': '월', mon: '월', monday: '월',
        '2': '화', tue: '화', tuesday: '화',
        '3': '수', wed: '수', wednesday: '수',
        '4': '목', thu: '목', thursday: '목',
        '5': '금', fri: '금', friday: '금',
        '6': '토', sat: '토', saturday: '토',
        '0': '일', '7': '일', sun: '일', sunday: '일'
    };
    const parts = raw.split(/[,\s\/|·.]+/).map(part => dayMap[part] || '').filter(Boolean);
    return parts.length ? parts.join('') : String(value || '').trim();
}

function apmsNormalizeClassOptionClock(value) {
    const match = String(value || '').trim().match(/^(\d{1,2}):(\d{2})/);
    if (!match) return '';
    return `${Number(match[1])}:${match[2]}`;
}

function apmsInferClassOptionPeriodFromRange(start, end) {
    const key = `${apmsNormalizeClassOptionClock(start)}~${apmsNormalizeClassOptionClock(end)}`;
    const periodMap = {
        '4:50~6:20': '1교시',
        '16:50~18:20': '1교시',
        '6:30~8:00': '2교시',
        '18:30~20:00': '2교시',
        '8:00~9:30': '3교시',
        '20:00~21:30': '3교시'
    };
    return periodMap[key] || '';
}

function apmsGetClassOptionTimeParts(cls) {
    const raw = String(cls && cls.time_label || '').trim();
    if (!raw) return { period: '', time: '' };

    const periodMatch = raw.match(/([123]\s*교시)/);
    const rangeMatch = raw.match(/(\d{1,2}:\d{2})\s*[~\-–—]\s*(\d{1,2}:\d{2})/);
    const period = periodMatch ? periodMatch[1].replace(/\s+/g, '') : (rangeMatch ? apmsInferClassOptionPeriodFromRange(rangeMatch[1], rangeMatch[2]) : '');
    const time = rangeMatch ? `${rangeMatch[1]}~${rangeMatch[2]}` : '';

    if (period || time) return { period, time };
    return { period: '', time: raw };
}

function apmsGetClassOptionBaseLabel(cls) {
    const name = String(cls && cls.name || '').trim() || '미지정 반';
    const teacher = String(cls && (cls.teacher_name || cls.teacherName || cls.teacher) || '').trim();
    const day = apmsGetClassOptionDayLabel(cls && (cls.day_group || cls.schedule_days));
    const timeParts = apmsGetClassOptionTimeParts(cls);
    return [name, teacher, day, timeParts.period, timeParts.time]
        .map(part => String(part || '').trim())
        .filter(Boolean)
        .join(' · ');
}

function apmsGetClassOptionIdentity(cls) {
    return String(cls && (cls.id || cls.class_id || cls.version_class_id || cls.source_class_id) || '').trim();
}

function apmsGetClassOptionDisplayLabel(cls, classList) {
    const label = apmsGetClassOptionBaseLabel(cls);
    const id = apmsGetClassOptionIdentity(cls);
    const rows = Array.isArray(classList) ? classList : (state && state.db && Array.isArray(state.db.classes) ? state.db.classes : []);
    if (!label || !id || !rows.length) return label;

    const duplicates = rows.filter(row => apmsGetClassOptionBaseLabel(row) === label);
    if (duplicates.length <= 1) return label;

    const index = duplicates.findIndex(row => apmsGetClassOptionIdentity(row) === id);
    return index > 0 ? `${label} · #${index + 1}` : label;
}

function apmsGetClassStudentMap(studentId) {
    return apmsGetDataIndexes().classStudentByStudentId.get(String(studentId || '')) || null;
}

function apmsGetClassIdForStudent(studentId) {
    return String(apmsGetClassStudentMap(studentId)?.class_id || '');
}

function apmsGetClassStudentIds(classId) {
    return (apmsGetDataIndexes().studentIdsByClassId.get(String(classId || '')) || []).slice();
}

function apmsGetStudentsForClass(classId) {
    return (apmsGetDataIndexes().studentsByClassId.get(String(classId || '')) || []).slice();
}

function apmsGetExamSessionsForStudent(studentId) {
    return (apmsGetDataIndexes().examSessionsByStudentId.get(String(studentId || '')) || []).slice();
}

// 학교 시험 성적으로 세는 응시만(유사 시험지로 출제된 응시 제외). 최근 평균·성적 추이·목표 달성률은 이 목록으로 계산한다.
// 판정은 js/similar-exam.js 한 곳(출제 archive_file 경로가 similar/ 아래인지, 저장 안 함).
function apmsGetScoreExamSessionsForStudent(studentId) {
    return apmsGetExamSessionsForStudent(studentId).filter(row => !globalThis.ApSimilarExam?.isSimilarExamRow(row));
}

function apmsGetConsultationsForStudent(studentId) {
    return (apmsGetDataIndexes().consultationsByStudentId.get(String(studentId || '')) || []).slice();
}

function apmsGetWrongAnswersForSession(sessionId) {
    return (apmsGetDataIndexes().wrongAnswersBySessionId.get(String(sessionId || '')) || []).slice();
}

function apmsGetLatestClassDailyRecord(classId) {
    return (apmsGetDataIndexes().classDailyRecordsByClassId.get(String(classId || '')) || [])[0] || null;
}

function apmsGetClassDailyProgressRows(recordId) {
    return (apmsGetDataIndexes().classDailyProgressByRecordId.get(String(recordId || '')) || []).slice();
}

function getStudentTargetScore(studentId) {
    const student = typeof apmsGetStudentById === 'function' ? apmsGetStudentById(studentId) : (state.db.students || []).find(s => String(s.id) === String(studentId));
    const raw = student?.target_score;
    if (raw === undefined || raw === null || raw === '') return null;
    const score = Number(raw);
    if (!Number.isFinite(score)) return null;
    return Math.max(0, Math.min(100, Math.round(score)));
}

function computeStudentTargetProgress(studentId, limit = 3) {
    const targetScore = getStudentTargetScore(studentId);
    if (targetScore === null) {
        return {
            targetScore: null,
            currentAverage: null,
            remainScore: null,
            achievementRate: null
        };
    }

    const scores = (typeof apmsGetScoreExamSessionsForStudent === 'function' ? apmsGetScoreExamSessionsForStudent(studentId) : (state.db.exam_sessions || []).filter(e => String(e.student_id) === String(studentId) && !globalThis.ApSimilarExam?.isSimilarExamRow(e)).sort((a, b) => String(b.exam_date || '').localeCompare(String(a.exam_date || '')) || String(b.id || '').localeCompare(String(a.id || ''))))
        .filter(e => e.scoring_status !== 'provisional' && e.score != null && String(e.score).trim() !== '' && Number.isFinite(Number(e.score)))
        .slice(0, limit)
        .map(e => Number(e.score));

    if (!scores.length) {
        return {
            targetScore,
            currentAverage: null,
            remainScore: null,
            achievementRate: null
        };
    }

    const currentAverage = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
    return {
        targetScore,
        currentAverage,
        remainScore: Math.max(targetScore - currentAverage, 0),
        achievementRate: targetScore > 0 ? Math.round((currentAverage / targetScore) * 100) : null
    };
}

function setExamBlueprintsForFiles(blueprints = []) {
    if (!Array.isArray(blueprints)) return;

    const incomingKeys = new Set(
        blueprints
            .filter(bp => bp && bp.archive_file && bp.question_no !== undefined && bp.question_no !== null)
            .map(bp => `${bp.archive_file}::${Number(bp.question_no)}`)
    );

    const kept = (state.db.exam_blueprints || []).filter(bp =>
        !incomingKeys.has(`${bp.archive_file}::${Number(bp.question_no)}`)
    );

    state.db.exam_blueprints = kept.concat(blueprints);
}

function findBlueprintForWrong(session, questionId) {
    if (!session || !session.archive_file) return null;

    const qNo = Number(questionId);
    if (!Number.isFinite(qNo)) return null;

    return (state.db.exam_blueprints || []).find(bp =>
        bp.archive_file === session.archive_file &&
        Number(bp.question_no) === qNo
    ) || null;
}

// [UI Standard Applied]: 오답 칩 보정
function buildWrongUnitChip(session, questionId) {
    const bp = findBlueprintForWrong(session, questionId);
    const qNo = String(questionId);
    const unit = bp ? (bp.standard_unit || bp.standard_unit_key || '') : '';
    const label = unit ? `Q${qNo} · ${unit}` : `Q${qNo}`;

    return `<span style="display:inline-flex; align-items:center; background:rgba(255,71,87,0.08); color:var(--error); border:1px solid rgba(255,71,87,0.15); border-radius:999px; padding:4px 10px; margin:2px; font-size:11px; font-weight:600; line-height:1.5;">${label}</span>`;
}

async function ensureBlueprintsForSessions(sessions = []) {
    const files = [...new Set(
        (sessions || [])
            .map(s => s && s.archive_file)
            .filter(v => v && String(v).trim())
    )];

    for (const file of files) {
        const already = (state.db.exam_blueprints || []).some(bp => bp.archive_file === file);
        if (already) continue;

        try {
            const res = await api.get(`exam-blueprints?file=${encodeURIComponent(file)}`);
            if (res && Array.isArray(res.items)) {
                setExamBlueprintsForFiles(res.items);
            }
        } catch (e) {
            console.warn('[3C1] blueprint load failed:', file, e);
        }
    }
}

function getWrongConceptFromSession(session, questionId) {
    const bp = findBlueprintForWrong(session, questionId);
    if (!bp) return null;

    const unitKey = bp.standard_unit_key || '';
    const unit = bp.standard_unit || unitKey;
    const course = bp.standard_course || '';
    const cluster = bp.concept_cluster_key || '';

    if (!unit && !unitKey && !cluster) return null;

    return { unitKey, unit, course, cluster, label: unit || unitKey || cluster };
}

function sortWeakUnitEntries(mapObj) {
    return Object.values(mapObj).sort((a, b) => {
        if (b.count !== a.count) return b.count - a.count;
        return String(a.label).localeCompare(String(b.label));
    });
}

function computeStudentWeakUnits(studentId) {
    const sessions = typeof apmsGetExamSessionsForStudent === 'function'
        ? apmsGetExamSessionsForStudent(studentId)
        : (state.db.exam_sessions || []).filter(e => String(e.student_id) === String(studentId));
    const sessionMap = new Map(sessions.map(e => [String(e.id), e]));
    const bucket = {};

    (state.db.wrong_answers || []).forEach(w => {
        const session = sessionMap.get(String(w.session_id));
        if (!session || !session.archive_file) return;

        const concept = getWrongConceptFromSession(session, w.question_id);
        if (!concept) return;

        const key = concept.unitKey || concept.label;
        if (!bucket[key]) {
            bucket[key] = {
                key,
                label: concept.label,
                unitKey: concept.unitKey,
                course: concept.course,
                cluster: concept.cluster,
                count: 0,
                questions: []
            };
        }

        bucket[key].count += 1;
        bucket[key].questions.push({
            sessionId: session.id,
            examTitle: session.exam_title,
            examDate: session.exam_date,
            score: session.score,
            questionCount: session.question_count,
            archiveFile: session.archive_file || '',
            questionId: w.question_id
        });
    });

    return sortWeakUnitEntries(bucket);
}

function computeClassWeakUnits(classId, examTitle = '', examDate = '') {
    const ids = (state.db.class_students || []).filter(m => m.class_id === classId).map(m => m.student_id);
    const sessions = (state.db.exam_sessions || []).filter(e => {
        if (!ids.includes(e.student_id)) return false;
        if (examTitle && e.exam_title !== examTitle) return false;
        if (examDate && e.exam_date !== examDate) return false;
        return true;
    });

    const sessionMap = new Map(sessions.map(e => [e.id, e]));
    const bucket = {};

    (state.db.wrong_answers || []).forEach(w => {
        const session = sessionMap.get(w.session_id);
        if (!session || !session.archive_file) return;

        const concept = getWrongConceptFromSession(session, w.question_id);
        if (!concept) return;

        const key = concept.unitKey || concept.label;
        if (!bucket[key]) {
            bucket[key] = {
                key,
                label: concept.label,
                unitKey: concept.unitKey,
                course: concept.course,
                cluster: concept.cluster,
                count: 0,
                students: new Set(),
                questions: []
            };
        }

        bucket[key].count += 1;
        bucket[key].students.add(session.student_id);
        bucket[key].questions.push({
            sessionId: session.id,
            studentId: session.student_id,
            examTitle: session.exam_title,
            examDate: session.exam_date,
            score: session.score,
            questionCount: session.question_count,
            archiveFile: session.archive_file || '',
            questionId: w.question_id
        });
    });

    const result = sortWeakUnitEntries(bucket);
    result.forEach(item => {
        item.studentCount = item.students.size;
        delete item.students;
    });
    return result;
}

function apEscapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getStudentNameById(studentId) {
    return (state.db.students || []).find(s => s.id === studentId)?.name || '학생';
}

function makeWeakUnitDetailKey(item, mode, title, context = null) {
    if (!state.ui.weakUnitDetails) state.ui.weakUnitDetails = {};
    const key = `wu_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    state.ui.weakUnitDetails[key] = { item, mode, title, context };
    return key;
}

// [UI Standard Applied]: 취약단원 상세 리스트
function renderWeakUnitDetailList(item, mode = 'student') {
    const questions = Array.isArray(item?.questions) ? item.questions : [];
    if (!questions.length) {
        return `<div style="font-size:12px; color:var(--secondary); background:var(--bg); border:1px dashed var(--border); border-radius:12px; padding:14px; text-align:center; font-weight:600; line-height:1.5;">상세 오답 기록이 없습니다.</div>`;
    }

    return `
        <div style="display:flex; flex-direction:column; gap:10px; max-height:60vh; overflow-y:auto; padding-right:2px;">
            ${questions.map(q => {
                const studentLabel = mode === 'class'
                    ? `<div style="font-size:14px; font-weight:700; color:var(--primary); line-height:1.4;">${apEscapeHtml(getStudentNameById(q.studentId))}</div>`
                    : '';
                const scoreLabel = q.score !== undefined && q.score !== null && q.score !== ''
                    ? `<span style="font-size:11px; color:var(--secondary); font-weight:600; line-height:1.5;">${apEscapeHtml(q.score)}점</span>`
                    : '';

                return `
                    <div style="border:1px solid var(--border); background:var(--surface); border-radius:18px; padding:14px 12px;">
                        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
                            <div style="flex:1; min-width:0;">
                                ${studentLabel}
                                <div style="font-size:14px; color:var(--text); font-weight:700; line-height:1.4; word-break:break-word;">${apEscapeHtml(q.examTitle || '시험명 없음')}</div>
                                <div style="font-size:11px; color:var(--secondary); margin-top:3px; font-weight:600; line-height:1.5;">${apEscapeHtml(q.examDate || '')} ${scoreLabel ? `· ${scoreLabel}` : ''}</div>
                            </div>
                            <div style="font-size:13px; font-weight:700; color:var(--error); background:rgba(255,71,87,0.08); border-radius:8px; padding:4px 8px; white-space:nowrap; line-height:1.5;">Q${apEscapeHtml(q.questionId)}</div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function openWeakUnitDetail(detailKey) {
    const payload = state.ui.weakUnitDetails?.[detailKey];
    if (!payload || !payload.item) {
        toast('상세 데이터를 찾을 수 없습니다.', 'warn');
        return;
    }

    const item = payload.item;
    const mode = payload.mode || 'student';
    const title = payload.title || '취약 단원 상세';
    const studentCountHtml = mode === 'class' && item.studentCount
        ? `<span style="font-size:11px; color:var(--secondary); font-weight:600; margin-left:6px; line-height:1.5;">${item.studentCount}명</span>`
        : '';

    showModal(`📌 ${apEscapeHtml(item.label || title)}`, `
        <div style="background:var(--bg); border:1px solid transparent; border-radius:12px; padding:12px 14px; margin-bottom:12px;">
            <div style="font-size:16px; font-weight:700; color:var(--primary); line-height:1.3;">${apEscapeHtml(item.label || '')}</div>
            <div style="font-size:11px; color:var(--secondary); margin-top:4px; font-weight:600; line-height:1.5;">
                ${item.unitKey ? `단원키 ${apEscapeHtml(item.unitKey)} · ` : ''}오답 ${apEscapeHtml(item.count || 0)}회${studentCountHtml}
            </div>
            <button class="btn btn-primary" style="width:100%; margin-top:10px; min-height:44px; padding:10px 14px; font-size:13px; font-weight:700; line-height:1.2; border-radius:12px;" onclick="openSimilarQuestionRecommendations('${detailKey}')">유사문항 추천 보기</button>
        </div>
        ${renderWeakUnitDetailList(item, mode)}
    `);
}

// [UI Standard Applied]: 취약단원 요약
function renderWeakUnitSummary(items, emptyText = '누적 오답 단원 데이터 없음', options = {}) {
    if (!Array.isArray(items) || items.length === 0) {
        return `<div style="font-size:12px; color:var(--secondary); background:var(--bg); border:1px dashed var(--border); border-radius:12px; padding:12px; text-align:center; font-weight:600; line-height:1.5;">${apEscapeHtml(emptyText)}</div>`;
    }

    const clickable = options.clickable === true;
    const mode = options.mode || 'student';
    const titlePrefix = options.titlePrefix || '취약 단원';

    return `
        <div style="display:flex; flex-direction:column; gap:10px;">
            ${items.slice(0, 5).map((item, idx) => {
                const key = clickable ? makeWeakUnitDetailKey(item, mode, `${titlePrefix} 상세`, options.context || null) : '';
                const clickAttr = clickable ? ` onclick="openWeakUnitDetail('${key}')"` : '';
                const cursorStyle = clickable ? 'cursor:pointer;' : '';
                const detailHint = clickable ? `<span style="font-size:11px; color:var(--primary); font-weight:700; margin-left:6px; white-space:nowrap; line-height:1.5;">상세 ›</span>` : '';
                const studentCount = mode === 'class' && item.studentCount ? `<span style="font-size:11px; color:var(--secondary); font-weight:600; margin-left:4px; line-height:1.5;">${item.studentCount}명</span>` : '';

                return `
                    <div${clickAttr} style="display:flex; justify-content:space-between; align-items:center; gap:10px; background:var(--bg); border:1px solid transparent; border-radius:12px; padding:10px 12px; ${cursorStyle}">
                        <div style="font-size:14px; font-weight:700; color:var(--text); line-height:1.4; min-width:0;">
                            ${idx + 1}. ${apEscapeHtml(item.label)}
                            ${item.unitKey ? `<span style="font-size:11px; color:var(--secondary); font-weight:600; margin-left:4px; line-height:1.5;">${apEscapeHtml(item.unitKey)}</span>` : ''}
                            ${studentCount}
                        </div>
                        <div style="display:flex; align-items:center; gap:2px; font-size:13px; font-weight:700; color:var(--error); white-space:nowrap; line-height:1.5;">
                            ${apEscapeHtml(item.count)}회${detailHint}
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function apEscapeAttr(text) {
    return apEscapeHtml(text).replace(/`/g, '&#96;');
}

// onclick 등 인라인 핸들러 속성 안에서 JS 문자열 인자로 안전하게 쓰기 위한 이스케이프.
// JSON.stringify가 따옴표를 포함한 JS 문자열 리터럴을 만들고, HTML 속성 디코딩을
// 견디도록 추가 이스케이프한다. 사용 예: onclick="fn(${apJsArg(value)})"
function apJsArg(value) {
    return apEscapeAttr(JSON.stringify(String(value ?? '')));
}

function getJsArchiveBaseUrl() {
    try {
        return new URL('../archive/', window.location.href).href;
    } catch (e) {
        return `${window.location.origin}/archive/`;
    }
}

function getJsArchiveBaseUrlCandidates() {
    const candidates = [];
    const add = (value) => {
        if (value && !candidates.includes(value)) candidates.push(value);
    };

    try {
        add(getJsArchiveBaseUrl());
        add(new URL('../', window.location.href).href);
        add(new URL('/archive/', window.location.href).href);
    } catch (e) {
        add(`${window.location.origin}/archive/`);
        add(`${window.location.origin}/`);
    }

    return candidates;
}

function normalizeArchivePath(file) {
    const raw = String(file || '').trim();
    if (!raw) return '';
    if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
    if (raw.startsWith('exams/')) return raw;
    return `exams/${raw.replace(/^\.\//, '')}`;
}

function getExamDisplayTitle(meta = {}, file = '') {
    return meta.title || meta.examTitle || meta.exam_title || meta.name || String(file || '').replace(/^exams\//, '').replace(/\.js$/, '');
}

async function fetchArchiveScriptText(relativePath) {
    const failures = [];
    for (const base of getJsArchiveBaseUrlCandidates()) {
        const url = new URL(relativePath, base).href;
        try {
            const res = await (window.APArchiveData?.fetch || fetch)(url, { cache: 'no-store' });
            if (res.ok) return await res.text();
            failures.push(`${url} (${res.status})`);
        } catch (e) {
            failures.push(`${url} (${e?.message || e})`);
        }
    }
    throw new Error(`JS아카이브 파일 로드 실패: ${relativePath} / ${failures.join(', ')}`);
}

async function loadJsArchiveDBForRecommend() {
    if (state.ui.jsArchiveDBCache) return state.ui.jsArchiveDBCache;
    const text = await fetchArchiveScriptText('db.js');
    const sandbox = {};
    const db = new Function('window', `${text}\n;return window.mainDB || {};`)(sandbox);
    state.ui.jsArchiveDBCache = db || {};
    return state.ui.jsArchiveDBCache;
}

async function loadConceptMapForRecommend() {
    if (state.ui.conceptMapCache) return state.ui.conceptMapCache;
    try {
        const text = await fetchArchiveScriptText('concept_map.js');
        const sandbox = {};
        const map = new Function('window', `${text}\n;return window.CONCEPT_MAP || {};`)(sandbox);
        state.ui.conceptMapCache = map || {};
    } catch (e) {
        state.ui.conceptMapCache = {};
    }
    return state.ui.conceptMapCache;
}

// window.examData 형식 원본 전용 문항 번호 규칙: number → id → 배열 순번+1.
// number/id는 "숫자" 또는 "Q/q+숫자"(Q01, q01) 꼴일 때만 번호로 인정한다.
// questionBank 형식 원본·교재(id가 "BV-...-COM2-P10-Q01-T1-R1" 같은 긴 문자열)에는 쓰지 않는다:
// 첫 숫자열을 뽑으면 번호가 겹치므로, 그쪽은 기존 Number(q.id) 동작을 그대로 둔다.
function getArchiveQuestionNumber(q, index) {
    for (const value of [q?.number, q?.id]) {
        const match = String(value ?? '').match(/^\s*[Qq]?0*(\d+)\s*$/);
        if (match) return Number(match[1]);
    }
    return Number(index) + 1;
}

// 추천 후보 루프가 문항 하나의 번호를 정하는 곳. null이면 건너뛴다.
// questionBank 형식: 기존 그대로(q.id, id 없으면 건너뜀). examData 형식: getArchiveQuestionNumber.
function getBankQuestionId(bankData, q, index) {
    if (!q) return null;
    if (bankData?.fromExamData) return getArchiveQuestionNumber(q, index);
    if (q.id === undefined || q.id === null) return null;
    return q.id;
}

// 원본 엔진(archive/engine.html)과 같은 규칙으로 문항 배열을 찾는다.
// window.questionBank가 있으면 기존 방식(배열만), 없으면 window.examData(배열 / .questions / .problems).
// fromExamData=true면 호출한 쪽이 getArchiveQuestionNumber 규칙을 써야 한다.
function pickArchiveQuestionList(win) {
    if (win?.questionBank) {
        return { list: Array.isArray(win.questionBank) ? win.questionBank : [], fromExamData: false };
    }
    const qb = win?.examData;
    const list = Array.isArray(qb) ? qb : (qb?.questions || qb?.problems || []);
    return { list: Array.isArray(list) ? list : [], fromExamData: !!qb };
}

async function loadArchiveQuestionBank(file) {
    const path = normalizeArchivePath(file);
    if (!path) return { examTitle: '', questionBank: [] };
    if (!state.ui.archiveQuestionBankCache) state.ui.archiveQuestionBankCache = {};
    if (state.ui.archiveQuestionBankCache[path]) return state.ui.archiveQuestionBankCache[path];

    const text = await fetchArchiveScriptText(path);
    // sandbox는 호출마다 새 객체라 앞 파일의 window.examData/questionBank가 섞이지 않는다.
    const sandbox = { questionBank: null, examData: null };
    const data = new Function('window', `${text}\n;return { examTitle: window.examTitle || '', win: window };`)(sandbox);
    const picked = pickArchiveQuestionList(data.win);
    const normalized = {
        examTitle: data.examTitle || (picked.fromExamData && data.win.examData && data.win.examData.title) || path.replace(/^exams\//, '').replace(/\.js$/, ''),
        questionBank: picked.list,
        fromExamData: picked.fromExamData
    };
    state.ui.archiveQuestionBankCache[path] = normalized;
    return normalized;
}

function getDbExamEntries(db) {
    if (Array.isArray(db?.exams)) return db.exams;
    if (Array.isArray(db?.시험)) return db.시험;
    if (db && typeof db === 'object') {
        return Object.values(db).flatMap(v => Array.isArray(v) ? v : []);
    }
    return [];
}

function entryMayContainUnit(entry, unitKey, standardCourse = '') {
    if (!unitKey) return true;
    const ranges = Array.isArray(entry.courseRanges) ? entry.courseRanges : [];
    const allRanges = ranges.length ? ranges : [entry];
    return allRanges.some(r => {
        const startKey = r.rangeStartUnitKey || entry.rangeStartUnitKey || '';
        const endKey = r.rangeEndUnitKey || entry.rangeEndUnitKey || '';
        const startOrder = Number(r.rangeStartUnitOrder ?? entry.rangeStartUnitOrder ?? 999);
        const endOrder = Number(r.rangeEndUnitOrder ?? entry.rangeEndUnitOrder ?? 999);
        const course = r.standardCourse || entry.primaryStandardCourse || entry.standardCourse || '';

        if (startKey === unitKey || endKey === unitKey) return true;
        if (standardCourse && course && standardCourse !== course) return false;

        const prefix = unitKey.split('-').slice(0, -1).join('-');
        if (startKey && endKey && startKey.startsWith(prefix) && endKey.startsWith(prefix)) {
            const n = Number(unitKey.split('-').pop());
            if (Number.isFinite(n) && Number.isFinite(startOrder) && Number.isFinite(endOrder)) {
                return startOrder <= n && n <= endOrder;
            }
        }
        return !startKey && !endKey;
    });
}

function isOriginalWrongQuestion(item, filePath, questionId) {
    const normalizedFile = normalizeArchivePath(filePath);
    return (item?.questions || []).some(q => {
        const wrongFile = normalizeArchivePath(q.archiveFile || q.sourceArchiveFile || '');
        return wrongFile && wrongFile === normalizedFile && Number(q.questionId) === Number(questionId);
    });
}

// 반 유사문항. 예전엔 모달 연쇄(목록 → 단원 → 추천 → 바구니)의 첫 모달이었다.
// 지금은 클리닉 작업 화면(반 전환 탭 + 보기 탭)의 "유사문항" 보기를 연다(js/ws-clinic-similar.js, 2026-11-02 M7).
async function openClinicSimilarForClass(classId) {
    if (typeof wsClinicOpenSimilar === 'function') return wsClinicOpenSimilar(classId);
    toast('유사문항 화면을 불러오지 못했습니다. 새로고침 후 다시 시도하세요.', 'warn');
    return false;
}

async function buildSimilarQuestionCandidates(item, limit = 10) {
    const unitKey = item?.unitKey || '';
    const cluster = item?.cluster || '';
    const standardCourse = item?.course || '';
    if (!unitKey && !cluster) return [];

    const db = await loadJsArchiveDBForRecommend();
    const conceptMap = await loadConceptMapForRecommend();
    const entries = getDbExamEntries(db)
        .filter(entry => entry && entry.file)
        .filter(entry => entryMayContainUnit(entry, unitKey, standardCourse));

    const exact = [];
    const fallback = [];
    const seen = new Set();

    for (const entry of entries) {
        if (exact.length >= limit && fallback.length >= limit) break;
        const file = normalizeArchivePath(entry.file);
        try {
            const bankData = await loadArchiveQuestionBank(file);
            // examData 형식만 새 번호 규칙을 쓰고, questionBank 형식은 기존(q.id, id 없으면 건너뜀) 그대로다.
            for (const [qIndex, q] of bankData.questionBank.entries()) {
                const qId = getBankQuestionId(bankData, q, qIndex);
                if (qId === null) continue;
                if (isOriginalWrongQuestion(item, file, qId)) continue;

                const qUnitKey = q.standardUnitKey || '';
                const qCluster = q.conceptClusterKey || conceptMap[qUnitKey] || '';
                const key = `${file}::${Number(qId)}`;
                if (seen.has(key)) continue;

                const isExact = unitKey && qUnitKey === unitKey;
                const isFallback = !isExact && cluster && qCluster === cluster;
                if (!isExact && !isFallback) continue;

                const candidate = {
                    file,
                    archiveFile: file,
                    examTitle: bankData.examTitle || getExamDisplayTitle(entry, file),
                    sourceTitle: bankData.examTitle || getExamDisplayTitle(entry, file),
                    questionId: qId,
                    questionNo: qId,
                    level: q.level || '',
                    standardUnitKey: qUnitKey,
                    standardUnit: q.standardUnit || qUnitKey || '',
                    standardCourse: q.standardCourse || entry.primaryStandardCourse || '',
                    conceptClusterKey: qCluster,
                    contentPreview: String(q.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90),
                    preview: String(q.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90),
                    matchType: isExact ? 'standardUnitKey' : 'conceptClusterKey'
                };

                seen.add(key);
                if (isExact) exact.push(candidate);
                else fallback.push(candidate);
                if (exact.length >= limit) break;
            }
        } catch (e) {
            console.warn('[3D] 추천 후보 로드 실패:', file, e);
        }
    }

    return exact.concat(fallback).slice(0, limit);
}

// [UI Standard Applied]: 유사문항 추천 리스트
// 보기 전용이다. 예전 "클리닉 후보 담기 → 바구니 → 클리닉지 출력"은 이 브라우저에만 남고 학생에게 가지 않아 없앴다(2026-11-29 원장 결정).
// 학생에게 보내려면 오답 클리닉 출력 센터의 유사 문항 추천·출제하기를 쓴다.
function renderSimilarQuestionCandidates(candidates) {
    if (!Array.isArray(candidates) || !candidates.length) {
        return `<div style="font-size:12px; color:var(--secondary); background:var(--bg); border:1px dashed var(--border); border-radius:12px; padding:16px; text-align:center; font-weight:600; line-height:1.5;">추천 가능한 유사문항을 아직 찾지 못했습니다.</div>`;
    }

    return `
        <div style="display:flex; flex-direction:column; gap:10px; max-height:62vh; overflow-y:auto; padding-right:2px;">
            ${candidates.map((c, idx) => {
                const matchLabel = c.matchType === 'standardUnitKey' ? '단원 일치' : '개념군 보완';
                return `
                    <div style="border:1px solid var(--border); background:var(--surface); border-radius:18px; padding:14px 12px;">
                        <div style="display:flex; justify-content:space-between; gap:10px; align-items:flex-start;">
                            <div style="flex:1; min-width:0;">
                                <div style="font-size:14px; font-weight:700; color:var(--primary); line-height:1.4; word-break:break-word;">${idx + 1}. ${apEscapeHtml(c.examTitle)}</div>
                                <div style="font-size:11px; color:var(--secondary); margin-top:3px; font-weight:600; line-height:1.5;">Q${apEscapeHtml(c.questionId)} · ${apEscapeHtml(c.standardUnit || '')} ${c.level ? `· ${apEscapeHtml(c.level)}` : ''}</div>
                                <div style="font-size:11px; color:var(--secondary); margin-top:6px; line-height:1.5; word-break:break-word;">${apEscapeHtml(c.contentPreview || '')}</div>
                            </div>
                            <span style="font-size:11px; font-weight:700; color:${c.matchType === 'standardUnitKey' ? 'var(--success)' : 'var(--warning)'}; background:var(--bg); border-radius:8px; padding:4px 8px; white-space:nowrap; line-height:1.5;">${matchLabel}</span>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

async function openSimilarQuestionRecommendations(detailKey) {
    const payload = state.ui.weakUnitDetails?.[detailKey];
    if (!payload || !payload.item) {
        toast('추천 기준 데이터를 찾을 수 없습니다.', 'warn');
        return;
    }

    const item = payload.item;

    showModal('유사문항 추천', `
        <div style="text-align:center; padding:32px 24px; color:var(--secondary);">
            <div style="font-size:28px; margin-bottom:12px;">⏳</div>
            <div style="font-size:14px; font-weight:700; line-height:1.4;">JS아카이브에서 유사문항을 찾는 중입니다...</div>
        </div>
    `);

    try {
        const candidates = await buildSimilarQuestionCandidates(item, 10);
        showModal('유사문항 추천', `
            <div style="background:var(--bg); border:1px solid transparent; border-radius:12px; padding:12px 14px; margin-bottom:14px;">
                <div style="font-size:16px; font-weight:700; color:var(--primary); line-height:1.3;">${apEscapeHtml(item.label || '취약 단원')}</div>
                <div style="font-size:11px; color:var(--secondary); margin-top:4px; line-height:1.5; font-weight:600;">
                    ${item.unitKey ? `기준 단원 ${apEscapeHtml(item.unitKey)} · ` : ''}${item.cluster ? `개념군 ${apEscapeHtml(item.cluster)} · ` : ''}후보 ${candidates.length}개
                </div>
                <div style="font-size:12px; color:var(--secondary); margin-top:4px; line-height:1.5; font-weight:600;">학생에게 보내려면 오답 클리닉 출력 센터에서 유사 문항 추천을 고르고 출제하기를 누르세요.</div>
            </div>
            ${renderSimilarQuestionCandidates(candidates)}
        `);
    } catch (e) {
        console.warn('[3D] 유사문항 추천 실패:', e);
        showModal('유사문항 추천', `
            <div style="font-size:13px; color:var(--error); background:rgba(255,71,87,0.1); border-radius:12px; padding:16px; text-align:center; line-height:1.6; font-weight:700;">
                유사문항 추천을 불러오지 못했습니다.<br>JS아카이브 db.js 또는 exams 경로를 확인하세요.
            </div>
        `);
    }
}

function findQuestionInBank(questionBank, questionNo, fromExamData = false) {
    if (!Array.isArray(questionBank) || questionNo === null || questionNo === undefined) return null;
    const byId = fromExamData
        ? questionBank.find((q, i) => getArchiveQuestionNumber(q, i) === Number(questionNo))
        : questionBank.find(q => Number(q?.id) === Number(questionNo));
    if (byId) return byId;
    const idx = Number(questionNo) - 1;
    if (Number.isInteger(idx) && idx >= 0 && idx < questionBank.length) return questionBank[idx];
    return null;
}

function addToSyncQueue(method, resource, data, writeSession = captureWriteSession()) {
    const { accountId } = writeSession;
    if (!accountId) return { success: false, offline: true, queued: false, error: 'account_required' };
    const requestId = data?.clientRequestId || data?.client_request_id || data?.client_mutation_id;
    const existing = requestId && syncQueue.find(task => task.accountId === accountId && task.resource === resource &&
        (task.data?.clientRequestId || task.data?.client_request_id || task.data?.client_mutation_id) === requestId);
    if (existing) return { success: false, offline: true, queued: true, queueId: existing.id };
    const task = { id: `sync_${Date.now()}_${Math.random().toString(36).slice(2)}`, accountId, method, resource, data };
    syncQueue.push(task);
    persistSyncQueue();
    if (isCurrentWriteSession(writeSession)) toast('오프라인: 대기열 저장', 'warn');
    return { success: false, offline: true, queued: true, queueId: task.id };
}

async function processSyncQueue() {
    if (isApmathOperationsWorkspace() || syncQueueInFlight || syncQueue.length === 0) return { synced: 0, pending: syncQueue.length, skipped: true };
    const writeSession = captureWriteSession();
    const { accountId, headers } = writeSession;
    if (!accountId || !headers.Authorization) return { synced: 0, pending: syncQueue.length, reason: 'account_required' };
    syncQueueInFlight = true;

    let syncedCount = 0;
    let failedCount = 0;
    let heldGradeCount = 0;
    let authFailure = false;
    try { for (const task of [...syncQueue]) {
        if (!isCurrentWriteSession(writeSession)) break;
        // Legacy rows without an owner and rows owned by another account are held
        // untouched; never silently assign or send them under the current session.
        if (!task.accountId || task.accountId !== accountId) continue;
        try {
            const options = {
                method: task.method,
                headers: { 'Content-Type': 'application/json', ...headers }
            };
            if (task.method !== 'DELETE') {
                const queuedAt=Number(/^sync_(\d+)_/.exec(task.id)?.[1] || 0);
                options.body=JSON.stringify(/^students\//.test(task.resource) && task.method==='PATCH'
                    ? {...task.data,queued_at_ms:queuedAt} : task.data);
            }
            const r = await fetch(`${CONFIG.API_BASE}/${task.resource}`, options);
            const data = await r.json().catch(() => ({}));

            if (!r.ok || data?.success === false) {
                if (!isCurrentWriteSession(writeSession)) break;
                failedCount += 1;
                const oldGradeDraft = data?.code === 'GRADE_CLIENT_UPGRADE_REQUIRED' || data?.code === 'GRADE_RUBRIC_BLOCKED';
                if (r.status !== 503 && (oldGradeDraft || isManagedGradeWrite(task.resource, task.data))) {
                    holdGradeConflict(task, r.status);
                    removeSyncQueueTask(task);
                    heldGradeCount += 1;
                }
                authFailure ||= r.status === 401 || r.status === 403;
                console.warn('[AP Math OS] syncQueue server rejected task:', task.id, r.status);
                if (r.status === 401 && typeof handleUnauthorizedResponse === 'function') {
                    handleUnauthorizedResponse();
                    break;
                }
                continue;
            }

            removeSyncQueueTask(task);
            syncedCount += 1;
        } catch (e) {
            failedCount += 1;
            console.warn('[AP Math OS] syncQueue failed and preserved:', task.id, e);
            continue;
        }
    } } finally { syncQueueInFlight = false; }

    if (!isCurrentWriteSession(writeSession)) {
        return { synced: syncedCount, failed: failedCount, pending: syncQueue.length, authFailure, reason: 'session_changed' };
    }
    if (heldGradeCount) {
        toast(`저장할 수 없는 성적 초안 ${heldGradeCount}건을 보관했습니다. 최신 기록을 확인해 주세요.`, 'warn');
        if (syncedCount) await loadData();
    } else if (syncedCount > 0 && failedCount === 0) {
        toast('동기화 완료', 'info');
        await loadData();
    } else if (syncedCount > 0 && failedCount > 0) {
        toast(authFailure ? `일부 동기화 완료 / 로그인 또는 권한 문제로 ${syncQueue.length}건 보존했습니다.` : `일부 동기화 완료 / ${syncQueue.length}건 대기 유지`, 'warn');
        await loadData();
    } else if (failedCount > 0) {
        toast(authFailure ? '로그인 또는 권한을 확인해 주세요. 미전송 데이터는 보존했습니다.' : '동기화 실패: 대기열을 보존했습니다.', 'warn');
    }
    return { synced: syncedCount, failed: failedCount, pending: syncQueue.length, authFailure };
}
