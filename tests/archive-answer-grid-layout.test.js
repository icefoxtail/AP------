const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const engines = ['engine.html', 'mixed_engine.html'];
const shared = fs.readFileSync(path.join(root, 'archive', 'render-text.js'), 'utf8');
const context = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'archive', 'layout-materializer.js'), 'utf8'), context);
const { fitAnswerPages } = context.APArchiveLayoutMaterializer;

async function fitWithHeights(initial, heights) {
  const body = { clientHeight: 100, scrollHeight: initial };
  const area = { innerHTML: 'initial', querySelectorAll: () => [body] };
  const renders = [];
  const typesets = [];
  await fitAnswerPages(area, perPage => {
    assert.equal(area.innerHTML, '', 'replace the previous answer document before rendering');
    renders.push(perPage);
    area.innerHTML = 'updated';
  }, async (reason, nodes) => {
    assert.equal(reason, 'answer-refit');
    assert.equal(nodes[0], area);
    typesets.push(renders.at(-1));
    body.scrollHeight = heights[renders.at(-1)];
  });
  return { renders, typesets, html: area.innerHTML };
}

test('answer page refit leaves a fitting sheet in place and tries smaller pages only as needed', async () => {
  assert.deepEqual(await fitWithHeights(102, {}), { renders: [], typesets: [], html: 'initial' });
  assert.deepEqual(await fitWithHeights(140, { 32: 104, 24: 101 }), {
    renders: [32, 24], typesets: [32, 24], html: 'updated'
  });
  assert.deepEqual(await fitWithHeights(140, { 32: 131, 24: 120, 16: 110 }), {
    renders: [32, 24, 16], typesets: [32, 24, 16], html: 'updated'
  });
});

for (const filename of engines) {
  test(`${filename} expands answer rows for tall math`, () => {
    const html = fs.readFileSync(path.join(root, 'archive', filename), 'utf8');

    assert.match(html, /\.ans-cell\s*\{[^}]*min-height:\s*40px;[^}]*height:\s*auto;/s);
    assert.match(html, /\.ans-v\s*\{[^}]*line-height:\s*1\.5;[^}]*overflow-wrap:\s*anywhere;/s);
    // formatGridAnswer 본문(' / (2)' 앞 줄바꿈 포함)은 두 엔진이 같이 쓰는 render-text.js에 있고 HTML에는 위임 한 줄뿐이다.
    assert.match(html, /function formatGridAnswer\(answer\) \{ return APRenderText\.formatGridAnswer\(answer\); \}/);
    assert.match(shared, /replace\(\/\\s\+\\\/\\s\+\(\?=\\\(\\d\+\\\)\)\/g, '<br>'\)/);
    assert.match(html, /async function fitAnswerPages\(area, data(?:,\s*ctx\s*=\s*null)?\)/);
    assert.match(html, /if \(AppState\.mode === 'ans'\)[\s\S]{0,80}await fitAnswerPages\(area, AppState\.data(?:,\s*ctx)?\)/);
  });
}
