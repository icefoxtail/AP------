import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { runArchiveUidShadow } from '../tools/ci/archive-uid-sync-shadow.mjs';
import { previewUidMetadata } from '../archive/tools/meta-foundation/uid-metadata-projection.mjs';
import { SHARD_DIR, shardKey } from '../archive/tools/meta-foundation/question-metadata-format.mjs';

const CLI = fileURLToPath(new URL('../tools/ci/archive-uid-sync-shadow.mjs', import.meta.url));
const ALPHA = 'original/한글 시험.js';
const BETA = 'original/beta.js';
const LEGACY = 'original/legacy.js';
const uid = n => 'qid_v1_' + n.toString(16).padStart(64, '0');
const question = (n, extra = {}) => ({ id: n, questionUid: uid(n), content: 'content ' + n, ...extra });
const row = (file, n, ordinal = n) => ({
  questionUid: uid(n), sourceArchiveFile: file, sourceOrdinal: ordinal, sourceQuestionNo: n,
});
const sourcePath = file => 'archive/exams/' + file;
const shardPath = file => SHARD_DIR + '/' + shardKey(file);
const itemsPath = file => 'archive/data/item-4slot/' + file.replace(/\.js$/, '.4slot.json');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-uid-sync-shadow-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, {
    cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
  const write = (file, text) => {
    const full = path.join(root, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, text);
  };
  const json = (file, payload) => write(file, JSON.stringify(payload));
  git('init', '-q');
  return {
    root, git, write,
    source: (file, rows) => write(sourcePath(file), 'window.questionBank = ' + JSON.stringify(rows)),
    shard: (file, rows) => json(shardPath(file), rows),
    slots: (file, items) => json(itemsPath(file), { schemaVersion: 'archive-meta-4slot-compact-v1', sourceArchiveFile: file, items }),
    identity: (explicitSourceFiles, records) => json('archive/data/question_identity_map.json', {
      schemaVersion: 'question-identity-map-v1', explicitSourceFiles, records,
    }),
    commit: () => {
      git('add', '-A');
      git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.test', 'commit', '-qm', 'shadow fixture');
      return git('rev-parse', 'HEAD');
    },
    cli: (...args) => JSON.parse(execFileSync(process.execPath, [CLI, '--root', root, ...args], { encoding: 'utf8' })),
  };
}

const stateFile = (report, file) => new Map(report.state.files).get(file);
const impact = (report, file) => report.files.find(entry => entry.sourceArchiveFile === file);
const uidChange = (report, n) => report.uidChanges.find(entry => entry.questionUid === uid(n));

