// 시험지 쪽 안의 읽는 순서(왼쪽 단 위→아래, 오른쪽 단 위→아래)가 항상 문항 번호 오름차순인지 지킨다.
// 이유: 일반 문항 사이에 한 단 전체를 쓰는 서술형(subjective-2up)이 끼면 빈 칸을 뒤 문항이 채워 21→23→22처럼
// 읽혔다. 사용자 결정(2026-11-18): 번호 순서대로, 빈 자리·쪽 수 증가는 괜찮다.
// 2026-11-29부터 배치 계획기는 한 벌(archive/layout-planner.js)이라, 원본 열기·문제지 만들기가 같은 계획을 쓴다.
// 시험지 데이터는 파일을 읽어 "모든 쪽이 오름차순"만 단언한다(쪽·문항 번호를 박지 않는다).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Planner = require('../archive/layout-planner.js');
const Normalizer = require('../archive/render-state-normalizer.js');

// 렌더와 같은 규칙: 입구가 배치 힌트를 지우고 layoutForce: subjective-2up만 남긴다. 그 문항은 한 단 전체(rows칸)다.
function pagesFor(spans, qpp) {
  const grid = Planner.gridFor(qpp);
  const items = spans.map((span, i) => ({ i, span: span === 'col' ? grid.rows : span }));
  const pages = Planner.plan(items, { ...grid, spanOf: item => item.span });
  return pages.map(page => {
    const cols = Array.from({ length: grid.columns }, () => []);
    const rows = Array.from({ length: grid.columns }, () => []);
    for (const cell of page) if (cell.item) { cols[cell.column].push(cell.item.i); rows[cell.column].push(cell.row); }
    return { cols, rows };
  });
}
const sequence = pages => pages.flatMap(page => page.cols.flat());
const assertAscending = (pages, count, label) =>
  assert.deepEqual(sequence(pages), Array.from({ length: count }, (_, i) => i), label + ': 읽는 순서가 번호 오름차순이고 누락·중복이 없어야 한다');

// 뒤바뀌던 사례와 인접 경우를 직접 적는다(번호는 0부터, 'col' = 한 단 전체).
test('일반 1개 → 서술형 → 일반: 서술형은 빈 오른쪽 단 맨 위에, 다음 일반은 다음 쪽 (n, n+2 / n+1 로 읽히지 않는다)', () => {
  const pages = pagesFor([1, 'col', 1, 1], 4);
  assert.deepEqual(pages.map(page => page.cols), [[[0], [1]], [[2, 3], []]]);
  assert.deepEqual(pages[0].rows, [[0], [0]]);
});

test('일반 2개 뒤 서술형, 서술형 뒤 일반들, 서술형 연속', () => {
  assert.deepEqual(pagesFor([1, 1, 'col'], 4).map(page => page.cols), [[[0, 1], [2]]]);
  assert.deepEqual(pagesFor(['col', 1, 1], 4).map(page => page.cols), [[[0], [1, 2]]]);
  assert.deepEqual(pagesFor(['col', 'col', 'col'], 4).map(page => page.cols), [[[0], [1]], [[2], []]]);
});

test('서술형이 단 끝에 걸리면 다음 단(또는 다음 쪽) 맨 위로 간다 (쪽당 6·8도 같다)', () => {
  // 쪽당 4: 일반 3개로 왼쪽 단이 차고 오른쪽 단에 1개, 서술형은 다음 쪽 왼쪽 단
  assert.deepEqual(pagesFor([1, 1, 1, 'col'], 4).map(page => page.cols), [[[0, 1], [2]], [[3], []]]);
  // 쪽당 6(한 단 3행): 일반 2개 뒤 서술형은 오른쪽 단 전체, 그 뒤 일반은 다음 쪽
  assert.deepEqual(pagesFor([1, 1, 'col', 1], 6).map(page => page.cols), [[[0, 1], [2]], [[3], []]]);
  // 쪽당 6: 일반 1개 → 서술형 → 일반: 왼쪽 단 아래 두 칸은 비운다
  const six = pagesFor([1, 'col', 1], 6);
  assert.deepEqual(six.map(page => page.cols), [[[0], [1]], [[2], []]]);
  assert.deepEqual(six[0].rows, [[0], [0]]);
  // 쪽당 8(한 단 4행)
  assert.deepEqual(pagesFor([1, 1, 1, 'col', 1], 8).map(page => page.cols), [[[0, 1, 2], [3]], [[4], []]]);
  // 쪽당 6: 두 칸짜리는 남은 칸이 둘이면 그 단에 이어서 들어간다
  const two = pagesFor([1, 2, 1], 6);
  assert.deepEqual(two.map(page => page.cols), [[[0, 1], [2]]]);
  assert.deepEqual(two[0].rows, [[0, 1], [0]]);
});

