const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const { readWorkspace, assertWorkspaceScriptVersions } = require("./helpers/archive2-workspace-source.cjs");
const { assertLoads } = require('./helpers/html-asset-refs.cjs');

const read = (path) => readFileSync(path, "utf8");
const controls = read("archive/archive2-reader-controls.js");
const css = read("archive/archive2-reader-controls.css");
const engine = read("archive/engine.html");
const mixed = read("archive/mixed_engine.html");
const library = read("archive/archive2-library.js");
const workspace = readWorkspace();
const fastRuntime = read("archive/common-fast-runtime.js");
const browserSmoke = read("tests/fixtures/archive2-output-browser-smoke.html");
const workspaceHtml = read("archive/workspace.html");

test("standalone readers expose only the compact mobile back/mode/more controls", () => {
  assert.match(controls, /root\.parent !== root \|\| params\.get\("preview"\) === "1"/);
  for (const id of ["archive2-reader-back", "archive2-reader-mode", "archive2-reader-more", "archive2-reader-print", "archive2-reader-open"])
    assert.match(controls, new RegExp(`id=\\"${id}\\"`));
  assert.match(controls, /\["exam", "시험"\][\s\S]*\["sol", "해설"\][\s\S]*\["ans", "정답"\]/);
  assert.match(css, /grid-template-columns: 98px minmax\(0, 1fr\) 48px/);
  assert.match(css, /min-height: 44px/);
  assert.match(css, /max-width: 640px/);
  assertLoads(engine, 'archive2-reader-controls.js', 'engine');
  assertLoads(mixed, 'archive2-reader-controls.js', 'mixed');
  assert.match(controls, /studentReview/);
  assert.match(controls, /studentReturnTo/);
  assert.match(controls, /target\.origin === location\.origin/);
  assert.match(controls, /new URL\("\.\.\/apmath\/student\/", location\.href\)\.pathname/);
  assert.match(controls, /\[portalPath, portalPath \+ "index\.html"\]\.includes\(target\.pathname\)/);
  assertLoads(engine, 'solution-render-executor.js', 'engine');
  assertLoads(mixed, 'solution-render-executor.js', 'mixed');
  assert.match(engine, /outputUrl\.searchParams\.set\('outputRequestId', envelope\.outputRequestId\)/);
  assert.match(engine, /payload: \{ printHeaderOptions, outputEnvelope: runtimeEnvelope, outputUrl: outputUrl\.href \}/);
  assert.match(read("archive/screen-runtime-adapter.js"), /history\[method\]\(null, '', ctx\.intent\?\.payload\?\.outputUrl \|\| ctx\.candidate\.environment\.url\)/);
  assertLoads(mixed, 'common-fast-runtime.js', 'mixed');
  assertLoads(workspaceHtml, 'archive2-library.js', 'workspaceHtml');
  assertWorkspaceScriptVersions(assert);
});

test("preview stays embedded and mode actions do not reset an iframe", () => {
  assert.match(controls, /root\.parent !== root \|\| params\.get\("preview"\) === "1"/);
  assert.doesNotMatch(controls, /iframe\.src|fetch\(/);
  const changeModeStart = controls.indexOf('async function changeMode(mode)');
  const failureStart = controls.indexOf('} catch (error)', changeModeStart);
  assert.ok(changeModeStart >= 0 && failureStart > changeModeStart);
  assert.doesNotMatch(controls.slice(changeModeStart, failureStart), /location\.reload/,
    'normal mode changes stay in place; only an explicit failed-output retry may reload');
  assert.doesNotMatch(mixed, /archive2-output-envelope \.mode-tabs\s*\{\s*display:\s*none/);
  assert.match(mixed, /publishOutputEnvelopeMode\(current, mode\)/);
  assert.match(engine, /meta: \{ \.\.\.current\.meta, printHeaderOptions \}/);
  assert.match(engine, /if \(!isLatest\(\)\) return discarded\(\)/);
  assert.match(read("archive/screen-runtime-adapter.js"), /OUTPUT_MODE_TRANSACTION_MISMATCH/);
  assert.match(fastRuntime, /async visible\(ctx\)[\s\S]*await policy\.visible\?\.\(ctx\)[\s\S]*ctx\.snapshot\.geometry = geometry\(ctx\.snapshot\.rootNode\)/);
  assert.match(fastRuntime, /runtime\.activeSnapshot[\s\S]*snapshot\.geometry = geometry\(snapshot\.rootNode\)/);
  const mixedModeStart = mixed.indexOf("async function switchMode(mode)");
  const mixedModeEnd = mixed.indexOf("function changeQpp", mixedModeStart);
  const mixedMode = mixed.slice(mixedModeStart, mixedModeEnd);
  assert.ok(mixedMode.indexOf("AppState.outputEnvelope") < mixedMode.indexOf("window.mixedFastHost"),
    "strict Envelope mode changes must bypass the legacy fast renderer branch");
});

test("Finder, Saved Paper, and Assignment print URLs are standalone outputs", () => {
  assert.match(workspace, /url\.searchParams\.set\("data", "exams\/" \+ file\)/);
  assert.match(workspace, /originalOutputUrl\("exam", false\)/);
  assert.match(library, /outputUrl\(paper, envelope, envelope\.mode, false\)/);
  assert.match(workspace, /const enginePath = envelope\.meta\?\.sourceKind === "calculation-practice-v1" \? "calculation\/calculation-print\.html" : "mixed_engine\.html";/);
  assert.match(workspace, /outputEnvelopeUrl\(enginePath, location\.href, envelope, \{\s*studio: true,\s*assignmentId,/);
});

test("browser smoke can verify preview-only rendering inside an iframe", () => {
  assert.match(browserSmoke, /const preview = params\.get\("preview"\) === "1"/);
  assert.match(browserSmoke, /const embedded = params\.get\("embed"\) === "1"/);
  assert.match(browserSmoke, /\{ studio: true, preview \}/);
  assert.match(browserSmoke, /frame\.id = "archive2-preview-frame"/);
  assert.match(browserSmoke, /params\.get\("popup"\) === "1"/);
  assert.match(browserSmoke, /button\.addEventListener\("click", \(\) => window\.open\(url\.href, "_blank"\)\)/);
});
