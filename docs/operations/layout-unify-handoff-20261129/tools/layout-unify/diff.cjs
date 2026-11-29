// out/base 와 out/work 를 비교해 out/diff-summary.md, out/diff.json 을 만든다.
// usage: node diff.cjs            (환경변수 BASE_DIR / WORK_DIR 로 폴더를 바꿀 수 있다. 기본 out/base, out/work)
const fs = require('node:fs');
const path = require('node:path');
const OUT = path.join(__dirname, 'out');
const BASE_DIR = process.env.BASE_DIR || path.join(OUT, 'base');
const WORK_DIR = process.env.WORK_DIR || path.join(OUT, 'work');
const MIN_PX = 10.79;

function loadAll(dir) {
  const map = new Map();
  if (!fs.existsSync(dir)) return map;
  for (const sub of fs.readdirSync(dir)) {
    if (!/^[EM]-qpp\d+$/.test(sub)) continue;
    for (const f of fs.readdirSync(path.join(dir, sub))) {
      if (!f.endsWith('.json')) continue;
      const rec = JSON.parse(fs.readFileSync(path.join(dir, sub, f), 'utf8'));
      map.set(`${sub}/${rec.file}`, rec);
    }
  }
  return map;
}
const base = loadAll(BASE_DIR), work = loadAll(WORK_DIR);
const sum = r => {
  const d = r.derived || {};
  return {
    ready: !!r.ready, error: r.error || null, timeout: !!r.timeout, pages: r.pages || 0, hash: r.hash || null,
    inOrder: r.ready ? d.inOrder !== false : null,
    missing: d.missing || [], minPx: d.minEffPx ?? null,
    clipped: d.clippedNos || [], layoutOverflow: d.layoutOverflowNos || [], unfit: d.unfitNos || [],
    errorCount: r.report ? r.report.errorCount : null, warnCount: r.report ? r.report.warnCount : null,
  };
};
const rows = [];
for (const [key, b] of base) {
  const w = work.get(key);
  if (!w) continue;
  const bs = sum(b), ws = sum(w);
  const newer = (a, c) => c.filter(n => !a.includes(n));
  const worse = [];
  if (!ws.ready) worse.push(bs.ready ? `ready 아님(후): ${ws.error || '?'}` : `ready 아님(전후 모두): ${ws.error || '?'}`);
  if (ws.ready && bs.ready) {
    if (bs.inOrder && !ws.inOrder) worse.push('번호순 깨짐');
    const nm = newer(bs.missing, ws.missing); if (nm.length) worse.push(`빠진 문항 생김: ${nm.join(',')}`);
    const nc = newer(bs.clipped, ws.clipped); if (nc.length) worse.push(`잘림 새로: ${nc.join(',')}`);
    if ((ws.minPx ?? 99) < MIN_PX && !((bs.minPx ?? 99) < MIN_PX)) worse.push(`최소 글자 ${bs.minPx}→${ws.minPx}`);
    const nu = newer(bs.unfit, ws.unfit); if (nu.length) worse.push(`자리 표시 새로: ${nu.join(',')}`);
  }
  const [engineQpp, ...rest] = key.split('/');
  const [engine, qppS] = engineQpp.split('-qpp');
  rows.push({ key, engine, qpp: Number(qppS), file: rest.join('/'), before: bs, after: ws, sameHash: bs.hash && bs.hash === ws.hash, worse });
}
rows.sort((a, b) => a.engine.localeCompare(b.engine) || a.qpp - b.qpp || a.file.localeCompare(b.file));
const onlyBase = [...base.keys()].filter(k => !work.has(k)), onlyWork = [...work.keys()].filter(k => !base.has(k));

const fmtN = n => (n == null ? '-' : String(n));
const ba = (b, a) => (JSON.stringify(b) === JSON.stringify(a) ? `${b}` : `${b}→${a}`);
const L = [];
L.push('# 배치 전후 비교 (base → work)');
L.push(`- base: ${BASE_DIR} (${base.size}건) / work: ${WORK_DIR} (${work.size}건) / 짝이 맞은 실행: ${rows.length}건`);
if (onlyBase.length) L.push(`- base에만 있음 ${onlyBase.length}건, work에만 있음 ${onlyWork.length}건`);
L.push('');
const bad = rows.filter(r => r.worse.length);
L.push(`## 나빠진 것 (${bad.length}건)`);
if (!bad.length) L.push('- 없음');
for (const r of bad) L.push(`- ${r.engine} qpp${r.qpp} ${r.file}: ${r.worse.join(' / ')}`);
L.push('');

L.push('## qpp=4 해시 비교 (#print-area, canvas 제외 sha1 앞 12자)');
for (const engine of ['E', 'M']) {
  const rs = rows.filter(r => r.engine === engine && r.qpp === 4);
  const same = rs.filter(r => r.sameHash).length;
  L.push(`- ${engine}: 동일 ${same} / ${rs.length}`);
  for (const r of rs.filter(x => !x.sameHash)) L.push(`  - 다름: ${r.file} (쪽 ${ba(r.before.pages, r.after.pages)}, ready ${ba(r.before.ready, r.after.ready)}, 빠짐 ${ba(r.before.missing.length, r.after.missing.length)}, 최소글자 ${ba(fmtN(r.before.minPx), fmtN(r.after.minPx))})`);
}
L.push('');
L.push('## 실행별 전/후 (qpp=4 제외, 바뀐 행은 * 표시)');
L.push('| 엔진 | qpp | 시험지 | ready | 번호순 | 빠짐 | 최소글자 | 잘림 | 칸넘침 | 자리표시 | 쪽 |');
L.push('|---|---|---|---|---|---|---|---|---|---|---|');
const flat = [];
for (const r of rows.filter(x => x.qpp !== 4)) {
  const b = r.before, a = r.after;
  const cells = [ba(b.ready, a.ready), ba(b.inOrder, a.inOrder), ba(b.missing.length, a.missing.length), ba(fmtN(b.minPx), fmtN(a.minPx)), ba(b.clipped.length, a.clipped.length), ba(b.layoutOverflow.length, a.layoutOverflow.length), ba(b.unfit.length, a.unfit.length), ba(b.pages, a.pages)];
  const changed = cells.some(c => c.includes('→'));
  L.push(`| ${r.engine} | ${r.qpp} | ${r.file.replace(/\.js$/, '')}${changed ? ' *' : ''} | ${cells.join(' | ')} |`);
}
fs.writeFileSync(path.join(OUT, 'diff-summary.md'), L.join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'diff.json'), JSON.stringify({ baseDir: BASE_DIR, workDir: WORK_DIR, paired: rows.length, onlyBase, onlyWork, worse: bad.map(r => ({ engine: r.engine, qpp: r.qpp, file: r.file, worse: r.worse })), rows }, null, 1));
console.log(`짝 ${rows.length}건, 나빠진 것 ${bad.length}건 → ${path.join(OUT, 'diff-summary.md')}`);
