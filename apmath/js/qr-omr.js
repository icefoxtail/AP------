/**
 * AP Math OS 1.0 [js/qr-omr.js]
 * QR 코드 생성 및 OMR 성적 입력 도구
 * [IRONCLAD 5G]: Master Level UI/UX (진짜 커스텀 원형 OMR 버튼, 고급 QR 쉐어 카드)
 */

/**
 * [5G-3] 학생용 QR 접속 기본 URL 계산 (경로 안정화)
 * 2026-11-01 사용자 결정: 학생은 학생 포털(student/)에서 제출한다. 옛 check/ 화면으로는 연결하지 않는다.
 */
function getStudentPortalBaseUrl() {
    try {
        const current = new URL(window.location.href);
        const base = new URL('.', current);
        return new URL('student/', base).toString();
    } catch (e) {
        const origin = window.location.origin || '';
        let path = String(window.location.pathname || '/').split('?')[0].split('#')[0];
        path = path.replace(/\/index\.html$/i, '/');
        if (!path.endsWith('/')) {
            const slashIndex = path.lastIndexOf('/');
            path = slashIndex >= 0 ? path.substring(0, slashIndex + 1) : '/';
        }
        path = path.replace(/\/{2,}/g, '/');
        return `${origin}${path}student/`;
    }
}

/**
 * archiveFile 입력값 정규화
 */
