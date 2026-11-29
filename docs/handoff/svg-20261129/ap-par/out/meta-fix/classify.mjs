// node classify.mjs <fp-analysis.json> -> adds .kind (figure|format|content) to rows, prints content diffs
import fs from 'node:fs';
const [,, p, mode] = process.argv;
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
const ent = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
export function norm(s) {
  let t = ent(String(s || ''));
  try { const o = JSON.parse(t); t = [o.stem, ...(o.choices || []).map(c => typeof c === 'string' ? c : JSON.stringify(c))].join('|'); } catch {}
  t = ent(t);
  t = t.replace(/<\/?(p|div|span|br|b|strong|u|i|em|blockquote|table|tr|td|th|tbody|thead|ul|ol|li|sup|sub)\b[^>]*>/gi, ' ');
  t = t.replace(/[\[(]\s*\d+(\.\d+)?\s*점\s*[\])]/g, ' ');            // [3.8점] (4점)
  t = t.replace(/^\s*\[[^\]]{1,20}\]/, ' ');                          // leading [서답형2 (단답형2)]
  t = t.replace(/^\s*(서술형|서답형|단답형)\s*\d+\s*[.)]?/, ' ');
  t = t.replace(/^\s*\d{1,2}\s*[.)]\s*/, ' ');                        // leading question number
  t = t.replace(/<\s*보\s*기\s*>|〈\s*보\s*기\s*〉|\[\s*보\s*기\s*\]/g, '보기');
  t = t.replace(/\\dfrac|\\tfrac/g, '\\frac').replace(/\\displaystyle/g, '').replace(/\\left|\\right/g, '');
  t = t.replace(/\\mathrm\{([^{}]*)\}|\\text\{([^{}]*)\}|\\textrm\{([^{}]*)\}/g, (m, a, b, c) => a ?? b ?? c);
  t = t.replace(/\\[,;:! ]|\\quad|\\qquad/g, '').replace(/\$|\\\(|\\\)|\\\[|\\\]/g, '');
  t = t.replace(/\\n/g, ' ').replace(/≤/g, '\\le').replace(/≥/g, '\\ge').replace(/≠/g, '\\neq').replace(/\\ne(?![a-z])/g, '\\neq').replace(/\\leq/g, '\\le').replace(/\\geq/g, '\\ge');
  t = t.replace(/\\frac|\//g, '');
  t = t.replace(/[{}\s.,·]/g, '');
  return t;
}
const diff = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; let x = a.length, y = b.length; while (x > i && y > i && a[x - 1] === b[y - 1]) { x--; y--; } return `[${a.slice(Math.max(0, i - 25), x + 8)}] => [${b.slice(Math.max(0, i - 25), y + 8)}]`; };
const t = {};
for (const r of j.rows) {
  if (r.status === 'TEXT_SAME') r.kind = 'figure';
  else if (r.status === 'TEXT_FORMAT' || r.status === 'TEXT_CONTENT') r.kind = norm(r.old) === norm(r.cur) ? 'format' : 'content';
  if (r.kind) t[r.kind] = (t[r.kind] || 0) + 1;
  if (mode === '--show' && r.kind === 'content') console.log(r.file.split('/').pop(), r.ord, diff(norm(r.old), norm(r.cur)).slice(0, 300));
}
j.kindTally = t;
fs.writeFileSync(p, JSON.stringify(j, null, 1));
console.error(JSON.stringify({ status: j.tally, kind: t }));
