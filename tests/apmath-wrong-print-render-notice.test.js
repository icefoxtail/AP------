'use strict';

// 오답 인쇄 엔진(apmath/wrong_print_engine.html)도 문항 하나의 수식 오류 때문에 학생의 오답지 전체가 막히지 않는다
// (2026-11-23, 사용자 원칙 "한 문항 때문에 인쇄가 실패되는 경우는 없어야"). #2687이 engine.html·mixed_engine.html에 넣은 같은 모듈
// (archive/render-diagnostics.js)을 오답 엔진이 불러 쓴다. 두 번째 구현은 없다.
// 1) 소스 계약(항상 실행): 같은 진단 파일·같은 ?v=, 오답 엔진에 수식 오류 처리 코드가 따로 없음.
// 2) 실제 Chrome(playwright와 Chrome이 있을 때만, 없으면 건너뜀 = NOT_RUN. "Archive Output Performance"는 ARCHIVE_ONE_ITEM_REQUIRE_BROWSER=1):
//    오류 수식이 든 문항이 섞인 여러 학생의 오답지가 열리고(시험지·해설지·복습지, 옛 방식 포함), 그 문항만 표식·띠·진단 배열에 학생과 원본 문항으로
//    나타나고, 인쇄 준비(clinicSafePrint)까지 가며, 오류 없는 오답지에는 표식·띠가 없다.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const FAULT = 'exams/test-fixtures/render-one-item-fault.js';
const CLEAN_FILE = 'tests/fixtures/wrong-print-overflow-bank.js';
const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf' };

test('오답 해설의 여러 줄 TeX를 분해하지 않고 일반 문장만 줄바꿈한다', () => {
  const source = read('apmath/wrong_print_engine.html');
  const start = source.indexOf('function wrapLatex(text)');
  const end = source.indexOf('// 백그라운드 탭', start);
  assert.ok(start >= 0 && end > start, 'wrapLatex source exists');
  const wrapLatex = vm.runInNewContext(source.slice(start, end) + '\nwrapLatex');

  assert.equal(
    wrapLatex('$2\\pi r\\cdot\\dfrac{240}{360}\n=\\dfrac{4\\pi r}{3}$이다.'),
    '$2\\pi r\\cdot\\dfrac{240}{360} =\\dfrac{4\\pi r}{3}$이다.'
  );
  assert.equal(
    wrapLatex('$\\angle AED\n=180^\\circ-\\alpha-\\dfrac{\\beta-\\alpha}{2}\n=118^\\circ$이다.'),
    '$\\angle AED =180^\\circ-\\alpha-\\dfrac{\\beta-\\alpha}{2} =118^\\circ$이다.'
  );
  assert.equal(wrapLatex('$a=b$\n다음 줄'), '$a=b$<br>다음 줄');
  assert.equal(
    wrapLatex('$$\\begin{aligned}a&=b\\\\\nc&=d\\end{aligned}$$'),
    '$$\\begin{aligned}a&=b\\\\ c&=d\\end{aligned}$$'
  );

  const bank = {};
  vm.runInNewContext(read('archive/exams/original/middle/m3/2final/25_왕운중_2학기_기말_중3_기출.js'), { window: bank });
  for (const id of [10, 23]) {
    const rendered = wrapLatex(bank.questionBank.find(q => q.id === id).solution);
    assert.ok(!rendered.includes('$$\\angle$'), `q${id}: broken angle markup`);
    assert.ok(!rendered.includes('$2$\\pi$'), `q${id}: broken pi markup`);
  }
});

test('오답 엔진이 engine.html·mixed_engine.html과 같은 진단 파일을 같은 ?v=로 불러온다', () => {
  const wrong = read('apmath/wrong_print_engine.html');
  const pick = (text, name, prefix) => (new RegExp(`<script src="${prefix}${name}\\?v=([^"]+)"`).exec(text) || [])[1];
  for (const [name, html] of [['render-diagnostics\\.js', 'archive/engine.html'], ['mathjax_render_loop\\.js', 'archive/engine.html'], ['render-diagnostics\\.js', 'archive/mixed_engine.html']]) {
    const own = pick(wrong, name, '\\.\\./archive/');
    assert.ok(own, `wrong_print_engine.html must load ${name}`);
    assert.equal(own, pick(read(html), name, ''), `${name} ?v= must match ${html}`);
  }
  assert.ok(wrong.indexOf('render-diagnostics.js') < wrong.indexOf('mathjax_render_loop.js'), 'diagnostics load before the render loop');
  assert.equal(pick(wrong, 'common-fast-runtime\\.js', '\\.\\./archive/'), pick(read('archive/mixed_engine.html'), 'common-fast-runtime\\.js', ''), 'common-fast-runtime ?v= (publish hook) matches mixed_engine.html');
});

