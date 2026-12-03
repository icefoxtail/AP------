const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const Data = require('../archive/assessment/diagnostic-report-data.js');
const View = require('../archive/assessment/diagnostic-report-view.js');
const CounselData = require('../archive/assessment/counsel-report-data.js');
const CounselView = require('../archive/assessment/counsel-report-view.js');
const Core = require('../archive/archive2-core.js');
const KeyResolver = require('../archive/archive2-key-resolver.js');

const taxonomy = {
    problemTypes: [{ problemTypeKey: 'PT_CIRCLE', canonicalLabelKo: '원의 각과 도형' }],
    templates: [
        { templateKey: 'TPL_ARC', parentProblemTypeKey: 'PT_CIRCLE', canonicalLabelKo: '호 길이와 중심각의 관계' },
        { templateKey: 'TPL_SECTOR', parentProblemTypeKey: 'PT_CIRCLE', canonicalLabelKo: '부채꼴 넓이로 반지름 구하기' }
    ]
};
const labels = Data.createTypeLabelOf(taxonomy);
const question = (no, templateKey) => ({ no, unit: '도형', difficulty: 3, problemTypeKey: 'PT_CIRCLE', templateKey });
const extensionLabel = '호 길이 조건으로 중심각 역산하기';
const extensions = { schemaVersion: 'archive2-extension-keys-v1', definitions: [
    { key: 'EXT-TPL-ARC-CUSTOM', kind: 'tpl', label: extensionLabel, parentRefs: { recordIds: ['M1-RPM-001'] } }
] };
const crosswalk = { records: [{ id: 'M1-RPM-001', curriculum: '2022', standardCourse: '중1', rpmPath: { l3: '원의 각' },
    problemTypeKey: 'PT_CIRCLE', templateKey: 'TPL_ARC' }] };
const fixtureFetch = requests => async url => {
    const name = String(url);
    requests.push(name);
    if (name.endsWith('archive2-extension-keys.json')) return { ok: true, json: async () => extensions };
    if (name.endsWith('taxonomy_registry.json')) return { ok: true, json: async () => taxonomy };
    if (name.endsWith('concept_registry.json') || name.endsWith('condition_registry.json')) return { ok: true, json: async () => ({}) };
    if (name.endsWith('middle1.json')) return { ok: true, json: async () => crosswalk };
    throw new Error('Unexpected fixture request: ' + name);
};
const uncachedResolver = { load: options => KeyResolver.load({ ...options, force: true }) };

test('진단평가 입력 목록은 카탈로그의 세부 유형과 태그를 계산 단계까지 보존한다', async () => {
    const records = [
        { questionUid: 'q-a', sourceFile: 'original/example.js', difficultyBucket: 3, metaHintPT: 'PT_CIRCLE', metaHintTPL: 'TPL_ARC', metaHintStatus: 'AAA' },
        { questionUid: 'q-b', sourceFile: 'generated/example.js', sourceKind: 'generated', generatedUid: 'generated-b', difficultyBucket: 4,
            problemTypeKey: 'PT_CIRCLE', templateKey: 'TPL_SECTOR', tags: ['구의 일부', '남은 입체의 겉넓이'], primaryMethod: '저장된 풀이 기록' }
    ];
    const context = {
        window: { DiagnosticReportData: Data, DiagnosticReportView: View, Archive2Core: Core,
            applyArchiveMetaFoundationCatalog: async () => ({ records }),
            Archive2UnifiedUnits: { buildIndex: rows => ({ byUid: new Map(rows.map(row => [row.questionUid,
                { unitLabel: '도형', unitOrder: 1, grade: '중1', unclassified: false }])) }) } },
        document: {}, URLSearchParams
    };
    const source = readFileSync(require.resolve('../archive/assessment/diagnostic-report.js'), 'utf8');
    const testSource = source.replace(/\n  main\(\);\n\}\)\(\);\s*$/, '\n  globalThis.hooks = { loadQuestions, typeNameOf, state };\n})();');
    assert.notEqual(testSource, source, 'exercise the actual adapter without starting the page');
    runInNewContext(testSource, context);
    const loaded = await context.hooks.loadQuestions(['q-a', 'q-b']);
    context.hooks.state.labelOf = labels;
    assert.equal(loaded.questions[0].templateKey, 'TPL_ARC');
    assert.equal(context.hooks.typeNameOf(loaded.questions[0]), '호 길이와 중심각의 관계');
    assert.deepEqual(loaded.questions[1].tags, records[1].tags);
    assert.equal(loaded.questions[1].generatedUid, 'generated-b');
    const report = Data.computeDiagnosticReport({ questions: loaded.questions, responses: { 1: 'X', 2: 'O' }, labelOf: labels });
    assert.equal(report.questions[0].typeLabel, context.hooks.typeNameOf(loaded.questions[0]));
    assert.equal(report.questions[1].typeLabel, context.hooks.typeNameOf(loaded.questions[1]));
});

