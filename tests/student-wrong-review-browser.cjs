'use strict';

// Real Chrome, unmodified portal/APMS + Worker, isolated Miniflare D1.
// npm ci in apmath/worker-backup/worker; install Playwright and Chrome separately.
// AP_CHROME=/path/to/chrome node tests/student-wrong-review-browser.cjs --output=/tmp/qa
// --baseline runs only against the old checkout to reproduce the original two bugs.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.AP_PLAYWRIGHT_MODULE || 'playwright');
const { fixture, release, assignment, classId, direct, closed, types, uid } = require('./fixtures/student-wrong-review.cjs');

const arg = key => process.argv.find(v => v.startsWith('--' + key + '='))?.slice(key.length + 3);
const root = path.resolve(arg('source-root') || path.join(__dirname, '..'));
const output = path.resolve(arg('output') || path.join(require('node:os').tmpdir(), 'student-review-qa'));
const baseline = process.argv.includes('--baseline');
const origin = 'http://127.0.0.1:18711';
const prefix = '/AP------/';
const home = origin + prefix + 'apmath/student/';
const api = require(path.join(root, 'archive/archive-data-delivery.js'));
const report = {
  revision: arg('revision') || null, baseline, passed: false, startedAt: new Date().toISOString(),
  isolation: 'Synthetic assignment and archive release. Full local Worker + D1. No live requests or student accounts.',
  checks: [], captures: [], requests: [], artifacts: [], errors: []
};
const check = message => { report.checks.push(message); console.log(message); };
const json = value => JSON.stringify(value, null, 2);
fs.mkdirSync(output, { recursive: true });

async function capture(page, name) {
  const geometry = await page.evaluate(() => ({ width: innerWidth, height: innerHeight, scrollWidth: document.documentElement.scrollWidth }));
  await page.screenshot({ path: path.join(output, name + '.png'), animations: 'disabled' });
  report.captures.push({ name, ...geometry });
  if (name !== 'failure') assert.ok(geometry.scrollWidth <= geometry.width + 1, name + ': layout exceeds viewport');
}

