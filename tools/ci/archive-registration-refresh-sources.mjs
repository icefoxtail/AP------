#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';

const root = process.cwd();
const scopeFile = process.env.ARCHIVE_REGISTRATION_SOURCE_SCOPE;
if (!scopeFile || !path.isAbsolute(scopeFile) || !process.env.RUNNER_TEMP)
  throw new Error('REGISTRATION_SOURCE_SCOPE_REQUIRED');
const scope = JSON.parse(fs.readFileSync(scopeFile, 'utf8'));
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const run = (program, ...args) => {
  const result = spawnSync(program, args, { cwd: root, stdio: 'inherit' });
  if (result.status !== 0 || result.error) throw new Error(`Scoped registration failed: ${program} ${args[0]} (${result.error?.message || result.signal || result.status})`);
};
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
run('python', 'archive/build_db.py', '--verify-existing-source-inventory', ...sourceInputs);
run('node', 'archive/tools/meta-foundation/materialize-meta-v2-payloads.mjs', '--check');

// The legacy index reads an explicit set of fields. The planner proved those
// fields identical in every question. Its source-byte total still moves.
if (scope.sources.some(source => !source.indexInputsUnchanged)) {
  run('node', 'archive/tools/build-question-index.mjs');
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

// Reuse the normal closure. The catalog reads only the changed source banks,
// then rebuilds the affected shards, indexes, catalog and readiness binding.
run('node', 'archive/tools/build-archive2-ready-catalog.mjs');
run('node', 'archive/tools/build-archive2-crosswalk-inventory.mjs', '--check');
run('node', 'archive/tools/verify-archive-registration.mjs');
run('node', 'archive/tools/build-archive2-catalog.mjs', '--check');
console.log(JSON.stringify({ status: 'SCOPED_SOURCE_REGISTRATION_VERIFIED', sources: scope.sources.map(source => source.sourceFile) }));
