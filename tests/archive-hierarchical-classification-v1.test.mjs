import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { buildTagMasterV1 } from '../archive/tools/intelligence/build-tag-master-v1.mjs';
import { classifyItem, classifyPilotHierarchicalV1, indexes } from '../archive/tools/intelligence/classify-pilot-hierarchical-v1.mjs';

test('the current tag master resolves parents for concept, type and template keys', () => {
    const { master } = buildTagMasterV1();
    assert.ok(master.length > 0);
    const keys = new Set(master.map(item => item.key));
    // Documented legacy subunits can still name a standard key outside this master.
    const withParent = master.filter(item => item.parentKey && item.keyType !== 'subUnitKey');
    assert.ok(withParent.length > 0);
    for (const item of withParent) {
        assert.ok(keys.has(item.parentKey), `${item.key} has no parent ${item.parentKey}`);
    }
});

const index = indexes([
    { keyType: 'standardUnitKey', key: 'unit-a', status: 'active' },
    { keyType: 'standardUnitKey', key: 'unit-b', status: 'active' },
    { keyType: 'subUnitKey', key: 'sub-a', subUnitKey: 'sub-a', standardUnitKey: 'unit-a', conceptClusterKey: 'concept-a', status: 'active' },
    { keyType: 'subUnitKey', key: 'sub-b', subUnitKey: 'sub-b', standardUnitKey: 'unit-b', conceptClusterKey: 'concept-b', status: 'active' }
]);
const rules = [
    { id: 'a1', keywordsAny: ['area'], conceptClusterKey: 'concept-a', problemTypeKey: 'type-a1', templateKey: 'tpl-a1' },
    { id: 'a2', keywordsAny: ['midpoint'], conceptClusterKey: 'concept-a', problemTypeKey: 'type-a2', templateKey: 'tpl-a2' },
    { id: 'b1', keywordsAny: ['volume'], conceptClusterKey: 'concept-b', problemTypeKey: 'type-b1', templateKey: 'tpl-b1' }
];

function classify(content, solution) {
    return classifyItem({
        existingMetadata: { standardUnitKey: 'unit-a', standardUnit: 'Unit A' },
        sourceContext: { content, choices: [], solution }
    }, index, rules);
}

test('a recommendation requires exactly one shared compatible rule in problem and solution', () => {
    const accepted = classify('find the area', 'compute the area');
    assert.equal(accepted.recommendationEligible, true);
    assert.equal(accepted.standardUnitKey, 'unit-a');
    assert.deepEqual(accepted.evidence.agreedRuleIds, ['a1']);
    assert.equal(accepted.templateKey, 'tpl-a1');

    for (const [content, solution, agreed] of [
        ['find the area', '', []],
        ['find the area', 'find the midpoint', []],
        ['find the volume', 'compute the volume', []],
        ['find the area and midpoint', 'compute the area and midpoint', ['a1', 'a2']]
    ]) {
        const withheld = classify(content, solution);
        assert.equal(withheld.recommendationEligible, false, content);
        assert.equal(withheld.standardUnitKey, 'unit-a');
        assert.equal(withheld.problemTypeKey, '');
        assert.equal(withheld.templateKey, '');
        assert.deepEqual(withheld.evidence.agreedRuleIds, agreed);
    }
});

test('the classification pilot report stays read-only without a historical input bundle', t => {
    const fixture = {
        'metadata-pilot-20260820.json': {
            digest: 'fixture-digest',
            items: [{
                questionUid: 'fixture-question',
                sourceArchiveFile: 'fixture-source.js',
                sourceOrdinal: 1,
                existingMetadata: { standardUnitKey: 'unit-a' },
                sourceContext: { content: 'find the area', solution: 'compute the area' }
            }]
        },
        'source-exclusions.json': { pilotDigest: 'fixture-digest', excludedSourceArchiveFiles: [] },
        'js_archive_tag_master.json': [
            { keyType: 'standardUnitKey', key: 'unit-a', status: 'active' },
            { keyType: 'subUnitKey', standardUnitKey: 'unit-a', conceptClusterKey: 'concept-a', status: 'active' }
        ],
        'pattern-rules.seed.json': { rules }
    };
    t.mock.method(fs, 'readFileSync', input => {
        const name = path.basename(input);
        assert.ok(Object.hasOwn(fixture, name), name);
        return JSON.stringify(fixture[name]);
    });
    const report = classifyPilotHierarchicalV1();
    assert.equal(report.productionWriteAllowed, false);
    assert.equal(report.totals.classifiedRecords, fixture['metadata-pilot-20260820.json'].items.length);
    assert.equal(report.classifications[0].classification.recommendationEligible, true);
});
