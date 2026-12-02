import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { isUnambiguousLegacySourceUidAlias } from '../intelligence/question-identity-contract.mjs';
import { projectExplicitQuestionIdentities, runJs } from '../intelligence/sync-question-identity-map-v1.mjs';
import { loadActiveMetaRegistry } from './active-registry.mjs';
import { SHARD_DIR, shardKey } from './question-metadata-format.mjs';

const IDENTITY_FILE = 'archive/data/question_identity_map.json';
const UID = /^qid_v1_[a-f0-9]{64}$/;
const SOURCE_FIELDS = ['category', 'originalCategory', 'tags', 'level'];
const AUTHOR_FIELDS = [
  'curriculum', 'standardUnitKey', 'subUnitKey', 'rpmPrimaryRecordId',
  'problemTypeKey', 'templateKey', 'crossConceptKeys', 'conditionKeys', 'integrationPattern',
  'difficultyBucket', 'difficultyConfidence', 'difficultyBoundaryFlag', 'legacyLevelCompatibility',
  'primaryMethod', 'decisiveStep', 'integrationReason', 'conceptClusterKey', 'secondaryConceptKeys',
  'curriculumApplicability', 'defaultSelectable', 'subUnitConfidence', 'subUnitClassificationDepth',
];
const LABEL_FIELDS = ['standardCourse', 'standardUnit', 'standardUnitOrder', 'subUnit'];
const LEGACY_FIELDS = [
  'curriculumKey', 'courseKey', 'L1', 'L2', 'L3', 'L4', 'rpmL1', 'rpmL2', 'rpmL3', 'rpmL4',
  'rpmPrimaryId', 'rpmPrimaryPath', 'level',
];
const UNKNOWN_DIFFICULTY_FIELDS = new Set([
  'difficultyBucket', 'difficultyConfidence', 'difficultyBoundaryFlag', 'legacyLevelCompatibility',
]);
const LEGACY_RPM_PATH = ['rpmPrimaryPath', 'rpmL1', 'rpmL2', 'rpmL3', 'rpmL4'];
const FALLBACK_DEPENDENCIES = {
  standardUnitKey: ['curriculum'],
  subUnitKey: ['standardUnitKey'],
  standardCourse: ['standardUnitKey'],
  standardUnit: ['standardUnitKey'],
  standardUnitOrder: ['standardUnitKey'],
  subUnit: ['subUnitKey'],
  subUnitConfidence: ['subUnitKey'],
  subUnitClassificationDepth: ['subUnitKey'],
  problemTypeKey: ['subUnitKey'],
  templateKey: ['problemTypeKey'],
  rpmPrimaryRecordId: ['subUnitKey', ...LEGACY_RPM_PATH],
  primaryMethod: ['templateKey'],
  decisiveStep: ['templateKey'],
  crossConceptKeys: ['templateKey'],
  conditionKeys: ['templateKey'],
  integrationPattern: ['templateKey'],
  integrationReason: ['integrationPattern'],
  conceptClusterKey: ['problemTypeKey'],
  secondaryConceptKeys: ['problemTypeKey'],
  curriculumApplicability: ['curriculum'],
  difficultyConfidence: ['difficultyBucket'],
  difficultyBoundaryFlag: ['difficultyBucket'],
  legacyLevelCompatibility: ['difficultyBucket'],
};

function cell(record, field) {
  if (!Object.hasOwn(record, field) || record[field] === undefined) return { state: 'absent' };
  const value = record[field];
  if (value === null) return { state: 'null', value };
  if (typeof value === 'string' && !value.trim()) return { state: 'empty', value };
  if (value === 'UNKNOWN' && UNKNOWN_DIFFICULTY_FIELDS.has(field)) return { state: 'unknown', value };
  return { state: 'value', value };
}

const differ = (left, right) => left.state === 'value' && right.state === 'value' &&
  !isDeepStrictEqual(left.value, right.value);

