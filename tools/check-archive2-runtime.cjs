#!/usr/bin/env node
'use strict';

const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const files = [
  'tests/archive2-runtime-preparation.test.cjs',
  'tests/archive2-original-source-route.test.cjs',
  'tests/archive2-original-source-verification-shard.test.mjs',
  'tests/archive2-mixed-verification-compact.test.mjs',
  'tests/archive-source-quality-holds.test.mjs',
  'tests/archive-pages-site-reach.test.mjs',
  'tests/archive2-compose-performance.test.cjs',
  'tests/archive2-preview-feedback.test.cjs',
  'tests/archive2-output-transport.test.cjs',
  'tests/archive2-output-memory-bridge.test.cjs',
  'tests/archive2-unit-envelope-handoff.test.cjs',
  'tests/archive2-output-contract.test.cjs',
  'tests/archive2-output-envelope-routing.test.cjs',
  'tests/archive-student-svg-refresh.test.mjs',
  'tests/archive2-reader-controls.test.cjs',
  'tests/archive2-output-capacity.test.cjs',
  'tests/archive2-pdf-readiness.test.cjs',
  'tests/svg-accessibility-compiler.test.cjs',
  'tests/svg-accessibility-source-index.test.cjs',
  'tests/svg-language-gate.test.cjs',
  'archive/tools/geometry-equation/tests/verify-visual-engine-static.test.mjs',
  'archive/tools/svg-language-contract.test.cjs',
  'tests/svg-accessibility.test.cjs',
  'tests/svg-accessibility-integration.test.cjs',
  'tests/render-authority-question.test.js',
  'tests/archive2-key-resolver.test.js',
  'tests/archive2-quick-pools.test.js',
  'tests/archive-rpm-middle-integration.test.cjs',
  'tests/archive-rpm-middle-search.test.cjs',
  'tests/archive-rpm-middle-url.test.cjs',
  'archive/tools/meta-foundation/rpm-middle-toc.test.mjs',
  'archive/tools/meta-foundation/rpm-active-resolver.test.mjs',
  'archive/tools/meta-foundation/rpm-crosswalk-additions.test.mjs',
  'tests/archive2-boot-order.test.js',
];

console.log('Archive2 Runtime Guard — ARCHIVE2_RUNTIME_CONTRACT_V1_20261006');
// Pages consumes a writer-verified snapshot, bound by the input/output digests in
// archive-registration-writer --check. Reusing it must never rewrite shared data.
// Ordinary PR/local runs may still prepare their isolated runner projection.
const registered = process.argv.includes('--registered');
if (!registered) {
// A canonical-only PR can legitimately precede its generated registry index.
// Derive that isolated checkout with the official compiler before consumers
// inspect the registry. Registered snapshots remain strictly read-only below.
const metaFoundation = spawnSync(process.execPath, ['archive/tools/meta-foundation/compile-meta-foundation.mjs', '--write'], {
  cwd: root, stdio: 'inherit',
});
if (metaFoundation.error) console.error(metaFoundation.error.message);
if (metaFoundation.status !== 0 || metaFoundation.error) process.exit(1);
const accessibility = spawnSync(process.execPath, ['archive/tools/build-svg-accessibility-index.cjs'], {
  cwd: root, stdio: 'inherit',
});
if (accessibility.error) console.error(accessibility.error.message);
if (accessibility.status !== 0 || accessibility.error) process.exit(1);
const canonicalProjection = spawnSync(process.execPath, ['archive/tools/build-archive2-catalog.mjs'], {
  cwd: root, stdio: 'inherit',
});
if (canonicalProjection.error) console.error(canonicalProjection.error.message);
if (canonicalProjection.status !== 0 || canonicalProjection.error) process.exit(1);
// Derived, read-only index of the Generated-only extension keys (S14b); the key resolver test checks it.
const extensionKeys = spawnSync(process.execPath, ['archive/tools/build-archive2-extension-keys.mjs'], {
  cwd: root, stdio: 'inherit',
});
if (extensionKeys.error) console.error(extensionKeys.error.message);
if (extensionKeys.status !== 0 || extensionKeys.error) process.exit(1);
} else {
  console.log('REGISTERED_SNAPSHOT_REUSED: shared registration builders were not run');
}
// The response-time assertions must run without another test process competing
// for CPU. The remaining independent test files can run two at a time. This
// keeps the same file coverage and the same 500ms interaction limits.
// No wall-clock ceiling here (owner decision 2026-11-29): a three-minute limit
// cut off runs whose tests all passed and kept the student release blocked.
// Only a failing test stops this check; a hang is bounded by the workflow
// step's own timeout-minutes.
const timingFiles = new Set([
  'tests/archive2-compose-performance.test.cjs',
  'tests/archive2-key-resolver.test.js',
  'tests/archive2-quick-pools.test.js',
]);
// --timing-advisory (Pages release only, owner decision 2026-11-29): the 500ms
// response limits move with runner load and are not a broken student screen, so
// a failed timing group is a WARN/OPEN line and the remaining contracts still
// run. Without the flag the timing group stops the check exactly as before.
const timingAdvisory = process.argv.includes('--timing-advisory');
const testGroups = [
  { name: 'isolated response-time checks', concurrency: 1, files: files.filter((file) => timingFiles.has(file)), advisory: timingAdvisory },
  { name: 'remaining runtime contracts', concurrency: 2, files: files.filter((file) => !timingFiles.has(file)) },
];
for (const group of testGroups) {
  console.log(`Archive2 Runtime Guard: ${group.name} (${group.files.length} files)`);
  const result = spawnSync(process.execPath, ['--test', `--test-concurrency=${group.concurrency}`, ...group.files], {
    cwd: root, stdio: 'inherit',
  });
  if (result.error) console.error(result.error.message);
  if (result.status !== 0 || result.error) {
    if (!group.advisory) process.exit(1);
    const open = `OPEN archive2_runtime timing: ${group.name} failed (status=${result.status}${result.error ? `, ${result.error.message}` : ''}); response-time limits are advisory for the Pages release, see the test output above`;
    console.log(`WARN archive2_runtime timing: ${group.name} not successful; continuing with the remaining runtime contracts`);
    console.log(open);
    console.log(`::warning title=Archive2 response-time checks (advisory)::${open}`);
    const summary = process.env && process.env.GITHUB_STEP_SUMMARY;
    if (summary) {
      try { require('node:fs').appendFileSync(summary, `- ${open}\n`); } catch (error) { console.error(error.message); }
    }
  }
}
process.exit(0);
