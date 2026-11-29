// 시험지 배치 측정: 대표 시험지 × qpp × 엔진(E=engine.html, M=mixed_engine.html), 문제 모드만.
// usage: node measure.cjs <base|work> [--resume] [--engine E|M] [--qpp 6] [--match 팔마] [--conc 3] [--limit N]
//  base: archive/ 바로 아래 *.js|*.css|*.html 과 apmath/wrong_print_engine.html 은 git show 748cc57c70:<경로> 로 응답(없으면 404). 나머지는 디스크.
//  work: 전부 디스크. 워크트리는 읽기만 한다. 출력은 이 폴더 아래 out/<라벨>/ .
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');

const WT = process.env.WT || 'D:/AP-worktrees/sol-unify-20261129';
const BASE_COMMIT = '748cc57c70';
const OUT = path.join(__dirname, 'out');
const PICKS = 'D:/AI_WS/tmp/engine-robust/picks.json';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf' };
const READY_TIMEOUT = 90000;

function parseArgs(argv) {
  const o = { label: argv[2], resume: false, engine: null, qpp: null, match: null, conc: 3, limit: null };
  for (let i = 3; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--resume') o.resume = true;
    else if (a === '--engine') o.engine = argv[++i];
    else if (a === '--qpp') o.qpp = Number(argv[++i]);
    else if (a === '--match') o.match = argv[++i];
    else if (a === '--conc') o.conc = Math.min(3, Number(argv[++i]) || 3);
    else if (a === '--exam') o.exam = argv[++i];
    else if (a === '--limit') o.limit = Number(argv[++i]);
  }
  return o;
}

