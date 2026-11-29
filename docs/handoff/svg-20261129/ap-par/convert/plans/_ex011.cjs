const fs = require('fs');
const batch = JSON.parse(fs.readFileSync('D:/AP-par/convert/batch-011.json', 'utf8'));
const cache = {};
const strRe = /"question":\s*"((?:[^"\\]|\\.)*)"/;
const solRe = /"solution":\s*"((?:[^"\\]|\\.)*)"/;
const chRe = /"choices":\s*\[([\s\S]*?)\]/;
function clean(s) {
  return s.replace(/\\"/g, '"').replace(/\\n/g, ' ').replace(/\\\\/g, '\\').replace(/\s+/g, ' ');
}
for (const it of batch) {
  const f = 'D:/AP-par/data-wt/' + it.file;
  const src = cache[f] || (cache[f] = fs.readFileSync(f, 'utf8'));
  const r = new RegExp('"id":\\s*' + it.id + ',', 'g');
  let m, found = null;
  while ((m = r.exec(src))) {
    const seg = src.slice(m.index, m.index + 6000);
    if (/"question"/.test(seg.slice(0, 3000))) { found = seg; break; }
  }
  console.log('=== ' + it.file.split('/').pop() + ' q' + it.id + ' ' + it.kind);
  if (!found) { console.log('NOT FOUND'); continue; }
  const q = (found.match(strRe) || [])[1] || '';
  const s = (found.match(solRe) || [])[1] || '';
  const c = (found.match(chRe) || [])[1] || '';
  console.log('Q: ' + clean(q).slice(0, 1200));
  console.log('C: ' + clean(c).slice(0, 300));
  console.log('S: ' + clean(s).slice(0, 1500));
}
