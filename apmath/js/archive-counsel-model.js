(function (root, factory) {
    const node = typeof module === 'object' && module.exports;
    const diagnostic = node ? require('../../archive/assessment/diagnostic-report-data.js') : root.DiagnosticReportData;
    const grading = node ? require('../../archive/exam-grading.js') : root.ArchiveExamGrading;
    const model = factory(diagnostic, grading);
    if (node) module.exports = model;
    else root.ArchiveCounselModel = model;
})(globalThis, function (Diagnostic, Grading) {
    'use strict';

    const text = value => String(value ?? '').trim();
    const list = value => Array.isArray(value) ? value : [];
    const count = value => /^\d+$/.test(text(value)) && Number(value) > 0 && Number(value) <= 300 ? Number(value) : 0;
    const level = value => Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= 5 ? Number(value) : null;
    const day = value => text(value).slice(0, 10);
    const by = (rows, getKey) => {
        const groups = new Map();
        for (const row of rows) {
            const key = getKey(row);
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(row);
        }
        return groups;
    };

    function fileKey(value) {
        const path = text(value).replace(/^\.?\//, '').replace(/^archive\//, '').replace(/^exams\//, '');
        if (/^MIXED:[\w.-]+$/i.test(path)) return path;
        return /^(?:original|similar|types|textbooks)\/[^\\%?#\x00-\x1f]+\.js$/u.test(path) && path.split('/').every(part => part && part !== '.' && part !== '..') ? path : '';
    }

    function examIdentity(file) {
        if (!file.startsWith('original/')) return null;
        const match = /(?:^|\/)(\d{2}|\d{4})_([^_/]+)_([12])학기_(중간|기말)_([중고][123])(?:_|\.js)/u.exec(file);
        if (!match) return null;
        const [, yearText, school, semester, term, grade] = match;
        const year = Number(yearText) + (yearText.length === 2 ? 2000 : 0);
        const prefix = yearText.length === 2 ? String(year - 1).slice(-2) : String(year - 1);
        return { title: year + '년 ' + school + ' ' + grade + ' ' + semester + '학기 ' + term, school, grade, year, previousFile: file.replace('/' + yearText + '_', '/' + prefix + '_') };
    }

    const kinds = { original: '학교 기출', similar: '유사 시험지', types: '유형 자료', textbooks: '교재 평가' };
    const examKind = file => kinds[file.split('/')[0]] || '편집 시험지';

    function examGroups(rows, classes = [], catalog = [], linkedAssignmentId = '') {
        const classById = new Map(list(classes).map(row => [text(row.id), row]));
        const assignments = new Map();
        for (const row of list(rows)) {
            const id = text(row.id);
            const classId = text(row.class_id);
            const file = fileKey(row.archive_file);
            const manualTarget = id === linkedAssignmentId && !text(row.archive_file);
            if (!id || !classId || (!file && !manualTarget) || row.cancelled_at || row.replacement_assignment_id) continue;
            if (file.startsWith('MIXED:') && !row.archive2_write_key && !row.saved_paper_id && row.source_type !== 'mixed') continue;
            const cls = classById.get(classId);
            assignments.set(id, {
                id, classId, file, date: day(row.exam_date), stamp: text(row.updated_at || row.created_at),
                count: count(row.question_count), className: text(row.class_name || cls?.name) || '반',
                grade: text(row.class_grade || cls?.grade), title: text(row.exam_title) || '아카이브 출제 시험'
            });
        }
        const byFile = by([...assignments.values()], row => row.file);
        const indexed = new Map(catalog.map(row => [fileKey(row.file), row]).filter(([file]) => file));
        const originalKey = (row, year = row.year) =>
            JSON.stringify([year, row.school, row.grade, row.semester, row.examType, row.subject]);
        const comparable = by([...indexed.values()].filter(row => row.file.startsWith('original/') && row.school &&
            row.grade && row.semester && ['mid', 'final'].includes(row.examType)), row => originalKey(row));
        const groups = [];
        for (const file of new Set([...indexed.keys(), ...byFile.keys()])) {
            const members = byFile.get(file) || [];
            const source = indexed.get(file);
            members.sort((a, b) => b.date.localeCompare(a.date) || b.stamp.localeCompare(a.stamp) || a.className.localeCompare(b.className, 'ko'));
            const exam = examIdentity(file);
            const previous = source && file.startsWith('original/') && source.year
                ? comparable.get(originalKey(source, Number(source.year) - 1)) : null;
            const previousFile = indexed.has(exam?.previousFile) ? exam.previousFile
                : previous?.length === 1 ? previous[0].file : indexed.size ? '' : exam?.previousFile || '';
            const title = text(source?.identityTitle).replaceAll('_', ' ') || file.split('/').at(-1).replace(/\.js$/, '').replaceAll('_', ' ');
            const subject = text(source?.subject);
            groups.push({
                file, kind: file ? examKind(file) : '원내평가', title: exam ? [exam.title, exam.grade.startsWith('고') ? subject : ''].filter(Boolean).join(' · ')
                    : (members[0]?.title || title),
                grade: text(source?.effectiveBrowseGrade || exam?.grade || source?.grade || members[0]?.grade),
                school: text(source?.school || exam?.school), subject, year: source?.year || exam?.year || null,
                previousFile, count: count(source?.qCount), assignments: members
            });
        }
        return groups.sort((a, b) => (b.assignments[0]?.date || '').localeCompare(a.assignments[0]?.date || '') ||
            Number(b.year) - Number(a.year) || a.title.localeCompare(b.title, 'ko'));
    }

    function studentRoster(assignment, db, pack) {
        const members = new Set(list(db.class_students)
            .filter(row => text(row.class_id) === assignment.classId)
            .map(row => text(row.student_id)));
        const gradeOf = value => /^([중고])(?:학교)?\s*([1-3])(?:학년)?$/u.exec(text(value))?.slice(1).join('') || '';
        const grade = gradeOf(assignment.grade);
        const students = new Map(list(db.students).filter(row => {
            const studentGrade = gradeOf(row.grade);
            return text(row.id) && members.has(text(row.id)) && (!grade || !studentGrade || studentGrade === grade) &&
                !/(퇴원|휴원|inactive|left|archived)/i.test(text(row.status || row.state || row.enrollment_status));
        }).map(row => [text(row.id), { studentId: text(row.id), name: text(row.name) || '이름 미확인', sessions: [] }]));
        // Keep exact-round result access for past students and older assignments.
        for (const session of pack.submitted) {
            if (!students.has(session.studentId)) students.set(session.studentId, { studentId: session.studentId, name: session.name, sessions: [] });
            students.get(session.studentId).sessions.push(session);
        }
        return [...students.values()].sort((a, b) => a.name.localeCompare(b.name, 'ko') || a.studentId.localeCompare(b.studentId));
    }

    function buildPack(payload, assignment, students = []) {
        const actual = list(payload?.assignments).find(row => text(row.id) === assignment.id && text(row.class_id) === assignment.classId);
        if (payload?.success !== true ||
            payload.coverage?.scope !== 'assignment' ||
            text(payload.coverage.assignment_id) !== assignment.id ||
            !actual || actual.cancelled_at || fileKey(actual.archive_file) !== assignment.file) {
            throw new Error('선택한 출제 결과를 확인하지 못했습니다.');
        }
        const excluded = new Set(list(payload.exclusions)
            .filter(row => text(row.assignment_id) === assignment.id)
            .map(row => text(row.student_id)));
        const studentNames = new Map(list(students).map(row => [text(row.id), text(row.name)]));
        const detail = new Map(list(payload.students).filter(row => text(row.id)).map(row => [text(row.id), text(row.name)]));
        const sessions = list(payload.sessions).filter(row => text(row.id) && text(row.student_id) &&
            text(row.class_id) === assignment.classId && text(row.grade_assignment_id || row.assignment_id) === assignment.id);
        const matched = new Set(sessions.map(row => text(row.id)));
        const resultItems = by(list(payload.result_items).filter(row => matched.has(text(row.session_id)) &&
            (!text(row.assignment_id) || text(row.assignment_id) === assignment.id)), row => text(row.session_id));
        const wrongItems = by(list(payload.wrong_answers).filter(row => matched.has(text(row.session_id))), row => text(row.session_id));
        const questionRows = list(payload.assignment_questions).filter(row => text(row.assignment_id) === assignment.id);
        const submitted = [...new Map(sessions.map(row => [text(row.id), row])).values()].map(row => {
            const studentId = text(row.student_id);
            return {
                id: text(row.id), studentId, name: detail.get(studentId) || studentNames.get(studentId) || text(row.student_name) || '이름 미확인',
                date: day(row.exam_date), stamp: text(row.updated_at || row.created_at),
                count: count(row.question_count) || assignment.count, recordedCount: count(row.question_count),
                score: text(row.score) === '' ? null : Number(row.score),
                scoring_status: row.scoring_status || 'legacy',
                earned_x100: row.earned_x100 ?? null, missing_count: row.missing_count ?? null,
                archived: excluded.has(studentId) || Number(row.review_only) === 1 || Boolean(row.cancelled_at),
                items: resultItems.get(text(row.id)) || [], wrongs: wrongItems.get(text(row.id)) || []
            };
        });
        const activeIds = new Set(submitted.map(row => row.studentId));
        const pending = [...detail].filter(([id]) => !activeIds.has(id) && !excluded.has(id)).map(([id, name]) => ({ id, name }));
        return {
            assignment: { ...assignment, count: count(actual.question_count) || assignment.count },
            submitted: submitted.sort((a, b) => a.name.localeCompare(b.name, 'ko') || b.stamp.localeCompare(a.stamp)),
            pending, questionRows
        };
    }

    function typeFieldsFor(value) {
        const rows = value && typeof value === 'object' && !Array.isArray(value) ? [value] : [];
        const seen = new Set(rows);
        for (let i = 0; i < rows.length; i++) for (const name of ['metadata', 'meta', 'archiveMetadata', 'canonicalMeta', 'authoringMeta', 'facets']) {
            const row = rows[i][name];
            if (row && typeof row === 'object' && !Array.isArray(row) && !seen.has(row)) { seen.add(row); rows.push(row); }
        }
        const first = names => {
            for (const row of rows) for (const name of names) if (typeof row[name] === 'string' && text(row[name])) return text(row[name]);
            return '';
        };
        return {
            problemTypeKey: first(['problemTypeKey', 'problem_type_key', 'typeKey', 'type_key', 'pt']),
            templateKey: first(['templateKey', 'template_key', 'tpl']),
            tags: rows.find(row => Array.isArray(row.tags))?.tags,
            method: first(['primaryMethod', 'primary_method', 'method']),
            type: first(['typeLabel', 'type', 'problemTypeLabel', 'type_label']),
            subUnit: first(['subUnit', 'sub_unit', 'subUnitLabel', 'category']),
            sourceKind: first(['sourceKind']), generatedUid: first(['generatedUid'])
        };
    }

    function questionsFor(pack, bank, total = pack.assignment.count, items = [], labelOf) {
        const bridges = new Map(pack.questionRows.map(row => [count(row.order_no), row]));
        const itemByNo = new Map(items.map(row => [count(row.order_no), row]));
        const source = Array.isArray(bank) && bank.length === total && !pack.assignment.file.startsWith('MIXED:') ? bank : [];
        return Array.from({ length: total }, (_, index) => {
            const no = index + 1;
            const bridge = bridges.get(no) || itemByNo.get(no);
            const sameOrder = (!bridge?.source_archive_file || fileKey(bridge.source_archive_file) === pack.assignment.file) &&
                (!bridge?.source_question_ordinal || Number(bridge.source_question_ordinal) === no);
            const question = sameOrder ? source[index] : undefined;
            let snap = bridge?.metadata_json;
            if (typeof snap === 'string') {
                try { snap = JSON.parse(snap); } catch { snap = null; }
            }
            const stored = { ...snap?.authoringMeta, ...snap?.archiveMetadata, ...snap?.canonicalMeta, ...snap };
            const metadata = { ...stored, ...question };
            const primary = typeFieldsFor(question), fallback = typeFieldsFor(snap);
            fallback.problemTypeKey = text(bridge?.type_key) || fallback.problemTypeKey;
            fallback.templateKey = text(bridge?.template_key) || fallback.templateKey;
            const compatible = (!primary.problemTypeKey || !fallback.problemTypeKey || primary.problemTypeKey === fallback.problemTypeKey) &&
                (!primary.templateKey || !fallback.templateKey || primary.templateKey === fallback.templateKey);
            // Keep source classification together. Old assignment tags or a
            // camelCase alias must not replace a different current source type.
            const typeFields = Object.fromEntries(Object.keys(primary).map(key => [key,
                primary[key] || (compatible ? fallback[key] : undefined)]));
            const result = {
                no, questionUid: text(bridge?.source_question_uid || question?.questionUid),
                sourceFile: fileKey(bridge?.source_archive_file) || text(metadata.sourceFile || snap?.sourceIdentity?.normalizedSourceFile) || pack.assignment.file,
                unit: text(question?.standardUnit || question?.standard_unit || question?.unit || bridge?.standard_unit || stored.standardUnit || stored.standard_unit || stored.unit),
                difficulty: level(question?.difficultyBucket) ?? level(bridge?.difficulty) ?? level(stored.difficultyBucket ?? stored.difficulty),
                essay: metadata.questionType ? metadata.questionType === '서술형' : null,
                problemTypeKey: text(typeFields.problemTypeKey), templateKey: text(typeFields.templateKey),
                tags: list(typeFields.tags), subUnit: text(typeFields.subUnit), type: text(typeFields.type),
                method: text(typeFields.method), sourceKind: primary.sourceKind || fallback.sourceKind,
                generatedUid: primary.generatedUid || fallback.generatedUid, sourceMatched: Boolean(question)
            };
            result.type = Diagnostic.getQuestionTypeLabel(result, labelOf);
            return result;
        });
    }

    function marksFor(session, total) {
        const marks = new Array(total).fill('unchecked');
        const byNo = by(session.items, row => count(row.order_no));
        for (const [no, rows] of byNo) {
            if (no < 1 || no > total || rows.length !== 1) continue;
            const result = text(rows[0].result_status).toLowerCase();
            if (['correct', 'wrong', 'partial'].includes(result)) marks[no - 1] = result;
        }
        if (session.items.length || ['complete', 'provisional'].includes(session.scoring_status)) return marks;
        const numbers = session.wrongs.map(row => count(text(row.question_id).replace(/^q0*/i, '')));
        const wrong = new Set(numbers.filter(no => no && no <= total));
        // Legacy OMR stores wrong numbers only. Infer the rest only when its
        // recorded question count and rounded OMR rate reconcile exactly.
        const complete = total > 0 && session.recordedCount === total && wrong.size === numbers.length &&
            session.score === Math.round(100 * (total - wrong.size) / total);
        return marks.map((_, index) => wrong.has(index + 1) ? 'wrong' : complete ? 'correct' : 'unchecked');
    }

    function analyzeStudent(pack, session, bank, labelOf) {
        const totalQuestions = pack.assignment.count || session.count;
        const countMismatch = Boolean(session.recordedCount && totalQuestions !== session.recordedCount);
        const questions = questionsFor(pack, bank, totalQuestions, countMismatch ? [] : session.items, labelOf);
        const marks = countMismatch ? questions.map(() => 'unchecked') : marksFor(session, questions.length);
        const report = Diagnostic.computeDiagnosticReport({
            questions,
            responses: marks.map((result, index) => ({ no: index + 1, result })),
            labelOf
        });
        const wrongs = questions.filter((q, i) => ['wrong', 'partial'].includes(marks[i]));
        const types = [...by(wrongs, q => q.type)]
            .map(([label, items]) => ({ label, nos: items.map(q => q.no), method: items[0].method,
                problemTypeKeys: [...new Set(items.map(q => q.problemTypeKey).filter(Boolean))],
                templateKeys: [...new Set(items.map(q => q.templateKey).filter(Boolean))] }))
            .sort((a, b) => b.nos.length - a.nos.length || a.nos[0] - b.nos[0]);
        const { correct, wrong, partial = 0, unchecked, total } = report.totals;
        const checked = correct + wrong + partial;
        const strongUnits = report.byUnit.groups.filter(unit => unit.key && !unit.key.includes('미분류') &&
            unit.total >= 3 && unit.unchecked === 0 && unit.correct * 4 >= unit.total * 3);
        strongUnits.sort((a, b) => b.correct / b.total - a.correct / a.total || b.total - a.total);
        const strength = strongUnits[0];
        const wholeUnit = strength?.total === total ? strength.key + ' ' : '';
        const partialResult = partial ? ' 부분득점 ' + partial + '문항을 포함합니다.' : checked === 1 && wrong === 1 ? '' : correct === checked
            ? ' 확인된 문항은 모두 맞혔습니다.'
            : correct ? ' 이 중 ' + correct + '문항을 맞혔습니다.' : ' 확인된 문항은 모두 오답입니다.';
        const facts = !checked ? '채점 기록이 아직 없습니다.' : unchecked
            ? '전체 ' + total + '문항 중 ' + checked + '문항의 채점 결과만 확인되었습니다.' + partialResult
            : wholeUnit + total + '문항 중 ' + correct + '문항을 맞혔습니다.' + (partial ? ' 부분득점은 ' + partial + '문항입니다.' : '');
        const review = types[0];
        const next = review ? '오답으로 확인된 ' + review.nos[0] +
            '번은 풀이 과정을 함께 살펴보면 좋겠습니다.' : '';
        const strengthText = strength && !wholeUnit && strength.total !== checked ? strength.key + '에서는 ' + strength.total + '문항 중 ' +
            strength.correct + '문항을 맞혔' : '';
        const observation = strengthText ? strengthText + (next ? '고, ' + next : '습니다.') : next;
        const summary = [facts, observation].filter(Boolean).join(' ');
        return { pack, session, questions, marks, report, types, summary, next, parentCopyVersion: 1 };
    }

    function parentMessage(group, entry, memo) {
        const heading = entry.parentCopyVersion === 1 && text(group.title) ? text(group.title) + ' 결과입니다.' : '';
        const summary = entry.summary || (entry.parentCopyVersion === 1 ? '채점 기록이 아직 없습니다.' : '');
        return [heading, summary, text(memo) ? memo : ''].filter(Boolean).join('\n');
    }

    function aggregate(packs) {
        const entries = packs.flatMap(pack => pack.submitted.filter(row => !row.archived).map(session => ({ pack, session })));
        const groups = by(entries, row => row.session.studentId);
        const duplicateCount = [...groups.values()].filter(group => group.length !== 1).length;
        const unique = [...groups.values()].filter(group => group.length === 1).map(group => group[0]);
        const n = packs[0]?.assignment.count || 0;
        const questions = Array.from({ length: n }, (_, index) => ({ no: index + 1, correct: 0, wrong: 0 }));
        let completeCount = 0;
        let correctSum = 0;
        let provisionalCount = 0;
        const officialScores = [];
        for (const { pack, session } of unique) {
            if (session.count !== n || pack.assignment.count !== n) continue;
            if (session.scoring_status === 'provisional') provisionalCount++;
            else if (Number.isFinite(session.score)) officialScores.push(session.score);
            const marks = marksFor(session, n);
            if (n && marks.every(mark => mark !== 'unchecked')) {
                completeCount++;
                correctSum += marks.filter(mark => mark === 'correct').length;
            }
            marks.forEach((mark, index) => {
                if (['correct', 'wrong', 'partial'].includes(mark)) questions[index][mark] = (questions[index][mark] || 0) + 1;
            });
        }
        const average = completeCount > 0 ? 100 * correctSum / (completeCount * n) : null;
        const averageScore = officialScores.length ? Math.round(100 * officialScores.reduce((sum, score) => sum + score, 0) / officialScores.length) / 100 : null;
        return { students: unique.length, duplicateCount, completeCount, provisionalCount, average, averageScore, questions };
    }

    function profile(bank) {
        if (!Array.isArray(bank) || !bank.length) return null;
        const stages = [0, 0, 0, 0, 0, 0];
        for (const row of bank) stages[level(row?.difficultyBucket) || 0]++;
        return { total: bank.length, stages, hard: stages[4] + stages[5] };
    }

    function sourceQuestions(bank, labelFor, sourceFile = '') {
        return list(bank).map((row, index) => {
            const metadata = row || {};
            const cap = Grading?.displayPointsX100(metadata);
            const points = cap == null ? null : cap / 100;
            const id = text(metadata.questionNo ?? metadata.no ?? metadata.number ?? metadata.id);
            const simpleNumber = /^(?:Q)?(\d+)(?:번)?$/i.exec(id);
            return {
                no: simpleNumber ? String(Number(simpleNumber[1])) : id || String(index + 1),
                difficulty: level(metadata.difficultyBucket), points: Number.isFinite(points) && points > 0 ? points : null,
                form: text(metadata.questionType), unit: text(metadata.standardUnit || metadata.standard_unit || metadata.unit),
                type: Diagnostic.getQuestionTypeLabel(sourceFile ? { ...metadata, sourceFile } : metadata, labelFor),
                method: text(metadata.primaryMethod || metadata.method), decisive: text(metadata.decisiveStep)
            };
        });
    }

    function appendixRows(rows, rates) {
        return rows.map(({ no, difficulty, unit, type, correctRate }, index) => ({
            no, difficulty, unit, type,
            ...(rates ? { correctRate: rates.get(index + 1) ?? null } :
                correctRate !== undefined ? { correctRate } : {})
        }));
    }

    function publicationSnapshot(group, entry, bank, previous, memo, appendix) {
        const { session, pack, questions, marks, report, types, summary, next, parentCopyVersion } = entry;
        const selected = (value, keys) => Object.fromEntries(keys.map(key => [key, value[key]]));
        // Persist only this student's printable data, never the class payload,
        // executable source bank, HTML, or another student's results.
        return JSON.parse(JSON.stringify({
            schema_version: 2,
            group: selected(group, ['file', 'title', 'kind', 'year', 'previousFile']),
            entry: {
                session: {
                    ...selected(session, ['id', 'studentId', 'name', 'date', 'archived', 'score', 'scoring_status', 'earned_x100', 'missing_count']),
                    school_exam_score: session.school_exam_score ?? null,
                    school_exam_score_source: session.school_exam_score_source ?? null
                },
                pack: { assignment: selected(pack.assignment, ['id', 'classId', 'file', 'className', 'date', 'count']) },
                questions: questions.map(question => selected(question, ['no', 'questionUid', 'unit', 'difficulty', 'essay',
                    'problemTypeKey', 'type', 'method', 'sourceMatched'])),
                marks, report: selected(report, ['totals', 'byLevel', 'byUnit', 'levelByUnit']),
                types, summary, next, parentCopyVersion
            },
            profiles: { current: profile(bank), previous: profile(previous) },
            memo: String(memo || ''),
            ...(appendix?.length ? { appendix: appendixRows(appendix) } : {})
        }));
    }

    return { examGroups, examIdentity, sourceQuestions, studentRoster, buildPack, questionsFor, marksFor, analyzeStudent, parentMessage, aggregate, profile, appendixRows, publicationSnapshot,
        getQuestionTypeLabel: Diagnostic.getQuestionTypeLabel, createTypeLabelOf: Diagnostic.createTypeLabelOf };
});
