// 해설 모드(mode=sol) 배치 측정: 대표 시험지 × 엔진(E=engine.html, M=mixed_engine.html).
// usage: node measure-sol.cjs <base|work> [--resume] [--engine E|M] [--qpp 4] [--match 팔마] [--conc 2] [--limit N] [--exam <data 경로>] [--variant observed]
//  서버·base/work 응답 방식은 measure.cjs 의 serve()를 그대로 쓴다(base: archive/ 바로 아래 js·css·html 과 apmath/wrong_print_engine.html 은 git show 748cc57c70).
//  기본 작업: E qpp4, M qpp4 (30개씩) + M qpp1 앞 5개(M 은 qpp=1 일 때만 한 단 배치로 바뀐다. qpp 2·4·6·8 은 해설 배치에 영향 없음: solution-render-executor.js:210).
//  출력: out-sol/<라벨>/<E|M>[-qpp1]/<시험지>.json . 워크트리는 읽기만 한다.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const { serve, loadBank, WT } = require('./measure.cjs');

const BASE_COMMIT = '748cc57c70';
const OUT = path.join(__dirname, 'out-sol');
const PICKS = 'D:/AI_WS/tmp/engine-robust/picks.json';
const READY_TIMEOUT = 150000;

function parseArgs(argv) {
  const o = { label: argv[2], resume: false, engine: null, qpp: null, match: null, conc: 2, limit: null, exam: null, variant: null };
  for (let i = 3; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--resume') o.resume = true;
    else if (a === '--engine') o.engine = argv[++i];
    else if (a === '--qpp') o.qpp = Number(argv[++i]);
    else if (a === '--match') o.match = argv[++i];
    else if (a === '--conc') o.conc = Math.max(1, Math.min(2, Number(argv[++i]) || 2)); // 같은 PC의 다른 측정과 나눠 쓴다: 동시 컨텍스트 2개까지
    else if (a === '--exam') o.exam = argv[++i];
    else if (a === '--limit') o.limit = Number(argv[++i]);
    else if (a === '--variant') o.variant = argv[++i]; // observed: E 를 layoutPlanner=observed 로 연다(계획기 차이만 떼어 보는 비교용, 출력 E-observed/)
  }
  return o;
}

