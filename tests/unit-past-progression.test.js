const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../archive/unit-past-exams-core');
const tree = require('../archive/archive2-unit-tree');
const progression = require('../archive/unit-past-progression');
const groups = require('../archive/data/archive2-subunit-groups.json');

const cases = [
  ['original/high/h2/2final/23_금당고_2학기_기말_고2_확률과통계.js', 2, 'qid_v1_0033b9f2714f827c924ce663b0671fe9165aa6c85fdbe4ed58b2d93f85894fc6', '이항분포'],
  ['original/high/h2/2final/23_금당고_2학기_기말_고2_확률과통계.js', 5, 'qid_v1_4fe41b99da8050fb23816c877522b27e0e74e28932cfc5f9c35874745052ba24', '정규분포'],
  ['original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js', 3, 'qid_v1_7d74159238ea7f2abe3963382f23e8a322a9dc440b25645fb28a855a810ba8ac', '이항분포'],
  ['original/high/h2/2final/26_순천고_2학기_기말_고2_확률과통계_기출.js', 4, 'qid_v1_7aacd198524f309f47d5faa95be1ec0de4ce246c1309b0afdb2c1a0dd032f82f', '정규분포'],
  ['original/high/h2/2final/25_순천고_2학기_기말_고2_확률과통계.js', 18, 'qid_v1_6a99bdd95f4c5f0a6d9bf7f25b8defb7fd5d46565c26609b0e62fdc928c072c0', '정규분포'],
];

test('기출 진도표는 이전 교육과정과 현행 교육과정의 이항·정규를 한 번씩만 배치한다', () => {
  const records = cases.map(([sourceFile, id, questionUid]) => Object.freeze({
    sourceFile, id, questionUid, sourceOrdinal: id, difficultyBucket: 2,
    standardUnitKey: sourceFile.includes('26_') ? 'H22-PS-05' : 'H15-PS-05',
    subUnitKey: 'H15-PS-05-BINOMIAL_NORMAL'
  }));
  const old = core.buildCatalog(records, { profileId: 'h2' });
  const next = core.buildCatalog(records, { profileId: 'h2', progression });
  assert.equal(old.units.find(u => u.key === 'H22-PS-06').count, 1);
  const unit = next.units.find(u => u.key === 'H22-PS-05');
  const t = tree.createTree('h2', next.units, { groups, progression });
  assert.deepEqual(unit.selectableRecords.map(r => r.questionUid).sort(), records.map(r => r.questionUid).sort());
  assert.deepEqual(t.childrenOf(unit.key).map(c => c.name), ['이항분포', '정규분포']);
  for (const r of unit.selectableRecords) {
    const key = t.childKeyOf(unit.key, r);
    assert.equal(t.childName(unit.key, key), cases.find(c => c[2] === r.questionUid)[3]);
  }
  const excluded = core.buildCatalog([{ ...records[0], generalUseEligible: false }], { profileId: 'h2', progression });
  assert.equal(excluded.selectableCount, 0);
});

test('유형만으로 정규근사를 이항분포에 넣거나 원시험 분류를 변경하지 않는다', () => {
  const parent = 'H22-PS-05';
  const classify = templateKey => progression.resolve({ templateKey }, parent).name;
  assert.equal(classify('TPL_BINOMIAL_NORMAL_RELATION'), '정규분포');
  assert.equal(classify('TPL_BINOMIAL_PARAMETER_MOMENTS'), '이항분포');
  const record = { templateKey: 'TPL_H22A_06_ARITHMETIC_SEQUENCE_115', subUnitKey: 'H15-M1-08-ARITHMETIC_SEQUENCE' };
  const unit = { key: 'H22-A-06', selectableRecords: [{ ...record, progressionName: '등차수열' }] };
  const t = tree.createTree('h2', [unit], { groups, progression });
  const key = t.childKeyOf(unit.key, unit.selectableRecords[0]);
  assert.equal(key, record.subUnitKey);
  assert.notEqual(t.childKeyOf(unit.key, { ...record, sourceTier: 'similar', templateKey: 'TPL_H22A_06_GEOMETRIC_SEQUENCE_118' }), key);
});

