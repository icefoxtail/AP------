'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');

function fixture() {
    const taxonomy = {
        problemTypes: [
            { problemTypeKey: 'PT_A', canonicalLabelKo: '다각형의 성질' },
            { problemTypeKey: 'PT_B', canonicalLabelKo: '부채꼴의 성질' }
        ],
        templates: [
            { templateKey: 'TPL_A', parentProblemTypeKey: 'PT_A', canonicalLabelKo: '다각형의 내각' },
            { templateKey: 'TPL_B', parentProblemTypeKey: 'PT_B', canonicalLabelKo: '부채꼴의 넓이' }
        ]
    };
    const context = {
        state: { db: { exam_sessions: [], exam_blueprints: [], wrong_answers: [], students: [], classes: [], class_students: [] } },
        document: { baseURI: 'https://example.test/apmath/index.html', getElementById: () => null, querySelectorAll: () => [] },
        localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
        URL, console, setTimeout, clearTimeout, testTaxonomy: taxonomy
    };
    context.window = context;
    vm.createContext(context);
    for (const file of ['../archive/assessment/diagnostic-report-data.js', '../apmath/js/archive-render.js',
        '../apmath/js/report-text.js', '../apmath/js/report-center.js', '../apmath/js/report-print.js']) {
        vm.runInContext(readFileSync(require.resolve(file), 'utf8'), context, { filename: file });
    }
    vm.runInContext('reportCenterQuestionTypeLabels = DiagnosticReportData.createTypeLabelOf(testTaxonomy);', context);
    return context;
}

test('원본만 있는 분석표는 원본 난도를 쓰고 기록 없음에서 고난도를 추측하지 않는다', () => {
    const c = fixture();
    const file = 'original/middle/m1/source-only.js';
    const bank = [
        { id: 1, problemTypeKey: 'PT_B', templateKey: 'TPL_B', standardUnit: '평면도형', difficultyBucket: 3 },
        { id: 2, problemTypeKey: 'PT_A', templateKey: 'TPL_A', standardUnit: '평면도형' }
    ];
    c.reportCenterArchiveBankCache()[c.reportCenterNormalizeArchiveFile(file).url] = { ok: true, list: bank };
    const rows = c.reportCenterBuildExamAnalysisTableRows(file);
    assert.equal(rows.length, bank.length);
    assert.equal(rows[0].level, '3단계');
    assert.equal(rows[0].correctRate, null);
    assert.equal(rows[1].correctRate, null);
    assert.doesNotMatch(String(rows[1].level), /어려|쉬|보통|^[1-5]/);
    assert.doesNotMatch(c.reportCenterBuildExamAnalysisTableHtml(file, { rows }), /전체 0%/);
});

test('원본 메타의 키 별칭과 중첩 구조가 fallback의 다른 유형으로 덮이지 않는다', () => {
    const c = fixture();
    const fallback = { problemTypeKey: 'PT_A', templateKey: 'TPL_A', primaryMethod: '다각형의 내각을 구한다',
        tags: ['다각형 내각', '다각형 외각'] };
    const sources = [
        { type_key: 'PT_B', template_key: 'TPL_B' },
        { metadata_json: JSON.stringify({ archiveMetadata: { typeKey: 'PT_B', templateKey: 'TPL_B' } }) },
        { metadata: { problemTypeKey: 'PT_B', templateKey: 'TPL_B' } },
        { templateKey: 'TPL_B' }
    ];
    for (const source of sources) {
        assert.equal(c.reportCenterQuestionTypeLabel(source, fallback), '부채꼴의 넓이');
        const fields = c.reportCenterQuestionTypeFields(source, fallback);
        assert.equal(fields.type, '부채꼴의 넓이');
        assert.equal(c.reportCenterQuestionTypeLabel(fields), '부채꼴의 넓이');
    }
});