async function portal(browser, worker, state, { mobile = false, tablet = false, teacher = false, preview = false, future = false } = {}) {
  const ctx = await browser.newContext({ viewport: tablet ? {width:820,height:1180} : mobile ? {width:390,height:844} : {width:1440,height:900},
    serviceWorkers: 'block', locale: 'ko-KR', timezoneId:'Asia/Seoul', isMobile: mobile || tablet, hasTouch: mobile || tablet });
  const client = preview ? 'preview' : teacher ? 'teacher' : tablet ? 'tablet' : mobile ? 'mobile' : 'desktop';
  await ctx.addInitScript(({ origin, teacherSession }) => {
    if (location.origin !== origin) return;
    localStorage.setItem('APMATH_STUDENT_INSTALL_DISMISSED_AT', String(Date.now()));
    if (teacherSession) localStorage.setItem('APMATH_SESSION', JSON.stringify(teacherSession));
  }, {origin, teacherSession: teacher || preview ? worker.teacherSession : null});
  // No route.continue(): even an unexpected third-party request never escapes.
  await ctx.route('**/*', async route => {
    const req = route.request(), url = new URL(req.url()), method = req.method();
    const headers = { 'access-control-allow-origin':'*', 'access-control-allow-headers':'*', 'access-control-allow-methods':'*' };
    if (url.hostname === 'ap-math-os-v2612.js-pdf.workers.dev' && url.pathname.startsWith('/api/')) {
      if (method === 'OPTIONS') return route.fulfill({ status:204, headers });
      const options = { method, headers: { ...req.headers() } };
      delete options.headers.host; delete options.headers['content-length'];
      if (method !== 'GET' && method !== 'HEAD') options.body = req.postDataBuffer();
      const endpoint = url.pathname.slice(5);
      const res = await worker.request(endpoint + url.search, options);
      const body = Buffer.from(await res.arrayBuffer());
      const info = { client, endpoint, method, status: res.status };
      if (res.ok && endpoint === 'student-portal/wrong-review') {
        const reply = JSON.parse(body);
        if (method === 'GET') info.events = reply.events.length;
        else {
          const ids = reply.event_ids || [];
          if (state.dropReceipt) {
            state.dropReceipt = false;
            state.pendingIds = ids;
            info.dropReceipt = true;
            report.requests.push(info);
            return route.abort('failed'); // D1 committed, but the student's connection dropped before ACK.
          }
          if (state.pendingIds?.length && state.pendingIds.every(id => ids.includes(id))) state.replayed = true;
        }
      }
      if (res.ok && teacher) {
        if (endpoint === 'exam-sessions/by-class') {
          const data = JSON.parse(body);
          if (url.searchParams.get('assignment') === assignment) state.byClass = data;
          if (!url.searchParams.has('assignment')) state.byList = data.assignments?.find(a => a.id === assignment);
        }
        if (endpoint === 'students/' + worker.identity.id + '/detail-data') state.byStudent = JSON.parse(body);
      }
      report.requests.push(info);
      if (!res.ok) report.errors.push({ ...info, message:body.toString('utf8').slice(0,200) });
      return route.fulfill({status:res.status,headers:{...Object.fromEntries(res.headers),...headers},body});
    }
    if (!['GET','HEAD'].includes(method)) {
      report.errors.push('Unexpected non-API write: ' + url.pathname);
      return route.abort('blockedbyclient');
    }
    if (url.href.startsWith(api.R2_BASE)) {
      const object = state.release.objects.get(url.href);
      if (!object) return route.fulfill({status:404,headers});
      if (object.logical === state.unavailable) {
        report.artifacts.push({logical:object.logical,rounds:state.release.rounds,status:503});
        return route.fulfill({status:503,headers});
      }
      report.artifacts.push({logical:object.logical,rounds:state.release.rounds});
      return route.fulfill({headers, body:object.body, contentType:object.contentType});
    }
    if (url.origin === origin && url.pathname.startsWith(prefix)) {
      const relative = decodeURIComponent(url.pathname.slice(prefix.length));
      if (relative === api.DESCRIPTOR) return route.fulfill({json:state.release.descriptor});
      if (api.isPublicDataPath(relative)) {
        report.errors.push('Public data reader bypassed: ' + relative);
        return route.fulfill({status:404});
      }
      const file = path.resolve(root,relative + (relative.endsWith('/') ? 'index.html' : ''));
      if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({status:404});
      return route.fulfill({path:file,headers:{'cache-control':'no-store'}});
    }
    // Never pretend an optional, offline CDN script (e.g. Chart.js) actually initialized.
    return route.abort('blockedbyclient');
  });
  const page = await ctx.newPage();
  state.page = page;
  page.setDefaultTimeout(12000);
  page.on('pageerror', e => report.errors.push(e.message));
  if (future) await page.clock.setFixedTime(new Date(Date.now() + 8*86400000));
  await page.goto(teacher ? origin + prefix + 'apmath/index.html' :
    preview ? home + '?teacher_preview=1&student_id=' + worker.identity.id : home);
  if (!teacher && !preview) {
    await page.locator('#student-name').fill(worker.identity.name);
    await page.locator('#student-pin').fill(worker.identity.pin);
    await page.locator('#login-btn').click();
    await page.locator('[data-portal-feature="exams"]').waitFor();
  }
  return page;
}

async function submit(page) {
  await page.locator('[data-portal-feature="exams"]').click();
  await page.locator('[data-assignment-id="' + assignment + '"] [onclick*="renderOmrInput"]').first().click();
  for (const no of [1, 2]) await page.locator('[data-omr-no="' + no + '"]').click();
  await page.getByRole('button',{name:'제출 확인',exact:true}).click();
  await page.getByRole('dialog',{name:'제출 전 확인'}).getByRole('button',{name:'OMR 제출',exact:true}).click();
  await page.locator('.recorded-score').waitFor();
  assert.match(await page.locator('.recorded-score').innerText(),/50\s*점/);
  assert.match(await page.locator('.recorded-wrongs').innerText(), /오답 2개/);
  check('Isolated student logged in and submitted wrong numbers 1, 2 of 4: 50 points');
}