test('the shadow CLI isolates a broken file across committed SHAs and ignores staged input changes', t => {
  const f = fixture(t);
  f.identity([ALPHA, BETA], [row(ALPHA, 1), row(ALPHA, 2), row(BETA, 3, 1), row(LEGACY, 4, 1)]);
  f.source(ALPHA, [question(1), question(2)]);
  f.source(BETA, [question(3)]);
  f.source(LEGACY, [{ id: 4, content: 'legacy' }]);
  f.shard(BETA, [{ ...row(BETA, 3, 1), difficultyBucket: 2 }]);
  f.shard(LEGACY, [{ ...row(LEGACY, 4, 1), templateKey: 'prior' }]);
  const originalSlot = { ordinal: 1, questionUid: uid(1), given: [{ value: 'author supplied' }] };
  f.slots(ALPHA, [originalSlot]);
  f.slots(LEGACY, [{ ordinal: 1, method: ['original'] }]);
  const start = f.commit();
  f.write(sourcePath(ALPHA), 'window.questionBank = [');
  f.shard(BETA, [{ ...row(BETA, 3, 1), difficultyBucket: 4 }]);
  const broken = f.commit();

  const first = f.cli('--from', start, '--to', broken, '--source', ALPHA, '--source', BETA, '--source', LEGACY);
  assert.equal(first.state.cursor, broken);
  assert.equal(impact(first, ALPHA).status, 'LAST_GOOD_PRESERVED');
  assert.equal(stateFile(first, ALPHA).lastGoodCommit, start);
  assert.deepEqual(stateFile(first, ALPHA).rows[0].compact, originalSlot);
  assert.deepEqual(impact(first, BETA).changed.map(row => [row.kind, row.status]), [['shard', 'M']]);
  assert.deepEqual(uidChange(first, 3).changedFields, ['metadata']);
  assert.equal(stateFile(first, BETA).rows[0].metadata.difficultyBucket, 4);

  f.write('README.md', 'unrelated commit');
  const unrelated = f.commit();
  f.source(ALPHA, [question(2), question(1, { content: 'corrected source', image: 'diagram.svg' }), question(8)]);
  f.git('add', sourcePath(ALPHA));
  const staged = f.git('status', '--porcelain=v1');
  const firstReport = path.join(path.dirname(f.root), path.basename(f.root) + '.json');
  t.after(() => fs.rmSync(firstReport, { force: true }));
  fs.writeFileSync(firstReport, JSON.stringify(first));
  const stillBroken = f.cli('--state-in', firstReport, '--to', unrelated);
  assert.equal(f.git('status', '--porcelain=v1'), staged);
  assert.equal(stillBroken.state.cursor, unrelated);
  assert.equal(impact(stillBroken, ALPHA).retried, true);
  assert.deepEqual(impact(stillBroken, ALPHA).changed, []);
  assert.deepEqual(stateFile(stillBroken, ALPHA), stateFile(first, ALPHA));
  assert.equal(stillBroken.state.retry.length, 1);

  f.slots(BETA, [{ ordinal: 1, questionUid: uid(3), given: ['keep current author text'], goal: ['goal'], method: ['method'], condition: ['condition'] }]);
  f.source(LEGACY, [{ id: 4, content: 'ambiguous revision' }, { id: 4, content: 'ambiguous insertion' }]);
  f.shard(LEGACY, [{ ...row(LEGACY, 4, 1), templateKey: 'later' }, row(LEGACY, 5, 2)]);
  f.slots(LEGACY, [{ ordinal: 1, method: ['current authored vector'] }]);
  const fixed = f.commit();
  const recovered = runArchiveUidShadow({ root: f.root, state: stillBroken.state, to: fixed });
  assert.equal(recovered.state.retry.length, 0);
  assert.equal(impact(recovered, ALPHA).status, 'PROJECTED');
  assert.equal(impact(recovered, ALPHA).retried, true);
  assert.deepEqual(uidChange(recovered, 1).changedFields, ['sourceOrdinal', 'question', 'metadata']);
  assert.equal(uidChange(recovered, 8).kind, 'added');
  assert.deepEqual(stateFile(recovered, ALPHA).rows.find(row => row.questionUid === uid(1)).compact, originalSlot);
  assert.deepEqual(uidChange(recovered, 3).changedFields, ['compact', 'compactPath']);
  assert.deepEqual(impact(recovered, BETA).changed.map(row => row.kind), ['compact']);
  assert.deepEqual(impact(recovered, LEGACY).changed.map(row => row.kind), ['js', 'shard', 'compact']);
  assert.equal(impact(recovered, LEGACY).status, 'PRIOR_UIDS_PRESERVED_UNENROLLED');
  assert.deepEqual(stateFile(recovered, LEGACY).rows, stateFile(first, LEGACY).rows);
  assert.deepEqual(stateFile(recovered, LEGACY).compact.items, [{ ordinal: 1, method: ['current authored vector'] }]);

  const rerun = runArchiveUidShadow({ root: f.root, state: recovered.state, to: fixed });
  assert.deepEqual(rerun.state, recovered.state);
  assert.deepEqual(rerun.counts, { added: 0, updated: 0, preserved: 5, retired: 0 });
  assert.throws(() => runArchiveUidShadow({ root: f.root, state: recovered.state, to: start }), /NOT_A_DESCENDANT/);
  assert.throws(() => runArchiveUidShadow({
    root: f.root, state: { ...recovered.state, cursor: start }, to: start,
  }), /SHADOW_STATE_PROOF_IS_NOT_AN_ANCESTOR/);
  assert.throws(() => runArchiveUidShadow({
    root: f.root, state: { ...recovered.state, scope: [BETA, LEGACY] }, to: fixed,
  }), /INCONSISTENT_SHADOW_STATE_SCOPE/);
  assert.throws(() => runArchiveUidShadow({
    root: f.root, state: { ...recovered.state, files: recovered.state.files.filter(([file]) => file !== ALPHA) }, to: fixed,
  }), /INCONSISTENT_SHADOW_STATE_SCOPE/);
});

