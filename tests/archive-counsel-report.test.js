const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const model = require('../apmath/js/archive-counsel-model.js');

const file = 'original/middle/m1/2final/26_왕운중_2학기_기말_중1_기출.js';
const assignmentRow = (id, classId, overrides = {}) => ({
    id, class_id: classId, exam_title: '왕운중 기말', archive_file: 'exams/' + file,
    question_count: 4, exam_date: '2026-12-03', class_name: classId, ...overrides
});
const session = (assignment, id, studentId, score) => ({
    id, assignment_id: assignment.id, class_id: assignment.class_id, student_id: studentId,
    score, exam_date: '2026-12-03', question_count: 4
});
const item = (row, no, result_status) => ({ session_id: row.id, assignment_id: row.assignment_id, order_no: no, result_status });
const payload = (assignment, sessions, items = [], wrongs = [], exclusions = []) => ({
    success: true, assignments: [assignment], sessions, result_items: items, wrong_answers: wrongs, exclusions,
    students: [{ id: 's1', name: '가학생' }, { id: 's2', name: '나학생' }],
    coverage: { scope: 'assignment', assignment_id: assignment.id }
});
const makePack = (row, response) => model.buildPack(response, model.examGroups([row])[0].assignments[0]);

test('학교·학년도·학년·학기·기말로 시험지를 찾고 출제 회차를 구분한다', () => {
    const a = assignmentRow('a', 'A');
    const b = assignmentRow('b', 'B');
    const b2 = assignmentRow('b2', 'B');
    const old = assignmentRow('old', 'C', { exam_date: '2026-11-21' });
    const cancelled = assignmentRow('cancel', 'D', { cancelled_at: '2026-12-03' });
    const [group] = model.examGroups([a, b, b2, old, cancelled]);
    assert.equal(group.title, '2026년 왕운중 중1 2학기 기말');
    assert.deepEqual([group.grade, group.school, group.year], ['중1', '왕운중', 2026]);
    assert.equal(group.previousFile, file.replace('/26_', '/25_'));
    assert.equal(group.assignments.length, 4);
    assert.deepEqual(group.assignments.filter(row => row.classId === 'B').map(row => row.id).sort(), ['b', 'b2']);
});

test('학생별 명단은 선택한 반의 해당 학년 재원생을 제출 전에도 보여주고 기존 결과를 유지한다', () => {
    const a = assignmentRow('a', 'A', { class_grade: '중1' });
    const pack = makePack(a, payload(a, [session(a, 'a1', 's1', 100), session(a, 'a2', 's1', 75),
        session(a, 'a3', 'old', 50)]));
    const db = {
        students: [
            { id: 's1', name: '가학생', grade: '중1' },
            { id: 's2', name: '나학생', grade: '중학교 1학년', status: '재원' },
            { id: 's3', name: '다학생', grade: '중1', status: '재원' },
            { id: 's4', name: '라마', grade: '중2' },
            { id: 's5', name: '마학생', grade: '중1', status: '휴원' },
            { id: 'old', name: '바학생' }
        ],
        class_students: ['s1', 's2', 's4', 's5'].map(student_id => ({ class_id: 'A', student_id }))
            .concat({ class_id: 'B', student_id: 's3' })
    };
    assert.deepEqual(model.studentRoster(pack.assignment, db, pack).map(row => [row.studentId, row.sessions.map(r => r.id)]),
        [['s1', ['a1', 'a2']], ['s2', []], ['old', ['a3']]]);
    const empty = makePack(a, payload(a, []));
    assert.deepEqual(model.studentRoster(empty.assignment, db, empty).map(row => row.studentId), ['s1', 's2']);
});