async function notebook(page, restored = false) {
  await page.locator('[data-portal-feature="wrong-notebook"]').click();
  await page.locator('[data-notebook-cards] .ss-card.is-ready').first().waitFor();
  assert.match(await page.locator('[data-notebook-status]').textContent(), /2개/);
  assert.equal(await page.locator('[data-notebook-cards] .ss-card.is-ready').count(), 2);
  if (!restored) assert.equal(await page.locator('[data-notebook-cards] .ss-solution:visible').count(), 0);
}

async function answer(card, choice = 2, { keyboardAndDoubleClick = false } = {}) {
  assert.equal(await card.locator('.ss-answer').isVisible(), false);
  assert.equal(await card.locator('.ss-solution').isVisible(), false);
  if (choice === 0) await card.locator('[data-ss-act="unknown"]').click();
  else if (await card.getAttribute('data-mode') === 'sub') {
    await reveal(card);
    await card.locator('[data-ss-act="judge-c"]').click();
  } else if (keyboardAndDoubleClick) {
    await card.locator('.choice-item[data-choice="' + choice + '"]').press('Enter');
    await card.locator('[data-ss-act="grade"]').dblclick();
  } else {
    await card.locator('.choice-item[data-choice="' + choice + '"]').click();
    await card.locator('[data-ss-act="grade"]').click();
  }
  await card.locator('.ss-solution').waitFor();
  assert.equal(await card.getAttribute('data-state'), choice === 2 ? 'c' : choice === 0 ? 'u' : 'w');
  assert.match(await card.locator('.ss-solution').innerText(), /두 수를 더하면/);
}

async function reveal(card) {
  assert.equal(await card.locator('.ss-solution').isVisible(), false);
  await card.locator('[data-ss-act="done"]').click();
  await card.locator('.ss-solution').waitFor();
  assert.equal(await card.getAttribute('data-state'),'review');
  assert.equal(await card.locator('.ss-result').isVisible(),false);
}

async function firstTwoSets(page) {
  await page.locator('[onclick*="openSelfStudySimilar"]').first().click();
  await page.locator('.ss-card.is-ready').first().waitFor();
  const stems = await page.locator('.ss-stem').allInnerTexts();
  assert.equal(stems.length, 4);
  assert.equal(stems.filter(s => s.includes('연결유사1')).length, 2);
  assert.equal(stems.filter(s => s.includes('연결유사2')).length, 2);
  await page.getByRole('button',{name:'다른 유사 문항 더 풀기'}).click();
}

async function before(page) {
  await firstTwoSets(page);
  await page.locator('.ss-stem').filter({hasText:'세부유형'}).first().waitFor();
  const more = await page.locator('.ss-stem').allInnerTexts();
  assert.ok(!more.some(s => s.includes('연결유사3') || s.includes('미제출보호')));
  check('Baseline reproduced: after 2 direct matches per wrong question, More skipped registered direct set 3');
  await capture(page,'before-third-skipped');
  await page.goto(home);
  await notebook(page);
  const start = report.requests.length;
  await answer(page.locator('[data-notebook-cards] .ss-card').first());
  await capture(page,'before-notebook');
  await page.goto(home);
  await notebook(page);
  assert.ok(!report.requests.slice(start).some(r => r.method === 'POST'));
  assert.equal(await page.locator('.ss-card[data-state="c"]').count(),0);
  check('Baseline reproduced: direct notebook answer was neither written nor restored');
}

