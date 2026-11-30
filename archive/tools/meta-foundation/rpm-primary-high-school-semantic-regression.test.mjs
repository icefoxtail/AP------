import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { objectSha } from '../pipeline-core/canonical.mjs';
import { loadActiveMetaRegistry } from './active-registry.mjs';
import { questionUidForSource, resolveMetaRoute } from './rpm-active-resolver.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const crosswalkRoot = path.join(root, 'archive/data/meta-foundation/crosswalks/rpm-primary-v1.0');
const rpmRoot = 'docs/rules/01_CANONICAL/taxonomy/rpm-primary-v1.0';
const crosswalkFiles = fs.readdirSync(crosswalkRoot).filter(file => /^high(?:1|2-).*\.json$/.test(file)).sort();
const registry = loadActiveMetaRegistry(root);
const projectionStatuses = new Set([
  'PROJECTION_REUSE', 'PROJECTION_BINDING_PENDING', 'PROJECTION_UNMATERIALIZED', 'META_ONLY_COMPATIBILITY_PENDING',
]);

function inputFor(row, file, ordinal, gradeOverride = '') {
  const grade = gradeOverride || (file === 'high1.json' ? 'H1' : 'H2');
  const sourceArchiveFile = `original/high/h${grade.slice(1)}/1final/${file.replace('.json', '')}-semantic-regression.js`;
  const questionUid = questionUidForSource(sourceArchiveFile, ordinal);
  return {
    sourceIdentity: {
      sourceArchiveFile,
      questionUid,
      sourceIdentityKey: `${questionUid}|rpm-primary-high-school-regression`,
      sourceOrdinal: ordinal,
      contentHash: objectSha(`${file}|${row.id}|content`),
      choicesHash: objectSha([]),
      imageRefHash: objectSha({}),
    },
    solutionIdentity: {
      status: 'VERIFIED_FINAL',
      independentVerification: true,
      solutionHash: objectSha(`${file}|${row.id}|independently-verified-solution`),
    },
    curriculumContext: {
      grade,
      curriculum: row.curriculum,
      scope: row.scope,
      standardCourse: row.standardCourse || '',
      // Some legacy RPM_ONLY rows have no exact L1 projection. The synthetic
      // context value keeps semantic verification independent of that gap.
      standardUnitKey: row.standardUnitKey || `UNMAPPED-HS-${row.curriculum}-${row.scope}`,
      subUnitKey: row.subUnitKey || '',
    },
    semanticDecision: {
      primaryMethod: '독립 검증된 풀이의 주개념 적용',
      decisiveStep: 'RPM semantic path의 결정적 풀이 단계',
      rpmPath: { curriculum: row.curriculum, scope: row.scope, ...row.rpmPath },
    },
  };
}