function normalizeQrArchiveFile(raw = '') {
    const s = String(raw || '').trim();
    if (!s) return '';
    if (s.startsWith('MIXED:')) return s;
    if (/^https?:\/\//i.test(s)) return s;
    let path = s.replace(/^archive\//, '').replace(/^\.\//, '').replace(/^\//, '');
    if (!path.endsWith('.js')) path += '.js';
    if (/^(exams|assets|data)\//.test(path)) return path;
    return 'exams/' + path;
}

function getOmrArchiveDisplayTitle(raw = '') {
    const s = String(raw || '').trim();
    if (!s) return '';
    const compact = s.replace(/^MIXED:/, '');
    const leaf = compact.split(/[\\/]/).pop() || compact;
    const name = leaf
        .replace(/\.js(?:\?.*)?$/i, '')
        .replace(/^exams\//, '')
        .replace(/^archive\//, '')
        .trim();
    // 보이는 제목은 한글 제목(공용 archive/exam-display-title.js)
    return globalThis.ExamDisplayTitle?.displayTitleOf?.(name) || name;
}

function getOmrExamDisplayTitle(item = {}) {
    const given = String(item.examTitle || item.exam_title || item.title || '').trim();
    return getOmrArchiveDisplayTitle(item.archiveFile || item.archive_file || '') ||
        (given && (globalThis.ExamDisplayTitle?.displayTitleOf?.(given) || given)) || '';
}

function getQrClassStudentIds(classId) {
    return (state.db.class_students || [])
        .filter(m => String(m.class_id) === String(classId))
        .map(m => String(m.student_id));
}

function getOmrArchiveBaseUrl() {
    return new URL('../archive/', document.baseURI).href;
}

function getOmrArchiveUrl(archiveFile) {
    const normalized = normalizeQrArchiveFile(archiveFile || '');
    if (!normalized || normalized.startsWith('MIXED:')) return '';
    if (/^https?:\/\//i.test(normalized)) return normalized;
    const encodedPath = normalized.split('/').map(part => encodeURIComponent(part)).join('/');
    return getOmrArchiveBaseUrl() + encodedPath;
}

async function fetchOmrArchiveQuestionBank(archiveFile, cache = 'force-cache') {
    const url = getOmrArchiveUrl(archiveFile);
    if (!url) throw new Error('archive missing');
    const reader = cache === 'no-store' ? window.APArchiveData?.fresh?.() || window.APArchiveData : window.APArchiveData;
    if (cache === 'no-store' && !reader?.fetch) throw new Error('archive data unavailable');
    const res = await (reader?.fetch || fetch)(url, { cache });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const jsText = await res.text();
    // 호출마다 새 sandbox window라 앞 파일 값이 섞이지 않는다. window.examData 형식 원본도 읽는다.
    const sandboxWindow = { questionBank: null, __questionBank: null, examData: null };
    const sandboxDocument = {
        createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, innerHTML: '' }),
        head: { appendChild() {} },
        body: { appendChild() {} },
        addEventListener() {},
        querySelector: () => null,
        querySelectorAll: () => []
    };
    const fn = new Function('window', 'document', 'self', `${jsText}\n;return window.questions || window.questionBank || window.__questionBank || (typeof questionBank !== 'undefined' ? questionBank : null) || window.examData || (typeof examData !== 'undefined' ? examData : null);`);
    return fn(sandboxWindow, sandboxDocument, sandboxWindow);
}

function normalizeOmrQuestionBank(bank) {
    if (Array.isArray(bank)) return bank;
    if (!bank || typeof bank !== 'object') return [];
    if (Array.isArray(bank.questions)) return bank.questions;
    if (Array.isArray(bank.problems)) return bank.problems;
    if (Array.isArray(bank.items)) return bank.items;
    if (Array.isArray(bank.data)) return bank.data;
    return [];
}

async function resolveOmrQuestionCountFromArchive(archiveFile) {
    const normalized = normalizeQrArchiveFile(archiveFile || '');
    if (!normalized) return null;
    if (!state.ui) state.ui = {};
    if (!state.ui.omrArchiveQuestionCountCache) state.ui.omrArchiveQuestionCountCache = {};
    if (Object.prototype.hasOwnProperty.call(state.ui.omrArchiveQuestionCountCache, normalized)) {
        return state.ui.omrArchiveQuestionCountCache[normalized];
    }

    try {
        const bank = await fetchOmrArchiveQuestionBank(normalized);
        const list = normalizeOmrQuestionBank(bank);
        const count = Array.isArray(list) && list.length ? list.length : null;
        state.ui.omrArchiveQuestionCountCache[normalized] = count;
        return count;
    } catch (e) {
        console.warn('[resolveOmrQuestionCountFromArchive] failed:', normalized, e);
        state.ui.omrArchiveQuestionCountCache[normalized] = null;
        return null;
    }
}

function findOmrSessionQuestionCount({ classId = '', examTitle = '', examDate = '', sessionId = '' } = {}) {
    const title = String(examTitle || '').trim();
    const date = String(examDate || '').trim();
    const classStudentIds = new Set(getQrClassStudentIds(classId));
    const rows = (state.db.exam_sessions || []).filter(es => {
        if (sessionId && String(es.id || '') === String(sessionId)) return true;
        if (title && String(es.exam_title || '').trim() !== title) return false;
        if (date && String(es.exam_date || '').trim() !== date) return false;
        if (classId && String(es.class_id || '') && String(es.class_id || '') !== String(classId)) return false;
        if (classId && !String(es.class_id || '') && classStudentIds.size && !classStudentIds.has(String(es.student_id || ''))) return false;
        return Number(es.question_count || 0) > 0;
    }).sort((a, b) =>
        String(b.exam_date || '').localeCompare(String(a.exam_date || '')) ||
        String(b.updated_at || b.created_at || '').localeCompare(String(a.updated_at || a.created_at || ''))
    );
    return rows[0] ? Number(rows[0].question_count || 0) : 0;
}

function findOmrAssignmentQuestionCount(classId, examTitle, examDate, archiveFile = '') {
    const title = String(examTitle || '').trim();
    const date = String(examDate || '').trim();
    const archive = normalizeQrArchiveFile(archiveFile || '');
    const row = (state.db.class_exam_assignments || state.db.exam_assignments || [])
        .filter(a => String(a.class_id || '') === String(classId || ''))
        .find(a => {
            if (date && String(a.exam_date || '').trim() !== date) return false;
            if (archive) {
                if (normalizeQrArchiveFile(a.archive_file || '') !== archive) return false;
            } else if (String(a.exam_title || '').trim() !== title) {
                return false;
            }
            return Number(a.question_count || 0) > 0;
        });
    return row ? Number(row.question_count || 0) : 0;
}

async function resolveOmrQuestionCount({ archiveFile = '', presetQ = 0, classId = '', examTitle = '', examDate = '', sessionId = '' } = {}) {
    const archiveCount = await resolveOmrQuestionCountFromArchive(archiveFile);
    if (archiveCount) return { count: archiveCount, source: 'archive' };

    const preset = Number(presetQ || 0);
    if (preset > 0) return { count: preset, source: 'preset' };

    const sessionCount = findOmrSessionQuestionCount({ classId, examTitle, examDate, sessionId });
    if (sessionCount > 0) return { count: sessionCount, source: 'session' };

    const assignmentCount = findOmrAssignmentQuestionCount(classId, examTitle, examDate, archiveFile);
    if (assignmentCount > 0) return { count: assignmentCount, source: 'assignment' };

    return { count: 20, source: 'fallback' };
}

function findQrAssignmentArchiveFile(classId, examTitle, examDate, questionCount) {
    const title = String(examTitle || '').trim();
    const date = String(examDate || '').trim();
    const qCount = Number(questionCount || 0);
    return (state.db.class_exam_assignments || state.db.exam_assignments || [])
        .filter(a => String(a.class_id || '') === String(classId || ''))
        .find(a => {
            if (String(a.exam_title || '').trim() !== title) return false;
            if (date && String(a.exam_date || '').trim() !== date) return false;
            const aq = Number(a.question_count || 0);
            return !aq || !qCount || aq === qCount;
        })?.archive_file || '';
}

function resolveOmrArchiveFile({ presetArchiveFile = '', classId = '', examTitle = '', examDate = '', questionCount = '', sessionId = '' } = {}) {
    const preset = normalizeQrArchiveFile(presetArchiveFile || '');
    if (preset) return preset;

    const title = String(examTitle || '').trim();
    const date = String(examDate || '').trim();
    const qCount = Number(questionCount || 0);
    const classStudentIds = new Set(getQrClassStudentIds(classId));

    const sessions = (state.db.exam_sessions || []).filter(es => {
        if (sessionId && String(es.id || '') === String(sessionId) && es.archive_file) return true;
        if (classId && String(es.class_id || '') && String(es.class_id || '') !== String(classId)) return false;
        if (classId && !String(es.class_id || '') && classStudentIds.size && !classStudentIds.has(String(es.student_id || ''))) return false;
        if (title && String(es.exam_title || '').trim() !== title) return false;
        return !!es.archive_file;
    });

    const sameDate = sessions.find(es => {
        if (date && String(es.exam_date || '').trim() !== date) return false;
        const sq = Number(es.question_count || 0);
        return !sq || !qCount || sq === qCount;
    });
    if (sameDate?.archive_file) return normalizeQrArchiveFile(sameDate.archive_file);

    const recent = sessions
        .filter(es => String(es.exam_title || '').trim() === title)
        .sort((a, b) =>
            String(b.exam_date || '').localeCompare(String(a.exam_date || '')) ||
            String(b.updated_at || b.created_at || '').localeCompare(String(a.updated_at || a.created_at || ''))
        )[0];
    if (recent?.archive_file) return normalizeQrArchiveFile(recent.archive_file);

    return normalizeQrArchiveFile(findQrAssignmentArchiveFile(classId, title, date, qCount));
}

function getOmrArchiveStatusLabel(archiveFile) {
    return archiveFile ? '원문 연결됨' : '원문 연결 없음';
}

function getOmrArchiveStatusColor(archiveFile) {
    return archiveFile ? 'var(--success)' : 'var(--secondary)';
}

function getOmrQuestionCountStatusText(archiveFile, questionCountSource, questionCount) {
    if (archiveFile && questionCountSource === 'archive' && Number(questionCount) > 0) {
        return `원문 기준 ${questionCount}문항`;
    }
    return getOmrArchiveStatusLabel(archiveFile);
}

function isQrArchiveLike(value = '') {
    const s = String(value || '').trim();
    return !!s && (/^https?:\/\//i.test(s) || /^archive\//.test(s) || /^(exams|assets|data)\//.test(s) || /\.js$/i.test(s));
}

/* legacy */
function normalizeQrArchiveFileLegacy(raw = '') {
    const s = String(raw || '').trim();
    if (!s) return '';
    if (s.startsWith('MIXED:')) return s;
    if (s.startsWith('exams/')) return s;
    if (s.endsWith('.js')) return 'exams/' + s;
    return s;
}

/**
 * QR 코드 생성 모달 오픈
 */
function openQrGenerator(cid) {
    if (typeof setModalReturnView === 'function') {
        setModalReturnView({ type: 'classDetail', classId: String(cid) });
    }
    state.ui.currentClassId = cid; 
    const cls = state.db.classes.find(c => c.id === cid);
    const today = new Date().toLocaleDateString('sv-SE');
    const lastArchiveFile = localStorage.getItem('AP_LAST_ARCHIVE_FILE') || '';

    showModal('QR 생성기', `
        <div class="apms-modal apms-modal--form apms-unified-modal apms-unified-form apms-unified-qr">
            <div class="apms-unified-context"><div class="apms-unified-context__meta">대상 학급</div><div class="apms-unified-context__name">${apEscapeHtml(cls?.name || '반')}</div></div>

            <div>
                <label style="font-size:12px; font-weight:500; color:var(--secondary);">시험명 선택/입력</label>
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin:10px 0;">
                    <button class="btn apms-button apms-button--quiet" style="padding:8px 14px; font-size:13px; background:var(--bg); border:none; border-radius:10px;" onclick="document.getElementById('qr-exam').value='쪽지시험'">쪽지시험</button>
                    <button class="btn apms-button apms-button--quiet" style="padding:8px 14px; font-size:13px; background:var(--bg); border:none; border-radius:10px;" onclick="document.getElementById('qr-exam').value='단원평가'">단원평가</button>
                    <button class="btn apms-button apms-button--quiet" style="padding:8px 14px; font-size:13px; background:var(--bg); border:none; border-radius:10px;" onclick="document.getElementById('qr-exam').value='월말평가'">월말평가</button>
                    <button class="btn apms-button apms-button--quiet" style="padding:8px 14px; font-size:13px; background:var(--bg); border:none; border-radius:10px;" onclick="document.getElementById('qr-exam').value='모의고사'">모의고사</button>
                </div>
                <input id="qr-exam" class="btn apms-unified-control" value="단원평가" placeholder="시험명 입력" style="width:100%; text-align:left; background:var(--surface); border:1px solid var(--border); padding:16px; border-radius:14px; font-size:15px;">
            </div>

            <div style="display:flex; gap:12px;">
                <div style="flex:1;">
                    <label style="font-size:12px; font-weight:500; color:var(--secondary);">문항 수 (1~50)</label>
                    <input id="qr-q" type="number" class="btn apms-unified-control" value="20" min="1" max="50" style="width:100%; text-align:center; background:var(--surface); border:1px solid var(--border); padding:16px; margin-top:8px; border-radius:14px; font-size:15px; font-weight:500;">
                </div>
                <div style="flex:1;">
                    <label style="font-size:12px; font-weight:500; color:var(--secondary);">시험 날짜</label>
                    <input id="qr-date" type="date" class="btn apms-unified-control" value="${today}" style="width:100%; text-align:center; background:var(--surface); border:1px solid var(--border); padding:16px; margin-top:8px; border-radius:14px; font-size:14px; font-weight:500;">
                </div>
            </div>

            <div>
                <label style="font-size:12px; font-weight:500; color:var(--secondary);">JS아카이브 파일명 (선택)</label>
                <input id="qr-archiveFile" class="btn apms-unified-control" value="${lastArchiveFile}" placeholder="예: exams/기출.js" style="width:100%; text-align:left; background:var(--surface); border:1px solid var(--border); padding:16px; margin-top:8px; border-radius:14px; font-size:14px;">
                <div style="font-size:11px; color:var(--secondary); line-height:1.5; margin-top:8px; font-weight:400;">
                    비워두면 일반 문항 QR로 생성됩니다. JS아카이브와 연결하려면 파일명을 정확히 입력하세요.
                </div>
            </div>

            <div id="qr-result-area" class="hidden" style="margin-top:20px;">
                <div style="background:var(--surface); border:1px solid rgba(26,92,255,0.2); border-radius:24px; padding:28px 20px; text-align:center; box-shadow:0 12px 32px rgba(26,92,255,0.08);">
                    <div style="font-size:18px; font-weight:500; color:var(--text); letter-spacing:-0.5px;">AP Math OS</div>
                    <div style="font-size:13px; font-weight:500; color:var(--primary); margin-bottom:24px;">모바일 오답 체크 전용 접속 QR</div>
                    
                    <div style="display:inline-block; padding:12px; background:#fff; border-radius:16px; box-shadow:0 4px 16px rgba(0,0,0,0.06); margin-bottom:20px; border:1px solid var(--border);">
                        <img id="qr-img" style="width:180px; height:180px; display:block;">
                    </div>
                    
                    <div id="qr-url" style="font-size:12px; word-break:break-all; background:var(--bg); padding:12px 16px; border-radius:12px; margin-bottom:24px; color:var(--secondary); font-weight:400; text-align:left;"></div>
                    
                    <div style="display:flex; gap:10px;">
                        <button class="btn apms-button apms-button--primary btn-primary" style="flex:1.5; padding:16px; border-radius:16px; font-size:14px; font-weight:500;" onclick="shareQrUrl()">카카오톡 공유</button>
                        <button class="btn apms-button apms-button--quiet" style="flex:1; padding:16px; border-radius:16px; font-size:14px; background:var(--bg); border:none; font-weight:500;" onclick="copyQrUrl()">URL 복사</button>
                    </div>
                </div>
            </div>
            <div class="apms-modal__actions">
                <button type="button" class="btn apms-button apms-button--primary btn-primary apms-unified-primary" onclick="generateQrCode()">생성</button>
            </div>
        </div>
    `);
}

/**
 * QR 코드 생성 실행
 */
function generateQrCode() {
    const cid = state.ui.currentClassId;
    const exam = document.getElementById('qr-exam').value.trim();
    const q = parseInt(document.getElementById('qr-q').value) || 20;
    const date = document.getElementById('qr-date').value;
    const archiveFile = normalizeQrArchiveFile(document.getElementById('qr-archiveFile')?.value || '');

    if (!exam || q < 1 || q > 50) {
        toast('입력 정보를 확인하세요 (문항 수 1~50).', 'warn');
        return;
    }

    const baseUrl = getStudentPortalBaseUrl();
    const params = new URLSearchParams();
    params.set('omr', '1');
    params.set('exam', exam);
    params.set('q', String(q));
    params.set('date', date);
    if (archiveFile) params.set('archiveFile', archiveFile);

    const fullUrl = `${baseUrl}?${params.toString()}`;
    
    const qrImg = document.getElementById('qr-img');
    qrImg.onerror = () => toast('QR 이미지 생성 실패. URL 복사를 사용하세요.', 'warn');
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=${encodeURIComponent(fullUrl)}`;
    
    document.getElementById('qr-url').innerText = fullUrl;
    document.getElementById('qr-result-area').classList.remove('hidden');

    localStorage.setItem('AP_LAST_EXAM_NAME', exam);
    if (archiveFile) localStorage.setItem('AP_LAST_ARCHIVE_FILE', archiveFile);

    toast('QR 코드가 생성되었습니다.', 'info');

    const bindTodayExam = confirm('이 시험을 오늘 마감 기준으로 설정할까요?');
    if (bindTodayExam) {
        setTodayExamConfig(exam, q);
        toast('오늘 시험 기준으로 설정되었습니다.', 'info');
    }
}

/**
 * 카카오톡(Web Share API) 공유 함수
 */
function shareQrUrl() {
    const url = document.getElementById('qr-url')?.innerText || '';
    const exam = document.getElementById('qr-exam')?.value?.trim() || '시험';
    const q = document.getElementById('qr-q')?.value || '';
    const clsName = state.db.classes.find(c => c.id === state.ui.currentClassId)?.name || '';

    const shareText = `[AP Math OS]\n${clsName} ${exam}\n${q}문항 오답 체크 링크입니다.\n${url}`;

    if (navigator.share) {
        navigator.share({
            title: 'AP Math OS 오답 체크',
            text: shareText,
            url: url
        }).then(() => {
            toast('공유창을 열었습니다.', 'info');
        }).catch(() => {
            copyQrUrl();
        });
    } else {
        copyQrUrl();
        toast('공유 기능을 지원하지 않아 URL을 복사했습니다.', 'warn');
    }
}

/**
 * QR URL 복사
 */
function copyQrUrl() {
    const url = document.getElementById('qr-url')?.innerText || '';
    if (!url) return;
    navigator.clipboard.writeText(url).then(() => {
        toast('URL 복사 완료!', 'info');
        const btn = document.querySelector('#qr-result-area .btn:not(.btn-primary)');
        if (btn) {
            const t = btn.innerText;
            btn.innerText = '복사됨';
            setTimeout(() => btn.innerText = t, 1500);
        }
    }).catch(() => toast('복사 실패', 'warn'));
}

/**
 * openOMR의 인자 순서가 호출처마다 달랐던 흔적(세션 자리에 원문 파일이나 날짜가 오는 경우)을 바로잡는다.
 */
function normalizeOmrOpenArgs(presetSessionId = '', presetArchiveFile = '', returnMode = '', presetExamDate = '') {
    if (returnMode && isQrArchiveLike(presetSessionId) && /^\d{4}-\d{2}-\d{2}$/.test(String(presetArchiveFile || ''))) {
        return { presetSessionId: '', presetArchiveFile: presetSessionId, presetExamDate: presetArchiveFile };
    }
    if (!presetArchiveFile && isQrArchiveLike(presetSessionId)) {
        return { presetSessionId: '', presetArchiveFile: presetSessionId, presetExamDate };
    }
    return { presetSessionId, presetArchiveFile, presetExamDate };
}

/**
 * OMR 입력 한 건의 맥락(시험명·날짜·문항 수·원문 파일·세션/배정 ID·기존 오답)을 한 곳에서 정한다.
 * 옛 "성적 직접 입력" 모달(openOMR)과 원내평가·OMR 작업 화면(ws-exam-workspace.js)이 같이 쓴다.
 * options.session / options.wrongIds: state.db에 없는 세션(시험별 조회로 받은 행)을 직접 넘길 때.
 */
function omrManagedMode(assignmentId, session, assignment) {
    const saved = assignment || (state.db?.class_exam_assignments || []).find(row => String(row.id) === assignmentId);
    if (saved?.grading_mode) return saved.grading_mode;
    if (Number(session?.grade_active) === 1) return 'actual100';
    try { return JSON.parse(saved?.mixed_payload_json)?.meta?.actual100 === true ? 'actual100' : ''; }
    catch { return ''; }
}

function omrStoredPoints(item, legacy) {
    if (item?.earned_x100 != null) return item.earned_x100 / 100;
    return item?.score ?? (legacy && item?.result_status === 'wrong' ? 0 : null);
}

function omrGradeDraft(current, rubric, items, legacyWrongIds = []) {
    const saved = new Map(items.map(item => [Number(item.order_no), item]));
    const lines = rubric.map(line => ({ n: Number(line.n), cap: Number(line.cap), fmt: line.fmt }));
    const legacy = current.state === 'legacy_hold';
    const legacyWrong = new Set(legacyWrongIds.map(Number));
    const points = {};
    const wrong = [];
    for (const line of lines) {
        const item = saved.get(line.n);
        if (line.fmt === 'objective') {
            if (item?.earned_x100 === 0 || item?.result_status === 'wrong' ||
                (legacy && item?.earned_x100 == null && item?.result_status !== 'correct' && legacyWrong.has(line.n)))
                wrong.push(String(line.n));
        } else {
            const value = omrStoredPoints(item, legacy);
            points[line.n] = value == null ? '' : String(value);
        }
    }
    return { current, lines, saved, points, wrong };
}

function omrGradeHistoryPath(assignmentId, sid) {
    return `class-exam-assignments/${encodeURIComponent(assignmentId)}/students/${encodeURIComponent(sid)}/grade-history`;
}

async function loadOmrGrade(assignmentId, sid, candidate = '') {
    const query = candidate ? `?candidate=${encodeURIComponent(candidate)}` : '';
    const result = await api.get(omrGradeHistoryPath(assignmentId, sid) + query);
    if (result?.current?.mode === 'blocked') throw new Error('시험지의 배점을 확인 중입니다.');
    if (!result?.success || result.current?.mode !== 'actual100' || !result.rubric?.length)
        throw new Error(result?.message || '채점 정보를 불러오지 못했습니다.');
    return omrGradeDraft(result.current, result.rubric, result.items || [], result.wrong_ids || []);
}

function omrGradePointInput(line, value, attributes = '') {
    return `<input type="number" inputmode="decimal" min="0" max="${line.cap / 100}" step="0.01"
        aria-label="${line.n}번 득점, 만점 ${line.cap / 100}점" value="${omrEscape(value)}" ${attributes}>`;
}

function omrGradePointChips(line) {
    return [[ArchiveExamGrading.formatPoints(line.cap), '만점'], ['0', '0점'], ['', '미입력']]
        .map(([points, label]) => `<button type="button" class="btn wsx-btn" data-points="${points}" onclick="setOmrPointChip(this)">${label}</button>`).join('');
}

function omrGradePointFields(grade, attributes) {
    return grade.lines.filter(line => line.fmt !== 'objective').map(line => {
        const role = grade.saved.get(line.n)?.input_role;
        const source = role === 'student' ? '학생 입력' : role === 'teacher' ? '교사 입력' : '';
        const chips = omrGradePointChips(line);
        return `<div class="omr-grade-point-row" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0;">
            <span>${line.n}번 (만점 ${ArchiveExamGrading.formatPoints(line.cap)}점)</span>${source ? `<span class="apms-chip">${source}</span>` : ''}
            ${omrGradePointInput(line, grade.points[line.n], attributes(line.n))}${chips}</div>`;
    }).join('');
}

function setOmrPointChip(button) {
    const input = button.closest('.omr-grade-point-row')?.querySelector('input');
    if (!input || input.disabled) return;
    input.value = button.dataset.points;
    input.dispatchEvent(new Event('input', { bubbles: true }));
}

function omrGradeVersion({ round_no, revision, rubric_v, paper_epoch }) {
    return { round_no, revision, rubric_v, paper_epoch };
}

function buildOmrGradeInput(grade, wrongIds, points = grade.points) {
    const { sid } = grade.current;
    const legacy = grade.current.state === 'legacy_hold';
    const wrong = new Set(wrongIds.map(Number));
    const edits = [];
    for (const line of grade.lines) {
        const item = grade.saved.get(line.n);
        if (line.fmt === 'objective') {
            const correct = !wrong.has(line.n);
            // A legacy O/X mark without canonical points must be sent during recovery.
            const previous = item?.earned_x100 ?? (legacy ? null
                : item?.result_status === 'correct' ? line.cap : item?.result_status === 'wrong' ? 0 : null);
            if (!sid || previous !== (correct ? line.cap : 0)) edits.push({ order_no: line.n, correct });
        } else {
            const value = String(points[line.n] ?? '').trim();
            let earned = null;
            try {
                if (value) earned = ArchiveExamGrading.parsePointsToX100(value);
                if (earned > line.cap) throw new Error();
            } catch (_) {
                throw new Error(`${line.n}번 득점을 0~${line.cap / 100}점 범위에서 소수 둘째 자리까지 입력하세요.`);
            }
            const stored = omrStoredPoints(item, legacy);
            const previous = stored == null ? null : Math.round(stored * 100);
            if (!value && previous === null && item?.result_status === 'partial')
                throw new Error(`${line.n}번의 기존 부분 점수를 확인해 입력하세요.`);
            if (!sid || earned !== previous) edits.push({ order_no: line.n, points_x100: earned });
        }
    }
    return { expected: omrGradeVersion(grade.current),
        ...(sid ? { session_id: sid, changes: edits } : { items: edits }) };
}

function omrGradeMutation(draft, payload) {
    const signature = JSON.stringify(payload);
    if (draft.mutation?.signature !== signature) draft.mutation = { signature, id: crypto.randomUUID() };
    return { ...payload, client_mutation_id: draft.mutation.id };
}

async function resolveOmrContext(sid, presetTitle = '', presetQuestionCount = null, presetClassId = '', presetSessionId = '', presetArchiveFile = '', returnMode = '', presetExamDate = '', presetAssignmentId = '', options = {}) {
    ({ presetSessionId, presetArchiveFile, presetExamDate } = normalizeOmrOpenArgs(presetSessionId, presetArchiveFile, returnMode, presetExamDate));

    const todayExam = getTodayExamConfig();
    const selectedSession = presetSessionId
        ? (options.session || (state.db?.exam_sessions || []).find(row => String(row.id || '') === String(presetSessionId)))
        : null;
    const defaultTitle = presetTitle || selectedSession?.exam_title || todayExam?.title || '단원평가';
    const mapObj = (state.db.class_students || []).find(m => String(m.student_id) === String(sid));
    const classId = String(selectedSession?.class_id || presetClassId || mapObj?.class_id || '');
    
    const defaultExamDate = presetExamDate || selectedSession?.exam_date || new Date().toLocaleDateString('sv-SE');
    const defaultPresetQuestionCount = presetQuestionCount || selectedSession?.question_count || todayExam?.q || 0;
    const defaultArchiveFile = resolveOmrArchiveFile({
        presetArchiveFile: presetArchiveFile || selectedSession?.archive_file || '',
        classId,
        examTitle: defaultTitle,
        examDate: defaultExamDate,
        questionCount: defaultPresetQuestionCount,
        sessionId: presetSessionId
    });
    const selectedAssignmentId = String(presetAssignmentId || selectedSession?.assignment_id || '').trim();
    const grade = selectedAssignmentId && omrManagedMode(selectedAssignmentId, selectedSession, options.assignment)
        ? await loadOmrGrade(selectedAssignmentId, sid, options.legacyCandidate) : null;
    const defaultQResolved = await resolveOmrQuestionCount({
        archiveFile: defaultArchiveFile,
        presetQ: defaultPresetQuestionCount,
        classId,
        examTitle: defaultTitle,
        examDate: defaultExamDate,
        sessionId: presetSessionId
    });
    const defaultQ = Math.min(Math.max(parseInt(selectedSession?.question_count || defaultQResolved.count, 10) || 20, 1), 80);

    const wrongSource = Array.isArray(options.wrongIds) ? options.wrongIds : (state.db?.wrong_answers || [])
        .filter(row => selectedSession && String(row.session_id || '') === String(selectedSession.id))
        .map(row => row.question_id);
    const checkedWrongIds = selectedSession
        ? Array.from(new Set(wrongSource
            .map(value => String(value ?? '').trim())
            .filter(value => /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= defaultQ)))
        : [];
    const priorWrongs = grade?.current.sid === presetSessionId ? checkedWrongIds : [];

    return {
        sid, defaultTitle, classId, defaultExamDate, defaultArchiveFile, defaultQ: grade?.lines.length || defaultQ, defaultQResolved,
        presetSessionId: grade ? grade.current.sid : presetSessionId, selectedSession, selectedAssignmentId, grade,
        checkedWrongIds: grade ? grade.lines.filter(line => line.fmt === 'objective' &&
            (grade.wrong.includes(String(line.n)) ||
                (!grade.saved.has(line.n) && priorWrongs.includes(String(line.n)))))
            .map(line => String(line.n)) : checkedWrongIds
    };
}

async function openOMR(sid, presetTitle = '', presetQuestionCount = null, presetClassId = '', presetSessionId = '', presetArchiveFile = '', returnMode = '', presetExamDate = '', presetAssignmentId = '') {
    ({ presetSessionId, presetArchiveFile, presetExamDate } = normalizeOmrOpenArgs(presetSessionId, presetArchiveFile, returnMode, presetExamDate));

    // 원내평가·OMR 작업 화면(ws-exam-workspace.js)이 있으면 모달을 따로 열지 않고 그 화면의 학생 입력 칸으로 보낸다.
    if (typeof openExamWorkspaceForOmr === 'function'
        && await openExamWorkspaceForOmr(sid, presetTitle, presetQuestionCount, presetClassId, presetSessionId, presetArchiveFile, returnMode, presetExamDate, presetAssignmentId)) return;

    let ctx;
    try {
        ctx = await resolveOmrContext(sid, presetTitle, presetQuestionCount, presetClassId, presetSessionId, presetArchiveFile, returnMode, presetExamDate, presetAssignmentId);
    } catch (error) {
        toast(error.message || '입력 칸을 열지 못했습니다.', 'warn');
        return;
    }
    const { defaultTitle, classId, defaultExamDate, defaultArchiveFile, defaultQ, defaultQResolved, selectedAssignmentId, checkedWrongIds, grade } = ctx;

    showModal('성적 직접 입력', `
        <div style="display:flex;flex-direction:column;gap:18px;">
            <div style="display:flex; gap:12px;">
                <div style="flex:2;">
                    <label style="font-size:12px;font-weight:500;color:var(--secondary);margin-bottom:8px;display:block;">시험명</label>
                    <input id="omr-title" class="btn" value="${defaultTitle}" style="width:100%;text-align:left;background:var(--bg);border:none;padding:14px;border-radius:12px;font-size:14px;">
                </div>
                <div style="flex:1;">
                    <label style="font-size:12px;font-weight:500;color:var(--secondary);margin-bottom:8px;display:block;">문항 수</label>
                    <input id="omr-q" type="number" class="btn" value="${defaultQ}" min="1" max="50" style="width:100%;text-align:center;background:var(--bg);border:none;padding:14px;border-radius:12px;font-size:15px;font-weight:500;" ${grade ? 'readonly' : 'oninput="rebuildOmrGrid()"'}>
                </div>
            </div>
            
            <div>
                <input id="omr-archiveFile" type="hidden" value="${omrEscape(defaultArchiveFile)}">
                <input id="omr-exam-date-hidden" type="hidden" value="${omrEscape(defaultExamDate)}">
                <input id="omr-session-id-hidden" type="hidden" value="${omrEscape(ctx.presetSessionId || '')}">
                <input id="omr-assignment-id-hidden" type="hidden" value="${omrEscape(selectedAssignmentId)}">
                <input id="omr-class-id-hidden" type="hidden" value="${omrEscape(classId)}">
                <div id="omr-archive-status" style="font-size:12px;font-weight:500;color:${getOmrArchiveStatusColor(defaultArchiveFile)};background:var(--bg);border-radius:12px;padding:11px 13px;">${getOmrQuestionCountStatusText(defaultArchiveFile, defaultQResolved.source, defaultQ)}</div>
            </div>

            <div style="margin-top:14px;">
                <div style="font-size:14px;font-weight:500;color:var(--text);margin-bottom:16px;">틀린 번호를 선택하세요</div>
                <div id="omr-grid-wrap">
                    <div class="omr-grid" style="gap:14px;">${buildOmrItems(defaultQ, checkedWrongIds, grade?.lines.filter(line => line.fmt === 'objective').map(line => line.n))}</div>
                </div>
                ${grade ? omrGradePointFields(grade, n => `id="omr-grade-point-${n}"`) : ''}
            </div>
        </div>
    `, '저장', () => handleOMRSave(sid, grade));
}

/**
 * [Master] 숨겨진 체크박스와 CSS 커스텀 디자인을 활용한 완벽한 원형 햅틱 토글 버튼
 */
function buildOmrItems(q, checkedIds = [], objectiveNumbers = Array.from({length: q}, (_, i) => i + 1)) {
    return objectiveNumbers.map(number => {
        const qNum = String(number);
        const isChecked = checkedIds.includes(qNum);
        
        // 초기 렌더링 스타일
        const bg = isChecked ? 'var(--primary)' : 'var(--surface)';
        const color = isChecked ? '#fff' : 'var(--secondary)';
        const border = isChecked ? 'var(--primary)' : 'var(--border)';
        const shadow = isChecked ? '0 4px 12px rgba(26,92,255,0.3)' : 'none';
        
        return `
        <label style="display:flex; flex-direction:column; align-items:center; justify-content:center; cursor:pointer; -webkit-tap-highlight-color:transparent;">
            <input type="checkbox" class="omr-q hidden" value="${qNum}" ${isChecked ? 'checked' : ''} onchange="
                if(navigator.vibrate) navigator.vibrate(20);
                const v = this.nextElementSibling;
                if(this.checked) {
                    v.style.background = 'var(--primary)';
                    v.style.color = '#fff';
                    v.style.borderColor = 'var(--primary)';
                    v.style.boxShadow = '0 4px 12px rgba(26,92,255,0.3)';
                    v.style.transform = 'scale(1.08)';
                } else {
                    v.style.background = 'var(--surface)';
                    v.style.color = 'var(--secondary)';
                    v.style.borderColor = 'var(--border)';
                    v.style.boxShadow = 'none';
                    v.style.transform = 'scale(1)';
                }
                setTimeout(() => v.style.transform = 'scale(1)', 150);
            " style="display:none;">
            <div style="width:48px; height:48px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:16px; font-weight:500; background:${bg}; color:${color}; border:2px solid ${border}; box-shadow:${shadow}; transition:all 0.15s cubic-bezier(0.4, 0, 0.2, 1);">
                ${qNum}
            </div>
        </label>`;
    }).join('');
}

function rebuildOmrGrid() {
    let q = parseInt(document.getElementById('omr-q').value) || 20;
    q = Math.max(1, Math.min(50, q)); 
    const currentChecked = Array.from(document.querySelectorAll('.omr-q:checked')).map(el => el.value);
    const wrap = document.getElementById('omr-grid-wrap');
    if (wrap) wrap.innerHTML = `<div class="omr-grid" style="gap:14px;">${buildOmrItems(q, currentChecked)}</div>`;
}

/**
 * OMR 성적 한 건을 저장한다. 중복 이전 제출을 채점할 때는 grade-history로 보낸다.
 * 옛 모달(handleOMRSave)과 원내평가·OMR 작업 화면이 같이 쓰므로 어느 화면에서 저장해도 payload가 같다.
 * input: { sid, title, wrongIds, examDate, sessionId, assignmentId, classId, archiveFile, questionCount }
 * 반환: { success, payload, score, q, id }
 */
async function submitOmrResult(input = {}) {
    const sid = input.sid;
    const title = String(input.title || '').trim();
    const wrs = (input.wrongIds || []).map(value => String(value));
    const savedExamDate = input.examDate || new Date().toLocaleDateString('sv-SE');

    const selectedSessionId = String(input.sessionId || '').trim();
    const selectedSession = selectedSessionId
        ? (state.db?.exam_sessions || []).find(row => String(row.id || '') === selectedSessionId)
        : null;
    let classId = String(input.classId || selectedSession?.class_id || '').trim();
    if (!classId) classId = state.ui?.currentClassId;
    if (!classId) {
        const mapObj = (state.db.class_students || []).find(m => String(m.student_id) === String(sid));
        classId = mapObj ? mapObj.class_id : null;
    }
    const selectedAssignmentId = String(input.assignmentId || '').trim();
    const grade = input.grade;
    const resolving = grade?.current.state === 'legacy_hold' && grade.current.legacy_count > 1;
    let payload;
    if (grade) {
        let gradingInput;
        try { gradingInput = buildOmrGradeInput(grade, wrs, input.points); }
        catch (error) { return { success: false, message: error.message }; }
        payload = omrGradeMutation(grade, {
            assignment_id: selectedAssignmentId, student_id: sid, class_id: classId, ...gradingInput,
            ...(resolving && { action: 'teacher_grade' }),
        });
    } else {
        payload = await legacyOmrPayload({
            sid, title, wrs, savedExamDate, selectedSession, selectedSessionId, selectedAssignmentId, classId,
            questionCount: input.questionCount, archiveFile: input.archiveFile,
        });
    }
    const r = resolving
        ? await api.post(omrGradeHistoryPath(selectedAssignmentId, sid), payload)
        : await api.patch('exam-sessions/new', payload);
    if (grade) {
        if (!r?.success || !r.session) return { success: false, status: r?.status,
            message: r?.status === 409 ? '제출 기록이 바뀌었습니다. 작성한 입력은 보관했습니다.'
                : r?.queued ? '연결이 복구되면 저장을 다시 시도합니다.' : '성적 입력을 저장하지 못했습니다.',
            current: r?.current };
        if (r.replayed && r.current?.revision !== r.revision) {
            return { success: false, message: '저장 후 성적이 변경되었습니다. 입력 칸을 다시 열어 주세요.', current: r.current };
        }
        const session = { ...r.session, class_id: classId, archive_file: input.archiveFile, grade_active: 1 };
        const wrongIds = session.wrong_ids ?? grade.lines.filter(line =>
            ['wrong', 'partial'].includes(grade.saved.get(line.n)?.result_status)).map(line => line.n);
        return { success: true, payload: session, score: session.score, q: session.question_count,
            id: session.id, wrongIds: wrongIds.map(String), retiredSessionIds: r.retired_session_ids };
    }
    return { success: !!r?.success, payload, score: payload.score, q: payload.question_count, id: r?.id || selectedSessionId || '' };
}

async function legacyOmrPayload(input) {
    const { sid, title, wrs, savedExamDate, selectedSession, selectedSessionId, selectedAssignmentId, classId } = input;
    const enteredQuestionCount = parseInt(input.questionCount, 10) || 0;
    const archiveFile = resolveOmrArchiveFile({
        presetArchiveFile: input.archiveFile || '',
        classId,
        examTitle: title,
        examDate: savedExamDate,
        questionCount: enteredQuestionCount,
        sessionId: selectedSessionId
    });
    const resolvedQ = await resolveOmrQuestionCount({
        archiveFile,
        presetQ: enteredQuestionCount,
        classId,
        examTitle: title,
        examDate: savedExamDate,
        sessionId: selectedSessionId
    });
    const q = Math.max(1, Math.min(80, Number(selectedSessionId
        ? (enteredQuestionCount || selectedSession?.question_count || resolvedQ.count)
        : resolvedQ.count) || 20));
    const score = Math.round((q - wrs.length) * (100 / q));

    return {
        student_id: sid,
        exam_title: title,
        score,
        wrong_ids: wrs,
        exam_date: savedExamDate,
        question_count: q,
        class_id: classId,
        ...(selectedSessionId && { session_id: selectedSessionId }),
        ...(selectedAssignmentId && { assignment_id: selectedAssignmentId }),
        ...(archiveFile && { archive_file: archiveFile }),
    };
}

async function handleOMRSave(sid, grade) {
    const result = await submitOmrResult({
        sid,
        title: document.getElementById('omr-title').value,
        wrongIds: Array.from(document.querySelectorAll('.omr-q:checked')).map(el => el.value),
        examDate: document.getElementById('omr-exam-date-hidden')?.value,
        sessionId: document.getElementById('omr-session-id-hidden')?.value,
        assignmentId: document.getElementById('omr-assignment-id-hidden')?.value,
        classId: document.getElementById('omr-class-id-hidden')?.value,
        archiveFile: document.getElementById('omr-archiveFile')?.value,
        questionCount: document.getElementById('omr-q')?.value,
        grade, points: grade && Object.fromEntries(Object.keys(grade.points).map(n =>
            [n, document.getElementById(`omr-grade-point-${n}`)?.value]))
    });

    if (!result.success) {
        toast(result.message || '저장실패', 'warn');
        return;
    }
    
    toast(result.score == null ? '저장완료 (채점 미완료)' : `저장완료 (${result.score}점)`, 'info');
    closeModal(); 
    
    // 전체 loadData() 대신 부분 갱신 및 가벼운 라우팅으로 성능 최적화
    await refreshDataOnly();

    if (state.ui.currentClassId) {
        renderClass(state.ui.currentClassId);
    } else {
        renderDashboard();
    }
}
// ─────────────────────────────────────────────
// [OMR 입력] 선생님용 일괄 오답 입력 화면
// - 사이드바 독립 메뉴 진입
// - 출석부형 전체 화면 구조
// - 기본 O / 클릭 시 X / 저장 시 X만 wrong_answers 반영
// ─────────────────────────────────────────────
function omrEscape(value) {
    if (typeof apEscapeHtml === 'function') return apEscapeHtml(value);
    return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function omrGradeRank(value) {
    const text = String(value || '');
    const order = ['중1', '중2', '중3', '고1', '고2', '고3'];
    const idx = order.findIndex(g => text.includes(g));
    return idx === -1 ? order.length : idx;
}

function omrClassGrade(cls) {
    const text = `${cls?.grade || ''} ${cls?.name || ''}`;
    const order = ['중1', '중2', '중3', '고1', '고2', '고3'];
    return order.find(g => text.includes(g)) || String(cls?.grade || '').trim();
}

function sortOmrClasses(classes = []) {
    return [...classes].sort((a, b) => {
        const gradeDiff = omrGradeRank(a.grade || a.name) - omrGradeRank(b.grade || b.name);
        if (gradeDiff !== 0) return gradeDiff;
        return String(a.name || '').localeCompare(String(b.name || ''), 'ko', { numeric: true });
    });
}

function sortOmrStudents(students = []) {
    return [...students].sort((a, b) => {
        const aClass = getOmrClassName(getOmrClassIdForStudent(a.id));
        const bClass = getOmrClassName(getOmrClassIdForStudent(b.id));
        const classDiff = String(aClass || '').localeCompare(String(bClass || ''), 'ko', { numeric: true });
        if (classDiff !== 0) return classDiff;

        const gradeDiff = omrGradeRank(a.grade) - omrGradeRank(b.grade);
        if (gradeDiff !== 0) return gradeDiff;

        return String(a.name || '').localeCompare(String(b.name || ''), 'ko', { numeric: true });
    });
}

function getOmrClassIdForStudent(studentId) {
    const map = (state.db.class_students || []).find(m => String(m.student_id) === String(studentId));
    return map ? String(map.class_id) : '';
}

function getOmrClassName(classId) {
    const cls = (state.db.classes || []).find(c => String(c.id) === String(classId));
    return cls ? String(cls.name || '') : '';
}

function getOmrVisibleClasses() {
    return sortOmrClasses((state.db.classes || []).filter(c => Number(c.is_active) !== 0));
}

function getOmrAvailableGrades() {
    const grades = new Set();
    getOmrVisibleClasses().forEach(c => {
        const g = omrClassGrade(c);
        if (g) grades.add(g);
    });
    (state.db.students || []).forEach(s => {
        const g = String(s.grade || '').trim();
        if (g) grades.add(g);
    });
    return ['중1', '중2', '중3', '고1', '고2', '고3'].filter(g => grades.has(g));
}

function getOmrFilteredClasses() {
    const ui = state.ui.omrInput || {};
    const grade = String(ui.grade || '').trim();
    if (!grade) return [];

    return getOmrVisibleClasses().filter(c =>
        `${c.grade || ''} ${c.name || ''}`.includes(grade)
    );
}

function getOmrVisibleStudents() {
    const ui = state.ui.omrInput || {};
    const grade = String(ui.grade || '').trim();
    const classId = String(ui.classId || '').trim();

    if (!grade || !classId) return [];

    const activeStudents = (state.db.students || []).filter(s => String(s.status || '재원') === '재원');
    const classStudentIds = new Set(getQrClassStudentIds(classId));
    const results = ui.assignmentResults;
    const excluded = new Set((results?.exclusions || [])
        .filter(row => String(row.assignment_id) === ui.assignmentId).map(row => String(row.student_id)));
    const recipients = results?.coverage?.recipient_coverage_complete && results.students?.length
        ? new Set([...results.students.map(row => String(row.id)), ...results.sessions.map(row => String(row.student_id))])
        : null;
    const students = activeStudents.filter(student => {
        const id = String(student.id);
        return classStudentIds.has(id) && !excluded.has(id) && (!recipients || recipients.has(id));
    });
    return sortOmrStudents(students);
}

function getOmrExistingSession(studentId) {
    const ui = ensureOmrInputState();
    const matches = (ui.assignmentResults?.sessions || []).filter(row => String(row.student_id) === String(studentId));
    return matches.length === 1 ? matches[0] : null;
}

function getOmrExistingWrongSet(studentId) {
    const session = getOmrExistingSession(studentId);
    if (!session) return new Set();
    const results = ensureOmrInputState().assignmentResults;
    return new Set(results.wrong_answers.filter(row => String(row.session_id) === String(session.id))
        .map(row => String(row.question_id)));
}

function getOmrHistoricalExamList() {
    const ui = ensureOmrInputState();
    return (ui.classAssignments || []).filter(row =>
        ui.classId && String(row.class_id) === ui.classId && row.id && !row.cancelled_at &&
        !row.replacement_assignment_id && row.exam_title && row.exam_date && Number(row.question_count) > 0);
}

function buildOmrHistoryOptions() {
    const ui = ensureOmrInputState();
    const list = getOmrHistoricalExamList();
    const placeholder = !ui.classId ? '반을 먼저 선택하세요' : ui.loadingList ? '출제 시험을 불러오는 중'
        : ui.listError ? '출제 시험을 불러오지 못했습니다' : list.length ? '출제 시험 선택' : '이 반에 출제된 시험이 없습니다';
    return '<option value="">' + placeholder + '</option>' + list.map(item => {
        const source = getOmrExamDisplayTitle(item);
        const title = source && source !== item.exam_title ? item.exam_title + ' (' + source + ')' : item.exam_title;
        const label = `${item.exam_date} · ${title} · ${item.question_count}문항`;
        return `<option value="${omrEscape(item.id)}"${ui.assignmentId === String(item.id) ? ' selected' : ''}>${omrEscape(label)}</option>`;
    }).join('');
}

function clearOmrBulkExam(ui) {
    Object.assign(ui, {
        assignmentId: '', assignmentResults: null, examTitle: '', examDate: '', archiveFile: '',
        questionCount: 0, selectedStudentIds: null, answers: {}, grades: null, mutation: null,
        loadingExam: false, examError: false, bulkRefreshPending: false
    });
}

async function handleOmrHistoryChange(assignmentId = document.getElementById('omr-history')?.value || '') {
    const ui = ensureOmrInputState();
    if (ui.saving) return;
    const selected = getOmrHistoricalExamList().find(row => String(row.id) === assignmentId);
    const request = ++ui.request;
    clearOmrBulkExam(ui);
    ui.loadingList = false;
    if (!selected) {
        renderOmrInput();
        return;
    }
    const classId = ui.classId;
    ui.assignmentId = assignmentId;
    ui.loadingExam = true;
    renderOmrInput();
    try {
        const query = new URLSearchParams({ class: classId, assignment: assignmentId });
        const reply = await api.get('exam-sessions/by-class?' + query);
        if (ui.request !== request) return;
        const actual = reply?.assignments?.find(row =>
            String(row.id) === assignmentId && String(row.class_id) === classId && !row.cancelled_at);
        if (reply?.success !== true || !actual || reply.coverage?.scope !== 'assignment' ||
            String(reply.coverage.assignment_id) !== assignmentId || !Array.isArray(reply.sessions) ||
            !Array.isArray(reply.wrong_answers)) throw new Error('출제 회차 확인 실패');
        const grades = omrManagedMode(assignmentId, null, actual) ? new Map() : null;
        if (grades) {
            const status = await api.get(`class-exam-assignments/${encodeURIComponent(assignmentId)}/status`);
            if (ui.request !== request) return;
            if (status?.grading?.mode !== 'actual100' || !status.rubric?.length) throw new Error('배점 확인 실패');
            const sessions = new Map(reply.sessions.map(session => [session.id, session]));
            const marks = new Map();
            for (const item of reply.result_items || []) {
                if (!marks.has(item.session_id)) marks.set(item.session_id, []);
                marks.get(item.session_id).push(item);
            }
            for (const student of status.students || []) {
                const current = student.grading;
                if (student.excluded || !current || current.state === 'legacy_hold') continue;
                const items = marks.get(current.sid) || [];
                if (current.sid && (sessions.get(current.sid)?.result_hash !== current.input_hash ||
                    items.length !== status.rubric.length)) continue;
                grades.set(String(student.student_id), omrGradeDraft(current, status.rubric, items));
            }
        }
        Object.assign(ui, {
            examTitle: actual.exam_title || selected.exam_title,
            examDate: actual.exam_date || selected.exam_date,
            questionCount: Number(actual.question_count || selected.question_count),
            archiveFile: normalizeQrArchiveFile(actual.archive_file), grades,
            selectedStudentIds: grades ? [] : null, explicitGradeRecipients: new Set(), bulkMutations: new Map(),
            assignmentResults: { ...reply, sessions: reply.sessions.filter(row =>
                String(row.class_id) === classId && String(row.assignment_id) === assignmentId) }
        });
    } catch {
        if (ui.request === request) ui.examError = true;
    } finally {
        if (ui.request === request) {
            ui.loadingExam = false;
            renderOmrInput();
        }
    }
}

function ensureOmrInputState() {
    if (!state.ui) state.ui = {};
    if (!state.ui.omrInput) {
        state.ui.omrInput = {
            examTitle: '',
            examDate: '',
            questionCount: 0,
            request: 0,
            grade: '',
            classId: '',
            archiveFile: '',
            answers: {}
        };
    }
    if (!state.ui.omrInput.answers) state.ui.omrInput.answers = {};
    state.ui.omrInput.request ||= 0;
    return state.ui.omrInput;
}

function getOmrWrongSet(studentId) {
    const ui = ensureOmrInputState();
    const sid = String(studentId);
    if (!ui.answers[sid]) {
        ui.answers[sid] = {};
        const wrong = ui.grades ? ui.grades.get(sid)?.wrong || [] : getOmrExistingWrongSet(sid);
        wrong.forEach(q => { ui.answers[sid][String(q)] = true; });
    }
    return ui.answers[sid];
}

function isOmrWrong(studentId, questionNo) {
    return !!getOmrWrongSet(studentId)[String(questionNo)];
}

function installOmrInputStyle() {
    if (document.getElementById('ap-omr-input-style')) return;
    const style = document.createElement('style');
    style.id = 'ap-omr-input-style';
    style.textContent = `
        #omr-main { width:100%; max-width:1150px; margin:0 auto; height:calc(100vh - 56px); display:flex; flex-direction:column; padding:12px 16px 0; box-sizing:border-box; }
        #omr-header-row { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px; flex-shrink:0; }
        #omr-title { font-size:18px; font-weight:500; color:var(--text); letter-spacing:-0.5px; white-space:nowrap; }
        #omr-controls { display:grid; grid-template-columns:1.4fr 140px 118px 120px 1fr; gap:8px; margin-bottom:8px; flex-shrink:0; }
        .omr-ctrl { height:36px; min-height:36px; padding:0 10px; border-radius:9px; border:1px solid var(--border); background:var(--surface); color:var(--text); font-size:13px; font-weight:500; font-family:inherit; }
        .omr-ctrl.omr-text { text-align:left; }
        #omr-sub-controls { display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:8px; flex-shrink:0; }
        #omr-guide { font-size:11px; font-weight:500; color:var(--secondary); display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px; flex-shrink:0; }
        .omr-guide-item { display:inline-flex; align-items:center; gap:4px; min-height:22px; padding:2px 7px; border-radius:999px; border:1px solid var(--border); background:var(--surface); white-space:nowrap; line-height:1; }
        #omr-tbl-wrap { flex:1; overflow:auto; border:1px solid var(--border); border-radius:12px 12px 0 0; background:var(--surface); -webkit-overflow-scrolling:touch; }
        #omr-tbl { border-collapse:separate; border-spacing:0; width:max-content; min-width:100%; margin:0; }
        #omr-tbl th, #omr-tbl td { border-right:1px solid var(--border); border-bottom:1px solid var(--border); padding:0; text-align:center; vertical-align:middle; height:34px; min-width:38px; color:var(--text); background:var(--surface); }
        #omr-tbl th { position:sticky; top:0; z-index:5; height:34px; background:var(--surface-2); font-size:11px; font-weight:500; color:var(--secondary); }
        #omr-tbl .omr-name-head, #omr-tbl .omr-name-cell { position:sticky; left:0; z-index:6; min-width:116px; max-width:116px; width:116px; text-align:left; padding:0 8px; box-shadow:1px 0 0 var(--border); }
        #omr-tbl .omr-name-head { z-index:9; background:var(--surface-2); }
        #omr-tbl .omr-name-cell { background:var(--surface); }
        .omr-name-main { font-size:13px; font-weight:500; color:var(--text); line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .omr-name-sub { margin-top:2px; font-size:10px; font-weight:500; color:var(--secondary); line-height:1.1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .omr-cell-btn { width:100%; height:100%; min-height:34px; border:0; background:transparent; color:var(--success); font-size:13px; font-weight:500; font-family:inherit; cursor:pointer; border-radius:0; display:flex; align-items:center; justify-content:center; }
        .omr-cell-btn.wrong { color:var(--error); background:rgba(232,65,79,0.08); }
        .omr-cell-btn.blank { cursor:default; color:transparent; background:transparent; }
        .omr-cell-btn:disabled { opacity:1; }
        .omr-footer { display:flex; gap:8px; justify-content:space-between; align-items:center; padding:10px 0 calc(10px + env(safe-area-inset-bottom)); flex-shrink:0; }
        .omr-footer-info { font-size:12px; font-weight:500; color:var(--secondary); line-height:1.4; }
        .omr-save-btn { min-height:42px; padding:0 18px; border-radius:12px; font-size:13px; font-weight:500; }
        @media (max-width:900px) {
            #omr-main { height:calc(100vh - 58px); padding:10px 10px 0; }
            #omr-controls { grid-template-columns:1fr 108px; gap:7px; }
            #omr-sub-controls { display:grid; grid-template-columns:1fr 1fr; gap:7px; }
            .omr-ctrl { width:100%; font-size:12px; }
            #omr-tbl .omr-name-head, #omr-tbl .omr-name-cell { min-width:92px; max-width:92px; width:92px; padding:0 6px; }
            #omr-tbl th, #omr-tbl td { min-width:34px; height:32px; }
            .omr-cell-btn { min-height:32px; font-size:12px; }
            .omr-name-main { font-size:12px; }
            .omr-name-sub { font-size:9px; }
        }
    `;
    document.head.appendChild(style);
}

async function loadOmrClassAssignments() {
    const ui = ensureOmrInputState();
    const request = ++ui.request;
    const classId = ui.classId;
    clearOmrBulkExam(ui);
    ui.classAssignments = [];
    ui.listError = false;
    ui.loadingExam = false;
    ui.loadingList = Boolean(classId);
    renderOmrInput();
    if (!classId) return;
    try {
        const query = new URLSearchParams({ class: classId });
        const result = await api.get('class-exam-assignments/recent-summary?' + query);
        if (ui.request !== request) return;
        if (result?.success !== true || !Array.isArray(result.assignments)) throw new Error('출제 목록 확인 실패');
        ui.classAssignments = result.assignments;
    } catch {
        if (ui.request === request) ui.listError = true;
    } finally {
        if (ui.request === request) {
            ui.loadingList = false;
            renderOmrInput();
        }
    }
}

function handleOmrGradeChange() {
    const ui = ensureOmrInputState();
    if (ui.saving) return;
    ui.grade = document.getElementById('omr-grade')?.value || '';
    ui.classId = '';
    return loadOmrClassAssignments();
}

function handleOmrClassChange() {
    const ui = ensureOmrInputState();
    if (ui.saving) return;
    ui.classId = document.getElementById('omr-class')?.value || '';
    return loadOmrClassAssignments();
}

function buildOmrGradeOptions(selectedGrade) {
    const grades = getOmrAvailableGrades();
    return `<option value="">학년 선택</option>` + grades.map(g => `<option value="${omrEscape(g)}"${String(selectedGrade || '') === g ? ' selected' : ''}>${omrEscape(g)}</option>`).join('');
}

function buildOmrClassOptions(selectedClassId) {
    const ui = state.ui.omrInput || {};
    const grade = String(ui.grade || '').trim();
    if (!grade) return `<option value="">먼저 학년 선택</option>`;

    const classes = getOmrFilteredClasses();
    return `<option value="">반 선택</option>` + classes.map(c => `<option value="${omrEscape(c.id)}"${String(selectedClassId || '') === String(c.id) ? ' selected' : ''}>${omrEscape(c.name)}</option>`).join('');
}

function isOmrExamReady() {
    const ui = ensureOmrInputState();
    const title = String(ui.examTitle || '').trim();
    const date = String(ui.examDate || '').trim();
    const qCount = Number(ui.questionCount || 0);
    return Boolean(ui.assignmentId && ui.assignmentResults && title && date && Number.isInteger(qCount) && qCount > 0 && qCount <= 80);
}

function activateCurrentOmrExam() {
    const ui = ensureOmrInputState();
    if (ui.saving) return;
    return ui.assignmentId ? handleOmrHistoryChange(ui.assignmentId) : loadOmrClassAssignments();
}

function renderOmrInputTable(students, questionCount) {
    const ready = isOmrExamReady();
    const ui = ensureOmrInputState();
    const selectedIds = Array.isArray(state.ui?.omrInput?.selectedStudentIds)
        ? new Set(state.ui.omrInput.selectedStudentIds.map(String))
        : null;
    const lines = ui.grades?.values().next().value?.lines;
    const head = Array.from({ length: questionCount }, (_, idx) => `<th>${idx + 1}${lines?.[idx] ?
        `<br><small>[${ArchiveExamGrading.formatPoints(lines[idx].cap)}점]</small>` : ''}</th>`).join('');
    const rows = students.map(s => {
        const className = getOmrClassName(getOmrClassIdForStudent(s.id));
        const grade = ui.grades?.get(String(s.id));
        const unavailable = Boolean(ui.grades && !grade);
        const isSelectedForSave = !selectedIds || selectedIds.has(String(s.id));
        const cells = Array.from({ length: questionCount }, (_, idx) => {
            const q = idx + 1;
            if (!ready || unavailable) {
                return `<td><button type="button" id="omr-cell-${omrEscape(s.id)}-${q}" class="omr-cell-btn blank" disabled></button></td>`;
            }
            const line = grade?.lines[idx];
            if (line && line.fmt !== 'objective') {
                const attributes = `style="width:5ch;" data-student-id="${omrEscape(s.id)}" ${ui.saving ? 'disabled' : ''}
                    oninput="setOmrBulkPoints(this.dataset.studentId, ${q}, this.value)"`;
                return `<td><div class="omr-grade-point-row">${omrGradePointInput(line, grade.points[q], attributes)}${omrGradePointChips(line)}</div></td>`;
            }
            const wrong = isOmrWrong(s.id, q);
            return `<td><button type="button" id="omr-cell-${omrEscape(s.id)}-${q}" class="omr-cell-btn ${wrong ? 'wrong' : ''}" onclick="toggleOmrCell('${omrEscape(s.id)}', ${q})">${wrong ? 'X' : 'O'}</button></td>`;
        }).join('');
        return `
            <tr>
                <td class="omr-name-cell">
                    <div style="display:flex;align-items:center;gap:6px;min-width:0;">
                        <input type="checkbox" class="omr-student-recipient" data-student-id="${omrEscape(s.id)}" aria-label="${omrEscape(s.name)} 저장 대상" ${isSelectedForSave ? 'checked' : ''} ${unavailable || ui.saving ? 'disabled' : ''} onchange="toggleOmrStudentRecipient(this.dataset.studentId, this.checked)" style="flex:0 0 auto;margin:0;">
                        <div style="min-width:0;">
                            <div class="omr-name-main">${omrEscape(s.name)}</div>
                            <div class="omr-name-sub">${unavailable ? '원내평가에서 개별 확인' : omrEscape(className || '미배정')}</div>
                        </div>
                    </div>
                </td>
                ${cells}
            </tr>
        `;
    }).join('');

    return `
        <table id="omr-tbl">
            <thead>
                <tr><th class="omr-name-head">학생명</th>${head}</tr>
            </thead>
            <tbody>
                ${rows || `<tr><td class="omr-name-cell" style="height:72px;">대상 없음</td><td colspan="${questionCount}" style="font-size:13px;font-weight:500;color:var(--secondary);min-width:260px;">반을 선택하면 학생 목록이 표시됩니다.</td></tr>`}
            </tbody>
        </table>
    `;
}

function openOmrInput() {
    return loadOmrClassAssignments();
}

function renderOmrInput() {
    installOmrInputStyle();
    if (typeof enterTimetableWideMode === 'function') enterTimetableWideMode();

    const root = document.getElementById('app-root');
    if (!root) return;
    const ui = ensureOmrInputState();
    const locked = ui.saving ? ' disabled' : '';
    const status = ui.loadingExam ? '출제 시험의 입력 기록을 불러오는 중' : ui.examError ? '입력 기록을 불러오지 못했습니다'
        : isOmrExamReady() && ui.archiveFile ? '원문 연결됨' : '';

    const students = getOmrVisibleStudents();
    const selectedStudents = getOmrSelectedStudents();
    const examReady = isOmrExamReady();
    const wrongTotal = examReady ? selectedStudents.reduce((sum, s) => {
        const set = getOmrWrongSet(s.id);
        return sum + Object.keys(set).filter(k => set[k]).length;
    }, 0) : 0;
    const footerInfoText = examReady
        ? `선택 ${selectedStudents.length}명 / 전체 ${students.length}명 · X ${wrongTotal}개`
        : `선택 ${selectedStudents.length}명 / 전체 ${students.length}명 · 시험 선택 전`;

    root.innerHTML = `
        <div id="omr-main">
            <div id="omr-header-row">
                <div id="omr-title">OMR 입력</div>
                <button class="btn apms-button apms-button--quiet" style="height:36px; min-height:36px; padding:0 12px; font-size:12px; font-weight:500; border-radius:9px;" onclick="goOmrInputHome()">AP MATH</button>
            </div>

            <div id="omr-controls">
                <input id="omr-exam-title" class="omr-ctrl omr-text" value="${omrEscape(ui.examTitle)}" placeholder="시험명" readonly>
                <input id="omr-exam-date" type="date" class="omr-ctrl" value="${omrEscape(ui.examDate)}" readonly>
                <input id="omr-question-count" type="number" min="1" max="80" class="omr-ctrl" value="${ui.questionCount || ''}" readonly>
                <select id="omr-grade" class="omr-ctrl" onchange="handleOmrGradeChange()"${locked}>${buildOmrGradeOptions(ui.grade)}</select>
                <select id="omr-class" class="omr-ctrl" onchange="handleOmrClassChange()"${locked}>${buildOmrClassOptions(ui.classId)}</select>
            </div>

            <div id="omr-sub-controls">
                <select id="omr-history" aria-label="이 반에 출제된 시험" class="omr-ctrl" style="min-width:220px;" onchange="handleOmrHistoryChange()"${locked}>${buildOmrHistoryOptions()}</select>
                <span role="status">${omrEscape(status)}</span>
                ${ui.assignmentId || ui.listError ? `<button class="btn apms-button apms-button--quiet" onclick="activateCurrentOmrExam()"${locked}>${ui.listError ? '출제 시험 다시 불러오기' : '현재 시험 다시 불러오기'}</button>` : ''}
            </div>

            <div id="omr-guide">
                <span class="omr-guide-item"><span style="color:var(--success); font-weight:600;">O</span> 맞음</span>
                <span class="omr-guide-item"><span style="color:var(--error); font-weight:600;">X</span> 틀림</span>
                <span class="omr-guide-item">틀린 문제만 눌러 X로 바꾼 뒤 저장</span>
                <span class="omr-guide-item">${ui.grades ? '주관식은 득점 입력 · 체크된 학생만 저장' : '체크된 학생만 저장 · 기본 전체 선택'}</span>
                <span class="omr-guide-item">출제 시험 선택 시 저장된 X 상태 복원</span>
            </div>

            <div id="omr-tbl-wrap">${renderOmrInputTable(students, Number(ui.questionCount) || 25)}</div>

            <div class="omr-footer">
                <div class="omr-footer-info">${omrEscape(footerInfoText)}</div>
                <button class="btn btn-primary omr-save-btn" onclick="saveOmrInputBulk()"${examReady && !ui.saving ? '' : ' disabled'}>${ui.saving ? '저장 중' : '선택 저장'}</button>
            </div>
        </div>
    `;
}

function getOmrSelectedStudents() {
    const visibleStudents = getOmrVisibleStudents();
    const selectedIds = state.ui?.omrInput?.selectedStudentIds;
    if (!Array.isArray(selectedIds)) return visibleStudents;
    const selected = new Set(selectedIds.map(String));
    return visibleStudents.filter(student => selected.has(String(student.id)));
}

function toggleOmrStudentRecipient(studentId, checked, explicit = true) {
    const ui = ensureOmrInputState();
    if (ui.saving) return;
    if (ui.grades && explicit) {
        if (checked) ui.explicitGradeRecipients.add(String(studentId));
        else ui.explicitGradeRecipients.delete(String(studentId));
    }
    const selectedIds = Array.isArray(ui.selectedStudentIds)
        ? new Set(ui.selectedStudentIds.map(String))
        : new Set(getOmrVisibleStudents().map(student => String(student.id)));
    if (checked) selectedIds.add(String(studentId));
    else selectedIds.delete(String(studentId));
    ui.selectedStudentIds = Array.from(selectedIds);
    const info = document.querySelector('.omr-footer-info');
    if (info) info.textContent = `${isOmrExamReady() ? `선택 ${getOmrSelectedStudents().length}명 / 전체 ${getOmrVisibleStudents().length}명 · X ${getOmrSelectedStudents().reduce((sum, student) => {
        const wrongSet = getOmrWrongSet(student.id);
        return sum + Object.keys(wrongSet).filter(key => wrongSet[key]).length;
    }, 0)}개` : `선택 ${getOmrSelectedStudents().length}명 / 전체 ${getOmrVisibleStudents().length}명 · 시험 선택 전`}`;
}

function toggleOmrCell(studentId, questionNo) {
    if (ensureOmrInputState().saving) return;
    if (!isOmrExamReady()) {
        toast('이 반에 출제된 시험을 선택하세요.', 'warn');
        return;
    }

    const set = getOmrWrongSet(studentId);
    const key = String(questionNo);
    set[key] = !set[key];

    const btn = document.getElementById(`omr-cell-${studentId}-${questionNo}`);
    if (btn) {
        btn.classList.toggle('wrong', !!set[key]);
        btn.textContent = set[key] ? 'X' : 'O';
    }

    const grade = ensureOmrInputState().grades?.get(String(studentId));
    if (grade) {
        (grade.touched ??= new Set()).add(questionNo);
        selectOmrBulkStudent(studentId);
    }
    const students = getOmrSelectedStudents();
    const wrongTotal = students.reduce((sum, s) => sum + Object.keys(getOmrWrongSet(s.id)).filter(k => getOmrWrongSet(s.id)[k]).length, 0);
    const info = document.querySelector('.omr-footer-info');
    if (info) info.textContent = `선택 ${students.length}명 / 전체 ${getOmrVisibleStudents().length}명 · X ${wrongTotal}개`;
}

function selectOmrBulkStudent(studentId) {
    const checkbox = Array.from(document.querySelectorAll('.omr-student-recipient'))
        .find(input => input.dataset.studentId === String(studentId));
    if (checkbox) checkbox.checked = true;
    toggleOmrStudentRecipient(studentId, true, false);
}

function setOmrBulkPoints(studentId, orderNo, value) {
    const ui = ensureOmrInputState();
    const grade = ui.grades?.get(String(studentId));
    if (!grade || ui.saving) return;
    grade.points[orderNo] = value;
    (grade.touched ??= new Set()).add(orderNo);
    selectOmrBulkStudent(studentId);
}

async function refreshOmrBulkDrafts(ui, saved = new Set()) {
    const previous = { ...ui };
    const selected = (ui.selectedStudentIds || []).filter(id => !saved.has(id));
    ui.saving = false;
    await handleOmrHistoryChange(ui.assignmentId);
    if (ui.assignmentId !== previous.assignmentId || ui.request !== previous.request + 1) return false;
    if (!ui.grades) {
        Object.assign(ui, previous, { request: ui.request, saving: false, selectedStudentIds: selected, bulkRefreshPending: true });
        return false;
    }
    let skipped = 0;
    for (const id of selected) {
        const old = previous.grades.get(id);
        const fresh = ui.grades.get(id);
        if (!old || !fresh) {
            skipped++;
            continue;
        }
        ui.selectedStudentIds.push(id);
        for (const order of old.touched || []) {
            const line = fresh.lines[order - 1];
            if (line?.fmt !== old.lines[order - 1]?.fmt) {
                skipped++;
                continue;
            }
            if (line.fmt === 'objective') getOmrWrongSet(id)[order] = Boolean(previous.answers[id]?.[order]);
            else fresh.points[order] = old.points[order];
            (fresh.touched ??= new Set()).add(order);
        }
        const unchanged = Object.entries(omrGradeVersion(old.current)).every(([field, value]) => fresh.current[field] === value);
        if (unchanged && previous.explicitGradeRecipients.has(id)) ui.explicitGradeRecipients.add(id);
    }
    ui.bulkRefreshPending = false;
    if (skipped) toast('일부 입력은 채점 상태가 바뀌어 원내평가에서 확인해야 합니다.', 'warn');
    return true;
}

async function saveOmrInputBulk() {
    const ui = ensureOmrInputState();
    const students = getOmrSelectedStudents();

    if (ui.saving) return;
    if (ui.bulkRefreshPending) {
        const refreshed = await refreshOmrBulkDrafts(ui);
        renderOmrInput();
        return toast(refreshed ? '최신 기록과 초안을 확인한 뒤 다시 저장하세요.' : '최신 기록을 불러오지 못했습니다.', 'warn');
    }
    if (!isOmrExamReady()) {
        toast('이 반에 출제된 시험을 선택하세요.', 'warn');
        return;
    }
    if (!students.length) {
        toast('저장 대상을 1명 이상 선택하세요.', 'warn');
        return;
    }

    const qCount = ui.questionCount;
    const existing = ui.assignmentResults.sessions;
    if (students.some(student => existing.filter(row => String(row.student_id) === String(student.id)).length > 1)) {
        toast('응시 기록이 여러 개인 학생은 원내평가에서 회차를 확인한 뒤 개별 수정해 주세요.', 'warn');
        return;
    }
    let rows;
    try { rows = students.map(s => {
        const wrongSet = getOmrWrongSet(s.id);
        const wrongIds = Object.keys(wrongSet)
            .filter(k => wrongSet[k])
            .map(k => Number(k))
            .filter(n => Number.isFinite(n) && n >= 1 && n <= qCount)
            .sort((a, b) => a - b)
            .map(String);
        const existingSession = getOmrExistingSession(s.id);
        if (ui.grades) {
            const grade = ui.grades.get(String(s.id));
            if (!grade) throw new Error('개별 확인이 필요한 학생입니다.');
            return { student_id: String(s.id), class_id: ui.classId, assignment_id: ui.assignmentId, ...buildOmrGradeInput(grade, wrongIds) };
        }
        const row = {
            student_id: String(s.id),
            class_id: ui.classId,
            assignment_id: ui.assignmentId,
            wrong_ids: wrongIds
        };
        if (existingSession?.id) row.session_id = String(existingSession.id);
        return row;
    }); } catch (error) {
        toast(error.message, 'warn');
        return;
    }
    if (ui.grades) {
        rows = rows.flatMap(row => {
            const explicit = ui.explicitGradeRecipients.has(row.student_id);
            if (row.items) return explicit || row.items.some(item => item.correct === false || item.points_x100 != null) ? [row] : [];
            if (row.changes.length) return [row];
            const current = ui.grades.get(row.student_id).current;
            if (!explicit || current.confirmed_at || current.missing_count !== 0) return [];
            const { changes, ...target } = row;
            return [{ ...target, intent: 'confirm' }];
        });
        if (!rows.length) return toast('변경했거나 확인할 입력이 없습니다.', 'info');
        const names = new Map(students.map(student => [String(student.id), student.name]));
        if (!confirm(`저장 대상 ${rows.length}명\n${rows.map(row => names.get(row.student_id)).join(', ')}\n\n선택한 학생의 기록만 저장하거나 확인합니다.`)) return;
    }

    ui.saving = true;
    renderOmrInput();

    try {
        const payload = {
            exam_title: ui.examTitle,
            exam_date: ui.examDate,
            question_count: qCount,
            rows
        };
        if (ui.archiveFile) payload.archive_file = ui.archiveFile;

        const managed = Boolean(ui.grades);
        const saved = new Set();
        let r;
        if (managed) {
            ui.bulkMutations ??= new Map();
            for (let start = 0; start < rows.length; start += 25) {
                const chunk = rows.slice(start, start + 25);
                const key = chunk.map(row => row.student_id).join('|');
                if (!ui.bulkMutations.has(key)) ui.bulkMutations.set(key, {});
                const request = omrGradeMutation(ui.bulkMutations.get(key), { assignment_id: ui.assignmentId, rows: chunk });
                r = await api.post('exam-sessions/bulk-omr', request);
                if (!r?.success) break;
                chunk.forEach(row => saved.add(row.student_id));
                ui.bulkMutations.delete(key);
            }
        } else r = await api.post('exam-sessions/bulk-omr', payload);

        if (r?.success) {
            toast(`OMR 입력이 저장되었습니다. (${rows.length}명)`, 'success');
            ui.saving = false;
            await handleOmrHistoryChange(ui.assignmentId);
            if (typeof wsExamMirrorSessionToAppState === 'function' && ui.assignmentId === rows[0].assignment_id && ui.assignmentResults) {
                for (const row of rows) {
                    const session = getOmrExistingSession(row.student_id);
                    if (session) wsExamMirrorSessionToAppState(session, managed ? [...getOmrExistingWrongSet(row.student_id)] : row.wrong_ids);
                }
            }
            return;
        }

        if (managed && r?.status === 409) {
            const refreshed = await refreshOmrBulkDrafts(ui, saved);
            renderOmrInput();
            return toast(refreshed ? `${saved.size}명 저장. 최신 기록과 남은 초안을 확인한 뒤 다시 저장하세요.`
                : `${saved.size}명 저장. 최신 기록을 받을 수 없어 남은 초안을 보관했습니다.`, 'warn');
        }
        if (saved.size) ui.selectedStudentIds = ui.selectedStudentIds.filter(id => !saved.has(id));
        toast(r?.status === 409 ? `기록이 변경되었습니다. ${saved.size}명 저장, 나머지 초안 보관.`
            : r?.queued ? `${saved.size}명 저장. 연결 복구 후 대기 중인 입력을 다시 시도합니다.`
                : `${saved.size}명 저장. 나머지 입력을 보관했습니다.`, 'warn');
    } catch (e) {
        console.error('[saveOmrInputBulk] failed:', e);
        toast('OMR 저장 중 오류가 발생했습니다.', 'error');
    } finally {
        if (ui.saving) {
            ui.saving = false;
            renderOmrInput();
        }
    }
}

function goOmrInputHome() {
    const ui = ensureOmrInputState();
    if (ui.saving) return;
    ui.request++;
    if (typeof leaveTimetableWideMode === 'function') leaveTimetableWideMode();
    // 원내평가·OMR 작업 화면의 "표로 한 번에 입력"으로 들어왔다면 그 반의 작업 화면으로 돌아간다.
    const returnClassId = String(state?.ui?.omrReturnClassId || '');
    if (state?.ui) state.ui.omrReturnClassId = '';
    if (returnClassId && typeof renderClass === 'function' && typeof openExamWorkspace === 'function') {
        renderClass(returnClassId);
        return openExamWorkspace(returnClassId);
    }
    if (typeof goHome === 'function') return goHome();
    if (typeof renderDashboard === 'function') return renderDashboard();
}

window.openOmrInput = openOmrInput;
window.renderOmrInput = renderOmrInput;
window.toggleOmrCell = toggleOmrCell;
window.toggleOmrStudentRecipient = toggleOmrStudentRecipient;
window.saveOmrInputBulk = saveOmrInputBulk;
window.handleOmrGradeChange = handleOmrGradeChange;
window.handleOmrClassChange = handleOmrClassChange;
window.handleOmrHistoryChange = handleOmrHistoryChange;
window.activateCurrentOmrExam = activateCurrentOmrExam;
window.goOmrInputHome = goOmrInputHome;