test('같은 파일·학생이라도 다른 배정 자료를 섞지 않고 0점과 부분 결과를 구별한다', () => {
    const a = assignmentRow('a', 'A');
    const b = assignmentRow('b', 'A');
    const first = session(a, 's-a', 's1', 50);
    const second = session(b, 's-b', 's1', 0);
    const zero = [1, 2, 3, 4].map(no => item(second, no, 'wrong'));
    const pack = makePack(b, payload(b, [first, second], [item(first, 1, 'correct'), ...zero]));
    assert.deepEqual(pack.submitted.map(row => row.id), ['s-b']);
    const result = model.analyzeStudent(pack, pack.submitted[0], []);
    assert.deepEqual(result.marks, ['wrong', 'wrong', 'wrong', 'wrong']);
    assert.equal(result.report.totals.correct, 0);
    assert.equal(result.report.totals.unchecked, 0);
    assert.match(result.summary, /4문항 중 0문항/);

    const partial = makePack(b, payload(b, [second], [zero[1]]));
    const partialResult = model.analyzeStudent(partial, partial.submitted[0], []);
    assert.equal(partialResult.report.totals.total, 4);
    assert.equal(partialResult.report.totals.unchecked, 3);
    assert.deepEqual(partialResult.marks, ['unchecked', 'wrong', 'unchecked', 'unchecked']);
    assert.equal(partialResult.summary, '전체 4문항 중 1문항의 채점 결과만 확인되었습니다. 오답으로 확인된 2번은 풀이 과정을 함께 살펴보면 좋겠습니다.');
    assert.doesNotMatch(partialResult.summary, /4문항 중 0문항|계산 실수|개념 부족/);
    assert.throws(() => makePack(b, payload(a, [first])), /선택한 출제 결과/);
});

test('학부모 문구는 확인한 강점만 짚고 선생님 의견을 원문으로 붙인다', () => {
    const a = assignmentRow('a', 'A');
    const attempt = session(a, 'full-score', 's1', 100);
    const bank = Array.from({ length: 4 }, () => ({ standardUnit: '자료의 정리와 해석' }));
    const analyze = statuses => {
        const pack = makePack(a, payload(a, [attempt], statuses.map((status, index) => item(attempt, index + 1, status))));
        return model.analyzeStudent(pack, pack.submitted[0], bank);
    };
    const title = { title: '중1 기말' };
    const full = analyze(['correct', 'correct', 'correct', 'correct']);
    assert.equal(full.summary, '자료의 정리와 해석 4문항 중 4문항을 맞혔습니다.');
    const threshold = analyze(['correct', 'correct', 'correct', 'wrong']);
    assert.match(threshold.summary, /^자료의 정리와 해석 4문항 중 3문항/);
    assert.equal(threshold.next, '오답으로 확인된 4번은 풀이 과정을 함께 살펴보면 좋겠습니다.');
    assert.match(threshold.summary, /오답으로 확인된 4번은 풀이 과정을 함께 살펴보면 좋겠습니다\./);
    assert.doesNotMatch(threshold.next, /자료의 정리와 해석/);
    const low = analyze(['correct', 'correct', 'wrong', 'wrong']);
    assert.match(low.summary, /^4문항 중 2문항/);
    assert.doesNotMatch(low.summary, /에서는|다음 수업|확인하겠습니다/);
    const blank = analyze(['unchecked']);
    assert.equal(blank.summary, '채점 기록이 아직 없습니다.');
    assert.equal(model.parentMessage(title, blank, ''), '중1 기말 결과입니다.\n채점 기록이 아직 없습니다.');
    const memo = '  다시 볼 문제를 골랐습니다.\n풀이를 같이 읽어 보겠습니다. ';
    assert.equal(model.parentMessage(title, full, memo), '중1 기말 결과입니다.\n' + full.summary + '\n' + memo);
    assert.equal(model.parentMessage(title, { summary: '이전 문구' }, ''), '이전 문구');
});

