#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { assertMetadataAssembledCurrent, SHARD_DIR } from '../../archive/tools/meta-foundation/question-metadata-format.mjs';

const shardPath = new RegExp('^' + SHARD_DIR + '/[a-f0-9]{64}\\.json$');
const sha1 = /^[a-f0-9]{40}$/;
const sha256 = /^[a-f0-9]{64}$/;
const hash = (algorithm, bytes) => crypto.createHash(algorithm).update(bytes).digest('hex');
const git = (root, ...args) => execFileSync('git', args, {
  cwd: root, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'ascii', maxBuffer: 1024 * 1024,
}).trim();

function verifyScope(root, scope) {
  if (!sha1.test(scope?.baseCommit) || !Array.isArray(scope.metadataChanges) || !scope.metadataChanges.length)
    throw new Error('REGISTRATION_METADATA_SCOPE_INVALID');
  const paths = new Set();
  for (const entry of scope.metadataChanges) {
    if (!shardPath.test(entry?.path) || paths.has(entry.path)
        || !sha1.test(entry.beforeBlob) || !sha1.test(entry.afterBlob) || !sha256.test(entry.afterSha256)
        || entry.beforeBlob === entry.afterBlob) throw new Error('REGISTRATION_METADATA_SHARD_INVALID');
    paths.add(entry.path);
    const file = path.join(root, entry.path);
    if (!fs.lstatSync(file).isFile() || fs.realpathSync(file) !== file)
      throw new Error('REGISTRATION_METADATA_SHARD_INVALID');
    const bytes = fs.readFileSync(file);
    if (hash('sha256', bytes) !== entry.afterSha256
      || hash('sha1', Buffer.concat([Buffer.from('blob ' + bytes.length + '\0'), bytes])) !== entry.afterBlob
      || git(root, 'rev-parse', scope.baseCommit + ':' + entry.path) !== entry.beforeBlob
      || git(root, 'rev-parse', ':' + entry.path) !== entry.afterBlob)
      throw new Error('REGISTRATION_METADATA_SCOPE_BYTES_CHANGED');
  }
  assertMetadataAssembledCurrent(root);
  return [...paths].sort();
}

export function refreshScopedMetadata({ root, scope, run = spawnSync }) {
  root = fs.realpathSync(root);
  const metadataPaths = verifyScope(root, scope);
  const commands = [
    [process.execPath, 'archive/tools/meta-foundation/compile-meta-foundation.mjs', '--write'],
    [process.execPath, 'archive/tools/meta-foundation/materialize-meta-v2-payloads.mjs', '--write'],
    ['python', 'archive/build_db.py', '--metadata-only'],
  ];
  for (const [program, ...args] of commands) {
    const result = run(program, args, {
      cwd: root, stdio: 'inherit', env: { ...process.env, ARCHIVE_REGISTRATION_SOURCE_SCOPE: '' },
    });
    if (result.status !== 0 || result.error)
      throw new Error('Scoped metadata registration failed: ' + args[0] + ' (' + (result.error?.message || result.signal || result.status) + ')');
  }
  return { status: 'SCOPED_METADATA_REGISTRATION_VERIFIED', metadataPaths };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const scopeFile = process.env.ARCHIVE_REGISTRATION_METADATA_SCOPE;
  if (!scopeFile || !path.isAbsolute(scopeFile) || !process.env.RUNNER_TEMP)
    throw new Error('REGISTRATION_METADATA_SCOPE_REQUIRED');
  const scope = JSON.parse(fs.readFileSync(scopeFile, 'utf8'));
  console.log(JSON.stringify(refreshScopedMetadata({ root: process.cwd(), scope })));
}
