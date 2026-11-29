'use strict';

// 시험지 문제 모드의 배치 계획기 한 벌(archive/layout-planner.js, 2026-11-29)의 성질 검사. DOM 없음.
// 원본 열기(engine.html)와 문제지 만들기(mixed_engine.html)가 쪽당 문항 수와 무관하게 같은 계획기로 놓는지,
// 그리고 계획기가 어떤 조합에서도 번호순·빠짐 없음·칸 수 일치를 지키는지 본다. 시험지 내용·쪽 수·?v= 문자열은 고정하지 않는다.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Planner = require('../archive/layout-planner.js');
const EqualSlot = require('../archive/equal-slot-engine.js');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

// 같은 씨앗이면 같은 수열(결과 재현용).
function rng(seed) {
  let state = seed >>> 0 || 1;
  return () => { state ^= state << 13; state >>>= 0; state ^= state >>> 17; state ^= state << 5; state >>>= 0; return state / 4294967296; };
}

const GRIDS = [1, 2, 4, 6, 8].map(qpp => ({ qpp, ...Planner.gridFor(qpp) }));

// 한 계획 결과의 성질을 모두 확인한다.
function assertPlan(pages, items, grid, spanOf, label) {
  const { rows, columns } = grid;
  // 읽는 순서 = 번호순, 모든 문항이 정확히 한 번
  assert.deepEqual(Planner.readingOrder(pages), items, `${label}: 읽는 순서가 번호순이고 빠짐·중복이 없다`);
  pages.forEach((page, p) => {
    assert.equal(page.length, rows * columns, `${label} 쪽 ${p + 1}: 칸 수 = rows x columns`);
    page.forEach((cell, index) => {
      assert.equal(cell.row, index % rows, `${label}: 칸은 단 우선 순서(row)`);
      assert.equal(cell.column, Math.floor(index / rows), `${label}: 칸은 단 우선 순서(column)`);
      assert.ok(cell.span >= 1 && cell.span <= rows, `${label}: 칸 수는 1..rows`);
      if (cell.covered) assert.equal(cell.item, null, `${label}: 덮인 칸에는 문항이 없다`);
      if (!cell.item) return;
      const wanted = Math.min(rows, Math.max(1, Math.floor(Number(spanOf(cell.item))) || 1));
      assert.equal(cell.span, wanted, `${label}: 문항이 요청한 칸 수(rows로 자름)를 받는다`);
      assert.ok(cell.row + cell.span <= rows, `${label}: 여러 칸짜리가 단을 넘지 않는다`);
      for (let offset = 1; offset < cell.span; offset += 1) {
        assert.equal(page[index + offset].covered, true, `${label}: 아래 칸이 covered`);
        assert.equal(page[index + offset].column, cell.column, `${label}: covered 칸은 같은 단`);
      }
    });
    // covered 칸은 모두 바로 위의 여러 칸짜리 문항이 덮은 것이다
    const coveredByItem = new Set();
    page.forEach((cell, index) => { if (cell.item) for (let offset = 1; offset < cell.span; offset += 1) coveredByItem.add(index + offset); });
    page.forEach((cell, index) => assert.equal(cell.covered, coveredByItem.has(index), `${label}: covered 표시가 덮은 칸과 맞다`));
    // 쪽은 비어 있지 않다
    assert.ok(page.some(cell => cell.item), `${label} 쪽 ${p + 1}: 빈 쪽이 없다`);
  });
  // 쪽 수는 유한하고 문항 수를 넘지 않는다
  assert.ok(pages.length <= Math.max(0, items.length), `${label}: 쪽 수 <= 문항 수`);
}

