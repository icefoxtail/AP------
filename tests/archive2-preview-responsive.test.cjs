const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const vm = require("node:vm");
const { chromium } = require(process.env.AP_PLAYWRIGHT_MODULE || "playwright");
const Archive2Output = require("../archive/archive2-output.js");
const { readWorkspacePart, workspaceFunction } = require("./helpers/archive2-workspace-source.cjs");

const root = path.resolve(__dirname, "..");
const unitPastFixtureFile = "original/high/h1/1final/25_검수고_1학기_기말_고1_기출.js";
const unitPastFixtureData = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  sourceOrdinal: index + 1,
  grade: "고1",
  year: 2025,
  school: "검수고",
  subject: "공통수학1",
  course: "공통수학1",
  standardUnitKey: "H22-C-01",
  standardUnit: "다항식의 연산",
  subUnitKey: "H22-C-01-CORE",
  subUnitParentKey: "H22-C-01",
  subUnit: "핵심",
  level: index < 4 ? "하" : index < 9 ? "중" : "상",
  question_uid: `unit-past-mobile-${index + 1}`,
}));
const unitPastFixtureHtml = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base href="./"><title>Unit Past preview regression</title></head>
<body class="unit-page"><div id="unit-kicker"></div><h1 id="unit-title"></h1><div id="unit-summary"></div><div id="unit-status" role="status" aria-live="polite"></div><select id="unit-qpp"><option value="4" selected>4문항</option></select><main id="unit-content"></main>
<script src="archive2-canonical.js"></script><script src="rpm-middle-toc.js"></script><script src="archive2-core.js"></script><script src="unit-past-exams-core.js"></script><script src="archive2-session.js"></script><script src="archive2-output-contract.js"></script><script src="archive2-output.js"></script><script src="exam-source-reader.js"></script><script src="unit-past-exams.js"></script>
<script>window.ARCHIVE_META_FOUNDATION_RUNTIME={status:'ACTIVE',ownedScopes:[],taxonomyRows:[]};window.questionIndex=${JSON.stringify(unitPastFixtureData.map((question) => ({ ...question, sourceFile: unitPastFixtureFile, sourceQuestionNo: question.id })))};window.UnitPastExams.init();</script></body></html>`;
const archive2ExamData = "exams/original/high/h2/1mid/26_매산고_1학기_중간_고2_기하.js";
function readExamQuestions(data) {
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, "archive", data), "utf8"), { window }, { timeout: 10000 });
  const bank = window.questionBank || window.examData;
  const questions = Array.isArray(bank) ? bank : bank?.questions || bank?.problems;
  assert.ok(Array.isArray(questions) && questions.length > 0, data);
  return questions;
}
const archive2Questions = readExamQuestions(archive2ExamData);
const archive2QuestionCount = archive2Questions.length;
const mixedKey = "archive2-mobile-regression";
const answer = (index) => index + 1;

let server;
let browser;
let baseUrl;

test.before(async () => {
  server = http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    if (pathname === "/archive/__output-seed.html") {
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end('<!doctype html><script src="archive2-output-contract.js"></script><script src="archive2-output.js"></script>');
      return;
    }
    if (pathname === "/archive/__unit-past-preview-regression.html") {
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(unitPastFixtureHtml);
      return;
    }
    if (pathname === `/archive/exams/${unitPastFixtureFile}`) {
      response.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8" });
      response.end(`window.examTitle='Unit Past regression fixture';window.questionBank=${JSON.stringify(unitPastFixtureData.map((question) => ({
        ...question,
        content: `Fixture question ${question.id}`,
        answer: question.id,
        solution: `Fixture solution ${question.id}`,
      })))};`);
      return;
    }
    const relative = pathname.replace(/^\/+/, "").split("/").join(path.sep);
    const file = path.resolve(root, relative);
    if (file !== root && !file.startsWith(root + path.sep)) {
      response.writeHead(403).end("forbidden");
      return;
    }
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      response.writeHead(404).end("not found");
      return;
    }
    const types = {
      ".css": "text/css; charset=utf-8",
      ".html": "text/html; charset=utf-8",
      ".js": "text/javascript; charset=utf-8",
      ".json": "application/json; charset=utf-8",
      ".svg": "image/svg+xml",
      ".woff2": "font/woff2",
    };
    response.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream" });
    fs.createReadStream(file).pipe(response);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
  const chrome = process.env.CHROME_BIN;
  browser = await chromium.launch(chrome ? { executablePath: chrome } : { channel: "chrome" });
});

test.after(async () => {
  await browser?.close();
  if (server?.listening) await new Promise((resolve) => server.close(resolve));
});

function engineUrl({ engine, mode, qpp = 4, executor, fitScreen = true, data = archive2ExamData }) {
  const url = new URL(`/archive/${engine}`, baseUrl);
  if (engine === "mixed_engine.html") url.searchParams.set("key", mixedKey);
  else url.searchParams.set("data", data);
  url.searchParams.set("mode", mode);
  url.searchParams.set("qpp", String(qpp));
  url.searchParams.set("prewarm", "0");
  if (fitScreen) url.searchParams.set("fit", "screen");
  if (executor) url.searchParams.set("executor", executor);
  return url;
}

async function publishEngineUrl(page, options) {
  const { engine, mode, qpp = 4, data = archive2ExamData } = options;
  const questions = data === archive2ExamData ? archive2Questions : readExamQuestions(data);
  const sourceFile = data.replace(/^exams\//, "");
  await page.goto(`${baseUrl}/archive/__output-seed.html`, { waitUntil: "domcontentloaded" });
  const href = await page.evaluate(async ({ engine, mode, qpp, sourceFile, questions }) => {
    const output = window.Archive2Output;
    const questionUids = questions.map(q => q.questionUid || q.source_question_uid || null);
    const title = "Archive2 responsive regression fixture";
    const envelope = await output.publishOutputEnvelope({
      sourceKind: engine === "engine.html" ? "archive2-original" : "archive2-compose",
      sourceId: sourceFile, mode, questions, questionCount: questions.length, questionUids,
      meta: { title, qpp, sourceArchiveFile: sourceFile, includeQr: false, printHeaderOptions: { title } },
    });
    return output.outputEnvelopeUrl(engine, location.href, envelope).href;
  }, { engine, mode, qpp, sourceFile, questions });
  const url = new URL(href);
  for (const [key, value] of engineUrl(options).searchParams) {
    if (key !== "data" && key !== "key") url.searchParams.set(key, value);
  }
  return url;
}

async function openEngine(options) {
  const viewport = options.viewport || { width: 390, height: 844 };
  const page = await browser.newPage({ viewport });
  try {
    if (options.archive2 === false && options.engine === "mixed_engine.html") {
      await page.addInitScript(({ key, questions }) => {
        localStorage.setItem(`mixedQuestions_${key}`, JSON.stringify(questions));
        localStorage.setItem(`mixedMeta_${key}`, JSON.stringify({
          title: "Archive2 mobile regression fixture",
          qpp: 4,
          sourceType: "mixed",
          printHeaderOptions: { title: "Archive2 mobile regression fixture" },
        }));
      }, { key: mixedKey, questions: archive2Questions });
    }
    const url = options.archive2 === false ? engineUrl(options) : await publishEngineUrl(page, options);
    await page.goto(url.href, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() =>
      document.documentElement.dataset.apRenderReady === "true" ||
      Boolean(document.documentElement.dataset.apRenderError || window.__AP_OUTPUT_RENDER_ERROR__),
    null, { timeout: 120000 });
    const error = await page.evaluate(() => document.documentElement.dataset.apRenderError || window.__AP_OUTPUT_RENDER_ERROR__ || null);
    assert.equal(error, null, `engine render failed: ${error}`);
    await page.evaluate(async () => window.archiveScreenRuntime?.whenIdle());
    return page;
  } catch (error) {
    await page.close();
    throw error;
  }
}

async function openArchiveIndex(search = "") {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.addInitScript(() => {
    window.__archiveOpenedUrls = [];
    window.open = (url) => { window.__archiveOpenedUrls.push(String(url)); return null; };
    window.addEventListener("load", (event) => event.stopImmediatePropagation(), true);
  });
  await page.route("https://**/*", (route) => route.abort());
  await page.goto(`${baseUrl}/archive/index.html${search}`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() =>
    typeof window.buildAssignTargetPreviewUrl === "function" &&
    typeof window.Archive2Output?.engineUrl === "function",
  null, { timeout: 120000 });
  return page;
}

async function buildAssignPreviewUrl(page, item) {
  return page.evaluate((assignmentItem) => {
    window.eval(`AssignTarget = ${JSON.stringify({ item: assignmentItem, qpp: 4 })}`);
    return window.buildAssignTargetPreviewUrl();
  }, item);
}

async function visibleAnswerLayout(page) {
  return page.evaluate(() => {
    const grid = document.querySelector("#print-area .ans-grid");
    const cells = [...document.querySelectorAll("#print-area .ans-cell:not(.ans-cell-empty)")];
    const placed = cells.map((cell) => ({
      number: Number.parseInt(cell.querySelector(".ans-n")?.textContent || "", 10),
      top: cell.getBoundingClientRect().top,
      left: cell.getBoundingClientRect().left,
      display: getComputedStyle(cell).display,
    }));
    return {
      marker: document.documentElement.dataset.archive2Context || null,
      columns: grid ? getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length : 0,
      visualOrder: placed
        .sort((a, b) => a.top - b.top || a.left - b.left)
        .map((cell) => cell.number),
      emptyCellsHidden: [...document.querySelectorAll("#print-area .ans-cell-empty")]
        .every((cell) => getComputedStyle(cell).display === "none"),
    };
  });
}

test("Archive2 envelope URLs carry a context marker and the Finder original route remains directly loadable", async () => {
  for (const file of ["engine.html", "mixed_engine.html"]) {
    const url = Archive2Output.engineUrl(file, "https://example.test/archive/workspace.html");
    assert.equal(url.pathname, `/archive/${file}`);
    assert.equal(url.searchParams.get("archive2Context"), "archive2");
  }
  const finder = workspaceFunction(readWorkspacePart("preview"), "async function openFinderOutput(");
  assert.ok(finder, "read the real workspace Finder entry point");
  const opened = [];
  const openFinderOutput = vm.runInNewContext(`(${finder})`, {
    URL, location: { href: "https://example.test/archive/workspace.html" },
    O: Archive2Output, originalSettingsForExam: () => ({ qpp: 4 }),
    window: { open: href => opened.push(new URL(href)) },
  });
  const file = archive2ExamData.replace(/^exams\//, "");
  for (const mode of ["exam", "sol", "ans"]) await openFinderOutput({ file, subject: "기하" }, mode);
  assert.deepEqual(opened.map(url => url.searchParams.get("mode")), ["exam", "sol", "ans"]);
  for (const url of opened) {
    assert.equal(url.pathname, "/archive/engine.html");
    assert.equal(url.searchParams.get("data"), archive2ExamData);
    assert.equal(url.searchParams.has("archive2Context"), false);
    assert.equal(url.searchParams.has("outputRequestId"), false);
  }
});

test("390px Unit Past embedded preview carries Archive2 context and uses one-column reflow", { timeout: 300000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const session = encodeURIComponent(Buffer.from(JSON.stringify({ role: "teacher", login_id: "browser-qa", name: "브라우저 검수" }), "utf8").toString("base64"));
  try {
    await page.goto(`${baseUrl}/archive/__unit-past-preview-regression.html?grade=h1&shards=0#apmsess=${session}`, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() =>
      document.querySelector("#unit-content .ug-cell:not(.is-zero)") || document.querySelector("#unit-content .unit-error") ||
      document.querySelector("#unit-status.is-error"),
    null, { timeout: 30000 });
    const catalog = await page.evaluate(() => ({
      url: location.href,
      title: document.title,
      hasCore: Boolean(window.UnitPastExamsCore),
      hasApi: Boolean(window.UnitPastExams),
      questionCount: window.questionIndex?.length || 0,
      status: document.getElementById("unit-status")?.textContent || "",
      content: document.getElementById("unit-content")?.innerText.slice(0, 500) || "",
      cards: document.querySelectorAll("#unit-content .ug-cell:not(.is-zero)").length,
    }));
    assert.ok(catalog.cards > 0, JSON.stringify(catalog));
    // The unit x step table is the only screen: pick a cell, open the paper list, then 고치기 shows the real preview.
    await page.locator("#unit-content .ug-cell:not(.is-zero)").first().click();
    await page.locator(".ug-bar .ug-primary").click();
    await page.getByRole("button", { name: /미리 보고 고치기/ }).first().click();
    await page.waitForSelector("#unit-preview-iframe, #unit-preview-frame .unit-error", { timeout: 30000 });
    assert.equal(await page.locator("#unit-preview-frame .unit-error").count(), 0,
      await page.locator("#unit-preview-frame").innerText());
    await page.waitForFunction(() => {
      const frame = document.getElementById("unit-preview-iframe");
      const doc = frame?.contentDocument;
      return doc?.documentElement?.dataset.apRenderError || frame?.contentWindow?.__AP_OUTPUT_RENDER_ERROR__ ||
        (doc?.documentElement?.dataset.apRenderReady === "true" &&
          doc.body?.classList.contains("screen-fit-mode") &&
          Boolean(doc.querySelector("#print-area .grid-container")));
    }, null, { timeout: 60000 });
    const preview = await page.evaluate(() => {
      const frame = document.getElementById("unit-preview-iframe");
      const doc = frame?.contentDocument;
      const grid = doc?.querySelector("#print-area .grid-container");
      return {
        url: frame?.src || null,
        urlMarker: frame ? new URL(frame.src).searchParams.get("archive2Context") : null,
        documentMarker: doc?.documentElement?.dataset.archive2Context || null,
        renderReady: doc?.documentElement?.dataset.apRenderReady || null,
        renderError: doc?.documentElement?.dataset.apRenderError || frame?.contentWindow?.__AP_OUTPUT_RENDER_ERROR__ || null,
        preview: frame ? new URL(frame.src).searchParams.get("preview") : null,
        parentViewport: innerWidth,
        frameViewport: frame?.contentWindow?.innerWidth || null,
        screenFit: doc?.body?.classList.contains("screen-fit-mode") || false,
        gridPresent: Boolean(grid),
        columns: grid ? getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length : 0,
      };
    });
    assert.equal(preview.urlMarker, "archive2", JSON.stringify(preview));
    assert.equal(preview.renderError, null, JSON.stringify(preview));
    assert.equal(preview.documentMarker, "archive2", JSON.stringify(preview));
    assert.equal(preview.preview, "1", JSON.stringify(preview));
    assert.equal(preview.parentViewport, 390, JSON.stringify(preview));
    assert.equal(preview.screenFit, true, JSON.stringify(preview));
    assert.equal(preview.columns, 1, JSON.stringify(preview));
    assert.ok(preview.frameViewport <= 640, JSON.stringify(preview));
  } finally {
    await page.close();
  }
});