test('진단평가 유형표·오답표는 같은 구체적 이름을 쓰고 옛 report의 표시 이름은 유지한다', () => {
    const report = Data.computeDiagnosticReport({ questions: [question(1, 'TPL_ARC'), question(2, 'TPL_SECTOR')], responses: { 1: 'X', 2: 'X' }, labelOf: labels });
    assert.equal(report.byProblemType.groups.length, 1, 'raw parent-type statistics remain intact');
    const vm = View.buildViewModel(report);
    assert.deepEqual(vm.types.map(row => row.label), ['호 길이와 중심각의 관계', '부채꼴 넓이로 반지름 구하기']);
    const output = View.render(report);
    for (const label of vm.types.map(row => row.label)) {
        assert.ok(output.types.includes(label));
        assert.ok(output.wrong.includes(label));
    }
    const saved = JSON.parse(JSON.stringify(report));
    delete saved.byQuestionType;
    saved.byProblemType.groups[0].label = '저장 당시 유형 이름';
    const before = JSON.stringify(saved);
    assert.equal(View.buildViewModel(saved).types[0].label, '저장 당시 유형 이름');
    assert.equal(JSON.stringify(saved), before);
});

test('상담지는 result_items와 저장된 분류 메타의 세부 유형을 읽고 본문·정답은 가져오지 않는다', () => {
    const items = [
        { order_no: 1, session_id: 's', type_key: 'PT_CIRCLE', template_key: 'TPL_ARC', standard_unit: '도형', difficulty: '3', result_status: 'wrong' },
        { order_no: 2, session_id: 's', type_key: 'PT_CIRCLE', standard_unit: '도형', difficulty: '4', result_status: 'wrong', metadata_json: JSON.stringify({
            canonicalMeta: { templateKey: 'TPL_SECTOR' }, statement: 'SECRET_BODY', answer: 'SECRET_ANSWER', solution: 'SECRET_SOLUTION'
        }) }
    ];
    const input = CounselData.toDiagnosticInput(items);
    assert.equal(input.questions[0].templateKey, 'TPL_ARC');
    assert.equal(input.questions[1].metadata.canonicalMeta.templateKey, 'TPL_SECTOR');
    assert.doesNotMatch(JSON.stringify(input.questions), /SECRET_BODY|SECRET_ANSWER|SECRET_SOLUTION/);
    const response = { sessions: [{ id: 's', student_id: 'student', assignment_id: 'exam', question_count: 2 }],
        assignments: [{ id: 'exam', exam_title: '가상 시험' }], result_items: items };
    const model = CounselData.buildModel(response, { studentId: 'student', assignmentId: 'exam' }, labels);
    const html = CounselView.render(model).html;
    assert.match(html, /호 길이와 중심각의 관계/);
    assert.match(html, /부채꼴 넓이로 반지름 구하기/);
    assert.doesNotMatch(html, /PT_CIRCLE|TPL_ARC|TPL_SECTOR|SECRET_/);
    const invalid = CounselData.toDiagnosticInput([{ order_no: 1, metadata_json: '{broken' }]);
    assert.equal(Data.getQuestionTypeLabel(invalid.questions[0], labels), '유형 미분류');
    const facets = CounselData.toDiagnosticInput([{ order_no: 1, metadata_json: JSON.stringify({ facets: { pt: 'PT_CIRCLE', tpl: 'TPL_ARC' } }) }]);
    assert.equal(Data.getQuestionTypeLabel(facets.questions[0], labels), '호 길이와 중심각의 관계');
    const storedSource = CounselData.toDiagnosticInput([{ order_no: 1, source_kind: 'generated', type_key: 'PT_CIRCLE', template_key: 'EXT-TPL-ARC-CUSTOM',
        metadata_json: JSON.stringify({ _sourceFile: 'original/example.js' }) }]);
    const extendedLabels = Data.createLabelOf({ taxonomy, extensions, rpmCrosswalks: [crosswalk] }, KeyResolver);
    assert.equal(Data.getQuestionTypeLabel(storedSource.questions[0], extendedLabels), '원의 각과 도형');
});

test('독립 진단평가·상담지 로더도 등록된 확장 세부 유형의 부모를 확인한다', async () => {
    for (const filename of ['diagnostic-report.js', 'counsel-report.js']) {
        const requests = [];
        const context = { window: { DiagnosticReportData: Data, DiagnosticReportView: View,
            CounselReportData: CounselData, CounselReportView: CounselView, Archive2KeyResolver: uncachedResolver },
            document: { baseURI: 'https://example.test/archive/' },
            location: { href: 'https://example.test/archive/assessment/' + filename.replace('.js', '.html') },
            URL, URLSearchParams, fetch: fixtureFetch(requests) };
        const source = readFileSync(require.resolve('../archive/assessment/' + filename), 'utf8');
        const testSource = source.replace(/\n  main\(\);\n\}\)\(\);\s*$/, '\n  globalThis.loadLabels = loadLabelOf;\n})();');
        assert.notEqual(testSource, source);
        runInNewContext(testSource, context);
        const loaded = await context.loadLabels();
        assert.equal(loaded.note, '');
        assert.equal(Data.getQuestionTypeLabel({ ...question(1, 'EXT-TPL-ARC-CUSTOM'), sourceFile: 'similar/example.js' }, loaded.labelOf), extensionLabel);
        assert.equal(requests.filter(url => url.includes('/crosswalks/')).length, 1);
        assert.ok(requests.some(url => url.endsWith('/middle1.json')));
        const readFixture = fixtureFetch([]);
        context.fetch = async url => String(url).endsWith('taxonomy_registry.json')
            ? { ok: false, status: 503 } : readFixture(url);
        const partial = await context.loadLabels();
        assert.match(partial.note, /일부를 불러오지 못했습니다/);
        assert.equal(Data.getQuestionTypeLabel(question(1, 'TPL_ARC'), partial.labelOf), '유형 미분류');
    }
});

