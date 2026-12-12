'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'archive/engine.html'), 'utf8');
const match = html.match(/function normalizeArchiveExamScriptPath\(raw\) \{[\s\S]*?\n\}/);
assert.ok(match, 'actual Archive engine path guard is present');
const normalize = vm.runInNewContext(`(${match[0]})`, { URL, window: { location: { origin: 'https://example.test' } } });
const source = 'exams/types/high/h2/미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1.js';

test('real infinity-named exam path opens after URL query decoding', () => {
  assert.ok(fs.existsSync(path.join(root, 'archive', source)), 'tracked exam file exists');
  assert.equal(normalize(source), source);
  const query = new URLSearchParams({ data: source });
  assert.equal(normalize(new URLSearchParams(query.toString()).get('data')), source);
  assert.equal(normalize(encodeURIComponent(source)), source);
  assert.equal(normalize('archive/' + source), source);
});

test('the real vector exam filename opens without broadening the plus-sign guard', () => {
  const source = 'exams/types/high/h2/기하_110_OP=mOA+nOB를만족시키는점P가나_고2_유형은행1.js';
  assert.ok(fs.existsSync(path.join(root, 'archive', source)));
  assert.equal(normalize(source), source);
  assert.equal(normalize(new URLSearchParams(new URLSearchParams({ data: source }).toString()).get('data')), source);
  assert.equal(normalize(encodeURIComponent(source)), source);
  assert.equal(normalize('archive/' + source), source);
  assert.equal(normalize(source.replace('기하_110_', '기하_111_')), '');
  assert.equal(normalize(source + '?x=1'), '');
});

test('the exact calculus filenames open without allowing altered paths', () => {
  for (const source of [
    'exams/types/high/h2/미적분II_173_함수y=eˣy=lnx의접선의방정식_고2_유형은행1.js',
    'exams/types/high/h2/미적분II_193_함수fx=xe⁻ˣ의그래프개형_고2_유형은행1.js',
    'exams/types/high/h2/미적분II_229_다항함수×지수함수의부분적분법_고2_유형은행1.js',
  ]) {
    assert.ok(fs.existsSync(path.join(root, 'archive', source)));
    assert.equal(normalize(source), source);
    assert.equal(normalize(new URLSearchParams(new URLSearchParams({ data: source }).toString()).get('data')), source);
    assert.equal(normalize(encodeURIComponent(source)), source);
    assert.equal(normalize(source.replace('고2_', '고3_')), '');
    assert.equal(normalize(source + '?x=1'), '');
  }
});

test('path traversal, external URLs, delimiters and invalid encoding remain blocked', () => {
  for (const bad of ['exams/../x.js', 'exams/%2e%2e/x.js', 'exams/%252e%252e/x.js',
    'exams/a%2f..%2fx.js', 'exams/a%252f..%252fx.js', 'exams\\x.js', 'exams/%5cx.js',
    'exams/%255cx.js', 'https://evil.test/exams/x.js', '//evil.test/exams/x.js',
    'javascript:alert(1)', 'exams/x.js?x=1', 'exams/x.js#x', 'exams/x.js%00',
    'exams//x.js', 'exams/./x.js', 'exams/x.html', 'exams/a+b.js', 'exams/%zz.js']) {
    assert.equal(normalize(bad), '', bad);
  }
});
