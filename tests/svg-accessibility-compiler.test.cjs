const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const compilerPath = path.join(__dirname, '..', 'archive', 'tools', 'build-svg-accessibility-index.cjs');

function loadCompiler() {
  assert.ok(fs.existsSync(compilerPath), 'manifest compiler must exist');
  return require(compilerPath);
}

function sha256(bytes) {
  return crypto.createHash('sha256').update(bytes).digest('hex');
}

function gitBlobSha(bytes) {
  const header = Buffer.from(`blob ${bytes.length}\0`, 'utf8');
  return crypto.createHash('sha1').update(Buffer.concat([header, bytes])).digest('hex');
}

function refreshRecordHashes(files) {
  const bytes = fs.readFileSync(files.assetPath);
  const manifest = JSON.parse(fs.readFileSync(files.manifestPath, 'utf8'));
  manifest.records[0].svgSha256 = `sha256:${sha256(bytes)}`;
  manifest.records[0].gitBlobSha = gitBlobSha(bytes);
  fs.writeFileSync(files.manifestPath, JSON.stringify(manifest, null, 2));
}

function setSourceIndexRole(files, visualRole) {
  const sourceIndex = JSON.parse(fs.readFileSync(files.sourceIndexPath, 'utf8'));
  sourceIndex.uses = [{ assetRef: files.record.assetRef, uses: [{ visualRole, sourceExamRef: files.record.sourceExamRef, sourceQid: files.record.sourceQid }] }];
  fs.writeFileSync(files.sourceIndexPath, JSON.stringify(sourceIndex, null, 2));
}

function setSourceIndexUnreferenced(files) {
  const sourceIndex = JSON.parse(fs.readFileSync(files.sourceIndexPath, 'utf8'));
  sourceIndex.uses = [{ assetRef: files.record.assetRef, uses: [] }];
  fs.writeFileSync(files.sourceIndexPath, JSON.stringify(sourceIndex, null, 2));
}

function fixture(t) {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'svg-accessibility-'));
  t.after(() => fs.rmSync(repoRoot, { recursive: true, force: true }));
  const assetPath = path.join(repoRoot, 'archive', 'assets', 'images', 'sample.svg');
  fs.mkdirSync(path.dirname(assetPath), { recursive: true });
  const bytes = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-title svg-desc"><title id="svg-title">원과 중심</title><desc id="svg-desc">중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림</desc><circle r="5"/></svg>\n');
  fs.writeFileSync(assetPath, bytes);
  const record = {
    assetRef: 'assets/images/sample.svg',
    svgSha256: `sha256:${sha256(bytes)}`,
    gitBlobSha: gitBlobSha(bytes),
    visualRole: 'problem',
    titleKo: '원과 중심',
    descriptionKo: '중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림',
    sourceExamRef: 'archive/exams/sample.js',
    sourceQid: 'sample-q1',
    provenanceStatus: 'SOURCE_BOUND',
    answerHintFree: true
  };
  const manifestPath = path.join(repoRoot, 'archive', 'data', 'svg-accessibility-manifest.v1.json');
  const outputPath = path.join(repoRoot, 'archive', 'data', 'svg-accessibility-index.js');
  const sourceIndexPath = path.join(repoRoot, 'archive', 'analysis', 'svg-language-cleanup-20261014', 'stage3-source-index.json');
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  fs.writeFileSync(manifestPath, JSON.stringify({ schemaVersion: 'SVG_STUDENT_ACCESSIBILITY_V1', recordCount: 1, records: [record] }, null, 2));
  fs.mkdirSync(path.dirname(sourceIndexPath), { recursive: true });
  fs.writeFileSync(sourceIndexPath, JSON.stringify({
    schemaVersion: 'SVG_LANGUAGE_STAGE3_SOURCE_INDEX_V1',
    uses: [{ assetRef: record.assetRef, uses: [{ visualRole: 'problem', sourceExamRef: record.sourceExamRef, sourceQid: record.sourceQid }] }]
  }, null, 2));
  return { repoRoot, manifestPath, outputPath, sourceIndexPath, assetPath, bytes, record };
}

test('manifest compiler validates current SVG hashes and emits the browser projection', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  const report = compileManifest(files);
  const sourceIndexSha256 = `sha256:${sha256(fs.readFileSync(files.sourceIndexPath))}`;
  assert.deepEqual(report, { recordCount: 1, qualityAdvisory: [], outputPath: files.outputPath, sourceIndexSha256 });
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(files.outputPath, 'utf8'), context);
  assert.equal(context.window.APSvgAccessibilityIndex.records[0].assetRef, files.record.assetRef);
  assert.equal(context.window.APSvgAccessibilityIndex.records[0].descriptionKo, files.record.descriptionKo);
  assert.equal(context.window.APSvgAccessibilityIndex.sourceIndexSha256, sourceIndexSha256);
  const firstProjection = fs.readFileSync(files.outputPath);
  compileManifest(files);
  assert.deepEqual(fs.readFileSync(files.outputPath), firstProjection);
});

test('manifest compiler fails closed when either current SVG checksum is stale', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  fs.appendFileSync(files.assetPath, '<!-- changed -->');
  assert.throws(() => compileManifest(files), /SVG_ACCESSIBILITY_HASH_MISMATCH/);
});

test('manifest compiler fails closed when accessible text differs from the current SVG title and description', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  const manifest = JSON.parse(fs.readFileSync(files.manifestPath, 'utf8'));
  manifest.records[0].descriptionKo = '다른 그림 설명';
  fs.writeFileSync(files.manifestPath, JSON.stringify(manifest));
  assert.throws(() => compileManifest(files), /SVG_ACCESSIBILITY_METADATA_MISMATCH/);
});