test('gridFor: 쪽당 1은 한 단, 나머지는 두 단, 이상한 값은 쪽당 4', () => {
  assert.deepEqual(Planner.gridFor(1), { columns: 1, rows: 1 });
  assert.deepEqual(Planner.gridFor(2), { columns: 2, rows: 1 });
  assert.deepEqual(Planner.gridFor(4), { columns: 2, rows: 2 });
  assert.deepEqual(Planner.gridFor(6), { columns: 2, rows: 3 });
  assert.deepEqual(Planner.gridFor(8), { columns: 2, rows: 4 });
  assert.deepEqual(Planner.gridFor('6'), { columns: 2, rows: 3 });
  for (const odd of [3, 5, 7, 9]) {
    const grid = Planner.gridFor(odd);
    assert.equal(grid.columns, 2);
    assert.ok(grid.rows * grid.columns >= odd, `홀수 ${odd}: 칸이 모자라지 않다`);
    assert.equal(grid.rows, Math.ceil(odd / 2));
  }
  for (const bad of [0, -3, NaN, undefined, null, 'abc', Infinity, {}]) assert.deepEqual(Planner.gridFor(bad), { columns: 2, rows: 2 }, `이상한 값 ${String(bad)}`);
  assert.deepEqual(Planner.gridFor(4.7), Planner.gridFor(4), '소수는 내림');
});

test('plan: 무작위 조합 수만 개에서 번호순·빠짐 없음·칸 수·covered가 맞다', () => {
  const random = rng(20261129);
  let checked = 0;
  for (let round = 0; round < 6000; round += 1) {
    const grid = GRIDS[round % GRIDS.length];
    const count = Math.floor(random() * 20);
    const spans = Array.from({ length: count }, () => {
      const r = random();
      // 대부분 기본 칸, 일부는 여러 칸·rows 초과·이상한 값
      return r < 0.6 ? 1 : r < 0.9 ? 1 + Math.floor(random() * grid.rows) : r < 0.95 ? grid.rows + 3 : [0, -1, NaN, '2', 2.6][Math.floor(random() * 5)];
    });
    const items = spans.map((span, i) => ({ i, span }));
    const spanOf = item => item.span;
    const label = `qpp=${grid.qpp} spans=${JSON.stringify(spans)}`;
    const pages = Planner.plan(items, { rows: grid.rows, columns: grid.columns, spanOf });
    assertPlan(pages, items, grid, spanOf, label);
    assert.deepEqual(Planner.plan(items, { rows: grid.rows, columns: grid.columns, spanOf }), pages, `${label}: 같은 입력이면 같은 결과`);
    checked += 1;
  }
  assert.ok(checked >= 6000);
});

test('plan: 여러 칸짜리는 남은 칸이 모자라면 다음 단 맨 위로 가고, 뒤 문항이 빈칸을 거슬러 채우지 않는다', () => {
  for (const { qpp, rows, columns } of GRIDS.filter(grid => grid.rows >= 2)) {
    for (let before = 0; before < rows * columns; before += 1) {
      for (let span = 2; span <= rows; span += 1) {
        const items = [...Array.from({ length: before }, (_, i) => ({ i, span: 1 })), { i: before, span }, { i: before + 1, span: 1 }];
        const pages = Planner.plan(items, { rows, columns, spanOf: item => item.span });
        const label = `qpp=${qpp} before=${before} span=${span}`;
        assertPlan(pages, items, { rows, columns }, item => item.span, label);
        const where = pages.flatMap((page, p) => page.map(cell => ({ ...cell, p }))).filter(cell => cell.item);
        const tall = where.find(cell => cell.item.i === before);
        const after = where.find(cell => cell.item.i === before + 1);
        const used = before % rows;
        if (used + span > rows) assert.equal(tall.row, 0, `${label}: 남은 칸이 모자라 다음 단 맨 위`);
        else assert.equal(tall.row, used, `${label}: 남은 칸이 충분하면 이어서`);
        // 뒤 문항은 여러 칸짜리보다 앞 자리(같은 쪽의 앞 단, 또는 앞 쪽)에 오지 않는다
        const order = cell => cell.p * rows * columns + cell.column * rows + cell.row;
        assert.ok(order(after) > order(tall), `${label}: 뒤 문항이 앞 빈칸을 채우지 않는다`);
      }
    }
  }
});