// ---- 페이지 안에서 도는 측정 (문자열로 보내므로 바깥 변수를 쓰지 않는다) ------------------------------------------------
function pageMeasureSol() {
  const area = document.getElementById('print-area');
  const out = { pages: 0, boxes: [], pageNotes: [], html: '', report: null, dataset: {} };
  if (!area) return out;
  const cs = el => getComputedStyle(el);
  const matScale = el => {
    const t = cs(el).transform;
    if (!t || t === 'none') return 1;
    try { const m = new DOMMatrixReadOnly(t); return Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1; } catch (e) { return 1; }
  };
  const scaleWithin = (el, page) => {
    let z = 1, t = 1;
    for (let n = el; n && n !== page; n = n.parentElement) {
      const zz = parseFloat(cs(n).zoom); if (zz && isFinite(zz)) z *= zz;
      t *= matScale(n);
    }
    return { zoom: z, transform: t, total: z * t };
  };
  const pageRatio = page => { const r = page.getBoundingClientRect(); return page.offsetWidth ? r.width / page.offsetWidth : 1; };
  const inMjx = el => !!el.closest('mjx-container');
  const clipped = box => {
    const hits = [];
    for (const el of [box, ...box.querySelectorAll('*')]) {
      if (inMjx(el) || el instanceof SVGElement || el.tagName === 'IMG' || el.tagName === 'CANVAS') continue;
      const s = cs(el);
      if (s.display === 'inline' || s.display === 'none' || s.display === 'contents') continue;
      const hide = v => v === 'hidden' || v === 'clip';
      const v = hide(s.overflowY) && el.scrollHeight > el.clientHeight + 3;
      const h = hide(s.overflowX) && el.scrollWidth > el.clientWidth + 3;
      if (v || h) hits.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 40), v: v ? el.scrollHeight - el.clientHeight : 0, h: h ? el.scrollWidth - el.clientWidth : 0 });
    }
    return hits;
  };
  // 번호: 첫 상자는 .q-num, 이어짐 상자는 .q-num 이 없으므로 data-source-ref 로 첫 상자 번호를 따라간다.
  const allBoxes = Array.from(area.querySelectorAll('.q-box.sol-box')).filter(b => !b.parentElement?.closest('.q-box'));
  const numByRef = new Map();
  allBoxes.forEach(b => {
    const q = b.querySelector(':scope > .q-num, .q-num');
    const m = q && /\d+/.exec(q.textContent || '');
    if (m && b.dataset.sourceRef && !numByRef.has(b.dataset.sourceRef)) numByRef.set(b.dataset.sourceRef, Number(m[0]));
  });
  const pages = Array.from(area.querySelectorAll('.page'));
  out.pages = pages.length;
  const seenRef = new Map();
  pages.forEach((page, pi) => {
    const pr = pageRatio(page);
    const body = page.querySelector('.page-body') || page;
    const bRect = body.getBoundingClientRect(), pRect = page.getBoundingClientRect();
    const cols = Array.from(page.querySelectorAll('.grid-col')).filter(c => !c.closest('.q-box')).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    const fullPage = !!page.querySelector('.sol-fullwidth-grid, .sol-fullwidth-column') || (cols.length === 1);
    const colNotes = cols.map((c, ci) => ({ ci, cls: String(c.className || '').slice(0, 60), scrollOver: Math.max(0, c.scrollHeight - c.clientHeight), overflowY: cs(c).overflowY, boxes: c.querySelectorAll(':scope > .q-box.sol-box').length }));
    const boxes = Array.from(page.querySelectorAll('.q-box.sol-box')).filter(b => !b.parentElement?.closest('.q-box'));
    const entries = boxes.map(box => {
      const col = box.closest('.grid-col');
      const colIdx = col && page.contains(col) ? cols.indexOf(col) : -1;
      const r = box.getBoundingClientRect();
      return { box, colIdx, top: (r.top - pRect.top) / pr };
    });
    entries.sort((a, b) => a.colIdx - b.colIdx || a.top - b.top); // 쪽 → 왼쪽 단 → 오른쪽 단, 위→아래
    const perCol = new Map();
    entries.forEach(e => {
      const box = e.box;
      const rect = box.getBoundingClientRect();
      const ref = box.dataset.sourceRef || '';
      const occ = (seenRef.get(ref) || 0) + 1; seenRef.set(ref, occ);
      const hasNum = !!box.querySelector('.q-num');
      const no = numByRef.has(ref) ? numByRef.get(ref) : null;
      const k = perCol.get(e.colIdx) || 0; perCol.set(e.colIdx, k + 1);
      // 실효 글자: 해설 본문(.sol-exp) 기준. 문제 다시보기·[정답] 은 따로 최솟값만.
      const fontOf = el => {
        if (!el || !(el.textContent || '').trim()) return null;
        const fs = parseFloat(cs(el).fontSize) || 0;
        const sc = scaleWithin(el, page);
        let ratioCheck = null;
        if (el.offsetWidth > 20) ratioCheck = (el.getBoundingClientRect().width / el.offsetWidth) / pr;
        return { px: +fs.toFixed(3), zoom: +sc.zoom.toFixed(4), tscale: +sc.transform.toFixed(4), eff: +(fs * sc.total).toFixed(3), ratioCheck: ratioCheck == null ? null : +ratioCheck.toFixed(4) };
      };
      const exp = fontOf(box.querySelector('.sol-exp'));
      const rem = fontOf(box.querySelector('[data-semantic-content="1"]'));
      const ans = fontOf(box.querySelector('.sol-ans'));
      let figW = 0, figCount = 0;
      box.querySelectorAll('img, svg').forEach(f => {
        if (f.closest('mjx-container')) return;
        if (f instanceof SVGElement && f.ownerSVGElement) return;
        const fr = f.getBoundingClientRect();
        if (fr.width < 1 || fr.height < 1) return;
        figCount++; figW = Math.max(figW, fr.width / pr);
      });
      const clips = clipped(box);
      const colEl = box.closest('.grid-col');
      const unfit = box.getAttribute('data-ap-unfit') || null;
      out.boxes.push({
        no, ref: ref.slice(0, 80), page: pi + 1, col: e.colIdx, idx: k,
        cont: !hasNum, occ, contLabel: !!box.querySelector('.sol-cont-label'),
        w: +(rect.width / pr).toFixed(1), h: +(rect.height / pr).toFixed(1), top: +e.top.toFixed(1),
        expPx: exp ? exp.px : null, expEff: exp ? exp.eff : null, expZoom: exp ? exp.zoom : null, expRatioCheck: exp ? exp.ratioCheck : null,
        remEff: rem ? rem.eff : null, ansEff: ans ? ans.eff : null,
        figW: +figW.toFixed(1), figCount,
        clipped: clips.length > 0, clipInfo: clips.slice(0, 3),
        fullWidth: !!(colEl && colEl.classList.contains('sol-fullwidth-column')) || box.dataset.solutionFullWidth === 'true' || fullPage,
        solFit: box.dataset.solFit || null, solShrink: box.dataset.solShrink || null, fitNarrow: box.classList.contains('sol-fit-narrow'),
        mjxClip: box.hasAttribute('data-ap-mjx-clip'), inlineFont: box.style.fontSize || null,
        rebalance: box.dataset.solutionTrailingRebalance || null, imageTail: !!box.querySelector('[data-solution-image-tail="1"]'),
        chunks: box.querySelectorAll('.sol-chunk').length,
        unfit, hasUnfitNote: !!box.querySelector('.ap-unfit'),
        outOfPage: rect.bottom > bRect.bottom + 3 || rect.right > pRect.right + 1 || rect.left < pRect.left - 1,
        overBottomPx: +Math.max(0, (rect.bottom - bRect.bottom) / pr).toFixed(1),
        textLen: (box.textContent || '').trim().length,
      });
    });
    out.pageNotes.push({ page: pi + 1, cols: cols.length, fullPage, boxes: boxes.length, colNotes, pageOverflowAttr: page.getAttribute('data-ap-page-overflow'), bodyH: +(bRect.height / pr).toFixed(1) });
  });
  const clone = area.cloneNode(true);
  clone.querySelectorAll('canvas').forEach(c => c.remove());
  out.html = clone.outerHTML;
  const rep = window.apRenderReport;
  if (rep) out.report = { errorCount: rep.errorCount, warnCount: rep.warnCount, entries: (rep.entries || []).map(x => ({ code: x.code, questionNo: x.questionNo })) };
  for (const [k, v] of Object.entries(document.documentElement.dataset)) if (/^ap(Layout|RenderAuthority|Solution)/.test(k)) out.dataset[k] = String(v).slice(0, 400);
  return out;
}

