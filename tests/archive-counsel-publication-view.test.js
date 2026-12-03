const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const context = {};
runInNewContext(readFileSync(require.resolve('../apmath/js/archive-counsel-view.js'), 'utf8'), context);
const view = context.ArchiveCounselView;

test('상담 조회·저장 중에는 중복 보관을 막고 충돌한 의견을 확인할 수 있다', () => {
    for (const status of ['loading', 'saving', 'publishing', 'conflict']) {
        const html = view.counselToolbar({ status });
        assert.match(html, /data-ac-action="save" disabled/);
        assert.match(html, /data-ac-action="publish" disabled/);
    }
    const html = view.counselToolbar({ status: 'conflict', message: '<이전 의견>', subtext: '내 의견은 유지됩니다.' });
    assert.match(html, /data-ac-action="reload-draft"/);
    assert.match(html, /&lt;이전 의견&gt;/);
    assert.match(html, /내 의견은 유지됩니다/);
});

test('발행 번호가 없는 보관본은 날짜로 열고 원문을 복사·인쇄하거나 의견만 가져온다', () => {
    const publication = { id: '회차"1', createdAt: '2026-12-03T15:35:00Z' };
    const list = view.publicationList([publication]);
    assert.match(list, /data-value="회차&quot;1"/);
    assert.match(list, /00:35/);
    assert.doesNotMatch(list, /undefined|차 발행본/);
    const toolbar = view.publicationToolbar({ ...publication, canRestore: false });
    assert.match(toolbar, /data-ac-action="restore" disabled/);
    for (const action of ['current', 'copy', 'print']) assert.ok(toolbar.includes('data-ac-action="' + action + '"'));
});