test('manifest compiler requires source refs for SOURCE_BOUND records and empty source refs for ASSET_ONLY records', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  const manifest = JSON.parse(fs.readFileSync(files.manifestPath, 'utf8'));
  setSourceIndexUnreferenced(files);
  manifest.records[0].provenanceStatus = 'ASSET_ONLY';
  manifest.records[0].visualRole = 'solution';
  manifest.records[0].sourceExamRef = '';
  manifest.records[0].sourceQid = '';
  manifest.records[0].answerHintFree = false;
  fs.writeFileSync(files.manifestPath, JSON.stringify(manifest));
  assert.equal(compileManifest(files).recordCount, 1);

  manifest.records[0].provenanceStatus = 'SOURCE_BOUND';
  fs.writeFileSync(files.manifestPath, JSON.stringify(manifest));
  assert.throws(() => compileManifest(files), /INVALID_SVG_ACCESSIBILITY_PROVENANCE_REFS/);
  manifest.records[0].provenanceStatus = 'ASSET_ONLY';
  manifest.records[0].sourceExamRef = 'archive/exams/sample.js';
  manifest.records[0].sourceQid = 'sample-q1';
  fs.writeFileSync(files.manifestPath, JSON.stringify(manifest));
  assert.throws(() => compileManifest(files), /INVALID_SVG_ACCESSIBILITY_PROVENANCE_REFS/);
  manifest.records[0].sourceExamRef = '';
  manifest.records[0].sourceQid = '';
  manifest.records[0].answerHintFree = true;
  fs.writeFileSync(files.manifestPath, JSON.stringify(manifest));
  assert.throws(() => compileManifest(files), /SVG_ACCESSIBILITY_ASSET_ONLY_NOT_HINT_CLEARED/);
});

test('manifest compiler does not erase source binding required by the final role roster', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  setSourceIndexRole(files, 'solution');
  const manifest = JSON.parse(fs.readFileSync(files.manifestPath, 'utf8'));
  manifest.records[0].visualRole = 'solution';
  manifest.records[0].provenanceStatus = 'ASSET_ONLY';
  manifest.records[0].sourceExamRef = '';
  manifest.records[0].sourceQid = '';
  manifest.records[0].answerHintFree = false;
  fs.writeFileSync(files.manifestPath, JSON.stringify(manifest));
  assert.throws(() => compileManifest(files), /SVG_ACCESSIBILITY_PROVENANCE_SOURCE_INDEX_MISMATCH/);
});

test('manifest compiler will not project a problem description without source binding and answer-hint clearance', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  const manifest = JSON.parse(fs.readFileSync(files.manifestPath, 'utf8'));
  manifest.records[0].visualRole = 'problem';
  manifest.records[0].provenanceStatus = 'ASSET_ONLY';
  manifest.records[0].sourceExamRef = '';
  manifest.records[0].sourceQid = '';
  manifest.records[0].answerHintFree = false;
  fs.writeFileSync(files.manifestPath, JSON.stringify(manifest));
  assert.throws(() => compileManifest(files), /SVG_ACCESSIBILITY_PROBLEM_NOT_SOURCE_BOUND/);
});

test('manifest compiler rejects duplicate role keys and unsafe asset refs', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  const duplicate = { ...files.record, titleKo: '다른 제목' };
  fs.writeFileSync(files.manifestPath, JSON.stringify({ schemaVersion: 'SVG_STUDENT_ACCESSIBILITY_V1', recordCount: 2, records: [files.record, duplicate] }));
  assert.throws(() => compileManifest(files), /DUPLICATE_SVG_ACCESSIBILITY_RECORD/);
  fs.writeFileSync(files.manifestPath, JSON.stringify({
    schemaVersion: 'SVG_STUDENT_ACCESSIBILITY_V1',
    recordCount: 1,
    records: [{ ...files.record, assetRef: '../../outside.svg' }]
  }));
  assert.throws(() => compileManifest(files), /INVALID_SVG_ACCESSIBILITY_ASSET_REF/);
  fs.writeFileSync(files.manifestPath, JSON.stringify({
    schemaVersion: 'SVG_STUDENT_ACCESSIBILITY_V1',
    recordCount: 1,
    records: [{ ...files.record, assetRef: 'assets/%2e%2e/outside.svg' }]
  }));
  assert.throws(() => compileManifest(files), /INVALID_SVG_ACCESSIBILITY_ASSET_REF/);
});

test('manifest compiler preserves the exact asset and role denominator in the stage-three source index', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  const sourceIndex = JSON.parse(fs.readFileSync(files.sourceIndexPath, 'utf8'));
  sourceIndex.uses.push({
    assetRef: 'assets/images/missing-role.svg',
    uses: [{ visualRole: 'solution', sourceExamRef: files.record.sourceExamRef, sourceQid: files.record.sourceQid }]
  });
  fs.writeFileSync(files.sourceIndexPath, JSON.stringify(sourceIndex));
  assert.throws(() => compileManifest(files), /SVG_ACCESSIBILITY_MANIFEST_COVERAGE_MISMATCH/);
});

test('manifest compiler binds each SOURCE_BOUND record to a source exam and question in the current role roster', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  const manifest = JSON.parse(fs.readFileSync(files.manifestPath, 'utf8'));
  manifest.records[0].sourceQid = 'other-qid';
  fs.writeFileSync(files.manifestPath, JSON.stringify(manifest));
  assert.throws(() => compileManifest(files), /SVG_ACCESSIBILITY_SOURCE_REF_NOT_IN_ROSTER/);
});

test('manifest compiler runs the student-facing English and aria contract on final SVG bytes', t => {
  const { compileManifest } = loadCompiler();
  const files = fixture(t);
  fs.writeFileSync(files.assetPath, '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-title svg-desc"><title id="svg-title">원과 중심</title><desc id="svg-desc">중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림</desc><text>negative branch</text></svg>\n');
  refreshRecordHashes(files);
  assert.throws(() => compileManifest(files), /SVG_STUDENT_LANGUAGE_CONTRACT_FAIL/);

  fs.writeFileSync(files.assetPath, '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="missing svg-desc"><title id="svg-title">원과 중심</title><desc id="svg-desc">중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림</desc></svg>\n');
  refreshRecordHashes(files);
  assert.throws(() => compileManifest(files), /SVG_STUDENT_LANGUAGE_CONTRACT_FAIL/);
});

