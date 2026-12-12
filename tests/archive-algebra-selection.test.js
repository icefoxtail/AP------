const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../archive/unit-past-exams-core');
const unified = require('../archive/archive2-unified-units');
const treeApi = require('../archive/archive2-unit-tree');
const groups = require('../archive/data/archive2-subunit-groups.json');

const samples = [
  ['original/high/h2/1mid/26_강남여고_1학기_중간_고2_대수.js', 1, 'qid_v1_a75729722eb69405be614760b78dc3e23c9280f0cf75f741a580a07c980f5c06', 'H22-A-01-EXPONENT_LOG', 'EXPONENT'],
  ['original/high/h2/1mid/26_강남여고_1학기_중간_고2_대수.js', 6, 'qid_v1_94b39f7fddbbaae238272164779967b1e56055e13bdd04fc5ce6ff6cd34f5723', 'H22-A-01-EXPONENT_LOG', 'LOGARITHM'],
  ['original/high/h2/1mid/26_효천고_1학기_중간_고2_대수.js', 2, 'qid_v1_1897b38528222599babe754cf484df544916d297cf86a26a301aa6825f8a36eb', 'H22-A-01-EXPONENT_LOG', 'LOGARITHM'],
  ['original/high/h2/1mid/26_효천고_1학기_중간_고2_대수.js', 4, 'qid_v1_fe2fe2a56e7d4e7efd7f2987338dd7bef2852dc6b83b9ab0272f992fc6bd75af', 'H22-A-01-EXPONENT_LOG', 'TRIGONOMETRIC_BASIC'],
  ['original/high/h2/1mid/25_효천고_1학기_중간_고2_대수.js', 8, 'qid_v1_29fa700b8a989d0c8727625767f189b6b99c87dcf23fd9b600828d7cc32ab4f4', 'H22-A-01-CORE', 'TRIGONOMETRIC_BASIC'],
  ['original/high/h2/1mid/24_강남여고_1학기_중간_고2_대수.js', 13, 'qid_v1_a3b5ff112a98c29d998e0120a898f3a4f6702810ef7cfdbf295de8899a907f2a', 'H15-M1-01-EXPONENT', 'TRIGONOMETRIC_BASIC'],
  ['original/high/h2/1mid/23_제일고_1학기_중간_고2_수학I.js', 1, 'qid_v1_39bf1f9f2aa4b9a2b348955014000263730078fa41728587a8f130051c39aa79', 'H15-M1-01-EXPONENT', 'LOGARITHM'],
  ['original/high/h2/1mid/26_금당고_1학기_중간_고2_대수.js', 14, 'qid_v1_54639b882485766c014d96498eecf528a8b6b0b63579b741829ed92ba2caf1de', 'H22-A-01-EXPONENT_LOG', 'EXPONENT'],
  ['original/high/h2/1mid/26_효천고_1학기_중간_고2_대수.js', 9, 'qid_v1_2e6c41b6e2e735099af813961f45e691aba7755b5e2066efbe5cc6358ca3e4ce', 'H22-A-01-LOGARITHMIC_FUNCTION', 'LOGARITHMIC_FUNCTION'],
];

test('대수 기출은 두 화면에서 같은 단원으로 분류하고 원시험 키를 보존한다', () => {
  const tree = treeApi.createTree('h2', core.getProfile('h2').units, { groups });
  for (const [sourceFile, id, questionUid, subUnitKey, target] of samples) {
    const record = Object.freeze({ sourceFile, id, sourceOrdinal: id, sourceQuestionNo: String(id),
      questionUid, sourceGrade: '고2', subUnitKey, standardUnitKey: subUnitKey.split('-').slice(0, 3).join('-'),
      legacyStandardUnitKey: subUnitKey.split('-').slice(0, 3).join('-') });
    const parent = target === 'TRIGONOMETRIC_BASIC' ? 'H22-A-04' : 'H22-A-01';
    assert.equal(core.classifyRecord(record, 'h2').unitKey, parent);
    assert.equal(unified.classify(record).entry.unitKey, parent);
    assert.equal(tree.childKeyOf(parent, record), parent + '-' + target);
    assert.equal(record.subUnitKey, subUnitKey);
  }
  // 같은 옛 키를 쓰는 다음 문항에 앞 문항의 삼각함수 예외가 남으면 안 된다.
  const legacy = { sourceGrade: '고2', sourceFile: samples[5][0], sourceOrdinal: 1,
    legacyStandardUnitKey: 'H15-M1-01', subUnitKey: 'H15-M1-01-EXPONENT' };
  assert.equal(unified.classify(legacy).entry.unitKey, 'H22-A-01');
  assert.equal(tree.childKeyOf('H22-A-01', legacy), 'H22-A-01-EXPONENT');
});
