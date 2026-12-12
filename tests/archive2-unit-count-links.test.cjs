const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { core, workspace, productionCatalog } = require('./helpers/archive2-scope-harness.cjs');
const source = require('../archive/archive2-source.js');
let production;
const liveCatalog = () => (production ||= productionCatalog());

function authorizedUnits(data, filters) {
  const state = { catalog: data, canonicalAuthority: data.canonicalAuthority };
  const units = new Map();
  for (const row of data.records) {
    if (!core.matches(row, filters, state) || !core.eligibility(row, state).ok) continue;
    const parent = core.basicScopeParent(row, data.basicScopeLinks, data.canonicalAuthority);
    if (!parent) continue;
    if (!units.has(parent.L2)) units.set(parent.L2, new Set());
    units.get(parent.L2).add(row.questionUid);
  }
  return units;
}

test('the reported empty middle1 units count their existing questions without inventing curriculum membership', async () => {
  const { data } = await liveCatalog();
  const before = JSON.stringify(data.records);
  for (const [curriculumKey, labels] of [
    ['', ['입체도형의 겉넓이와 부피', '도수분포표와 상대도수', '대푯값']],
    ['2015', ['입체도형의 겉넓이와 부피', '자료의 정리와 해석']],
    ['2022', ['입체도형의 겉넓이와 부피', '도수분포표와 상대도수', '대푯값']],
  ]) {
    const filters = { grade: '중1', curriculumKey };
    const app = workspace(filters, data);
    const scopes = app.scopeOptions();
    const expectedUnits = authorizedUnits(data, filters);
    let nonemptyUnits = 0;
    for (const label of labels) {
      const targets = scopes.filter(s => s.basicScope && s.L2 === label);
      const expected = expectedUnits.get(label) || new Set();
      if (!expected.size) {
        assert.equal(targets.length, 0, `${curriculumKey || 'all'} ${label} has no authorized rows to display`);
        continue;
      }
      nonemptyUnits += 1;
      // 같은 이름이라도 통합 승인 전에는 교육과정별로 표시한다. 합계와 각 줄을 모두 검증한다.
      assert.ok(targets.length, label);
      assert.equal(new Set(targets.map(target => target.label)).size, targets.length);
      const uids = targets.flatMap(target => target.scopeQuestionUids);
      assert.equal(uids.length, expected.size, label);
      assert.deepEqual(new Set(uids), expected);
      for (const target of targets) {
        assert.equal(target.count, target.scopeQuestionUids.length);
        assert.ok(target.count > 0);
        const curriculum = curriculumKey || target.label.match(/ · (2015|2022)$/)?.[1];
        if (targets.length > 1) assert.ok(curriculum, target.label);
        if (curriculum)
          assert.ok(target.scopeQuestionUids.every(uid => data.records.find(r => r.questionUid === uid).curriculumKey === curriculum));
      }
    }
    assert.ok(nonemptyUnits > 0, `${curriculumKey || 'all'} has eligible rows in the tested units`);
  }
  assert.equal(JSON.stringify(data.records), before);
});

test('statistics sharing a legacy parent cannot leak into the other selected unit or replacement row', async () => {
  const { data } = await liveCatalog();
  const app = workspace({ grade: '중1', curriculumKey: '2022' }, data);
  const scopes = app.scopeOptions();
  const frequency = scopes.find(s => s.L2 === '도수분포표와 상대도수');
  const central = scopes.find(s => s.L2 === '대푯값');
  assert.ok(frequency.scopeQuestionUids.every(uid => !central.scopeQuestionUids.includes(uid)));
  for (const target of [frequency, central]) {
    app.state.scopes = [target.key];
    app.state.distribution = 'all';
    const req = app.request();
    const result = core.selectBlueprint(data.records, req);
    assert.equal(result.ok, true, JSON.stringify(result.shortages));
    assert.equal(result.selected.length, target.eligibleCount);
    assert.ok(result.selected.every(r => target.scopeQuestionUids.includes(r.questionUid)));
    assert.notEqual(core.review(result.selected, req).status, 'HARD_BLOCK');
    const other = target === frequency ? central : frequency;
    const wrong = data.records.find(r => other.scopeQuestionUids.includes(r.questionUid));
    assert.ok(wrong);
    // Force a matching legacy path even after the catalog separates these units.
    const collidingRow = { ...req.rows[0], paths: [...req.rows[0].paths, core.pathKey(wrong, 4)] };
    const collidingRequest = { ...req, rows: [collidingRow, ...req.rows.slice(1)] };
    assert.equal(core.matches(wrong, req.filters), false);
    assert.equal(core.rowMatches(wrong, collidingRow), false);
    assert.equal(core.review([{ ...wrong, rowId: collidingRow.id }, ...result.selected.slice(1)], collidingRequest).status, 'HARD_BLOCK');
    app.state.distribution = 'pool';
    app.state.count = 5;
    const pooled = core.selectBlueprint(data.records, app.request());
    assert.equal(pooled.ok, true);
    assert.ok(pooled.selected.every(r => target.scopeQuestionUids.includes(r.questionUid)));
  }
});

