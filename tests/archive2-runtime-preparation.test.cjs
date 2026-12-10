'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');

const checker = path.resolve(__dirname, '../tools/check-archive2-runtime.cjs');
const source = fs.readFileSync(checker, 'utf8');
const compiler = 'archive/tools/meta-foundation/compile-meta-foundation.mjs';

function run({ registered = false, compilerResult, timingAdvisory = false, firstTestResult } = {}) {
  const calls = [];
  let exitCode;
  const stop = new Error('isolated checker exit');
  const processStub = {
    execPath: process.execPath,
    env: { ARCHIVE2_PAGES_TIMING_ADVISORY: '1' },
    argv: [process.execPath, checker, ...(registered ? ['--registered'] : []), ...(timingAdvisory ? ['--timing-advisory'] : [])],
    exit(code) { exitCode = code; throw stop; },
  };
  try {
    vm.runInNewContext(source, {
      __dirname: path.dirname(checker),
      process: processStub,
      console: { log() {}, error() {} },
      require(name) {
        if (name === 'node:path') return path;
        if (name === 'node:child_process') return {
          spawnSync(command, args, options) {
            calls.push({ command, args, options });
            if (args.includes('--test-concurrency=1') && firstTestResult) return firstTestResult;
            return args[0] === compiler && compilerResult ? compilerResult : { status: 0 };
          },
        };
        throw new Error('unexpected checker dependency: ' + name);
      },
    }, { filename: checker, timeout: 1000 });
  } catch (error) {
    if (error !== stop) throw error;
  }
  return { calls, exitCode };
}

test('ordinary runtime checks compile the exact checkout before catalog and resolver tests', () => {
  const { calls, exitCode } = run();
  assert.equal(exitCode, 0);
  assert.deepEqual(Array.from(calls[0].args), [compiler, '--write']);
  assert.equal(calls[0].options.cwd, path.resolve(__dirname, '..'));
  const catalog = calls.findIndex(call => call.args[0] === 'archive/tools/build-archive2-catalog.mjs');
  const tests = calls.findIndex(call => call.args[0] === '--test');
  assert.ok(catalog > 0 && tests > catalog);
  const testStages = calls.filter(call => call.args[0] === '--test');
  assert.equal(testStages.length, 2, 'isolated timing tests and remaining runtime contracts both run');
  const allTestFiles = testStages.flatMap(call => call.args.slice(2));
  assert.ok(allTestFiles.length > 0);
  assert.equal(new Set(allTestFiles).size, allTestFiles.length, 'every runtime test file executes exactly once');
  assert.ok(allTestFiles.includes('archive/tools/meta-foundation/rpm-active-resolver.test.mjs'));
  assert.ok(allTestFiles.includes('tests/archive2-runtime-preparation.test.cjs'));
});

test('only registered Pages timing assertions receive advisory permission', () => {
  for (const [registered, timingAdvisory, expected] of [
    [false, false, ['0', '0']], [false, true, ['0', '0']],
    [true, false, ['0', '0']], [true, true, ['1', '0']],
  ]) {
    const { calls } = run({ registered, timingAdvisory });
    assert.deepEqual(calls.filter(call => call.args[0] === '--test')
      .map(call => call.options.env.ARCHIVE2_PAGES_TIMING_ADVISORY), expected);
  }
  const failed = run({ registered: true, timingAdvisory: true, firstTestResult: { status: 1 } });
  assert.equal(failed.exitCode, 1, 'a mixed timing-file failure remains fatal');
  assert.equal(failed.calls.length, 1);
});

test('a Pages timing warning does not mask the next functional assertion', () => {
  const helper = path.resolve(__dirname, 'helpers/time-budget.cjs');
  const sample = (advisory, body) => spawnSync(process.execPath, ['-e',
    `const check = require(${JSON.stringify(helper)}).check; ${body}`], {
    encoding: 'utf8',
    env: { ...process.env, GITHUB_STEP_SUMMARY: '', ARCHIVE2_PAGES_TIMING_ADVISORY: advisory },
  });
  const over = 'check(6000, 500, "fixture timing exceeded");';
  assert.equal(sample('0', over).status, 1);
  const warned = sample('1', over);
  assert.equal(warned.status, 0, warned.stderr);
  assert.match(warned.stderr, /OPEN archive2_runtime timing: fixture timing exceeded/);
  const mixed = sample('1', over + 'require("node:assert/strict").fail("wrong selected item");');
  assert.equal(mixed.status, 1);
  assert.match(mixed.stderr, /wrong selected item/);
  assert.equal(sample('1', 'check(NaN, 500, "invalid measurement");').status, 1);
});

for (const [label, compilerResult] of [
  ['compiler refusal', { status: 1 }],
  ['compiler spawn error', { status: null, error: new Error('spawn failed') }],
]) {
  test(`${label} stops before any downstream builder or runtime assertion`, () => {
    const { calls, exitCode } = run({ compilerResult });
    assert.equal(exitCode, 1);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].args[0], compiler);
  });
}

test('registered runtime verification preserves the snapshot and executes the existing test gates', () => {
  const { calls, exitCode } = run({ registered: true });
  assert.equal(exitCode, 0);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].args[0], '--test');
  assert.equal(calls[1].args[0], '--test');
  assert.ok(calls[0].args.includes('--test-concurrency=1'));
  assert.ok(calls[1].args.includes('--test-concurrency=2'));
  for (const timingFile of [
    'tests/archive2-compose-performance.test.cjs',
    'tests/archive2-key-resolver.test.js',
    'tests/archive2-quick-pools.test.js',
  ]) {
    assert.ok(calls[0].args.includes(timingFile), `${timingFile} runs without a competing test file`);
    assert.ok(!calls[1].args.includes(timingFile));
  }
  assert.ok(calls[1].args.includes('archive/tools/meta-foundation/rpm-active-resolver.test.mjs'));
  // No wall-clock ceiling (owner decision 2026-11-29): a passing run must never be cut off by elapsed time.
  assert.ok(calls.every(call => call.options.timeout === undefined), 'only a failing test stops the runtime check');
  assert.ok(calls.every(call => !call.args.includes('--write')), 'registered verification does not rewrite sources');
});
