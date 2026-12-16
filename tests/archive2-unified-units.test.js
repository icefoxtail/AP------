// Unified 2022-based unit layer for 문제지 만들기 (user decision 2026-10-29).
// Runs against the real production catalog: every assertion below is about actual records.
const test = require('node:test');
const timeBudget = require('./helpers/time-budget.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const core = require('../archive/archive2-core.js');
const archiveSource = require('../archive/archive2-source.js');
const Unified = require('../archive/archive2-unified-units.js');
const UnitCore = require('../archive/unit-past-exams-core.js');
const { loadWorkspace } = require("./helpers/archive2-workspace-source.cjs");

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, 'archive', file), 'utf8');
const plain = value => JSON.parse(JSON.stringify(value));

let catalogPromise;
const catalog = () => (catalogPromise ||= require('./helpers/archive2-scope-harness.cjs').productionCatalog().then(result => result.data));

// Run the actual unit-page join. The live page classifies its raw index only after
// joining the current catalog's RPM parent; the unjoined source index is not its
// production classification input.
function joinedUnitIndex(data, index, metadata = { records: [] }) {
  const source = read('unit-past-exams.js');
  const end = source.indexOf('  function loadQuestionFile(');
  assert.ok(end > 0, 'unit-page metadata join must remain available');
  const context = { window: { UnitPastExamsCore: UnitCore, Archive2Core: core, Archive2UnifiedUnits: Unified,
    ARCHIVE2_FINAL_CATALOG: data, ARCHIVE_QUESTION_METADATA: metadata } };
  vm.runInNewContext(source.slice(0, end) + '\n globalThis.joinUnitIndex = joinApprovedMetadata;\n})();', context);
  return context.joinUnitIndex(index);
}

