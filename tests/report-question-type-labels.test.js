'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const taxonomy = {
    problemTypes: [{ problemTypeKey: 'PT_EQUATION', canonicalLabelKo: '방정식 풀이' }],
    templates: [
        { templateKey: 'TPL_LINEAR', parentProblemTypeKey: 'PT_EQUATION', canonicalLabelKo: '등식의 성질로 일차방정식 풀기' },
        { templateKey: 'TPL_FACTOR', parentProblemTypeKey: 'PT_EQUATION', canonicalLabelKo: '인수분해로 이차방정식 풀기' }
    ]
};
const bank = [
    { id: 1, problemTypeKey: 'PT_EQUATION', templateKey: 'TPL_LINEAR', standardUnit: '방정식', questionType: '서술형', content: '방정식을 풀어 보세요.', answer: '3' },
    { id: 2, problemTypeKey: 'PT_EQUATION', templateKey: 'TPL_FACTOR', standardUnit: '방정식', questionType: '객관식', content: '두 근을 구해 보세요.', answer: '1' }
];

function fixture(options = {}) {
    const requests = [];
    let failTaxonomy = options.failTaxonomy === true;
    const context = {
        state: { db: { exam_sessions: [], exam_blueprints: [], wrong_answers: [], students: [], classes: [], class_students: [] } },
        document: { baseURI: 'https://example.test/apmath/index.html', getElementById: () => null, querySelectorAll: () => [] },
        localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
        URL, console, setTimeout, clearTimeout,
        fetch: async url => {
            requests.push(String(url));
            if (String(url).endsWith('taxonomy_registry.json')) {
                return { ok: !failTaxonomy, json: async () => taxonomy };
            }
            return { ok: true, text: async () => `window.questionBank = ${JSON.stringify(bank)};` };
        }
    };
    context.window = context;
    vm.createContext(context);
    for (const file of ['archive/assessment/diagnostic-report-data.js', 'apmath/js/archive-render.js',
        'apmath/js/report-text.js', 'apmath/js/report-center.js', 'apmath/js/report-print.js']) {
        vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
    }
    return { context, requests, retryTaxonomy() { failTaxonomy = false; } };
}

