'use strict';

// From a full checkout: CHROME_BIN=<Chrome> node tests/archive2-mobile-print-browser.cjs
// Exercise the real reader menu and both print gates. Stub only the system
// print dialog; all exam data, images and the PDF come from the local checkout.
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');
const { serve } = require('./archive2-solution-loading-browser.cjs');

const root = path.resolve(__dirname, '..');
const source = 'exams/original/middle/m1/2final/26_왕운중_2학기_기말_중1_기출.js';

async function check(page, mode, base) {
  const query = new URLSearchParams({ data: source, mode, q: 23, qpp: 4,
    submitQr: 0, solQr: 0, portalQr: 1, preRegistered: 1, assignmentRegistered: 1 });
  await page.goto(base + '/archive/engine.html?' + query);
  await page.waitForFunction(() => document.querySelector('#print-area .page') && window.__AP_RENDER_READY__);
  assert.equal(await page.evaluate(async () => (await window.__AP_RENDER_READY__).ok), true);
  await page.evaluate(() => {
    window.printCount = 0;
    window.print = () => { window.printCount++; };
    window.scrollTo(0, document.documentElement.scrollHeight);
  });
  const readerState = () => page.evaluate(() => {
    const first = document.querySelector('#print-area .page');
    return { width: first.offsetWidth, height: first.offsetHeight, top: window.scrollY,
      disabled: document.querySelector('link[href*="archive2-preview-mobile.css"]').sheet.disabled };
  });
  const before = await readerState();
  assert.ok(before.top > 0 && !before.disabled);
  if (mode !== 'ans') assert.ok(before.width < 390, 'reader should reflow at phone width');
  const alerts = [];
  const onDialog = async dialog => { alerts.push(dialog.message()); await dialog.dismiss(); };
  page.on('dialog', onDialog);
  const print = async () => {
    await page.locator('#archive2-reader-more').tap();
    await page.locator('#archive2-reader-print').tap();
    await page.waitForFunction(() => window.printCount > 0 || !document.getElementById('btn-print').disabled);
    return page.evaluate(() => ({
      prints: window.printCount,
      ...JSON.parse(document.documentElement.dataset.apSnapshotPrintPreflight),
    }));
  };

  if (mode === 'exam') {
    // A real A4 dimension mismatch must still stop the job, and the next tap
    // must work as soon as that mismatch is removed. Do not alter the snapshot.
    const drift = await page.addStyleTag({ content: '#print-area .page { width: 205mm !important; }' });
    const blocked = await print();
    assert.equal(blocked.prints, 0);
    assert.equal(blocked.gates.P15, false);
    assert.equal(alerts.length, 1);
    assert.match(alerts.pop(), /인쇄를 시작하지 않았습니다/);
    await drift.evaluate(node => node.remove());
    assert.deepEqual(await readerState(), before, 'restore reader even after a rejected job');
  }

  const result = await print();
  assert.deepEqual(alerts, []);
  assert.equal(result.prints, 1);
  assert.equal(Object.keys(result.gates).length, 23);
  assert.ok(result.pass && Object.values(result.gates).every(Boolean));
  assert.deepEqual(await readerState(), before, 'preflight must not leave the reader in A4 mode');
  const pages = await page.evaluate(() => {
    const area = document.getElementById('print-area');
    return [...area.querySelectorAll('.page')].map(item => ({
      broken: [...item.querySelectorAll('img')].some(i => !i.complete || !i.naturalWidth || !i.naturalHeight),
      failedMath: !!item.querySelector('mjx-merror,.ap-math-error,.ap-image-missing'),
    }));
  });
  assert.ok(pages.length > 0 && pages.every(p => !p.broken && !p.failedMath));
  const pdf = await page.pdf({ preferCSSPageSize: true, format: 'A4', printBackground: true });
  const boxes = [...pdf.toString('latin1').matchAll(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/g)];
  assert.equal(boxes.length, pages.length);
  assert.ok(boxes.every(([, w, h]) => Math.abs(w - 595) < 1 && Math.abs(h - 842) < 1), 'all PDF pages must be A4');
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await page.waitForFunction(top => window.scrollY === top &&
    [...document.querySelectorAll('#print-area img')].every(i => i.complete && i.naturalWidth), before.top, { timeout: 3000 });
  assert.deepEqual(await readerState(), before, 'return to the same reading position');
  page.off('dialog', onDialog);
  console.log(JSON.stringify({ mode, gates: 23, pages: pages.length, rejectedDrift: mode === 'exam' }));
}

async function run() {
  const browser = await chromium.launch(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : { channel: 'chrome' });
  const server = await serve(root);
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 },
      hasTouch: true, isMobile: true, serviceWorkers: 'block', locale: 'ko-KR' });
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === server.origin && !url.pathname.startsWith('/api/')) return route.continue();
      const prefix = '/exams/images/';
      if (url.origin === 'https://img.wangjiedu.com' && url.pathname.startsWith(prefix)) {
        const assets = path.join(root, 'archive/assets/images');
        const file = path.resolve(assets, decodeURIComponent(url.pathname.slice(prefix.length)));
        if (file.startsWith(assets + path.sep) && fs.statSync(file, { throwIfNoEntry: false })?.isFile())
          return route.fulfill({ path: file, headers: { 'access-control-allow-origin': '*' } });
      }
      return route.abort();
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    for (const mode of ['exam', 'sol', 'ans']) await check(page, mode, server.origin);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    await server.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