test('retirement reports exact candidates, caps the simulation, and retains every retired row', t => {
  const f = fixture(t);
  const original = [1, 2, 3, 4, 5, 6, 7];
  f.identity([ALPHA, BETA], [...original.map(n => row(ALPHA, n)), row(BETA, 8, 1)]);
  f.source(ALPHA, original.map(n => question(n)));
  f.source(BETA, [question(8)]);
  f.slots(ALPHA, [{ ordinal: 1, questionUid: uid(1), given: ['preserve this history'] }]);
  const from = f.commit();
  f.source(ALPHA, [question(7, { content: 'apply this update even if retire is held' })]);
  const to = f.commit();
  const opts = { root: f.root, from, to, sources: [ALPHA, BETA] };
  const bounded = runArchiveUidShadow({ ...opts, maxRetire: 5 });
  assert.equal(bounded.retirementPolicy.confirmed, 6);
  assert.equal(bounded.retirements.length, 6);
  assert.ok(bounded.retirements.every(candidate => !candidate.applied && candidate.proof.reason === 'explicitUidAbsent'));
  assert.equal(bounded.counts.updated, 1);
  assert.equal(bounded.counts.retired, 0);
  assert.equal(stateFile(bounded, ALPHA).rows.length, 7);

  const applied = runArchiveUidShadow({ root: f.root, state: bounded.state, to, maxRetire: 6 });
  assert.equal(applied.counts.retired, 6);
  assert.equal(applied.state.retired.length, 6);
  assert.deepEqual(new Map(applied.state.retired).get(uid(1)).row.compact.given, ['preserve this history']);
  assert.equal(stateFile(applied, ALPHA).rows.length, 1);
  const clean = runArchiveUidShadow({ root: f.root, state: applied.state, to });
  assert.deepEqual(clean.state, applied.state);
  f.git('rm', sourcePath(BETA));
  const deleted = f.commit();
  const proposed = runArchiveUidShadow({ root: f.root, state: applied.state, to: deleted });
  assert.equal(proposed.retirements[0].proof.reason, 'gitSourceDeleted');
  assert.equal(proposed.retirements[0].applied, false);
  assert.deepEqual(impact(proposed, BETA).changed.map(row => row.status), ['D']);
  const retired = runArchiveUidShadow({ root: f.root, state: proposed.state, to: deleted, maxRetire: 1 });
  assert.equal(uidChange(retired, 8).kind, 'retired');
  assert.equal(new Map(retired.state.retired).get(uid(8)).row.question.content, 'content 8');
  const badPending = structuredClone(bounded.state);
  new Map(badPending.files).get(ALPHA).pendingRetire[uid(1)] = deleted;
  assert.throws(() => runArchiveUidShadow({ root: f.root, state: badPending, to }), /SHADOW_STATE_PROOF_IS_NOT_AN_ANCESTOR/);
  assert.throws(() => runArchiveUidShadow({
    root: f.root, state: { ...applied.state, retired: retired.state.retired }, to,
  }), /SHADOW_STATE_PROOF_IS_NOT_AN_ANCESTOR/);
});

