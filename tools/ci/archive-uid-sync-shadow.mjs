import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { runJs } from '../../archive/tools/intelligence/sync-question-identity-map-v1.mjs';
import { loadActiveMetaRegistry } from '../../archive/tools/meta-foundation/active-registry.mjs';
import { previewUidMetadata, projectUidMetadata } from '../../archive/tools/meta-foundation/uid-metadata-projection.mjs';
import { SHARD_DIR, shardKey } from '../../archive/tools/meta-foundation/question-metadata-format.mjs';

const VERSION = 'archive-uid-sync-shadow-v1';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const IDENTITY = 'archive/data/question_identity_map.json';
const EXAMS = 'archive/exams/';
const COMPACTS = 'archive/data/item-4slot/';
const SHA = /^[0-9a-f]{40}$/;
const UID = /^qid_v1_[0-9a-f]{64}$/;

function git(root, ...args) {
  return execFileSync('git', args, {
    cwd: root, encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function sourceInputs(file) {
  if (typeof file !== 'string' || !file.endsWith('.js') || /[\\:\x00-\x1f]/.test(file) ||
      file.split('/').some(part => !part || part === '.' || part === '..')) {
    throw new Error('INVALID_CANARY_SOURCE:' + file);
  }
  return {
    js: EXAMS + file,
    shard: SHARD_DIR + '/' + shardKey(file),
    compact: COMPACTS + file.replace(/\.js$/, '.4slot.json'),
  };
}

function requireCommit(root, value) {
  if (!SHA.test(value ?? '') || git(root, 'cat-file', '-t', value).trim() !== 'commit') {
    throw new Error('FULL_COMMIT_SHA_REQUIRED:' + value);
  }
  return value;
}

function requireAncestor(root, from, to, code) {
  if (from === to) return;
  try { git(root, 'merge-base', '--is-ancestor', from, to); }
  catch (error) {
    if (error.status === 1) throw new Error(code + ':' + from + ':' + to);
    throw error;
  }
}

function validateState(root, state, cursor) {
  if (!state) return;
  const scope = new Set(state.scope);
  const files = new Map(state.files);
  const retry = new Map(state.retry);
  const retired = new Map(state.retired);
  if (scope.size !== state.scope.length || files.size !== state.files.length ||
    retry.size !== state.retry.length || retired.size !== state.retired.length ||
    [...files.keys(), ...retry.keys()].some(file => !scope.has(file)) ||
    [...scope].some(file => !files.has(file) && !retry.has(file)) ||
    (!scope.size && state.scopeMode !== 'enrolled')) throw new Error('INCONSISTENT_SHADOW_STATE_SCOPE');
  const proofs = new Set([cursor]);
  const validateProof = commit => {
    if (proofs.has(commit)) return;
    requireCommit(root, commit);
    requireAncestor(root, commit, cursor, 'SHADOW_STATE_PROOF_IS_NOT_AN_ANCESTOR');
    proofs.add(commit);
  };
  for (const entry of files.values()) {
    validateProof(entry.lastGoodCommit);
    for (const commit of Object.values(entry.pendingRetire ?? {})) validateProof(commit);
  }
  for (const record of retired.values()) {
    validateProof(record.proof?.sourceCommit);
    if (!scope.has(record.row?.sourceArchiveFile)) throw new Error('OUT_OF_SCOPE_SHADOW_RETIRE_HISTORY');
  }
}

// Chunk pathspecs to keep large enrolled sets under Windows command-line limits.
function scopedPaths(inputs) {
  const inputsByFile = [...inputs.values()];
  const batches = [];
  for (let i = 0; i < inputsByFile.length; i += 20) {
    batches.push(inputsByFile.slice(i, i + 20).flatMap(Object.values));
  }
  return batches;
}

function readIdentity(root, commit) {
  const identity = JSON.parse(git(root, 'show', commit + ':' + IDENTITY));
  if (identity.schemaVersion !== 'question-identity-map-v1' || !Array.isArray(identity.records) ||
      (identity.explicitSourceFiles != null && !Array.isArray(identity.explicitSourceFiles))) {
    throw new Error('INVALID_IDENTITY_MAP:' + commit);
  }
  return identity;
}

function snapshot(root, commit, inputs, identity) {
  const entriesFor = paths => git(root, '--literal-pathspecs', 'ls-tree', '-r', '-t', '-z', commit, '--',
    ...paths).split('\0').filter(Boolean).map(line => {
      const tab = line.indexOf('\t');
      const [mode, type, oid] = line.slice(0, tab).split(' ');
      return [line.slice(tab + 1), { mode, type, oid }];
    });
  const batches = scopedPaths(inputs);
  const loaded = new Set(batches.flat());
  const tree = new Map(batches.flatMap(entriesFor));
  const entryFor = file => {
    if (!loaded.has(file)) {
      for (const [name, entry] of entriesFor([file])) tree.set(name, entry);
      loaded.add(file);
    }
    return tree.get(file);
  };
  const read = file => {
    const entry = entryFor(file);
    if (!entry) return undefined;
    if (entry.type !== 'blob' || !['100644', '100755'].includes(entry.mode)) throw new Error('INPUT_NOT_A_REGULAR_FILE:' + file);
    return git(root, 'cat-file', 'blob', entry.oid);
  };
  const banks = new Map();
  const readBank = file => {
    if (!banks.has(file)) {
      const raw = read(sourceInputs(file).js);
      const parsed = raw === undefined ? null : runJs(file, raw);
      if (parsed?.some(row => !row || typeof row !== 'object' || Array.isArray(row))) {
        throw new Error('INVALID_QUESTION_ROW:' + file);
      }
      banks.set(file, parsed === null ? null : JSON.parse(JSON.stringify(parsed)));
    }
    return banks.get(file);
  };
  const shards = new Map();
  const readShard = file => {
    if (!shards.has(file)) {
      const raw = read(sourceInputs(file).shard);
      const rows = raw === undefined ? [] : JSON.parse(raw);
      if (!Array.isArray(rows)) throw new Error('INVALID_METADATA_SHARD:' + file);
      const published = new Map();
      for (const row of rows) {
        if (!UID.test(row?.questionUid) || row.sourceArchiveFile !== file || published.has(row.questionUid)) {
          throw new Error('INVALID_METADATA_SHARD_ROW:' + file);
        }
        published.set(row.questionUid, row);
      }
      shards.set(file, published);
    }
    return shards.get(file);
  };
  const enrolled = new Set(identity.explicitSourceFiles ?? []);
  const retired = new Set(identity.retiredExplicitQuestionUids ?? []);
  const byFile = new Map([...inputs.keys()].map(file => [file, []]));
  const owners = new Map();
  for (const row of identity.records) {
    if (!UID.test(row?.questionUid)) throw new Error('INVALID_IDENTITY_UID:' + commit);
    if (!owners.has(row.questionUid)) owners.set(row.questionUid, []);
    owners.get(row.questionUid).push(row.sourceArchiveFile);
    byFile.get(row.sourceArchiveFile)?.push({
      questionUid: row.questionUid, sourceArchiveFile: row.sourceArchiveFile,
      sourceOrdinal: row.sourceOrdinal, sourceQuestionNo: row.sourceQuestionNo,
    });
  }
  return { commit, tree, entryFor, read, readBank, readShard, enrolled, retired, byFile, owners };
}

function changesFor(root, from, to, inputs) {
  const status = new Map();
  if (from.commit !== to.commit) for (const paths of scopedPaths(inputs)) {
    const changes = git(root, '--literal-pathspecs', 'diff', '--no-ext-diff', '--name-status', '-z', '--no-renames', from.commit, to.commit,
      '--', ...paths).split('\0');
    for (let i = 0; i < changes.length - 1; i += 2) status.set(changes[i + 1], changes[i]);
  }
  return new Map([...inputs].map(([file, paths]) => {
    const changed = Object.entries(paths).filter(([, input]) => status.has(input)).map(([kind, input]) => ({
      kind, path: input, status: status.get(input), before: from.tree.get(input)?.oid ?? null,
      after: to.tree.get(input)?.oid ?? null,
    }));
    const uids = new Set([...from.byFile.get(file), ...to.byFile.get(file)].map(row => row.questionUid));
    const identityChanged = from.enrolled.has(file) !== to.enrolled.has(file) ||
      !isDeepStrictEqual(from.byFile.get(file), to.byFile.get(file)) || [...uids].some(uid =>
        from.retired.has(uid) !== to.retired.has(uid) || !isDeepStrictEqual(from.owners.get(uid), to.owners.get(uid)));
    return [file, { changed, identityChanged }];
  }));
}

function affectedFiles(scope, impacts, retry, before, target, activeRows) {
  const affected = new Set(scope.filter(file => impacts.get(file).changed.length || impacts.get(file).identityChanged || retry.has(file)));
  const changedShards = new Set(scope.filter(file => impacts.get(file).changed.some(input => input.kind === 'shard')));
  const selected = new Set(scope);
  const dependencies = new Set();
  for (const row of activeRows.values()) {
    for (const file of [row.metadataShardSource, ...(row.metadataShardAliases ?? [])]) {
      if (file && !selected.has(file)) dependencies.add(file);
    }
  }
  if (before.commit !== target.commit) for (const file of dependencies) {
    const { shard } = sourceInputs(file);
    if (!isDeepStrictEqual(before.entryFor(shard), target.entryFor(shard))) changedShards.add(file);
  }
  for (const row of activeRows.values()) if ([row.metadataShardSource, ...(row.metadataShardAliases ?? [])]
    .some(file => changedShards.has(file))) affected.add(row.sourceArchiveFile);
  for (const file of changedShards) for (const snapshot of [before, target]) {
    let uids;
    try { uids = snapshot.readShard(file).keys(); }
    catch { continue; } // The file's own projection records any invalid shard.
    for (const uid of uids) {
      const prior = activeRows.get(uid);
      if (prior) affected.add(prior.sourceArchiveFile);
      for (const owner of target.owners.get(uid) ?? []) affected.add(owner);
    }
  }
  return scope.filter(file => affected.has(file));
}

function readCompact(current, file, compactPath) {
  let text;
  try { text = current.read(compactPath); }
  catch { return { compact: null, compactIssue: 'COMPACT_READ_FAILED' }; }
  if (text === undefined) return { compact: null };
  let compact;
  try { compact = JSON.parse(text); }
  catch { return { compact: null, compactRaw: text, compactIssue: 'INVALID_COMPACT_JSON' }; }
  if (compact?.sourceArchiveFile === file && compact.schemaVersion === 'archive-meta-4slot-v0') {
    return { compact, compactIssue: 'LEGACY_COMPACT_V0' };
  }
  if (compact?.schemaVersion !== 'archive-meta-4slot-compact-v1' || compact.sourceArchiveFile !== file ||
      !Array.isArray(compact.items) || compact.items.some(item => !item || typeof item !== 'object' || Array.isArray(item))) {
    return { compact, compactIssue: 'INVALID_COMPACT_FILE' };
  }
  if (current.enrolled.has(file) && compact.items.some(item => !UID.test(item.questionUid))) {
    return { compact, compactIssue: 'INVALID_EXPLICIT_COMPACT_UID' };
  }
  return { compact };
}

// The legacy baseline uses the already published UID. It never joins by current JS or compact ordinal.
function legacyRows(snap, file, published) {
  return snap.byFile.get(file).filter(row => snap.owners.get(row.questionUid)?.length === 1 &&
    !snap.retired.has(row.questionUid)).map(row => ({ ...row, metadata: published.get(row.questionUid) ?? null }));
}

function registryAtSnapshot(root, commit) {
  try {
    git(root, 'diff', '--quiet', commit, '--',
      'archive/data/meta-foundation/canonical', 'archive/data/meta-foundation/compiled');
    return loadActiveMetaRegistry(root);
  } catch {
    return { status: 'UNAVAILABLE', errors: ['REGISTRY_SNAPSHOT_NOT_IN_CHECKOUT'] };
  }
}

function metadataAtUid({ row, question, file, snap, before, previous, registry, publishedSources }) {
  const uid = row.questionUid;
  const priorSourceLocations = new Set([previous?.sourceArchiveFile, ...(before?.owners.get(uid) ?? [])]);
  for (const source of priorSourceLocations) {
    if (!source || source === file) continue;
    const bank = snap.readBank(source);
    if (bank === null) continue;
    if (!snap.enrolled.has(source) || bank.some(question => !UID.test(question?.questionUid))) {
      throw new Error('PREVIOUS_SOURCE_UID_MOVE_UNVERIFIED:' + source);
    }
    if (bank.some(question => question.questionUid === uid)) throw new Error('UID_STILL_AT_PREVIOUS_SOURCE:' + uid);
  }
  const historicalLocations = [...new Set([
    ...(previous?.metadataShardAliases ?? []), previous?.metadataShardSource, previous?.sourceArchiveFile,
    ...(before?.owners.get(uid) ?? []), ...(snap.owners.get(uid) ?? []),
  ].filter(source => source && source !== file))].sort();
  const locations = [...new Set([file, ...historicalLocations, ...(publishedSources.get(uid) ?? [])])];
  const currentClaims = locations.flatMap(source => {
    const claim = snap.readShard(source).get(uid);
    return claim ? [{ source, claim }] : [];
  });
  if (currentClaims.length > 1) throw new Error('DUPLICATE_PUBLISHED_UID:' + uid);

  const [current] = currentClaims;
  if (current && current.source !== file && !historicalLocations.includes(current.source)) {
    throw new Error('PUBLISHED_SHARD_LOCATION_UNVERIFIED:' + uid);
  }
  if (current?.source === file || (!current && !historicalLocations.length)) {
    return { projection: row, metadataShardSource: current?.source ?? null, metadataShardAliases: historicalLocations };
  }
  let published = current;
  if (!published && previous?.metadataShardSource) {
    published = { source: previous.metadataShardSource, claim: previous.metadata };
  }
  if (!published && before) {
    const priorClaims = historicalLocations.flatMap(source => {
      const claim = before.readShard(source).get(uid);
      return claim ? [{ source, claim }] : [];
    });
    if (priorClaims.length > 1) throw new Error('AMBIGUOUS_PREVIOUS_PUBLISHED_UID:' + uid);
    [published] = priorClaims;
  }
  return {
    projection: published ? projectUidMetadata(row, question, published.claim, { registry }) : row,
    metadataShardSource: published?.source ?? null, metadataShardAliases: historicalLocations,
  };
}

function fileProjection(snap, file, input, rows, { enrolled, bank, published, compactInput, metadataExceptions }) {
  const { compact } = compactInput;
  return {
    lastGoodCommit: snap.commit, sourceBlob: snap.tree.get(input.js)?.oid ?? null,
    enrolled, rows, ...compactInput,
    observed: {
      questions: bank?.length ?? 0,
      explicitUids: (bank ?? []).map(row => row.questionUid).filter(uid => UID.test(uid)).sort(),
      shardUids: [...published.keys()].sort(),
      compactItems: Array.isArray(compact?.items) ? compact.items.length : 0,
    },
    metadataExceptions,
  };
}

function candidates(root, snap, files, inputs, entries, before) {
  const prepared = new Map();
  const errors = new Map();
  for (const file of files) {
    try {
      const published = snap.readShard(file);
      const compactInput = readCompact(snap, file, inputs.get(file).compact);
      const input = { published, compactInput };
      prepared.set(file, input);
      input.bank = snap.readBank(file);
    }
    catch (error) { errors.set(file, error.message); }
  }
  const previousByUid = indexRows(entries);
  const publishedSources = new Map();
  for (const file of inputs.keys()) {
    const uids = prepared.get(file)?.published.keys() ?? entries.get(file)?.observed.shardUids ?? [];
    for (const uid of uids) {
      if (!publishedSources.has(uid)) publishedSources.set(uid, []);
      publishedSources.get(uid).push(file);
    }
  }
  const explicitOwners = new Map();
  const explicitByFile = new Map([...prepared].map(([file, { bank }]) => [
    file, (bank ?? []).map(row => row.questionUid).filter(uid => UID.test(uid)).sort(),
  ]));
  for (const [file, prior] of entries) {
    if (!prepared.has(file) && !errors.has(file)) explicitByFile.set(file, prior.observed.explicitUids);
  }
  for (const [file, uids] of explicitByFile) for (const uid of uids) {
    if (!explicitOwners.has(uid)) explicitOwners.set(uid, new Set());
    explicitOwners.get(uid).add(file);
  }
  const selected = [...prepared].filter(([file, { bank }]) => snap.enrolled.has(file) && bank?.length && !errors.has(file))
    .map(([file]) => file);
  const registry = selected.length ? registryAtSnapshot(root, snap.commit) : undefined;
  const result = selected.length ? previewUidMetadata(root, selected, { snapshot: snap.commit, registry }) : null;
  const projections = new Map(selected.map(file => [file, []]));
  for (const row of result?.projected ?? []) projections.get(row.sourceArchiveFile).push(row);
  for (const { sourceArchiveFile, error } of result?.errors ?? []) errors.set(sourceArchiveFile, error);
  const next = new Map();
  for (const [file, { bank, published, compactInput }] of prepared) {
    const prior = entries.get(file);
    try {
      if (errors.has(file)) throw new Error(errors.get(file));
      const enrolled = snap.enrolled.has(file) || (prior?.enrolled === true && bank === null);
      if (prior?.enrolled && !enrolled) throw new Error('SOURCE_ENROLLMENT_MISSING');
      if (enrolled && bank === null && !prior) throw new Error('ENROLLED_SOURCE_MISSING');
      const projected = projections.get(file) ?? [];
      if (enrolled && bank?.length && projected.length !== bank.length) throw new Error('INCOMPLETE_METADATA_PROJECTION');
      let metadataExceptions = 0;
      const rows = enrolled ? projected.map(row => {
        const question = bank[row.sourceOrdinal - 1];
        const previous = previousByUid.get(row.questionUid);
        const { projection, metadataShardSource, metadataShardAliases } = metadataAtUid({
          row, question, file, snap, before, previous, registry, publishedSources,
        });
        metadataExceptions += projection.exceptions.length;
        return {
          questionUid: row.questionUid, sourceArchiveFile: file, sourceOrdinal: row.sourceOrdinal,
          sourceQuestionNo: row.sourceQuestionNo, question, metadata: projection.metadata,
          metadataShardSource, metadataShardAliases,
        };
      }) : prior?.rows ?? legacyRows(snap, file, published);
      if (enrolled && rows.some(row => explicitOwners.get(row.questionUid)?.size > 1)) {
        throw new Error('UID_PRESENT_IN_MULTIPLE_CANARY_SOURCES');
      }
      next.set(file, fileProjection(snap, file, inputs.get(file), rows, { enrolled, bank, published, compactInput, metadataExceptions }));
    } catch (error) {
      errors.set(file, error.message);
      if (!before && !prior) {
        const rows = legacyRows(snap, file, published);
        if (rows.length) next.set(file, {
          ...fileProjection(snap, file, inputs.get(file), rows, {
            enrolled: snap.enrolled.has(file), bank: null, published, compactInput, metadataExceptions: 0,
          }),
          publishedBaselineOnly: true,
        });
      }
    }
  }
  return { next, errors, explicitOwners, registry: result && { status: result.registryStatus, errors: result.registryErrors } };
}

function indexRows(entries) {
  const byUid = new Map();
  for (const [file, entry] of entries) for (const row of entry.rows) {
    if (row.sourceArchiveFile !== file || !UID.test(row.questionUid) || byUid.has(row.questionUid)) {
      throw new Error('INVALID_SHADOW_UID_INDEX:' + row.questionUid);
    }
    byUid.set(row.questionUid, row);
  }
  return byUid;
}

// Compact authorship stays with its original file. Only a unique explicit UID binds a vector.
function bindCompacts(entries, previous, inputs, { errors, ownerHints, onlyFiles } = {}) {
  const claims = new Map();
  const outsideByUid = new Map();
  const oldRows = indexRows(previous);
  const issueByPath = new Map();
  const pendingByFile = new Map();
  for (const [file, entry] of entries) {
    const { compact: compactPath } = inputs.get(file);
    if (entry.compactIssue) {
      issueByPath.set(compactPath, entry.compactIssue);
      pendingByFile.set(file, [{ reason: entry.compactIssue, paths: [compactPath] }]);
      continue;
    }
    for (const item of entry.compact?.items ?? []) {
      if (!UID.test(item.questionUid)) continue;
      if (!claims.has(item.questionUid)) claims.set(item.questionUid, []);
      claims.get(item.questionUid).push({ file, item, path: compactPath, enrolled: entry.enrolled });
    }
  }
  for (const entry of previous.values()) for (const pending of entry.pendingCompact ?? []) {
    if (pending.outsideSources) outsideByUid.set(pending.questionUid, pending.outsideSources);
  }
  const changed = new Set();
  for (const [file, entry] of entries) {
    if (!entry.enrolled || errors?.has(file) || (onlyFiles && !onlyFiles.has(file))) continue;
    const pending = [];
    const rows = entry.rows.map(row => {
      const uid = row.questionUid;
      if (entry.pendingRetire?.[uid]) return row;
      const prior = oldRows.get(uid);
      const options = claims.get(uid) ?? [];
      const [choice] = options;
      const outsideSources = [...new Set([
        ...(outsideByUid.get(uid) ?? []), ...(ownerHints ?? []).flatMap(map => map.get(uid) ?? []),
      ])].filter(file => !inputs.has(file)).sort();
      let reason;
      if (outsideSources.length) reason = 'COMPACT_SOURCE_OUTSIDE_CANARY';
      else if (options.length > 1) reason = 'COMPACT_UID_MULTIPLE_CLAIMS';
      else if (choice && !choice.enrolled) reason = 'COMPACT_SOURCE_UNENROLLED';
      else if (choice && errors?.has(choice.file)) reason = 'COMPACT_SOURCE_RETRY';
      else if (!entry.compactIssue && issueByPath.has(prior?.compactPath)) reason = 'COMPACT_SOURCE_RETRY';
      if (reason) pending.push({ questionUid: uid, reason,
        ...(outsideSources.length && { outsideSources }), paths: options.map(option => option.path) });
      const preserve = reason || entry.compactIssue;
      const compact = (preserve ? prior?.compact : choice?.item) ?? null;
      const compactPath = (preserve ? prior?.compactPath : choice?.path) ?? null;
      if (!isDeepStrictEqual(prior?.compact ?? null, compact) || (prior?.compactPath ?? null) !== compactPath) changed.add(file);
      return { ...row, compact, compactPath };
    });
    const next = { ...entry, rows };
    if (pending.length) {
      pendingByFile.set(file, [...(pendingByFile.get(file) ?? []), ...pending]);
      next.pendingCompact = pending;
    } else delete next.pendingCompact;
    entries.set(file, next);
  }
  return { pendingByFile, changed };
}

function addCompactRetry(retry, pendingByFile) {
  for (const [file, pending] of pendingByFile) {
    const previous = retry.get(file);
    if (typeof previous !== 'string') retry.set(file, [...(previous ?? []), ...pending]);
  }
}

function reportUidChanges(previous, current, retired) {
  const changes = [];
  const fields = ['sourceArchiveFile', 'sourceOrdinal', 'sourceQuestionNo', 'question', 'metadata', 'compact', 'compactPath'];
  for (const uid of [...new Set([...previous.keys(), ...current.keys()])].sort()) {
    const old = previous.get(uid);
    const next = current.get(uid);
    if (!old) changes.push({ questionUid: uid, kind: 'added', sourceArchiveFile: next.sourceArchiveFile });
    else if (!next) changes.push({ questionUid: uid, kind: 'retired', ...retired.get(uid).proof });
    else {
      const changedFields = fields.filter(field => !isDeepStrictEqual(old[field], next[field]));
      changes.push({ questionUid: uid, kind: changedFields.length ? 'updated' : 'preserved',
        sourceArchiveFile: next.sourceArchiveFile, ...(changedFields.length ? { changedFields } : {}) });
    }
  }
  return changes;
}

function isolateConflicts(next, prior, retired, errors) {
  for (const [file, entry] of next) for (const row of entry.rows) {
    if (retired.has(row.questionUid)) errors.set(file, 'RETIRED_UID_REAPPEARED:' + row.questionUid);
  }
  // Restoring a failed file can restore a UID claimed by another file in the same run.
  let changed;
  do {
    changed = false;
    const owners = new Map();
    for (const file of new Set([...prior.keys(), ...next.keys()])) {
      const entry = errors.has(file) ? prior.get(file) : next.get(file) ?? prior.get(file);
      for (const row of entry?.rows ?? []) {
        if (!owners.has(row.questionUid)) owners.set(row.questionUid, []);
        owners.get(row.questionUid).push(file);
      }
    }
    for (const [uid, files] of owners) if (files.length > 1) for (const file of files) {
      if (next.has(file) && !errors.has(file)) {
        errors.set(file, 'UID_OWNERSHIP_CONFLICT:' + uid);
        changed = true;
      }
    }
  } while (changed);
}

function deletionProof(root, old, target, next, scope, errors, explicitOwners, changedSince, baselineCommit) {
  const { questionUid, sourceArchiveFile } = old;
  if (old.question?.questionUid !== questionUid || !next.enrolled) return 'PRIOR_UID_NOT_EXPLICIT';
  if (target.owners.get(questionUid)?.some(file => file !== sourceArchiveFile)) return 'UID_ASSIGNED_ELSEWHERE';
  if ([...(explicitOwners.get(questionUid) ?? [])].some(file => file !== sourceArchiveFile)) return 'UID_PRESENT_ELSEWHERE';
  if (errors.size) return 'CANARY_INPUT_UNRESOLVED';
  if (!changedSince.has(baselineCommit)) {
    changedSince.set(baselineCommit, git(root, 'diff', '--no-ext-diff', '--name-only', '-z', '--no-renames', baselineCommit, target.commit,
      '--', EXAMS).split('\0').some(file => file.endsWith('.js') && !scope.has(file.slice(EXAMS.length))));
  }
  if (changedSince.get(baselineCommit)) return 'SOURCE_CHANGE_OUTSIDE_CANARY';
  return { sourceArchiveFile, sourceCommit: target.commit, reason: next.sourceBlob ? 'explicitUidAbsent' : 'gitSourceDeleted' };
}

export function runArchiveUidShadow({ root = ROOT, from, to, sources, enrolled = false, state, maxRetire = 0 }) {
  if (state && (state.schemaVersion !== VERSION || from || enrolled || sources?.length || !Array.isArray(state.scope) ||
      !Array.isArray(state.files) || !Array.isArray(state.retry) || !Array.isArray(state.retired))) {
    throw new Error('INVALID_SHADOW_STATE_OR_SCOPE');
  }
  if (enrolled && sources?.length) throw new Error('ENROLLED_AND_EXPLICIT_SCOPE_ARE_MUTUALLY_EXCLUSIVE');
  if (!state && !enrolled && !sources?.length) throw new Error('CANARY_SOURCE_REQUIRED');
  if (!Number.isSafeInteger(maxRetire) || maxRetire < 0) throw new Error('INVALID_SHADOW_RETIREMENT_LIMIT');
  const start = requireCommit(root, state?.cursor ?? from);
  const end = requireCommit(root, to);
  requireAncestor(root, start, end, 'SHADOW_TARGET_IS_NOT_A_DESCENDANT');
  validateState(root, state, start);
  const firstIdentity = readIdentity(root, start);
  const targetIdentity = end === start ? firstIdentity : readIdentity(root, end);
  const scopeMode = state?.scopeMode ?? (enrolled ? 'enrolled' : 'selected');
  if (!['enrolled', 'selected'].includes(scopeMode)) throw new Error('INVALID_SHADOW_SCOPE_MODE');
  const selectedScope = state?.scope ?? sources ?? [];
  const scope = [...new Set(scopeMode === 'enrolled'
    ? [...selectedScope, ...(firstIdentity.explicitSourceFiles ?? []), ...(targetIdentity.explicitSourceFiles ?? [])]
    : selectedScope)].sort();
  const inputs = new Map(scope.map(file => [file, sourceInputs(file)]));
  const before = snapshot(root, start, inputs, firstIdentity);
  const target = end === start ? before : snapshot(root, end, inputs, targetIdentity);
  const impacts = changesFor(root, before, target, inputs);
  const entries = new Map(state?.files);
  const retry = new Map(state?.retry);
  const establishedScope = new Set(state?.scope);
  const bootstrap = candidates(root, before, scope.filter(file => !establishedScope.has(file)), inputs, entries);
  const priorEntries = new Map(entries);
  for (const [file, entry] of bootstrap.next) entries.set(file, entry);
  for (const [file, error] of bootstrap.errors) retry.set(file, error);
  const retired = new Map(state?.retired ?? []);
  if ([...entries.keys(), ...retry.keys()].some(file => !inputs.has(file))) throw new Error('OUT_OF_SCOPE_SHADOW_STATE');
  const baseCompacts = bindCompacts(entries, priorEntries, inputs, {
    errors: bootstrap.errors, ownerHints: [before.owners], onlyFiles: new Set(bootstrap.next.keys()),
  });
  addCompactRetry(retry, baseCompacts.pendingByFile);
  const oldRows = indexRows(entries);
  if ([...retired].some(([uid, record]) => record?.row?.questionUid !== uid || oldRows.has(uid))) {
    throw new Error('INVALID_SHADOW_RETIRE_HISTORY');
  }
  const selected = affectedFiles(scope, impacts, retry, before, target, oldRows);
  const { next, errors, explicitOwners, registry } = candidates(root, target, selected, inputs, entries, before);
  isolateConflicts(next, entries, retired, errors);
  const resulting = new Map(entries);
  for (const [file, entry] of next) if (!errors.has(file)) resulting.set(file, entry);
  const currentRows = indexRows(resulting);
  const retirementPending = new Map();
  const changedSince = new Map();
  const sourceScope = new Set(scope);
  const retirementCandidates = [];
  for (const [uid, old] of oldRows) {
    if (currentRows.has(uid)) continue;
    const file = old.sourceArchiveFile;
    const entry = resulting.get(file);
    const prior = entries.get(file);
    const priorProof = prior.pendingRetire?.[uid] ?? prior.lastGoodCommit;
    const proof = deletionProof(root, old, target, entry, sourceScope, errors, explicitOwners, changedSince, priorProof);
    retirementCandidates.push({ questionUid: uid, sourceArchiveFile: file, proof, priorProof });
  }
  const confirmedRetirements = retirementCandidates.filter(row => typeof row.proof === 'object').length;
  const boundedRetirement = confirmedRetirements <= maxRetire;
  const retirements = retirementCandidates.map(({ questionUid: uid, sourceArchiveFile: file, proof, priorProof }) => {
    const old = oldRows.get(uid);
    const entry = resulting.get(file);
    const applied = typeof proof === 'object' && boundedRetirement;
    if (applied) retired.set(uid, { row: old, proof });
    else {
      const pending = retirementPending.get(file) ?? [];
      pending.push({ questionUid: uid, reason: typeof proof === 'string' ? proof : 'SHADOW_RETIREMENT_LIMIT' });
      retirementPending.set(file, pending);
      resulting.set(file, { ...entry, rows: [...entry.rows, old], pendingRetire: {
        ...entry.pendingRetire, [uid]: priorProof,
      } });
    }
    return { questionUid: uid, sourceArchiveFile: file, applied, proof };
  });
  const nextRetry = new Map(errors);
  for (const [file, pending] of retirementPending) nextRetry.set(file, pending);
  const compactProjection = bindCompacts(resulting, entries, inputs, { errors, ownerHints: [before.owners, target.owners] });
  addCompactRetry(nextRetry, compactProjection.pendingByFile);
  const uidChanges = reportUidChanges(oldRows, indexRows(resulting), retired);
  return {
    schemaVersion: VERSION, mode: 'read-only-source-canary', from: start, to: end,
    registry: registry ?? bootstrap.registry ?? null,
    files: scope.map(file => {
      const entry = resulting.get(file);
      const status = errors.has(file) ? (entry?.publishedBaselineOnly ? 'PUBLISHED_BASELINE_PRESERVED' :
        entries.has(file) ? 'LAST_GOOD_PRESERVED' : 'NO_LAST_GOOD') :
        retirementPending.has(file) ? 'RETIREMENT_PENDING' : !entry?.enrolled ? 'PRIOR_UIDS_PRESERVED_UNENROLLED' :
          compactProjection.pendingByFile.has(file) ? 'COMPACT_UID_RETRY' : next.has(file) ? 'PROJECTED' :
            compactProjection.changed.has(file) ? 'COMPACT_REPROJECTED' : 'UNCHANGED';
      return { sourceArchiveFile: file, ...impacts.get(file), status, retried: retry.has(file),
        ...(entry && { lastGoodCommit: entry.lastGoodCommit, observed: entry.observed,
          activeUids: entry.rows.length, metadataExceptions: entry.metadataExceptions }),
        ...(entry?.compactIssue && { compactIssue: entry.compactIssue }),
        ...(nextRetry.has(file) && { pending: nextRetry.get(file) }) };
    }),
    uidChanges,
    retirements,
    retirementPolicy: { maxRetire, confirmed: confirmedRetirements },
    counts: Object.fromEntries(['added', 'updated', 'preserved', 'retired'].map(kind =>
      [kind, uidChanges.filter(row => row.kind === kind).length])),
    state: {
      schemaVersion: VERSION, cursor: end, scopeMode, scope, files: [...resulting].sort(), retry: [...nextRetry].sort(),
      retired: [...retired].sort(),
    },
  };
}

function main(args) {
  if (args.length === 1 && args[0] === '--help') {
    console.log('Usage: node tools/ci/archive-uid-sync-shadow.mjs --to <SHA> (--from <SHA> (--enrolled | --source <exam.js> [...]) | --state-in <report.json>) [--root <repo>] [--max-retire <count>]');
    return;
  }
  const options = { sources: [] };
  for (let i = 0; i < args.length;) {
    const flag = args[i++];
    if (flag === '--enrolled') {
      options.enrolled = true;
      continue;
    }
    const value = args[i++];
    if (!value || value.startsWith('--')) throw new Error('MISSING_OPTION_VALUE:' + flag);
    if (flag === '--source') options.sources.push(value);
    else if (flag === '--from') options.from = value;
    else if (flag === '--to') options.to = value;
    else if (flag === '--root') options.root = path.resolve(value);
    else if (flag === '--max-retire' && /^\d+$/.test(value)) options.maxRetire = Number(value);
    else if (flag === '--state-in') {
      const data = JSON.parse(fs.readFileSync(value, 'utf8').replace(/^\uFEFF/, ''));
      options.state = data.state ?? data;
    } else throw new Error('UNKNOWN_OPTION:' + flag);
  }
  console.log(JSON.stringify(runArchiveUidShadow(options), null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { main(process.argv.slice(2)); }
  catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