test('부분 채점은 확인 범위와 정오만 설명하고 같은 수치를 강점으로 반복하지 않는다', () => {
    const a = assignmentRow('partial', 'A');
    const attempt = session(a, 'partial-result', 's1', null);
    const bank = [
        { standardUnit: '평면도형' }, { standardUnit: '평면도형' },
        { standardUnit: '평면도형' }, { standardUnit: '자료의 정리' }
    ];
    const analyze = statuses => {
        const pack = makePack(a, payload(a, [attempt], statuses.map((status, index) => item(attempt, index + 1, status))));
        return model.analyzeStudent(pack, pack.submitted[0], bank);
    };
    const knownCorrect = analyze(['correct', 'correct', 'correct']);
    assert.equal(knownCorrect.summary, '전체 4문항 중 3문항의 채점 결과만 확인되었습니다. 확인된 문항은 모두 맞혔습니다.');
    const mixed = analyze(['correct', 'wrong']);
    assert.match(mixed.summary, /^전체 4문항 중 2문항의 채점 결과만 확인되었습니다\. 이 중 1문항을 맞혔습니다\./);
    const knownWrong = analyze(['wrong', 'wrong']);
    assert.match(knownWrong.summary, /확인된 문항은 모두 오답입니다\./);
    const strongAndWrong = analyze(['correct', 'correct', 'correct', 'wrong']);
    assert.match(strongAndWrong.summary, /평면도형에서는 3문항 중 3문항을 맞혔고, 오답으로 확인된 4번은 풀이 과정을 함께 살펴보면 좋겠습니다\./);
    for (const entry of [knownCorrect, mixed, knownWrong, strongAndWrong]) {
        assert.doesNotMatch(entry.summary, /개념 부족|계산 실수|시간 부족|다음 수업|확인하겠습니다/);
        assert.equal(entry.parentCopyVersion, 1);
    }
});

test('복사문은 PDF의 빈 기록 안내와 일치하고 저장된 총평·의견은 다시 쓰지 않는다', () => {
    const a = assignmentRow('saved', 'A');
    const attempt = session(a, 'saved-result', 's1', null);
    const pack = makePack(a, payload(a, [attempt]));
    const entry = model.analyzeStudent(pack, pack.submitted[0], []);
    const group = model.examGroups([a])[0];
    const storedBlank = { ...entry, summary: '' };
    const ctx = vm.createContext({ ArchiveCounselModel: model });
    vm.runInContext(readFileSync(require.resolve('../apmath/js/archive-counsel-view.js'), 'utf8'), ctx);
    const html = ctx.ArchiveCounselView.attemptPage(group, storedBlank, '', false);
    const message = model.parentMessage(group, storedBlank, '');
    assert.match(html, /채점 기록이 아직 없습니다\./);
    assert.match(message, /채점 기록이 아직 없습니다\./);
    assert.equal(storedBlank.summary, '');

    const originalSummary = '  저장 당시 선생님이 확인한 문구입니다.\n이 문구를 보존합니다. ';
    const memo = '  조건을 표시해 보았습니다.\n\n풀이를 함께 살펴보았습니다. ';
    const saved = model.publicationSnapshot(group, { ...entry, summary: originalSummary }, [], [], memo);
    assert.equal(saved.entry.summary, originalSummary);
    assert.equal(saved.memo, memo);
    assert.equal(model.parentMessage(saved.group, saved.entry, saved.memo), group.title + ' 결과입니다.\n' + originalSummary + '\n' + memo);
});

test('옛 OMR은 저장된 문항 수와 점수, 오답 수가 맞을 때만 나머지를 정답으로 본다', () => {
    const a = assignmentRow('a', 'A');
    const first = session(a, 's-a', 's1', 75);
    const wrong = [{ session_id: first.id, question_id: '2' }];
    const pack = makePack(a, payload(a, [first], [], wrong));
    const [row] = pack.submitted;
    assert.deepEqual(model.marksFor(row, 4), ['correct', 'wrong', 'correct', 'correct']);
    assert.deepEqual(model.marksFor({ ...row, score: null }, 4), ['unchecked', 'wrong', 'unchecked', 'unchecked']);
    assert.deepEqual(model.marksFor({ ...row, recordedCount: 0 }, 4), ['unchecked', 'wrong', 'unchecked', 'unchecked']);
});