test('production compiler discovers a newly referenced SVG without a task audit source-index', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t);
  const report = compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  assert.equal(report.scopeMode, 'EXPLICIT_BASE');
  assert.equal(report.recordCount, 2);
  assert.equal(report.sourceIndexPath, undefined);
  const projection = { window: {} };
  vm.runInNewContext(fs.readFileSync(files.outputPath, 'utf8'), projection);
  assert.deepEqual(
    Array.from(projection.window.APSvgAccessibilityIndex.records, record => record.assetRef).sort(),
    ['assets/images/new.svg', 'assets/images/sample.svg']
  );
  const discovered = projection.window.APSvgAccessibilityIndex.records.find(record => record.assetRef === 'assets/images/new.svg');
  assert.equal(discovered.visualRole, 'problem');
  assert.equal(discovered.sourceQid, 'sample-q2');
  assert.equal(discovered.answerHintFree, true);
  assert.equal(discovered.semanticClearanceOrigin, 'PRODUCTION_SOURCE_IMAGE_BINDING');
  assert.ok(fs.statSync(files.outputPath).size < 20_000, 'projection includes roster digest, not embedded source-index bytes');
  assert.doesNotMatch(fs.readFileSync(files.outputPath, 'utf8'), /sourceIndexBytes/);
});

test('production compiler retains a byte-current managed problem clearance when its exact source binding remains current', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t);
  const report = compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(files.outputPath, 'utf8'), context);
  const current = Array.from(context.window.APSvgAccessibilityIndex.records).find(record => record.assetRef === 'assets/images/sample.svg');
  assert.equal(report.recordCount, 2);
  assert.equal(current.answerHintFree, true);
  assert.equal(current.semanticClearanceOrigin, 'MANAGED_VERIFIED_RECORD');
});

test('production compiler lists description-quality shortfalls as advisory and still blocks real SVG defects', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t);
  const newSvg = path.join(files.repoRoot, 'archive', 'assets', 'images', 'new.svg');
  const write = (title, description, aria = 'svg-title svg-desc') => fs.writeFileSync(newSvg,
    `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${aria}"><title id="svg-title">${title}</title><desc id="svg-desc">${description}</desc><circle r="5"/></svg>\n`);
  // 설명 문구 품질 미달: 게시(색인 생성)를 막지 않고 목록에 남는다.
  write('도형의 관계', '문항의 핵심 관계를 표시한 도형');
  const report = compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  assert.equal(report.recordCount, 2);
  assert.ok(report.qualityAdvisory.some(row => row.assetRef === 'assets/images/new.svg' && row.code === 'SVG_ACCESSIBILITY_DESCRIPTION_NOT_SUBSTANTIVE'), JSON.stringify(report.qualityAdvisory));
  // 엔진 그림의 aria 참조 깨짐(보이지 않는 표기)은 목록으로만 남고 통과한다. 축척 안내도 막지 않고 목록으로 남는다(2026-11-29).
  fs.writeFileSync(newSvg, '<svg xmlns="http://www.w3.org/2000/svg" data-engine-version="geometry-visual-v1" role="img" aria-labelledby="missing svg-desc"><title id="svg-title">직선과 점</title><desc id="svg-desc">한 점을 지나고 기울기가 일정한 직선을 나타낸 그림</desc></svg>\n');
  const ariaReport = compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  assert.ok(ariaReport.qualityAdvisory.some(row => row.assetRef === 'assets/images/new.svg' && row.code === 'SVG_ACCESSIBILITY_ARIA_REFERENCE_INVALID'), JSON.stringify(ariaReport.qualityAdvisory));
  fs.writeFileSync(newSvg, '<svg xmlns="http://www.w3.org/2000/svg" data-engine-version="geometry-visual-v1" role="img" aria-labelledby="svg-title svg-desc"><title id="svg-title">직선과 점</title><desc id="svg-desc">한 점을 지나고 기울기가 일정한 직선을 나타낸 그림</desc><text>축척: x,y 동일 단위</text></svg>\n');
  const scaleReport = compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  assert.equal(scaleReport.recordCount, 2);
  assert.ok(scaleReport.qualityAdvisory.some(row => row.assetRef === 'assets/images/new.svg' && row.code === 'SVG_SCALE_GUIDANCE_FORBIDDEN'), JSON.stringify(scaleReport.qualityAdvisory));
});