// ---- 정적 서버 -------------------------------------------------------------------------------------------------------
const gitCache = new Map();
function gitBase(rel) {
  if (!gitCache.has(rel)) {
    let buf = null;
    try { buf = execFileSync('git', ['--no-optional-locks', '-C', WT, 'show', `${BASE_COMMIT}:${rel}`], { maxBuffer: 128 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { buf = null; }
    gitCache.set(rel, buf);
  }
  return gitCache.get(rel);
}
const isBaseSource = rel => /^archive\/[^/]+\.(js|css|html)$/.test(rel) || rel === 'apmath/wrong_print_engine.html';
function serve(label) {
  const server = http.createServer((req, res) => {
    try {
      const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\//, '');
      if (rel === '__seed.html') { res.writeHead(200, { 'content-type': MIME['.html'] }); return res.end('<!doctype html><title>s</title>'); }
      if (label === 'base' && isBaseSource(rel)) {
        const buf = gitBase(rel);
        if (!buf) { res.writeHead(404); return res.end('nf-in-base'); }
        res.writeHead(200, { 'content-type': MIME[path.extname(rel)], 'cache-control': 'no-store' });
        return res.end(buf);
      }
      const file = path.normalize(path.join(WT, rel));
      if (!file.startsWith(path.normalize(WT)) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('nf'); }
      res.writeHead(200, { 'content-type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
      fs.createReadStream(file).pipe(res);
    } catch (error) { res.writeHead(500); res.end(String(error)); }
  });
  return new Promise(r => server.listen(0, '127.0.0.1', () => r(server)));
}

// ---- 페이지 안에서 도는 측정 ---------------------------------------------------------------------------------------------
// (함수 하나를 문자열로 보내므로 바깥 변수를 쓰지 않는다)
function pageMeasure() {
  const area = document.getElementById('print-area');
  const out = { pages: 0, questions: [], html: '', report: null, pageNotes: [] };
  if (!area) return out;
  const pages = Array.from(area.querySelectorAll('.page'));
  out.pages = pages.length;
  const cs = el => getComputedStyle(el);
  const matScale = el => {
    const t = cs(el).transform;
    if (!t || t === 'none') return 1;
    try { const m = new DOMMatrixReadOnly(t); return Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1; } catch (e) { return 1; }
  };
  // 한 요소의 쪽 기준 배율: 쪽(.page) 아래 조상(자기 포함)의 CSS zoom 곱 × transform scale 곱.
  const scaleWithin = (el, page) => {
    let z = 1, t = 1;
    for (let n = el; n && n !== page; n = n.parentElement) {
      const zz = parseFloat(cs(n).zoom); if (zz && isFinite(zz)) z *= zz;
      t *= matScale(n);
    }
    return { zoom: z, transform: t, total: z * t };
  };
  const pageRatio = page => { const r = page.getBoundingClientRect(); return page.offsetWidth ? r.width / page.offsetWidth : 1; };
  const numOf = box => {
    const q = box.querySelector('.q-num');
    const m = q && /\d+/.exec(q.textContent || '');
    return m ? Number(m[0]) : null;
  };
  const inMjx = el => !!el.closest('mjx-container');
  const clipped = box => {
    const hits = [];
    const all = [box, ...box.querySelectorAll('*')];
    for (const el of all) {
      if (inMjx(el) || el instanceof SVGElement || el.tagName === 'IMG' || el.tagName === 'CANVAS') continue;
      const s = cs(el);
      if (s.display === 'inline' || s.display === 'none' || s.display === 'contents') continue;
      const ox = s.overflowX, oy = s.overflowY;
      const hide = v => v === 'hidden' || v === 'clip';
      const v = hide(oy) && el.scrollHeight > el.clientHeight + 3;
      const h = hide(ox) && el.scrollWidth > el.clientWidth + 3;
      if (v || h) hits.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 40), v: v ? el.scrollHeight - el.clientHeight : 0, h: h ? el.scrollWidth - el.clientWidth : 0 });
    }
    return hits;
  };
  pages.forEach((page, pi) => {
    const pr = pageRatio(page), pRect = page.getBoundingClientRect();
    const cols = Array.from(page.querySelectorAll('.grid-col')).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    // 한 상자가 속한 가장 가까운 grid-col, 없으면 -1(전폭/단 밖)
    const boxes = Array.from(page.querySelectorAll('.q-box'));
    const entries = boxes.map((box, di) => {
      const col = box.closest('.grid-col');
      const colIdx = col && page.contains(col) ? cols.indexOf(col) : -1;
      const r = box.getBoundingClientRect();
      return { box, di, colIdx, top: (r.top - pRect.top) / pr, left: (r.left - pRect.left) / pr };
    });
    // 읽는 순서: 단이 있으면 (단 번호 → 위에서 아래), 단 밖(-1) 상자는 문서 순서 위치를 지킨다(위에서 아래 기준으로 끼워 넣음).
    const hasCols = cols.length > 0;
    let ordered;
    if (!hasCols) ordered = entries.slice();
    else {
      // 전폭 상자(-1)는 자기 위·아래 단 상자를 가르는 구분자로 본다: top 기준 구간으로 나눠 구간 안에서 단 → 위아래 순.
      const wide = entries.filter(e => e.colIdx < 0).sort((a, b) => a.top - b.top);
      const normal = entries.filter(e => e.colIdx >= 0);
      const bands = [];
      let cursor = [];
      const sortedAll = [...normal, ...wide].sort((a, b) => a.top - b.top || a.left - b.left);
      // 구간 나누기: wide 하나가 구간 경계
      let cur = [];
      for (const e of sortedAll) {
        if (e.colIdx < 0) { if (cur.length) bands.push(cur); bands.push([e]); cur = []; } else cur.push(e);
      }
      if (cur.length) bands.push(cur);
      ordered = bands.flatMap(b => b.length === 1 && b[0].colIdx < 0 ? b : b.sort((a, b2) => a.colIdx - b2.colIdx || a.top - b2.top));
    }
    const perCol = new Map();
    ordered.forEach(e => {
      const box = e.box;
      const rect = box.getBoundingClientRect();
      const content = box.querySelector('.q-content') || box.querySelector('.ap-slot-content') || box;
      const fs = parseFloat(cs(content).fontSize) || 0;
      const sc = scaleWithin(content, page);
      // 교차 확인: 화면에서 잰 배율(요소 폭/offsetWidth)을 쪽 배율로 나눈 값
      let ratioCheck = null;
      if (content.offsetWidth > 20) ratioCheck = (content.getBoundingClientRect().width / content.offsetWidth) / pr;
      const slot = box.querySelector('.ap-slot-content');
      const k = perCol.get(e.colIdx) || 0; perCol.set(e.colIdx, k + 1);
      let figW = 0, figCount = 0;
      box.querySelectorAll('img, svg').forEach(f => {
        if (f.closest('mjx-container')) return;
        if (f instanceof SVGElement && f.ownerSVGElement) return; // 안쪽 svg 요소
        const fr = f.getBoundingClientRect();
        if (fr.width < 1 || fr.height < 1) return;
        figCount++;
        figW = Math.max(figW, fr.width / pr);
      });
      const unfitAttr = box.getAttribute('data-ap-unfit') || (box.querySelector('[data-ap-unfit]') && box.querySelector('[data-ap-unfit]').getAttribute('data-ap-unfit')) || null;
      const clips = clipped(box);
      out.questions.push({
        no: numOf(box), page: pi + 1, col: e.colIdx, idx: k,
        w: +(rect.width / pr).toFixed(1), h: +(rect.height / pr).toFixed(1),
        fontPx: +fs.toFixed(3), zoom: +sc.zoom.toFixed(4), tscale: +sc.transform.toFixed(4), effPx: +(fs * sc.total).toFixed(3),
        ratioCheck: ratioCheck == null ? null : +ratioCheck.toFixed(4),
        slotScaleAttr: slot ? slot.getAttribute('data-equal-slot-scale') : null, slotZoomStyle: slot ? slot.style.zoom || null : null,
        figW: +figW.toFixed(1), figCount,
        clipped: clips.length > 0, clipInfo: clips.slice(0, 3),
        layoutOverflow: box.getAttribute('data-layout-overflow') === '1' || !!box.querySelector('[data-layout-overflow="1"]'),
        textLen: (box.textContent || '').trim().length, blank: numOf(box) == null && !(box.textContent || '').trim() && !box.querySelector('img, svg'),
        unfit: unfitAttr, hasUnfitNote: !!box.querySelector('.ap-unfit'),
        cls: String(box.className || '').slice(0, 60),
      });
    });
    out.pageNotes.push({ page: pi + 1, cols: cols.length, boxes: boxes.length, pageOverflowAttr: page.getAttribute('data-ap-page-overflow') });
  });
  const clone = area.cloneNode(true);
  clone.querySelectorAll('canvas').forEach(c => c.remove());
  out.html = clone.outerHTML;
  const rep = window.apRenderReport;
  if (rep) out.report = { errorCount: rep.errorCount, warnCount: rep.warnCount, entries: (rep.entries || []).map(x => ({ code: x.code, questionNo: x.questionNo })) };
  return out;
}

// ---- 한 번 실행 -------------------------------------------------------------------------------------------------------
const bankCache = new Map();
function loadBank(exam) {
  if (!bankCache.has(exam)) {
    const ctx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(WT, 'archive', exam), 'utf8'), ctx);
    bankCache.set(exam, ctx.window.questionBank || []);
  }
  return bankCache.get(exam);
}