test('학부모용 분석표는 지정된 열만 표시하고 미등록 값을 보존한다', () => {
    const group = { title: '학교 시험' };
    assert.equal(view.analysisAppendix(group, undefined), '');
    assert.equal(view.analysisAppendix(group, []), '');
    const html = view.analysisAppendix(group, [
        { no: '1', difficulty: null, unit: '', type: '<유형>', method: '교사용 풀이', decisive: '핵심 근거' },
        { no: '2', difficulty: 4, unit: '도형', type: '원주각', correctRate: 13 },
        { no: '3', difficulty: 2, unit: '도형', type: '삼각형' },
        { no: '4', difficulty: 5, unit: '자료', type: '누적도수' }
    ]);
    assert.match(html, /학부모 상담지 부록/);
    assert.match(html, /고난도 · 4~5단계<\/span><strong>2문항<\/strong>.*2번 · 4번/);
    assert.match(html, /ac-appendix-unit ac-unit-color-1">도형<\/span> <b>2문항/);
    assert.match(html, /ac-unit-color-2">자료<\/span>/);
    assert.match(html, /ac-source-level ac-level-4">4<\/span>/);
    assert.match(html, /<th scope="col">정답률<\/th>/);
    assert.match(html, /ac-appendix-rate">13%<\/td>/);
    assert.doesNotMatch(html, /학원 정답률|4\/30/);
    assert.match(html, /정답률은 학원의 동일 시험 채점 기록을 집계해 반올림한 값입니다/);
    assert.match(html, /—는 집계 기록이 없는 문항입니다/);
    assert.match(html, /ac-appendix-missing">미등록<\/span><\/td><td>&lt;유형&gt;<\/td><td class="ac-appendix-rate">—<\/td>/);
    assert.doesNotMatch(html, /교사용 풀이|핵심 근거|풀이 근거/);
});

test('발행본 인쇄는 당시 난도 자료가 없어도 현재 원본을 조회하지 않는다', () => {
    const entry = { session: { name: '학생' }, pack: { assignment: { className: '수학반' } }, questions: [],
        marks: [], report: { totals: { correct: 0, wrong: 0 } } };
    const html = view.examPage({ title: '학교 시험' }, entry, [], [], false, { current: null, previous: null });
    assert.match(html, /2 \/ 2/);
    assert.match(html, /난도 자료를 아직 확인하지 못했습니다/);
});

function resultEntry() {
    const partial = { total: 3, correct: 0, wrong: 1, unchecked: 2 };
    const unknown = { total: 2, correct: 0, wrong: 0, unchecked: 2 };
    const complete = { total: 3, correct: 2, wrong: 1, unchecked: 0 };
    return {
        parentCopyVersion: 1,
        session: { name: '학생', date: '2026-12-03' },
        pack: { assignment: { className: '수학반' } },
        questions: [], marks: [], types: [], summary: ' 전체 8문항 중 4문항의 채점 결과만 확인되었습니다. ',
        report: {
            totals: { total: 8, correct: 2, wrong: 2, unchecked: 4 },
            byLevel: [{ key: 1, ...partial }, { key: 2, ...unknown }, { key: 3, ...complete }],
            byUnit: { groups: [{ key: '평면도형', ...partial }, { key: '입체도형', ...unknown }, { key: '자료', ...complete }] },
            levelByUnit: { rows: [{ unit: '평면도형', cells: { 1: partial, 2: unknown, 3: complete } },
                { unit: '미출제', cells: { 1: { total: 0 }, 2: { total: 0 }, 3: { total: 0 } } }] }
        }
    };
}

test('일부 결과만 확인된 상담은 미확인을 오답 비율로 표시하지 않는다', () => {
    const entry = resultEntry();
    const original = JSON.stringify(entry);
    const memo = '  직접 쓴 의견입니다.\n줄바꿈을 보존합니다.  ';
    const html = view.attemptPage({ title: '학교 기말' }, entry, memo, false);
    assert.match(html, /전체 8문항 중 4문항의 채점 결과만 확인되었습니다/);
    assert.doesNotMatch(html, /채점 진행|ac-check-progress/);
    assert.match(html, /현재까지 확인된 채점 결과/);
    assert.doesNotMatch(html, /현재 시험에서 확인한 성취/);
    assert.equal((html.match(/결과 미확인<\/span><small class="ac-result-detail">2문항/g) || []).length, 3);
    assert.equal((html.match(/정답 0 · 오답 1<\/span><small class="ac-result-detail">미확인 2/g) || []).length, 3);
    assert.doesNotMatch(html, /0 (?:<small>)?\/ [23]/);
    assert.match(html, /2 \/ 3/);
    assert.match(html, /<td class="">—<\/td>/);
    assert.ok(html.includes(entry.summary));
    assert.ok(html.includes(memo));
    assert.equal(JSON.stringify(entry), original);

    const legacy = view.attemptPage({ title: '학교 기말' }, { ...entry, parentCopyVersion: undefined }, '', false);
    assert.match(legacy, /0 \/ 2/);
    assert.doesNotMatch(legacy, /결과 미확인|채점 진행/);
    assert.match(legacy, /현재 시험에서 확인한 성취/);
});

test('모두 확인된 0점 결과는 미확인 표시로 바꾸지 않는다', () => {
    const entry = resultEntry();
    const allWrong = { key: 1, total: 2, correct: 0, wrong: 2, unchecked: 0 };
    entry.report = { totals: allWrong, byLevel: [allWrong], byUnit: { groups: [{ ...allWrong, key: '도형' }] },
        levelByUnit: { rows: [{ unit: '도형', cells: { 1: allWrong } }] } };
    const html = view.attemptPage({ title: '학교 기말' }, entry, '', false);
    assert.match(html, /<strong>0%<\/strong><span>정답률<\/span>/);
    assert.match(html, /0 \/ 2/);
    assert.doesNotMatch(html, /결과 미확인|채점 진행/);
});

test('고난도 결과에 맞는 안내를 표시하고 검토된 풀이 표현만 자연스럽게 바꾼다', () => {
    const entry = resultEntry();
    entry.questions = Array.from({ length: 12 }, (_, i) => ({ no: i + 1, difficulty: 2 }));
    entry.questions[7] = { no: 8, difficulty: 4, method: '반원의 세 호를 길이비로 나눠 중심각을 복원한다' };
    entry.questions[11] = { no: 12, difficulty: 4, method: '남은 구의 부피로 반지름을 찾고 곡면·절단면을 합한다' };
    entry.marks = Array(12).fill('unchecked');
    entry.report.totals = { total: 12, correct: 0, wrong: 0, unchecked: 12 };
    const originalMethods = entry.questions.map(q => q.method);
    const render = value => view.examPage({ title: '학교 기말' }, value, [], [], false, { current: null, previous: null });
    const unknown = render(entry);
    assert.match(unknown, /고난도 문항의 풀이 핵심/);
    assert.match(unknown, /이 문항들의 결과는 아직 확인되지 않았습니다/);
    assert.doesNotMatch(unknown, /학생의 오답을 먼저|오답으로 확인된 문항부터/);
    assert.match(unknown, /반원을 이루는 세 호의 길이 비를 이용해 중심각을 구합니다/);
    assert.match(unknown, /남은 부분의 부피로 반지름을 구하고, 곡면과 잘린 면의 넓이를 더합니다/);
    assert.deepEqual(entry.questions.map(q => q.method), originalMethods);

    entry.marks[11] = 'wrong';
    const wrong = render(entry);
    assert.match(wrong, /오답으로 확인된 문항부터 표시했습니다/);
    assert.ok(wrong.indexOf('<th scope="row">12번') < wrong.indexOf('<th scope="row">8번'));
    entry.marks[11] = 'correct';
    const correct = render(entry);
    assert.match(correct, /문항 순서로 표시했습니다/);
    assert.doesNotMatch(correct, /이 문항들의 결과는 아직 확인되지 않았습니다/);

    entry.questions[7].method = '<직접 작성한 복원·결합 설명>';
    assert.match(render(entry), /&lt;직접 작성한 복원·결합 설명&gt;/);
    assert.match(render({ ...entry, parentCopyVersion: undefined }), /남은 구의 부피로 반지름을 찾고 곡면·절단면을 합한다/);
});
