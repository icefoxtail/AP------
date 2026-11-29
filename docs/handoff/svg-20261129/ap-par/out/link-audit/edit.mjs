import fs from 'node:fs';
import vm from 'node:vm';
const R = 'D:/AP-par/link-audit-wt/';
const t = JSON.parse(fs.readFileSync('D:/AP-par/out/link-audit/targets.json'));
const by = {};
for (const x of t) (by[x.js] ??= []).push(x);
const log = [];
for (const [js, list] of Object.entries(by)) {
  let txt = fs.readFileSync(R + js, 'utf8');
  const eol = txt.includes('\r\n') ? '\r\n' : '\n';
  for (const x of list) {
    const pre = x.kind === 'solution' ? 'solutionImage' : 'image';
    const val = x.asset.replace(/^archive\//, '');
    const alt = JSON.stringify(x.alt || x.cap).slice(1, -1);
    const key = '    "id": ' + x.q + ',';
    const lines = txt.split(eol);
    let li = lines.findIndex(l => l === key);
    if (li < 0) { log.push('NOID ' + js + ' ' + x.q); continue; }
    let end = -1;
    for (let i = li; i < lines.length; i++) { if (lines[i] === '  }' || lines[i] === '  },') { end = i; break; } }
    if (end < 0) { log.push('NOEND ' + js + ' ' + x.q); continue; }
    const obj = lines.slice(li, end).join(eol);
    if (obj.includes('"' + pre + '":')) { log.push('HASKEY ' + js + ' ' + x.q); continue; }
    const add = ['"' + pre + '": "' + val + '"', '"' + pre + 'Alt": "' + alt + '"', '"' + pre + 'Caption": "' + alt + '"', '"' + pre + 'Size": "full"'].map(s => '    ' + s);
    lines[end - 1] = lines[end - 1].replace(/,?$/, ',');
    lines.splice(end, 0, ...add.map((s, i) => i < add.length - 1 ? s + ',' : s));
    txt = lines.join(eol);
    log.push('OK ' + js + ' ' + x.q);
  }
  fs.writeFileSync(R + js, txt);
  const c = { window: {} };
  vm.createContext(c);
  vm.runInContext(txt, c);
  if (!Array.isArray(c.window.questionBank)) log.push('PARSEFAIL ' + js);
}
fs.writeFileSync('D:/AP-par/out/link-audit/edit.log', log.join('\n'));
const k = {};
for (const l of log) { const w = l.split(' ')[0]; k[w] = (k[w] || 0) + 1; }
console.log(k);