test('plan: 빈 입력·기본값', () => {
  assert.deepEqual(Planner.plan([], { rows: 2, columns: 2 }), []);
  const pages = Planner.plan([1, 2, 3, 4, 5]);
  assert.equal(pages.length, 2, 'rows·columns가 없으면 쪽당 4');
  assert.equal(pages[0].length, 4);
  assert.deepEqual(Planner.readingOrder(pages), [1, 2, 3, 4, 5]);
});

test('requiredSpan: 줄지 않고, rows를 넘지 않고, 후보가 들어가는 가장 작은 칸 수를 고른다', () => {
  const random = rng(7);
  for (let round = 0; round < 20000; round += 1) {
    const rows = 1 + Math.floor(random() * 4);
    const unit = 100 + random() * 400;
    const pad = random() * 30;
    const width = 100 + random() * 300;
    const span = 1 + Math.floor(random() * rows);
    const minScale = random() < 0.2 ? 0 : 0.5 + random() * 0.5;
    const candidates = Array.from({ length: 1 + Math.floor(random() * 4) }, () => ({ width: width * (0.5 + random()), height: unit * (0.3 + random() * rows * 1.5) }));
    const result = Planner.requiredSpan({ candidates, width, unit, pad, span, rows, minScale });
    const label = JSON.stringify({ rows, unit, pad, width, span, minScale, candidates });
    assert.ok(Number.isInteger(result), label);
    assert.ok(result >= Math.min(span, rows), `${label}: 칸은 줄지 않는다`);
    assert.ok(result <= rows, `${label}: rows를 넘지 않는다`);
    const fitsAt = next => candidates.some(c => Math.min(1, width / c.width, (next * unit - pad) / c.height) >= minScale - 1e-9);
    if (result < rows) {
      assert.ok(result > span, `${label}: rows 미만이면 지금보다 크다`);
      assert.ok(fitsAt(result), `${label}: 고른 칸 수에서 후보가 들어간다`);
      for (let smaller = span + 1; smaller < result; smaller += 1) assert.equal(fitsAt(smaller), false, `${label}: 더 작은 칸 수 ${smaller}로는 안 들어간다`);
    } else {
      for (let smaller = span + 1; smaller < rows; smaller += 1) assert.equal(fitsAt(smaller), false, `${label}: 끝(한 단 전체)은 그 아래 칸 수로 안 들어갈 때만`);
    }
  }
  assert.equal(Planner.requiredSpan({ candidates: [], width: 100, unit: 100, rows: 4, span: 1 }), 4, '후보가 없으면 한 단 전체');
  assert.equal(Planner.requiredSpan({ candidates: [{ width: 50, height: 150 }], width: 100, unit: 100, pad: 0, rows: 4, span: 1, minScale: 1 }), 2);
});

test('균등 칸 엔진의 plan은 계획기 한 벌을 그대로 쓴다 (쪽당 1·2·4·6·8)', () => {
  const random = rng(42);
  for (let round = 0; round < 2000; round += 1) {
    const grid = GRIDS[round % GRIDS.length];
    const items = Array.from({ length: Math.floor(random() * 14) }, (_, i) => ({ i, span: random() < 0.25 ? 1 + Math.floor(random() * grid.rows) : 1 }));
    const spanOf = item => item.span;
    assert.deepEqual(EqualSlot.plan(items, spanOf, grid), Planner.plan(items, { rows: grid.rows, columns: grid.columns, spanOf }), `qpp=${grid.qpp}`);
  }
  const items = [0, 1, 2, 3, 4].map(i => ({ i }));
  assert.deepEqual(EqualSlot.plan(items), Planner.plan(items, { rows: 2, columns: 2 }), 'grid를 안 주면 쪽당 4');
});