test('ambiguous moves outside the canary defer retirement while an in-scope UID can change files', t => {
  const f = fixture(t);
  f.identity([ALPHA, BETA], [row(ALPHA, 1), row(ALPHA, 2), row(BETA, 3, 1)]);
  f.source(ALPHA, [question(1), question(2)]);
  f.source(BETA, [question(3)]);
  const authored = { ordinal: 1, questionUid: uid(1), given: ['original authored vector'] };
  f.slots(ALPHA, [authored]);
  const from = f.commit();
  f.source(ALPHA, [question(2, { content: 'updated' })]);
  f.source(BETA, [question(3), question(1)]);
  const to = f.commit();
  const scoped = runArchiveUidShadow({ root: f.root, from, to, sources: [ALPHA], maxRetire: 1 });
  assert.equal(scoped.retirements[0].proof, 'SOURCE_CHANGE_OUTSIDE_CANARY');
  assert.equal(scoped.counts.updated, 1);
  assert.equal(scoped.counts.retired, 0);
  const both = runArchiveUidShadow({ root: f.root, from, to, sources: [ALPHA, BETA], maxRetire: 1 });
  assert.equal(both.retirements.length, 0);
  assert.equal(uidChange(both, 1).sourceArchiveFile, BETA);
  assert.ok(uidChange(both, 1).changedFields.includes('sourceArchiveFile'));
  assert.ok(!uidChange(both, 1).changedFields.includes('compact'));
  const movedItem = stateFile(both, BETA).rows.find(row => row.questionUid === uid(1));
  assert.deepEqual(movedItem.compact, authored);
  assert.equal(movedItem.compactPath, itemsPath(ALPHA));

  const conflicting = { ...authored, given: ['different vector at destination'] };
  f.slots(BETA, [conflicting]);
  f.source(BETA, [question(3, { content: 'unrelated item improved' }), question(1)]);
  const duplicate = f.commit();
  const conflicted = runArchiveUidShadow({ root: f.root, state: both.state, to: duplicate });
  assert.equal(impact(conflicted, BETA).status, 'COMPACT_UID_RETRY');
  assert.deepEqual(impact(conflicted, BETA).pending[0].paths.toSorted(), [itemsPath(ALPHA), itemsPath(BETA)].toSorted());
  assert.deepEqual(stateFile(conflicted, BETA).rows.find(row => row.questionUid === uid(1)).compact, authored);
  assert.deepEqual(uidChange(conflicted, 3).changedFields, ['question']);
  f.slots(ALPHA, []);
  const resolved = f.commit();
  const recovered = runArchiveUidShadow({ root: f.root, state: conflicted.state, to: resolved });
  assert.equal(recovered.state.retry.length, 0);
  assert.equal(impact(recovered, BETA).retried, true);
  assert.deepEqual(stateFile(recovered, BETA).rows.find(row => row.questionUid === uid(1)).compact, conflicting);
  assert.equal(stateFile(recovered, BETA).rows.find(row => row.questionUid === uid(1)).compactPath, itemsPath(BETA));
});

test('a staged move into an unenrolled file blocks retirement across subsequent cursor advances', t => {
  const f = fixture(t);
  f.identity([ALPHA], [row(ALPHA, 1), row(ALPHA, 2), row(LEGACY, 4, 1)]);
  f.source(ALPHA, [question(1), question(2)]);
  f.source(LEGACY, [{ id: 4, content: 'old published item' }]);
  const from = f.commit();
  f.source(ALPHA, [question(2)]);
  f.source(LEGACY, [{ id: 4, content: 'old published item' }, question(1)]);
  const to = f.commit();
  const opts = { root: f.root, from, to, sources: [ALPHA, LEGACY], maxRetire: 1 };
  const proposed = runArchiveUidShadow(opts);
  assert.equal(proposed.retirements[0].proof, 'UID_PRESENT_ELSEWHERE');
  assert.equal(proposed.retirementPolicy.confirmed, 0);

  f.write('README.md', 'new unrelated commit');
  const unrelated = f.commit();
  const retry = runArchiveUidShadow({ root: f.root, state: proposed.state, to: unrelated, maxRetire: 1 });
  assert.equal(retry.retirements[0].proof, 'UID_PRESENT_ELSEWHERE');
  assert.equal(retry.counts.retired, 0);
  assert.equal(impact(retry, ALPHA).retried, true);
  assert.deepEqual(impact(retry, LEGACY).changed, []);
});

test('the enrolled CLI discovers new target sources beyond the previously recorded scope', t => {
  const f = fixture(t);
  f.identity([ALPHA], [row(ALPHA, 1)]);
  f.source(ALPHA, [question(1)]);
  const from = f.commit();
  const initial = f.cli('--from', from, '--to', from, '--enrolled');
  assert.equal(initial.state.scopeMode, 'enrolled');
  assert.deepEqual(initial.state.scope, [ALPHA]);

  f.identity([ALPHA, BETA], [row(ALPHA, 1), row(BETA, 2, 1)]);
  f.source(BETA, [question(2)]);
  const to = f.commit();
  const expanded = runArchiveUidShadow({ root: f.root, state: initial.state, to });
  assert.deepEqual(expanded.state.scope, [BETA, ALPHA].sort());
  assert.equal(uidChange(expanded, 2).kind, 'added');
  assert.equal(impact(expanded, BETA).identityChanged, true);
  assert.equal(expanded.state.retry.length, 0);
});

