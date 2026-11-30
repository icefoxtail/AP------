const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { readPrintRenderAuthorityFixture } = require('./helpers/print-render-authority-fixtures.cjs');
const { assertLoads } = require('./helpers/html-asset-refs.cjs');
const root = path.join(__dirname, '..');
const engine = fs.readFileSync(path.join(root, 'archive', 'engine.html'), 'utf8');
const layout = fs.readFileSync(path.join(root, 'archive', 'layout-authority.js'), 'utf8');
const solutionExecutor = fs.readFileSync(path.join(root, 'archive', 'solution-render-executor.js'), 'utf8');
const answerExecutor = fs.readFileSync(path.join(root, 'archive', 'answer-render-executor.js'), 'utf8');
const examExecutor = fs.readFileSync(path.join(root, 'archive', 'exam-render-executor.js'), 'utf8');

test('Archive adapter records opt-in canonical dual-run evidence while retaining legacy render paths', () => {
  assertLoads(engine, 'print-contract.js', 'engine');
  assertLoads(engine, 'render-authority.js', 'engine');
  // the compiled index is no static script any more: svg-accessibility-lazy.js reads the exam's few records (or the whole index when it cannot) before the first question is drawn
  assert.doesNotMatch(engine, /<script[^>]*\ssrc="data\/svg-accessibility-index\.js/);
  assertLoads(engine, 'svg-accessibility-lazy.js', 'engine');
  assertLoads(engine, 'svg-accessibility.js', 'engine');
  assertLoads(engine, 'archive2-preview-mobile.css', 'engine');
  assert.match(engine, /canonicalData: \[\]/);
  assert.match(engine, /AppState\.canonicalData = buildArchiveCanonicalData\(sourceArchiveFile\)/);
  assert.match(engine, /renderAuthorityDualRun/);
  assert.match(engine, /\.sol-image-wrap\.layout-fullwidth img \{[^}]*max-height: 640px;[^}]*\}/);
  assert.match(engine, /prepareArchiveCanonicalContent/);
  assert.match(engine, /prepareArchiveCanonicalSolution/);
  assert.match(engine, /compareAnswerSemantics/);
  assert.match(engine, /data-semantic-content="1"/);
  assert.match(engine, /box\.dataset\.sourceRef = getArchiveQuestionSourceRef/);
  assert.match(engine, /recordArchiveDualRun\(area, ctx(?: = null)?\)/);
  for (const script of ['mathjax_render_loop', 'layout-authority', 'layout-materializer', 'solution-render-executor', 'exam-render-executor', 'render-state-normalizer', 'side-effect-ledger', 'screen-runtime', 'snapshot-contract', 'question-image-readiness', 'screen-runtime-adapter']) {
    assertLoads(engine, `${script}.js`, 'engine');
  }
  assertLoads(engine, 'solution-render-executor.js', 'engine');
  assertLoads(engine, 'answer-render-executor.js', 'engine');
  assertLoads(engine, 'exam-render-executor.js', 'engine');
  // 2026-11-29: 문제 모드 배치는 계획기 한 벌이라 문제 모드 승격 관문(recordArchiveLayoutPromotionGate)은 없다. 해설 관문은 그대로다.
  assert.doesNotMatch(engine, /recordArchiveLayoutPromotionGate/);
  assert.match(engine, /function recordArchiveSolutionLayoutPromotionGate\(area, ctx(?: = null)?\)/);
  assert.match(engine, /recordArchiveSolutionLayoutPromotionGate\(area, ctx(?: = null)?\)/);
  // RENDER_INCOMPLETE·expected/observedQuestionCount·proxyHeight_*는 지운 문제 모드 dual-run 관문(renderAuthorityDualRun=1 전용 진단)의 것이었다.
  assert.match(engine, /layoutMeasurementLedger/);
  assert.match(engine, /renderSharedLayoutWitness/);
  assert.match(engine, /inspectRenderedOverflow/);
  assert.match(engine, /inspectRenderedLayoutGeometry/);
  assert.match(engine, /renderGeometry: comparison\.parity\.renderGeometry/);
  assert.match(engine, /legacyGeometry: observed\.renderedGeometry/);
  assert.match(layout, /const legacyPages = Array\.from\(area\.querySelectorAll\('\.page'\)\)/);
  assert.match(layout, /legacyPages\[pageLayout\.pageNo - 1\]/);
  assert.match(layout, /pageHasSlotRows/);
  assert.match(layout, /spacer\.dataset\.layoutSpacer/);
  assert.match(engine, /async function renderExam\(area, data, ctx = null\)/);
  assert.match(engine, /async function renderSol\(area, data, ctx = null\)/);
  assert.match(engine, /async function renderSolLegacy\(area, data, ctx = null\)/);
  // 문제 모드는 공용 실행기 한 벌만 부른다: 옛 사본(renderExamLegacy)과 examAuthority 갈림이 없다(2026-11-29).
  assert.doesNotMatch(engine, /renderExamLegacy|examAuthority/);
  assert.match(engine, /APExamRenderExecutor\.render\(\{ area, data, deps: ctx\?\.deps \|\| archiveExamDeps \}\)/);
  assert.match(engine, /function renderAnsLegacy\(area, data, perPage = 40, ctx = null\)/);
  assert.match(engine, /APAnswerRenderExecutor\.render\(\{ area, data, perPage, deps: ctx\?\.deps \|\| archiveAnswerDeps \}\)/);
  assert.match(engine, /const authority = requestedAuthority \|\| 'shared'/);
  assert.match(engine, /APSolutionRenderExecutor\.render\(\{ area, data, deps: ctx\?\.deps \|\| archiveSolutionDeps \}\)/);
  assert.match(engine, /const authority = requestedAuthority \|\| 'shared'/);
  assert.match(engine, /solutionAuthority/);
  assert.match(engine, /injectQrToLastExamPage\(area, ctx\);[\s\S]{0,80}injectSubmitQrToLastExamPage\(area, ctx\);/);
});