test('all H1/H2 RPM Primary crosswalk routes remain semantic FINAL independent of compatibility projection', () => {
  assert.equal(registry.status, 'ACTIVE');
  const scopesByFile = new Map([
    ['high1.json', ['수학_상', '수학_하', '공통수학1', '공통수학2']],
    ['high2-calculus-calculus2.json', ['미적분', '미적분II']],
    ['high2-geometry.json', ['기하']],
    ['high2-math1-algebra.json', ['수학I', '대수']],
    ['high2-math2-calculus1.json', ['수학II', '미적분I']],
    ['high2-probability-statistics.json', ['확률과통계']],
  ]);
  const issues = [...scopesByFile.keys()].filter(file => !crosswalkFiles.includes(file))
    .map(file => ({ file, reason: 'REQUIRED_CROSSWALK_MISSING' }));

  let denominator = 0;
  let unavailableRows = 0;
  const missingViews = new Map();
  const sourceMaster = JSON.parse(fs.readFileSync(path.join(root, `${rpmRoot}/00_POLICY/CANONICAL_MASTER.json`), 'utf8'));
  const highMaster = sourceMaster.records.filter(record => record.level === 'high');
  const masterCurricula = new Set(highMaster.map(record => record.curriculum));
  const leafKey = (curriculum, scope, { majorUnit, midUnit, l3, l4 }) =>
    JSON.stringify([curriculum, scope, majorUnit, midUnit, l3, l4]);
  for (const file of crosswalkFiles) {
    const crosswalk = JSON.parse(fs.readFileSync(path.join(crosswalkRoot, file), 'utf8'));
    if (!Array.isArray(crosswalk.records) || !crosswalk.records.length) {
      issues.push({ file, reason: 'CROSSWALK_RECORDS_MISSING' });
      continue;
    }
    const ids = new Set();
    const mappingKeys = new Set();
    const coveredLeaves = new Set();
    for (const [index, row] of crosswalk.records.entries()) {
      denominator += 1;
      const recordId = row.id || null;
      if (!recordId || ids.has(recordId)) issues.push({ file, recordId, index, reason: 'RECORD_ID_MISSING_OR_DUPLICATE' });
      ids.add(recordId);
      const leaf = leafKey(row.curriculum, row.scope, row.rpmPath);
      coveredLeaves.add(leaf);
      // The same leaf may legitimately carry different PT/TPL mappings.
      const { id, ...mapping } = row;
      const key = objectSha(mapping);
      if (mappingKeys.has(key)) issues.push({ file, recordId, reason: 'DUPLICATE_MAPPING' });
      mappingKeys.add(key);
      if (!masterCurricula.has(row.curriculum)) issues.push({ file, recordId, reason: 'HIGH_MASTER_CURRICULUM_MISSING' });
      const result = resolveMetaRoute(inputFor(row, file, index + 1), { repoRoot: root, registry });
      if (result.reasonCode === 'RPM_SCOPE_VIEW_UNAVAILABLE') {
        const page = { curriculum: row.curriculum, scope: row.scope };
        missingViews.set(JSON.stringify(page), page);
        unavailableRows += 1;
        continue;
      }
      if (result.semanticStatus !== 'FINAL' || result.disposition !== 'RPM_SEMANTIC_FINAL') {
        issues.push({ file, recordId, reason: result.reasonCode || result.dispositionReason || result.disposition });
        continue;
      }
      if (result.rpmSemantic.l3 !== row.rpmPath.l3 || result.rpmSemantic.l4 !== row.rpmPath.l4) {
        issues.push({ file, recordId, reason: 'RPM_SEMANTIC_PATH_CHANGED', expected: row.rpmPath, actual: result.rpmSemantic });
      }
      if (!projectionStatuses.has(result.projectionStatus)) {
        issues.push({ file, recordId, reason: 'UNEXPECTED_PROJECTION_STATUS', actual: result.projectionStatus });
      }
    }
    const scopes = scopesByFile.get(file) || crosswalk.records.map(row => row.scope);
    for (const row of highMaster.filter(row => scopes.includes(row.scope))) {
      for (const concept of row.concepts || []) for (const type of concept.problemTypes || []) {
        const rpmPath = { majorUnit: row.majorUnit, midUnit: row.midUnit, l3: concept.concept, l4: type.problemType };
        if (!coveredLeaves.has(leafKey(row.curriculum, row.scope, rpmPath))) {
          issues.push({ file, curriculum: row.curriculum, scope: row.scope, rpmPath, reason: 'MASTER_LEAF_WITHOUT_CROSSWALK' });
        }
      }
    }
  }
  console.log(`RPM_HIGH_AUDIT checked=${denominator - unavailableRows} unavailable=${unavailableRows} issues=${issues.length}`);
  for (const view of missingViews.values()) console.log(`EVIDENCE_DEBT RPM_HIGH ${JSON.stringify({ ...view, reason: 'RPM_SCOPE_VIEW_UNAVAILABLE' })}`);
  for (const issue of issues) console.log(`OPEN RPM_HIGH ${JSON.stringify(issue)}`);
  assert.equal(unavailableRows, 0, `RPM scope views unavailable for ${unavailableRows} row(s)`);
  assert.equal(issues.length, 0, `High school RPM crosswalk audit found ${issues.length} discrepancy(s)`);
});

test('H3 semantic routing remains FINAL when no H3 compatibility crosswalk exists', () => {
  const file = 'high2-geometry.json';
  let row;
  let result;
  try {
    const crosswalk = JSON.parse(fs.readFileSync(path.join(crosswalkRoot, file), 'utf8'));
    row = crosswalk.records.find(record => record.curriculum === '2015' && record.standardUnitKey);
    assert.ok(row, 'H3 probe requires a 2015 geometry crosswalk row');
    result = resolveMetaRoute(inputFor(row, file, 1, 'H3'), { repoRoot: root, registry });
  } catch (error) {
    const state = row ? 'OPEN' : 'EVIDENCE_DEBT';
    const reason = row ? 'H3_RESOLVER_EXECUTION_FAILED' : 'H3_PROBE_INPUT_UNAVAILABLE';
    console.log(`${state} RPM_HIGH ${JSON.stringify({ file, recordId: row?.id, grade: 'H3', reason, message: error.message })}`);
    throw error;
  }
  const expected = ['FINAL', 'RPM_SEMANTIC_FINAL', 'PROJECTION_UNMATERIALIZED', 'CROSSWALK_COMPATIBILITY_ROUTE_UNAVAILABLE'];
  const actual = [result.semanticStatus, result.disposition, result.projectionStatus, result.projectionReasonCode];
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    const state = result.reasonCode === 'RPM_SCOPE_VIEW_UNAVAILABLE' ? 'EVIDENCE_DEBT' : 'OPEN';
    console.log(`${state} RPM_HIGH ${JSON.stringify({ file, recordId: row.id, grade: 'H3', reason: result.reasonCode || 'H3_PROJECTION_CONTRACT_CHANGED', expected, actual })}`);
  }
  assert.deepEqual(actual, expected);
});