test('반별 집계는 중복 응시자를 빼고 문항마다 확인된 정오만 분모에 넣는다', () => {
    const a = assignmentRow('a', 'A');
    const b = assignmentRow('b', 'B');
    const a1 = session(a, 'a1', 's1', 0);
    const b1 = session(b, 'b1', 's1', 100);
    const b2 = session(b, 'b2', 's2', 100);
    const left = makePack(a, payload(a, [a1], [item(a1, 1, 'wrong')]));
    const right = makePack(b, payload(b, [b1, b2], [item(b1, 1, 'correct'), item(b2, 2, 'correct')]));
    const grade = model.aggregate([left, right]);
    assert.equal(grade.duplicateCount, 1);
    assert.equal(grade.students, 1);
    assert.equal(grade.average, null);
    assert.deepEqual(grade.questions.slice(0, 2), [{ no: 1, correct: 0, wrong: 0 }, { no: 2, correct: 1, wrong: 0 }]);
});

test('왕운중 중1 실제 기출의 두 판본을 사용하고 결과 문구·오답 표시를 함께 출력한다', () => {
    const load = name => {
        const window = {};
        vm.runInNewContext(readFileSync(require.resolve('../archive/exams/' + name), 'utf8'), { window });
        return window.questionBank;
    };
    const bank = load(file);
    const previous = load(file.replace('/26_', '/25_'));
    assert.equal(model.profile(bank).hard, 7);
    assert.equal(model.profile(previous).hard, 3);
    const a = assignmentRow('a', 'A', { question_count: bank.length });
    const saved = { ...session(a, 'a1', 's1', 96), question_count: bank.length };
    const pack = makePack(a, payload(a, [saved], bank.map((_, i) => item(saved, i + 1, i === 10 ? 'wrong' : 'correct'))));
    const entry = model.analyzeStudent(pack, pack.submitted[0], bank);
    assert.equal(entry.questions[10].difficulty, 5);
    assert.deepEqual(entry.types[0].nos, [11]);
    assert.match(entry.summary, /23문항 중 22문항/);
    const ctx = vm.createContext({ ArchiveCounselModel: model });
    vm.runInContext(readFileSync(require.resolve('../apmath/js/archive-counsel-view.js'), 'utf8'), ctx);
    const group = model.examGroups([a])[0];
    const first = ctx.ArchiveCounselView.attemptPage(group, entry, '<memo>', false);
    const second = ctx.ArchiveCounselView.examPage(group, entry, bank, previous, false);
    assert.match(first, /&lt;memo&gt;/);
    assert.match(first, /단원 × 난도/);
    assert.match(second, /3 \/ 24 → 7 \/ 23문항/);
    assert.match(second, /11번 오답, 난도 5단계/);
    assert.match(first, /이번 시험에서 확인한 점/);
    assert.doesNotMatch(first, /class="ac-facts"/);
    assert.match(second, /4~5단계 문항은 3, 7, 8, 11, 12, 20, 21번에 나왔습니다/);
    assert.doesNotMatch(second, /시간이 줄어들|풀이 부담이 컸던 구간/);
    const legacy = ctx.ArchiveCounselView.examPage(group, { ...entry, parentCopyVersion: undefined }, bank, previous, false);
    assert.match(legacy, /7문항 중 5문항이 14번/);
});

test('미출제 시험지까지 등록 목록에 포함하고 동일 시험의 전년 자료만 연결한다', () => {
    const prior = file.replace('/26_', '/25_').replace('_기출.js', '_수학.js');
    const published = { file, year: 2026, school: '왕운중', grade: '중1', semester: '2', examType: 'final',
        subject: '중1 수학', identityTitle: '26 왕운중', qCount: 23 };
    const currentRows = [
        published, { ...published, file: prior, year: 2025, qCount: 24 },
        { ...published, file: 'types/middle/유형(1).js', school: '', year: null }
    ];
    const groups = model.examGroups([], [], currentRows);
    assert.equal(groups.length, 3);
    assert.deepEqual(groups.find(group => group.file === file).assignments, []);
    assert.equal(groups.find(group => group.file === file).previousFile, prior);
    assert.equal(groups.find(group => group.file === file).count, 23);
    assert.equal(groups.find(group => group.file.endsWith('유형(1).js')).kind, '유형 자료');
    assert.equal(model.examGroups([], [], [published, { ...currentRows[1], subject: '다른 과목' }])[0].previousFile, '');
});