async function scoreSnapshot(worker) {
  const marks = await worker.db.prepare('SELECT * FROM exam_sessions WHERE assignment_id=? AND student_id=?')
    .bind(assignment,worker.identity.id).all();
  assert.equal(marks.results.length, 1);
  const mark = marks.results[0];
  assert.equal(mark.score, 50);
  const {results} = await worker.db.prepare('SELECT question_id FROM wrong_answers WHERE session_id=? ORDER BY question_id')
    .bind(mark.id).all();
  const wrongs = results.map(row => Number(row.question_id));
  assert.deepEqual(wrongs,[1,2]);
  const paper = await worker.db.prepare('SELECT * FROM class_exam_assignments WHERE id=?').bind(assignment).first();
  return { mark, wrongs, paper };
}

async function verifyAttempts(worker, originalScore) {
  const { results } = await worker.db.prepare('SELECT * FROM student_wrong_review_events ORDER BY seq').all();
  assert.equal(results.length, new Set(results.map(row=>row.event_id)).size);
  for (const row of results) {
    assert.equal(row.student_id, worker.identity.id);
    assert.equal(row.assignment_id, assignment);
    assert.equal(row.session_id, originalScore.mark.id);
    assert.equal(row.source_uid, uid(0,row.original_no));
    assert.notEqual(row.question_uid, uid(5), 'held linked question must never be started');
  }
  const attempts = results.filter(row => ['correct','wrong','unknown'].includes(row.outcome));
  const recorded = attempts.map(row => [row.original_no,row.kind,row.question_uid,row.outcome]);
  const a = (set, result, no = 1) => [no, set === 0 ? 'original' : Number.isInteger(set) ? 'direct' : set, uid(set,no), result];
  assert.deepEqual(recorded, [
    a(0,'wrong'),a(0,'wrong'),a(0,'correct'),a(1,'unknown'),a(1,'correct'),a(0,'correct',2),a(1,'correct',2),
    ...[2,3,4,'tpl','pt'].map(set=>a(set,'correct'))
  ]);
  assert.deepEqual(new Set(attempts.map(row=>JSON.parse(row.body).mode)),new Set(['batch','single']));
  assert.deepEqual(await scoreSnapshot(worker),originalScore);
  report.attempts = { count:attempts.length, uniqueEvents:new Set(results.map(r=>r.event_id)).size,
    originalScore:originalScore.mark.score, originalWrongs:originalScore.wrongs };
  check('D1: exact ordered 12 attempts, no attempt on resume/view/switch, unchanged assignment, exam session and wrong numbers');
}

function verifySummary(text) {
  assert.match(text,/원본 재해결 1번, 2번/);
  assert.match(text,/유사문항 6회 중 5회 정답/);
  assert.match(text,/같은 풀이 1회 중 1회 정답/);
  assert.match(text,/같은 유형 1회 중 1회 정답/);
  assert.match(text,/새 문항 첫 시도 7회 중 6회 정답/);
  assert.match(text,/반복 오답 1번/);
  assert.match(text,/모름 1회\(오답 제외\)/);
}

async function synced(page) {
  await page.locator('[data-review-sync]').filter({hasText:'다른 기기에서도 이어서'}).waitFor();
}

async function guided(page, text) {
  const card = page.locator('.review-content .ss-card.is-ready');
  await card.locator('.ss-stem').filter({hasText:text}).waitFor();
  assert.equal(await card.count(), 1);
  return card;
}

async function after(browser,worker,state,page) {
  const originalScore = await scoreSnapshot(worker);
  await firstTwoSets(page);
  await page.locator('.ss-stem').filter({hasText:'연결유사3 2번'}).waitFor();
  const more = await page.locator('.ss-stem').allInnerTexts();
  assert.equal(more.filter(text=>text.includes('연결유사3')).length,2);
  assert.ok(!more.some(text=>text.includes('미제출보호')));
  await capture(page,'desktop-third-restored');
  check('Same exam-result More button as baseline now includes both eligible direct set 3 exercises');
  await retryAndSwitch(worker, state, page);
  await resumeAndPractice(browser, worker, state);
  await newReleaseAndFallback(browser, worker, state);
  await examAndClinic(browser, worker, state);
  await scheduledRevisit(browser, worker, state);
  await verifyAttempts(worker, originalScore);
  await teacherSummary(browser, worker, state);
}

