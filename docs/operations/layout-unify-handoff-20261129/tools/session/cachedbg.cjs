// 문제지 만들기 쪽당 1: 정답 → 문제(그림 받는 중에 멈춤) → 정답으로 돌아올 때 캐시가 왜 안 쓰이는지 본다.
// usage: node cachedbg.cjs <repo> <exam>
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');
const [repo, exam] = process.argv.slice(2);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
(async () => {
    const server = http.createServer((req, res) => {
        const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\//, '');
        if (rel === '__seed.html') { res.writeHead(200, { 'content-type': MIME['.html'] }); return res.end('<!doctype html><title>s</title>'); }
        const file = path.normalize(path.join(repo, rel));
        if (!file.startsWith(path.normalize(repo)) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('nf'); }
        res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
        fs.createReadStream(file).pipe(res);
    });
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    const base = `http://127.0.0.1:${server.address().port}`;
    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, serviceWorkers: 'block' });
    await context.route('**/*', route => (route.request().url().startsWith(base) ? route.fallback() : route.abort()));
    const page = await context.newPage();
    const logs = [];
    page.on('pageerror', e => logs.push(`[pageerror] ${String(e.stack || e).slice(0, 300)}`));
    await page.addInitScript(() => { window.print = () => {}; });
    const ctx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(repo, 'archive', exam), 'utf8'), ctx);
    const qs = ctx.window.questionBank.slice(0, 8).map((q, i) => ({ ...q, sourceArchiveFile: exam, sourceOrdinal: i + 1 }));
    await page.goto(base + '/__seed.html');
    await page.evaluate(({ qs }) => { localStorage.setItem('mixedQuestions_cmp', JSON.stringify(qs)); localStorage.setItem('mixedMeta_cmp', JSON.stringify({ title: 'cmp', qpp: 1, count: qs.length })); }, { qs });
    await page.goto(`${base}/archive/mixed_engine.html?key=cmp&mode=ans&qpp=1&assetBase=off&prewarm=0`, { waitUntil: 'commit' });
    await page.waitForFunction(() => document.documentElement.dataset.apRenderReady === 'true' || document.documentElement.dataset.apRenderError, null, { timeout: 90000 });
    await page.waitForTimeout(800);
    const probe = () => page.evaluate(() => {
        const rt = window.mixedScreenRuntime; const snap = rt?.activeSnapshot; const root = snap?.rootNode;
        if (!snap) return { noSnapshot: true };
        const canv = node => [...node.querySelectorAll('canvas')].map(c => c.toDataURL()).join('|');
        return {
            fonts: document.fonts.status, mathjax: !!window.MathJax?.typesetPromise,
            htmlSame: snap.html === root.innerHTML, htmlLen: [snap.html?.length, root.innerHTML.length],
            canvasSame: JSON.stringify(snap.canvases) === JSON.stringify([...root.querySelectorAll('canvas')].map(c => c.toDataURL())), canvasCount: root.querySelectorAll('canvas').length,
            unrendered: window.APRenderLoop.unrenderedMathCount(root), merror: !!root.querySelector('mjx-merror'),
            imgsOk: [...root.querySelectorAll('img')].every(i => i.complete && i.naturalWidth > 0 && i.naturalHeight > 0), imgs: root.querySelectorAll('img').length,
            status: snap.status, mode: snap.mode, isPrintArea: root === document.getElementById('print-area'),
            candidatePages: [...document.querySelectorAll('[data-fast-build]')].filter(r => r.id !== 'print-area').reduce((n, r) => n + r.querySelectorAll('.page').length, 0),
            runtime: document.documentElement.dataset.apCommonFastRuntime
        };
    });
    console.log('1) 정답 화면 준비됨:', JSON.stringify(await probe()));
    await page.evaluate(() => {
        window.__dbg = { entered: false };
        const original = HTMLImageElement.prototype.decode;
        HTMLImageElement.prototype.decode = function (...args) {
            if (!this.closest('#print-area')) { window.__dbg.entered = true; return new Promise(() => {}); }
            return original.apply(this, args);
        };
        window.__first = Promise.resolve(window.switchMode('exam')).then(v => ({ ok: v?.ok, code: v?.code || null }), e => ({ error: String(e?.code || e?.message || e) }));
    });
    try { await page.waitForFunction(() => window.__dbg.entered, null, { timeout: 20000, polling: 20 }); } catch (_) { logs.push('[decode never entered]'); }
    await page.waitForTimeout(300);
    console.log('2) 문제 모드가 그림을 기다리는 중:', JSON.stringify(await probe()));
    const back = await page.evaluate(async () => {
        const v = await Promise.resolve(window.switchMode('ans')).then(x => ({ ok: x?.ok, code: x?.code || null }), e => ({ error: String(e?.code || e?.message || e) }));
        return { v, first: await Promise.race([window.__first, new Promise(r => setTimeout(() => r('still-pending'), 500))]) };
    });
    console.log('3) 정답으로 돌아옴:', JSON.stringify(back), JSON.stringify(await probe()));
    if (logs.length) console.log('logs: ' + logs.join(' | '));
    await browser.close(); server.close();
})().catch(error => { console.error(error); process.exit(1); });