test("Archive2 embedded original assignment preview uses the marked engine URL", async () => {
  const page = await openArchiveIndex("?archive2Issue=preview-regression");
  try {
    const href = await buildAssignPreviewUrl(page, {
      file: "original/high/h1/1mid/23_preview-regression.js",
      school: "Archive2 fixture",
      subject: "공통수학1",
    });
    const url = new URL(href);
    assert.equal(url.pathname, "/archive/engine.html");
    assert.equal(url.searchParams.get("archive2Context"), "archive2");
    assert.equal(url.searchParams.get("preview"), "1");
  } finally {
    await page.close();
  }
});

test("Archive2 embedded Unit Past assignment preview uses the marked mixed-engine URL", async () => {
  const page = await openArchiveIndex("?unitPastAssign=unit-past-preview-regression&archive2Embedded=1");
  try {
    const href = await buildAssignPreviewUrl(page, {
      unitPastSnapshotKey: "unit-past-preview-regression",
      identityTitle: "Archive2 Unit Past fixture",
      qCount: 12,
      count: 12,
    });
    const url = new URL(href);
    assert.equal(url.pathname, "/archive/mixed_engine.html");
    assert.equal(url.searchParams.get("archive2Context"), "archive2");
    assert.equal(url.searchParams.get("key"), "unit-past-preview-regression");
  } finally {
    await page.close();
  }
});

