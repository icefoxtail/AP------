import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { objectSha } from '../pipeline-core/canonical.mjs';
import { loadActiveMetaRegistry } from './active-registry.mjs';
import { parseView, scopeViewPaths } from './normalize-rpm-primary-m1-m2.mjs';
import {
  buildDecisionIsolatedInput,
  makeDifficultyEvidence,
  questionUidForSource,
  resolveMetaRoute,
  validateResolverEvidence,
  validateRuntimeMetaParity,
} from './rpm-active-resolver.mjs';
import { M3_BASE_MAIN_SHA, M3_CROSSWALK_PATH, M3_EVIDENCE_DIR, M3_SCOPES, ROOT, flattenM3Master, validateM3Sources } from './normalize-rpm-primary-m3.mjs';

const crosswalk = JSON.parse(fs.readFileSync(path.join(ROOT, M3_CROSSWALK_PATH), 'utf8'));
const ledger = JSON.parse(fs.readFileSync(path.join(ROOT, M3_EVIDENCE_DIR, 'semantic-audit-ledger.json'), 'utf8'));
const globalSnapshot = JSON.parse(fs.readFileSync(path.join(ROOT, M3_EVIDENCE_DIR, 'global-active-registry-snapshot.json'), 'utf8'));
const registry = loadActiveMetaRegistry(ROOT);
const report = (kind, finding) => console.log(`${kind} RPM_M3 ${JSON.stringify(finding)}`);

function routeInput(row, ordinal) {
  const sourceArchiveFile = 'original/middle/m3/m3-rpm-normalization-runtime-fixture.js';
  const sourceIdentityKey = `${objectSha({ sourceArchiveFile, rowId: row.id })}|${ordinal}`;
  const contentHash = objectSha({ fixture: 'm3-rpm-normalization', rowId: row.id });
  const choicesHash = objectSha([]);
  const imageRefHash = objectSha('');
  return {
    sourceIdentity: {
      sourceArchiveFile, questionUid: questionUidForSource(sourceArchiveFile, ordinal), sourceIdentityKey,
      sourceOrdinal: ordinal, contentHash, choicesHash, imageRefHash,
    },
    solutionIdentity: { status: 'VERIFIED_FINAL', independentVerification: true,
      solutionHash: objectSha({ solution: 'semantic RPM path route fixture', rowId: row.id }) },
    curriculumContext: {
      grade: 'M3', curriculum: row.curriculum, scope: row.scope, standardCourse: row.standardCourse,
      standardUnitKey: row.standardUnitKey, subUnitKey: row.subUnitKey || '',
    },
    semanticDecision: {
      primaryMethod: 'M3 RPM leaf route fixture using the stated curriculum concept.',
      decisiveStep: 'Resolve the exact M3 RPM semantic tuple, then validate the crosswalk disposition.',
      rpmPath: { curriculum: row.curriculum, scope: row.scope, ...row.rpmPath },
    },
  };
}

function assertRuntimeProjection(input, result, row) {
  const difficultyEvidence = makeDifficultyEvidence({
    status: 'PASS', blindPassStatus: 'FRESH_INDEPENDENT', sourceFingerprint: result.sourceFingerprint,
    solutionHash: result.semanticInputBundle.solutionIdentity.solutionHash, independentOfSemanticPass: true,
    difficultyBucket: 2, difficultyConfidence: 'medium', difficultyBoundaryFlag: 'NONE',
    legacyLevelCompatibility: 'NORMAL', rationale: 'Resolver projection fixture; no source item difficulty claim is made.',
    blindReviewerId: 'm3-rpm-normalization-regression',
    decisionSha: objectSha({ questionUid: input.sourceIdentity.questionUid, rowId: row.id }),
  });
  const candidateMeta = {
    standardUnitKey: row.standardUnitKey, subUnitKey: row.subUnitKey || '', standardCourse: row.standardCourse,
    problemTypeKey: result.problemTypeKey, templateKey: result.templateKey, crossConceptKeys: [], conditionKeys: [],
    integrationPattern: 'NONE', difficultyBucket: 2, difficultyConfidence: 'medium',
    difficultyBoundaryFlag: 'NONE', legacyLevelCompatibility: 'NORMAL',
  };
  const runtimeRecord = {
    questionUid: input.sourceIdentity.questionUid, sourceFingerprint: result.sourceFingerprint,
    resolverEvidenceSha: result.evidenceSha, difficultyEvidenceSha: difficultyEvidence.evidenceSha,
    ...candidateMeta,
  };
  const parity = validateRuntimeMetaParity({ questionUid: input.sourceIdentity.questionUid,
    sourceFingerprint: result.sourceFingerprint, resolverEvidence: result, difficultyEvidence,
    candidateMeta, runtimeRecord });
  assert.equal(parity.status, 'PASS', JSON.stringify(parity.errors));
}