test('평가팩 분석표는 공통 이름표를 비동기로 적용하고 입력 중 정오·답안·메모를 보존한다', async () => {
    const html = readFileSync(require.resolve('../archive/assessment/assessment-analysis.html'), 'utf8');
    assert.ok(html.indexOf('src="diagnostic-report-data.js"') < html.indexOf('const TypeData'));
    assert.ok(html.indexOf('src="../archive2-key-resolver.js"') < html.indexOf('const TypeData'));
    const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(match => match[1]).find(code => code.includes('function buildQuestionMeta'));
    const boot = script.lastIndexOf('\n    renderApp();');
    assert.ok(boot > 0);
    const mount = { innerHTML: '' };
    const typeState = { textContent: '', hidden: true };
    const queried = [];
    const requests = [];
    const location = { href: 'https://example.test/archive/assessment/assessment-analysis.html?packId=p', search: '?packId=p' };
    const context = {
        window: { DiagnosticReportData: Data, location }, location, URL, URLSearchParams,
        document: { getElementById(id) { queried.push(id); return id === 'analysisSections' ? mount : id === 'typeLabelState' ? typeState : null; } },
        fetch: fixtureFetch(requests)
    };
    context.window.Archive2KeyResolver = { load: options => {
        assert.equal(options.base, 'https://example.test/archive/');
        assert.deepEqual(Object.keys(options), ['base'], 'the page delegates all read-only dictionary fetching to the official loader');
        return KeyResolver.load({ ...options, force: true, fetchJson: async url => {
            const response = await context.fetch(url);
            if (!response.ok) throw new Error('fixture dictionary unavailable');
            return response.json();
        } });
    } };
    runInNewContext(script.slice(0, boot) + '\nglobalThis.hooks = { state, buildRows, buildQuestionMeta, loadTypeLabels, groupRows, renderDiagnosticParentItemTable, renderNeedsList };', context);
    const hooks = context.hooks;
    const pack = { id: 'p', title: '가상 평가', questions: [question(1, 'TPL_ARC'), question(2, 'TPL_SECTOR'),
        { ...question(3, 'EXT-TPL-ARC-CUSTOM'), sourceFile: 'similar/example.js' }] };
    hooks.state.pack = pack;
    hooks.state.rows = hooks.buildRows(pack);
    Object.assign(hooks.state.rows[0], { result_status: 'wrong', student_answer: '기존 답안', note: '직접 적은 메모' });
    await hooks.loadTypeLabels();
    assert.equal(hooks.state.rows[0].meta.type, '호 길이와 중심각의 관계');
    assert.equal(hooks.state.rows[1].meta.type, '부채꼴 넓이로 반지름 구하기');
    assert.equal(hooks.state.rows[2].meta.type, extensionLabel);
    assert.equal(hooks.state.rows[0].result_status, 'wrong');
    assert.equal(hooks.state.rows[0].student_answer, '기존 답안');
    assert.equal(hooks.state.rows[0].note, '직접 적은 메모');
    assert.ok(queried.every(id => ['analysisSections', 'typeLabelState'].includes(id)), 'label loading must not redraw or focus input controls');
    assert.equal(typeState.hidden, true);
    assert.ok(requests.every(url => url.startsWith('https://example.test/archive/data/')));
    assert.ok(requests.some(url => url.endsWith('/middle1.json')));
    assert.match(mount.innerHTML, /호 길이와 중심각의 관계/);
    assert.match(hooks.renderDiagnosticParentItemTable(), /부채꼴 넓이로 반지름 구하기/);
    assert.match(hooks.renderNeedsList(), /호 길이와 중심각의 관계/);
    assert.equal(hooks.groupRows(row => row.meta.type).length, 3);
    assert.equal(hooks.buildQuestionMeta({ typeKey: 'TPL_MISSING' }, null, {}).type, '유형 미분류');
    hooks.state.labelOf = null;
    context.fetch = async () => { throw new Error('offline'); };
    await hooks.loadTypeLabels();
    assert.equal(typeState.hidden, false);
    assert.match(typeState.textContent, /이름표를 불러오지 못했습니다/);
    assert.equal(hooks.state.rows[0].meta.type, '유형 미분류');
    assert.equal(hooks.state.rows[0].student_answer, '기존 답안');
    assert.equal(hooks.state.rows[0].note, '직접 적은 메모');
});