test("Archive1 goEngine and goUnitPastMixedEngine launches remain marker-free", async () => {
  const page = await openArchiveIndex("?legacy=1");
  try {
    const hrefs = await page.evaluate(() => {
      localStorage.setItem("mixedQuestions_archive1-legacy-regression", JSON.stringify([{ answer: "1" }]));
      window.goEngine({
        file: "original/high/h1/1mid/23_legacy-regression.js",
        school: "Archive1 fixture",
        subject: "공통수학1",
        questionCount: 1,
      }, "exam", 4);
      window.goUnitPastMixedEngine({
        unitPastSnapshotKey: "archive1-legacy-regression",
        qCount: 1,
        count: 1,
      }, "exam", 4);
      return window.__archiveOpenedUrls;
    });
    assert.equal(hrefs.length, 2);
    assert.equal(new URL(hrefs[0]).pathname, "/archive/engine.html");
    assert.equal(new URL(hrefs[0]).searchParams.get("archive2Context"), null);
    assert.equal(new URL(hrefs[1]).pathname, "/archive/mixed_engine.html");
    assert.equal(new URL(hrefs[1]).searchParams.get("archive2Context"), null);
  } finally {
    await page.close();
  }
});

test("390px Archive2 answers display 1..N naturally through shared and fallback renderers", { timeout: 300000 }, async () => {
  assert.ok(archive2QuestionCount >= 20, `fixture must contain at least 20 questions; got ${archive2QuestionCount}`);
  const want = Array.from({ length: archive2QuestionCount }, (_, index) => answer(index));
  for (const engine of ["engine.html", "mixed_engine.html"]) {
    for (const executor of [undefined, "legacy"]) {
      const page = await openEngine({ engine, mode: "ans", archive2: true, executor });
      try {
        const layout = await visibleAnswerLayout(page);
        assert.equal(layout.columns, 1, `${engine} (${executor || "shared executor"}) should use one mobile column`);
        assert.deepEqual(layout.visualOrder, want, `${engine} (${executor || "shared executor"}) visual DOM order`);
        assert.equal(layout.marker, "archive2");
        assert.equal(layout.emptyCellsHidden, true);
      } finally {
        await page.close();
      }
    }
  }
});

