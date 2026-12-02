import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { readScope, isScreenFile } from './archive-ci-scope.mjs';

export const playgroundTests = [
  'catalog', 'hub-no-legacy', 'alg-sequence-plus', 'polyhedra-names',
  'cube-section', 'polyhedra-dual', 'video', 'label-sweep',
].map(name => `apmath/playground/next/tools/${name}.test.mjs`);

// The command registry (including exclusions and special Worker test arguments)
// comes from run-tests.js. These are consumer groups, not duplicate commands.
// Include the shared UID / saved-paper Worker fixtures because registered Meta
// flows through APMS assignments and clinic payloads as well as Archive search.
const metadataConsumers = [
  /^tests\/(?:meta-foundation-|item-4slot-|generated-(?:main-source-consumer-sync|meta-|source-svg-namespace))/,
  /^tests\/archive2-(?:canonical-|core\.|compose-|finder-|generated-|key-resolver\.|meta-|original-source-|quick-pools\.|registered-rpm-path\.|textbook-manifest\.|uid-route\.|unified-units\.|unit-count-links\.|worker-|saved-paper-|assignment-)/,
  /^tests\/archive-(?:blueprint-metadata-|canonical-identity-|mixer-selector-|question-identity-|question-metadata-|subject-synonym-|unit-past-exams-|saved-papers-|output-metadata-loader\.)/,
  /^tests\/(?:problem-bank-meta|apms-result-clinic-uid-bridge\.|apmath-omr-result-identity\.|apms-clinic-uid-refresh\.)/,
];
const registrationContracts = [
  /^tests\/archive-m2s1-(?:current-definition|prerequisite-existing)-application\.test\.mjs$/,
  /^tests\/archive-changed-uid-consumer-approval\.test\.mjs$/,
  /^tests\/archive-reviewed-pack-version-lineage-companions\.test\.mjs$/,
  /^tests\/native-approved-renderer-(?:consumer|preservation|preview)\.test\.mjs$/,
  /^tests\/archive-(?:source-quality-holds|native-authority-correction)\.test\.mjs$/,
  /^tests\/archive-m2s1-original-source-error-hold\.test\.cjs$/,
  /^tests\/archive-m2-e017-rhs-continuity\.test\.js$/,
  /^tests\/archive-existing-registered-vector-svg7-derived-continuity\.test\.cjs$/,
  /^tests\/archive-existing-vector-svg-index-continuity\.test\.cjs$/,
  /^tests\/archive-m2s1-text3-fragment-ui\.test\.cjs$/,
  /^tests\/archive-m3-e052-q5-existing-vector\.test\.mjs$/,
  /^tests\/archive-reviewed-exam-registration-v2\.test\.mjs$/,
  /^tests\/archive-reviewed-projection-phase\.test\.mjs$/,
  /^tests\/meta-foundation-geometry-issued-rows\.test\.mjs$/,
  /^tests\/archive-reviewed-retained-scope-transport\.test\.mjs$/,
  /^tests\/archive-reviewed-parent-correction\.test\.mjs$/,
  /^tests\/archive-(?:registration-|register-|single-writer-|main-(?:merge-meta|meta-batch-replay)\.|native-(?:proposal-|replay-registry-context\.)|pr-(?:registration-|native-preview\.)|pages-|package-only\.|reviewed-(?:apply-bridge\.|native-)|meta-backlog-)/,
  /^tests\/archive2-registration-contracts\.test\.mjs$/,
  /^tests\/(?:git-push-derived-with-retry\.|ci-signal-hygiene\.|run-tests-output-guard\.|apms-worker-deploy\.)/,
  /^tests\/archive-basic-scope-rebind\.test\.mjs$/,
  /^tests\/archive-(?:source-metadata-materializer|reviewed-source-candidate)\.test\.mjs$/,
  /^tests\/archive-m3-e052-q5-complete-given\.test\.mjs$/,
];
const outputConsumers = [
  // Common output modules serve originals, Generated, saved papers and APMS
  // print/preview handoffs. Keep their existing registered Archive regressions.
  /^tests\/archive(?:2)?-(?!(?:changed-uid-consumer-approval|reviewed-pack-version-lineage-companions|m2s1-(?:current-definition|prerequisite-existing)-application)\.test\.mjs$)/,
  /^tests\/(?:render-authority-|mixed-render-authority-|clinic-render-authority-|common-render-|print-|equal-slot-)/,
  /^tests\/assessment-(?:archive-print-flow\.|mvp-archive-style\.|check-solution-link\.|result-items-storage\.|submit-qr-student-page-route\.|assignment-metadata-flow\.)/,
  /^tests\/apmath-(?:exam-pdf-artifacts\.|exam-assignment-identity\.|wrong-print-qr-solution-regression\.|clinic-print-assignment-visibility\.)/,
  /^tests\/student-portal-(?:mixed-review-payload\.|omr-review-ui\.|output-envelope\.)/,
];
const filesInCommand = args => args.filter(arg => /\.(?:js|mjs|cjs)$/.test(arg));
const packageCommand = ['archive/tools/build-archive2-catalog.mjs', '--package-only'];
const isPackageCommand = args => JSON.stringify(args) === JSON.stringify(packageCommand);
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