test('원본 분석표가 학생 데이터 없이 문항 순서대로 나오고 누락값을 지어내지 않는다', () => {
    const bank = [
        { id: 'Q09', difficultyBucket: 4, points: 5.5, standardUnit: '평면도형', problemTypeKey: 'PT_1', primaryMethod: '각도를 구한다', decisiveStep: '<핵심>' },
        { id: '서술형 1', subUnit: '확률', content: '다음 확률을 구하시오. (4점)', questionType: '서술형' },
        { level: '상' }
    ];
    const source = model.sourceQuestions(bank, key => key === 'PT_1' ? '원의 각' : '');
    assert.deepEqual(source.map(q => [q.no, q.difficulty, q.points]), [['9', 4, 5.5], ['서술형 1', null, 4], ['3', null, null]]);
    const ctx = vm.createContext({ ArchiveCounselModel: model });
    vm.runInContext(readFileSync(require.resolve('../apmath/js/archive-counsel-view.js'), 'utf8'), ctx);
    const html = ctx.ArchiveCounselView.sourcePaper({ title: '왕운중 기말', kind: '학교 기출', year: 2026 }, bank, null, () => '원의 각');
    assert.match(html, /시험지별 분석/);
    assert.match(html, /4·5단계 1문항/);
    assert.match(html, /원의 각/);
    assert.match(html, /&lt;핵심&gt;/);
    assert.match(html, /배점 확인<\/span><b>2 \/ 3/);
    assert.doesNotMatch(html, /총 배점/);
    assert.equal((html.match(/<tr><th scope="row">/g) || []).length, 3);
});

test('모든 자료 종류의 원본·학생·부록·반·학년표가 같은 세부 유형을 표시한다', () => {
    const labelOf = model.createTypeLabelOf({
        problemTypes: [
            { problemTypeKey: 'PT_GEOMETRY', canonicalLabelKo: '도형의 성질' },
            { problemTypeKey: 'PT_ALGEBRA', canonicalLabelKo: '방정식' }
        ],
        templates: [
            { templateKey: 'TPL_SECTOR', parentProblemTypeKey: 'PT_GEOMETRY', canonicalLabelKo: '부채꼴의 측정' },
            { templateKey: 'TPL_POLYGON', parentProblemTypeKey: 'PT_GEOMETRY', canonicalLabelKo: '다각형의 내각과 외각' },
            { templateKey: 'TPL_EQUATION', parentProblemTypeKey: 'PT_ALGEBRA', canonicalLabelKo: '이차방정식의 실근' }
        ]
    });
    const bank = [
        { id: 1, problemTypeKey: 'PT_GEOMETRY', templateKey: 'TPL_SECTOR', tags: ['부채꼴 넓이', '호의 길이'], primaryMethod: '부채꼴의 넓이와 호의 길이를 구한다' },
        { id: 2, problemTypeKey: 'PT_GEOMETRY', templateKey: 'TPL_POLYGON' },
        { id: 3, problemTypeKey: 'PT_ALGEBRA', templateKey: 'TPL_EQUATION', tags: ['이차방정식', '판별식'] },
        { id: 4, problemTypeKey: 'PT_UNLISTED', subUnit: '자료의 해석' }
    ].map(q => ({ standardUnit: '수학', difficultyBucket: 3, ...q }));
    const expected = ['부채꼴 넓이 · 호의 길이', '다각형의 내각과 외각', '이차방정식의 실근', '자료의 해석'];
    const original = JSON.stringify(bank);
    const source = model.sourceQuestions(bank, labelOf);
    assert.deepEqual(source.map(row => row.type), expected);
    const appendix = model.appendixRows(source);
    assert.deepEqual(appendix.map(row => row.type), expected);
    assert.ok(appendix.every(row => !Object.hasOwn(row, 'appendixType')));
    assert.deepEqual(model.appendixRows(appendix), appendix);
    const ctx = vm.createContext({ ArchiveCounselModel: model });
    vm.runInContext(readFileSync(require.resolve('../apmath/js/archive-counsel-view.js'), 'utf8'), ctx);
    for (const kind of ['original', 'similar', 'types', 'textbooks']) {
        const a = assignmentRow(kind, 'A', { archive_file: 'exams/' + kind + '/middle/m1/test.js' });
        const attempt = session(a, kind + '-result', 's1', 0);
        const pack = makePack(a, payload(a, [attempt], bank.map((_, i) => item(attempt, i + 1, 'wrong'))));
        const group = model.examGroups([a])[0];
        const entry = model.analyzeStudent(pack, pack.submitted[0], bank, labelOf);
        assert.deepEqual(entry.questions.map(q => q.type), expected, kind);
        assert.deepEqual(entry.report.questions.map(q => q.typeLabel), expected, kind + ' diagnostic data');
        assert.deepEqual(entry.questions.map(q => q.problemTypeKey), bank.map(q => q.problemTypeKey));
        assert.deepEqual(entry.questions.map(q => q.templateKey), bank.map(q => q.templateKey || ''));
        assert.deepEqual(entry.types.map(row => row.label), expected);
        assert.deepEqual(entry.types[0].problemTypeKeys, ['PT_GEOMETRY']);
        assert.deepEqual(entry.types[0].templateKeys, ['TPL_SECTOR']);
        assert.equal(entry.report.byProblemType.groups.find(row => row.key === 'PT_GEOMETRY').total, 2);
        const sourceHtml = ctx.ArchiveCounselView.sourcePaper(group, bank, null, labelOf);
        const appendixHtml = ctx.ArchiveCounselView.analysisAppendix(group, appendix);
        const studentHtml = ctx.ArchiveCounselView.attemptPage(group, entry, '', false);
        for (const label of expected) {
            assert.ok(sourceHtml.includes(label));
            assert.ok(appendixHtml.includes(label));
        }
        for (const label of expected.slice(0, 3)) assert.ok(studentHtml.includes(label));
        for (const view of ['반별', '학년별']) {
            const html = ctx.ArchiveCounselView.groupPaper(group, view, '', model.aggregate([pack]), pack, bank, labelOf);
            for (const label of expected) assert.ok(html.includes(label), kind + ' ' + view + ' ' + label);
        }
    }
    assert.equal(JSON.stringify(bank), original);
});

