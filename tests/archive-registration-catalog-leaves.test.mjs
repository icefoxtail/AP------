import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import core from '../archive/archive2-core.js';
import {
  LEAF_INDEX, leafPath, loadRegisteredLeaves, prepareRegisteredLeaves, readLeafIndex, retireRegisteredLeaves,
} from '../archive/tools/archive2-registration-source-leaves.mjs';

const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const A = 'original/high/a.js';
const B = 'original/high/b.js';
const runtimePack = core.Canonical.RUNTIME_INPUT_PATHS[0];
const catalogPath = 'archive/data/archive2-catalog.json';
const evidencePath = 'archive/data/archive2-catalog-evidence.json';

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-registration-leaves-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const read = file => fs.readFileSync(path.join(root, file), 'utf8');
  const write = (file, value) => {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, JSON.stringify(value) + '\n');
  };
  const original = file => {
    const source = sha(file + '-original');
    return { sourceFile: file, sourceSha256: source, sourceRawSha256: source, exam: { file, qCount: 2 },
      records: [1, 2].map(i => ({ sourceFile: file, sourceOrdinal: i, questionUid: file + '#' + i,
        sourceFingerprint: sha(file + i), rawQuestionHash: sha(file + i), content: 'same question' })) };
  };
  const a = original(A), b = original(B);
  write(evidencePath, { catalogIndexVersion: 'prepared', recordCount: 4, columns: {} });
  write(catalogPath, { indexVersion: 'prepared', catalogEvidence: { sha256: sha(read(evidencePath)), columns: [] },
    exams: [a.exam, b.exam], records: [...a.records, ...b.records],
    sourceHashes: [[A, a.sourceSha256], [B, b.sourceSha256]], sourceRawHashes: [] });
  write('archive/data/archive2-canonical-input-manifest.json', { files: [] });
  for (const pack of core.Canonical.RUNTIME_INPUT_PATHS) {
    const records = pack === runtimePack ? a.records.map(row => ({ questionUid: row.questionUid, sourceArchiveFile: A })) : [];
    write('archive/' + pack, { records });
  }
  const edit = (before, ordinal, text, override = {}) => {
    const next = structuredClone(before);
    const row = next.records[ordinal - 1];
    next.sourceSha256 = next.sourceRawSha256 = sha(text);
    Object.assign(row, { sourceFingerprint: sha(text), rawQuestionHash: sha(text), ...override });
    const source = { sourceFile: next.sourceFile, beforeBlob: 'b'.repeat(40), changedFields: ['solution'],
      beforeSha256: before.sourceRawSha256, afterSha256: next.sourceRawSha256, changedUids: [row.questionUid] };
    const result = prepareRegisteredLeaves({ root, sources: [source], projections: new Map([[next.sourceFile, next]]) });
    return { next, result };
  };
  return { root, read, write, a, b, edit };
}

test('edit a registered exam twice, preserve unrelated exam bytes, and retire prepared leaves after a full refresh', t => {
  const f = fixture(t);
  const baseline = f.read(catalogPath);
  const first = f.edit(f.a, 1, 'first A edit');
  assert.equal(first.result.readsLegacyPackedBaseline, true);
  assert.deepEqual(first.result.changedFiles, [leafPath(A), LEAF_INDEX]);
  f.edit(f.b, 1, 'first B edit');
  const untouchedB = f.read(leafPath(B));
  const second = f.edit(first.next, 2, 'second A edit');
  assert.equal(second.result.readsLegacyPackedBaseline, false);
  assert.deepEqual(second.result.changedFiles, [leafPath(A), LEAF_INDEX]);
  assert.equal(f.read(leafPath(B)), untouchedB);
  assert.equal(f.read(catalogPath), baseline);
  const leaves = loadRegisteredLeaves(f.root);
  assert.deepEqual(leaves.get(A).runtimeInputs[0].uids, [A + '#1', A + '#2']);
  assert.equal(leaves.get(A).records[0].rawQuestionHash, sha('first A edit'));
  assert.equal(leaves.get(B).records[0].rawQuestionHash, sha('first B edit'));
  f.write(catalogPath, { rebuilt: true });
  assert.throws(() => loadRegisteredLeaves(f.root), /REGISTRATION_LEAF_PROJECTION_BASE_INVALID/);
  retireRegisteredLeaves(f.root);
  assert.equal(readLeafIndex(f.root), null);
  assert.equal(fs.existsSync(path.join(f.root, leafPath(A))), false);
  assert.equal(fs.existsSync(path.join(f.root, leafPath(B))), false);
  assert.deepEqual(JSON.parse(f.read(catalogPath)), { rebuilt: true });
});

test('reject a shared projection change, stale source, and runtime pack drift', t => {
  const f = fixture(t);
  assert.throws(() => f.edit(f.a, 1, 'unsupported edit', { content: 'different content' }),
    /REGISTRATION_LEAF_FIELDS_AFFECT_SHARED_PROJECTION/);
  assert.equal(readLeafIndex(f.root), null);
  f.edit(f.a, 1, 'first A edit');
  assert.throws(() => f.edit(f.a, 2, 'old source epoch'), /REGISTRATION_LEAF_SOURCE_BYTES_CHANGED/);
  f.write('archive/' + runtimePack, { records: [] });
  assert.throws(() => loadRegisteredLeaves(f.root), /REGISTRATION_LEAF_RUNTIME_DRIFT/);
});
