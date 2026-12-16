'use strict';
// AP_CHROME=/path/to/chrome node tests/question-quality-browser.cjs
// Run with Playwright and Worker devDependencies. Every request is fulfilled
// from this checkout, dispatched to the isolated D1 Worker or blocked.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.AP_PLAYWRIGHT_MODULE || 'playwright');
const { root, fixture, assignment, classId, uid, file, endpoint } = require('./fixtures/question-quality.cjs');
const output = process.env.AP_QUALITY_EVIDENCE || path.join(require('node:os').tmpdir(), 'ap-quality-browser');
const origin = 'http://127.0.0.1:8747';
const prefix = '/AP------/';
const screens = [[1440,900],[820,1180],[390,844]];
const errors = [];
const writes = [];
fs.mkdirSync(output, { recursive:true });

async function open(worker, role, width, height) {
  const context = await browser.newContext({viewport:{width,height}, hasTouch:width<1000, isMobile:width<500,
    serviceWorkers:'block', locale:'ko-KR', timezoneId:'Asia/Seoul' });
  await context.addInitScript(({origin,session}) => {
    if (location.origin !== origin) return;
    localStorage.setItem('APMATH_STUDENT_INSTALL_DISMISSED_AT',String(Date.now()));
    if (session) localStorage.setItem('APMATH_SESSION',JSON.stringify(session));
  }, { origin, session:role === 'admin' ? worker.admin : role === 'teacher' ? worker.teacherSession : null });
  await context.route('**/*', async route => {
    const request = route.request(), url = new URL(request.url()), method = request.method();
    if (url.hostname === 'ap-math-os-v2612.js-pdf.workers.dev' && url.pathname.startsWith('/api/')) {
      const cors = {'access-control-allow-origin':origin,'access-control-allow-headers':'*',
        'access-control-allow-methods':'GET,POST,OPTIONS'};
      if (method === 'OPTIONS') {
        cors['access-control-allow-headers'] = request.headers()['access-control-request-headers'] || '*';
        return route.fulfill({status:204,headers:cors});
      }
      const opts = { method, headers:{...request.headers()} };
      delete opts.headers.host; delete opts.headers['content-length'];
      const routeName = url.pathname.slice(5);
      if (method !== 'GET') {
        opts.body = request.postDataBuffer();
        writes.push({role,routeName});
      }
      const res = await worker.request(routeName + url.search, opts);
      const body = Buffer.from(await res.arrayBuffer());
      if (!res.ok) errors.push([role,routeName,res.status]);
      if (role === 'student' && routeName === endpoint)
        assert.deepEqual(Object.keys(JSON.parse(body)).sort(),['duplicate','success']);
      return route.fulfill({status:res.status,headers:{...Object.fromEntries(res.headers),...cors},body});
    }
    if (url.origin === origin && method === 'GET' && url.pathname.startsWith(prefix)) {
      const rel = decodeURIComponent(url.pathname.slice(prefix.length));
      const full = path.resolve(root,rel+(rel.endsWith('/')?'index.html':''));
      if (full.startsWith(root+path.sep) && fs.existsSync(full) && fs.statSync(full).isFile()) return route.fulfill({path:full});
      return route.fulfill({status:404});
    }
    return route.abort('blockedbyclient');
  });
  const page = await context.newPage();
  page.setDefaultTimeout(9000);
  page.on('pageerror', error => errors.push([role,error.message]));
  await page.goto(origin+prefix+(role==='student'?'apmath/student/':'apmath/index.html'));
  if (role === 'student') {
    await page.locator('#student-name').fill(worker.identity.name);
    await page.locator('#student-pin').fill(worker.identity.pin);
    await page.locator('#login-btn').click();
    await page.locator('[data-portal-feature="exams"]').click();
    await page.locator('[data-assignment-id="'+assignment+'"] .score-open').click();
    await page.locator('.recorded-score').waitFor();
  } else {
    await page.waitForFunction(() => typeof state !== 'undefined' && state.db?.classes?.length);
    if (role === 'teacher') {
      await page.evaluate(id => openExamWorkspace(id), classId);
      await page.locator('.wsx-exam-item:has([data-visibility-badge="'+assignment+'"])').click();
    } else await page.evaluate(() => openAdminOperationMenu());
  }
  return page;
}

