import { execFileSync } from 'node:child_process';
import { isDeepStrictEqual } from 'node:util';
import { SHARD_DIR, shardKey } from '../../../archive/tools/meta-foundation/question-metadata-format.mjs';
import { imagePath } from './reader.mjs';
import { gitSha, hashJSON, sha } from './ledger.mjs';
import { digest } from '../../lib/archive-public-data.mjs';
import { registerMergedSource, AUTO, VERSION } from '../../../archive/tools/meta-foundation/auto-register-merged-source.mjs';

// Same scope for a merge, recovery timer and manual retry. An older copy
// preserved for display is not authorization to register its newer Git source.
export function registrationTargets(snapshot) {
  const excluded = new Set(snapshot.held.map(e => e.id));
  const affected = new Set(snapshot.affected);
  const requested = new Set(snapshot.registerUids);
  return snapshot.exams.filter(e => affected.has(e.id) && !excluded.has(e.id)).flatMap(e => e.uids.map((questionUid, i) => ({
    questionUid, sourceArchiveFile: e.file.slice('archive/exams/'.length), sourceOrdinal: i + 1,
    sourceSha256: e.sha256, review: e.review, assets: e.images.map(path => [path, snapshot.files[path]]),
  }))).filter(t => requested.has(t.questionUid));
}

export function scopeOf({ id, source, targets }) { return hashJSON({ id, source, targets }); }
const address = target => target.sourceArchiveFile + '#' + target.sourceOrdinal;
export function validateRegistration(job, result) {
  if (scopeOf(job) !== job.scope || result?.scope !== job.scope || !gitSha.test(result.commit) ||
      !Array.isArray(result.receipts) || result.receipts.length !== job.targets.length)
    throw Error('UNBOUND_REGISTRATION');
  const byUid = new Map(job.targets.map(t => [t.questionUid, t]));
  for (const r of result.receipts) {
    const target = byUid.get(r.questionUid);
    if (!target || r.metadataRegistrationStatus !== 'REGISTERED' || !sha.test(r.studentPayloadHash) ||
        r.schemaVersion !== VERSION || address(r) !== address(target) || r.sourceSha256 !== target.sourceSha256)
      throw Error('RECEIPT_MISMATCH');
    byUid.delete(r.questionUid);
  }
  if (byUid.size) throw Error('MISSING_UID');
  return { commit: result.commit, receiptHash: hashJSON(result.receipts) };
}

// Use the fetched remote commit, not the checked-out HEAD or push exit code.
// A lost acknowledgment is recoverable without a second writer or new approval.
export function readGitRegistration(root, job, ref = 'refs/remotes/origin/main') {
  if (!gitSha.test(job.source) || !sha.test(job.id) || job.scope !== scopeOf(job)) throw Error('INVALID_JOB');
  const git = (...args) => execFileSync('git', args, { cwd: root, maxBuffer: 128 * 1024 * 1024, stdio: ['ignore','pipe','pipe'] });
  const commit = git('rev-parse', '--verify', '--end-of-options', ref + '^{commit}').toString().trim();
  git('merge-base', '--is-ancestor', job.source, commit);
  const at = file => git('show', commit + ':' + file);
  const state = JSON.parse(at(AUTO + '/state.json'));
  const receipts = [], sources = new Map(), meta = new Map(), assets = new Map();
  for (const t of job.targets) {
    const file = 'archive/exams/' + t.sourceArchiveFile;
    if (!sources.has(file)) sources.set(file, digest(at(file)));
    if (sources.get(file) !== t.sourceSha256) throw Error('GIT_SOURCE_CHANGED');
    for (const [name, [expected, size]] of t.assets ?? []) {
      if (!assets.has(name)) {
        const bytes = at(imagePath(name));
        assets.set(name, [digest(bytes), bytes.length]);
      }
      if (!isDeepStrictEqual(assets.get(name), [expected, size])) throw Error('GIT_IMAGE_CHANGED');
    }
    const path = state.latestReceipts?.[t.questionUid];
    if (!path) return null;
    if (!/^\.archive-meta-register\/auto\/receipts\/main-[a-f0-9]{16}-[a-f0-9]{24}\.json$/.test(path)) throw Error('INVALID_RECEIPT_PATH');
    const receipt = JSON.parse(at(path));
    if (path !== AUTO + '/receipts/' + receipt.requestId + '.json' ||
        receipt.requestId !== 'main-' + t.questionUid.slice(7,23) + '-' + receipt.inputHash?.slice(0,24))
      throw Error('INVALID_RECEIPT_ID');
    if (receipt.sourceSha256 !== t.sourceSha256) return null;
    const request = JSON.parse(at(AUTO + '/requests/' + receipt.requestId + '.json'));
    if (!isDeepStrictEqual(Object.fromEntries(Object.keys(request).map(k => [k,receipt[k]])), request) ||
        request.questionUid !== t.questionUid || request.inputHash !== receipt.inputHash ||
        request.sourceSha256 !== t.sourceSha256) throw Error('GIT_REQUEST_MISMATCH');
    if (!meta.has(file)) meta.set(file, JSON.parse(at(SHARD_DIR + '/' + shardKey(t.sourceArchiveFile))));
    const rows = meta.get(file).filter(r => r.questionUid === t.questionUid);
    const row = rows[0];
    if (rows.length !== 1 || address(row) !== address(t) || !row.registrationEvidence?.includes(path) ||
        row.metadataRevision !== VERSION + ':' + receipt.requestId ||
        row.metadataRegistrationStatus !== 'REGISTERED' || !receipt.values ||
        Object.entries(receipt.values).some(([key,value]) => !isDeepStrictEqual(row[key] ?? null,value ?? null)))
      throw Error('GIT_METADATA_MISMATCH');
    receipts.push(receipt);
  }
  const result = { commit, scope: job.scope, receipts };
  validateRegistration(job, result);
  return result;
}