// 두 화면이 같은 길: 문제 모드는 공용 실행기 한 벌만 부르고 옛 사본은 남아 있지 않다.
function functionBody(source, signature) {
  const start = source.indexOf(signature);
  assert.notEqual(start, -1, `${signature} 가 있어야 한다`);
  // 매개변수의 구조 분해 { area, data } 를 건너뛰고 함수 본문의 첫 중괄호에서 시작한다.
  let depth = 0, i = source.indexOf(') {', start) + 2;
  for (const begin = i; i < source.length; i += 1) {
    if (source[i] === '{') depth += 1;
    else if (source[i] === '}' && --depth === 0) return source.slice(begin, i + 1);
  }
  throw new Error('unterminated ' + signature);
}
const scriptOrder = (html, names) => names.map(name => html.search(new RegExp(`<script[^>]*\\ssrc="(?:\\.\\./archive/)?${name.replace(/[.]/g, '\\.')}(?:\\?[^"]*)?"`)));

test('두 화면이 같은 길: 문제 모드는 APExamRenderExecutor.render 하나만 부르고 옛 사본·authority 갈림이 없다', () => {
  const executor = require('../archive/exam-render-executor.js');
  assert.deepEqual(Object.keys(executor).sort(), ['measureProfiles', 'render', 'renderComposed'], '실행기는 render·renderComposed·measureProfiles만 내보낸다');
  const executorSource = read('archive/exam-render-executor.js');
  for (const gone of ['buildSlotPages', 'fallbackLadder', 'renderExamPlan']) assert.doesNotMatch(executorSource, new RegExp(`\\b${gone}\\b`), `실행기에 ${gone}가 남지 않는다`);
  const render = functionBody(executorSource, 'async function render(');
  assert.match(render, /APEqualSlotEngine\.render\(/, 'render는 균등 칸 엔진(계획기 한 벌)으로 간다');
  assert.doesNotMatch(render, /usesEqualSlots|layoutTag|qpp\)?\s*[!=]==\s*4/, 'render에는 쪽당 값·배치 태그로 길이 갈리는 분기가 없다');

  const pages = { 'archive/engine.html': 'async function renderExam(area, data', 'archive/mixed_engine.html': 'async function renderExam(area, data' };
  for (const [file, signature] of Object.entries(pages)) {
    const html = read(file);
    const body = functionBody(html, signature);
    assert.match(body, /APExamRenderExecutor\.render\(/, `${file}: 문제 모드는 공용 실행기를 부른다`);
    assert.doesNotMatch(body, /renderExamLegacy|examAuthority|executor[^\n]{0,40}legacy|slotEngine|equalSlots/, `${file}: 문제 모드에 옛 사본·갈림이 없다`);
    for (const gone of ['renderExamLegacy', 'renderExamPlan', 'buildSlotPages', 'fallbackLadder', 'planLegacyProductionLayout']) assert.doesNotMatch(html, new RegExp(`\\b${gone}\\b`), `${file}: ${gone}가 남지 않는다`);
    const [planner, slot, exec] = scriptOrder(html, ['layout-planner.js', 'equal-slot-engine.js', 'exam-render-executor.js']);
    assert.ok(planner >= 0 && slot > planner && exec > slot, `${file}: layout-planner.js -> equal-slot-engine.js -> exam-render-executor.js 순서로 불러온다`);
  }
  const wrong = read('apmath/wrong_print_engine.html');
  const [planner, slot] = scriptOrder(wrong, ['layout-planner.js', 'equal-slot-engine.js']);
  assert.ok(planner >= 0 && slot > planner, 'wrong_print_engine.html도 equal-slot-engine.js 앞에 layout-planner.js를 불러온다');

  const adapter = read('archive/screen-runtime-adapter.js');
  assert.doesNotMatch(adapter, /\brenderExamPlan\b|examAuthority/, '화면 런타임에 문제 모드 authority 갈림이 없다');
  const authority = require('../archive/layout-authority.js');
  for (const gone of ['planLegacyProductionLayout', 'observeLegacyDomLayout']) assert.equal(authority[gone], undefined, `layout-authority는 ${gone}를 내보내지 않는다(문제 모드 계획기는 한 벌)`);
  const materializer = read('archive/layout-materializer.js');
  assert.doesNotMatch(materializer, /async function exam\(|clippedExamBoxes/, 'materializer에 문제 모드 배치가 남지 않는다');
});