test('문항 통계·상세의 메타 투영 뒤에도 method 별칭으로 확인한 구체 유형이 유지된다', () => {
    const c = fixture();
    for (const methodKey of ['primaryMethod', 'primary_method', 'method']) {
        const source = { problemTypeKey: 'PT_B', tags: ['부채꼴 넓이', '호의 길이'],
            [methodKey]: '부채꼴의 넓이와 호의 길이를 구한다' };
        const original = JSON.stringify(source);
        const expected = '부채꼴 넓이 · 호의 길이';
        const fields = c.reportCenterQuestionTypeFields(source);
        const detail = c.reportCenterNormalizeQuestionDetail(source, 1);
        assert.equal(c.reportCenterQuestionTypeLabel(source), expected);
        assert.equal(fields.type, expected);
        assert.equal(c.reportCenterQuestionTypeLabel(fields), expected);
        assert.equal(c.reportCenterQuestionTypeLabel(detail), expected);
        const card = c.reportCenterBuildParentWrongQuestionCard({ questionNo: 1 }, detail);
        const rows = c.reportCenterBuildPremiumQuestionRows({
            stats: { wrongRows: [{ ...fields, questionNo: 1, unit: '평면도형' }] }, archiveDetails: { details: [detail] }
        }, true, false);
        assert.ok(card.includes(expected));
        assert.ok(rows.includes(expected));
        const comments = c.reportCenterBuildQuestionCommentCards({
            stats: { wrongRows: [{ ...fields, questionNo: 1, unit: '평면도형' }] },
            archiveDetails: { details: [detail] }
        });
        assert.ok(comments.includes('class="aprc-qcomment-type">' + expected + '</p>'));
        assert.equal(JSON.stringify(source), original);
    }
});

function deferred() {
    let resolve;
    const promise = new Promise(done => { resolve = done; });
    return { promise, resolve };
}

function printFixture({ mixed = false, failSource = false } = {}) {
    const c = fixture();
    vm.runInContext('reportCenterQuestionTypeLabels = null; reportCenterQuestionTypeLabelsRequest = null; reportCenterQuestionTypeLabelsComplete = false;', c);
    const taxonomy = deferred(), source = deferred();
    const events = [], written = [], warnings = [];
    const file = 'original/middle/m1/print-ready.js';
    const archiveFile = mixed ? 'MIXED:print-ready' : file;
    const bank = [
        { id: 1, problemTypeKey: 'PT_B', templateKey: 'TPL_B', standardUnit: '평면도형', content: '부채꼴의 넓이를 구하세요.' },
        { id: 2, problemTypeKey: 'PT_A', templateKey: 'TPL_A', standardUnit: '평면도형', content: '다각형의 내각을 구하세요.' }
    ];
    c.state.db.students = [{ id: 's1', name: '학생', grade: '중1' }];
    c.state.db.exam_sessions = [{ id: 'e1', student_id: 's1', archive_file: archiveFile, question_count: 2 }];
    c.state.db.wrong_answers = mixed ? [] : [{ session_id: 'e1', question_id: 1 }];
    c.state.db.student_report_archives = [{ id: 'saved-1', final_message: '선생님이 보관한 원문', payload_json: { html: '<p>이전에 발행한 유형</p>' } }];
    if (mixed) c.state.db.exam_blueprints = [
        { archive_file: archiveFile, question_no: 1, source_archive_file: file, source_question_no: 2 },
        { archive_file: archiveFile, question_no: 2, source_archive_file: file, source_question_no: 1 }
    ];
    if (mixed) c.state.db.report_exam_cohort_stats = [{ session_id: 'e1', gradeExamCount: 1,
        questionStats: [{ questionNo: 1, correctRate: 100, wrongCount: 0 }, { questionNo: 2, correctRate: 100, wrongCount: 0 }] }];
    let sourceAttempts = 0;
    c.fetch = async url => {
        if (String(url).endsWith('taxonomy_registry.json')) {
            events.push('taxonomy');
            await taxonomy.promise;
            return { ok: true, json: async () => c.testTaxonomy };
        }
        events.push('source');
        sourceAttempts++;
        await source.promise;
        if (failSource && sourceAttempts === 1) return { ok: false, status: 503 };
        return { ok: true, text: async () => `window.questionBank = ${JSON.stringify(bank)};` };
    };
    c.toast = (message, kind) => { if (kind === 'warn') warnings.push(message); };
    c.console = { ...console, warn() {} };
    c.open = (url, target, features = '') => {
        events.push('open');
        assert.doesNotMatch(features, /noopener|noreferrer/, 'keep the blank window reference until the report is written');
        return { document: { open() {}, close() {}, write(html) { written.push(html); } }, focus() {}, close() {} };
    };
    c.reportCenterBuildCleanPdfDocument = (studentId, sessionId) => {
        events.push('render');
        return `<main>${c.reportCenterBuildPremiumQuestionRows(c.reportCenterGetExamReportData(studentId, sessionId), true, false)}</main>`;
    };
    return { c, taxonomy, source, events, written, warnings, sourceAttempts: () => sourceAttempts };
}

