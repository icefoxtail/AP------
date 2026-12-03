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