test('쪽당 1·2: 쪽당 1은 한 단 한 칸, 쪽당 2는 모든 문항이 한 단 전체', () => {
  assert.deepEqual(pagesFor([1, 1, 1], 1).map(page => page.cols), [[[0]], [[1]], [[2]]]);
  assert.deepEqual(pagesFor([1, 'col', 1], 2).map(page => page.cols), [[[0], [1]], [[2], []]]);
});

test('한 쪽 문항 수보다 많은 연속 일반 문항은 단마다 위에서 아래로 채워진다 (쪽당 1·2·4·6·8)', () => {
  for (const qpp of [1, 2, 4, 6, 8]) {
    const spans = Array.from({ length: qpp * 2 + 1 }, () => 1);
    const pages = pagesFor(spans, qpp);
    assertAscending(pages, spans.length, `qpp=${qpp}`);
    assert.equal(pages[0].cols.flat().length, qpp);
    assert.equal(pages.length, 3);
  }
});

// 모든 조합: 길이 <= 6, 칸 {1, 2, 한 단 전체}, 쪽당 1·2·4·6·8. 자동 승격(칸을 더 받은 문항)도 같은 계획기를 지나므로 2칸을 섞는다.
function* sequences(maxLength) {
  const alphabet = [1, 2, 'col'];
  function* build(prefix) {
    if (prefix.length) yield prefix;
    if (prefix.length === maxLength) return;
    for (const key of alphabet) yield* build(prefix.concat(key));
  }
  yield* build([]);
}

test('합성 조합 전부: 쪽 안 읽는 순서는 항상 번호 오름차순이고 여러 칸짜리는 단을 넘지 않는다', () => {
  let checked = 0;
  for (const qpp of [1, 2, 4, 6, 8]) {
    const { rows } = Planner.gridFor(qpp);
    for (const spans of sequences(6)) {
      const label = `qpp=${qpp} ${spans.join(',')}`;
      const pages = pagesFor(spans, qpp);
      assertAscending(pages, spans.length, label);
      for (const page of pages) page.cols.forEach((column, col) => column.forEach((index, order) => {
        const span = Math.min(rows, spans[index] === 'col' ? rows : spans[index]);
        assert.ok(page.rows[col][order] + span <= rows, '여러 칸짜리가 단 아래로 넘치지 않는다: ' + label);
        if (spans[index] === 'col') assert.equal(page.rows[col][order], 0, '한 단 전체는 단 맨 위: ' + label);
      }));
      checked += 1;
    }
  }
  assert.ok(checked > 1000);
});

// 실제 시험지: 렌더 입구를 지난 배치(layoutForce)와, 모든 서술형이 자동 승격으로 한 단 전체가 된 최악의 경우를 쪽당 1·2·4·6·8로 넣는다.
function examFiles() {
  const root = path.resolve(__dirname, '../archive/exams');
  const found = [];
  const walk = dir => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'assets' || entry.name.endsWith('_plans')) continue;
        walk(full);
      } else if (entry.name.endsWith('.js')) found.push(full);
    }
  };
  for (const sub of ['original', 'similar']) if (fs.existsSync(path.join(root, sub))) walk(path.join(root, sub));
  return found;
}

function loadQuestions(file) {
  const source = fs.readFileSync(file, 'utf8');
  if (!/subjective-[24]up|layoutForce/.test(source)) return null;
  const context = { console };
  context.window = context;
  vm.runInNewContext(source, context, { filename: file });
  const questions = context.questionBank || (context.examData && context.examData.questions) || [];
  return questions.length ? questions : null;
}

test('서술형이 들어 있는 실제 시험지는 모든 쪽이 번호 오름차순으로 읽힌다', () => {
  let exams = 0;
  for (const file of examFiles()) {
    const questions = loadQuestions(file);
    if (!questions) continue;
    exams += 1;
    const forced = questions.map(q => Normalizer.renderQuestionLayout(q).layoutTag === 'subjective-2up' ? 'col' : 1);
    const worst = questions.map(q => /subjective-[24]up/.test(String(q.layoutTag || q.layoutForce || '')) ? 'col' : 1);
    for (const qpp of [1, 2, 4, 6, 8]) {
      const name = `${path.basename(file)} qpp=${qpp}`;
      assertAscending(pagesFor(forced, qpp), questions.length, name);
      assertAscending(pagesFor(worst, qpp), questions.length, name + ' (서술형 모두 한 단 전체)');
    }
  }
  assert.ok(exams > 0, '서술형이 있는 시험지를 하나 이상 찾아야 한다');
});

test('같은 입력은 두 번 돌려도 같다', () => {
  const spans = [1, 'col', 1, 2, 1, 'col', 1];
  for (const qpp of [4, 6, 8]) assert.deepEqual(pagesFor(spans, qpp), pagesFor(spans, qpp));
});
