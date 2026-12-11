const test = require('node:test');
const assert = require('node:assert/strict');
const meta = require('../archive/problem-bank-meta.js');
const index = require('../archive/data/generated-lite-consumer/v1/index.json');

// These exact reviewed rows form the three synchronized W2 source shards.
const corrected = [
  [
    "ALITE-GEUMDANG25-2FINAL-Q21-A1",
    "TPL_DIRECT_MIXED_OPERATION",
    "TPL_OPERATION_DISJOINT_DEFINITION",
    null
  ],
  [
    "ALITE-GEUMDANG25-2FINAL-Q21-A2",
    "TPL_DIRECT_MIXED_OPERATION",
    "TPL_OPERATION_DISJOINT_DEFINITION",
    null
  ],
  [
    "ALITE-GEUMDANG25-2FINAL-Q21-A3",
    "TPL_DIRECT_MIXED_OPERATION",
    "TPL_OPERATION_DISJOINT_DEFINITION",
    null
  ],
  [
    "ALITE-GEUMDANG25-2FINAL-Q21-B3",
    "TPL_DIRECT_MIXED_OPERATION",
    "TPL_OPERATION_DISJOINT_DEFINITION",
    null
  ],
  [
    "ALITE-GEUMDANG25-2FINAL-Q21-C2",
    "TPL_DIRECT_MIXED_OPERATION",
    "TPL_OPERATION_DISJOINT_DEFINITION",
    null
  ],
  [
    "ALITE-GEUMDANG25-2FINAL-Q21-C3",
    "TPL_DIRECT_MIXED_OPERATION",
    "TPL_OPERATION_DISJOINT_DEFINITION",
    null
  ],
  [
    "ALITE-GEUMDANG25-2FINAL-Q07-C2",
    "TPL_COMPOSITION_RELATION_CONDITION",
    "TPL_FUNCTION_DOMAIN_RANGE_DIRECT",
    "PT_DOMAIN_RANGE_SURJECTIVITY"
  ],
  [
    "ALITE-GEUMDANG25-2FINAL-Q14-B3",
    "TPL_COMPOSITION_VALUE_DIRECT",
    "TPL_ITERATION_PERIOD",
    "PT_ITERATED_COMPOSITION"
  ],
  [
    "ALITE-GEUMDANG25-2FINAL-Q14-C2",
    "TPL_COMPOSITION_VALUE_DIRECT",
    "TPL_ITERATION_PERIOD",
    "PT_ITERATED_COMPOSITION"
  ]
];
test('W2 generated DIRECT types match the corrected source projection', () => {
  const rows = meta.buildIndex([], index.records);
  const byUid = new Map(rows.map(row => [row.uid, row]));
  for (const [uid, previous, expected, type] of corrected) {
    const row = byUid.get(uid);
    assert.ok(row, uid);
    assert.equal(row.templateKey, expected, uid);
    if (type) assert.equal(row.problemTypeKey, type, uid);
    assert.ok(meta.query(rows, { sourceKind: 'generated', templateKey: expected }).some(item => item.uid === uid), uid);
    assert.ok(!meta.query(rows, { sourceKind: 'generated', templateKey: previous }).some(item => item.uid === uid), uid);
  }
});
