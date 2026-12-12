'use strict';

// Evidence-bounded legacy Meta projection for the immutable 2026-10-09 323 UID cutover.
// This edits only index/shard metadataProjection fields; generated source questions,
// approval state, and answer-bearing content are never rewritten.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const { planSeal } = require('./sealed-crosswalk-digests.cjs');

const ROOT = path.resolve(__dirname, '../..');
const INDEX_REL = 'archive/data/generated-lite-consumer/v1/index.json';
const CUTOVER_REL = 'archive/data/generated-lite-consumer/v1/meta-retention-cutover-20261009.json';
const CROSSWALK_REL = 'archive/data/meta-foundation/crosswalks/rpm-primary-v1.0/high1.json';
const RPM_MASTER_REL = 'docs/rules/01_CANONICAL/taxonomy/rpm-primary-v1.0/00_POLICY/CANONICAL_MASTER.json';
const LEDGER_REL = 'archive/data/generated-lite-consumer/v1/legacy-meta-evidence-323.json';
const SCHEMA = 'PROBLEM_BANK_META_PROJECTION_V1';
const UNVERIFIED_DIFFICULTY_UIDS = new Set([
  'ALITE-20261008-HYC26-Q18-001', 'ALITE-20261008-HYC26-Q18-002', 'ALITE-20261008-HYC26-Q18-004',
  'ALITE-20261008-HYC26-Q20-001', 'ALITE-20261008-HYC26-Q20-002', 'ALITE-20261008-HYC26-Q20-003', 'ALITE-20261008-HYC26-Q20-004'
]);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const fileSha = rel => sha(fs.readFileSync(path.join(ROOT, rel)));
const readJson = rel => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const canonical = value => JSON.stringify(sort(value));
function sort(value) {
  if (Array.isArray(value)) return value.map(sort);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(k => [k, sort(value[k])]));
  return value;
}
function gitBlobSha(bytes) {
  return crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`), bytes])).digest('hex');
}
function sourceQuestions(rel) {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { timeout: 2000, filename: rel });
  if (!Array.isArray(sandbox.window.questionBank)) throw new Error(`SOURCE_QUESTION_BANK_INVALID:${rel}`);
  return sandbox.window.questionBank;
}
function sourceMetaRel(sourceRel) {
  const rel = sourceRel.replace('/shards/', '/metadata/').replace(/\.js$/, '.json');
  if (rel === sourceRel) throw new Error(`SOURCE_METADATA_PATH_UNRESOLVED:${sourceRel}`);
  return rel;
}
function labelMatches(raw, expected) {
  if (typeof raw !== 'string' || typeof expected !== 'string') return false;
  const value = raw.trim();
  // Legacy label-only form is accepted as-is. New code|label forms retain the
  // code and are compared by their complete suffix; no code-stripping rewrite occurs.
  if (value === expected) return true;
  const delimiter = value.lastIndexOf('|');
  return delimiter > 0 && value.slice(delimiter + 1).trim() === expected;
}
function deriveMetaBrowsePath(input, records) {
  const rows = Array.isArray(records) ? records : [];
  const authority = arguments[2] || {};
  if (!['RPM_LOCKED', 'RPM_EXISTING_DRAFT'].includes(input?.rpmL4Namespace)) return { status: 'UNKNOWN', reason: 'RPM_NAMESPACE_UNKNOWN' };
  if (input.rpmL4Namespace === 'RPM_LOCKED' && authority.status !== 'LOCKED') return { status: 'UNKNOWN', reason: 'RPM_LOCKED_AUTHORITY_UNVERIFIED' };
  if (input.rpmL4Namespace === 'RPM_EXISTING_DRAFT' &&
      (!/CANONICAL_DRAFT/i.test(authority.policyL3L4 || '') ||
       input.rpmDraftAuthorityRef !== authority.ref || input.rpmDraftAuthoritySha256 !== authority.sha256 ||
       !/^[a-f0-9]{64}$/i.test(input.rpmDraftAuthoritySha256 || '')))
    return { status: 'UNKNOWN', reason: 'RPM_DRAFT_AUTHORITY_UNVERIFIED' };
  const matches = rows.filter(row => row.id === input?.rpmPrimaryRecordId || row.id === input?.recordId);
  if (matches.length !== 1) return { status: 'UNKNOWN', reason: matches.length ? 'RPM_RECORD_ID_AMBIGUOUS' : 'RPM_RECORD_ID_NOT_FOUND' };
  const row = matches[0];
  const path = row.rpmPath || {};
  const parentMatches = row.standardCourse === input.standardCourse && row.standardUnitKey === input.standardUnitKey && row.subUnitKey === input.subUnitKey;
  const labelsMatch = labelMatches(input.rpmL1, path.majorUnit) && labelMatches(input.rpmL2, path.midUnit) &&
    labelMatches(input.rpmL3, path.l3) && labelMatches(input.rpmL4, path.l4);
  const bucket = input.difficultyBucket;
  const bucketExact = Number.isInteger(bucket) && bucket >= 1 && bucket <= 5 && bucket === input.expectedDifficultyBucket;
  if (!parentMatches || !labelsMatch || !bucketExact) return { status: 'UNKNOWN', reason: !parentMatches ? 'RPM_PARENT_MISMATCH' : !labelsMatch ? 'RPM_LABEL_MISMATCH' : 'DIFFICULTY_EVIDENCE_MISMATCH' };
  return { status: 'EXACT_AUTHORITY_ALIAS', metaBrowsePath: { L1: path.majorUnit, L2: path.midUnit, L3: path.l3, L4: path.l4 }, authority: { id: row.id, standardCourse: row.standardCourse, standardUnitKey: row.standardUnitKey, subUnitKey: row.subUnitKey } };
}
function shaRecord(rel, bytes) {
  return { path: rel, sha256: sha(bytes), gitBlobSha1: gitBlobSha(bytes) };
}
function valueFrom(...values) { return values.find(v => v !== undefined && v !== null && v !== '') ?? null; }
function addEvidence(evidence, fullEvidence, debt, field, value, ref, reason, status = 'EXACT_SOURCE') {
  if (value === undefined || value === null || value === '') {
    evidence[field] = { status: 'UNKNOWN', evidenceKey: `${field}` };
    fullEvidence[field] = { status: 'UNKNOWN', ref: ref || null, reason: reason || 'NO_EXACT_SOURCE_VALUE' };
    debt.push({ field, status: 'EVIDENCE_DEBT', reason: reason || 'NO_EXACT_SOURCE_VALUE' });
    return null;
  }
  evidence[field] = { status, evidenceKey: `${field}` };
  fullEvidence[field] = { status, ref, reason: reason || null };
  return value;
}
function nestedRecord(parsed, uid) {
  if (parsed?.generatedQuestionUid === uid) return parsed;
  const rows = Array.isArray(parsed) ? parsed : Array.isArray(parsed.records) ? parsed.records : [];
  const matches = rows.filter(row => row.uid === uid || row.generatedUid === uid || row.generatedQuestionUid === uid || row.questionUid === uid);
  if (matches.length !== 1) return null;
  return matches[0];
}
function compactFieldEvidence(fieldEvidence, sourceRefs) {
  const refKeyByPath = new Map(Object.entries(sourceRefs).map(([key, ref]) => [ref?.path, key]));
  const keysFor = ref => {
    if (!ref) return [];
    if (Array.isArray(ref)) return [...new Set(ref.flatMap(keysFor))];
    if (ref.path) return refKeyByPath.has(ref.path) ? [refKeyByPath.get(ref.path)] : [];
    if (typeof ref === 'object') return [...new Set(Object.values(ref).flatMap(keysFor))];
    return [];
  };
  return Object.fromEntries(Object.entries(fieldEvidence).map(([field, entry]) => [field, {
    status: entry.status,
    sourceRefKeys: keysFor(entry.ref),
    reason: entry.reason || null
  }]));
}
function createProjection({ uid, row, record, consumerQuestion, sourceQuestion, metaRow, crosswalkById, refs, namespaceEvidence }) {
  const projection = { schemaVersion: SCHEMA, uid, status: 'LEGACY_NOT_RECERTIFIED' };
  const evidenceByField = {};
  const fullEvidence = {};
  const evidenceDebt = [];
  const sourceMeta = metaRow?.classification || metaRow?.meta || metaRow || {};
  const sourceQuestionMeta = metaRow?.question || {};
  const q = consumerQuestion || {};
  const s = sourceQuestion || {};
  const sourceRef = refs.source;
  const consumerRef = refs.consumerShardBefore;
  const metaRef = refs.meta;
  const fieldSources = {};
  const choose = (field, candidates) => {
    const found = candidates.find(item => item.value !== undefined && item.value !== null && item.value !== '');
    fieldSources[field] = found?.ref || null;
    return found?.value ?? null;
  };
  const curriculum = {
    standardCourse: choose('standardCourse', [{ value: s.standardCourse, ref: sourceRef }, { value: q.standardCourse, ref: consumerRef }, { value: sourceQuestionMeta.standardCourse, ref: metaRef }, { value: record.standardCourse, ref: consumerRef }]),
    standardUnitKey: choose('standardUnitKey', [{ value: s.standardUnitKey, ref: sourceRef }, { value: q.standardUnitKey, ref: consumerRef }, { value: sourceQuestionMeta.standardUnitKey, ref: metaRef }, { value: record.standardUnitKey, ref: consumerRef }]),
    subUnitKey: choose('subUnitKey', [{ value: s.subUnitKey, ref: sourceRef }, { value: q.subUnitKey, ref: consumerRef }, { value: sourceQuestionMeta.subUnitKey, ref: metaRef }, { value: record.subUnitKey, ref: consumerRef }])
  };
  for (const [field, value] of Object.entries(curriculum)) {
    projection[field] = addEvidence(evidenceByField, fullEvidence, evidenceDebt, field, value, fieldSources[field], 'CURRICULUM_VALUE_MISSING');
  }
  const candidateIds = [record.rpmPrimary?.recordId, record.rpmPrimary?.id, metaRow?.rpmPrimaryRecordId, metaRow?.rpmCrosswalkId,
    metaRow?.rpmPrimary?.recordId, metaRow?.rpmPrimary?.id, sourceMeta.rpmPrimary?.recordId, sourceMeta.rpmPrimary?.id, sourceMeta.rpmPrimaryRecordId]
    .filter(value => typeof value === 'string' && value.length);
  const rpmId = candidateIds[0] || null;
  const cross = rpmId ? crosswalkById.get(rpmId) : null;
  const candidateLabelsL3 = [record.rpmPrimary?.l3, sourceMeta.rpmPrimary?.l3, sourceMeta.rpmL3, sourceMeta.rpmL3Label].filter(v => typeof v === 'string' && v.length);
  const candidateLabelsL4 = [record.rpmPrimary?.l4, sourceMeta.rpmPrimary?.l4, sourceMeta.rpmL4, sourceMeta.rpmL4Label].filter(v => typeof v === 'string' && v.length);
  const crossMatches = Boolean(cross &&
    new Set(candidateIds).size === 1 &&
    cross.standardCourse === curriculum.standardCourse &&
    cross.standardUnitKey === curriculum.standardUnitKey &&
    cross.subUnitKey === curriculum.subUnitKey &&
    candidateLabelsL3.every(value => value === cross.rpmPath?.l3) && candidateLabelsL4.every(value => value === cross.rpmPath?.l4) &&
    (candidateLabelsL3.length > 0) && (candidateLabelsL4.length > 0) &&
    (!sourceMeta.l1 || sourceMeta.l1 === cross.standardUnitKey) &&
    (!sourceMeta.l2 || sourceMeta.l2 === cross.subUnitKey));
  const mappingAttempt = {
    candidateRecordId: rpmId,
    candidateLabels: {
      l1: valueFrom(sourceMeta.rpmL1, sourceMeta.l1),
      l2: valueFrom(sourceMeta.rpmL2, sourceMeta.l2),
      l3: valueFrom(record.rpmPrimary?.l3, sourceMeta.rpmPrimary?.l3, sourceMeta.rpmL3),
      l4: valueFrom(record.rpmPrimary?.l4, sourceMeta.rpmPrimary?.l4, sourceMeta.rpmL4)
    },
    crosswalkCandidateFound: Boolean(cross),
    exactParentAndLabelMatch: crossMatches,
    authorityRef: refs.crosswalk.path,
    authoritySha256: refs.crosswalk.sha256
  };
  const namespace = namespaceEvidence?.policyDraft === true ? 'RPM_EXISTING_DRAFT' : namespaceEvidence?.policyLocked === true ? 'RPM_LOCKED' : null;
  const rpmFields = {
    rpmPrimaryRecordId: crossMatches ? rpmId : null,
    rpmL1: crossMatches ? cross.rpmPath?.majorUnit : null,
    rpmL2: crossMatches ? cross.rpmPath?.midUnit : null,
    rpmL3: crossMatches ? cross.rpmPath?.l3 : null,
    rpmL4: crossMatches ? cross.rpmPath?.l4 : null,
    rpmL4Namespace: crossMatches ? namespace : null,
    rpmDraftAuthorityRef: crossMatches && namespace === 'RPM_EXISTING_DRAFT' ? namespaceEvidence.ref : null,
    rpmDraftAuthoritySha256: crossMatches && namespace === 'RPM_EXISTING_DRAFT' ? namespaceEvidence.sha256 : null
  };
  for (const [field, value] of Object.entries(rpmFields)) {
    const reason = !namespace && crossMatches ? 'RPM_NAMESPACE_AUTHORITY_UNCLEAR' : rpmId && !crossMatches ? 'RPM_CROSSWALK_PARENT_OR_LABEL_MISMATCH' : 'EXACT_RPM_CROSSWALK_NOT_FOUND';
    const sourceField = field === 'rpmPrimaryRecordId' ? 'recordId' : field === 'rpmL3' ? 'l3' : field === 'rpmL4' ? 'l4' : null;
    const consumerValue = sourceField ? valueFrom(record.rpmPrimary?.[sourceField], sourceField === 'recordId' ? record.rpmPrimary?.id : null) : null;
    const metaValue = sourceField ? valueFrom(metaRow?.rpmPrimary?.[sourceField], sourceField === 'recordId' ? metaRow?.rpmPrimary?.id : null,
      sourceMeta.rpmPrimary?.[sourceField], sourceField === 'recordId' ? sourceMeta.rpmPrimary?.id : null) : null;
    const sourceRefs = [consumerValue ? consumerRef : null, metaValue ? metaRef : null].filter(Boolean);
    if ((field === 'rpmL1' || field === 'rpmL2') && !sourceRefs.length) sourceRefs.push(sourceRef);
    const fieldRef = field === 'rpmL4Namespace' || field.startsWith('rpmDraftAuthority') ? namespaceEvidence?.refDetails :
      { sources: sourceRefs, authority: refs.crosswalk };
    projection[field] = addEvidence(evidenceByField, fullEvidence, evidenceDebt, field, value, fieldRef, reason);
  }
  const scalarSources = {
    problemTypeKey: choose('problemTypeKey', [{ value: q.problemTypeKey, ref: consumerRef }, { value: s.problemTypeKey, ref: sourceRef }, { value: sourceQuestionMeta.problemTypeKey, ref: metaRef }, { value: sourceMeta.problemTypeKey, ref: metaRef }, { value: crossMatches ? cross.problemTypeKey : null, ref: refs.crosswalk }]),
    templateKey: choose('templateKey', [{ value: q.templateKey, ref: consumerRef }, { value: s.templateKey, ref: sourceRef }, { value: sourceQuestionMeta.templateKey, ref: metaRef }, { value: sourceMeta.templateKey, ref: metaRef }, { value: crossMatches ? cross.templateKey : null, ref: refs.crosswalk }]),
    difficultyBucket: choose('difficultyBucket', [{ value: q.difficultyBucket, ref: consumerRef }, { value: s.difficultyBucket, ref: sourceRef }, { value: sourceQuestionMeta.difficultyBucket, ref: metaRef }, { value: sourceMeta.difficultyBucket, ref: metaRef }]),
    level: choose('level', [{ value: q.level, ref: consumerRef }, { value: s.level, ref: sourceRef }, { value: sourceQuestionMeta.level, ref: metaRef }, { value: sourceMeta.level, ref: metaRef }])
  };
  for (const [field, value] of Object.entries(scalarSources)) {
    let exact = value;
    let reason = `${field.toUpperCase()}_VALUE_MISSING`;
    if (field === 'difficultyBucket' && UNVERIFIED_DIFFICULTY_UIDS.has(uid)) { exact = null; reason = 'AUDITED_DIFFICULTY_EVIDENCE_DEBT_NO_INDEPENDENT_1_TO_5_EVIDENCE'; }
    if (field === 'difficultyBucket' && (!Number.isInteger(value) || value < 1 || value > 5)) { exact = null; reason = 'DIFFICULTY_NOT_EXACT_INTEGER_1_TO_5'; }
    if (field === 'problemTypeKey' && crossMatches && cross.problemTypeKey && value && value !== cross.problemTypeKey) { exact = null; reason = 'PROBLEM_TYPE_CROSSWALK_MISMATCH'; }
    if (field === 'templateKey' && crossMatches && cross.templateKey && value && value !== cross.templateKey) { exact = null; reason = 'TEMPLATE_CROSSWALK_MISMATCH'; }
    projection[field] = addEvidence(evidenceByField, fullEvidence, evidenceDebt, field, exact, fieldSources[field], reason);
  }
  // No empty arrays or NONE values are inferred for the three semantic fields.
  for (const field of ['crossConceptKeys', 'conditionKeys', 'integrationPattern']) {
    const value = sourceMeta[field] !== undefined ? sourceMeta[field] : null;
    projection[field] = addEvidence(evidenceByField, fullEvidence, evidenceDebt, field, value,
      value === null ? null : metaRef, `${field.toUpperCase()}_NO_EXACT_LEGACY_EVIDENCE`);
  }
  projection.approval = row.approval || record.approval || null;
  projection.reviewStatus = row.reviewStatus || record.reviewStatus || null;
  projection.consumerSelectable = row.consumerSelectable === true;
  projection.evidenceByField = evidenceByField;
  projection.evidenceDebt = evidenceDebt;
  projection.evidenceLedgerRef = LEDGER_REL;
  projection.physicalStorageBucketKey = row.l2;
  projection.sourceKind = row.sourceKind || 'generated';
  projection.rpmMappingStatus = crossMatches && namespace ? 'EXACT_CROSSWALK' : 'EVIDENCE_DEBT';
  return { projection, fieldEvidence: fullEvidence, mappingAttempt };
}

// Main-source Consumer sync restored source images and choice order and populated
// omitted UIDs. Replay the old representation only for the sealed hash. The live
// payload must also equal the registered source and its current Consumer digest.
function studentHash(q) {
  return sha(JSON.stringify({ uid: q.uid, content: q.content, choices: q.choices, answer: q.answer, solution: q.solution, image: q.image }));
}
function verifyCutoverSync({ row, question, sourceQuestion, sourceEntry, shardEntry, previous }) {
  const { uid } = row;
  const reject = () => { throw new Error(`EXISTING_PROJECTION_STUDENT_PAYLOAD_DRIFT:${uid}`); };
  if (row.sourceShard !== sourceEntry.rel || row.sourceShardGitSha !== gitBlobSha(sourceEntry.bytes) ||
      previous.sourceEvidence.consumerShardAfter.path !== shardEntry.rel ||
      row.consumerShardGitSha !== gitBlobSha(shardEntry.bytes) || row.shardGitBlobSha !== row.consumerShardGitSha ||
      row.consumerShardSha256 !== sha(shardEntry.bytes) || question.uid !== uid ||
      studentHash(question) !== studentHash({ ...sourceQuestion, uid })) reject();
  const prior = { ...question };
  if (/^ALITE-20261008-HYC26-Q1[89]-/.test(uid)) {
    delete prior.uid;
    // The old Consumer had different distractors. Its selected numerical value
    // must still be the one selected by the corrected source.
    if (uid === 'ALITE-20261008-HYC26-Q19-002') Object.assign(prior, { choices: ['-6','-5','-4','-3','-2'], answer: '⑤' });
    if (uid === 'ALITE-20261008-HYC26-Q19-004') Object.assign(prior, { choices: ['-4','-3','-2','-1','0'], answer: '②' });
    const value = q => q.choices['①②③④⑤'.indexOf(q.answer)];
    if (value(prior) === undefined || value(prior) !== value(question)) reject();
  } else if (/^ALITE-(BSG26-B06-Q1[89]|PALMA25-2MID-Q03)-/.test(uid)) {
    prior.image = row.imagePath;
  } else reject();
  if (studentHash(prior) !== previous.studentPayloadSha256) reject();
  return prior;
}

function build({ write = false, indexDocument = null, crosswalkDocument = null } = {}) {
  const indexBytes = fs.readFileSync(path.join(ROOT, INDEX_REL));
  if (write && (indexDocument || crosswalkDocument)) throw new Error('INDEX_DOCUMENT_OVERRIDE_IS_DRY_RUN_ONLY');
  const index = indexDocument || JSON.parse(indexBytes.toString('utf8'));
  const previousLedger = fs.existsSync(path.join(ROOT, LEDGER_REL)) ? readJson(LEDGER_REL) : null;
  const previousRowsByUid = new Map((previousLedger?.records || []).map(row => [row.uid, row]));
  const cutover = readJson(CUTOVER_REL);
  // crosswalkDocument is a dry-run-only override so the freeze rule can be tested without editing the shared file.
  const crossBytes = crosswalkDocument ? Buffer.from(`${JSON.stringify(crosswalkDocument, null, 2)}\n`) : fs.readFileSync(path.join(ROOT, CROSSWALK_REL));
  const crosswalk = JSON.parse(crossBytes.toString('utf8'));
  const rpmMasterBytes = fs.readFileSync(path.join(ROOT, RPM_MASTER_REL));
  const rpmMaster = JSON.parse(rpmMasterBytes.toString('utf8'));
  const policyL3L4 = rpmMaster.policy?.L3L4 || '';
  const namespaceEvidence = {
    policyDraft: /CANONICAL_DRAFT/i.test(policyL3L4),
    policyLocked: /RPM_VERIFIED/i.test(policyL3L4),
    ref: RPM_MASTER_REL,
    sha256: sha(rpmMasterBytes),
    refDetails: shaRecord(RPM_MASTER_REL, rpmMasterBytes)
  };
  if (cutover.schemaVersion !== 'GENERATED_META_RETENTION_CUTOVER_V1' || cutover.legacyCount !== 323 || cutover.legacyUids?.length !== 323 || new Set(cutover.legacyUids).size !== 323) throw new Error('LEGACY_323_ROSTER_INVALID');
  if (!Array.isArray(index.records) || index.approvedCount !== index.records.length) throw new Error('CONSUMER_INDEX_COUNT_INVALID');
  const legacy = new Set(cutover.legacyUids);
  const crosswalkById = new Map();
  for (const row of crosswalk.records || crosswalk.items || []) if (row.id) crosswalkById.set(row.id, row);
  // The canonical high1 file currently stores direct records at the root array.
  if (Array.isArray(crosswalk)) for (const row of crosswalk) if (row.id) crosswalkById.set(row.id, row);
  // 597fd98e55d promoted H1-RPM-196 from RPM_ONLY to DIRECT_ACTIVE. Verify
  // both complete rows, then replay the original projection without granting
  // its formerly unknown PT/TPL. New projections always use the active row.
  const cutoverCrosswalk = new Map(crosswalkById);
  const syncedPayloads = new Map();
  const upgraded = crosswalkById.get('H1-RPM-196');
  if (upgraded && sha(canonical(upgraded)) === '9ef8c853b9935f53e5087d421564793013bd7651451a1f615350eaba07c9ab16') {
    const prior = { ...upgraded, mappingStatus: 'RPM_ONLY', bindingStatus: 'NO_ACTIVE_MAPPING' };
    for (const key of ['problemTypeKey', 'problemTypeLabelKo', 'ownerPack', 'templateKey', 'templateLabelKo', 'binding']) delete prior[key];
    // Sealed high1 blob 904b3768b69b300607e52217cad05bf71e34f221.
    if (sha(canonical(prior)) !== '680f0590f1da9c77f7686d6ccbec7a7eec65e3da55f5a84127d554f52a367401')
      throw new Error('EXISTING_PROJECTION_EVIDENCE_DRIFT:H1-RPM-196:crosswalk');
    cutoverCrosswalk.set(prior.id, prior);
  } else if (upgraded && sha(canonical(upgraded)) !== '680f0590f1da9c77f7686d6ccbec7a7eec65e3da55f5a84127d554f52a367401') {
    throw new Error('EXISTING_PROJECTION_EVIDENCE_DRIFT:H1-RPM-196:crosswalk');
  }
  const shardCache = new Map();
  const sourceCache = new Map();
  const metaCache = new Map();
  const ledgerRows = [];
  let projected = 0;
  let crosswalkDigestAdvanced = false;
  let projectedFresh = 0;
  const seen = new Set();
  for (const row of index.records) {
    const uid = row.uid;
    if (!uid || seen.has(uid)) throw new Error(`DUPLICATE_OR_INVALID_INDEX_UID:${uid}`);
    seen.add(uid);
    if (!legacy.has(uid)) continue;
    const shardRel = `archive/${row.shard}`;
    if (!shardRel.startsWith('archive/data/generated-lite-consumer/v1/')) throw new Error(`CONSUMER_SHARD_OUT_OF_SCOPE:${uid}`);
    let shardEntry = shardCache.get(shardRel);
    if (!shardEntry) {
      const bytes = fs.readFileSync(path.join(ROOT, shardRel));
      shardEntry = { data: JSON.parse(bytes.toString('utf8')), bytes, changed: false, rel: shardRel };
      shardCache.set(shardRel, shardEntry);
    }
    const records = shardEntry.data.records || [];
    const matches = records.filter(x => x.generatedUid === uid && x.localOrdinal === row.localOrdinal);
    if (matches.length !== 1) throw new Error(`CONSUMER_UID_ORDINAL_NOT_UNIQUE:${uid}`);
    const record = matches[0];
    const question = record.question || {};
    if (record.l2 !== row.l2 || question.subUnitKey !== row.l2) throw new Error(`UID_OR_STORAGE_BUCKET_MISMATCH:${uid}`);
    const sourceRel = record.sourceShard;
    let sourceEntry = sourceCache.get(sourceRel);
    if (!sourceEntry) {
      const bytes = fs.readFileSync(path.join(ROOT, sourceRel));
      sourceEntry = { questions: sourceQuestions(sourceRel), bytes, rel: sourceRel };
      sourceCache.set(sourceRel, sourceEntry);
    }
    const metaRel = sourceMetaRel(sourceRel);
    let metaEntry = metaCache.get(metaRel);
    if (!metaEntry) {
      const bytes = fs.readFileSync(path.join(ROOT, metaRel));
      metaEntry = { document: JSON.parse(bytes.toString('utf8')), bytes, rel: metaRel };
      metaCache.set(metaRel, metaEntry);
    }
    const metaRow = nestedRecord(metaEntry.document, uid);
    const sourceMatches = sourceEntry.questions.filter(x => Number(x.id) === Number(record.localOrdinal));
    if (sourceMatches.length !== 1) throw new Error(`SOURCE_UID_ORDINAL_NOT_UNIQUE:${uid}`);
    const refs = {
      source: shaRecord(sourceRel, sourceEntry.bytes),
      meta: shaRecord(metaRel, metaEntry.bytes),
      crosswalk: shaRecord(CROSSWALK_REL, crossBytes),
      rpmMaster: namespaceEvidence.refDetails,
      // Reuse the first-run raw target hash so the projection is byte-stable and
      // rerunnable after index/shard files have gained these metadata-only fields.
      consumerShardBefore: previousRowsByUid.get(uid)?.sourceEvidence?.consumerShardBefore || shaRecord(shardRel, shardEntry.bytes)
    };
    const expectedQuestionBody = JSON.stringify({ uid: question.uid, content: question.content, choices: question.choices, answer: question.answer, solution: question.solution, image: question.image });
    const previous = previousRowsByUid.get(uid);
    const existingProjections = [row.metaProjection, record.metaProjection, question.metaProjection];
    if (previous && existingProjections.some(Boolean)) {
      const frozenProjection = existingProjections[0];
      if (!frozenProjection || existingProjections.some(projection => !projection || canonical(projection) !== canonical(frozenProjection)))
        throw new Error(`EXISTING_PROJECTION_DRIFT:${uid}`);
      const priorSource = previous.sourceEvidence?.source;
      if (canonical(priorSource) !== canonical(refs.source)) {
        // 446d1a8b07 corrected only Q19-004's answer (p+q = -3). Reverse
        // exactly that field in memory and prove the complete sealed shard.
        const original = Buffer.from(sourceEntry.bytes.toString('utf8').replace(
          /"answer": "③",(?=\s*"solution": "\[키포인트\] \$P\(2\)=0\$에서 \$2p\+q=-7\$,)/, '"answer": "④",'));
        if (sourceRel !== 'archive/generated/lite/v1/2022/H1/H22-C-02-CORE/shards/pilot-20261008-003.js' ||
            canonical(shaRecord(sourceRel, original)) !== canonical(priorSource) ||
            row.sourceShardGitSha !== refs.source.gitBlobSha1 || row.sourceShard !== sourceRel)
          throw new Error(`EXISTING_PROJECTION_EVIDENCE_DRIFT:${uid}:source`);
        refs.source = priorSource;
      }
      for (const field of ['source', 'meta']) {
        if (canonical(previous.sourceEvidence?.[field]) !== canonical(refs[field]))
          throw new Error(`EXISTING_PROJECTION_EVIDENCE_DRIFT:${uid}:${field}`);
      }
      // The crosswalk is a shared, add-only file: rows for other questions are added or updated over time, so its
      // whole-file digest is allowed to advance. The frozen projection still has to be reproduced exactly from the
      // CURRENT crosswalk rows it depends on (the candidate record id and everything read from that row), with the
      // frozen digests as evidence refs. A changed or missing dependent row therefore stays a hard drift.
      if (canonical(previous.sourceEvidence?.crosswalk) !== canonical(refs.crosswalk)) {
        const frozenCrosswalk = previous.sourceEvidence?.crosswalk;
        const frozenMaster = previous.sourceEvidence?.rpmMaster;
        const frozenNamespace = frozenCrosswalk?.path === CROSSWALK_REL && frozenMaster?.path === RPM_MASTER_REL ? {
          policyDraft: frozenProjection.rpmL4Namespace === 'RPM_EXISTING_DRAFT',
          policyLocked: frozenProjection.rpmL4Namespace === 'RPM_LOCKED',
          ref: RPM_MASTER_REL,
          sha256: frozenMaster.sha256,
          refDetails: frozenMaster
        } : null;
        if (!frozenNamespace) throw new Error(`EXISTING_PROJECTION_EVIDENCE_DRIFT:${uid}:crosswalk`);
        const frozenRefs = { ...refs, crosswalk: frozenCrosswalk, rpmMaster: frozenMaster };
        const cutoverQuestion = { ...question };
        // HYC Q18 acquired a copy of the source difficulty during sync. It
        // remains UNKNOWN, with the source (not the later copy) as provenance.
        if (UNVERIFIED_DIFFICULTY_UIDS.has(uid) && previous.fieldEvidence.difficultyBucket.sourceRefKeys.includes('source') &&
            question.difficultyBucket === sourceMatches[0].difficultyBucket) delete cutoverQuestion.difficultyBucket;
        const rebuilt = createProjection({ uid, row, record, consumerQuestion: cutoverQuestion, sourceQuestion: sourceMatches[0], metaRow, crosswalkById: cutoverCrosswalk, refs: frozenRefs, namespaceEvidence: frozenNamespace });
        if (canonical(rebuilt.projection) !== canonical(frozenProjection) ||
            canonical(rebuilt.mappingAttempt) !== canonical(previous.mappingAttempt) ||
            canonical(compactFieldEvidence(rebuilt.fieldEvidence, frozenRefs)) !== canonical(previous.fieldEvidence))
          throw new Error(`EXISTING_PROJECTION_EVIDENCE_DRIFT:${uid}:crosswalk`);
        crosswalkDigestAdvanced = true;
      }
      if (studentHash(question) !== previous.studentPayloadSha256) {
        const prior = verifyCutoverSync({ row, question, sourceQuestion: sourceMatches[0], sourceEntry, shardEntry, previous });
        syncedPayloads.set(uid, { cutover: studentHash(prior), current: studentHash({ ...sourceMatches[0], uid }) });
      }
      // Keep the original authority digest in a frozen, non-recertifying
      // projection when the canonical RPM master advances. Source, sidecar,
      // crosswalk, projection parity, and student bytes still must match.
      ledgerRows.push(previous);
      projected++;
      continue;
    }
    projectedFresh++;
    const built = createProjection({ uid, row, record, consumerQuestion: question, sourceQuestion: sourceMatches[0], metaRow, crosswalkById, refs, namespaceEvidence });
    const projection = built.projection;
    const oldRecordProjection = record.metaProjection;
    const oldQuestionProjection = question.metaProjection;
    const oldIndexProjection = row.metaProjection;
    if ((oldRecordProjection && canonical(oldRecordProjection) !== canonical(projection)) ||
        (oldQuestionProjection && canonical(oldQuestionProjection) !== canonical(projection)) ||
        (oldIndexProjection && canonical(oldIndexProjection) !== canonical(projection))) throw new Error(`EXISTING_PROJECTION_DRIFT:${uid}`);
    record.metaProjection = projection;
    question.metaProjection = projection;
    row.metaProjection = projection;
    const afterBody = JSON.stringify({ uid: question.uid, content: question.content, choices: question.choices, answer: question.answer, solution: question.solution, image: question.image });
    if (expectedQuestionBody !== afterBody) throw new Error(`STUDENT_CONTENT_MUTATED:${uid}`);
    ledgerRows.push({ uid, status: 'LEGACY_NOT_RECERTIFIED', sourceEvidence: refs, fieldEvidence: compactFieldEvidence(built.fieldEvidence, refs), mappingAttempt: built.mappingAttempt, studentPayloadSha256: sha(Buffer.from(expectedQuestionBody)), approval: { approval: row.approval || record.approval || null, reviewStatus: row.reviewStatus || record.reviewStatus || null, consumerSelectable: row.consumerSelectable === true }, storageBucketKey: row.l2, fieldStatus: Object.fromEntries(Object.entries(projection.evidenceByField).map(([k, v]) => [k, v.status])), evidenceDebt: projection.evidenceDebt });
    projected++;
    shardEntry.changed = true;
  }
  const indexUids = new Set(index.records.map(row => row.uid));
  const missing = cutover.legacyUids.filter(uid => !indexUids.has(uid));
  for (const uid of missing) {
    const previous = previousRowsByUid.get(uid);
    if (!previous) throw new Error(`WITHDRAWN_LEGACY_UID_WITHOUT_PRIOR_EVIDENCE:${uid}`);
    ledgerRows.push({ ...previous, status: 'LEGACY_NOT_RECERTIFIED', consumerDisposition: 'INACTIVE_WITHDRAWN_FROM_INDEX', withdrawalReason: 'UID_NOT_PRESENT_IN_CURRENT_CONSUMER_INDEX' });
  }
  if (projected + missing.length !== 323) throw new Error(`LEGACY_PROJECTION_COUNT_INVALID:${projected}+${missing.length}`);
  const consumerHashes = new Map();
  for (const entry of shardCache.values()) if (entry.changed) {
    const bytes = Buffer.from(`${JSON.stringify(entry.data, null, 2)}\n`);
    consumerHashes.set(entry.rel.slice('archive/'.length), { ref: { path: entry.rel, sha256: sha(bytes), gitBlobSha1: gitBlobSha(bytes) }, bytes });
  }
  for (const indexRow of index.records) {
    const after = consumerHashes.get(indexRow.shard);
    if (!after) continue;
    if (Object.hasOwn(indexRow, 'consumerShardGitSha')) indexRow.consumerShardGitSha = after.ref.gitBlobSha1;
    if (Object.hasOwn(indexRow, 'shardGitBlobSha')) indexRow.shardGitBlobSha = after.ref.gitBlobSha1;
    if (Object.hasOwn(indexRow, 'consumerShardSha256')) indexRow.consumerShardSha256 = after.ref.sha256;
  }
  for (const item of ledgerRows) {
    const indexRow = index.records.find(row => row.uid === item.uid);
    if (!indexRow) continue; // withdrawn historical UID retains its last sealed consumer hash evidence
    item.sourceEvidence.consumerShardAfter = consumerHashes.get(indexRow.shard)?.ref || item.sourceEvidence.consumerShardAfter;
  }
  const ledger = {
    schemaVersion: 'GENERATED_LEGACY_META_EVIDENCE_V1',
    cutoverPath: CUTOVER_REL,
    cutoverSha256: fileSha(CUTOVER_REL),
    cutoverGitBlobSha1: gitBlobSha(fs.readFileSync(path.join(ROOT, CUTOVER_REL))),
    sourceIndexBaseline: previousLedger?.sourceIndexBaseline || shaRecord(INDEX_REL, indexBytes),
    // Every projection was verified against the frozen digest above, so the ledger keeps the digest it was sealed with.
    crosswalk: crosswalkDigestAdvanced && projectedFresh === 0 && previousLedger?.crosswalk ? previousLedger.crosswalk : shaRecord(CROSSWALK_REL, crossBytes),
    rpmDraftPolicy: namespaceEvidence.refDetails,
    scope: 'EXACT_323_CUTOVER_UIDS_METADATA_ONLY',
    approvalMeaning: 'LEGACY_NOT_RECERTIFIED; approval fields reflect existing Consumer state only',
    projectedCount: projected,
    historicalRosterCount: 323,
    inactiveWithdrawnCount: missing.length,
    records: ledgerRows
  };
  if (write) {
    // The ledger pins the crosswalk digest it was built from; seal exactly the bytes it read (append-only, idempotent).
    if (!crosswalkDocument && ledger.crosswalk.sha256 === sha(crossBytes)) {
      const crosswalkSeal = planSeal(ROOT, { path: CROSSWALK_REL, bytes: crossBytes, sealedBy: 'backfill-generated-meta.cjs', reason: `legacy meta evidence ledger ${LEDGER_REL}` });
      if (crosswalkSeal.changed) { fs.mkdirSync(path.dirname(crosswalkSeal.file), { recursive: true }); fs.writeFileSync(crosswalkSeal.file, crosswalkSeal.after); }
    }
    for (const entry of shardCache.values()) if (entry.changed) fs.writeFileSync(path.join(ROOT, entry.rel), consumerHashes.get(entry.rel.slice('archive/'.length)).bytes);
    fs.writeFileSync(path.join(ROOT, INDEX_REL), `${JSON.stringify(index, null, 2)}\n`);
    fs.writeFileSync(path.join(ROOT, LEDGER_REL), `${JSON.stringify(ledger, null, 2)}\n`);
  }
  return { projected, syncedPayloads, shardCount: [...shardCache.values()].filter(x => x.changed).length, ledger, write };
}

if (require.main === module) {
  const write = process.argv.includes('--write');
  try {
    const result = build({ write });
    console.log(JSON.stringify({ status: 'PASS', projected: result.projected, shardCount: result.shardCount, ledger: LEDGER_REL, write }, null, 2));
  } catch (error) {
    console.error(JSON.stringify({ status: 'FAIL', error: error.message }, null, 2));
    process.exitCode = 1;
  }
}

module.exports = { build, createProjection, canonical, shaRecord, deriveMetaBrowsePath, compactFieldEvidence, SCHEMA };
