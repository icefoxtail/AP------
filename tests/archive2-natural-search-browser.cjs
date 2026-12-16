"use strict";
// Manual integration check, real Chrome + local release files. No HTTP server or real accounts.
// Build local shards first: node tools/lib/build-archive2-catalog-shards.mjs --write
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");
const root = path.resolve(process.env.ARCHIVE_SEARCH_SITE || path.join(__dirname, ".."));
const shardDir = "archive/data/archive2-catalog-shards-v1/";
const shards = path.resolve(process.env.ARCHIVE_SEARCH_SHARDS || path.join(root, shardDir));
const file = "original/high/h2/2final/26_금당고_2학기_기말_고2_기하와벡터.js";
const origin = "https://archive-search.invalid";
const legacy = process.argv.includes("--with-selected-exam-route");

async function verifySeries(page, width, exams) {
  await page.goto(origin + "/archive/workspace.html?view=find&material=exam");
  await page.waitForSelector(".exam-row");
  const finder = page.locator("#finder-query");
  await finder.fill("왕운중");
  await finder.press("Enter");
  await page.locator('[data-action="finder-grade"][data-grade="중1"]').click();
  const index = exams.findIndex(e => e.file.endsWith("/26_왕운중_2학기_기말_중1_기출.js"));
  assert.notEqual(index, -1);
  const row = page.locator("article.exam-row").filter({
    has: page.locator('[data-action="source-toggle"][data-exam="' + index + '"]'),
  }).first();
  await row.locator("summary").first().click();
  await row.locator('[data-action="school-trend"]').click();
  await page.locator('[data-trend-start="mock"]:enabled').click();
  const round = n => page.locator('[data-series-round="' + n + '"]').click();
  const action = (key, i, step) => page.locator('#question-list [data-action="' + key + '"]' +
    (i == null ? "" : '[data-index="' + i + '"]') + (step ? '[data-step="' + step + '"]' : ""));
  await round(2);
  assert.equal(await page.locator(".cz-parts").innerText(), "2/5회");
  assert.equal(await page.locator(".cz-bar-count").textContent(), "2/5회 · 23문항");
  for (const [name, label] of [["print", "2회 출력"], ["save-paper", "5회분 전체 저장"]]) {
    for (const scope of ["[data-cz-finish]", ".cz-bar"])
      assert.equal(await page.locator(scope + ' [data-action="' + name + '"]').textContent(), label);
  }
  const menu = page.locator(".cz-bar-more summary");
  if (width < 1000) await menu.click();
  const visibleSave = page.locator((width < 1000 ? ".cz-bar" : "[data-cz-finish]") + ' [data-action="save-paper"]');
  assert.ok(await visibleSave.isVisible());
  assert.equal(await visibleSave.evaluate(button => {
    const range = document.createRange();
    range.selectNodeContents(button);
    return range.getClientRects().length;
  }), 1);
  if (width < 1000) await menu.click();
  const checkPin = async pinned => {
    for (const control of [action("replace", 1), action("series-move", 1, -1), action("series-move", 1, 1),
      action("series-move", 0, 1), action("series-move", 2, -1)]) assert.equal(await control.isDisabled(), pinned);
    assert.ok(await action("series-move", 0, -1).isDisabled());
    assert.ok(await action("series-move", 22, 1).isDisabled());
    assert.ok(await action("pin", 1).isEnabled());
  };
  await checkPin(false);
  await action("pin", 1).click();
  await checkPin(true);
  assert.ok(await action("series-move", 2, 1).isEnabled());
  await round(3);
  await checkPin(false);
  await round(2);
  await checkPin(true);
  await action("pin", 1).click();
  await checkPin(false);
  await action("pin-all").click();
  await checkPin(true);
  await action("pin-clear").click();
  await checkPin(false);
  await action("replace", 1).click();
  await page.getByText(/^2회 2번 교체/).waitFor();
  const candidate = page.locator(".candidate").first();
  const preview = await candidate.locator('[data-action="candidate-preview"]').boundingBox();
  const use = await candidate.locator('[data-action="candidate-use"]').boundingBox();
  assert.ok(preview && use && Math.abs(preview.y - use.y) < 1 && preview.x + preview.width < use.x);
  assert.ok(Math.abs(preview.width - use.width) < 1 && preview.height >= 44 && use.height >= 44);
  if (width <= 500) {
    const detail = await candidate.locator(".muted").boundingBox();
    assert.ok(preview.y >= detail.y + detail.height && use.x + use.width <= width);
  }
  await candidate.locator('[data-action="candidate-use"]').click();
  await action("undo").click();
  await checkPin(false);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
}