test('Current M3 master, four views and crosswalk cover the same leaves', () => {
  const leaves = flattenM3Master();
  const key = row => [row.curriculum, row.scope, row.majorUnit, row.midUnit, row.l3, row.l4].join('|');
  assert.ok(leaves.length > 0);
  const leafKeys = leaves.map(key);
  assert.equal(new Set(leafKeys).size, leafKeys.length, 'master leaves are unique');
  const ids = new Set();
  const mappings = new Set();
  for (const { id, ...row } of crosswalk.records) {
    assert.ok(id && !ids.has(id), `missing or duplicate crosswalk ID: ${id}`);
    ids.add(id);
    const signature = objectSha(row);
    assert.ok(!mappings.has(signature), `duplicate crosswalk row: ${id}`);
    mappings.add(signature);
  }
  const crosswalkKeys = new Set(crosswalk.records.map(row => key({ ...row.rpmPath, curriculum: row.curriculum, scope: row.scope })));
  assert.deepEqual([...crosswalkKeys].sort(), leafKeys.sort(), 'no absent or orphan crosswalk leaves');
  for (const curriculum of ['2015', '2022']) for (const scope of M3_SCOPES) {
    const view = parseView(scopeViewPaths(curriculum, scope), curriculum, scope);
    const expected = leaves.filter(row => row.curriculum === curriculum && row.scope === scope).map(key).sort();
    assert.deepEqual(view.map(key).sort(), expected, `${curriculum} ${scope}`);
  }
  console.log(`RPM_M3_STRUCTURE leaves=${leaves.length} mappings=${crosswalk.records.length} views=4`);
});

test('Production M3 normalizer validates its registry and mapping contracts', () => {
  let validation;
  try {
    validation = validateM3Sources();
  } catch (error) {
    report(error.code === 'ENOENT' ? 'EVIDENCE_DEBT' : 'OPEN', { check: 'current structure', reason: error.message });
    throw error;
  }
  for (const reason of validation.errors) report('OPEN', { check: 'current structure', reason });
  assert.equal(validation.status, 'PASS', JSON.stringify(validation.errors));
  assert.ok(validation.rpmRows > 0);
  assert.equal(validation.crosswalkRows, crosswalk.records.length);
  assert.equal(validation.missingCrosswalkRows, 0);
  assert.equal(validation.orphanCrosswalkRows, 0);
  assert.equal(validation.duplicateSemanticTuples, 0);
  assert.equal(validation.viewParityErrors, 0);
  assert.equal(validation.activeStructuralErrors, 0);
  assert.equal(validation.exactBindingStatusMismatchErrors, 0);
  assert.equal(validation.incompleteFamilyCandidateSets, 0);
  assert.equal(validation.directSemanticRuleErrors, 0);
});

test('M3 reviewed ledger is preserved and every current PT/TPL has matching review evidence', () => {
  assert.equal(registry.status, 'ACTIVE', JSON.stringify(registry.errors));
  // The audit snapshot is frozen to its semantic-review baseline. The current
  // main registry may advance; require the baseline snapshot to match its
  // ledger, then compare every mapped M3 PT/TPL definition against the current
  // compiled registry before accepting the drift.
  assert.equal(ledger.baseMainSha, M3_BASE_MAIN_SHA, 'semantic ledger remains frozen to its original baseline');
  assert.equal(globalSnapshot.registryFingerprint, ledger.globalActiveRegistryFingerprint);
  assert.equal(globalSnapshot.compiledRegistrySha, ledger.compiledRegistrySha);
  const auditById = new Map(ledger.records.map(row => [row.rpmRecordId, row]));
  const currentEvidenceDrift = [];
  const compareReview = (row, kind, key, actual, reviewed, fields) => {
    const changed = fields.filter(field => actual?.[field] !== reviewed?.[field]);
    if (actual && reviewed && changed.length === 0) return;
    const finding = {
      rpmRecordId: row.id, kind, key, mappingStatus: row.mappingStatus,
      ledger: `${M3_EVIDENCE_DIR}/semantic-audit-ledger.json`,
      reason: !reviewed ? 'REVIEW_ENTRY_MISSING' : !actual ? 'ACTIVE_ENTRY_MISSING' : 'REVIEWED_FIELDS_DIFFER',
      fields: changed.map(field => ({ field, reviewed: reviewed?.[field] ?? null, actual: actual?.[field] ?? null })),
    };
    currentEvidenceDrift.push(finding);
    report(!reviewed ? 'EVIDENCE_DEBT' : 'OPEN', finding);
  };
  let mapped = 0;
  for (const row of crosswalk.records.filter(item => item.mappingStatus !== 'RPM_ONLY')) {
    mapped++;
    const auditRow = auditById.get(row.id);
    const canonical = auditRow?.canonicalEvidence;
    const pt = registry.problemTypes.get(row.problemTypeKey);
    const reviewedPt = canonical?.problemType;
    compareReview(row, 'PT', row.problemTypeKey, pt, reviewedPt, ['canonicalLabelKo', 'definition', 'status', 'ownerPack']);
    const templateKeys = row.templateKey ? [row.templateKey] : (row.templateCandidates || []).map(item => item.templateKey);
    for (const templateKey of templateKeys) {
      const template = registry.templates.get(templateKey);
      const reviewedTemplate = canonical?.templates?.find(item => item.templateKey === templateKey);
      compareReview(row, 'TPL', templateKey, template, reviewedTemplate,
        ['canonicalLabelKo', 'definition', 'internalSkeleton', 'status', 'parentProblemTypeKey', 'ownerPack']);
    }
  }
  console.log(`RPM_M3_REVIEW mapped=${mapped} findings=${currentEvidenceDrift.length}`);
  assert.equal(globalSnapshot.activePacks.length, 10);
  assert.equal(globalSnapshot.problemTypeCount, 244);
  assert.equal(globalSnapshot.templateCount, 655);
  assert.equal(globalSnapshot.exactBindingCount, 722);
  assert.equal(ledger.rpm.totalRecords, 181);
  assert.deepEqual(ledger.rpm.semanticRelationCounts, {
    BOTH_PRESENT: 173, LEGIT_CURRICULUM_DIFFERENCE: 7, NEEDS_EVIDENCE: 1,
  });
  assert.equal(ledger.crosswalk.normalizationCounts.unresolved, 0);
  assert.equal(currentEvidenceDrift.length, 0, 'current main preserves every mapped M3 PT/TPL definition from the reviewed ledger');
});

