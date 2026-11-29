// 해설 모드 측정 비교.
//  node diff-sol.cjs            : out-sol/base 대 out-sol/work → out-sol/diff-summary.md, out-sol/diff.json ("나빠진 것" 목록 포함)
//  node diff-sol.cjs --em [라벨] : 한 라벨(기본 base) 안에서 E 대 M (qpp4) → out-sol/em-<라벨>.md, out-sol/em-<라벨>.json
//  node diff-sol.cjs --em base --pair E E-observed : 고른 두 폴더 비교 → out-sol/E-vs-E-observed-base.md
//  환경변수 BASE_DIR / WORK_DIR 로 폴더를 바꿀 수 있다.
const fs = require('node:fs');
const path = require('node:path');
const OUT = path.join(__dirname, 'out-sol');
const MIN_PX = 10.79; // 시험지 쪽과 같은 하한(fit-micro 10.8px)

function loadAll(dir) {
  const map = new Map();
  if (!fs.existsSync(dir)) return map;
  for (const sub of fs.readdirSync(dir)) {
    if (!/^[EM](-qpp\d+|-observed)?$/.test(sub)) continue;
    for (const f of fs.readdirSync(path.join(dir, sub))) {
      if (!f.endsWith('.json')) continue;
      const rec = JSON.parse(fs.readFileSync(path.join(dir, sub, f), 'utf8'));
      map.set(`${sub}/${rec.file}`, rec);
    }
  }
  return map;
}
const sum = r => {
  const d = r.derived || {};
  return {
    ready: !!r.ready, error: r.error || null, pages: r.pages || 0, hash: r.hash || null,
    inOrder: r.ready ? d.inOrder !== false : null, missing: d.missing || [], duplicates: d.duplicates || [],
    minPx: d.minExpEffPx ?? null, minAny: d.minAnyEffPx ?? null,
    clipped: d.clippedNos || [], outOfPage: d.outOfPageNos || [], outCount: d.outOfPageCount || 0,
    colOverflow: d.colOverflowCount || 0, unfit: d.unfitNos || [], shrunk: d.shrunkNos || [], split: d.splitNos || [],
    fullWidthPages: (d.fullWidthPages || []).length, boxes: d.boxCount || 0, warns: (r.warns || []).length,
    // 반폭 단인데 상자가 단 폭(쪽 안 상자 폭의 최빈값)보다 3px 넘게 넓은 문항: 1fr 단이 내용 때문에 넓어진 경우(옆 단이 좁아짐)
    wide: (() => {
      const half = (r.boxes || []).filter(b => !b.fullWidth).map(b => b.w);
      if (!half.length) return [];
      const freq = new Map(); half.forEach(w => freq.set(w, (freq.get(w) || 0) + 1));
      const mode = [...freq.entries()].sort((a, b) => b[1] - a[1])[0][0];
      return [...new Set((r.boxes || []).filter(b => !b.fullWidth && Math.abs(b.w - mode) > 3).map(b => b.no))];
    })(),
    errorCount: r.report ? r.report.errorCount : null,
  };
};
const fmt = v => (v == null ? '-' : Array.isArray(v) ? (v.length ? v.join(',') : '0') : String(v));
const ba = (b, a) => (JSON.stringify(b) === JSON.stringify(a) ? fmt(b) : `${fmt(b)}→${fmt(a)}`);
const newer = (a, c) => c.filter(n => !a.includes(n));

// 문항별 자리: 번호 → { 첫 조각 쪽·단·순서, 조각 수, 본문 실효 글자 }
function placement(r) {
  const m = new Map();
  for (const b of r.boxes || []) {
    if (b.no == null) continue;
    const e = m.get(b.no) || { page: b.page, col: b.col, idx: b.idx, pieces: 0, px: b.expEff, lastPage: b.page };
    e.pieces += 1; e.lastPage = b.page;
    if (b.expEff != null) e.px = e.px == null ? b.expEff : Math.min(e.px, b.expEff);
    m.set(b.no, e);
  }
  return m;
}

