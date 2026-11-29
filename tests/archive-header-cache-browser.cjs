const { chromium } = require(process.env.AP_PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'reports/archive-fast-engine-v2');
const base = 'http://127.0.0.1:8766/archive/engine.html?data=exams/test-fixtures/render-authority-golden.js&mode=exam&prewarm=0&snapshotCache=0';
const runtimeScripts = ['mathjax_render_loop', 'layout-authority', 'layout-materializer', 'solution-render-executor', 'layout-planner', 'equal-slot-engine', 'exam-render-executor', 'render-state-normalizer', 'side-effect-ledger', 'screen-runtime', 'snapshot-contract', 'question-image-readiness', 'screen-runtime-adapter'];
// ?v= 값은 정상 수정마다 바뀌므로 고정하지 않는다(2026-11-29, 고정 없음). engine.html이 지금 선언한 판본을 브라우저가 실제로 받는지만 본다
// (예전 URL이 캐시에 있어도 현재 판본이 새로 로드되는가).
const engineHtml = fs.readFileSync(path.join(root, 'archive/engine.html'), 'utf8');
const runtimeVersions = Object.freeze(Object.fromEntries(runtimeScripts.map(name => {
    const prefix = `<script src="${name}.js?v=`;
    const at = engineHtml.indexOf(prefix);
    const found = at < 0 ? null : [null, engineHtml.slice(at + prefix.length, engineHtml.indexOf('"', at + prefix.length))];
    assert.ok(found, `engine.html must load ${name}.js with a ?v= identity`);
    return [name, found[1]];
})));
const version = '20260915.2';