// ---- 한 번 실행 -------------------------------------------------------------------------------------------------------
async function runOne(browser, baseUrl, job) {
  const { exam, engine, qpp, variant } = job;
  const rec = { exam, file: exam.split('/').pop(), engine, qpp, mode: 'sol', ready: false, error: null, timeout: false, pages: 0, expectedCount: null };
  const t0 = Date.now();
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, serviceWorkers: 'block' });
  try {
    await context.route('**/*', route => (route.request().url().startsWith(baseUrl) ? route.fallback() : route.abort()));
    const page = await context.newPage();
    const pageErrors = [], warns = [];
    page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 200)));
    page.on('console', m => { if ((m.type() === 'warning' || m.type() === 'error') && /archive-solution|archive-layout|LAYOUT_|PAGE_OVERFLOW|MEASURED_SOLUTION|SOLUTION_/.test(m.text())) warns.push(m.text().slice(0, 240)); });
    await page.addInitScript(() => { window.print = () => {}; });
    const bank = loadBank(exam);
    rec.expectedCount = bank.length;
    if (engine === 'M') {
      const qs = bank.map((q, i) => ({ ...q, sourceArchiveFile: exam, sourceOrdinal: i + 1 }));
      await page.goto(baseUrl + '/__seed.html', { waitUntil: 'load', timeout: 60000 });
      await page.evaluate(({ qs, qpp }) => { localStorage.setItem('mixedQuestions_cmp', JSON.stringify(qs)); localStorage.setItem('mixedMeta_cmp', JSON.stringify({ title: 'cmp', qpp, count: qs.length })); }, { qs, qpp });
      await page.goto(`${baseUrl}/archive/mixed_engine.html?key=cmp&mode=sol&qpp=${qpp}&assetBase=off&prewarm=0&snapshotCache=0`, { waitUntil: 'commit', timeout: 60000 });
    } else {
      await page.goto(`${baseUrl}/archive/engine.html?data=${exam}&mode=sol&qpp=${qpp}&assetBase=off${variant === 'observed' ? '&layoutPlanner=observed' : ''}`, { waitUntil: 'commit', timeout: 60000 });
    }
    try {
      await page.waitForFunction(() => document.documentElement.dataset.apRenderReady === 'true' || document.documentElement.dataset.apRenderError, null, { timeout: READY_TIMEOUT, polling: 250 });
    } catch (e) { rec.timeout = true; }
    await page.waitForTimeout(500);
    const state = await page.evaluate(() => ({ ready: document.documentElement.dataset.apRenderReady || null, error: document.documentElement.dataset.apRenderError || null, mode: new URLSearchParams(location.search).get('mode') }));
    rec.ready = state.ready === 'true';
    rec.error = state.error || (rec.timeout ? `timeout ${READY_TIMEOUT / 1000}s` : null);
    const m = await page.evaluate(pageMeasureSol);
    if (pageErrors.length) rec.pageErrors = pageErrors.slice(0, 3);
    if (warns.length) rec.warns = warns.slice(0, 12);
    rec.pages = m.pages;
    rec.report = m.report;
    rec.dataset = m.dataset;
    rec.pageNotes = m.pageNotes;
    rec.hash = crypto.createHash('sha1').update(m.html).digest('hex').slice(0, 12);
    rec.htmlLen = m.html.length;
    rec.boxes = m.boxes;
    // ---- 파생 ----
    const b = m.boxes;
    const prim = b.filter(x => !x.cont);
    const seq = b.map(x => x.no);
    // 번호순: 첫 상자 번호는 바로 앞 상자보다 커야 하고, 이어짐 조각은 바로 앞 상자와 같은 번호여야 한다.
    const orderBreaks = [];
    b.forEach((x, i) => {
      if (x.no == null) { orderBreaks.push({ i, why: 'no-number' }); return; }
      if (i === 0) { if (x.cont) orderBreaks.push({ i, why: 'starts-with-continuation' }); return; }
      const prev = b[i - 1].no;
      if (x.cont ? x.no !== prev : !(prev == null || x.no > prev)) orderBreaks.push({ i, no: x.no, prev, cont: x.cont });
    });
    const primNos = prim.map(x => x.no).filter(n => n != null);
    const present = new Set(primNos);
    const splitMap = {};
    b.forEach(x => { if (x.no != null) splitMap[x.no] = (splitMap[x.no] || 0) + 1; });
    const effs = b.map(x => x.expEff).filter(v => v > 0);
    const allEffs = b.flatMap(x => [x.expEff, x.remEff, x.ansEff]).filter(v => v > 0);
    rec.derived = {
      boxCount: b.length, primaryCount: prim.length, continuationCount: b.length - prim.length,
      order: seq, inOrder: orderBreaks.length === 0, orderBreaks: orderBreaks.slice(0, 5),
      missing: Array.from({ length: rec.expectedCount }, (_, i) => i + 1).filter(n => !present.has(n)),
      duplicates: primNos.filter((n, i) => primNos.indexOf(n) !== i),
      splitNos: Object.entries(splitMap).filter(([, c]) => c > 1).map(([n, c]) => `${n}x${c}`),
      minExpEffPx: effs.length ? Math.min(...effs) : null,
      minAnyEffPx: allEffs.length ? Math.min(...allEffs) : null,
      clippedNos: [...new Set(b.filter(x => x.clipped).map(x => x.no))],
      outOfPageCount: b.filter(x => x.outOfPage).length, outOfPageNos: [...new Set(b.filter(x => x.outOfPage).map(x => x.no))],
      colOverflowCount: m.pageNotes.reduce((s, p) => s + p.colNotes.filter(c => c.scrollOver > 3).length, 0),
      pageOverflowAttrPages: m.pageNotes.filter(p => p.pageOverflowAttr).map(p => p.page),
      fullWidthPages: m.pageNotes.filter(p => p.fullPage).map(p => p.page),
      fullWidthNos: [...new Set(b.filter(x => x.fullWidth).map(x => x.no))],
      shrunkNos: [...new Set(b.filter(x => Number(x.solFit) >= 1 || Number(x.solShrink) >= 1).map(x => x.no))],
      inlineFontNos: [...new Set(b.filter(x => x.inlineFont).map(x => x.no))],
      unfitNos: [...new Set(b.filter(x => x.unfit || x.hasUnfitNote).map(x => x.no))],
      contLabelCount: b.filter(x => x.contLabel).length,
      maxFigW: b.length ? Math.max(0, ...b.map(x => x.figW)) : 0,
      ratioMismatchCount: b.filter(x => x.expRatioCheck != null && x.expZoom != null && Math.abs(x.expRatioCheck - x.expZoom) > 0.03).length,
    };
    if (!Number.isFinite(rec.derived.minExpEffPx)) rec.derived.minExpEffPx = null;
  } catch (e) {
    rec.error = rec.error || `harness: ${String(e.message).slice(0, 200)}`;
  } finally {
    rec.ms = Date.now() - t0;
    await context.close().catch(() => {});
  }
  return rec;
}