if (process.argv.includes('--em')) {
  const label = process.argv[process.argv.indexOf('--em') + 1] && !process.argv[process.argv.indexOf('--em') + 1].startsWith('-') ? process.argv[process.argv.indexOf('--em') + 1] : 'base';
  // --pair A B : 같은 라벨 안의 두 폴더를 비교(기본 E M). 예: --pair E E-observed (계획기 차이만 떼어 봄)
  const pi = process.argv.indexOf('--pair');
  const [SA, SB] = pi > 0 ? [process.argv[pi + 1], process.argv[pi + 2]] : ['E', 'M'];
  const tag = pi > 0 ? `${SA}-vs-${SB}` : 'em';
  const all = loadAll(path.join(OUT, label));
  const files = [...new Set([...all.keys()].filter(k => k.startsWith(SA + '/')).map(k => k.split('/').slice(1).join('/')))].sort();
  const rows = [];
  for (const f of files) {
    const e = all.get(`${SA}/${f}`), m = all.get(`${SB}/${f}`);
    if (!e || !m) continue;
    const pe = placement(e), pm = placement(m);
    const nos = [...new Set([...pe.keys(), ...pm.keys()])].sort((a, b) => a - b);
    let samePos = 0, diffPos = [], pieceDiff = [], pxDiff = [];
    for (const n of nos) {
      const a = pe.get(n), b = pm.get(n);
      if (!a || !b) { diffPos.push(`${n}(한쪽 없음)`); continue; }
      if (a.page === b.page && a.col === b.col && a.idx === b.idx) samePos++; else diffPos.push(`${n}:${a.page}-${a.col}-${a.idx}/${b.page}-${b.col}-${b.idx}`);
      if (a.pieces !== b.pieces) pieceDiff.push(`${n}:${a.pieces}/${b.pieces}`);
      if (a.px != null && b.px != null && Math.abs(a.px - b.px) > 0.05) pxDiff.push(`${n}:${a.px}/${b.px}`);
    }
    // 같은 번호 첫 조각의 높이 차(E-M, px): 측정 기준이 같은지 보는 참고 값
    const hE = new Map((e.boxes || []).filter(b => !b.cont).map(b => [b.no, b.h])), hM = new Map((m.boxes || []).filter(b => !b.cont).map(b => [b.no, b.h]));
    const hd = [...hE.keys()].filter(n => hM.has(n)).map(n => hE.get(n) - hM.get(n));
    const se = sum(e), sm = sum(m);
    rows.push({ file: f, E: se, M: sm, total: nos.length, samePos, diffPos, pieceDiff, pxDiff,
      boxHeightDiff: hd.length ? { mean: +(hd.reduce((s, v) => s + v, 0) / hd.length).toFixed(1), max: +Math.max(...hd.map(Math.abs)).toFixed(1) } : null });
  }
  const L = [];
  L.push(`# 해설 모드 ${SA} 대 ${SB} (${label}, qpp4) — 표의 E 칸=${SA}, M 칸=${SB}`);
  L.push(`- 짝: ${rows.length}개 시험지. 자리 = 문항 첫 조각의 (쪽-단-단 안 순서). 단 -1 = 전폭/단 밖.`);
  const samePages = rows.filter(r => r.E.pages === r.M.pages).length;
  const allSame = rows.filter(r => r.samePos === r.total && !r.pieceDiff.length).length;
  L.push(`- 쪽 수 같음 ${samePages}/${rows.length}, 모든 문항 자리·조각 수 같음 ${allSame}/${rows.length}`);
  L.push(`- 문항 자리 같음 합계 ${rows.reduce((s, r) => s + r.samePos, 0)}/${rows.reduce((s, r) => s + r.total, 0)}`);
  L.push('');
  L.push('| 시험지 | 쪽 E/M | 상자 E/M | 자리 같음 | 조각 수 다름 | 글자 다름 | 첫 상자 높이 차 평균/최대(px) | 잘림 E/M | 쪽밖 E/M | 최소글자 E/M | 전폭쪽 E/M | 단폭 어긋남 E/M | 자리표시 E/M | ready E/M |');
  L.push('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const r of rows) {
    L.push(`| ${r.file.replace(/\.js$/, '')} | ${r.E.pages}/${r.M.pages} | ${r.E.boxes}/${r.M.boxes} | ${r.samePos}/${r.total} | ${r.pieceDiff.join(' ') || '-'} | ${r.pxDiff.join(' ') || '-'} | ${r.boxHeightDiff ? r.boxHeightDiff.mean + '/' + r.boxHeightDiff.max : '-'} | ${fmt(r.E.clipped)}/${fmt(r.M.clipped)} | ${r.E.outCount}/${r.M.outCount} | ${fmt(r.E.minPx)}/${fmt(r.M.minPx)} | ${r.E.fullWidthPages}/${r.M.fullWidthPages} | ${fmt(r.E.wide)}/${fmt(r.M.wide)} | ${fmt(r.E.unfit)}/${fmt(r.M.unfit)} | ${r.E.ready}/${r.M.ready} |`);
  }
  L.push('');
  L.push('## 자리가 다른 문항 (번호:E쪽-단-순서/M쪽-단-순서, 앞 12개)');
  for (const r of rows.filter(x => x.diffPos.length)) L.push(`- ${r.file}: ${r.diffPos.slice(0, 12).join(' ')}${r.diffPos.length > 12 ? ` …(+${r.diffPos.length - 12})` : ''}`);
  fs.writeFileSync(path.join(OUT, `${tag}-${label}.md`), L.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, `${tag}-${label}.json`), JSON.stringify(rows, null, 1));
  console.log(`${SA}/${SB} 짝 ${rows.length}건 → ${path.join(OUT, `${tag}-${label}.md`)}`);
  process.exit(0);
}