test('production compiler lets a legacy or engine SVG without accessibility markup through with a machine substitute name, but blocks visible defects', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t);
  const newSvg = path.join(files.repoRoot, 'archive', 'assets', 'images', 'new.svg');
  const compile = () => compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  const rowOf = report => {
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(files.outputPath, 'utf8'), context);
    return Array.from(context.window.APSvgAccessibilityIndex.records).find(record => record.assetRef === 'assets/images/new.svg');
  };
  // legacy: no title/desc/role/aria at all -> passes, listed, the row carries a machine substitute name and the marker field
  fs.writeFileSync(newSvg, '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><circle r="5"/></svg>\n');
  const report = compile();
  assert.equal(report.recordCount, 2);
  assert.ok(report.qualityAdvisory.some(row => row.assetRef === 'assets/images/new.svg' && row.code === 'SVG_ACCESSIBILITY_LEGACY_TEXT_SUBSTITUTED'), JSON.stringify(report.qualityAdvisory));
  assert.ok(report.qualityAdvisory.some(row => row.assetRef === 'assets/images/new.svg' && row.code === 'SVG_ACCESSIBILITY_TITLE_DESC_REQUIRED'));
  const row = rowOf();
  assert.equal(row.textSource, 'MACHINE_SUBSTITUTE');
  assert.equal(row.titleKo, 'sample 2번 문제 그림');
  assert.equal(row.descriptionKo, row.titleKo);
  // legacy with real text but broken references/role: the real text is used (no substitute), still listed
  fs.writeFileSync(newSvg, '<svg xmlns="http://www.w3.org/2000/svg"><title>직선과 점</title><desc>한 점을 지나고 기울기가 일정한 직선을 나타낸 그림</desc></svg>\n');
  const withText = compile();
  assert.ok(withText.qualityAdvisory.some(item => item.code === 'SVG_ACCESSIBILITY_ROLE_IMG_REQUIRED'));
  assert.equal(rowOf().textSource, undefined);
  assert.equal(rowOf().titleKo, '직선과 점');
  // engine output (engine marker) missing its invisible markup is no longer blocked (run 45334205571): it passes, is listed, and its row carries the machine substitute name
  const engineMissing = [
    ['data-engine-version="geometry-visual-v1"', 'engine-version'],
    ['data-stat-chart="stat-chart-figure-v1" data-publication-profile="fragment-publication-spike-v1"', 'stat-chart'],
    ['data-composite="composite-panels-v1"', 'composite (new-path marker; new.svg is a new file at the base)']
  ];
  for (const [marker, label] of engineMissing) {
    fs.writeFileSync(newSvg, `<svg xmlns="http://www.w3.org/2000/svg" ${marker}><circle r="5"/></svg>
`);
    const engineReport = compile();
    assert.equal(engineReport.recordCount, 2, label);
    assert.ok(engineReport.qualityAdvisory.some(item => item.assetRef === 'assets/images/new.svg' && item.code === 'SVG_ACCESSIBILITY_TITLE_DESC_REQUIRED'), label + JSON.stringify(engineReport.qualityAdvisory));
    assert.equal(rowOf().textSource, 'MACHINE_SUBSTITUTE', label);
    assert.equal(rowOf().titleKo, 'sample 2번 문제 그림', label);
  }
  // visible defects, referenced duplicate ids and a missing root keep blocking even for legacy figures
  const legacyHead = '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="t d">';
  const body = '<title id="t">직선과 점</title><desc id="d">한 점을 지나고 기울기가 일정한 직선을 나타낸 그림</desc>';
  // scale guidance text: listed only, for a legacy figure and for engine output alike (2026-11-29); visible internal text stays blocked for engine output
  fs.writeFileSync(newSvg, `${legacyHead}${body}<text>축척: x,y 동일 단위</text></svg>\n`);
  assert.ok(compile().qualityAdvisory.some(row => row.assetRef === 'assets/images/new.svg' && row.code === 'SVG_SCALE_GUIDANCE_FORBIDDEN'));
  fs.writeFileSync(newSvg, `${legacyHead.replace('<svg ', '<svg data-engine-version="geometry-visual-v1" ')}${body}<text>축척: x,y 동일 단위</text></svg>\n`);
  assert.ok(compile().qualityAdvisory.some(row => row.assetRef === 'assets/images/new.svg' && row.code === 'SVG_SCALE_GUIDANCE_FORBIDDEN'), 'engine scale guidance is listed, not blocked');
  fs.writeFileSync(newSvg, `${legacyHead.replace('<svg ', '<svg data-engine-version="geometry-visual-v1" ')}${body}<text>source 값</text></svg>
`);
  assert.throws(compile, /INTERNAL_STUDENT_TEXT_FORBIDDEN/);
  // a duplicate id that a shape points at (url(#id)) blocks; one nobody points at is only listed
  fs.writeFileSync(newSvg, `${legacyHead}${body}<g id="same"/><g id="same"/><rect fill="url(#same)"/></svg>\n`);
  assert.throws(compile, /DUPLICATE_ID/);
  fs.writeFileSync(newSvg, `${legacyHead}${body}<g id="same"/><g id="same"/></svg>\n`);
  assert.ok(compile().qualityAdvisory.some(row => row.assetRef === 'assets/images/new.svg' && row.code === 'SVG_ACCESSIBILITY_DUPLICATE_ID_UNREFERENCED'));
  fs.writeFileSync(newSvg, 'not an svg\n');
  assert.throws(compile, /SVG_ROOT_MISSING|SVG_STUDENT_LANGUAGE_CONTRACT_FAIL/);
});

test('the new-file check reads the base asset list with git once, lazily, and fails loudly when git fails', () => {
  const { createBaseAssetLookup } = loadCompiler();
  const calls = [];
  const run = (program, args) => { calls.push([program, ...args]); return 'archive/assets/images/한글 폴더/old.svg\0archive/assets/images/b.svg\0'; };
  const isNew = createBaseAssetLookup('/repo', 'abc123', run);
  assert.equal(calls.length, 0, 'nothing is read until the first question');
  for (let i = 0; i < 1000; i++) assert.equal(isNew('assets/images/b.svg'), false);
  assert.equal(isNew('assets/images/한글 폴더/old.svg'), false);
  assert.equal(isNew('assets/images/new.svg'), true);
  assert.equal(calls.length, 1, 'one git call for every lookup');
  assert.ok(calls[0].includes('-z') && calls[0].includes('ls-tree') && calls[0].includes('abc123'));
  const failing = createBaseAssetLookup('/repo', 'abc123', () => { throw Object.assign(new Error('boom'), { stderr: Buffer.from('bad object') }); });
  assert.throws(() => failing('assets/images/x.svg'), /SVG_ACCESSIBILITY_GIT_SCOPE_FAILED.*bad object/);
});

test('the new-file question is asked only for a figure with a new-path marker and no confirmed marker', () => {
  const { isEngineSvg } = require(path.join(__dirname, '..', 'archive', 'tools', 'svg-language-contract.cjs'));
  let asked = 0;
  const newPath = () => { asked += 1; return true; };
  const svg = marker => `<svg xmlns="http://www.w3.org/2000/svg" ${marker}></svg>`;
  assert.equal(isEngineSvg(svg(''), { newPath }), false);
  assert.equal(isEngineSvg(svg('data-engine-version="geometry-visual-v1"'), { newPath }), true);
  assert.equal(isEngineSvg(svg('data-stat-chart="stat-chart-figure-v1" data-composite="composite-panels-v1"'), { newPath }), true);
  assert.equal(asked, 0, 'unmarked and confirmed-marker figures never ask');
  assert.equal(isEngineSvg(svg('data-composite="composite-panels-v1"'), { newPath }), true);
  assert.equal(asked, 1);
});