async function retryAndSwitch(worker, state, page) {
  await page.goto(home);
  await notebook(page);
  await synced(page);
  await capture(page, 'desktop-first-notebook');
  const shortAnswer = page.locator('[data-notebook-cards] .ss-card').filter({hasText:'원문 2번'});
  await reveal(shortAnswer);
  await synced(page);
  const events = await worker.db.prepare('SELECT original_no,outcome,body FROM student_wrong_review_events').all();
  assert.deepEqual(events.results.map(e=>[e.original_no,e.outcome,JSON.parse(e.body).explanation_viewed]),
    [[2,'viewed',true]]);
  assert.match(await page.locator('.review-content').innerText(), /원본 재해결 0개.*새 문제 첫 시도 정답 0개/);
  check('Opened a written solution without self-marking: one view, zero attempts or successes');
  const ordinary = page.locator('[data-notebook-cards] .ss-card').filter({hasText:'원문 1번'});
  state.dropReceipt = true;
  await answer(ordinary, 1, {keyboardAndDoubleClick:true});
  await page.locator('[data-review-sync-retry]').click();
  await synced(page);
  assert.ok(state.replayed);
  assert.equal((await worker.db.prepare("SELECT count(*) AS n FROM student_wrong_review_events WHERE outcome='wrong'").first()).n,1);
  check('Keyboard answer + double-click persisted once even when Chrome lost its receipt and retried the same event');
  await ordinary.locator('[data-ss-why="concept"]').click();
  await synced(page);
  assert.equal(await page.locator('[data-review-mode]').inputValue(), 'batch');
  await page.locator('[data-review-start]').click();
  const original = await guided(page, '원문 1번');
  assert.match(await page.locator('.review-content .section-title').first().innerText(), /1\s*\/\s*2/);
  await answer(original, 1);
  await original.locator('[data-ss-why="concept"]').click();
  await page.locator('[data-review-support]').waitFor();
  await capture(page, 'desktop-repeat-wrong');
  await original.locator('[data-ss-act="retry"]').click();
  await answer(original);
  await page.locator('[data-review-next]').click();
  await guided(page, '연결유사1 1번');
  await synced(page);
  check('Batch reviewed original Q1, repeated wrong, explanation, retry, and direct set 1');

  await page.locator('[data-review-stop]').click();
  await page.locator('[data-review-mode]').selectOption('single');
  await page.locator('[data-review-start]').click();
  await guided(page, '연결유사1 1번');
  assert.match(await page.locator('.review-content .section-title').first().innerText(), /1\s*\/\s*1/);
  await synced(page);
  await page.context().close();
  check('Switching from batch to focus continued the same unattempted direct exercise');
}