async function runOne(browser, baseUrl, job) {
  const { exam, engine, qpp } = job;
  const rec = { exam, file: exam.split('/').pop(), engine, qpp, mode: 'exam', ready: false, error: null, timeout: false, pages: 0, expectedCount: null };
  const t0 = Date.now();
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, serviceWorkers: 'block' });
  try {
    await context.route('**/*', route => (route.request().url().startsWith(baseUrl) ? route.fallback() : route.abort()));
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', e => consoleErrors.push(String(e.message).slice(0, 200)));
    await page.addInitScript(() => { window.print = () => {}; });
    const bank = loadBank(exam);
    rec.expectedCount = bank.length;
    if (engine === 'M') {
      const qs = bank.map((q, i) => ({ ...q, sourceArchiveFile: exam, sourceOrdinal: i + 1 }));
      await page.goto(baseUrl + '/__seed.html', { waitUntil: 'load', timeout: 60000 });
      await page.evaluate(({ qs, qpp }) => { localStorage.setItem('mixedQuestions_cmp', JSON.stringify(qs)); localStorage.setItem('mixedMeta_cmp', JSON.stringify({ title: 'cmp', qpp, count: qs.length })); }, { qs, qpp });
      await page.goto(`${baseUrl}/archive/mixed_engine.html?key=cmp&mode=exam&qpp=${qpp}&assetBase=off&prewarm=0&snapshotCache=0`, { waitUntil: 'commit', timeout: 60000 });
    } else {
      await page.goto(`${baseUrl}/archive/engine.html?data=${exam}&mode=exam&qpp=${qpp}&assetBase=off`, { waitUntil: 'commit', timeout: 60000 });
    }
    try {
      await page.waitForFunction(() => document.documentElement.dataset.apRenderReady === 'true' || document.documentElement.dataset.apRenderError, null, { timeout: READY_TIMEOUT, polling: 250 });
    } catch (e) { rec.timeout = true; }
    await page.waitForTimeout(500);
    const state = await page.evaluate(() => ({ ready: document.documentElement.dataset.apRenderReady || null, error: document.documentElement.dataset.apRenderError || null }));
    rec.ready = state.ready === 'true';
    rec.error = state.error || (rec.timeout ? `timeout ${READY_TIMEOUT / 1000}s` : null);
    if (consoleErrors.length) rec.pageErrors = consoleErrors.slice(0, 3);
    const m = await page.evaluate(pageMeasure);
    rec.pages = m.pages;
    rec.report = m.report;
    rec.pageNotes = m.pageNotes;
    rec.hash = crypto.createHash('sha1').update(m.html).digest('hex').slice(0, 12);
    rec.htmlLen = m.html.length;
    rec.questions = m.questions;
    // 파생
    const real = m.questions.filter(q => !q.blank);
    const seq = real.map(q => q.no);
    const nums = seq.filter(n => n != null);
    const present = new Set(nums);
    rec.derived = {
      count: real.length, blankSlots: m.questions.length - real.length,
      order: seq,
      inOrder: seq.every((n, i) => n != null && (i === 0 || n > seq[i - 1])),
      missing: Array.from({ length: rec.expectedCount }, (_, i) => i + 1).filter(n => !present.has(n)),
      extra: nums.filter(n => n > rec.expectedCount),
      duplicates: nums.filter((n, i) => nums.indexOf(n) !== i),
      noNumber: seq.filter(n => n == null).length,
      minEffPx: m.questions.length ? Math.min(...m.questions.map(q => q.effPx).filter(v => v > 0)) : null,
      clippedNos: m.questions.filter(q => q.clipped).map(q => q.no),
      layoutOverflowNos: m.questions.filter(q => q.layoutOverflow).map(q => q.no),
      unfitNos: m.questions.filter(q => q.unfit || q.hasUnfitNote).map(q => q.no),
      ratioMismatchNos: m.questions.filter(q => q.ratioCheck != null && Math.abs(q.ratioCheck - q.zoom * q.tscale) > 0.03).map(q => q.no),
    };
    if (!Number.isFinite(rec.derived.minEffPx)) rec.derived.minEffPx = null;
  } catch (e) {
    rec.error = rec.error || `harness: ${String(e.message).slice(0, 200)}`;
  } finally {
    rec.ms = Date.now() - t0;
    await context.close().catch(() => {});
  }
  return rec;
}