module.exports = { pageMeasureSol, runOne };
if (require.main === module) (async () => {
  const opts = parseArgs(process.argv);
  if (!['base', 'work'].includes(opts.label)) { console.error('usage: node measure-sol.cjs <base|work> [--resume] [--engine E|M] [--qpp n] [--match 문자열] [--conc 1|2] [--limit N] [--exam <data 경로>]'); process.exit(2); }
  const picks = opts.exam ? [{ f: opts.exam }] : JSON.parse(fs.readFileSync(PICKS, 'utf8'));
  const exams = [], missing = [];
  for (const p of picks) (fs.existsSync(path.join(WT, 'archive', p.f)) ? exams : missing).push(p.f);
  if (missing.length) console.log('워크트리에 없는 시험지(제외):', missing.join(', '));
  let jobs = [];
  if (opts.variant === 'observed') for (const exam of exams) jobs.push({ exam, engine: 'E', qpp: opts.qpp || 4, variant: 'observed' });
  else if (opts.qpp) for (const engine of ['E', 'M']) for (const exam of exams) jobs.push({ exam, engine, qpp: opts.qpp });
  else {
    for (const engine of ['E', 'M']) for (const exam of exams) jobs.push({ exam, engine, qpp: 4 });
    for (const exam of exams.slice(0, 5)) jobs.push({ exam, engine: 'M', qpp: 1 });
  }
  let todo = jobs.filter(j => (!opts.engine || j.engine === opts.engine) && (!opts.match || j.exam.includes(opts.match)));
  if (opts.limit) todo = todo.slice(0, opts.limit);
  const sub = j => (j.variant ? `${j.engine}-${j.variant}` : j.qpp === 4 ? j.engine : `${j.engine}-qpp${j.qpp}`);
  const outFile = j => path.join(OUT, opts.label, sub(j), j.exam.split('/').pop() + '.json');
  if (opts.resume) todo = todo.filter(j => !fs.existsSync(outFile(j)));
  console.log(`${opts.label}: ${todo.length}건 실행 (동시 ${opts.conc}, mode=sol)`);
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
      console.log(`[${done}/${todo.length}] ${sub(j)} ${rec.file} ready=${rec.ready} pages=${rec.pages} boxes=${d.boxCount} order=${d.inOrder} miss=${(d.missing || []).length} split=${(d.splitNos || []).length} minPx=${d.minExpEffPx} clip=${(d.clippedNos || []).length} out=${d.outOfPageCount} shrunk=${(d.shrunkNos || []).length} unfit=${(d.unfitNos || []).length} ${rec.error ? 'ERR:' + rec.error : ''} ${(rec.ms / 1000).toFixed(1)}s`);
    }
  };
  await Promise.all(Array.from({ length: opts.conc }, worker));
  await browser.close(); server.close();
  console.log(`끝: ${((Date.now() - t0) / 60000).toFixed(1)}분`);
})().catch(e => { console.error(e); process.exit(1); });
