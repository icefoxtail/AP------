'use strict';
// Focused offline reproduction: production APMS workspace CSS + real supply
// cards. Use AP_CHROME and optionally AP_PLAYWRIGHT_MODULE. No server or DB.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require(process.env.AP_PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..', 'apmath');
const origin = 'http://127.0.0.1:18753';

async function run(browser, width, height, publication, demand) {
    const page = await browser.newPage({
        viewport: { width, height }, hasTouch: width <= 820, isMobile: width < 500, serviceWorkers: 'block'
    });
    try {
        page.setDefaultTimeout(4500);
        await page.route('**/*', route => {
            const url = new URL(route.request().url());
            if (url.origin !== origin) return route.abort();
            if (url.pathname === '/apmath/') return route.fulfill({ contentType: 'text/html', body: `
                <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
                <style>
                  body { margin: 0; display: grid; place-items: center; height: 100dvh; overflow: hidden; }
                  #modal-content { display: flex; flex-direction: column; overflow: hidden; }
                  #modal-header { height: 72px; flex-shrink: 0; }
                  #modal-body { flex: 1; }
                  .aph-fab { position: fixed; width: 44px; height: 44px; bottom: 16px; right: 12px; }
                </style>
                <div id="modal-content"><div id="modal-header">원내평가</div><div id="modal-body">
                  <div id="wsx-root" class="apms-modal apms-modal--workspace wsx"></div>
                </div></div><button class="aph-fab">?</button>` });
            if (url.pathname === '/wrong-clinics/similar-demand') return route.fulfill({ json: demand });
            const asset = publication.find(entry => '/' + entry.path === url.pathname);
            return asset ? route.fulfill({ body: asset.content, contentType: 'application/json' }) : route.abort();
        });
        await page.goto(origin + '/apmath/');
        for (const name of ['apms-unified-modal', 'ws-exam', 'similar-supply'])
            await page.addStyleTag({ path: path.join(root, 'css', name + '.css') });
        await page.addScriptTag({ path: path.join(root, 'js', 'similar-supply.js') });
        await page.evaluate(() => {
            window.CONFIG = { API_BASE: location.origin };
            window.getAuthHeader = () => ({});
            window.apEscapeHtml = s => new Option(s).innerHTML;
            window.APArchiveData = { fresh: () => ({ fetch: window.fetch.bind(window) }) };
            SimilarSupply.open(document.querySelector('#wsx-root'), 'test', '가상 반');
        });
        await page.locator('[data-note="19"]').waitFor();
        assert.equal(await page.locator('.supply-item').count(), 20);
        await page.locator('[data-next]').click();
        assert.equal(await page.locator('.supply-item').count(), 1);
        await page.locator('[data-prev]').click();
        await page.mouse.move(width / 2, height / 2);
        // Do not use locator.click() on an offscreen item: Playwright would
        // auto-scroll even an overflow:hidden ancestor that a teacher cannot.
        await page.mouse.wheel(0, 12000);
        await page.waitForFunction(() => {
            const btn = document.querySelector('[data-note="19"]'), r = btn.getBoundingClientRect();
            const help = document.querySelector('.aph-fab').getBoundingClientRect();
            return r.height >= 44 && r.bottom <= innerHeight && (r.right <= help.left || r.bottom <= help.top) &&
                btn.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
        });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        console.log(width, 'PASS native scroll, last copy action, pager, no help overlap');
    } finally { await page.close(); }
}

(async () => {
    const { packSupply } = await import('../tools/lib/build-similar-supply.mjs');
    const version = 'archive2-canonical-v1:' + 'a'.repeat(64);
    const rows = Array.from({ length: 21 }, (_, i) => ({
        uid: 'qid_v1_' + i.toString(16).padStart(64, '0'), no: String(i + 1),
        file: 'original/긴_과목명_시험지_단원별_기출_유사문항_검사_' + i + '.js',
        course: '고2|ALGEBRA', tpl: 'TPL' + i, pt: 'PT' + i, status: 'ok', typed: true,
        direct: new Set(), broken: 0, held: 0
    }));
    const publication = packSupply(rows, version, []);
    publication.push({ path: 'archive/data/archive2-catalog-shards-v1/index.json', content: JSON.stringify({ indexVersion: version }) });
    const demand = { success: true, days: 30, assigned: [], unlinked: 0, unknownAssigned: 0,
        rows: rows.map(({ uid }) => ({ uid, learners: 1, attempts: 1 })) };
    const browser = await chromium.launch({ executablePath: process.env.AP_CHROME, headless: true });
    try {
        for (const [w,h] of [[1440,900],[820,1180],[390,844]]) await run(browser, w, h, publication, demand);
    } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