test('오답 엔진에는 수식 오류 처리 구현이 따로 없고 공통 모듈만 부른다', () => {
  const wrong = read('apmath/wrong_print_engine.html');
  assert.ok(!/ap-math-error|mjx-merror/.test(wrong), 'no second implementation of the marker');
  assert.match(wrong, /APRenderDiagnostics\?\.sanitize/, 'legacy typeset path uses the shared sanitize');
  assert.match(wrong, /APRenderDiagnostics\?\.publish/, 'legacy render path publishes diagnostics');
  assert.match(wrong, /function stampMathDiagnostics/);
  assert.ok(read('archive/render-diagnostics.js').includes('data-ap-diag-student'));
});

function serve() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const file = path.resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
      if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
      fs.createReadStream(file).pipe(res);
    }).listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function launch() {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch (error) { return { reason: 'playwright를 불러올 수 없음' }; }
  const candidates = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(file => file && fs.existsSync(file));
  try {
    const browser = candidates.length
      ? await chromium.launch({ executablePath: candidates[0], headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] })
      : await chromium.launch({ channel: 'chrome', headless: true });
    return { browser };
  } catch (error) { return { reason: 'Chrome을 실행할 수 없음' }; }
}

// 학생 둘, 원본 시험 둘(오류 수식이 든 파일 + 깨끗한 파일). 김가나: 오류 파일 1~6번, 이다라: 오류 파일 2번 + 깨끗한 파일 2번.
function payloadFor(origin, withFault) {
  const fault = n => ({ archiveFile: FAULT, questionNo: n, examTitle: '오류 시험' });
  const clean = n => ({ archiveFile: `${origin}/${CLEAN_FILE}`, questionNo: n, examTitle: '정상 시험' });
  const students = withFault
    ? [{ studentName: '김가나', wrongItems: [1, 2, 3, 4, 5, 6].map(fault) }, { studentName: '이다라', wrongItems: [fault(2), clean(2)] }]
    : [{ studentName: '김가나', wrongItems: [1, 3, 5].map(fault) }, { studentName: '이다라', wrongItems: [fault(3), clean(2)] }];
  return { mode: 'student', className: '테스트반', createdDate: '2026-11-23', students, options: { pageBreakByStudent: true } };
}