for (const entry of ['reportCenterPrintCleanPdf', 'reportCenterPrintPremiumExamReport']) {
    test(`${entry}는 클릭 때 팝업을 확보하고 늦은 사전·원본을 기다린 뒤 구체 유형을 출력한다`, async () => {
        const f = printFixture();
        const saved = JSON.stringify(f.c.state.db);
        const done = f.c[entry]('s1', 'e1');
        assert.equal(f.events[0], 'open', 'popup is opened before any asynchronous dependency');
        assert.ok(f.written[0].includes('리포트를 생성 중입니다.'));
        assert.ok(!f.events.includes('render'));
        f.taxonomy.resolve();
        await new Promise(resolve => setImmediate(resolve));
        assert.ok(f.events.includes('source'));
        assert.ok(!f.events.includes('render'), 'a ready dictionary does not bypass the pending source');
        f.source.resolve();
        await done;
        assert.match(f.written.at(-1), /부채꼴의 넓이/);
        assert.doesNotMatch(f.written.at(-1), /유형 미분류/);
        assert.equal(JSON.stringify(f.c.state.db), saved, 'stored messages and issued HTML are unchanged');
    });
}

test('출력 미리보기는 클릭 이벤트를 즉시 처리하고 원문 준비 후 HTML과 수식을 갱신한다', async () => {
    const f = printFixture();
    const stage = { innerHTML: '' };
    const root = { innerHTML: '이전 화면', querySelector: () => stage };
    const typeset = [];
    f.c.document.getElementById = id => id === 'app-root' ? root : id === 'report-print-document-root' ? stage : null;
    f.c.document.body = { classList: { remove() {} }, style: {} };
    f.c.document.documentElement = { style: {} };
    f.c.scrollTo = () => {};
    f.c.reportCenterEnsurePremiumReportStyle = () => {};
    f.c.reportCenterInjectPrintViewStyle = () => {};
    f.c.reportCenterCreateStudioStateForPrintView = () => ({ isEditMode: false });
    f.c.reportCenterRenderStudioToolbar = () => '';
    f.c.reportCenterRenderStudioPanel = () => '';
    f.c.reportCenterTypesetMath = element => typeset.push(element.innerHTML);
    const handled = [];
    const done = f.c.reportCenterOpenPrintView('s1', 'e1', {
        preventDefault() { handled.push('prevent'); }, stopPropagation() { handled.push('stop'); }
    });
    assert.deepEqual(handled, ['prevent', 'stop']);
    assert.equal(root.innerHTML, '이전 화면');
    f.taxonomy.resolve();
    f.source.resolve();
    await done;
    assert.match(stage.innerHTML, /부채꼴의 넓이/);
    assert.match(typeset[0], /부채꼴의 넓이/);
});