async function resumeAndPractice(browser, worker, state) {
  const mobile = await portal(browser, worker, state, {mobile:true});
  await notebook(mobile, true);
  await synced(mobile);
  assert.ok(report.requests.some(r => r.client === 'mobile' && r.endpoint === 'student-portal/wrong-review' && r.events > 0));
  assert.match(await mobile.locator('[data-review-start]').innerText(), /이어서/);
  assert.equal(await mobile.locator('[data-notebook-cards] .ss-card[data-state="c"]').count(), 1);
  await capture(mobile,'mobile-resume');
  await mobile.locator('[data-review-mode]').selectOption('single');
  await mobile.locator('[data-review-start]').click();
  const direct1 = await guided(mobile,'연결유사1 1번');
  await answer(direct1, 0);
  assert.match(await direct1.locator('.ss-result').innerText(), /모르겠어요/);
  assert.doesNotMatch(await direct1.locator('.ss-why').innerText(), /왜 틀렸나요/);
  await direct1.locator('.ss-solution').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  await capture(mobile, 'mobile-unknown');
  await direct1.locator('[data-ss-act="retry"]').press('Enter');
  assert.equal(await direct1.locator('[data-choice="1"]').evaluate(el => document.activeElement === el), true);
  await answer(direct1);
  await mobile.locator('[data-review-next]').click();
  await mobile.locator('[data-review-continue]').click();
  check('Clean mobile context restored the server attempt; unknown and correct retry saved separately');
  await answer(await guided(mobile,'원문 2번'));
  await mobile.locator('[data-review-next]').click();
  await answer(await guided(mobile,'연결유사1 2번'));
  await mobile.locator('[data-review-next]').click();
  await mobile.locator('.review-heading').filter({hasText:'오늘 복습을 마쳤어요'}).waitFor();
  assert.match(await mobile.locator('.review-content').innerText(), /원본 재해결 2개.*새 문제 첫 시도 정답 1개/);
  await synced(mobile);
  await capture(mobile,'mobile-first-completion');
  check('Both wrong originals complete; only a fresh first-try success counted, next review scheduled');
  await mobile.locator('[data-review-finish]').click();
  await mobile.getByRole('button', {name:'1번 집중 복습'}).click();
  for (const n of [2,3]) {
    if (n === 3) await mobile.locator('[data-review-extra]').click();
    const card = await guided(mobile, '연결유사' + n + ' 1번');
    if (n === 3) {
      await card.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
      await capture(mobile, 'mobile-direct-3');
    }
    await answer(card);
    await mobile.locator('[data-review-next]').click();
    await mobile.locator('[data-review-extra]').waitFor();
  }
  await synced(mobile);
  await mobile.context().close();
  check('Single-question practice served direct 2 and 3 in order before any type fallback');
}

async function newReleaseAndFallback(browser, worker, state) {
  state.release = release(root,5);
  const refreshed = await portal(browser, worker, state);
  await notebook(refreshed,true);
  await synced(refreshed);
  assert.match(await refreshed.locator('.review-content').innerText(), /원본 재해결 2개.*새 문제 첫 시도 정답 3개/);
  await refreshed.getByRole('button', {name:'1번 집중 복습'}).click();
  const d4 = await guided(refreshed,'연결유사4 1번');
  await capture(refreshed,'desktop-direct-4');
  await answer(d4);
  await refreshed.locator('[data-review-next]').click();
  await refreshed.locator('[data-review-extra]').waitFor();
  await synced(refreshed);
  await refreshed.context().close();
  assert.ok(report.artifacts.some(r => r.rounds===5 && r.logical === 'archive/exams/' + direct(4)));
  check('A new content-addressed release preserved all earlier results and offered new direct set 4 first');

  state.unavailable = types + 'index.json';
  const fallbacks = await portal(browser, worker, state, {mobile:true});
  await notebook(fallbacks,true);
  await synced(fallbacks);
  await fallbacks.getByRole('button', {name:'1번 집중 복습'}).click();
  await fallbacks.locator('[data-review-reload]').waitFor();
  assert.ok(report.artifacts.some(r => r.status === 503 && r.logical === state.unavailable));
  assert.doesNotMatch(await fallbacks.locator('.review-content').innerText(), /새 유사 문항이 없어요/);
  await capture(fallbacks,'mobile-index-unavailable');
  state.unavailable = null;
  await fallbacks.locator('[data-review-reload]').click();
  for (const label of ['세부유형', '같은유형']) {
    const card = await guided(fallbacks, label + ' 1번');
    await capture(fallbacks, label === '세부유형' ? 'mobile-template' : 'mobile-type');
    await answer(card);
    await fallbacks.locator('[data-review-next]').click();
    await fallbacks.locator('[data-review-extra]').click();
  }
  await fallbacks.locator('.review-heading').filter({hasText:'새 유사 문항이 없어요'}).waitFor();
  assert.equal(await fallbacks.locator('[data-review-reload]').count(),0);
  await synced(fallbacks);
  await capture(fallbacks,'mobile-exhausted');
  await fallbacks.context().close();
  check('A failed type index offered retry; recovery skipped held direct 5 and pending exam, served TPL then PT, then clean exhaustion');
}

