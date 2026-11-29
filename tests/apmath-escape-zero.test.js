// 교사 화면의 apEscapeHtml은 한 벌이고 숫자 0을 '0'으로 그린다.
// 이유: dashboard.js에 두 번째 판이 있어 core.js 판을 덮어썼고, 0점·오답 0회가 "점"·"오답 회"로 보였다.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(root, 'apmath/index.html'), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '');
const scripts = Array.from(indexHtml.matchAll(/<script\b[^>]*\bsrc="([^"?#]+)/g), m => m[1])
  .filter(src => !/^(https?:)?\/\//.test(src))
  .map(src => path.posix.join('apmath', src));

const declarations = [];
for (const file of scripts) {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) continue;
  const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/^(?:async\s+)?function\s+apEscapeHtml\s*\(/.test(line)) declarations.push(`${file}:${i + 1}`);
  });
}
assert.strictEqual(declarations.length, 1,
  `apmath/index.html이 로드하는 스크립트에 apEscapeHtml 최상위 선언은 한 벌이어야 한다(뒤 파일이 앞 파일을 덮는다): ${declarations.join(', ')}`);

const [file] = declarations[0].split(':');
const source = fs.readFileSync(path.join(root, file), 'utf8');
const block = source.match(/^(?:async\s+)?function\s+apEscapeHtml\s*\([^)]*\)\s*\{[\s\S]*?\n\}/m);
assert(block, `${file}에서 apEscapeHtml 본문을 찾지 못했다`);
const context = {};
vm.runInNewContext(`${block[0]}\nthis.apEscapeHtml = apEscapeHtml;`, context);
const esc = context.apEscapeHtml;

assert.strictEqual(esc(0), '0', '숫자 0은 빈칸이 아니라 0으로 보여야 한다(0점, 오답 0회)');
assert.strictEqual(esc('0'), '0');
assert.strictEqual(esc(null), '');
assert.strictEqual(esc(undefined), '');
assert.strictEqual(esc(''), '');
assert.strictEqual(esc('<b>"a"&'), '&lt;b&gt;&quot;a&quot;&amp;');
assert.strictEqual(esc("it's"), 'it&#39;s', '작은따옴표도 escape한다');

console.log('apmath escape zero guard passed');