test('solid measurement selection, school restriction and original source restoration use the same membership', async () => {
  const { data } = await liveCatalog();
  const volumes = authorizedUnits(data, { grade: '중1' }).get('입체도형의 겉넓이와 부피');
  assert.ok(volumes?.size);
  const representative = data.records.find(row => volumes.has(row.questionUid) && row.school && row.curriculumKey);
  assert.ok(representative);
  const filters = { grade: '중1', curriculumKey: representative.curriculumKey, school: representative.school };
  const app = workspace(filters, data);
  const target = app.scopeOptions().find(s => s.L2 === '입체도형의 겉넓이와 부피');
  assert.ok(target.count > 0);
  app.state.scopes = [target.key];
  app.state.distribution = 'all';
  const req = app.request();
  const selected = core.selectBlueprint(data.records, req);
  assert.equal(selected.ok, true);
  assert.equal(selected.selected.length, target.eligibleCount);
  assert.ok(selected.selected.every(r => r.school === filters.school && r.curriculumKey === filters.curriculumKey));
  const previousDocument = global.document, previousFetch = global.fetch;
  global.document = { baseURI: 'https://scope.test/archive/' };
  global.fetch = async url => ({ ok: true, text: async () => fs.readFileSync(path.join(__dirname, '../archive', decodeURIComponent(new URL(url).pathname).replace(/^\/archive\//, '')), 'utf8') });
  try {
    const restored = await source.restore(selected.selected, data);
    for (let i = 0; i < restored.length; i++) {
      assert.equal(restored[i].L1, selected.selected[i].L1);
      assert.equal(restored[i].L2, selected.selected[i].L2);
      assert.equal(await source.fingerprint(restored[i]), selected.selected[i].sourceFingerprint);
    }
  } finally { global.document = previousDocument; global.fetch = previousFetch; }
});

function approvedStatisticsRecord(data) {
  const authority = data.canonicalAuthority;
  const record = data.records.find(row => row.sourceGrade === '중1' && row.curriculumKey === '2022' &&
    row.metaBinding === 'text' && row.L2 === '대푯값' &&
    authority.assignmentsByUid[row.questionUid]?.some(a => a.store === 'question_metadata+basic_scope_parent_links'));
  assert.ok(record, '승인된 대푯값 수동 연결이 필요하다');
  return record;
}

test('manual statistics links require the approved text binding and original grade, and quality holds remain excluded', async () => {
  const { data } = await liveCatalog();
  const authority = data.canonicalAuthority;
  const parent = record => core.basicScopeParent(record, data.basicScopeLinks, authority);
  const original = data.records.find(r => r.sourceFile.includes('25_연향중_2학기_기말_중1') && r.sourceOrdinal === 18);
  assert.ok(original);
  const oldFingerprint = original.metadataAssignmentEvidence.assignmentFingerprint;
  if (original.assignmentFingerprint !== oldFingerprint) {
    const { approvedTextRevision, textFingerprint, loadRebinds } = await import('../archive/tools/meta-foundation/text-binding-lib.mjs');
    const root = path.resolve(__dirname, '..');
    const bank = source.evaluate(fs.readFileSync(path.join(root, 'archive/exams', original.sourceFile), 'utf8'), original.sourceFile);
    const question = bank[original.sourceOrdinal - 1];
    assert.equal(original.assignmentFingerprint, await core.Canonical.assignmentFingerprint(question));
    const revision = approvedTextRevision(loadRebinds(root), { uid: original.questionUid, anchorFp: oldFingerprint,
      currentTextFp: textFingerprint(question), sourceFile: original.sourceFile, sourceOrdinal: original.sourceOrdinal });
    assert.equal(revision?.edit, 'format');
    assert.equal(revision.family, 'B');
    assert.equal(parent({ ...original, assignmentFingerprint: oldFingerprint }), null, '기존 연향중 18번의 낡은 연결은 허용하지 않는다');
  }
  assert.equal(parent(original)?.L2, '대푯값');
  assert.equal(parent(original)?.grade, '중1');
  assert.equal(parent({ ...original, sourceGrade: '고1' }), null);
  const median = approvedStatisticsRecord(data);
  assert.equal(parent(median)?.L2, '대푯값');
  assert.equal(parent({ ...median, assignmentFingerprint: 'changed' }), null);
  assert.equal(parent({ ...median, sourceGrade: '고1' }), null);
  const solid = data.records.find(row => parent(row)?.L2 === '입체도형의 겉넓이와 부피' && core.eligibility(row, { canonicalAuthority: authority }).ok);
  assert.ok(solid);
  assert.equal(core.eligibility({ ...solid, sourceIssueHold: true }, { canonicalAuthority: authority }).ok, false);
  assert.equal(core.matches(median, { scopeQuestionUids: [] }), false);
  assert.equal(core.rowMatches(median, { scopeQuestionUids: [] }), false);
});

test('frozen papers keep their original source ranges when display scope keys have changed', async () => {
  const { data } = await liveCatalog();
  const app = workspace({ grade: '중1', curriculumKey: '2022' }, data);
  const median = approvedStatisticsRecord(data);
  const oldPath = core.pathKey(median, 4);
  app.state.scopes = ['scope-previous-자료의정리와해석-자료의해석-2022'];
  app.state.rows = [{ id: 'previous', paths: [oldPath], count: 1 }];
  app.state.selected = [{ ...median, rowId: 'previous' }];
  assert.notEqual(core.review(app.state.selected, app.request(true)).status, 'HARD_BLOCK');
  const target = app.scopeOptions().find(s => s.L2 === '대푯값');
  app.state.scopes = [target.key];
  app.state.distribution = 'pool';
  app.state.count = 1;
  app.state.rows = app.planRows();
  app.state.scopes = ['a-display-key-from-a-previous-build'];
  const frozen = app.request(true);
  assert.ok(frozen.filters.scopeQuestionUids.every(uid => target.scopeQuestionUids.includes(uid)));
  assert.equal(core.selectBlueprint(data.records, frozen).ok, true);
});

test('basic linkage, counts and selectable membership do not depend on L3, L4 or difficulty', async () => {
  const { data } = await liveCatalog();
  const fields = ['L3','L4','problemTypeKey','templateKey','secondaryConceptKeys','crossConceptKeys','conditionKeys',
    'integrationPattern','foundationTaxonomyStatus','metaFoundationL3Status','metaFoundationL4Status',
    'difficultyBucket','difficultyConfidence','difficultyBoundaryFlag','legacyLevelCompatibility'];
  const withoutAdvanced = { ...data, records: data.records.map(original => {
    const record = { ...original };
    for (const field of fields) delete record[field];
    return record;
  }) };
  const cases = [{ grade: '중1' }, { grade: '중2' }, { grade: '중3' }, { grade: '고1' },
    ...core.highSemanticSubjectOptions().map(s => ({ grade: '고2', semanticSubject: s.value }))];
  const summary = app => app.scopeOptions().map(s => ({ L1: s.L1, L2: s.L2, count: s.count, eligible: s.eligibleCount, uids: [...s.scopeQuestionUids] }));
  for (const filters of cases) {
    assert.deepEqual(JSON.parse(JSON.stringify(summary(workspace(filters, withoutAdvanced)))),
      JSON.parse(JSON.stringify(summary(workspace(filters, data)))), JSON.stringify(filters));
  }
  const registry = require('../archive/data/basic-scope-parent-links.json');
  for (const record of [...registry.records, ...registry.sourceParents])
    for (const field of ['L3','L4','problemTypeKey','templateKey','difficultyBucket']) assert.ok(!(field in record));
});

test('reviewed equivalent L1/L2 parents merge only in the all-curriculum view', async () => {
  const { data } = await liveCatalog();
  const all = workspace({ grade: '중2' }, data).scopeOptions().filter(s => s.basicScope);
  const inequality = all.filter(s => s.L2 === '일차부등식');
  assert.equal(inequality.length, 1);
  const allExpected = authorizedUnits(data, { grade: '중2' }).get('일차부등식');
  assert.ok(allExpected?.size);
  assert.equal(inequality[0].count, allExpected.size);
  assert.deepEqual(new Set(inequality[0].scopeQuestionUids), allExpected);
  const filters2022 = { grade: '중2', curriculumKey: '2022' };
  const inequality2022 = workspace(filters2022, data).scopeOptions().find(s => s.L2 === '일차부등식');
  const expected2022 = authorizedUnits(data, filters2022).get('일차부등식') || new Set();
  assert.equal(inequality2022?.count ?? 0, expected2022.size);
  assert.deepEqual(new Set(inequality2022?.scopeQuestionUids || []), expected2022);
  const middle3 = workspace({ grade: '중3' }, data).scopeOptions().filter(s => s.basicScope);
  assert.equal(middle3.filter(s => /제곱근과/.test(s.L2)).length, 1);
  const future = middle3.find(s => s.L2 === '산포도');
  const dispersion = authorizedUnits(data, { grade: '중3' }).get('산포도') || new Set();
  assert.equal(future?.count ?? 0, dispersion.size);
  assert.deepEqual(new Set(future?.scopeQuestionUids || []), dispersion);
  if (!dispersion.size) assert.equal(future, undefined, 'the canonical scope list hides empty units');
  const scope2015 = workspace({ grade: '중3', curriculumKey: '2015' }, data).scopeOptions();
  assert.equal(scope2015.some(scope => scope.L2 === '산포도'), false, 'the 2022 unit does not replace the combined 2015 unit');
});