function productionFixture(t, sourceRoot = 'archive/exams') {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'svg-accessibility-production-'));
  t.after(() => fs.rmSync(repoRoot, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', ['-C', repoRoot, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  git('init', '-q');
  git('config', 'user.email', 'test@example.invalid');
  git('config', 'user.name', 'SVG test');
  const assetDir = path.join(repoRoot, 'archive', 'assets', 'images');
  const sourceDir = path.join(repoRoot, sourceRoot);
  const manifestDir = path.join(repoRoot, 'archive', 'data');
  fs.mkdirSync(assetDir, { recursive: true });
  fs.mkdirSync(sourceDir, { recursive: true });
  fs.mkdirSync(manifestDir, { recursive: true });
  const svg = (title, description) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-title svg-desc"><title id="svg-title">${title}</title><desc id="svg-desc">${description}</desc><circle r="5"/></svg>\n`);
  const oldBytes = svg('원과 중심', '중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림');
  fs.writeFileSync(path.join(assetDir, 'sample.svg'), oldBytes);
  const sourceRef = `${sourceRoot}/sample.js`;
  fs.writeFileSync(path.join(repoRoot, sourceRef), "window.questions=[{qid:'sample-q1',image:'assets/images/sample.svg'}];\n");
  const managedRecord = {
    assetRef: 'assets/images/sample.svg', svgSha256: `sha256:${sha256(oldBytes)}`, gitBlobSha: gitBlobSha(oldBytes),
    visualRole: 'problem', titleKo: '원과 중심', descriptionKo: '중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림',
    sourceExamRef: sourceRef, sourceQid: 'sample-q1', provenanceStatus: 'SOURCE_BOUND', answerHintFree: true
  };
  fs.writeFileSync(path.join(manifestDir, 'svg-accessibility-manifest.v1.json'), JSON.stringify({ schemaVersion: 'SVG_STUDENT_ACCESSIBILITY_V1', recordCount: 1, records: [managedRecord] }));
  fs.writeFileSync(path.join(manifestDir, 'svg-accessibility-index.js'), '');
  git('add', '.');
  git('commit', '-qm', 'fixture baseline');
  const baseRef = git('rev-parse', 'HEAD');
  const newBytes = svg('직선과 점', '한 점을 지나고 기울기가 일정한 직선을 나타낸 그림');
  fs.writeFileSync(path.join(assetDir, 'new.svg'), newBytes);
  fs.writeFileSync(path.join(repoRoot, sourceRef), "window.questions=[{qid:'sample-q1',image:'assets/images/sample.svg'},{qid:'sample-q2',image:'assets/images/new.svg'}];\n");
  return { repoRoot, baseRef, git, outputPath: path.join(manifestDir, 'svg-accessibility-index.js') };
}

test('production compiler accepts retiring an unmanaged SVG when its source uses a raster replacement', t => {
  const { compileManifest } = loadCompiler();
  const { repoRoot, git, outputPath } = productionFixture(t);
  const svgPath = path.join(repoRoot, 'archive', 'assets', 'images', 'new.svg');
  const sourcePath = path.join(repoRoot, 'archive', 'exams', 'sample.js');
  const priorSource = fs.readFileSync(sourcePath, 'utf8');
  git('add', '.');
  git('commit', '-qm', 'add source-bound SVG without a managed row');
  const baseRef = git('rev-parse', 'HEAD');
  const compile = () => compileManifest({ repoRoot, baseRef });

  fs.unlinkSync(svgPath);
  fs.writeFileSync(path.join(path.dirname(svgPath), 'new.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aX2cAAAAASUVORK5CYII=', 'base64'));
  fs.writeFileSync(sourcePath, priorSource.replace('new.svg', 'new.png'));
  assert.equal(compile().recordCount, 1);
  assert.doesNotMatch(fs.readFileSync(outputPath, 'utf8'), /new\.svg/);

  fs.writeFileSync(sourcePath, priorSource);
  assert.throws(compile, /SVG_ACCESSIBILITY_ASSET_NOT_FOUND:assets\/images\/new\.svg/);
});

test('production compiler derives a new Generated problem row from the current source image binding', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t, 'archive/generated/lite/v1/shards');
  compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(files.outputPath, 'utf8'), context);
  const generated = Array.from(context.window.APSvgAccessibilityIndex.records).find(record => record.assetRef === 'assets/images/new.svg');
  assert.equal(generated.sourceExamRef, 'archive/generated/lite/v1/shards/sample.js');
  assert.equal(generated.answerHintFree, true);
  assert.equal(generated.semanticClearanceOrigin, 'GENERATED_PRODUCTION_SOURCE_IMAGE_BINDING');
});

test('student SVG accessibility index carries Korean text for the Geumdang solution figures without pinning their bytes', () => {
  // 그림은 계속 고쳐지므로 색인의 해시가 현재 그림과 같아야 한다고 고정하지 않는다(관리 행이 낡으면 빌더가 다시 만든다). 행이 있고 학생용 한글 title/desc가 있는지만 본다.
  const indexPath = path.join(__dirname, '..', 'archive', 'data', 'svg-accessibility-index.js');
  const assetRefs = [
    'assets/images/24_금당고_2학기_중간_고1_기출/q03-solution.svg',
    'assets/images/24_금당고_2학기_중간_고1_기출/q16-solution.svg'
  ];
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(indexPath, 'utf8'), context);
  const index = context.window.APSvgAccessibilityIndex;
  for (const assetRef of assetRefs) {
    const current = Array.from(index.records).find(record => record.assetRef === assetRef && record.visualRole === 'solution');
    assert.ok(current, assetRef);
    assert.match(current.titleKo, /[가-힣]/);
    assert.match(current.descriptionKo, /[가-힣]/);
    assert.match(current.svgSha256, /^sha256:[a-f0-9]{64}$/);
    assert.match(current.gitBlobSha, /^[a-f0-9]{40}$/);
  }
});