module.exports = { pageMeasure, serve, loadBank, WT };
if (require.main === module) (async () => {
  const opts = parseArgs(process.argv);
  if (!['base', 'work'].includes(opts.label)) { console.error('usage: node measure.cjs <base|work> [--resume] [--engine E|M] [--qpp n] [--match 문자열] [--conc 3] [--limit N] [--exam <archive 기준 data 경로>]'); process.exit(2); }
  const picks = opts.exam ? [{ f: opts.exam }] : JSON.parse(fs.readFileSync(PICKS, 'utf8'));
  const exams = [], missing = [];
  for (const p of picks) (fs.existsSync(path.join(WT, 'archive', p.f)) ? exams : missing).push(p.f);
  if (missing.length) console.log('워크트리에 없는 시험지(제외):', missing.join(', '));
  const jobs = [];
  for (const engine of ['E', 'M']) for (const qpp of [4, 2, 6, 8]) for (const exam of exams) jobs.push({ exam, engine, qpp });
  for (const exam of exams.slice(0, 5)) jobs.push({ exam, engine: 'M', qpp: 1 });
  let todo = jobs.filter(j => (!opts.engine || j.engine === opts.engine) && (!opts.qpp || j.qpp === opts.qpp) && (!opts.match || j.exam.includes(opts.match)));
  if (opts.limit) todo = todo.slice(0, opts.limit);
  const outFile = j => path.join(OUT, opts.label, `${j.engine}-qpp${j.qpp}`, j.exam.split('/').pop() + '.json');
  if (opts.resume) todo = todo.filter(j => !fs.existsSync(outFile(j)));
  console.log(`${opts.label}: ${todo.length}건 실행 (동시 ${opts.conc})`);
  const server = await serve(opts.label);
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] });
  const t0 = Date.now();
  let next = 0, done = 0;
  const worker = async () => {
    while (next < todo.length) {
      const j = todo[next++];
      const rec = await runOne(browser, baseUrl, j);
      rec.label = opts.label; rec.baseCommit = opts.label === 'base' ? BASE_COMMIT : null;
      const f = outFile(j);
      fs.mkdirSync(path.dirname(f), { recursive: true });
      fs.writeFileSync(f, JSON.stringify(rec));
      done++;
      const d = rec.derived || {};
      console.log(`[${done}/${todo.length}] ${j.engine} qpp${j.qpp} ${rec.file} ready=${rec.ready} pages=${rec.pages} order=${d.inOrder} miss=${(d.missing || []).length} minPx=${d.minEffPx} clip=${(d.clippedNos || []).length} unfit=${(d.unfitNos || []).length} ${rec.error ? 'ERR:' + rec.error : ''} ${(rec.ms / 1000).toFixed(1)}s`);
    }
  };
  await Promise.all(Array.from({ length: opts.conc }, worker));
  await browser.close(); server.close();
  console.log(`끝: ${((Date.now() - t0) / 60000).toFixed(1)}분`);
})().catch(e => { console.error(e); process.exit(1); });
