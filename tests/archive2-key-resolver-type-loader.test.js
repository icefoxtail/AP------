const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Resolver = require('../archive/archive2-key-resolver.js');
const Data = require('../archive/assessment/diagnostic-report-data.js');

const crosswalkDir = 'data/meta-foundation/crosswalks/rpm-primary-v1.0/';
const read = (file) => JSON.parse(fs.readFileSync(path.join(__dirname, '../archive', file), 'utf8'));

test('the real extension registry loads only the three referenced crosswalks and keeps the result cached', async () => {
  const requested = [];
  const allowed = new Set(['high1.json', 'high2-calculus-calculus2.json', 'high2-geometry.json']);
  assert.equal(requested.length, 0);
  const result = await Resolver.load({ force: true, fetchJson: async (file) => {
    requested.push(file);
    if (file.startsWith(crosswalkDir)) assert.ok(allowed.has(file.slice(crosswalkDir.length)), `unrelated crosswalk requested: ${file}`);
    return read(file);
  } });
  assert.deepEqual(result.failedSources, []);
  assert.deepEqual(new Set(requested.filter((file) => file.startsWith(crosswalkDir)).map((file) => file.slice(crosswalkDir.length))), allowed);
  assert.equal(requested.length, 7, 'extension index + three canonical registries + three crosswalks');
  assert.equal(new Set(requested).size, requested.length);
  assert.equal(await Resolver.load({ fetchJson: async () => { throw new Error('cache was not reused'); } }), result);

  const labels = Data.createLabelOfFromResolver(result.resolver);
  const templates = read('data/archive2-extension-keys.json').definitions.filter((row) => row.kind === 'tpl');
  let resolved = 0;
  let missingBinding = 0;
  for (const row of templates) {
    const info = labels.typeInfo(row.key);
    const parents = [...new Set([info.parentProblemTypeKey, ...info.parentProblemTypeKeys].filter(Boolean))];
    const pt = parents.find((key) => labels.typeInfo(key)?.kind === 'pt');
    if (pt) {
      const label = Data.getQuestionTypeLabel({ problemTypeKey: pt, templateKey: row.key, sourceKind: 'generated' }, labels);
      assert.ok(label === row.label || label.endsWith(` · ${row.label}`), row.key);
      assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: pt, templateKey: row.key, sourceFile: 'original/test.js' }, labels), labels(pt));
      resolved += 1;
    } else {
      assert.equal(Data.getQuestionTypeLabel({ templateKey: row.key, sourceKind: 'generated' }, labels), '유형 미분류', row.key);
      missingBinding += 1;
    }
  }
  assert.ok(resolved > 20, 'registered extension families should not all collapse to their PT');
  assert.equal(resolved + missingBinding, templates.length);
  console.log(`# extension templates: ${resolved} verified, ${missingBinding} without a registered PT binding`);
});

test('unit-only template references select their crosswalk once, including extension-parent references', async () => {
  const definitions = [
    { key: 'EXT-L3-PARENT', kind: 'l3', label: '공간도형', parentRefs: { l3Labels: ['직선과 평면'], unitKeys: ['H22-GE-03'] } },
    { key: 'EXT-TPL-CHILD', kind: 'tpl', label: '평면 결정조건 판정', parentRefs: { extParents: ['EXT-L3-PARENT'] } },
    { key: 'EXT-TPL-SIBLING', kind: 'tpl', label: '공간의 직선과 평면 비교', parentRefs: { l3Labels: ['직선과 평면'], unitKeys: ['H22-GE-03', 'H22-GE-03-CORE'] } },
    { key: 'EXT-TPL-UNKNOWN', kind: 'tpl', label: '미등록 단원', parentRefs: { l3Labels: ['기타'], unitKeys: ['UNKNOWN-01'] } },
  ];
  const requested = [];
  const result = await Resolver.load({ force: true, base: '/archive/', fetchJson: async (url) => {
    requested.push(url);
    assert.ok(url.startsWith('/archive/'));
    if (url.endsWith('archive2-extension-keys.json')) return { schemaVersion: Resolver.EXTENSION_INDEX_SCHEMA, definitions };
    if (url.includes('/crosswalks/')) {
      assert.equal(url, `/archive/${crosswalkDir}high2-geometry.json`);
      return { records: [] };
    }
    return {};
  } });
  assert.deepEqual(result.failedSources, []);
  assert.equal(requested.filter((url) => url.includes('/crosswalks/')).length, 1);
  assert.equal(requested.length, 5);
});

test('an optional crosswalk failure reports the missing input and preserves canonical fallback', async () => {
  const taxonomy = { problemTypes: [{ problemTypeKey: 'PT_GEOMETRY', canonicalLabelKo: '공간도형의 성질' }], templates: [] };
  const extensionKey = 'EXT-TPL-PLANE';
  const result = await Resolver.load({ force: true, fetchJson: async (file) => {
    if (file.endsWith('archive2-extension-keys.json')) return { schemaVersion: Resolver.EXTENSION_INDEX_SCHEMA, definitions: [{
      key: extensionKey, kind: 'tpl', label: '평면 결정조건 판정', parentRefs: { l3Labels: ['직선과 평면'], unitKeys: ['H22-GE-03'] },
    }] };
    if (file.endsWith('taxonomy_registry.json')) return taxonomy;
    if (file.startsWith(crosswalkDir)) throw new Error('crosswalk unavailable');
    return {};
  } });
  assert.equal(result.failedSources.length, 1);
  assert.match(result.failedSources[0], /crosswalk unavailable/);
  assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: 'PT_GEOMETRY', templateKey: extensionKey, sourceKind: 'generated' }, Data.createLabelOfFromResolver(result.resolver)), '공간도형의 성질');
  await assert.rejects(Resolver.load({ force: true, fetchJson: async () => ({ schemaVersion: 'wrong' }) }), /EXTENSION_INDEX_SCHEMA/);
});