// Classify the durable queue independently from the Git range and the inventory notes.
export function queueSummary(state, nativeTargets) {
  const pending = new Set(Object.keys(state.pending ?? {}));
  const selected = new Set(nativeTargets.map(([key]) => key));
  const notes = Object.values(state.inventoryNotes ?? {});
  return {
    cursor: state.lastProcessedCommit, pending: pending.size,
    pendingWithoutAttempt: Object.values(state.pending ?? {}).filter(t => !t.attemptSignature).length,
    additionalSinceCursorOrPilot: [...selected].filter(k => !pending.has(k)).length,
    uniqueCandidates: selected.size, inventoryNotes: notes.length,
    notedRefusals: notes.filter(note => note.target?.lastReasons?.length).length,
  };
}

// A group is an indivisible approval unit. Oversized groups never starve
// smaller work, nor do we manufacture partial approvals to fit a quota.
export function nextBatch(groups, budget = 300) {
  if (!Number.isInteger(budget) || budget < 1 || budget > 500) throw Error('INVALID_BUDGET');
  const shares = [Math.floor(budget / 2), Math.floor(budget / 3)];
  shares.push(budget - shares[0] - shares[1]);
  const queues = [[],[],[]], chosen = [], oversized = [], ids = new Set();
  for (const g of groups) {
    const lane = ['changed','pending','fixed'].indexOf(g.lane);
    if (lane < 0 || !Number.isSafeInteger(g.since) || !g.targets?.length) throw Error('INVALID_GROUP');
    for (const t of g.targets) {
      if (!t.questionUid || ids.has(t.questionUid)) throw Error('DUPLICATE_JOB_UID');
      ids.add(t.questionUid);
    }
    (g.targets.length > budget ? oversized : queues[lane]).push(g);
  }
  let remaining = budget;
  const oldest = (a, b) => a.since - b.since;
  const carry = queues.flat().filter(g => g.reserved).sort(oldest)[0];
  function take(g) {
    if (g.targets.length > remaining) return false;
    remaining -= g.targets.length;
    chosen.push(g);
    return true;
  }
  if (carry) take(carry);
  const spare = [];
  for (const [i, queue] of queues.entries()) {
    for (const g of queue.sort(oldest)) {
      if (g === carry) continue;
      if (g.targets.length <= shares[i] && take(g)) shares[i] -= g.targets.length;
      else spare.push(g);
    }
  }
  const rest = spare.sort(oldest).filter(g => !take(g)).map(g => ({ ...g, reserved: true }));
  return { selected: chosen.flatMap(g => g.targets), rest, oversized, continueNow: rest.length > 0 };
}

// The caller owns the serialized Git writer. Its existing verification, replay,
// non-forced push and remote fetch all finish before the next batch. On restart
// the same batches are reconstructed and only missing commits are dispatched.
export async function drainRegistration({ job, groups, budget, renew, lookupGit, persist }) {
  const allowed = new Map(job.targets.map(t => [t.questionUid,hashJSON(t)]));
  if (job.scope !== scopeOf(job) || allowed.size !== job.targets.length) throw Error('INVALID_JOB');
  for (const group of groups) for (const target of group.targets) {
    if (allowed.get(target.questionUid) !== hashJSON(target)) throw Error('UNPUBLISHED_TARGET');
    allowed.delete(target.questionUid);
  }
  if (allowed.size) throw Error('INCOMPLETE_BATCH_SCOPE');
  const blocked = [];
  let pending = groups, persisted = 0, reused = 0;
  while (pending.length) {
    const { selected, rest, oversized } = nextBatch(pending,budget);
    pending = rest;
    blocked.push(...oversized);
    if (!selected.length) break;
    const part = { id:job.id, source:job.source, targets:selected };
    part.scope = scopeOf(part);
    await renew();
    let result = await lookupGit(structuredClone(part));
    if (!result) {
      await renew();
      await persist(structuredClone(part), renew);
      await renew();
      result = await lookupGit(structuredClone(part));
      if (!result) throw Error('GIT_READBACK_PENDING');
      persisted += selected.length;
    } else reused += selected.length;
    validateRegistration(part, result);
  }
  return { persisted, reused, blocked };
}

// No implicit write or workflow dispatch. The existing serialized writer can stage
// one verified subset in an isolated checkout and still runs native replay/Consumer checks.
export async function stageNativeBatch({ root, job, batch, reportPath, write = false }) {
  if (!sha.test(job.id) || !gitSha.test(job.source) || scopeOf(job) !== job.scope) throw Error('INVALID_JOB');
  const targets = new Map(job.targets.map(t => [t.questionUid, hashJSON(t)]));
  if (!batch.length || batch.some(t => targets.get(t.questionUid) !== hashJSON(t))) throw Error('UNPUBLISHED_TARGET');
  const checked = new Map();
  for (const t of batch) for (const [name,[expected,size]] of t.assets ?? []) {
    if (!checked.has(name)) {
      const bytes = execFileSync('git',['show','HEAD:'+imagePath(name)],{cwd:root,maxBuffer:128*1024*1024});
      checked.set(name,[digest(bytes),bytes.length]);
    }
    if (!isDeepStrictEqual(checked.get(name),[expected,size])) throw Error('PUBLISHED_ASSET_DRIFT');
  }
  return registerMergedSource({ root, reportPath, write, mode: 'digest',
    published: { scope: job.scope, source: job.source, targets: batch } });
}