export function packageShardsReady(root) {
  // This proves only that temporary files already equal this index's declared
  // bytes. Catalog/UID/Consumer correctness is still checked by the real tests.
  // P5's local proof can additionally reuse the entire prepared registration.
  const indexPath = 'data/archive2-source-verification-index.json';
  const indexBytes = fs.readFileSync(path.join(root, 'archive', indexPath), 'utf8').replace(/\r\n/g, '\n');
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'archive/data/archive2-canonical-input-manifest.json'), 'utf8'));
  const indexEntries = manifest.files?.filter(entry => entry.path === indexPath);
  if (indexEntries?.length !== 1 || indexEntries[0].sha256 !== sha256(indexBytes)) throw new Error('package source index is not bound to the current manifest');
  const index = JSON.parse(indexBytes), mixed = index.mixedLookup;
  const prefix = 'data/archive2-source-verification/mixed-v1/';
  if (index.schemaVersion !== 'archive2-source-verification-index-v1' ||
      !['archive2-mixed-source-verification-index-v1', 'archive2-mixed-source-verification-index-v2'].includes(mixed?.schemaVersion) ||
      mixed.resolverVersion !== index.resolverVersion || index.resolverVersion !== manifest.resolverVersion ||
      mixed.baseProjectionVersion !== index.baseProjectionVersion ||
      index.generatedFromCatalogIndexVersion !== manifest.generatedFromCatalogIndexVersion ||
      mixed.context?.path !== `${prefix}context.json` || !Array.isArray(index.files) || !index.files.length ||
      !Array.isArray(mixed.files) || mixed.files.length !== index.files.length ||
      !Array.isArray(mixed.uidBuckets) || mixed.uidBuckets.length !== 16) throw new Error('unsupported or incomplete mixed package index');
  const rows = [{ ...mixed.context }], sourceFiles = new Set(), buckets = new Set();
  for (const [i, row] of mixed.files.entries()) {
    const sourceFile = index.files[i]?.sourceFile;
    if (row.sourceIndex !== i || typeof sourceFile !== 'string' || !sourceFile || sourceFiles.has(sourceFile)) {
      throw new Error('invalid mixed package source row');
    }
    sourceFiles.add(sourceFile);
    rows.push({ ...row, path: `${prefix}sources/${sha256(sourceFile)}.json` });
  }
  for (const row of mixed.uidBuckets) {
    if (typeof row.prefix !== 'string' || !/^[a-f0-9]$/.test(row.prefix) || buckets.has(row.prefix) || row.path !== `${prefix}uid-buckets/${row.prefix}.json`) {
      throw new Error('invalid mixed package UID bucket');
    }
    buckets.add(row.prefix); rows.push(row);
  }
  for (const row of rows) {
    if (!/^[a-f0-9]{64}$/.test(row.sha256 || '') || !Number.isSafeInteger(row.byteLength) || row.byteLength < 1) {
      throw new Error('invalid mixed package byte identity');
    }
    let file = root;
    for (const part of ['archive', ...row.path.split('/')]) {
      file = path.join(file, part);
      let stat;
      try { stat = fs.lstatSync(file); }
      catch (error) {
        if (error.code === 'ENOENT') return { ready: false, reason: 'missing mixed package file', file: `archive/${row.path}` };
        throw error;
      }
      if (stat.isSymbolicLink()) throw new Error('mixed package symlink is forbidden');
    }
    const bytes = fs.readFileSync(file);
    if (bytes.length !== row.byteLength || sha256(bytes) !== row.sha256) {
      return { ready: false, reason: 'mixed package bytes differ from the current index', file: `archive/${row.path}` };
    }
  }
  return { ready: true, fileCount: rows.length, indexSha256: sha256(indexBytes) };
}