test('published metadata survives a source and map move until a single authoritative destination shard arrives', t => {
  const f = fixture(t);
  const sourceBank = [question(2)];
  const movedQuestion = question(1, { problemTypeKey: 'JS_STALE', templateKey: 'JS_STALE_TPL' });
  const initialMetadata = { ...row(ALPHA, 1), problemTypeKey: 'PT_REGISTERED', templateKey: 'TPL_REGISTERED', difficultyBucket: 4 };
  f.identity([ALPHA, BETA], [row(ALPHA, 1), row(ALPHA, 2), row(BETA, 3, 1)]);
  f.source(ALPHA, [movedQuestion, ...sourceBank]);
  f.source(BETA, [question(3)]);
  f.shard(ALPHA, [initialMetadata]);
  const from = f.commit();
  f.source(ALPHA, sourceBank);
  f.source(BETA, [question(3), movedQuestion]);
  f.identity([ALPHA, BETA], [row(ALPHA, 2, 1), row(BETA, 3, 1), row(BETA, 1, 2)]);
  const moved = f.commit();
  const stateless = previewUidMetadata(f.root, [BETA], { snapshot: moved });
  assert.equal(stateless.projected.find(row => row.questionUid === uid(1)).metadata.templateKey, 'JS_STALE_TPL');
  const transferred = f.cli('--from', from, '--to', moved, '--enrolled');
  const movedRow = report => stateFile(report, BETA).rows.find(row => row.questionUid === uid(1));
  assert.equal(movedRow(transferred).metadata.sourceArchiveFile, BETA);
  assert.equal(movedRow(transferred).metadata.sourceOrdinal, 2);
  assert.equal(movedRow(transferred).metadata.templateKey, 'TPL_REGISTERED');
  assert.equal(movedRow(transferred).metadata.difficultyBucket, 4);
  assert.equal(movedRow(transferred).metadataShardSource, ALPHA);

  f.shard(ALPHA, [{ ...initialMetadata, difficultyBucket: 5 }]);
  const updatedOrigin = f.commit();
  const updated = runArchiveUidShadow({ root: f.root, state: transferred.state, to: updatedOrigin });
  assert.deepEqual(impact(updated, BETA).changed, []);
  assert.equal(movedRow(updated).metadata.difficultyBucket, 5);
  f.shard(ALPHA, []);
  const noShard = f.commit();
  const carried = runArchiveUidShadow({ root: f.root, state: updated.state, to: noShard });
  assert.equal(movedRow(carried).metadata.templateKey, 'TPL_REGISTERED');
  assert.equal(movedRow(carried).metadata.difficultyBucket, 5);
  const selected = runArchiveUidShadow({ root: f.root, from, to: noShard, sources: [BETA] });
  assert.equal(movedRow(selected).metadata.templateKey, 'TPL_REGISTERED');
  assert.equal(movedRow(selected).metadata.difficultyBucket, 4);
  assert.equal(movedRow(selected).metadataShardSource, ALPHA);

  const cleared = {
    ...row(BETA, 1, 2), problemTypeKey: 'PT_REGISTERED', difficultyBucket: 5, clearedMetadataFields: ['templateKey'],
  };
  f.shard(ALPHA, [initialMetadata]);
  f.shard(BETA, [cleared]);
  f.source(ALPHA, [question(2, { content: 'unrelated update' })]);
  const duplicate = f.commit();
  const quarantined = runArchiveUidShadow({ root: f.root, state: carried.state, to: duplicate });
  assert.match(impact(quarantined, BETA).pending, /DUPLICATE_PUBLISHED_UID/);
  assert.equal(impact(quarantined, BETA).status, 'LAST_GOOD_PRESERVED');
  assert.deepEqual(movedRow(quarantined), movedRow(carried));
  assert.equal(uidChange(quarantined, 2).kind, 'updated');

  f.shard(ALPHA, []);
  const finished = f.commit();
  const recovered = runArchiveUidShadow({ root: f.root, state: quarantined.state, to: finished });
  assert.equal(recovered.state.retry.length, 0);
  assert.equal(movedRow(recovered).metadata.templateKey, null);
  assert.equal(movedRow(recovered).metadata.difficultyBucket, 5);
  assert.equal(movedRow(recovered).metadataShardSource, BETA);
});