async function open(browser, origin, payload, mode, extra = '', preparePage = async () => {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('https://**/*', route => route.abort());
  await page.addInitScript(value => {
    sessionStorage.setItem('AP_CLINIC_PRINT_PAYLOAD', JSON.stringify(value));
    window.print = () => { window.__printCalls = (window.__printCalls || 0) + 1; };
  }, payload);
  await preparePage(page);
  await page.goto(`${origin}/apmath/wrong_print_engine.html?prewarm=0&mode=${mode}${extra}`);
  const outcome = await page.evaluate(() => Promise.race([
    (async () => { for (;;) { const value = await window.__AP_RENDER_READY__; if (value?.code !== 'RENDER_NOT_STARTED') return value; await new Promise(resolve => setTimeout(resolve, 200)); } })(),
    new Promise(resolve => setTimeout(() => resolve({ ok: false, code: 'TEST_TIMEOUT' }), 90000))
  ]));
  await page.waitForTimeout(300);
  return { context, page, outcome, errors };
}

function inspect(page) {
  return page.evaluate(() => {
    const notice = document.getElementById('ap-render-notice');
    const boxes = [...document.querySelectorAll('#print-area .q-box')];
    return {
      pages: document.querySelectorAll('#print-area .page').length,
      boxes: boxes.length,
      merror: document.querySelectorAll('#print-area mjx-merror').length,
      markers: [...document.querySelectorAll('#print-area span.ap-math-error')].map(node => ({
        student: node.closest('.q-box')?.dataset.apDiagStudent || null, no: node.closest('.q-box')?.dataset.apDiagNo || null, text: node.textContent
      })),
      diagnostics: window.apRenderDiagnostics,
      noticeVisible: !!notice && !notice.hidden && getComputedStyle(notice).display !== 'none',
      noticeText: notice?.textContent || '',
      status: document.getElementById('clinic-render-status')?.dataset.status,
      printDisabled: document.getElementById('btn-print')?.disabled,
      otherMath: boxes.filter(box => !box.querySelector('.ap-math-error')).every(box => !box.textContent.includes('$') || box.querySelector('mjx-container')),
      mathContainers: document.querySelectorAll('#print-area mjx-container').length
    };
  });
}
const keyOf = entries => entries.map(({ student, questionNo, sourceNo, part, code }) => `${student}|${questionNo}|${sourceNo}|${part}|${code}`).sort();

test('클리닉 출력은 이름을 한 번만 쓰고, 다음 쪽 이름표와 해설 QR을 선택할 수 있다', async t => {
  const launched = await launch();
  if (!launched.browser) {
    assert.ok(process.env.ARCHIVE_ONE_ITEM_REQUIRE_BROWSER !== '1', 'Chrome required: ' + launched.reason);
    t.skip('NOT_RUN: ' + launched.reason);
    return;
  }
  const server = await serve();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const studentName = '테스트 학생';
  const payload = {
    mode: 'student', printTitle: '검증반 오답 클리닉', headerOptions: { title: studentName + ' 오답' },
    students: [{ studentName, wrongItems: [1, 2, 3].map(questionNo => ({ archiveFile: `${origin}/${CLEAN_FILE}`, questionNo })) }],
  };
  try {
    const { page, outcome } = await open(launched.browser, origin, payload, 'exam', '&qpp=2');
    assert.equal(outcome.ok, true);
    assert.ok(await page.locator('#print-area .page').count() >= 2);
    assert.equal(await page.locator('#print-area .page-header-title').first().textContent(), '오답 클리닉');
    assert.equal(await page.locator('#print-area .header-fill-cell--name .page-header-fill-value').first().textContent(), studentName);
    assert.equal(await page.locator('#print-area .page-header-running-label, #print-area .page-qr').count(), 0);
    assert.equal(await page.locator('#btn-qr-output').getAttribute('aria-pressed'), 'false');

    await page.locator('#clinic-header-toggle').click();
    const running = page.locator('[data-clinic-header="showRunningLabel"]');
    assert.equal(await running.isChecked(), false);
    await running.check();
    await page.locator('#print-area .page-header-running-label').first().waitFor();
    await page.locator('#btn-qr-output').click();
    await page.locator('#print-area .page-qr canvas').first().waitFor();
    assert.equal(await page.locator('#btn-qr-output').getAttribute('aria-pressed'), 'true');
  } finally {
    await launched.browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('교사용 클리닉은 원본 한 건을 못 받아도 확인된 문항을 보여주고 누락을 다시 불러온다', async t => {
  const launched = await launch();
  if (!launched.browser) {
    assert.ok(process.env.ARCHIVE_ONE_ITEM_REQUIRE_BROWSER !== '1', 'Chrome required: ' + launched.reason);
    t.skip('NOT_RUN: ' + launched.reason);
    return;
  }
  const server = await serve();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const retryFile = `${origin}/archive/exams/test-fixtures/retry-clinic.js`;
  const payload = { mode: 'student', students: [{ studentName: '테스트 학생', wrongItems: [
    { archiveFile: `${origin}/${CLEAN_FILE}`, sourceQuestionOrdinal: 2, questionNo: 2 },
    { archiveFile: retryFile, sourceQuestionOrdinal: 1, questionNo: 1 },
  ] }] };
  let available = false;
  try {
    const { page, outcome } = await open(launched.browser, origin, payload, 'exam', '', page =>
      page.route(retryFile, route => available
        ? route.fulfill({ status: 200, contentType: 'text/javascript', body: read(CLEAN_FILE) })
        : route.fulfill({ status: 503 })));
    assert.equal(outcome.ok, true);
    assert.equal(await page.locator('#clinic-render-status').getAttribute('data-status'), 'partial');
    assert.equal(await page.locator('#print-area [data-clinic-source-missing]').getAttribute('data-clinic-source-missing'), '1');
    assert.equal(await page.locator('#print-area .q-box .q-num').count(), 2);
    assert.equal(await page.locator('#btn-print').isEnabled(), false);

    available = true;
    await page.locator('#clinic-render-retry').click();
    await page.waitForFunction(() => document.getElementById('clinic-render-status')?.dataset.status === 'ready');
    assert.equal(await page.locator('#print-area [data-clinic-source-missing], #print-area .sol-load-warn').count(), 0);
    assert.equal(await page.locator('#btn-print').isEnabled(), true);
  } finally {
    await launched.browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('교사용 오답지는 기출과 출제 키가 일치하는 평가팩을 함께 복원한다', async t => {
  const launched = await launch();
  if (!launched.browser) {
    assert.ok(process.env.ARCHIVE_ONE_ITEM_REQUIRE_BROWSER !== '1', 'Chrome required: ' + launched.reason);
    t.skip('NOT_RUN: ' + launched.reason);
    return;
  }
  const { browser } = launched;
  const server = await serve();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const { assignKey } = require('../archive/assessment/assessment-pack-core.js');
  const packWindow = {};
  vm.runInNewContext(read('archive/assessment/assessment-packs-2sem-final-mock.generated.js'), { window: packWindow });
  const [first, second] = packWindow.APMATH_ASSESSMENT_PACKS_MOCK_2SEM_FINAL.packs
    .filter(pack => pack.id.startsWith('MOCK_2026_2SEM_FINAL_M2_'));
  assert.ok(first && second);
  const item = (archiveFile, questionNo) => ({ archiveFile, questionNo, examTitle: '시험' });
  const exact = item(`MIXED:${assignKey(first)}`, 2);
  const secondFile = `MIXED:${assignKey(second)}`;
  const payload = items => ({ mode: 'student', students: [{ studentName: '가상 학생', wrongItems: items }] });
  try {
    for (const mode of ['exam', 'sol', 'ans']) {
      const result = await open(browser, origin, payload([item(FAULT, 1), exact, item(secondFile, 4)]), mode);
      assert.equal(result.outcome.ok, true, mode);
      assert.equal(await result.page.locator('#print-area .sol-load-warn').count(), 0, mode);
      assert.equal((await inspect(result.page)).printDisabled, false, mode);
      if (mode === 'exam') assert.equal((await inspect(result.page)).boxes, 3);
      await result.context.close();
    }
    const badKey = secondFile.replace(/_[a-f0-9]{8}$/, '_00000000');
    const invalid = await open(browser, origin, payload([exact, item(badKey, 4)]), 'exam');
    assert.equal((await inspect(invalid.page)).status, 'partial');
    assert.equal(await invalid.page.locator('#print-area .sol-load-warn').count(), 1);
    assert.equal((await inspect(invalid.page)).printDisabled, true);
    await invalid.context.close();
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});

test('오류 수식 하나가 있어도 오답 엔진이 시험지·해설지·복습지를 연다 (학생·원본 문항 식별, 인쇄 준비까지)', async t => {
  const launched = await launch();
  if (!launched.browser) {
    assert.ok(process.env.ARCHIVE_ONE_ITEM_REQUIRE_BROWSER !== '1', 'Chrome required: ' + launched.reason);
    t.skip('NOT_RUN: ' + launched.reason);
    return;
  }
  const { browser } = launched;
  const server = await serve();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const cases = [
    { mode: 'exam', extra: '', boxes: 8, expected: ['김가나|4|4|본문|MATH_TYPESET_ERROR'] },
    { mode: 'sol', extra: '', boxes: 8, expected: ['김가나|2|2|해설|MATH_TYPESET_ERROR', '김가나|4|4|본문|MATH_TYPESET_ERROR', '김가나|6|6|해설|MATH_UNRENDERED', '이다라|1|2|해설|MATH_TYPESET_ERROR'] },
    { mode: 'review', extra: '', boxes: 8, expected: ['김가나|2|2|해설|MATH_TYPESET_ERROR', '김가나|4|4|본문|MATH_TYPESET_ERROR', '김가나|6|6|해설|MATH_UNRENDERED', '이다라|1|2|해설|MATH_TYPESET_ERROR'] },
    { mode: 'exam', extra: '&runtime=legacy', boxes: 8, expected: ['김가나|4|4|본문|MATH_TYPESET_ERROR'] },
    { mode: 'sol', extra: '&runtime=legacy', boxes: 8, expected: ['김가나|2|2|해설|MATH_TYPESET_ERROR', '김가나|4|4|본문|MATH_TYPESET_ERROR', '김가나|6|6|해설|MATH_UNRENDERED', '이다라|1|2|해설|MATH_TYPESET_ERROR'] }
  ];
  try {
    for (const row of cases) {
      const label = `${row.mode}${row.extra}`;
      const { context, page, outcome, errors } = await open(browser, origin, payloadFor(origin, true), row.mode, row.extra);
      assert.equal(outcome.ok, true, `${label}: whole render must not fail (${JSON.stringify(outcome)})`);
      const view = await inspect(page);
      assert.equal(view.status, 'ready', label);
      assert.ok(view.pages > 0, label);
      assert.equal(view.merror, 0, `${label}: no raw MathJax error left`);
      assert.deepEqual(keyOf(view.diagnostics), row.expected.slice().sort(), label);
      assert.ok(view.diagnostics.every(entry => entry.file === FAULT), `${label}: diagnostics name the source file`);
      assert.equal(view.markers.length, row.expected.length, label);
      assert.ok(view.markers.every(marker => /수식 오류|수식 변환 안 됨/.test(marker.text)), `${label}: marker label`);
      assert.ok(view.markers.some(marker => /boxed\{k&=-4\}/.test(marker.text)), `${label}: TeX source stays visible`);
      assert.equal(view.noticeVisible, true, `${label}: notice band`);
      assert.match(view.noticeText, /김가나/, label);
      assert.match(view.noticeText, /원본 render-one-item-fault \d번/, label);
      assert.ok(view.mathContainers > 0 && view.otherMath, `${label}: other questions' math still renders`);
      assert.ok(view.boxes >= row.boxes, `${label}: every question keeps its box (${view.boxes})`);
      assert.deepEqual(errors, [], label);
      // 인쇄 준비: 표식이 붙은 채로 인쇄 사전 점검을 지나 print()까지 간다
      const printed = await page.evaluate(async () => ({ result: await window.clinicSafePrint('browser'), calls: window.__printCalls || 0 }));
      assert.deepEqual(printed, { result: { ok: true }, calls: 1 }, `${label}: print reaches window.print`);
      if (!row.extra) {
        // 쪽 안 모드 전환(스냅숏 경로)에서도 그 모드에 맞는 진단으로 바뀐다
        const switched = await page.evaluate(async () => {
          const out = [];
          for (const mode of ['exam', 'sol']) { const r = await window.switchMode(mode); out.push([mode, r?.ok !== false, (window.apRenderDiagnostics || []).length]); }
          return out;
        });
        assert.deepEqual(switched, [['exam', true, 1], ['sol', true, 4]], `${label}: mode switch`);
        // 띠를 누르면 그 표식으로 이동·강조한다
        await page.click('#ap-render-notice .ap-render-notice__item >> nth=0');
        assert.equal(await page.evaluate(() => document.querySelectorAll('.ap-math-error--flash').length), 1, label);
        // 띠는 인쇄되지 않고 표식은 인쇄된다
        await page.emulateMedia({ media: 'print' });
        assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById('ap-render-notice')).display), 'none');
        assert.ok(await page.evaluate(() => document.querySelectorAll('#print-area .ap-math-error').length > 0));
      }
      await context.close();
    }
  } finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
});

test('오류가 없는 오답지에는 표식·띠·진단이 없고 그대로 열린다', async t => {
  const launched = await launch();
  if (!launched.browser) {
    assert.ok(process.env.ARCHIVE_ONE_ITEM_REQUIRE_BROWSER !== '1', 'Chrome required: ' + launched.reason);
    t.skip('NOT_RUN: ' + launched.reason);
    return;
  }
  const { browser } = launched;
  const server = await serve();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const payload = {
    mode: 'student', className: '테스트반', createdDate: '2026-11-23', options: { pageBreakByStudent: true },
    students: [{ studentName: '김가나', wrongItems: [1, 3, 5].map(n => ({ archiveFile: FAULT, questionNo: n, examTitle: '시험' })) }]
  };
  try {
    for (const mode of ['exam', 'sol', 'review', 'ans']) {
      const { context, page, outcome } = await open(browser, origin, payload, mode);
      assert.equal(outcome.ok, true, mode);
      const view = await inspect(page);
      assert.deepEqual(view.diagnostics, [], mode);
      assert.equal(view.markers.length, 0, mode);
      assert.equal(view.noticeVisible, false, mode);
      assert.equal(await page.evaluate(() => document.querySelectorAll('[data-ap-math-error]').length), 0, mode);
      assert.ok(view.pages > 0, mode);
      await context.close();
    }
  } finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
});

test('학생의 보관함 조합 시험 오답은 배정별 저장 문항으로 복원하고 다른 학생의 배정은 조회하지 않는다', async t => {
  const launched = await launch();
  if (!launched.browser) {
    assert.ok(process.env.ARCHIVE_ONE_ITEM_REQUIRE_BROWSER !== '1', 'Chrome required: ' + launched.reason);
    t.skip('NOT_RUN: ' + launched.reason);
    return;
  }
  const { browser } = launched;
  const server = await serve();
  const origin = `http://127.0.0.1:${server.address().port}`;
  const worker = 'https://ap-math-os-v2612.js-pdf.workers.dev';
  const ids = ['round-1', 'round-2', 'round-3'];
  const items = ids.map((assignmentId, index) => {
    const archiveFile = `MIXED:${assignmentId}`;
    return { archiveFile, displayArchiveFile: archiveFile, questionNo: 1,
      examTitle: `모의고사 ${index + 1}회`, sourceOriginRefs: [{ assignmentId, archiveFile, orderNo: 1 }] };
  });
  try {
    for (const ownPacket of [true, false]) {
      const context = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 390, height: 844 } });
      const reads = [];
      let pseudoFileRequests = 0;
      await context.addInitScript(own => localStorage.setItem('APMATH_STUDENT_PORTAL_SESSION',
        JSON.stringify({ student_id: own ? 's1' : 'different-student', student_token: 'fixture' })), ownPacket);
      await context.route('**/*', route => {
        const req = route.request(), url = new URL(req.url());
        if (url.origin === origin) {
          if (/MIXED%3A/i.test(url.pathname)) pseudoFileRequests++;
          return route.continue();
        }
        const json = payload => route.fulfill({ json: payload, headers: { 'access-control-allow-origin': '*' } });
        if (url.origin === worker && url.pathname === '/api/wrong-clinics/packet/TEST_ONLY') {
          return json({ success: true, payload: { mode: 'student', students: [{
            studentId: 's1', studentName: '가상 학생',
            wrongItems: ownPacket ? items : [{ archiveFile: FAULT, questionNo: 1 }, ...items],
          }] } });
        }
        if (url.origin === worker && url.pathname === '/api/student-portal/exams') {
          const id = url.searchParams.get('assignment_id');
          reads.push({ id, student: url.searchParams.get('student_id'), token: req.headers()['x-student-token'] });
          const question = { content: `저장 문항 ${id}`, answer: '1', solution: '정해진 풀이' };
          return json({ success: true, exams: [{ assignment_id: id, is_submitted: 1, archive_file: `MIXED:${id}`,
            question_count: 1, mixed_payload_json: JSON.stringify({ questions: [question] }) }] });
        }
        return route.abort();
      });
      const page = await context.newPage();
      await page.goto(`${origin}/apmath/wrong_print_engine.html?packet=TEST_ONLY&mode=exam&studentReview=1&fit=screen&prewarm=0`);
      await page.waitForFunction(() => ['ready', 'partial', 'error'].includes(document.getElementById('clinic-render-status')?.dataset.status));
      const view = await inspect(page);
      assert.equal(pseudoFileRequests, 0);
      assert.equal(view.status, ownPacket ? 'ready' : 'partial');
      assert.equal(view.printDisabled, !ownPacket);
      if (ownPacket) {
        assert.deepEqual(reads.sort((a, b) => a.id.localeCompare(b.id)), ids.map(id => ({ id, student: 's1', token: 'fixture' })));
        assert.deepEqual(await page.locator('#print-area .q-content').allTextContents(), ids.map(id => `저장 문항 ${id}`));
      } else {
        assert.deepEqual(reads, []);
        assert.equal(await page.locator('#print-area .sol-load-warn').count(), items.length);
        assert.equal(view.boxes, items.length + 1);
      }
      await context.close();
    }
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
});