// 화면·문서 파일이 바뀐 PR: 그 파일(또는 문서면 같은 폴더) 이름을 직접 적었거나, 적은 도우미(tests/helpers 등)를 가져다 쓰는 테스트만 고른다.
// 간접 의존으로 놓친 것은 main push의 전체 실행이 잡는다(PR 범위 축소는 PR 전용).
export function screenReferencedCommands(root, changedFiles, availableCommands) {
  const needles = new Set();
  for (const file of changedFiles) {
    if (!isScreenFile(file)) continue;
    needles.add(file);
    needles.add(path.posix.basename(file));
    if (file.startsWith('docs/')) needles.add(path.posix.dirname(file) + '/');
  }
  const cache = new Map();
  const text = file => {
    if (!cache.has(file)) {
      let value = '';
      try { value = fs.readFileSync(path.join(root, file), 'utf8'); } catch { /* missing selected files fail later */ }
      cache.set(file, value);
    }
    return cache.get(file);
  };
  const mentions = body => [...needles].some(needle => body.includes(needle));
  return availableCommands.filter(command => filesInCommand(command.args).some(file => {
    const body = text(file);
    if (mentions(body)) return true;
    const dir = path.posix.dirname(file);
    // 한 단계 도우미: require/import 한 상대 경로 파일 본문에도 이름이 있으면 간접 참조로 본다.
    return [...body.matchAll(/(?:require\(|from\s*|import\(\s*)['"](\.{1,2}\/[^'"]+)['"]/g)].some(match => {
      const base = path.posix.normalize(path.posix.join(dir, match[1]));
      return [base, base + '.js', base + '.cjs', base + '.mjs'].some(candidate => mentions(text(candidate)));
    });
  }));
}

export function selectTechnicalCommands(scope, availableCommands, root = process.cwd()) {
  if (!Array.isArray(availableCommands) || !availableCommands.length) throw new Error('technical scope requires the existing test command registry');
  const groups = scope.groups;
  if (!Array.isArray(groups) || !groups.length || groups.some(group => !['metadata', 'output', 'registration', 'screen'].includes(group))) {
    throw new Error('unknown technical test group');
  }
  if (groups.length === 1 && groups[0] === 'screen') return screenReferencedCommands(root, scope.changedFiles || [], availableCommands);
  const patterns = [...metadataConsumers];
  if (groups.includes('output')) patterns.push(...outputConsumers);
  if (groups.includes('registration')) patterns.push(...registrationContracts);
  const selected = availableCommands.filter(command => filesInCommand(command.args).some(file => patterns.some(re => re.test(file))));
  if (groups.includes('screen')) {
    for (const command of screenReferencedCommands(root, scope.changedFiles || [], availableCommands)) if (!selected.includes(command)) selected.push(command);
  }
  if (!selected.length) throw new Error('technical scope selected no registered tests');
  return selected;
}

export function commandsForScope(scope, availableCommands, root = process.cwd()) {
  if (scope.mode === 'full') return null;
  if (scope.mode === 'archive-content') return [['archive/tools/verify-archive-content-scope.mjs', '--scope']];
  if (['archive-metadata', 'archive-output', 'archive-registration', 'archive-technical', 'archive-screen'].includes(scope.mode)) {
    const selected = selectTechnicalCommands(scope, availableCommands, root);
    // Run changed source syntax, including a changed producer/validator itself.
    // JSON is parsed before execution below; shell/producer behavior is covered
    // by the selected native orchestration fixtures and workflow syntax checks.
    const syntax = (scope.changedFiles || []).filter(file => /\.(?:js|mjs|cjs)$/.test(file)).map(file => ['--check', file]);
    // Fresh checkouts omit ignored mixed-verification shards. Reconstruct only
    // those package files from the current catalog; do not repeat its shared
    // registration build or rewrite the catalog after the CI preparation step.
    return [...syntax, ...(selected.length ? [packageCommand] : []),
      ...selected.map(command => command.args)];
  }
  if (scope.mode !== 'playground') throw new Error('unknown test scope');
  const tests = new Set([...playgroundTests,
    ...(scope.changedFiles || []).filter(file => /^apmath\/playground\/.*\.test\.(?:mjs|js|cjs)$/.test(file)),
  ]);
  return [
    ['tests/student-portal-geometry-lab-entry.test.js'],
    ['tests/apms-drawer-nav.test.js'],
    ...[...tests].sort().map(file => ['--test', file]),
  ];
}

// A scoped run can be split across CI shards (tools/ci/test-shard.cjs): the test commands are shared out
// deterministically, shard 1 also runs the (cheap) syntax checks, and a shard that has a test to run prepares
// the package shards itself because every shard is a separate checkout.
export function shardScopedCommands(commands, shard, durations) {
  if (!shard || shard.total <= 1) return commands;
  const { selectShard, loadDurations } = createRequire(import.meta.url)('./test-shard.cjs');
  const known = durations || loadDurations();
  const isSyntax = args => args[0] === '--check';
  const nameOf = args => {
    const file = filesInCommand(args)[0] || args.join(' ');
    return known.seconds[file] !== undefined ? file : file.replace(/^tests\//, '');
  };
  const syntax = commands.filter(isSyntax);
  const packages = commands.filter(isPackageCommand);
  const tests = commands.filter(args => !isSyntax(args) && !isPackageCommand(args));
  const mine = selectShard(tests.map(args => ({ name: nameOf(args), args })), shard, known).map(item => item.args);
  return [...(shard.index === 1 ? syntax : []), ...(mine.length ? packages : []), ...mine];
}

export function runScopedTests({ root, scopeFile, expectedEventName, availableCommands, run = spawnSync, shard = null, onResult = () => {}, reportOpen = false }) {
  const scope = readScope(scopeFile, root, expectedEventName);
  let commands = commandsForScope(scope, availableCommands, root);
  console.log(`CI scope: ${scope.mode}; ${scope.reason}. Excluded suites are NOT_APPLICABLE, not verified PASS.`);
  if (commands === null) return false;
  // Node's --test can silently ignore a missing path when other tests exist.
  // A mapping typo or removed selected test must fail before reporting a scope.
  for (const args of commands) for (const file of filesInCommand(args)) {
    if (!fs.existsSync(path.resolve(root, file))) throw new Error(`selected check is missing: ${file}`);
  }
  for (const file of scope.groups?.length ? scope.changedFiles || [] : []) {
    if (/\.json$/.test(file)) JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  }
  if (commands.some(isPackageCommand)) {
    const packages = packageShardsReady(root);
    if (packages.ready) {
      commands = commands.filter(args => !isPackageCommand(args));
      console.log(`Package generation NO_OP: ${packages.fileCount} existing files match the manifest-bound index SHA and exact bytes.`);
    }
  }
  const totalCommands = commands.length;
  commands = shardScopedCommands(commands, shard);
  if (shard) console.log(`Shard ${shard.index}/${shard.total}: ${commands.length} of ${totalCommands} selected commands.`);
  const failures = [];
  const failedDetail = {};
  const durationsMs = {};
  let completed = true;
  let executed = 0;
  const report = finished => onResult({ completed: completed && finished, passed: executed - failures.length, failed: failures, failedDetail, knownFailed: [], fixedKnown: [],
    total: executed, fullTotal: totalCommands, durationsMs });
  for (const original of commands) {
    const args = original.at(-1) === '--scope' ? [...original, path.resolve(scopeFile)] : original;
    const registered = availableCommands?.find(command => JSON.stringify(command.args) === JSON.stringify(original));
    const timeout = registered?.timeout || (scope.groups?.length ? 60000 : 180000);
    const startedAt = Date.now();
    const result = run(process.execPath, args, { cwd: root, stdio: 'inherit', timeout });
    executed++;
    durationsMs[filesInCommand(original)[0] || original.join(' ')] = Date.now() - startedAt;
    if (result.error || result.signal || !Number.isInteger(result.status)) completed = false;
    if (result.error) console.error(result.error.message);
    const name = original[0] === '--test' ? original[1] : original[0];
    if (result.error || result.status !== 0) {
      failures.push(name);
      // How it ended, for the CI open list (tools/ci/test-open-list.mjs). Output stays streamed, not captured.
      failedDetail[name] = { exit: result.error?.code === 'ETIMEDOUT' ? `timeout after ${Math.round(timeout / 1000)}s`
        : result.error ? `error ${result.error.code || result.error.message}` : result.signal ? `signal ${result.signal}` : `exit ${result.status}` };
    }
    if (isPackageCommand(original)) {
      if (result.error || result.status !== 0) { report(false); throw new Error('Scoped package preparation failed'); }
      if (!packageShardsReady(root).ready) {
        failures.push(name);
        failedDetail[name] = { exit: 'generated package bytes did not match the index' };
        report(false);
        throw new Error('Scoped package preparation did not produce the indexed bytes');
      }
    }
  }
  console.log(`Selected scope ${scope.mode}: ${commands.length - failures.length} passed / ${failures.length} failed (${commands.length} executed commands).`);
  const recorded = report(true);
  if (reportOpen && !completed) throw new Error('Scoped test execution incomplete');
  if (failures.length) {
    if (!(reportOpen && recorded === true)) throw new Error('Scoped checks failed: ' + failures.join(', '));
    for (const name of failures) console.log('OPEN ' + name);
  }
  return true;
}