function directBinding(record, registry) {
  if (record.subUnitKey !== null) return null;
  const curriculum = record.curriculum ?? record.curriculumKey;
  if (!curriculum || !record.standardUnitKey || !record.problemTypeKey) return null;
  if (registry?.status !== 'ACTIVE') return 'directScopeRegistryUnavailable';
  return registry.bindings.has([curriculum, record.standardUnitKey, '<DIRECT>', record.problemTypeKey].join('\0'))
    ? 'registeredDirectBinding' : null;
}

function localFallbackConflict(field, question, published, registry) {
  if (field === 'subUnitKey') {
    const direct = directBinding(published, registry);
    if (direct) return direct;
  }
  if (field === 'templateKey' && published.l4Disposition === 'NO_SEPARATE_L4') return 'registeredNoSeparateTemplate';
  if (field === 'rpmPrimaryRecordId') {
    const priorId = published.rpmPrimaryId || published.rpmPrimaryPath?.recordId;
    if (priorId && priorId !== question.rpmPrimaryRecordId) return 'legacyPublishedRpmId';
    if (!priorId && LEGACY_RPM_PATH.some(key => cell(published, key).state === 'value' &&
        cell(question, key).state !== 'value')) return 'legacyPublishedRpmPath';
  }
  if (!['problemTypeKey', 'templateKey'].includes(field) || registry?.status !== 'ACTIVE') return null;
  const templateKey = field === 'templateKey' ? question.templateKey : published.templateKey;
  const problemTypeKey = field === 'problemTypeKey' || cell(published, 'problemTypeKey').state !== 'value'
    ? question.problemTypeKey : published.problemTypeKey;
  const knownParent = registry.templates.get(templateKey)?.parentProblemTypeKey;
  if (problemTypeKey && knownParent && problemTypeKey !== knownParent) {
    return 'templateParent';
  }
  return null;
}

function findFallbackConflicts(question, published, registry, clears) {
  const memo = new Map();
  // All comparisons use the original inputs, so a descendant sees the same conflict regardless of projection order.
  function conflictFor(field) {
    if (memo.has(field)) return memo.get(field);
    let conflict = null;
    for (const parent of FALLBACK_DEPENDENCIES[field] ?? []) {
      if (clears.has(parent)) conflict = { dependency: parent, dependencyReason: 'explicitClear' };
      else if (differ(cell(question, parent), cell(published, parent))) {
        conflict = { dependency: parent, dependencyReason: 'differentValues' };
      } else conflict = conflictFor(parent);
      if (conflict) break;
    }
    if (!conflict && cell(question, field).state === 'value' && cell(published, field).state !== 'value') {
      const dependency = localFallbackConflict(field, question, published, registry);
      if (dependency) conflict = { dependency };
    }
    memo.set(field, conflict);
    return conflict;
  }
  return conflictFor;
}

