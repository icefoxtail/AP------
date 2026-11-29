// 문제지 만들기(M)·원본 열기(E) 해설 모드를 열어, 지정 번호가 든 쪽을 PNG로 저장한다.
// usage: node solshot.cjs <repo> <outDir> <E|M> <qpp> <exam> <번호,번호...> [extraQuery]
const { chromium } = require('D:/AI_WS/tmp/engine-robust/node_modules/playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');
const [repo, outDir, engine, qpp, exam, numbers = '', extra = ''] = process.argv.slice(2);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
(async () => {
    fs.mkdirSync(outDir, { recursive: true });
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
    page.on('console', m => { const t = m.text(); if (['error', 'warning'].includes(m.type()) && !/404|ERR_FAILED|sidecar/.test(t)) logs.push(`[${m.type()}] ${t.slice(0, 220)}`); });
    page.on('pageerror', e => logs.push(`[pageerror] ${String(e.stack || e).slice(0, 300)}`));
    await page.addInitScript(() => { window.print = () => {}; });
    if (engine === 'M') {
        const ctx = { window: {} };
        vm.runInNewContext(fs.readFileSync(path.join(repo, 'archive', exam), 'utf8'), ctx);
        const qs = ctx.window.questionBank.map((q, i) => ({ ...q, sourceArchiveFile: exam, sourceOrdinal: i + 1 }));
        await page.goto(base + '/__seed.html');
        await page.evaluate(({ qs, qpp }) => { localStorage.setItem('mixedQuestions_cmp', JSON.stringify(qs)); localStorage.setItem('mixedMeta_cmp', JSON.stringify({ title: 'cmp', qpp: Number(qpp), count: qs.length })); }, { qs, qpp });
        await page.goto(`${base}/archive/mixed_engine.html?key=cmp&mode=sol&qpp=${qpp}&assetBase=off&prewarm=0&snapshotCache=0${extra}`, { waitUntil: 'commit' });
    } else await page.goto(`${base}/archive/engine.html?data=${exam}&mode=sol&qpp=${qpp}&assetBase=off${extra}`, { waitUntil: 'commit' });
    try { await page.waitForFunction(() => document.documentElement.dataset.apRenderReady === 'true' || document.documentElement.dataset.apRenderError, null, { timeout: 90000 }); } catch (_) { logs.push('[timeout]'); }
    await page.waitForTimeout(1500);
    const wanted = numbers.split(',').filter(Boolean);
    const info = await page.evaluate(wanted => {
        const pages = Array.from(document.querySelectorAll('#print-area .page'));
        const hits = [];
        const rows = pages.map((pg, index) => {
            const boxes = Array.from(pg.querySelectorAll('.sol-box'));
            const cells = boxes.map(box => {
                const num = (box.querySelector('.q-num')?.textContent || '').trim().replace(/\.$/, '').replace(/\s*\(이어짐\)/, '+');
                if (wanted.includes(num.replace('+', ''))) hits.push(index);
                const exp = box.querySelector('.sol-exp') || box;
                let zoom = 1; for (let n = exp; n && n !== pg; n = n.parentElement) { const z = parseFloat(getComputedStyle(n).zoom || '1'); if (z > 0) zoom *= z; }
                const px = Math.round(parseFloat(getComputedStyle(exp).fontSize) * zoom * 10) / 10;
                return num + '@' + px + (box.dataset.solFit ? 'f' + box.dataset.solFit : '') + (box.dataset.solShrink ? 's' + box.dataset.solShrink : '') + (box.querySelector('[data-ap-unfit], .ap-unfit-placeholder') ? 'X' : '');
            });
            const colsN = pg.querySelectorAll('.grid-col').length;
            return `p${index + 1}(${colsN}단): ${cells.join(' ')}`;
        });
        return { ready: document.documentElement.dataset.apRenderReady || null, error: document.documentElement.dataset.apRenderError || null, pages: pages.length, hits: [...new Set(hits)], rows,
            planner: document.documentElement.dataset.apLayoutAuthorityProduction || null,
            report: window.apRenderReport ? (window.apRenderReport.entries || []).map(x => `${x.code}#${x.questionNo ?? ''}`).slice(0, 8) : null };
    }, wanted);
    const name = path.basename(exam, '.js');
    for (const index of info.hits.slice(0, 4)) await page.locator('#print-area .page').nth(index).screenshot({ path: path.join(outDir, `${engine}-q${qpp}-${name}-p${index + 1}.png`) }).catch(error => logs.push('[shot] ' + String(error).slice(0, 120)));
    console.log(`== ${engine} qpp${qpp} ${name} ready=${info.ready} error=${info.error} pages=${info.pages} report=${JSON.stringify(info.report)}`);
    console.log(info.rows.join('\n'));
    if (logs.length) console.log('logs: ' + logs.slice(0, 5).join(' | '));
    await browser.close(); server.close();
})().catch(error => { console.error(error); process.exit(1); });
