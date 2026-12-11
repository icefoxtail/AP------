const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../archive/archive2-core.js');

test('reviewed Common Math identity restores discovery without approving taxonomy', () => {
  for (const [n, roman, wrong] of [[1, 'Ⅰ', 2], [2, 'Ⅱ', 1]]) {
    const source = `textbooks/비상교육_공통수학${n}/fixture.js`;
    const record = { sourceGrade: '고1', sourceFile: source, curriculumKey: '', courseKey: '',
      L1: '', L2: '', taxonomyStatus: 'UNKNOWN',
      unverifiedTaxonomy: { curriculumKey: '', courseKey: `공통수학${n}`, L1: '예시', L2: '' } };
    const literal = { curriculumKey: '2022', courseKey: `공통수학${n}` };
    for (const useMode of ['general', 'strict']) {
      const options = { useMode };
      assert.equal(Core.matches(record, literal, options), true);
      assert.equal(Core.matches(record, { ...literal, courseKey: `공통수학 ${roman}` }, options), true);
      assert.equal(Core.matches(record, { grade: '고1', curriculumKey: '2022', semanticSubject: `COMMON_MATH_${n}` }, options), true);
      assert.equal(Core.matches(record, { ...literal, curriculumKey: '2015' }, options), false);
      assert.equal(Core.matches(record, { ...literal, courseKey: `공통수학${wrong}` }, options), false);
      assert.equal(Core.matches({ ...record, sourceFile: 'textbooks/미등록/fixture.js' }, literal, options), false);
      assert.equal(Core.matches({ ...record, sourceGrade: '고2' }, literal, options), false);
      assert.equal(Core.matches({ ...record, curriculumKey: '2015' }, { ...literal, curriculumKey: '2015' }, options), false);
      assert.equal(Core.basicEligibility(record, options).ok, false);
    }
    assert.equal(record.courseKey, '');
    assert.equal(record.curriculumKey, '');
  }
});

test('old light Finder tables can use reviewed textbook course and era without relabeling original exams', () => {
  const file = 'textbooks/비상교육_미적분1/fixture.js';
  const exam = { file, grade: '고2' };
  const identity = { courseKeys: new Set(), curriculumKeys: new Set(), sourceGrades: new Set(['고2']),
    subjectProjections: new Set(), subjectCurriculumPairs: new Set() };
  const light = new Map([[file, identity]]);
  assert.equal(Core.finderMatches(exam, { grade: '고2', curriculumKey: '2022', courseKey: '미적분Ⅰ' }, light), true);
  assert.equal(Core.finderMatches(exam, { grade: '고2', curriculumKey: '2022', semanticSubject: 'CALCULUS' }, light), true);
  assert.equal(Core.finderMatches(exam, { grade: '고2', curriculumKey: '2015', semanticSubject: 'CALCULUS' }, light), false);
  identity.curriculumKeys.add('2015');
  assert.equal(Core.finderMatches(exam, { grade: '고2', curriculumKey: '2022', courseKey: '미적분Ⅰ' }, light), false);
  assert.equal(Core.finderMatches({ file: 'original/high/h2/fixture.js', grade: '고2' },
    { grade: '고2', curriculumKey: '2022', courseKey: '미적분Ⅰ' }, light), false);
});

test('reviewed unit correction applies only to its exact UID and current source fingerprint', () => {
  const Unified = require('../archive/archive2-unified-units.js');
  const record = {
    questionUid: 'qid_v1_7554c40266a29e8cec01be28ea1f1a71f4cf022d0de188ab667a9458c1935487',
    sourceFile: 'textbooks/백발백중_공통수학2/백발백중_공통수학2_함수와그래프_P58-61_20261026_유사50.js',
    sourceOrdinal: 21, sourceQuestionNo: 'BV-BAKBAL-H-COM2-HA-P60-Q02-T1-R1',
    sourceFingerprint: '43d81d4550506734f7e828227fbbe4cb10e62acb9bb18ab352af7e3615f62bc9',
    sourceGrade: '고1', effectiveBrowseGrade: '고1', subject: '공통수학2',
    legacyStandardUnitKey: 'H22-C3-01', legacyStandardUnit: '함수', metaHintUnit: 'H22-C2-08',
    identityStatus: 'VERIFIED', sourceStatus: 'VERIFIED', sourceIntegrityStatus: 'VERIFIED', difficultyBucket: 3,
  };
  assert.equal(Unified.classify(record).entry.unitKey, 'H22-C2-07');
  assert.equal(Unified.classify({ ...record, sourceFingerprint: 'changed' }).entry.unitKey, 'H22-C2-08');
  assert.equal(Unified.classify({ ...record, questionUid: 'qid_v1_' + '0'.repeat(64) }).entry.unitKey, 'H22-C2-08');
});

test('registered 2022 high electives are discoverable without remapping historical course keys', () => {
  for (const [folder, course, spelling, semantic, wrong] of [
    ['미래엔_대수', '대수', '대수', 'ALGEBRA', '수학I'],
    ['비상교육_대수', '대수', '대수', 'ALGEBRA', '수학I'],
    ['비상교육_미적분1', '미적분1', '미적분Ⅰ', 'CALCULUS', '수학II'],
    ['비상교육_기하', '기하', '기하', 'GEOMETRY', '기하와 벡터'],
    ['비상교육_확률과통계', '확률과통계', '확률과 통계', 'PROB_STATS', '확률'],
  ]) {
    const record = { sourceGrade: '고2', sourceFile: `textbooks/${folder}/fixture.js`,
      curriculumKey: '', courseKey: '', L1: '', L2: '', taxonomyStatus: 'UNKNOWN' };
    const literal = { grade: '고2', curriculumKey: '2022', courseKey: spelling };
    for (const useMode of ['general', 'strict']) {
      const options = { useMode };
      assert.equal(Core.matches(record, literal, options), true);
      assert.equal(Core.matches(record, { ...literal, courseKey: course }, options), true);
      assert.equal(Core.matches(record, { ...literal, courseKey: wrong }, options), false);
      assert.equal(Core.matches(record, { ...literal, curriculumKey: '2015' }, options), false);
      assert.equal(Core.matches(record, { ...literal, L1: '없는 단원' }, options), false);
      assert.equal(Core.matches({ ...record, sourceGrade: '고3' }, literal, options), false);
      assert.equal(Core.matches({ ...record, courseKey: wrong }, literal, options), false);
      assert.equal(Core.matches({ ...record, curriculumKey: '2015' }, literal, options), false);
      assert.equal(Core.matches({ ...record, sourceFile: 'original/high/h2/fixture.js' }, literal, options), false);
      assert.equal(Core.matches({ ...record, sourceFile: 'textbooks/비상_미적분1/fixture.js' }, literal, options), false);
      assert.equal(Core.basicEligibility(record, options).ok, false);
      for (const grade of ['고2', '고3']) {
        assert.equal(Core.matches(record, { grade, curriculumKey: '2022', semanticSubject: semantic }, options), true);
        assert.equal(Core.matches(record, { grade, curriculumKey: '2015', semanticSubject: semantic }, options), false);
      }
    }
    assert.equal(record.courseKey, '');
    assert.equal(record.curriculumKey, '');
  }
});