const BASE_DIR = process.env.BASE_DIR || path.join(OUT, 'base');
const WORK_DIR = process.env.WORK_DIR || path.join(OUT, 'work');
const base = loadAll(BASE_DIR), work = loadAll(WORK_DIR);
const rows = [];
for (const [key, b] of base) {
  const w = work.get(key);
  if (!w) continue;
  const bs = sum(b), ws = sum(w);
  const worse = [];
  if (!ws.ready) worse.push(bs.ready ? `ready 아님(후): ${ws.error || '?'}` : `ready 아님(전후 모두): ${ws.error || '?'}`);
  if (ws.ready) {
    if (bs.inOrder !== false && ws.inOrder === false) worse.push('번호순 깨짐');
    const nm = newer(bs.missing, ws.missing); if (nm.length) worse.push(`빠진 문항 생김: ${nm.join(',')}`);
    const nd = newer(bs.duplicates, ws.duplicates); if (nd.length) worse.push(`중복 문항 생김: ${nd.join(',')}`);
    const nc = newer(bs.clipped, ws.clipped); if (nc.length) worse.push(`잘림 새로: ${nc.join(',')}`);
    if ((ws.minPx ?? 99) < MIN_PX && !((bs.minPx ?? 99) < MIN_PX)) worse.push(`최소 글자 새로 내려감 ${bs.minPx}→${ws.minPx}`);
    else if (ws.minPx != null && bs.minPx != null && ws.minPx < bs.minPx - 0.05) worse.push(`최소 글자 줄어듦 ${bs.minPx}→${ws.minPx}`);
    const no = newer(bs.outOfPage, ws.outOfPage); if (no.length || ws.outCount > bs.outCount) worse.push(`쪽 밖 상자 ${bs.outCount}→${ws.outCount}${no.length ? ` (새 번호 ${no.join(',')})` : ''}`);
    const nu = newer(bs.unfit, ws.unfit); if (nu.length) worse.push(`자리 표시 새로: ${nu.join(',')}`);
    if (ws.colOverflow > bs.colOverflow) worse.push(`단 넘침 ${bs.colOverflow}→${ws.colOverflow}`);
    const nw = newer(bs.wide, ws.wide); if (nw.length) worse.push(`단 폭 어긋남 새로: ${nw.join(',')}`);
  }
  const [sub, ...rest] = key.split('/');
  rows.push({ key, sub, file: rest.join('/'), before: bs, after: ws, sameHash: !!bs.hash && bs.hash === ws.hash, worse });
}
rows.sort((a, b) => a.sub.localeCompare(b.sub) || a.file.localeCompare(b.file));
const onlyBase = [...base.keys()].filter(k => !work.has(k)), onlyWork = [...work.keys()].filter(k => !base.has(k));
const L = [];
L.push('# 해설 배치 전후 비교 (base → work)');
L.push(`- base: ${BASE_DIR} (${base.size}건) / work: ${WORK_DIR} (${work.size}건) / 짝: ${rows.length}건`);
if (onlyBase.length || onlyWork.length) L.push(`- base에만 ${onlyBase.length}건, work에만 ${onlyWork.length}건`);
L.push('');
const bad = rows.filter(r => r.worse.length);
L.push(`## 나빠진 것 (${bad.length}건)`);
if (!bad.length) L.push('- 없음');
for (const r of bad) L.push(`- ${r.sub} ${r.file}: ${r.worse.join(' / ')}`);
L.push('');
L.push('## 해시 동일 (#print-area, canvas 제외 sha1 앞 12자)');
for (const sub of [...new Set(rows.map(r => r.sub))]) {
  const rs = rows.filter(r => r.sub === sub);
  L.push(`- ${sub}: 동일 ${rs.filter(r => r.sameHash).length} / ${rs.length}`);
}
L.push('');
L.push('## 실행별 전/후 (바뀐 행은 * 표시)');
L.push('| 엔진 | 시험지 | ready | 번호순 | 빠짐 | 최소글자 | 잘림 | 쪽밖 | 단넘침 | 자리표시 | 줄임 | 쪼갬 | 쪽 |');
L.push('|---|---|---|---|---|---|---|---|---|---|---|---|---|');
for (const r of rows) {
  const b = r.before, a = r.after;
  const cells = [ba(b.ready, a.ready), ba(b.inOrder, a.inOrder), ba(b.missing.length, a.missing.length), ba(b.minPx, a.minPx), ba(b.clipped.length, a.clipped.length), ba(b.outCount, a.outCount), ba(b.colOverflow, a.colOverflow), ba(b.unfit.length, a.unfit.length), ba(b.shrunk.length, a.shrunk.length), ba(b.split.length, a.split.length), ba(b.pages, a.pages)];
  const changed = !r.sameHash || cells.some(c => c.includes('→'));
  L.push(`| ${r.sub} | ${r.file.replace(/\.js$/, '')}${changed ? ' *' : ''} | ${cells.join(' | ')} |`);
}
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'diff-summary.md'), L.join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'diff.json'), JSON.stringify({ baseDir: BASE_DIR, workDir: WORK_DIR, paired: rows.length, onlyBase, onlyWork, worse: bad.map(r => ({ sub: r.sub, file: r.file, worse: r.worse })), rows }, null, 1));
console.log(`짝 ${rows.length}건, 나빠진 것 ${bad.length}건 → ${path.join(OUT, 'diff-summary.md')}`);