function harness(data) {
  const events = new Map(), nodes = new Map(), storage = new Map();
  const windowEvents = new Map();
  const node = id => {
    if (!nodes.has(id)) nodes.set(id, {
      innerHTML: '', textContent: '', dataset: {},
      setAttribute() {}, addEventListener() {}, querySelectorAll: () => [],
      classList: { toggle() {}, add() {}, remove() {} }, close() {}, showModal() {},
    });
    return nodes.get(id);
  };
  const ctx = vm.createContext({
    console, crypto, URL, URLSearchParams, structuredClone,
    location: new URL('https://archive.test/archive/workspace.html'),
    history: { pushState() {}, replaceState() {} },
    scrollY: 0, scrollTo() {},
    setTimeout: () => 0, clearTimeout() {}, matchMedia: () => ({ matches: false }),
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
    document: {
      baseURI: 'https://archive.test/archive/workspace.html',
      getElementById: node, querySelector: () => null, querySelectorAll: () => [],
      body: { dataset: {} },
      addEventListener: (name, callback) => {
        if (!events.has(name)) events.set(name, []);
        events.get(name).push(callback);
      },
    },
    addEventListener: (name, callback) => windowEvents.set(name, callback),
    fetch: async url => ({ ok: true, json: async () => JSON.parse(read(new URL(String(url)).pathname.replace(/^\/archive\//, ''))) }),
    Archive2Core: core,
    Archive2UnifiedUnits: Unified,
    ProblemBankMeta: require('../archive/problem-bank-meta.js'),
    Archive2Canonical: core.Canonical,
    Archive2Output: require('../archive/archive2-output.js'),
    Archive2Papers: require('../archive/archive2-papers.js'),
    Archive2History: require('../archive/archive2-history.js'),
    Archive2Source: archiveSource,
  });
  ctx.window = ctx;
  loadWorkspace(ctx, `
    render = () => {};
    save = () => {};
    globalThis.workspaceTest = {state, scopeOptions, renderScopes, renderHealth, unifiedHealth, unifiedIndex, planRows, request, pool,
      draft, applyDraft, generate, review, applySourceRoute, filterMarkup, reconcileUnifiedFilters, compactSaveFilters,
      selectedScopeOptions, workspaceMatches, workspaceEligibility, applySavedPaperRevision,
      findExams, reconcileFinderFilters, finderMoreFiltersMarkup, renderComposition, routeUrl};
  `);
  const w = ctx.workspaceTest;
  w.state.catalog = data;
  w.state.useMode = 'general';
  w.state.byUid = new Map(data.records.map(row => [row.questionUid, row]));
  w.state.finderIndex = core.buildFinderIndex(data);
  w.state.indexVersion = data.indexVersion;
  return {
    w, ctx,
    async popstate(url) {
      ctx.location = new URL(url);
      await windowEvents.get('popstate')();
    },
    async click(dataset) {
      for (const callback of events.get('click') || [])
        await callback({ target: { closest: () => ({ dataset }) } });
    },
    async change(group, filter, value) {
      for (const callback of events.get('change') || [])
        await callback({ target: { dataset: { group, filter }, value } });
    },
  };
}

test('학교별 기출 선택 자료: no grade filter preserves the selected 고2 geometry source through compose', async () => {
  const data = await catalog();
  const file = 'original/high/h2/2final/26_금당고_2학기_기말_고2_기하와벡터.js';
  const index = data.exams.findIndex(exam => exam.file === file);
  assert.ok(index >= 0, file);
  const choice = { action: 'go-compose', useSources: 'true' };
  const { w, click } = harness(data);
  w.state.view = 'find';
  w.state.find = { material: 'exam', query: '금당고' };
  assert.ok(w.findExams().some(exam => exam.file === file));
  await click({ action: 'source-toggle', exam: String(index) });
  await click(choice);
  assert.equal(w.state.view, 'compose');
  assert.equal(w.state.filters.grade, '고2');
  assert.equal(w.state.filters.semanticSubject, 'GEOMETRY');
  assert.deepEqual(plain(w.state.sources), [file]);
  assert.deepEqual(w.routeUrl().searchParams.getAll('source'), [file]);
  assert.deepEqual(plain(w.request().filters.sourceFiles), [file]);
  const scopes = w.scopeOptions();
  const expected = data.records.filter(row => row.sourceFile === file).map(row => row.questionUid);
  assert.equal(expected.length, 20);
  assert.deepEqual(new Set(scopes.flatMap(scope => scope.scopeQuestionUids)), new Set(expected));
  w.state.scopes = scopes.map(scope => scope.key);
  w.state.distribution = 'all';
  w.generate();
  assert.equal(w.state.selected.length, 20);
  assert.ok(w.state.selected.every(row => row.sourceFile === file));
  const reloaded = harness(data).w;
  reloaded.state.view = 'compose';
  reloaded.state.urlSources = w.routeUrl().searchParams.getAll('source');
  reloaded.applySourceRoute();
  assert.equal(reloaded.state.filters.grade, '고2');
  assert.equal(reloaded.state.filters.semanticSubject, 'GEOMETRY');
  assert.deepEqual(plain(reloaded.state.sources), [file]);

  const { w: restored, ctx, click: edit, popstate } = harness(data);
  restored.state.view = 'home';
  let address = ctx.location;
  ctx.history.pushState = ctx.history.replaceState = (_, __, next) => { address = new URL(next); };
  restored.applyDraft(plain(w.draft()));
  assert.equal(address.searchParams.get('view'), 'compose');
  assert.deepEqual(address.searchParams.getAll('source'), [file]);
  assert.deepEqual(plain(restored.state.selected.map(q => q.questionUid)), plain(w.state.selected.map(q => q.questionUid)));
  await edit({ action: 'sources-clear' });
  assert.deepEqual(plain(restored.state.sources), []);
  assert.deepEqual(address.searchParams.getAll('source'), []);
  assert.equal(address.searchParams.has('range'), false);
  await edit({ action: 'restore-cleared' });
  assert.deepEqual(plain(restored.state.sources), [file]);
  assert.deepEqual(address.searchParams.getAll('source'), [file]);
  assert.equal(restored.state.selected.length, 20);
  const savedAddress = address.href;
  await edit({ action: 'new-draft' });
  assert.deepEqual(address.searchParams.getAll('source'), []);
  await popstate(savedAddress);
  assert.deepEqual(plain(restored.state.sources), [file]);
  assert.deepEqual(new Set(restored.scopeOptions().flatMap(scope => scope.scopeQuestionUids)), new Set(expected));
});

test('학교별 기출 선택 자료: mixed grades, missing sources and a cleared selection cannot become a whole-grade paper', async () => {
  const data = await catalog();
  const { w, ctx, click } = harness(data);
  const file = 'original/high/h2/2final/26_금당고_2학기_기말_고2_기하와벡터.js';
  const another = data.exams.find(exam => exam.sourceGrade === '고1');
  const action = { action: 'go-compose', useSources: 'true' };
  for (const files of [[file, another.file], [file, 'not-in-catalog.js'], []]) {
    w.state.view = 'find';
    w.state.find = { material: 'exam' };
    w.state.sources = files;
    await click(action);
    assert.equal(w.state.view, 'find');
    assert.match(ctx.document.getElementById('status').textContent, /선택|학년/);
  }
  w.state.view = 'compose';
  w.state.urlSources = [file, 'not-in-catalog.js'];
  assert.match(w.applySourceRoute(), /다시 선택/);
  assert.equal(w.state.view, 'find');
  assert.match(ctx.document.getElementById('status').textContent, /다시 선택/);
  w.state.view = 'compose';
  w.state.urlSources = [file, another.file];
  assert.match(w.applySourceRoute(), /같은 학년/);
  assert.equal(w.state.view, 'find');
  assert.deepEqual(plain(w.state.sources), [file, another.file]);
  assert.match(ctx.document.getElementById('status').textContent, /같은 학년/);
});

test('reviewed 2009 Yeonhyang Q10 is discoverable under its original curriculum and historical topic', async () => {
  const file = 'original/middle/m3/2mid/19_연향중_2학기_중간_중3_수학.js';
  const uid = 'qid_v1_ffcfc4c246cfe45ac974c09a548ce9fb29df002e391f554db46d8407b4faa956';
  const source = { window: {} };
  vm.runInNewContext(read(`exams/${file}`), source);
  const question = source.window.questionBank[9];
  assert.equal(question.curriculum, '2009');
  assert.equal(question.id, 10);
  assert.equal(question.answer, '③');
  const exam = { file, grade: '중3', school: '연향중', year: 2019, contentType: '기출', semester: '2', examType: 'mid' };
  const record = {
    questionUid: uid, sourceFile: file, sourceOrdinal: 10, sourceGrade: exam.grade, year: exam.year,
    contentType: exam.contentType, legacyStandardUnit: question.standardUnit, difficultyBucket: question.difficultyBucket,
    identityStatus: 'VERIFIED', sourceIntegrityStatus: 'VERIFIED', sourceStatus: 'HOLD',
    assignmentFingerprint: await core.Canonical.assignmentFingerprint(question),
    sourceFingerprint: '1b60b3694284ff51f580f5e84cb9c2ab5b5ab7e962b3908858e00dc5ab0ef63f',
    curriculumKey: '', courseKey: '', L1: '', L2: '',
  };
  const modern = ['2015', '2022'].map((curriculumKey, i) => ({
    ...record, questionUid: `qid_v1_${String(i + 1).repeat(64)}`, year: [2020, 2027][i], curriculumKey,
    sourceFile: file.replace('19_', `${[20, 27][i]}_`), legacyStandardUnit: '삼각비',
  }));
  const data = {
    taxonomy: [], records: [record, ...modern],
    exams: [exam, ...modern.map(row => ({ ...exam, file: row.sourceFile, year: row.year }))],
  };
  const { w } = harness(data);
  const filters = { grade: '중3', curriculumKey: '2009' };
  const entry = w.unifiedIndex().byUid.get(uid);
  assert.equal(entry.originalCurriculum, '2009');
  assert.equal(entry.unitLabel, '피타고라스 정리');
  assert.equal(entry.rpmParent, undefined);
  assert.equal(core.matches(record, filters, { useMode: 'general' }), true);
  assert.equal(core.matches(record, filters), false);
  assert.equal(core.basicEligibility(record).ok, false);
  for (const field of ['questionUid', 'sourceFile', 'assignmentFingerprint'])
    assert.equal(core.reviewedHistoricalMiddleSource({ ...record, [field]: '' }), null, field);

  w.state.filters = w.reconcileUnifiedFilters(filters);
  assert.equal(w.state.filters.originalCurriculum, '2009');
  assert.match(w.filterMarkup(w.state.filters, 'compose', 'detail'), /value="2009" selected>2009 개정/);
  const [scope] = w.scopeOptions();
  assert.equal(scope.label, '피타고라스 정리');
  assert.deepEqual(plain(scope.scopeQuestionUids), [uid]);
  assert.equal(w.scopeOptions().length, 1);
  const quick = require('../archive/archive2-quick-pools.js');
  assert.equal(quick.buildPools(Unified.buildIndex([record])).stats.usable, 0);

  const verifyFinder = () => {
    assert.match(w.finderMoreFiltersMarkup(filters), /value="2009" selected>2009/);
    assert.deepEqual(plain(w.findExams({ ...filters, query: '피타고라스 정리' }).map(row => row.file)), [file]);
    for (const row of modern)
      assert.deepEqual(plain(w.findExams({ ...filters, curriculumKey: row.curriculumKey }).map(found => found.file)), [row.sourceFile]);
  };
  verifyFinder();
  const { finderPart } = await import('../tools/lib/build-archive2-catalog-shards.mjs');
  const { assembleFinder } = require('../archive/archive2-catalog-shards.js');
  w.state.light = { exams: data.exams };
  w.state.catalog = null;
  w.state.finderTable = assembleFinder({ finder: finderPart(root, data) }, core.normalizeFile);
  verifyFinder();
});

const GRADES = ['중1', '중2', '중3', '고1', '고2'];
const eligible = record => core.generalUseEligibility(record).ok;

test('the user decision is recorded as a display/selection-only policy and matches the module', () => {
  const policy = JSON.parse(read('data/archive2-unified-unit-policy.json'));
  for (const [key, value] of Object.entries(Unified.POLICY))
    assert.deepEqual(policy[key], value, key);
  assert.equal(policy.decidedBy, 'user');
  assert.equal(policy.decidedAt, '2026-10-29');
  assert.equal(policy.scope, 'DISPLAY_AND_SELECTION_GROUPING_ONLY');
  assert.equal(policy.keysUnchanged, true);
  assert.equal(policy.curriculumKeyConversion, false);
  assert.equal(policy.sourceAnnotationUsagePolicy.releasedCount, policy.sourceAnnotationUsagePolicy.released.length);
  assert.equal(policy.sourceAnnotationUsagePolicy.releasedCount, 27);
  for (const row of policy.sourceAnnotationUsagePolicy.released) {
    assert.match(row.questionUid, /^qid_v1_[0-9a-f]{64}$/);
    assert.ok(row.reasonCodes.length >= 2, row.questionUid);
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'tools/archive-pages-release-manifest.json'), 'utf8'));
  assert.ok(manifest.archiveRootFiles.includes('archive2-unified-units.js'));
  assert.ok(manifest.archiveDataFiles.includes('archive2-unified-unit-policy.json'));
  const html = read('workspace.html');
  const order = ['archive2-core.js', 'unit-past-exams-core.js', 'archive2-unified-units.js', 'archive2-workspace.js']
    .map(file => html.indexOf(file));
  assert.ok(order.every(position => position > 0) && order.every((position, i) => !i || position > order[i - 1]),
    'shared unit modules must load between the core and the workspace');
});

test('source hold annotations are not usage gates; the strict approval metric is untouched', async () => {
  const data = await catalog();
  const policy = JSON.parse(read('data/archive2-unified-unit-policy.json'));
  const byUid = new Map(data.records.map(record => [record.questionUid, record]));
  for (const row of policy.sourceAnnotationUsagePolicy.released) {
    const record = byUid.get(row.questionUid);
    assert.ok(record, row.questionUid);
    assert.equal(eligible(record), true, `${row.sourceFile}#${row.sourceOrdinal}`);
  }
  const base = data.records.find(record => core.basicEligibility(record, { canonicalAuthority: data.canonicalAuthority }).ok);
  for (const change of [{ sourceIssueHold: true }, { sourceDefectCandidate: true },
    { sourceQualityDisposition: 'SOURCE_BLOCKED' }, { sourceStatus: 'HOLD' }, { reviewStatus: 'HOLD' }]) {
    const record = { ...base, ...change };
    assert.equal(core.generalUseEligibility(record).ok, true, JSON.stringify(change));
  }
  // Strict approval stays strict.
  assert.equal(core.basicEligibility({ ...base, sourceIssueHold: true }, { canonicalAuthority: data.canonicalAuthority }).ok, false);
  assert.equal(core.basicEligibility({ ...base, sourceQualityDisposition: 'SOURCE_BLOCKED' }, { canonicalAuthority: data.canonicalAuthority }).ok, false);
  // Technical gates remain.
  assert.equal(core.generalUseEligibility({ ...base, identityStatus: 'UNRESOLVED' }).ok, false);
  assert.equal(core.generalUseEligibility({ ...base, sourceIntegrityStatus: 'UNRESOLVED' }).ok, false);
  assert.equal(core.generalUseEligibility({ ...base, sourceFingerprint: '' }).ok, false);
});

test('unified classification agrees with every production 단원별 기출 classification (current catalog join)', async () => {
  const data = await catalog();
  const context = { window: {} };
  context.window = context;
  vm.runInNewContext(read('question-index.js'), context);
  const index = context.questionIndex || context.window.questionIndex;
  assert.ok(Array.isArray(index) && index.length > 20000);
  const profileByGrade = Unified.GRADE_PROFILE;
  const unified = Unified.buildIndex(data.records, { projectionPolicy: data.projectionPolicy });
  // Question numbers are only an identity when they are unique inside their file.
  const entryByIdentity = new Map(), repeated = new Set();
  for (const entry of unified.byRecord.values()) {
    const identity = `${entry.record.sourceFile}#${entry.record.sourceQuestionNo}`;
    if (entryByIdentity.has(identity)) repeated.add(identity);
    entryByIdentity.set(identity, entry);
  }
  let compared = 0;
  const joined = joinedUnitIndex(data, index, JSON.parse(read('data/question_metadata.json')));
  assert.equal(joined.length, index.length, 'the production join must preserve every index row');
  for (const row of joined) {
    const profileId = profileByGrade[row.grade || row.sourceGrade];
    if (!profileId) continue;
    const result = UnitCore.classifyRecord(row, profileId);
    if (result.status !== 'classified') continue;
    const identity = `${UnitCore.normalizePath(row.sourceFile)}#${UnitCore.getQuestionNo(row)}`;
    const entry = repeated.has(identity) ? null : entryByIdentity.get(identity);
    if (!entry) continue;
    compared++;
    assert.equal(entry.unitKey, result.unitKey, `${row.sourceFile}#${row.id}`);
  }
  assert.ok(compared > 15000, `compared ${compared} classified question-index rows`);
});

test('unit-page join uses the exact current catalog parent without rewriting a stale source unit', () => {
  const file = 'original/middle/m1/2mid/synthetic-parent-join.js';
  const row = { sourceFile: file, sourceOrdinal: 13, id: 13, grade: '중1', examYear: 2025,
    standardUnitKey: 'M1-05', standardUnit: '기본 도형', subUnitKey: 'M1-05-BASIC_FIGURE' };
  const record = { sourceFile: file, sourceOrdinal: 13, sourceQuestionNo: '13', sourceGrade: '중1',
    questionUid: 'qid_v1_' + '1'.repeat(64), curriculumKey: '2022', courseKey: 'M1-2',
    L1: '입체도형', L2: '다면체와 회전체', legacyStandardUnitKey: row.standardUnitKey,
    legacyStandardUnit: row.standardUnit, identityStatus: 'VERIFIED', sourceIntegrityStatus: 'VERIFIED', sourceFingerprint: 'a'.repeat(64) };
  const before = JSON.stringify({ row, record }), data = { records: [record] };
  const expected = UnitCore.resolveRpmParent(record, 'm1');
  assert.equal(expected.status, 'EXACT');
  const legacy = UnitCore.classifyRecord(row, 'm1');
  assert.notEqual(legacy.unitKey, expected.parent.unitKey, 'the fixture must exercise a real stale/current parent difference');
  const joined = joinedUnitIndex(data, [row])[0];
  assert.equal(UnitCore.classifyRecord(joined, 'm1').unitKey, expected.parent.unitKey);
  assert.equal(Unified.buildIndex([record]).byRecord.get(record).unitKey, expected.parent.unitKey);
  assert.equal(joined.standardUnitKey, row.standardUnitKey, 'display joining must not rewrite the source key');
  assert.equal(JSON.stringify({ row, record }), before, 'source and canonical inputs stay unchanged');
  const otherOrdinal = { ...record, sourceOrdinal: 14, questionUid: 'qid_v1_' + '2'.repeat(64) };
  assert.equal(UnitCore.classifyRecord(joinedUnitIndex({ records: [otherOrdinal] }, [row])[0], 'm1').unitKey,
    legacy.unitKey, 'another UID/ordinal cannot lend its canonical parent');
  const wrongParent = { ...record, L1: '없는 대단원', L2: '없는 중단원' };
  const wrong = joinedUnitIndex({ records: [wrongParent] }, [row])[0];
  assert.notEqual(wrong.rpmParentResolution.status, 'EXACT');
  assert.notEqual(UnitCore.classifyRecord(wrong, 'm1').unitKey, expected.parent.unitKey,
    'an invalid canonical parent cannot be treated as the valid one');
});

test('every catalog record with a grade is placed; the only unplaced ones lack a registered grade', async () => {
  const data = await catalog();
  const index = Unified.buildIndex(data.records, { projectionPolicy: data.projectionPolicy });
  const { overall } = index.stats;
  assert.equal(overall.total, data.records.length);
  assert.equal(overall.placed + overall.unplaced, overall.total);
  assert.deepEqual(Object.keys(overall.unplacedReasons), overall.unplaced ? ['GRADE_UNRESOLVED'] : []);
  for (const record of index.unplacedRecords) assert.ok(!(record.effectiveBrowseGrade || record.sourceGrade));
  // Far more than the canonical-parent scope list could place (28.3%).
  assert.ok(overall.placed / overall.total > 0.85, `placed ${overall.placed}/${overall.total}`);
  assert.ok(overall.unitPlaced / overall.total > 0.75, `unit-placed ${overall.unitPlaced}/${overall.total}`);
  for (const record of data.records) {
    const entry = index.byRecord.get(record);
    if (!entry) continue;
    // Display grouping only: the record itself is never rewritten.
    assert.ok(!('unifiedUnitKey' in record));
  }
  const upperGrades = ['고2', '고3'];
  const scoped = Unified.buildIndex(data.records, { projectionPolicy: data.projectionPolicy, sourceGrades: upperGrades });
  assert.ok(upperGrades.some(grade => index.views[grade].some(entry => entry.grade !== grade)),
    'the catalog has questions projected from one upper grade into the other');
  for (const grade of upperGrades) {
    assert.deepEqual(scoped.views[grade].map(entry => entry.uid), index.views[grade].map(entry => entry.uid));
  }
  assert.equal(scoped.views['고1'].length, 0);
});

test('compose shows one clean unit list per grade with 2015 and 2022 items merged', async () => {
  const data = await catalog();
  for (const grade of GRADES) {
    const { w } = harness(data);
    w.state.filters = { grade };
    const scopes = w.scopeOptions();
    assert.ok(scopes.length >= 8, `${grade} has ${scopes.length} scopes`);
    const labels = scopes.map(scope => scope.fullLabel);
    assert.equal(new Set(labels).size, labels.length, `${grade} duplicate labels`);
    for (const scope of scopes) {
      assert.ok(scope.unified && scope.basicScope && scope.count > 0, scope.key);
      assert.ok(!/·\s*(2015|2022|통합)\s*$/.test(scope.label), scope.label);
      assert.equal(scope.count, scope.scopeQuestionUids.length);
      assert.equal(new Set(scope.scopeQuestionUids).size, scope.count);
    }
    // A UID is counted once across the whole list and equals the eligible placed view.
    const all = scopes.flatMap(scope => scope.scopeQuestionUids);
    assert.equal(new Set(all).size, all.length);
    const index = w.unifiedIndex();
    const expected = new Set(index.views[grade].filter(entry => eligible(entry.record)).map(entry => entry.uid));
    assert.equal(all.length, expected.size, grade);
    // 단원 미분류 comes last inside its subject group.
    const bySubject = new Map();
    for (const scope of scopes) bySubject.set(scope.L1, [...(bySubject.get(scope.L1) || []), scope]);
    for (const rows of bySubject.values())
      assert.deepEqual(rows.map(row => row.unclassified), [...rows.map(row => row.unclassified)].sort((a, b) => a - b));
    // 머리 안내는 한 줄이다(2015·2022 개정이 한 목록이라는 설명은 목록이 하나이므로 따로 하지 않는다).
    assert.ok(w.renderScopes().includes('단원을 고르세요. 숫자는 지금 낼 수 있는 문항 수입니다.'), 'the screen explains the unit list in one line');
  }
  const { w } = harness(data);
  w.state.filters = { grade: '고1' };
  const scopes = w.scopeOptions();
  assert.deepEqual(plain([...new Set(scopes.map(scope => scope.L1))].filter(label => label !== Unified.NO_SUBJECT_LABEL)), ['공통수학1', '공통수학2']);
});

test('고2·고3 subjects, the optional original-curriculum filter and the subject filter narrow one list', async () => {
  const data = await catalog();
  const { w } = harness(data);
  w.state.filters = { grade: '고2' };
  const all = w.scopeOptions();
  assert.deepEqual(plain([...new Set(all.map(scope => scope.L1))].filter(label => label !== Unified.NO_SUBJECT_LABEL)),
    ['대수', '미적분Ⅰ', '확률과 통계', '미적분Ⅱ', '기하']);
  w.state.filters = { grade: '고2', semanticSubject: 'ALGEBRA' };
  const algebra = w.scopeOptions();
  assert.ok(algebra.length && algebra.every(scope => scope.L1 === '대수'));
  assert.ok(algebra.reduce((n, scope) => n + scope.count, 0) < all.reduce((n, scope) => n + scope.count, 0));
  const index = w.unifiedIndex();
  const count = filters => (w.state.filters = filters, w.scopeOptions().reduce((n, scope) => n + scope.count, 0));
  const total = count({ grade: '중2' });
  const y2015 = count({ grade: '중2', originalCurriculum: '2015' });
  const y2022 = count({ grade: '중2', originalCurriculum: '2022' });
  assert.ok(y2015 > 0 && y2022 > 0 && y2015 + y2022 <= total);
  for (const curriculum of ['2015', '2022']) {
    w.state.filters = { grade: '중2', originalCurriculum: curriculum };
    for (const scope of w.scopeOptions())
      for (const uid of scope.scopeQuestionUids)
        assert.equal(index.byUid.get(uid).originalCurriculum, curriculum);
  }
  // The filter is a selection aid only: it never reaches the replayed/saved request.
  w.state.filters = { grade: '중2', originalCurriculum: '2022', semanticSubject: '', curriculumKey: '2022', courseKey: 'M2-1' };
  const filters = w.request().filters;
  for (const key of ['originalCurriculum', 'semanticSubject', 'curriculumKey', 'courseKey', 'family'])
    assert.ok(!(key in filters), key);
});

test('a paper mixing 2015 and 2022 items of one unit passes review and the saved-paper/server filter contract', async () => {
  const data = await catalog();
  const { w } = harness(data);
  w.state.filters = { grade: '고1' };
  const index = w.unifiedIndex();
  const scope = w.scopeOptions()
    .filter(candidate => !candidate.unclassified)
    .map(candidate => ({
      candidate,
      curricula: new Set(candidate.scopeQuestionUids.map(uid => index.byUid.get(uid).originalCurriculum)),
    }))
    .filter(row => row.curricula.has('2015') && row.curricula.has('2022'))
    .sort((a, b) => a.candidate.count - b.candidate.count)[0]?.candidate;
  assert.ok(scope, 'a unit with both curricula exists');
  w.state.scopes = [scope.key];
  w.state.distribution = 'pool';
  w.state.count = Math.min(scope.count, 24);
  // Pool selection draws from the whole unit; make sure both curricula are available to it.
  w.generate();
  assert.ok(w.state.selected.length > 0);
  assert.equal(w.review().hardFailures.length, 0, JSON.stringify(w.review()));
  // Force a paper that contains both curricula (selection is recency/random based).
  const mixed = ['2015', '2022'].flatMap(curriculum =>
    scope.scopeQuestionUids.filter(uid => index.byUid.get(uid).originalCurriculum === curriculum).slice(0, 3));
  w.state.distribution = 'custom';
  w.state.custom = { [scope.key]: { count: mixed.length } };
  const request = w.request();
  const rowId = request.rows[0].id;
  w.state.selected = mixed.map(uid => ({ ...w.state.byUid.get(uid), rowId }));
  w.state.rows = request.rows;
  const result = core.review(w.state.selected, w.request(true));
  assert.notEqual(result.status, 'HARD_BLOCK', JSON.stringify(result));
  assert.equal(new Set(w.state.selected.map(record => index.byUid.get(record.questionUid).originalCurriculum)).size, 2);
  // Server contract: allowed keys, non-empty primaryPaths, and the worker replays every question.
  const saved = await import('../apmath/worker-backup/worker/helpers/archive-saved-papers.js');
  const filters = w.compactSaveFilters(w.request(true).filters);
  await saved.computeSavedPaperRequestHash({
    schema_version: saved.SAVED_PAPER_SCHEMA,
    save_batch_id: crypto.randomUUID(),
    index_version: data.indexVersion,
    selection_filters: filters,
    papers: [{ part_index: 0, questions: [] }],
  });
  assert.ok(filters.primaryPaths.length > 0);
  for (const record of w.state.selected) {
    assert.equal(core.generalUseEligibility(record).ok, true);
    assert.equal(core.matches(record, filters, {
      useMode: 'general', canonicalAuthority: data.canonicalAuthority, projectionPolicy: data.projectionPolicy,
    }), true, record.questionUid);
  }
});

test('questions without unit evidence stay selectable in a per-subject 단원 미분류 scope', async () => {
  const data = await catalog();
  const { w } = harness(data);
  let total = 0;
  for (const grade of GRADES) {
    w.state.filters = { grade };
    const scopes = w.scopeOptions().filter(scope => scope.unclassified);
    for (const scope of scopes) {
      assert.equal(scope.label, Unified.UNCLASSIFIED_LABEL);
      total += scope.count;
    }
  }
  // 단원 힌트(metaHintUnit)가 미분류를 거의 다 단원에 넣으므로 미분류 문항 수는 운영 데이터에 따라 0까지 줄 수 있다. 개수를 고정하지 않고,
  // 통합 단원 층이 미분류로 본 문항은 빠짐없이 미분류 범위로 제공되는지만 본다.
  const unclassifiedRows = data.records.filter(record => GRADES.includes(record.effectiveBrowseGrade || record.sourceGrade) &&
    Unified.classify(record, { projectionPolicy: data.projectionPolicy }).entry.unclassified).length;
  assert.equal(total, unclassifiedRows, `unclassified-but-offered ${total} of ${unclassifiedRows}`);
  w.state.filters = { grade: '중3' };
  const scope = w.scopeOptions().find(row => row.unclassified && row.count >= 5);
  if (!scope) return;
  w.state.scopes = [scope.key];
  w.state.distribution = 'pool';
  w.state.count = 5;
  w.generate();
  assert.equal(w.state.selected.length, 5);
  assert.equal(w.review().hardFailures.length, 0, JSON.stringify(w.review()));
});

test('2026 팔마중 중3 2학기 중간 and 팔마고 고2 1학기 기말 now produce scopes and a preview via the source route', async () => {
  const data = await catalog();
  for (const [file, grade, expectedCount] of [
    ['original/middle/m3/2mid/26_팔마중_2학기_중간_중3_기출.js', '중3', 24],
    ['original/high/h2/1final/26_팔마고_1학기_기말_고2_대수.js', '고2', 21],
  ]) {
    const { w } = harness(data);
    w.state.view = 'compose';
    w.state.urlSources = [file];
    w.state.urlRange = 'all';
    w.applySourceRoute();
    assert.equal(w.state.filters.grade, grade);
    assert.deepEqual(plain(w.state.sources), [file]);
    const scopes = w.scopeOptions();
    assert.ok(scopes.length >= 1, file);
    assert.equal(scopes.reduce((n, scope) => n + scope.count, 0), expectedCount, file);
    assert.equal(w.state.scopes.length, scopes.length, 'range=all selects every offered unit');
    w.generate();
    assert.equal(w.state.selected.length, expectedCount, file);
    assert.ok(w.state.selected.every(record => record.sourceFile === file));
    assert.equal(w.review().hardFailures.length, 0, JSON.stringify(w.review()));
  }
});

test('drafts from the per-curriculum list restore their questions and drop old scope keys with a visible notice', async () => {
  const data = await catalog();
  const { w } = harness(data);
  w.state.filters = { grade: '고1', curriculumKey: '2022', courseKey: '공통수학1' };
  w.state.filters = w.reconcileUnifiedFilters(w.state.filters);
  assert.equal(w.state.filters.originalCurriculum, '2022', 'old curriculum select becomes the optional filter');
  assert.equal(w.state.filters.semanticSubject, 'COMMON_MATH_1');
  assert.equal(w.state.filters.curriculumKey, '');
  w.state.filters = { grade: '고1' };
  const scope = w.scopeOptions().find(row => !row.unclassified);
  w.state.scopes = [scope.key];
  w.state.distribution = 'pool';
  w.state.count = 6;
  w.generate();
  const fresh = plain(w.draft());
  assert.deepEqual(fresh.scopes, [scope.key]);
  // Same-version unified draft keeps its scope.
  w.applyDraft(plain(fresh));
  assert.deepEqual(plain(w.state.scopes), [scope.key]);
  assert.equal(w.state.scopeNotice, '');
  // An old draft: per-curriculum scope key and path-only scope source, unknown old subject value.
  const old = plain(fresh);
  old.scopes = ['scope-3-입체도형의겉넓이와부피-2015'];
  old.scopeSourcePaths = ['["2015","M1-2","x","y"]'];
  old.filters = { grade: '고1', curriculumKey: '2015', courseKey: '', semanticSubject: 'H1_2015_MATH_UP' };
  w.applyDraft(old);
  assert.deepEqual(plain(w.state.scopes), []);
  assert.match(w.state.scopeNotice, /제외/);
  assert.equal(w.state.selected.length, fresh.selected.length, 'the frozen paper itself is kept');
  assert.equal(w.state.filters.semanticSubject, 'COMMON_MATH_1', '옛 4과목 목록의 수학(상)은 묶음 규칙의 공통수학1로 받는다(초안이 열리고 과목이 이어진다)');
  assert.equal(w.state.filters.originalCurriculum, '2015');
  assert.match(w.renderScopes(), /제외/);
  // 수학(하) 옛 값은 공통수학2로, 어느 쪽에도 없는 값은 전체(비움)로 열린다.
  w.applyDraft({ ...plain(old), filters: { ...old.filters, semanticSubject: 'H1_2015_MATH_DOWN' } });
  assert.equal(w.state.filters.semanticSubject, 'COMMON_MATH_2');
  w.applyDraft({ ...plain(old), filters: { ...old.filters, semanticSubject: 'SOMETHING_ELSE' } });
  assert.equal(w.state.filters.semanticSubject, '', 'a value no list knows is still dropped');
});

test('compose list stays fast on the real catalog (cold 500 ms budget)', async () => {
  const data = await catalog();
  const measurements = [];
  for (const grade of GRADES) {
    for (const semanticSubject of ['', grade === '고2' ? 'ALGEBRA' : '']) {
      const { w } = harness(data);
      w.state.filters = { grade, semanticSubject };
      w.unifiedIndex();
      let best = Infinity;
      for (let attempt = 0; attempt < 3; attempt++) {
        const started = performance.now();
        w.scopeOptions();
        best = Math.min(best, performance.now() - started);
      }
      measurements.push([grade, semanticSubject, Math.round(best)]);
      assert.ok(best < timeBudget(500), `${grade}/${semanticSubject}: ${best.toFixed(0)}ms`);
    }
  }
  // Building the shared index happens once per catalog load.
  const started = performance.now();
  Unified.buildIndex(data.records, { projectionPolicy: data.projectionPolicy });
  assert.ok(performance.now() - started < timeBudget(1500), 'index build');
  console.log('unified scope ms', JSON.stringify(measurements));
});

test('data status view describes the unified policy and counts what the unified list places', async () => {
  const data = await catalog();
  const { w } = harness(data);
  const health = w.unifiedHealth();
  assert.ok(health.placed > 20000);
  assert.equal(health.placed, health.unit + health.unclassified);
  assert.deepEqual(Object.keys(health.unplacedReasons), health.unplaced ? ['GRADE_UNRESOLVED'] : []);
  w.state.healthUnified = health;
  w.state.healthComposeScope = health.placed;
  const html = w.renderHealth();
  assert.match(html, /교육과정 통합 표시/);
  assert.match(html, /원본 교육과정·키·메타데이터는 바꾸지 않습니다/);
  assert.match(html, /archive2-unified-unit-policy\.json/);
});

test('a saved paper made from fallback-only (non-canonical) questions can be reopened as a revision draft', async () => {
  const data = await catalog();
  const { w } = harness(data);
  // Questions whose raw path key is blank but whose general-use fallback taxonomy is complete:
  // the saved filters carry the general-mode key, the old strict check would not know it.
  const fallbackOnly = new Set(data.records
    .filter(record => eligible(record) && core.pathKey(record, 4) !== core.generalPathKey(record, 4))
    .map(record => record.questionUid));
  assert.ok(fallbackOnly.size > 1000, `fallback-only questions: ${fallbackOnly.size}`);
  const first = data.records.find(record => fallbackOnly.has(record.questionUid) && Unified.GRADE_PROFILE[record.sourceGrade]);
  w.state.filters = { grade: first.sourceGrade };
  const scope = w.scopeOptions().find(row => row.scopeQuestionUids.includes(first.questionUid));
  const sample = scope.scopeQuestionUids.filter(uid => fallbackOnly.has(uid)).slice(0, 3).map(uid => w.state.byUid.get(uid));
  assert.ok(sample.length >= 1 && sample.every(record => core.pathKey(record, 4) !== core.generalPathKey(record, 4)));
  w.state.scopes = [scope.key];
  w.state.distribution = 'custom';
  w.state.custom = { [scope.key]: { count: sample.length } };
  const request = w.request();
  w.state.rows = request.rows;
  w.state.selected = sample.map(record => ({ ...record, rowId: request.rows[0].id }));
  // A unit that holds only fallback-taxonomy questions records only general-mode path keys.
  const filters = {
    ...w.compactSaveFilters(w.request(true).filters),
    primaryPaths: [...new Set(sample.map(record => core.generalPathKey(record, 4)))],
  };
  assert.ok(filters.primaryPaths.every(key => key !== core.pathKey(sample[0], 4)));
  const paper = {
    id: '00000000-0000-4000-8000-000000000999',
    title: 'unified saved paper',
    snapshot_hash: 'b'.repeat(64),
    snapshot: {
      questions: sample.map(record => ({
        questionUid: record.questionUid, sourceFingerprint: record.sourceFingerprint,
        sourceArchiveFile: record.sourceFile, sourceOrdinal: record.sourceOrdinal, content: '<p>frozen</p>',
      })),
      meta: { title: 'unified saved paper', questionUids: sample.map(record => record.questionUid), printHeaderOptions: { title: 'unified saved paper' } },
      selectionFilters: filters,
    },
  };
  const fresh = harness(data).w;
  fresh.applySavedPaperRevision(plain(paper));
  assert.deepEqual(plain(fresh.state.selected.map(row => row.questionUid)), plain(sample.map(record => record.questionUid)));
  assert.equal(fresh.state.derivationSource.parentId, paper.id);
  // The same request stays valid when a (very large) unit would exceed the server's size limit.
  const big = w.compactSaveFilters({ ...filters, scopeQuestionUids: Array.from({ length: 4000 }, (_, i) => 'qid_v1_' + String(i).padStart(64, '0')) });
  assert.ok(JSON.stringify(big).length < 150000);
  assert.ok(big.scopeQuestionUids.every(uid => w.state.selected.some(record => record.questionUid === uid)));
});

test('per-question identity rules of 단원별 기출 are honoured and never served from the key/label cache', async () => {
  const data = await catalog();
  const special = data.records.find(record =>
    record.sourceFile === 'original/high/h2/1final/25_제일고_1학기_기말_고2_대수c.js' && String(record.sourceQuestionNo) === '22');
  assert.ok(special, 'the explicitly ignored question exists');
  assert.equal(UnitCore.hasIdentityRule({ sourceFile: special.sourceFile, id: 22 }, 'h2'), true);
  assert.equal(UnitCore.hasIdentityRule({ sourceFile: special.sourceFile, id: 21 }, 'h2'), false);
  assert.equal(UnitCore.hasIdentityRule({ sourceFile: 'original/high/h1/1final/22_효천고_1학기_기말_고1_기출.js', id: 12 }, 'h1'), true);
  // A normal question with the same legacy key and label is classified first, so a cache keyed
  // by key/label alone would wrongly classify the ignored one as well.
  const twin = data.records.find(record => record !== special && record.sourceGrade === '고2' &&
    record.legacyStandardUnitKey === special.legacyStandardUnitKey && record.legacyStandardUnit === special.legacyStandardUnit);
  assert.ok(twin, 'a twin with the same key and label exists');
  const index = Unified.buildIndex([twin, special], { projectionPolicy: data.projectionPolicy });
  assert.equal(index.byRecord.get(twin).unclassified, false);
  assert.equal(index.byRecord.get(special).unclassified, true);
  assert.equal(UnitCore.classifyRecord({ sourceFile: special.sourceFile, id: 22, standardUnitKey: special.legacyStandardUnitKey, standardUnit: special.legacyStandardUnit }, 'h2').status, 'ignored');
});

// ---- S7: simple compose and finder screens on the unified layer ----
const selectedOption = (html, id) => {
  const select = html.match(new RegExp(`<select id="${id}">([\\s\\S]*?)</select>`))[1];
  const options = [...select.matchAll(/<option value="(\d+)"( selected)?>([^<]*)<\/option>/g)]
    .map(([, value, selected, label]) => ({ value: Number(value), selected: Boolean(selected), label }));
  return { options, selected: options.find(option => option.selected) };
};

test('range start/end default to the first and last real unit and never list 단원 미분류', async () => {
  const data = await catalog();
  for (const grade of GRADES) {
    const { w } = harness(data);
    w.state.filters = { grade };
    const scopes = w.scopeOptions();
    const html = w.renderScopes();
    const real = scopes.map((scope, index) => ({ scope, index })).filter(row => !row.scope.unclassified);
    const start = selectedOption(html, 'scope-start'), end = selectedOption(html, 'scope-end');
    assert.equal(start.selected.value, real[0].index, grade);
    assert.equal(end.selected.value, real.at(-1).index, grade);
    assert.equal(start.options.length, real.length, grade);
    assert.ok(![...start.options, ...end.options].some(option => /단원 미분류/.test(option.label)), grade);
    assert.ok(!scopes[end.selected.value].unclassified, grade);
    assert.ok(!/·\s*(2015|2022)|통합/.test(html.replace(/2015·2022 개정/g, '')), `${grade} suffix`);
  }
  const { w } = harness(data);
  w.state.filters = { grade: '고1' };
  const html = w.renderScopes();
  // 과목을 못 정한 미분류 문항이 있을 때만 "기타 문항" 묶음이 보인다(고1 `수학(상)` 같은 옛 과목명은 대응 과목표로 과목이 정해져 없어질 수 있다).
  const noSubject = data.records.some(record => (record.effectiveBrowseGrade || record.sourceGrade) === '고1' &&
    !Unified.classify(record, { projectionPolicy: data.projectionPolicy }).entry.subject);
  assert.equal(html.includes(Unified.NO_SUBJECT_LABEL), noSubject);
  assert.ok(!/과목 미정/.test(html));
  assert.ok(/data-action="scope-range"/.test(html));
});

test('the compose screen keeps only grade, subject, scope, 단계 and 문항 수 outside 더 자세한 조건', async () => {
  const data = await catalog();
  const { w } = harness(data);
  w.state.filters = { grade: '고2', semanticSubject: 'ALGEBRA' };
  const primary = w.filterMarkup(w.state.filters, 'compose', 'primary');
  // 학년은 학년 색 버튼 6개, 과목은 칩(고2·고3 여러 과목): 선택 상자(data-filter)가 아니라 버튼이다.
  assert.equal([...primary.matchAll(/data-action="compose-grade"/g)].length, 6);
  assert.ok(/data-action="compose-subject"/.test(primary) && /class="cz-chips"/.test(primary));
  assert.ok(!/data-filter=/.test(primary));
  const composition = w.renderComposition();
  const [outside, detail] = composition.split('<details class="compose-detail cz-detail"');
  assert.ok(/class="compose-difficulty cz-levels"/.test(outside) && /data-action="bucket-all"/.test(outside) && /id="count"/.test(outside));
  assert.ok(!/data-filter=/.test(outside));
  const fields = [...detail.matchAll(/data-filter="(\w+)"/g)].map(match => match[1]);
  for (const field of ['originalCurriculum', 'school', 'axis', 'yearFrom', 'yearTo', 'metaL3', 'metaPT', 'metaTPL', 'metaApprovedOnly']) assert.ok(fields.includes(field), field);
  // the strict concept/type pair is only shown for an older draft that still carries it
  assert.ok(!fields.includes('L3') && !fields.includes('L4'));
  assert.ok(!/2015·2022 통합|통합\)/.test(composition));
  w.state.filters = { grade: '고2', semanticSubject: 'ALGEBRA', school: Object.keys(Object.fromEntries(data.records.map(r => [r.school, 1])))[0] };
  assert.match(w.renderComposition(), /더 자세한 조건 <span class="badge"[^>]*>1개 적용 중/);
});

test('고2/고3 open on 대수 (first subject in curriculum order) with enough questions, other grades keep the full list, 전체 과목 stays selectable', async () => {
  const data = await catalog();
  const view = harness(data);
  const index = view.w.unifiedIndex();
  for (const grade of ['고2', '고3']) {
    const expected = Unified.defaultSubject(index, grade);
    assert.equal(expected, 'ALGEBRA', grade);
    assert.ok(Unified.subjectsForGrade(grade).some(subject => subject.value === expected), grade);
    const { w, change } = harness(data);
    w.state.filters = { grade: '고1' };
    await change('compose', 'grade', grade);
    assert.equal(w.state.filters.semanticSubject, expected, grade);
    const scopes = w.scopeOptions();
    assert.ok(scopes.length >= 5 && scopes.every(scope => scope.L1 === Unified.subjectByValue(grade, expected).label ||
      scope.L1 === Unified.NO_SUBJECT_LABEL), grade);
    // usable out of the box: the first two listed units of the default subject can supply the
    // default 10 questions per unit
    const real = scopes.filter(scope => !scope.unclassified);
    assert.ok(real.length >= 2, grade);
    for (const scope of real.slice(0, 2)) assert.ok(scope.count >= 10, `${grade} ${scope.L2 || scope.label} ${scope.count}`);
    // choosing 전체 과목 explicitly is kept
    await change('compose', 'semanticSubject', '');
    assert.equal(w.state.filters.semanticSubject, '');
    assert.ok(new Set(w.scopeOptions().map(scope => scope.L1)).size > 1);
  }
  for (const grade of ['중1', '중2', '중3', '고1']) {
    const { w, change } = harness(data);
    w.state.filters = { grade: '고2', semanticSubject: 'ALGEBRA' };
    await change('compose', 'grade', grade);
    assert.equal(w.state.filters.semanticSubject, '', grade);
  }
});

test('finder subject filter uses the units an exam covers (2015 수학(상) with 도형의 방정식 is 공통수학2)', async () => {
  const data = await catalog();
  const { w } = harness(data);
  const exam = data.exams.find(row => row.file === 'original/high/h1/1final/24_금당고_1학기_기말_고1_기출.js');
  assert.ok(exam && exam.courseRanges.some(range => range.standardCourse === '수학(상)'));
  const files = filters => (w.state.find = filters, new Set(w.findExams().map(row => row.file)));
  const common2 = files({ grade: '고1', semanticSubject: 'COMMON_MATH_2' });
  const common1 = files({ grade: '고1', semanticSubject: 'COMMON_MATH_1' });
  assert.ok(common1.has(exam.file) && common2.has(exam.file));
  const all = files({ grade: '고1' });
  assert.ok([...common1, ...common2].every(file => all.has(file)));
  // the covered subjects come from the questions' units, and nothing the shared matcher found is lost
  const covered = Unified.examSubjects(w.unifiedIndex());
  const finderIndex = core.buildFinderIndex(data);
  for (const [subject, found] of [['COMMON_MATH_1', common1], ['COMMON_MATH_2', common2]]) {
    for (const row of data.exams.filter(item => item.effectiveBrowseGrade === '고1')) {
      const legacy = core.finderMatches(row, { grade: '고1', semanticSubject: subject }, finderIndex);
      if (legacy) assert.ok(found.has(row.file), `${subject} lost ${row.file}`);
      const set = covered.get(core.normalizeFile(row.file));
      if (set?.size && found.has(row.file)) assert.ok(set.has(subject));
    }
  }
  assert.ok(common2.size > 100, `공통수학2 exams ${common2.size}`);
  // No grade: the subject spans every unified subject; curriculum stays an independent narrowing.
  const noGrade = files({ semanticSubject: 'COMMON_MATH_2' });
  assert.equal(noGrade.size, common2.size);
  const only2015 = files({ grade: '고1', semanticSubject: 'COMMON_MATH_2', curriculumKey: '2015' });
  assert.ok(only2015.has(exam.file) && only2015.size < common2.size);
});

test('finder filter markup and URL reconcile use unified subjects without 과목 계열', async () => {
  const data = await catalog();
  const { w } = harness(data);
  const field = filters => w.finderMoreFiltersMarkup(filters);
  const optionLabels = html => [...(html.match(/data-filter="semanticSubject"[^>]*>([\s\S]*?)<\/select>/)?.[1] || '').matchAll(/<option[^>]*>([^<]*)</g)].map(match => match[1]);
  assert.deepEqual(optionLabels(field({})), ['전체 과목', '공통수학1', '공통수학2', '대수', '미적분Ⅰ', '확률과 통계', '미적분Ⅱ', '기하']);
  assert.deepEqual(optionLabels(field({ grade: '고1' })), ['전체 과목', '공통수학1', '공통수학2']);
  assert.deepEqual(optionLabels(field({ grade: '고2' })), ['전체 과목', '대수', '미적분Ⅰ', '확률과 통계', '미적분Ⅱ', '기하']);
  assert.ok(!/semanticSubject/.test(field({ grade: '중2' })));
  assert.ok(!/과목 계열|finder-family|data-filter="family"/.test(field({})));
  assert.ok(!/수학\(상\)|수학\(하\)/.test(field({ grade: '고1' })));
  // legacy URLs: family and unified subject values survive; foreign values are dropped
  assert.deepEqual(plain(w.reconcileFinderFilters({ family: 'COMMON_2' })).semanticSubject, 'COMMON_MATH_2');
  assert.equal(w.reconcileFinderFilters({ family: 'COMMON_2' }).family, '');
  assert.equal(w.reconcileFinderFilters({ grade: '고2', semanticSubject: 'GEOMETRY' }).semanticSubject, 'GEOMETRY');
  assert.equal(w.reconcileFinderFilters({ grade: '고1', semanticSubject: 'GEOMETRY' }).semanticSubject, '');
  assert.equal(w.reconcileFinderFilters({ grade: '중1', semanticSubject: 'ALGEBRA', courseKey: 'M1-1' }).semanticSubject, '');
});
