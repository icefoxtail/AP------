(function (root, factory) {
    const node = typeof module === 'object' && module.exports;
    const diagnostic = node ? require('../../archive/assessment/diagnostic-report-data.js') : root.DiagnosticReportData;
    const model = factory(diagnostic);
    if (node) module.exports = model;
    else root.ArchiveCounselModel = model;
})(globalThis, function (Diagnostic) {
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
        return /^(?:original|similar)\/[\p{L}\p{N}_+./ -]+\.js$/u.test(path) && !path.split('/').includes('..') ? path : '';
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

    function examGroups(rows, classes = []) {
        const classById = new Map(list(classes).map(row => [text(row.id), row]));
        const assignments = new Map();
        for (const row of list(rows)) {
            const id = text(row.id);
            const classId = text(row.class_id);
            const file = fileKey(row.archive_file);
            if (!id || !classId || !file || row.cancelled_at || row.replacement_assignment_id) continue;
            if (file.startsWith('MIXED:') && !row.archive2_write_key && !row.saved_paper_id && row.source_type !== 'mixed') continue;
            const cls = classById.get(classId);
            assignments.set(id, {
                id, classId, file, date: day(row.exam_date), stamp: text(row.updated_at || row.created_at),
                count: count(row.question_count), className: text(row.class_name || cls?.name) || '반',
                grade: text(row.class_grade || cls?.grade), title: text(row.exam_title) || '아카이브 출제 시험'
            });
        }
        const groups = [];
        for (const [file, members] of by([...assignments.values()], row => row.file)) {
            members.sort((a, b) => b.date.localeCompare(a.date) || b.stamp.localeCompare(a.stamp) || a.className.localeCompare(b.className, 'ko'));
            const exam = examIdentity(file);
            groups.push({
                file, title: exam?.title || members[0].title, grade: exam?.grade || members[0].grade,
                school: exam?.school || '', previousFile: exam?.previousFile || '', year: exam?.year || null, assignments: members
            });
        }
        return groups.sort((a, b) => b.assignments[0].date.localeCompare(a.assignments[0].date) || a.title.localeCompare(b.title, 'ko'));
    }

    function gradeAssignments(group, selected, overrides) {
        // A dated original is directly assigned in archive order. A composed
        // paper needs form-level identity before it may be pooled between classes.
        const sameWave = selected.file.startsWith('original/') && selected.date && selected.count
            ? group.assignments.filter(row => row.date === selected.date && row.count === selected.count)
            : [selected];
        return [...by(sameWave, row => row.classId)].map(([classId, options]) => {
            const picked = options.find(row => row.id === overrides.get(classId))
                || (classId === selected.classId ? selected : options.length === 1 ? options[0] : null);
            return { classId, className: options[0].className, options, picked };
        });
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
            text(row.class_id) === assignment.classId && text(row.assignment_id) === assignment.id);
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

    function questionsFor(pack, bank, total = pack.assignment.count, items = []) {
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
            return {
                no, questionUid: text(bridge?.source_question_uid || question?.questionUid),
                unit: text(question?.standardUnit || bridge?.standard_unit || snap?.standardUnit),
                difficulty: level(question?.difficultyBucket) ?? level(bridge?.difficulty) ?? level(snap?.difficultyBucket),
                essay: question?.questionType ? question.questionType === '서술형' : null,
                problemTypeKey: text(bridge?.type_key || question?.problemTypeKey || snap?.problemTypeKey),
                type: text(question?.subUnit || question?.category || snap?.subUnit),
                method: text(question?.primaryMethod), sourceMatched: Boolean(question)
            };
        });
    }

    function marksFor(session, total) {
        const marks = new Array(total).fill('unchecked');
        const byNo = by(session.items, row => count(row.order_no));
        for (const [no, rows] of byNo) {
            if (no < 1 || no > total || rows.length !== 1) continue;
            const result = text(rows[0].result_status).toLowerCase();
            if (result === 'correct' || result === 'wrong') marks[no - 1] = result;
        }
        if (session.items.length) return marks;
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
        const questions = questionsFor(pack, bank, totalQuestions, countMismatch ? [] : session.items);
        const marks = countMismatch ? questions.map(() => 'unchecked') : marksFor(session, questions.length);
        const report = Diagnostic.computeDiagnosticReport({
            questions,
            responses: marks.map((result, index) => ({ no: index + 1, result })),
            labelOf
        });
        const wrongs = questions.filter((q, i) => marks[i] === 'wrong');
        const types = [...by(wrongs, q => labelOf?.(q.problemTypeKey) || q.type || q.unit || '유형 미분류')]
            .map(([label, items]) => ({ label, nos: items.map(q => q.no), method: items[0].method }))
            .sort((a, b) => b.nos.length - a.nos.length || a.nos[0] - b.nos[0]);
        const { correct, wrong, unchecked, total } = report.totals;
        const fullyKnown = report.byUnit.groups.filter(unit => unit.total >= 3 && unit.unchecked === 0 && unit.correct >= 1);
        fullyKnown.sort((a, b) => b.correct / b.total - a.correct / a.total || b.total - a.total);
        const strength = fullyKnown[0];
        const facts = countMismatch ? '출제 문항 수와 응시 기록의 문항 수가 달라 정오를 확인할 수 없습니다.' : total
            ? unchecked
                ? total + '문항 중 ' + (total - unchecked) + '문항을 확인했습니다. 확인한 문항은 정답 ' + correct + '개, 오답 ' + wrong + '개입니다.'
                : total + '문항 중 ' + correct + '문항을 맞혔습니다.'
            : '문항별 결과를 확인할 수 없습니다.';
        const next = types.length
            ? types[0].nos[0] + '번을 다시 보면서 풀이의 첫 단계와 근거를 함께 확인하겠습니다.'
            : unchecked || !total ? '' : '다음 수업에서는 이번 시험과 같은 유형을 새 조건에서도 풀 수 있는지 확인하겠습니다.';
        const summary = [facts, strength ? strength.key + '에서 ' + strength.total + '문항 중 ' + strength.correct + '문항을 맞혔습니다.' : '', next].filter(Boolean).join(' ');
        return { pack, session, questions, marks, report, types, summary, next };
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
        for (const { pack, session } of unique) {
            if (session.count !== n || pack.assignment.count !== n) continue;
            const marks = marksFor(session, n);
            if (n && marks.every(mark => mark !== 'unchecked')) {
                completeCount++;
                correctSum += marks.filter(mark => mark === 'correct').length;
            }
            marks.forEach((mark, index) => {
                if (mark === 'correct' || mark === 'wrong') questions[index][mark]++;
            });
        }
        const average = completeCount > 0 ? 100 * correctSum / (completeCount * n) : null;
        return { students: unique.length, duplicateCount, completeCount, average, questions };
    }

    function profile(bank) {
        if (!Array.isArray(bank) || !bank.length) return null;
        const stages = [0, 0, 0, 0, 0, 0];
        for (const row of bank) stages[level(row.difficultyBucket) || 0]++;
        return { total: bank.length, stages, hard: stages[4] + stages[5] };
    }

    return { examGroups, examIdentity, gradeAssignments, buildPack, questionsFor, marksFor, analyzeStudent, aggregate, profile };
});
