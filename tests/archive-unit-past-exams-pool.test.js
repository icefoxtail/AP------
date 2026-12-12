const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

// 단원별 기출의 출처 등급(기출 → 유사 → 유형은행 → 문제집 → 교과서)과 다양화 규칙. 작은 가짜 자료로 결함 조건만 본다:
// 기출이 충분하면 기출만, 모자라면 모자란 만큼만 다음 등급, 같은 유형 겹침 최소, 원본–유사 짝 같이 넣지 않음, 유형 없는 문항은 뒤로.
const core = require(path.resolve(__dirname, '..', 'archive', 'unit-past-exams-core.js'));

const rec = (file, no, extra = {}) => ({
  sourceFile: file, sourceQuestionNo: no, id: no, questionUid: `${file}#${no}`, difficultyBucket: 3, generalUseEligible: true, ...extra
});
const tierOf = record => core.getSourceTier(record);
const supplement = (file, no, extra) => ({ ...rec(file, no, extra), sourceTier: core.getSourceTier({ sourceFile: file }) });

function unitWith(originals, supplements) {
  return { key: 'U1', name: '공간좌표', course: '기하', selectableRecords: originals, supplementRecords: supplements, paperScope: core.SCOPE };
}
const ALL_TIERS = { mode: 'fill', tiers: ['similar', 'types', 'workbook', 'textbook'] };
const ids = result => result.papers.flatMap(paper => paper.records.map(core.getRecordIdentity));

test('출처 등급: 파일 경로로 기출·유사·유형·문제집·교과서를 가른다', () => {
  assert.equal(core.getSourceTier({ sourceFile: 'original/high/h2/1final/25_a_고2_기하.js' }), 'original');
  assert.equal(core.getSourceTier({ sourceFile: 'similar/high/h2/1final/25_a_고2_기하_유사.js' }), 'similar');
  assert.equal(core.getSourceTier({ sourceFile: 'types/high/h2/기하_178_x_고2_유형은행1.js' }), 'types');
  assert.equal(core.getSourceTier({ sourceFile: 'textbooks/백발백중_공통수학2/a.js' }), 'workbook');
  assert.equal(core.getSourceTier({ sourceFile: 'textbooks/비상교육_공통수학2/a.js' }), 'textbook');
  assert.ok(core.isSupplementFileInScope('types/high/h2/x.js', 'h2'));
  assert.ok(!core.isSupplementFileInScope('types/high/h1/x.js', 'h2'), '다른 학년 유형은행은 넣지 않는다');
  assert.ok(!core.isSupplementFileInScope('original/high/h2/1final/x.js', 'h2'), '기출은 보충이 아니다');
});

test('원본–유사 짝 키: 같은 시험 같은 번호면 같고, _기출 사본 파일도 같은 짝이다', () => {
  const a = core.getPairKey(rec('original/high/h2/1final/21_강남여고_1학기_기말_고2_수학I.js', 3));
  assert.equal(a, core.getPairKey(rec('similar/high/h2/1final/21_강남여고_1학기_기말_고2_수학I_유사.js', 3)));
  assert.equal(a, core.getPairKey(rec('similar/high/h2/1final/21_강남여고_1학기_기말_고2_수학I_유사2.js', 3)));
  assert.notEqual(a, core.getPairKey(rec('similar/high/h2/1final/21_강남여고_1학기_기말_고2_수학I_유사.js', 4)));
  assert.equal(core.getPairKey(rec('original/high/h2/1final/22_매산고_1학기_기말_고2_기하.js', 1)),
    core.getPairKey(rec('original/high/h2/1final/22_매산고_1학기_기말_고2_기하_기출.js', 1)));
  assert.equal(core.getPairKey(rec('types/high/h2/x.js', 1)), '', '유형은행은 짝이 없다');
});

