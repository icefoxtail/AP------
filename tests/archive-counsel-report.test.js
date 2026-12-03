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

test('학교·학년도·학년·학기·기말로 찾고, 학년 집계의 재배정은 회차를 명시해 고른다', () => {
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
    const selected = group.assignments.find(row => row.id === 'a');
    const grade = model.gradeAssignments(group, selected, new Map());
    assert.deepEqual(grade.map(entry => [entry.classId, entry.picked?.id]), [['A', 'a'], ['B', undefined]]);
    const exact = model.gradeAssignments(group, selected, new Map([['B', 'b2']]));
    assert.deepEqual(exact.map(entry => entry.picked?.id), ['a', 'b2']);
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
    assert.match(partialResult.summary, /^채점한 1문항 중 0문항을 맞혔습니다\. 틀린 2번부터/);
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
    assert.match(threshold.summary, /틀린 4번\(자료의 정리와 해석\)부터/);
    const low = analyze(['correct', 'correct', 'wrong', 'wrong']);
    assert.match(low.summary, /^4문항 중 2문항/);
    assert.doesNotMatch(low.summary, /에서는|다음 수업|확인하겠습니다/);
    const blank = analyze(['unchecked']);
    assert.equal(blank.summary, '');
    assert.equal(model.parentMessage(title, blank, ''), '중1 기말 결과입니다.');
    const memo = '  다시 볼 문제를 골랐습니다.\n풀이를 같이 읽어 보겠습니다. ';
    assert.equal(model.parentMessage(title, full, memo), '중1 기말 결과입니다.\n' + full.summary + '\n' + memo);
    assert.equal(model.parentMessage(title, { summary: '이전 문구' }, ''), '이전 문구');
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

test('학년은 중복 응시자를 빼고 문항마다 확인된 정오만 분모에 넣는다', () => {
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
