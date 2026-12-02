#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { verifyScopedSourceOutputs } from './archive-registration-verify-sources.mjs';
import { readLeafIndex, readPreparedLeaf } from '../../archive/tools/archive2-registration-source-leaves.mjs';
import { hasMetaV2PayloadForSources } from '../../archive/tools/meta-foundation/materialize-meta-v2-payloads.mjs';

const root = process.cwd();
const scopeFile = process.env.ARCHIVE_REGISTRATION_SOURCE_SCOPE;
if (!scopeFile || !path.isAbsolute(scopeFile) || !process.env.RUNNER_TEMP)
  throw new Error('REGISTRATION_SOURCE_SCOPE_REQUIRED');
const scope = JSON.parse(fs.readFileSync(scopeFile, 'utf8'));
const prepareLeaves = process.argv.includes('--prepare-leaves');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const timings = [];
const measure = async (name, action) => {
  const started = performance.now();
  try { return await action(); }
  finally { timings.push({ stage: name, durationMs: Math.round(performance.now() - started) }); }
};
const run = (program, ...args) => measure(path.basename(args[0]), () => {
  const result = spawnSync(program, args, { cwd: root, stdio: 'inherit' });
  if (result.status !== 0 || result.error) throw new Error(`Scoped registration failed: ${program} ${args[0]} (${result.error?.message || result.signal || result.status})`);
});
const sourceInputs = [];
let byteDelta = 0;
for (const [index, source] of scope.sources.entries()) {
  if (!/^original\/.+\.js$/.test(source.sourceFile) || source.sourceFile.split('/').includes('..')
      || !/^[a-f0-9]{40}$/.test(source.beforeBlob) || typeof source.indexInputsUnchanged !== 'boolean'
      || source.identityInputsUnchanged !== true)
    throw new Error('REGISTRATION_SOURCE_SCOPE_INPUT_INVALID');
  const previousBytes = execFileSync('git', ['cat-file', 'blob', source.beforeBlob], { maxBuffer: 32 * 1024 * 1024 });
  const currentBytes = fs.readFileSync(path.join(root, 'archive/exams', source.sourceFile));
  if (hash(previousBytes) !== source.beforeSha256 || hash(currentBytes) !== source.afterSha256)
    throw new Error('REGISTRATION_SOURCE_SCOPE_BYTES_CHANGED');
  const beforePath = path.join(scope.baselineDir, 'source-inputs', String(index), path.basename(source.sourceFile));
  fs.mkdirSync(path.dirname(beforePath), { recursive: true });
  fs.writeFileSync(beforePath, previousBytes);
  sourceInputs.push(source.sourceFile, beforePath);
  byteDelta += Buffer.byteLength(currentBytes.toString('utf8')) - Buffer.byteLength(previousBytes.toString('utf8'));
}
if (!sourceInputs.length) throw new Error('REGISTRATION_SOURCE_SCOPE_EMPTY');

// These two checks prove that the existing DB and reviewed sidecars can be
// carried forward. A changed derived value returns to the ordinary writer.
await run('python', 'archive/build_db.py', '--verify-existing-source-inventory', ...sourceInputs);
if (prepareLeaves) {
  await measure('verify-meta-v2-payload-scope', () => {
    if (hasMetaV2PayloadForSources(root, scope.sources.map(source => source.sourceFile)))
      throw new Error('SCOPED_LEAF_META_V2_PAYLOAD_BOUND_TO_SOURCE');
  });
} else {
  await run('node', 'archive/tools/meta-foundation/materialize-meta-v2-payloads.mjs', '--check');
}

// The legacy index reads an explicit set of fields. The planner proved those
// fields identical in every question. Its source-byte total still moves.
if (scope.sources.some(source => !source.indexInputsUnchanged)) {
  await run('node', 'archive/tools/build-question-index.mjs');
} else if (byteDelta) {
  const indexReport = path.join(root, 'archive/question-index-report.md');
  const reportText = fs.readFileSync(indexReport, 'utf8');
  const sizeLine = /^(- 시험지 JS 총 크기: )(\d+)( bytes)$/gm;
  const matches = [...reportText.matchAll(sizeLine)];
  if (matches.length !== 1) throw new Error('REGISTRATION_QUESTION_INDEX_TOTAL_INVALID');
  const total = Number(matches[0][2]) + byteDelta;
  if (!Number.isSafeInteger(total) || total < 0) throw new Error('REGISTRATION_QUESTION_INDEX_TOTAL_OVERFLOW');
  fs.writeFileSync(indexReport, reportText.replace(sizeLine, (_, label, digits, unit) => label + total + unit));
}

let checked;
if (prepareLeaves) {
  if (scope.sources.some(source => !source.indexInputsUnchanged)) throw new Error('SCOPED_LEAF_INDEX_INPUTS_CHANGED');
  await run('node', 'archive/tools/build-archive2-catalog.mjs', '--prepare-source-leaves');
  checked = await measure('verify-emitted-source-leaves', () => {
    const index = readLeafIndex(root);
    for (const source of scope.sources) {
      const entry = index?.sources.find(ref => ref.sourceFile === source.sourceFile);
      if (!entry || readPreparedLeaf(root, entry).sourceRawSha256 !== source.afterSha256)
        throw new Error('SCOPED_LEAF_READBACK_DRIFT: ' + source.sourceFile);
    }
    return { catalogAssemblies: 0, sourceLeaves: scope.sources.length };
  });
} else {
  // The compatibility projection remains available for changes that require
  // more than substitution of a registered source leaf.
  await run('node', 'archive/tools/build-archive2-ready-catalog.mjs');
  await run('node', 'archive/tools/build-archive2-crosswalk-inventory.mjs', '--check');
  checked = await measure('verify-emitted-source-shards', () => verifyScopedSourceOutputs(root, scope.sources));
}
console.log(JSON.stringify({ status: 'SCOPED_SOURCE_REGISTRATION_VERIFIED',
  sources: scope.sources.map(source => source.sourceFile), checked, timings }));