async function verify(browser, width, list) {
  const mobile = width < 1000;
  const ctx = await browser.newContext({ viewport: { width, height: 950 }, isMobile: mobile, hasTouch: mobile, serviceWorkers: "block", offline: true });
  const errors = [], loaded = new Set();
  await ctx.route("**/*", route => {
    const request = route.request(), url = new URL(request.url());
    const name = decodeURIComponent(url.pathname.slice(1));
    if (url.origin !== origin || request.method() !== "GET" || !/^(archive|shared|apmath|docs)\//.test(name) || name.includes("..") || name.includes("\\"))
      return route.abort();
    if (name === list.path) return route.fulfill({ body: list.content, contentType: "application/json" });
    const sharded = name.startsWith(shardDir);
    const local = sharded ? path.join(shards, name.slice(shardDir.length)) : path.join(root, name);
    if (sharded) loaded.add(path.basename(local));
    return fs.statSync(local, { throwIfNoEntry: false })?.isFile() ? route.fulfill({ path: local }) : route.fulfill({ status: 404 });
  });
  await ctx.addInitScript(() => localStorage.setItem("APMATH_SESSION", JSON.stringify({
    id: "fixture_teacher", role: "teacher", name: "선생님", session_token: "fixture",
  })));
  const page = await ctx.newPage();
  page.on("pageerror", e => errors.push(e.message));
  await page.goto(origin + "/archive/workspace.html?view=find&material=exam");
  await page.waitForSelector(".exam-row");
  const op = key => page.locator('[data-ns-op="' + key + '"]');
  const input = page.locator("#ns-query"), result = page.locator("[data-ns-result]");
  const send = async text => { await input.fill(text); await input.press("Enter"); };
  const count = async () => { await result.waitFor(); return Number(await result.getAttribute("data-ns-result")); };
  const checkWidth = async () => {
    const excess = await page.evaluate(() => Math.max(document.documentElement.scrollWidth - innerWidth,
      ...[...document.querySelectorAll(".ns-search, .ns-body, .ns-fields, .ns-row")].map(n => n.scrollWidth - n.clientWidth)));
    assert.ok(excess <= 1, width + "px overflow: " + excess);
  };
  async function handoff(grade, expectedCount, exam) {
    while (await op("more").isVisible()) await op("more").click();
    const uids = await page.locator("[data-ns-uid]").evaluateAll(items => items.map(i => i.dataset.nsUid));
    assert.equal(new Set(uids).size, expectedCount);
    await op("compose").click();
    await page.waitForFunction(() => Archive2Workspace.api.state.view === "compose" && !!Archive2Workspace.api.state.worksheetSeries);
    const actual = await page.evaluate(() => {
      const s = Archive2Workspace.api.state, series = s.worksheetSeries;
      return { grade: series.grade, scope: series.scope, active: series.rounds[series.active].uids,
        files: [...new Set(series.scope.map(uid => s.byUid.get(uid).sourceFile))],
        levels: [...new Set(series.scope.map(uid => s.byUid.get(uid).difficultyBucket))] };
    });
    assert.deepEqual(actual.scope.slice().sort(), uids.slice().sort());
    assert.equal(actual.grade, grade);
    assert.equal(actual.active.length, Math.min(10, uids.length));
    assert.ok(actual.active.every(uid => uids.includes(uid)));
    if (exam) {
      assert.deepEqual(actual.files, [exam]);
      const first = action => page.locator('#question-list [data-action="' + action + '"][data-index="0"]');
      await first("replace").click();
      await page.locator('[data-action="candidate-use"]').first().click();
      await first("pin").click();
      assert.equal(await first("pin").getAttribute("aria-pressed"), "true");
      await page.locator('#question-list [data-action="undo"]').click();
      const restored = await page.evaluate(async () => {
        const [paper] = await Archive2SeriesEditor.buildPapers();
        return paper.worksheet_plan.rounds[0];
      });
      assert.deepEqual(restored.uids, actual.active);
      assert.deepEqual(restored.pins, []);
    } else assert.deepEqual(actual.levels, [4]);
    await checkWidth();
    await page.goBack();
    assert.equal(await count(), expectedCount);
  }

  assert.deepEqual([...loaded].filter(name => name.startsWith("shard-")), [], "Finder must not preload question shards");
  await page.locator("[data-ns] > summary").click();
  const start = Date.now();
  await op("example").click();
  const strict = await count(), elapsed = Date.now() - start;
  const visibleFeedback = async selector => {
    const feedback = page.locator(selector);
    assert.ok(await feedback.evaluate(element => {
      const rect = element.getBoundingClientRect();
      return document.activeElement === element && rect.top >= 0 && rect.bottom <= innerHeight &&
        element.contains(document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2));
    }), width + "px: feedback should be focused and unobscured");
  };
  await visibleFeedback("[data-ns-summary]");
  assert.match(await result.innerText(), /발문/);
  if (strict < 10) assert.ok((await result.innerText()).includes((10 - strict) + "문항 부족"));
  if (!strict) assert.equal(await op("compose").count(), 0);
  assert.deepEqual([...loaded].filter(name => name.startsWith("shard-")), ["shard-m2.json"]);
  await checkWidth();
  await op("auxiliary").click();
  await count();
  await page.locator('[data-ns-field="difficulty"]').selectOption("2");
  await page.locator('[data-ns-form="edit"] button').click();
  const auxiliary = await count();
  assert.ok(auxiliary > 0);
  await send("중2 닮음 난이도 2 문제 10개");
  assert.ok(await count() > auxiliary);
  await op("undo").click();
  assert.equal(await count(), auxiliary);
  await send("중2 중간 난이도 5문제");
  assert.match(await page.locator("[data-ns-status]").innerText(), /1~5/);
  assert.equal(await page.locator('[data-ns-field="count"]').inputValue(), "5");
  assert.equal(await page.locator('[data-ns-field="difficulty"]').inputValue(), "");
  assert.equal(await op("compose").count(), 0);
  await send("중2 닮음 어려운 문제 10개");
  assert.match(await page.locator("[data-ns-status]").innerText(), /모호/);
  assert.equal(await result.count(), 0);
  await send("중2 닮음 난이도 3에서 5 사이 10개");
  await visibleFeedback("[data-ns-status]");
  assert.match(await page.locator("[data-ns-status]").innerText(), /모호/);
  assert.equal(await op("compose").count(), 0);
  await send("중2 알수없는키워드 문제 2개");
  assert.equal(await count(), 0);
  assert.match(await result.innerText(), /지원하지 않는 표현/);
  await page.locator(".ns-recent summary").click();
  await op("recent").first().click();
  assert.equal(await count(), auxiliary);
  await send("중2 닮음 난이도 4 문제 10개");
  const level4 = await count();
  assert.ok(level4 >= 10 && level4 >= strict);
  await handoff("중2", level4);

  await page.locator("[data-ns] > summary").click();
  const finder = page.locator("#finder-query");
  await finder.fill("금당고"); await finder.press("Enter");
  const grade = page.locator('[data-action="finder-grade"][data-grade="고2"]');
  await grade.click();
  const exams = JSON.parse(list.content).exams;
  const index = exams.findIndex(exam => exam.file === file);
  assert.notEqual(index, -1);
  const row = page.locator("article.exam-row").filter({ has: page.locator('[data-action="source-toggle"][data-exam="' + index + '"]') }).first();
  await row.locator("summary").first().click();
  await row.locator('[data-action="source-toggle"]').click();
  await grade.click();
  assert.deepEqual(await page.evaluate(() => [Archive2Workspace.api.state.sources, Archive2Workspace.api.state.find.grade]), [[file], ""]);
  const clear = page.locator('[data-action="sources-clear"]');
  await clear.click(); await op("restore-files").click();
  assert.deepEqual(await page.evaluate(() => [Archive2Workspace.api.state.sources, Archive2Workspace.api.state.selected.length]), [[file], 10]);
  if (!await input.isVisible()) await page.locator("[data-ns] > summary").click();
  await send("10개");
  const exact = await count();
  assert.equal(exact, exams[index].qCount);
  await checkWidth();
  await handoff("고2", exact, file);
  await clear.click();
  await page.locator(".ns-recent summary").click();
  await op("recent").first().click();
  assert.equal(await count(), exact);
  assert.deepEqual(await page.evaluate(() => Archive2Workspace.api.state.sources), [file]);
  await checkWidth();

  if (legacy) {
    await page.locator('[data-action="go-compose"][data-use-sources="true"]').click();
    await page.waitForFunction(() => Archive2Workspace.api.state.view === "compose" && !!document.querySelector("[data-scope]"));
    const scope = await page.evaluate(() => {
      const a = Archive2Workspace.api, ids = new Set(a.scopeOptions().flatMap(row => row.scopeQuestionUids));
      return [a.state.filters.grade, a.state.filters.semanticSubject, ids.size, [...new Set([...ids].map(uid => a.state.byUid.get(uid).sourceFile))]];
    });
    assert.deepEqual(scope, ["고2", "GEOMETRY", exact, [file]]);
    await checkWidth();
  }
  await page.goto(origin + "/archive/workspace.html");
  const phrase = "2026학년도 금당고 고2 2학기 기말 기하에서 5문제";
  await page.locator("#archive-home-query").fill(phrase);
  if (mobile) await op("open").tap(); else await op("open").press("Enter");
  await page.waitForFunction(() => document.activeElement?.id === "ns-query");
  assert.equal(await input.inputValue(), phrase);
  assert.equal(new URL(page.url()).searchParams.has("query"), false);
  await input.press("Enter");
  assert.equal(await count(), exams[index].qCount);
  await visibleFeedback("[data-ns-summary]");
  await page.keyboard.press("Tab");
  assert.ok(await op("compose").evaluate(button => document.activeElement === button));
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => Archive2Workspace.api.state.worksheetSeries?.source === "search");
  assert.deepEqual(await page.evaluate(() => {
    const s = Archive2Workspace.api.state;
    return [s.selected.length, [...new Set(s.worksheetSeries.scope.map(uid => s.byUid.get(uid).sourceFile))]];
  }), [5, [file]]);
  await page.goBack();
  assert.equal(await count(), exams[index].qCount);
  await page.reload();
  await page.waitForSelector(".exam-row");
  assert.equal(await input.inputValue(), "", "teacher search history is intentionally tab-memory only");
  assert.equal(await op("recent").count(), 0);
  // Keep the teacher profile, but release question shards before the independent five-round test.
  await page.close();
  const seriesPage = await ctx.newPage();
  seriesPage.on("pageerror", e => errors.push(e.message));
  await verifySeries(seriesPage, width, exams);
  assert.deepEqual(errors, []);
  console.log({ chrome: browser.version(), width, strict, firstSearchMs: elapsed, auxiliary, level4, exact, legacy });
  await ctx.close();
}

(async () => {
  const { buildExamList } = await import(pathToFileURL(path.join(root, "tools/lib/build-exam-list.mjs")).href);
  const list = buildExamList(root);
  assert.ok(fs.existsSync(path.join(shards, "index.json")), "Run node tools/lib/build-archive2-catalog-shards.mjs --write first.");
  const browser = await chromium.launch(process.env.CHROME_BIN ? { executablePath: process.env.CHROME_BIN } : { channel: "chrome" });
  try { for (const width of [1440, 820, 390]) await verify(browser, width, list); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