async function capture(page, name) {
  const box = page.locator('dialog.qq-dialog[open]');
  const geometry = await box.evaluate(el => {
    const r = el.getBoundingClientRect();
    return [el.clientWidth,el.scrollWidth,r.x,r.right,innerWidth,r.height,innerHeight];
  });
  const [content,scroll,left,right,width,height,available] = geometry;
  assert.ok(scroll <= content+1 && left>=0 && right<=width+1 && height<=available+1, name+' '+geometry);
  await page.screenshot({ path:path.join(output,name+'.png'),animations:'disabled' });
}

async function send(page, role, width, category, duplicate=false) {
  await page.getByRole('button',{name:'문항 오류 신고',exact:true}).click();
  const dialog = page.locator('dialog.qq-dialog[open]');
  await dialog.locator('[name="number"]').selectOption('2');
  await dialog.locator('[name="category"]').selectOption(category);
  if (!duplicate) await capture(page,role+'-'+width);
  await dialog.getByRole('button',{name:'신고 보내기'}).click();
  await dialog.getByText(duplicate?'이미 접수한 신고예요.':'신고를 접수했어요.',{exact:false}).waitFor();
  await dialog.getByRole('button',{name:'닫기'}).click();
}

let browser;
async function run() {
  const worker = await fixture();
  browser = await chromium.launch({executablePath:process.env.AP_CHROME,headless:true});
  console.log('Chrome',browser.version());
  try {
    for (const [index,[width,height]] of screens.entries()) {
      const category = ['answer','condition','similar_link'][index];
      const student = await open(worker,'student',width,height);
      await send(student,'student',width,category);
      await send(student,'student',width,category,true);
      await student.context().close();
      const teacher = await open(worker,'teacher',width,height);
      await send(teacher,'teacher',width,category);
      await teacher.context().close();
      const admin = await open(worker,'admin',width,height);
      await admin.getByRole('button',{name:/문항 신고 관리/}).click();
      const dialog = admin.locator('dialog.qq-dialog[open]');
      await dialog.getByText('2건 묶음',{exact:true}).waitFor();
      await capture(admin,'admin-'+width);
      await dialog.locator('summary').click();
      const bundle = await dialog.locator('pre').innerText();
      assert.ok(bundle.includes(uid(2)) && bundle.includes(file) && !bundle.includes(worker.identity.id));
      await capture(admin,'admin-detail-'+width);
      await dialog.locator('[data-qq-next="review"]').click();
      await dialog.getByText(/검토 중 상태로 기록/).waitFor();
      await dialog.locator('select').selectOption('review');
      await dialog.locator('[data-qq-next="correction"]').click();
      await dialog.getByText(/교정 의뢰 상태로 기록/).waitFor();
      await dialog.locator('select').selectOption('correction');
      await dialog.locator('[data-qq-next="verified"]').click();
      await dialog.getByText(/SHA 40자리를 입력/).waitFor();
      await dialog.locator('input[name="commit"]').fill('c'.repeat(40));
      await dialog.locator('[data-qq-next="verified"]').click();
      await dialog.getByText(/검수 완료 상태로 기록/).waitFor();
      await admin.context().close();
      console.log('Student ×2 + teacher = two independent reports; real-admin review lifecycle',width+'x'+height);
    }
    assert.equal((await worker.db.prepare("SELECT COUNT(*) n FROM question_quality_cases WHERE state='verified' AND revision=3 AND reports=2").first()).n,3);
    assert.deepEqual(writes.filter(e => !['student-portal/auth',endpoint,endpoint+'/status'].includes(e.routeName)),[]);
    assert.deepEqual(errors,[]);
  } catch(error) {
    for (const ctx of browser.contexts()) for (const page of ctx.pages()) {
      await page.screenshot({path:path.join(output,'failure.png')}).catch(()=>{});
      console.error((await page.locator('body').innerText()).slice(-400));
    }
    console.error('Local errors',errors); throw error;
  } finally {
    await browser.close();
    await worker.dispose();
  }
}
run().catch(error=>{console.error(error);process.exitCode=1;});