test('production compiler rebuilds a managed row from the current SVG when its hash or text went stale, lists it, and leaves the manifest file untouched', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t);
  const sample = path.join(files.repoRoot, 'archive', 'assets', 'images', 'sample.svg');
  const manifestPath = path.join(files.repoRoot, 'archive', 'data', 'svg-accessibility-manifest.v1.json');
  const manifestBefore = fs.readFileSync(manifestPath);
  const edited = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="svg-title svg-desc"><title id="svg-title">원과 중심</title><desc id="svg-desc">중심에서 원 위의 점까지의 거리가 같은 원과 반지름을 나타낸 그림</desc><circle r="5"/><path d="M0 0L5 0"/></svg>\n');
  fs.writeFileSync(sample, edited);
  const report = compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  assert.equal(report.recordCount, 2);
  assert.ok(report.qualityAdvisory.some(row => row.assetRef === 'assets/images/sample.svg' && row.code === 'SVG_ACCESSIBILITY_MANAGED_ROW_STALE'), JSON.stringify(report.qualityAdvisory));
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(files.outputPath, 'utf8'), context);
  const row = Array.from(context.window.APSvgAccessibilityIndex.records).find(record => record.assetRef === 'assets/images/sample.svg');
  assert.equal(row.svgSha256, `sha256:${sha256(edited)}`);
  assert.equal(row.gitBlobSha, gitBlobSha(edited));
  assert.equal(row.descriptionKo, '중심에서 원 위의 점까지의 거리가 같은 원과 반지름을 나타낸 그림');
  assert.equal(row.semanticClearanceOrigin, 'PRODUCTION_SOURCE_IMAGE_BINDING', 'the old human clearance is not carried over to new bytes');
  assert.equal(row.sourceQid, 'sample-q1');
  assert.deepEqual(fs.readFileSync(manifestPath), manifestBefore, 'the manifest file keeps its history');
  // a description-only change is stale too
  fs.writeFileSync(sample, edited.toString('utf8').replace('반지름을 ', '반지름과 중심을 '));
  assert.ok(compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef }).qualityAdvisory.some(item => item.code === 'SVG_ACCESSIBILITY_MANAGED_ROW_STALE'));
});

test('production compiler rebuilds an obsolete managed substitute from a repaired engine description', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t);
  const manifestPath = path.join(files.repoRoot, 'archive', 'data', 'svg-accessibility-manifest.v1.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const record = manifest.records[0];
  record.textSource = 'MACHINE_SUBSTITUTE';
  record.titleKo = '문제 그림';
  record.descriptionKo = '시험지에 표시된 문제 그림';
  const manifestBefore = JSON.stringify(manifest);
  fs.writeFileSync(manifestPath, manifestBefore);

  const file = path.join(files.repoRoot, 'archive', record.assetRef);
  const repaired = fs.readFileSync(file, 'utf8').replace('<svg ', '<svg data-engine-version="geometry-visual-v1" ');
  fs.writeFileSync(file, repaired);
  const report = compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  assert.ok(report.qualityAdvisory.some(row => row.assetRef === record.assetRef && row.code === 'SVG_ACCESSIBILITY_MANAGED_ROW_STALE'));
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(files.outputPath, 'utf8'), context);
  const row = Array.from(context.window.APSvgAccessibilityIndex.records).find(row => row.assetRef === record.assetRef);
  assert.equal(row.titleKo, '원과 중심');
  assert.equal(row.descriptionKo, '중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림');
  assert.equal(row.textSource, undefined);
  assert.equal(fs.readFileSync(manifestPath, 'utf8'), manifestBefore);
});

test('production compiler still blocks a stale managed row whose SVG is missing or unparsable, and rebuilds one whose engine SVG lost its invisible markup', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t);
  const sample = path.join(files.repoRoot, 'archive', 'assets', 'images', 'sample.svg');
  const compile = () => compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  fs.writeFileSync(sample, 'not an svg\n');
  assert.throws(compile, /SVG_ROOT_MISSING|SVG_STUDENT_LANGUAGE_CONTRACT_FAIL/);
  fs.writeFileSync(sample, '<svg xmlns="http://www.w3.org/2000/svg" data-engine-version="geometry-visual-v1"><circle r="5"/></svg>\n');
  // engine figure missing only the invisible markup: a stale managed row is rebuilt with the substitute name, not blocked
  assert.equal(compile().recordCount, 2);
  fs.rmSync(sample);
  assert.throws(compile, /SVG_ACCESSIBILITY_ASSET_NOT_FOUND|ENOENT/);
});

test('production compiler gives a figure with an internal term in its hidden title/desc a machine substitute row (old or engine figure) but keeps blocking visible internal text', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t);
  const newSvg = path.join(files.repoRoot, 'archive', 'assets', 'images', 'new.svg');
  const compile = () => compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  const rowOf = () => {
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(files.outputPath, 'utf8'), context);
    return Array.from(context.window.APSvgAccessibilityIndex.records).find(record => record.assetRef === 'assets/images/new.svg');
  };
  const head = extra => '<svg xmlns="http://www.w3.org/2000/svg" ' + extra + ' role="img" aria-labelledby="t d">';
  const body = '<title id="t">직선과 점</title><desc id="d">한 점을 지나고 source 기울기가 일정한 직선을 나타낸 그림</desc>';
  for (const marker of ['', 'data-engine-version="geometry-visual-v1"']) {
    fs.writeFileSync(newSvg, head(marker) + body + '<circle r="5"/></svg>\n');
    const report = compile();
    assert.ok(report.qualityAdvisory.some(row => row.assetRef === 'assets/images/new.svg' && row.code === 'SVG_INTERNAL_STUDENT_TEXT_FORBIDDEN' && row.surface === 'desc'), JSON.stringify(report.qualityAdvisory));
    assert.ok(report.qualityAdvisory.some(row => row.code === 'SVG_ACCESSIBILITY_INTERNAL_TEXT_SUBSTITUTED'));
    const row = rowOf();
    assert.equal(row.textSource, 'MACHINE_SUBSTITUTE');
    assert.doesNotMatch(row.descriptionKo, /source/);
  }
  fs.writeFileSync(newSvg, head('') + body + '<text>source</text></svg>\n');
  assert.throws(compile, /INTERNAL_STUDENT_TEXT_FORBIDDEN:source@text/);
  fs.writeFileSync(newSvg, head('data-engine-version="geometry-visual-v1"') + body + '<text>source</text></svg>\n');
  assert.throws(compile, /INTERNAL_STUDENT_TEXT_FORBIDDEN:source@text/);
});