test('편집 시험지는 보관 메타의 세부 유형을 쓰고 발행본은 표시명만 기존 스키마에 담는다', () => {
    const labelOf = model.createTypeLabelOf({
        problemTypes: [{ problemTypeKey: 'PT_GEOMETRY', canonicalLabelKo: '도형의 성질' }],
        templates: [{ templateKey: 'TPL_SECTOR', parentProblemTypeKey: 'PT_GEOMETRY', canonicalLabelKo: '부채꼴의 측정' }]
    });
    const a = assignmentRow('mixed', 'A', { archive_file: 'MIXED:counsel', source_type: 'mixed', question_count: 2 });
    const attempt = { ...session(a, 'mixed-result', 's1', 0), question_count: 2 };
    const result = payload(a, [attempt], [item(attempt, 1, 'wrong'), {
        ...item(attempt, 2, 'wrong'), metadata_json: JSON.stringify({ archiveMetadata: {
            typeKey: 'PT_GEOMETRY', templateKey: 'TPL_SECTOR', standardUnit: '평면도형', tags: []
        } })
    }]);
    result.assignment_questions = [{ assignment_id: a.id, order_no: 1, metadata_json: JSON.stringify({ canonicalMeta: {
        problemTypeKey: 'PT_GEOMETRY', templateKey: 'TPL_SECTOR', standardUnit: '평면도형',
        tags: ['부채꼴 넓이', '호의 길이'], primaryMethod: '부채꼴의 넓이와 호의 길이를 구한다'
    } }) }];
    const pack = makePack(a, result);
    const group = model.examGroups([a])[0];
    const unrelated = [{ subUnit: '다른 시험 유형' }, { subUnit: '다른 시험 유형' }];
    const entry = model.analyzeStudent(pack, pack.submitted[0], unrelated, labelOf);
    assert.deepEqual(entry.questions.map(q => q.type), ['부채꼴 넓이 · 호의 길이', '부채꼴의 측정']);
    assert.deepEqual(entry.report.questions.map(q => q.typeLabel), entry.questions.map(q => q.type));
    assert.ok(entry.questions.every(q => q.templateKey === 'TPL_SECTOR' && !q.sourceMatched));
    const ctx = vm.createContext({ ArchiveCounselModel: model });
    vm.runInContext(readFileSync(require.resolve('../apmath/js/archive-counsel-view.js'), 'utf8'), ctx);
    const groupHtml = ctx.ArchiveCounselView.groupPaper(group, '반별', '', model.aggregate([pack]), pack, unrelated, labelOf);
    assert.match(groupHtml, /부채꼴 넓이 · 호의 길이/);
    assert.match(groupHtml, /부채꼴의 측정/);
    assert.doesNotMatch(groupHtml, /다른 시험 유형/);
    const snapshot = model.publicationSnapshot(group, entry, null, null, '  원문 의견  ');
    assert.deepEqual(snapshot.entry.questions.map(q => q.type), entry.questions.map(q => q.type));
    assert.ok(snapshot.entry.questions.every(q => !Object.hasOwn(q, 'templateKey') && !Object.hasOwn(q, 'tags')));
    assert.equal(snapshot.memo, '  원문 의견  ');
    snapshot.entry.questions[0].type = '발행 당시 유형명';
    snapshot.entry.types[0].label = '발행 당시 유형명';
    const html = ctx.ArchiveCounselView.attemptPage(snapshot.group, snapshot.entry, snapshot.memo, false);
    assert.match(html, /발행 당시 유형명/);
    assert.equal(snapshot.entry.questions[0].type, '발행 당시 유형명');
});