async function examAndClinic(browser, worker, state) {
  const tablet = await portal(browser, worker, state, {tablet:true});
  await notebook(tablet, true);
  await synced(tablet);
  await tablet.locator('.notebook-clinic-entry button').tap();
  await tablet.locator('body[data-student-view="clinic-list"]').waitFor();
  await tablet.locator('.portal-secondary .back-btn').tap();
  await synced(tablet);
  const byExam = tablet.locator('[data-notebook-exams] summary');
  assert.ok((await byExam.boundingBox()).height >= 44);
  await byExam.tap();
  await tablet.locator('[data-notebook-exam-list] a').tap();
  const entry = tablet.locator('[onclick*="openSelfStudyWrong"]').first();
  await entry.waitFor();
  await entry.tap();
  await tablet.locator('.self-study .ss-card.is-ready[data-state="c"]').first().waitFor();
  assert.equal(await tablet.locator('.self-study .ss-card[data-state="c"]').count(), 2);
  await capture(tablet, 'tablet-per-exam');
  await tablet.context().close();
  check('Tablet touch: clinic and back, exam-specific practice restored both original successes');

  const preview = await portal(browser, worker, state, {tablet:true, preview:true});
  await notebook(preview);
  assert.equal(await preview.locator('[data-review-start]').count(), 0);
  await preview.locator('.notebook-clinic-entry button').tap();
  await preview.locator('#unavailable-title').filter({hasText:'오답 클리닉'}).waitFor();
  await preview.context().close();
  const requests = report.requests.filter(r => r.client === 'preview');
  assert.ok(requests.some(r => r.endpoint === 'student-portal/exams' && r.status === 200));
  assert.ok(requests.every(r => r.method === 'GET' && r.endpoint !== 'student-portal/wrong-review'));
  check('Teacher preview: no journal, no student write and no student-only clinic');
}

async function scheduledRevisit(browser, worker, state) {
  const revisit = await portal(browser, worker, state, {mobile: true, future:true});
  await notebook(revisit,true);
  await synced(revisit);
  assert.match(await revisit.locator('.review-content').innerText(), /오늘 복습할 오답 2개/);
  await capture(revisit,'mobile-review-due');
  await revisit.locator('[data-review-start]').click();
  const due = await guided(revisit,'원문 1번');
  assert.equal(await due.locator('.ss-solution').isVisible(), false);
  assert.equal(await due.locator('.ss-answer').isVisible(), false);
  await synced(revisit);
  await revisit.context().close();
  check('Browser clock advanced 8 days; both originals due again, no prior answers exposed');

  // Simulate leaving before a previously solved original is re-answered.
  const back = await portal(browser, worker, state, {tablet:true, future:true});
  await notebook(back, true);
  await synced(back);
  const resume = back.locator('[data-review-start]');
  assert.match(await resume.innerText(), /이어서/);
  await resume.tap();
  await back.locator('.review-content .ss-card.is-ready, .review-content [data-review-original]').first().waitFor();
  await capture(back, 'tablet-resume-due');
  assert.match(await back.locator('.review-content').innerText(), /원문 1번/);
  const original = await guided(back, '원문 1번');
  assert.equal(await original.locator('.ss-solution').isVisible(), false);
  assert.equal(await original.locator('.ss-answer').isVisible(), false);
  await synced(back);
  await back.context().close();
  check('Interrupted due revisit reopened the same original on a new device, not the next exercise or exhaustion');
}