test('MIXED 출력은 정답 문항도 실제 원본 번호로 유형을 찾고 오답 상세 목록의 뜻을 유지한다', async () => {
    const f = printFixture({ mixed: true });
    f.taxonomy.resolve();
    f.source.resolve();
    const data = await f.c.reportCenterPrepareExamReportPrint('s1', 'e1');
    assert.equal(data.stats.rows[0].type, '다각형의 내각');
    assert.equal(data.stats.rows[1].type, '부채꼴의 넓이');
    assert.equal(data.stats.wrongRows.length, 0);
    assert.equal(data.archiveDetails.details.length, 0, 'detail list still contains only wrong questions');
    assert.equal(f.sourceAttempts(), 1, 'one shared source is loaded once');
    assert.match(f.c.reportCenterBuildPremiumQuestionRows(data, true, false), /다각형의 내각/);
});

test('원본 조회 실패는 안내와 안전한 표시로 끝내고 다음 출력에서 실패한 캐시를 재시도한다', async () => {
    const f = printFixture({ failSource: true });
    f.taxonomy.resolve();
    f.source.resolve();
    await f.c.reportCenterPrintCleanPdf('s1', 'e1');
    assert.match(f.written.at(-1), /유형 미분류/);
    assert.ok(f.warnings.some(message => message.includes('유형 자료를 확인하지 못했습니다')));
    await f.c.reportCenterPrintCleanPdf('s1', 'e1');
    assert.match(f.written.at(-1), /부채꼴의 넓이/);
    assert.equal(f.sourceAttempts(), 2);
});

test('PDF 팝업이 차단되면 사전·원본 조회나 문서 생성을 시작하지 않는다', async () => {
    for (const entry of ['reportCenterPrintCleanPdf', 'reportCenterPrintPremiumExamReport']) {
        const f = printFixture();
        f.c.open = () => null;
        await f.c[entry]('s1', 'e1');
        assert.deepEqual(f.events, []);
        assert.ok(f.warnings.some(message => message.includes('팝업 차단')));
    }
});

test('분석 HTML 복사는 원본·MIXED 유형 준비를 기다리며 저장 의견과 HTML을 보존한다', async () => {
    for (const mixed of [false, true]) {
        const f = printFixture({ mixed });
        const file = f.c.state.db.exam_sessions[0].archive_file;
        if (!mixed) f.c.state.db.exam_blueprints = [{ archive_file: file, question_no: 1,
            type_key: 'PT_A', template_key: 'TPL_A', standard_unit: '평면도형', content: '저장한 문제 $x^2$' }];
        f.c.state.db.exam_question_reviews = [{ archive_file: file, question_no: 1,
            review_text: '교사가 남긴 검토 원문', answer: '저장한 답' }];
        f.c.state.db.exam_analysis_meta = [{ archive_file: file, overview_text: '기존 분석 서문' }];
        const saved = JSON.stringify(f.c.state.db);
        const copied = [];
        f.c.navigator = { clipboard: { writeText: async html => copied.push(html) } };
        const done = f.c.reportCenterCopyExamAnalysisArticle(file);
        assert.equal(copied.length, 0);
        f.taxonomy.resolve();
        await new Promise(resolve => setImmediate(resolve));
        assert.ok(f.events.includes('source'));
        assert.equal(copied.length, 0, 'HTML is not copied while the source is pending');
        f.source.resolve();
        const html = await done;
        assert.equal(copied[0], html);
        assert.match(html, /유형 · 부채꼴의 넓이/);
        if (mixed) assert.match(html, /유형 · 다각형의 내각/);
        else assert.doesNotMatch(html, /유형 · 다각형의 내각/);
        assert.match(html, /교사가 남긴 검토 원문/);
        assert.match(html, /기존 분석 서문/);
        assert.doesNotMatch(html, /유형 미분류/);
        assert.equal(JSON.stringify(f.c.state.db), saved);
    }
});