test('legacy v0 and malformed compact inputs retry independently of published UIDs and metadata', t => {
  const f = fixture(t);
  f.identity([ALPHA, BETA], [row(ALPHA, 1), row(BETA, 2, 1), row(LEGACY, 3, 1)]);
  f.write(sourcePath(ALPHA), 'window.questionBank = [');
  f.source(BETA, [question(2)]);
  f.source(LEGACY, [{ id: 3, content: 'legacy question' }]);
  f.shard(ALPHA, [{ ...row(ALPHA, 1), templateKey: 'PUBLISHED_ALPHA' }]);
  f.shard(BETA, [{ ...row(BETA, 2, 1), difficultyBucket: 2 }]);
  f.shard(LEGACY, [{ ...row(LEGACY, 3, 1), templateKey: 'PUBLISHED_LEGACY' }]);
  const legacyCompact = {
    schemaVersion: 'archive-meta-4slot-v0', sourceArchiveFile: LEGACY,
    candidates: ['preserve original evidence'],
    items: [{ ordinal: 1, questionUid: uid(3), method: ['keep raw'] }],
  };
  const originalSlot = { ordinal: 1, questionUid: uid(2), given: ['keep last authored compact'] };
  f.write(itemsPath(LEGACY), JSON.stringify(legacyCompact));
  f.slots(BETA, [originalSlot]);
  const from = f.commit();
  const initial = f.cli('--from', from, '--to', from, '--source', ALPHA, '--source', BETA, '--source', LEGACY);
  assert.deepEqual(initial.counts, { added: 0, updated: 0, preserved: 3, retired: 0 });
  assert.equal(impact(initial, ALPHA).status, 'PUBLISHED_BASELINE_PRESERVED');
  assert.equal(stateFile(initial, ALPHA).rows[0].metadata.templateKey, 'PUBLISHED_ALPHA');
  assert.ok(!Object.hasOwn(stateFile(initial, ALPHA).rows[0], 'question'));
  assert.equal(impact(initial, LEGACY).status, 'PRIOR_UIDS_PRESERVED_UNENROLLED');
  assert.deepEqual(impact(initial, LEGACY).pending, [{ reason: 'LEGACY_COMPACT_V0', paths: [itemsPath(LEGACY)] }]);
  assert.deepEqual(stateFile(initial, LEGACY).compact, legacyCompact);
  assert.equal(stateFile(initial, LEGACY).rows[0].metadata.templateKey, 'PUBLISHED_LEGACY');
  assert.ok(!Object.hasOwn(stateFile(initial, LEGACY).rows[0], 'compact'));

  const malformed = '{"broken":';
  f.write(itemsPath(BETA), malformed);
  f.source(BETA, [question(2, { content: 'current source survives invalid compact' })]);
  f.shard(BETA, [{ ...row(BETA, 2, 1), difficultyBucket: 4 }]);
  const to = f.commit();
  const partial = runArchiveUidShadow({ root: f.root, state: initial.state, to });
  const retained = stateFile(partial, BETA);
  assert.equal(impact(partial, BETA).status, 'COMPACT_UID_RETRY');
  assert.equal(retained.compactRaw, malformed);
  assert.equal(retained.rows[0].question.content, 'current source survives invalid compact');
  assert.equal(retained.rows[0].metadata.difficultyBucket, 4);
  assert.deepEqual(retained.rows[0].compact, originalSlot);
  assert.deepEqual(uidChange(partial, 2).changedFields, ['question', 'metadata']);
  assert.equal(partial.counts.retired, 0);

  f.source(ALPHA, [question(1)]);
  f.slots(BETA, [{ ...originalSlot, given: ['new valid compact'] }]);
  f.slots(LEGACY, [{ ordinal: 1, method: ['valid legacy compact'] }]);
  const repaired = f.commit();
  const recovered = runArchiveUidShadow({ root: f.root, state: partial.state, to: repaired });
  assert.equal(recovered.state.retry.length, 0);
  assert.equal(stateFile(recovered, ALPHA).rows[0].question.questionUid, uid(1));
  assert.deepEqual(stateFile(recovered, BETA).rows[0].compact.given, ['new valid compact']);
  assert.ok(!Object.hasOwn(stateFile(recovered, LEGACY).rows[0], 'compact'));
});
