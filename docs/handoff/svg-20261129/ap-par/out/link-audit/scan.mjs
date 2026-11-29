// origin/main의 시험지 JS 전부에서 그림 연결을 뽑는다(읽기 전용, git cat-file --batch).
// 출력: D:/AP-par/out/link-audit/img-inventory.json
import {execFileSync, spawn} from 'node:child_process';
import fs from 'node:fs';
import vm from 'node:vm';
const REPO = 'C:/Users/USER/Desktop/AP------';
const REF = process.argv[2] || 'origin/main';
const ls = execFileSync('git', ['-C', REPO, 'ls-tree', '-r', '--name-only', REF, 'archive/exams', 'archive/assets'], {maxBuffer: 1 << 30, encoding: 'utf8'}).split('\n').filter(Boolean);
const jsFiles = ls.filter(f => f.startsWith('archive/exams/') && f.endsWith('.js') && !f.includes('_plans/'));
const assets = new Set(ls.filter(f => f.startsWith('archive/assets/')));
function catBatch(paths) {
  return new Promise((res, rej) => {
    const p = spawn('git', ['-C', REPO, 'cat-file', '--batch'], {stdio: ['pipe', 'pipe', 'inherit']});
    const chunks = []; p.stdout.on('data', d => chunks.push(d)); p.on('error', rej);
    p.on('close', () => {
      const buf = Buffer.concat(chunks); const out = []; let i = 0;
      for (const _ of paths) { const nl = buf.indexOf(10, i); const hdr = buf.slice(i, nl).toString(); const m = hdr.match(/ (\d+)$/); if (!m) { out.push(null); i = nl + 1; continue; } const n = +m[1]; out.push(buf.slice(nl + 1, nl + 1 + n).toString('utf8')); i = nl + 1 + n + 1; }
      res(out);
    });
    for (const f of paths) p.stdin.write(`${REF}:${f}\n`); p.stdin.end();
  });
}
const texts = await catBatch(jsFiles);
const rows = [];
jsFiles.forEach((f, k) => {
  const t = texts[k]; if (!t) return;
  let bank;
  try { const c = {window: {}}; vm.createContext(c); vm.runInContext(t, c, {timeout: 5000}); bank = c.window.questionBank || c.window.QUESTION_BANK || c.questionBank; } catch { bank = null; }
  if (!Array.isArray(bank)) { rows.push({file: f, parseError: true}); return; }
  const dir = 'archive/' ;
  for (const q of bank) {
    const imgs = [];
    for (const key of ['image', 'solutionImage']) if (typeof q[key] === 'string' && q[key]) imgs.push({field: key, path: q[key]});
    for (const key of ['content', 'solution']) if (typeof q[key] === 'string') for (const m of q[key].matchAll(/<img[^>]*src=["']([^"']+)["']/g)) imgs.push({field: key + ':img', path: m[1]});
    for (const im of imgs) {
      const clean = im.path.split('?')[0];
      const repoPath = clean.startsWith('assets/') ? 'archive/' + clean : clean.replace(/^\.\.\//, 'archive/');
      rows.push({file: f, id: q.id, field: im.field, path: clean, exists: assets.has(repoPath)});
    }
  }
});
fs.writeFileSync('D:/AP-par/out/link-audit/img-inventory.json', JSON.stringify({ref: REF, assets: [...assets], rows}, null, 0));
const svg = rows.filter(r => r.path && r.path.endsWith('.svg'));
console.log('js', jsFiles.length, 'rows', rows.length, 'svgRefs', svg.length, 'missing', rows.filter(r => r.path && !r.exists).length, 'parseErr', rows.filter(r => r.parseError).length);