test('기출이 충분하면 기출만, 모자라면 모자란 만큼만 다음 등급에서 차례로 채운다(칸마다 N문항)', () => {
  const originals = Array.from({ length: 12 }, (_, i) => rec(`original/high/h2/1final/2${i % 6}_s${i}_1학기_기말_고2_기하.js`, i + 1, { templateKey: `T${i}` }));
  const types = Array.from({ length: 30 }, (_, i) => supplement('types/high/h2/t.js', i + 1, { templateKey: `TT${i}` }));
  const unit = unitWith(originals, types);
  const enough = core.buildSelectionPapers([{ unitKey: 'U1', step: 3 }], { units: [unit], perCell: 10, pool: ALL_TIERS });
  assert.equal(enough.total, 10);
  assert.deepEqual(enough.bySource, { original: 10 }, '기출이 충분하면 기출만');
  const short = core.buildSelectionPapers([{ unitKey: 'U1', step: 3 }], { units: [unit], perCell: 20, pool: ALL_TIERS });
  assert.equal(short.total, 20);
  assert.deepEqual(short.bySource, { original: 12, types: 8 }, '모자란 8문항만 유형은행에서');
  assert.equal(new Set(ids(short)).size, 20, '중복 0');
  // 등급을 끄면(또는 pool이 없으면) 이전처럼 기출만, 모자란 칸은 shortages에 남는다.
  const off = core.buildSelectionPapers([{ unitKey: 'U1', step: 3 }], { units: [unit], perCell: 20 });
  assert.equal(off.total, 12);
  assert.equal(off.shortages.length, 1);
});

test('있는 만큼 전부 + 기출 먼저: 기출이 한 권(20문항)에 못 미치면 20문항까지 채우고, 충분하면 기출만', () => {
  const originals = Array.from({ length: 6 }, (_, i) => rec('original/high/h2/1final/22_m_1학기_기말_고2_기하.js', i + 1));
  const types = Array.from({ length: 151 }, (_, i) => supplement('types/high/h2/t.js', i + 1, { templateKey: `TT${i % 40}` }));
  const result = core.buildSelectionPapers([{ unitKey: 'U1', step: 3 }], { units: [unitWith(originals, types)], pool: ALL_TIERS });
  assert.equal(result.total, 20);
  assert.deepEqual(result.bySource, { original: 6, types: 14 });
  assert.equal(result.papers[0].bySource.types, 14, '권마다 출처 수가 있다');
  const many = Array.from({ length: 30 }, (_, i) => rec('original/high/h2/1final/22_m_1학기_기말_고2_기하.js', i + 1));
  const plenty = core.buildSelectionPapers([{ unitKey: 'U1', step: 3 }], { units: [unitWith(many, types)], pool: ALL_TIERS });
  assert.deepEqual(plenty.bySource, { original: 30 });
});

test('섞어서: 원본과 그 유사(같은 시험 같은 번호)는 한 문제지에 같이 들어가지 않는다', () => {
  const file = 'original/high/h2/1final/21_k_1학기_기말_고2_대수.js';
  const sim = 'similar/high/h2/1final/21_k_1학기_기말_고2_대수_유사.js';
  const originals = Array.from({ length: 10 }, (_, i) => rec(file, i + 1, { templateKey: `T${i}` }));
  const similars = Array.from({ length: 10 }, (_, i) => supplement(sim, i + 1, { templateKey: `S${i}` }));
  const result = core.buildSelectionPapers([{ unitKey: 'U1', step: 3 }], { units: [unitWith(originals, similars)], perCell: 20, pool: { mode: 'mix', tiers: ['similar'] } });
  const pairs = result.papers.flatMap(paper => paper.records.map(core.getPairKey));
  assert.equal(new Set(pairs).size, pairs.length, '짝 겹침 0');
  assert.equal(result.total, 10, '짝 10개 중 한쪽씩만');
  assert.ok(result.bySource.original > 0 && result.bySource.similar > 0, '기출과 유사가 섞인다');
});

test('다양화: 같은 유형을 겹치기 전에 다른 유형부터, 유형 없는 문항은 뒤로, 연도는 고르게 돈다', () => {
  const rows = [];
  for (let y = 19; y <= 25; y += 1) for (let i = 0; i < 6; i += 1)
    rows.push(rec(`original/high/h2/1final/${y}_s_1학기_기말_고2_기하.js`, i + 1, { examYear: 2000 + y, templateKey: i < 4 ? `T${i}` : '' }));
  const order = core.orderForVariety(rows, { seed: 't', limit: 8 });
  const first4 = order.slice(0, 4).map(core.getVarietyTypeKey);
  assert.equal(new Set(first4).size, 4, '처음 4문항은 서로 다른 유형');
  assert.ok(order.slice(0, 4).every(record => core.getVarietyTypeKey(record)), '유형 있는 문항이 먼저');
  const years = order.slice(0, 7).map(record => record.examYear);
  assert.equal(new Set(years).size, 7, '7개 연도를 한 번씩 돈 뒤에 같은 연도를 다시 쓴다');
  assert.equal(order.length, rows.length, '빠지는 문항 없음');
});

