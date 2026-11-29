// 유사 문항 글(발문·보기·해설)의 TeX 를 MathJax 로 미리 검사한다. 아카이브 쪽이 mjx-merror 를 내면 그림 plan 과 무관하게 렌더가 MATH_TYPESET_ERROR 로 막힌다(시험지 글 결함).
import fs from 'node:fs';
import {createRequire} from 'node:module';
const L={REPO:'D:/AP-par/farm-wt'};
const require = createRequire(`${L.REPO}/.tmp/apmath-visual-engine/dependencies/package.json`);
const {mathjax} = require('mathjax-full/js/mathjax.js');
const {TeX} = require('mathjax-full/js/input/tex.js');
const {liteAdaptor} = require('mathjax-full/js/adaptors/liteAdaptor.js');
const {RegisterHTMLHandler} = require('mathjax-full/js/handlers/html.js');
const {AllPackages} = require('mathjax-full/js/input/tex/AllPackages.js');
const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const doc = mathjax.document('', {InputJax: new TeX({packages: AllPackages.filter(p => !['noundefined', 'noerrors', 'bussproofs'].includes(p)), formatError: (jax, err) => { throw err; }})});
const BS = String.fromCharCode(92);
const RE = new RegExp('\\$\\$([\\s\\S]+?)\\$\\$|\\$([^$]+?)\\$|' + BS + BS + '\\(([\\s\\S]+?)' + BS + BS + '\\)|' + BS + BS + '\\[([\\s\\S]+?)' + BS + BS + '\\]', 'g');
// 아카이브 틀의 unrenderedMathCount 와 같은 눈: 조판 뒤에 `$...$` 꼴 글이 남으면 MATH_TYPESET_INCOMPLETE.
export function leftoverMath(text) {
  const rest = String(text ?? '').replace(RE, ' ');
  return /\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/.test(rest);
}
export function texErrors(text) {
  const errs = [];
  const t = String(text ?? '');
  RE.lastIndex = 0;
  let m;
  while ((m = RE.exec(t))) {
    const tex = m[1] ?? m[2] ?? m[3] ?? m[4];
    try { doc.convert(tex, {display: m[1] !== undefined || m[4] !== undefined}); } catch (e) { errs.push(`${String(e.message).slice(0, 80)} :: ${tex.slice(0, 60).replace(/\s+/g, ' ')}`); }
  }
  return errs;
}
export function questionTexErrors(q) {
  const out = [];
  for (const [name, v] of [['content', q?.content], ['solution', q?.solution], ...(q?.choices || []).map((c, i) => [`choice${i + 1}`, c])]) for (const e of texErrors(v)) out.push(`${name}: ${e}`);
  return out;
}
if (process.argv[1] && process.argv[1].endsWith('texcheck.mjs')) {
  const items = L.readJson(`${L.DS}/queue/C-ordered.json`);
  let bad = 0; const rows = [];
  for (const i of items) {
    const q = L.questionOf(i.exam, i.qid)?.q;
    const e = questionTexErrors(q);
    if (e.length) { bad++; rows.push({key: i.key, slot: i.slot, errors: e}); }
  }
  console.log('TeX 오류 키', bad, '/', items.length);
  const by = {}; for (const r of rows) by[r.slot] = (by[r.slot] || 0) + 1; console.log(JSON.stringify(by));
  fs.writeFileSync(`${L.WORK}/tex-bad.json`, JSON.stringify(rows, null, 1));
  for (const r of rows.slice(0, 6)) console.log(r.key, r.errors[0]);
}