test('every M3 crosswalk row remains RPM semantic FINAL independent of GLOBAL ACTIVE projection', () => {
  const dispositions = { RPM_SEMANTIC_FINAL: 0, TRUE_META_HOLD: 0, ROUTE_OUT: 0 };
  const projections = { PROJECTION_REUSE: 0, PROJECTION_BINDING_PENDING: 0, PROJECTION_UNMATERIALIZED: 0, META_ONLY_COMPATIBILITY_PENDING: 0 };
  const rowResults = [];
  for (const [index, row] of crosswalk.records.entries()) {
    const input = routeInput(row, index + 1);
    if (row.mappingStatus === 'FAMILY_ACTIVE' || row.mappingStatus === 'FAMILY_BINDING_GAP') {
      const isolated = buildDecisionIsolatedInput(input);
      input.familyTemplateSelection = {
        stage: 'POST_CROSSWALK', inputBundleSha: isolated.inputBundleSha, crosswalkRecordId: row.id,
        templateKey: row.templateCandidates[0].templateKey,
        decisiveStepReason: 'Deterministic regression choice from the complete reviewed family candidate set.',
      };
    }
    const result = resolveMetaRoute(input, { repoRoot: ROOT, registry });
    assert.equal(result.disposition, 'RPM_SEMANTIC_FINAL', row.id + ': ' + JSON.stringify(result));
    assert.equal(result.semanticStatus, 'FINAL', row.id);
    assert.ok(Object.hasOwn(projections, result.projectionStatus), row.id + ': ' + result.projectionStatus);
    dispositions[result.disposition]++;
    projections[result.projectionStatus]++;
    if (result.projectionStatus === 'PROJECTION_REUSE') {
      assert.ok(result.problemTypeKey, row.id + ': reuse PT required');
      assert.ok(result.templateKey, row.id + ': RPM L4 projection required');
      assert.equal(result.bindingIdentity.length > 0, true, row.id + ': exact binding required');
      assertRuntimeProjection(input, result, row);
    } else {
      assert.equal(result.problemTypeKey, '', row.id + ': pending projection must not emit a production key');
      assert.equal(result.templateKey, '', row.id + ': pending projection must not emit a production key');
    }
    const evidenceValidation = validateResolverEvidence(input, result, { repoRoot: ROOT, registry });
    assert.equal(evidenceValidation.status, 'PASS', row.id + ': ' + JSON.stringify(evidenceValidation.errors));
    rowResults.push({ rpmRecordId: row.id, mappingStatus: row.mappingStatus, semanticStatus: result.semanticStatus,
      projectionStatus: result.projectionStatus, projectionReasonCode: result.projectionReasonCode || '',
      canonicalOwnerPack: result.ownerPack || '', bindingOwnerPack: result.bindingOwnerPack || '',
      problemTypeKey: result.problemTypeKey || '', templateKey: result.templateKey || '',
      resolverEvidenceSha: result.evidenceSha, evidenceValidation: evidenceValidation.status });
  }
  console.log(`RPM_M3_RESOLVER checked=${rowResults.length} total=${crosswalk.records.length}`);
  assert.deepEqual(dispositions, { RPM_SEMANTIC_FINAL: crosswalk.records.length, TRUE_META_HOLD: 0, ROUTE_OUT: 0 });
  assert.equal(Object.values(projections).reduce((sum, count) => sum + count, 0), crosswalk.records.length);
  assert.equal(rowResults.length, crosswalk.records.length);
});