test('countGrid: pool을 주면 칸 숫자에 켠 등급이 더해지고 extra·bySource가 생긴다. 없으면 이전과 같다', () => {
  const unit = unitWith([rec('original/high/h2/1final/22_m_1학기_기말_고2_기하.js', 1)], [supplement('types/high/h2/t.js', 1), supplement('similar/high/h2/1final/22_m_1학기_기말_고2_기하_유사.js', 2)]);
  const plain = core.countGrid([unit]);
  assert.equal(plain.U1.total, 1);
  assert.equal(plain.U1.extra, undefined);
  const grid = core.countGrid([unit], { pool: { mode: 'fill', tiers: ['types'] } });
  assert.equal(grid.U1.total, 2);
  assert.equal(grid.U1.extra.total, 1);
  assert.deepEqual(grid.U1.bySource, { original: 1, types: 1 });
  assert.equal(tierOf(unit.supplementRecords[0]), 'types');
});

test('섞어서 + 칸마다 N: 유형 값이 없는 기출도 유형은행에 밀려 빠지지 않는다(기출이 적어도 절반)', () => {
  const originals = Array.from({ length: 30 }, (_, i) => rec(`original/high/h2/1final/2${i % 6}_s${i}_1학기_기말_고2_기하.js`, i + 1));
  const types = Array.from({ length: 30 }, (_, i) => supplement('types/high/h2/t.js', i + 1, { templateKey: `TT${i}` }));
  const result = core.buildSelectionPapers([{ unitKey: 'U1', step: 3 }], { units: [unitWith(originals, types)], perCell: 10, pool: { mode: 'mix', tiers: ['types'] } });
  assert.equal(result.total, 10);
  assert.ok(result.bySource.original >= 5, `기출 ${result.bySource.original}`);
  assert.ok(result.bySource.types > 0, '섞인다');
});

test('교재 파일은 폴더 과목 이름의 학년에만 들어간다(다른 학년 교재 샤드를 받지 않게)', () => {
  assert.ok(core.isSupplementFileInScope('textbooks/백발백중_공통수학2/a.js', 'h1'));
  assert.ok(!core.isSupplementFileInScope('textbooks/백발백중_공통수학2/a.js', 'm1'));
  assert.ok(!core.isSupplementFileInScope('textbooks/비상교육_기하/a.js', 'h1'));
  assert.ok(core.isSupplementFileInScope('textbooks/비상교육_기하/a.js', 'h2'));
  assert.ok(!core.isSupplementFileInScope('textbooks/비상교육_미적분1/a.js', 'm3'));
  assert.deepEqual(core.getProfileGrades(core.getProfile('h2')), ['고2', '고3']);
});

test('교과서만 고르면 부족한 칸에도 다른 자료가 들어오지 않고 연습 모드는 같은 세부 유형만 더한다', () => {
  const book = supplement('textbooks/비상교육_대수/단원/평가.js', 1, { templateKey: 'T1' });
  const same = supplement('similar/high/h2/1mid/학교_유사.js', 1, { templateKey: 'T1' });
  const unit = unitWith([rec('original/high/h2/1mid/학교.js', 1)], [
    book, same, supplement('similar/high/h2/1mid/다른학교_유사.js', 1, { templateKey: 'T2' }),
    supplement('textbooks/백발백중_공통수학2/a.js', 1, { templateKey: 'T1' }),
    supplement('types/high/h2/x.js', 1, { templateKey: 'T1' })
  ]);
  for (const mode of ['textbook', 'practice']) {
    const options = { units: [unit], pool: { mode, tiers: ALL_TIERS.tiers } };
    const expected = mode === 'textbook' ? [book] : [book, same];
    assert.equal(core.countGrid([unit], options).U1.total, expected.length);
    for (const perCell of [null, 20]) {
      const result = core.buildSelectionPapers([{ unitKey: 'U1', step: 3 }], { ...options, perCell });
      assert.deepEqual(ids(result).sort(), expected.map(core.getRecordIdentity).sort());
    }
  }
  const empty = unitWith(unit.selectableRecords, [same]);
  for (const mode of ['textbook', 'practice']) {
    assert.equal(core.countGrid([empty], { pool: { mode } }).U1.total, 0);
  }
});