(async () => {
    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    const results = [];
    for (const width of [1440, 390]) {
        const context = await browser.newContext({ viewport: { width, height: 1000 } });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(String(error)));
        // Seed an older URL in the same browser cache. Query identity must force
        // current runtime files to load even when the old resource is warm.
        await page.goto('http://127.0.0.1:8766/archive/layout-authority.js?v=20260906.25');
        await page.goto(base);
        await page.waitForFunction(() => window.archiveScreenRuntime?.activeSnapshot, undefined, { timeout: 60000 });
        await page.evaluate(() => archiveScreenRuntime.whenIdle());
        const scripts = await page.evaluate(() => [...document.scripts].map(script => script.src).filter(Boolean));
        for (const script of runtimeScripts) assert.ok(scripts.some(src => src.endsWith(`/archive/${script}.js?v=${runtimeVersions[script]}`)), script);
        const identity = await page.evaluate(() => ({
            runtime: Boolean(window.APScreenRuntime), planner: typeof window.APLayoutAuthority?.planMeasuredSolutionLayout,
            materializer: Boolean(window.APArchiveLayoutMaterializer), fingerprint: archiveScreenRuntime.committedCandidate.fingerprints
        }));
        assert.equal(identity.runtime, true); assert.equal(identity.planner, 'function'); assert.equal(identity.materializer, true);
        // 판본 문자열은 고정하지 않는다: 후보 지문이 비어 있지 않은 문자열인지만 본다.
        assert.equal(typeof identity.fingerprint.engine, 'string'); assert.ok(identity.fingerprint.engine.length > 0);
        assert.equal(typeof identity.fingerprint.layoutAuthority, 'string'); assert.ok(identity.fingerprint.layoutAuthority.length > 0);

        await page.getByRole('button', { name: '헤더 수정' }).click();
        const input = page.locator('#print-header-title-input');
        await input.fill('A');
        await input.pressSequentially('BC', { delay: 0 });
        await page.evaluate(() => archiveScreenRuntime.whenIdle());
        const header = await page.evaluate(() => ({
            value: document.getElementById('print-header-title-input').value,
            committed: AppState.printHeaderOptions.title,
            candidate: archiveScreenRuntime.committedCandidate.printHeaderOptions.title,
            pageTitle: document.querySelector('.page-header-title')?.textContent || '',
            attempts: archiveScreenRuntime.inspect().attempts.filter(attempt => attempt.intentType === 'HEADER_CHANGE').length
        }));
        assert.equal(header.value, 'ABC');
        assert.equal(header.committed, 'ABC');
        assert.equal(header.candidate, 'ABC');
        assert.equal(header.pageTitle, 'ABC');
        assert.ok(header.attempts >= 2);

        const source = `window.examTitle='Authority clipping fixture';window.questionBank=[{id:1,content:'문제',choices:[],answer:'1',solution:'정상 해설'}];`;
        const clipping = await page.evaluate(async script => {
            const url = URL.createObjectURL(new Blob([script], { type: 'text/javascript' }));
            const result = await archiveScreenRuntime.request({ type: 'SOURCE_CHANGE', payload: { safeDataUrl: url, mode: 'sol' } });
            URL.revokeObjectURL(url);
            const column = document.querySelector('.sol-grid-col');
            const box = document.querySelector('.sol-box');
            const wide = document.createElement('span');
            wide.textContent = 'WIDE';
            wide.style.cssText = 'display:inline-block;white-space:nowrap;transform:scaleX(40);transform-origin:left top;';
            box?.querySelector('.sol-exp')?.appendChild(wide);
            const colStyle = column ? getComputedStyle(column) : null;
            const boxStyle = box ? getComputedStyle(box) : null;
            const colRect = column?.getBoundingClientRect(); const wideRect = wide?.getBoundingClientRect();
            return { ok: result.ok, code: result.code || null, colClass: column?.className || '', colOverflow: colStyle?.overflow || '', boxOverflowX: boxStyle?.overflowX || '', spills: Boolean(wideRect && colRect && wideRect.right > colRect.right), transform: wide ? getComputedStyle(wide).transform : '', wideRight: wideRect?.right || 0, colRight: colRect?.right || 0, planner: AppState.layoutAuthorityEvidence?.planner || null };
        }, source);
        assert.equal(clipping.ok, true);
        assert.equal(clipping.code, null);
        assert.equal(clipping.colClass, 'grid-col sol-grid-col');
        assert.equal(clipping.colOverflow, 'visible');
        assert.equal(clipping.boxOverflowX, 'visible');
        assert.equal(clipping.transform, 'matrix(40, 0, 0, 1, 0, 0)');
        assert.equal(clipping.spills, true, JSON.stringify(clipping));
        assert.equal(clipping.planner, 'MEASURED_SOLUTION_PRODUCTION');

        await page.goto(base);
        await page.waitForFunction(() => window.archiveScreenRuntime?.activeSnapshot);
        await page.evaluate(() => archiveScreenRuntime.whenIdle());
        const warm = await page.evaluate(versions => [...document.scripts].map(script => script.src).filter(src => Object.entries(versions).some(([name, value]) => src.endsWith(`/archive/${name}.js?v=${value}`))).length, runtimeVersions);
        assert.equal(warm, runtimeScripts.length);

        const qrButton = page.getByRole('button', { name: /QR 출력/ });
        if (await qrButton.isVisible()) await qrButton.click();
        async function fastToggle(selector, param, candidateField, canvasSelector) {
            await page.evaluate(() => {
                window.__qrOriginalExecutor = window.APExamRenderExecutor;
                window.__qrDelayEntered = false;
                window.__qrDelayOnce = true;
                window.APExamRenderExecutor = {
                    ...window.__qrOriginalExecutor,
                    async render(args) {
                        if (window.__qrDelayOnce) {
                            window.__qrDelayOnce = false;
                            window.__qrDelayEntered = true;
                            await new Promise(resolve => { window.__releaseQrDelay = resolve; });
                        }
                        return window.__qrOriginalExecutor.render(args);
                    }
                };
            });
            const checkbox = page.locator(selector);
            const clickCheckbox = async () => {
                if (await checkbox.isVisible()) await checkbox.click();
                else await page.evaluate(target => document.querySelector(target).click(), selector);
            };
            await clickCheckbox();
            await page.waitForFunction(() => window.__qrDelayEntered);
            assert.equal(await checkbox.isChecked(), true, `${param}: desired ON must remain visible before commit`);
            await clickCheckbox();
            assert.equal(await checkbox.isChecked(), false, `${param}: fast OFF must remain visible before commit`);
            await page.evaluate(() => window.__releaseQrDelay());
            await page.evaluate(() => archiveScreenRuntime.whenIdle());
            const result = await page.evaluate(({ param, candidateField, canvasSelector }) => ({
                checkbox: document.querySelector(candidateField === 'showSubmitQr' ? '#chk-submit-qr' : '#chk-sol-qr').checked,
                url: new URL(location.href).searchParams.get(param),
                candidate: archiveScreenRuntime.committedCandidate.qrState[candidateField],
                canvasCount: document.querySelectorAll(canvasSelector).length,
                label: document.getElementById('btn-qr-output').textContent
            }), { param, candidateField, canvasSelector });
            await page.evaluate(() => { window.APExamRenderExecutor = window.__qrOriginalExecutor; });
            assert.deepEqual(result, { checkbox: false, url: '0', candidate: false, canvasCount: 0, label: 'QR 출력: 없음' });
            return result;
        }
        const qr = {
            submit: await fastToggle('#chk-submit-qr', 'showSubmitQr', 'showSubmitQr', '.page-submit-qr canvas'),
            solution: await fastToggle('#chk-sol-qr', 'solQr', 'sol', '.page-qr canvas')
        };
        assert.deepEqual(errors, []);
        results.push({ width, identity, header, clipping, qr, warmScriptCount: warm, errors });
        await context.close();
        console.log('PASS', width);
    }
    fs.writeFileSync(path.join(out, 'main-readiness-browser.json'), JSON.stringify({ version, results }, null, 2));
    await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
