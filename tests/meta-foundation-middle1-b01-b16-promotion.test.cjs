const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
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

test('current middle1 runtime rows join a unique catalog source by UID', () => {
  assert.ok(runtime.records.length > 0);
  assert.equal(byRuntimeUid.size, runtime.records.length);
  assert.equal(byCatalogUid.size, catalog.records.length);
  for (const row of runtime.records) {
    const found = byCatalogUid.get(row.questionUid);
    assert.ok(found, row.questionUid);
    assert.equal(found.sourceFile, row.sourceArchiveFile, row.questionUid);
    assert.equal(found.sourceOrdinal, row.sourceOrdinal, row.questionUid);
  }
});

test('B01–B16 canonical fields agree with the current runtime wherever it owns the mapping', () => {
  assert.ok(mapping.uidMappings.length > 0);
  const mapped = mapping.uidMappings.filter(row => byRuntimeUid.has(row.questionUid));
  assert.ok(mapped.length > 0);
  for (const { questionUid } of mapped) {
    const projection = byRuntimeUid.get(questionUid);
    const found = byCatalogUid.get(questionUid);
    assert.ok(found, questionUid);
    assert.ok(projection.problemTypeKey && projection.templateKey, questionUid);
    assert.equal(found.problemTypeKey, projection.problemTypeKey, questionUid);
    assert.equal(found.templateKey, projection.templateKey, questionUid);
    assert.deepEqual(found.crossConceptKeys, projection.crossConceptKeys, questionUid);
    assert.equal(found.foundationTaxonomyStatus, 'CONFIRMED', questionUid);
  }
});

test('curriculum rollout and current HOLD dispositions constrain automatic selection', () => {
  const inactiveDispositions = new Set(['HOLD', 'ROUTE_OUT']);
  const contentRepair = new Set(['SOURCE_BLOCKED', 'SOURCE_REPAIR_REQUIRED', 'SOLUTION_REPAIR_REQUIRED', 'ANSWER_REPAIR_REQUIRED']);
  for (const prior of input.rows) {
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
  }
  for (const row of runtime.records) {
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
  }
});