test('production compiler rebuilds a stale managed row that has no live source use (asset-only solution)', t => {
  const { compileManifest } = loadCompiler();
  const files = productionFixture(t);
  const assetDir = path.join(files.repoRoot, 'archive', 'assets', 'images');
  const manifestPath = path.join(files.repoRoot, 'archive', 'data', 'svg-accessibility-manifest.v1.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const orphanOld = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="t d"><title id="t">원과 중심</title><desc id="d">중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림</desc><circle r="5"/></svg>\n');
  const orphanNew = Buffer.from(orphanOld.toString('utf8').replace('<circle r="5"/>', '<circle r="6"/>').replace('원을 나타낸', '원과 중심을 나타낸'));
  fs.writeFileSync(path.join(assetDir, 'orphan.svg'), orphanNew);
  manifest.records.push({
    assetRef: 'assets/images/orphan.svg', svgSha256: `sha256:${sha256(orphanOld)}`, gitBlobSha: gitBlobSha(orphanOld),
    visualRole: 'solution', titleKo: '원과 중심', descriptionKo: '중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림',
    sourceExamRef: '', sourceQid: '', provenanceStatus: 'ASSET_ONLY', answerHintFree: false
  });
  manifest.recordCount = manifest.records.length;
  fs.writeFileSync(manifestPath, JSON.stringify(manifest));
  const report = compileManifest({ repoRoot: files.repoRoot, baseRef: files.baseRef });
  assert.ok(report.qualityAdvisory.some(row => row.assetRef === 'assets/images/orphan.svg' && row.code === 'SVG_ACCESSIBILITY_MANAGED_ROW_STALE'), JSON.stringify(report.qualityAdvisory));
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(files.outputPath, 'utf8'), context);
  const orphan = Array.from(context.window.APSvgAccessibilityIndex.records).find(record => record.assetRef === 'assets/images/orphan.svg');
  assert.equal(orphan.visualRole, 'solution');
  assert.equal(orphan.provenanceStatus, 'ASSET_ONLY');
  assert.equal(orphan.answerHintFree, false);
  assert.equal(orphan.svgSha256, `sha256:${sha256(orphanNew)}`);
  assert.equal(orphan.descriptionKo, '중심에서 원 위의 점까지의 거리가 같은 원과 중심을 나타낸 그림');
});

test('--quality-report lists every flagged SVG with its exams and text, English/math-markup findings first, and never blocks', t => {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'svg-quality-report-'));
  t.after(() => fs.rmSync(repoRoot, { recursive: true, force: true }));
  const dir = path.join(repoRoot, 'archive', 'assets', 'images');
  fs.mkdirSync(dir, { recursive: true });
  const svg = (title, desc) => `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="t d"><title id="t">${title}</title><desc id="d">${desc}</desc></svg>\n`;
  fs.writeFileSync(path.join(dir, 'good.svg'), svg('원과 중심', '중심에서 원 위의 점까지의 거리가 같은 원을 나타낸 그림'));
  fs.writeFileSync(path.join(dir, 'generic.svg'), svg('도형의 관계', '문항의 핵심 관계를 표시한 도형'));
  fs.writeFileSync(path.join(dir, 'english.svg'), svg('similar triangles', 'Right triangle ADE with a right angle at D and a parallel segment BC'));
  fs.writeFileSync(path.join(dir, 'broken.svg'), '<svg xmlns="http://www.w3.org/2000/svg"><circle r="5"/></svg>\n');
  const uses = { uses: [{ assetRef: 'assets/images/english.svg', uses: [{ visualRole: 'solution', sourceExamRef: 'archive/exams/a.js', sourceQid: 'q3' }, { visualRole: 'solution', sourceExamRef: 'archive/exams/b.js', sourceQid: 'q9' }] }] };
  const { writeQualityReport } = require(path.join(__dirname, '..', 'archive', 'tools', 'svg-quality-report.cjs'));
  const out = path.join(repoRoot, 'report.tsv');
  const result = writeQualityReport({ repoRoot, outPath: out, uses });
  assert.equal(result.scanned, 4);
  assert.equal(result.flagged, 3);
  const rows = fs.readFileSync(out, 'utf8').trim().split('\n').slice(1).map(line => line.split('\t'));
  assert.equal(rows[0][0], 'assets/images/english.svg', 'English/math-markup findings come first');
  assert.equal(rows[0][1], 'quality');
  assert.equal(rows[0][4], 'archive/exams/a.js;archive/exams/b.js');
  assert.equal(rows[0][5], 'archive/exams/a.js#q3;archive/exams/b.js#q9');
  assert.ok(rows.some(row => row[0] === 'assets/images/generic.svg' && /DESCRIPTION_NOT_SUBSTANTIVE/.test(row[2])));
  // 옛 그림의 접근성 표기 누락은 막지 않는 항목(legacy-a11y), 대체 문구 열이 채워진다(시험지 연결이 있을 때).
  assert.ok(rows.some(row => row[0] === 'assets/images/broken.svg' && row[1] === 'legacy-a11y'));
  fs.writeFileSync(path.join(dir, 'visible.svg'), svg('도형', '축척과 관계없이 점 A와 B를 잇는 선분을 나타낸 그림').replace('<svg ', '<svg data-engine-version="geometry-visual-v1" ').replace('</svg>', '<text>축척: x,y 동일 단위</text></svg>'));
  fs.writeFileSync(path.join(dir, 'engine.svg'), '<svg xmlns="http://www.w3.org/2000/svg" data-engine-version="geometry-visual-v1"><circle r="5"/></svg>\n');
  const more = writeQualityReport({ repoRoot, outPath: path.join(repoRoot, 'more.tsv'), uses });
  assert.equal(more.flagged, 5);
  const moreRows = fs.readFileSync(path.join(repoRoot, 'more.tsv'), 'utf8').trim().split('\n').slice(1).map(line => line.split('\t'));
  assert.equal(moreRows.find(row => row[0] === 'assets/images/visible.svg')[1], 'legacy-a11y', 'scale guidance in engine output stays on the repair list but does not block');
  assert.equal(moreRows.find(row => row[0] === 'assets/images/engine.svg')[1], 'legacy-a11y', 'engine output missing invisible markup stays on the repair list but does not block');
  const jsonOut = path.join(repoRoot, 'report.json');
  assert.equal(writeQualityReport({ repoRoot, outPath: jsonOut, uses }).flagged, 5);
  assert.equal(JSON.parse(fs.readFileSync(jsonOut, 'utf8')).rows.length, 5);
});