test('고등 진도표는 중등처럼 기존 칸을 재사용하고 근거 없는 문항을 좁은 진도에 배치하지 않는다', () => {
  const examples = [
    ['H22-C-06', 'H1_HIGHER_FACTOR_ROOT', '삼차방정식과 사차방정식'],
    ['H22-C-06', 'H1_ABSOLUTE_DIRECT_INTERVAL', '절댓값 부등식'],
    ['H22-C2-07', 'COMPOSITION_WITH_INVERSE_VALUE', '역함수'],
    ['H22-A-07', 'H22A_07_SIGMA_NOTATION_123', '시그마의 뜻과 성질'],
    ['H22-M1-05', 'ROOT_COUNT_BY_EXTREMA', '방정식의 근의 개수와 그래프'],
    ['H22-PS-01', 'CIRCULAR_PERMUTATION', '원순열'],
    ['H22-M2-06', 'TANGENT_CONSTRUCTION', '접선의 방정식'],
    ['H22-GE-05', 'GEO_PLANE_VECTOR_DOT', '벡터의 내적']
  ];
  const units = new Map();
  for (const [parent, template, expected] of examples) {
    const record = { templateKey: 'TPL_' + template };
    const route = progression.resolve(record, parent);
    assert.equal(route.name, expected);
    const key = route.unit;
    if (!units.has(key)) units.set(key, { key, selectableRecords: [] });
    units.get(key).selectableRecords.push({ ...record, progressionName: route.name });
  }
  const t = tree.createTree('h2', [...units.values()], { groups, progression });
  for (const [unit, { selectableRecords }] of units) {
    const children = t.childrenOf(unit);
    assert.equal(new Set(children.map(child => child.key)).size, children.length);
    for (const record of selectableRecords) {
      assert.equal(t.childName(unit, t.childKeyOf(unit, record)), record.progressionName);
    }
  }
  assert.equal(progression.resolve({}, 'H22-C-06'), null);
  assert.deepEqual(t.childrenOf('H22-C-06').map(child => child.name),
    ['삼차방정식과 사차방정식', '절댓값 부등식']);
});

test('공통수학2의 복합 문항은 소재와 구별하여 풀이에 필요한 소단원으로 연결한다', () => {
  const items = [
    ['qid_v1_4f30698b59b488a265b36ea5bb701302dd28d9259a1cf4be05e787e62a6fb1a3', 'H22-C2-01', 'H22-C2-03', '원의 방정식'], // 22_복성고_1학기_중간_고1_기출.js 2번
    ['qid_v1_140c246d8642e9415e666a7bda6464375d0ae7834f97ab6b41316f59eae0d1f7', 'H22-C2-03', 'H22-C2-06', '명제와 진리집합'], // 21_제일고_2학기_중간_고1_기출.js 18번
    ['qid_v1_a67470b8150a6f5dbbde6a0a5550850b0df5bc58faa0cf09f78e7c33ac80a7ab', 'H22-C2-05', 'H22-C2-06', '명제와 진리집합'], // 26_팔마고_2학기_기말_고1_기출.js 21번
    ['qid_v1_65b2d0f46ac3a479e31f6d1fddc49ff7ddd81803cd9e2f6f12d376a0e15090e3', 'H22-C2-07', 'H22-C2-05', '집합의 원소의 개수'], // 21_금당고_2학기_중간_고1_기출.js 16번
    ['qid_v1_65c1c2b86691587b7bf088ca38e15590a9be8b649058465e2f8c0293c07e2df8', 'H22-C2-07', 'H22-C2-07', '역함수'], // 25_금당고_2학기_기말_고1_기출.js 8번
    ['qid_v1_3de40b12f008317dd2c2e40f58c65ecb688885c106dd0b4f8185d78bf48c4c3f', 'H22-C2-07', 'H22-C2-09', '무리함수와 역함수'], // 20_효천고_2학기_기말_고1_기출.js 20번
    ['qid_v1_85e254d12ffc145f0e032ea43b9d822fd84a7ec8263d9d8ad95f17bc15c1072e', 'H22-C2-02', 'H22-C2-02', '점과 직선 사이의 거리'], // 26_순천고_2학기_기말_고1_기출.js 12번
  ];
  for (const [questionUid, previous, unit, name] of items) {
    assert.deepEqual(progression.resolve({ questionUid }, previous), { unit, name });
  }
});
