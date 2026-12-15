import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import core from '../archive/archive2-core.js';
import { pendingSearchResolver } from '../archive/tools/pending-search-types.mjs';

const source = { questionUid: 'uid', sourceFile: 'exam', sourceOrdinal: 3,
  identityStatus: 'VERIFIED', sourceGradeStatus: 'VALID', sourceFingerprint: 'current' };
const meta = { metadataStatus: 'registration_pending_semantic_review' };
const row = [3, createHash('sha256').update('uid:current').digest('hex'), 'PT'];
const files = { exam: [row] };
const active = new Set(['PT', 'OTHER']);
const resolve = pendingSearchResolver(files, active, new Set(['TPL']));

test('source-bound suggestions stay pending, including rows with separate quality holds', () => {
  const record = Object.freeze({ ...source, sourceIssueHold: true, sourceStatus: 'HOLD',
    metadataConflicts: ['reviewStatus'], reviewStatus: 'review_required' });
  const hint = resolve(record, meta, { hold: true });
  assert.deepEqual(hint, { metaHintPT: 'PT', metaHintStatus: '-P-' });
  const facets = core.metaFacetsOf({ ...record, ...hint });
  assert.equal(facets.ptStatus, 'pending');
  assert.equal(core.metaFacetPasses(facets, { metaPT: 'PT' }), true);
  assert.equal(core.metaFacetPasses(facets, { metaPT: 'PT', metaApprovedOnly: true }), false);
});

test('identity, current source, review state and existing judgments take precedence', () => {
  for (const patch of [{ sourceFile: 'other' }, { sourceOrdinal: 4 }, { questionUid: 'next' },
    { sourceFingerprint: 'changed' }, { identityStatus: 'UNKNOWN' }, { sourceGradeStatus: 'UNKNOWN' },
    { semanticDisposition: 'HOLD' }, { metaHintStatus: 'P--' }, { problemTypeKey: 'PT' },
    { templateKey: 'TPL' }, { metaHintPT: 'OTHER' }]) {
    assert.equal(resolve({ ...source, ...patch }, meta, {}), undefined);
  }
  for (const patch of [{ metadataStatus: 'approved_manual' }, { problemTypeKey: 'OTHER' }, { templateKey: 'TPL' }]) {
    assert.equal(resolve(source, { ...meta, ...patch }, {}), undefined);
  }
  assert.equal(resolve(source, meta, { problemTypeKey: 'OTHER' }), undefined);
  assert.equal(pendingSearchResolver(files, new Set())(source, meta, {}), undefined);
  assert.throws(() => pendingSearchResolver({ exam: [row, row] }, active));
  assert.throws(() => pendingSearchResolver({ exam: [[3, '', 'PT']] }, active));
});

test('retired source keys can receive a search label without rewriting the old pair', () => {
  const old = Object.freeze({ problemTypeKey: 'retired-pt', templateKey: 'retired-tpl' });
  assert.equal(resolve(source, { ...meta, ...old }, old).metaHintPT, 'PT');
  assert.equal(resolve(source, { ...meta, ...old }, {}), undefined);
  const current = { ...old, templateKey: 'TPL' };
  assert.equal(resolve(source, { ...meta, ...current }, current), undefined);
});

test('archive snapshot has distinct question bindings and registered type keys', () => {
  const read = file => JSON.parse(readFileSync(new URL('../archive/' + file, import.meta.url)));
  const snapshot = read('tools/pending-search-types.json');
  const types = new Set(read('data/meta-foundation/compiled/taxonomy_registry.json')
    .problemTypes.map(t => t.problemTypeKey));
  pendingSearchResolver(snapshot, types);
  const rows = Object.values(snapshot).flat();
  assert.equal(rows.length, 5891);
  assert.equal(new Set(rows.map(r => r[1])).size, rows.length);
  for (const [, , key] of rows) assert.ok(types.has(key), key);
});