async function teacherSummary(browser, worker, state) {
  assert.ok(!report.requests.some(r => r.client === 'teacher'));
  const p = await portal(browser, worker, state, {teacher:true});
  await p.waitForFunction(()=>typeof state!=='undefined' && state.db?.classes?.length);
  await p.evaluate(id=>openExamWorkspace(id),classId);
  await p.locator('.wsx-exam-item').filter({hasText:'검수중'}).first().click();
  const student = p.locator('.wsx-student[data-sid="'+worker.identity.id+'"]');
  await student.waitFor();
  await p.locator('[data-review-class]').waitFor();
  await student.locator('[data-review-row]').waitFor();
  const summary = await p.locator('[data-review-class]').innerText();
  assert.match(summary,/원본 재해결 1명/);
  assert.match(summary,/반복 오답 1명/);
  assert.match(summary,/시험 성적과 별개/);
  verifySummary(await student.locator('[data-review-row]').innerText());
  assert.match(await student.locator('.wsx-student__score').innerText(),/50\s*점/);
  await p.getByText('데이터 동기화 중...', {exact:true}).first().waitFor({state:'hidden'});
  await capture(p,'teacher-class');
  await Promise.all([
    p.waitForResponse(r => r.url().includes('/detail-data')),
    p.evaluate(id => openStudentDetail(id, {tab:'grade'}), worker.identity.id)
  ]);
  await p.getByRole('button',{name:'원내평가',exact:true}).last().click();
  const line = p.locator('[data-ss-assignment="'+assignment+'"] [data-review-student]');
  await line.waitFor();
  await line.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
  verifySummary(await line.innerText());
  assert.equal(state.byList.review_students,1);
  assert.equal(state.byClass.review_available,true);
  assert.equal(state.byStudent.review_available,true);
  assert.deepEqual(state.byClass.review, state.byStudent.review);
  const rows = state.byStudent.review;
  assert.equal(rows.length,2);
  const row = rows.find(r => r.original_no===1);
  assert.deepEqual([row.original_uid,row.original_attempts,row.practice_attempts,row.fresh_correct,
    row.repeat_wrong,row.unknown_count,row.explanation_viewed,row.last_reason,row.pt,row.tpl],
    [uid(0),3,7,5,true,1,true,'concept','PT_X','TPL_Y']);
  report.teacher = { class:summary, detail:await line.innerText() };
  await capture(p,'teacher-student');
  await p.context().close();
  check('Teacher class rows and student grades agree with D1 (GET only); unknown separate from repeated wrong');
}

async function main() {
  const worker = await fixture(root);
  let browser;
  const state = { release:release(root) };
  try {
    browser = await chromium.launch(process.env.AP_CHROME ? {executablePath:process.env.AP_CHROME} : {channel:'chrome'});
    report.chrome = browser.version();
    const page = await portal(browser,worker,state);
    if (!baseline) {
      await page.locator('[data-portal-feature="wrong-notebook"]').click();
      await page.locator('[data-notebook-body]').filter({hasText:'오늘 복습할 오답이 없어요'}).waitFor();
      assert.equal(await page.locator('[data-review-start]').count(), 0);
      await capture(page, 'desktop-empty');
      await page.locator('.wrong-notebook .back-btn').click();
      check('Empty notebook has no start button until the student submits wrong numbers');
    }
    await submit(page);
    if (baseline) await before(page);
    else await after(browser,worker,state,page);
    assert.equal(report.requests.filter(r => r.endpoint === 'student-portal/omr-submit' && r.method === 'POST').length, 1);
    assert.equal(report.requests.filter(r => r.client === 'teacher' && r.method !== 'GET').length, 0);
    assert.ok(!report.artifacts.some(r => r.logical === 'archive/exams/' + closed), 'protected paper must never load');
    assert.deepEqual(worker.blocked, []);
    assert.deepEqual(report.errors, []);
    report.passed = true;
  } catch (error) {
    if (state.page && !state.page.isClosed()) {
      await capture(state.page, 'failure').catch(() => {});
      console.error((await state.page.locator('body').innerText()).slice(0,900));
    }
    report.failure = error.message;
    console.error(report.errors.slice(0,5)); throw error;
  } finally {
    if (browser) await browser.close();
    await worker.dispose();
    fs.writeFileSync(path.join(output,'report.json'),json(report));
  }
}

main().catch(error => {console.error(error.stack);process.exitCode=1;});
