// tools/bump-student-portal-version.mjs: 학생 포털 버전 다섯 곳을 한 번에 올리는지, 임시 사본에서 실제로 돌려 확인한다.
// 기본은 dry-run(아무것도 안 바꿈), --write 뒤 네 파일이 같은 버전, 날짜형 ?v=(archive 파일)는 그대로, 저장소 원본은 그대로.
const assert = require('assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const test = require('node:test');
const { spawnSync } = require('child_process');
const { pathToFileURL } = require('url');

const root = path.resolve(__dirname, '..');
const script = path.join(root, 'tools/bump-student-portal-version.mjs');
const FILES = ['apmath/student/index.html', 'apmath/student/sw.js', 'apmath/student/manifest.json', 'apmath/student/student-version.json'];

function copyPortal() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'student-portal-bump-'));
  for (const rel of FILES) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.copyFileSync(path.join(root, rel), path.join(dir, rel));
  }
  return dir;
}
const read = (dir, rel) => fs.readFileSync(path.join(dir, rel), 'utf8');
const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
const versionsIn = dir => ({
  app: read(dir, FILES[0]).match(/const STUDENT_APP_VERSION = '([^']+)'/)[1],
  query: [...new Set([...read(dir, FILES[0]).matchAll(/\?v=(\d{4}\.\d{2}\.\d{2}\.\d+)/g)].map(m => m[1]))],
  sw: read(dir, FILES[1]).match(/const STUDENT_SW_VERSION = '([^']+)'/)[1],
  manifest: JSON.parse(read(dir, FILES[2])).version,
  endpoint: JSON.parse(read(dir, FILES[3])).version,
});
const datedQueries = text => [...text.matchAll(/\?v=(\d{8}-[\w-]+)/g)].map(m => m[1]);

test('dry-run은 아무것도 바꾸지 않고, --write는 다섯 곳을 같은 새 버전으로', t => {
  const dir = copyPortal();
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const before = FILES.map(rel => read(dir, rel));
  const current = versionsIn(dir).app;
  const [y, m, d, n] = current.split('.').map(Number);
  const target = `${y}.${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')}.${n + 7}`;

  const dry = run(target, '--root', dir);
  assert.equal(dry.status, 0, dry.stderr);
  assert.match(dry.stdout, /dry-run/);
  assert.deepEqual(FILES.map(rel => read(dir, rel)), before, 'dry-run은 파일을 바꾸지 않는다');

  const done = run(target, '--write', '--root', dir, '--message', '연결이 끊겨도 로그인이 유지됩니다.');
  assert.equal(done.status, 0, done.stderr);
  const after = versionsIn(dir);
  assert.deepEqual(after, { app: target, query: [target], sw: target, manifest: target, endpoint: target });
  assert.deepEqual(datedQueries(read(dir, FILES[0])), datedQueries(before[0]), '날짜형 ?v=는 그대로');
  const endpoint = JSON.parse(read(dir, FILES[3]));
  assert.equal(endpoint.message, '연결이 끊겨도 로그인이 유지됩니다.');
  assert.equal(endpoint.updatedAt, `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
  assert.match(read(dir, FILES[1]), /const CACHE_NAME = `[^`]*\$\{STUDENT_SW_VERSION\}`/, 'CACHE_NAME은 sw 버전을 따른다');
});

test('버전을 거꾸로 돌리거나 같은 값을 주면 아무것도 바꾸지 않고 실패한다', t => {
  const dir = copyPortal();
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const before = FILES.map(rel => read(dir, rel));
  const current = versionsIn(dir).app;
  for (const bad of [current, '2026.01.01.1', '2026-11-29']) {
    const result = run(bad, '--write', '--root', dir);
    assert.notEqual(result.status, 0, `${bad}는 거절`);
  }
  assert.deepEqual(FILES.map(rel => read(dir, rel)), before);
});

test('버전을 생략하면 오늘 날짜 기준 다음 번호', async () => {
  const { nextVersion } = await import(pathToFileURL(script).href);
  assert.equal(nextVersion('2026.11.29.3', '2026.11.29'), '2026.11.29.4');
  assert.equal(nextVersion('2026.11.28.5', '2026.11.29'), '2026.11.29.1');
});
