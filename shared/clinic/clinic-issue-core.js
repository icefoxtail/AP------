/**
 * 클리닉 출제 공용 계산 (APMS 출력 센터와 아카이브 출제 화면이 같이 쓴다)
 *
 * 오답 모으기 → 시험 묶기 → 출제 payload·대상 만들기까지의 순수 계산만 둔다.
 * DOM·전역 state·fetch를 직접 읽지 않고 모든 자료를 ctx 인자로 받는다. 출제 로직은 이 파일 한 벌이다.
 *
 * ctx = {
 *   db,                       // { classes, students, class_students, exam_sessions, wrong_answers, exam_blueprints,
 *                             //   class_exam_assignments, class_exam_assignment_exclusions,
 *                             //   assessment_result_items, class_exam_assignment_questions }
 *   gradeData,                // (선택) Map<classId, 학년 자료>  — APMS 학년 모드 전용
 *   getStudentsForClass,      // (선택) classId => 학생 배열 (APMS apmsGetStudentsForClass)
 *   getWrongAnswersForSession,// (선택) sessionId => 오답 행 배열
 *   now                       // (선택) () => Date
 * }
 */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) module.exports = factory();
    else root.ClinicIssueCore = factory();
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    const ASSIGNMENT_FROM_DATE = '2026-06-01';

    function dbOf(ctx) {
        return (ctx && ctx.db) || {};
    }

    function gradeDataOf(ctx, classId) {
        const map = ctx && ctx.gradeData;
        return map && typeof map.get === 'function' ? map.get(String(classId)) : undefined;
    }

    function nowOf(ctx) {
        return ctx && typeof ctx.now === 'function' ? ctx.now() : new Date();
    }

    function normalizeArchiveFile(file) {
        const raw = String(file || '').trim();
        if (!raw) return '';
        if (/^MIXED:/i.test(raw)) return raw;
        if (/^https?:\/\//i.test(raw)) return raw;
        let path = raw.replace(/^archive\//, '').replace(/^\.\//, '').replace(/^\//, '');
        if (!path.endsWith('.js')) path += '.js';
        if (!/^(exams|assets|data)\//.test(path)) path = `exams/${path}`;
        return path;
    }

    function makeExamKey(examDate, examTitle, archiveFile, questionCount) {
        return [
            String(examDate || ''),
            String(examTitle || ''),
            normalizeArchiveFile(archiveFile || ''),
            String(questionCount || 0)
        ].join('|');
    }

    function parseExamKey(key) {
        const parts = String(key || '').split('|');
        return {
            examDate: parts[0] || '',
            examTitle: parts[1] || '',
            archiveFile: parts[2] || '',
            questionCount: Number(parts[3] || 0)
        };
    }

    function getGradeWindow(ctx, classId) {
        const loaded = gradeDataOf(ctx, classId);
        if (loaded?.status === 'ready') return { from: loaded.from, to: loaded.to };
        const to = new Date(nowOf(ctx).getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
        const date = new Date(`${to}T00:00:00Z`);
        const day = date.getUTCDate();
        date.setUTCDate(1);
        date.setUTCMonth(date.getUTCMonth() - 1);
        const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
        date.setUTCDate(Math.min(day, lastDay));
        return { from: date.toISOString().slice(0, 10), to };
    }

    function gradeDataUnavailable(ctx, classId) {
        const status = gradeDataOf(ctx, classId)?.status;
        return status === 'loading' || status === 'error';
    }

    function isInGradeWindow(ctx, row, classId) {
        const { from, to } = getGradeWindow(ctx, classId);
        const date = String(row.exam_date || row.created_at || row.updated_at || '').slice(0, 10);
        return !!date && date >= from && date <= to;
    }

    function getClass(ctx, classId) {
        return (dbOf(ctx).classes || []).find(c => String(c.id) === String(classId)) || null;
    }

    function getActiveClasses(ctx) {
        return (dbOf(ctx).classes || [])
            .filter(cls => Number(cls.is_active ?? 1) !== 0)
            .sort((a, b) =>
                String(a.grade || '').localeCompare(String(b.grade || ''), 'ko') ||
                String(a.name || '').localeCompare(String(b.name || ''), 'ko')
            );
    }

    function getClassStudents(ctx, classId) {
        if (ctx && typeof ctx.getStudentsForClass === 'function') {
            return ctx.getStudentsForClass(classId)
                .filter(student => String(student.status || '재원') === '재원')
                .sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'ko'));
        }

        const db = dbOf(ctx);
        const ids = new Set((db.class_students || [])
            .filter(row => String(row.class_id) === String(classId))
            .map(row => String(row.student_id)));

        return (db.students || [])
            .filter(student => ids.has(String(student.id)) && String(student.status || '재원') === '재원')
            .sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'ko'));
    }

    function getClassGrade(ctx, classId) {
        return String(getClass(ctx, classId)?.grade || '').trim();
    }

    function getGradeClasses(ctx, classId) {
        if (gradeDataUnavailable(ctx, classId)) return [];
        const grade = getClassGrade(ctx, classId);
        if (!grade) return [];
        const classes = gradeDataOf(ctx, classId)?.classes || getActiveClasses(ctx);
        return classes.filter(cls => Number(cls.is_active ?? 1) !== 0 &&
            String(cls.grade || '').replace(/\s+/g, '') === grade.replace(/\s+/g, ''));
    }

    function getGradeStudents(ctx, classId) {
        const classes = getGradeClasses(ctx, classId);
        const byStudent = new Map();
        const loaded = gradeDataOf(ctx, classId);
        const loadedStudents = loaded?.status === 'ready'
            ? new Map(loaded.students.map(student => [String(student.id), student])) : null;

        classes.forEach(cls => {
            const students = loadedStudents
                ? loaded.class_students.filter(row => String(row.class_id) === String(cls.id))
                    .map(row => loadedStudents.get(String(row.student_id))).filter(Boolean)
                : getClassStudents(ctx, cls.id);
            students.forEach(student => {
                if (!['재원', 'active'].includes(String(student.status || '재원'))) return;
                const studentId = String(student.id || '');
                if (!studentId || byStudent.has(studentId)) return;
                byStudent.set(studentId, {
                    ...student,
                    classId: cls.id,
                    className: cls.name || '',
                    teacherName: cls.teacher_name || ''
                });
            });
        });

        return [...byStudent.values()]
            .sort((a, b) =>
                String(a.className || '').localeCompare(String(b.className || ''), 'ko') ||
                String(a.name || '').localeCompare(String(b.name || ''), 'ko')
            );
    }

    function getSessionArchiveFile(session) {
        return normalizeArchiveFile(session?.archive_file || '');
    }

    function isOnOrAfterFromDate(value) {
        const date = String(value || '').slice(0, 10);
        if (!date) return true;
        return date >= ASSIGNMENT_FROM_DATE;
    }

    function isAssignmentFullyExcluded(ctx, classId, assignment, gradeData = null) {
        const assignmentId = String(assignment?.id || '').trim();
        if (!assignmentId) return false;
        const activeIds = gradeData?.status === 'ready' ? new Set(gradeData.students.map(row => String(row.id))) : null;
        const studentIds = activeIds
            ? gradeData.class_students.filter(row => String(row.class_id) === String(classId) && activeIds.has(String(row.student_id))).map(row => String(row.student_id || '')).filter(Boolean)
            : getClassStudents(ctx, classId).map(student => String(student.id || '')).filter(Boolean);
        if (!studentIds.length) return false;
        const excludedIds = new Set((gradeData?.status === 'ready' ? gradeData.exclusions : (dbOf(ctx).class_exam_assignment_exclusions || []))
            .filter(row => String(row.assignment_id || '') === assignmentId)
            .map(row => String(row.student_id || ''))
            .filter(Boolean));
        return studentIds.every(studentId => excludedIds.has(studentId));
    }

    function getClassExamAssignments(ctx, classId) {
        const db = dbOf(ctx);
        return (db.class_exam_assignments || db.exam_assignments || [])
            .filter(row => String(row.class_id || '') === String(classId || ''))
            .filter(row => !isAssignmentFullyExcluded(ctx, classId, row))
            .filter(row => isOnOrAfterFromDate(row.exam_date || row.created_at || row.updated_at));
    }

    function getGradeExamAssignments(ctx, classId) {
        const classIds = new Set(getGradeClasses(ctx, classId).map(cls => String(cls.id)));
        const loaded = gradeDataOf(ctx, classId);
        const db = dbOf(ctx);
        return (loaded?.status === 'ready' ? loaded.assignments : (db.class_exam_assignments || db.exam_assignments || []))
            .filter(row => classIds.has(String(row.class_id || '')))
            .filter(row => !isAssignmentFullyExcluded(ctx, row.class_id || '', row, loaded))
            .filter(row => isInGradeWindow(ctx, row, classId));
    }

    function getMatchingExamGroup(grouped, examDate, examTitle, archiveFile, questionCount) {
        const normalizedArchive = normalizeArchiveFile(archiveFile || '');
        const exactKey = makeExamKey(examDate, examTitle, normalizedArchive, questionCount);
        if (grouped[exactKey]) return grouped[exactKey];

        if (normalizedArchive) {
            const qCount = Number(questionCount || 0);
            const archiveMatch = Object.values(grouped).find(group => {
                const groupCount = Number(group.questionCount || 0);
                const countsCompatible = !qCount || !groupCount || qCount === groupCount;
                return String(group.examDate || '') === String(examDate || '') &&
                    normalizeArchiveFile(group.archiveFile || '') === normalizedArchive &&
                    countsCompatible;
            });
            if (archiveMatch) return archiveMatch;
        }

        return Object.values(grouped).find(group =>
            String(group.examDate || '') === String(examDate || '') &&
            String(group.examTitle || '') === String(examTitle || '') &&
            normalizeArchiveFile(group.archiveFile || '') === normalizedArchive
        ) || null;
    }

    function ensureExamGroup(grouped, source, options = {}) {
        const archiveFile = normalizeArchiveFile(source.archiveFile || source.archive_file || '');
        const questionCount = Number(source.questionCount || source.question_count || 0);
        const examDate = source.examDate || source.exam_date || '';
        const examTitle = source.examTitle || source.exam_title || '시험명 없음';
        const matched = options.ignoreDate && archiveFile
            ? Object.values(grouped).find(group => group.archiveFile === archiveFile &&
                (!group.questionCount || !questionCount || group.questionCount === questionCount))
            : getMatchingExamGroup(grouped, examDate, examTitle, archiveFile, questionCount);
        if (matched) {
            if (options.ignoreDate && String(examDate) > String(matched.examDate)) matched.examDate = examDate;
            if (!matched.archiveFile && archiveFile) matched.archiveFile = archiveFile;
            if (!Number(matched.questionCount || 0) && questionCount) matched.questionCount = questionCount;
            if (source.assignment) {
                matched.assignment = matched.assignment || source.assignment;
                matched.assignments = matched.assignments || [];
                if (!matched.assignments.some(row => String(row.id || '') === String(source.assignment.id || ''))) {
                    matched.assignments.push(source.assignment);
                }
            }
            const sourceClassId = String(source.classId || source.assignment?.class_id || source.session?.class_id || '').trim();
            if (sourceClassId && !matched.sourceClassIds.includes(sourceClassId)) matched.sourceClassIds.push(sourceClassId);
            matched.printable = !!matched.archiveFile;
            return matched;
        }

        const key = makeExamKey(options.ignoreDate ? '' : examDate,
            options.ignoreDate && archiveFile ? '' : examTitle, archiveFile, questionCount);
        grouped[key] = {
            examKey: key,
            examTitle,
            examDate,
            archiveFile,
            questionCount,
            sessions: [],
            wrongCount: 0,
            printable: !!archiveFile,
            assignment: source.assignment || null,
            assignments: source.assignment ? [source.assignment] : [],
            sourceClassIds: [source.classId || source.assignment?.class_id || source.session?.class_id || ''].map(String).filter(Boolean)
        };
        return grouped[key];
    }

    function getClassExamGroups(ctx, classId, scope = 'class') {
        const isGradeScope = scope === 'grade';
        const studentIds = new Set((isGradeScope ? getGradeStudents(ctx, classId) : getClassStudents(ctx, classId)).map(student => String(student.id)));
        const grouped = {};

        (isGradeScope ? getGradeExamAssignments(ctx, classId) : getClassExamAssignments(ctx, classId)).forEach(assignment => {
            ensureExamGroup(grouped, {
                examTitle: assignment.exam_title || '',
                examDate: assignment.exam_date || '',
                archiveFile: assignment.archive_file || '',
                questionCount: Number(assignment.question_count || 0),
                assignment,
                classId: assignment.class_id || ''
            }, { ignoreDate: isGradeScope });
        });

        const loaded = gradeDataOf(ctx, classId);
        const sessions = isGradeScope && loaded?.status === 'ready' ? loaded.sessions : (dbOf(ctx).exam_sessions || []);
        sessions.forEach(session => {
            if (!studentIds.has(String(session.student_id))) return;
            if (isGradeScope ? !isInGradeWindow(ctx, session, classId)
                : !isOnOrAfterFromDate(session.exam_date || session.created_at || session.updated_at)) return;

            const archiveFile = getSessionArchiveFile(session);
            const questionCount = Number(session.question_count || 0);
            const group = ensureExamGroup(grouped, {
                examTitle: session.exam_title || '',
                examDate: session.exam_date || '',
                archiveFile,
                questionCount,
                session,
                classId: session.class_id || ''
            }, { ignoreDate: isGradeScope });

            group.sessions.push(session);
            group.wrongCount += getWrongIdsBySession(ctx, session.id, isGradeScope ? classId : null).length;
        });

        if (isGradeScope) Object.values(grouped).forEach(group => {
            group.sessions = dedupeLatestSessionByStudent(group.sessions);
            group.wrongCount = group.sessions.reduce((total, session) => total + getWrongIdsBySession(ctx, session.id, classId).length, 0);
        });

        return Object.values(grouped)
            .filter(group => group.printable || group.sessions.length > 0)
            .sort((a, b) => String(b.examDate || '').localeCompare(String(a.examDate || '')) || String(b.examTitle || '').localeCompare(String(a.examTitle || ''), 'ko'));
    }

    // Optional per-group assignment binding is for explicit result-to-clinic entry.
    // A present but empty binding fails closed; an absent key retains legacy grouping.
    function getSessionsForExamGroup(ctx, classId, examGroupKey, options = {}) {
        const bindings = options?.assignmentIdsByExamKey;
        const scoped = bindings && Object.prototype.hasOwnProperty.call(bindings, examGroupKey);
        const assignmentId = scoped ? String(bindings[examGroupKey] || '').trim() : '';
        const studentIds = new Set(getClassStudents(ctx, classId).map(student => String(student.id)));
        const group = parseExamKey(examGroupKey);

        const sessions = (dbOf(ctx).exam_sessions || []).filter(session => {
            const launch = options.sessionScope?.get(examGroupKey);
            if (launch && ((launch.sessions.size && !launch.sessions.has(String(session.id))) ||
                (launch.assignmentId && launch.assignmentId !== String(session.assignment_id || '')))) return false;
            if (scoped && (!assignmentId || String(session.assignment_id || '') !== assignmentId ||
                String(session.class_id || '') !== String(classId))) return false;
            if (!studentIds.has(String(session.student_id))) return false;
            if (!group.examDate && !isInGradeWindow(ctx, session, classId)) return false;
            const key = makeExamKey(session.exam_date, session.exam_title, getSessionArchiveFile(session), Number(session.question_count || 0));
            const sessionQuestionCount = Number(session.question_count || 0);
            const countsCompatible = !group.questionCount || !sessionQuestionCount || sessionQuestionCount === group.questionCount;
            return key === examGroupKey || (
                !!group.archiveFile &&
                (!group.examDate || String(session.exam_date || '') === group.examDate) &&
                String(getSessionArchiveFile(session) || '') === String(group.archiveFile || '') &&
                countsCompatible
            );
        });
        return group.examDate ? sessions : dedupeLatestSessionByStudent(sessions);
    }

    function getGradeSessionsForExamGroup(ctx, classId, examGroupKey) {
        const studentIds = new Set(getGradeStudents(ctx, classId).map(student => String(student.id)));
        const group = parseExamKey(examGroupKey);
        const groupArchive = normalizeArchiveFile(group.archiveFile || '');

        const loaded = gradeDataOf(ctx, classId);
        return (loaded?.status === 'ready' ? loaded.sessions : (dbOf(ctx).exam_sessions || [])).filter(session => {
            if (!studentIds.has(String(session.student_id))) return false;
            if (!isInGradeWindow(ctx, session, classId)) return false;
            const sessionArchive = normalizeArchiveFile(getSessionArchiveFile(session));
            const sessionQuestionCount = Number(session.question_count || 0);
            const countsCompatible = !group.questionCount || !sessionQuestionCount || sessionQuestionCount === group.questionCount;
            return !!groupArchive && sessionArchive === groupArchive && countsCompatible;
        });
    }

    function dedupeLatestSessionByStudent(sessions) {
        const sessionSortValue = session => String(
            session?.updated_at ||
            session?.created_at ||
            session?.submitted_at ||
            session?.completed_at ||
            session?.exam_date ||
            ''
        );
        const sorted = [...(sessions || [])].sort((a, b) =>
            sessionSortValue(b).localeCompare(sessionSortValue(a)) ||
            String(b.id || '').localeCompare(String(a.id || ''))
        );
        const byStudent = new Map();
        sorted.forEach(session => {
            const studentId = String(session.student_id || '');
            if (studentId && !byStudent.has(studentId)) byStudent.set(studentId, session);
        });
        return [...byStudent.values()];
    }

    // 학년 단위 자료는 오답 행이 수천 건이라 세션마다 처음부터 훑으면 첫 화면이 몇 초 걸린다.
    // 오답 배열 하나당 session_id별 묶음을 한 번만 만들어 둔다(배열이 바뀌거나 길이가 달라지면 다시 만든다).
    const wrongIndexCache = new WeakMap();
    function getWrongRowsIndex(wrongAnswers) {
        const list = Array.isArray(wrongAnswers) ? wrongAnswers : [];
        const cached = wrongIndexCache.get(list);
        if (cached && cached.length === list.length) return cached.map;
        const map = new Map();
        list.forEach(row => {
            const key = String(row.session_id);
            const bucket = map.get(key);
            if (bucket) bucket.push(row);
            else map.set(key, [row]);
        });
        wrongIndexCache.set(list, { length: list.length, map });
        return map;
    }

    function getSessionResultRows(ctx, sessionId, gradeData) {
        const items = gradeData?.status === 'ready' ? gradeData.result_items : dbOf(ctx).assessment_result_items;
        return getWrongRowsIndex(items).get(String(sessionId)) || [];
    }

    function resultStatus(row) {
        return row.result_status || (row.is_correct === 1 ? 'correct' : row.is_correct === 0 ? 'wrong' : '');
    }

    function getWrongIdsBySession(ctx, sessionId, gradeClassId = null) {
        const loaded = gradeClassId == null ? null : gradeDataOf(ctx, gradeClassId);
        const rows = loaded?.status === 'ready'
            ? (getWrongRowsIndex(loaded.wrong_answers).get(String(sessionId)) || [])
            : ctx && typeof ctx.getWrongAnswersForSession === 'function'
            ? ctx.getWrongAnswersForSession(sessionId)
            : (dbOf(ctx).wrong_answers || []).filter(row => String(row.session_id) === String(sessionId));

        const wrong = new Set(rows.map(row => Number(row.question_id)).filter(no => Number.isFinite(no) && no > 0));
        for (const row of getSessionResultRows(ctx, sessionId, loaded)) {
            const no = Number(row.order_no || row.question_no);
            if (!Number.isInteger(no) || no < 1) continue;
            const status = resultStatus(row);
            if (status === 'wrong' || status === 'partial') wrong.add(no);
            else if (status === 'unchecked' || status === 'correct') wrong.delete(no);
        }
        return [...wrong].sort((a, b) => a - b);
    }

    function findQuestionSnapshot(ctx, session, questionNo, gradeData = null) {
        const sessionId = String(session?.id || '');
        const assignmentId = String(session?.assignment_id || '');
        const db = dbOf(ctx);
        const resultRows = gradeData?.status === 'ready'
            ? (gradeData.result_items || [])
            : (db.assessment_result_items || []);
        const resultItem = resultRows.find(row => String(row.session_id || '') === sessionId &&
            Number(row.order_no || row.question_no) === Number(questionNo)) || null;
        const hasResultSnapshot = !!resultItem && !!(
            resultItem.source_identity_status || resultItem.metadata_snapshot_status || resultItem.source_question_uid ||
            resultItem.metadata_revision || resultItem.metadata_hash || resultItem.metadata_json
        );
        if (hasResultSnapshot) return resultItem;

        const assignmentRows = gradeData?.status === 'ready'
            ? (gradeData.assignment_questions || [])
            : (db.class_exam_assignment_questions || []);
        const assignmentQuestion = assignmentRows.find(row => String(row.assignment_id || '') === assignmentId &&
            Number(row.order_no) === Number(questionNo)) || null;
        if (assignmentQuestion) return assignmentQuestion;
        return resultItem;
    }

    function readQuestionMetadata(snapshot) {
        const raw = snapshot?.metadata_json || snapshot?.metadataJson;
        if (!raw) return {};
        try {
            const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
            if (!parsed || typeof parsed !== 'object') return {};
            const isSnapshotEnvelope = parsed.schemaVersion === 'apms-blueprint-meta-snapshot-v1';
            if (isSnapshotEnvelope) {
                return {
                    canonicalMeta: parsed.canonicalMeta && typeof parsed.canonicalMeta === 'object' ? parsed.canonicalMeta : {},
                    archiveMetadata: parsed.archiveMetadata && typeof parsed.archiveMetadata === 'object' ? parsed.archiveMetadata : {},
                    authoringMeta: parsed.authoringMeta && typeof parsed.authoringMeta === 'object' ? parsed.authoringMeta : {},
                    legacyDifficulty: parsed.legacyDifficulty ?? parsed.archiveMetadata?.difficulty ?? null,
                    captureSource: parsed.captureSource || '',
                    metadataRevision: parsed.metadataRevision || null,
                    metadataHash: parsed.metadataHash || null,
                    metadataContentHash: parsed.metadataContentHash || null,
                    metadataSnapshotStatus: parsed.metadataSnapshotStatus || parsed.captureStatus || null
                };
            }
            return {
                canonicalMeta: {},
                archiveMetadata: parsed.archiveMetadata && typeof parsed.archiveMetadata === 'object'
                    ? parsed.archiveMetadata
                    : parsed,
                authoringMeta: parsed.authoringMeta && typeof parsed.authoringMeta === 'object' ? parsed.authoringMeta : {},
                legacyDifficulty: parsed.legacyDifficulty ?? parsed.archiveMetadata?.difficulty ?? parsed.difficulty ?? null,
                captureSource: parsed.captureSource || '',
                metadataRevision: parsed.metadataRevision || null,
                metadataHash: parsed.metadataHash || null,
                metadataContentHash: parsed.metadataContentHash || null,
                metadataSnapshotStatus: parsed.metadataSnapshotStatus || parsed.captureStatus || null
            };
        } catch (e) {
            return {};
        }
    }

    function readMetaContentHash(snapshot) {
        const raw = snapshot?.metadata_json || snapshot?.metadataJson;
        if (!raw) return '';
        try {
            const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
            return String(parsed?.metadataContentHash || '').trim();
        } catch (e) {
            return '';
        }
    }

    // Identity comes only from the result row or the frozen assignment bridge.
    // Display order is kept separately and is never promoted to source question no.
    function getSourceIdentity(snapshot) {
        const metadata = readQuestionMetadata(snapshot);
        const archiveMetadata = metadata.archiveMetadata || {};
        const canonicalMeta = metadata.canonicalMeta || {};
        const legacyDifficulty = ['string', 'number'].includes(typeof metadata.legacyDifficulty)
            ? metadata.legacyDifficulty : null;
        const sourceArchiveFile = normalizeArchiveFile(snapshot?.source_archive_file || snapshot?.sourceArchiveFile || '') || null;
        const sourceQuestionNoValue = Number(snapshot?.source_question_no ?? snapshot?.sourceQuestionNo);
        const sourceQuestionOrdinalValue = Number(snapshot?.source_question_ordinal ?? snapshot?.sourceQuestionOrdinal);
        const sourceQuestionUid = String(snapshot?.source_question_uid || snapshot?.question_uid || snapshot?.sourceQuestionUid || '').trim();
        const sourceIdentityStatus = String(snapshot?.source_identity_status || snapshot?.resolution_status || snapshot?.sourceIdentityStatus || 'UNRESOLVED').toUpperCase();
        const metadataRevision = snapshot?.metadata_revision || snapshot?.metadataRevision || metadata.metadataRevision || archiveMetadata.metadataRevision || canonicalMeta.metadataRevision || null;
        const metadataHash = snapshot?.metadata_hash || snapshot?.metadataHash || metadata.metadataHash || archiveMetadata.metadataHash || canonicalMeta.metadataHash || null;
        const metadataJson = snapshot?.metadata_json ?? snapshot?.metadataJson ?? null;
        const metadataContentHash = readMetaContentHash(snapshot) || null;
        const metadataSnapshotStatus = snapshot?.metadata_snapshot_status || snapshot?.metadataSnapshotStatus || metadata.metadataSnapshotStatus || archiveMetadata.metadataSnapshotStatus ||
            (metadataRevision && metadataHash && metadataJson ? 'CAPTURED' : (metadataRevision || metadataHash || metadataJson ? 'PARTIAL' : 'UNRESOLVED'));
        return {
            sourceArchiveFile,
            sourceQuestionNo: Number.isFinite(sourceQuestionNoValue) && sourceQuestionNoValue > 0 ? sourceQuestionNoValue : null,
            sourceQuestionOrdinal: Number.isFinite(sourceQuestionOrdinalValue) && sourceQuestionOrdinalValue > 0 ? sourceQuestionOrdinalValue : null,
            sourceQuestionUid: sourceIdentityStatus === 'UNRESOLVED' ? '' : sourceQuestionUid,
            sourceIdentityStatus,
            sourceFingerprint: snapshot?.source_fingerprint || snapshot?.sourceFingerprint || null,
            metadataRevision,
            metadataHash,
            metadataJson,
            metadataContentHash,
            metadataSnapshotStatus,
            unitKey: snapshot?.standard_unit_key || snapshot?.standardUnitKey || archiveMetadata.standardUnitKey || null,
            unit: snapshot?.standard_unit || snapshot?.standardUnit || archiveMetadata.standardUnit || null,
            course: snapshot?.standard_course || snapshot?.standardCourse || archiveMetadata.standardCourse || null,
            cluster: snapshot?.concept_cluster_key || snapshot?.conceptClusterKey || archiveMetadata.conceptClusterKey || null,
            typeKey: snapshot?.type_key || snapshot?.typeKey || archiveMetadata.typeKey || null,
            difficulty: snapshot?.difficulty || snapshot?.difficulty_at_assignment || legacyDifficulty || archiveMetadata.difficulty || null,
            canonicalMeta,
            legacyDifficulty: metadata.legacyDifficulty ?? null
        };
    }

    // 문항 결과 기록(result_items·assignment_questions)에 UID가 없는 응시는 시험 파일 + 문항 번호로
    // exam_blueprints의 source_question_uid를 찾아 "같은 문항인지" 집계 키에만 쓴다.
    // 문항의 출처 기록(sourceQuestionUid 등)은 얼린 결과만 쓰는 계약 그대로 두고 바꾸지 않는다.
    function getBlueprintIndex(rows) {
        if (!Array.isArray(rows)) return new Map();
        const cache = getBlueprintIndex.cache || (getBlueprintIndex.cache = new WeakMap());
        if (rows && typeof rows === 'object' && cache.has(rows)) return cache.get(rows);
        const index = new Map();
        rows.forEach(row => {
            const uid = String(row?.source_question_uid || '').trim();
            const file = normalizeArchiveFile(row?.archive_file || '');
            const no = Number(row?.question_no);
            if (!uid || !file || !(no > 0)) return;
            const key = `${file}#${no}`;
            if (!index.has(key)) index.set(key, uid);
            else if (index.get(key) !== uid) index.set(key, '');
        });
        if (rows && typeof rows === 'object') cache.set(rows, index);
        return index;
    }

    function getAggregateUid(item, ctx) {
        const uid = String(item?.sourceQuestionUid || '').trim();
        if (uid || !ctx) return uid;
        const file = normalizeArchiveFile(item?.archiveFile || item?.displayArchiveFile || '');
        const no = Number(item?.questionNo || item?.displayQuestionNo || 0);
        if (!file || !(no > 0)) return '';
        const key = `${file}#${no}`;
        const db = dbOf(ctx);
        const blueprint = getBlueprintIndex(db.exam_blueprints);
        if (blueprint.has(key)) return blueprint.get(key);
        return getBlueprintIndex(ctx.assessmentSources || db.clinic_assessment_sources).get(key) || '';
    }

    function buildWrongItemFromSession(ctx, session, examKey, questionNo, gradeData = null) {
        const archiveFile = getSessionArchiveFile(session);
        const snapshot = findQuestionSnapshot(ctx, session, questionNo, gradeData);
        const identity = getSourceIdentity(snapshot);
        const originRef = {
            sessionId: String(session?.id || ''),
            assignmentId: String(session?.assignment_id || ''),
            orderNo: Number(questionNo),
            examTitle: String(session?.exam_title || ''),
            examDate: String(session?.exam_date || ''),
            archiveFile
        };
        return {
            examKey,
            examTitle: session?.exam_title || '',
            examDate: session?.exam_date || '',
            archiveFile,
            questionNo: Number(questionNo),
            displayArchiveFile: archiveFile,
            displayQuestionNo: Number(questionNo),
            ...identity,
            sourceOriginRefs: originRef.sessionId || originRef.assignmentId ? [originRef] : []
        };
    }

    // 같은 문항인지는 문항 UID로 정한다(메타 해시·응시·배정과 무관). UID를 끝내 못 구한 문항도 버리지 않고
    // 원본 위치(파일+순번/번호) → 시험 파일+번호 → 시험 이름·날짜+번호로 하나로 센다.
    function getWrongItemSourceKey(item, ctx = null) {
        const uid = getAggregateUid(item, ctx);
        if (uid) return `uid:${uid}`;
        const resolved = item?.sourceIdentityStatus && item.sourceIdentityStatus !== 'UNRESOLVED';
        const sourceFile = normalizeArchiveFile(item?.sourceArchiveFile || '');
        const ordinal = Number(item?.sourceQuestionOrdinal || 0);
        const sourceNo = Number(item?.sourceQuestionNo || 0);
        if (resolved && sourceFile && ordinal > 0) return `${sourceFile}|ordinal:${ordinal}`;
        if (resolved && sourceFile && sourceNo > 0) return `${sourceFile}|source-no:${sourceNo}`;
        const file = normalizeArchiveFile(item?.archiveFile || item?.displayArchiveFile || '');
        const no = Number(item?.questionNo || item?.displayQuestionNo || 0);
        if (file) return `file:${file}|no:${no}`;
        return `exam:${String(item?.examTitle || '')}|${String(item?.examDate || '')}|no:${no}`;
    }

    function dedupeWrongItemsBySource(items, ctx = null) {
        const byKey = new Map();
        (items || []).forEach(item => {
            const key = getWrongItemSourceKey(item, ctx);
            const existing = byKey.get(key);
            if (!existing) byKey.set(key, { ...item, sourceOriginRefs: [...(item.sourceOriginRefs || [])] });
            else {
                const refs = new Map((existing.sourceOriginRefs || []).map(ref => [`${ref.assignmentId || ''}|${ref.sessionId || ''}|${ref.orderNo || ''}`, ref]));
                (item.sourceOriginRefs || []).forEach(ref => refs.set(`${ref.assignmentId || ''}|${ref.sessionId || ''}|${ref.orderNo || ''}`, ref));
                const representative = !existing.sourceQuestionUid && item.sourceQuestionUid ? item : existing;
                byKey.set(key, { ...representative, sourceOriginRefs: [...refs.values()] });
            }
        });
        return [...byKey.values()];
    }

    function sortWrongItems(items) {
        return items.sort((a, b) =>
            String(b.examDate || '').localeCompare(String(a.examDate || '')) ||
            String(a.examTitle || '').localeCompare(String(b.examTitle || ''), 'ko') ||
            Number(a.questionNo) - Number(b.questionNo)
        );
    }

    function buildStudentWrongItems(ctx, classId, selectedExamKeys, selectedStudentIds, options = {}) {
        const selectedExams = new Set(selectedExamKeys || []);
        const selectedStudents = new Set((selectedStudentIds || []).map(id => String(id)));
        const classStudents = getClassStudents(ctx, classId);
        const studentMap = new Map(classStudents.map(student => [String(student.id), student]));
        const rowsByStudent = {};

        selectedExams.forEach(examKey => {
            getSessionsForExamGroup(ctx, classId, examKey, options).forEach(session => {
                const studentId = String(session.student_id || '');
                const student = studentMap.get(studentId);
                if (!student || (selectedStudents.size && !selectedStudents.has(studentId))) return;

                const archiveFile = getSessionArchiveFile(session);
                if (!archiveFile) return;

                const wrongItems = getWrongIdsBySession(ctx, session.id,
                    parseExamKey(examKey).examDate ? null : classId).map(questionNo =>
                    buildWrongItemFromSession(ctx, session, examKey, questionNo));

                if (!wrongItems.length && options.excludeEmpty !== false) return;

                if (!rowsByStudent[studentId]) {
                    rowsByStudent[studentId] = {
                        studentId,
                        studentName: student.name || '이름 없음',
                        wrongItems: []
                    };
                }
                rowsByStudent[studentId].wrongItems.push(...wrongItems);
            });
        });

        return Object.values(rowsByStudent)
            .map(row => ({
                ...row,
                wrongItems: dedupeWrongItemsBySource(sortWrongItems(row.wrongItems), ctx)
            }))
            .filter(row => options.excludeEmpty === false || row.wrongItems.length > 0)
            .sort((a, b) => String(a.studentName || '').localeCompare(String(b.studentName || ''), 'ko'));
    }

    function buildExamCohortCounts(ctx, classId, selectedExamKeys, selectedStudentIds, options = {}) {
        const selectedStudents = new Set((selectedStudentIds || []).map(id => String(id)));
        const counts = {};

        (selectedExamKeys || []).forEach(examKey => {
            const studentIds = new Set();
            getSessionsForExamGroup(ctx, classId, examKey, options).forEach(session => {
                const studentId = String(session.student_id || '');
                if (!studentId || (selectedStudents.size && !selectedStudents.has(studentId))) return;
                studentIds.add(studentId);
            });
            counts[examKey] = studentIds.size;
        });

        return counts;
    }

    // 문항 집계 키마다 "그 문항을 본 학생" 집합을 모은다(공통 오답의 모수).
    // 같은 UID가 여러 시험 묶음(재시험·조립 시험지)에 걸쳐도 학생은 한 번만 센다.
    function addSessionExposure(ctx, session, studentId, sourceCohorts, gradeData = null) {
        const questionCount = Math.max(0, Number(session.question_count || 0));
        const marks = new Map(getSessionResultRows(ctx, session.id, gradeData).map(row => [Number(row.order_no || row.question_no), row]));
        const unchecked = new Set((session.unchecked_question_nos || []).map(Number));
        const wrong = new Set(gradeData?.status === 'ready'
            ? (getWrongRowsIndex(gradeData.wrong_answers).get(String(session.id)) || []).map(row => Number(row.question_id))
            : getWrongIdsBySession(ctx, session.id));
        for (let questionNo = 1; questionNo <= questionCount; questionNo++) {
            const snapshot = findQuestionSnapshot(ctx, session, questionNo, gradeData);
            const identity = getSourceIdentity(snapshot);
            const key = getWrongItemSourceKey({
                archiveFile: getSessionArchiveFile(session),
                questionNo,
                displayQuestionNo: questionNo,
                ...identity,
                examTitle: session.exam_title || '',
                examDate: session.exam_date || ''
            }, ctx);
            const mark = marks.get(questionNo);
            const status = mark && resultStatus(mark);
            if (unchecked.has(questionNo) || status === 'unchecked' ||
                (!status && session.scoring_status === 'provisional' && !session.unchecked_question_nos && !wrong.has(questionNo))) continue;
            const earned = mark?.earned_x100 ?? (mark?.score == null ? null : Math.round(mark.score * 100));
            const cap = mark?.cap_x100 ?? (mark?.max_score == null ? null : Math.round(mark.max_score * 100));
            const rate = Number.isFinite(earned) && cap > 0 ? earned / cap : null;
            if (!sourceCohorts.has(key)) sourceCohorts.set(key, new Map());
            const students = sourceCohorts.get(key);
            const previous = students.get(studentId);
            // A repeated source question counts once per student. Match the
            // wrong-question union by retaining the lowest observed fraction.
            if (!previous || (rate !== null && (previous.rate === null || rate < previous.rate))) students.set(studentId, { rate, earned, cap });
        }
    }

    function buildClassSourceCohorts(ctx, classId, selectedExamKeys, selectedStudentIds, options = {}) {
        const selectedStudents = new Set((selectedStudentIds || []).map(id => String(id)));
        const sourceCohorts = new Map();
        (selectedExamKeys || []).forEach(examKey => {
            getSessionsForExamGroup(ctx, classId, examKey, options).forEach(session => {
                const studentId = String(session.student_id || '');
                if (!studentId || (selectedStudents.size && !selectedStudents.has(studentId))) return;
                addSessionExposure(ctx, session, studentId, sourceCohorts);
            });
        });
        return sourceCohorts;
    }

    function buildGradeWrongSource(ctx, classId, selectedExamKeys) {
        const gradeStudents = getGradeStudents(ctx, classId);
        const studentMap = new Map(gradeStudents.map(student => [String(student.id), student]));
        const rowsByStudent = {};
        const cohortCounts = {};
        const sourceCohorts = new Map();

        (selectedExamKeys || []).forEach(examKey => {
            const sessions = dedupeLatestSessionByStudent(getGradeSessionsForExamGroup(ctx, classId, examKey));
            cohortCounts[examKey] = sessions.length;

            // Count each student's exposure against that session's frozen question
            // identity. Same-title reissues may carry a different Meta snapshot.
            const gradeData = gradeDataOf(ctx, classId);
            sessions.forEach(session => {
                const studentId = String(session.student_id || '');
                if (!studentId || !studentMap.has(studentId)) return;
                addSessionExposure(ctx, session, studentId, sourceCohorts, gradeData);
            });

            sessions.forEach(session => {
                const studentId = String(session.student_id || '');
                const student = studentMap.get(studentId);
                if (!student) return;

                const archiveFile = getSessionArchiveFile(session);
                if (!archiveFile) return;

                const wrongItems = getWrongIdsBySession(ctx, session.id, classId).map(questionNo =>
                    buildWrongItemFromSession(ctx, session, examKey, questionNo, gradeDataOf(ctx, classId)));

                if (!wrongItems.length) return;

                if (!rowsByStudent[studentId]) {
                    rowsByStudent[studentId] = {
                        studentId,
                        studentName: student.name || '이름 없음',
                        classId: student.classId || '',
                        className: student.className || '',
                        wrongItems: []
                    };
                }
                rowsByStudent[studentId].wrongItems.push(...wrongItems);
            });
        });

        return {
            cohortCounts,
            sourceCohorts,
            studentWrongItems: Object.values(rowsByStudent)
                .map(row => ({
                    ...row,
                    wrongItems: dedupeWrongItemsBySource(sortWrongItems(row.wrongItems), ctx)
                }))
                .sort((a, b) =>
                    String(a.className || '').localeCompare(String(b.className || ''), 'ko') ||
                    String(a.studentName || '').localeCompare(String(b.studentName || ''), 'ko')
                )
        };
    }

    function buildClassWrongItems(studentWrongItems, examCohortCounts = {}, sourceCohorts = null, ctx = null) {
        const map = {};

        (studentWrongItems || []).forEach(student => {
            (student.wrongItems || []).forEach(item => {
                const key = getWrongItemSourceKey(item, ctx);
                const totalCount = Number(examCohortCounts[item.examKey] || 0);
                if (!map[key]) {
                    map[key] = {
                        itemKey: key,
                        examTitle: item.examTitle || '',
                        examDate: item.examDate || '',
                        examKey: item.examKey || '',
                        archiveFile: normalizeArchiveFile(item.archiveFile),
                        questionNo: Number(item.questionNo),
                        displayArchiveFile: item.displayArchiveFile || item.archiveFile || '',
                        displayQuestionNo: Number(item.displayQuestionNo || item.questionNo),
                        sourceArchiveFile: item.sourceArchiveFile || null,
                        sourceQuestionNo: item.sourceQuestionNo || null,
                        sourceQuestionOrdinal: item.sourceQuestionOrdinal || null,
                        sourceQuestionUid: item.sourceQuestionUid || '',
                        sourceIdentityStatus: item.sourceIdentityStatus || 'UNRESOLVED',
                        sourceFingerprint: item.sourceFingerprint || null,
                        metadataRevision: item.metadataRevision || null,
                        metadataHash: item.metadataHash || null,
                        metadataJson: item.metadataJson ?? null,
                        metadataContentHash: item.metadataContentHash || null,
                        metadataSnapshotStatus: item.metadataSnapshotStatus || 'UNRESOLVED',
                        sourceOriginRefs: [...(item.sourceOriginRefs || [])],
                        wrongCount: 0,
                        totalCount,
                        correctRate: null,
                        wrongStudents: [],
                        unitKey: item.unitKey || '',
                        unit: item.unit || '',
                        course: item.course || '',
                        cluster: item.cluster || '',
                        typeKey: item.typeKey || '',
                        difficulty: item.difficulty || ''
                    };
                }

                const originRefs = new Map((map[key].sourceOriginRefs || []).map(ref => [`${ref.assignmentId || ''}|${ref.sessionId || ''}|${ref.orderNo || ''}`, ref]));
                (item.sourceOriginRefs || []).forEach(ref => originRefs.set(`${ref.assignmentId || ''}|${ref.sessionId || ''}|${ref.orderNo || ''}`, ref));
                map[key].sourceOriginRefs = [...originRefs.values()];

                if (totalCount && totalCount > Number(map[key].totalCount || 0)) {
                    map[key].totalCount = totalCount;
                }

                if (!map[key].wrongStudents.some(row => String(row.studentId) === String(student.studentId))) {
                    map[key].wrongStudents.push({
                        studentId: student.studentId,
                        studentName: student.studentName
                    });
                    map[key].wrongCount += 1;
                }
            });
        });

        return Object.values(map).map(item => {
            // 틀린 학생은 그 문항을 본 학생이다(응시 문항 수가 비어 있는 옛 자료에서도 모수가 오답 수보다 작지 않게).
            const exposure = sourceCohorts?.get(item.itemKey);
            const studentIds = exposure instanceof Map ? exposure.keys() : exposure;
            const total = exposure
                ? new Set([...studentIds, ...item.wrongStudents.map(row => String(row.studentId))]).size
                : Number(item.totalCount || 0);
            let earned = 0, max = 0;
            if (exposure instanceof Map) for (const mark of exposure.values()) {
                if (mark.rate === null) continue;
                earned += mark.earned;
                max += mark.cap;
            }
            const precision = max ? 100 : 1;
            return {
                ...item,
                totalCount: total,
                correctRate: total ? Math.max(0, Math.round((total - item.wrongCount) * 100 * precision / total) / precision) : null,
                ...(max > 0 && { gradedCount: total, earnedRate: Math.round(earned * 10000 / max) / 100 })
            };
        }).sort((a, b) => {
            const aRate = a.correctRate !== null ? a.correctRate : -1;
            const bRate = b.correctRate !== null ? b.correctRate : -1;
            return (bRate - aRate) ||
                String(b.examDate || '').localeCompare(String(a.examDate || '')) ||
                Number(a.questionNo) - Number(b.questionNo);
        });
    }

    // config = { mode: 'student'|'class'|'grade', selectedExamKeys, selectedStudentIds, headerOptions }
    function buildPayload(ctx, classId, config) {
        const cls = getClass(ctx, classId);
        const selectedExamKeys = config.selectedExamKeys || [];
        const selectedStudentIds = config.selectedStudentIds || [];
        const mode = config.mode || 'student';
        const assignmentScope = { assignmentIdsByExamKey: config.assignmentIdsByExamKey, sessionScope: config.sessionScope };
        const studentWrongItems = buildStudentWrongItems(ctx, classId, selectedExamKeys, selectedStudentIds, { ...assignmentScope, excludeEmpty: true });

        // 반 공통 오답 통계는 배포 대상 선택과 무관하게 반 전체 모집단 기준으로 계산한다.
        // (선택한 학생은 "누구에게 배포할지"만 결정하며, "공통 오답이 무엇인지" 통계는 좁히지 않는다)
        const allClassStudentIds = getClassStudents(ctx, classId).map(student => String(student.id));
        const classCohortWrongItems = buildStudentWrongItems(ctx, classId, selectedExamKeys, allClassStudentIds, { ...assignmentScope, excludeEmpty: true });
        const classCohortCounts = buildExamCohortCounts(ctx, classId, selectedExamKeys, allClassStudentIds, assignmentScope);
        const classSourceCohorts = buildClassSourceCohorts(ctx, classId, selectedExamKeys, allClassStudentIds, assignmentScope);
        const classWrongItems = buildClassWrongItems(classCohortWrongItems, classCohortCounts, classSourceCohorts, ctx);
        const gradeSource = mode === 'grade'
            ? buildGradeWrongSource(ctx, classId, selectedExamKeys)
            : { cohortCounts: {}, studentWrongItems: [] };
        const gradeWrongItems = mode === 'grade'
            ? buildClassWrongItems(gradeSource.studentWrongItems, gradeSource.cohortCounts, gradeSource.sourceCohorts, ctx)
            : [];
        const examMap = new Map(getClassExamGroups(ctx, classId, mode === 'grade' ? 'grade' : 'class').map(group => [group.examKey, group]));
        const now = nowOf(ctx);
        const today = now.toLocaleDateString('sv-SE');
        const gradeName = String(cls?.grade || '').trim();

        return {
            version: '1.0',
            mode,
            printTitle: mode === 'grade' ? `${gradeName || '학년'} 오답 클리닉` : `${cls?.name || '반'} 오답 클리닉`,
            classId,
            className: cls?.name || '',
            gradeName,
            range: {
                type: selectedExamKeys.length > 1 ? 'multi_exam' : 'single_exam',
                from: mode === 'grade' ? getGradeWindow(ctx, classId).from : '',
                to: mode === 'grade' ? getGradeWindow(ctx, classId).to : ''
            },
            options: {
                groupByStudent: mode === 'student',
                groupByExam: true,
                dedupeByQuestion: mode === 'class' || mode === 'grade',
                showWrongStudents: true,
                pageBreakByStudent: true,
                includeAnswer: false,
                includeSolution: false,
                includeHomeworkCheckBox: true
            },
            headerOptions: config.headerOptions || null,
            exams: selectedExamKeys.map(key => {
                const group = examMap.get(key) || parseExamKey(key);
                return {
                    examKey: key,
                    examTitle: group.examTitle || '',
                    examDate: group.examDate || '',
                    archiveFile: group.archiveFile || '',
                    questionCount: Number(group.questionCount || 0)
                };
            }),
            students: studentWrongItems,
            classWrongItems,
            gradeWrongItems,
            createdAt: now.toISOString(),
            createdDate: today
        };
    }

    // 모드/범위와 무관하게 배포 대상은 항상 화면에서 선택한 학생으로만 제한한다.
    // (반/학년 전체에 자동 배포되지 않도록 - 통계 모집단과 배포 대상을 분리)
    function buildWrongClinicTargets(ctx, classId, payload, selectedStudentIds = []) {
        const mode = payload?.mode || 'student';
        const selected = new Set((selectedStudentIds || []).map(String));
        const isGradeScope = mode === 'grade' || (mode === 'type' && payload.scope === 'grade');

        if (isGradeScope) {
            return getGradeStudents(ctx, classId)
                .filter(student => selected.has(String(student.id)))
                .map(student => ({
                    type: 'student',
                    student_id: student.id,
                    student_name: student.name || '',
                    class_id: student.classId || '',
                    class_name: student.className || ''
                }));
        }

        return getClassStudents(ctx, classId)
            .filter(student => selected.has(String(student.id)))
            .map(student => ({
                type: 'student',
                student_id: student.id,
                student_name: student.name || '',
                class_id: classId,
                class_name: getClass(ctx, classId)?.name || ''
            }));
    }

    // POST wrong-clinics 요청 본문. options.defaultTitle(함수)은 payload에 제목이 없을 때만 부른다.
    function buildWrongClinicRequest(ctx, classId, payload, selectedStudentIds = [], options = {}) {
        const cls = getClass(ctx, classId);
        const targets = buildWrongClinicTargets(ctx, classId, payload, selectedStudentIds);
        const defaultTitle = typeof options.defaultTitle === 'function' ? options.defaultTitle : () => options.defaultTitle;
        return {
            title: payload.headerOptions?.title || payload.printTitle || defaultTitle(),
            mode: payload.mode || 'student',
            source: {
                scope_type: payload.mode === 'grade' || payload.scope === 'grade' ? 'grade' : 'class',
                class_id: classId,
                class_name: cls?.name || '',
                grade: payload.gradeName || cls?.grade || ''
            },
            targets,
            payload
        };
    }

    // ---- 유사 문항 더하기 (APMS 출력 센터의 유사 추천 → 원본 확인 → 인쇄 문항). 아카이브 출제 화면도 같은 계산을 부른다. ----
    // 학생별 목표 계산. wrongRows는 buildStudentWrongItems의 결과(오답 있는 학생만 나온다).
    // 틀린 문항이 0개인 학생은 'skip', 목표 이상이면 'full'(유사 없이), 그 밖에는 'need'(need = 목표 - 틀린 수, 최대 400).
    function planBatchTargets(targetCount, wrongRows = [], studentIds = []) {
        const target = Math.floor(Number(targetCount));
        const wrongByStudent = new Map((Array.isArray(wrongRows) ? wrongRows : [])
            .map(row => [String(row.studentId), Array.isArray(row.wrongItems) ? row.wrongItems.length : 0]));
        return (Array.isArray(studentIds) ? studentIds : []).map(String).map(studentId => {
            const wrongCount = wrongByStudent.get(studentId) || 0;
            if (wrongCount < 1) return { studentId, wrongCount: 0, need: 0, kind: 'skip' };
            const need = target - wrongCount;
            if (!(need >= 1)) return { studentId, wrongCount, need: 0, kind: 'full' };
            return { studentId, wrongCount, need: Math.min(400, need), kind: 'need' };
        });
    }

    // 끝 요약 한 줄. pickedByStudent: { 학생id: 담은 유사 개수 }, failedIds: 추천·원본 확인이 실패한 학생 id.
    function batchSummaryText(targetCount, plan = [], pickedByStudent = {}, failedIds = []) {
        const target = Math.floor(Number(targetCount));
        const active = plan.filter(row => row.kind !== 'skip');
        const skipped = plan.length - active.length;
        const failed = new Set((failedIds || []).map(String));
        const reached = row => row.kind === 'full' || row.wrongCount + Number(pickedByStudent[row.studentId] || 0) >= target;
        const filled = active.filter(reached).length;
        const short = active.length - filled;
        const failedShort = active.filter(row => !reached(row) && failed.has(row.studentId)).length;
        return `${active.length}명 중 ${filled}명 목표 채움${short ? `, ${short}명은 유사 부족` : ''}`
            + (failedShort ? ` (${failedShort}명은 오류로 못 채움)` : '')
            + (skipped ? ` · 틀린 문항이 없는 ${skipped}명은 뺌` : '');
    }

    // 유사 추천 문항이 어느 틀린 문항의 유사인지(기준 문항 UID가 그 학생의 틀린 문항 중 하나일 때) 찾는다. 못 찾으면 null.
    function findSimilarBase(candidate, baseItems = []) {
        const baseUid = String(candidate?.recommendationReason?.baseQuestionUid || '');
        if (!baseUid) return null;
        const base = (Array.isArray(baseItems) ? baseItems : []).find(item => String(item?.sourceQuestionUid || '') === baseUid);
        const questionNo = base ? Number(base.questionNo) : 0;
        if (!base || !(questionNo > 0)) return null;
        return { examTitle: String(base.examTitle || ''), questionNo };
    }

    // 원본 확인(VERIFIED)된 추천 후보 하나를 payload 문항으로 만든다. 확인이 안 됐거나 원본 위치가 모자라면 null.
    // ctx.getArchiveDisplayTitle(file): 시험지 제목. ctx.metaFields: 후보에 canonicalMetaFields가 없을 때 쓸 Meta 칸 목록.
    function buildRecommendationPrintItem(ctx, candidate, baseItems = [], verification = null) {
        const record = verification?.record;
        if (verification?.status !== 'VERIFIED' || !record) return null;
        const projectionVersion = verification.projectionVersion || '';
        const sourceFile = normalizeArchiveFile(record.sourceFile || candidate.sourceArchiveFile || '');
        const sourceQuestionNo = record.sourceQuestionNo ?? candidate.sourceQuestionNo ?? null;
        const sourceOrdinal = Number(record.sourceOrdinal || candidate.sourceQuestionOrdinal || 0);
        const sourceUid = String(record.questionUid || candidate.sourceQuestionUid || '');
        if (!sourceFile || !sourceOrdinal || !sourceUid || sourceQuestionNo == null) return null;
        const canonicalMetaFields = Array.isArray(candidate.canonicalMetaFields)
            ? candidate.canonicalMetaFields
            : [...new Set(Array.isArray(ctx?.metaFields) ? ctx.metaFields : [])];
        const title = (typeof ctx?.getArchiveDisplayTitle === 'function' ? ctx.getArchiveDisplayTitle(sourceFile) : '') || 'Archive 2.0 문항';
        const similarOf = findSimilarBase(candidate, baseItems);
        return {
            examKey: `recommendation|${sourceUid}`,
            ...(similarOf ? { similarOf } : {}),
            examTitle: candidate.followUpMode === 'same_uid' ? `같은 UID 재연습 · ${title}`
                : candidate.followUpMode === 'similar_uid' ? `다른 유사문항 · ${title}` : `유사 추천 · ${title}`,
            examDate: '',
            archiveFile: sourceFile,
            questionNo: sourceQuestionNo,
            displayArchiveFile: sourceFile,
            displayQuestionNo: sourceQuestionNo,
            sourceArchiveFile: sourceFile,
            sourceQuestionNo,
            sourceQuestionOrdinal: sourceOrdinal,
            sourceQuestionUid: sourceUid,
            sourceIdentityStatus: 'VERIFIED',
            sourceIntegrityStatus: record.sourceIntegrityStatus,
            sourceStatus: record.sourceStatus,
            sourceFingerprint: record.sourceFingerprint,
            sourceContentVerificationStatus: 'VERIFIED',
            currentSourceJsSha256: record.currentSourceJsSha256 || '',
            canonicalProjectionVersion: projectionVersion,
            sourceVerification: candidate.sourceVerification || {
                status: 'VERIFIED',
                sourceArchiveFile: sourceFile,
                sourceQuestionUid: sourceUid,
                sourceQuestionOrdinal: sourceOrdinal,
                sourceQuestionNo,
                sourceFingerprint: record.sourceFingerprint,
                currentSourceJsSha256: record.currentSourceJsSha256 || '',
                canonicalProjectionVersion: projectionVersion
            },
            metadataJson: candidate.metadataJson || null,
            metadataRevision: candidate.metadataRevision || record.metadataRevision || null,
            metadataHash: candidate.metadataHash || null,
            metadataContentHash: candidate.metadataContentHash || null,
            metadataSnapshotStatus: candidate.metadataSnapshotStatus || 'CAPTURED',
            sourceOriginRefs: [],
            recommendationReason: candidate.recommendationReason || {},
            canonicalMeta: candidate.canonicalMeta || {},
            canonicalMetaFields,
            legacyDifficulty: candidate.legacyDifficulty || {},
            difficultyBucket: candidate.difficultyBucket ?? null,
            wrongCount: 0,
            totalCount: 0,
            correctRate: null,
            wrongStudents: []
        };
    }

    // 학생 모드 payload의 학생마다 고른 추천 문항을 틀린 문항 뒤에 붙인다(그 학생의 틀린 문항과 같은 UID는 뺀다).
    // getSelectedItems(studentId) → 후보 배열, getVerification(studentId, candidate) → { status, record, projectionVersion }.
    // payload를 고쳐 쓰고 { addedCount, addedByStudent }를 돌려준다. recommendationInfo는 부르는 쪽이 붙인다.
    function appendRecommendationItems(ctx, payload, getSelectedItems, getVerification) {
        let addedCount = 0;
        const addedByStudent = {};
        if (!payload || payload.mode !== 'student') return { addedCount, addedByStudent };
        (payload.students || []).forEach(student => {
            const studentId = String(student.studentId || '');
            const existing = new Set((student.wrongItems || []).map(item => String(item.sourceQuestionUid || '')).filter(Boolean));
            const additions = (getSelectedItems(studentId) || [])
                .filter(item => !existing.has(String(item.sourceQuestionUid || '')))
                .map(item => buildRecommendationPrintItem(ctx, item, student.wrongItems, getVerification(studentId, item)))
                .filter(Boolean);
            if (!additions.length) return;
            student.wrongItems = [...(student.wrongItems || []), ...additions];
            student.recommendedItemCount = additions.length;
            addedCount += additions.length;
            addedByStudent[studentId] = additions.length;
        });
        return { addedCount, addedByStudent };
    }

    // 학생마다 원본 확인을 차례로 돌린다. 한 학생이 실패해도 그 학생만 failedIds에 넣고 이어간다.
    // verifyGroup(group, index) → 담은 개수. hooks.shouldStop()이 true면 null(화면이 바뀜).
    async function verifyPerStudent(groups, verifyGroup, hooks = {}) {
        const pickedByStudent = {};
        const failedIds = [];
        const list = Array.isArray(groups) ? groups : [];
        const stopped = () => typeof hooks.shouldStop === 'function' && hooks.shouldStop();
        for (let index = 0; index < list.length; index++) {
            if (stopped()) return null;
            const studentId = String(list[index]?.studentId || '');
            try {
                const picked = await verifyGroup(list[index], index);
                if (stopped()) return null;
                pickedByStudent[studentId] = Number(picked) || 0;
            } catch (error) {
                failedIds.push(studentId);
                if (typeof hooks.onError === 'function') hooks.onError(list[index], error);
            }
            if (typeof hooks.onProgress === 'function') hooks.onProgress(index + 1, list.length);
            if (typeof hooks.yieldTurn === 'function') await hooks.yieldTurn();
        }
        return { pickedByStudent, failedIds };
    }

    return {
        ASSIGNMENT_FROM_DATE,
        normalizeArchiveFile,
        makeExamKey,
        parseExamKey,
        getGradeWindow,
        gradeDataUnavailable,
        isInGradeWindow,
        getClass,
        getActiveClasses,
        getClassStudents,
        getClassGrade,
        getGradeClasses,
        getGradeStudents,
        getSessionArchiveFile,
        isOnOrAfterFromDate,
        isAssignmentFullyExcluded,
        getClassExamAssignments,
        getGradeExamAssignments,
        getMatchingExamGroup,
        ensureExamGroup,
        getClassExamGroups,
        getSessionsForExamGroup,
        getGradeSessionsForExamGroup,
        dedupeLatestSessionByStudent,
        getWrongRowsIndex,
        getWrongIdsBySession,
        findQuestionSnapshot,
        readQuestionMetadata,
        readMetaContentHash,
        getSourceIdentity,
        buildWrongItemFromSession,
        getWrongItemSourceKey,
        dedupeWrongItemsBySource,
        buildStudentWrongItems,
        buildExamCohortCounts,
        buildClassSourceCohorts,
        buildGradeWrongSource,
        buildClassWrongItems,
        buildPayload,
        buildWrongClinicTargets,
        buildWrongClinicRequest,
        planBatchTargets,
        batchSummaryText,
        findSimilarBase,
        buildRecommendationPrintItem,
        appendRecommendationItems,
        verifyPerStudent
    };
}));