test('legacy JS analysis tables, parent cards and PDF rows share detailed types, keeping format separate', async () => {
    const { context: c } = fixture();
    await c.reportCenterFetchArchiveBankByFile('original/middle/m1/example.js');
    const rows = c.reportCenterBuildExamAnalysisTableRows('original/middle/m1/example.js');
    assert.equal(rows.length, 2, 'source questions remain available without a blueprint or result record');
    assert.equal(rows[0].type, '등식의 성질로 일차방정식 풀기');
    assert.equal(rows[1].type, '인수분해로 이차방정식 풀기');
    assert.equal(rows[0].questionType, '서술형');
    assert.equal(rows[0].correctRate, null, 'no record is not a zero rate');

    const table = c.reportCenterBuildExamAnalysisTableHtml('original/middle/m1/example.js', { rows });
    assert.match(table, /aprc-qtable-type">등식의 성질로 일차방정식 풀기/);
    assert.match(table, /aprc-qtable-format">서술형/);
    assert.match(table, /전체 —/);
    assert.doesNotMatch(table, /전체 0%|PT_EQUATION|TPL_LINEAR/);

    const detail = c.reportCenterNormalizeQuestionDetail(bank[0], 1, { correctRate: 13 });
    assert.equal(detail.templateKey, 'TPL_LINEAR');
    const card = c.reportCenterBuildParentWrongQuestionCard({ questionNo: 1, correctRate: 13 }, detail);
    const review = c.reportCenterBuildQuestionReviewCard(detail);
    const pdfRows = c.reportCenterBuildPremiumQuestionRows({
        stats: { wrongRows: [{ questionNo: 1, unit: '방정식', correctRate: 13 }] },
        archiveDetails: { details: [detail] }
    }, true, false);
    for (const html of [card, review, pdfRows]) assert.match(html, /등식의 성질로 일차방정식 풀기/);
    assert.match(card, /서술형/);
});

test('all JS source families and mixed metadata use the same resolver without school-specific exceptions', async () => {
    const { context: c, requests } = fixture();
    for (const family of ['original/middle/m1', 'original/high/h2', 'similar/high/h1', 'types/middle/m2', 'textbook/high/h1']) {
        const file = `${family}/sample.js`;
        await c.reportCenterFetchArchiveBankByFile(file);
        assert.equal(c.reportCenterBuildExamAnalysisTableRows(file)[1].type, '인수분해로 이차방정식 풀기', family);
    }
    const mixed = c.reportCenterQuestionTypeFields(null, {
        type_key: 'PT_EQUATION',
        metadata_json: JSON.stringify({ archiveMetadata: { templateKey: 'TPL_FACTOR' } })
    });
    assert.equal(mixed.type, '인수분해로 이차방정식 풀기');
    assert.equal(requests.filter(url => url.endsWith('taxonomy_registry.json')).length, 1);
});

test('rate rounding remains 4 out of 30 equals 13 percent after type integration', async () => {
    const { context: c } = fixture();
    const file = 'original/middle/m1/rates.js';
    await c.reportCenterFetchArchiveBankByFile(file);
    c.state.db.exam_sessions = Array.from({ length: 30 }, (_, index) => ({ id: `e${index}`, student_id: `s${index}`, archive_file: file, question_count: 2 }));
    c.state.db.wrong_answers = Array.from({ length: 26 }, (_, index) => ({ session_id: `e${index}`, question_id: 1 }));
    const rows = c.reportCenterBuildExamAnalysisTableRows(file);
    assert.equal(rows[0].correctRate, 13);
    assert.match(c.reportCenterBuildExamAnalysisTableHtml(file, { rows }), /전체 13%/);
});

test('shared label loading deduplicates requests and retries a failed catalog even with a cached source bank', async () => {
    const f = fixture({ failTaxonomy: true });
    const c = f.context;
    await c.reportCenterFetchArchiveBankByFile('original/middle/m1/retry.js');
    assert.equal(c.reportCenterQuestionTypeLabel(bank[0]), '유형 미분류');
    f.retryTaxonomy();
    const [first, second] = await Promise.all([c.reportCenterLoadQuestionTypeLabels(), c.reportCenterLoadQuestionTypeLabels()]);
    assert.equal(first, second);
    await c.reportCenterFetchArchiveBankByFile('original/middle/m1/retry.js');
    assert.equal(c.reportCenterQuestionTypeLabel(bank[0]), '등식의 성질로 일차방정식 풀기');
    assert.equal(f.requests.filter(url => url.endsWith('taxonomy_registry.json')).length, 2);
    assert.equal(f.requests.filter(url => url.endsWith('retry.js')).length, 1);
});

test('analysis printing loads detailed metadata even when original question text is not requested', async () => {
    const { context: c, requests } = fixture();
    const written = [];
    c.open = () => ({ document: { open() {}, write(html) { written.push(html); }, close() {} } });
    c.reportCenterBuildExamAnalysisPrintDocument = file => c.reportCenterBuildExamAnalysisTableHtml(file);
    const html = await c.reportCenterOpenExamAnalysisPrintView('original/middle/m1/print.js', { includeContent: false });
    assert.equal(written[0], html);
    assert.ok(requests.some(url => url.endsWith('print.js')));
    assert.match(html, /등식의 성질로 일차방정식 풀기/);
    assert.match(html, /word-break:keep-all; overflow-wrap:anywhere/);
});

test('APMS shares verified extension types and restores them after a partial catalog failure', async () => {
    const { context: c } = fixture();
    const KeyResolver = require('../archive/archive2-key-resolver.js');
    const resolver = KeyResolver.create({ taxonomy, extensions: {
        schemaVersion: 'archive2-extension-keys-v1',
        definitions: [{ key: 'EXT-TPL-EQUATION', kind: 'tpl', label: '두 근의 조건으로 계수 정하기', parentRefs: { ptKeys: ['PT_EQUATION'] } }]
    } });
    const calls = [];
    let failed = true;
    c.Archive2KeyResolver = { load: async options => {
        calls.push(options);
        return { resolver, failedSources: failed ? ['crosswalk lookup failed'] : [] };
    } };
    const extension = { problemTypeKey: 'PT_EQUATION', templateKey: 'EXT-TPL-EQUATION', sourceFile: 'similar/high/h1/example.js' };
    await c.reportCenterLoadQuestionTypeLabels();
    assert.equal(c.reportCenterQuestionTypeLabel(bank[0]), '등식의 성질로 일차방정식 풀기', 'canonical labels remain usable');
    assert.equal(c.reportCenterQuestionTypeLabel(extension), '방정식 풀이', 'unverified extension is not guessed');
    failed = false;
    await c.reportCenterLoadQuestionTypeLabels();
    assert.equal(c.reportCenterQuestionTypeLabel(extension), '두 근의 조건으로 계수 정하기');
    assert.equal(c.reportCenterQuestionTypeLabel({ ...extension, sourceFile: 'original/high/h1/example.js' }), '방정식 풀이');
    assert.equal(calls.length, 2);
    assert.equal(calls[1].force, true, 'a partial catalog result is retryable');
    assert.equal(calls[0].base, 'https://example.test/archive/');
});
