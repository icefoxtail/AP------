// 해설 상자가 왜 가로 넘침으로 판정되는지 본다: 맞춤 표식을 잠깐 떼고, 상자 오른쪽 끝을 넘는 자손을 찾는다.
// usage: node solwide.cjs <repo> <E|M> <exam> <번호>
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');
const [repo, engine, exam, number] = process.argv.slice(2);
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
    await page.addInitScript(() => { window.print = () => {}; });
    if (engine === 'M') {
        const ctx = { window: {} };
        vm.runInNewContext(fs.readFileSync(path.join(repo, 'archive', exam), 'utf8'), ctx);
        const qs = ctx.window.questionBank.map((q, i) => ({ ...q, sourceArchiveFile: exam, sourceOrdinal: i + 1 }));
        await page.goto(base + '/__seed.html');
        await page.evaluate(({ qs }) => { localStorage.setItem('mixedQuestions_cmp', JSON.stringify(qs)); localStorage.setItem('mixedMeta_cmp', JSON.stringify({ title: 'cmp', qpp: 4, count: qs.length })); }, { qs });
        await page.goto(`${base}/archive/mixed_engine.html?key=cmp&mode=sol&qpp=4&assetBase=off&prewarm=0&snapshotCache=0`, { waitUntil: 'commit' });
    } else await page.goto(`${base}/archive/engine.html?data=${exam}&mode=sol&qpp=4&assetBase=off`, { waitUntil: 'commit' });
    await page.waitForFunction(() => document.documentElement.dataset.apRenderReady === 'true' || document.documentElement.dataset.apRenderError, null, { timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(1200);
    const out = await page.evaluate(number => {
        const box = Array.from(document.querySelectorAll('#print-area .sol-box')).find(b => (b.querySelector('.q-num')?.textContent || '').trim().startsWith(number + '.'));
        if (!box) return { error: 'no box' };
        const before = { fit: box.dataset.solFit || null, shrink: box.dataset.solShrink || null, cls: box.className };
        box.classList.remove('sol-fit-narrow'); delete box.dataset.solFit; delete box.dataset.solShrink;
        const col = box.closest('.grid-col');
        const br = box.getBoundingClientRect();
        const wide = [];
        box.querySelectorAll('*').forEach(el => {
            if (el.closest('mjx-container') && el.tagName.toLowerCase() !== 'mjx-container') return;
            const r = el.getBoundingClientRect();
            if (r.right > br.right + 2 || el.scrollWidth > el.clientWidth + 2) {
                const st = getComputedStyle(el);
                wide.push({ tag: el.tagName.toLowerCase(), cls: String(el.className?.baseVal ?? el.className).slice(0, 50), over: Math.round(r.right - br.right), sw: el.scrollWidth, cw: el.clientWidth, w: Math.round(r.width), ws: st.whiteSpace, disp: st.display, style: (el.getAttribute('style') || '').slice(0, 80), text: (el.textContent || '').trim().slice(0, 30) });
            }
        });
        const tb = box.querySelector('table');
        return { before, box: { sw: box.scrollWidth, cw: box.clientWidth, w: Math.round(br.width) }, col: col ? { sw: col.scrollWidth, cw: col.clientWidth } : null,
            table: tb ? { w: Math.round(tb.getBoundingClientRect().width), cls: tb.className, wrap: tb.parentElement.className, style: (tb.getAttribute('style') || '').slice(0, 100), font: getComputedStyle(tb).fontSize, cellPad: getComputedStyle(tb.querySelector('td,th')).padding } : null,
            wide: wide.slice(0, 12) };
    }, number);
    console.log(engine, JSON.stringify(out, null, 1));
    await browser.close(); server.close();
})().catch(error => { console.error(error); process.exit(1); });