test('registration retains healthy rows, reports an unresolved solution once per check, and proves repair from current bytes', t => {
  const { compileManifest } = loadCompiler();
  const { repoRoot, baseRef, git, outputPath } = productionFixture(t);
  const asset = 'assets/images/new.svg';
  const file = path.join(repoRoot, 'archive', asset);
  const original = fs.readFileSync(file, 'utf8');
  const fallback = '두 직각삼각형의 변의 길이와 공통인 점의 위치를 나타낸 그림';
  const uid = 'qid_v1_' + '1'.repeat(64);
  const sourcePath = path.join(repoRoot, 'archive/exams/sample.js');
  fs.writeFileSync(sourcePath, 'window.questions=' + JSON.stringify([
    { qid: 'sample-q1', image: 'assets/images/sample.svg' },
    { id: 24, solutionImage: asset, solutionImageAlt: fallback }
  ]) + ';');
  fs.writeFileSync(path.join(repoRoot, 'archive/data/question_identity_map.json'), JSON.stringify({
    records: [{ sourceArchiveFile: 'sample.js', sourceQuestionNo: 24, questionUid: uid }]
  }));
  const defectReport = path.join(repoRoot, 'evidence/svg.json');
  const compile = () => compileManifest({ repoRoot, baseRef, defectReport });
  const currentRows = () => {
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(outputPath, 'utf8'), context);
    return Array.from(context.window.APSvgAccessibilityIndex.records);
  };
  const expected = () => fs.readdirSync(path.dirname(defectReport)).map(name =>
    JSON.parse(fs.readFileSync(path.join(path.dirname(defectReport), name), 'utf8'))
  ).filter(report => report.sha === git('rev-parse', 'HEAD')).flatMap(report => report.checks)
    .filter(row => row.uid === uid && row.code === 'SVG_ACCESSIBILITY_KOREAN_REQUIRED');
  fs.writeFileSync(file, original.replace('직선과 점', 'AD=7.3cm, BD=CE=4.7cm, AB=12cm'));
  git('add', 'archive');
  git('commit', '-qm', 'add exam with a non-Korean solution title');
  assert.equal(compile().recordCount, 1);
  assert.equal(currentRows().some(row => row.assetRef === asset), false);
  assert.equal(fs.readFileSync(file, 'utf8').includes('AD=7.3cm'), true);
  assert.equal(require('../archive/svg-accessibility.js').selectAccessibleAlt(asset, 'solution', {}, fallback, '해설 그림'), fallback);
  assert.deepEqual(expected(), [{ asset: 'archive/' + asset, role: 'solution', uid,
    sourceExamRef: 'archive/exams/sample.js', sourceQid: '24', code: 'SVG_ACCESSIBILITY_KOREAN_REQUIRED',
    location: 'title', status: 'fail' }]);
  fs.writeFileSync(path.join(repoRoot, 'archive/assets/images/next.svg'), original);
  fs.writeFileSync(path.join(repoRoot, 'archive/exams/next.js'), "window.questions=[{id:1,image:'assets/images/next.svg'}];");
  git('add', 'archive');
  git('commit', '-qm', 'register the next exam while question 24 is outstanding');
  assert.equal(compile().recordCount, 2);
  assert.ok(currentRows().some(row => row.assetRef === 'assets/images/next.svg'));
  assert.deepEqual(expected().map(check => check.status), ['fail']);
  fs.writeFileSync(file, original);
  git('add', 'archive');
  git('commit', '-qm', 'repair title');
  assert.equal(compile().recordCount, 3);
  assert.equal(currentRows().find(row => row.assetRef === asset).titleKo, '직선과 점');
  assert.deepEqual(expected().map(check => check.status), ['pass']);
});

test('registration still rejects invalid source authority and unsafe asset references when defect reporting is enabled', t => {
  const { compileManifest } = loadCompiler();
  const { repoRoot, baseRef } = productionFixture(t);
  fs.writeFileSync(path.join(repoRoot, 'archive/exams/sample.js'), "window.questions=[{id:1,image:'assets/../bad.svg'}];");
  assert.throws(() => compileManifest({ repoRoot, baseRef, defectReport: path.join(repoRoot, 'report.json') }),
    /INVALID_SVG_ACCESSIBILITY_SOURCE_REF/);
});

test('Pages checks just the SVG digests served by R2, keeps the registered index, and rejects stale local bytes', t => {
  const { reportPublishedSvgChecks } = loadCompiler();
  const { repoRoot, baseRef, git, outputPath } = productionFixture(t);
  const relative = 'archive/assets/images/new.svg';
  const file = path.join(repoRoot, relative);
  const svg = fs.readFileSync(file, 'utf8').replace('직선과 점', 'A=B');
  fs.writeFileSync(file, svg);
  const statePath = path.join(repoRoot, '.archive-meta-register/auto/writer-state.json');
  fs.mkdirSync(path.dirname(statePath), { recursive: true });
  fs.writeFileSync(statePath, JSON.stringify({ lanes: { studentIndexes: { parameters: { accessibilityBase: baseRef } } } }));
  git('add', '.');
  git('commit', '-qm', 'registered tree');
  const originalIndex = fs.readFileSync(outputPath);
  const defectReport = path.join(repoRoot, 'evidence/pages.json');
  const files = [[relative, { expectedSha256: sha256(svg) }]];
  reportPublishedSvgChecks({ repoRoot, files, defectReport });
  const report = JSON.parse(fs.readFileSync(defectReport));
  assert.equal(report.sha, git('rev-parse', 'HEAD'));
  assert.deepEqual(report.checks.map(row => [row.asset, row.role, row.location, row.status]),
    [[relative, 'problem', 'title', 'fail']]);
  assert.deepEqual(fs.readFileSync(outputPath), originalIndex);
  fs.appendFileSync(file, '<!-- changed checkout -->');
  assert.throws(() => reportPublishedSvgChecks({ repoRoot, files, defectReport }), /REGISTERED_BYTES_CHANGED/);
});