test("Archive1 engine URLs retain the two-column answer layout without Archive2 context", { timeout: 300000 }, async () => {
  assert.ok(archive2QuestionCount >= 20);
  const legacyOrder = [1, 13, 2, 14, 3, 15, 4, 16];
  for (const engine of ["engine.html", "mixed_engine.html"]) {
    const page = await openEngine({ engine, mode: "ans", archive2: false });
    try {
      const layout = await visibleAnswerLayout(page);
      assert.equal(layout.marker, null);
      assert.equal(layout.columns, 2, `${engine} should retain its legacy two-column layout`);
      assert.deepEqual(layout.visualOrder.slice(0, legacyOrder.length), legacyOrder);
    } finally {
      await page.close();
    }
  }
});

test("Archive2 and legacy qpp4 solution views use mobile width without changing answers or mixed-engine", { timeout: 300000 }, async () => {
  assert.ok(archive2QuestionCount >= 20);
  const sourceFigure = archive2Questions.find(question => question.id === 3)?.solutionImage;
  assert.match(sourceFigure, /\.svg(?:\?|$)/i, "problem 3 has a current SVG solution figure");
  const figureFile = path.posix.basename(sourceFigure.split("?")[0]);

  const examPage = await openEngine({ engine: "engine.html", mode: "exam", archive2: true });
  try {
    const exam = await examPage.evaluate(() => ({
      viewport: innerWidth,
      questions: document.querySelectorAll("#print-area .q-box").length,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    assert.equal(exam.viewport, 390);
    assert.ok(exam.questions >= archive2QuestionCount, JSON.stringify(exam));
    assert.ok(exam.scrollWidth <= exam.viewport, JSON.stringify(exam));
  } finally {
    await examPage.close();
  }

  const solutionPage = await openEngine({ engine: "engine.html", mode: "sol", archive2: true });
  try {
    await solutionPage.waitForFunction((file) => {
      const image = [...document.querySelectorAll(".sol-image-wrap img")]
        .find((item) => new URL(item.src).pathname.endsWith(`/${file}`));
      return Boolean(image?.complete && image.naturalWidth > 0);
    }, figureFile, { timeout: 30000 });
    const visual = await solutionPage.evaluate((file) => {
      const image = [...document.querySelectorAll(".sol-image-wrap img")]
        .find((item) => new URL(item.src).pathname.endsWith(`/${file}`));
      const rect = image.getBoundingClientRect();
      const wrapper = image.closest(".sol-image-wrap").getBoundingClientRect();
      return {
        marker: document.documentElement.dataset.archive2Context || null,
        imageWidth: rect.width,
        imageHeight: rect.height,
        wrapperWidth: wrapper.width,
        maxWidth: getComputedStyle(image).maxWidth,
        maxHeight: getComputedStyle(image).maxHeight,
      };
    }, figureFile);
    assert.ok(Math.abs(visual.imageWidth - visual.wrapperWidth * 0.92) <= 1, JSON.stringify(visual));
    assert.ok(visual.imageHeight > 0 && visual.imageHeight <= 341, JSON.stringify(visual));
    assert.equal(visual.maxWidth, "92%");
    assert.equal(visual.maxHeight, "340px");
    assert.equal(visual.marker, "archive2");
  } finally {
    await solutionPage.close();
  }

  const legacySolution = await openEngine({ engine: "engine.html", mode: "sol", archive2: false });
  try {
    const visual = await legacySolution.evaluate((file) => {
      const image = [...document.querySelectorAll(".sol-image-wrap img")]
        .find((item) => new URL(item.src).pathname.endsWith(`/${file}`));
      const grid = image?.closest(".grid-container");
      const wrapper = image?.closest(".sol-image-wrap");
      return {
        marker: document.documentElement.dataset.archive2Context || null,
        qppDisplay: Boolean(document.querySelector("#qpp-display")),
        columns: grid ? getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length : 0,
        imageWidth: image?.getBoundingClientRect().width || 0,
        imageHeight: image?.getBoundingClientRect().height || 0,
        wrapperWidth: wrapper?.getBoundingClientRect().width || 0,
        maxWidth: getComputedStyle(image).maxWidth,
        maxHeight: getComputedStyle(image).maxHeight,
      };
    }, figureFile);
    assert.equal(visual.marker, null);
    assert.equal(visual.qppDisplay, true);
    assert.equal(visual.columns, 1);
    assert.ok(Math.abs(visual.imageWidth - visual.wrapperWidth * 0.92) <= 1, JSON.stringify(visual));
    assert.ok(visual.imageHeight > 0 && visual.imageHeight <= 341, JSON.stringify(visual));
    assert.equal(visual.maxWidth, "92%");
    assert.equal(visual.maxHeight, "340px");
  } finally {
    await legacySolution.close();
  }

  const markerFreeMixedSolution = await openEngine({ engine: "mixed_engine.html", mode: "sol", archive2: false });
  try {
    const layout = await markerFreeMixedSolution.evaluate(() => ({
      marker: document.documentElement.dataset.archive2Context || null,
      qppDisplay: Boolean(document.querySelector("#qpp-display")),
      columns: getComputedStyle(document.querySelector("#print-area .grid-container")).gridTemplateColumns.trim().split(/\s+/).length,
    }));
    assert.equal(layout.marker, null);
    assert.equal(layout.qppDisplay, false);
    assert.equal(layout.columns, 2);
  } finally {
    await markerFreeMixedSolution.close();
  }
});

test("Archive2 desktop and A4 qpp 4/6/8 retain their two-column and existing page counts", { timeout: 300000 }, async () => {
  const desktop = await openEngine({
    engine: "engine.html",
    mode: "ans",
    archive2: true,
    viewport: { width: 1440, height: 1000 },
  });
  try {
    const layout = await visibleAnswerLayout(desktop);
    assert.equal(layout.columns, 2);
    assert.deepEqual(layout.visualOrder.slice(0, 4), [1, 13, 2, 14]);
  } finally {
    await desktop.close();
  }

  const a4Data = "exams/original/high/h1/1final/26_금당고_1학기_기말_고1_기출.js";
  for (const [qpp, expectedPages] of [[4, 5], [6, 4], [8, 3]]) {
    const page = await openEngine({ engine: "engine.html", mode: "exam", qpp, fitScreen: false, data: a4Data,
      viewport: { width: 1440, height: 1000 } });
    try {
      const result = await page.evaluate(() => ({
        printMedia: matchMedia("print").matches,
        marker: document.documentElement.dataset.archive2Context || null,
        pages: document.querySelectorAll("#print-area .page").length,
        qpp: AppState.qpp,
      }));
      assert.deepEqual(result, { printMedia: false, marker: "archive2", pages: expectedPages, qpp });
      await page.emulateMedia({ media: "print" });
      const printed = await page.evaluate(() => ({
        printMedia: matchMedia("print").matches,
        marker: document.documentElement.dataset.archive2Context || null,
        pages: document.querySelectorAll("#print-area .page").length,
        qpp: AppState.qpp,
      }));
      assert.deepEqual(printed, { printMedia: true, marker: "archive2", pages: expectedPages, qpp });
    } finally {
      await page.close();
    }
  }
});