test('direct mobile problem flow admits only explicitly marked inline images through the raster path', () => {
  const css = fs.readFileSync(path.join(root, 'archive', 'archive2-preview-mobile.css'), 'utf8');
  const mobile = css.slice(css.indexOf('/* Direct problem sheets'));
  assert.match(mobile, /@media screen and \(max-width: 640px\)/);
  assert.match(mobile, /html:not\(\[data-archive2-context\]\):has\(#qpp-display\)\[data-ap-render-ready="true"\]\s+#print-area:has\(\.page-exam-frame\)/);
  assert.match(mobile, /svg:not\(mjx-container svg, \.katex svg\)/);
  assert.match(mobile, /\.q-box \.q-content img\[data-archive-mobile-figure="true"\]:not\(\[hidden\]\)/);
  assert.match(mobile, /\.q-box \.q-content table\.ap-table/);
  assert.doesNotMatch(mobile, /:has\(\.q-box \.q-content img\)/);
  const mixed = fs.readFileSync(path.join(root, 'archive', 'mixed_engine.html'), 'utf8');
  assertLoads(mixed, 'archive2-preview-mobile.css', 'mixed');
  // wrapLatex 본문은 engine.html·mixed_engine.html이 같이 쓰는 render-text.js에 있다.
  const { wrapLatex } = require('../archive/render-text.js');
  const marked = '<img src="assets/images/example/q12.png" class="exam-img" alt="그림" data-archive-mobile-figure="true">';
  assert.equal(wrapLatex('그림을 본다.<br>' + marked), '그림을 본다.<br>' + marked);
});

test('Archive solution executor is a DOM transaction module with injected engine dependencies', () => {
  assert.match(solutionExecutor, /APSolutionRenderExecutor/);
  assert.match(solutionExecutor, /async function render\(\{ area, data, deps \}\)/);
  assert.match(solutionExecutor, /solution-split-staging/);
  assert.match(solutionExecutor, /solution-split-chunk/);
  assert.match(solutionExecutor, /autoCompress\(box\)/);
  assert.match(solutionExecutor, /makeLongSolutionShell\(sourceBox, qNo, true\)/);
  assert.match(solutionExecutor, /solutionImageHtml/);
  assert.doesNotMatch(solutionExecutor, /planLegacySolutionLayout|buildExpectedLayoutMaps/,
    'shared executor must execute the extracted DOM algorithm, not consume planner output');
  const api = require('../archive/solution-render-executor.js');
  assert.equal(typeof api.render, 'function');
});

test('Phase A report uses legacy/shared executor A/B as the authority gate', () => {
  const report = readPrintRenderAuthorityFixture('phase-a-solution-layout-bridge.json');
  assert.equal(report.status, 'PASS');
  assert.equal(report.implementation, 'archive/solution-render-executor.js');
  assert.equal(report.browserEvidence.kind, 'actual-browser-legacy-vs-shared-executor-ab');
  assert.equal(report.productionAuthority, 'shared Solution Executor by default; legacy renderSolLegacy retained as explicit rollback/debug path');
  assert.equal(report.extraction.numericPlanner, 'diagnostic/historical sidecar only; not an authority or promotion gate');
  assert.deepEqual(report.browserEvidence.differenceFields, []);
});

test('Archive answer executor is a mechanical DOM extraction with explicit legacy rollback', () => {
  assert.match(answerExecutor, /APAnswerRenderExecutor/);
  assert.match(answerExecutor, /function render\(\{ area, data, perPage = 40, deps \}\)/);
  assert.match(answerExecutor, /ans-cell-empty/);
  assert.match(answerExecutor, /splitIndex/);
  assert.match(answerExecutor, /group-end/);
  const api = require('../archive/answer-render-executor.js');
  assert.equal(typeof api.render, 'function');
});

test('Archive exam executor is a mechanical DOM extraction with explicit legacy rollback', () => {
  assert.match(examExecutor, /APExamRenderExecutor/);
  assert.match(examExecutor, /async function render\(\{ area, data, deps \}\)/);
  // 2026-11-29: 실행기는 배치를 직접 하지 않는다. 시험지(render)와 오답·반 합성(renderComposed) 모두 균등 칸 엔진에 넘기고, 엔진이 없으면 옛 사본으로 가지 않고 오류로 끝난다.
  assert.equal(examExecutor.split('APEqualSlotEngine.render(').length - 1, 2);
  assert.match(examExecutor, /EQUAL_SLOT_ENGINE_UNAVAILABLE/);
  assert.doesNotMatch(examExecutor, /fitQuestionBox|subjective-4up/);
  assert.match(examExecutor, /renderQuestionImageHTML/);
  assert.match(examExecutor, /renderChoicesHTML/);
  const api = require('../archive/exam-render-executor.js');
  assert.equal(typeof api.render, 'function');
});

test('Archive golden browser fixture records semantic parity across all three output modes', () => {
  const evidence = readPrintRenderAuthorityFixture('phase-3-archive-browser-fixture.json');
  assert.equal(evidence.kind, 'actual-browser-dual-run');
  assert.equal(evidence.legacyRendererRetained, true);
  assert.deepEqual(evidence.results.map(result => result.mode), ['exam', 'solution', 'answer']);
  assert.ok(evidence.results.every(result => result.dualRunEqual === true && result.renderError === ''));
  assert.deepEqual(evidence.results.map(result => result.pages), [20, 15, 2]);
});

test('Archive semantic golden fixture verifies table, image, and view-block subset without claiming the full catalog', () => {
  const evidence = readPrintRenderAuthorityFixture('phase-3-archive-semantic-browser-fixture.json');
  assert.equal(evidence.kind, 'actual-browser-dual-run');
  assert.ok(evidence.results.every(result => result.dualRunEqual === true && result.renderError === ''));
  assert.deepEqual(evidence.renderedFixtureIds, ['question-choice-columns', 'question-fullwidth', 'question-table-math', 'question-problem-png', 'question-solution-svg', 'question-long-solution-continuation', 'question-inline-view-word', 'question-standalone-view-label']);
  assert.equal(evidence.results[0].tableCount, 1);
  assert.equal(evidence.results[0].problemImageCount, 1);
  assert.equal(evidence.results[1].solutionImageCount, 1);
  assert.deepEqual(evidence.longSolutionContinuation.renderedPages, [2, 3]);
  assert.equal(evidence.longSolutionContinuation.continuationTextRange.at(-1), 72);
  assert.match(evidence.longSolutionContinuation.promotionLimit, /not be read as PageMap promotion/);
});
