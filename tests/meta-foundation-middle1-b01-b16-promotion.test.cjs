const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const { inspect } = require('node:util');
const path = require('node:path');
const core = require('../archive/archive2-core.js');

const root = path.resolve(__dirname, '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const cohort = 'archive/_generated/intelligence/phase1/middle1-foundation/global';
const mapping = read(`${cohort}/B01_B16_CANONICAL_MAPPING.json`);
const input = read(`${cohort}/B01_B16_GLOBAL_COMPRESSION_INPUT.json`);
const runtime = read('archive/data/meta-foundation/runtime/middle1-v1.json');
const catalog = core.decodeCatalog(read('archive/data/archive2-catalog.json'));
const byCatalogUid = new Map(catalog.records.map(row => [row.questionUid, row]));
const byRuntimeUid = new Map(runtime.records.map(row => [row.questionUid, row]));

function recordDifference(t, context, compare) {
  try {
    compare();
  } catch (error) {
    if (error.code !== 'ERR_ASSERTION') throw error;
    const detail = { depth: 1, maxArrayLength: 12, breakLength: Infinity };
    t.diagnostic(`OPEN ${context}: ${error.message} [actual ${inspect(error.actual, detail)}; expected ${inspect(error.expected, detail)}]`);
  }
}

test('current middle1 runtime rows join a unique catalog source by UID', t => {
  recordDifference(t, 'middle1 runtime population', () => {
    assert.ok(runtime.records.length > 0);
    assert.equal(byRuntimeUid.size, runtime.records.length);
    assert.equal(byCatalogUid.size, catalog.records.length);
  });
  for (const row of runtime.records) {
    recordDifference(t, row.questionUid, () => {
      const found = byCatalogUid.get(row.questionUid);
      assert.ok(found, row.questionUid);
      assert.equal(found.sourceFile, row.sourceArchiveFile, row.questionUid);
      assert.equal(found.sourceOrdinal, row.sourceOrdinal, row.questionUid);
    });
  }
});

test('B01–B16 canonical fields agree with approved metadata and have a documented runtime owner', t => {
  const graphPath = 'archive/data/meta-foundation/evidence/middle1-r2e-graph-owner-migration-20260927.json';
  const wangunPath = 'archive/data/meta-foundation/evidence/reviewed-exam-meta/v1/m1s2-wangun-q14-parent-20261115.json';
  const graphDecisions = read(graphPath).decisions;
  const wangun = read(wangunPath).applied;
  const graphs = read('archive/data/meta-foundation/runtime/functions-graphs-v1.json');
  const graphByUid = new Map(graphs.records.map(row => [row.questionUid, row]));
  const cohortByUid = new Map(input.rows.map(row => [row.questionUid, row]));
  const approvedBySource = new Map();
  recordDifference(t, 'approved mapping population', () => {
    assert.ok(mapping.uidMappings.length > 0);
    assert.equal(graphByUid.size, graphs.records.length);
  });

  for (const { questionUid } of mapping.uidMappings) {
    recordDifference(t, questionUid, () => {
      const prior = cohortByUid.get(questionUid);
      const found = byCatalogUid.get(questionUid);
      assert.ok(prior && found, questionUid);
      assert.equal(found.sourceFile, prior.sourceArchiveFile, questionUid);
      assert.equal(found.sourceOrdinal, prior.sourceOrdinal, questionUid);
      if (!approvedBySource.has(prior.sourceArchiveFile)) {
        const digest = createHash('sha256').update(prior.sourceArchiveFile).digest('hex');
        const shard = read(`archive/data/question-metadata/v1/${digest}.json`);
        const rows = shard.records || shard;
        const values = new Map(rows.map(row => [row.questionUid, row]));
        assert.equal(values.size, rows.length, prior.sourceArchiveFile);
        approvedBySource.set(prior.sourceArchiveFile, values);
      }
      const approved = approvedBySource.get(prior.sourceArchiveFile).get(questionUid);
      assert.ok(approved, questionUid);
      assert.equal(approved.sourceArchiveFile, prior.sourceArchiveFile, questionUid);
      assert.equal(approved.sourceOrdinal, prior.sourceOrdinal, questionUid);

      const middle = byRuntimeUid.get(questionUid);
      const graph = graphByUid.get(questionUid);
      assert.ok(!(middle && graph), `duplicate runtime owners: ${questionUid}`);
      const projection = middle || graph;
      if (!projection) {
        const withdrawal = wangun.find(row => row.questionUid === questionUid);
        assert.ok(withdrawal && approved.approvalEvidence.includes(wangunPath), `unexplained missing runtime: ${questionUid}`);
        assert.equal(withdrawal.typeDisposition, 'WITHDRAW_UNSUPPORTED_TYPE', questionUid);
        assert.deepEqual(withdrawal.runtimeAfter, [], questionUid);
        assert.equal(withdrawal.sourceOrdinal, prior.sourceOrdinal, questionUid);
        assert.equal(found.standardUnitKey, withdrawal.parentAfter.standardUnitKey, questionUid);
        assert.equal(found.subUnitKey, withdrawal.parentAfter.subUnitKey, questionUid);
        assert.equal(approved.foundationTaxonomyStatus, 'HOLD', questionUid);
        assert.equal(found.problemTypeKey || null, null, questionUid);
        assert.equal(found.templateKey || null, null, questionUid);
        return;
      }
      if (graph) {
        const migration = graphDecisions.find(row => row.questionUid === questionUid);
        assert.ok(migration, `unexplained runtime migration: ${questionUid}`);
        assert.equal(migration.fromOwnerPack, 'MIDDLE1', questionUid);
        assert.equal(migration.toOwnerPack, 'FUNCTIONS_GRAPHS', questionUid);
        assert.equal(migration.sourceArchiveFile, prior.sourceArchiveFile, questionUid);
        assert.equal(migration.sourceOrdinal, prior.sourceOrdinal, questionUid);
      }
      for (const field of ['problemTypeKey', 'templateKey', 'crossConceptKeys', 'foundationTaxonomyStatus']) {
        assert.deepEqual(projection[field], approved[field], `${questionUid} runtime ${field}`);
        assert.deepEqual(found[field], approved[field], `${questionUid} catalog ${field}`);
      }
    });
  }
});

test('curriculum rollout and current HOLD dispositions constrain automatic selection', t => {
  const inactiveDispositions = new Set(['HOLD', 'ROUTE_OUT']);
  const contentRepair = new Set(['SOURCE_BLOCKED', 'SOURCE_REPAIR_REQUIRED', 'SOLUTION_REPAIR_REQUIRED', 'ANSWER_REPAIR_REQUIRED']);
  for (const prior of input.rows) {
    recordDifference(t, prior.questionUid, () => {
      const found = byCatalogUid.get(prior.questionUid);
      assert.ok(found, prior.questionUid);
      if (found.curriculumKey) {
        const sourceYear = Number(path.basename(found.sourceFile).slice(0, 2));
        assert.equal(found.curriculumKey, sourceYear >= 25 ? '2022' : '2015', prior.questionUid);
      }
      // A historical decision without a current runtime row cannot grant automatic selection.
      if (inactiveDispositions.has(prior.reviewStatus) && !byRuntimeUid.has(prior.questionUid)) {
        assert.equal(found.automatic, false, prior.questionUid);
      }
    });
  }
  for (const row of runtime.records) {
    recordDifference(t, row.questionUid, () => {
      const found = byCatalogUid.get(row.questionUid);
      assert.ok(found, row.questionUid);
      if (inactiveDispositions.has(row.semanticDisposition) || contentRepair.has(row.sourceQualityDisposition)) {
        assert.equal(found.automatic, false, row.questionUid);
      }
      if ((found.metadataConflicts || []).some(field => !core.OPTIONAL_METADATA_FIELDS.includes(field))) {
        assert.equal(found.automatic, false, row.questionUid);
      }
      if (found.automatic) {
        // The catalog applies source, taxonomy and applicability checks in addition to the runtime flag.
        assert.equal(row.runtimeSelectable, true, row.questionUid);
        if (row.rpmPathStatus === 'HOLD_NO_EQUIVALENT_PATH') {
          assert.equal(row.sourceQualityDisposition, 'HOLD_RESOLVED_NO_SOURCE_MUTATION', row.questionUid);
        }
      }
    });
  }
});
