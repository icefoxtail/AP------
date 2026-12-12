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

test('고2 통합 과목에서 복합 기출은 뒤에 필요한 진도 한 곳에서만 선택된다', () => {
  const samples = [
    ['qid_v1_5f8dbcade683af6526cc9c42b049e3ab46ae5082c94edc537ebf1ebd05123310', 'H22-A-02', 'TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT', 'H22-A-04', '삼각함수의 그래프'], // 22_금당고_1학기_기말_고2_수학I.js 7번
    ['qid_v1_56773cb1a20c1ad80ba149186c1a7cd628f4b21b76f2adeff2cada9293cf67ba', 'H22-A-01', 'TPL_H22A_06_GEOMETRIC_SEQUENCE_119', 'H22-A-06', '등비수열'], // 23_강남여고_1학기_기말_고2_수학I.js 22번
    ['qid_v1_ab4af5ebae2833dcef66e7ef493b4ae8e828a529380c3e4be5291f4d46db2a80', 'H22-A-02', 'TPL_VARIABLE_EXPONENT_LOG_INEQUALITY', 'H22-A-01', '로그'], // 24_팔마고_1학기_중간_고2_수학I.js 19번
    ['qid_v1_75143d414fcc01633ff9cf7435f63e2305c67e7d2b58e6540ba57d2fab5e5b88', 'H22-M1-05', 'TPL_EXTREMA_STRUCTURE_COUNT', 'H22-M1-07', '정적분으로 정의된 함수'], // 26_제일고_2학기_기말_고2_미적분I_기출.js 18번
    ['qid_v1_f59769accbc62654327aad63ae47d1b4002b7f82d3b9ef6794baa55fbdf53d5a', 'H22-PS-03', 'TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION', 'H22-PS-05', '확률변수와 기댓값'], // 22_팔마고_1학기_기말_고2_확률과통계.js 20번
    ['qid_v1_9bf16bc9930d62ee70677bfc1ea346d1665b579d797b26cdf1597956d3f5c83c', 'H22-PS-01', '', 'H22-PS-04', '조건부확률의 계산과 활용'], // 23_팔마고_1학기_중간_고2_확률과통계.js 21번
    ['qid_v1_7b785283faa0cb202ddc0176272bc05cb8a4374da48b6914177681e0c1ce1e66', 'H22-GE-05', 'TPL_GEO_PLANE_VECTOR_PARAMETER', 'H22-GE-07', '벡터의 내적'], // 22_매산고_1학기_기말_고2_기하.js 15번
    ['qid_v1_4c191f0dc0153a226a8ddf4a34468db488bf5b1b10d8973b29d9d15a642d96a3', 'H22-M2-04', 'TPL_TANGENT_CONSTRUCTION', 'H22-M2-05', '몫의 미분법'], // 25_금당고_2학기_중간_고2_미적분.js 13번
    ['qid_v1_e269601fd35d55213982dda163e6fa1f476396f98117b794b9448ad7df3e4f52', 'H22-M2-04', '', 'H22-M2-06', '속도와 가속도'], // 16_매산고_2학기_중간_고2_기하와벡터_기출.js 9번
  ];
  for (const [questionUid, previous, templateKey, unit, name] of samples) {
    const record = Object.freeze({ questionUid, templateKey });
    assert.deepEqual(progression.resolve(record, previous), { unit, name });
    if (previous === 'H22-A-01' || unit === 'H22-A-01') {
      assert.equal(core.algebraUnit(record, previous), unit);
    }
  }
});

test('중등 기출은 접선의 유무보다 필요한 원주각 성질과 실제로 묻는 계산을 따른다', () => {
  assert.deepEqual(progression.resolve({ questionUid: 'qid_v1_3d1e08aa97dc894fa0cdc73c52fcf4948dacddd15ad4da94f12f3cd8f35e2589' }, 'RPM22-M3-L1-06'),
    { unit: 'RPM22-M3-L1-06', name: '원주각' });
  assert.deepEqual(progression.resolve({ questionUid: 'qid_v1_ea54d4de580aa038ed971c46902e27cf8b8a72529784fc6906318c4344933a0a' }, 'RPM22-M3-L1-06'),
    { unit: 'RPM22-M3-L1-06', name: '원주각' });
  assert.deepEqual(progression.resolve({ questionUid: 'qid_v1_2d5342fbf6186e1c623aa7e1ab6cf5ed2a78cf49914915d61a29a6b812712d44' }, 'RPM22-M3-L1-06'),
    { unit: 'RPM22-M3-L1-06', name: '원주각의 활용' });
  assert.deepEqual(progression.resolve({ questionUid: 'qid_v1_9e8f6f759eaefd7f448e55a5350513461e5bd125d0705ce701e680b7e43d2e5c' }, 'RPM22-M3-L1-06'),
    { unit: 'RPM22-M3-L1-06', name: '원과 직선' });
  assert.deepEqual(progression.resolve({ questionUid: 'qid_v1_60908d95510138201caea2c213260b4c5150cb8f791e629b9ae519b8dad69569' }, 'RPM22-M2-L1-09'),
    { unit: 'RPM22-M2-L1-09', name: '확률의 뜻과 계산' });
  assert.deepEqual(progression.resolve({ questionUid: 'qid_v1_96a3b46003d94242ee31f25390e05ae48f9144cd2821f425a033bdd894d1b0a7' }, 'RPM22-M2-L1-09'),
    { unit: 'RPM22-M2-L1-09', name: '경우의 수' });
  assert.deepEqual(progression.resolve({ questionUid: 'qid_v1_2961af98999ec325a6efddc6ae503439248116edbec56f34f42809d9b240420e' }, 'RPM22-M3-L1-02'),
    { unit: 'RPM22-M3-L1-02', name: '다항식의 인수분해' });
  assert.deepEqual(progression.resolve({ questionUid: 'qid_v1_6b509eb334676e6b51cf3b30c6ec7f8c4aab0580fb43d0e8849dd38ba3b57d84' }, 'RPM22-M3-L1-05'),
    { unit: 'RPM22-M3-L1-06', name: '원주각' });
});