// The caller supplies a resolved UID. This function has no positional binding or review/history dependency.
export function projectUidMetadata(identity, question, published = {}, { registry, migration = true } = {}) {
  const { questionUid, sourceArchiveFile, sourceOrdinal } = identity;
  if (!UID.test(questionUid) || typeof sourceArchiveFile !== 'string' || !sourceArchiveFile ||
      !Number.isSafeInteger(sourceOrdinal) || sourceOrdinal < 1) throw new Error('UNRESOLVED_QUESTION_IDENTITY');
  if (Object.keys(published).length && published.questionUid !== questionUid) throw new Error('METADATA_UID_MISMATCH');
  if (UID.test(question.questionUid) && question.questionUid !== questionUid) throw new Error('SOURCE_UID_MISMATCH');

  const metadata = { ...published, questionUid, sourceArchiveFile, sourceOrdinal };
  if (Object.hasOwn(identity, 'sourceQuestionNo')) metadata.sourceQuestionNo = String(identity.sourceQuestionNo);
  const sourceMetadata = Object.fromEntries(SOURCE_FIELDS.filter(field => Object.hasOwn(question, field))
    .map(field => [field, question[field]]));
  const backfills = [];
  const exceptions = [];
  const clearedFields = [];
  const clears = new Set();
  const clearInput = published.clearedMetadataFields;
  if (Object.hasOwn(published, 'clearedMetadataFields') && !Array.isArray(clearInput)) {
    exceptions.push({ code: 'INVALID_CLEAR_LIST', published: clearInput });
  }
  for (const field of Array.isArray(clearInput) ? clearInput : []) {
    const stored = cell(published, field);
    if (!AUTHOR_FIELDS.includes(field) || !['absent', 'null'].includes(stored.state)) {
      exceptions.push({ code: 'INVALID_CLEAR_FIELD', field, published: stored });
      continue;
    }
    clears.add(field);
  }

  const conflictFor = findFallbackConflicts(question, published, registry, clears);
  for (const field of [...AUTHOR_FIELDS, ...LABEL_FIELDS]) {
    const source = cell(question, field);
    const stored = cell(published, field);
    if (clears.has(field)) {
      metadata[field] = null;
      clearedFields.push(field);
    } else if (migration && differ(source, stored)) {
      exceptions.push({ code: 'DIFFERENT_REGISTERED_AND_JS_VALUES', field, source, published: stored });
    } else if (migration && source.state === 'value' && stored.state !== 'value') {
      const conflict = conflictFor(field);
      if (conflict) {
        exceptions.push({ code: 'JS_FALLBACK_CONTEXT_DIFFERS', field, ...conflict, source, published: stored });
      } else {
        metadata[field] = source.value;
        backfills.push({ field, source, published: stored });
      }
    }
  }
  // These copies can contain differing historical semantics. Keep their published and JS values in their existing layers.
  if (migration) for (const field of LEGACY_FIELDS) {
    const source = cell(question, field);
    const stored = cell(published, field);
    if (differ(source, stored)) exceptions.push({ code: 'LEGACY_COPY_DIFFERS', field, source, published: stored });
  }

  return { metadata, sourceMetadata, backfills, clearedFields, exceptions };
}

