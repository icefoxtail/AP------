import test from 'node:test';
import assert from 'node:assert/strict';
import core from '../archive/archive2-core.js';
import { pendingRpmResolver } from '../archive/tools/pending-rpm-hints.mjs';

const scope = { curriculum: '2022', standardCourse: '대수', standardUnitKey: 'U', subUnitKey: 'S' };
const rpm = { majorUnit: '지수함수와 로그함수', midUnit: '지수', l3: '거듭제곱근', l4: '실수 조건' };
const source = { ...scope, rpm };
const row = { ...scope, rpmPath: rpm, problemTypeKey: 'PT', templateKey: 'TPL',
  mappingStatus: 'DIRECT_ACTIVE', bindingStatus: 'ACTIVE' };
const record = { sourceStatus: 'VERIFIED', identityStatus: 'VERIFIED', metaBinding: 'text',
  sourceGradeStatus: 'VALID', metadataConflicts: [], sourceFingerprint: 'current' };
const meta = { sourceFingerprint: 'current', metadataStatus: 'registration_pending_semantic_review' };
const resolver = (records = [row], options = {}) => pendingRpmResolver({
  crosswalks: [{ status: 'ACTIVE_REFERENCE', records }],
  bindings: [{ ...scope, status: 'ACTIVE', problemTypeKey: 'PT' }],
  problemTypes: new Set(['PT']), templates: new Map([['TPL', { parentProblemTypeKey: 'PT' }]]),
  ...options,
});

test('a unique direct RPM leaf adds searchable pending facets only', () => {
  const hint = resolver()(record, meta, source);
  assert.deepEqual(hint, { metaHintPT: 'PT', metaHintTPL: 'TPL', metaHintStatus: '-PP' });
  const facets = core.metaFacetsOf({ ...record, ...hint });
  assert.equal(core.metaFacetPasses(facets, { metaPT: 'PT', metaTPL: 'TPL' }), true);
  assert.equal(core.metaFacetPasses(facets, { metaPT: 'PT', metaApprovedOnly: true }), false);
  assert.equal(core.metaFacetPasses(facets, { metaTPL: 'TPL', metaApprovedOnly: true }), false);
});

test('no inference from ambiguous, incomplete, retired, or cross-scope mappings', () => {
  for (const resolve of [
    resolver([row, { ...row, mappingStatus: 'FAMILY_ACTIVE' }]),
    resolver([{ ...row, mappingStatus: 'FAMILY_ACTIVE' }]),
    resolver([{ ...row, bindingStatus: 'HOLD' }]),
    resolver([row], { bindings: [] }), resolver([row], { problemTypes: new Set() }),
    resolver([row], { templates: new Map([['TPL', { parentProblemTypeKey: 'other' }]]) }),
  ]) assert.equal(resolve(record, meta, source), undefined);
  for (const change of [{ curriculum: '2015' }, { standardCourse: '수학I' }, { standardCourse: 1 }, { subUnitKey: '' },
    { rpm: { ...rpm, l4: '' } }, { hold: 'RPM_ONLY' }, { ptTplCandidate: { templateKey: 'other' } },
    { problemTypeKey: 'old' }]) assert.equal(resolver()(record, meta, { ...source, ...change }), undefined);
});

test('existing decisions, conflicts and unverified or changed sources are untouched', () => {
  for (const change of [{ sourceIssueHold: true }, { metaBinding: '' }, { sourceStatus: 'HOLD' },
    { metadataConflicts: ['course'] }, { sourceFingerprint: 'changed' }, { metaHintStatus: '-AA' },
    { identityStatus: 'HOLD' }, { sourceGradeStatus: 'UNKNOWN' }, { semanticDisposition: 'HOLD' }])
    assert.equal(resolver()({ ...record, ...change }, meta, source), undefined);
  for (const change of [{ metadataStatus: 'approved' }, { templateKey: 'old' }])
    assert.equal(resolver()(record, { ...meta, ...change }, source), undefined);
});

const methods = new Map(['TPL', 'ALT'].map(key => [key, { parentProblemTypeKey: 'PT' }]));
const family = { ...scope, rpmPath: rpm, problemTypeKey: 'PT', mappingStatus: 'FAMILY_ACTIVE',
  bindingStatus: 'ACTIVE', templateCandidates: [{ templateKey: 'TPL' }, { templateKey: 'ALT' }] };
const alternate = { ...row, templateKey: 'ALT' };
const declared = { ...source, ptTplCandidate: { problemTypeKey: 'PT', templateKey: 'ALT' } };

test('shared active parent is searchable without inventing a method or approval', () => {
  for (const rows of [[family], [row, alternate], [alternate, row]]) {
    const resolve = resolver(rows, { templates: methods });
    const hint = resolve(record, meta, source);
    assert.deepEqual(hint, { metaHintPT: 'PT', metaHintStatus: '-P-' });
    const facets = core.metaFacetsOf({ ...record, ...hint });
    assert.equal(core.metaFacetPasses(facets, { metaPT: 'PT' }), true);
    assert.equal(core.metaFacetPasses(facets, { metaTPL: 'ALT' }), false);
    assert.equal(core.metaFacetPasses(facets, { metaApprovedOnly: true }), false);
    assert.deepEqual(resolve(record, meta, declared),
      { metaHintPT: 'PT', metaHintTPL: 'ALT', metaHintStatus: '-PP' });
    assert.deepEqual(resolve(record, meta, { ...source, ptTplCandidate: { templateKey: 'ALT' } }), hint);
  }
});

test('conflicting, unlisted or inactive alternatives cannot be ignored', () => {
  for (const rows of [[row, { ...alternate, problemTypeKey: 'other' }],
    [family, { ...row, bindingStatus: 'MISSING' }], [family, { ...row, mappingStatus: 'RPM_ONLY' }],
    [{ ...family, templateCandidates: [] }], [{ ...family, templateCandidates: [null] }]]) {
    assert.equal(resolver(rows, { templates: methods })(record, meta, declared), undefined);
  }
  for (const templates of [new Map([['ALT', { parentProblemTypeKey: 'PT' }]]),
    new Map([...methods, ['TPL', { parentProblemTypeKey: 'other' }]])]) {
    assert.equal(resolver([family], { templates })(record, meta, declared), undefined);
  }
  for (const ptTplCandidate of [{ problemTypeKey: 'other' }, { templateKey: 'unlisted' }]) {
    assert.equal(resolver([family], { templates: methods })(record, meta, { ...source, ptTplCandidate }), undefined);
  }
});