test('현재 원본의 분류 별칭과 배정 당시 다른 유형의 태그를 섞지 않는다', () => {
    const labelOf = model.createTypeLabelOf({
        problemTypes: [{ problemTypeKey: 'PT_A', canonicalLabelKo: '다각형' }, { problemTypeKey: 'PT_B', canonicalLabelKo: '부채꼴' }],
        templates: [{ templateKey: 'TPL_A', parentProblemTypeKey: 'PT_A', canonicalLabelKo: '다각형의 내각' },
            { templateKey: 'TPL_B', parentProblemTypeKey: 'PT_B', canonicalLabelKo: '부채꼴의 넓이' }]
    });
    const bank = [{ id: 1, type_key: 'PT_B', template_key: 'TPL_B' }, { id: 2, metadata: { templateKey: 'TPL_B' } }];
    const a = assignmentRow('changed-source', 'A', { question_count: 2 });
    const attempt = { ...session(a, 'changed-source-result', 's1', 0), question_count: 2 };
    const result = payload(a, [attempt], [item(attempt, 1, 'wrong'), item(attempt, 2, 'wrong')]);
    result.assignment_questions = [1, 2].map(no => ({ assignment_id: a.id, order_no: no, type_key: 'PT_A',
        metadata_json: JSON.stringify({ problemTypeKey: 'PT_A', templateKey: 'TPL_A',
            tags: ['다각형 내각', '다각형 외각'], primaryMethod: '다각형의 각을 구한다' }) }));
    const original = JSON.stringify([bank, result.assignment_questions]);
    const pack = makePack(a, result);
    const entry = model.analyzeStudent(pack, pack.submitted[0], bank, labelOf);
    assert.deepEqual(entry.questions.map(q => q.type), ['부채꼴의 넓이', '부채꼴의 넓이']);
    assert.deepEqual(entry.report.questions.map(q => q.typeLabel), entry.questions.map(q => q.type));
    assert.deepEqual(entry.questions.map(q => q.problemTypeKey), ['PT_B', '']);
    assert.ok(entry.questions.every(q => q.templateKey === 'TPL_B' && q.tags.length === 0));
    assert.deepEqual(entry.questions.map(q => q.type), model.sourceQuestions(bank, labelOf).map(q => q.type));
    assert.equal(JSON.stringify([bank, result.assignment_questions]), original);
});