function git(root, args) {
  return execFileSync('git', args, {
    cwd: root, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function sourcePath(file) {
  if (!file?.endsWith('.js') || /[\\:\x00-\x1f]/.test(file) ||
      file.split('/').some(part => !part || part === '.' || part === '..')) {
    throw new Error('INVALID_SOURCE_ARCHIVE_FILE');
  }
  return 'archive/exams/' + file;
}

function readQuestions(code, file) {
  const bank = runJs(file, code);
  if (!bank?.length || bank.some(question => !question || typeof question !== 'object' || Array.isArray(question))) {
    throw new Error('SOURCE_QUESTION_ARRAY_MISSING');
  }
  return structuredClone(bank);
}

function snapshotIdentities(file, bank, map, previousRows, enrolled, legacySnapshot) {
  const previousByOrdinal = new Map(previousRows.map(row => [row.sourceOrdinal, row]));
  if (enrolled || bank.every(question => UID.test(question.questionUid))) {
    const rows = projectExplicitQuestionIdentities(file, bank, previousRows);
    if (!enrolled && previousRows.length && (rows.length !== previousRows.length || rows.some(row => {
      const previous = previousByOrdinal.get(row.sourceOrdinal);
      return previous?.questionUid !== row.questionUid || String(previous.sourceQuestionNo) !== String(row.sourceQuestionNo);
    }))) throw new Error('UNENROLLED_EXPLICIT_UID_DIFFERS');
    return rows.map(row => ({
      questionUid: row.questionUid, sourceArchiveFile: row.sourceArchiveFile, sourceOrdinal: row.sourceOrdinal,
      sourceQuestionNo: String(row.sourceQuestionNo),
    }));
  }
  const counts = new Map();
  for (const q of bank) {
    const number = String(q.sourceQuestionNo ?? q.sourceQid ?? q.id ?? '');
    counts.set(number, (counts.get(number) ?? 0) + 1);
  }
  if (!legacySnapshot || previousByOrdinal.size !== bank.length || previousRows.length !== bank.length) {
    throw new Error('LEGACY_SNAPSHOT_IDENTITY_UNAVAILABLE');
  }
  const seen = new Set();
  return bank.map((question, index) => {
    const sourceOrdinal = index + 1;
    const previous = previousByOrdinal.get(sourceOrdinal);
    const number = String(question.sourceQuestionNo ?? question.sourceQid ?? question.id ?? '');
    let questionUid = question.questionUid;
    if (!UID.test(questionUid)) {
      if (!UID.test(previous?.questionUid) || counts.get(number) !== 1 ||
          !number || String(previous.sourceQuestionNo) !== number ||
          (Object.hasOwn(question, 'questionUid') && !isUnambiguousLegacySourceUidAlias({
            question, sourceArchiveFile: file, sourceOrdinal, identityRecord: previous, identityMap: map, bank,
          }))) throw new Error('AMBIGUOUS_LEGACY_SNAPSHOT_IDENTITY:' + sourceOrdinal);
      questionUid = previous.questionUid;
    } else if (previous?.questionUid !== questionUid) {
      throw new Error('MIXED_SNAPSHOT_IDENTITY_MOVED:' + sourceOrdinal);
    }
    if (seen.has(questionUid)) throw new Error('DUPLICATE_SOURCE_UID:' + questionUid);
    seen.add(questionUid);
    return { questionUid, sourceArchiveFile: file, sourceOrdinal, sourceQuestionNo: number };
  });
}

// Compare selected files and their published shards at one committed snapshot. It never writes an assembled document.
export function previewUidMetadata(root, files, { snapshot, legacySnapshot = false, registry } = {}) {
  if (legacySnapshot && !snapshot) throw new Error('LEGACY_PREVIEW_REQUIRES_EXPLICIT_SNAPSHOT');
  const commit = snapshot ?? git(root, ['rev-parse', 'HEAD']).trim();
  if (!/^[a-f0-9]{40}$/.test(commit)) throw new Error('FULL_SNAPSHOT_COMMIT_REQUIRED');
  const read = file => git(root, ['show', commit + ':' + file]);
  const exists = file => Boolean(git(root, ['--literal-pathspecs', 'ls-tree', '--name-only', commit, '--', file]).trim());
  const map = JSON.parse(read(IDENTITY_FILE));
  if (map.schemaVersion !== 'question-identity-map-v1' || !Array.isArray(map.records)) {
    throw new Error('IDENTITY_SNAPSHOT_INVALID');
  }
  const enrolledFiles = new Set(map.explicitSourceFiles ?? []);
  const retiredUids = new Set(map.retiredExplicitQuestionUids ?? []);
  const byFile = new Map();
  const byUid = new Map();
  const duplicateUids = new Set();
  for (const row of map.records) {
    if (byUid.has(row.questionUid)) duplicateUids.add(row.questionUid);
    byUid.set(row.questionUid, row);
    if (!byFile.has(row.sourceArchiveFile)) byFile.set(row.sourceArchiveFile, []);
    byFile.get(row.sourceArchiveFile).push(row);
  }
  if (!registry) {
    try {
      git(root, ['diff', '--quiet', commit, '--',
        'archive/data/meta-foundation/canonical', 'archive/data/meta-foundation/compiled']);
      registry = loadActiveMetaRegistry(root);
    } catch {
      registry = { status: 'UNAVAILABLE', errors: ['REGISTRY_SNAPSHOT_NOT_IN_CHECKOUT'] };
    }
  }
  const shardCache = new Map();
  const priorSourceUidCache = new Map();
  function requireMoveProof(previousFile, questionUid) {
    if (!priorSourceUidCache.has(previousFile)) {
      const priorSource = sourcePath(previousFile);
      if (!exists(priorSource)) priorSourceUidCache.set(previousFile, new Set());
      else {
        if (!enrolledFiles.has(previousFile)) throw new Error('PREVIOUS_SOURCE_UID_MOVE_UNVERIFIED:' + previousFile);
        const questions = readQuestions(read(priorSource), previousFile);
        const identities = projectExplicitQuestionIdentities(previousFile, questions, byFile.get(previousFile) ?? []);
        priorSourceUidCache.set(previousFile, new Set(identities.map(row => row.questionUid)));
      }
    }
    if (priorSourceUidCache.get(previousFile).has(questionUid)) throw new Error('UID_STILL_AT_PREVIOUS_SOURCE:' + questionUid);
  }

  function readShard(file) {
    if (shardCache.has(file)) return shardCache.get(file);
    const shard = SHARD_DIR + '/' + shardKey(file);
    const rows = exists(shard) ? JSON.parse(read(shard)) : [];
    if (!Array.isArray(rows)) throw new Error('INVALID_METADATA_SHARD:' + file);
    const indexed = new Map();
    for (const row of rows) {
      if (!UID.test(row?.questionUid) || row.sourceArchiveFile !== file || indexed.has(row.questionUid)) {
        throw new Error('INVALID_METADATA_SHARD_ROW:' + file);
      }
      indexed.set(row.questionUid, row);
    }
    shardCache.set(file, indexed);
    return indexed;
  }

  const prepared = [];
  const errors = [];
  const sourceForUid = new Map();
  for (const file of new Set(files)) {
    try {
      const questions = readQuestions(read(sourcePath(file)), file);
      const enrolled = enrolledFiles.has(file);
      const identities = snapshotIdentities(file, questions, map, byFile.get(file) ?? [], enrolled, legacySnapshot);
      prepared.push({ file, questions, identities });
      for (const { questionUid } of identities) {
        if (sourceForUid.has(questionUid)) duplicateUids.add(questionUid);
        sourceForUid.set(questionUid, file);
      }
    } catch (error) {
      errors.push({ sourceArchiveFile: file, error: error.message });
    }
  }
  const projected = [];
  for (const { file, questions, identities } of prepared) {
    try {
      const localShard = readShard(file);
      const rows = identities.map((identity, index) => {
        const { questionUid } = identity;
        if (duplicateUids.has(questionUid)) throw new Error('DUPLICATE_SOURCE_UID:' + questionUid);
        if (retiredUids.has(questionUid)) throw new Error('RETIRED_SOURCE_UID:' + questionUid);
        const previousFile = byUid.get(questionUid)?.sourceArchiveFile;
        const local = localShard.get(questionUid);
        if (previousFile && previousFile !== file) {
          if (!enrolledFiles.has(file)) throw new Error('MOVE_DESTINATION_NOT_ENROLLED:' + file);
          requireMoveProof(previousFile, questionUid);
        }
        const previous = previousFile && previousFile !== file ? readShard(previousFile).get(questionUid) : undefined;
        if (local && previous) throw new Error('DUPLICATE_PUBLISHED_UID:' + questionUid);
        const result = projectUidMetadata(identity, questions[index], local ?? previous, { registry });
        return {
          ...identity,
          identityBasis: UID.test(questions[index].questionUid) ? 'explicitUid' : 'legacySnapshotOrdinal',
          enrolledSource: enrolledFiles.has(file),
          hasPublishedMetadata: Boolean(local ?? previous),
          ...result,
        };
      });
      projected.push(...rows);
    } catch (error) {
      errors.push({ sourceArchiveFile: file, error: error.message });
    }
  }
  return { snapshot: commit, registryStatus: registry.status, registryErrors: registry.errors ?? [], projected, errors };
}

function main(args) {
  let root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
  let snapshot;
  const files = [];
  for (let i = 0; i < args.length; i++) {
    const option = args[i];
    const value = args[++i];
    if (!value) throw new Error('OPTION_VALUE_REQUIRED:' + option);
    if (option === '--root') root = path.resolve(value);
    else if (option === '--legacy-snapshot') snapshot = value;
    else if (option === '--source') files.push(value);
    else throw new Error('UNKNOWN_OPTION:' + option);
  }
  if (!files.length) throw new Error('Specify at least one --source <path relative to archive/exams>');
  const report = previewUidMetadata(root, files, { snapshot, legacySnapshot: Boolean(snapshot) });
  console.log(JSON.stringify(report, null, 2));
  if (report.errors.length) process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
