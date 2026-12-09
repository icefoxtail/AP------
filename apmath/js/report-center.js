/**
 * AP Math OS 1.0 [js/report-center.js]
 * 리포트 센터 본체: 데이터/캐시·문항·난이도·AI 분석·문구 생성·스튜디오·모달 (report-text.js 이후 로드)
 */
// 유사 시험지로 출제된 응시·시험인가(출제 archive_file 경로, 저장 안 함). 판정 본체는 js/similar-exam.js 한 곳.
function reportCenterIsSimilarExam(row) {
    return globalThis.ApSimilarExam?.isSimilarExamRow(row) === true;
}

/**
 * 학생의 최근 성적 평균 계산
 * 기본은 학교 시험 성적으로 세는 응시만(유사 시험지로 출제된 응시 제외 — 판정은 js/similar-exam.js).
 * 시험 목록처럼 유사까지 보여야 하는 곳만 { includeSimilar: true }를 쓴다.
 */
function reportCenterGetSortedStudentExamSessions(studentId, { includeSimilar = false } = {}) {
    return (state.db.exam_sessions || [])
        .filter(s => String(s.student_id) === String(studentId))
        .filter(s => includeSimilar || !reportCenterIsSimilarExam(s))
        .sort((a, b) => String(b.exam_date || '').localeCompare(String(a.exam_date || '')) || String(b.id || '').localeCompare(String(a.id || '')));
}

function reportCenterEscape(value) {
    if (typeof apEscapeHtml === 'function') return apEscapeHtml(value);
    return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function reportCenterNormalizeMathText(text) {
    const raw = String(text ?? '');
    if (!raw || reportCenterLooksLikeCodeText(raw)) return raw;
    const masks = [];
    const mask = segment => {
        const key = `@@APMATH_MATH_${masks.length}@@`;
        masks.push(segment);
        return key;
    };
    let value = raw.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, mask);
    const wrap = expr => `$${expr}$`;
    const normalizeExpr = expr => String(expr || '')
        .replace(/([A-Za-z0-9])\^(?:\{([A-Za-z0-9+\-]+)\}|([A-Za-z0-9]+))/g, (_, base, braced, plain) => `${base}^{${braced || plain}}`)
        .replace(/√\s*\(([^()]+)\)/g, '\\sqrt{$1}')
        .replace(/sqrt\s*\(([^()]+)\)/gi, '\\sqrt{$1}');
    value = value.replace(/(?:√|sqrt)\s*\(([^()]+)\)/gi, match => mask(wrap(normalizeExpr(match))));
    value = value.replace(/\b([A-Za-z][A-Za-z0-9]*|\d+)\s*\/\s*([A-Za-z][A-Za-z0-9]*|\d+)\b/g, (match, left, right, offset, full) => {
        const prev = full[offset - 1] || '';
        const next = full[offset + match.length] || '';
        if (prev === '/' || next === '/' || /https?:$/i.test(full.slice(Math.max(0, offset - 8), offset))) return match;
        return wrap(`\\frac{${left}}{${right}}`);
    });
    value = value.replace(/(?<![@\w$\\])([A-Za-z][A-Za-z0-9]*(?:\^(?:\{[A-Za-z0-9+\-]+\}|[A-Za-z0-9]+))(?:\s*[+\-]\s*[A-Za-z0-9]+(?:\^(?:\{[A-Za-z0-9+\-]+\}|[A-Za-z0-9]+))?)*)/g, (match, expr) => wrap(normalizeExpr(expr).replace(/\s+/g, '')));
    return value.replace(/@@APMATH_MATH_(\d+)@@/g, (_, index) => masks[Number(index)] || '');
}

function reportCenterAttr(value) {
    return reportCenterEscape(String(value ?? ''));
}

function reportCenterNormalizeSentenceForCompare(value) {
    return String(value || '')
        .normalize('NFKC')
        .toLowerCase()
        .replace(/[“”"'‘’「」『』()[\]{}<>·ㆍ,，.。!?！？:：;；/\\|~`…—–_-]/g, '')
        .replace(/(은|는|이|가|을|를|와|과|도|만|에서|으로|로|의|에|에게|께|부터|까지|처럼|보다|마다|이나|나|이며|이고|하고|하며)(?=\s|$)/g, '')
        .replace(/\s+/g, '')
        .replace(/(은|는|이|가|을|를|와|과|도|만|에서|으로|로|의|에|에게|께|부터|까지|처럼|보다|마다|이나|나|이며|이고|하고|하며|합니다|했습니다|됩니다|입니다|겠습니다)+$/g, '');
}

function reportCenterIsDuplicateText(a, b) {
    const left = reportCenterNormalizeSentenceForCompare(a);
    const right = reportCenterNormalizeSentenceForCompare(b);
    if (!left || !right) return false;
    return left === right || (Math.min(left.length, right.length) >= 18 && (left.includes(right) || right.includes(left)));
}

function reportCenterPickNonDuplicateText(primary, fallback, previousTexts = []) {
    const candidates = [primary, fallback].map(value => String(value || '').trim()).filter(Boolean);
    const previous = (Array.isArray(previousTexts) ? previousTexts : [previousTexts]).filter(Boolean);
    return candidates.find(candidate => !previous.some(text => reportCenterIsDuplicateText(candidate, text))) || '';
}

function reportCenterGetStudentClass(studentId) {
    const map = (state.db.class_students || []).find(m => String(m.student_id) === String(studentId));
    const cls = (state.db.classes || []).find(c => String(c.id) === String(map?.class_id));
    return { classMap: map || null, classId: map?.class_id || '', className: cls?.name || '반 미배정', cls: cls || null };
}

function reportCenterGetWrongIds(sessionId) {
    return (state.db.wrong_answers || [])
        .filter(w => String(w.session_id) === String(sessionId))
        .map(w => w.question_id)
        .sort((a, b) => Number(a) - Number(b));
}

function reportCenterFindBlueprint(session, questionNo) {
    const file = String(session?.archive_file || '').trim();
    const qNo = Number(questionNo);
    return (state.db.exam_blueprints || []).find(bp =>
        String(bp.archive_file || '') === file &&
        Number(bp.question_no) === qNo
    ) || null;
}

function reportCenterGetBlueprintSource(session, questionNo) {
    const bp = reportCenterFindBlueprint(session, questionNo);
    const sourceArchiveFile = String(bp?.source_archive_file || '').trim();
    const sourceQuestionNo = Number(bp?.source_question_no || 0);
    if (!sourceArchiveFile || !sourceQuestionNo) return null;
    return { blueprint: bp, sourceArchiveFile, sourceQuestionNo };
}

function reportCenterBuildWrongSummary(session) {
    if (!session) return [];
    const wrongIds = reportCenterGetWrongIds(session.id);
    return wrongIds.map(qNo => {
        const bp = reportCenterFindBlueprint(session, qNo);
        return {
            questionNo: qNo,
            unitKey: bp?.standard_unit_key || '',
            unit: bp?.standard_unit || '',
            course: bp?.standard_course || '',
            cluster: bp?.concept_cluster_key || ''
        };
    });
}


function reportCenterSameExamKey(session) {
    if (!session) return '';
    return [
        String(session.exam_title || '').trim(),
        String(session.exam_date || '').trim(),
        String(session.archive_file || '').trim(),
        String(session.question_count || '').trim()
    ].join('||');
}

function normalizeReportGrade(value) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    const compact = raw.replace(/\s+/g, '');
    const middle = compact.match(/^(?:중|중등|중학교)?([123])(?:학년)?$/);
    if (middle) return `중${middle[1]}`;
    const high = compact.match(/^(?:고|고등|고등학교)([123])(?:학년)?$/);
    if (high) return `고${high[1]}`;
    return compact;
}

function reportCenterGetSessionGrade(session) {
    const student = (state.db.students || []).find(s => String(s.id) === String(session?.student_id));
    const studentGrade = normalizeReportGrade(student?.grade);
    if (studentGrade) return studentGrade;
    const classInfo = reportCenterGetStudentClass(session?.student_id);
    return normalizeReportGrade(classInfo.cls?.grade);
}

function reportCenterGetExamIdentity(session) {
    if (!session) return null;
    const archiveFile = String(session.archive_file || '').trim();
    const examTitle = String(session.exam_title || '').trim();
    const examDate = String(session.exam_date || '').trim();
    const questionCount = Number(session.question_count || 0);
    if (archiveFile) return { scope: 'grade_archive_exam', archiveFile };
    if (examTitle && examDate && questionCount) return { scope: 'grade_title_date_question_count', examTitle, examDate, questionCount };
    if (examTitle && examDate) return { scope: 'grade_title_date', examTitle, examDate };
    return null;
}

function isSameReportExam(baseSession, candidateSession) {
    const identity = reportCenterGetExamIdentity(baseSession);
    if (!identity || !candidateSession) return false;
    if (identity.scope === 'grade_archive_exam') {
        return String(candidateSession.archive_file || '').trim() === identity.archiveFile;
    }
    if (String(candidateSession.exam_title || '').trim() !== identity.examTitle) return false;
    if (String(candidateSession.exam_date || '').trim() !== identity.examDate) return false;
    if (identity.scope === 'grade_title_date_question_count') {
        return Number(candidateSession.question_count || 0) === identity.questionCount;
    }
    return true;
}

function reportCenterOfficialExamScore(session) {
    const status = session?.scoring_status;
    if (status && status !== 'complete' && status !== 'legacy') return null;
    return reportCenterNullableNumber(session?.score);
}

function reportCenterNullableNumber(raw) {
    if (raw == null || String(raw).trim() === '') return null;
    const value = Number(raw);
    return Number.isFinite(value) ? value : null;
}

function isValidReportScore(session) {
    return reportCenterOfficialExamScore(session) !== null;
}

function reportCenterExamScoreText(session) {
    const score = reportCenterOfficialExamScore(session);
    if (score !== null) return `${score}점`;
    if (session?.scoring_status === 'provisional') {
        return session.earned_x100 == null ? '채점 대기' : `잠정 ${session.earned_x100 / 100}점 · 채점 대기`;
    }
    return '점수 미확인';
}

function reportCenterGradedCorrectRate(session, total, wrongCount) {
    const missing = session?.scoring_status === 'provisional' ? session.missing_count : 0;
    if (!Number.isInteger(missing) || missing < 0) return null;
    const graded = total - missing;
    return graded > 0 && wrongCount <= graded ? Math.round(100 * (graded - wrongCount) / graded) : null;
}

function buildGradeArchiveExamCohort(session, includes = isValidReportScore) {
    if (!session) return [];
    const grade = reportCenterGetSessionGrade(session);
    const sameExam = (state.db.exam_sessions || []).filter(e => isSameReportExam(session, e) && includes(e));
    const cohort = grade ? sameExam.filter(e => reportCenterGetSessionGrade(e) === grade) : sameExam;
    return cohort.length ? cohort : sameExam;
}

function reportCenterGetSameExamSessions(session) {
    return buildGradeArchiveExamCohort(session);
}

function reportCenterGetClassExamSessions(session, classId, same = reportCenterGetSameExamSessions(session)) {
    if (!classId) return same;
    const classStudentIds = new Set((state.db.class_students || [])
        .filter(m => String(m.class_id) === String(classId))
        .map(m => String(m.student_id)));
    if (!classStudentIds.size) return [];
    return same.filter(e => classStudentIds.has(String(e.student_id)));
}

function reportCenterGetWrongSetBySession(sessionId) {
    return new Set(reportCenterGetWrongIds(sessionId).map(v => String(v)));
}

function calculateReportAverage(list) {
    const sessions = (list || []).filter(isValidReportScore);
    if (!sessions.length) return null;
    const scale = sessions.some(row => row.scoring_status === 'complete') ? 100 : 1;
    return Math.round(scale * sessions.reduce((sum, row) => sum + reportCenterOfficialExamScore(row), 0) / sessions.length) / scale;
}

function calculateReportRank(session, list) {
    const score = reportCenterOfficialExamScore(session);
    if (!Number.isFinite(score)) return null;
    const scores = (list || []).map(reportCenterOfficialExamScore).filter(Number.isFinite);
    return scores.length ? scores.filter(v => v > score).length + 1 : null;
}

function buildReportCohortSummary(session, fallbackSessions = []) {
    const serverSummary = (state.db.report_exam_cohort_stats || [])
        .find(row => String(row.session_id) === String(session?.id));
    if (serverSummary) {
        return {
            cohortScope: serverSummary.cohortScope || 'grade_archive_exam',
            gradeExamAverage: reportCenterNullableNumber(serverSummary.gradeExamAverage),
            gradeExamRank: isValidReportScore(session) ? reportCenterNullableNumber(serverSummary.gradeExamRank) : null,
            gradeExamCount: Number(serverSummary.gradeExamCount ?? serverSummary.totalSubmitted ?? 0),
            provisionalCount: Number(serverSummary.provisionalCount || 0),
            questionStats: Array.isArray(serverSummary.questionStats) ? serverSummary.questionStats : []
        };
    }
    return {
        cohortScope: reportCenterGetExamIdentity(session)?.scope || 'class_fallback',
        gradeExamAverage: calculateReportAverage(fallbackSessions),
        gradeExamRank: calculateReportRank(session, fallbackSessions),
        gradeExamCount: (fallbackSessions || []).length,
        questionStats: []
    };
}

function reportCenterGetCohortStatForSession(sessionId) {
    const row = (Array.isArray(state?.db?.report_exam_cohort_stats) ? state.db.report_exam_cohort_stats : [])
        .find(item => String(item.session_id ?? item.sessionId) === String(sessionId));
    if (!row) return null;
    const questionStats = Array.isArray(row.questionStats)
        ? row.questionStats
        : Array.isArray(row.question_stats)
        ? row.question_stats
        : [];
    return {
        source: 'cohort',
        cohortScope: row.cohortScope || row.cohort_scope || 'grade_archive_exam',
        gradeExamAverage: reportCenterNullableNumber(row.gradeExamAverage ?? row.grade_exam_average),
        gradeExamCount: Number(row.gradeExamCount ?? row.grade_exam_count ?? row.totalSubmitted ?? row.total_submitted ?? 0),
        questionStats
    };
}

function reportCenterGetGroupCohortSummary(group) {
    const sessions = Array.isArray(group?.sessions) ? group.sessions : [];
    const stats = sessions
        .map(session => reportCenterGetCohortStatForSession(session.id))
        .filter(Boolean);
    if (!stats.length) return { source: 'local' };
    const averageValues = stats.map(row => row.gradeExamAverage).filter(Number.isFinite);
    const countValues = stats.map(row => Number(row.gradeExamCount)).filter(value => Number.isFinite(value) && value > 0);
    const byQuestion = new Map();
    stats.forEach(row => {
        (row.questionStats || []).forEach(item => {
            const qNo = String(item.questionNo ?? item.question_no ?? item.no ?? '').trim();
            if (!qNo || byQuestion.has(qNo)) return;
            const takers = Number(item.takers ?? item.total ?? row.gradeExamCount ?? 0);
            const correctRate = reportCenterNullableNumber(item.correctRate ?? item.correct_rate);
            const wrongCount = Number(item.wrongCount ?? item.wrong_count);
            byQuestion.set(qNo, {
                questionNo: qNo,
                takers: Number.isFinite(takers) ? takers : Number(row.gradeExamCount || 0),
                wrongCount: Number.isFinite(wrongCount) ? wrongCount : null,
                partialCount: Number(item.partialCount ?? item.partial_count ?? 0),
                earnedRate: reportCenterNullableNumber(item.earnedRate ?? item.earned_rate),
                correctRate
            });
        });
    });
    return {
        source: 'cohort',
        label: '학원 전체',
        gradeExamAverage: averageValues.length ? Math.round(averageValues.reduce((sum, value) => sum + value, 0) / averageValues.length) : null,
        gradeExamCount: countValues.length ? Math.max(...countValues) : 0,
        questionStats: Array.from(byQuestion.values()).sort((a, b) => reportCenterQuestionNoCompare(a.questionNo, b.questionNo))
    };
}

function reportCenterGetQuestionDifficultyLabel(correctRate) {
    if (!Number.isFinite(correctRate)) return '자료 부족';
    if (correctRate >= 85) return '쉬움';
    if (correctRate >= 65) return '보통';
    if (correctRate >= 45) return '어려움';
    return '매우 어려움';
}

function reportCenterGetWrongMeaning(correctRate, isStudentWrong) {
    if (!isStudentWrong) return '정답 처리';
    if (!Number.isFinite(correctRate)) return '비교 자료 부족';
    if (correctRate >= 85) return '개인 실수 가능성 큼';
    if (correctRate >= 65) return '주의 필요한 실수';
    if (correctRate >= 45) return '난도 있는 문항 오답';
    return '대부분 어려워한 문항';
}

function reportCenterBuildQuestionStats(session) {
    if (!session) {
        return { totalSessions: 0, classSessions: 0, rows: [], wrongRows: [], bucket: {}, overallAvg: null, classAvg: null };
    }

    const classInfo = reportCenterGetStudentClass(session.student_id);
    const allSessions = reportCenterGetSameExamSessions(session);
    const classSessions = reportCenterGetClassExamSessions(session, classInfo.classId);
    const cohortSummary = buildReportCohortSummary(session, allSessions);
    const serverQuestionStats = new Map((cohortSummary.questionStats || [])
        .map(row => [String(row.questionNo), row]));
    const studentWrongSet = reportCenterGetWrongSetBySession(session.id);
    const qCount = Number(session.question_count || 0);
    const maxQuestionNo = qCount || Math.max(
        0,
        ...reportCenterGetWrongIds(session.id).map(v => Number(v) || 0),
        ...(cohortSummary.questionStats || []).map(row => Number(row.questionNo) || 0),
        ...(state.db.wrong_answers || [])
            .filter(w => allSessions.some(e => String(e.id) === String(w.session_id)))
            .map(w => Number(w.question_id) || 0)
    );

    const questionSessions = buildGradeArchiveExamCohort(session, row => isValidReportScore(row) || row.scoring_status === 'provisional');
    const localRates = reportCenterBuildLocalQuestionRates(questionSessions);
    const classRates = reportCenterBuildLocalQuestionRates(reportCenterGetClassExamSessions(session, classInfo.classId, questionSessions));
    const sessionArchive = session.archive_file || session.archiveFile || '';
    const isMixed = /^MIXED:/i.test(String(sessionArchive));

    const rows = [];
    for (let i = 1; i <= maxQuestionNo; i++) {
        const q = String(i);
        const serverQuestion = serverQuestionStats.get(q);
        const localQuestion = localRates.get(q);
        const classQuestion = classRates.get(q);
        const wrongCount = serverQuestion ? Number(serverQuestion.wrongCount ?? serverQuestion.wrong_count ?? 0) : localQuestion?.wrongCount ?? 0;
        const classWrongCount = classQuestion?.wrongCount ?? 0;
        const correctRate = serverQuestion ? reportCenterNullableNumber(serverQuestion.correctRate ?? serverQuestion.correct_rate) : localQuestion?.correctRate ?? null;
        const classCorrectRate = classQuestion?.correctRate ?? null;
        const bp = reportCenterFindBlueprint(session, i);
        const source = isMixed ? reportCenterGetBlueprintSource(session, i) : null;
        const archiveFile = source?.sourceArchiveFile || sessionArchive;
        const archiveQuestion = reportCenterGetCachedArchiveQuestion(archiveFile, source?.sourceQuestionNo || i);
        const typeFields = reportCenterQuestionTypeFields(archiveQuestion, { ...bp, sourceArchiveFile: archiveFile });
        const isStudentWrong = studentWrongSet.has(q);
        rows.push({
            ...typeFields,
            questionNo: i,
            isStudentWrong,
            wrongCount,
            correctRate,
            classWrongCount,
            classCorrectRate,
            gradedCount: Number(serverQuestion?.takers ?? serverQuestion?.graded_count ?? localQuestion?.takers ?? 0),
            partialCount: Number(serverQuestion?.partialCount ?? serverQuestion?.partial_count ?? localQuestion?.partialCount ?? 0),
            earnedRate: serverQuestion ? reportCenterNullableNumber(serverQuestion.earnedRate ?? serverQuestion.earned_rate) : localQuestion?.earnedRate ?? null,
            classEarnedRate: classQuestion?.earnedRate ?? null,
            difficulty: reportCenterGetQuestionDifficultyLabel(correctRate),
            meaning: reportCenterGetWrongMeaning(correctRate, isStudentWrong),
            unitKey: bp?.standard_unit_key || '',
            unit: typeFields.unit || bp?.standard_unit || '',
            course: bp?.standard_course || '',
            cluster: bp?.concept_cluster_key || ''
        });
    }

    const bucket = rows.reduce((acc, row) => {
        acc[row.difficulty] = (acc[row.difficulty] || 0) + 1;
        return acc;
    }, {});

    return {
        totalSessions: cohortSummary.gradeExamCount || allSessions.length,
        classSessions: classSessions.length,
        rows,
        wrongRows: rows.filter(r => r.isStudentWrong),
        bucket,
        overallAvg: cohortSummary.gradeExamAverage,
        classAvg: calculateReportAverage(classSessions),
        gradeExamAverage: cohortSummary.gradeExamAverage,
        gradeExamRank: cohortSummary.gradeExamRank,
        gradeExamCount: cohortSummary.gradeExamCount || allSessions.length,
        cohortScope: cohortSummary.cohortScope,
        className: classInfo.className
    };
}


// ─────────────────────────────────────────
// [Report Center v3] 아카이브 문항 원문 연결
// ─────────────────────────────────────────

const REPORT_CENTER_ARCHIVE_BASE_URL = 'https://icefoxtail.github.io/AP------/archive/';
// Exam image base URL setting (archive/archive-asset-base.js). Default = unchanged same-origin URL.
function reportCenterExternalizeExamImage(url) {
    return typeof window.resolveExamImageUrl === 'function' ? window.resolveExamImageUrl(url) : url;
}
const REPORT_CENTER_ARCHIVE_INDEX_URL = 'https://icefoxtail.github.io/AP------/archive/index';

function reportCenterArchiveRender() {
    if (typeof window !== 'undefined' && window.ApArchiveRender) return window.ApArchiveRender;
    return {
        ARCHIVE_BASE_URL: REPORT_CENTER_ARCHIVE_BASE_URL,
        normalizeArchiveFile(file) {
            const raw = String(file || '').trim();
            if (!raw) return '';
            if (/^https?:\/\//i.test(raw)) return raw;
            let path = raw.replace(/^archive\//i, '').replace(/^\.\//, '').replace(/^\//, '');
            if (!path.endsWith('.js')) path += '.js';
            if (!/^(exams|assets|data)\//i.test(path)) path = `exams/${path}`;
            return path;
        },
        resolveArchiveAssetUrl(src, archiveFile) {
            const raw = String(src || '').trim();
            if (!raw) return '';
            if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
            let path = raw.replace(/^\.\//, '').replace(/^\//, '').replace(/^archive\//i, '');
            if (!/^assets\//i.test(path) && archiveFile) {
                const dir = this.normalizeArchiveFile(archiveFile).split('/').slice(0, -1).join('/');
                path = (dir ? `${dir}/` : '') + path;
            }
            return reportCenterExternalizeExamImage(REPORT_CENTER_ARCHIVE_BASE_URL + path.split('/').map(part => encodeURIComponent(part)).join('/'));
        },
        rewriteImgSrcInHtml(html, archiveFile) {
            return String(html || '').replace(/(<img\b[^>]*?\bsrc\s*=\s*)(["'])([\s\S]*?)\2/gi, (match, pre, quote, src) => {
                const resolved = this.resolveArchiveAssetUrl(src, archiveFile);
                const rewritten = `${pre}${quote}${resolved || src}${quote}`;
                const eager = /\sloading\s*=/i.test(rewritten) ? rewritten : rewritten.replace(/<img\b/i, '<img loading="eager"');
                return /\sdecoding\s*=/i.test(eager) ? eager : eager.replace(/<img\b/i, '<img decoding="async"');
            });
        },
        getQuestionImageRaw(q) {
            return q?.image || q?.imageUrl || q?.img || q?.imageTag || q?.imagePath || q?.image_path || q?.figure || '';
        },
        wrapLatex(text) {
            return reportCenterArchiveTextToHtml(text);
        }
    };
}

function reportCenterResolveArchiveAssetUrl(src, archiveFile) {
    return reportCenterArchiveRender().resolveArchiveAssetUrl(src, archiveFile);
}

function reportCenterRewriteImgSrcInHtml(html, archiveFile) {
    return reportCenterArchiveRender().rewriteImgSrcInHtml(html, archiveFile);
}

function reportCenterWrapLatexRichHtml(html) {
    const renderer = reportCenterArchiveRender();
    if (renderer && typeof renderer.wrapLatex === 'function' && renderer.wrapLatex !== reportCenterWrapLatexRichHtml) {
        return renderer.wrapLatex(html);
    }
    return reportCenterArchiveTextToHtml(html);
}

function reportCenterGetQuestionImageRaw(question) {
    return reportCenterArchiveRender().getQuestionImageRaw(question);
}

function reportCenterArchiveCache() {
    window.AP_REPORT_ARCHIVE_CACHE = window.AP_REPORT_ARCHIVE_CACHE || {};
    return window.AP_REPORT_ARCHIVE_CACHE;
}

function reportCenterArchiveBankCache() {
    window.AP_REPORT_ARCHIVE_BANK_CACHE = window.AP_REPORT_ARCHIVE_BANK_CACHE || {};
    return window.AP_REPORT_ARCHIVE_BANK_CACHE;
}

// All assessment surfaces use the same registered question-type labels. Load lazily
// with the exam source, and share the lookup with the archive consultation centre.
let reportCenterQuestionTypeLabels = null;
let reportCenterQuestionTypeLabelsRequest = null;
let reportCenterQuestionTypeLabelsComplete = false;

function reportCenterLoadQuestionTypeLabels() {
    if (reportCenterQuestionTypeLabels && reportCenterQuestionTypeLabelsComplete) return Promise.resolve(reportCenterQuestionTypeLabels);
    if (reportCenterQuestionTypeLabelsRequest) return reportCenterQuestionTypeLabelsRequest;
    const data = globalThis.DiagnosticReportData;
    if (!data?.createTypeLabelOf || typeof fetch !== 'function') return Promise.resolve(null);
    const base = new URL('../archive/', document.baseURI).href;
    const fetchJson = async url => {
        const response = await (window.APArchiveData?.fetch || fetch)(url, { cache: 'no-cache' });
        if (!response.ok) throw new Error('유형 사전 조회 실패');
        return response.json();
    };
    reportCenterQuestionTypeLabelsRequest = Promise.resolve().then(async () => {
        const keys = globalThis.Archive2KeyResolver;
        if (keys?.load && data.createLabelOfFromResolver) {
            try {
                const loaded = await keys.load({ base, fetchJson, force: Boolean(reportCenterQuestionTypeLabels) });
                if (loaded.failedSources?.length) throw new Error('일부 유형 사전 조회 실패');
                reportCenterQuestionTypeLabels = data.createLabelOfFromResolver(loaded.resolver);
                reportCenterQuestionTypeLabelsComplete = true;
                return reportCenterQuestionTypeLabels;
            } catch {
                // A temporary extension lookup failure must not hide the usable canonical types.
                // Keep the result retryable so a later call can restore the complete lookup.
            }
        }
        const taxonomy = await fetchJson(base + 'data/meta-foundation/compiled/taxonomy_registry.json');
        if (!Array.isArray(taxonomy?.problemTypes) || !Array.isArray(taxonomy?.templates)) {
            throw new Error('유형 사전 형식 확인 실패');
        }
        reportCenterQuestionTypeLabels = data.createTypeLabelOf(taxonomy);
        reportCenterQuestionTypeLabelsComplete = !keys?.load;
        return reportCenterQuestionTypeLabels;
    }).catch(() => null).finally(() => {
        if (!reportCenterQuestionTypeLabelsComplete) reportCenterQuestionTypeLabelsRequest = null;
    });
    return reportCenterQuestionTypeLabelsRequest;
}

function reportCenterQuestionTypeMetadata(question = {}, fallback = {}) {
    const sources = row => {
        const rows = row && typeof row === 'object' ? [row] : [];
        const seen = new Set(rows);
        for (let index = 0; index < rows.length; index++) {
            for (const key of ['metadata', 'meta', 'archiveMetadata', 'canonicalMeta', 'authoringMeta', 'facets', 'metadata_json']) {
                let item = rows[index][key];
                if (key === 'metadata_json' && typeof item === 'string') {
                    try { item = JSON.parse(item); } catch { item = null; }
                }
                if (item && typeof item === 'object' && !Array.isArray(item) && !seen.has(item)) {
                    seen.add(item);
                    rows.push(item);
                }
            }
        }
        return rows;
    };
    const first = (rows, keys) => {
        for (const row of rows) for (const key of keys) {
            if (typeof row[key] === 'string' && row[key].trim()) return row[key].trim();
        }
        return '';
    };
    const primary = sources(question), secondary = sources(fallback);
    const ptKeys = ['problemTypeKey', 'problem_type_key', 'typeKey', 'type_key', 'pt'];
    const tplKeys = ['templateKey', 'template_key', 'tpl'];
    const pt = first(primary, ptKeys), fallbackPt = first(secondary, ptKeys);
    const tpl = first(primary, tplKeys), fallbackTpl = first(secondary, tplKeys);
    const compatible = (!pt || !fallbackPt || pt === fallbackPt) && (!tpl || !fallbackTpl || tpl === fallbackTpl);
    // Normalize aliases within each source before filling gaps from a blueprint or
    // saved result. A fallback camelCase key must never override a source snake_case key.
    const source = {
        problemTypeKey: pt || (compatible ? fallbackPt : ''),
        templateKey: tpl || (compatible ? fallbackTpl : ''),
        tags: primary.find(row => Array.isArray(row.tags))?.tags ||
            (compatible ? secondary.find(row => Array.isArray(row.tags))?.tags : []) || [],
        primaryMethod: first(primary, ['primaryMethod', 'primary_method', 'method']) ||
            (compatible ? first(secondary, ['primaryMethod', 'primary_method', 'method']) : '')
    };
    const aliases = {
        type: ['typeLabel', 'type', 'problemTypeLabel', 'type_label'],
        subUnit: ['subUnit', 'sub_unit', 'subUnitLabel', 'category'],
        unit: ['unit', 'standardUnit', 'standard_unit', 'majorUnit', 'unitLabel'],
        standardCourse: ['standardCourse', 'standard_course'],
        questionType: ['questionType', 'question_type'],
        sourceFile: ['sourceFile', '_sourceFile', 'sourceArchiveFile', 'source_archive_file', '_archiveFile', 'archiveFile', 'archive_file', 'source_file', 'file'],
        sourceKind: ['sourceKind'], generatedUid: ['generatedUid'], questionUid: ['questionUid', 'uid']
    };
    for (const [field, keys] of Object.entries(aliases)) {
        const provenance = ['sourceFile', 'sourceKind', 'questionUid', 'generatedUid'].includes(field);
        source[field] = first(primary, keys) || (compatible || provenance ? first(secondary, keys) : '');
    }
    return source;
}

function reportCenterQuestionTypeLabel(question, fallback) {
    const source = reportCenterQuestionTypeMetadata(question, fallback);
    const data = globalThis.DiagnosticReportData;
    return data?.getQuestionTypeLabel
        ? data.getQuestionTypeLabel(source, reportCenterQuestionTypeLabels)
        : '유형 미분류';
}

function reportCenterQuestionTypeFields(question, fallback) {
    const source = reportCenterQuestionTypeMetadata(question, fallback);
    const fields = {};
    for (const key of ['problemTypeKey', 'templateKey', 'tags', 'primaryMethod', 'subUnit', 'unit',
        'standardCourse', 'sourceFile', 'sourceKind', 'generatedUid', 'questionUid']) {
        if (source[key] != null) fields[key] = source[key];
    }
    return { ...fields, type: reportCenterQuestionTypeLabel(source),
        questionType: source.questionType || source.question_type || '' };
}

function reportCenterGetCachedArchiveDetails(sessionId) {
    return reportCenterArchiveCache()[String(sessionId || '')] || null;
}

function reportCenterSetCachedArchiveDetails(sessionId, payload) {
    if (!sessionId) return payload;
    reportCenterArchiveCache()[String(sessionId)] = payload;
    return payload;
}

function reportCenterEncodeArchivePath(path) {
    return String(path || '')
        .split('/')
        .filter(Boolean)
        .map(part => encodeURIComponent(part))
        .join('/');
}

// 문항 이미지는 시험 js 파일과 같은 디렉터리 기준의 상대경로(예: "images/xxx.png").
// archiveInfo.url(전체 js URL)의 디렉터리에 상대경로를 이어붙여 절대 URL로 만든다.
function reportCenterResolveArchiveImageUrl(archiveInfo, image) {
    const src = String(image || '').trim();
    if (!src) return '';
    if (/^https?:\/\//i.test(src) || /^data:/i.test(src)) return src;
    const rel = src.replace(/^\.\//, '').replace(/^\//, '').replace(/^archive\//i, '');
    // 실제 데이터는 image를 아카이브 루트 기준으로 저장한다(예: "assets/images/<학교>/q16.png").
    // assets/·data/·exams/ 로 시작하면 아카이브 루트 기준, 그 외(bare "images/…")만 시험 js 디렉터리 기준.
    if (/^(assets|data|exams)\//i.test(rel)) {
        return reportCenterExternalizeExamImage(REPORT_CENTER_ARCHIVE_BASE_URL + reportCenterEncodeArchivePath(rel));
    }
    const baseUrl = String(archiveInfo?.url || '').trim();
    if (!baseUrl) return '';
    const dir = baseUrl.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
    return dir + reportCenterEncodeArchivePath(rel);
}

function reportCenterNormalizeArchiveFile(raw) {
    const original = String(raw || '').trim();
    if (!original) {
        return { ok: false, type: 'none', original, path: '', url: '', message: '연결된 아카이브 파일이 없습니다.' };
    }

    if (/^MIXED:/i.test(original)) {
        return {
            ok: false,
            type: 'mixed',
            original,
            path: '',
            url: '',
            message: '믹서 출제물은 원본 문항 매핑 정보가 있어야 문항 원문을 직접 확인할 수 있습니다.'
        };
    }

    if (/^https?:\/\//i.test(original)) {
        return { ok: true, type: 'url', original, path: original, url: original, message: '' };
    }

    let path = original
        .replace(/^\.\//, '')
        .replace(/^\//, '')
        .replace(/^archive\//, '');

    if (!path.endsWith('.js')) path += '.js';
    if (!path.startsWith('exams/') && !path.startsWith('assets/') && !path.startsWith('data/')) {
        path = `exams/${path}`;
    }

    return {
        ok: true,
        type: 'archive',
        original,
        path,
        url: REPORT_CENTER_ARCHIVE_BASE_URL + reportCenterEncodeArchivePath(path),
        message: ''
    };
}

function reportCenterNormalizeExamAnalysisArchiveKey(raw) {
    const info = reportCenterNormalizeArchiveFile(raw || '');
    if (info.ok && info.path) return info.path;
    return String(info.original || raw || '').trim();
}

function reportCenterArchiveKeyCandidates(raw) {
    const key = reportCenterNormalizeExamAnalysisArchiveKey(raw);
    const candidates = new Set([key, String(raw || '').trim()]);
    if (key.startsWith('exams/')) candidates.add(key.replace(/^exams\//, ''));
    const info = reportCenterNormalizeArchiveFile(raw || '');
    if (info.path) candidates.add(info.path);
    if (info.original) candidates.add(info.original);
    return Array.from(candidates).filter(Boolean);
}

function reportCenterExamAnalysisUpdatedBy() {
    return state?.auth?.id || state?.auth?.name || 'local';
}

function reportCenterGetExamReviews(archiveFile) {
    const candidates = new Set(reportCenterArchiveKeyCandidates(archiveFile));
    const reviews = Array.isArray(state?.db?.exam_question_reviews) ? state.db.exam_question_reviews : [];
    const metas = Array.isArray(state?.db?.exam_analysis_meta) ? state.db.exam_analysis_meta : [];
    const meta = metas.find(row => candidates.has(String(row?.archive_file || '').trim())) || null;
    const byQuestion = new Map();
    reviews.forEach(row => {
        if (!candidates.has(String(row?.archive_file || '').trim())) return;
        const questionNo = String(row?.question_no ?? row?.questionNo ?? '').trim();
        if (!questionNo) return;
        byQuestion.set(questionNo, row);
    });
    return { meta, byQuestion };
}

function reportCenterUpsertExamReview(archiveFile, questionNo, patch = {}) {
    if (!state.db) state.db = {};
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    const qNo = String(questionNo ?? '').trim();
    if (!archiveKey || !qNo) return null;
    const rows = Array.isArray(state.db.exam_question_reviews) ? state.db.exam_question_reviews : [];
    const now = new Date().toISOString();
    const next = {
        archive_file: archiveKey,
        question_no: qNo,
        ...(rows.find(row => String(row?.archive_file || '') === archiveKey && String(row?.question_no ?? row?.questionNo ?? '') === qNo) || {}),
        ...(patch && typeof patch === 'object' ? patch : {}),
        archive_file: archiveKey,
        question_no: qNo,
        updated_at: now,
        updated_by: patch?.updated_by || reportCenterExamAnalysisUpdatedBy()
    };
    const idx = rows.findIndex(row => String(row?.archive_file || '') === archiveKey && String(row?.question_no ?? row?.questionNo ?? '') === qNo);
    state.db.exam_question_reviews = idx >= 0
        ? rows.map((row, index) => index === idx ? next : row)
        : [...rows, next];
    return next;
}

function reportCenterUpsertExamMeta(archiveFile, patch = {}) {
    if (!state.db) state.db = {};
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    if (!archiveKey) return null;
    const rows = Array.isArray(state.db.exam_analysis_meta) ? state.db.exam_analysis_meta : [];
    const now = new Date().toISOString();
    const next = {
        archive_file: archiveKey,
        ...(rows.find(row => String(row?.archive_file || '') === archiveKey) || {}),
        ...(patch && typeof patch === 'object' ? patch : {}),
        archive_file: archiveKey,
        updated_at: now,
        updated_by: patch?.updated_by || reportCenterExamAnalysisUpdatedBy()
    };
    const idx = rows.findIndex(row => String(row?.archive_file || '') === archiveKey);
    state.db.exam_analysis_meta = idx >= 0
        ? rows.map((row, index) => index === idx ? next : row)
        : [...rows, next];
    return next;
}

function reportCenterBuildExamAnalysisFallbackOverview(archiveFile, rows = []) {
    const count = rows.length;
    const rates = rows.map(row => row.correctRate).filter(Number.isFinite);
    const avg = rates.length ? Math.round(rates.reduce((sum, rate) => sum + rate, 0) / rates.length) : null;
    const hardCount = rates.filter(rate => rate < 60).length;
    const unitNames = Array.from(new Set(rows.map(row => row.unit).filter(Boolean))).slice(0, 4);
    if (!count) return '분석할 문항 정보가 아직 없습니다.';
    const unitText = unitNames.length ? ` 주요 단원은 ${unitNames.join(', ')}입니다.` : '';
    const rateText = avg === null ? '정답률 비교 자료는 아직 충분하지 않습니다.' : `평균 정답률은 ${avg}%입니다.`;
    const hardText = hardCount ? ` 다시 확인할 문항은 ${hardCount}개입니다.` : ' 전반적으로 안정적으로 해결된 문항 구성입니다.';
    return `${count}개 문항 기준으로 정리했습니다. ${rateText}${hardText}${unitText}`;
}

function reportCenterGetExamAnalysisBlueprints(archiveFile) {
    const candidates = new Set(reportCenterArchiveKeyCandidates(archiveFile));
    return (Array.isArray(state?.db?.exam_blueprints) ? state.db.exam_blueprints : [])
        .filter(row => candidates.has(String(row?.archive_file || '').trim()) || candidates.has(reportCenterNormalizeExamAnalysisArchiveKey(row?.archive_file || '')))
        .sort((a, b) => Number(a.question_no || a.questionNo || 0) - Number(b.question_no || b.questionNo || 0));
}

function reportCenterBuildExamAnalysisArticle(archiveFile, opts = {}) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    const candidates = new Set(reportCenterArchiveKeyCandidates(archiveFile));
    const blueprints = reportCenterGetExamAnalysisBlueprints(archiveFile);
    const isMixed = reportCenterNormalizeArchiveFile(archiveFile).type === 'mixed';
    const sessions = (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .filter(session => candidates.has(String(session?.archive_file || '').trim()) || candidates.has(reportCenterNormalizeExamAnalysisArchiveKey(session?.archive_file || '')));
    const questionNos = blueprints.map(bp => String(bp.question_no ?? bp.questionNo ?? '').trim());
    const rates = reportCenterBuildLocalQuestionRates(sessions, new Set(questionNos.filter(Boolean)));
    const store = reportCenterGetExamReviews(archiveFile);
    const total = sessions.length;
    const rows = blueprints.map((bp, index) => {
        const qNo = questionNos[index];
        const correctRate = rates.get(qNo)?.correctRate ?? null;
        const saved = store.byQuestion.get(qNo) || null;
        const sourceFile = isMixed ? bp.source_archive_file || '' : archiveKey;
        const sourceNo = isMixed ? bp.source_question_no : qNo;
        const archiveQuestion = reportCenterGetCachedArchiveQuestion(sourceFile, sourceNo);
        return {
            ...reportCenterQuestionTypeFields(archiveQuestion, { ...bp, sourceArchiveFile: sourceFile }),
            questionNo: qNo,
            unit: bp.standard_unit || bp.unit || bp.unit_name || bp.standardUnit || '',
            level: bp.level || bp.difficulty || '',
            correctRate,
            classCorrectRate: correctRate,
            contentText: bp.content_text || bp.content || '',
            choices: Array.isArray(bp.choices) ? bp.choices : [],
            answer: saved?.answer || bp.answer || '',
            solutionText: bp.solution_text || bp.solution || '',
            reviewText: saved?.review_text || saved?.reviewText || ''
        };
    });
    const overviewText = store.meta?.overview_text || reportCenterBuildExamAnalysisFallbackOverview(archiveKey, rows);
    const unitCounts = new Map();
    rows.forEach(row => {
        const unit = row.unit || '단원 미지정';
        unitCounts.set(unit, (unitCounts.get(unit) || 0) + 1);
    });
    const unitItems = Array.from(unitCounts.entries())
        .map(([unit, count]) => `<li>${reportCenterEscape(unit)} <b>${count}</b></li>`)
        .join('');
    const cards = rows.map(row => reportCenterBuildQuestionReviewCard(row, {
        anonymized: true,
        showAnswer: opts.showAnswer !== false,
        showContent: opts.showContent !== false,
        showSolution: opts.showSolution !== false
    })).join('');
    return `
        <article class="aprc-exam-article" data-archive-file="${reportCenterAttr(archiveKey)}">
            <header class="aprc-exam-article-head">
                <h1>${reportCenterEscape(opts.title || '시험지 분석')}</h1>
                <p>${reportCenterArchiveTextToHtml(overviewText)}</p>
            </header>
            <section class="aprc-exam-article-stats">
                <div>문항 <b>${rows.length}</b></div>
                <div>응시 기록 <b>${total}</b></div>
            </section>
            ${unitItems ? `<section class="aprc-exam-article-units"><h2>단원 분포</h2><ul>${unitItems}</ul></section>` : ''}
            <section class="aprc-exam-article-questions">
                <h2>문항별 리뷰</h2>
                <div class="aprc-qreview-list">${cards}</div>
            </section>
        </article>
    `;
}

async function reportCenterCopyExamAnalysisArticle(archiveFile) {
    const archiveInfo = reportCenterNormalizeArchiveFile(archiveFile);
    const files = [...new Set(archiveInfo.type === 'mixed'
        ? reportCenterGetExamAnalysisBlueprints(archiveFile).map(row => row.source_archive_file).filter(Boolean)
        : [archiveFile])];
    await reportCenterLoadQuestionTypeLabels();
    await Promise.allSettled(files.map(file => reportCenterFetchArchiveBankByFile(file, { retry: true })));
    const html = reportCenterBuildExamAnalysisArticle(archiveFile);
    await reportCenterCopyToClipboard(html, '시험지 분석 HTML을 복사했습니다.');
    return html;
}

function reportCenterStripHtml(value) {
    const html = String(value || '');
    if (!html) return '';
    try {
        const div = document.createElement('div');
        div.innerHTML = html;
        return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
    } catch (e) {
        return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    }
}

function reportCenterLimitText(value, limit = 220) {
    const text = reportCenterStripHtml(value);
    if (!text) return '';
    return text.length > limit ? `${text.slice(0, limit).trim()}...` : text;
}

function reportCenterTrimText(value, limit = 120) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    if (!text) return '';
    return text.length > limit ? `${text.slice(0, limit).trim()}...` : text;
}

function reportCenterClampText(value, limit = 220) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    if (!text) return '';
    const max = Number(limit);
    if (!Number.isFinite(max) || max <= 0) return text;
    return text.length > max ? `${text.slice(0, Math.max(1, max - 1)).trim()}…` : text;
}

function reportCenterEnsureParentOpening(value) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    if (!text) return '';
    if (/^어머님[,，]?\s*안녕하세요[.!?。！？]?/.test(text)) return text;
    if (/^안녕하세요[,.]?\s*/.test(text)) return text.replace(/^안녕하세요[,.]?\s*/, '어머님, 안녕하세요. ');
    return `어머님, 안녕하세요. ${text}`;
}

function reportCenterExtractQuestionBankFromText(jsText) {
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

    try {
        const fn = new Function('window', 'document', `${jsText}\n;return window.questionBank || window.__questionBank || (typeof questionBank !== 'undefined' ? questionBank : null) || window.examData || null;`);
        return fn(sandboxWindow, sandboxDocument);
    } catch (e) {
        console.warn('[reportCenterExtractQuestionBankFromText] failed:', e);
        return null;
    }
}

function reportCenterNormalizeQuestionBank(bank) {
    if (Array.isArray(bank)) return bank;
    if (!bank || typeof bank !== 'object') return [];
    if (Array.isArray(bank.questions)) return bank.questions;
    if (Array.isArray(bank.problems)) return bank.problems;
    if (Array.isArray(bank.items)) return bank.items;
    if (Array.isArray(bank.data)) return bank.data;
    return Object.values(bank).filter(v => v && typeof v === 'object');
}

function reportCenterGetQuestionNoValue(question, fallbackIndex) {
    const candidates = [
        question?.questionNo,
        question?.question_no,
        question?.no,
        question?.number,
        question?.qno,
        question?.qid,
        question?.id
    ];
    for (const value of candidates) {
        const match = String(value ?? '').match(/\d+/);
        if (match) return Number(match[0]);
    }
    return fallbackIndex + 1;
}

function reportCenterFindQuestionInBank(bank, questionNo) {
    const list = reportCenterNormalizeQuestionBank(bank);
    const qNo = Number(questionNo);
    if (!qNo || !list.length) return null;

    const direct = list.find((q, idx) => reportCenterGetQuestionNoValue(q, idx) === qNo);
    if (direct) return direct;

    return list[qNo - 1] || null;
}

function reportCenterNormalizeQuestionDetail(question, questionNo, statRow = null) {
    const archiveFile = statRow?._archiveFile || statRow?.archiveFile || statRow?.sourceArchiveFile || statRow?.archive_file || '';
    if (!question) {
        return {
            ...reportCenterQuestionTypeFields(null, statRow),
            questionNo,
            found: false,
            content: '',
            contentRich: '',
            contentText: '',
            choices: [],
            answer: '',
            solution: '',
            solutionText: '',
            image: '',
            imageSize: null,
            level: statRow?.difficulty || '',
            unit: statRow?.unit || '',
            unitKey: statRow?.unitKey || '',
            cluster: statRow?.cluster || '',
            correctRate: statRow?.correctRate ?? null,
            earnedRate: statRow?.earnedRate ?? null,
            classCorrectRate: statRow?.classCorrectRate ?? null,
            meaning: statRow?.meaning || '문항 원문 확인 불가',
            _archiveFile: archiveFile
        };
    }

    const choices = Array.isArray(question.choices)
        ? question.choices
        : Array.isArray(question.options)
            ? question.options
            : [];
    const contentRich = question.content || question.question || question.text || question.prompt || '';
    const solutionRich = question.solution || question.explanation || question.commentary || '';

    return {
        ...reportCenterQuestionTypeFields(question, { ...statRow, sourceArchiveFile: archiveFile }),
        questionNo,
        found: true,
        content: contentRich,
        contentRich,
        contentText: reportCenterLimitText(contentRich, 260),
        choices,
        answer: question.answer ?? question.correctAnswer ?? question.correct ?? question.ans ?? '',
        solution: solutionRich,
        solutionText: reportCenterLimitText(solutionRich, 260),
        image: reportCenterGetQuestionImageRaw(question),
        imageSize: question.imageSize || null,
        level: question.level || question.difficulty || statRow?.difficulty || '',
        unit: question.standardUnit || question.standard_unit || question.unit || statRow?.unit || '',
        unitKey: question.standardUnitKey || question.standard_unit_key || statRow?.unitKey || '',
        cluster: question.conceptClusterKey || question.concept_cluster_key || statRow?.cluster || '',
        correctRate: statRow?.correctRate ?? null,
        earnedRate: statRow?.earnedRate ?? null,
        classCorrectRate: statRow?.classCorrectRate ?? null,
        meaning: statRow?.meaning || '',
        _archiveFile: archiveFile
    };
}

async function reportCenterFetchArchiveBankByFile(rawArchiveFile, options = {}) {
    const archiveInfo = reportCenterNormalizeArchiveFile(rawArchiveFile || '');
    if (!archiveInfo.ok) {
        return {
            ok: false,
            archiveInfo,
            list: [],
            message: archiveInfo.message || '아카이브 파일을 확인할 수 없습니다.'
        };
    }

    await reportCenterLoadQuestionTypeLabels();
    const cacheKey = archiveInfo.url || archiveInfo.path || archiveInfo.original;
    const cached = reportCenterArchiveBankCache()[cacheKey];
    if (cached && (cached.ok || !options.retry)) return cached;

    try {
        const res = await (window.APArchiveData?.fetch || fetch)(archiveInfo.url, { cache: 'force-cache' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const jsText = await res.text();
        const bank = reportCenterExtractQuestionBankFromText(jsText);
        const list = reportCenterNormalizeQuestionBank(bank);
        if (!list.length) throw new Error('questionBank empty');

        const payload = {
            ok: true,
            archiveInfo,
            list,
            totalQuestions: list.length,
            message: '아카이브 문항 원문을 불러왔습니다.'
        };
        reportCenterArchiveBankCache()[cacheKey] = payload;
        return payload;
    } catch (e) {
        const message = String(e?.message || '');
        const isNotFound = message.includes('HTTP 404');
        if (isNotFound) {
            console.info('[reportCenterFetchArchiveBankByFile] archive file not found:', archiveInfo.original || archiveInfo.path || archiveInfo.url);
        } else {
            console.warn('[reportCenterFetchArchiveBankByFile] failed:', e);
        }
        const payload = {
            ok: false,
            archiveInfo,
            list: [],
            message: isNotFound ? '문항 원문 파일을 찾을 수 없습니다.' : '문항 원문 로드 중 오류가 발생했습니다.'
        };
        reportCenterArchiveBankCache()[cacheKey] = payload;
        return payload;
    }
}

async function reportCenterBuildMixedArchiveQuestionDetails(session, wrongRows, archiveInfo) {
    let mappedCount = 0;
    let loadedCount = 0;

    const details = await Promise.all((wrongRows || []).map(async row => {
        const source = reportCenterGetBlueprintSource(session, row.questionNo);
        if (!source) {
            return reportCenterNormalizeQuestionDetail(null, row.questionNo, row);
        }

        mappedCount += 1;
        const sourcePayload = await reportCenterFetchArchiveBankByFile(source.sourceArchiveFile);
        if (!sourcePayload.ok) {
            return reportCenterNormalizeQuestionDetail(null, row.questionNo, row);
        }

        const question = reportCenterFindQuestionInBank(sourcePayload.list, source.sourceQuestionNo);
        if (!question) {
            return reportCenterNormalizeQuestionDetail(null, row.questionNo, row);
        }

        loadedCount += 1;
        return reportCenterNormalizeQuestionDetail(question, row.questionNo, { ...row, _archiveFile: source.sourceArchiveFile });
    }));

    return {
        ok: loadedCount > 0,
        status: loadedCount > 0 ? 'mixed-loaded' : 'mixed',
        archiveInfo,
        message: loadedCount > 0
            ? '믹서 출제물 원본 문항을 매핑을 통해 불러왔습니다.'
            : archiveInfo.message,
        details,
        mappedCount,
        loadedCount
    };
}

async function reportCenterFetchArchiveQuestionDetails(session, options = {}) {
    if (!session) {
        return { ok: false, status: 'no-session', message: '평가 기록을 찾을 수 없습니다.', details: [] };
    }

    const cached = reportCenterGetCachedArchiveDetails(session.id);
    if (cached && !options.refresh) return cached;

    const archiveInfo = reportCenterNormalizeArchiveFile(session.archive_file || '');
    const stats = reportCenterBuildQuestionStats(session);
    const wrongRows = stats.wrongRows || [];

    if (archiveInfo.type === 'mixed') {
        const payload = await reportCenterBuildMixedArchiveQuestionDetails(session, wrongRows, archiveInfo);
        return reportCenterSetCachedArchiveDetails(session.id, payload);
    }

    if (!archiveInfo.ok) {
        return reportCenterSetCachedArchiveDetails(session.id, {
            ok: false,
            status: archiveInfo.type,
            archiveInfo,
            message: archiveInfo.message,
            details: wrongRows.map(row => reportCenterNormalizeQuestionDetail(null, row.questionNo, row))
        });
    }

    try {
        const sourcePayload = await reportCenterFetchArchiveBankByFile(session.archive_file || '');
        if (!sourcePayload.ok) throw new Error(sourcePayload.message || 'archive load failed');
        const list = sourcePayload.list;
        const details = wrongRows.map(row => {
            const q = reportCenterFindQuestionInBank(list, row.questionNo);
            return reportCenterNormalizeQuestionDetail(q, row.questionNo, { ...row, _archiveFile: sourcePayload.archiveInfo?.path || session.archive_file || '' });
        });

        return reportCenterSetCachedArchiveDetails(session.id, {
            ok: true,
            status: 'loaded',
            archiveInfo: sourcePayload.archiveInfo || archiveInfo,
            message: sourcePayload.message || '아카이브 문항 원문을 불러왔습니다.',
            totalQuestions: list.length,
            details
        });
    } catch (e) {
        const message = String(e?.message || '');
        const isNotFound = message.includes('HTTP 404');
        if (isNotFound) {
            console.info('[reportCenterFetchArchiveQuestionDetails] archive file not found; fallback to stats-only analysis.');
        } else {
            console.warn('[reportCenterFetchArchiveQuestionDetails] failed:', e);
        }
        return reportCenterSetCachedArchiveDetails(session.id, {
            ok: false,
            status: isNotFound ? 'not-found' : 'fetch-failed',
            archiveInfo,
            message: '문항 원문 확인 불가 — 오답 번호/단원/정답률 기준 분석으로 표시합니다.',
            details: wrongRows.map(row => reportCenterNormalizeQuestionDetail(null, row.questionNo, row))
        });
    }
}

function reportCenterBuildArchiveSummaryText(detailsPayload) {
    if (!detailsPayload || !Array.isArray(detailsPayload.details) || !detailsPayload.details.length) return '';
    const lines = detailsPayload.details.map(d => {
        const rate = Number.isFinite(d.correctRate) ? `전체 정답률 ${d.correctRate}%` : '전체 정답률 자료 부족';
        const unit = d.unit ? ` / ${d.unit}` : '';
        const level = d.level ? ` / 난이도 ${d.level}` : '';
        const content = d.contentText ? ` / 문항: ${d.contentText}` : ' / 문항 원문 확인 불가';
        const answer = d.answer !== '' && d.answer !== null && d.answer !== undefined ? ` / 정답: ${d.answer}` : '';
        return `- ${d.questionNo}번${unit}${level}: ${rate} · ${d.meaning || '-'}${answer}${content}`;
    });
    return `[아카이브 문항 원문 확인]\n${lines.join('\n')}`;
}

function reportCenterPreserveArchiveText(value) {
    if (typeof value === 'function') return '';
    if (value && typeof value === 'object') return '';

    let text = String(value || '');

    text = text
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<\/div>/gi, '\n')
        .replace(/<\/li>/gi, '\n')
        .replace(/<li[^>]*>/gi, '\n')
        .replace(/<[^>]*>/g, ' ');

    text = text
        .replace(/([.?!\]）\)])\s*(ㄱ\.)/g, '$1\n$2')
        .replace(/\s*(ㄱ\.|ㄴ\.|ㄷ\.|ㄹ\.|ㅁ\.|ㅂ\.|ㅅ\.|ㅇ\.)\s*/g, '\n$1 ')
        .replace(/\n{3,}/g, '\n\n')
        .replace(/[ \t]{2,}/g, ' ')
        .trim();

    return text;
}

function reportCenterArchiveTextToHtml(value) {
    const text = reportCenterPreserveArchiveText(value);
    if (!text || reportCenterLooksLikeCodeText(text)) return '';
    return reportCenterEscape(reportCenterNormalizeMathText(text)).replace(/\n/g, '<br>');
}

function reportCenterEnsureMathJax() {
    return new Promise(resolve => {
        if (window.MathJax?.typesetPromise) {
            resolve(window.MathJax);
            return;
        }

        if (document.getElementById('report-center-mathjax-script')) {
            let attempts = 0;
            const wait = () => {
                if (window.MathJax?.typesetPromise) resolve(window.MathJax);
                else if (attempts++ > 80) resolve(null);
                else setTimeout(wait, 80);
            };
            wait();
            return;
        }

        window.MathJax = window.MathJax || {
            tex: {
                inlineMath: [['$', '$'], ['\\(', '\\)']],
                displayMath: [['$$', '$$'], ['\\[', '\\]']]
            },
            svg: { fontCache: 'global' }
        };

        const script = document.createElement('script');
        script.id = 'report-center-mathjax-script';
        script.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-svg.js';
        script.async = true;
        script.onload = () => resolve(window.MathJax);
        script.onerror = () => resolve(null);
        document.head.appendChild(script);
    });
}

async function reportCenterTypesetMath(root) {
    const target = root || document.body;
    if (!target) return true;
    const mj = await reportCenterEnsureMathJax();
    if (!mj?.typesetPromise) return true;
    try {
        await mj.typesetPromise([target]);
    } catch (e) {
        console.warn('[reportCenterTypesetMath] MathJax failed:', e);
        if (typeof toast === 'function') toast('수식 렌더링 오류가 있어 인쇄를 중단했습니다. 문항 원문을 확인해 주세요.', 'warn');
        return false;
    }
    const mathErrors = target.querySelectorAll ? target.querySelectorAll('mjx-merror') : [];
    if (mathErrors && mathErrors.length) {
        console.warn('[reportCenterTypesetMath] MathJax merror found:', mathErrors.length);
        if (typeof toast === 'function') toast('수식 렌더링 오류가 있어 인쇄를 중단했습니다. 문항 원문을 확인해 주세요.', 'warn');
        return false;
    }
    return true;
}

async function reportCenterRenderMathInArchiveDetails() {
    const root = document.getElementById('report-center-archive-details');
    if (!root) return;
    await reportCenterTypesetMath(root);
}

function reportCenterRenderArchiveDetails(detailsPayload) {
    const root = document.getElementById('report-center-archive-details');
    if (!root) return;

    if (!detailsPayload) {
        root.innerHTML = '';
        return;
    }

    const archiveInfo = detailsPayload.archiveInfo || {};
    const detailRows = Array.isArray(detailsPayload.details) && detailsPayload.details.length
        ? detailsPayload.details.map(d => {
            const contentHtml = reportCenterArchiveTextToHtml(d.content);
            const answerHtml = reportCenterArchiveTextToHtml(d.answer);
            const answerRowHtml = answerHtml
                ? `<div style="font-size:12px; color:var(--primary); font-weight:700; margin-top:7px;">정답: <span class="report-archive-answer">${answerHtml}</span></div>`
                : '';
            return `
            <div style="padding:12px 0; border-bottom:1px solid var(--border);">
                <div style="display:flex; justify-content:space-between; gap:10px; align-items:flex-start; flex-wrap:wrap;">
                    <div style="font-size:13px; font-weight:700; color:var(--text);">${reportCenterEscape(d.questionNo)}번 ${d.unit ? `· ${reportCenterEscape(d.unit)}` : ''}</div>
                    <div style="font-size:11px; font-weight:700; color:${d.found ? 'var(--primary)' : 'var(--secondary)'}; background:var(--surface-2); border:1px solid var(--border); border-radius:999px; padding:3px 8px;">${d.found ? '원문 확인' : '원문 없음'}</div>
                </div>
                <div style="font-size:12px; color:var(--secondary); font-weight:700; margin-top:6px; line-height:1.55;">
                    ${Number.isFinite(d.correctRate) ? `전체 정답률 ${d.correctRate}%` : '전체 정답률 -'}${Number.isFinite(d.earnedRate) ? ` · 전체 득점률 ${d.earnedRate}%` : ''}${Number.isFinite(d.classCorrectRate) ? ` · 반 정답률 ${d.classCorrectRate}%` : ''} · ${reportCenterEscape(d.meaning || '-')}
                </div>
                ${contentHtml ? `<div class="report-archive-question-text" style="font-size:12px; color:var(--text); line-height:1.65; margin-top:8px; background:var(--surface-2); border-radius:10px; padding:9px 10px; white-space:normal;">${contentHtml}</div>` : ''}
                ${d.image && reportCenterResolveArchiveImageUrl(archiveInfo, d.image) ? `<img src="${reportCenterAttr(reportCenterResolveArchiveImageUrl(archiveInfo, d.image))}" alt="${reportCenterEscape(d.questionNo)}번 문항 그림" loading="lazy" style="max-width:100%; margin-top:8px; border-radius:10px; border:1px solid var(--border);" onerror="this.style.display='none'">` : ''}
                ${answerRowHtml}
                ${d.solutionText ? `<div style="font-size:12px; color:var(--secondary); line-height:1.6; margin-top:7px;">해설 요약: ${reportCenterEscape(d.solutionText)}</div>` : ''}
            </div>
        `;
        }).join('')
        : `<div style="padding:16px; text-align:center; color:var(--secondary); font-size:12px; font-weight:700;">표시할 오답 문항이 없습니다.</div>`;

    root.innerHTML = `
        <div style="border:1px solid var(--border); border-radius:14px; background:var(--surface); padding:13px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:8px;">
                <div>
                    <div style="font-size:13px; font-weight:700; color:var(--text);">아카이브 문항 원문</div>
                    <div style="font-size:11px; font-weight:700; color:var(--secondary); margin-top:3px; line-height:1.5;">${reportCenterEscape(detailsPayload.message || '')}</div>
                </div>
                <a href="${reportCenterAttr(archiveInfo.url || REPORT_CENTER_ARCHIVE_INDEX_URL)}" target="_blank" rel="noopener" style="font-size:11px; font-weight:700; color:var(--primary); text-decoration:none; white-space:nowrap;">아카이브 열기</a>
            </div>
            <div style="font-size:11px; color:var(--secondary); font-weight:700; word-break:break-all; margin-bottom:8px;">${reportCenterEscape(archiveInfo.original || archiveInfo.path || '')}</div>
            ${detailRows}
            <button class="btn" style="width:100%; min-height:42px; margin-top:10px; font-size:12px; font-weight:700; border-radius:12px; background:rgba(26,92,255,0.08); border:1px solid rgba(26,92,255,0.14); color:var(--primary);" onclick="reportCenterAppendArchiveSummaryToExamText('${reportCenterAttr(detailsPayload.sessionId || '')}')">원문 분석 요약을 본문에 추가</button>
        </div>
    `;
    reportCenterRenderMathInArchiveDetails();
}

async function reportCenterLoadArchiveQuestionDetails(studentId, sessionId, options = {}) {
    const root = document.getElementById('report-center-archive-details');
    const session = (state.db.exam_sessions || []).find(e => String(e.id) === String(sessionId));
    if (!session) {
        if (!options.silent) toast('평가 기록을 찾을 수 없습니다.', 'warn');
        return;
    }

    if (root) {
        root.innerHTML = `
            <div style="border:1px solid var(--border); border-radius:14px; background:var(--surface); padding:16px; text-align:center; color:var(--secondary); font-size:12px; font-weight:700;">
                아카이브 문항 원문을 확인하는 중입니다...
            </div>
        `;
    }

    const payload = await reportCenterFetchArchiveQuestionDetails(session);
    payload.sessionId = session.id;
    reportCenterSetCachedArchiveDetails(session.id, payload);
    reportCenterRenderArchiveDetails(payload);

    if (!options.silent) {
        toast(payload.ok ? '문항 원문을 불러왔습니다.' : '문항 원문 확인이 제한됩니다.', payload.ok ? 'success' : 'warn');
    }
}

async function reportCenterPreloadArchiveQuestionDetails(studentId, sessionId) {
    const session = (state.db.exam_sessions || []).find(e => String(e.id) === String(sessionId));
    if (!session || reportCenterGetCachedArchiveDetails(session.id)) return null;
    try {
        const payload = await reportCenterFetchArchiveQuestionDetails(session);
        payload.sessionId = session.id;
        return reportCenterSetCachedArchiveDetails(session.id, payload);
    } catch (e) {
        console.warn('[reportCenterPreloadArchiveQuestionDetails] failed:', e);
        return null;
    }
}

async function reportCenterPrepareExamReportPrint(studentId, sessionId = '') {
    const initial = reportCenterGetExamReportData(studentId, sessionId);
    if (!initial.student || !initial.session) return initial;
    const session = initial.session;
    const archiveFile = session.archive_file || session.archiveFile || '';
    const archiveInfo = reportCenterNormalizeArchiveFile(archiveFile);
    const sourceRows = archiveInfo.type === 'mixed'
        ? (initial.stats?.rows || []).map(row => reportCenterGetBlueprintSource(session, row.questionNo))
        : [];
    const files = [...new Set(archiveInfo.type === 'mixed'
        ? sourceRows.filter(Boolean).map(source => source.sourceArchiveFile)
        : archiveInfo.ok ? [archiveFile] : [])];
    let incomplete = archiveInfo.type === 'mixed' ? sourceRows.some(source => !source) : !archiveInfo.ok;
    try {
        const labels = await reportCenterLoadQuestionTypeLabels();
        const loaded = await Promise.allSettled(files.map(file => reportCenterFetchArchiveBankByFile(file, { retry: true })));
        incomplete = incomplete || !labels || loaded.some(result => result.status !== 'fulfilled' || !result.value?.ok);
        // Refresh only the runtime detail cache. Saved reports and issued HTML are
        // separate records, and are never rebuilt by this current-exam print path.
        await reportCenterFetchArchiveQuestionDetails(session, { refresh: true });
    } catch (error) {
        incomplete = true;
        console.warn('[reportCenterPrepareExamReportPrint] metadata preload failed:', error);
    }
    if (incomplete) toast('일부 문항의 유형 자료를 확인하지 못했습니다. 확인 가능한 정보로 표시하며, 다시 열면 재시도합니다.', 'warn');
    return reportCenterGetExamReportData(studentId, session.id);
}

function reportCenterShowPrintLoading(win) {
    try {
        win.opener = null;
        win.document.open();
        win.document.write(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>AP Math 평가 리포트</title><style>body{margin:0;padding:32px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#f8fafc;color:#334155;text-align:center;} .box{max-width:420px;margin:12vh auto;padding:24px;border:1px solid #e5e7eb;border-radius:18px;background:#fff;} b{display:block;color:#0f172a;font-size:17px;margin-bottom:8px;}</style></head><body><div class="box"><b>리포트를 생성 중입니다.</b><div>잠시만 기다려 주세요.</div></div></body></html>`);
        win.document.close();
    } catch (error) {
        console.warn('[reportCenterShowPrintLoading] failed:', error);
    }
}

function reportCenterAppendArchiveSummaryToExamText(sessionId) {
    const cached = reportCenterGetCachedArchiveDetails(sessionId);
    const summary = reportCenterBuildArchiveSummaryText(cached);
    const textarea = document.getElementById('report-center-exam-text');
    if (!textarea || !summary) {
        toast('추가할 문항 원문 요약이 없습니다.', 'warn');
        return;
    }
    const current = textarea.value.trim();
    if (current.includes('[아카이브 문항 원문 확인]')) {
        toast('이미 본문에 추가되어 있습니다.', 'info');
        return;
    }
    textarea.value = `${current}\n\n${summary}`.trim();
    toast('문항 원문 요약을 본문에 추가했습니다.', 'success');
}

function reportCenterBuildArchiveStatusHtml(session) {
    const archiveInfo = reportCenterNormalizeArchiveFile(session?.archive_file || '');
    const safeStudentId = escapeReportJsString(session?.student_id || '');
    const safeSessionId = escapeReportJsString(session?.id || '');
    const linkUrl = archiveInfo.url || REPORT_CENTER_ARCHIVE_INDEX_URL;
    const desc = archiveInfo.type === 'mixed'
        ? '믹서 출제물입니다. 원본 문항 매핑이 있으면 후속 단계에서 개별 원문까지 연결합니다.'
        : archiveInfo.ok
            ? '연결된 JS아카이브 파일에서 오답 문항 원문을 확인합니다.'
            : archiveInfo.message;

    return `
        <div style="border:1px solid var(--border); border-radius:14px; background:var(--surface); padding:13px 14px; display:flex; flex-direction:column; gap:9px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
                <div>
                    <div style="font-size:13px; font-weight:700; color:var(--text);">아카이브 원문 연결</div>
                    <div style="font-size:11px; font-weight:700; color:var(--secondary); margin-top:3px; line-height:1.5;">${reportCenterEscape(desc)}</div>
                </div>
                <a href="${reportCenterAttr(linkUrl)}" target="_blank" rel="noopener" style="font-size:11px; font-weight:700; color:var(--primary); text-decoration:none; white-space:nowrap;">열기</a>
            </div>
            <div style="font-size:11px; font-weight:700; color:var(--secondary); word-break:break-all; background:var(--surface-2); border-radius:10px; padding:8px 10px;">${reportCenterEscape(session?.archive_file || 'archive_file 없음')}</div>
            <div style="display:grid; grid-template-columns:1fr; gap:8px;">
                <button class="btn" style="min-height:42px; font-size:12px; font-weight:700; border-radius:12px; background:rgba(26,92,255,0.08); border:1px solid rgba(26,92,255,0.14); color:var(--primary);" onclick="reportCenterLoadArchiveQuestionDetails('${safeStudentId}', '${safeSessionId}')">문항 원문 확인</button>
            </div>
        </div>
        <div id="report-center-archive-details"></div>
    `;
}


function reportCenterBuildBaseReportDraft(studentId, sessionId, teacherMemo = '') {
    const data = reportCenterGetExamReportData(studentId, sessionId);
    if (!data.student || !data.session || !data.stats) return null;

    const stats = data.stats;
    const wrongRows = stats.wrongRows || [];
    const wrongCount = wrongRows.length;
    const qCount = Number(data.session.question_count || 0);
    const correctRate = reportCenterGradedCorrectRate(data?.session, qCount, wrongCount);
    const baseDiagnosisLines = reportCenterBuildEasyTeacherOpinionLines(data, teacherMemo);
    const meaningLines = reportCenterBuildEvaluationMeaningItems(data, correctRate, wrongCount, null);
    const priorityRows = reportCenterSelectPriorityWrongRows(wrongRows, 5);
    const unitNames = Array.from(new Set(wrongRows.map(r => r.unit).filter(Boolean))).slice(0, 3);
    const recentAvg = getRecentAverage(data.student.id, 3);

    const nextActions = [];
    if (wrongRows.length) {
        const wrongNums = priorityRows.map(r => `${r.questionNo}번`).join(', ');
        if (wrongNums) nextActions.push(`${wrongNums}을 다시 풀이하고, 같은 유형의 문제까지 확인하겠습니다.`);
        nextActions.push('다음 수업에서 틀린 문항을 다시 풀이하고, 같은 유형의 문제로 한 번 더 연습하겠습니다.');
    } else {
        nextActions.push('잘 풀던 유형은 유지하면서, 한 단계 높은 난도의 문제로 이어가겠습니다.');
    }
    nextActions.push('필요하면 유사 유형의 문제를 더 연습하겠습니다.');

    const studentName = data.student.name || '학생';
    const parentMessage = reportCenterBuildEasyParentMessage(data);

    return {
        purpose: 'AI must improve this existing base report, not replace it from scratch.',
        achievementSummary: meaningLines[0] || '',
        evaluationMeaning: meaningLines,
        diagnosis: baseDiagnosisLines,
        nextPlanItems: nextActions,
        parentMessage,
        kakaoSummary: reportCenterBuildExamPreview(studentId, sessionId),
        teacherMemo: teacherMemo || '',
        constraints: [
            '기본 리포트보다 더 짧거나 딱딱하게 만들지 않는다.',
            '같은 문장을 반복하지 않는다.',
            '성취 확인으로 시작하고 보완은 관리 계획으로 표현한다.',
            'nextPlan과 nextActions는 중복되지 않게 역할을 분리한다.',
            '학부모용 문장에 확인 불가, 자료 없음, 아카이브, 시스템, 함수, 코드라는 표현을 쓰지 않는다.'
        ],
        metrics: {
            score: data.session.score,
            correctRate,
            recentAverage: recentAvg,
            overallAverage: stats.overallAvg,
            classAverage: stats.classAvg,
            gradeExamAverage: stats.gradeExamAverage,
            gradeExamRank: stats.gradeExamRank,
            gradeExamCount: stats.gradeExamCount,
            cohortScope: stats.cohortScope,
            totalSubmitted: stats.totalSessions,
            classSubmitted: stats.classSessions,
            wrongCount
        }
    };
}

function reportCenterBuildExamAiPayload(studentId, sessionId) {
    const student = (state.db.students || []).find(s => String(s.id) === String(studentId));
    const session = (state.db.exam_sessions || []).find(e => String(e.id) === String(sessionId));
    const stats = reportCenterBuildQuestionStats(session);
    const archiveQuestionDetails = session ? reportCenterGetCachedArchiveDetails(session.id) : null;
    const teacherMemo = reportCenterGetExamReportTeacherMemo();
    const baseReportDraft = reportCenterBuildBaseReportDraft(studentId, sessionId, teacherMemo);
    const trendData = reportCenterGetExamTrendData(studentId, { limit: 5 });
    return {
        reportType: 'exam_revision',
        revisionMode: true,
        instruction: '기존 기본 리포트를 처음부터 갈아엎지 말고, 중복을 줄이고 문장을 더 자연스럽고 신뢰감 있게 다듬어라. 최근 여러 시험의 점수 흐름을 먼저 해석하고, 최종 평가의 문항 분석은 마지막에 연결하라.',
        student: student ? {
            id: student.id,
            name: student.name,
            school: student.school_name,
            grade: student.grade,
            targetScore: student.target_score || null
        } : null,
        exam: session ? {
            id: session.id,
            title: session.exam_title,
            date: session.exam_date,
            score: session.score,
            questionCount: session.question_count,
            archiveFile: session.archive_file || ''
        } : null,
        cohort: {
            totalSubmitted: stats.totalSessions,
            classSubmitted: stats.classSessions,
            overallAverage: stats.overallAvg,
            classAverage: stats.classAvg,
            gradeExamAverage: stats.gradeExamAverage,
            gradeExamRank: stats.gradeExamRank,
            gradeExamCount: stats.gradeExamCount,
            cohortScope: stats.cohortScope,
            className: stats.className
        },
        questionAnalysis: stats.rows,
        wrongAnalysis: stats.wrongRows,
        selectedSessions: trendData.selectedSessions,
        examTrend: trendData.trend,
        weaknessTrend: trendData.weaknessTrend,
        finalSession: trendData.finalSession,
        baseReportDraft,
        archiveQuestionDetails: archiveQuestionDetails ? {
            status: archiveQuestionDetails.status,
            message: archiveQuestionDetails.message,
            archiveFile: archiveQuestionDetails.archiveInfo?.original || '',
            archiveUrl: archiveQuestionDetails.archiveInfo?.url || '',
            details: archiveQuestionDetails.details || []
        } : null,
        teacherMemo
    };
}

function reportCenterHasArchiveFile(session) {
    return !!String(session?.archive_file || session?.archiveFile || '').trim();
}

function reportCenterResolveExamDisplayTitle(session) {
    const archiveFile = session?.archive_file || session?.archiveFile || '';
    if (archiveFile && typeof getClassroomExamArchiveDisplayTitle === 'function') {
        const title = getClassroomExamArchiveDisplayTitle(archiveFile);
        if (String(title || '').trim()) return String(title).trim();
    }
    return String(session?.exam_title || session?.examTitle || session?.title || '').trim() || '학교시험';
}

function reportCenterGetSchoolExamSessions() {
    return (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .filter(reportCenterHasArchiveFile)
        .sort((a, b) =>
            String(b.exam_date || '').localeCompare(String(a.exam_date || '')) ||
            String(b.id || '').localeCompare(String(a.id || '')));
}

function reportCenterGetLegacyExamReportSessions(studentId = '') {
    return (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .filter(session => !reportCenterHasArchiveFile(session))
        .filter(session => !studentId || String(session.student_id) === String(studentId))
        .sort((a, b) =>
            String(b.exam_date || '').localeCompare(String(a.exam_date || '')) ||
            String(b.id || '').localeCompare(String(a.id || '')));
}

function reportCenterMakeSchoolExamKey(session) {
    return reportCenterNormalizeExamAnalysisArchiveKey(session?.archive_file || session?.archiveFile || '');
}

function reportCenterGetSchoolExamGroups() {
    const byKey = new Map();
    reportCenterGetSchoolExamSessions().forEach(session => {
        const key = reportCenterMakeSchoolExamKey(session);
        if (!key) return;
        if (!byKey.has(key)) {
            byKey.set(key, {
                key,
                archiveFile: key,
                title: reportCenterResolveExamDisplayTitle(session) || key,
                similar: reportCenterIsSimilarExam(session),
                school: session.school || session.school_name || '',
                grade: reportCenterGetSessionGrade(session) || session.grade || '',
                examDate: session.exam_date || '',
                sessions: [],
                classIds: new Set(),
                takerCount: 0,
                wrongInputCount: 0,
                questionCount: Number(session.question_count || 0) || 0,
                analysisStatus: null
            });
        }
        const group = byKey.get(key);
        group.sessions.push(session);
        group.takerCount += 1;
        const classId = reportCenterGetClassIdForSession(session);
        if (classId) group.classIds.add(String(classId));
        if (session.exam_date && String(session.exam_date) > String(group.examDate || '')) group.examDate = session.exam_date;
        if (!group.title) group.title = reportCenterResolveExamDisplayTitle(session);
        if (!group.school && (session.school || session.school_name)) group.school = session.school || session.school_name;
        if (!group.grade) group.grade = reportCenterGetSessionGrade(session) || session.grade || '';
        if (!group.questionCount && Number(session.question_count || 0)) group.questionCount = Number(session.question_count || 0);
        group.wrongInputCount += reportCenterGetWrongIds(session.id).length;
    });
    return Array.from(byKey.values()).map(group => {
        const reviews = reportCenterGetExamReviews(group.archiveFile);
        const blueprintCount = (Array.isArray(state?.db?.exam_blueprints) ? state.db.exam_blueprints : [])
            .filter(bp => reportCenterNormalizeExamAnalysisArchiveKey(bp.archive_file || bp.archiveFile || '') === group.archiveFile)
            .length;
        return {
            ...group,
            classIds: Array.from(group.classIds),
            reviewCount: reviews.byQuestion.size,
            blueprintCount,
            analysisStatus: {
                label: blueprintCount && reviews.byQuestion.size >= blueprintCount ? '문항 분석 완료' : reviews.byQuestion.size ? '문항 분석 일부' : '문항 분석 대기',
                reviewed: reviews.byQuestion.size,
                total: blueprintCount
            }
        };
    }).sort((a, b) => String(b.examDate || '').localeCompare(String(a.examDate || '')) || String(a.title || '').localeCompare(String(b.title || ''), 'ko'));
}

function reportCenterGetSchoolExamGroupByKey(groupKey) {
    const normalized = reportCenterNormalizeExamAnalysisArchiveKey(groupKey || '');
    return reportCenterGetSchoolExamGroups().find(group =>
        String(group.key) === String(groupKey) ||
        String(group.archiveFile) === String(groupKey) ||
        String(group.archiveFile) === normalized
    ) || null;
}

function reportCenterGetClassName(classId) {
    return (Array.isArray(state?.db?.classes) ? state.db.classes : [])
        .find(cls => String(cls.id) === String(classId))?.name || '미배정';
}

function reportCenterGetClassIdForSession(session) {
    const direct = String(session?.class_id || session?.classId || '').trim();
    if (direct) return direct;
    return String(reportCenterGetStudentClass(session?.student_id).classId || '').trim();
}

function reportCenterGetGroupClasses(group) {
    const byClass = new Map();
    (group?.sessions || []).forEach(session => {
        const classId = reportCenterGetClassIdForSession(session);
        if (!byClass.has(classId)) byClass.set(classId, []);
        byClass.get(classId).push(session);
    });
    return Array.from(byClass.entries()).map(([classId, sessions]) => {
        const scores = sessions.map(reportCenterOfficialExamScore).filter(Number.isFinite);
        const avg = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : null;
        const wrongCount = sessions.reduce((sum, session) => sum + reportCenterGetWrongIds(session.id).length, 0);
        return {
            classId,
            className: reportCenterGetClassName(classId),
            sessions,
            takerCount: sessions.length,
            avg,
            wrongCount
        };
    }).sort((a, b) => String(a.className).localeCompare(String(b.className), 'ko'));
}

function reportCenterGetGroupClassStudents(group, classId) {
    const targetClassId = String(classId || '');
    return (group?.sessions || [])
        .filter(session => String(reportCenterGetClassIdForSession(session)) === targetClassId)
        .map(session => {
            const student = (Array.isArray(state?.db?.students) ? state.db.students : [])
                .find(row => String(row.id) === String(session.student_id));
            return {
                studentId: String(session.student_id || ''),
                sessionId: String(session.id || ''),
                name: student?.name || session.student_name || '학생',
                score: session.score,
                wrongCount: reportCenterGetWrongIds(session.id).length
            };
        })
        .sort((a, b) => String(a.name).localeCompare(String(b.name), 'ko'));
}

function reportCenterGetRecentConsultations(studentId, limit = 5) {
    return (state.db.consultations || [])
        .filter(c => String(c.student_id) === String(studentId))
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
        .slice(0, limit);
}

function reportCenterBuildDailyPreview(ctx) {
    const s = ctx.student;
    if (!s) return '';
    return buildParentReportText(ctx);
}

function reportCenterBuildExamPreview(studentId, sessionId = '') {
    return reportCenterBuildEasyKakaoSummary(studentId, sessionId);
}

function reportCenterBuildCounselPreview(studentId) {
    const ctx = buildReportContext(studentId);
    const student = ctx.student;
    if (!student) return '';

    const consultations = reportCenterGetRecentConsultations(studentId, 3);
    const exams = (state.db.exam_sessions || [])
        .filter(e => String(e.student_id) === String(studentId) && !reportCenterIsSimilarExam(e))
        .sort((a, b) => String(b.exam_date || '').localeCompare(String(a.exam_date || '')))
        .slice(0, 5);
    const examLine = exams.length
        ? exams.map(e => `${e.exam_date || '-'} ${e.exam_title || '평가'} ${reportCenterExamScoreText(e)}`).join('\n')
        : '최근 시험 기록 없음';
    const consultLine = consultations.length
        ? consultations.map(c => `${c.date || '-'} ${c.type || '상담'}: ${c.content || ''}`).join('\n')
        : '최근 상담 기록 없음';

    return `[상담 리포트 초안]

학생: ${student.name}
학급: ${ctx.className || '미배정'}
기준일: ${ctx.today}

[최근 성적 흐름]
${examLine}

[최근 상담 기록]
${consultLine}

[현재 확인 포인트]
출결: ${ctx.attendance}
숙제: ${ctx.homework}
최근 진도: ${ctx.progressText || '최근 진도 기록 없음'}

[상담 방향]
최근 성적, 숙제, 출결, 상담 기록을 함께 보고 학습 습관과 반복 약점을 정리합니다.
학부모님께는 단순 점수보다 현재 흔들리는 원인과 다음 관리 방향을 중심으로 안내하는 것이 좋습니다.`;
}

function reportCenterCopyText(textareaId) {
    const text = document.getElementById(textareaId)?.value || '';
    return reportCenterCopyToClipboard(text, '문구가 복사되었습니다.');
}

async function reportCenterCopyToClipboard(text, successMessage) {
    if (!text.trim()) {
        toast('복사할 문구가 없습니다.', 'warn');
        return;
    }
    try {
        await navigator.clipboard.writeText(text);
        toast(successMessage, 'success');
    } catch {
        toast('복사에 실패했습니다.', 'warn');
    }
}

function reportCenterPrintText(textareaId, title = 'AP Math Report') {
    const text = document.getElementById(textareaId)?.value || '';
    if (!text.trim()) {
        toast('출력할 내용이 없습니다.', 'warn');
        return;
    }

    const win = window.open('', '_blank');
    if (!win) {
        toast('팝업 차단을 해제한 뒤 다시 시도하세요.', 'warn');
        return;
    }

    win.document.write(`<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>${reportCenterEscape(title)}</title>
<style>
    body { font-family: Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; margin: 0; padding: 32px; color: #111827; line-height: 1.75; }
    .page { max-width: 760px; margin: 0 auto; }
    h1 { margin: 0 0 18px; font-size: 22px; letter-spacing: -0.5px; }
    pre { white-space: pre-wrap; word-break: keep-all; font-family: inherit; font-size: 14px; margin: 0; }
    @media print { body { padding: 24px; } }
</style>
</head>
<body>
<div class="page">
<h1>${reportCenterEscape(title)}</h1>
<pre>${reportCenterEscape(text)}</pre>
</div>
<script>window.onload=function(){window.print();};<\/script>
</body>
</html>`);
    win.document.close();
}


function reportCenterEnsureWideOverlay() {
    let overlay = document.getElementById('report-center-wide-overlay');
    if (overlay) return overlay;

    const style = document.createElement('style');
    style.id = 'report-center-wide-style';
    style.textContent = `
        #report-center-wide-overlay { position:fixed; inset:0; z-index:1400; background:rgba(15,23,42,0.48); display:none; align-items:center; justify-content:center; padding:18px; box-sizing:border-box; backdrop-filter:blur(5px); -webkit-backdrop-filter:blur(5px); }
        #report-center-wide-overlay.show { display:flex; }
        .report-center-wide-content { width:min(1120px, 100%); height:min(92vh, 980px); background:var(--surface); border:1px solid var(--border); border-radius:24px; overflow:hidden; display:flex; flex-direction:column; box-shadow:0 24px 80px rgba(15,23,42,0.22); }
        .report-center-wide-header { display:grid; grid-template-columns:84px 1fr 84px; align-items:center; gap:8px; min-height:58px; padding:12px 18px; border-bottom:1px solid var(--border); background:var(--surface); flex-shrink:0; }
        .report-center-wide-title { margin:0; text-align:center; font-size:20px; font-weight:700; color:var(--text); letter-spacing:-0.4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .report-center-wide-close { border:0; background:transparent; color:var(--secondary); font-size:15px; font-weight:700; font-family:inherit; text-align:left; cursor:pointer; padding:8px 0; }
        .report-center-wide-spacer { width:84px; }
        .report-center-wide-body { flex:1; min-height:0; overflow:auto; overflow-x:auto; padding:20px 22px 24px; box-sizing:border-box; -webkit-overflow-scrolling:touch; }
        .report-center-wide-body #report-center-premium-preview { max-width:100%; }
        .report-center-wide-body .aprc-document { min-width:760px; }
        /* 선택 카드(반/학생) — 클리닉 mode-card 디자인 언어 차용: 토큰·hover·active·focus 상태 */
        .aprc-pick-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(132px, 1fr)); gap:6px; }
        .aprc-pick-grid--wide { grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:8px; }
        .aprc-pick-card { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:3px 8px; width:100%; min-height:56px; padding:11px 12px; border:1px solid var(--border); border-radius:14px; background:var(--surface); color:var(--text); text-align:left; cursor:pointer; box-shadow:none; font-family:inherit; transition:transform 150ms ease, background 180ms ease, border-color 180ms ease; }
        .aprc-pick-card:hover { background:var(--surface-2); border-color:rgba(var(--primary-rgb),0.22); }
        .aprc-pick-card:active { transform:scale(0.98); }
        .aprc-pick-card:focus-visible { outline:none; box-shadow:0 0 0 4px rgba(var(--primary-rgb),0.14); }
        .aprc-pick-card--active { border-color:var(--primary); background:var(--primary-soft); }
        .aprc-pick-card__name { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; font-weight:800; color:var(--text); }
        .aprc-pick-card__go { font-size:11px; font-weight:800; color:var(--primary); white-space:nowrap; }
        .aprc-pick-card__meta { grid-column:1 / -1; font-size:11px; font-weight:700; color:var(--secondary); line-height:1.4; }
        /* 학생 피커: 체크박스 선택 카드 */
        .aprc-pick-grid--tight { grid-template-columns:repeat(auto-fit, minmax(128px, 1fr)); }
        .aprc-pick-label { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:6px 8px; min-height:44px; padding:9px 10px; border:1px solid var(--border); border-radius:12px; background:var(--surface); cursor:pointer; transition:background 180ms ease, border-color 180ms ease; }
        .aprc-pick-label:hover { background:var(--surface-2); border-color:rgba(var(--primary-rgb),0.22); }
        .aprc-pick-label:focus-within { box-shadow:0 0 0 4px rgba(var(--primary-rgb),0.14); }
        .aprc-pick-label:has(input:checked) { border-color:var(--primary); background:var(--primary-soft); }
        .aprc-pick-label__name { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; font-weight:800; color:var(--text); }
        .aprc-pick-label__meta { display:block; font-size:11px; font-weight:700; color:var(--secondary); margin-top:2px; }
        .aprc-pick-mini-btn { min-height:28px; min-width:34px; padding:4px 8px; border-radius:8px; font-size:11px; font-weight:900; background:var(--surface-2); border:1px solid var(--border); color:var(--text); cursor:pointer; font-family:inherit; transition:background 180ms ease, border-color 180ms ease, transform 150ms ease; }
        .aprc-pick-mini-btn:hover { background:var(--surface); border-color:rgba(var(--primary-rgb),0.22); }
        .aprc-pick-mini-btn:active { transform:scale(0.96); }
        .aprc-pick-mini-btn:focus-visible { outline:none; box-shadow:0 0 0 4px rgba(var(--primary-rgb),0.14); }
        /* 상담/상세 리포트 카드 (aprc-counsel-*) — 마크업만 있고 정의가 없어 겹침/벽글로 렌더되던 것 */
        .aprc-counsel-report { display:block; padding:16px; border:1px solid var(--border); border-radius:14px; background:var(--surface); }
        .aprc-counsel-report + .aprc-counsel-report { margin-top:12px; }
        .aprc-counsel-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; margin:0 0 12px; padding-bottom:10px; border-bottom:1px solid var(--border); }
        .aprc-counsel-head > div { min-width:0; }
        .aprc-counsel-head h3 { margin:4px 0 0; font-size:16px; font-weight:900; color:var(--text); line-height:1.35; }
        .aprc-counsel-kicker { font-size:11px; font-weight:800; color:var(--secondary); line-height:1.4; }
        .aprc-counsel-section { margin:0 0 12px; }
        .aprc-counsel-section:last-child { margin-bottom:0; }
        .aprc-counsel-section p { margin:0; font-size:13px; font-weight:600; color:var(--text); line-height:1.7; word-break:keep-all; }
        .aprc-counsel-title { margin-bottom:5px; font-size:12px; font-weight:900; color:var(--secondary); }
        .aprc-counsel-field { display:block; margin:0 0 12px; }
        .aprc-counsel-field b { display:block; margin-bottom:5px; font-size:12px; font-weight:900; color:var(--secondary); }
        .aprc-counsel-field textarea { width:100%; min-height:84px; padding:10px 12px; border:1px solid var(--border); border-radius:10px; background:var(--surface-2); color:var(--text); font-family:inherit; font-size:13px; line-height:1.65; box-sizing:border-box; resize:vertical; }
        .aprc-counsel-actions { display:flex; gap:8px; margin-top:4px; }
        /* 섹션/버튼 규격 통일 (클리닉 section·apms-button 톤) */
        .aprc-section { padding:14px; border-radius:14px; background:var(--surface); border:1px solid var(--border); }
        .aprc-section-title { font-size:14px; font-weight:900; color:var(--text); margin-bottom:10px; }
        .aprc-back-btn { align-self:flex-start; min-height:34px; padding:7px 12px; border-radius:10px; font-size:12px; font-weight:800; background:var(--surface-2); border:1px solid var(--border); color:var(--text); cursor:pointer; font-family:inherit; transition:transform 150ms ease, background 180ms ease, border-color 180ms ease; }
        .aprc-back-btn:hover { background:var(--surface); border-color:rgba(var(--primary-rgb),0.22); }
        .aprc-back-btn:active { transform:scale(0.98); }
        .aprc-back-btn:focus-visible { outline:none; box-shadow:0 0 0 4px rgba(var(--primary-rgb),0.14); }
        .aprc-action-btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; min-height:44px; padding:8px 12px; font-size:12px; font-weight:800; border-radius:10px; border:1px solid var(--border); background:var(--surface-2); color:var(--text); cursor:pointer; font-family:inherit; transition:transform 150ms ease, background 180ms ease, border-color 180ms ease; }
        .aprc-action-btn:hover { border-color:rgba(var(--primary-rgb),0.22); background:var(--surface); }
        .aprc-action-btn:active { transform:scale(0.98); }
        .aprc-action-btn:focus-visible { outline:none; box-shadow:0 0 0 4px rgba(var(--primary-rgb),0.14); }
        .aprc-action-btn--primary { background:var(--primary); border-color:var(--primary); color:#fff; }
        .aprc-action-btn--primary:hover { background:var(--primary); border-color:var(--primary); filter:brightness(1.05); }
        .aprc-action-btn--accent { background:var(--primary-soft); border-color:rgba(var(--primary-rgb),0.18); color:var(--primary); }
        /* L0 시험 카드 + 상태 칩 */
        .aprc-exam-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:10px; }
        .aprc-exam-card { display:flex; flex-direction:column; align-items:stretch; gap:10px; min-height:148px; padding:14px; text-align:left; border:1px solid var(--border); border-radius:14px; background:var(--surface); color:var(--text); cursor:pointer; box-shadow:none; font-family:inherit; transition:transform 150ms ease, background 180ms ease, border-color 180ms ease; }
        .aprc-exam-card:hover { background:var(--surface-2); border-color:rgba(var(--primary-rgb),0.22); }
        .aprc-exam-card:active { transform:scale(0.98); }
        .aprc-exam-card:focus-visible { outline:none; box-shadow:0 0 0 4px rgba(var(--primary-rgb),0.14); }
        .aprc-exam-card__title { display:block; font-size:14px; font-weight:900; color:var(--text); line-height:1.35; }
        .aprc-exam-card__sub { display:block; min-height:18px; font-size:12px; font-weight:700; color:var(--secondary); line-height:1.5; }
        .aprc-exam-card__chips { display:flex; gap:6px; flex-wrap:wrap; margin-top:auto; }
        .aprc-chip { padding:5px 8px; border-radius:999px; background:var(--bg); color:var(--secondary); font-size:11px; font-weight:800; white-space:nowrap; }
        .aprc-qtable-wrap { width:100%; overflow:auto; border:1px solid var(--border); border-radius:12px; background:var(--surface); }
        .aprc-qtable { width:100%; min-width:1020px; border-collapse:separate; border-spacing:0; table-layout:fixed; font-size:12px; color:var(--text); }
        .aprc-qtable th:nth-child(1) { width:44px; }
        .aprc-qtable th:nth-child(2) { width:176px; }
        .aprc-qtable th:nth-child(3) { width:78px; }
        .aprc-qtable th:nth-child(4) { width:130px; }
        .aprc-qtable th:nth-child(6) { width:62px; }
        .aprc-qtable th:nth-child(7) { width:140px; }
        .aprc-qtable th:nth-child(8) { width:58px; }
        .aprc-qtable th:nth-child(9) { width:92px; }
        .aprc-qtable th { position:sticky; top:0; z-index:1; padding:9px 8px; background:var(--surface-2); color:var(--secondary); font-size:11px; font-weight:900; text-align:left; border-bottom:1px solid var(--border); white-space:nowrap; }
        .aprc-qtable td { padding:8px; border-bottom:1px solid var(--border); vertical-align:middle; line-height:1.35; }
        .aprc-qtable-type { display:block; font-weight:800; line-height:1.5; word-break:keep-all; overflow-wrap:anywhere; }
        .aprc-qtable-format { display:block; margin-top:3px; font-size:10px; color:var(--secondary); }
        .aprc-qtable-row { cursor:pointer; transition:background 180ms ease, border-color 180ms ease; }
        .aprc-qtable-row:hover { background:var(--surface-2); }
        .aprc-qtable-row:focus-within { box-shadow:inset 0 0 0 3px rgba(var(--primary-rgb),0.14); }
        .aprc-qtable-row--boost td:first-child { border-left:4px solid var(--primary); }
        .aprc-qtable-toggle { width:26px; height:26px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:8px; background:var(--surface); color:var(--primary); font-size:12px; font-weight:900; cursor:pointer; font-family:inherit; }
        .aprc-qtable-toggle:focus-visible { outline:none; box-shadow:0 0 0 4px rgba(var(--primary-rgb),0.14); }
        .aprc-qtable-chip { display:inline-flex; align-items:center; justify-content:center; max-width:100%; padding:4px 7px; border-radius:999px; background:var(--bg); color:var(--secondary); font-size:11px; font-weight:900; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .aprc-qtable-level--low { background:var(--bg); color:var(--secondary); }
        .aprc-qtable-level--midlow { background:rgba(20,184,166,0.12); color:#0f766e; }
        .aprc-qtable-level--mid { background:var(--primary-soft); color:var(--primary); }
        .aprc-qtable-level--high { background:rgba(245,158,11,0.14); color:#b45309; }
        .aprc-qtable-level--top { background:rgba(239,68,68,0.12); color:#dc2626; }
        .aprc-qtable-concept { display:flex; align-items:center; gap:5px; min-width:0; }
        .aprc-qtable-concept-text { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-weight:800; }
        .aprc-qtable-muted { color:var(--secondary); opacity:0.78; font-weight:800; }
        .aprc-qtable-ai { padding:2px 5px; border-radius:999px; background:var(--primary-soft); color:var(--primary); font-size:10px; font-weight:900; }
        .aprc-qtable-rate { display:grid; gap:3px; min-width:0; }
        .aprc-qtable-rate-text { font-size:11px; font-weight:900; color:var(--text); white-space:nowrap; }
        .aprc-qtable-rate-sub { font-size:10px; font-weight:800; color:var(--secondary); white-space:nowrap; }
        .aprc-qtable-bar { height:5px; border-radius:999px; background:var(--bg); overflow:hidden; }
        .aprc-qtable-bar > span { display:block; height:100%; width:0; background:var(--primary); border-radius:999px; }
        .aprc-qtable-bar-fill--0 { width:0%; }
        .aprc-qtable-bar-fill--5 { width:5%; }
        .aprc-qtable-bar-fill--10 { width:10%; }
        .aprc-qtable-bar-fill--15 { width:15%; }
        .aprc-qtable-bar-fill--20 { width:20%; }
        .aprc-qtable-bar-fill--25 { width:25%; }
        .aprc-qtable-bar-fill--30 { width:30%; }
        .aprc-qtable-bar-fill--35 { width:35%; }
        .aprc-qtable-bar-fill--40 { width:40%; }
        .aprc-qtable-bar-fill--45 { width:45%; }
        .aprc-qtable-bar-fill--50 { width:50%; }
        .aprc-qtable-bar-fill--55 { width:55%; }
        .aprc-qtable-bar-fill--60 { width:60%; }
        .aprc-qtable-bar-fill--65 { width:65%; }
        .aprc-qtable-bar-fill--70 { width:70%; }
        .aprc-qtable-bar-fill--75 { width:75%; }
        .aprc-qtable-bar-fill--80 { width:80%; }
        .aprc-qtable-bar-fill--85 { width:85%; }
        .aprc-qtable-bar-fill--90 { width:90%; }
        .aprc-qtable-bar-fill--95 { width:95%; }
        .aprc-qtable-bar-fill--100 { width:100%; }
        .aprc-qtable-detail[hidden] { display:none; }
        .aprc-qtable-detail td { background:var(--bg); padding:12px 14px; border-bottom:1px solid var(--border); }
        .aprc-qtable-detail-panel { display:grid; gap:10px; }
        .aprc-qtable-detail-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
        .aprc-qtable-detail-item { min-width:0; padding:10px; border-radius:10px; background:var(--surface); border:1px solid var(--border); }
        .aprc-qtable-detail-label { display:block; margin-bottom:4px; font-size:11px; font-weight:900; color:var(--secondary); }
        .aprc-qtable-detail-body { font-size:12px; font-weight:750; color:var(--text); line-height:1.55; overflow-wrap:anywhere; }
        .aprc-qtable-wrong-groups { display:flex; flex-wrap:wrap; gap:6px; }
        .aprc-qtable-empty { padding:14px; font-size:12px; font-weight:800; color:var(--secondary); }
        @media (max-width:760px) {
            #report-center-wide-overlay { align-items:stretch; justify-content:stretch; padding:0; }
            .report-center-wide-content { width:100%; height:100%; max-height:none; border-radius:0; border:0; }
            .report-center-wide-header { grid-template-columns:56px 1fr 56px; min-height:56px; padding:10px 14px; }
            .report-center-wide-title { font-size:18px; }
            .report-center-wide-spacer { width:56px; }
            .report-center-wide-body { padding:16px 12px 22px; overflow-x:auto; -webkit-overflow-scrolling:touch; }
            .report-center-wide-body #report-center-premium-preview { min-width:760px; width:760px; }
            .report-center-wide-body .aprc-document { min-width:760px; max-width:760px; }
        }
    `;
    if (!document.getElementById('report-center-wide-style')) document.head.appendChild(style);

    overlay = document.createElement('div');
    overlay.id = 'report-center-wide-overlay';
    overlay.innerHTML = `
        <div class="report-center-wide-content" onclick="event.stopPropagation()">
            <div class="report-center-wide-header">
                <button class="report-center-wide-close" onclick="reportCenterCloseWideOverlay()">취소</button>
                <h2 class="report-center-wide-title" id="report-center-wide-title">리포트 센터</h2>
                <div class="report-center-wide-spacer"></div>
            </div>
            <div class="report-center-wide-body" id="report-center-wide-body"></div>
        </div>
    `;
    overlay.onclick = function(event) {
        if (event.target === overlay) reportCenterCloseWideOverlay();
    };
    document.body.appendChild(overlay);
    reportCenterEnsureExamAnalysisTableEvents();
    return overlay;
}

function reportCenterShowWideModal(title, html) {
    const counseling = document.getElementById('archive-counsel-center');
    if (counseling?.archiveCounselBeforeClose && !counseling.archiveCounselBeforeClose()) return false;
    const overlay = reportCenterEnsureWideOverlay();
    const titleEl = document.getElementById('report-center-wide-title');
    const bodyEl = document.getElementById('report-center-wide-body');
    overlay.classList.remove('show');
    overlay.style.pointerEvents = 'auto';
    if (titleEl) titleEl.innerText = title || '리포트 센터';
    if (bodyEl) {
        bodyEl.innerHTML = '';
        bodyEl.scrollTop = 0;
        bodyEl.innerHTML = html || '';
        reportCenterTypesetMath(bodyEl);
        const preload = bodyEl.querySelector?.('[data-report-preload-archive-session]');
        if (preload && typeof reportCenterPreloadArchiveQuestionDetails === 'function') {
            const preloadStudent = preload.getAttribute('data-report-preload-student') || '';
            const preloadSession = preload.getAttribute('data-report-preload-archive-session') || '';
            // 선로딩이 캐시를 새로 채우면 학생 화면을 다시 그려 실제 오답 문제가 나오게 한다.
            // 이미 캐시된 경우 preload가 null을 반환하므로 재렌더가 반복되지 않는다(루프 방지).
            Promise.resolve(reportCenterPreloadArchiveQuestionDetails(preloadStudent, preloadSession))
                .then(payload => {
                    if (!payload) return;
                    const nav = typeof reportCenterNavState === 'function' ? reportCenterNavState() : null;
                    const currentBody = document.getElementById('report-center-wide-body');
                    const currentPreload = currentBody?.querySelector?.('[data-report-preload-archive-session]');
                    const stillSameStudent = String(nav?.studentId || '') === String(preloadStudent || '');
                    const stillSameSession = String(currentPreload?.getAttribute('data-report-preload-archive-session') || '') === String(preloadSession || '');
                    if (nav && nav.level === 'student' && stillSameStudent && stillSameSession && typeof openReportCenterModal === 'function') {
                        openReportCenterModal(preloadStudent, 'daily', { forceDrilldown: true });
                    }
                })
                .catch(() => {});
        }
    }
    requestAnimationFrame(() => overlay.classList.add('show'));
}

function reportCenterCloseWideOverlay() {
    const counseling = document.getElementById('archive-counsel-center');
    if (counseling?.archiveCounselBeforeClose && !counseling.archiveCounselBeforeClose()) return false;
    const overlay = document.getElementById('report-center-wide-overlay');
    const bodyEl = document.getElementById('report-center-wide-body');
    if (overlay) {
        overlay.classList.remove('show');
        overlay.style.pointerEvents = 'auto';
    }
    if (bodyEl) bodyEl.innerHTML = '';
    window.AP_REPORT_CENTER_RENDER_TOKEN = (window.AP_REPORT_CENTER_RENDER_TOKEN || 0) + 1;
}

function reportCenterAdvancedMode() {
    try {
        return localStorage.getItem('apmath.reportCenter.advanced') === 'true';
    } catch (error) {
        return !!window.AP_REPORT_CENTER_ADVANCED_FALLBACK;
    }
}

function reportCenterSetAdvancedMode(enabled) {
    const next = !!enabled;
    try {
        localStorage.setItem('apmath.reportCenter.advanced', next ? 'true' : 'false');
    } catch (error) {
        window.AP_REPORT_CENTER_ADVANCED_FALLBACK = next;
    }
    return next;
}

function reportCenterNavState() {
    window.AP_REPORT_NAV = window.AP_REPORT_NAV || { level: 'list', archiveFile: '', studentId: '', menu: 'schoolExam' };
    if (!window.AP_REPORT_NAV.menu) window.AP_REPORT_NAV.menu = 'schoolExam';
    return window.AP_REPORT_NAV;
}

function reportCenterNavTo(level, params = {}) {
    const current = reportCenterNavState();
    window.AP_REPORT_NAV = {
        level: level || current.level || 'list',
        archiveFile: params.archiveFile !== undefined ? params.archiveFile : (current.archiveFile || ''),
        studentId: params.studentId !== undefined ? params.studentId : (current.studentId || ''),
        ...(level === 'student' && params.sessionId ? { sessionId: params.sessionId } : {}),
        menu: params.menu !== undefined ? params.menu : (current.menu || 'schoolExam')
    };
    return window.AP_REPORT_NAV;
}

function reportCenterAdvancedToggleHtml(studentId, activeTab = 'daily') {
    const checked = reportCenterAdvancedMode() ? 'checked' : '';
    return `
        <label title="리포트 문구를 직접 편집하고 프리미엄 분석을 켭니다." style="display:inline-flex; align-items:center; gap:8px; min-height:36px; padding:8px 10px; border-radius:999px; background:var(--surface); border:1px solid var(--border); font-size:12px; font-weight:800; color:var(--text); cursor:pointer;">
            <input type="checkbox" ${checked} style="width:16px; height:16px; accent-color:var(--primary);" onchange="reportCenterSetAdvancedMode(this.checked); openReportCenterRefresh()">
            <span>상세 편집 도구</span>
        </label>
    `;
}

function reportCenterGetMenuItems() {
    return [
        { key: 'schoolExam', label: '학교시험 분석' },
        { key: 'daily', label: '오늘 리포트' },
        { key: 'exam', label: '평가 리포트' },
        { key: 'counsel', label: '상담 리포트' }
    ];
}

function reportCenterInternalMenuHtml(studentId, activeMenu = 'schoolExam') {
    const safeStudentId = escapeReportJsString(studentId || '');
    return `
        <div style="display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; background:var(--bg); padding:4px; border-radius:14px;">
            ${reportCenterGetMenuItems().map(item => {
                const active = activeMenu === item.key;
                const onclick = item.key === 'schoolExam'
                    ? `reportCenterNavTo('list', { archiveFile: '', studentId: '${safeStudentId}', menu: 'schoolExam' }); openReportCenterModal('${safeStudentId}')`
                    : `openReportCenterMenu('${escapeReportJsString(item.key)}', '${safeStudentId}')`;
                return `
                    <button class="btn ${active ? 'btn-primary' : ''}" type="button"
                            style="min-height:42px; padding:8px 6px; font-size:12px; font-weight:800; border-radius:10px; box-shadow:none; ${active ? '' : 'background:var(--surface); border:1px solid var(--border);'}"
                            onclick="${onclick}">${item.label}</button>`;
            }).join('')}
        </div>
    `;
}

function openReportCenterHome(options = {}) {
    reportCenterExitSchoolExamPrintMode();
    const studentId = options.studentId || '';
    reportCenterNavTo('list', { archiveFile: '', studentId });
    reportCenterShowWideModal('리포트 센터', reportCenterBuildDrilldownShell(studentId));
}

function reportCenterExitSchoolExamPrintMode() {
    if (typeof document !== 'undefined' && document.body?.classList) {
        document.body.classList.remove('aprc-school-print-mode');
    }
    if (typeof document !== 'undefined') {
        const portal = document.getElementById('report-print-portal');
        if (portal && typeof portal.remove === 'function') portal.remove();
        else if (portal?.parentNode) portal.parentNode.removeChild(portal);
    }
}

function reportCenterBuildExamHubList() {
    const sessions = reportCenterGetSchoolExamSessions();
    const wrongRows = Array.isArray(state?.db?.wrong_answers) ? state.db.wrong_answers : [];
    const blueprints = Array.isArray(state?.db?.exam_blueprints) ? state.db.exam_blueprints : [];
    const groups = new Map();
    sessions.forEach(session => {
        const archiveFile = reportCenterNormalizeExamAnalysisArchiveKey(session.archive_file || session.archiveFile || '');
        if (!archiveFile) return;
        const sessionDate = session.exam_date || session.created_at || '';
        if (!groups.has(archiveFile)) {
            groups.set(archiveFile, {
                key: archiveFile,
                archiveFile,
                title: reportCenterResolveExamDisplayTitle(session) || archiveFile,
                similar: reportCenterIsSimilarExam(session),
                school: session.school || session.school_name || '',
                grade: reportCenterGetSessionGrade(session) || session.grade || '',
                takers: 0,
                sessions: [],
                classIds: new Set(),
                wrongEntered: 0,
                reviewCount: 0,
                blueprintCount: 0,
                latestDate: sessionDate
            });
        }
        const row = groups.get(archiveFile);
        row.takers += 1;
        row.sessions.push(session);
        const classId = reportCenterGetClassIdForSession(session);
        if (classId) row.classIds.add(classId);
        if (sessionDate && String(sessionDate) > String(row.latestDate || '')) row.latestDate = sessionDate;
        if (!row.title) row.title = reportCenterResolveExamDisplayTitle(session);
        if (!row.school && (session.school || session.school_name)) row.school = session.school || session.school_name;
        if (!row.grade) row.grade = reportCenterGetSessionGrade(session) || session.grade || '';
        const sessionWrong = wrongRows.some(w => String(w.session_id) === String(session.id));
        if (sessionWrong) row.wrongEntered += 1;
    });
    groups.forEach(row => {
        row.reviewCount = reportCenterGetExamReviews(row.archiveFile).byQuestion.size;
        row.blueprintCount = blueprints.filter(bp =>
            reportCenterNormalizeExamAnalysisArchiveKey(bp.archive_file || bp.archiveFile || '') === row.archiveFile
        ).length;
    });
    return Array.from(groups.values()).map(row => ({ ...row, classIds: Array.from(row.classIds || []) }))
        .sort((a, b) => String(b.latestDate || '').localeCompare(String(a.latestDate || '')) || String(a.title || '').localeCompare(String(b.title || '')));
}

// 학년 정렬 순위(중1<중2<중3<고1<고2<고3<기타/미지정). 미지정·비정규는 최하위.
function reportCenterGradeRank(grade) {
    const order = { '중1': 1, '중2': 2, '중3': 3, '고1': 4, '고2': 5, '고3': 6 };
    return order[String(grade || '').trim()] || 99;
}

function reportCenterHubSearchState() {
    if (!window.AP_REPORT_HUB_SEARCH || typeof window.AP_REPORT_HUB_SEARCH !== 'object') {
        window.AP_REPORT_HUB_SEARCH = { keyword: '', year: '', month: '', grade: '' };
    }
    return window.AP_REPORT_HUB_SEARCH;
}

function reportCenterSetHubSearch(field, value) {
    const s = reportCenterHubSearchState();
    if (['keyword', 'year', 'month', 'grade'].includes(field)) s[field] = String(value ?? '');
    if (typeof openReportCenterRefresh === 'function') openReportCenterRefresh();
}

function reportCenterClearHubSearch() {
    window.AP_REPORT_HUB_SEARCH = { keyword: '', year: '', month: '', grade: '' };
    if (typeof openReportCenterRefresh === 'function') openReportCenterRefresh();
}

// 카드 응시 인원: 코호트(학원 전체) 우선, 없으면 담당 학생 로컬 수로 fallback.
function reportCenterGetHubTakerCount(row) {
    const cohort = typeof reportCenterGetGroupCohortSummary === 'function'
        ? reportCenterGetGroupCohortSummary({ sessions: row?.sessions || [] })
        : { source: 'local' };
    if (cohort.source === 'cohort' && Number(cohort.gradeExamCount) > 0) {
        return { count: Number(cohort.gradeExamCount), scope: 'academy' };
    }
    return { count: Number(row?.takers || (Array.isArray(row?.sessions) ? row.sessions.length : 0)), scope: 'local' };
}

function reportCenterRenderExamHubCard(row, studentId) {
    const taker = reportCenterGetHubTakerCount(row);
    const meta = [row.school || '', row.latestDate || '', `응시 ${taker.count}`].filter(Boolean).join(' · ');
    const scopeTitle = taker.scope === 'academy' ? '학원 전체 응시 인원' : '담당 학생 응시 인원';
    return `
        <button type="button" data-archive-file="${reportCenterAttr(row.archiveFile)}"
                onclick="reportCenterNavTo('exam', { archiveFile: '${escapeReportJsString(row.archiveFile)}' }); openReportCenterModal('${escapeReportJsString(studentId)}')"
                style="display:flex; align-items:center; justify-content:space-between; gap:10px; width:100%; text-align:left; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:12px 14px; cursor:pointer;">
            <span style="min-width:0;">
                <span style="display:block; font-size:13px; font-weight:800; color:var(--text); line-height:1.35;">${reportCenterEscape(row.title || '시험지')}${row.similar ? ' <span class="aprc-chip" title="유사 시험지 자습용 · 성적 평균·추이에서 제외">유사 · 자습용</span>' : ''}</span>
                <span style="display:block; font-size:12px; font-weight:700; color:var(--secondary); margin-top:3px;" title="${reportCenterAttr(scopeTitle)}">${reportCenterEscape(meta || '-')}</span>
            </span>
            <span style="flex-shrink:0; font-size:18px; font-weight:900; color:var(--secondary);" aria-hidden="true">›</span>
        </button>
    `;
}

function reportCenterRenderExamHubSection(label, rows, studentId) {
    const gridStyle = 'display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:8px;';
    return `
        <div style="display:flex; flex-direction:column; gap:8px;">
            <div style="display:flex; align-items:baseline; gap:8px;">
                <span style="font-size:14px; font-weight:900; color:var(--text);">${reportCenterEscape(label)}</span>
                <span style="font-size:12px; font-weight:700; color:var(--secondary);">${rows.length}개</span>
            </div>
            <div style="${gridStyle}">${rows.map(row => reportCenterRenderExamHubCard(row, studentId)).join('')}</div>
        </div>
    `;
}

function reportCenterRenderExamHubList(studentId) {
    const exams = reportCenterBuildExamHubList();
    if (!exams.length) {
        return `
            <div style="padding:18px; border-radius:12px; background:var(--bg); border:1px dashed var(--border); color:var(--secondary); font-size:13px; font-weight:700; line-height:1.6;">
                <div style="color:var(--text); font-size:15px; margin-bottom:4px;">아카이브 시험지와 연결된 학교시험 기록이 없습니다.</div>
                <div>QR/오답 입력 또는 시험지 연결 후 학교시험 분석을 사용할 수 있습니다.</div>
            </div>
        `;
    }
    const search = reportCenterHubSearchState();
    const searching = !!(String(search.keyword || '').trim() || search.year || search.month);
    const byDateDescTitle = (a, b) =>
        String(b.latestDate || '').localeCompare(String(a.latestDate || '')) ||
        String(a.title || '').localeCompare(String(b.title || ''), 'ko');

    const years = Array.from(new Set(exams.map(e => String(e.latestDate || '').slice(0, 4)).filter(y => /^\d{4}$/.test(y))))
        .sort((a, b) => b.localeCompare(a));
    const yearOpts = ['<option value="">전체 연도</option>']
        .concat(years.map(y => `<option value="${y}" ${String(search.year) === y ? 'selected' : ''}>${y}년</option>`)).join('');
    const monthOpts = ['<option value="">전체 월</option>']
        .concat(Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'))
            .map(m => `<option value="${m}" ${String(search.month) === m ? 'selected' : ''}>${Number(m)}월</option>`)).join('');
    const controlStyle = 'min-height:36px; padding:6px 10px; background:var(--surface); border:1px solid var(--border); border-radius:10px; font-size:13px; font-weight:700; color:var(--text);';
    const searchBar = `
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <input type="search" value="${reportCenterAttr(search.keyword || '')}" placeholder="학교·시험명으로 과거 시험지 찾기"
                   onchange="reportCenterSetHubSearch('keyword', this.value)"
                   style="flex:1; min-width:180px; ${controlStyle} text-align:left; font-weight:600;">
            <select onchange="reportCenterSetHubSearch('year', this.value)" style="${controlStyle}">${yearOpts}</select>
            <select onchange="reportCenterSetHubSearch('month', this.value)" style="${controlStyle}">${monthOpts}</select>
        </div>
    `;

    if (searching) {
        const kw = String(search.keyword || '').trim().toLowerCase();
        const results = exams.filter(e => {
            if (kw && !`${e.title || ''} ${e.school || ''}`.toLowerCase().includes(kw)) return false;
            const d = String(e.latestDate || '');
            if (search.year && d.slice(0, 4) !== String(search.year)) return false;
            if (search.month && d.slice(5, 7) !== String(search.month).padStart(2, '0')) return false;
            return true;
        });
        const byYm = new Map();
        results.forEach(e => {
            const d = String(e.latestDate || '');
            const ym = /^\d{4}-\d{2}/.test(d) ? d.slice(0, 7) : '날짜 미상';
            if (!byYm.has(ym)) byYm.set(ym, []);
            byYm.get(ym).push(e);
        });
        const ymKeys = Array.from(byYm.keys())
            .sort((a, b) => (a === '날짜 미상' ? 1 : b === '날짜 미상' ? -1 : b.localeCompare(a)));
        const sectionsHtml = ymKeys.map(ym => {
            const label = ym === '날짜 미상' ? '날짜 미상' : `${ym.slice(0, 4)}년 ${Number(ym.slice(5, 7))}월`;
            return reportCenterRenderExamHubSection(label, byYm.get(ym).sort(byDateDescTitle), studentId);
        }).join('');
        return `
            <div style="display:flex; flex-direction:column; gap:14px;">
                ${searchBar}
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
                    <span style="font-size:13px; font-weight:800; color:var(--text);">검색 결과 ${results.length}개</span>
                    <button type="button" onclick="reportCenterClearHubSearch()" style="min-height:32px; padding:6px 12px; border-radius:9px; font-size:12px; font-weight:800; background:var(--surface); border:1px solid var(--border); color:var(--secondary); cursor:pointer;">검색 초기화</button>
                </div>
                ${sectionsHtml || '<div style="padding:18px; border-radius:12px; background:var(--bg); border:1px dashed var(--border); color:var(--secondary); font-size:13px; font-weight:700;">조건에 맞는 시험지가 없습니다.</div>'}
            </div>
        `;
    }

    const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const recent = exams.filter(e => String(e.latestDate || '') >= cutoff);
    const olderCount = exams.length - recent.length;
    const gradeCounts = new Map();
    recent.forEach(e => {
        const g = e.grade || '미지정';
        gradeCounts.set(g, (gradeCounts.get(g) || 0) + 1);
    });
    const gradeKeys = Array.from(gradeCounts.keys())
        .sort((a, b) => reportCenterGradeRank(a) - reportCenterGradeRank(b) || String(a).localeCompare(String(b), 'ko'));
    const activeGrade = search.grade || '';
    const chip = (label, val, count, active) => `
        <button type="button" onclick="reportCenterSetHubSearch('grade', '${escapeReportJsString(val)}')"
                style="font-size:12px; font-weight:800; padding:6px 12px; border-radius:999px; cursor:pointer; ${active ? 'background:var(--primary); color:#fff; border:1px solid var(--primary);' : 'background:var(--surface); border:1px solid var(--border); color:var(--secondary);'}">${reportCenterEscape(label)} ${count}</button>
    `;
    const chipsHtml = `
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${chip('전체', '', recent.length, !activeGrade)}
            ${gradeKeys.map(g => chip(g === '미지정' ? '미지정' : g, g, gradeCounts.get(g), activeGrade === g)).join('')}
        </div>
    `;
    const shown = activeGrade ? recent.filter(e => (e.grade || '미지정') === activeGrade) : recent;
    const shownByGrade = new Map();
    shown.forEach(e => {
        const g = e.grade || '미지정';
        if (!shownByGrade.has(g)) shownByGrade.set(g, []);
        shownByGrade.get(g).push(e);
    });
    const shownGradeKeys = Array.from(shownByGrade.keys())
        .sort((a, b) => reportCenterGradeRank(a) - reportCenterGradeRank(b) || String(a).localeCompare(String(b), 'ko'));
    const recentSectionsHtml = shownGradeKeys.length
        ? shownGradeKeys.map(g => reportCenterRenderExamHubSection(g === '미지정' ? '학년 미지정' : g, shownByGrade.get(g).sort(byDateDescTitle), studentId)).join('')
        : '<div style="padding:18px; border-radius:12px; background:var(--bg); border:1px dashed var(--border); color:var(--secondary); font-size:13px; font-weight:700;">최근 1개월 시험지가 없습니다. 위 검색으로 과거 시험지를 찾으세요.</div>';
    const archiveNote = olderCount > 0
        ? `<div style="display:flex; align-items:center; gap:8px; padding:12px 14px; border:1px dashed var(--border); border-radius:12px; color:var(--secondary); font-size:12px; font-weight:700;">1개월 이전 시험지 ${olderCount}개는 위 검색으로 찾을 수 있습니다.</div>`
        : '';
    return `
        <div style="display:flex; flex-direction:column; gap:14px;">
            ${searchBar}
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <span style="font-size:11px; font-weight:800; padding:3px 9px; border-radius:999px; background:var(--surface-2); border:1px solid var(--border); color:var(--secondary);">최근 1개월</span>
            </div>
            ${chipsHtml}
            ${recentSectionsHtml}
            ${archiveNote}
        </div>
    `;
}

function reportCenterBuildLocalQuestionRates(sessions, questionNos = new Set()) {
    const wrongBySession = new Map(sessions.map(session => [String(session.id), new Set()]));
    for (const row of state.db.wrong_answers || []) {
        const wrong = wrongBySession.get(String(row.session_id));
        const no = String(row.question_no ?? row.questionNo ?? row.question_id ?? row.questionId ?? '').trim();
        if (!wrong || !no) continue;
        wrong.add(no);
        questionNos.add(no);
    }
    const marksBySession = new Map(sessions.map(session => [String(session.id), new Map()]));
    for (const row of state.db.assessment_result_items || []) {
        marksBySession.get(String(row.session_id))?.set(String(row.order_no), row);
    }
    const prepared = sessions.map(session => {
        const questionCount = Number(session.question_count);
        const count = Number.isSafeInteger(questionCount) && questionCount > 0 ? questionCount : 0;
        const unchecked = Array.isArray(session.unchecked_question_nos)
            ? new Set(session.unchecked_question_nos.map(String)) : null;
        for (let no = 1; no <= count; no++) questionNos.add(String(no));
        unchecked?.forEach(no => questionNos.add(no));
        return { count, unchecked, provisional: session.scoring_status === 'provisional',
            marks: marksBySession.get(String(session.id)), wrong: wrongBySession.get(String(session.id)) };
    });
    const result = new Map();
    for (const questionNo of Array.from(questionNos).sort(reportCenterQuestionNoCompare)) {
        let takers = 0;
        let wrongCount = 0, partialCount = 0, earned = 0, cap = 0;
        for (const { count, unchecked, provisional, wrong, marks } of prepared) {
            if ((count && Number(questionNo) > count) || unchecked?.has(questionNo)) continue;
            const mark = marks.get(questionNo);
            if (mark?.result_status === 'unchecked') continue;
            const graded = ['correct', 'wrong', 'partial'].includes(mark?.result_status);
            const isWrong = graded ? mark.result_status !== 'correct' : wrong.has(questionNo);
            if (mark?.result_status === 'partial') partialCount++;
            if (graded && Number.isInteger(mark.earned_x100) && mark.cap_x100 > 0) {
                earned += mark.earned_x100;
                cap += mark.cap_x100;
            }
            if (provisional && !unchecked && !graded && !isWrong) continue;
            takers++;
            if (isWrong) wrongCount++;
        }
        const precision = cap ? 100 : 1;
        result.set(questionNo, { questionNo, takers, wrongCount, partialCount,
            correctRate: takers ? Math.round(100 * precision * (takers - wrongCount) / takers) / precision : null,
            earnedRate: cap ? Math.round(10000 * earned / cap) / 100 : null });
    }
    return result;
}

function reportCenterBuildCohortRates(archiveFile) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    const sessions = (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .filter(session => reportCenterNormalizeExamAnalysisArchiveKey(session.archive_file || session.archiveFile || '') === archiveKey);
    const cohort = reportCenterGetGroupCohortSummary({ sessions });
    if (cohort.source === 'cohort' && (cohort.questionStats || []).length) {
        return {
            archiveFile: archiveKey,
            source: 'cohort',
            label: '학원 전체',
            takers: cohort.gradeExamCount || sessions.length,
            rows: cohort.questionStats.map(row => ({
                questionNo: row.questionNo,
                takers: row.takers ?? cohort.gradeExamCount ?? sessions.length,
                wrongCount: row.wrongCount,
                partialCount: row.partialCount,
                correctRate: row.correctRate,
                earnedRate: row.earnedRate
            }))
        };
    }
    const blueprints = (Array.isArray(state?.db?.exam_blueprints) ? state.db.exam_blueprints : [])
        .filter(bp => reportCenterNormalizeExamAnalysisArchiveKey(bp.archive_file || bp.archiveFile || '') === archiveKey);
    const questionNos = new Set();
    blueprints.forEach(bp => {
        const qNo = String(bp.question_no ?? bp.questionNo ?? bp.no ?? '').trim();
        if (qNo) questionNos.add(qNo);
    });
    return { archiveFile: archiveKey, source: 'local', label: '담당 반 기준', takers: sessions.length,
        rows: Array.from(reportCenterBuildLocalQuestionRates(sessions, questionNos).values()) };
}

function reportCenterQuestionNoCompare(a, b) {
    return Number(a) - Number(b) || String(a).localeCompare(String(b), 'ko');
}

function reportCenterReadCachedArchiveBank(archiveFile) {
    const cache = typeof reportCenterArchiveBankCache === 'function' ? reportCenterArchiveBankCache() : {};
    const candidates = new Set(reportCenterArchiveKeyCandidates(archiveFile));
    const info = reportCenterNormalizeArchiveFile(archiveFile || '');
    [info.url, info.path, info.original].filter(Boolean).forEach(value => candidates.add(value));
    for (const key of candidates) {
        const payload = cache[key];
        if (payload && Array.isArray(payload.list)) return payload;
    }
    return null;
}

function reportCenterGetCachedArchiveQuestion(archiveFile, questionNo) {
    const payload = reportCenterReadCachedArchiveBank(archiveFile);
    return reportCenterFindQuestionInBank(payload?.list || [], questionNo);
}

function reportCenterEnsureQuestionTypeMetadataLoaded(archiveFile) {
    if (!globalThis.DiagnosticReportData?.getQuestionTypeLabel || typeof fetch !== 'function') return;
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    if (!archiveKey || (reportCenterReadCachedArchiveBank(archiveKey)?.ok && reportCenterQuestionTypeLabels)) return;
    const loads = window.AP_REPORT_QUESTION_TYPE_LOADS || (window.AP_REPORT_QUESTION_TYPE_LOADS = {});
    if (loads[archiveKey]) return;
    loads[archiveKey] = 'loading';
    void reportCenterFetchArchiveBankByFile(archiveKey).then(payload => {
        loads[archiveKey] = payload?.ok ? 'ready' : 'error';
        const nav = reportCenterNavState();
        if (payload?.ok && nav.level === 'exam' &&
            reportCenterNormalizeExamAnalysisArchiveKey(nav.archiveFile) === archiveKey) {
            openReportCenterRefresh();
        }
    }).catch(() => { loads[archiveKey] = 'error'; });
}

function reportCenterExtractQuestionPoints(bp = {}, archiveQuestion = null) {
    const grading = globalThis.ArchiveExamGrading;
    const question = {
        ...bp,
        ...archiveQuestion,
        content: archiveQuestion?.content || archiveQuestion?.contentText || archiveQuestion?.question || bp.content || bp.content_text
    };
    const cap = grading?.displayPointsX100(question);
    return cap == null ? '-' : `${grading.formatPoints(cap)}점`;
}

function reportCenterLevelClass(level) {
    const value = String(level || '').trim();
    const bucket = /^([1-5])단계$/.exec(value);
    if (bucket) return ['low', 'midlow', 'mid', 'high', 'top'][Number(bucket[1]) - 1];
    if (/최상|매우\s*어려|top/i.test(value)) return 'top';
    if (/상|어려|high/i.test(value)) return 'high';
    if (/중하|mid\s*low/i.test(value)) return 'midlow';
    if (/중|보통|mid/i.test(value)) return 'mid';
    return 'low';
}

function reportCenterBuildQuestionWrongGroups(archiveFile, questionNo) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    const sessions = (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .filter(session => reportCenterNormalizeExamAnalysisArchiveKey(session.archive_file || session.archiveFile || '') === archiveKey);
    const sessionById = new Map(sessions.map(session => [String(session.id), session]));
    const students = Array.isArray(state?.db?.students) ? state.db.students : [];
    const groups = new Map();
    (Array.isArray(state?.db?.wrong_answers) ? state.db.wrong_answers : []).forEach(row => {
        if (!sessionById.has(String(row.session_id))) return;
        const qNo = String(row.question_no ?? row.questionNo ?? row.question_id ?? row.questionId ?? '').trim();
        if (qNo !== String(questionNo)) return;
        const session = sessionById.get(String(row.session_id));
        const student = students.find(item => String(item.id) === String(session.student_id));
        const classId = reportCenterGetClassIdForSession(session);
        const className = reportCenterGetClassName(classId);
        if (!groups.has(classId)) groups.set(classId, { classId, className, names: [] });
        groups.get(classId).names.push(student?.name || session.student_name || session.student_id || '학생');
    });
    return Array.from(groups.values()).map(group => ({
        ...group,
        names: Array.from(new Set(group.names)).sort((a, b) => String(a).localeCompare(String(b), 'ko'))
    })).filter(group => group.names.length);
}

function reportCenterBuildClassQuestionRates(archiveFile, classId) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    if (!classId) return new Map();
    const sessions = (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .filter(session => reportCenterNormalizeExamAnalysisArchiveKey(session.archive_file || session.archiveFile || '') === archiveKey)
        .filter(session => String(reportCenterGetClassIdForSession(session)) === String(classId));
    return reportCenterBuildLocalQuestionRates(sessions);
}

function reportCenterBuildExamAnalysisTableRows(archiveFile, opts = {}) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    const candidates = new Set(reportCenterArchiveKeyCandidates(archiveFile));
    const reviews = reportCenterGetExamReviews(archiveKey);
    const rates = reportCenterBuildCohortRates(archiveKey);
    const ratesByQuestion = new Map((rates.rows || []).map(row => [String(row.questionNo), row]));
    const classRates = reportCenterBuildClassQuestionRates(archiveKey, opts.classId || '');
    const blueprints = (Array.isArray(state?.db?.exam_blueprints) ? state.db.exam_blueprints : [])
        .filter(bp => candidates.has(String(bp.archive_file || bp.archiveFile || '').trim()) || candidates.has(reportCenterNormalizeExamAnalysisArchiveKey(bp.archive_file || bp.archiveFile || '')));
    const questionNos = new Set();
    blueprints.forEach(bp => {
        const qNo = String(bp.question_no ?? bp.questionNo ?? bp.no ?? '').trim();
        if (qNo) questionNos.add(qNo);
    });
    ratesByQuestion.forEach((_, qNo) => questionNos.add(qNo));
    reviews.byQuestion.forEach((_, qNo) => questionNos.add(qNo));
    (reportCenterReadCachedArchiveBank(archiveKey)?.list || []).forEach((question, index) => {
        questionNos.add(String(reportCenterGetQuestionNoValue(question, index)));
    });
    return Array.from(questionNos).sort(reportCenterQuestionNoCompare).map(questionNo => {
        const bp = blueprints.find(row => String(row.question_no ?? row.questionNo ?? row.no ?? '').trim() === questionNo) || {};
        const review = reviews.byQuestion.get(questionNo) || null;
        const reviewData = reportCenterParseReviewJson(review?.review_text || review?.reviewText || '') || {};
        const rate = ratesByQuestion.get(questionNo) || { correctRate: null, wrongCount: 0, takers: rates.takers || 0 };
        const archiveQuestion = reportCenterGetCachedArchiveQuestion(archiveKey, questionNo);
        const hasReview = !!String(review?.review_text || review?.reviewText || '').trim();
        const concept = reviewData.concept || reportCenterFirstSentence(reviewData.asks) || bp.concept || bp.concept_text || bp.standard_unit || bp.standardUnit || '';
        const typeFields = reportCenterQuestionTypeFields(archiveQuestion, { ...bp, sourceArchiveFile: archiveKey });
        const questionType = typeFields.questionType || reviewData.questionType || '';
        const classRate = classRates.get(questionNo) || null;
        const percent = value => value == null || String(value).trim() === '' || !Number.isFinite(Number(value))
            ? null : Math.round(Number(value));
        const correctRate = percent(rate.correctRate);
        const classCorrectRate = percent(classRate?.correctRate);
        const sourceBucket = Number(archiveQuestion?.difficultyBucket ?? bp.difficultyBucket);
        const level = Number.isInteger(sourceBucket) && sourceBucket >= 1 && sourceBucket <= 5 ? `${sourceBucket}단계`
            : archiveQuestion?.level || archiveQuestion?.difficulty || reviewData.level || reviewData.difficulty ||
                bp.level || bp.difficulty || bp.question_level || reportCenterGetQuestionDifficultyLabel(correctRate);
        return {
            ...typeFields,
            questionNo,
            questionType,
            level,
            levelClass: reportCenterLevelClass(level),
            unit: archiveQuestion?.standardUnit || bp.standard_unit || bp.standardUnit || bp.unit || bp.unit_name || bp.chapter || '단원 미지정',
            concept,
            points: reportCenterExtractQuestionPoints(bp, archiveQuestion),
            correctRate: Number.isFinite(correctRate) ? correctRate : null,
            wrongCount: Number(rate.wrongCount) || 0,
            classCorrectRate: Number.isFinite(classCorrectRate) ? classCorrectRate : null,
            classWrongCount: Number(classRate?.wrongCount) || 0,
            needsClassBoost: Number.isFinite(correctRate) && Number.isFinite(classCorrectRate) && correctRate - classCorrectRate >= 20,
            tag: reportCenterResolveErrorTag(reviewData, Number.isFinite(correctRate) ? correctRate : null),
            answer: review?.answer || bp.answer || archiveQuestion?.answer || '-',
            content: archiveQuestion?.content || archiveQuestion?.contentText || bp.content || bp.content_text || '',
            choices: Array.isArray(archiveQuestion?.choices) ? archiveQuestion.choices : (Array.isArray(bp.choices) ? bp.choices : []),
            reviewData,
            hasReview,
            isAi: reviewData.source === 'ai',
            wrongGroups: reportCenterBuildQuestionWrongGroups(archiveKey, questionNo)
        };
    });
}

function reportCenterBuildWrongGroupChips(groups = []) {
    if (!groups.length) return '<span class="aprc-qtable-muted">오답 학생 없음</span>';
    return groups.map(group => {
        const names = group.names.length > 8 ? `${group.names.slice(0, 6).join(' ')} (${group.names.length}명)` : group.names.join(' ');
        return `<span class="aprc-qtable-chip">${reportCenterEscape(group.className)} · ${reportCenterEscape(names)}</span>`;
    }).join('');
}

function reportCenterBuildExamAnalysisDetailHtml(row, opts = {}) {
    const data = row.reviewData || {};
    const teach = opts.showTeach === false ? '' : (data.teach || '');
    const items = [
        ...(opts.includeContent ? [['문항 원문', [row.content, ...(row.choices || []).map((choice, index) => `${index + 1}. ${choice}`)].filter(Boolean).join('\n') || '-']] : []),
        ['묻는 것', data.asks || row.concept || '분석 대기'],
        ['함정', data.trap || '분석 대기'],
        ['풀이 포인트', data.key || '분석 대기'],
        ['지도 포인트', teach || '분석 대기'],
        ['정답', row.answer || '-']
    ];
    return `
        <div class="aprc-qtable-detail-panel">
            <div class="aprc-qtable-detail-grid">
                ${items.map(([label, body]) => `
                    <div class="aprc-qtable-detail-item">
                        <span class="aprc-qtable-detail-label">${reportCenterEscape(label)}</span>
                        <div class="aprc-qtable-detail-body">${reportCenterArchiveTextToHtml(reportCenterNormalizeMathText(body))}</div>
                    </div>
                `).join('')}
            </div>
            <div class="aprc-qtable-detail-item">
                <span class="aprc-qtable-detail-label">오답 학생 명단</span>
                <div class="aprc-qtable-wrong-groups">${reportCenterBuildWrongGroupChips(row.wrongGroups)}</div>
            </div>
        </div>
    `;
}

function reportCenterBuildExamAnalysisTableHtml(archiveFile, opts = {}) {
    const rows = Array.isArray(opts.rows) ? opts.rows : reportCenterBuildExamAnalysisTableRows(archiveFile, opts);
    if (!rows.length) return '<div class="aprc-qtable-empty">문항 분석표로 표시할 문항이 없습니다.</div>';
    return `
        <div class="aprc-qtable-wrap" data-aprc-qtable>
            <table class="aprc-qtable">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>유형</th>
                        <th>난도</th>
                        <th>단원</th>
                        <th>출제의도·개념</th>
                        <th>배점</th>
                        <th>전체 응시 정답률</th>
                        <th>오답</th>
                        <th>태그</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows.map(row => {
                        const rate = row.correctRate == null ? '—' : `${Math.round(row.correctRate)}%`;
                        const barWidth = row.correctRate === null ? 0 : Math.round(Math.max(0, Math.min(100, row.correctRate)) / 5) * 5;
                        const classLine = row.classCorrectRate === null ? '' : `<span class="aprc-qtable-rate-sub">우리 반 ${row.classCorrectRate}%</span>`;
                        const concept = row.hasReview ? (row.concept || '분석 대기') : '분석 대기';
                        return `
                            <tr class="aprc-qtable-row ${row.needsClassBoost ? 'aprc-qtable-row--boost' : ''}" data-qtable-row="${reportCenterAttr(row.questionNo)}">
                                <td><button type="button" class="aprc-qtable-toggle" data-qtable-toggle aria-expanded="${opts.expandAll ? 'true' : 'false'}" aria-label="${reportCenterAttr(row.questionNo)}번 분석 펼치기">▶</button> ${reportCenterEscape(row.questionNo)}</td>
                                <td><span class="aprc-qtable-type">${reportCenterEscape(reportCenterQuestionTypeLabel(row))}</span>${row.questionType ? `<span class="aprc-qtable-format">${reportCenterEscape(row.questionType)}</span>` : ''}</td>
                                <td><span class="aprc-qtable-chip aprc-qtable-level--${reportCenterAttr(row.levelClass)}">${reportCenterEscape(row.level || '-')}</span></td>
                                <td><span class="aprc-qtable-concept-text">${reportCenterEscape(row.unit || '-')}</span></td>
                                <td><span class="aprc-qtable-concept"><span class="aprc-qtable-concept-text ${row.hasReview ? '' : 'aprc-qtable-muted'}">${reportCenterArchiveTextToHtml(reportCenterNormalizeMathText(concept))}</span>${row.isAi ? '<span class="aprc-qtable-ai">AI</span>' : ''}${row.needsClassBoost ? '<span class="aprc-qtable-ai">수업 보강</span>' : ''}</span></td>
                                <td>${reportCenterEscape(row.points || '-')}</td>
                                <td><span class="aprc-qtable-rate"><span class="aprc-qtable-rate-text">전체 ${reportCenterEscape(rate)}</span>${classLine}<span class="aprc-qtable-bar"><span class="aprc-qtable-bar-fill--${barWidth}"></span></span></span></td>
                                <td>${reportCenterEscape(row.wrongCount)}</td>
                                <td><span class="aprc-qtable-chip">${reportCenterEscape(row.tag || '-')}</span></td>
                            </tr>
                            <tr class="aprc-qtable-detail" data-qtable-detail="${reportCenterAttr(row.questionNo)}" ${opts.expandAll ? '' : 'hidden'}>
                                <td colspan="9">${reportCenterBuildExamAnalysisDetailHtml(row, opts)}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function reportCenterBuildExamAnalysisPrintDocument(archiveFile, opts = {}) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    const group = reportCenterGetSchoolExamGroupByKey(archiveKey);
    const hub = reportCenterBuildExamHubList().find(row => row.archiveFile === archiveKey) || { title: archiveKey, school: '', grade: '' };
    const sessions = group?.sessions || (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .filter(session => reportCenterNormalizeExamAnalysisArchiveKey(session.archive_file || session.archiveFile || '') === archiveKey);
    const scores = sessions.map(reportCenterOfficialExamScore).filter(Number.isFinite);
    const avg = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : null;
    const rows = reportCenterBuildExamAnalysisTableRows(archiveKey, opts);
    const unitCounts = new Map();
    const levelCounts = new Map();
    rows.forEach(row => {
        unitCounts.set(row.unit || '단원 미지정', (unitCounts.get(row.unit || '단원 미지정') || 0) + 1);
        levelCounts.set(row.level || '난도 미지정', (levelCounts.get(row.level || '난도 미지정') || 0) + 1);
    });
    const summaryList = counts => Array.from(counts.entries())
        .map(([label, count]) => `<span class="aprc-print-pill">${reportCenterEscape(label)} ${count}</span>`)
        .join('');
    return `
        <main class="aprc-exam-analysis-print" data-report-exam-analysis-print="${reportCenterAttr(archiveKey)}">
            <header class="aprc-print-head">
                <div class="aprc-print-brand">AP MATH REPORT</div>
                <h1>${reportCenterEscape(hub.title || archiveKey)} 분석표</h1>
                <p>${reportCenterEscape([hub.school, hub.grade].filter(Boolean).join(' · ') || archiveKey)} · 응시 ${sessions.length}명 · 전체 평균 ${avg === null ? '-' : `${avg}점`} · 작성일 ${reportArchiveToday()}</p>
            </header>
            <section class="aprc-print-summary">
                <div><strong>단원 분포</strong><div>${summaryList(unitCounts) || '<span class="aprc-print-muted">단원 정보 없음</span>'}</div></div>
                <div><strong>난도 분포</strong><div>${summaryList(levelCounts) || '<span class="aprc-print-muted">난도 정보 없음</span>'}</div></div>
            </section>
            ${reportCenterBuildExamAnalysisTableHtml(archiveKey, { ...opts, rows, expandAll: true, showTeach: opts.showTeach !== false, includeContent: !!opts.includeContent })}
        </main>
    `;
}

function reportCenterBuildExamAnalysisPrintShell(bodyHtml) {
    return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>학교시험 분석표 PDF</title>
<style>
    @page { size:A4; margin:12mm; }
    * { box-sizing:border-box; }
    html, body { margin:0; padding:0; background:#fff; color:#111827; }
    body { font-family:Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; font-size:11px; line-height:1.45; }
    .aprc-exam-analysis-print { max-width:186mm; margin:0 auto; padding:0; }
    .aprc-print-head { margin-bottom:8mm; border-bottom:2px solid #111827; padding-bottom:5mm; break-inside:avoid; page-break-inside:avoid; }
    .aprc-print-brand { font-size:10px; font-weight:900; color:#2563eb; letter-spacing:0.08em; }
    .aprc-print-head h1 { margin:2mm 0 1mm; font-size:20px; line-height:1.2; }
    .aprc-print-head p { margin:0; color:#475569; font-weight:700; }
    .aprc-print-summary { display:grid; grid-template-columns:1fr 1fr; gap:3mm; margin-bottom:5mm; break-inside:avoid; page-break-inside:avoid; }
    .aprc-print-summary > div { border:1px solid #dbe3ef; border-radius:8px; padding:3mm; }
    .aprc-print-summary strong { display:block; margin-bottom:2mm; font-size:11px; }
    .aprc-print-pill, .aprc-qtable-chip, .aprc-qtable-ai { display:inline-flex; align-items:center; margin:0 1.5mm 1.5mm 0; padding:1.2mm 2mm; border-radius:999px; background:#eef2ff; color:#1d4ed8; font-size:9px; font-weight:900; }
    .aprc-print-muted, .aprc-qtable-muted { color:#64748b; }
    .aprc-qtable-wrap { overflow:visible; border:0; }
    .aprc-qtable { width:100%; border-collapse:collapse; table-layout:fixed; font-size:9.5px; }
    .aprc-qtable th { padding:2mm 1.2mm; border:1px solid #cbd5e1; background:#f1f5f9; color:#334155; text-align:left; font-weight:900; }
    .aprc-qtable th:nth-child(1) { width:6%; }
    .aprc-qtable th:nth-child(2) { width:23%; }
    .aprc-qtable th:nth-child(3) { width:9%; }
    .aprc-qtable th:nth-child(4) { width:13%; }
    .aprc-qtable th:nth-child(6) { width:6%; }
    .aprc-qtable th:nth-child(7) { width:11%; }
    .aprc-qtable th:nth-child(8) { width:6%; }
    .aprc-qtable th:nth-child(9) { width:8%; }
    .aprc-qtable td { padding:1.8mm 1.2mm; border:1px solid #dbe3ef; vertical-align:top; }
    .aprc-qtable-type { display:block; font-weight:800; line-height:1.5; word-break:keep-all; overflow-wrap:anywhere; }
    .aprc-qtable-format { display:block; margin-top:1mm; color:#64748b; }
    .aprc-qtable thead { display:table-header-group; }
    .aprc-qtable tbody { display:table-row-group; }
    .aprc-qtable tr, .aprc-qtable-detail, .aprc-qtable-detail-panel, .aprc-qtable-detail-item { break-inside:avoid; page-break-inside:avoid; }
    .aprc-qtable-toggle { display:none; }
    .aprc-qtable-concept { display:flex; gap:1.5mm; align-items:center; }
    .aprc-qtable-concept-text { white-space:normal; word-break:keep-all; overflow-wrap:anywhere; font-weight:800; }
    .aprc-qtable-rate-text, .aprc-qtable-rate-sub { display:block; font-weight:900; white-space:nowrap; }
    .aprc-qtable-rate-sub { color:#64748b; font-size:9px; }
    .aprc-qtable-bar { display:block; height:1.3mm; margin-top:1mm; border-radius:999px; background:#e2e8f0; overflow:hidden; }
    .aprc-qtable-bar > span { display:block; height:100%; background:#2563eb; }
    .aprc-qtable-bar-fill--0 { width:0%; } .aprc-qtable-bar-fill--5 { width:5%; } .aprc-qtable-bar-fill--10 { width:10%; } .aprc-qtable-bar-fill--15 { width:15%; } .aprc-qtable-bar-fill--20 { width:20%; } .aprc-qtable-bar-fill--25 { width:25%; } .aprc-qtable-bar-fill--30 { width:30%; } .aprc-qtable-bar-fill--35 { width:35%; } .aprc-qtable-bar-fill--40 { width:40%; } .aprc-qtable-bar-fill--45 { width:45%; } .aprc-qtable-bar-fill--50 { width:50%; } .aprc-qtable-bar-fill--55 { width:55%; } .aprc-qtable-bar-fill--60 { width:60%; } .aprc-qtable-bar-fill--65 { width:65%; } .aprc-qtable-bar-fill--70 { width:70%; } .aprc-qtable-bar-fill--75 { width:75%; } .aprc-qtable-bar-fill--80 { width:80%; } .aprc-qtable-bar-fill--85 { width:85%; } .aprc-qtable-bar-fill--90 { width:90%; } .aprc-qtable-bar-fill--95 { width:95%; } .aprc-qtable-bar-fill--100 { width:100%; }
    .aprc-qtable-detail td { background:#f8fafc; }
    .aprc-qtable-detail-grid { display:grid; grid-template-columns:1fr 1fr; gap:2mm; }
    .aprc-qtable-detail-item { border:1px solid #e2e8f0; border-radius:6px; padding:2mm; background:#fff; }
    .aprc-qtable-detail-label { display:block; margin-bottom:1mm; color:#64748b; font-size:9px; font-weight:900; }
    .aprc-qtable-detail-body { font-size:10px; font-weight:700; overflow-wrap:anywhere; }
    .aprc-qtable-wrong-groups { display:flex; flex-wrap:wrap; gap:1.5mm; }
    @media print {
        html, body { background:#fff !important; }
        .aprc-exam-analysis-print { width:100% !important; max-width:186mm !important; }
        thead { display:table-header-group !important; }
        tr, .aprc-qtable-detail, .aprc-qtable-detail-panel, .aprc-qtable-detail-item { break-inside:avoid !important; page-break-inside:avoid !important; }
    }
</style>
<script>
    window.__AP_REPORT_PRINT_TRIGGERED = false;
    window.__AP_REPORT_TRIGGER_PRINT = function() {
        if (window.__AP_REPORT_PRINT_TRIGGERED) return;
        window.__AP_REPORT_PRINT_TRIGGERED = true;
        setTimeout(function() { try { window.focus(); } catch (e) {} window.print(); }, 200);
    };
    window.MathJax = {
        tex: { inlineMath: [['$', '$'], ['\\\\(', '\\\\)']], displayMath: [['$$', '$$'], ['\\\\[', '\\\\]']] },
        svg: { fontCache: 'global' },
        startup: { pageReady: function() { return MathJax.startup.defaultPageReady().then(window.__AP_REPORT_TRIGGER_PRINT).catch(window.__AP_REPORT_TRIGGER_PRINT); } }
    };
</script>
<script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-svg.js" onerror="setTimeout(window.__AP_REPORT_TRIGGER_PRINT, 2500)"></script>
</head>
<body>
${bodyHtml}
<script>window.addEventListener('load', function(){ setTimeout(function(){ if (!window.__AP_REPORT_PRINT_TRIGGERED) window.__AP_REPORT_TRIGGER_PRINT(); }, 5000); });<\/script>
</body>
</html>`;
}

async function reportCenterOpenExamAnalysisPrintView(archiveFile, options = {}) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    const win = window.open('', '_blank');
    if (!win) {
        toast('팝업 차단을 해제한 뒤 다시 시도하세요.', 'warn');
        return null;
    }
    win.opener = null;
    // Open during the click, then wait for the type metadata even without question text.
    try { await reportCenterFetchArchiveBankByFile(archiveKey); } catch (e) { console.warn('[reportCenterOpenExamAnalysisPrintView] archive preload failed:', e); }
    const html = reportCenterBuildExamAnalysisPrintShell(reportCenterBuildExamAnalysisPrintDocument(archiveKey, options));
    win.document.open();
    win.document.write(html);
    win.document.close();
    return html;
}

async function reportCenterBuildSchoolExamArchiveAiPayload(archiveFile) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    try { await reportCenterFetchArchiveBankByFile(archiveKey); } catch (e) {}
    const group = reportCenterGetSchoolExamGroupByKey(archiveKey);
    const hub = reportCenterBuildExamHubList().find(row => row.archiveFile === archiveKey) || {};
    const rows = reportCenterBuildExamAnalysisTableRows(archiveKey);
    return {
        reportType: 'exam_archive_analysis',
        generatedFrom: 'AP_MATH_OS_SCHOOL_EXAM_ARCHIVE_ANALYSIS',
        archive_file: archiveKey,
        exam: {
            title: hub.title || group?.title || archiveKey,
            school: hub.school || group?.school || '',
            grade: hub.grade || group?.grade || '',
            takers: hub.takers || group?.takers || 0
        },
        instructions: [
            '문항별 JSON을 생성한다.',
            `tag는 ${reportCenterErrorTags().join('|')} 중 하나만 사용한다.`,
            '사람이 검수하기 쉬운 자연스러운 한국어 문장으로 작성한다.',
            '채점 메모 말투, 학부모 안내 말투, 책임 전가 표현을 쓰지 않는다.',
            '응답은 questions 배열 또는 JSON 배열로만 구성하고 각 항목은 questionNo, concept, tag, asks, trap, key, teach를 포함한다.'
        ].join('\n'),
        questions: rows.map(row => ({
            questionNo: row.questionNo,
            unit: row.unit,
            content: row.content || '',
            choices: row.choices || [],
            answer: row.answer || '',
            correctRate: row.correctRate,
            wrongCount: row.wrongCount,
            hasReview: row.hasReview
        }))
    };
}

function reportCenterParseArchiveAiResponse(payload) {
    let source = payload;
    if (typeof source === 'string') {
        const text = source.trim().replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
        try { source = JSON.parse(text); } catch (e) { return { overview: '', questions: [] }; }
    }
    if (source?.analysis) source = source.analysis;
    if (typeof source === 'string') return reportCenterParseArchiveAiResponse(source);
    const questions = Array.isArray(source)
        ? source
        : Array.isArray(source?.questions) ? source.questions
        : Array.isArray(source?.reviews) ? source.reviews
        : Array.isArray(source?.items) ? source.items
        : [];
    const overview = source?.overview_text || source?.overview || source?.summary || '';
    return { overview, questions };
}

function reportCenterNormalizeArchiveAiQuestion(item = {}) {
    const questionNo = String(item.questionNo ?? item.question_no ?? item.no ?? '').trim();
    if (!questionNo) return null;
    const allowedTags = new Set(reportCenterErrorTags());
    const tag = allowedTags.has(String(item.tag || '').trim()) ? String(item.tag).trim() : '개념 재정리';
    const result = {
        questionNo,
        concept: String(item.concept || '').trim(),
        tag,
        asks: String(item.asks || item.ask || '').trim(),
        trap: String(item.trap || '').trim(),
        key: String(item.key || item.solutionKey || '').trim(),
        teach: String(item.teach || item.teaching || '').trim(),
        source: 'ai'
    };
    return result.concept || result.asks || result.trap || result.key || result.teach ? result : null;
}

async function reportCenterPersistExamAnalysisToServer(archiveFile, reviews = [], meta = null) {
    if (typeof api === 'undefined' || !api || typeof api.post !== 'function') return null;
    try {
        return await api.post('exam-analysis', {
            archive_file: reportCenterNormalizeExamAnalysisArchiveKey(archiveFile),
            ...(meta ? { meta } : {}),
            reviews
        });
    } catch (e) {
        console.warn('[reportCenterPersistExamAnalysisToServer] failed:', e);
        return null;
    }
}

async function reportCenterRequestSchoolExamArchiveAiAnalysis(archiveFile, buttonEl = null, options = {}) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    if (!archiveKey) {
        toast('분석할 시험지를 찾지 못했습니다.', 'warn');
        return { saved: 0, skipped: 0 };
    }
    const rows = reportCenterBuildExamAnalysisTableRows(archiveKey);
    const emptyRows = rows.filter(row => !row.hasReview);
    if (!emptyRows.length && !options.overwrite) {
        if (typeof confirm === 'function' && confirm('모든 문항에 분석이 있습니다. 기존 분석을 덮어쓰고 다시 생성할까요?')) {
            options = { ...options, overwrite: true };
        } else {
            toast('모든 문항에 분석이 있습니다.', 'info');
            return { saved: 0, skipped: rows.length };
        }
    }
    if (typeof api === 'undefined' || !api || typeof api.post !== 'function') {
        toast('AI 분석 API가 연결되어 있지 않습니다.', 'warn');
        return { saved: 0, skipped: 0 };
    }
    if (typeof setButtonBusy === 'function' && buttonEl) setButtonBusy(buttonEl, true, '분석 중');
    try {
        const payload = await reportCenterBuildSchoolExamArchiveAiPayload(archiveKey);
        const response = await api.post('ai/report-analysis', payload);
        if (!response || response.success === false) throw new Error(response?.message || response?.error || '시험지 분석 실패');
        const parsed = reportCenterParseArchiveAiResponse(response.analysis || response.data || response);
        const existing = reportCenterGetExamReviews(archiveKey);
        const reviewPayloads = [];
        let saved = 0;
        let skipped = 0;
        parsed.questions.map(reportCenterNormalizeArchiveAiQuestion).filter(Boolean).forEach(item => {
            const current = existing.byQuestion.get(String(item.questionNo));
            const hasHumanOrSaved = !!String(current?.review_text || current?.reviewText || '').trim();
            if (hasHumanOrSaved && !options.overwrite) {
                skipped += 1;
                return;
            }
            const reviewText = JSON.stringify(item);
            reportCenterUpsertExamReview(archiveKey, item.questionNo, {
                review_text: reviewText,
                answer: current?.answer || '',
                concept: item.concept,
                error_tag: item.tag,
                updated_by: 'ai'
            });
            reviewPayloads.push({ question_no: item.questionNo, review_text: reviewText, answer: current?.answer || '' });
            saved += 1;
        });
        const meta = reportCenterGetExamReviews(archiveKey).meta;
        const overviewText = String(parsed.overview || '').trim();
        const metaPatch = overviewText && !String(meta?.overview_text || '').trim() ? { overview_text: overviewText } : null;
        if (metaPatch) reportCenterUpsertExamMeta(archiveKey, metaPatch);
        if (reviewPayloads.length || metaPatch) reportCenterPersistExamAnalysisToServer(archiveKey, reviewPayloads, metaPatch);
        toast(`시험지 문항분석 ${saved}건을 반영했습니다.`, 'success');
        if (typeof openReportCenterModal === 'function') {
            try {
                const nav = typeof reportCenterNavState === 'function' ? reportCenterNavState() : null;
                openReportCenterModal(nav?.studentId || '', 'daily', { forceDrilldown: true });
            } catch (renderError) {
                console.warn('[reportCenterRequestSchoolExamArchiveAiAnalysis] refresh failed:', renderError);
            }
        }
        return { saved, skipped };
    } catch (e) {
        console.error('[reportCenterRequestSchoolExamArchiveAiAnalysis] failed:', e);
        toast('시험지 프리미엄 문항분석에 실패했습니다.', 'warn');
        return { saved: 0, skipped: 0, error: e };
    } finally {
        if (typeof setButtonBusy === 'function' && buttonEl) setButtonBusy(buttonEl, false);
    }
}

function reportCenterEnsureExamAnalysisTableEvents() {
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function' || document.__aprcQtableEvents) return;
    document.__aprcQtableEvents = true;
    document.addEventListener('click', event => {
        const printButton = event.target?.closest?.('[data-exam-analysis-print]');
        if (printButton) {
            event.preventDefault();
            event.stopPropagation();
            const archiveFile = printButton.getAttribute('data-exam-analysis-print') || '';
            const root = printButton.closest('[data-report-drilldown-level="exam"]') || document;
            const includeContent = !!root.querySelector?.('[data-exam-analysis-print-content]')?.checked;
            const showTeach = root.querySelector?.('[data-exam-analysis-print-teach]')?.checked !== false;
            reportCenterOpenExamAnalysisPrintView(archiveFile, { includeContent, showTeach });
            return;
        }
        const archiveAiButton = event.target?.closest?.('[data-exam-archive-ai]');
        if (archiveAiButton) {
            event.preventDefault();
            event.stopPropagation();
            reportCenterRequestSchoolExamArchiveAiAnalysis(archiveAiButton.getAttribute('data-exam-archive-ai') || '', archiveAiButton);
            return;
        }
        const toggle = event.target?.closest?.('[data-qtable-toggle]');
        const row = toggle ? toggle.closest('[data-qtable-row]') : event.target?.closest?.('[data-qtable-row]');
        if (!row) return;
        const qNo = row.getAttribute('data-qtable-row');
        const detail = Array.from(row.parentElement?.querySelectorAll?.('[data-qtable-detail]') || [])
            .find(item => item.getAttribute('data-qtable-detail') === qNo);
        if (!detail) return;
        const open = detail.hasAttribute('hidden');
        detail.toggleAttribute('hidden', !open);
        const btn = row.querySelector('[data-qtable-toggle]');
        if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }, true); // 캡처 단계: 모달 컨테이너의 onclick stopPropagation이 버블을 끊어도 동작해야 함
}

function reportCenterBlueprintLoadStore() {
    if (typeof window === 'undefined') return {};
    if (!window.AP_REPORT_BLUEPRINT_LOADS || typeof window.AP_REPORT_BLUEPRINT_LOADS !== 'object') {
        window.AP_REPORT_BLUEPRINT_LOADS = {};
    }
    return window.AP_REPORT_BLUEPRINT_LOADS;
}

function reportCenterEnsureExamBlueprintsLoaded(archiveFile, sessions = []) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    if (!archiveKey || typeof ensureBlueprintsForSessions !== 'function') return;

    const scopedSessions = (Array.isArray(sessions) ? sessions : []).filter(session =>
        reportCenterNormalizeExamAnalysisArchiveKey(session?.archive_file || session?.archiveFile || '') === archiveKey
    );
    const hasBlueprint = (Array.isArray(state?.db?.exam_blueprints) ? state.db.exam_blueprints : [])
        .some(bp => reportCenterNormalizeExamAnalysisArchiveKey(bp?.archive_file || bp?.archiveFile || '') === archiveKey);
    if (hasBlueprint || !scopedSessions.length) return;

    const loadStore = reportCenterBlueprintLoadStore();
    if (['loading', 'loaded', 'empty'].includes(loadStore[archiveKey])) return;
    loadStore[archiveKey] = 'loading';

    void ensureBlueprintsForSessions(scopedSessions).then(() => {
        const loadedCount = (Array.isArray(state?.db?.exam_blueprints) ? state.db.exam_blueprints : [])
            .filter(bp => reportCenterNormalizeExamAnalysisArchiveKey(bp?.archive_file || bp?.archiveFile || '') === archiveKey)
            .length;
        loadStore[archiveKey] = loadedCount ? 'loaded' : 'empty';
        const nav = reportCenterNavState();
        if (
            loadedCount &&
            nav.level === 'exam' &&
            reportCenterNormalizeExamAnalysisArchiveKey(nav.archiveFile || '') === archiveKey
        ) {
            openReportCenterRefresh();
        }
    }).catch(error => {
        loadStore[archiveKey] = 'failed';
        console.warn('[reportCenterEnsureExamBlueprintsLoaded] failed:', archiveKey, error);
    });
}

function reportCenterBuildExamDashboard(studentId, archiveFile) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    reportCenterLoadStudentReportsFromServer(archiveKey);
    reportCenterEnsureExamAnalysisTableEvents(); // 행 펼침/인쇄/AI 버튼 위임 핸들러 (정의만 있고 미호출이던 버그)
    const group = reportCenterGetSchoolExamGroupByKey(archiveFile) || reportCenterGetSchoolExamGroupByKey(archiveKey);
    const hub = reportCenterBuildExamHubList().find(row => row.archiveFile === archiveKey) || { archiveFile: archiveKey, title: archiveKey, takers: 0, reviewCount: 0, blueprintCount: 0 };
    const reviews = reportCenterGetExamReviews(archiveKey);
    const blueprints = (Array.isArray(state?.db?.exam_blueprints) ? state.db.exam_blueprints : [])
        .filter(bp => reportCenterNormalizeExamAnalysisArchiveKey(bp.archive_file || bp.archiveFile || '') === archiveKey);
    const sessions = group?.sessions || (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .filter(session => reportCenterNormalizeExamAnalysisArchiveKey(session.archive_file || session.archiveFile || '') === archiveKey);
    reportCenterEnsureExamBlueprintsLoaded(archiveKey, sessions);
    reportCenterEnsureQuestionTypeMetadataLoaded(archiveKey);
    const wrongRows = Array.isArray(state?.db?.wrong_answers) ? state.db.wrong_answers : [];
    const rates = reportCenterBuildCohortRates(archiveKey);
    const rateScopeLabel = rates.source === 'cohort' ? '학원 전체' : '담당 반 기준';
    const students = Array.isArray(state?.db?.students) ? state.db.students : [];
    const unitCounts = new Map();
    const difficultyCounts = new Map();
    blueprints.forEach(bp => {
        const unit = String(bp.standard_unit || bp.standardUnit || bp.unit || bp.unit_name || bp.chapter || '단원 미지정').trim();
        const difficulty = String(bp.difficulty || bp.level || bp.question_level || '난도 미지정').trim();
        unitCounts.set(unit, (unitCounts.get(unit) || 0) + 1);
        difficultyCounts.set(difficulty, (difficultyCounts.get(difficulty) || 0) + 1);
    });
    const distributionHtml = (title, counts) => `
        <div style="padding:12px; border-radius:12px; background:var(--bg); border:1px solid var(--border);">
            <div style="font-size:12px; font-weight:900; color:var(--text); margin-bottom:8px;">${title}</div>
            ${counts.size ? Array.from(counts.entries()).map(([label, count]) => `
                <div style="display:flex; justify-content:space-between; gap:8px; font-size:12px; font-weight:700; color:var(--secondary); line-height:1.8;">
                    <span>${reportCenterEscape(label)}</span><span>${count}</span>
                </div>
            `).join('') : '<div style="font-size:12px; font-weight:700; color:var(--secondary);">블루프린트 없음</div>'}
        </div>
    `;
    const analysisRows = reportCenterBuildExamAnalysisTableRows(archiveKey);
    const reviewCount = analysisRows.filter(row => row.hasReview).length;
    const analysisTotal = blueprints.length || Number(hub.blueprintCount) || Number(sessions[0]?.question_count) || analysisRows.length || '-';
    const analysisTableHtml = reportCenterBuildExamAnalysisTableHtml(archiveKey, { rows: analysisRows });
    const studentRows = sessions
        .sort((a, b) => Number(b.score ?? -1) - Number(a.score ?? -1))
        .map(session => {
            const student = students.find(s => String(s.id) === String(session.student_id));
            const wrongCount = wrongRows.filter(row => String(row.session_id) === String(session.id)).length;
            return `
                <button class="aprc-pick-card" type="button" data-student-id="${reportCenterAttr(session.student_id)}"
                        onclick="reportCenterNavTo('student', { archiveFile: '${escapeReportJsString(archiveKey)}', studentId: '${escapeReportJsString(session.student_id)}' }); openReportCenterModal('${escapeReportJsString(studentId)}')">
                    <span class="aprc-pick-card__name">${reportCenterEscape(student?.name || session.student_name || session.student_id || '학생')}</span>
                    <span class="aprc-pick-card__go">보기</span>
                    <span class="aprc-pick-card__meta">${reportCenterExamScoreText(session)} · 오답 ${wrongCount}</span>
                </button>
            `;
        }).join('');
    const classRows = reportCenterGetGroupClasses(group || { sessions });
    const classRowsHtml = classRows.map(row => `
        <button class="aprc-pick-card" type="button"
                onclick="reportCenterOpenStudentPicker('${escapeReportJsString(group?.key || archiveKey)}', '${escapeReportJsString(row.classId)}')">
            <span class="aprc-pick-card__name">${reportCenterEscape(row.className)}</span>
            <span class="aprc-pick-card__go">학생 리포트</span>
            <span class="aprc-pick-card__meta">${row.takerCount}명 응시 · 우리 반 평균 ${row.avg === null ? '-' : `${row.avg}점`} · 오답 ${row.wrongCount}개</span>
        </button>
    `).join('');
    return `
        <div data-report-drilldown-level="exam" style="display:flex; flex-direction:column; gap:12px;">
            <button class="aprc-back-btn" type="button" onclick="reportCenterNavTo('list'); openReportCenterModal('${escapeReportJsString(studentId)}')">← 시험 목록</button>
            <section class="aprc-section">
                <div style="display:flex; justify-content:space-between; gap:12px; align-items:flex-start; flex-wrap:wrap;">
                    <div style="min-width:0;">
                    <div style="font-size:16px; font-weight:900; color:var(--text);">${reportCenterEscape(hub.title || '시험지')}${hub.similar ? ' <span class="aprc-chip" title="유사 시험지 자습용 · 성적 평균·추이에서 제외">유사 · 자습용</span>' : ''}</div>
                    <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-top:5px;">${reportCenterEscape([hub.school, hub.grade].filter(Boolean).join(' · ') || archiveKey)}</div>
                    </div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <span class="aprc-chip">${reportCenterEscape(rateScopeLabel)} 응시 ${rates.takers || hub.takers || sessions.length}</span>
                        <span class="aprc-chip">문항분석 ${hub.reviewCount}/${hub.blueprintCount || '-'}</span>
                    </div>
                </div>
                <div style="margin-top:10px; font-size:13px; font-weight:700; color:var(--text); line-height:1.7;">${reportCenterEscape(reviews.meta?.overview_text || reviews.meta?.overview || '저장된 시험지 총평이 없습니다.')}</div>
            </section>
            <section class="aprc-section">
                <div class="aprc-section-title">반 선택</div>
                <div class="aprc-pick-grid aprc-pick-grid--wide">${classRowsHtml || '<div style="font-size:12px; font-weight:700; color:var(--secondary);">응시 반이 없습니다.</div>'}</div>
            </section>
            <section class="aprc-section">
                <div class="aprc-section-title">학생 선택</div>
                <div class="aprc-pick-grid">${studentRows || '<div style="font-size:12px; font-weight:700; color:var(--secondary);">응시 학생이 없습니다.</div>'}</div>
            </section>
            <details class="school-exam-dashboard-collapse aprc-section">
                <summary style="cursor:pointer; font-size:14px; font-weight:900; color:var(--text);">시험 대시보드 보기</summary>
                <div style="display:flex; flex-direction:column; gap:12px; margin-top:12px;">
                    <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:8px;">
                        ${distributionHtml('단원 분포', unitCounts)}
                        ${distributionHtml('난도 분포', difficultyCounts)}
                    </div>
            <section class="aprc-section">
                <div style="display:flex; justify-content:space-between; gap:10px; margin-bottom:10px; align-items:center; flex-wrap:wrap;">
                    <div style="font-size:14px; font-weight:900; color:var(--text);">문항 분석 상태</div>
                    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                        <label style="display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:800; color:var(--secondary);"><input type="checkbox" data-exam-analysis-print-content>문항 원문 포함</label>
                        <label style="display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:800; color:var(--secondary);"><input type="checkbox" data-exam-analysis-print-teach checked>지도 포인트 포함</label>
                        <button type="button" class="aprc-action-btn aprc-action-btn--accent" data-exam-analysis-print="${reportCenterAttr(archiveKey)}">분석표 인쇄/PDF</button>
                        <button type="button" class="aprc-action-btn aprc-action-btn--accent" data-exam-archive-ai="${reportCenterAttr(archiveKey)}">시험지 프리미엄 문항분석</button>
                        <div style="font-size:12px; font-weight:800; color:var(--secondary);">${reviewCount}/${analysisTotal}</div>
                    </div>
                </div>
                ${analysisTableHtml}
            </section>
            <section class="aprc-section">
                <div class="aprc-section-title">전체 응시 정답률 <span class="aprc-chip">${reportCenterEscape(rateScopeLabel)}</span></div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    ${rates.rows.map(row => `<span class="aprc-chip">${reportCenterEscape(row.questionNo)}번 ${row.correctRate === null ? '-' : `${row.correctRate}%`}</span>`).join('') || '<span style="font-size:12px; font-weight:700; color:var(--secondary);">집계할 문항이 없습니다.</span>'}
                </div>
            </section>
                </div>
            </details>
        </div>
    `;
}

function reportCenterPickerKey(groupKey, classId = '') {
    return `${String(groupKey || '')}::${String(classId || '')}`;
}

function reportCenterBatchSelectionStore() {
    if (!window.AP_REPORT_BATCH_SELECTIONS || typeof window.AP_REPORT_BATCH_SELECTIONS !== 'object') {
        window.AP_REPORT_BATCH_SELECTIONS = {};
    }
    return window.AP_REPORT_BATCH_SELECTIONS;
}

function reportCenterEnsureBatchSelection(groupKey, classId, students) {
    const key = reportCenterPickerKey(groupKey, classId);
    const store = reportCenterBatchSelectionStore();
    const availableIds = students.map(row => String(row.studentId || '')).filter(Boolean);
    if (!Array.isArray(store[key])) store[key] = availableIds;
    store[key] = store[key].filter(id => availableIds.includes(String(id)));
    return store[key];
}

function reportCenterSetBatchSelection(groupKey, classId, selectedIds) {
    const key = reportCenterPickerKey(groupKey, classId);
    reportCenterBatchSelectionStore()[key] = Array.from(new Set((selectedIds || []).map(id => String(id)).filter(Boolean)));
}

function reportCenterToggleReportStudent(groupKey, classId, studentId, checked) {
    const group = reportCenterGetSchoolExamGroupByKey(groupKey);
    const students = reportCenterGetGroupClassStudents(group, classId);
    const selected = new Set(reportCenterEnsureBatchSelection(groupKey, classId, students));
    if (checked) selected.add(String(studentId));
    else selected.delete(String(studentId));
    reportCenterSetBatchSelection(groupKey, classId, Array.from(selected));
    reportCenterOpenStudentPicker(groupKey, classId);
}

function reportCenterSelectAllReportStudents(groupKey, classId) {
    const group = reportCenterGetSchoolExamGroupByKey(groupKey);
    const students = reportCenterGetGroupClassStudents(group, classId);
    reportCenterSetBatchSelection(groupKey, classId, students.map(row => row.studentId));
    reportCenterOpenStudentPicker(groupKey, classId);
}

function reportCenterClearReportStudents(groupKey, classId) {
    reportCenterSetBatchSelection(groupKey, classId, []);
    reportCenterOpenStudentPicker(groupKey, classId);
}

function reportCenterBuildStudentPickerView(groupKey, classId = '') {
    const group = reportCenterGetSchoolExamGroupByKey(groupKey);
    if (!group) {
        return `
            <div data-report-drilldown-level="student-picker" style="padding:18px; border-radius:12px; background:var(--bg); border:1px dashed var(--border); color:var(--secondary); font-size:13px; font-weight:700;">
                선택한 시험지를 찾을 수 없습니다.
            </div>
        `;
    }

    const classes = reportCenterGetGroupClasses(group);
    const selectedClassId = classId || classes[0]?.classId || '';
    const students = reportCenterGetGroupClassStudents(group, selectedClassId);
    const selectedIds = new Set(reportCenterEnsureBatchSelection(group.key, selectedClassId, students));
    const selectedCount = students.filter(row => selectedIds.has(String(row.studentId))).length;
    const classTabs = classes.map(row => `
        <button class="btn ${String(row.classId) === String(selectedClassId) ? 'btn-primary' : ''}" type="button"
                style="min-height:36px; padding:7px 10px; border-radius:10px; font-size:12px; font-weight:800; box-shadow:none; ${String(row.classId) === String(selectedClassId) ? '' : 'background:var(--surface); border:1px solid var(--border);'}"
                onclick="reportCenterOpenStudentPicker('${escapeReportJsString(group.key)}', '${escapeReportJsString(row.classId)}')">
            ${reportCenterEscape(row.className)}
        </button>
    `).join('');
    const studentRows = students.map(row => {
        const checked = selectedIds.has(String(row.studentId));
        return `
            <label class="aprc-pick-label">
                <input type="checkbox" ${checked ? 'checked' : ''} onchange="reportCenterToggleReportStudent('${escapeReportJsString(group.key)}', '${escapeReportJsString(selectedClassId)}', '${escapeReportJsString(row.studentId)}', this.checked)">
                <span style="min-width:0; overflow:hidden;">
                    <span class="aprc-pick-label__name">${reportCenterEscape(row.name || row.studentName || '학생')}</span>
                    <span class="aprc-pick-label__meta">${reportCenterExamScoreText(row)} · 오답 ${row.wrongCount}개</span>
                </span>
                <button class="aprc-pick-mini-btn" type="button" title="상세 리포트 보기" onclick="event.preventDefault(); reportCenterNavTo('student', { archiveFile: '${escapeReportJsString(group.archiveFile)}', studentId: '${escapeReportJsString(row.studentId)}' }); openReportCenterModal('${escapeReportJsString(row.studentId)}')">보기</button>
            </label>
        `;
    }).join('');

    return `
        <div data-report-drilldown-level="student-picker" style="display:flex; flex-direction:column; gap:12px;">
            <button class="aprc-back-btn" type="button" onclick="reportCenterNavTo('exam', { archiveFile: '${escapeReportJsString(group.archiveFile)}' }); openReportCenterModal('')">← 반/학생 선택</button>
            <section class="aprc-section">
                <div style="font-size:16px; font-weight:900; color:var(--text);">${reportCenterEscape(group.title || '학교시험')} 학생 선택</div>
                <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-top:5px;">선택 ${selectedCount}명 / 응시 ${students.length}명</div>
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:12px;">${classTabs}</div>
            </section>
            <section class="aprc-section">
                <div style="display:flex; justify-content:space-between; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:10px;">
                    <div style="font-size:14px; font-weight:900; color:var(--text);">학생 리포트</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <button class="btn" type="button" style="min-height:34px; padding:7px 10px; border-radius:9px; font-size:12px; font-weight:800; background:var(--surface-2); border:1px solid var(--border);" onclick="reportCenterSelectAllReportStudents('${escapeReportJsString(group.key)}', '${escapeReportJsString(selectedClassId)}')">전체 선택</button>
                        <button class="btn" type="button" style="min-height:34px; padding:7px 10px; border-radius:9px; font-size:12px; font-weight:800; background:var(--surface-2); border:1px solid var(--border);" onclick="reportCenterClearReportStudents('${escapeReportJsString(group.key)}', '${escapeReportJsString(selectedClassId)}')">선택 해제</button>
                    </div>
                </div>
                <div class="aprc-pick-grid aprc-pick-grid--tight">${studentRows || '<div style="font-size:12px; font-weight:700; color:var(--secondary);">응시한 학생이 없습니다.</div>'}</div>
            </section>
            <button class="btn btn-primary" type="button" style="min-height:46px; border-radius:12px; font-size:13px; font-weight:900;" ${selectedCount ? '' : 'disabled'} onclick="reportCenterOpenBatchPrintView('${escapeReportJsString(group.key)}', '${escapeReportJsString(selectedClassId)}')">
                선택 학생 리포트 이어서 출력
            </button>
        </div>
    `;
}

function reportCenterBuildSchoolExamShell(studentId, bodyHtml) {
    const student = (state.db.students || []).find(s => String(s.id) === String(studentId));
    return `
        <div class="aprc-drilldown-shell" data-report-center-mode="drilldown" style="display:flex; flex-direction:column; gap:14px;">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:14px 16px; border-radius:16px; background:var(--surface-2); border:1px solid var(--border);">
                <div>
                    <div style="font-size:20px; font-weight:900; color:var(--text); line-height:1.35;">리포트 센터</div>
                    <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-top:4px; line-height:1.5;">학교시험 분석, 학생 리포트, 상담/발송 문구를 한 곳에서 관리합니다.</div>
                    ${student ? `<div style="font-size:12px; font-weight:800; color:var(--primary); margin-top:6px;">${reportCenterEscape(student.name || '학생')} 학생</div>` : ''}
                </div>
                ${reportCenterAdvancedToggleHtml(studentId, 'daily')}
            </div>
            ${reportCenterInternalMenuHtml(studentId, 'schoolExam')}
            ${bodyHtml}
        </div>
    `;
}

function reportCenterOpenStudentPicker(groupKey, classId = '') {
    const group = reportCenterGetSchoolExamGroupByKey(groupKey);
    if (!group) {
        toast('선택한 시험지를 찾을 수 없습니다.', 'warn');
        return;
    }
    reportCenterShowWideModal('리포트 센터', reportCenterBuildSchoolExamShell('', reportCenterBuildStudentPickerView(group.key, classId)));
}

function reportCenterBuildBatchPrintShell(bodyHtml) {
    reportCenterEnsurePremiumReportStyle();
    return `
        <div id="report-print-view" class="report-print-view report-center-batch-print-view">
            <div class="report-print-toolbar no-print">
                <button class="btn" type="button" onclick="openReportCenterHome()" style="min-height:38px; padding:8px 12px; border-radius:10px; font-weight:800;">리포트 센터</button>
                <button class="btn btn-primary" type="button" onclick="window.print()" style="min-height:38px; padding:8px 12px; border-radius:10px; font-weight:800;">인쇄/PDF 저장</button>
            </div>
            <div class="report-print-stage" id="report-print-document-root">${bodyHtml}</div>
        </div>
    `;
}

function reportCenterBuildBatchPrintDocument(items, options = {}) {
    const rows = Array.isArray(items) ? items : [];
    const reportKind = options.reportKind || 'schoolExamDetail';
    return rows.map((item, index) => `
        <section class="report-center-batch-page" data-report-center-batch-index="${index + 1}">
            ${reportKind === 'legacyExam'
                ? reportCenterBuildCleanPdfDocument(item.studentId, item.sessionId, {
                    teacherMemo: options.teacherMemo || '',
                    aiAnalysis: reportCenterGetCachedAiAnalysis(item.sessionId)
                })
                : reportCenterBuildSchoolExamDetailedPrintDocument(item.studentId, item.sessionId, {
                    archiveDetails: item.archiveDetails || null
                })}
        </section>
    `).join('');
}

async function reportCenterOpenBatchPrintView(groupKey, classId = '', studentIds = null) {
    const group = reportCenterGetSchoolExamGroupByKey(groupKey);
    if (!group) {
        toast('선택한 시험지를 찾을 수 없습니다.', 'warn');
        return;
    }
    const students = reportCenterGetGroupClassStudents(group, classId);
    const selected = Array.isArray(studentIds) && studentIds.length
        ? studentIds.map(id => String(id))
        : reportCenterEnsureBatchSelection(group.key, classId, students);
    const selectedSet = new Set(selected);
    const items = students
        .filter(row => selectedSet.has(String(row.studentId)))
        .map(row => ({ studentId: row.studentId, sessionId: row.sessionId }));
    if (!items.length) {
        toast('출력할 학생을 선택해 주세요.', 'warn');
        return;
    }
    const sessions = Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [];
    const itemsWithDetails = await Promise.all(items.map(async item => {
        const session = sessions.find(row => String(row.id) === String(item.sessionId));
        if (!session) return item;
        try {
            const archiveDetails = reportCenterGetCachedArchiveDetails(session.id) || await reportCenterFetchArchiveQuestionDetails(session);
            return { ...item, archiveDetails };
        } catch (e) {
            console.warn('[reportCenterOpenBatchPrintView] archive detail preload failed:', e);
            return item;
        }
    }));
    const root = document.getElementById('app-root') || document.body;
    document.querySelectorAll('#report-center-wide-overlay, .report-center-wide-overlay, .wide-overlay').forEach(el => el.remove());
    root.innerHTML = reportCenterBuildBatchPrintShell(reportCenterBuildBatchPrintDocument(itemsWithDetails, { reportKind: 'schoolExamDetail' }));
    reportCenterInjectPrintViewStyle();
    reportCenterTypesetMath(document.getElementById('report-print-document-root'));
    window.scrollTo(0, 0);
    toast(`${items.length}명 리포트를 출력 화면으로 열었습니다.`, 'success');
}

function reportCenterBuildSchoolExamStudentStatusBadges(studentId, session = {}) {
    const archiveFile = session.archive_file || session.archiveFile || '';
    const archiveDetails = reportCenterGetCachedArchiveDetails?.(session.id);
    const archiveText = archiveDetails?.ok
        ? '문항 원문 로드 완료'
        : archiveDetails && archiveDetails.ok === false
        ? '문항 원문 일부 없음'
        : '문항 원문 불러오는 중';
    const serverReport = reportCenterGetServerStudentReport(studentId, archiveFile, 'counsel');
    const savedFields = reportCenterGetSavedCounselFields(studentId, archiveFile);
    const saveText = serverReport ? '서버 저장본 적용' : savedFields ? '로컬 임시 저장' : '로컬 기본 리포트';
    const ai = typeof reportCenterGetCachedAiAnalysis === 'function' ? reportCenterGetCachedAiAnalysis(session.id) : null;
    const aiText = ai && reportCenterIsPremiumAiSource(ai.source) ? '프리미엄 분석 적용' : '기본 문구 사용 중';
    return `
        <div class="aprc-student-status-badges" data-report-student-status-badges="1" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${[archiveText, saveText, aiText].map(text => `<span class="aprc-student-status-badge" style="display:inline-flex; align-items:center; min-height:26px; padding:4px 9px; border-radius:999px; background:var(--surface-2); border:1px solid var(--border); color:var(--secondary); font-size:11px; font-weight:900;">${reportCenterEscape(text)}</span>`).join('')}
        </div>
    `;
}

function reportCenterBuildStudentView(studentId, archiveFile, sessionId = '') {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    const session = reportCenterFindStudentSchoolExamSession(studentId, archiveKey, sessionId);
    if (!session) {
        return `
            <div data-report-drilldown-level="student" style="display:flex; flex-direction:column; gap:12px;">
                <button class="aprc-back-btn" type="button" onclick="reportCenterNavTo('exam', { archiveFile: '${escapeReportJsString(archiveKey)}' }); openReportCenterModal('${escapeReportJsString(studentId)}')">시험 대시보드</button>
                <div style="padding:18px; border-radius:12px; background:var(--bg); border:1px dashed var(--border); color:var(--secondary); font-size:13px; font-weight:700;">학생 응시 기록을 찾을 수 없습니다.</div>
            </div>
        `;
    }
    const students = Array.isArray(state?.db?.students) ? state.db.students : [];
    const student = students.find(row => String(row.id) === String(studentId));
    const wrongRows = (Array.isArray(state?.db?.wrong_answers) ? state.db.wrong_answers : [])
        .filter(row => String(row.session_id) === String(session.id));
    const data = reportCenterGetExamReportData(studentId, session.id);
    const resolvedScore = reportCenterResolveExamScore(student || {}, session, session.archive_file || archiveFile);
    const manualScoreValue = reportCenterGetManualScoreOverride(studentId, session.archive_file || archiveFile);
    const scoreSourceLabel = reportCenterExamScoreSourceLabel(resolvedScore.source);
    const reportOptions = { sessionId: session.id };
    const detailedReport = reportCenterBuildSchoolExamDetailedParentReport(studentId, session.archive_file || archiveFile, reportOptions);
    const simpleReport = reportCenterBuildSchoolExamSimpleParentReport(studentId, session.archive_file || archiveFile, reportOptions);
    const counselReport = reportCenterBuildSchoolExamCounselReport(studentId, session.archive_file || archiveFile, reportOptions);
    const reviewCards = reportCenterBuildQuestionReviewCardsForReport(data, {
        limit: 8,
        showAnswer: false,
        showContent: true,
        showSolution: true
    });
    // 문제 원문은 평가 리포트와 동일한 로더/렌더러를 재사용한다(펼칠 때 지연 로드).
    const originalQuestionHtml = '<div id="report-center-archive-details"></div>';
    const premiumAi = typeof reportCenterGetCachedAiAnalysis === 'function' ? reportCenterGetCachedAiAnalysis(session.id) : null;
    const premiumActive = !!(premiumAi && reportCenterIsPremiumAiSource(premiumAi.source));
    const statusBadges = reportCenterBuildSchoolExamStudentStatusBadges(studentId, session);
    return `
        <div data-report-drilldown-level="student" style="display:flex; flex-direction:column; gap:12px;">
            <span data-report-preload-student="${reportCenterAttr(studentId)}" data-report-preload-archive-session="${reportCenterAttr(session.id)}" style="display:none;"></span>
            <button class="aprc-back-btn" type="button" onclick="reportCenterNavTo('exam', { archiveFile: '${escapeReportJsString(archiveKey)}' }); openReportCenterModal('${escapeReportJsString(studentId)}')">← 반/학생 선택</button>
            ${statusBadges}
            ${detailedReport}
            <details style="padding:0;">
                <summary style="cursor:pointer; min-height:38px; padding:9px 12px; border-radius:10px; background:var(--surface-2); border:1px solid var(--border); font-size:14px; font-weight:900; color:var(--text);">간단 리포트 보기</summary>
                <div style="margin-top:10px;">${simpleReport}</div>
            </details>
            ${counselReport}
            <section class="aprc-section">
                <div style="font-size:16px; font-weight:900; color:var(--text);">${reportCenterEscape(student?.name || session.student_name || '학생')} 리포트/상담</div>
                <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-top:5px;">${reportCenterEscape(reportCenterResolveExamDisplayTitle(session))} · 오답 ${wrongRows.length}문항</div>
                <div style="margin-top:12px; padding:10px 12px; border-radius:12px; background:var(--surface-2); border:1px solid var(--border); display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span style="font-size:12px; font-weight:900; color:var(--text);">점수</span>
                    <input id="report-center-manual-score" type="number" inputmode="numeric" min="0" max="1000" value="${manualScoreValue ?? ''}" placeholder="${Number.isFinite(resolvedScore.score) ? resolvedScore.score : ''}" style="width:76px; min-height:36px; padding:6px 8px; border-radius:8px; border:1px solid var(--border); background:var(--surface); font-size:14px; font-weight:800; color:var(--text);">
                    <span style="font-size:11px; font-weight:800; padding:3px 8px; border-radius:999px; background:${resolvedScore.source === 'omr' ? 'rgba(234,88,12,0.12)' : 'rgba(26,92,255,0.10)'}; color:${resolvedScore.source === 'omr' ? '#c2410c' : 'var(--primary)'};">${scoreSourceLabel}</span>
                    <button type="button" class="aprc-action-btn" style="min-height:36px; padding:6px 12px;" onclick="reportCenterSaveManualExamScore('${escapeReportJsString(studentId)}','${escapeReportJsString(session.id)}')">점수 저장</button>
                    <span style="flex-basis:100%; font-size:11px; font-weight:700; color:var(--secondary);">비우고 저장하면 학교 성적 또는 원내 결과를 표시합니다.</span>
                </div>
                <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin-top:12px;">
                    <button type="button" class="aprc-action-btn aprc-action-btn--primary" onclick="reportCenterOpenSchoolExamDetailedPrintView('${escapeReportJsString(studentId)}', '${escapeReportJsString(session.id)}', event)">상세 리포트 출력</button>
                    <button type="button" class="aprc-action-btn" onclick="reportCenterCopyExamKakaoSummary('${escapeReportJsString(studentId)}', '${escapeReportJsString(session.id)}')">발송 문구 복사</button>
                </div>
                <div style="display:grid; grid-template-columns:${premiumActive ? 'repeat(2,minmax(0,1fr))' : '1fr'}; gap:8px; margin-top:8px;">
                    <button type="button" class="aprc-action-btn aprc-action-btn--accent" onclick="reportCenterRequestSchoolExamAiAnalysis('${escapeReportJsString(studentId)}', '${escapeReportJsString(session.id)}', this)">${premiumActive ? '프리미엄 분석 다시 실행' : '프리미엄 분석'}</button>
                    ${premiumActive ? `<button type="button" class="aprc-action-btn" onclick="reportCenterResetSchoolExamAiAnalysis('${escapeReportJsString(studentId)}', '${escapeReportJsString(session.id)}')">기본 문구로 복귀</button>` : ''}
                </div>
            </section>
            <details class="aprc-section">
                <summary style="cursor:pointer; font-size:14px; font-weight:900; color:var(--text);">선생님용 상세 분석 보기</summary>
                <div style="margin-top:10px;">${wrongRows.length ? `<div class="aprc-qreview-list">${reviewCards || '<div style="font-size:12px; font-weight:700; color:var(--secondary);">저장된 문항 분석이 없습니다.</div>'}</div>` : '<div style="font-size:12px; font-weight:700; color:var(--secondary);">오답 문항이 없습니다.</div>'}</div>
            </details>
            <details style="padding:14px; border-radius:14px; background:var(--surface); border:1px solid var(--border);" ontoggle="if(this.open){reportCenterLoadArchiveQuestionDetails('${escapeReportJsString(studentId)}','${escapeReportJsString(session.id)}',{ silent: true });}">
                <summary style="cursor:pointer; font-size:14px; font-weight:900; color:var(--text);">문제 원문 확인</summary>
                <div class="aprc-qreview-list" style="margin-top:10px;">${originalQuestionHtml}</div>
            </details>
        </div>
    `;
}

function reportCenterOpenStudentDrilldown(studentId, sessionId = '') {
    const session = (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .find(row => String(row.student_id) === String(studentId) && (!sessionId || String(row.id) === String(sessionId)));
    if (session) {
        if (!reportCenterHasArchiveFile(session)) {
            openReportCenterMenu('exam', studentId, { selectedSessionId: session.id });
            return;
        }
        reportCenterNavTo('student', {
            archiveFile: reportCenterNormalizeExamAnalysisArchiveKey(session.archive_file || session.archiveFile || ''),
            studentId, sessionId: session.id,
            menu: 'schoolExam'
        });
    } else {
        reportCenterNavTo('list', { studentId, menu: 'schoolExam' });
    }
    openReportCenterModal(studentId);
}

function reportCenterGetStudentPrimaryClass(studentId) {
    if (typeof reportCenterGetStudentClass === 'function') {
        const info = reportCenterGetStudentClass(studentId);
        if (info?.className || info?.name) return info;
    }
    const link = (Array.isArray(state?.db?.class_students) ? state.db.class_students : [])
        .find(row => String(row.student_id ?? row.studentId) === String(studentId));
    const classId = String(link?.class_id ?? link?.classId ?? '').trim();
    return { classId, className: classId ? reportCenterGetClassName(classId) : '미배정' };
}

function reportCenterBuildStudentStatusChips(studentId) {
    const sessions = (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .filter(session => String(session.student_id) === String(studentId));
    const latest = sessions.filter(session => !reportCenterIsSimilarExam(session)).sort((a, b) => String(b.exam_date || '').localeCompare(String(a.exam_date || '')) || String(b.id || '').localeCompare(String(a.id || '')))[0];
    const chips = [];
    if (latest && !reportCenterGetWrongIds(latest.id).length) chips.push('오답 미입력');
    const saved = (Array.isArray(state?.db?.student_reports) ? state.db.student_reports : [])
        .some(row => String(row.student_id ?? row.studentId) === String(studentId));
    if (saved) chips.push('저장본 있음');
    return chips.slice(0, 2).map(label => `<span class="aprc-chip">${reportCenterEscape(label)}</span>`).join('');
}

function reportCenterBuildReportStudentPicker(menu, options = {}) {
    const selectedClassId = String(options.classId || '').trim();
    const students = (Array.isArray(state?.db?.students) ? state.db.students : [])
        .filter(student => {
            const status = String(student.status || student.state || student.enrollment_status || '').toLowerCase();
            return !/(퇴원|휴원|inactive|left|archived)/i.test(status);
        })
        .map(student => ({ ...student, classInfo: reportCenterGetStudentPrimaryClass(student.id) }))
        .filter(student => !selectedClassId || String(student.classInfo?.classId || '') === selectedClassId)
        .sort((a, b) => String(a.classInfo?.className || '').localeCompare(String(b.classInfo?.className || ''), 'ko') || String(a.name || '').localeCompare(String(b.name || ''), 'ko'));
    const classOptions = (Array.isArray(state?.db?.classes) ? state.db.classes : [])
        .slice()
        .sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'ko'))
        .map(cls => `<option value="${reportCenterAttr(cls.id)}" ${String(cls.id) === selectedClassId ? 'selected' : ''}>${reportCenterEscape(cls.name || '반')}</option>`)
        .join('');
    const safeMenu = escapeReportJsString(menu || 'daily');
    const rows = students.map(student => {
        const className = student.classInfo?.className || student.classInfo?.name || '미배정';
        return `
            <button class="aprc-pick-card" type="button" data-report-student-name="${reportCenterAttr(student.name || '')}"
                    onclick="openReportCenterMenu('${safeMenu}', '${escapeReportJsString(student.id)}')">
                <span class="aprc-pick-card__name">${reportCenterEscape(student.name || '학생')}</span>
                <span class="aprc-pick-card__go">선택</span>
                <span class="aprc-pick-card__meta">${reportCenterEscape(className)}</span>
                <span class="aprc-pick-card__chips">${reportCenterBuildStudentStatusChips(student.id)}</span>
            </button>
        `;
    }).join('');
    return `
        <section class="aprc-section" data-report-drilldown-level="report-student-picker">
            <div style="display:flex; flex-direction:column; gap:12px;">
                <div>
                    <div style="font-size:16px; font-weight:900; color:var(--text);">리포트를 만들 학생을 먼저 선택하세요.</div>
                    <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-top:4px;">학생을 고르면 같은 리포트 화면이 이 안에서 바로 열립니다.</div>
                </div>
                <div style="display:grid; grid-template-columns:minmax(0,1fr) minmax(140px,220px); gap:8px;">
                    <input class="btn" type="search" placeholder="이름 검색" style="min-height:42px; text-align:left; background:var(--surface); border:1px solid var(--border);"
                           oninput="const q=this.value.trim().toLowerCase(); this.closest('[data-report-drilldown-level]').querySelectorAll('[data-report-student-name]').forEach(card=>{card.style.display=card.getAttribute('data-report-student-name').toLowerCase().includes(q)?'':'none';});">
                    <select class="btn" style="min-height:42px; background:var(--surface); border:1px solid var(--border); font-weight:800;"
                            onchange="openReportCenterMenu('${safeMenu}', '', { classId: this.value })">
                        <option value="">전체 반</option>
                        ${classOptions}
                    </select>
                </div>
                <div class="aprc-pick-grid">${rows || '<div style="padding:18px; border-radius:12px; background:var(--bg); border:1px dashed var(--border); color:var(--secondary); font-size:13px; font-weight:800;">표시할 학생이 없습니다.</div>'}</div>
            </div>
        </section>
    `;
}

function reportCenterBuildReportContextBar(menu, studentId) {
    const student = (Array.isArray(state?.db?.students) ? state.db.students : []).find(row => String(row.id) === String(studentId));
    if (!student) return '';
    const classInfo = reportCenterGetStudentPrimaryClass(studentId);
    const className = classInfo?.className || classInfo?.name || '미배정';
    return `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; padding:10px 12px; border-radius:12px; background:rgba(26,92,255,0.07); border:1px solid rgba(26,92,255,0.14);">
            <div style="font-size:12px; font-weight:900; color:var(--primary);">선택: ${reportCenterEscape(student.name || '학생')} (${reportCenterEscape(className)})</div>
            <button class="btn" type="button" style="min-height:32px; padding:6px 10px; border-radius:9px; font-size:12px; font-weight:900; background:var(--surface); border:1px solid var(--border);" onclick="openReportCenterMenu('${escapeReportJsString(menu)}', '')">변경</button>
        </div>
    `;
}

function reportCenterBuildDailyBody(studentId) {
    const ctx = buildReportContext(studentId);
    if (!ctx.student) return reportCenterBuildReportStudentPicker('daily');
    const text = reportCenterBuildDailyPreview(ctx);
    return `
        <div style="display:flex; flex-direction:column; gap:12px;">
            <div style="display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px;">
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">출결</div><div style="font-size:14px; font-weight:700; color:var(--text); margin-top:2px;">${reportCenterEscape(ctx.attendance)}</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">숙제</div><div style="font-size:14px; font-weight:700; color:var(--text); margin-top:2px;">${reportCenterEscape(ctx.homework)}</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">최근평균</div><div style="font-size:14px; font-weight:700; color:var(--text); margin-top:2px;">${ctx.avg === null ? '-' : `${ctx.avg}점`}</div></div>
            </div>
            <textarea id="report-center-daily-text" class="btn" style="width:100%; min-height:300px; text-align:left; background:var(--surface); border:1px solid var(--border); padding:16px; font-size:14px; line-height:1.7; resize:vertical; font-family:inherit; white-space:pre-wrap;">${escapeHtmlForTextarea(text)}</textarea>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <button class="btn btn-primary" style="min-height:46px; font-size:13px; font-weight:700; border-radius:12px;" onclick="reportCenterCopyText('report-center-daily-text')">카톡 문구 복사</button>
                <button class="btn" style="min-height:46px; font-size:13px; font-weight:700; border-radius:12px; background:var(--surface); border:1px solid var(--border);" onclick="reportCenterPrintText('report-center-daily-text', 'AP Math 데일리 리포트')">출력</button>
            </div>
            <button class="btn" style="min-height:44px; font-size:12px; font-weight:700; border-radius:12px; color:var(--primary); background:rgba(26,92,255,0.08); border:1px solid rgba(26,92,255,0.14);" onclick="requestAiReport('${escapeReportJsString(studentId)}', 'parent')">AI 데일리 문구 생성</button>
        </div>
    `;
}

function reportCenterBuildCounselBody(studentId) {
    const ctx = buildReportContext(studentId);
    if (!ctx.student) return reportCenterBuildReportStudentPicker('counsel');
    const text = reportCenterBuildCounselPreview(studentId);
    const consultations = reportCenterGetRecentConsultations(studentId, 5);
    const consultHtml = consultations.length
        ? consultations.map(c => `
            <div style="padding:10px 0; border-bottom:1px solid var(--border);">
                <div style="font-size:12px; font-weight:700; color:var(--secondary);">${reportCenterEscape(c.date || '-')} · ${reportCenterEscape(c.type || '상담')}</div>
                <div style="font-size:13px; font-weight:700; color:var(--text); line-height:1.5; margin-top:4px;">${reportCenterEscape(c.content || '')}</div>
            </div>
        `).join('')
        : `<div style="padding:18px; text-align:center; color:var(--secondary); font-size:12px; font-weight:700;">최근 상담 기록이 없습니다.</div>`;
    return `
        <div style="display:flex; flex-direction:column; gap:12px;">
            <div style="display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px;">
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">출결</div><div style="font-size:14px; font-weight:700; color:var(--text); margin-top:2px;">${reportCenterEscape(ctx.attendance)}</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">숙제</div><div style="font-size:14px; font-weight:700; color:var(--text); margin-top:2px;">${reportCenterEscape(ctx.homework)}</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">최근평균</div><div style="font-size:14px; font-weight:700; color:var(--text); margin-top:2px;">${ctx.avg === null ? '-' : `${ctx.avg}점`}</div></div>
            </div>
            <div style="padding:12px 14px; border-radius:14px; background:var(--surface); border:1px solid var(--border); max-height:170px; overflow-y:auto;">
                <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-bottom:4px;">최근 상담 기록</div>
                ${consultHtml}
            </div>
            <textarea id="report-center-counsel-text" class="btn" style="width:100%; min-height:320px; text-align:left; background:var(--surface); border:1px solid var(--border); padding:16px; font-size:14px; line-height:1.7; resize:vertical; font-family:inherit; white-space:pre-wrap;">${escapeHtmlForTextarea(text)}</textarea>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <button class="btn btn-primary" style="min-height:46px; font-size:13px; font-weight:700; border-radius:12px;" onclick="reportCenterCopyText('report-center-counsel-text')">상담 요약 복사</button>
                <button class="btn" style="min-height:46px; font-size:13px; font-weight:700; border-radius:12px; background:var(--surface); border:1px solid var(--border);" onclick="reportCenterPrintText('report-center-counsel-text', 'AP Math 상담 리포트')">출력</button>
            </div>
            <button class="btn" style="min-height:44px; font-size:12px; font-weight:700; border-radius:12px; color:var(--primary); background:rgba(26,92,255,0.08); border:1px solid rgba(26,92,255,0.14);" onclick="copyReport('${escapeReportJsString(studentId)}', 'counsel')">기존 상담용 문구 열기</button>
        </div>
    `;
}

function reportCenterBuildExamBody(studentId, selectedSessionId = '') {
    const student = (Array.isArray(state?.db?.students) ? state.db.students : []).find(s => String(s.id) === String(studentId));
    if (!student) return reportCenterBuildReportStudentPicker('exam');
    const sessions = reportCenterGetLegacyExamReportSessions(studentId)
        .sort((a, b) => String(b.exam_date || '').localeCompare(String(a.exam_date || '')) || String(b.id || '').localeCompare(String(a.id || '')));
    const selected = selectedSessionId ? sessions.find(e => String(e.id) === String(selectedSessionId)) : sessions[0];
    const data = selected ? reportCenterGetExamReportData(studentId, selected.id) : null;
    const stats = data?.stats || null;
    const wrongSummary = selected ? reportCenterBuildWrongSummary(selected) : [];
    const selectedId = selected?.id || '';
    if (!sessions.length) {
        return `<div style="padding:34px 16px; text-align:center; color:var(--secondary); font-size:13px; font-weight:700; background:var(--surface-2); border-radius:16px;">평가 기록이 없습니다.</div>`;
    }
    return `
        <div style="display:flex; flex-direction:column; gap:14px;">
            <select class="btn" style="width:100%; min-height:46px; text-align:left; background:var(--surface); border:1px solid var(--border); font-weight:700;" onchange="event.stopPropagation(); openReportCenterMenu('exam', '${escapeReportJsString(studentId)}', { selectedSessionId: this.value })">
                ${sessions.map(e => `<option value="${reportCenterAttr(e.id)}" ${String(e.id) === String(selected?.id) ? 'selected' : ''}>${reportCenterEscape(e.exam_date || '-')} · ${reportCenterEscape(e.exam_title || '평가')} · ${reportCenterEscape(e.score)}점</option>`).join('')}
            </select>
            <div style="display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px;">
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">점수</div><div style="font-size:15px; font-weight:700; color:var(--primary); margin-top:2px;">${reportCenterEscape(selected?.score ?? '-')}점</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">전체 평균 <span class="aprc-chip">학원 전체</span></div><div style="font-size:15px; font-weight:700; color:var(--text); margin-top:2px;">${stats?.overallAvg === null ? '-' : `${stats?.overallAvg}점`}</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">제출</div><div style="font-size:15px; font-weight:700; color:var(--text); margin-top:2px;">${stats?.totalSessions || 0}명</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">오답</div><div style="font-size:15px; font-weight:700; color:var(--error); margin-top:2px;">${wrongSummary.length}개</div></div>
            </div>
            <textarea id="report-center-exam-teacher-memo" class="btn" placeholder="선생님 추가 메모: 수업 태도, 시험 당시 특이사항, 학부모 안내사항" style="width:100%; min-height:74px; text-align:left; background:var(--surface); border:1px solid var(--border); padding:13px; font-size:13px; line-height:1.6; resize:vertical; font-family:inherit;" oninput="reportCenterRefreshPremiumExamPreview('${escapeReportJsString(studentId)}', '${escapeReportJsString(selectedId)}')"></textarea>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <button type="button" class="btn btn-primary" style="min-height:46px; font-size:13px; font-weight:700; border-radius:12px;" onclick="reportCenterOpenPrintView('${escapeReportJsString(studentId)}', '${escapeReportJsString(selectedId)}', event)">시험결과 리포트 보기</button>
                <button class="btn" style="min-height:46px; font-size:13px; font-weight:700; border-radius:12px; background:var(--surface); border:1px solid var(--border); color:var(--primary);" onclick="reportCenterCopyExamKakaoSummary('${escapeReportJsString(studentId)}', '${escapeReportJsString(selectedId)}')">카톡 요약 복사</button>
            </div>
            <div id="report-center-premium-preview"></div>
        </div>
    `;
}

function reportCenterBuildMenuBody(menu, studentId, options = {}) {
    const key = ['daily', 'exam', 'counsel'].includes(menu) ? menu : 'daily';
    if (!studentId) return reportCenterBuildReportStudentPicker(key, options);
    const body = key === 'exam'
        ? reportCenterBuildExamBody(studentId, options.selectedSessionId || '')
        : key === 'counsel'
        ? reportCenterBuildCounselBody(studentId)
        : reportCenterBuildDailyBody(studentId);
    return `${reportCenterBuildReportContextBar(key, studentId)}${body}`;
}

function openReportCenterMenu(menu, studentId = '', options = {}) {
    const key = ['daily', 'exam', 'counsel'].includes(menu) ? menu : 'daily';
    const current = reportCenterNavState();
    window.AP_REPORT_NAV = {
        ...current,
        level: current.level || 'list',
        archiveFile: current.archiveFile || '',
        studentId: studentId || '',
        menu: key,
        reportClassId: options.classId || '',
        selectedSessionId: options.selectedSessionId || ''
    };
    reportCenterShowWideModal('리포트 센터', reportCenterBuildDrilldownShell(studentId || ''));
    if (key === 'exam' && studentId) {
        const selectedId = window.AP_REPORT_NAV.selectedSessionId || '';
        setTimeout(() => {
            if (selectedId) reportCenterLoadArchiveQuestionDetails(studentId, selectedId, { silent: true }).then(() => reportCenterRefreshPremiumExamPreview(studentId, selectedId)).catch(() => {});
        }, 80);
    }
}

function openReportCenterRefresh() {
    const nav = reportCenterNavState();
    reportCenterShowWideModal('리포트 센터', reportCenterBuildDrilldownShell(nav.studentId || ''));
}

function reportCenterBuildDrilldownShell(studentId) {
    const nav = reportCenterNavState();
    const activeMenu = nav.menu || 'schoolExam';
    if (activeMenu !== 'schoolExam') {
        const targetStudentId = nav.studentId || studentId || '';
        const student = (state.db.students || []).find(s => String(s.id) === String(targetStudentId));
        const contentHtml = reportCenterBuildMenuBody(activeMenu, targetStudentId, { classId: nav.reportClassId || '', selectedSessionId: nav.selectedSessionId || '' });
        return `
            <div class="aprc-drilldown-shell" data-report-center-mode="drilldown" style="display:flex; flex-direction:column; gap:14px;">
                <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:14px 16px; border-radius:16px; background:var(--surface-2); border:1px solid var(--border);">
                    <div>
                        <div style="font-size:20px; font-weight:900; color:var(--text); line-height:1.35;">리포트 센터</div>
                        <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-top:4px; line-height:1.5;">학교시험 분석, 학생 리포트, 상담/발송 문구를 한 곳에서 관리합니다.</div>
                        ${student ? `<div style="font-size:12px; font-weight:800; color:var(--primary); margin-top:6px;">${reportCenterEscape(student.name || '학생')} 학생</div>` : ''}
                    </div>
                    ${reportCenterAdvancedToggleHtml(targetStudentId, activeMenu)}
                </div>
                ${reportCenterInternalMenuHtml(targetStudentId, activeMenu)}
                ${contentHtml}
            </div>
        `;
    }
    const shellStudentId = nav.level === 'student' ? (nav.studentId || studentId) : studentId;
    const student = (state.db.students || []).find(s => String(s.id) === String(shellStudentId));
    const name = student?.name || '학생';
    const bodyHtml = nav.level === 'student'
        ? reportCenterBuildStudentView(nav.studentId || studentId, nav.archiveFile, nav.sessionId)
        : nav.level === 'exam'
        ? reportCenterBuildExamDashboard(studentId, nav.archiveFile)
        : reportCenterRenderExamHubList(studentId);
    const contentHtml = nav.level === 'list' ? `
            <section data-report-drilldown-level="list" style="display:flex; flex-direction:column; gap:12px; padding:16px; border-radius:16px; background:var(--surface); border:1px solid var(--border);">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
                    <div>
                        <div style="font-size:16px; font-weight:900; color:var(--text); line-height:1.35;">학교시험 분석 · 시험지 목록</div>
                        <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-top:4px;">응시한 학교 시험지를 기준으로 리포트를 탐색합니다.</div>
                    </div>
                    <button class="btn btn-primary" type="button" onclick="ArchiveCounselCenter.open()">출제 결과 상담</button>
                    <!-- 시험지 찾기 기능은 준비 중이라 이번 UX 정리에서는 노출하지 않는다. -->
                </div>
                ${bodyHtml}
            </section>
        ` : bodyHtml;
    return `
        <div class="aprc-drilldown-shell" data-report-center-mode="drilldown" style="display:flex; flex-direction:column; gap:14px;">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:14px 16px; border-radius:16px; background:var(--surface-2); border:1px solid var(--border);">
                <div>
                    <div style="font-size:20px; font-weight:900; color:var(--text); line-height:1.35;">리포트 센터</div>
                    <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-top:4px; line-height:1.5;">학교시험 분석, 학생 리포트, 상담/발송 문구를 한 곳에서 관리합니다.</div>
                    ${student ? `<div style="font-size:12px; font-weight:800; color:var(--primary); margin-top:6px;">${reportCenterEscape(name)} 학생</div>` : ''}
                </div>
                ${reportCenterAdvancedToggleHtml(studentId, 'daily')}
            </div>
            ${reportCenterInternalMenuHtml(studentId, activeMenu)}
            ${contentHtml}
        </div>
    `;
}

function reportCenterBaseShell(studentId, activeTab, bodyHtml) {
    const student = (state.db.students || []).find(s => String(s.id) === String(studentId));
    const name = student?.name || '학생';
    const tabs = [
        { key: 'daily', label: '오늘 리포트' },
        { key: 'exam', label: '평가 리포트' },
        { key: 'counsel', label: '상담 리포트' }
    ];

    return `
        <div style="display:flex; flex-direction:column; gap:14px;">
            <div style="padding:14px 16px; border-radius:16px; background:var(--surface-2); border:1px solid var(--border);">
                <div style="font-size:15px; font-weight:700; color:var(--text); line-height:1.4;">${reportCenterEscape(name)} 리포트 센터</div>
                <div style="font-size:12px; font-weight:700; color:var(--secondary); margin-top:4px; line-height:1.5;">카톡 문구와 출력용 리포트를 목적별로 나눠 생성합니다.</div>
            </div>
            <div style="display:flex; justify-content:flex-end;">
                ${reportCenterAdvancedToggleHtml(studentId, activeTab)}
            </div>
            <div style="display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; background:var(--bg); padding:4px; border-radius:14px;">
                ${tabs.map(t => `
                    <button class="btn ${activeTab === t.key ? 'btn-primary' : ''}"
                            style="min-height:42px; padding:8px 6px; font-size:12px; font-weight:700; border-radius:10px; box-shadow:none; ${activeTab === t.key ? '' : 'background:var(--surface); border:1px solid var(--border);'}"
                            onclick="openReportCenterModal('${escapeReportJsString(studentId)}', '${t.key}')">${t.label}</button>
                `).join('')}
            </div>
            ${bodyHtml}
        </div>
    `;
}

function openReportCenterModal(studentId, activeTab = 'daily', options = {}) {
    if (arguments.length >= 2 && ['daily', 'exam', 'counsel'].includes(activeTab) && !options.forceDrilldown) {
        openReportCenterMenu(activeTab, studentId || '', options);
        return;
    }
    const nav = reportCenterNavState();
    if (!nav.menu || options.forceDrilldown) {
        reportCenterNavTo(nav.level || 'list', {
            archiveFile: nav.archiveFile || '',
            studentId: studentId || nav.studentId || '',
            sessionId: nav.sessionId,
            menu: options.menu || nav.menu || 'schoolExam'
        });
    }
    reportCenterShowWideModal('리포트 센터', reportCenterBuildDrilldownShell(studentId));
}


// ─────────────────────────────────────────
// [Report Center v4] 프리미엄 PDF 평가 리포트 디자인 정식화
// ─────────────────────────────────────────

function reportCenterSafePercent(value) {
    return Number.isFinite(value) ? `${value}%` : '-';
}

function reportCenterGetTargetProgressForReport(studentId) {
    if (typeof computeStudentTargetProgress === 'function') {
        return computeStudentTargetProgress(studentId);
    }
    return null;
}

function reportCenterGetExamReportData(studentId, sessionId = '') {
    const student = (state.db.students || []).find(s => String(s.id) === String(studentId));
    const sessions = reportCenterGetSortedStudentExamSessions(studentId, { includeSimilar: true });
    const session = sessionId
        ? sessions.find(e => String(e.id) === String(sessionId))
        : (sessions.find(e => !reportCenterIsSimilarExam(e)) || sessions[0]);

    if (!student || !session) {
        return { student: student || null, session: session || null, sessions, stats: null, wrongSummary: [], classInfo: reportCenterGetStudentClass(studentId), targetProgress: null, archiveDetails: null };
    }

    const stats = reportCenterBuildQuestionStats(session);
    const wrongSummary = reportCenterBuildWrongSummary(session);
    const classInfo = reportCenterGetStudentClass(studentId);
    const targetProgress = reportCenterGetTargetProgressForReport(studentId);
    const archiveDetails = reportCenterGetCachedArchiveDetails(session.id);

    return { student, session, sessions, stats, wrongSummary, classInfo, targetProgress, archiveDetails };
}

function reportCenterWithArchiveDetails(data, archiveDetails = null) {
    if (!data || !archiveDetails) return data;
    return { ...data, archiveDetails };
}

function reportCenterGetExamReportTeacherMemo() {
    const printMemo = document.getElementById('report-print-teacher-memo');
    if (printMemo) return String(printMemo.value || '').trim();
    return String(document.getElementById('report-center-exam-teacher-memo')?.value || window.AP_REPORT_PENDING_TEACHER_MEMO || '').trim();
}


function reportCenterAiAnalysisCache() {
    window.AP_REPORT_AI_ANALYSIS_CACHE = window.AP_REPORT_AI_ANALYSIS_CACHE || {};
    return window.AP_REPORT_AI_ANALYSIS_CACHE;
}

function reportCenterAiAnalysisStorageKey(sessionId) {
    return `AP_REPORT_AI_ANALYSIS_CACHE_${String(sessionId || '')}`;
}

function reportCenterIsPremiumAiSource(source) {
    const safe = String(source || '').toLowerCase();
    return safe === 'ai' || safe === 'gemini';
}

function reportCenterGetCachedAiAnalysis(sessionId) {
    const key = String(sessionId || '');
    if (!key) return null;

    const memory = reportCenterAiAnalysisCache()[key] || null;
    if (memory && reportCenterIsPremiumAiSource(memory.source)) return memory;

    try {
        const raw = localStorage.getItem(reportCenterAiAnalysisStorageKey(key));
        if (!raw) return null;
        const saved = reportCenterNormalizeAiAnalysis(JSON.parse(raw));
        if (!reportCenterIsPremiumAiSource(saved.source)) return null;
        reportCenterAiAnalysisCache()[key] = saved;
        return saved;
    } catch (e) {
        try { localStorage.removeItem(reportCenterAiAnalysisStorageKey(key)); } catch (removeErr) {}
        return null;
    }
}

function reportCenterSetCachedAiAnalysis(sessionId, payload) {
    if (!sessionId || !payload) return payload;
    const key = String(sessionId);
    const normalized = reportCenterNormalizeAiAnalysis(payload);
    if (!reportCenterIsPremiumAiSource(normalized.source)) {
        delete reportCenterAiAnalysisCache()[key];
        try { localStorage.removeItem(reportCenterAiAnalysisStorageKey(key)); } catch (e) {}
        return normalized;
    }
    reportCenterAiAnalysisCache()[key] = normalized;
    try { localStorage.setItem(reportCenterAiAnalysisStorageKey(key), JSON.stringify(normalized)); } catch (e) {}
    return normalized;
}

function reportCenterStudentReportSyncStore() {
    window.AP_REPORT_STUDENT_REPORT_SYNC = window.AP_REPORT_STUDENT_REPORT_SYNC || {};
    return window.AP_REPORT_STUDENT_REPORT_SYNC;
}

function reportCenterNormalizeJsonPayload(value) {
    if (value === undefined) return undefined;
    if (value === null) return null;
    return typeof value === 'string' ? value : JSON.stringify(value);
}

async function reportCenterSyncStudentReportToServer(archiveFile, studentId, patch = {}) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    if (!archiveKey || !studentId) return null;
    if (typeof api === 'undefined' || !api || typeof api.post !== 'function') return null;
    const body = {
        archive_file: archiveKey,
        student_id: String(studentId),
        report_type: patch.report_type || patch.reportType || 'counsel'
    };
    if (patch.session_id || patch.sessionId) body.session_id = patch.session_id || patch.sessionId;
    if (Object.prototype.hasOwnProperty.call(patch, 'fields_json') || Object.prototype.hasOwnProperty.call(patch, 'fieldsJson')) {
        body.fields_json = reportCenterNormalizeJsonPayload(patch.fields_json ?? patch.fieldsJson);
    }
    if (Object.prototype.hasOwnProperty.call(patch, 'ai_json') || Object.prototype.hasOwnProperty.call(patch, 'aiJson')) {
        body.ai_json = reportCenterNormalizeJsonPayload(patch.ai_json ?? patch.aiJson);
    }
    try {
        return await api.post('student-reports', body);
    } catch (e) {
        console.warn('[reportCenterSyncStudentReportToServer] failed:', e);
        return null;
    }
}

function reportCenterUpsertStudentReportRows(rows = []) {
    if (!state.db) state.db = {};
    const existing = Array.isArray(state.db.exam_student_reports) ? state.db.exam_student_reports : [];
    const byKey = new Map(existing.map(row => [`${reportCenterNormalizeExamAnalysisArchiveKey(row.archive_file || row.archiveFile || '')}::${row.student_id || row.studentId || ''}::${row.report_type || row.reportType || 'counsel'}`, row]));
    rows.forEach(row => {
        const key = `${reportCenterNormalizeExamAnalysisArchiveKey(row.archive_file || row.archiveFile || '')}::${row.student_id || row.studentId || ''}::${row.report_type || row.reportType || 'counsel'}`;
        byKey.set(key, row);
    });
    state.db.exam_student_reports = Array.from(byKey.values());
    return state.db.exam_student_reports;
}

function reportCenterParseStudentReportJson(raw) {
    if (!raw) return null;
    if (typeof raw === 'object') return raw;
    try {
        const parsed = JSON.parse(String(raw));
        return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (e) {
        return null;
    }
}

function reportCenterGetServerStudentReport(studentId, archiveFile, reportType = 'counsel') {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    return (Array.isArray(state?.db?.exam_student_reports) ? state.db.exam_student_reports : [])
        .find(row =>
            reportCenterNormalizeExamAnalysisArchiveKey(row.archive_file || row.archiveFile || '') === archiveKey &&
            String(row.student_id ?? row.studentId ?? '') === String(studentId) &&
            String(row.report_type ?? row.reportType ?? 'counsel') === String(reportType)
        ) || null;
}

function reportCenterHydrateStudentReportAiCache(archiveFile, rows = []) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    rows.forEach(row => {
        const ai = reportCenterParseStudentReportJson(row.ai_json ?? row.aiJson);
        if (!ai) return;
        const session = reportCenterFindStudentSchoolExamSession(row.student_id || row.studentId, archiveKey);
        if (!session || reportCenterGetCachedAiAnalysis(session.id)) return;
        reportCenterSetCachedAiAnalysis(session.id, ai);
    });
}

async function reportCenterLoadStudentReportsFromServer(archiveFile) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    if (!archiveKey) return null;
    const store = reportCenterStudentReportSyncStore();
    if (store[archiveKey] === 'loaded' || store[archiveKey] === 'loading') return null;
    if (typeof api === 'undefined' || !api || typeof api.get !== 'function') return null;
    store[archiveKey] = 'loading';
    try {
        const r = await api.get(`student-reports?archive_file=${encodeURIComponent(archiveKey)}`);
        if (!r || r.success === false) throw new Error(r?.message || r?.error || 'student report load failed');
        const rows = Array.isArray(r.rows) ? r.rows : [];
        reportCenterUpsertStudentReportRows(rows);
        reportCenterHydrateStudentReportAiCache(archiveKey, rows);
        store[archiveKey] = 'loaded';
        return rows;
    } catch (e) {
        store[archiveKey] = 'failed';
        console.warn('[reportCenterLoadStudentReportsFromServer] failed:', e);
        return null;
    }
}

function reportCenterClearCachedAiAnalysis(sessionId) {
    if (!sessionId) return;
    const key = String(sessionId);
    delete reportCenterAiAnalysisCache()[key];
    try { localStorage.removeItem(reportCenterAiAnalysisStorageKey(key)); } catch (e) {}
}

function reportCenterResetExamAiAnalysis(studentId, sessionId = '') {
    reportCenterClearCachedAiAnalysis(sessionId);
    reportCenterRefreshPremiumExamPreview(studentId, sessionId);
    toast('기본 리포트 문구로 복귀했습니다.', 'success');
}

function reportCenterNormalizeAiAnalysis(raw = {}) {
    const safeString = (value) => String(value || '').trim();
    const safeHumanString = (value, blockKey = '') => reportCenterHumanizeKoreanText(safeString(value), {
        ...reportCenterDefaultTextOptions(),
        blockKey,
        source: 'ai'
    });
    const safeArray = (value, blockKey = '') => Array.isArray(value)
        ? value.map(v => safeHumanString(v, blockKey)).filter(Boolean).slice(0, 8)
        : [];
    const risk = safeString(raw.riskLevel || 'stable');
    return {
        summary: safeHumanString(raw.summary, 'summary'),
        diagnosis: safeHumanString(raw.diagnosis, 'teacherOpinion'),
        wrongAnalysis: safeHumanString(raw.wrongAnalysis, 'weakness'),
        nextPlan: safeHumanString(raw.nextPlan, 'plan'),
        parentMessage: safeHumanString(raw.parentMessage, 'parentMessage'),
        kakaoSummary: safeHumanString(raw.kakaoSummary, 'kakaoSummary'),
        teacherMemo: safeString(raw.teacherMemo),
        riskLevel: ['stable', 'watch', 'focus'].includes(risk) ? risk : 'stable',
        mainWeaknesses: safeArray(raw.mainWeaknesses, 'weakness'),
        nextActions: safeArray(raw.nextActions, 'plan'),
        trendSummary: safeHumanString(raw.trendSummary, 'trend'),
        trendDiagnosis: safeHumanString(raw.trendDiagnosis, 'teacherOpinion'),
        finalExamComment: safeHumanString(raw.finalExamComment, 'summary'),
        recurringWeaknesses: safeArray(raw.recurringWeaknesses, 'weakness'),
        longitudinalPlan: safeArray(raw.longitudinalPlan, 'plan'),
        source: safeString(raw.source || raw._source || ''),
        generatedAt: safeString(raw.generatedAt || new Date().toISOString())
    };
}

function reportCenterGetAiAnalysisForReport(sessionId, options = {}) {
    const candidate = options.aiAnalysis ? reportCenterNormalizeAiAnalysis(options.aiAnalysis) : reportCenterGetCachedAiAnalysis(sessionId);
    if (!candidate) return null;
    return reportCenterIsPremiumAiSource(candidate.source) ? candidate : null;
}

// 쉬운말 최종본으로 통합: 선생님 의견은 reportCenterBuildEasyTeacherOpinionLines로 일원화한다.
function reportCenterBuildExamDiagnosisLines(data, teacherMemo = '') {
    return reportCenterBuildEasyTeacherOpinionLines(data, teacherMemo);
}

function reportCenterGetQuestionDetailMap(data) {
    const map = new Map();
    const details = data.archiveDetails?.details || [];
    details.forEach(d => map.set(String(d.questionNo), d));
    return map;
}


function reportCenterLooksLikeCodeText(value) {
    const text = String(value || '').trim();
    if (!text) return false;
    if (/function\s*\(|=>|\breturn\b|document\.|window\.|createElement|appendChild|querySelector|<script|onclick=|<svg|<canvas/i.test(text)) return true;
    if (/[{};]\s*(const|let|var|function)\b/i.test(text)) return true;
    return false;
}

function reportCenterSafeQuestionText(value, limit = 110) {
    if (typeof value === 'function') return '';
    if (value && typeof value === 'object') return '';
    const stripped = reportCenterStripHtml(value);
    if (!stripped || reportCenterLooksLikeCodeText(stripped)) return '';
    return reportCenterTrimText(stripped, limit);
}

function reportCenterBuildParentQuestionInsight(row, detail = null, opts = {}) {
    const qNo = row?.questionNo || detail?.questionNo || '';
    const reviewData = reportCenterParseReviewJson?.(row?.reviewText || row?.review_text || detail?.reviewText || detail?.review_text || '') || null;
    const unit = reviewData?.concept || row?.concept || detail?.concept || row?.unit || detail?.unit || '해당 단원';
    const rate = Number.isFinite(row?.correctRate) ? row.correctRate : null;
    const bank = REPORT_COPY_BANK.questionInsight;
    const tag = reportCenterResolveErrorTag({ ...(reviewData || {}), tag: row?.tag || reviewData?.tag }, rate);
    const key = tag === '계산·검산' ? 'easy'
        : tag === '풀이 순서' ? 'mid'
        : tag === '조건 해석' ? 'hard'
        : tag === '개념 재정리' ? 'veryHard'
        : rate === null ? 'unknown'
        : rate >= 85 ? 'easy'
        : rate >= 65 ? 'mid'
        : rate >= 45 ? 'hard'
        : 'veryHard';
    const entry = bank[key];
    if (opts.mode === 'short') return reportCopyFillSlots(entry.short, { qNo, unit });
    const cards = entry.cards;
    const idx = Number.isInteger(opts.index) ? opts.index : 0;
    return reportCopyFillSlots(cards[idx % cards.length], { qNo, unit });
}

function reportCenterErrorTags() {
    return ['계산·검산', '풀이 순서', '조건 해석', '개념 재정리'];
}

function reportCenterResolveErrorTag(reviewData = {}, correctRate = null) {
    const explicit = String(reviewData?.tag || '').trim();
    if (reportCenterErrorTags().includes(explicit)) return explicit;
    if (correctRate === null || correctRate === undefined || correctRate === '') return null;
    const rate = Number(correctRate);
    if (!Number.isFinite(rate)) return null;
    if (rate >= 85) return '계산·검산';
    if (rate >= 65) return '풀이 순서';
    if (rate >= 45) return '조건 해석';
    return '개념 재정리';
}

function reportCenterAssertParentSafe(text) {
    let value = String(text || '');
    value = value
        .replace(/코호트/g, '전체 응시')
        .replace(/raw|archive|아카이브|review_text|blueprint/gi, '')
        .replace(/향후에는/g, '앞으로는')
        .replace(/향후/g, '앞으로')
        .replace(/시사점/g, '확인할 점')
        .replace(/유의미한/g, '의미 있는')
        .replace(/다각도로/g, '함께')
        .replace(/체계적인 관리/g, '차근차근 관리')
        .replace(/개선이 기대됩니다/g, '차근차근 나아질 수 있습니다')
        .replace(/도움이 될 것으로 보입니다/g, '도움이 됩니다')
        .replace(/종합적으로 파악/g, '함께 확인')
        .replace(/확인이 필요합니다/g, '다시 점검하겠습니다')
        .replace(/보완 포인트|보완 지점/g, '다시 볼 부분')
        .replace(/학습 흐름/g, '풀이 과정')
        .replace(/풀이 흐름/g, '풀이 과정')
        .replace(/우선\s*확인\s*문항|우선확인문항|실제\s*문항|먼저\s*볼\s*문항/g, '대표 문항')
        .replace(/묻는 것/g, '확인한 내용')
        .replace(/함정/g, '실수하기 쉬운 부분')
        .replace(/풀이 포인트/g, '다시 정리할 부분')
        // "정답률 7%의 매우 어려운 문항" 같은 서술형(%의)은 학부모 허용 — 통계 나열만 치환
        .replace(/전체\s*정답률\s*\d+(?:\.\d+)?%(?!의|로)/g, '많은 학생이 어려워한 문항')
        .replace(/반\s*정답률\s*\d+(?:\.\d+)?%(?!의|로)/g, '우리 반에서도 쉽지 않았던 문항')
        // 구문 전체 단위로 제거 (부분 삭제 시 "문항 원문 "처럼 덜렁 남는 것 방지)
        .replace(/문항 원문 확인 불가|비교 자료 부족|전체 정답률 자료 부족|자료 부족|데이터 없음|확인 불가/g, '')
        .replace(/풀이 시작점/g, '조건과 식을 세우는 순서')
        .replace(/안정적으로 잡겠습니다/g, '스스로 정리하는 연습을 하겠습니다')
        .replace(/오답 단원의 핵심 풀이/g, '틀린 문항의 풀이 과정')
        .replace(/오답 환원|답습 대응/g, '필요한 개념과 풀이 순서')
        // 가정 지도 제안 금지 정책: AI 산출물에 섞여 나와도 문장 단위로 제거한다.
        .replace(/가정에서(?:는|도)?\s[^.!?\n]*[.!?]?\s*/g, '')
        .replace(/\s{2,}/g, ' ')
        .replace(/\s+([,.])/g, '$1')
        .trim();
    return value;
}

// 학부모 문장에 함정 원문을 얹어도 자연스러운지 판정한다.
// 한글이 충분하고 수식/기호가 과하지 않은 서술문만 통과(코드/수식 축약은 제외).
function reportCenterTrapReadsNatural(text) {
    const value = String(text || '').trim();
    if (!value) return false;
    const hangul = (value.match(/[가-힣]/g) || []).length;
    if (hangul < 6) return false;
    const symbols = (value.match(/[=^/√{}\\()|<>]/g) || []).length;
    return symbols <= 2 && (hangul / value.length) >= 0.4;
}

function reportCenterBuildParentSafeQuestionComment(row = {}, detail = null, opts = {}) {
    const reviewData = reportCenterParseReviewJson?.(row.reviewText || row.review_text || detail?.reviewText || detail?.review_text || '') || {};
    const concept = reviewData.concept || row.concept || detail?.concept || row.unit || row.unitKey || detail?.unit || '해당 단원';
    if (opts?.mode === 'short') {
        const shortText = row.short || row.shortComment || row.diagnosisShort || detail?.short || detail?.shortComment || detail?.diagnosisShort || '';
        const conceptText = concept && concept !== '해당 단원' ? String(concept).trim() : '';
        const joined = [shortText, conceptText].filter(Boolean).join(' · ');
        if (joined) return reportCenterAssertParentSafe(reportCenterNormalizeMathText(joined));
    }
    const rawTrap = reportCenterLooksLikeCodeText(reviewData.trap || '') ? '' : String(reviewData.trap || '').trim();
    const trap = reportCenterTrapReadsNatural(rawTrap) ? rawTrap : '';
    const base = reportCenterBuildParentQuestionInsight({ ...row, ...reviewData, unit: concept }, detail, opts);
    const trapSentence = trap
        ? ` 특히 ${trap.replace(/[.。]+$/g, '')} 부분을 다음 수업에서 다시 정리하겠습니다.`
        : '';
    const toned = typeof reportHumanizeApplyApMathTone === 'function'
        ? reportHumanizeApplyApMathTone(`${base}${trapSentence}`, 'parent')
        : `${base}${trapSentence}`;
    return reportCenterAssertParentSafe(reportCenterNormalizeMathText(toned));
}

// 학부모용 문항 3블록 서술: 해석(정답률+난도 헤드라인/이유) · 오답 의미 · 다음 수업 계획.
// 정답률/태그/개념/함정(자연문일 때만)을 근거로 생성 — 근거 밖 내용 창작 금지.
function reportCenterBuildParentQuestionNarrative(row = {}, detail = null) {
    const reviewData = reportCenterParseReviewJson?.(row.reviewText || row.review_text || detail?.reviewText || detail?.review_text || '') || {};
    const concept = String(reviewData.concept || row.concept || detail?.concept || row.unit || row.unitKey || detail?.unit || '').trim();
    const rate = Number.isFinite(Number(row.correctRate ?? detail?.correctRate)) ? Math.round(Number(row.correctRate ?? detail?.correctRate)) : null;
    const rawTag = String(reviewData.tag || row.tag || '').trim();
    const resolvedTag = reportCenterResolveErrorTag(reviewData, rate) || '';
    const tagText = `${rawTag} ${resolvedTag}`;
    const tag = /계산|검산|산술|부호/.test(tagText) ? 'calc'
        : /순서|절차|단계|풀이/.test(tagText) ? 'order'
        : /조건|해석|범위|경계/.test(tagText) ? 'condition'
        : /개념|정리|공식/.test(tagText) ? 'concept'
        : rate !== null && rate >= 85 ? 'calc'
        : rate !== null && rate >= 65 ? 'order'
        : rate !== null && rate >= 45 ? 'condition'
        : 'concept';
    const rawTrap = reportCenterLooksLikeCodeText(reviewData.trap || '') ? '' : String(reviewData.trap || '').trim();
    const trap = reportCenterTrapReadsNatural(rawTrap) ? rawTrap.replace(/[.!?。]+$/g, '') : '';

    const headline = rate === null
        ? (concept ? `${concept} 적용 과정을 확인하는 문항입니다.` : '핵심 개념 적용을 확인하는 문항입니다.')
        : rate >= 85 ? `전체 정답률 ${rate}%로 대부분 맞힌 기본 문항입니다.`
        : rate >= 65 ? '기본 개념은 잡혀 있어도 풀이 순서에서 실수가 나올 수 있는 문항입니다.'
        : rate >= 45 ? '전체적으로도 쉽지 않았던 적용 문항입니다.'
        : `전체 정답률 ${rate}%의 매우 어려운 최상위 문항입니다.`;

    const reason = trap
        ? `${trap} 부분에서 판단이 흔들리기 쉬웠던 문항입니다.`
        : concept
            ? `${concept} 개념을 문제 상황에 연결하는 과정이 핵심이었습니다.`
            : '';

    const meaningByTag = {
        calc: '대부분의 학생이 해결한 문항이기 때문에 개념 부족보다는 계산과 마무리 확인, 부호 검산 과정에서 실수가 있었을 가능성이 큽니다.',
        order: '개념은 알고 있어도 어느 단계부터 정리할지 흔들리면 감점될 수 있는 문항입니다.',
        condition: '조건을 식으로 옮기고 범위를 끝까지 확인하는 과정이 핵심이었습니다.',
        concept: '해당 개념을 문제에 적용하는 과정이 아직 충분히 안정되지 않은 것으로 보입니다.'
    };
    const actionByTag = {
        calc: '다음 수업에서는 풀이 후 검산 습관과 부호 확인을 바로 점검하겠습니다.',
        order: '같은 유형을 짧게 반복해 조건 표시와 식 세우는 순서를 확인하겠습니다.',
        condition: '조건을 먼저 정리하고 식을 세우는 첫 단계를 다시 연습하겠습니다.',
        concept: '기본 개념을 다시 확인한 뒤 유사 문항에 적용하는 연습을 진행하겠습니다.'
    };
    const keywordAction = /함수|그래프|활용/.test(concept)
        ? ' 특히 상황 해석, 표 만들기, 식 확인 순서로 풀이를 정리하겠습니다.'
        : /부등식|범위/.test(concept)
        ? ' 특히 범위 표시와 경계값 확인을 함께 점검하겠습니다.'
        : /이차방정식|방정식|식/.test(concept)
        ? ' 특히 조건 정리와 식 변형 과정을 한 줄씩 확인하겠습니다.'
        : /인수분해/.test(concept)
        ? ' 특히 부호 확인과 전개 검산을 함께 진행하겠습니다.'
        : /확률|경우/.test(concept)
        ? ' 특히 조건 분류와 중복 확인을 표로 정리하겠습니다.'
        : /도형/.test(concept)
        ? ' 특히 그림에 조건을 표시하고 관계식을 세우는 연습을 하겠습니다.'
        : '';
    const meaning = meaningByTag[tag] || '다음 수업에서 조건과 식을 세우는 순서를 함께 확인하겠습니다.';
    const action = (rate !== null && rate < 45)
        ? `최상위 난도 문항 대비 훈련으로 다음 시험 준비에 맞춰 진행하겠습니다.${keywordAction}`
        : `${actionByTag[tag] || '같은 유형을 다음 수업에서 다시 풀이하며 확인하겠습니다.'}${keywordAction}`;

    const clean = value => reportCenterAssertParentSafe(reportCenterNormalizeMathText(String(value || '')))
        .replace(/\b(raw|archive|blueprint|review_text)\b/gi, '')
        .replace(/자료 없음|확인 불가|못함|부족함|위험|왜곡/g, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    return {
        headline: clean(headline),
        reason: clean(reason),
        meaning: clean(meaning),
        action: clean(action)
    };
}

function reportCenterFormatParentQuestionRate(value) {
    const rate = Number(value);
    return Number.isFinite(rate) ? `${Math.round(rate)}%` : '-';
}

function reportCenterPickNonDuplicateCommentText(candidates = [], usedComments = []) {
    const list = candidates.map(value => String(value || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
    if (!list.length) return '';
    const used = Array.isArray(usedComments) ? usedComments : [];
    const signature = text => String(text || '')
        .replace(/^\d+\s*번은\s*/, '')
        .replace(/전체 정답률\s*\d+%/g, '전체 정답률')
        .replace(/\d+%/g, '%')
        .replace(/\s+/g, ' ')
        .trim();
    const usedSignatures = new Set(used.map(signature));
    // 같은 난도·계열이면 후보 문장이 단원명만 다르고 구조가 같다. 시그니처만으론 걸러지지 않으므로,
    // 호출 순서(usedComments 길이)에 따라 시작 인덱스를 회전시켜 문항마다 다른 opener/meaning 조합을 쓴다.
    const offset = list.length ? used.length % list.length : 0;
    let picked = null;
    for (let i = 0; i < list.length; i++) {
        const cand = list[(offset + i) % list.length];
        if (!usedSignatures.has(signature(cand))) { picked = cand; break; }
    }
    if (!picked) picked = list[offset] || list[0];
    if (Array.isArray(usedComments)) usedComments.push(picked);
    return picked;
}

function reportCenterBuildParentQuestionParagraph(row = {}, detail = null, options = {}) {
    const reviewData = reportCenterParseReviewJson?.(row.reviewText || row.review_text || detail?.reviewText || detail?.review_text || '') || {};
    const qNo = row?.questionNo ?? row?.question_no ?? detail?.questionNo ?? detail?.question_no ?? '';
    const concept = String(reviewData.concept || row?.unit || row?.unitKey || row?.concept || detail?.unit || detail?.concept || '해당 단원').trim() || '해당 단원';
    const rate = Number(row?.correctRate ?? detail?.correctRate);
    const rateBand = !Number.isFinite(rate) ? 'unknown' : rate >= 85 ? 'easyMiss' : rate < 45 ? 'hard' : rate < 70 ? 'midHard' : 'standard';
    const rateText = Number.isFinite(rate) ? `전체 정답률 ${Math.round(rate)}%` : '정답률 확인 대상';
    const explicitTag = String(reviewData.tag || '').trim();
    const hasExplicitTag = reportCenterErrorTags().includes(explicitTag);
    const resolvedTag = reportCenterResolveErrorTag(reviewData, Number.isFinite(rate) ? rate : null) || '';
    const tagText = `${explicitTag} ${resolvedTag}`;
    const trap = reportCenterTrapReadsNatural(reviewData.trap || '') ? String(reviewData.trap).trim() : '';
    const family = hasExplicitTag && /계산|검산/.test(explicitTag)
        ? 'calc'
        : hasExplicitTag && /풀이 순서/.test(explicitTag)
            ? 'concept'
            : hasExplicitTag && /조건|해석/.test(explicitTag)
                ? 'condition'
                : hasExplicitTag && /개념/.test(explicitTag)
                    ? 'concept'
                    : /조건|해석|범위|경계|부등식|방정식|함수|그래프|활용/.test(`${concept} ${tagText}`)
        ? 'condition'
        : /계산|검산|부호|정리|전개|인수분해/.test(`${concept} ${tagText}`)
            ? 'calc'
            : /도형|각|삼각|원|넓이|길이/.test(`${concept} ${tagText}`)
                ? 'geometry'
                : 'concept';
    const trapCore = trap.replace(/[.。]\s*$/, '');
    // trap이 이미 완결된 절(~다/~요)이면 그대로, 명사구면 자연스러운 접미사를 붙인다.
    const trapSentence = trap
        ? (/[다요]$/.test(trapCore) ? ` 특히 ${trapCore}.` : ` 특히 ${trapCore} 부분을 유의해야 했습니다.`)
        : '';
    const openers = {
        easyMiss: [
            `${qNo || ''}번은 ${concept} 기본 풀이를 알고 있어도 마무리 확인에서 실점하기 쉬운 문항입니다.`,
            `${qNo || ''}번은 ${concept} 단원의 기본형에 가깝지만 답을 확정하는 단계가 중요했던 문항입니다.`,
            `${qNo || ''}번은 ${concept} 계산을 끝까지 검산해야 점수를 지킬 수 있었던 문항입니다.`,
            `${qNo || ''}번은 풀이 방향보다 마지막 확인 습관이 더 크게 작용한 ${concept} 문항입니다.`,
            `${qNo || ''}번은 익숙한 ${concept} 유형 안에서 작은 실수가 나오기 쉬웠던 문항입니다.`
        ],
        hard: [
            `${qNo || ''}번은 ${rateText}의 고난도 문항으로, ${concept}에서 여러 단계를 끝까지 연결해야 했습니다.`,
            `${qNo || ''}번은 여러 단계를 차례로 정리해야 하는 ${concept} 문항입니다.`,
            `${qNo || ''}번은 ${concept} 조건을 한 번에 처리하기보다 단계별로 나눠야 했던 문항입니다.`,
            `${qNo || ''}번은 정답률이 낮았던 만큼 ${concept} 적용 순서가 까다로웠던 문항입니다.`,
            `${qNo || ''}번은 앞 단계 판단이 뒤 계산까지 이어지는 ${concept} 고난도 문항입니다.`
        ],
        midHard: [
            `${qNo || ''}번은 ${concept} 개념을 문제 상황에 맞게 적용해야 했던 문항입니다.`,
            `${qNo || ''}번은 풀이 방향을 잡은 뒤 ${concept} 처리 순서를 유지하는 힘이 필요했습니다.`,
            `${qNo || ''}번은 ${concept} 조건을 읽은 뒤 알맞은 식으로 옮기는 판단이 필요했습니다.`,
            `${qNo || ''}번은 중간 난도 이상으로 ${concept} 적용 과정을 차분히 이어가야 했습니다.`,
            `${qNo || ''}번은 ${concept} 풀이 기준을 세운 뒤 답까지 밀고 가야 했던 문항입니다.`
        ],
        standard: [
            `${qNo || ''}번은 ${concept}에서 작은 확인 습관이 점수로 이어지는 문항입니다.`,
            `${qNo || ''}번은 ${concept} 개념과 답안 정리를 함께 봐야 하는 문항입니다.`,
            `${qNo || ''}번은 ${concept} 풀이를 시작한 뒤 마무리 기준을 확인해야 했던 문항입니다.`,
            `${qNo || ''}번은 기본 개념을 적용하면서 답안 범위까지 점검해야 했던 문항입니다.`,
            `${qNo || ''}번은 ${concept} 유형 안에서 풀이 순서를 안정적으로 유지해야 했습니다.`
        ],
        unknown: [
            `${qNo || ''}번은 ${concept} 풀이 과정을 한 번 더 짚어볼 문항입니다.`,
            `${qNo || ''}번은 ${concept} 단원의 풀이 순서를 차분히 복기할 문항입니다.`,
            `${qNo || ''}번은 ${concept} 조건을 다시 읽고 식으로 옮기는 과정을 볼 문항입니다.`,
            `${qNo || ''}번은 답을 구하기 전 필요한 개념을 먼저 정리해야 했던 문항입니다.`,
            `${qNo || ''}번은 풀이 출발점을 다시 확인하면 정리가 쉬워지는 문항입니다.`
        ]
    };
    const meanings = {
        condition: [
            `이번 오답은 조건을 식으로 옮기고 범위까지 확인하는 과정에서 정리가 더 필요했던 것으로 보입니다.${trapSentence}`,
            `문장 조건을 표시한 뒤 어떤 식으로 연결할지 정리하는 단계가 핵심이었습니다.${trapSentence}`,
            `주어진 조건의 순서를 먼저 나누어 봐야 계산식이 흔들리지 않는 문항이었습니다.${trapSentence}`,
            `조건 사이의 관계를 한 줄씩 확인한 뒤 식으로 옮기는 과정이 중요했습니다.${trapSentence}`,
            `문제에서 요구한 값을 끝까지 붙잡고 조건을 연결해야 하는 문항이었습니다.${trapSentence}`
        ],
        calc: [
            `개념 부족만의 문제라기보다 계산, 부호, 검산 과정의 점검이 더 필요했던 실점으로 보입니다.${trapSentence}`,
            `풀이 과정은 접근했더라도 중간 정리와 답안 마무리에서 오차가 생기기 쉬웠습니다.${trapSentence}`,
            `계산을 이어가는 과정에서 부호와 항 정리를 끝까지 맞추는 것이 관건이었습니다.${trapSentence}`,
            `처음 세운 식은 맞더라도 마지막 검산 단계에서 한 번 더 확인해야 했던 문항입니다.${trapSentence}`,
            `계산 순서가 길어질수록 중간값을 따로 점검하는 습관이 필요한 문항이었습니다.${trapSentence}`
        ],
        geometry: [
            `그림의 조건을 표시하고 필요한 관계식을 찾는 순서가 중요한 문항이었습니다.${trapSentence}`,
            `도형 정보를 한 번에 보려 하기보다 조건을 나누어 정리하는 과정이 필요했습니다.${trapSentence}`,
            `각도, 길이, 넓이 중 어떤 정보를 먼저 써야 하는지 구분하는 힘이 필요했습니다.${trapSentence}`,
            `그림에 표시된 단서를 식과 연결하는 단계에서 한 번 더 정리가 필요했습니다.${trapSentence}`,
            `보이는 모양보다 숨어 있는 관계를 먼저 찾는 것이 핵심이었습니다.${trapSentence}`
        ],
        concept: [
            `알고 있는 개념을 낯선 형태의 문제에 적용하는 순서에서 정리가 더 필요했던 것으로 보입니다.${trapSentence}`,
            `풀이 시작 후 어떤 개념을 먼저 써야 하는지 정리하는 과정이 핵심이었습니다.${trapSentence}`,
            `문제 조건에 맞는 개념을 골라 적용하는 판단이 중요했습니다.${trapSentence}`,
            `기본 개념을 알고 있어도 문항 형태가 바뀌면 적용 순서를 다시 잡아야 했습니다.${trapSentence}`,
            `풀이 방향을 정한 뒤 끝까지 같은 기준으로 정리하는 힘이 필요했습니다.${trapSentence}`
        ]
    };
    // 태그가 직접 입력되지 않은 경우 정답률로 추정한 계열은 문항의 성격을 고르는 데만 쓴다.
    // 학생의 오답 원인이나 학습 상태를 단정하는 문장에는 쓰지 않는다.
    const factualMeanings = {
        condition: [
            `이 문항은 주어진 조건을 식으로 정확히 옮기는 과정이 중요한 문제입니다.${trapSentence}`,
            `이 문항은 조건의 관계와 범위까지 확인해야 답을 정할 수 있는 문제입니다.${trapSentence}`,
            `이 문항은 조건을 순서대로 정리해 식으로 연결해야 하는 문제입니다.${trapSentence}`,
            `이 문항은 문장에 제시된 조건을 빠짐없이 확인하는 과정이 중요한 문제입니다.${trapSentence}`,
            `이 문항은 요구한 값과 조건을 끝까지 연결해 확인해야 하는 문제입니다.${trapSentence}`
        ],
        calc: [
            `이 문항은 계산과 부호를 끝까지 확인해야 답을 정할 수 있는 문제입니다.${trapSentence}`,
            `이 문항은 중간 계산과 답안 마무리를 함께 확인해야 하는 문제입니다.${trapSentence}`,
            `이 문항은 계산 과정의 항 정리와 부호 확인이 중요한 문제입니다.${trapSentence}`,
            `이 문항은 식을 세운 뒤 마지막 검산까지 필요한 문제입니다.${trapSentence}`,
            `이 문항은 계산 순서와 중간값을 차례로 확인해야 하는 문제입니다.${trapSentence}`
        ],
        geometry: [
            `이 문항은 그림의 조건과 필요한 관계식을 연결하는 과정이 중요한 문제입니다.${trapSentence}`,
            `이 문항은 도형 정보를 조건별로 나누어 정리해야 하는 문제입니다.${trapSentence}`,
            `이 문항은 각도, 길이, 넓이 중 필요한 정보를 구분해야 하는 문제입니다.${trapSentence}`,
            `이 문항은 그림의 단서를 식과 연결해 확인해야 하는 문제입니다.${trapSentence}`,
            `이 문항은 보이는 모양과 조건의 관계를 함께 확인해야 하는 문제입니다.${trapSentence}`
        ],
        concept: [
            `이 문항은 기본 개념을 문항 형태에 맞게 적용해야 하는 문제입니다.${trapSentence}`,
            `이 문항은 풀이에 필요한 개념을 먼저 정리해 적용해야 하는 문제입니다.${trapSentence}`,
            `이 문항은 문제 조건에 맞는 개념을 골라 적용해야 하는 문제입니다.${trapSentence}`,
            `이 문항은 기본 개념과 문항 조건을 연결해 풀어야 하는 문제입니다.${trapSentence}`,
            `이 문항은 풀이 기준을 정한 뒤 같은 기준으로 답까지 정리해야 하는 문제입니다.${trapSentence}`
        ]
    };
    // 문항별 코멘트는 진단(무엇이·왜 흔들렸는지)만 담는다. 향후 조치/방향은 담임 총평·앞으로의 학습 방향에서 다룬다.
    const openerList = openers[rateBand];
    const meaningList = hasExplicitTag ? meanings[family] : factualMeanings[family];
    const candidates = Array.from({ length: Math.max(openerList.length, meaningList.length) }, (_, index) => {
        const opener = openerList[index % openerList.length];
        return `${opener} ${meaningList[index % meaningList.length]}`;
    });
    return reportCenterAssertParentSafe(reportCenterPickNonDuplicateCommentText(candidates, options.usedComments || []));
}

function reportCenterResolveAiParentToneBand(data = {}, selectedWrongRows = []) {
    const session = data?.session || {};
    const stats = data?.stats || {};
    const wrongRows = Array.isArray(selectedWrongRows) && selectedWrongRows.length
        ? selectedWrongRows
        : (Array.isArray(stats.wrongRows) ? stats.wrongRows : []);
    const wrongCount = wrongRows.length;
    const score = reportCenterOfficialExamScore(session);
    const overallAverage = reportCenterOfficialExamScore({ score: stats.overallAvg ?? stats.overallAverage ?? stats.averageScore });
    const questionCount = Number(
        session.question_count ?? session.questionCount ?? stats.questionCount ?? stats.totalQuestions ?? stats.totalCount
    );
    const correctRate = Number.isFinite(Number(stats.correctRate))
        ? Number(stats.correctRate)
        : (Number.isFinite(questionCount) && questionCount > 0 ? ((questionCount - wrongCount) / questionCount) * 100 : null);
    const wrongRatio = Number.isFinite(questionCount) && questionCount > 0 ? wrongCount / questionCount : null;
    const lowerScoreSupportMode = (
        (Number.isFinite(score) && Number.isFinite(overallAverage) && score <= overallAverage - 10) ||
        wrongCount >= 6 ||
        (Number.isFinite(correctRate) && correctRate < 65) ||
        (wrongRatio !== null && wrongRatio >= 0.35)
    );
    const perfect = !lowerScoreSupportMode && wrongCount === 0 && (
        (Number.isFinite(score) && score >= 100) ||
        (Number.isFinite(correctRate) && correctRate >= 100) ||
        (Number.isFinite(questionCount) && questionCount > 0)
    );
    const high = !lowerScoreSupportMode && !perfect && (
        (Number.isFinite(score) && score >= 90) ||
        wrongCount <= 1
    );
    if (lowerScoreSupportMode) return 'lower';
    if (perfect) return 'perfect';
    if (high) return 'high';
    return 'middle';
}

// 이름 끝 글자의 받침 유무를 판별한다. (조사/호칭 어미 분기용)
function reportCenterHasFinalConsonant(text) {
    const value = String(text || '').trim();
    if (!value) return false;
    const code = value.charCodeAt(value.length - 1);
    if (code < 0xAC00 || code > 0xD7A3) return false;
    return (code - 0xAC00) % 28 > 0;
}

// 선생님이 부르는 호칭을 만든다: 3자 이름은 성을 떼고, 받침이 있으면 '이'를 붙인다.
// 예: 유예준→예준이, 김지우→지우, 박솔→솔이. '이'가 붙으면 뒤 조사는 항상 는/가.
function reportCenterFamiliarName(name) {
    const value = String(name || '').trim() || '학생';
    const given = /^[가-힣]{3}$/.test(value) ? value.slice(1) : value;
    // 순수 한글 1~3자 이름에만 '이'를 붙인다. ('학생', 공백 포함, 영문 등은 그대로)
    if (given === '학생' || !/^[가-힣]{1,3}$/.test(given)) return given;
    return reportCenterHasFinalConsonant(given) ? `${given}이` : given;
}

// 시험 시기(중간/기말·학기)와 학년으로 다음 커리큘럼 안내 문장을 만든다.
// 날짜/제목 파싱이 실패하면 일반형("새 단원 진도")으로 폴백한다.
function reportCenterBuildNextCurriculumMessage(data = {}) {
    const session = data?.session || {};
    const key = typeof reportCenterDeriveSchoolExamKey === 'function' ? reportCenterDeriveSchoolExamKey(session) : {};
    const gradeStage = reportCenterResolveGradeStage(data);
    if (key?.examType === 'midterm') {
        return '다음 수업부터는 기말고사 범위 단원으로 진도를 이어갑니다.';
    }
    if (key?.examType === 'final') {
        if (key.semester === '1학기') {
            return '이번 시험 범위 단원은 여기서 마무리하고, 여름방학부터 2학기 과정 진도로 넘어갑니다.';
        }
        if (key.semester === '2학기') {
            if (gradeStage === 'middle3') return '이번 시험으로 중등 과정은 마무리하고, 겨울방학부터 고등 과정 선행 진도로 넘어갑니다.';
            if (gradeStage === 'high3') return '이번 시험으로 고등 내신 과정은 마무리하고, 이후 학습 일정은 개별 상담으로 안내드리겠습니다.';
            return '이번 학기 과정은 여기서 마무리하고, 겨울방학부터 다음 학년 과정 선행 진도로 넘어갑니다.';
        }
        return '이번 시험 범위 단원은 여기서 마무리하고, 다음 수업부터 새 단원 진도로 넘어갑니다.';
    }
    return '다음 수업부터는 새 단원 진도로 넘어갑니다.';
}

// 리포트는 오답 정리 수업이 끝난 뒤 발송되므로, 조치 문장은 완료 보고 시제로 쓴다.
// 문체는 담당 선생님이 학부모에게 직접 보내는 안내(이름 주어, 구어형 존댓말)로 통일한다.
function reportCenterGetAiParentToneSeed(data = {}, selectedWrongRows = []) {
    const band = reportCenterResolveAiParentToneBand(data, selectedWrongRows);
    const examTitle = String(data?.session?.exam_title || data?.session?.examTitle || '');
    const resultLabel = /기출/.test(examTitle) ? '이번 학교 기출시험' : '이번 시험';
    const who = reportCenterFamiliarName(data?.student?.name);
    const seeds = {
        lower: {
            positiveAnchor: `${resultLabel}으로 ${who}가 먼저 다시 봐야 할 부분이 분명하게 확인됐습니다.`,
            teacherCareMessage: '오답 문항은 수업에서 중요한 문항부터 이미 다시 풀어 정리했습니다.',
            parentReassurance: '한꺼번에 많은 양을 풀리기보다 순서대로, 제가 수업에서 직접 챙기면서 관리하겠습니다.'
        },
        middle: {
            positiveAnchor: `${who}는 맞힌 문항에서 기본 개념 적용이 잘 됐습니다.`,
            teacherCareMessage: '오답 문항은 수업에서 우선순위대로 다시 풀어 정리했습니다.',
            parentReassurance: '이번에 확인된 계산 마무리 습관은 새 단원을 풀면서 제가 이어서 잡아가겠습니다.'
        },
        high: {
            positiveAnchor: `${who}는 대부분의 문항을 정확하게 해결했습니다.`,
            teacherCareMessage: '오답 문항은 수업 시간에 같이 다시 풀었고, 문제 조건을 식으로 옮기는 부분을 한 번 더 정리해 두었습니다.',
            parentReassurance: '이번에 보인 조건 해석 습관은 새 단원 수업에서도 제가 계속 확인하겠습니다.'
        },
        perfect: {
            positiveAnchor: `${who}는 이번 시험에서 전 문항을 정확히 해결했습니다. 시험 범위 개념 이해와 계산 모두 흔들림 없이 마무리했습니다.`,
            teacherCareMessage: '수업에서는 이제 고난도 변형 문제와 서술형 답안 완성도를 함께 보겠습니다.',
            parentReassurance: ''
        }
    };
    return { band, ...seeds[band] };
}

function reportCenterResolveParentReportType(data = {}) {
    const session = data?.session || {};
    const raw = [
        session.reportType,
        session.report_type,
        session.assessmentType,
        data?.reportType,
        data?.report_type,
        session.exam_title,
        session.examTitle
    ].map(value => String(value || '')).join(' ');
    if (/원내|내부|internal/i.test(raw)) return 'internalAssessment';
    if (/단원|unit/i.test(raw)) return 'unitTest';
    return 'schoolPastExamResult';
}

function reportCenterResolveGradeStage(data = {}) {
    const session = data?.session || {};
    const student = data?.student || {};
    const stats = data?.stats || {};
    const candidates = [
        student.grade,
        student.school_grade,
        student.gradeName,
        session.grade,
        session.school_grade,
        stats.grade,
        stats.className,
        stats.class_name,
        stats.classTitle
    ];
    for (const value of candidates) {
        const compact = String(value || '').replace(/\s+/g, '');
        if (!compact) continue;
        const normalized = normalizeReportGrade(compact);
        const middle = normalized.match(/^중([123])$/) || compact.match(/중(?:학교)?([123])(?:학년)?/);
        if (middle) return `middle${middle[1]}`;
        const high = normalized.match(/^고([123])$/) || compact.match(/고(?:등|등학교)?([123])(?:학년)?/);
        if (high) return `high${high[1]}`;
        const elementary = compact.match(/초(?:등|등학교)?([456])(?:학년)?|예비중/);
        if (elementary) return 'elementaryOrPrep';
    }
    return '';
}

function reportCenterBuildLongTermPlanMessage(data = {}, toneBand = 'middle', reportType = 'schoolPastExamResult') {
    const gradeStage = reportCenterResolveGradeStage(data);
    const isInternal = reportType === 'internalAssessment';
    const examTitle = String(data?.session?.exam_title || data?.session?.examTitle || '');
    const resultLabel = /기출/.test(examTitle) ? '이번 학교 기출시험 결과' : '이번 시험 결과';
    const bandPlans = {
        lower: {
            middle3: '고등 선행을 빠르게 나가기보다 중등 핵심 단원의 빈틈을 줄여 고등 수학을 버틸 수 있는 기본기를 만드는 것이 우선입니다.',
            high: '지금 단계에서는 새 진도를 무리하게 늘리기보다, 반복 감점이 생기는 단원과 풀이 습관을 먼저 정리해 남은 내신에서 확보할 수 있는 점수를 늘리겠습니다.'
        },
        middle: {
            middle3: '고등 내신 상위권으로 가기 위해서는 지금부터 풀이 순서와 조건 해석의 흔들림을 줄이는 것이 중요합니다.',
            high: '앞으로는 문제 수를 늘리는 것보다 조건 해석, 시간 안배, 답안 마무리의 흔들림을 줄여 안정적인 등급 관리로 이어가겠습니다.'
        },
        high: {
            middle3: '현재 결과가 유지된다면 고등 내신에서도 1등급권을 목표로 관리해볼 수 있는 상태입니다.',
            high: '현재 정확도를 유지한다면 학교별 고난도 유형과 서술형 감점 관리를 통해 상위권 등급을 목표로 수업을 이어갈 수 있습니다.'
        },
        perfect: {
            middle3: '이번처럼 정확도와 풀이 완성도가 유지된다면 고등 내신에서도 1등급권을 목표로 관리해볼 수 있는 좋은 상태입니다.',
            high: '이번 수준의 정확도가 이어진다면 학교별 고난도 변형과 서술형 답안 완성도를 더해 상위권 등급을 목표로 할 수 있습니다.'
        }
    };
    const band = bandPlans[toneBand] || bandPlans.middle;
    if (gradeStage === 'elementaryOrPrep') {
        return '앞으로의 관리 방향도 함께 말씀드리면, 지금 단계에서는 어려운 문제를 많이 푸는 것보다 조건을 정확히 읽고 식으로 옮기는 습관을 만드는 것이 중요합니다. 계산 정확도, 문장제 해석, 풀이 과정을 쓰는 습관을 함께 관리해 중학교 수학으로 자연스럽게 이어가겠습니다.';
    }
    if (gradeStage === 'middle1') {
        const intro = isInternal
            ? '중1 과정은 학교 시험이 없더라도 중학교 수학의 풀이 방식에 적응하는 중요한 시기입니다.'
            : '중1 과정은 첫 내신을 준비하기 전에 중학교 수학의 풀이 방식과 평가 문항에 익숙해지는 시기입니다.';
        const middle1Close = (toneBand === 'perfect' || toneBand === 'high')
            ? '이번 결과에서 조건 읽기, 식 세우기, 풀이 마무리가 잘 잡혀 있는 것이 확인된 만큼, 같은 방식으로 첫 내신 시험을 준비하겠습니다.'
            : '이번 결과를 기준으로 조건 읽기, 식 세우기, 풀이 마무리 습관을 잡아가며 첫 내신 시험을 준비하겠습니다.';
        return `앞으로의 관리 방향도 함께 말씀드리면, ${intro} ${middle1Close}`;
    }
    if (gradeStage === 'middle2') {
        return '앞으로의 관리 방향도 함께 말씀드리면, 중2 과정은 함수, 도형, 연립방정식처럼 이후 학년과 고등 과정으로 이어지는 단원이 많습니다. 이번 결과에서 확인된 약한 유형은 이번 시험 범위로만 보지 않고, 다음 학기와 중3 과정에서 반복되지 않도록 관리하겠습니다.';
    }
    if (gradeStage === 'middle3') {
        const bandText = band.middle3 || bandPlans.middle.middle3;
        return `앞으로의 관리 방향도 함께 말씀드리면, 중3 과정은 고등 수학으로 넘어가기 전 마지막 정리 시기입니다. ${resultLabel}를 기준으로 현재의 정확도와 풀이 안정성을 확인하고, 고등 내신에서 필요한 조건 해석, 식 전개, 서술형 답안 완성도까지 이어질 수 있도록 관리하겠습니다. ${bandText}`;
    }
    if (gradeStage === 'high1') {
        const bandText = band.high || bandPlans.middle.high;
        return `앞으로의 관리 방향도 함께 말씀드리면, 고1은 고등 내신의 기준이 처음 정해지는 시기입니다. 이번 결과를 바탕으로 단순 정답 여부보다 풀이 과정의 정확성, 시간 안배, 서술형 감점 가능성을 함께 관리하겠습니다. ${bandText}`;
    }
    if (gradeStage === 'high2') {
        const bandText = band.high || bandPlans.middle.high;
        return `앞으로의 관리 방향도 함께 말씀드리면, 고2 과정은 내신과 수능형 사고가 함께 연결되는 시기입니다. 이번 결과에서 드러난 약점은 학교 시험 범위 안에서만 보지 않고, 이후 선택 과목과 수능형 문제 해결력까지 이어질 수 있도록 관리하겠습니다. ${bandText}`;
    }
    if (gradeStage === 'high3') {
        const bandText = band.high || bandPlans.middle.high;
        return `앞으로의 관리 방향도 함께 말씀드리면, 고3은 한 번의 시험 결과가 내신 마무리와 입시 전략에 직접 연결되는 시기입니다. 이번 결과를 기준으로 남은 시험에서 점수를 확보할 수 있는 단원과 반복 감점이 발생하는 유형을 분리해 관리하겠습니다. ${bandText}`;
    }
    return '';
}

function reportCenterBuildRichParentMessage(data, selectedWrongRows = []) {
    const studentName = data?.student?.name || '학생';
    const session = data?.session || {};
    const stats = data?.stats || {};
    const wrongRows = Array.isArray(selectedWrongRows) && selectedWrongRows.length
        ? selectedWrongRows
        : (Array.isArray(stats.wrongRows) ? stats.wrongRows : []);
    const score = reportCenterOfficialExamScore(session);
    const scoreText = reportCenterExamScoreText(session);
    const examTitle = reportCenterResolveExamDisplayTitle(session);
    const positionText = reportCenterBuildScorePositionText({ ...data, session, stats });
    const positionSentence = /부족/.test(positionText)
        ? positionText
        : `동일 평가 기준에서 ${positionText}입니다.`;
    const toneSeed = reportCenterGetAiParentToneSeed(data, wrongRows);
    const reportType = reportCenterResolveParentReportType(data);
    const longTermPlan = reportCenterBuildLongTermPlanMessage(data, toneSeed.band, reportType);
    const priorityRow = wrongRows[0] || null;
    const priorityNo = priorityRow?.questionNo ?? priorityRow?.question_no ?? '';
    const priorityUnit = priorityRow?.unit || priorityRow?.unitKey || priorityRow?.concept || '확인할 단원';
    const priorityRate = Number(priorityRow?.correctRate);
    const rateText = Number.isFinite(priorityRate) ? `정답률이 ${Math.round(priorityRate)}%` : '정답률 확인 대상';
    // 소개(오답 몇 개, 무엇을 중심으로) → 세부(그 문항에서 무엇을 봤는지) 순서로 읽히게 한다.
    // 오답이 1개면 "N개 중"·"특히 ~처럼" 표현이 어색하므로 단수형으로 쓴다.
    const wrongText = wrongRows.length
        ? (wrongRows.length === 1
            ? `오답은 ${priorityNo ? `${priorityNo}번` : '한'} 문항이었고, 수업에서 다시 짚었습니다`
            : `오답 ${wrongRows.length}개 중 ${priorityNo ? `${priorityNo}번` : '우선 문항'}을 중심으로 수업에서 다시 짚었습니다`)
        : toneSeed.band === 'perfect'
            ? '기본 문항부터 난도 있는 문항까지 빈틈없이 해결했습니다'
            : '오답 문항은 많지 않았지만 풀이 과정과 답안 마무리까지 수업에서 함께 확인했습니다';
    const wrongFocus = wrongRows.length
        ? `${wrongRows.length === 1 ? `${priorityNo ? `${priorityNo}번은` : '이 문항은'}` : `특히 ${priorityNo ? `${priorityNo}번처럼` : '우선 문항처럼'}`} ${priorityUnit} 단원에서 ${rateText}였던 문항${wrongRows.length === 1 ? '이라' : '은'} 조건을 정리해 식으로 연결하는 과정을 수업에서 다시 확인했습니다.`
        : toneSeed.band === 'perfect'
            ? '이번 시험은 다음 단원으로 넘어가기 전에 정확도와 풀이 완성도를 확인해 준 결과였습니다.'
            : '이번 시험은 다음 단원으로 넘어가기 전에 풀이 과정과 답안 마무리를 점검해 준 결과였습니다.';
    const supportText = !wrongRows.length
        ? '새 단원에서도 낯선 유형에서 풀이 과정을 설명해 보는 연습을 함께 진행하겠습니다.'
        : wrongRows.some(row => Number(row.correctRate) >= 85)
        ? '정답률이 높은 문항에서의 실점은 개념 부족보다 계산, 부호 쪽 실수여서, 풀이가 끝난 뒤 확인하는 순서까지 수업에서 같이 봤습니다.'
        : wrongRows.some(row => Number(row.correctRate) < 45)
            ? '정답률이 낮았던 고난도 문항은 관련 개념을 처음부터 다시 짚어 수업에서 정리했습니다.'
            : '풀이가 끝난 뒤 부호와 계산, 답안 범위를 확인하는 순서까지 함께 봤습니다.';
    const curriculumText = reportCenterBuildNextCurriculumMessage(data);
    const parentCurriculumText = curriculumText
        .replace('다음 수업부터는 기말고사 범위 단원으로 진도를 이어갑니다.', '다음 수업부터는 기말고사 범위 단원 진도를 이어가겠습니다.')
        .replace('다음 수업부터는 새 단원 진도로 넘어갑니다.', '다음 수업부터는 새 단원 진도를 이어가겠습니다.')
        .replace('이번 시험 범위 단원은 여기서 마무리하고, 여름방학부터 2학기 과정 진도로 넘어갑니다.', '이번 범위는 마무리하고 여름방학에는 2학기 과정으로 이어가겠습니다.')
        .replace('이번 학기 과정은 여기서 마무리하고, 겨울방학부터 다음 학년 과정 선행 진도로 넘어갑니다.', '이번 학기 과정은 마무리하고 겨울방학에는 다음 학년 선행으로 이어가겠습니다.')
        .replace('이번 시험으로 중등 과정은 마무리하고, 겨울방학부터 고등 과정 선행 진도로 넘어갑니다.', '이번 시험으로 중등 과정은 마무리하고 겨울방학에는 고등 선행으로 이어가겠습니다.');
    // 고3 2학기 기말처럼 "이후 일정은 개별 상담" 안내가 나가는 경우,
    // "새 단원에서도 계속 확인" 류의 마무리는 사실과 모순되므로 붙이지 않는다.
    const closingParagraph = /개별 상담/.test(parentCurriculumText)
        ? parentCurriculumText
        : `${parentCurriculumText} ${toneSeed.parentReassurance}`.trim();
    return [
        `안녕하세요, AP수학입니다. ${reportCenterFamiliarName(studentName)}는 ${examTitle}에서 ${scoreText}을 기록했습니다. ${positionSentence}`,
        `${toneSeed.positiveAnchor} ${wrongText}. ${wrongFocus}`,
        `${toneSeed.teacherCareMessage} ${supportText}`,
        closingParagraph,
        longTermPlan
    ].filter(Boolean).map(paragraph => reportCenterAssertParentSafe(paragraph)).join('\n\n');
}

function reportCenterBuildParentWrongQuestionCard(row, detail = null, options = {}) {
    const reviewData = reportCenterParseReviewJson?.(row?.reviewText || row?.review_text || detail?.reviewText || detail?.review_text || '') || {};
    const qNo = row?.questionNo ?? row?.question_no ?? detail?.questionNo ?? detail?.question_no ?? '';
    const unit = reviewData.concept || row?.unit || row?.unitKey || row?.concept || detail?.unit || detail?.concept || '단원 확인';
    const type = reportCenterQuestionTypeLabel(detail, row);
    const format = detail?.questionType || row?.questionType ||
        (/^(객관식|서술형|주관식|단답형)$/.test(row?.type || '') ? row.type : '');
    const point = row?.point ?? row?.points ?? row?.score ?? detail?.point ?? detail?.points ?? '';
    const level = row?.level || row?.difficulty || detail?.level || detail?.difficulty || reportCenterGetQuestionDifficultyLabel(Number(row?.correctRate));
    const correctRate = reportCenterFormatParentQuestionRate(row?.correctRate ?? detail?.correctRate);
    const classCorrectRate = reportCenterFormatParentQuestionRate(row?.classCorrectRate ?? detail?.classCorrectRate);
    const usedComments = Array.isArray(options.usedComments) ? options.usedComments : null;
    const comment = reportCenterBuildParentQuestionParagraph(row || {}, detail, { usedComments });
    const archiveFile = detail?._archiveFile || row?._archiveFile || row?.archiveFile || row?.archive_file || '';
    const content = detail?.contentRich || detail?.content || row?.contentRich || row?.content || '';
    const richContent = content
        ? reportCenterWrapLatexRichHtml(reportCenterRewriteImgSrcInHtml(content, archiveFile))
        : '';
    const choices = Array.isArray(detail?.choices) && detail.choices.length
        ? detail.choices
        : (Array.isArray(row?.choices) ? row.choices : []);
    const answer = detail?.answer ?? row?.answer ?? row?.correctAnswer ?? '';
    const showAnswer = options.showAnswer === true;
    const showMeta = options.showMeta !== false;
    const showComment = options.showComment !== false;
    const showContent = options.showContent !== false;
    // 단원(unit)은 헤더에 이미 나오므로 meta에서는 제외. 내부 플레이스홀더('유형 확인' 등)는 학부모에게 노출하지 않는다.
    const metaPlaceholders = new Set(['유형 확인', '단원 확인', '자료 부족', '유형 미상', '난도 미상', '확인']);
    const meta = [
        type,
        format,
        point ? `${point}점` : '',
        level,
        correctRate !== '-' ? `전체 정답률 ${correctRate}` : '',
        classCorrectRate !== '-' ? `반 정답률 ${classCorrectRate}` : ''
    ].filter(v => v && !metaPlaceholders.has(v)).map(reportCenterEscape).join(' · ');
    const choicesHtml = choices.length
        ? `<ol class="aprc-parent-question-choices">${choices.map(choice => `<li>${reportCenterWrapLatexRichHtml(reportCenterRewriteImgSrcInHtml(choice, archiveFile))}</li>`).join('')}</ol>`
        : '';
    const answerHtml = showAnswer && answer !== ''
        ? `<div class="aprc-parent-question-answer"><b>정답</b> ${reportCenterWrapLatexRichHtml(reportCenterRewriteImgSrcInHtml(answer, archiveFile))}</div>`
        : '';
    const imageRaw = detail?.image || row?.image || '';
    const contentHasImg = /<img\b/i.test(String(content || ''));
    const imageHtml = imageRaw && !contentHasImg
        ? /^<img\b/i.test(String(imageRaw).trim())
            ? `<div class="aprc-parent-question-image">${reportCenterRewriteImgSrcInHtml(imageRaw, archiveFile)}</div>`
            : `<div class="aprc-parent-question-image"><img src="${reportCenterAttr(reportCenterResolveArchiveAssetUrl(imageRaw, archiveFile))}" alt="${reportCenterEscape(qNo)}번 문항 이미지" loading="eager" decoding="async" onerror="this.style.display='none'"></div>`
        : '';
    const originalContentHtml = showContent
        ? `${richContent ? `<div class="aprc-parent-question-content">${richContent}</div>` : ''}${imageHtml}${choicesHtml}`
        : '';
    const originalHtml = originalContentHtml || answerHtml
        ? `${originalContentHtml}${answerHtml}`
        : '<p>문항 원문을 불러오지 못했습니다. 수업에서는 해당 문항을 직접 다시 확인합니다.</p>';

    return `
        <article class="aprc-parent-question-card">
            <header class="aprc-parent-question-head">
                <div>
                    <div class="aprc-parent-question-no">${reportCenterEscape(qNo)}번 · ${reportCenterEscape(unit)}</div>
                    ${showMeta && meta ? `<div class="aprc-parent-question-meta">${meta}</div>` : ''}
                </div>
            </header>
            ${showComment ? `<section class="aprc-parent-question-comment">
                <p>${reportCenterEscape(comment)}</p>
            </section>` : ''}
            ${showContent || showAnswer ? `<section class="aprc-parent-question-original">
                <div class="aprc-parent-question-label">문항 원문</div>
                ${originalHtml}
            </section>` : ''}
        </article>
    `;
}

function reportCenterSelectPriorityWrongRows(wrongRows = [], limit = 5) {
    return [...(wrongRows || [])].sort((a, b) => {
        const ar = Number.isFinite(a.correctRate) ? a.correctRate : -1;
        const br = Number.isFinite(b.correctRate) ? b.correctRate : -1;
        if (br !== ar) return br - ar;
        const acr = Number.isFinite(a.classCorrectRate) ? a.classCorrectRate : -1;
        const bcr = Number.isFinite(b.classCorrectRate) ? b.classCorrectRate : -1;
        if (bcr !== acr) return bcr - acr;
        const au = a.unit || a.unitKey ? 1 : 0;
        const bu = b.unit || b.unitKey ? 1 : 0;
        if (bu !== au) return bu - au;
        return Number(a.questionNo || 0) - Number(b.questionNo || 0);
    }).slice(0, limit);
}

function reportCenterSelectParentReportWrongRows(wrongRows = [], limit = 5) {
    const rows = Array.isArray(wrongRows) ? wrongRows : [];
    const keyOf = row => String(row?.questionNo ?? row?.question_no ?? row?.questionId ?? row?.question_id ?? row?.id ?? '');
    const byEasyMistake = [...rows].sort((a, b) => {
        const ar = Number.isFinite(Number(a.correctRate)) ? Number(a.correctRate) : -1;
        const br = Number.isFinite(Number(b.correctRate)) ? Number(b.correctRate) : -1;
        if (br !== ar) return br - ar;
        return Number(a.questionNo || a.question_id || 0) - Number(b.questionNo || b.question_id || 0);
    }).slice(0, 3);
    const byHardQuestion = [...rows].sort((a, b) => {
        const ar = Number.isFinite(Number(a.correctRate)) ? Number(a.correctRate) : 101;
        const br = Number.isFinite(Number(b.correctRate)) ? Number(b.correctRate) : 101;
        if (ar !== br) return ar - br;
        return Number(a.questionNo || a.question_id || 0) - Number(b.questionNo || b.question_id || 0);
    }).slice(0, 2);
    const merged = [];
    const seen = new Set();
    const pushUnique = row => {
        if (!row || merged.length >= limit) return;
        const key = keyOf(row);
        if (key && seen.has(key)) return;
        if (key) seen.add(key);
        merged.push(row);
    };
    byEasyMistake.forEach(pushUnique);
    byHardQuestion.forEach(pushUnique);
    reportCenterSelectPriorityWrongRows(rows, rows.length).forEach(pushUnique);
    return merged.slice(0, limit);
}

function reportCenterSortWrongRowsByQuestionNo(wrongRows = []) {
    return [...(Array.isArray(wrongRows) ? wrongRows : [])].sort((a, b) => {
        const aq = Number(a?.questionNo ?? a?.question_no ?? a?.questionId ?? a?.question_id ?? 0);
        const bq = Number(b?.questionNo ?? b?.question_no ?? b?.questionId ?? b?.question_id ?? 0);
        return aq - bq;
    });
}

function reportCenterSelectExcellentRows(stats, limit = 3) {
    const rows = Array.isArray(stats?.rows) ? stats.rows : [];
    return [...rows]
        .filter(r => Number.isFinite(r.correctRate))
        .sort((a, b) => {
            if (a.correctRate !== b.correctRate) return a.correctRate - b.correctRate;
            return Number(a.questionNo || 0) - Number(b.questionNo || 0);
        })
        .slice(0, limit);
}

function reportCenterGetPremiumTableMeta(data) {
    const wrongRows = data?.stats?.wrongRows || [];
    if (!wrongRows.length) {
        return {
            mode: 'excellent',
            title: '우수 해결 문항 분석',
            note: '이번 시험은 전 문항을 정확히 풀었습니다. 아래에는 전체 기준에서 정답률이 낮았던 문항을 중심으로 정리했습니다.'
        };
    }
    if (wrongRows.length > 5) {
        return {
            mode: 'priority',
            title: '핵심 보완 문항 분석표',
            note: `이번 리포트에서는 보완 영향이 큰 5개 문항을 중심으로 정리했습니다. 그 외 ${wrongRows.length - 5}개 문항은 수업 시간에 차례로 확인하겠습니다.`
        };
    }
    return {
        mode: 'wrong',
        title: '틀린 문항 분석표',
        note: '문항별 정답률과 단원 정보를 함께 정리했습니다. 다음 수업에서 틀린 문항을 다시 풀이하겠습니다.'
    };
}

// 표준·상세 PDF가 공유하는 문항별 코멘트 카드.
function reportCenterBuildQuestionCommentCards(data, limit = 5) {
    const wrongRows = data?.stats?.wrongRows || [];
    if (!wrongRows.length) return '';
    const detailMap = reportCenterGetQuestionDetailMap(data);
    const rows = reportCenterSelectPriorityWrongRows(wrongRows, limit);
    return rows.map((row, index) => {
        const detail = detailMap.get(String(row.questionNo));
        const insight = reportCenterBuildParentSafeQuestionComment(row, detail, { mode: 'full', index });
        const type = reportCenterQuestionTypeLabel(detail, row);
        return `
            <div class="aprc-qcomment">
                <div class="aprc-qcomment-no">${reportCenterEscape(row.questionNo)}번<span>${reportCenterEscape(row.unit || row.unitKey || '')}</span></div>
                <div class="aprc-qcomment-text">
                    <p class="aprc-qcomment-type">${reportCenterEscape(type)}</p>
                    <p>${reportCenterEscape(insight)}</p>
                </div>
            </div>
        `;
    }).join('');
}

function reportCenterFindStudentSchoolExamSession(studentId, archiveFile, sessionId = '') {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    const sessions = Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [];
    return sessions.find(row =>
        String(row.student_id) === String(studentId) &&
        (!sessionId || String(row.id) === String(sessionId)) &&
        reportCenterNormalizeExamAnalysisArchiveKey(row.archive_file || row.archiveFile || row.id || '') === archiveKey
    ) || (!sessionId && sessions.find(row => String(row.id) === String(archiveFile) && String(row.student_id) === String(studentId))) || null;
}

function reportCenterBuildScoreMeaning(data) {
    const session = data?.session || {};
    const stats = data?.stats || {};
    const score = reportCenterOfficialExamScore(session);
    const recent = reportCenterGetExamTrendData?.(session.student_id || data?.student?.id, { limit: 5 })?.trend || {};
    const recentDelta = Number(recent.scoreDelta);
    const avg = reportCenterOfficialExamScore({ score: stats.overallAvg });
    const comparedToAverage = Number.isFinite(score) && Number.isFinite(avg) ? score - avg : null;
    const comparedToRecent = Number.isFinite(recentDelta)
        ? (recentDelta > 0 ? '상승' : recentDelta < 0 ? '하락' : '유지')
        : '첫 평가';
    const level = Number.isFinite(score) && score >= 90 ? '우수'
        : comparedToAverage !== null && comparedToAverage >= 20 ? '안정'
        : Number.isFinite(score) && score >= 70 ? '관리'
        : '점검';
    const parentSentence = level === '우수'
        ? '이번 시험은 정확도가 안정적으로 확인되었습니다.'
        : level === '안정'
        ? '전체 응시 평균보다 높은 위치에서 안정적으로 마무리했습니다.'
        : level === '관리'
        ? '맞힌 부분을 유지하면서 틀린 문항의 원인을 다음 수업에서 정리하겠습니다.'
        : '기본 개념과 조건을 식으로 옮기는 순서를 다시 정리해 다음 시험을 준비하겠습니다.';
    return { level, comparedToAverage, comparedToRecent, parentSentence };
}

// 시점에 묶인 "다음 수업에서(는)~" 표현을 학부모 발송용 시점 무관·학원 책임 톤으로 정규화한다.
// (리포트가 시험 한참 뒤에 전달돼도 문장이 깨지지 않도록 함)
function reportCenterReframeAcademyTone(text) {
    return String(text ?? '')
        .replace(/다음\s*수업과\s*보강에서\s*/g, '학원 수업과 보강에서 ')
        .replace(/다음\s*수업에서는\s*/g, '학원에서 ')
        .replace(/다음\s*수업에서\s*/g, '학원에서 ')
        .replace(/다음\s*수업에\s*/g, '앞으로 ')
        .replace(/다음\s*수업\s*/g, '학원 수업 ')
        .replace(/[ \t]{2,}/g, ' ')
        .trim();
}

// 담임 총평: 현재 상태(강점) + 핵심 보완 + 학원 책임을 2문장으로. 시점 무관.
// 점수 밴드(우수/안정/관리/점검)와 오답 밴드(실수/고난도)·주요 오답 계열로 문형을 분기해 반복을 피한다.
function reportCenterBuildSchoolExamTeacherSummary(data = {}) {
    // 프리미엄 AI 분석이 있으면 그 요약을 담임 총평으로 사용한다(홀리스틱 요약 = 총평 역할).
    const session = data?.session || {};
    const ai = typeof reportCenterGetCachedAiAnalysis === 'function' ? reportCenterGetCachedAiAnalysis(session.id) : null;
    if (ai && reportCenterIsPremiumAiSource(ai.source) && ai.summary) {
        return reportCenterAssertParentSafe(reportCenterReframeAcademyTone(String(ai.summary)));
    }
    const stats = data?.stats || {};
    const wrongRows = Array.isArray(stats.wrongRows) ? stats.wrongRows : [];
    const meaning = reportCenterBuildScoreMeaning(data);
    const level = meaning.level;
    const rates = wrongRows.map(r => Number(r.correctRate)).filter(Number.isFinite);
    const hasEasyMiss = rates.some(r => r >= 85);
    const hasHard = rates.some(r => r < 45);
    const famText = wrongRows.map(r => `${r.unit || ''} ${r.unitKey || ''} ${r.tag || ''} ${r.concept || ''}`).join(' ');
    const focus = /조건|해석|범위|경계|부등식|방정식|함수|그래프|활용/.test(famText) ? '조건 해석'
        : /계산|검산|부호|정리|전개|인수분해/.test(famText) ? '계산·검산'
        : /도형|각|삼각|원|넓이|길이/.test(famText) ? '도형 조건 정리'
        : '풀이 순서 정리';

    const state = wrongRows.length === 0
        ? '이번 시험은 전 문항을 정확히 풀어 개념과 풀이 안정도가 고르게 확인되었습니다.'
        : (level === '우수' || level === '안정')
            ? '전반적으로 개념 이해가 안정적이며, 맞힌 문항에서 정확도가 꾸준히 유지되고 있습니다.'
            : (hasEasyMiss && !hasHard)
                ? '개념 자체는 잡혀 있어, 실수로 이어진 부분만 다듬으면 더 좋은 결과로 이어질 수 있는 상태입니다.'
                : hasHard
                    ? '맞힌 문항에서는 기본 개념을 적용했습니다. 정답률이 낮은 고난도 문항은 수업에서 개념부터 다시 짚었습니다.'
                    : '개념은 이해하고 있고, 문제 상황에 맞게 적용하는 순서를 다듬어 가는 단계입니다.';

    const focusMsg = wrongRows.length === 0
        ? '수업에서는 응용 난도와 서술형 답안 완성도를 함께 높이겠습니다.'
        : `오답 문항은 수업에서 다시 풀어 정리했고, ${focus} 부분은 제가 이어서 확인하겠습니다.`;

    return reportCenterAssertParentSafe(`${state} ${focusMsg}`);
}

function reportCenterBuildStudentWrongCauseSummary(studentId, archiveFile, sessionId = '') {
    const session = reportCenterFindStudentSchoolExamSession(studentId, archiveFile, sessionId);
    if (!session) return '상담에 사용할 시험 기록을 찾지 못했습니다.';
    const data = reportCenterGetExamReportData(studentId, session.id);
    const wrongRows = Array.isArray(data?.stats?.wrongRows) ? data.stats.wrongRows : [];
    if (!wrongRows.length) return `이번 시험은 오답 문항이 없습니다. ${reportCenterBuildNextCurriculumMessage(data)}`;
    const tagCounts = new Map();
    const store = reportCenterGetExamReviews(session.archive_file || archiveFile);
    wrongRows.forEach(row => {
        const saved = store.byQuestion?.get?.(String(row.questionNo)) || {};
        const reviewData = reportCenterParseReviewJson?.(saved.review_text || saved.reviewText || '') || {};
        const tag = reportCenterResolveErrorTag(reviewData, row.correctRate) || '재점검';
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    });
    const [topTag, count] = Array.from(tagCounts.entries()).sort((a, b) => b[1] - a[1])[0] || [];
    if (count >= 2) return `${topTag} 유형이 여러 문항에서 반복되어, 다음 수업에서 같은 유형으로 묶어 다시 정리하겠습니다.`;
    return reportCenterBuildWrongCauseSummary(data);
}

function reportCenterBuildSchoolExamParentReport(studentId, archiveFile, sessionId = '') {
    const session = reportCenterFindStudentSchoolExamSession(studentId, archiveFile, sessionId);
    if (!session) return '';
    const data = reportCenterGetExamReportData(studentId, session.id);
    const wrongRows = Array.isArray(data?.stats?.wrongRows) ? data.stats.wrongRows : [];
    const comments = wrongRows.slice(0, 4).map(row => reportCenterBuildParentSafeQuestionComment(row, row, { index: Number(row.questionNo) || 0 }));
    const actionItems = reportCenterBuildAcademyActionPlan(data);
    return reportCenterAssertParentSafe([
        reportCenterBuildCompactExamSummary(data),
        ...comments,
        ...actionItems,
        reportCenterBuildCompactParentMessage(data)
    ].filter(Boolean).join('\n'));
}

function reportCenterCounselEditKey(studentId, archiveFile) {
    return `${String(studentId || '')}::${reportCenterNormalizeExamAnalysisArchiveKey(archiveFile || '')}`;
}

function reportCenterSetCounselEditMode(studentId, archiveFile, enabled) {
    if (typeof studentId === 'boolean') {
        enabled = studentId;
        studentId = '';
        archiveFile = '';
    }
    window.AP_REPORT_COUNSEL_EDIT = window.AP_REPORT_COUNSEL_EDIT || {};
    window.AP_REPORT_COUNSEL_EDIT[reportCenterCounselEditKey(studentId, archiveFile)] = !!enabled;
    return !!enabled;
}

function reportCenterCounselEditMode(studentId, archiveFile) {
    return !!window.AP_REPORT_COUNSEL_EDIT?.[reportCenterCounselEditKey(studentId, archiveFile)];
}

// 상담 리포트 수정본은 시험(archive) 메타 안에서 학생 단위 맵으로 보관한다.
function reportCenterFindExamMetaRow(archiveFile) {
    const archiveKey = reportCenterNormalizeExamAnalysisArchiveKey(archiveFile);
    return (Array.isArray(state?.db?.exam_analysis_meta) ? state.db.exam_analysis_meta : [])
        .find(row => reportCenterNormalizeExamAnalysisArchiveKey(row?.archive_file || row?.archiveFile || '') === archiveKey) || null;
}

function reportCenterParseCounselReports(metaRow) {
    const raw = metaRow?.counsel_reports;
    if (!raw) return {};
    if (typeof raw === 'object') return { ...raw };
    if (typeof raw === 'string') {
        try {
            const parsed = JSON.parse(raw);
            return parsed && typeof parsed === 'object' ? parsed : {};
        } catch (e) {
            return {};
        }
    }
    return {};
}

function reportCenterGetSavedCounselFields(studentId, archiveFile) {
    const serverRow = reportCenterGetServerStudentReport(studentId, archiveFile, 'counsel');
    const serverFields = reportCenterParseStudentReportJson(serverRow?.fields_json ?? serverRow?.fieldsJson);
    if (serverFields) return serverFields;
    const reports = reportCenterParseCounselReports(reportCenterFindExamMetaRow(archiveFile));
    const saved = reports[String(studentId)];
    return saved && typeof saved === 'object' ? saved : null;
}

function reportCenterDetailEditKey(studentId, archiveFile) {
    return `${String(studentId || '')}::${reportCenterNormalizeExamAnalysisArchiveKey(archiveFile || '')}`;
}

function reportCenterSetDetailEditMode(studentId, archiveFile, enabled) {
    window.AP_REPORT_DETAIL_EDIT = window.AP_REPORT_DETAIL_EDIT || {};
    window.AP_REPORT_DETAIL_EDIT[reportCenterDetailEditKey(studentId, archiveFile)] = !!enabled;
    return !!enabled;
}

function reportCenterDetailEditMode(studentId, archiveFile) {
    return !!window.AP_REPORT_DETAIL_EDIT?.[reportCenterDetailEditKey(studentId, archiveFile)];
}

function reportCenterGetSavedDetailFields(studentId, archiveFile) {
    const serverRow = reportCenterGetServerStudentReport(studentId, archiveFile, 'school_exam_detail');
    const fields = reportCenterParseStudentReportJson(serverRow?.fields_json ?? serverRow?.fieldsJson);
    return fields && typeof fields === 'object' ? fields : null;
}

function reportCenterGetSavedWrongSelection(studentId, archiveFile) {
    const serverRow = reportCenterGetServerStudentReport(studentId, archiveFile, 'school_exam_wrong_selection');
    const fields = reportCenterParseStudentReportJson(serverRow?.fields_json ?? serverRow?.fieldsJson);
    return fields && typeof fields === 'object' ? fields : null;
}

function reportCenterQuestionKey(row = {}) {
    return String(row.questionNo ?? row.question_no ?? row.questionId ?? row.question_id ?? row.id ?? '').trim();
}

function reportCenterResolveParentWrongSelection(studentId, archiveFile, wrongRows = [], defaultRows = []) {
    const saved = reportCenterGetSavedWrongSelection(studentId, archiveFile);
    const savedQuestions = saved?.questions && typeof saved.questions === 'object' ? saved.questions : null;
    const autoKeys = new Set((defaultRows || []).map(reportCenterQuestionKey).filter(Boolean));
    const rows = Array.isArray(wrongRows) ? wrongRows : [];
    if (savedQuestions) {
        const selectedRows = rows.filter(row => {
            const key = reportCenterQuestionKey(row);
            const item = savedQuestions[key];
            return item && item.include !== false;
        });
        const optionMap = new Map(selectedRows.map(row => {
            const key = reportCenterQuestionKey(row);
            const item = savedQuestions[key] || {};
            return [key, {
                include: item.include !== false,
                showContent: item.showContent !== false,
                showAnswer: item.showAnswer === true,
                showComment: item.showComment !== false,
                showMeta: item.showMeta !== false
            }];
        }));
        return { rows: selectedRows, optionMap, source: 'saved', savedQuestions };
    }
    const selectedRows = rows.filter(row => autoKeys.has(reportCenterQuestionKey(row)));
    const optionMap = new Map(selectedRows.map(row => [reportCenterQuestionKey(row), {
        include: true,
        showContent: true,
        showAnswer: false,
        showComment: true,
        showMeta: true
    }]));
    return { rows: selectedRows, optionMap, source: 'auto', savedQuestions: null };
}

function reportCenterBuildWrongSelectionEditor(studentId, archiveFile, wrongRows = [], selection = {}) {
    const savedQuestions = selection.savedQuestions || {};
    const selectedKeys = new Set((selection.rows || []).map(reportCenterQuestionKey).filter(Boolean));
    const rows = (Array.isArray(wrongRows) ? wrongRows : []).map(row => {
        const key = reportCenterQuestionKey(row);
        const item = savedQuestions[key] || {};
        const include = item.include !== undefined ? item.include !== false : selectedKeys.has(key);
        const showContent = item.showContent !== false;
        const showAnswer = item.showAnswer === true;
        const showComment = item.showComment !== false;
        const showMeta = item.showMeta !== false;
        const unit = row.unit || row.unitKey || row.concept || '단원 확인';
        return `
            <div class="aprc-wrong-option-row" data-report-wrong-option="${reportCenterAttr(key)}">
                <div class="aprc-wrong-option-title">${reportCenterEscape(key || '-')}번 · ${reportCenterEscape(unit)}</div>
                <label><input type="checkbox" data-wrong-option-field="include" ${include ? 'checked' : ''}> 카드 포함</label>
                <label><input type="checkbox" data-wrong-option-field="showContent" ${showContent ? 'checked' : ''}> 문항 원문</label>
                <label><input type="checkbox" data-wrong-option-field="showAnswer" ${showAnswer ? 'checked' : ''}> 정답</label>
                <label><input type="checkbox" data-wrong-option-field="showComment" ${showComment ? 'checked' : ''}> 해석/코멘트</label>
                <label><input type="checkbox" data-wrong-option-field="showMeta" ${showMeta ? 'checked' : ''}> 정답률 메타</label>
            </div>
        `;
    }).join('');
    return `
        <section class="aprc-detail-edit-panel no-print">
            <div class="aprc-counsel-title">학부모 리포트 문항 선택</div>
            <div class="aprc-wrong-option-grid">${rows || '<p>선택할 오답 문항이 없습니다.</p>'}</div>
        </section>
    `;
}

function reportCenterBuildSchoolExamSimpleParentReport(studentId, archiveFile, options = {}) {
    const session = reportCenterFindStudentSchoolExamSession(studentId, archiveFile, options.sessionId);
    if (!session) return '<section class="aprc-counsel-report">간단 리포트를 만들 시험 기록이 없습니다.</section>';
    const data = reportCenterGetExamReportData(studentId, session.id);
    const student = data.student || {};
    const stats = data.stats || {};
    const wrongRows = Array.isArray(stats.wrongRows) ? stats.wrongRows : [];
    const actionItems = reportCenterBuildAcademyActionPlan(data);
    // 프리미엄 분석이 있으면 카톡/짧은 상담용 문구도 AI 요약·안내로 대체.
    const simpleAi = typeof reportCenterGetCachedAiAnalysis === 'function' ? reportCenterGetCachedAiAnalysis(session.id) : null;
    const isSimplePremium = !!(simpleAi && reportCenterIsPremiumAiSource(simpleAi.source));
    const simpleSummary = reportCenterAssertParentSafe(isSimplePremium
        ? (simpleAi.kakaoSummary || simpleAi.summary || reportCenterBuildCompactExamSummary(data))
        : reportCenterBuildCompactExamSummary(data));
    // 선생님이 상세 리포트에서 저장한 학부모 문구가 있으면 카톡용에도 동일하게 쓴다(E-6).
    const simpleSaved = reportCenterGetSavedDetailFields(studentId, session.archive_file || session.archiveFile || archiveFile);
    const simpleParent = reportCenterAssertParentSafe(String(simpleSaved?.parentText || '').trim()
        || (isSimplePremium && simpleAi.parentMessage
            ? simpleAi.parentMessage
            : reportCenterBuildCompactParentMessage(data)));
    const lines = [
        `${student.name || '학생'} · ${reportCenterResolveExamDisplayTitle(session)} · ${reportCenterExamScoreText(session)} · 오답 ${wrongRows.length}문항`,
        simpleSummary,
        wrongRows.length ? `${reportCenterShortQuestionList(wrongRows, 5)} 문항을 우선 복습합니다.` : `이번 시험은 오답 문항이 없습니다. ${reportCenterBuildNextCurriculumMessage(data)}`,
        actionItems.slice(0, 2).join(' '),
        simpleParent
    ].filter(Boolean);
    return `
        <article class="aprc-counsel-report" data-report-school-exam-simple="1">
            <header class="aprc-counsel-head">
                <div>
                    <div class="aprc-counsel-kicker">카톡/짧은 상담용</div>
                    <h3>간단 리포트</h3>
                </div>
            </header>
            ${lines.map((line, index) => `
                <section class="aprc-counsel-section" data-report-simple-line="${index + 1}">
                    <p>${reportCenterEscape(line).replace(/\n/g, '<br>')}</p>
                </section>
            `).join('')}
        </article>
    `;
}

function reportCenterBuildSchoolExamDetailedParentReport(studentId, archiveFile, options = {}) {
    const session = reportCenterFindStudentSchoolExamSession(studentId, archiveFile, options.sessionId);
    if (!session) return '<section class="aprc-counsel-report">리포트를 만들 시험 기록이 없습니다.</section>';
    const hideInnerHeader = options.hideInnerHeader === true;
    const archiveKey = session.archive_file || session.archiveFile || archiveFile;
    const data = reportCenterWithArchiveDetails(
        reportCenterGetExamReportData(studentId, session.id),
        options.archiveDetails || null
    );
    const student = data.student || {};
    const stats = data.stats || {};
    const wrongRows = Array.isArray(stats.wrongRows) ? stats.wrongRows : [];
    const detailMap = reportCenterGetQuestionDetailMap(data);
    const autoParentWrongRows = reportCenterSelectParentReportWrongRows(wrongRows, 5);
    const selection = reportCenterResolveParentWrongSelection(studentId, archiveKey, wrongRows, autoParentWrongRows);
    const parentWrongRows = reportCenterSortWrongRowsByQuestionNo(selection.rows);
    const omittedWrongCount = Math.max(0, wrongRows.length - parentWrongRows.length);
    const usedComments = [];
    const questionCards = parentWrongRows
        .map(row => {
            const key = reportCenterQuestionKey(row);
            return reportCenterBuildParentWrongQuestionCard(row, detailMap.get(String(row.questionNo)), {
                ...(selection.optionMap.get(key) || {}),
                usedComments
            });
        })
        .join('');
    const actionItems = reportCenterBuildAcademyActionPlan(data);
    // 프리미엄 분석(학생별 저장분)이 있으면 문구를 그것으로 대체해 퀄리티를 올린다.
    const ai = typeof reportCenterGetCachedAiAnalysis === 'function' ? reportCenterGetCachedAiAnalysis(session.id) : null;
    const isPremium = !!(ai && reportCenterIsPremiumAiSource(ai.source));
    let planText = reportCenterReframeAcademyTone(isPremium
        ? ((Array.isArray(ai.nextActions) && ai.nextActions.length) ? ai.nextActions.join('\n') : (ai.nextPlan || actionItems.join('\n')))
        : (actionItems.join('\n') || reportCenterBuildCompactParentMessage(data)));
    let parentText = reportCenterReframeAcademyTone((isPremium && ai.parentMessage) ? ai.parentMessage : reportCenterBuildRichParentMessage(data, parentWrongRows));
    const savedFields = reportCenterGetSavedDetailFields(studentId, archiveKey);
    if (savedFields?.planText) planText = String(savedFields.planText);
    if (savedFields?.parentText) parentText = String(savedFields.parentText);
    // 요약 카드(핵심 진단/담임 총평)도 같은 편집·저장 흐름으로 다룬다(E-6).
    const diagnosisText = reportCenterAssertParentSafe(String(savedFields?.diagnosisText || '').trim()
        || reportCenterBuildSchoolExamDiagnosisText(data, parentWrongRows));
    const teacherSummaryText = reportCenterAssertParentSafe(String(savedFields?.teacherSummaryText || '').trim()
        || reportCenterBuildSchoolExamTeacherSummary(data));
    // 블록 간 문장 중복 제거는 자동 생성 문구에만 적용한다.
    // 선생님이 직접 저장한 문구(savedFields)는 의도된 반복일 수 있으므로 그대로 노출한다.
    const dedupeSentences = (text, refs) => String(text || '')
        .split(/(\n{2,})/)
        .map(part => {
            if (/^\n+$/.test(part)) return part;
            return part
                .split(/(?<=[.!?。])\s+/)
                .map(sentence => sentence.trim())
                .filter(sentence => sentence && !refs.some(ref => reportCenterIsDuplicateText(sentence, ref)))
                .join(' ');
        })
        .join('')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    const splitRefs = values => values
        .flatMap(value => String(value || '').split(/\n+|(?<=[.!?。])\s+/))
        .map(value => value.trim())
        .filter(Boolean);
    if (!savedFields?.planText) {
        planText = dedupeSentences(planText, splitRefs([diagnosisText, teacherSummaryText]));
    }
    if (!savedFields?.parentText) {
        parentText = dedupeSentences(parentText, splitRefs([diagnosisText, teacherSummaryText, planText]));
    }
    planText = reportCenterAssertParentSafe(planText);
    parentText = reportCenterAssertParentSafe(parentText);
    const editMode = options.editMode ?? reportCenterDetailEditMode(studentId, archiveKey);
    const premiumBadge = isPremium
        ? ' <span class="aprc-school-detail-premium-badge">프리미엄 분석 적용</span>'
        : '';
    const editControls = hideInnerHeader ? '' : `
        <div class="no-print aprc-detail-edit-actions">
            <button type="button" class="btn" onclick="reportCenterSetDetailEditMode('${escapeReportJsString(studentId)}','${escapeReportJsString(archiveKey)}', ${editMode ? 'false' : 'true'}); openReportCenterModal('${escapeReportJsString(studentId)}')">${editMode ? '취소' : '수정'}</button>
        </div>
    `;
    const summaryEditSection = editMode
        ? `<label class="aprc-counsel-field no-print"><b>핵심 진단 (출력 요약 카드)</b><textarea data-report-detail-field="diagnosisText">${reportCenterEscape(diagnosisText)}</textarea></label>
           <label class="aprc-counsel-field no-print"><b>담임 총평 (출력 요약 카드)</b><textarea data-report-detail-field="teacherSummaryText">${reportCenterEscape(teacherSummaryText)}</textarea></label>`
        : '';
    const planSection = editMode
        ? `<label class="aprc-counsel-field no-print"><b>앞으로의 학습 방향</b><textarea data-report-detail-field="planText">${reportCenterEscape(planText)}</textarea></label>`
        : `<section class="aprc-counsel-section">
                <div class="aprc-counsel-title">앞으로의 학습 방향</div>
                <p>${reportCenterEscape(planText).replace(/\n/g, '<br>')}</p>
            </section>`;
    const parentSection = editMode
        ? `<label class="aprc-counsel-field no-print"><b>학부모님께</b><textarea data-report-detail-field="parentText">${reportCenterEscape(parentText)}</textarea></label>`
        : `<section class="aprc-counsel-section aprc-counsel-section--parent">
                <div class="aprc-counsel-title">학부모님께</div>
                <p>${reportCenterEscape(parentText).replace(/\n/g, '<br>')}</p>
            </section>`;
    return `
        <article class="aprc-counsel-report" data-report-school-exam-detail="1">
            ${hideInnerHeader ? '' : `<header class="aprc-counsel-head">
                <div>
                    <div class="aprc-counsel-kicker">학부모 발송용${premiumBadge}</div>
                    <h3>${reportCenterEscape(student.name || '학생')} 시험 분석</h3>
                </div>
            </header>`}
            ${editControls}
            ${editMode ? reportCenterBuildWrongSelectionEditor(studentId, archiveKey, wrongRows, selection) : ''}
            <section class="aprc-counsel-section">
                <div class="aprc-counsel-title">오답 문항 분석</div>
                ${wrongRows.length
                    ? `<div class="aprc-qreview-list">${questionCards || '<p>오답 문항은 학원에서 직접 풀이하며 정리해 안내드리겠습니다.</p>'}</div>${selection.source === 'auto' && omittedWrongCount ? `<p>나머지 ${omittedWrongCount}개 문항은 학원 수업에서 차례로 확인하겠습니다.</p>` : ''}`
                    : `<p>이번 시험은 오답 문항이 없습니다. ${reportCenterEscape(reportCenterBuildNextCurriculumMessage(data))}</p>`}
            </section>
            ${summaryEditSection}
            ${planSection}
            ${parentSection}
            ${editMode ? `<div class="aprc-counsel-actions no-print"><button type="button" class="btn btn-primary" onclick="reportCenterSaveSchoolExamDetailReport('${escapeReportJsString(studentId)}','${escapeReportJsString(archiveKey)}')">변경사항 저장</button><button type="button" class="btn" onclick="reportCenterSetDetailEditMode('${escapeReportJsString(studentId)}','${escapeReportJsString(archiveKey)}', false); openReportCenterModal('${escapeReportJsString(studentId)}')">취소</button></div>` : ''}
        </article>
    `;
}

async function reportCenterSaveSchoolExamDetailReport(studentId, archiveFile) {
    const fields = {};
    document.querySelectorAll('[data-report-detail-field]').forEach(el => {
        fields[el.getAttribute('data-report-detail-field')] = String(el.value || '').trim();
    });
    const questions = {};
    document.querySelectorAll('[data-report-wrong-option]').forEach(row => {
        const key = row.getAttribute('data-report-wrong-option') || '';
        if (!key) return;
        questions[key] = {};
        row.querySelectorAll('[data-wrong-option-field]').forEach(input => {
            questions[key][input.getAttribute('data-wrong-option-field')] = !!input.checked;
        });
    });
    const session = reportCenterFindStudentSchoolExamSession(studentId, archiveFile);
    reportCenterUpsertStudentReportRows([
        { archive_file: archiveFile, student_id: studentId, report_type: 'school_exam_detail', fields_json: JSON.stringify(fields), session_id: session?.id || '' },
        { archive_file: archiveFile, student_id: studentId, report_type: 'school_exam_wrong_selection', fields_json: JSON.stringify({ questions }), session_id: session?.id || '' }
    ]);
    const detailSync = await reportCenterSyncStudentReportToServer(archiveFile, studentId, {
        report_type: 'school_exam_detail',
        session_id: session?.id || '',
        fields_json: fields
    });
    const selectionSync = await reportCenterSyncStudentReportToServer(archiveFile, studentId, {
        report_type: 'school_exam_wrong_selection',
        session_id: session?.id || '',
        fields_json: { questions }
    });
    reportCenterSetDetailEditMode(studentId, archiveFile, false);
    if (typeof toast === 'function') {
        // 문구(detail)와 문항 선택(selection)은 별도 저장이라, 둘 다 성공해야 성공으로 알린다.
        if (detailSync && selectionSync) toast('변경사항을 저장했습니다.', 'success');
        else if (detailSync || selectionSync) toast('일부 항목만 저장되었습니다. 다시 저장해 주세요.', 'warn');
        else toast('서버 저장에 실패했습니다. 이 화면에만 임시 반영되었습니다.', 'warn');
    }
    if (typeof openReportCenterModal === 'function') openReportCenterModal(studentId);
    return { fields, questions };
}

// 학교시험 학생 화면 전용 프리미엄 분석: 평가리포트와 동일한 AI 엔드포인트·세션 저장을 재사용하되,
// 결과를 드릴다운 학생 화면에 반영한다(sessionId 기준 저장 = 학생별 저장 = localStorage 영속).
async function reportCenterRequestSchoolExamAiAnalysis(studentId, sessionId, buttonEl = null) {
    const data = reportCenterGetExamReportData(studentId, sessionId);
    if (!data.student || !data.session) {
        toast('분석할 시험 기록이 없습니다.', 'warn');
        return;
    }
    // 문항 원문 캐시를 먼저 확보하면 payload 품질이 올라간다(있을 때만).
    if (typeof reportCenterPreloadArchiveQuestionDetails === 'function') {
        try { await reportCenterPreloadArchiveQuestionDetails(studentId, sessionId); } catch (e) {}
    }
    const payload = reportCenterBuildExamAiPayload(studentId, sessionId);
    payload.generatedFrom = 'AP_MATH_OS_SCHOOL_EXAM_REPORT';
    if (typeof setButtonBusy === 'function' && buttonEl) setButtonBusy(buttonEl, true, '분석 중');
    else toast('프리미엄 분석 중입니다...', 'info');
    try {
        const r = await api.post('ai/report-analysis', payload);
        if (!r || r.success === false) throw new Error(r?.message || r?.error || '프리미엄 분석 실패');
        const source = String(r.source || '').toLowerCase();
        if (source !== 'ai' && source !== 'gemini') {
            reportCenterClearCachedAiAnalysis(sessionId);
            toast('분석 결과가 기준에 맞지 않아 기본 리포트를 유지합니다.', 'warn');
            return;
        }
        const analysis = reportCenterNormalizeAiAnalysis(r.analysis || r.data || r);
        analysis.source = 'ai';
        reportCenterSetCachedAiAnalysis(sessionId, analysis);
        const syncResult = await reportCenterSyncStudentReportToServer(data.session.archive_file || data.session.archiveFile || '', data.student.id || studentId, {
            report_type: 'counsel',
            session_id: data.session.id || sessionId,
            ai_json: analysis
        });
        toast(syncResult
            ? '프리미엄 분석을 생성하고 서버에 저장했습니다.'
            : '프리미엄 분석은 적용했습니다. 서버 저장은 실패해 로컬 캐시로 유지됩니다.',
            syncResult ? 'success' : 'warn');
        if (typeof openReportCenterModal === 'function') openReportCenterModal(studentId, 'daily', { forceDrilldown: true });
    } catch (e) {
        console.error('[reportCenterRequestSchoolExamAiAnalysis] failed:', e);
        toast('프리미엄 분석에 실패했습니다. 기본 리포트를 유지합니다.', 'warn');
    } finally {
        if (typeof setButtonBusy === 'function' && buttonEl) setButtonBusy(buttonEl, false);
    }
}

function reportCenterResetSchoolExamAiAnalysis(studentId, sessionId) {
    reportCenterClearCachedAiAnalysis(sessionId);
    toast('기본 리포트 문구로 복귀했습니다.', 'success');
    if (typeof openReportCenterModal === 'function') openReportCenterModal(studentId, 'daily', { forceDrilldown: true });
}

function reportCenterFormatPrintMetric(value, suffix = '') {
    const number = reportCenterOfficialExamScore({ score: value });
    if (Number.isFinite(number)) return `${number}${suffix}`;
    const text = String(value ?? '').trim();
    return text ? `${reportCenterEscape(text)}${suffix}` : '-';
}

function reportCenterBuildScoreBar(label, value, compareValue) {
    const score = reportCenterOfficialExamScore({ score: value });
    const compare = reportCenterOfficialExamScore({ score: compareValue });
    const width = Number.isFinite(score) ? Math.max(3, Math.min(100, Math.round(score))) : 0;
    const compareLeft = Number.isFinite(compare) ? Math.max(0, Math.min(100, Math.round(compare))) : null;
    return `
        <div class="aprc-score-bar" data-score-bar="${reportCenterAttr(label)}">
            <div class="aprc-score-bar-top"><span>${reportCenterEscape(label)}</span><b>${Number.isFinite(score) ?  `${score}점` : '-'}</b></div>
            <div class="aprc-score-track">
                <div class="aprc-score-fill" style="width:${width}%"></div>
                ${compareLeft !== null ? `<i class="aprc-score-marker" style="left:${compareLeft}%"></i>` : ''}
            </div>
            ${compareLeft !== null ? `<div class="aprc-score-caption">평균 ${compare}점 기준</div>` : ''}
        </div>
    `;
}

// ── 실제 학교 점수(성적표) 연동 ───────────────────────────────────────────
// 리포트 세션(OMR)에서 성적표(school_exam_records) 매칭 키를 파생한다.
// "항상 해당 학기의 가장 최근 성적"이 대상이므로 연도·학기·시험유형·과목으로 매칭한다.
function reportCenterDeriveSchoolExamKey(session) {
    const dateStr = String(session?.exam_date || '').trim();
    const year = Number((dateStr.match(/(\d{4})/) || [])[1]) || null;
    const monthMatch = dateStr.match(/\d{4}\D+(\d{1,2})/) || dateStr.match(/^\d{4}(\d{2})/);
    const month = monthMatch ? Number(monthMatch[1]) : null;
    const semester = month ? ((month >= 3 && month <= 7) ? '1학기' : '2학기') : '';
    const title = String(session?.exam_title || '');
    const examType = /기말/.test(title) ? 'final' : /중간/.test(title) ? 'midterm' : '';
    const grade = reportCenterGetSessionGrade(session);
    const isHigh = /^고/.test(grade);
    // 중등은 수학 단일이라 자동 매칭, 고등은 과목이 여러 개라 자동 특정 불가(수동 입력).
    const subject = isHigh ? '' : '수학';
    return { year, month, semester, examType, subject, isHigh, grade };
}

function reportCenterNormalizeSchoolSubject(subject) {
    return String(subject || '').replace(/\s+/g, '');
}

function reportCenterFindSchoolExamRecord(studentId, key) {
    if (!key || !key.year || !key.semester || !key.examType || !key.subject) return null;
    const target = reportCenterNormalizeSchoolSubject(key.subject);
    return (Array.isArray(state?.db?.school_exam_records) ? state.db.school_exam_records : []).find(r =>
        String(r.student_id) === String(studentId) &&
        Number(r.exam_year) === Number(key.year) &&
        String(r.semester || '') === key.semester &&
        String(r.exam_type || '') === key.examType &&
        reportCenterNormalizeSchoolSubject(r.subject) === target &&
        String(r.is_deleted || 0) !== '1' &&
        r.score !== null && r.score !== undefined && r.score !== '' && Number.isFinite(Number(r.score))
    ) || null;
}

// 선생님 수동 점수(override)는 exam_student_reports(report_type='school_exam_score') fields_json.manualScore에 보관한다.
// (counsel 저장이 fields_json을 통째로 덮어쓰므로 전용 타입으로 분리해 충돌을 막는다.)
function reportCenterGetManualScoreOverride(studentId, archiveFile) {
    const row = typeof reportCenterGetServerStudentReport === 'function'
        ? reportCenterGetServerStudentReport(studentId, archiveFile, 'school_exam_score')
        : null;
    const fields = reportCenterParseStudentReportJson?.(row?.fields_json ?? row?.fieldsJson) || null;
    const v = fields?.manualScore;
    return (v === null || v === undefined || v === '' || !Number.isFinite(Number(v))) ? null : Number(v);
}

// 표시할 점수를 우선순위(수동 > 성적표 > OMR 정답률%)로 해결한다.
function reportCenterResolveExamScore(student, session, archiveFile) {
    const percent = reportCenterOfficialExamScore(session);
    const key = reportCenterDeriveSchoolExamKey(session);
    const manual = reportCenterGetManualScoreOverride(student?.id, archiveFile);
    if (Number.isFinite(manual)) return { score: manual, source: 'manual', percent, key };
    const rec = reportCenterFindSchoolExamRecord(student?.id, key);
    if (rec) return { score: Number(rec.score), source: 'ledger', percent, key, record: rec };
    const source = session?.scoring_status === 'complete' ? 'archive'
        : session?.scoring_status === 'provisional' ? 'provisional' : 'omr';
    return { score: percent, source, percent, key };
}

function reportCenterExamScoreSourceLabel(source) {
    return ({
        manual: '교사 수동 총점', ledger: '학교 성적 · 성적표 연동',
        archive: '원내 기출 점수', provisional: '원내 기출 채점 대기', omr: '원내 정답률 기준'
    })[source] || '';
}

// 성적표 기준 전체/반 평균(같은 연도·학기·유형·과목).
function reportCenterGetLedgerAverages(studentId, key) {
    if (!key || !key.year || !key.semester || !key.examType || !key.subject) return null;
    const target = reportCenterNormalizeSchoolSubject(key.subject);
    const records = (Array.isArray(state?.db?.school_exam_records) ? state.db.school_exam_records : []).filter(r =>
        Number(r.exam_year) === Number(key.year) &&
        String(r.semester || '') === key.semester &&
        String(r.exam_type || '') === key.examType &&
        reportCenterNormalizeSchoolSubject(r.subject) === target &&
        String(r.is_deleted || 0) !== '1' &&
        r.score !== null && r.score !== undefined && r.score !== '' && Number.isFinite(Number(r.score))
    );
    if (!records.length) return null;
    const mean = arr => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : null;
    const overallAvg = mean(records.map(r => Number(r.score)));
    const classInfo = reportCenterGetStudentClass(studentId);
    const classId = classInfo?.classId || '';
    let classAvg = null;
    if (classId) {
        const classStudentIds = new Set((state.db.class_students || [])
            .filter(m => String(m.class_id) === String(classId))
            .map(m => String(m.student_id)));
        classAvg = mean(records.filter(r => classStudentIds.has(String(r.student_id))).map(r => Number(r.score)));
    }
    return { overallAvg, classAvg, count: records.length };
}

// 핵심 진단 문구: 요약 카드와 편집 기본값이 같은 문장을 쓰도록 헬퍼로 분리(E-6).
function reportCenterBuildSchoolExamDiagnosisText(data = {}, parentWrongRows = []) {
    const wrongRows = Array.isArray(data?.stats?.wrongRows) ? data.stats.wrongRows : [];
    if (!wrongRows.length) {
        return '오답 문항이 없습니다. 수업은 고난도 변형 문제와 서술형 답안 정리로 이어갑니다.';
    }
    const rows = Array.isArray(parentWrongRows) && parentWrongRows.length ? parentWrongRows : wrongRows;
    const nums = reportCenterSortWrongRowsByQuestionNo(rows).map(row => `${row.questionNo}번`).join(', ');
    return `${nums} 문항을 중심으로 조건 해석과 답안 마무리를 수업에서 다시 확인했습니다.`;
}

function reportCenterBuildSchoolExamPrintSummaryPage(data = {}, parentWrongRows = [], planText = '') {
    const student = data.student || {};
    const session = data.session || {};
    const stats = data.stats || {};
    const wrongRows = Array.isArray(stats.wrongRows) ? stats.wrongRows : [];
    const questionCount = Number(session.question_count ?? session.questionCount ?? stats.questionCount ?? stats.totalQuestions ?? stats.rows?.length);
    const correctRate = reportCenterGradedCorrectRate(session, questionCount, wrongRows.length);
    const archiveFile = session.archive_file || session.archiveFile || '';
    const resolved = reportCenterResolveExamScore(student, session, archiveFile);
    const usingRealScore = resolved.source === 'manual' || resolved.source === 'ledger';
    const ledgerAvg = usingRealScore ? reportCenterGetLedgerAverages(student.id, resolved.key) : null;
    const score = resolved.score;
    const overallAvg = usingRealScore ? ledgerAvg?.overallAvg : (stats.overallAvg ?? stats.overallAverage ?? stats.gradeExamAverage);
    const classAvg = usingRealScore ? ledgerAvg?.classAvg : (stats.classAvg ?? stats.classAverage);
    const diff = Number.isFinite(score) && Number.isFinite(overallAvg) ? Math.round(score - overallAvg) : null;
    // 응시 인원이 본인뿐이면 "평균 = 본인 점수"가 되어 비교가 무의미하므로 평균 바를 숨긴다.
    // 인원 정보가 없으면(0/NaN) 기존처럼 표시한다.
    const rawCohortCount = Number(stats.gradeExamCount ?? stats.totalSubmitted ?? NaN);
    const cohortCount = Number.isFinite(rawCohortCount) && rawCohortCount > 0 ? rawCohortCount : Infinity;
    // 저장된 수정본(diagnosisText/teacherSummaryText)이 있으면 요약 카드도 그것으로 대체한다(E-6).
    const summarySaved = reportCenterGetSavedDetailFields(student.id, archiveFile);
    const diagnosis = reportCenterAssertParentSafe(String(summarySaved?.diagnosisText || '').trim()
        || reportCenterBuildSchoolExamDiagnosisText(data, parentWrongRows));
    const teacherSummary = reportCenterAssertParentSafe(String(summarySaved?.teacherSummaryText || '').trim()
        || reportCenterBuildSchoolExamTeacherSummary(data));
    const examDisplayTitle = reportCenterResolveExamDisplayTitle(session);
    const reportTitle = `${examDisplayTitle} 분석 리포트`;
    return `
        <section class="aprc-school-summary-page">
            <div class="aprc-school-title-block">
                <div class="aprc-school-detail-brand">AP MATH REPORT</div>
                <h1>${reportCenterEscape(reportTitle)}</h1>
            </div>
            <div class="aprc-school-card-grid">
                <section class="aprc-school-info-card">
                    <h2>학생/시험 정보</h2>
                    <dl>
                        <div><dt>학생</dt><dd>${reportCenterEscape(student.name || '학생')}</dd></div>
                        <div><dt>시험</dt><dd>${reportCenterEscape(examDisplayTitle || '-')}</dd></div>
                        <div><dt>문항 수</dt><dd>${Number.isFinite(questionCount) ? `${questionCount}문항` : '-'}</dd></div>
                        <div><dt>오답 수</dt><dd>${wrongRows.length}문항</dd></div>
                    </dl>
                </section>
                <section class="aprc-school-score-card">
                    <h2>점수 요약</h2>
                    <div class="aprc-school-score-number">${Number.isFinite(score) ? reportCenterFormatPrintMetric(score, '점') : reportCenterEscape(reportCenterExamScoreText(session))}</div>
                    <div>${reportCenterEscape(reportCenterExamScoreSourceLabel(resolved.source))}</div>
                    ${usingRealScore && ['complete', 'provisional'].includes(session.scoring_status)
                        ? `<div>원내 기출 결과 ${reportCenterEscape(reportCenterExamScoreText(session))}</div>` : ''}
                    ${cohortCount > 1 ? `
                    ${reportCenterBuildScoreBar(usingRealScore ? '학교 성적 원장 평균 대비' : '학원 전체 평균 대비', score, overallAvg)}
                    ${Number.isFinite(classAvg) ? reportCenterBuildScoreBar('우리 반 평균 대비', score, classAvg) : ''}` : ''}
                    <div class="aprc-school-score-mini">
                        <span>정답률 <b>${Number.isFinite(correctRate) ? `${correctRate}%` : '-'}</b></span>
                        ${cohortCount > 1
                            ? `<span>전체 평균 차이 <b>${diff === null ? '-' : `${diff > 0 ? '+' : ''}${diff}점`}</b></span>`
                            : '<span>비교 인원이 적어 평균 비교는 표시하지 않습니다</span>'}
                    </div>
                </section>
                <section class="aprc-school-diagnosis-card">
                    <h2>핵심 진단</h2>
                    <p>${reportCenterEscape(diagnosis)}</p>
                </section>
                <section class="aprc-school-plan-card">
                    <h2>담임 총평</h2>
                    <p>${reportCenterEscape(teacherSummary)}</p>
                </section>
            </div>
        </section>
    `;
}

function reportCenterBuildSchoolExamDetailedPrintDocument(studentId, sessionId, options = {}) {
    const data = reportCenterWithArchiveDetails(
        reportCenterGetExamReportData(studentId, sessionId),
        options.archiveDetails || null
    );
    const student = data?.student || null;
    const session = data?.session || null;
    if (!student || !session) {
        return '<main class="aprc-pdf-document"><section class="aprc-pdf-panel aprc-empty-box">학교시험 상세 리포트를 만들 시험 기록이 없습니다.</section></main>';
    }
    const archiveFile = session.archive_file || session.archiveFile || '';
    const stats = data.stats || {};
    const wrongRows = Array.isArray(stats.wrongRows) ? stats.wrongRows : [];
    const autoParentWrongRows = reportCenterSelectParentReportWrongRows(wrongRows, 5);
    const selection = reportCenterResolveParentWrongSelection(studentId, archiveFile, wrongRows, autoParentWrongRows);
    const parentWrongRows = reportCenterSortWrongRowsByQuestionNo(selection.rows);
    const actionItems = reportCenterBuildAcademyActionPlan(data);
    const ai = typeof reportCenterGetCachedAiAnalysis === 'function' ? reportCenterGetCachedAiAnalysis(session.id) : null;
    // 선생님이 저장한 수정본이 있으면 출력·일괄출력에서도 동일하게 반영한다(E-6).
    const printSaved = reportCenterGetSavedDetailFields(studentId, archiveFile);
    const planText = String(printSaved?.planText || '').trim()
        || (ai && reportCenterIsPremiumAiSource(ai.source)
            ? ((Array.isArray(ai.nextActions) && ai.nextActions.length) ? ai.nextActions.join('\n') : (ai.nextPlan || actionItems.join('\n')))
            : actionItems.join('\n'));
    return `
        <main class="aprc-school-detail-document" data-report-school-exam-print="detail" data-generated-date="${reportCenterAttr(reportArchiveToday())}">
            ${reportCenterBuildSchoolExamPrintSummaryPage(data, parentWrongRows, planText)}
            ${reportCenterBuildSchoolExamDetailedParentReport(studentId, archiveFile, {
                sessionId: session.id,
                archiveDetails: data.archiveDetails,
                printMode: true,
                hideInnerHeader: true
            })}
        </main>
    `;
}

function reportCenterBuildSchoolExamDetailedPrintShell(bodyHtml) {
    reportCenterEnsurePremiumReportStyle();
    return `
        <div id="report-print-view" class="report-print-view report-center-school-exam-print-view">
            <div class="report-print-toolbar no-print">
                <button class="btn" type="button" onclick="reportCenterExitSchoolExamPrintMode(); openReportCenterHome()" style="min-height:38px; padding:8px 12px; border-radius:10px; font-weight:800;">리포트 센터</button>
                <button class="btn btn-primary" type="button" onclick="reportCenterPrintSchoolExamDetailedReport()" style="min-height:38px; padding:8px 12px; border-radius:10px; font-weight:800;">인쇄/PDF 저장</button>
            </div>
            <div class="report-print-stage" id="report-print-document-root">${bodyHtml}</div>
        </div>
    `;
}

async function reportCenterPrintSchoolExamDetailedReport() {
    const root = document.getElementById('report-print-document-root');
    const ok = await reportCenterTypesetMath(root);
    if (!ok) return false;
    const state = { fonts: 'skipped', images: 'skipped', timeout: false, oversizeCards: 0 };
    if (document.fonts?.ready) {
        const fontsReady = await Promise.race([
            document.fonts.ready.then(() => 'ready').catch(() => 'error'),
            new Promise(resolve => setTimeout(() => resolve('timeout'), 3500))
        ]);
        state.fonts = fontsReady;
        state.timeout = state.timeout || fontsReady === 'timeout';
    }
    const images = Array.from(root?.querySelectorAll?.('img') || []);
    if (images.length) {
        const imageReady = Promise.all(images.map(img => new Promise(resolve => {
            if (img.complete) {
                if (typeof img.decode === 'function') {
                    img.decode().then(() => resolve('decoded')).catch(() => resolve('decode-error'));
                } else {
                    resolve('loaded');
                }
                return;
            }
            img.addEventListener('load', () => {
                if (typeof img.decode === 'function') {
                    img.decode().then(() => resolve('decoded')).catch(() => resolve('decode-error'));
                } else {
                    resolve('loaded');
                }
            }, { once: true });
            img.addEventListener('error', () => resolve('error'), { once: true });
        }))).then(() => 'ready').catch(() => 'error');
        const imagesReady = await Promise.race([
            imageReady,
            new Promise(resolve => setTimeout(() => resolve('timeout'), 4500))
        ]);
        state.images = imagesReady;
        state.timeout = state.timeout || imagesReady === 'timeout';
    }
    const printableHeight = Math.round((297 - 24) / 25.4 * 96);
    Array.from(root?.querySelectorAll?.('.aprc-parent-question-card') || []).forEach(card => {
        card.classList.remove('is-oversize');
        if (card.getBoundingClientRect().height > printableHeight) {
            card.classList.add('is-oversize');
            state.oversizeCards += 1;
        }
    });
    if (root?.dataset) root.dataset.printReadyState = JSON.stringify(state);
    window.print();
    return true;
}

async function reportCenterOpenSchoolExamDetailedPrintView(studentId, sessionId = '', event = null) {
    if (event && typeof event.preventDefault === 'function') event.preventDefault();
    if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
    const data = reportCenterGetExamReportData(studentId, sessionId);
    if (!data.student || !data.session) {
        toast('출력할 학교시험 기록이 없습니다.', 'warn');
        return;
    }
    let archiveDetails = reportCenterGetCachedArchiveDetails(data.session.id);
    if (!archiveDetails) {
        archiveDetails = await reportCenterFetchArchiveQuestionDetails(data.session);
    }
    document.querySelectorAll('#report-center-wide-overlay, .report-center-wide-overlay, .wide-overlay, .modal-backdrop').forEach(el => el.remove());
    document.getElementById('report-print-portal')?.remove?.();
    const portal = document.createElement('div');
    portal.id = 'report-print-portal';
    document.body.appendChild(portal);
    if (document.body?.classList) document.body.classList.add('aprc-school-print-mode');
    portal.innerHTML = reportCenterBuildSchoolExamDetailedPrintShell(
        reportCenterBuildSchoolExamDetailedPrintDocument(studentId, data.session.id, { archiveDetails })
    );
    reportCenterInjectPrintViewStyle();
    await reportCenterTypesetMath(document.getElementById('report-print-document-root'));
    window.scrollTo(0, 0);
    toast('학교시험 상세 리포트 출력 화면을 열었습니다.', 'success');
}

function reportCenterBuildSchoolExamCounselReport(studentId, archiveFile, options = {}) {
    const session = reportCenterFindStudentSchoolExamSession(studentId, archiveFile, options.sessionId);
    if (!session) return '<section class="aprc-counsel-report">상담 리포트를 만들 시험 기록이 없습니다.</section>';
    const data = reportCenterGetExamReportData(studentId, session.id);
    const student = data.student || {};
    const stats = data.stats || {};
    const wrongRows = Array.isArray(stats.wrongRows) ? stats.wrongRows : [];
    const scoreMeaning = reportCenterBuildScoreMeaning(data);
    const parentReport = reportCenterBuildSchoolExamParentReport(studentId, session.archive_file || archiveFile, session.id);
    const wrongSummary = reportCenterBuildStudentWrongCauseSummary(studentId, session.archive_file || archiveFile, session.id);
    const comments = wrongRows.slice(0, 4).map((row, index) => reportCenterBuildParentSafeQuestionComment(row, row, { index }));
    const actionItems = reportCenterBuildAcademyActionPlan(data);
    const sections = {
        summary: `${student.name || '학생'} · ${reportCenterResolveExamDisplayTitle(session)} · ${reportCenterExamScoreText(session)} · 전체 응시 평균 ${stats.overallAvg ?? '-'}점 · 오답 ${wrongRows.length}문항`,
        meaning: scoreMeaning.parentSentence,
        cause: [wrongSummary, ...comments].filter(Boolean).join('\n'),
        counsel: wrongRows.length ? '상담에서는 맞힌 부분을 먼저 확인한 뒤, 다시 볼 문항에서 조건을 식으로 옮기는 순서를 짧게 설명하면 좋습니다.' : '상담에서는 정확도를 칭찬하고 다음 단원 확장 계획을 안내하면 좋습니다.',
        action: actionItems.join('\n'),
        parent: parentReport || reportCenterBuildCompactParentMessage(data)
    };
    // 우선순위: 저장된 수정본 > 프리미엄 AI > 기본 뱅크. 프리미엄이 있으면 뱅크 문구를 AI로 대체.
    const counselAi = typeof reportCenterGetCachedAiAnalysis === 'function' ? reportCenterGetCachedAiAnalysis(session.id) : null;
    if (counselAi && reportCenterIsPremiumAiSource(counselAi.source)) {
        if (counselAi.summary) sections.meaning = counselAi.summary;
        if (counselAi.wrongAnalysis) sections.cause = counselAi.wrongAnalysis;
        if (counselAi.diagnosis) sections.counsel = counselAi.diagnosis;
        if (Array.isArray(counselAi.nextActions) && counselAi.nextActions.length) sections.action = counselAi.nextActions.join('\n');
        else if (counselAi.nextPlan) sections.action = counselAi.nextPlan;
        if (counselAi.parentMessage) sections.parent = counselAi.parentMessage;
    }
    // 저장된 학생별 수정본이 있으면 자동 생성분을 덮어쓴다(재렌더 시 수정 반영).
    const savedFields = reportCenterGetSavedCounselFields(studentId, session.archive_file || archiveFile);
    if (savedFields) {
        Object.keys(sections).forEach(key => {
            if (typeof savedFields[key] === 'string' && savedFields[key].trim()) sections[key] = savedFields[key];
        });
    }
    const editMode = options.editMode ?? reportCenterCounselEditMode(studentId, session.archive_file || archiveFile);
    const field = (key, title) => editMode
        ? `<label class="aprc-counsel-field"><b>${title}</b><textarea data-report-counsel-field="${key}">${reportCenterEscape(sections[key])}</textarea></label>`
        : `<section class="aprc-counsel-section" data-report-counsel-section="${key}"><div class="aprc-counsel-title">${reportCenterEscape(title)}</div><p>${reportCenterEscape(sections[key]).replace(/\n/g, '<br>')}</p></section>`;
    return `
        <article class="aprc-counsel-report" data-report-school-exam-counsel="1">
            <header class="aprc-counsel-head">
                <div>
                    <div class="aprc-counsel-kicker">학생별 상담 리포트 1장</div>
                    <h3>${reportCenterEscape(student.name || '학생')} 상담 리포트</h3>
                </div>
                <button type="button" class="btn" onclick="reportCenterSetCounselEditMode('${escapeReportJsString(studentId)}','${escapeReportJsString(session.archive_file || archiveFile)}', ${editMode ? 'false' : 'true'}); openReportCenterModal('${escapeReportJsString(studentId)}')">${editMode ? '취소' : '수정'}</button>
            </header>
            ${field('summary', '상단 요약')}
            ${field('meaning', '이번 시험 총평')}
            ${field('cause', '오답 원인 요약')}
            ${field('counsel', '상담 포인트')}
            ${field('action', '학원 조치')}
            ${field('parent', '학부모 안내 문구')}
            ${editMode ? `<div class="aprc-counsel-actions"><button type="button" class="btn btn-primary" onclick="reportCenterSaveSchoolExamCounselReport('${escapeReportJsString(studentId)}','${escapeReportJsString(session.archive_file || archiveFile)}')">저장</button><button type="button" class="btn" onclick="reportCenterSetCounselEditMode('${escapeReportJsString(studentId)}','${escapeReportJsString(session.archive_file || archiveFile)}', false); openReportCenterModal('${escapeReportJsString(studentId)}')">취소</button></div>` : ''}
        </article>
    `;
}

async function reportCenterSaveSchoolExamCounselReport(studentId, archiveFile) {
    const fields = {};
    document.querySelectorAll('[data-report-counsel-field]').forEach(el => {
        fields[el.getAttribute('data-report-counsel-field')] = String(el.value || '').trim();
    });
    // 학생 단위로만 저장한다 — 시험 총평(overview_text)이나 다른 학생 상담본을 오염시키지 않는다.
    const reports = reportCenterParseCounselReports(reportCenterFindExamMetaRow(archiveFile));
    reports[String(studentId)] = fields;
    reportCenterUpsertExamMeta(archiveFile, { counsel_reports: JSON.stringify(reports) });
    const session = reportCenterFindStudentSchoolExamSession(studentId, archiveFile);
    const syncResult = await reportCenterSyncStudentReportToServer(archiveFile, studentId, {
        report_type: 'counsel',
        session_id: session?.id || '',
        fields_json: fields
    });
    reportCenterSetCounselEditMode(studentId, archiveFile, false);
    if (typeof toast === 'function') {
        toast(syncResult
            ? '상담 리포트를 서버에 저장했습니다.'
            : '서버 저장은 실패했습니다. 이 화면에는 로컬 임시 저장되었습니다.',
            syncResult ? 'success' : 'warn');
    }
    if (typeof openReportCenterModal === 'function' && typeof document?.getElementById === 'function') openReportCenterModal(studentId);
    return fields;
}

// 선생님이 실제 학교 점수를 직접 입력/수정한다(성적표 자동 매칭이 안 되거나 값이 다를 때).
async function reportCenterSaveManualExamScore(studentId, sessionId) {
    const input = typeof document?.getElementById === 'function' ? document.getElementById('report-center-manual-score') : null;
    if (!input) return;
    const raw = String(input.value ?? '').trim();
    const session = (Array.isArray(state?.db?.exam_sessions) ? state.db.exam_sessions : [])
        .find(s => String(s.id) === String(sessionId));
    const archiveFile = session?.archive_file || session?.archiveFile || '';
    let manualScore = null;
    if (raw !== '') {
        const n = Number(raw);
        if (!Number.isFinite(n) || n < 0 || n > 1000) {
            if (typeof toast === 'function') toast('0 이상 1000 이하 숫자로 입력해 주세요.', 'warn');
            return;
        }
        manualScore = Math.round(n * 10) / 10;
    }
    const fields = { manualScore };
    // 로컬 즉시 반영 + 서버 영속(전용 타입이라 counsel과 충돌 없음)
    reportCenterUpsertStudentReportRows([{ archive_file: archiveFile, student_id: studentId, report_type: 'school_exam_score', fields_json: JSON.stringify(fields) }]);
    const syncResult = await reportCenterSyncStudentReportToServer(archiveFile, studentId, {
        report_type: 'school_exam_score',
        session_id: sessionId,
        fields_json: fields
    });
    if (typeof toast === 'function') {
        toast(syncResult
            ? (manualScore === null ? '점수 수정을 지웠습니다(자동값 사용).' : `점수를 ${manualScore}점으로 저장했습니다.`)
            : '서버 저장은 실패했습니다. 이 화면에는 임시 저장되었습니다.',
            syncResult ? 'success' : 'warn');
    }
    if (typeof openReportCenterModal === 'function') openReportCenterModal(studentId);
}

function reportCenterBuildDifficultyBarsForPremium(stats) {
    if (!stats || !stats.rows || !stats.rows.length) return '<div class="aprc-muted">난이도 비교 자료가 없습니다.</div>';
    const order = ['쉬움', '보통', '어려움', '매우 어려움', '자료 부족'];
    const max = Math.max(1, ...order.map(k => stats.bucket[k] || 0));
    return order.map(label => {
        const count = stats.bucket[label] || 0;
        const pct = Math.max(4, Math.round((count / max) * 100));
        return `
            <div class="aprc-bar-row">
                <div class="aprc-bar-label">${label}</div>
                <div class="aprc-bar-track"><div class="aprc-bar-fill" style="width:${pct}%;"></div></div>
                <div class="aprc-bar-count">${count}</div>
            </div>
        `;
    }).join('');
}

function reportCenterBuildScorePositionText(data) {
    const session = data.session;
    const stats = data.stats;
    if (!session || !stats) return '비교 자료가 부족합니다.';
    const score = reportCenterOfficialExamScore(session);
    const overallAvg = reportCenterOfficialExamScore({ score: stats.overallAvg });
    const classAvg = reportCenterOfficialExamScore({ score: stats.classAvg });
    const parts = [];
    if (Number.isFinite(score) && Number.isFinite(overallAvg)) {
        const diff = score - overallAvg;
        parts.push(diff === 0 ? '전체 평균과 같은 점수' : `전체 평균 대비 ${diff >= 0 ? '+' : ''}${diff}점`);
    }
    if (Number.isFinite(score) && Number.isFinite(classAvg)) {
        const diff = score - classAvg;
        parts.push(diff === 0 ? `${stats.className || '소속 반'} 평균과 같은 점수` : `${stats.className || '소속 반'} 평균 대비 ${diff >= 0 ? '+' : ''}${diff}점`);
    }
    return parts.length ? parts.join(' · ') : '동일 평가 비교 자료가 부족합니다.';
}

function reportCenterFirstSentence(value, limit = 72) {
    const text = reportCenterStripHtml(value).replace(/\s+/g, ' ').trim();
    if (!text) return '';
    const match = text.match(/^(.+?[.!?。！？]|.+?(?:습니다|합니다|됩니다|입니다|겠습니다)\.)/);
    return reportCenterTrimText(match ? match[1] : text, limit);
}

function reportCenterShortQuestionList(rows = [], limit = 5) {
    const nums = rows
        .map(r => r?.questionNo)
        .filter(v => v !== null && v !== undefined && String(v).trim() !== '')
        .slice(0, limit)
        .map(v => `${v}번`);
    return nums.length ? nums.join(', ') : '';
}

function reportCenterEasyWrongNums(data, limit = 5) {
    return reportCenterShortQuestionList(reportCenterSelectPriorityWrongRows(data?.stats?.wrongRows || [], limit), limit);
}

function reportCenterEasyScoreDeltaText(delta) {
    const scoreDelta = Number(delta);
    if (!Number.isFinite(scoreDelta)) return '';
    if (scoreDelta > 0) return `첫 시험보다 ${Math.abs(scoreDelta)}점 올랐습니다.`;
    if (scoreDelta < 0) return `첫 시험보다 ${Math.abs(scoreDelta)}점 낮아졌습니다.`;
    return '첫 시험과 같은 점수입니다.';
}

// [문구 톤] 아래 reportCenterBuildEasy* 계열은 함수명에 'Easy'가 남아 있으나,
// 현재는 '쉬운말'이 아니라 전문적+따뜻한 담임 톤의 확정 문구를 생성한다(2026-06-27 방향 전환).
// 이름은 호출처/스냅샷 영향이 커 유지하며, 톤 기준은 전문체임에 유의한다.
// 오답이 몰린 단원명을 최대 limit개까지 반환한다(없으면 '').
function reportCenterWrongUnitPhrase(data, limit = 2) {
    const wrongRows = data?.stats?.wrongRows || [];
    const units = Array.from(new Set(wrongRows.map(r => r.unit).filter(Boolean))).slice(0, limit);
    return units.length ? units.join(', ') : '';
}

// 전체 정답률이 낮았던(어려운) 문항을 정확히 해결했는지 = 이번 시험의 강점 신호.
function reportCenterHasStrengthSignal(data) {
    const stats = data?.stats || {};
    const rows = Array.isArray(stats.rows) ? stats.rows : [];
    const wrongNos = new Set((stats.wrongRows || []).map(r => String(r.questionNo)));
    return rows.some(r => !wrongNos.has(String(r.questionNo))
        && Number.isFinite(r.correctRate) && r.correctRate < 55);
}

// 이번 시험 요약: 절대 점수·정답률 수치는 카드가 담당하므로 여기서는 평균 대비 위치,
// 오답이 몰린 단원, 강점, 그리고 다음 수업에서 실제로 확인할 문항/유형을 문단으로 정리한다.
function reportCenterBuildEasySummaryText(data, wrongCount, correctRate = null) {
    const stats = data?.stats || {};
    if (!Number(wrongCount || 0)) {
        const strength = reportCenterHasStrengthSignal(data)
            ? ' 정답률이 낮았던 문항까지 정확히 해결한 만큼,'
            : '';
        return `이번 시험은 전 문항을 정확히 풀었습니다.${strength} 시험 범위 이해와 계산 과정을 실수 없이 마무리했습니다. 수업에서는 고난도 변형 문제와 서술형 답안 쓰는 연습으로 이어갑니다.`;
    }
    const unitPhrase = reportCenterWrongUnitPhrase(data, 2);
    const whereSentence = unitPhrase
        ? (Number(wrongCount) === 1
            ? `틀린 문항은 ${unitPhrase} 단원에서 나왔습니다.`
            : `틀린 ${wrongCount}문항은 주로 ${unitPhrase} 단원에 몰려 있습니다.`)
        : '';
    const strengthSentence = reportCenterHasStrengthSignal(data)
        ? '정답률이 낮았던 문항까지 정확히 해결한 부분은 이번 시험에서 특히 잘한 점입니다.'
        : '';
    const planSentence = '오답 문항은 수업에서 이미 다시 풀어 정리했고, 필요한 개념은 같은 유형 문제로 한 번 더 확인했습니다.';
    const hasClassAvg = stats.classAvg !== null && stats.classAvg !== undefined && stats.classAvg !== '';
    const classAvg = reportCenterOfficialExamScore({ score: stats.classAvg });
    const rawScore = reportCenterOfficialExamScore(data?.session);
    let leadSentence;
    if (Number.isFinite(rawScore) && hasClassAvg && Number.isFinite(classAvg)) {
        const diff = Math.abs(rawScore - classAvg);
        const overallDiff = stats.overallAvg !== null && stats.overallAvg !== undefined
            ? rawScore - Number(stats.overallAvg)
            : null;
        if (overallDiff !== null) {
            const classLabel = rawScore >= classAvg ? '높고' : '낮고';
            leadSentence = `이번 시험은 ${stats.className || '반'} 평균보다 ${diff}점 ${classLabel}, 전체 평균과 비교하면 ${Math.abs(overallDiff)}점 ${overallDiff >= 0 ? '높은' : '낮은'} 수준입니다.`;
        } else {
            leadSentence = `이번 시험은 ${stats.className || '반'} 평균보다 ${diff}점 ${rawScore >= classAvg ? '높습니다' : '낮습니다'}.`;
        }
    } else {
        leadSentence = `이번 시험에서는 ${wrongCount}문항을 틀렸습니다.`;
    }
    return [leadSentence, whereSentence, strengthSentence, planSentence].filter(Boolean).join(' ');
}

function reportCenterBuildEasyTrendText(trendData) {
    const selected = trendData?.selectedSessions || [];
    const trend = trendData?.trend || {};
    if (!selected.length) return '';
    if (selected.length === 1) return '이번이 첫 시험 기록입니다. 다음 시험부터 점수 변화를 함께 살펴 보여드리겠습니다.';
    const direction = trend.direction === 'up'
        ? '오르는'
        : trend.direction === 'down'
            ? '내리는'
            : '';
    const trendSentence = direction
        ? `최근 ${selected.length}회 시험은 점수가 ${direction} 추세입니다. 최고 ${trend.bestScore}점, 최저 ${trend.worstScore}점입니다.`
        : `최근 ${selected.length}회 시험은 점수가 큰 변화 없이 유지되고 있습니다. 최고 ${trend.bestScore}점, 최저 ${trend.worstScore}점입니다.`;
    const deltaSentence = reportCenterEasyScoreDeltaText(trend.scoreDelta);
    return `${trendSentence}${deltaSentence ? ` ${deltaSentence}` : ''}`;
}

function reportCenterBuildEasyWeaknessText(trendData, data) {
    const wrongRows = data?.stats?.wrongRows || [];
    if (!wrongRows.length) return '';
    const recurring = (trendData?.weaknessTrend || []).filter(item => item.appearedInSessions > 1 && !item.resolved);
    const recurringUnits = Array.from(new Set(recurring.map(item => item.unit).filter(Boolean))).slice(0, 2).join(', ');
    const priorityText = reportCenterEasyWrongNums(data, 3);
    if (recurring.length) {
        const head = recurringUnits
            ? `${recurringUnits} 단원은 최근에도 반복해서 어려워하는 부분입니다.`
            : '여러 차례 반복해서 틀리는 문항이 이어지고 있습니다.';
        return `${head} 반복 오답으로 따로 모아, 다음 수업과 보강에서 개념부터 다시 정리하고 같은 유형 2~3문항까지 이어서 확인하겠습니다.`;
    }
    if (priorityText) {
        return `${priorityText}을 먼저 다시 풀이하고, 같은 유형의 문제로 한 번 더 확인하겠습니다. 틀린 원인을 문항마다 짚어, 다음 시험 전까지 다시 볼 문항 목록으로 관리하겠습니다.`;
    }
    return '틀린 문항은 다음 수업에서 한 번 더 짚고, 필요한 개념은 보강에서 다시 정리해 유사 문항으로 확인하겠습니다.';
}

function reportCenterBuildEasyPlanItems(data, trendData = null) {
    const wrongRows = data?.stats?.wrongRows || [];
    const wrongNums = reportCenterEasyWrongNums(data, 5);
    const unitPhrase = reportCenterWrongUnitPhrase(data, 2);
    if (!wrongRows.length) {
        return [
            '수업에서는 고난도 변형 문제와 서술형 답안 쓰는 연습으로 이어갑니다.',
            reportCenterBuildNextCurriculumMessage(data)
        ];
    }
    const items = [];
    items.push(wrongNums
        ? `${wrongNums}은 수업에서 이미 다시 풀어 정리했고, 같은 유형까지 함께 확인했습니다.`
        : '오답 문항은 수업에서 이미 다시 풀어 정리했고, 같은 유형까지 함께 확인했습니다.');
    items.push(unitPhrase
        ? `${unitPhrase} 단원은 개념부터 다시 짚어 풀이 마무리까지 정리했습니다.`
        : '틀린 원인을 문항별로 짚고, 부족한 개념은 수업에서 다시 정리했습니다.');
    items.push(reportCenterBuildNextCurriculumMessage(data));
    return items;
}

function reportCenterBuildEasyTeacherOpinionLines(data, teacherMemo = '') {
    const stats = data?.stats || {};
    const wrongRows = stats.wrongRows || [];
    const lines = [];
    if (!wrongRows.length) {
        const excellentNums = reportCenterShortQuestionList(reportCenterSelectExcellentRows(stats, 3), 3);
        lines.push(excellentNums
            ? `이번 시험은 전 문항을 정확히 풀었습니다. 특히 ${excellentNums}처럼 정답률이 낮았던 문항까지 정확히 해결한 점이 돋보였습니다.`
            : '이번 시험은 전 문항을 정확히 풀었습니다.');
        lines.push('수업에서는 고난도 변형 문제와 서술형 답안 쓰는 연습으로 이어갑니다.');
    } else {
        const hardWrongs = wrongRows.filter(r => Number.isFinite(r.correctRate) && r.correctRate < 65);
        const unitPhrase = reportCenterWrongUnitPhrase(data, 2);
        lines.push(unitPhrase
            ? `이번 오답은 ${unitPhrase} 단원에 주로 나왔습니다. 오답 문항은 수업에서 이미 다시 풀어 개념부터 정리했습니다.`
            : '오답 문항은 수업에서 이미 다시 풀어 개념부터 정리했습니다.');
        if (hardWrongs.length) lines.push('난도가 높았던 문항은 관련 개념을 처음부터 다시 짚어 수업에서 정리했습니다.');
        lines.push(reportCenterBuildNextCurriculumMessage(data));
    }
    if (teacherMemo) lines.push(`담임 메모는 다음 수업에 반영하겠습니다: ${teacherMemo}`);
    return lines;
}

function reportCenterBuildEasyParentMessage(data) {
    const studentName = data?.student?.name || '학생';
    const wrongRows = data?.stats?.wrongRows || [];
    const toneSeed = reportCenterGetAiParentToneSeed(data, wrongRows);
    const curriculumText = reportCenterBuildNextCurriculumMessage(data);
    if (!wrongRows.length) {
        return `안녕하세요, AP수학입니다.\n\n${toneSeed.positiveAnchor}\n${toneSeed.teacherCareMessage} ${curriculumText}\n${toneSeed.parentReassurance}`.trim();
    }
    return `안녕하세요, AP수학입니다.\n\n이 리포트에는 점수와 함께 다시 본 문항, 문항별 난도와 단원을 정리했습니다. ${toneSeed.positiveAnchor}\n${toneSeed.teacherCareMessage} ${curriculumText}\n${toneSeed.parentReassurance}`;
}

function reportCenterBuildEasyKakaoSummary(studentId, sessionId = '') {
    const data = reportCenterGetExamReportData(studentId, sessionId);
    const student = data.student;
    const session = data.session;
    if (!student || !session) return '';
    const wrongRows = data.stats?.wrongRows || [];
    const priorityText = reportCenterEasyWrongNums(data, 3);
    const examTitle = reportCenterResolveExamDisplayTitle(session);
    if (reportCenterOfficialExamScore(session) === null) {
        return `안녕하세요, AP수학입니다. ${student.name} 학생의 「${examTitle}」 결과를 안내드립니다.\n이번 시험 결과는 ${reportCenterExamScoreText(session)}입니다.`;
    }
    if (!wrongRows.length) {
        return `안녕하세요, AP수학입니다. ${student.name} 학생의 「${examTitle}」 결과를 안내드립니다.\n이번 시험은 ${session.score}점으로 전 문항을 정확히 해결했습니다.\n수업에서는 고난도 변형 문제와 서술형 답안 쓰는 연습으로 이어갑니다. 자세한 내용은 PDF 리포트에 정리했습니다.`;
    }
    const target = priorityText
        ? `오답 문항은 ${priorityText}을 중심으로 수업에서 이미 다시 풀어 정리했고, 정리한 내용은 리포트에 담았습니다.`
        : '오답 문항은 수업에서 이미 다시 풀어 정리했고, 정리한 내용은 리포트에 담았습니다.';
    return `안녕하세요, AP수학입니다. ${student.name} 학생의 「${examTitle}」 결과를 안내드립니다.\n이번 시험은 ${session.score}점입니다. 자세한 내용은 PDF 리포트에 정리했습니다.\n${target}`;
}

function reportCenterBuildShortReportSummaryItems(data, aiAnalysis = null) {
    const stats = data?.stats || {};
    const wrongRows = Array.isArray(stats.wrongRows) ? stats.wrongRows : [];
    const priorityRows = reportCenterSelectPriorityWrongRows(wrongRows, 5);
    const excellentRows = reportCenterSelectExcellentRows(stats, 3);
    const unitNames = Array.from(new Set(wrongRows.map(r => r.unit).filter(Boolean))).slice(0, 2);
    const rawAiSummary = reportCenterFirstSentence(aiAnalysis?.finalExamComment || aiAnalysis?.summary, 180);
    const rawAiWrong = reportCenterFirstSentence(aiAnalysis?.wrongAnalysis, 180);
    const rawAiPlan = reportCenterFirstSentence(aiAnalysis?.nextPlan, 180);
    const priorityText = reportCenterShortQuestionList(priorityRows, 5);

    const qCount = Number(data?.session?.question_count || 0);
    const correctRate = reportCenterGradedCorrectRate(data?.session, qCount, wrongRows.length);
    const position = reportCenterApplyEasyFinalLanguage(rawAiSummary || reportCenterBuildEasySummaryText(data, wrongRows.length, correctRate));
    const focus = reportCenterApplyEasyFinalLanguage(rawAiWrong || reportCenterBuildEasyWeaknessText(null, data));
    const plan = reportCenterApplyEasyFinalLanguage(rawAiPlan || reportCenterBuildEasyPlanItems(data).join(' '));

    return [
        { title: '현재 위치', text: reportCenterTrimText(position, 170) },
        { title: '보완 문항', text: reportCenterTrimText(focus, 170) },
        { title: '다음 수업 방향', text: reportCenterTrimText(plan, 170) }
    ];
}

function reportCenterSoftenDiagnosisText(value) {
    let text = reportCenterStripHtml(value).replace(/\s+/g, ' ').trim();
    if (!text) return '';
    text = text
        .replace(/틀렸/g, '다시 볼 부분이 있었')
        .replace(/부족/g, '다시 봐야')
        .replace(/낮은/g, '다시 볼')
        .replace(/못한/g, '아쉬웠던');
    return reportCenterTrimText(reportCenterApplyEasyFinalLanguage(text), 950);
}

function reportCenterBuildInterpretiveDiagnosisLines(data, teacherMemo = '', aiAnalysis = null) {
    const aiDiagnosis = reportCenterSoftenDiagnosisText(aiAnalysis?.trendDiagnosis || aiAnalysis?.diagnosis);
    if (aiDiagnosis) {
        const paragraphs = String(aiDiagnosis)
            .split(/\n{2,}/)
            .map(v => v.trim())
            .filter(Boolean);
        if (paragraphs.length) return paragraphs.slice(0, 2).map(v => reportCenterTrimText(v, 520));

        const sentences = (aiDiagnosis.match(/[^.!?。！？]+[.!?。！？]?/g) || [aiDiagnosis])
            .map(s => s.trim())
            .filter(Boolean);
        if (sentences.length > 3) {
            const mid = Math.ceil(sentences.length / 2);
            return [
                reportCenterTrimText(sentences.slice(0, mid).join(' '), 520),
                reportCenterTrimText(sentences.slice(mid).join(' '), 520)
            ].filter(Boolean);
        }
        return [reportCenterTrimText(aiDiagnosis, 650)];
    }

    return reportCenterBuildEasyTeacherOpinionLines(data, teacherMemo).map(line => reportCenterTrimText(line, 520));
}

function reportCenterBuildNextPlanItems(data, aiAnalysis = null) {
    const stats = data?.stats || {};
    const wrongRows = Array.isArray(stats.wrongRows) ? stats.wrongRows : [];
    const priorityRows = reportCenterSelectPriorityWrongRows(wrongRows, 5);
    const unitNames = Array.from(new Set(wrongRows.map(r => r.unit).filter(Boolean))).slice(0, 2);
    const aiItems = Array.isArray(aiAnalysis?.longitudinalPlan) && aiAnalysis.longitudinalPlan.length
        ? aiAnalysis.longitudinalPlan
        : (Array.isArray(aiAnalysis?.nextActions) ? aiAnalysis.nextActions : []);
    const splitAiPlan = aiAnalysis?.nextPlan
        ? (reportCenterStripHtml(aiAnalysis.nextPlan).match(/[^.!?。！？]+[.!?。！？]?/g) || []).map(s => s.trim()).filter(Boolean)
        : [];
    const items = [...aiItems, ...splitAiPlan]
        .map(item => reportCenterTrimText(item, 180))
        .filter(Boolean);

    if (items.length) return items.map(reportCenterApplyEasyFinalLanguage).slice(0, 4);
    return reportCenterBuildEasyPlanItems(data, null);
}


function reportCenterBuildEvaluationMeaningItems(data, correctRate, wrongCount, aiAnalysis = null) {
    const student = data?.student || {};
    const session = data?.session || {};
    const stats = data?.stats || {};
    const wrongRows = Array.isArray(stats.wrongRows) ? stats.wrongRows : [];
    const score = session.score ?? '-';
    const studentName = student.name || '학생';
    const items = [];
    const scoreBits = [`${studentName} 학생은 이번 시험에서 ${score}점을 받았습니다.`];

    if (correctRate !== null && correctRate !== undefined) scoreBits.push(`정답률은 ${correctRate}%입니다.`);
    if (stats.overallAvg !== null && stats.overallAvg !== undefined) scoreBits.push(`전체 평균은 ${stats.overallAvg}점입니다.`);
    if (stats.classAvg !== null && stats.classAvg !== undefined) scoreBits.push(`${stats.className || '소속 반'} 평균은 ${stats.classAvg}점입니다.`);
    items.push(scoreBits.join(' '));

    if (!wrongRows.length) {
        const excellentRows = reportCenterSelectExcellentRows(stats, 3);
        if (excellentRows.length) {
            items.push(`${excellentRows.map(r => `${r.questionNo}번`).join(', ')}처럼 정답률이 낮았던 문항까지 정확히 해결했습니다.`);
        } else {
            items.push('이번 시험은 전 문항을 정확히 풀었습니다.');
        }
        items.push('다음 수업에서는 한 단계 높은 난도의 문제로 이어가겠습니다.');
        return items.map(reportCenterApplyEasyFinalLanguage);
    }

    const priorityRows = reportCenterSelectPriorityWrongRows(wrongRows, 5);
    const unitNames = Array.from(new Set(wrongRows.map(r => r.unit).filter(Boolean))).slice(0, 2);
    const personalWrongs = wrongRows.filter(r => Number.isFinite(r.correctRate) && r.correctRate >= 85);
    const hardWrongs = wrongRows.filter(r => Number.isFinite(r.correctRate) && r.correctRate < 65);
    const priorityText = priorityRows.length ? priorityRows.map(r => `${r.questionNo}번`).join(', ') : '';

    if (wrongRows.length > 5) {
        items.push(`틀린 문항이 여러 개여서, 리포트에는 ${priorityText} 등 보완 영향이 큰 5개 문항을 중심으로 정리했습니다.`);
    } else {
        items.push(priorityText ? `${priorityText}을 먼저 다시 풀이하고, 같은 유형의 문제로 한 번 더 확인하겠습니다.` : '틀린 문항은 다음 수업에서 다시 풀이하겠습니다.');
    }

    if (personalWrongs.length && hardWrongs.length) {
        items.push('실수로 놓친 문항과 난도가 높았던 문항을 나누어 점검하겠습니다.');
    } else if (personalWrongs.length) {
        items.push('대부분 학생이 맞힌 문항은 풀이 과정을 다시 확인하겠습니다.');
    } else if (hardWrongs.length) {
        items.push('난도가 높았던 문항은 풀이 순서와 관련 개념을 다시 짚겠습니다.');
    } else if (unitNames.length) {
        items.push('관련 개념을 다시 정리하고 같은 유형의 문제로 연습하겠습니다.');
    } else {
        items.push('풀이 과정을 다시 점검해 같은 유형에서 실수를 줄이겠습니다.');
    }

    if (aiAnalysis?.summary) {
        items[0] = reportCenterTrimText(aiAnalysis.summary, 150);
    }

    return items.map(reportCenterApplyEasyFinalLanguage);
}

/**
 * Legacy premium preview renderer.
 * PDF 출력/인쇄 경로에서는 사용하지 않는다.
 * PDF 출력은 reportCenterBuildCleanPdfDocument()를 사용한다.
 */
function reportCenterBuildPremiumExamReportHtml(studentId, sessionId = '', options = {}) {
    return reportCenterBuildCleanPdfDocument(studentId, sessionId, options);
}

function reportCenterBuildSingleExamSummaryText(data, wrongCount) {
    const qCount = Number(data?.session?.question_count || 0);
    const correctRate = reportCenterGradedCorrectRate(data?.session, qCount, Number(wrongCount || 0));
    return reportCenterBuildEasySummaryText(data, wrongCount, correctRate);
}

function reportCenterBuildTrendSummaryText(trendData, aiAnalysis = null) {
    return reportCenterTrimText(reportCenterApplyEasyFinalLanguage(aiAnalysis?.trendSummary || reportCenterBuildEasyTrendText(trendData)), 320);
}

function reportCenterBuildWeaknessSummaryText(trendData, data, aiAnalysis = null) {
    const aiText = Array.isArray(aiAnalysis?.recurringWeaknesses) ? aiAnalysis.recurringWeaknesses.join(' ') : '';
    return reportCenterTrimText(reportCenterApplyEasyFinalLanguage(aiText || aiAnalysis?.wrongAnalysis || reportCenterBuildEasyWeaknessText(trendData, data)), 320);
}

function reportCenterBuildRemediationText(data, trendData = null, aiAnalysis = null) {
    const wrongRows = Array.isArray(data?.stats?.wrongRows) ? data.stats.wrongRows : [];
    const bank = REPORT_COPY_BANK.remediation || {};
    if (!wrongRows.length) return reportCopyFillSlots(bank.noWrong || '', {});
    const labels = reportCenterSelectPriorityWrongRows(wrongRows, 5)
        .map(row => reportCenterBuildParentQuestionInsight(row, null, { mode: 'short' }))
        .filter(Boolean)
        .filter((label, index, arr) => arr.indexOf(label) === index)
        .join(', ');
    return reportCopyFillSlots(bank.withWrong || '', { labels });
}

function reportCenterBuildWrongCareText(data, trendData = null) {
    const bank = REPORT_COPY_BANK.wrongCare || {};
    const wrongRows = Array.isArray(data?.stats?.wrongRows) ? data.stats.wrongRows : [];
    if (!wrongRows.length) return reportCopyFillSlots(bank.noWrong || '', {});
    return [bank.line1, bank.line2].filter(Boolean).join('\n');
}

const AP_REPORT_STUDIO_BLOCKS = [
    ['summary', '이번 시험 요약'],
    ['trend', '추이 해석'],
    ['weakness', '다시 볼 부분'],
    ['remediation', '이번 시험 보완 방향'],
    ['wrongCare', 'AP수학 오답관리'],
    ['plan', '다음 수업 복습 계획'],
    ['teacherOpinion', '선생님 종합 의견'],
    ['parentMessage', '학부모님께 드리는 말씀'],
    ['kakaoSummary', '카톡 요약문']
];

function reportCenterCloneStudioValue(value) {
    try {
        return JSON.parse(JSON.stringify(value || null));
    } catch (e) {
        return null;
    }
}

function reportCenterStudioDefaultOptions() {
    return {
        includeScoreTrend: false,
        includeTrendGraph: false,
        includeDistributionGraph: false,
        includeWeaknessTrend: false,
        includeQuestionAnalysis: true,
        includeQuestionReview: true,
        includeQuestionReviewAnswer: false,
        includeRemediation: true,
        includeWrongCare: true,
        includeTeacherOpinion: true,
        includeParentMessage: true,
        includeSignature: true
    };
}

function reportCenterStudioResolveBlockText(block) {
    if (block?.isDirty) return String(block.userText ?? '');
    return String(block?.aiText || block?.autoText || '').trim();
}

function reportCenterStudioBlockIsDirty(studioState, blockKey) {
    return !!studioState?.blocks?.[blockKey]?.isDirty;
}

function reportCenterBuildStudioChartSources(data, trendData) {
    const trendRows = (trendData?.selectedSessions || []).map(row => ({
        id: row.id,
        label: row.title || row.date || '평가',
        date: row.date || '',
        score: row.score,
        classAvg: row.classAvg,
        overallAvg: row.overallAvg,
        visible: true
    }));
    const sameExamRows = reportCenterGetSameExamSessions(data?.session)
        .map((session, index) => ({
            id: session.id || `dist-${index}`,
            label: session.exam_title || `${index + 1}`,
            score: reportCenterOfficialExamScore(session),
            isStudent: String(session.id) === String(data?.session?.id),
            visible: true
        }))
        .filter(row => Number.isFinite(row.score));
    return { trendRows, distributionRows: sameExamRows };
}

function reportCenterBuildReportDraft(studentId, sessionId, context = {}) {
    const autoTexts = context.autoTexts || {};
    const aiAnalysis = context.aiAnalysis || null;
    const textOptions = { ...reportCenterDefaultTextOptions(), ...(context.textOptions || {}) };
    const chartSources = reportCenterBuildStudioChartSources(context.data, context.trendData);
    const aiTexts = {
        summary: aiAnalysis?.finalExamComment || aiAnalysis?.summary || '',
        trend: aiAnalysis?.trendSummary || '',
        weakness: Array.isArray(aiAnalysis?.recurringWeaknesses) && aiAnalysis.recurringWeaknesses.length
            ? aiAnalysis.recurringWeaknesses.join('\n')
            : (aiAnalysis?.wrongAnalysis || ''),
        plan: Array.isArray(aiAnalysis?.longitudinalPlan) && aiAnalysis.longitudinalPlan.length
            ? aiAnalysis.longitudinalPlan.join('\n')
            : (aiAnalysis?.nextPlan || ''),
        teacherOpinion: aiAnalysis?.trendDiagnosis || aiAnalysis?.diagnosis || '',
        parentMessage: aiAnalysis?.parentMessage || '',
        kakaoSummary: aiAnalysis?.kakaoSummary || ''
    };
    const blocks = {};
    AP_REPORT_STUDIO_BLOCKS.forEach(([key, label]) => {
        blocks[key] = {
            label,
            autoText: textOptions.humanize
                ? reportCenterHumanizeKoreanText(autoTexts[key], { ...textOptions, blockKey: key, source: 'auto' })
                : String(autoTexts[key] || ''),
            aiText: textOptions.humanize
                ? reportCenterHumanizeKoreanText(aiTexts[key], { ...textOptions, blockKey: key, source: 'ai' })
                : String(aiTexts[key] || ''),
            userText: '',
            isDirty: false
        };
    });
    return {
        studentId: String(studentId || ''),
        sessionId: String(sessionId || ''),
        mode: aiAnalysis ? 'premium' : 'basic',
        isEditMode: false,
        activeTab: 'text',
        snapshot: null,
        textOptions,
        humanizeWarnings: {},
        blocks,
        charts: {
            trendChart: {
                enabled: false,
                purpose: 'trend',
                type: 'line',
                title: '최근 평가 성적 추이',
                sourceData: reportCenterCloneStudioValue(chartSources.trendRows) || [],
                displayData: reportCenterCloneStudioValue(chartSources.trendRows) || [],
                options: {
                    showStudentScore: true,
                    showClassAverage: true,
                    showTotalAverage: false,
                    showDataLabels: true,
                    yMin: 0,
                    yMax: 100
                },
                isDirty: false
            },
            distributionChart: {
                enabled: false,
                purpose: 'distribution',
                type: 'histogram',
                title: '이번 시험 점수 분포',
                sourceData: reportCenterCloneStudioValue(chartSources.distributionRows) || [],
                displayData: reportCenterCloneStudioValue(chartSources.distributionRows) || [],
                options: {
                    binSize: 10,
                    showStudentMarker: true,
                    showDataLabels: true,
                    yMin: 0,
                    yMax: null
                },
                isDirty: false
            }
        },
        options: reportCenterStudioDefaultOptions()
    };
}

function reportCenterNormalizeStudioState(candidate, fallbackDraft) {
    const base = reportCenterCloneStudioValue(fallbackDraft) || {};
    const source = candidate && typeof candidate === 'object' ? candidate : {};
    const stateDraft = {
        ...base,
        ...source,
        blocks: { ...(base.blocks || {}) },
        charts: { ...(base.charts || {}) },
        textOptions: { ...reportCenterDefaultTextOptions(), ...(base.textOptions || {}), ...(source.textOptions || {}) },
        humanizeWarnings: { ...(base.humanizeWarnings || {}), ...(source.humanizeWarnings || {}) },
        options: { ...reportCenterStudioDefaultOptions(), ...(base.options || {}), ...(source.options || {}) }
    };
    Object.entries(source.blocks || {}).forEach(([key, block]) => {
        if (!stateDraft.blocks[key]) return;
        stateDraft.blocks[key] = { ...stateDraft.blocks[key], ...block };
    });
    Object.entries(source.charts || {}).forEach(([key, chart]) => {
        if (!stateDraft.charts[key]) return;
        stateDraft.charts[key] = {
            ...stateDraft.charts[key],
            ...chart,
            options: { ...(stateDraft.charts[key].options || {}), ...(chart.options || {}) },
            sourceData: Array.isArray(chart.sourceData) ? chart.sourceData : stateDraft.charts[key].sourceData,
            displayData: Array.isArray(chart.displayData) ? chart.displayData : stateDraft.charts[key].displayData
        };
    });
    if (!['text', 'chart', 'layout'].includes(stateDraft.activeTab)) stateDraft.activeTab = 'text';
    return stateDraft;
}

function reportCenterGetActiveStudioState(studentId, sessionId, fallbackDraft = null) {
    const current = window.AP_REPORT_STUDIO_STATE;
    const same = current
        && String(current.studentId || '') === String(studentId || '')
        && String(current.sessionId || '') === String(sessionId || '');
    const normalized = reportCenterNormalizeStudioState(same ? current : null, fallbackDraft || {});
    window.AP_REPORT_STUDIO_STATE = normalized;
    return normalized;
}

function reportCenterGetMatchingStudioState(studentId, sessionId) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (
        studioState
        && String(studioState.studentId || '') === String(studentId || '')
        && String(studioState.sessionId || '') === String(sessionId || '')
    ) {
        return studioState;
    }
    return null;
}

function reportCenterMergeAiAnalysisIntoStudioState(studioState, aiAnalysis) {
    if (!studioState || !aiAnalysis) return studioState;
    const textOptions = { ...reportCenterDefaultTextOptions(), ...(studioState.textOptions || {}) };
    const aiTexts = {
        summary: aiAnalysis.finalExamComment || aiAnalysis.summary || '',
        trend: aiAnalysis.trendSummary || '',
        weakness: Array.isArray(aiAnalysis.recurringWeaknesses) && aiAnalysis.recurringWeaknesses.length
            ? aiAnalysis.recurringWeaknesses.join('\n')
            : (aiAnalysis.wrongAnalysis || ''),
        plan: Array.isArray(aiAnalysis.longitudinalPlan) && aiAnalysis.longitudinalPlan.length
            ? aiAnalysis.longitudinalPlan.join('\n')
            : (aiAnalysis.nextPlan || ''),
        teacherOpinion: aiAnalysis.trendDiagnosis || aiAnalysis.diagnosis || '',
        parentMessage: aiAnalysis.parentMessage || '',
        kakaoSummary: aiAnalysis.kakaoSummary || ''
    };
    Object.entries(aiTexts).forEach(([key, value]) => {
        const block = studioState.blocks?.[key];
        if (!block) return;
        block.aiText = textOptions.humanize
            ? reportCenterHumanizeKoreanText(value, { ...textOptions, blockKey: key, source: 'ai' })
            : String(value || '');
        if (!block.isDirty && !String(block.userText || '').trim()) block.userText = '';
    });
    studioState.mode = 'premium';
    return studioState;
}

function reportCenterApplyStudioBlocks(studioState, texts) {
    const blocks = studioState?.blocks || {};
    Object.keys(texts).forEach(key => {
        if (blocks[key]) texts[key] = reportCenterStudioResolveBlockText(blocks[key]);
    });
    return texts;
}

function reportCenterReportChartRows(chartState) {
    return (chartState?.displayData || []).filter(row => row && row.visible !== false);
}

function reportCenterBuildReportChartHtml(chartState) {
    if (!chartState?.enabled) return '';
    if (chartState.purpose === 'distribution') {
        return chartState.type === 'frequencyPolygon'
            ? reportCenterBuildFrequencyPolygonSvg(chartState)
            : reportCenterBuildHistogramSvg(chartState);
    }
    return chartState.type === 'bar'
        ? reportCenterBuildBarChartSvg(chartState)
        : reportCenterBuildLineChartSvg(chartState);
}

function reportCenterBuildLineChartSvg(chartState) {
    const rows = reportCenterReportChartRows(chartState).map(row => ({
        ...row,
        label: row.label || row.title || row.date || '',
        date: row.date || '',
        title: row.label,
        overallAvg: row.overallAvg,
        classAvg: row.classAvg
    }));
    const options = chartState.options || {};
    const pickSeriesKey = () => {
        const candidates = [
            options.showStudentScore !== false ? 'score' : '',
            options.showClassAverage !== false ? 'classAvg' : '',
            options.showTotalAverage ? 'overallAvg' : ''
        ].filter(Boolean);
        return candidates.find(key => rows.some(row => Number.isFinite(Number(row[key])))) || '';
    };
    const primaryKey = pickSeriesKey();
    if (!primaryKey) return '<div class="aprc-trend-empty">표시할 그래프 항목이 없습니다.</div>';
    const scores = rows.map(row => reportCenterOfficialExamScore({ score: row[primaryKey] })).filter(Number.isFinite);
    const firstScore = scores.length ? scores[0] : null;
    const latestScore = scores.length ? scores[scores.length - 1] : null;
    const scoreDelta = firstScore !== null && latestScore !== null ? latestScore - firstScore : null;
    const changes = scores.slice(1).map((score, index) => score - scores[index]);
    let direction = 'flat';
    if (changes.length) {
        const hasUp = changes.some(value => value > 0);
        const hasDown = changes.some(value => value < 0);
        direction = hasUp && hasDown ? 'mixed' : hasUp ? 'up' : hasDown ? 'down' : 'flat';
    }
    const trend = { firstScore, latestScore, scoreDelta, direction };
    return reportCenterBuildTrendSvg(trend, rows, options);
}

function reportCenterBuildBarChartSvg(chartState) {
    const rows = reportCenterReportChartRows(chartState);
    const series = [
        chartState.options?.showStudentScore !== false ? { key: 'score', label: '학생', color: '#2563eb' } : null,
        chartState.options?.showClassAverage !== false ? { key: 'classAvg', label: '반 평균', color: '#f59e0b' } : null,
        chartState.options?.showTotalAverage ? { key: 'overallAvg', label: '전체 평균', color: '#94a3b8' } : null
    ].filter(Boolean);
    if (!series.length) return '<div class="aprc-trend-empty">표시할 그래프 항목이 없습니다.</div>';
    const bars = [];
    rows.forEach((row, rowIndex) => {
        series.forEach((item, seriesIndex) => {
            const value = reportCenterOfficialExamScore({ score: row[item.key] });
            if (value === null) return;
            bars.push({ row, rowIndex, seriesIndex, seriesCount: series.length, value, ...item });
        });
    });
    if (!bars.length) return '<div class="aprc-trend-empty">표시할 그래프 데이터가 없습니다.</div>';
    const width = 680;
    const height = 220;
    const left = 42;
    const bottom = 42;
    const top = 24;
    const maxValue = Number.isFinite(Number(chartState.options?.yMax)) ? Number(chartState.options.yMax) : 100;
    const minValue = Number.isFinite(Number(chartState.options?.yMin)) ? Number(chartState.options.yMin) : 0;
    const range = Math.max(10, maxValue - minValue);
    const slot = (width - left - 24) / Math.max(1, rows.length);
    const barScaleY = value => top + ((maxValue - Number(value)) / range) * (height - top - bottom);
    return `
        <svg class="aprc-trend-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${reportCenterEscape(chartState.title || '성적 그래프')}">
            <line x1="${left}" y1="${height - bottom}" x2="${width - 20}" y2="${height - bottom}" stroke="#cbd5e1"/>
            ${bars.map(bar => {
                const groupWidth = slot * 0.68;
                const barWidth = Math.max(8, Math.min(20, groupWidth / Math.max(1, bar.seriesCount)));
                const groupLeft = left + bar.rowIndex * slot + (slot - groupWidth) / 2;
                const x = groupLeft + bar.seriesIndex * barWidth;
                const y = barScaleY(bar.value);
                const h = height - bottom - y;
                const valueLabel = chartState.options?.showDataLabels === false ? '' : `<text x="${(x + barWidth / 2).toFixed(1)}" y="${y - 8}" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="800">${reportCenterEscape(bar.value)}</text>`;
                return `<g><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${Math.max(2, h).toFixed(1)}" rx="4" fill="${bar.color}"/>${valueLabel}</g>`;
            }).join('')}
            ${rows.map((row, index) => {
                const x = left + index * slot + slot / 2;
                return `<text x="${x.toFixed(1)}" y="${height - 16}" text-anchor="middle" fill="#64748b" font-size="10">${reportCenterEscape(String(row.label || row.date || index + 1).slice(0, 10))}</text>`;
            }).join('')}
            <g transform="translate(${left},14)">${series.map((item, index) => `<rect x="${index * 78}" y="-8" width="10" height="10" rx="2" fill="${item.color}"/><text x="${index * 78 + 14}" y="1" fill="#64748b" font-size="10" font-weight="700">${reportCenterEscape(item.label)}</text>`).join('')}</g>
        </svg>`;
}

function reportCenterBuildDistributionBuckets(chartState) {
    const rows = reportCenterReportChartRows(chartState).filter(isValidReportScore);
    const binSize = Math.max(1, Number(chartState.options?.binSize || 10));
    const buckets = [];
    for (let start = 0; start < 100; start += binSize) {
        buckets.push({ label: `${start}-${Math.min(100, start + binSize - 1)}`, mid: start + binSize / 2, count: 0 });
    }
    rows.forEach(row => {
        const score = Math.max(0, Math.min(100, Number(row.score)));
        const index = Math.min(buckets.length - 1, Math.floor(score / binSize));
        buckets[index].count += 1;
    });
    return buckets;
}

function reportCenterBuildHistogramSvg(chartState) {
    const buckets = reportCenterBuildDistributionBuckets(chartState);
    const active = buckets.filter(bucket => bucket.count > 0);
    if (!active.length) return '<div class="aprc-trend-empty">표시할 분포 데이터가 없습니다.</div>';
    const width = 680;
    const height = 220;
    const left = 42;
    const bottom = 42;
    const top = 24;
    const maxCount = Math.max(1, ...buckets.map(bucket => bucket.count));
    const rawYMin = Number(chartState.options?.yMin);
    const rawYMax = Number(chartState.options?.yMax);
    const axisMin = Number.isFinite(rawYMin) ? rawYMin : 0;
    const axisMax = Number.isFinite(rawYMax) && rawYMax > axisMin ? rawYMax : maxCount;
    const axisRange = Math.max(1, axisMax - axisMin);
    const slot = (width - left - 24) / buckets.length;
    const histogramScaleY = count => top + ((axisMax - Math.max(axisMin, Math.min(axisMax, count))) / axisRange) * (height - top - bottom);
    return `
        <svg class="aprc-trend-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${reportCenterEscape(chartState.title || '점수 분포')}">
            <line x1="${left}" y1="${height - bottom}" x2="${width - 20}" y2="${height - bottom}" stroke="#cbd5e1"/>
            ${buckets.map((bucket, index) => {
                const x = left + index * slot + 2;
                const y = histogramScaleY(bucket.count);
                const h = height - bottom - y;
                const countLabel = chartState.options?.showDataLabels === false || !bucket.count ? '' : `<text x="${(x + slot / 2).toFixed(1)}" y="${y - 7}" text-anchor="middle" fill="#115e59" font-size="11" font-weight="800">${bucket.count}</text>`;
                return `<g><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(8, slot - 4).toFixed(1)}" height="${Math.max(1, h).toFixed(1)}" fill="#0f766e"/><text x="${(x + slot / 2).toFixed(1)}" y="${height - 16}" text-anchor="middle" fill="#64748b" font-size="9">${reportCenterEscape(bucket.label)}</text>${countLabel}</g>`;
            }).join('')}
        </svg>`;
}

function reportCenterBuildFrequencyPolygonSvg(chartState) {
    const buckets = reportCenterBuildDistributionBuckets(chartState);
    const active = buckets.filter(bucket => bucket.count > 0);
    if (!active.length) return '<div class="aprc-trend-empty">표시할 분포 데이터가 없습니다.</div>';
    const width = 680;
    const height = 220;
    const left = 42;
    const bottom = 42;
    const top = 24;
    const maxCount = Math.max(1, ...buckets.map(bucket => bucket.count));
    const rawYMin = Number(chartState.options?.yMin);
    const rawYMax = Number(chartState.options?.yMax);
    const axisMin = Number.isFinite(rawYMin) ? rawYMin : 0;
    const axisMax = Number.isFinite(rawYMax) && rawYMax > axisMin ? rawYMax : maxCount;
    const axisRange = Math.max(1, axisMax - axisMin);
    const plotWidth = width - left - 24;
    const polygonScaleX = index => left + (plotWidth * index) / Math.max(1, buckets.length - 1);
    const polygonScaleY = count => top + ((axisMax - Math.max(axisMin, Math.min(axisMax, count))) / axisRange) * (height - top - bottom);
    const points = buckets.map((bucket, index) => `${polygonScaleX(index).toFixed(1)},${polygonScaleY(bucket.count).toFixed(1)}`).join(' ');
    return `
        <svg class="aprc-trend-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${reportCenterEscape(chartState.title || '도수분포다각형')}">
            <line x1="${left}" y1="${height - bottom}" x2="${width - 20}" y2="${height - bottom}" stroke="#cbd5e1"/>
            <polyline points="${points}" fill="none" stroke="#7c3aed" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            ${buckets.map((bucket, index) => {
                const x = polygonScaleX(index);
                const y = polygonScaleY(bucket.count);
                const countLabel = chartState.options?.showDataLabels === false ? '' : `<text x="${x.toFixed(1)}" y="${y - 9}" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="800">${bucket.count}</text>`;
                return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#fff" stroke="#7c3aed" stroke-width="2"/>${countLabel}<text x="${x.toFixed(1)}" y="${height - 16}" text-anchor="middle" fill="#64748b" font-size="9">${reportCenterEscape(bucket.label)}</text></g>`;
            }).join('')}
        </svg>`;
}

function reportCenterBuildTrendSvg(trend, selectedSessions = [], chartOptions = {}) {
    const rows = (selectedSessions || []).filter(isValidReportScore);
    if (rows.length < 2) return '<div class="aprc-trend-empty">첫 평가 기록입니다.</div>';
    const width = 680;
    const height = 210;
    const left = 46;
    const right = 22;
    const top = 24;
    const bottom = 42;
    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;
    const includeStudent = chartOptions.showStudentScore !== false;
    const includeClass = chartOptions.showClassAverage !== false;
    const includeOverall = chartOptions.showTotalAverage !== false;
    const hasStudent = includeStudent && rows.some(row => Number.isFinite(row.score));
    const hasOverall = includeOverall && rows.some(row => Number.isFinite(row.overallAvg));
    const hasClass = includeClass && rows.some(row => Number.isFinite(row.classAvg));
    if (!hasStudent && !hasOverall && !hasClass) return '<div class="aprc-trend-empty">표시할 그래프 항목이 없습니다.</div>';
    const values = rows
        .flatMap(row => [
            includeStudent ? row.score : null,
            includeOverall ? row.overallAvg : null,
            includeClass ? row.classAvg : null
        ])
        .filter(Number.isFinite);
    const minValue = Number.isFinite(Number(chartOptions.yMin))
        ? Number(chartOptions.yMin)
        : Math.max(0, Math.floor((Math.min(...values, 100) - 10) / 10) * 10);
    const maxValue = Number.isFinite(Number(chartOptions.yMax))
        ? Number(chartOptions.yMax)
        : Math.min(100, Math.ceil((Math.max(...values, 0) + 10) / 10) * 10);
    const range = Math.max(10, maxValue - minValue);
    const trendScaleX = index => left + (rows.length === 1 ? plotWidth / 2 : (plotWidth * index) / (rows.length - 1));
    const trendScaleY = value => top + ((maxValue - Number(value)) / range) * plotHeight;
    const buildPoints = key => rows
        .map((row, index) => row[key] !== null && row[key] !== undefined && Number.isFinite(Number(row[key])) ? `${trendScaleX(index).toFixed(1)},${trendScaleY(row[key]).toFixed(1)}` : null);
    const buildSegments = (key, color, dash = '') => {
        const source = buildPoints(key);
        const segments = [];
        let current = [];
        source.forEach(point => {
            if (point) current.push(point);
            else if (current.length) {
                segments.push(current);
                current = [];
            }
        });
        if (current.length) segments.push(current);
        return segments.filter(segment => segment.length > 1).map(segment =>
            `<polyline points="${segment.join(' ')}" fill="none" stroke="${color}" stroke-width="2.2" ${dash ? `stroke-dasharray="${dash}"` : ''} stroke-linecap="round" stroke-linejoin="round"/>`
        ).join('');
    };
    const gridValues = [minValue, Math.round((minValue + maxValue) / 2), maxValue];
    const directionArrow = trend?.direction === 'up' ? '↗ 상승' : trend?.direction === 'down' ? '↘ 하강' : trend?.direction === 'mixed' ? '↕ 등락' : '→ 유지';
    const legendItems = [
        includeStudent ? '<line x1="0" y1="0" x2="20" y2="0" stroke="#2563eb" stroke-width="2.5"/><text x="25" y="3" fill="#64748b" font-size="9">학생</text>' : '',
        hasOverall ? '<line x1="74" y1="0" x2="94" y2="0" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/><text x="99" y="3" fill="#64748b" font-size="9">전체 평균</text>' : '',
        hasClass ? '<line x1="160" y1="0" x2="180" y2="0" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 4"/><text x="185" y="3" fill="#64748b" font-size="9">반 평균</text>' : ''
    ].join('');
    return `
        <svg class="aprc-trend-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="최근 평가 점수 추이">
            ${gridValues.map(value => `<g><line x1="${left}" y1="${trendScaleY(value)}" x2="${width - right}" y2="${trendScaleY(value)}" stroke="#e2e8f0" stroke-width="1"/><text x="${left - 8}" y="${trendScaleY(value) + 4}" text-anchor="end" fill="#64748b" font-size="12">${value}</text></g>`).join('')}
            ${hasOverall ? buildSegments('overallAvg', '#94a3b8', '7 5') : ''}
            ${hasClass ? buildSegments('classAvg', '#f59e0b', '3 4') : ''}
            ${includeStudent ? buildSegments('score', '#2563eb') : ''}
            ${includeStudent ? rows.map((row, index) => {
                const isLast = index === rows.length - 1;
                const label = chartOptions.showDataLabels === false ? '' : `<text x="${trendScaleX(index)}" y="${trendScaleY(row.score) - 10}" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">${reportCenterEscape(row.score)}</text>`;
                return `<g><circle cx="${trendScaleX(index)}" cy="${trendScaleY(row.score)}" r="${isLast ? 6 : 4}" fill="${isLast ? '#1d4ed8' : '#ffffff'}" stroke="#2563eb" stroke-width="2.5"/>${label}</g>`;
            }).join('') : ''}
            ${rows.map((row, index) => `<text x="${trendScaleX(index)}" y="${height - 16}" text-anchor="middle" fill="#64748b" font-size="11">${reportCenterEscape(String(row.label || row.date || `${index + 1}회`).slice(0, 10).replace('-', '.'))}</text>`).join('')}
            <text x="${width - right}" y="14" text-anchor="end" fill="${trend?.direction === 'down' ? '#dc2626' : trend?.direction === 'up' ? '#16a34a' : '#475569'}" font-size="12" font-weight="800">${directionArrow}</text>
            <g transform="translate(${left},${height - 2})">${legendItems}</g>
        </svg>`;
}

function reportCenterBuildWeaknessTrendTable(weaknessTrend = []) {
    const rows = weaknessTrend.slice(0, 6);
    if (!rows.length) return '';
    return `
        <table class="aprc-weakness-table">
            <thead><tr><th>단원</th><th>틀린 문항</th><th>나온 회차</th><th>최근 확인</th><th>상태</th></tr></thead>
            <tbody>${rows.map(row => `<tr><td>${reportCenterEscape(row.unit || row.unitKey)}</td><td>${row.wrongCount}회</td><td>${row.appearedInSessions}회</td><td>${reportCenterEscape(row.lastSeenDate || '-')}</td><td><span class="aprc-weakness-status ${row.resolved ? 'is-resolved' : 'is-active'}">${row.resolved ? '정리됨' : '다시 볼 부분'}</span></td></tr>`).join('')}</tbody>
        </table>`;
}

function reportCenterCreateStudioStateForPrintView(studentId, sessionId, teacherMemo = '') {
    const data = reportCenterGetExamReportData(studentId, sessionId);
    const aiAnalysis = reportCenterGetCachedAiAnalysis(sessionId);
    const trendData = reportCenterGetExamTrendData(studentId, { limit: 5 });
    const wrongRows = Array.isArray(data?.stats?.wrongRows) ? data.stats.wrongRows : [];
    const wrongCount = wrongRows.length;
    const qCount = Number(data?.session?.question_count || 0);
    const correctRate = reportCenterGradedCorrectRate(data?.session, qCount, wrongCount);
    const base = reportCenterBuildBaseReportDraft(studentId, sessionId, teacherMemo);
    const autoTexts = {
        summary: reportCenterBuildSingleExamSummaryText(data, wrongCount),
        trend: reportCenterBuildTrendSummaryText(trendData, aiAnalysis),
        weakness: reportCenterBuildWeaknessSummaryText(trendData, data, aiAnalysis),
        remediation: reportCenterBuildRemediationText(data, trendData, aiAnalysis),
        wrongCare: reportCenterBuildWrongCareText(data, trendData),
        plan: (aiAnalysis ? reportCenterBuildNextPlanItems(data, aiAnalysis) : reportCenterBuildEasyPlanItems(data, trendData)).join('\n'),
        teacherOpinion: reportCenterBuildInterpretiveDiagnosisLines(data, teacherMemo, aiAnalysis).slice(0, 2).join('\n\n'),
        parentMessage: base?.parentMessage || '',
        kakaoSummary: reportCenterBuildExamPreview(studentId, sessionId)
    };
    if (correctRate !== null && !autoTexts.summary) autoTexts.summary = `이번 시험 정답률은 ${correctRate}%입니다. 틀린 문항은 다음 수업에서 다시 점검하겠습니다.`;
    const draft = reportCenterBuildReportDraft(studentId, sessionId, { data, trendData, aiAnalysis, autoTexts });
    return reportCenterGetActiveStudioState(studentId, sessionId, draft);
}

function reportCenterImportExamReviewsToStudio(studentId, sessionId) {
    const data = reportCenterGetExamReportData(studentId, sessionId);
    const archiveFile = data?.session?.archive_file || '';
    if (!archiveFile) {
        toast('연결된 시험지가 없어 불러올 분석이 없습니다.', 'warn');
        return;
    }
    const teacherMemo = reportCenterSyncPrintMemoToCenter();
    const studioState = reportCenterCreateStudioStateForPrintView(studentId, sessionId, teacherMemo);
    const store = reportCenterGetExamReviews(archiveFile);
    studioState.examReviews = {
        archiveFile: reportCenterNormalizeExamAnalysisArchiveKey(archiveFile),
        meta: store.meta,
        byQuestion: Object.fromEntries(store.byQuestion.entries())
    };
    studioState.options = {
        ...reportCenterStudioDefaultOptions(),
        ...(studioState.options || {}),
        includeQuestionReview: true
    };
    window.AP_REPORT_STUDIO_STATE = studioState;
    reportCenterRerenderPrintShell(studentId, sessionId);
    toast(store.byQuestion.size ? '저장된 시험지 분석을 불러왔습니다.' : '저장된 문항 분석이 아직 없습니다.', store.byQuestion.size ? 'success' : 'info');
}

function reportCenterRenderStudioToolbar(studentId, sessionId, studioState) {
    const safeStudent = escapeReportJsString(studentId);
    const safeSession = escapeReportJsString(sessionId);
    if (!reportCenterAdvancedMode()) {
        return `
            <button class="btn" onclick="reportCenterClosePrintView()">돌아가기</button>
            <button class="btn report-print-action-print" onclick="reportCenterPrintCleanPdf('${safeStudent}', '${safeSession}')">인쇄하기</button>
        `;
    }
    if (studioState?.isEditMode) {
        return `
            <button class="btn btn-primary" onclick="reportCenterCompleteStudioEdit('${safeStudent}', '${safeSession}')">편집 완료</button>
            <button class="btn" onclick="reportCenterCancelStudioEdit('${safeStudent}', '${safeSession}')">취소</button>
            <button class="btn report-print-premium-btn" onclick="reportCenterApplyStudioAiText('${safeStudent}', '${safeSession}')">AI 문구 적용</button>
            <button class="btn" onclick="reportCenterApplyStudioBasicText('${safeStudent}', '${safeSession}')">기본 문구 적용</button>
            <button class="btn" onclick="reportCenterResetStudioChartData('${safeStudent}', '${safeSession}')">실제 데이터 복구</button>
            <button class="btn report-print-action-print" onclick="reportCenterPrintCleanPdf('${safeStudent}', '${safeSession}')">인쇄하기</button>
        `;
    }
    return `
        <button class="btn report-print-premium-btn" onclick="reportCenterRequestPrintViewAiAnalysis('${safeStudent}', '${safeSession}', this)">프리미엄 분석</button>
        <button class="btn btn-primary" onclick="reportCenterEnterStudioEdit('${safeStudent}', '${safeSession}')">편집</button>
        <button class="btn" onclick="reportCenterResetPrintViewAiAnalysis('${safeStudent}', '${safeSession}')">기본 리포트</button>
        <button class="btn" onclick="reportCenterClosePrintView()">돌아가기</button>
        <button class="btn report-print-action-print" onclick="reportCenterPrintCleanPdf('${safeStudent}', '${safeSession}')">인쇄하기</button>
    `;
}

function reportCenterRenderStudioPanel(studentId, sessionId, studioState) {
    if (!reportCenterAdvancedMode()) return '';
    if (!studioState?.isEditMode) return '';
    const safeStudent = escapeReportJsString(studentId);
    const safeSession = escapeReportJsString(sessionId);
    const activeTab = studioState.activeTab || 'text';
    const tabButton = (tab, label) => `<button type="button" class="${activeTab === tab ? 'is-active' : ''}" onclick="reportCenterSetStudioTab('${safeStudent}', '${safeSession}', '${tab}')">${label}</button>`;
    const body = activeTab === 'chart'
        ? reportCenterRenderStudioChartTab(studentId, sessionId, studioState)
        : activeTab === 'layout'
            ? reportCenterRenderStudioLayoutTab(studentId, sessionId, studioState)
            : reportCenterRenderStudioTextTab(studentId, sessionId, studioState);
    return `
        <aside class="report-studio-panel no-print">
            <div class="report-studio-tabs">
                ${tabButton('text', '문구')}
                ${tabButton('chart', '그래프')}
                ${tabButton('layout', '표/구성')}
            </div>
            <div class="report-studio-body">${body}</div>
        </aside>
    `;
}

function reportCenterRenderStudioTextTab(studentId, sessionId, studioState) {
    const safeStudent = escapeReportJsString(studentId);
    const safeSession = escapeReportJsString(sessionId);
    const textOptions = { ...reportCenterDefaultTextOptions(), ...(studioState.textOptions || {}) };
    const toneOptions = [
        ['calm_parent', '차분한 학부모용'],
        ['warm_encourage', '따뜻한 격려형'],
        ['analytic', '정확한 분석형'],
        ['kakao_short', '짧은 카톡형']
    ];
    const lengthOptions = [
        ['standard', '표준형'],
        ['detailed', '상세형']
    ];
    const warnings = Object.values(studioState.humanizeWarnings || {}).flat().filter(Boolean);
    const controls = `
        <div class="report-studio-humanize-tools">
            <label class="report-studio-field compact">
                <span>문구 스타일</span>
                <select onchange="reportCenterHandleStudioTextOptionChange('${safeStudent}', '${safeSession}', 'tone', this.value)">
                    ${toneOptions.map(([value, label]) => `<option value="${value}" ${textOptions.tone === value ? 'selected' : ''}>${label}</option>`).join('')}
                </select>
            </label>
            <label class="report-studio-field compact">
                <span>문구 길이</span>
                <select onchange="reportCenterHandleStudioTextOptionChange('${safeStudent}', '${safeSession}', 'length', this.value)">
                    ${lengthOptions.map(([value, label]) => `<option value="${value}" ${textOptions.length === value ? 'selected' : ''}>${label}</option>`).join('')}
                </select>
            </label>
            <div class="report-studio-humanize-actions">
                <button type="button" onclick="reportCenterApplyStudioBasicText('${safeStudent}', '${safeSession}')">기본 문구 다시 적용</button>
                <button type="button" onclick="reportCenterHumanizeStudioBlocks('${safeStudent}', '${safeSession}')">문구 자연스럽게 다듬기</button>
            </div>
            <p>문구 다듬기는 점수·문항번호·단원명은 바꾸지 않고, 표현만 자연스럽게 정리합니다.</p>
            ${warnings.length ? `<div class="report-studio-humanize-warning">${reportCenterEscape(Array.from(new Set(warnings)).slice(0, 3).join(' '))}</div>` : ''}
        </div>
    `;
    const fields = AP_REPORT_STUDIO_BLOCKS.map(([key, label]) => {
        const block = studioState.blocks?.[key] || { label, userText: '', aiText: '', autoText: '' };
        const value = reportCenterStudioResolveBlockText(block);
        return `
            <label class="report-studio-field">
                <span>${reportCenterEscape(block.label || label)}</span>
                <textarea oninput="reportCenterHandleStudioBlockInput('${safeStudent}', '${safeSession}', '${key}', this.value)">${reportCenterEscape(value)}</textarea>
            </label>
        `;
    }).join('');
    return `${controls}${fields}`;
}

function reportCenterRenderStudioLayoutTab(studentId, sessionId, studioState) {
    const safeStudent = escapeReportJsString(studentId);
    const safeSession = escapeReportJsString(sessionId);
    const options = { ...reportCenterStudioDefaultOptions(), ...(studioState.options || {}) };
    const textOptions = { ...reportCenterDefaultTextOptions(), ...(studioState.textOptions || {}) };
    const isDetailed = textOptions.length === 'detailed';
    // scope 'detailed'인 항목은 상세형에서만 실제로 출력된다(표준형은 1장 서술 중심).
    const rows = [
        ['includeScoreTrend', '성적 추이 분석 포함 (최근 5회 카드·지금 어디쯤 있나요)'],
        ['includeTrendGraph', '└ 성적 추이 그래프 포함', 'trendSub'],
        ['includeDistributionGraph', '점수 분포 그래프 포함'],
        ['includeWeaknessTrend', '계속 틀린 문제 표 포함'],
        ['includeQuestionAnalysis', '문항별 분석표 포함', 'detailed'],
        ['includeQuestionReview', '문항 리뷰 카드 포함', 'detailed'],
        ['includeQuestionReviewAnswer', '└ 문항 리뷰 정답 포함', 'detailed'],
        ['includeRemediation', '이번 시험 보완 방향 포함'],
        ['includeWrongCare', 'AP수학 오답관리 포함'],
        ['includeTeacherOpinion', '선생님 종합 의견 포함'],
        ['includeParentMessage', '학부모님께 드리는 말씀 포함'],
        ['includeSignature', '서명란 포함']
    ];
    const checks = rows.map(([key, label, scope]) => {
        const detailedOnly = scope === 'detailed';
        const trendSub = scope === 'trendSub';
        const disabled = (detailedOnly && !isDetailed) || (trendSub && !options.includeScoreTrend);
        const labelText = detailedOnly ? `${label} <em style="font-style:normal;color:#94a3b8;font-weight:700;">· 상세형 전용</em>` : label;
        return `
        <label class="report-studio-check"${disabled ? ' style="opacity:0.55;"' : ''}>
            <input type="checkbox" ${options[key] ? 'checked' : ''}${disabled ? ' disabled' : ''} onchange="reportCenterHandleStudioOptionChange('${safeStudent}', '${safeSession}', '${key}', this.checked)">
            <span>${labelText}</span>
        </label>
    `;
    }).join('');
    const note = isDetailed
        ? ''
        : `<p style="margin:8px 2px 0;font-size:12px;color:#64748b;font-weight:650;line-height:1.5;">문항별 분석표와 문제별 코멘트는 ‘문구 길이 → 상세형’에서만 출력됩니다. 표준형은 한 장 서술형으로 정리됩니다.</p>`;
    const importButton = `
        <div style="margin-top:12px; padding-top:12px; border-top:1px solid #e5e7eb;">
            <button type="button" class="btn" style="width:100%; min-height:38px; font-size:12px; font-weight:800;" onclick="reportCenterImportExamReviewsToStudio('${safeStudent}', '${safeSession}')">이 시험지 분석 불러오기</button>
        </div>
    `;
    return `${checks}${note}${importButton}`;
}

function reportCenterRenderStudioChartTab(studentId, sessionId, studioState) {
    return [
        reportCenterRenderStudioChartEditor(studentId, sessionId, 'trendChart', studioState.charts?.trendChart || {}),
        reportCenterRenderStudioChartEditor(studentId, sessionId, 'distributionChart', studioState.charts?.distributionChart || {})
    ].join('');
}

function reportCenterRenderStudioChartEditor(studentId, sessionId, chartKey, chartState) {
    const safeStudent = escapeReportJsString(studentId);
    const safeSession = escapeReportJsString(sessionId);
    const isDistribution = chartState.purpose === 'distribution';
    const typeOptions = isDistribution
        ? [['histogram', '히스토그램'], ['frequencyPolygon', '도수분포다각형']]
        : [['line', '꺾은선 그래프'], ['bar', '막대그래프']];
    const rows = (chartState.displayData || []).map((row, index) => `
        <tr>
            <td><input type="checkbox" ${row.visible !== false ? 'checked' : ''} onchange="reportCenterHandleStudioChartRowChange('${safeStudent}', '${safeSession}', '${chartKey}', ${index}, 'visible', this.checked)"></td>
            <td><input value="${reportCenterAttr(row.label || row.title || row.date || '')}" oninput="reportCenterHandleStudioChartRowChange('${safeStudent}', '${safeSession}', '${chartKey}', ${index}, 'label', this.value)"></td>
            <td><input type="number" value="${reportCenterAttr(row.score ?? '')}" oninput="reportCenterHandleStudioChartRowChange('${safeStudent}', '${safeSession}', '${chartKey}', ${index}, 'score', this.value)"></td>
            ${isDistribution ? '' : `<td><input type="number" value="${reportCenterAttr(row.classAvg ?? '')}" oninput="reportCenterHandleStudioChartRowChange('${safeStudent}', '${safeSession}', '${chartKey}', ${index}, 'classAvg', this.value)"></td><td><input type="number" value="${reportCenterAttr(row.overallAvg ?? '')}" oninput="reportCenterHandleStudioChartRowChange('${safeStudent}', '${safeSession}', '${chartKey}', ${index}, 'overallAvg', this.value)"></td>`}
            <td><button type="button" onclick="reportCenterResetStudioChartRow('${safeStudent}', '${safeSession}', '${chartKey}', ${index})">복구</button></td>
        </tr>
    `).join('');
    return `
        <section class="report-studio-chart-box">
            <h3>${isDistribution ? '이번 시험 점수 분포' : '최근 성적 추이'}</h3>
            <label class="report-studio-field compact">
                <span>그래프 종류</span>
                <select onchange="reportCenterHandleStudioChartField('${safeStudent}', '${safeSession}', '${chartKey}', 'type', this.value)">
                    ${typeOptions.map(([value, label]) => `<option value="${value}" ${chartState.type === value ? 'selected' : ''}>${label}</option>`).join('')}
                </select>
            </label>
            <div class="report-studio-chart-options">
                ${isDistribution ? `
                    <label>구간 <input type="number" min="1" max="50" value="${reportCenterAttr(chartState.options?.binSize ?? 10)}" oninput="reportCenterHandleStudioChartOption('${safeStudent}', '${safeSession}', '${chartKey}', 'binSize', this.value)"></label>
                ` : `
                    <label><input type="checkbox" ${chartState.options?.showStudentScore !== false ? 'checked' : ''} onchange="reportCenterHandleStudioChartOption('${safeStudent}', '${safeSession}', '${chartKey}', 'showStudentScore', this.checked)"> 학생</label>
                    <label><input type="checkbox" ${chartState.options?.showClassAverage !== false ? 'checked' : ''} onchange="reportCenterHandleStudioChartOption('${safeStudent}', '${safeSession}', '${chartKey}', 'showClassAverage', this.checked)"> 반 평균</label>
                    <label><input type="checkbox" ${chartState.options?.showTotalAverage ? 'checked' : ''} onchange="reportCenterHandleStudioChartOption('${safeStudent}', '${safeSession}', '${chartKey}', 'showTotalAverage', this.checked)"> 전체 평균</label>
                `}
                <label><input type="checkbox" ${chartState.options?.showDataLabels !== false ? 'checked' : ''} onchange="reportCenterHandleStudioChartOption('${safeStudent}', '${safeSession}', '${chartKey}', 'showDataLabels', this.checked)"> 점수 라벨 표시</label>
                <label>Y축 최소값 <input type="number" value="${reportCenterAttr(chartState.options?.yMin ?? '')}" oninput="reportCenterHandleStudioChartOption('${safeStudent}', '${safeSession}', '${chartKey}', 'yMin', this.value)"></label>
                <label>Y축 최대값 <input type="number" value="${reportCenterAttr(chartState.options?.yMax ?? '')}" oninput="reportCenterHandleStudioChartOption('${safeStudent}', '${safeSession}', '${chartKey}', 'yMax', this.value)"></label>
            </div>
            <div class="report-studio-table-wrap">
                <table class="report-studio-data-table">
                    <thead><tr><th>표시</th><th>라벨</th><th>점수</th>${isDistribution ? '' : '<th>반 평균</th><th>전체 평균</th>'}<th>복구</th></tr></thead>
                    <tbody>${rows || '<tr><td colspan="6">표시할 데이터가 없습니다.</td></tr>'}</tbody>
                </table>
            </div>
        </section>
    `;
}

function reportCenterRerenderPrintShell(studentId, sessionId) {
    const root = document.getElementById('app-root') || document.body;
    const view = document.getElementById('report-print-view');
    const toolbar = view?.querySelector('.report-print-toolbar');
    const shell = view?.querySelector('.report-studio-shell');
    const panelSlot = view?.querySelector('.report-studio-panel-slot');
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (toolbar) toolbar.innerHTML = reportCenterRenderStudioToolbar(studentId, sessionId, studioState);
    if (shell) shell.classList.toggle('is-editing', !!studioState?.isEditMode);
    if (panelSlot) panelSlot.innerHTML = reportCenterRenderStudioPanel(studentId, sessionId, studioState);
    reportCenterRefreshPrintViewReport(studentId, sessionId);
    if (!view && root) reportCenterOpenPrintView(studentId, sessionId);
}

function reportCenterEnterStudioEdit(studentId, sessionId) {
    const teacherMemo = reportCenterSyncPrintMemoToCenter();
    const studioState = reportCenterCreateStudioStateForPrintView(studentId, sessionId, teacherMemo);
    studioState.snapshot = reportCenterCloneStudioValue({ ...studioState, snapshot: null });
    studioState.isEditMode = true;
    studioState.activeTab = studioState.activeTab || 'text';
    window.AP_REPORT_STUDIO_STATE = studioState;
    reportCenterRerenderPrintShell(studentId, sessionId);
}

function reportCenterCompleteStudioEdit(studentId, sessionId) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (studioState) {
        studioState.isEditMode = false;
        studioState.snapshot = null;
    }
    reportCenterRerenderPrintShell(studentId, sessionId);
}

function reportCenterCancelStudioEdit(studentId, sessionId) {
    const current = window.AP_REPORT_STUDIO_STATE;
    window.AP_REPORT_STUDIO_STATE = current?.snapshot
        ? reportCenterCloneStudioValue(current.snapshot)
        : reportCenterCreateStudioStateForPrintView(studentId, sessionId, reportCenterGetExamReportTeacherMemo());
    if (window.AP_REPORT_STUDIO_STATE) {
        window.AP_REPORT_STUDIO_STATE.isEditMode = false;
        window.AP_REPORT_STUDIO_STATE.snapshot = null;
    }
    reportCenterRerenderPrintShell(studentId, sessionId);
}

function reportCenterSetStudioTab(studentId, sessionId, tab) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (studioState && ['text', 'chart', 'layout'].includes(tab)) studioState.activeTab = tab;
    reportCenterRerenderPrintShell(studentId, sessionId);
}

function reportCenterHandleStudioBlockInput(studentId, sessionId, blockKey, value) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    const block = studioState?.blocks?.[blockKey];
    if (!block) return;
    block.userText = String(value || '');
    block.isDirty = true;
    reportCenterRefreshPrintViewReport(studentId, sessionId);
}

function reportCenterHandleStudioOptionChange(studentId, sessionId, key, checked) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (!studioState) return;
    studioState.options = { ...reportCenterStudioDefaultOptions(), ...(studioState.options || {}), [key]: !!checked };
    reportCenterRefreshPrintViewReport(studentId, sessionId);
}

function reportCenterHandleStudioTextOptionChange(studentId, sessionId, key, value) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (!studioState) return;
    const current = { ...reportCenterDefaultTextOptions(), ...(studioState.textOptions || {}) };
    if (key === 'tone' && !['calm_parent', 'warm_encourage', 'analytic', 'kakao_short'].includes(value)) return;
    if (key === 'length' && !['standard', 'detailed'].includes(value)) return;
    studioState.textOptions = { ...current, [key]: value };
    reportCenterRerenderPrintShell(studentId, sessionId);
}

function reportCenterApplyHumanizedTextToBlock(blockKey, text, options = {}) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    const block = studioState?.blocks?.[blockKey];
    if (!block) return '';
    const textOptions = { ...reportCenterDefaultTextOptions(), ...(studioState.textOptions || {}), ...options, blockKey };
    const polished = reportCenterHumanizeKoreanText(text, textOptions);
    block.userText = polished;
    block.isDirty = true;
    studioState.humanizeWarnings = {
        ...(studioState.humanizeWarnings || {}),
        [blockKey]: reportCenterBuildHumanizeWarnings(polished, textOptions)
    };
    return polished;
}

function reportCenterApplyHumanizedTextToAllBlocks(options = {}) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (!studioState?.blocks) return { changed: 0, warnings: [] };
    studioState.snapshot = reportCenterCloneStudioValue({ ...studioState, snapshot: null });
    const textOptions = { ...reportCenterDefaultTextOptions(), ...(studioState.textOptions || {}), ...options };
    let changed = 0;
    const warnings = [];
    Object.entries(studioState.blocks).forEach(([blockKey, block]) => {
        const currentText = reportCenterStudioResolveBlockText(block);
        const polished = reportCenterHumanizeKoreanText(currentText, { ...textOptions, blockKey, includeDirty: true });
        block.userText = polished;
        block.isDirty = true;
        if (polished !== String(currentText || '').trim()) changed += 1;
        const blockWarnings = reportCenterBuildHumanizeWarnings(polished, { ...textOptions, blockKey });
        if (blockWarnings.length) warnings.push(...blockWarnings);
        studioState.humanizeWarnings = { ...(studioState.humanizeWarnings || {}), [blockKey]: blockWarnings };
    });
    return { changed, warnings };
}

function reportCenterHumanizeStudioBlocks(studentId, sessionId) {
    const result = reportCenterApplyHumanizedTextToAllBlocks({ includeDirty: true });
    reportCenterRerenderPrintShell(studentId, sessionId);
    if (typeof toast === 'function') {
        toast(
            result.changed ? '문구를 자연스럽게 다듬었습니다. 점수와 문항 정보는 변경하지 않았습니다.' : '크게 다듬을 표현이 없습니다.',
            result.changed ? 'success' : 'info'
        );
    }
}

function reportCenterApplyStudioAiText(studentId, sessionId) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (!studioState) return;
    Object.values(studioState.blocks || {}).forEach(block => {
        block.userText = String(block.aiText || '');
        block.isDirty = !!block.userText;
    });
    reportCenterRerenderPrintShell(studentId, sessionId);
}

function reportCenterApplyStudioBasicText(studentId, sessionId) {
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (!studioState) return;
    Object.values(studioState.blocks || {}).forEach(block => {
        block.userText = String(block.autoText || '');
        block.isDirty = !!block.userText;
    });
    reportCenterRerenderPrintShell(studentId, sessionId);
}

function reportCenterNumberOrNull(value) {
    if (value === '' || value === null || value === undefined) return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
}

function reportCenterHandleStudioChartField(studentId, sessionId, chartKey, key, value) {
    const chart = window.AP_REPORT_STUDIO_STATE?.charts?.[chartKey];
    if (!chart) return;
    chart[key] = value;
    chart.isDirty = true;
    reportCenterRefreshPrintViewReport(studentId, sessionId);
}

function reportCenterHandleStudioChartOption(studentId, sessionId, chartKey, key, value) {
    const chart = window.AP_REPORT_STUDIO_STATE?.charts?.[chartKey];
    if (!chart) return;
    chart.options = { ...(chart.options || {}), [key]: typeof value === 'boolean' ? value : reportCenterNumberOrNull(value) };
    chart.isDirty = true;
    reportCenterRefreshPrintViewReport(studentId, sessionId);
}

function reportCenterHandleStudioChartRowChange(studentId, sessionId, chartKey, index, key, value) {
    const chart = window.AP_REPORT_STUDIO_STATE?.charts?.[chartKey];
    const row = chart?.displayData?.[index];
    if (!row) return;
    row[key] = key === 'visible' ? !!value : ['score', 'classAvg', 'overallAvg'].includes(key) ? reportCenterNumberOrNull(value) : String(value || '');
    chart.isDirty = true;
    reportCenterRefreshPrintViewReport(studentId, sessionId);
}

function reportCenterResetStudioChartRow(studentId, sessionId, chartKey, index) {
    const chart = window.AP_REPORT_STUDIO_STATE?.charts?.[chartKey];
    if (!chart?.sourceData?.[index]) return;
    chart.displayData[index] = reportCenterCloneStudioValue(chart.sourceData[index]);
    chart.isDirty = JSON.stringify(chart.displayData) !== JSON.stringify(chart.sourceData);
    reportCenterRerenderPrintShell(studentId, sessionId);
}

function reportCenterResetStudioChartData(studentId, sessionId) {
    const charts = window.AP_REPORT_STUDIO_STATE?.charts || {};
    Object.values(charts).forEach(chart => {
        chart.displayData = reportCenterCloneStudioValue(chart.sourceData) || [];
        chart.isDirty = false;
    });
    reportCenterRerenderPrintShell(studentId, sessionId);
}

async function reportCenterPrintPremiumExamReport(studentId, sessionId = '') {
    const win = window.open('', '_blank');
    if (!win) {
        toast('팝업 차단을 해제한 뒤 다시 시도하세요.', 'warn');
        return;
    }

    reportCenterShowPrintLoading(win);

    const data = await reportCenterPrepareExamReportPrint(studentId, sessionId);
    if (!data.student || !data.session) {
        try {
            win.document.open();
            win.document.write(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>AP Math 평가 리포트</title></head><body style="font-family:sans-serif;padding:32px;">출력할 평가 기록이 없습니다.</body></html>`);
            win.document.close();
        } catch (e) {}
        toast('출력할 평가 기록이 없습니다.', 'warn');
        return;
    }
    sessionId = data.session.id;

    const teacherMemo = reportCenterGetExamReportTeacherMemo();
    const html = reportCenterBuildPrintDocument(studentId, sessionId, teacherMemo);

    try {
        win.document.open();
        win.document.write(html);
        win.document.close();
        try { win.focus(); } catch (e) {}
        toast('PDF 출력 창을 열었습니다.', 'success');
    } catch (e) {
        console.error('[reportCenterPrintPremiumExamReport] failed:', e);
        toast('PDF 출력 창을 여는 중 오류가 발생했습니다.', 'warn');
        try { win.close(); } catch (closeErr) {}
    }
}

async function reportCenterOpenPrintView(studentId, sessionId = '', event = null) {
    if (event && typeof event.preventDefault === 'function') event.preventDefault();
    if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
    const requestId = (window.AP_REPORT_PRINT_VIEW_REQUEST || 0) + 1;
    window.AP_REPORT_PRINT_VIEW_REQUEST = requestId;
    const data = await reportCenterPrepareExamReportPrint(studentId, sessionId);
    if (window.AP_REPORT_PRINT_VIEW_REQUEST !== requestId) return;
    if (!data.student || !data.session) {
        toast('출력할 평가 기록이 없습니다.', 'warn');
        return;
    }
    sessionId = data.session.id;

    const teacherMemo = reportCenterGetExamReportTeacherMemo();
    reportCenterEnsurePremiumReportStyle();
    const studioState = reportCenterCreateStudioStateForPrintView(studentId, sessionId, teacherMemo);
    const reportHtml = reportCenterBuildCleanPdfDocument(studentId, sessionId, {
        teacherMemo,
        aiAnalysis: reportCenterGetCachedAiAnalysis(sessionId),
        studioState
    });

    const root = document.getElementById('app-root') || document.body;
    [
        '#report-center-wide-overlay',
        '.report-center-wide-overlay',
        '.wide-overlay'
    ].forEach(selector => {
        document.querySelectorAll(selector).forEach(el => el.remove());
    });

    [
        '#modal-overlay',
        '.modal-overlay',
        '#student-profile-modal',
        '.student-profile-modal',
        '.profile-modal',
        '.modal'
    ].forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('hidden');
            el.classList.remove('show');
            el.style.display = 'none';
            el.setAttribute('aria-hidden', 'true');
        });
    });

    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';

    window.AP_REPORT_PRINT_RETURN = {
        studentId,
        sessionId,
        scrollY: window.scrollY || 0
    };

    root.innerHTML = `
        <div id="report-print-view" class="report-print-view">
            <div class="report-print-toolbar no-print">
                ${reportCenterRenderStudioToolbar(studentId, sessionId, studioState)}
            </div>
            <div class="report-studio-shell ${studioState.isEditMode ? 'is-editing' : ''}">
                <div class="report-print-stage">
                    ${reportHtml}
                </div>
                <div class="report-studio-panel-slot">
                    ${reportCenterRenderStudioPanel(studentId, sessionId, studioState)}
                </div>
            </div>
        </div>
    `;
    const printStage = root.querySelector('.report-print-stage');
    if (printStage) {
        printStage.innerHTML = `<div id="report-print-document-root">${reportHtml}</div>`;
    }
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    reportCenterInjectPrintViewStyle();
    reportCenterTypesetMath(document.getElementById('report-print-document-root'));
    window.scrollTo(0, 0);
}

function reportCenterSyncPrintMemoToCenter() {
    const printMemo = document.getElementById('report-print-teacher-memo');
    const memo = printMemo
        ? String(printMemo.value || '').trim()
        : reportCenterGetExamReportTeacherMemo();
    window.AP_REPORT_PENDING_TEACHER_MEMO = memo;
    const centerMemo = document.getElementById('report-center-exam-teacher-memo');
    if (centerMemo) centerMemo.value = memo;
    return memo;
}

function reportCenterRefreshPrintViewReport(studentId, sessionId = '') {
    const root = document.getElementById('report-print-document-root') || document.querySelector('.report-print-stage');
    if (!root) return;
    reportCenterEnsurePremiumReportStyle();
    reportCenterInjectPrintViewStyle();
    const teacherMemo = reportCenterSyncPrintMemoToCenter();
    root.innerHTML = reportCenterBuildCleanPdfDocument(studentId, sessionId, {
        teacherMemo,
        aiAnalysis: reportCenterGetCachedAiAnalysis(sessionId),
        studioState: reportCenterGetMatchingStudioState(studentId, sessionId)
    });
    reportCenterTypesetMath(root);
}

function reportCenterHandlePrintViewMemoInput(studentId, sessionId = '') {
    reportCenterSyncPrintMemoToCenter();
    clearTimeout(window.AP_REPORT_PRINT_MEMO_TIMER);
    window.AP_REPORT_PRINT_MEMO_TIMER = setTimeout(() => {
        reportCenterRefreshPrintViewReport(studentId, sessionId);
    }, 180);
}

async function reportCenterRequestPrintViewAiAnalysis(studentId, sessionId, buttonEl = null) {
    const data = reportCenterGetExamReportData(studentId, sessionId);
    if (!data.student || !data.session) {
        toast('정리할 평가 기록이 없습니다.', 'warn');
        return;
    }

    reportCenterSyncPrintMemoToCenter();
    const payload = reportCenterBuildExamAiPayload(studentId, sessionId);
    payload.teacherMemo = reportCenterGetExamReportTeacherMemo();
    payload.generatedFrom = 'AP_MATH_OS_REPORT_CENTER_PRINT_VIEW';

    if (typeof setButtonBusy === 'function' && buttonEl) setButtonBusy(buttonEl, true, '분석 중');
    else toast('리포트 문장을 정리하는 중입니다.', 'info');

    try {
        const r = await api.post('ai/report-analysis', payload);
        if (!r || r.success === false) {
            throw new Error(r?.message || r?.error || '프리미엄 분석 실패');
        }
        const source = String(r.source || '').toLowerCase();
        const isPremiumSource = source === 'ai' || source === 'gemini';
        if (!isPremiumSource) {
            reportCenterClearCachedAiAnalysis(sessionId);
            reportCenterRefreshPrintViewReport(studentId, sessionId);
            const warning = reportCenterTrimText(r.warning || r.message || r.error || '분석 결과가 기준에 맞지 않았습니다.', 140);
            console.warn('[reportCenterRequestPrintViewAiAnalysis] fallback ignored:', r);
            toast(`분석 결과가 기준에 맞지 않아 기본 리포트를 유지합니다. ${warning}`, 'warn');
            return;
        }
        const analysis = reportCenterNormalizeAiAnalysis(r.analysis || r.data || r);
        analysis.source = 'ai';
        reportCenterSetCachedAiAnalysis(sessionId, analysis);
        if (window.AP_REPORT_STUDIO_STATE) {
            reportCenterMergeAiAnalysisIntoStudioState(window.AP_REPORT_STUDIO_STATE, analysis);
        }
        reportCenterRefreshPrintViewReport(studentId, sessionId);
        toast('리포트 문장이 정리되어 반영되었습니다.', 'success');
    } catch (e) {
        console.error('[reportCenterRequestPrintViewAiAnalysis] failed:', e);
        toast('프리미엄 분석에 실패했습니다. 기본 리포트를 유지합니다.', 'warn');
    } finally {
        if (typeof setButtonBusy === 'function' && buttonEl) setButtonBusy(buttonEl, false);
    }
}

function reportCenterResetPrintViewAiAnalysis(studentId, sessionId = '') {
    reportCenterSyncPrintMemoToCenter();
    reportCenterClearCachedAiAnalysis(sessionId);
    const studioState = window.AP_REPORT_STUDIO_STATE;
    if (studioState?.blocks) {
        Object.values(studioState.blocks).forEach(block => {
            block.aiText = '';
            if (!block.isDirty) block.userText = '';
        });
        studioState.mode = 'basic';
    }
    reportCenterRefreshPrintViewReport(studentId, sessionId);
    toast('기본 리포트 문구로 복귀했습니다.', 'success');
}

function reportCenterClosePrintView() {
    const ret = window.AP_REPORT_PRINT_RETURN || {};
    const memo = reportCenterSyncPrintMemoToCenter();

    if (typeof renderDashboard === 'function') {
        renderDashboard();
    } else if (typeof renderApp === 'function') {
        renderApp();
    } else {
        location.reload();
        return;
    }

    setTimeout(() => {
        if (ret.studentId) openReportCenterExam(ret.studentId, ret.sessionId || '');
        setTimeout(() => {
            const centerMemo = document.getElementById('report-center-exam-teacher-memo');
            if (centerMemo) {
                centerMemo.value = memo;
                reportCenterRefreshPremiumExamPreview(ret.studentId, ret.sessionId || '');
            }
            if (Number.isFinite(Number(ret.scrollY))) window.scrollTo(0, Number(ret.scrollY));
        }, 160);
    }, 100);
}

function reportCenterInjectPrintViewStyle() {
    let style = document.getElementById('report-print-view-style');
    if (!style) {
        style = document.createElement('style');
        style.id = 'report-print-view-style';
        document.head.appendChild(style);
    }

    style.textContent = `
        /* 출력 모드: 화면에서도 앱 셸(헤더/탭/앱루트)을 숨기고 포털만 노출 */
        body.aprc-school-print-mode > *:not(#report-print-portal) {
            display:none !important;
        }

        body.aprc-school-print-mode {
            background:#f1f5f9;
        }

        #report-print-portal {
            position:relative;
            z-index:4000;
        }

        .report-print-view {
            position:relative;
            z-index:3000;
            min-height:100vh;
            background:#f1f5f9;
            padding:18px;
            box-sizing:border-box;
        }

        /* 학교시험 상세 출력: 상담/상세 카드 스타일 (인쇄용 — 흑백 안전) */
        .report-print-view .aprc-counsel-report {
            display:block;
            padding:0;
            border:0;
            background:transparent;
        }
        .report-print-view .aprc-counsel-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; margin:0 0 14px; padding-bottom:10px; border-bottom:1.5px solid #0f172a; }
        .report-print-view .aprc-counsel-head h3 { margin:4px 0 0; font-size:17px; font-weight:900; color:#0f172a; line-height:1.35; }
        .report-print-view .aprc-counsel-kicker { font-size:11px; font-weight:800; color:#64748b; }
        .report-print-view .aprc-counsel-head button { display:none; }
        .report-print-view .aprc-counsel-section {
            margin:0 0 12px;
            padding:5mm;
            border:1px solid #dbe3ef;
            border-radius:8px;
            background:#fff;
            box-shadow:none;
            break-inside:avoid;
            page-break-inside:avoid;
        }
        .report-print-view .aprc-counsel-section p { margin:0; font-size:12.5px; font-weight:600; color:#111827; line-height:1.75; word-break:keep-all; }
        .report-print-view .aprc-counsel-title {
            margin:0 0 4mm;
            padding-bottom:2.5mm;
            border-bottom:1px solid #cbd5e1;
            font-size:14px;
            font-weight:900;
            color:#111827;
        }
        .report-print-view .aprc-counsel-section--parent {
            border-left:3px solid #111827;
            background:#f8fafc;
        }
        .aprc-detail-edit-actions {
            display:flex;
            justify-content:flex-end;
            margin:-6px 0 10px;
        }
        .aprc-detail-edit-panel {
            padding:14px;
            border:1px solid var(--border);
            border-radius:14px;
            background:var(--surface-2);
            margin-bottom:12px;
        }
        .aprc-wrong-option-grid {
            display:grid;
            gap:8px;
        }
        .aprc-wrong-option-row {
            display:flex;
            align-items:center;
            gap:10px;
            flex-wrap:wrap;
            padding:10px;
            border:1px solid var(--border);
            border-radius:10px;
            background:var(--surface);
            font-size:12px;
            font-weight:800;
            color:var(--secondary);
        }
        .aprc-wrong-option-title {
            min-width:130px;
            color:var(--text);
            font-weight:900;
        }

        .report-print-toolbar {
            position:sticky;
            top:0;
            z-index:20;
            display:flex;
            flex-wrap:wrap;
            gap:8px;
            justify-content:space-between;
            align-items:center;
            max-width:190mm;
            margin:0 auto 14px;
            padding:10px;
            background:rgba(255,255,255,0.94);
            border:1px solid var(--border);
            border-radius:14px;
            backdrop-filter:blur(8px);
            -webkit-backdrop-filter:blur(8px);
        }

        .report-print-toolbar .btn {
            min-height:42px;
            font-size:13px;
            font-weight:700;
            border-radius:12px;
            flex:0 0 auto;
            min-width:104px;
        }

        .report-print-toolbar .report-print-action-print {
            margin-left:auto;
        }

        .report-print-toolbar .report-print-premium-btn {
            background:linear-gradient(135deg,#6d28d9,#2563eb);
            color:#fff;
            border-color:transparent;
            box-shadow:0 10px 22px rgba(37,99,235,.22);
        }

        .report-print-toolbar .report-print-premium-btn:hover {
            filter:brightness(1.03);
        }

        .report-print-control-panel {
            max-width:190mm;
            margin:0 auto 14px;
            padding:12px;
            background:#ffffff;
            border:1px solid var(--border);
            border-radius:14px;
            box-sizing:border-box;
        }

        .report-print-control-panel label {
            display:block;
            margin-bottom:7px;
            color:#334155;
            font-size:12px;
            font-weight:800;
        }

        .report-print-control-panel textarea {
            width:100%;
            min-height:76px;
            padding:12px;
            border:1px solid var(--border);
            border-radius:12px;
            background:var(--surface);
            color:var(--text);
            box-sizing:border-box;
            resize:vertical;
            font:inherit;
            font-size:13px;
            line-height:1.55;
        }

        .report-print-stage {
            width:100%;
            overflow-x:auto;
            -webkit-overflow-scrolling:touch;
            padding-bottom:24px;
        }

        .report-center-school-exam-print-view {
            background:#eef2f7;
            min-height:100vh;
        }

        .report-center-school-exam-print-view .report-print-toolbar {
            position:sticky;
            top:0;
            z-index:20;
        }

        .report-center-school-exam-print-view .report-print-stage {
            max-width:210mm;
            margin:0 auto;
            padding:16mm 0;
            overflow:visible;
        }

        .aprc-school-detail-document {
            width:186mm;
            margin:0 auto;
            background:#fff;
            color:#111827;
            padding:14mm;
            box-sizing:border-box;
        }

        .aprc-school-summary-page {
            min-height:250mm;
            display:flex;
            flex-direction:column;
            gap:8mm;
            justify-content:space-between;
            break-after:page;
            page-break-after:always;
        }

        .aprc-school-title-block {
            padding-bottom:6mm;
            border-bottom:2px solid #111827;
        }

        .aprc-school-title-block .aprc-school-detail-brand {
            font-size:11px;
            font-weight:900;
            letter-spacing:0.04em;
            text-transform:uppercase;
            color:#475569;
        }

        .aprc-school-title-block h1 {
            margin:2mm 0 1mm;
            font-size:25px;
            line-height:1.2;
            font-weight:900;
            color:#111827;
        }

        .aprc-school-title-block p {
            margin:0;
            font-size:13px;
            font-weight:800;
            color:#475569;
        }

        .aprc-school-card-grid {
            display:grid;
            grid-template-columns:1fr 1fr;
            grid-template-rows:minmax(54mm, auto) minmax(76mm, auto);
            gap:5mm;
            flex:1;
            align-content:start;
        }

        .aprc-school-card-grid > section {
            border:1px solid #dbe3ef;
            border-radius:8px;
            padding:5mm;
            background:#ffffff;
            break-inside:avoid;
            page-break-inside:avoid;
        }

        .aprc-school-card-grid h2 {
            margin:0 0 4mm;
            font-size:14px;
            font-weight:900;
            letter-spacing:-0.01em;
            color:#111827;
            padding-bottom:2mm;
            border-bottom:1px solid #cbd5e1;
        }

        .aprc-school-info-card dl {
            margin:0;
            display:grid;
            gap:3mm;
        }

        .aprc-school-info-card dl div {
            display:grid;
            grid-template-columns:22mm 1fr;
            gap:3mm;
        }

        .aprc-school-info-card dt {
            margin:0;
            color:#64748b;
            font-size:12px;
            font-weight:900;
        }

        .aprc-school-info-card dd {
            margin:0;
            color:#111827;
            font-size:13px;
            font-weight:900;
        }

        .aprc-school-score-number {
            margin-bottom:4mm;
            font-size:34px;
            line-height:1;
            font-weight:900;
            color:#111827;
        }

        .aprc-score-bar + .aprc-score-bar {
            margin-top:4mm;
        }

        .aprc-score-bar-top,
        .aprc-school-score-mini {
            display:flex;
            justify-content:space-between;
            gap:8px;
            font-size:12px;
            font-weight:900;
            color:#334155;
        }

        .aprc-score-track {
            position:relative;
            height:9px;
            margin-top:2mm;
            border-radius:99px;
            border:1px solid #cbd5e1;
            background:#eef2f7;
        }

        .aprc-score-fill {
            height:100%;
            border-radius:99px;
            background:#334155;
        }

        .aprc-score-marker {
            position:absolute;
            top:-4px;
            width:3px;
            height:17px;
            border-radius:2px;
            background:#111827;
            box-shadow:0 0 0 1.5px #ffffff;
        }

        .aprc-score-caption {
            margin-top:1mm;
            color:#64748b;
            font-size:10.5px;
            font-weight:800;
        }

        .aprc-school-score-mini {
            margin-top:4mm;
        }

        .aprc-school-diagnosis-card p,
        .aprc-school-plan-card p {
            margin:0;
            line-height:1.65;
            color:#1f2937;
            font-size:12.5px;
            font-weight:500;
        }

        .aprc-school-detail-head {
            position:relative;
            display:block;
            padding-bottom:6mm;
            margin-bottom:8mm;
            border-bottom:2px solid #111827;
            break-inside:avoid;
            page-break-inside:avoid;
        }

        .aprc-school-detail-head .aprc-school-detail-brand,
        .aprc-school-detail-head .aprc-brand {
            font-size:11px;
            line-height:1.2;
            font-weight:900;
            color:#475569;
            letter-spacing:0.04em;
            text-transform:uppercase;
        }

        .aprc-school-detail-head h1,
        .aprc-school-detail-head .aprc-title {
            margin:2mm 0 1.5mm;
            font-size:22px;
            line-height:1.25;
            font-weight:900;
            color:#111827;
        }

        .aprc-school-detail-head p,
        .aprc-school-detail-head .aprc-subtitle {
            margin:0;
            line-height:1.5;
            color:#475569;
            font-weight:700;
        }

        .aprc-school-detail-premium-badge {
            padding:2px 8px;
            border-radius:999px;
            background:rgba(26,92,255,0.1);
            color:var(--primary);
            font-size:11px;
            font-weight:900;
        }

        .aprc-parent-question-card {
            border:1px solid #dbe3ef;
            border-radius:8px;
            padding:5mm;
            background:#fff;
            break-inside:avoid;
            page-break-inside:avoid;
        }

        .aprc-parent-question-card.is-oversize {
            break-inside:auto;
            page-break-inside:auto;
        }

        .aprc-parent-question-card + .aprc-parent-question-card {
            margin-top:10px;
        }

        .aprc-parent-question-head {
            display:flex;
            justify-content:space-between;
            gap:12px;
            align-items:flex-start;
            padding-bottom:10px;
            border-bottom:1px solid #e5e7eb;
        }

        .aprc-parent-question-no {
            font-size:15px;
            font-weight:900;
            color:#111827;
        }

        .aprc-parent-question-meta {
            margin-top:4px;
            font-size:12px;
            font-weight:800;
            color:#64748b;
            line-height:1.5;
        }

        .aprc-parent-question-card section {
            margin-top:12px;
        }

        .aprc-parent-question-label {
            margin-bottom:5px;
            font-size:11px;
            font-weight:900;
            letter-spacing:0.02em;
            color:#475569;
            text-transform:uppercase;
        }

        .aprc-parent-question-card p {
            margin:0;
            line-height:1.65;
            font-size:13px;
            color:#111827;
        }

        .aprc-parent-question-content,
        .aprc-parent-question-choices,
        .aprc-parent-question-answer {
            margin:0;
            line-height:1.65;
            font-size:12.5px;
            color:#111827;
        }

        .aprc-parent-question-content table,
        .aprc-parent-question-card table {
            width:100%;
            border-collapse:collapse;
            margin:8px 0;
            font-size:12px;
        }

        .aprc-parent-question-content th,
        .aprc-parent-question-content td,
        .aprc-parent-question-card th,
        .aprc-parent-question-card td {
            border:1px solid #94a3b8;
            padding:5px 7px;
            vertical-align:middle;
        }

        .aprc-parent-question-content img,
        .aprc-parent-question-image img,
        .aprc-parent-question-card img {
            display:block;
            max-width:100%;
            max-height:40mm;
            height:auto;
            margin:8px auto;
            break-inside:avoid;
            page-break-inside:avoid;
            object-fit:contain;
        }

        .aprc-parent-question-choices {
            padding-left:18px;
        }

        .report-studio-shell {
            display:block;
            max-width:100%;
        }

        .report-studio-shell.is-editing {
            display:grid;
            grid-template-columns:minmax(0,1fr) minmax(320px,380px);
            gap:14px;
            align-items:start;
        }

        .report-studio-shell.is-editing .report-print-stage .aprc-pdf-document {
            margin:0 0 0 auto;
        }

        .report-studio-panel-slot {
            min-width:0;
        }

        .report-studio-panel {
            position:sticky;
            top:76px;
            max-height:calc(100vh - 92px);
            overflow:auto;
            padding:12px;
            border:1px solid #cbd5e1;
            border-radius:8px;
            background:#ffffff;
            box-shadow:0 16px 38px rgba(15,23,42,.14);
        }

        .report-studio-tabs {
            display:grid;
            grid-template-columns:repeat(3,minmax(0,1fr));
            gap:6px;
            margin-bottom:12px;
        }

        .report-studio-tabs button,
        .report-studio-data-table button {
            min-height:34px;
            border:1px solid #cbd5e1;
            border-radius:6px;
            background:#f8fafc;
            color:#334155;
            font-size:12px;
            font-weight:800;
            cursor:pointer;
        }

        .report-studio-tabs button.is-active {
            background:#0f766e;
            border-color:#0f766e;
            color:#ffffff;
        }

        .report-studio-field {
            display:block;
            margin-bottom:12px;
        }

        .report-studio-humanize-tools {
            margin-bottom:14px;
            padding:10px;
            border:1px solid #e2e8f0;
            border-radius:8px;
            background:#f8fafc;
        }

        .report-studio-humanize-actions {
            display:grid;
            grid-template-columns:1fr 1fr;
            gap:6px;
            margin:8px 0;
        }

        .report-studio-humanize-actions button {
            min-height:34px;
            border:1px solid #cbd5e1;
            border-radius:6px;
            background:#ffffff;
            color:#0f172a;
            font-size:12px;
            font-weight:800;
            cursor:pointer;
        }

        .report-studio-humanize-tools p,
        .report-studio-humanize-warning {
            margin:6px 0 0;
            color:#64748b;
            font-size:11px;
            font-weight:700;
            line-height:1.45;
        }

        .report-studio-humanize-warning {
            color:#b45309;
        }

        .report-studio-field.compact {
            margin-bottom:8px;
        }

        .report-studio-field > span {
            display:block;
            margin-bottom:6px;
            color:#0f172a;
            font-size:12px;
            font-weight:850;
        }

        .report-studio-field textarea,
        .report-studio-field select,
        .report-studio-data-table input,
        .report-studio-chart-options input {
            width:100%;
            border:1px solid #cbd5e1;
            border-radius:6px;
            background:#ffffff;
            color:#0f172a;
            box-sizing:border-box;
            font:inherit;
            font-size:12px;
        }

        .report-studio-field textarea {
            min-height:86px;
            padding:9px;
            resize:vertical;
            line-height:1.5;
        }

        .report-studio-field select {
            min-height:36px;
            padding:0 8px;
        }

        .report-studio-check {
            display:flex;
            align-items:center;
            gap:8px;
            min-height:38px;
            border-bottom:1px solid #e2e8f0;
            color:#334155;
            font-size:13px;
            font-weight:750;
        }

        .report-studio-check input {
            width:16px;
            height:16px;
        }

        .report-studio-chart-box {
            margin-bottom:14px;
            padding-bottom:14px;
            border-bottom:1px solid #e2e8f0;
        }

        .report-studio-chart-box h3 {
            margin:0 0 10px;
            color:#0f172a;
            font-size:14px;
            font-weight:900;
        }

        .report-studio-chart-options {
            display:grid;
            grid-template-columns:repeat(2,minmax(0,1fr));
            gap:7px;
            margin:8px 0 10px;
            color:#334155;
            font-size:12px;
            font-weight:750;
        }

        .report-studio-chart-options label {
            display:flex;
            align-items:center;
            gap:6px;
        }

        .report-studio-chart-options input[type="checkbox"] {
            width:15px;
            height:15px;
        }

        .report-studio-table-wrap {
            overflow:auto;
            border:1px solid #e2e8f0;
            border-radius:8px;
        }

        .report-studio-data-table {
            width:100%;
            min-width:520px;
            border-collapse:collapse;
            table-layout:fixed;
            font-size:11px;
        }

        .report-studio-data-table th,
        .report-studio-data-table td {
            padding:5px;
            border-bottom:1px solid #e2e8f0;
            text-align:left;
            vertical-align:middle;
        }

        .report-studio-data-table th {
            background:#f8fafc;
            color:#475569;
            font-weight:850;
        }

        .report-studio-data-table input {
            min-height:30px;
            padding:0 6px;
        }

        .report-print-stage .aprc-pdf-document {
            width:190mm;
            min-width:190mm;
            max-width:190mm;
            margin:0 auto;
            background:#fff;
            padding:8mm 9mm;
            box-sizing:border-box;
        }

        .report-center-batch-page {
            display:block;
            break-after:page;
            page-break-after:always;
            margin-bottom:18px;
        }

        .report-center-batch-page:last-child {
            break-after:auto;
            page-break-after:auto;
            margin-bottom:0;
        }

        .report-print-stage .aprc-pdf-header {
            display:grid;
            grid-template-columns:minmax(0,1fr) 40mm;
            align-items:start;
            column-gap:10mm;
            padding:10mm 0 8mm;
        }

        .report-print-stage .aprc-pdf-header > div:first-child {
            min-width:0;
            padding-right:0;
        }

        .report-print-stage .aprc-pdf-header .aprc-title {
            line-height:1.25;
        }

        .report-print-stage .aprc-pdf-header .aprc-subtitle {
            line-height:1.45;
        }

        .report-print-stage .aprc-pdf-header .aprc-signature-boxes {
            padding-top:0;
            min-width:40mm;
            width:40mm;
            grid-template-rows:6mm 20mm;
            justify-self:end;
        }

        .report-print-stage .aprc-pdf-header .aprc-signature-cells > div {
            height:20mm;
        }

        .report-print-stage .aprc-pdf-student-band {
            display:grid;
            grid-template-columns:minmax(0,1fr) minmax(38mm,72mm);
            align-items:center;
            column-gap:8mm;
            margin-top:8mm;
            padding-top:5mm;
        }

        .report-print-stage .aprc-pdf-student-band > div:first-child {
            min-width:0;
        }

        .report-print-stage .aprc-exam-meta {
            text-align:right;
            max-width:none;
            word-break:keep-all;
            overflow-wrap:break-word;
        }

        @media (max-width:840px) {
            .report-print-view { padding:10px; }
            .report-print-toolbar { margin-bottom:10px; }
            .report-studio-shell.is-editing { display:block; }
            .report-studio-panel { position:relative; top:auto; max-height:none; margin-top:12px; }
        }

        @media print {
            body.aprc-school-print-mode > *:not(#report-print-portal) {
                display:none !important;
            }

            .no-print,
            .report-print-toolbar,
            .app-header,
            .mobile-header,
            .topbar,
            #report-center-wide-overlay {
                display:none !important;
            }

            html,
            body {
                background:#fff !important;
                margin:0 !important;
                padding:0 !important;
                overflow:visible !important;
            }

            .report-print-view {
                padding:0 !important;
                background:#fff !important;
            }

            .report-print-stage {
                overflow:visible !important;
                background:#fff !important;
                padding:0 !important;
            }

            .report-center-school-exam-print-view,
            .report-center-school-exam-print-view .report-print-stage {
                background:#fff !important;
                padding:0 !important;
                margin:0 !important;
            }

            .report-print-stage .aprc-pdf-document {
                width:100% !important;
                max-width:186mm !important;
                margin:0 auto !important;
                padding:0 !important;
            }

            .aprc-school-detail-document {
                width:100% !important;
                max-width:186mm !important;
                padding:0 !important;
                margin:0 auto !important;
                print-color-adjust:exact;
                -webkit-print-color-adjust:exact;
            }

            .aprc-school-detail-head,
            .aprc-counsel-section,
            .aprc-qreview-card {
                break-inside:avoid !important;
                page-break-inside:avoid !important;
            }

            .aprc-school-summary-page {
                min-height:273mm !important;
                break-after:page !important;
                page-break-after:always !important;
            }

            .aprc-school-card-grid {
                grid-template-rows:minmax(54mm, auto) minmax(76mm, auto) !important;
                align-content:stretch !important;
            }

            .aprc-school-card-grid > section,
            .aprc-school-diagnosis-card,
            .aprc-school-plan-card,
            .aprc-counsel-section:not(:has(.aprc-qreview-list)) {
                break-inside:avoid !important;
                page-break-inside:avoid !important;
            }

            .aprc-counsel-section:has(.aprc-qreview-list),
            .aprc-qreview-list {
                break-inside:auto !important;
                page-break-inside:auto !important;
            }

            .aprc-parent-question-card {
                break-inside:avoid !important;
                page-break-inside:avoid !important;
            }

            .aprc-parent-question-card.is-oversize {
                break-inside:auto !important;
                page-break-inside:auto !important;
            }

            .aprc-parent-question-head,
            .aprc-parent-question-comment,
            .aprc-parent-question-label,
            .aprc-parent-question-answer,
            .aprc-parent-question-choices li {
                break-inside:avoid !important;
                page-break-inside:avoid !important;
            }

            .aprc-parent-question-original {
                break-inside:auto !important;
                page-break-inside:auto !important;
            }

            .aprc-parent-question-content,
            .aprc-parent-question-choices,
            .aprc-parent-question-answer,
            .aprc-parent-question-card p,
            .aprc-school-detail-document p,
            .aprc-school-detail-document li {
                overflow-wrap:anywhere !important;
                word-break:keep-all !important;
                orphans:3 !important;
                widows:3 !important;
            }

            .aprc-parent-question-content table,
            .aprc-parent-question-card table {
                width:100% !important;
                max-width:100% !important;
                table-layout:fixed !important;
                break-inside:auto !important;
                page-break-inside:auto !important;
            }

            .aprc-parent-question-content tr,
            .aprc-parent-question-card tr {
                break-inside:avoid !important;
                page-break-inside:avoid !important;
            }

            .aprc-parent-question-content img,
            .aprc-parent-question-image img,
            .aprc-parent-question-card img {
                max-width:100% !important;
                max-height:40mm !important;
                object-fit:contain !important;
                break-inside:avoid !important;
                page-break-inside:avoid !important;
            }

            .report-center-batch-page {
                margin-bottom:0 !important;
            }

            @page {
                size:A4;
                margin:12mm;
            }
        }
    `;
}

function reportCenterCopyExamKakaoSummary(studentId, sessionId = '') {
    const data = reportCenterGetExamReportData(studentId, sessionId);
    if (!data.student || !data.session) {
        toast('복사할 평가 기록이 없습니다.', 'warn');
        return;
    }
    const studioState = window.AP_REPORT_STUDIO_STATE;
    const matchingStudioState = studioState
        && String(studioState.studentId || '') === String(studentId || '')
        && String(studioState.sessionId || '') === String(sessionId || '')
        ? studioState
        : null;
    const kakaoBlock = matchingStudioState?.blocks?.kakaoSummary;
    let text;
    let usesStudioKakao = false;
    if (kakaoBlock?.isDirty) {
        text = String(kakaoBlock.userText ?? '');
        usesStudioKakao = true;
    } else {
        const studioKakao = reportCenterStudioResolveBlockText(kakaoBlock);
        if (studioKakao) {
            text = studioKakao;
            usesStudioKakao = true;
        }
    }
    const aiAnalysis = reportCenterGetAiAnalysisForReport(sessionId);
    if (text === undefined) text = aiAnalysis?.kakaoSummary || reportCenterBuildExamPreview(studentId, sessionId);
    if (!String(text || '').trim()) {
        toast('복사할 카톡 문구가 없습니다.', 'warn');
        return;
    }
    navigator.clipboard.writeText(text).then(() => {
        toast(usesStudioKakao || aiAnalysis?.kakaoSummary ? '정리된 카톡 요약문이 복사되었습니다.' : '카톡 요약문이 복사되었습니다.', 'success');
    }).catch(() => {
        toast('복사에 실패했습니다.', 'warn');
    });
}

function reportCenterRefreshPremiumExamPreview(studentId, sessionId = '') {
    const root = document.getElementById('report-center-premium-preview');
    if (!root) return;

    reportCenterEnsurePremiumReportStyle();

    root.innerHTML = reportCenterBuildPremiumExamReportHtml(studentId, sessionId, { teacherMemo: reportCenterGetExamReportTeacherMemo(), aiAnalysis: reportCenterGetCachedAiAnalysis(sessionId) });
}

function openReportCenterExam(studentId, selectedSessionId = '') {
    window.AP_REPORT_CENTER_RENDER_TOKEN = (window.AP_REPORT_CENTER_RENDER_TOKEN || 0) + 1;
    const renderToken = window.AP_REPORT_CENTER_RENDER_TOKEN;
    const student = (state.db.students || []).find(s => String(s.id) === String(studentId));
    if (!student) {
        toast('학생 정보를 찾을 수 없습니다.', 'warn');
        return;
    }

    const sessions = reportCenterGetLegacyExamReportSessions(studentId)
        .sort((a, b) => String(b.exam_date || '').localeCompare(String(a.exam_date || '')) || String(b.id || '').localeCompare(String(a.id || '')));

    const selected = selectedSessionId
        ? sessions.find(e => String(e.id) === String(selectedSessionId))
        : sessions[0];

    const data = selected ? reportCenterGetExamReportData(studentId, selected.id) : null;
    const stats = data?.stats || null;
    const wrongSummary = selected ? reportCenterBuildWrongSummary(selected) : [];
    const archiveStatusHtml = selected ? reportCenterBuildArchiveStatusHtml(selected) : '';
    const wrongRows = stats && stats.wrongRows.length
        ? stats.wrongRows.map(w => `
            <tr>
                <td style="padding:8px; border-bottom:1px solid var(--border); font-weight:700; white-space:nowrap;">${reportCenterEscape(w.questionNo)}번</td>
                <td style="padding:8px; border-bottom:1px solid var(--border);">${reportCenterEscape(w.unit || '-')}</td>
                <td style="padding:8px; border-bottom:1px solid var(--border); white-space:nowrap;">${Number.isFinite(w.correctRate) ? `${w.correctRate}%` : '-'}</td>
                <td style="padding:8px; border-bottom:1px solid var(--border); white-space:nowrap;">${Number.isFinite(w.classCorrectRate) ? `${w.classCorrectRate}%` : '-'}</td>
                <td style="padding:8px; border-bottom:1px solid var(--border);">${reportCenterEscape(w.meaning || '-')}</td>
            </tr>
        `).join('')
        : `<tr><td colspan="5" style="padding:14px; text-align:center; color:var(--secondary); font-weight:700;">오답 문항이 없거나 비교 자료가 없습니다.</td></tr>`;

    const selectedId = selected?.id || '';

    const body = sessions.length ? `
        <div style="display:flex; flex-direction:column; gap:14px;">
            <select class="btn" style="width:100%; min-height:46px; text-align:left; background:var(--surface); border:1px solid var(--border); font-weight:700;" onchange="event.stopPropagation(); openReportCenterExam('${escapeReportJsString(studentId)}', this.value)">
                ${sessions.map(e => `<option value="${reportCenterAttr(e.id)}" ${String(e.id) === String(selected?.id) ? 'selected' : ''}>${reportCenterEscape(e.exam_date || '-')} · ${reportCenterEscape(e.exam_title || '평가')} · ${reportCenterEscape(e.score)}점</option>`).join('')}
            </select>

            <div style="display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px;">
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">점수</div><div style="font-size:15px; font-weight:700; color:var(--primary); margin-top:2px;">${reportCenterEscape(selected?.score ?? '-')}점</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">전체 평균</div><div style="font-size:15px; font-weight:700; color:var(--text); margin-top:2px;">${stats?.overallAvg === null ? '-' : `${stats?.overallAvg}점`}</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">제출</div><div style="font-size:15px; font-weight:700; color:var(--text); margin-top:2px;">${stats?.totalSessions || 0}명</div></div>
                <div style="padding:11px; border-radius:12px; background:var(--surface); border:1px solid var(--border);"><div style="font-size:11px; font-weight:700; color:var(--secondary);">오답</div><div style="font-size:15px; font-weight:700; color:var(--error); margin-top:2px;">${wrongSummary.length}개</div></div>
            </div>

            <div style="padding:13px 14px; border:1px solid rgba(26,92,255,0.16); border-radius:14px; background:rgba(26,92,255,0.06); color:var(--primary); font-size:12px; font-weight:700; line-height:1.55;">
                출력용 리포트는 A4 자연 흐름형 PDF로 저장/인쇄합니다. 브라우저가 페이지를 나누되, 표와 주요 안내 문구가 중간에서 잘리지 않도록 구성됩니다.
            </div>

            ${archiveStatusHtml}

            <div style="border:1px solid var(--border); border-radius:14px; overflow:auto; background:var(--surface);">
                <table style="width:100%; min-width:620px; border-collapse:collapse; font-size:12px;">
                    <thead style="background:var(--surface-2); color:var(--secondary);">
                        <tr><th style="padding:8px; text-align:left;">오답</th><th style="padding:8px; text-align:left;">단원</th><th style="padding:8px; text-align:left;">전체 정답률</th><th style="padding:8px; text-align:left;">반 정답률</th><th style="padding:8px; text-align:left;">해석</th></tr>
                    </thead>
                    <tbody>${wrongRows}</tbody>
                </table>
            </div>

            <textarea id="report-center-exam-teacher-memo" class="btn" placeholder="선생님 추가 메모: 수업 태도, 시험 당시 특이사항, 학부모 안내사항" style="width:100%; min-height:74px; text-align:left; background:var(--surface); border:1px solid var(--border); padding:13px; font-size:13px; line-height:1.6; resize:vertical; font-family:inherit;" oninput="reportCenterRefreshPremiumExamPreview('${escapeReportJsString(studentId)}', '${escapeReportJsString(selectedId)}')"></textarea>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <button type="button" class="btn btn-primary" style="min-height:46px; font-size:13px; font-weight:700; border-radius:12px;" onclick="reportCenterOpenPrintView('${escapeReportJsString(studentId)}', '${escapeReportJsString(selectedId)}', event)">시험결과 리포트 보기</button>
                <button class="btn" style="min-height:46px; font-size:13px; font-weight:700; border-radius:12px; background:var(--surface); border:1px solid var(--border); color:var(--primary);" onclick="reportCenterCopyExamKakaoSummary('${escapeReportJsString(studentId)}', '${escapeReportJsString(selectedId)}')">카톡 요약 복사</button>
            </div>
        </div>
    ` : `
        <div style="padding:34px 16px; text-align:center; color:var(--secondary); font-size:13px; font-weight:700; background:var(--surface-2); border-radius:16px;">
            평가 기록이 없습니다.
        </div>
    `;

    reportCenterShowWideModal('리포트 센터', reportCenterBaseShell(studentId, 'exam', body));
    if (selected) {
        setTimeout(() => {
            if (window.AP_REPORT_CENTER_RENDER_TOKEN !== renderToken) return;
            reportCenterLoadArchiveQuestionDetails(studentId, selected.id, { silent: true }).then(() => {
                if (window.AP_REPORT_CENTER_RENDER_TOKEN !== renderToken) return;
                reportCenterRefreshPremiumExamPreview(studentId, selected.id);
            }).catch(() => {});
        }, 80);
    }
}


async function reportCenterRequestExamAiAnalysis(studentId, sessionId, buttonEl = null) {
    const data = reportCenterGetExamReportData(studentId, sessionId);
    if (!data.student || !data.session) {
        toast('정리할 평가 기록이 없습니다.', 'warn');
        return;
    }

    const payload = reportCenterBuildExamAiPayload(studentId, sessionId);
    payload.teacherMemo = reportCenterGetExamReportTeacherMemo();
    payload.generatedFrom = 'AP_MATH_OS_REPORT_CENTER_4D5';

    if (typeof setButtonBusy === 'function' && buttonEl) setButtonBusy(buttonEl, true, '분석 중');
    else toast('리포트 문장을 정리하는 중입니다.', 'info');

    try {
        const r = await api.post('ai/report-analysis', payload);
        if (!r || r.success === false) {
            throw new Error(r?.message || r?.error || '프리미엄 분석 실패');
        }
        const source = String(r.source || '').toLowerCase();
        const isPremiumSource = source === 'ai' || source === 'gemini';
        if (!isPremiumSource) {
            reportCenterClearCachedAiAnalysis(sessionId);
            reportCenterRefreshPremiumExamPreview(studentId, sessionId);
            const warning = reportCenterTrimText(r.warning || r.message || r.error || '분석 결과가 기준에 맞지 않았습니다.', 140);
            console.warn('[reportCenterRequestExamAiAnalysis] fallback ignored:', r);
            toast(`분석 결과가 기준에 맞지 않아 기본 리포트를 유지합니다. ${warning}`, 'warn');
            return;
        }
        const analysis = reportCenterNormalizeAiAnalysis(r.analysis || r.data || r);
        analysis.source = 'ai';
        reportCenterSetCachedAiAnalysis(sessionId, analysis);
        reportCenterRefreshPremiumExamPreview(studentId, sessionId);
        toast('리포트 문장이 정리되어 반영되었습니다.', 'success');
    } catch (e) {
        console.error('[reportCenterRequestExamAiAnalysis] failed:', e);
        toast('프리미엄 분석에 실패했습니다. 기본 리포트를 유지합니다.', 'warn');
    } finally {
        if (typeof setButtonBusy === 'function' && buttonEl) setButtonBusy(buttonEl, false);
    }
}

function reportCenterCopyExamAiPayload(studentId, sessionId) {
    const payload = reportCenterBuildExamAiPayload(studentId, sessionId);
    const memo = document.getElementById('report-center-exam-teacher-memo')?.value || '';
    payload.teacherMemo = memo;
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2)).then(() => {
        toast('분석 자료가 복사되었습니다.', 'success');
    }).catch(() => {
        toast('복사에 실패했습니다.', 'warn');
    });
}


// ─────────────────────────────────────────
// [학부모 리포트 카드 v1]
// ─────────────────────────────────────────

function reportCenterGetExamTrendData(studentId, options = {}) {
    const parsedLimit = Number(options?.limit);
    const limit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? Math.floor(parsedLimit) : 5;
    const sessions = reportCenterGetSortedStudentExamSessions(studentId);
    const recentSessions = sessions.filter(isValidReportScore).slice(0, limit);
    const selectedSessions = recentSessions.slice().reverse().map(session => {
        const stats = reportCenterBuildQuestionStats(session);
        const questionCount = Number(session.question_count || 0);
        const wrongCount = reportCenterGetWrongIds(session.id).length;
        return {
            id: session.id,
            date: session.exam_date || '',
            title: session.exam_title || '평가',
            score: reportCenterOfficialExamScore(session),
            questionCount,
            wrongCount,
            correctRate: reportCenterGradedCorrectRate(session, questionCount, wrongCount),
            overallAvg: stats.overallAvg !== null && stats.overallAvg !== undefined && Number.isFinite(Number(stats.overallAvg)) ? Number(stats.overallAvg) : null,
            classAvg: stats.classAvg !== null && stats.classAvg !== undefined && Number.isFinite(Number(stats.classAvg)) ? Number(stats.classAvg) : null
        };
    });
    const scores = selectedSessions.map(row => row.score).filter(Number.isFinite);
    const firstScore = scores.length ? scores[0] : null;
    const latestScore = scores.length ? scores[scores.length - 1] : null;
    const scoreDelta = firstScore !== null && latestScore !== null ? latestScore - firstScore : null;
    const changes = scores.slice(1).map((score, index) => score - scores[index]);
    let direction = 'flat';
    if (changes.length) {
        const hasUp = changes.some(value => value > 0);
        const hasDown = changes.some(value => value < 0);
        direction = hasUp && hasDown ? 'mixed' : hasUp ? 'up' : hasDown ? 'down' : 'flat';
    }

    const latestSessionId = selectedSessions[selectedSessions.length - 1]?.id;
    const latestWrongUnits = new Set();
    const weaknessMap = new Map();
    selectedSessions.forEach(row => {
        const seenInSession = new Set();
        const rawSession = recentSessions.find(session => String(session.id) === String(row.id)) || { id: row.id };
        reportCenterBuildWrongSummary(rawSession).forEach(item => {
            const unitKey = String(item.unitKey || item.unit || '').trim();
            if (!unitKey) return;
            const unit = String(item.unit || item.unitKey || '').trim();
            const mapItem = weaknessMap.get(unitKey) || {
                unitKey,
                unit,
                wrongCount: 0,
                appearedInSessions: 0,
                lastSeenDate: '',
                resolved: false
            };
            mapItem.wrongCount += 1;
            if (!seenInSession.has(unitKey)) {
                mapItem.appearedInSessions += 1;
                seenInSession.add(unitKey);
            }
            if (String(row.date || '') >= String(mapItem.lastSeenDate || '')) mapItem.lastSeenDate = row.date || '';
            weaknessMap.set(unitKey, mapItem);
            if (String(row.id) === String(latestSessionId)) latestWrongUnits.add(unitKey);
        });
    });
    const weaknessTrend = Array.from(weaknessMap.values())
        .map(item => ({ ...item, resolved: !latestWrongUnits.has(item.unitKey) }))
        .sort((a, b) => b.appearedInSessions - a.appearedInSessions || b.wrongCount - a.wrongCount || String(b.lastSeenDate).localeCompare(String(a.lastSeenDate)));

    const finalSession = selectedSessions[selectedSessions.length - 1] || null;
    const averageScore = scores.length ? Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length) : null;
    const recentAverage = scores.length
        ? Math.round(scores.slice(-Math.min(3, scores.length)).reduce((sum, value) => sum + value, 0) / Math.min(3, scores.length))
        : null;
    const trendComment = selectedSessions.length < 2
        ? (selectedSessions.length === 1 ? '첫 평가 기록입니다.' : '평가 추이를 계산할 기록이 없습니다.')
        : direction === 'up'
            ? `첫 평가보다 최근 평가가 ${Math.abs(scoreDelta)}점 상승했습니다.`
            : direction === 'down'
                ? `첫 평가보다 최근 평가가 ${Math.abs(scoreDelta)}점 하락했습니다.`
                : direction === 'mixed'
                    ? `최근 ${selectedSessions.length}회 점수가 오르내리는 혼합 흐름입니다.`
                    : `최근 ${selectedSessions.length}회 점수가 같은 수준을 유지하고 있습니다.`;
    let scorePosition = '동일 평가 비교 자료가 부족합니다.';
    if (finalSession && Number.isFinite(finalSession.score)) {
        if (Number.isFinite(finalSession.overallAvg)) {
            const diff = finalSession.score - finalSession.overallAvg;
            scorePosition = `최종 평가는 전체 평균보다 ${Math.abs(diff)}점 ${diff >= 0 ? '높습니다' : '낮습니다'}.`;
        } else if (Number.isFinite(finalSession.classAvg)) {
            const diff = finalSession.score - finalSession.classAvg;
            scorePosition = `최종 평가는 반 평균보다 ${Math.abs(diff)}점 ${diff >= 0 ? '높습니다' : '낮습니다'}.`;
        }
    }
    const activeWeaknesses = weaknessTrend.filter(item => !item.resolved).slice(0, 2);
    const nextPlan = activeWeaknesses.length
        ? [
            '여러 번 틀린 문제부터 다시 풀어보겠습니다.',
            '관련 개념을 짧게 다시 보고 비슷한 문제로 한 번 더 연습하겠습니다.',
            '푸는 순서를 한 번 더 정리하겠습니다.',
            '검산하는 습관을 같이 잡겠습니다.'
        ]
        : ['이번에 틀린 문제를 다시 풀어보겠습니다.', '비슷한 문제로 한 번 더 연습하겠습니다.', '검산하는 습관을 같이 잡겠습니다.'];

    return {
        selectedSessions,
        provisionalCount: sessions.filter(session => session.scoring_status === 'provisional').length,
        trend: {
            firstScore,
            latestScore,
            scoreDelta,
            direction,
            bestScore: scores.length ? Math.max(...scores) : null,
            worstScore: scores.length ? Math.min(...scores) : null,
            averageScore,
            recentAverage,
            hasMultipleSessions: selectedSessions.length >= 2
        },
        weaknessTrend,
        finalSession,
        finalEvaluation: { scorePosition, trendComment, nextPlan }
    };
}

