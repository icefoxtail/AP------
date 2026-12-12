(function (root, factory) {
  const archive2Core =
    typeof module === 'object' && module.exports
      ? require('./archive2-core.js')
      : root && root.Archive2Core;
  const middleToc =
    typeof module === 'object' && module.exports
      ? require('./rpm-middle-toc.js')
      : root && root.ArchiveRpmMiddleToc;
  const api = factory(archive2Core, middleToc);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) {
    root.UnitPastExamsCore = api;
    root.High1UnitPastExamsCore = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (archive2Core, middleToc) {
  'use strict';

  if (!archive2Core || !Array.isArray(archive2Core.HIGH_SEMANTIC_SUBJECTS)) {
    throw new Error('Archive2Core high-semantic subject registry is required.');
  }
  if (!middleToc || typeof middleToc.resolveRecord !== 'function') {
    throw new Error('ArchiveRpmMiddleToc current middle-school parent authority is required.');
  }

  const COMMON_SCOPE = Object.freeze({
    periods: Object.freeze(['1mid', '1final', '2mid', '2final']),
    targetQuestionsPerPaper: 50,
    hardMaxQuestionsPerPaper: 80
  });

  const HIGH1_UNITS = Object.freeze([
    { key: 'H22-C-01', course: '공통수학1', name: '다항식의 연산', order: 1 },
    { key: 'H22-C-02', course: '공통수학1', name: '항등식과 나머지 정리', order: 2 },
    { key: 'H22-C-03', course: '공통수학1', name: '인수분해', order: 3 },
    { key: 'H22-C-04', course: '공통수학1', name: '복소수와 이차방정식', order: 4 },
    { key: 'H22-C-05', course: '공통수학1', name: '이차방정식과 이차함수', order: 5 },
    { key: 'H22-C-06', course: '공통수학1', name: '여러 가지 방정식과 부등식', order: 6 },
    { key: 'H22-C-07', course: '공통수학1', name: '합의 법칙과 곱의 법칙', order: 7 },
    { key: 'H22-C-08', course: '공통수학1', name: '순열과 조합', order: 8 },
    { key: 'H22-C-09', course: '공통수학1', name: '행렬과 그 연산', order: 9 },
    { key: 'H22-C2-01', course: '공통수학2', name: '평면좌표', order: 1 },
    { key: 'H22-C2-02', course: '공통수학2', name: '직선의 방정식', order: 2 },
    { key: 'H22-C2-03', course: '공통수학2', name: '원의 방정식', order: 3 },
    { key: 'H22-C2-04', course: '공통수학2', name: '도형의 이동', order: 4 },
    { key: 'H22-C2-05', course: '공통수학2', name: '집합', order: 5 },
    { key: 'H22-C2-06', course: '공통수학2', name: '명제', order: 6 },
    { key: 'H22-C2-07', course: '공통수학2', name: '함수', order: 7 },
    { key: 'H22-C2-08', course: '공통수학2', name: '유리함수', order: 8 },
    { key: 'H22-C2-09', course: '공통수학2', name: '무리함수', order: 9 }
  ]);

  const HIGH_SEMANTIC_UNITS = Object.freeze([
    { key: 'H22-A-01', course: '대수', name: '지수와 로그', order: 1 },
    { key: 'H22-A-02', course: '대수', name: '지수함수', order: 2 },
    { key: 'H22-A-03', course: '대수', name: '로그함수', order: 3 },
    { key: 'H22-A-04', course: '대수', name: '삼각함수', order: 4 },
    { key: 'H22-A-05', course: '대수', name: '사인법칙과 코사인법칙', order: 5 },
    { key: 'H22-A-06', course: '대수', name: '등차수열과 등비수열', order: 6 },
    { key: 'H22-A-07', course: '대수', name: '수열의 합', order: 7 },
    { key: 'H22-A-08', course: '대수', name: '수학적 귀납법', order: 8 },
    { key: 'H22-M1-01', course: '미적분Ⅰ', name: '함수의 극한', order: 1 },
    { key: 'H22-M1-02', course: '미적분Ⅰ', name: '함수의 연속', order: 2 },
    { key: 'H22-M1-03', course: '미적분Ⅰ', name: '미분계수', order: 3 },
    { key: 'H22-M1-04', course: '미적분Ⅰ', name: '도함수', order: 4 },
    { key: 'H22-M1-05', course: '미적분Ⅰ', name: '도함수의 활용', order: 5 },
    { key: 'H22-M1-06', course: '미적분Ⅰ', name: '부정적분', order: 6 },
    { key: 'H22-M1-07', course: '미적분Ⅰ', name: '정적분', order: 7 },
    { key: 'H22-M1-08', course: '미적분Ⅰ', name: '정적분의 활용', order: 8 },
    { key: 'H22-PS-01', course: '확률과 통계', name: '순열과 조합', order: 1 },
    { key: 'H22-PS-02', course: '확률과 통계', name: '이항정리', order: 2 },
    { key: 'H22-PS-03', course: '확률과 통계', name: '확률의 뜻과 활용', order: 3 },
    { key: 'H22-PS-04', course: '확률과 통계', name: '조건부확률', order: 4 },
    { key: 'H22-PS-05', course: '확률과 통계', name: '확률분포', order: 5 },
    { key: 'H22-PS-06', course: '확률과 통계', name: '통계적 추정', order: 6 },
    { key: 'H22-M2-01', course: '미적분Ⅱ', name: '수열의 극한', order: 1 },
    { key: 'H22-M2-02', course: '미적분Ⅱ', name: '급수', order: 2 },
    { key: 'H22-M2-03', course: '미적분Ⅱ', name: '지수함수와 로그함수의 미분', order: 3 },
    { key: 'H22-M2-04', course: '미적분Ⅱ', name: '삼각함수의 미분', order: 4 },
    { key: 'H22-M2-05', course: '미적분Ⅱ', name: '여러 가지 미분법', order: 5 },
    { key: 'H22-M2-06', course: '미적분Ⅱ', name: '도함수의 활용', order: 6 },
    { key: 'H22-M2-07', course: '미적분Ⅱ', name: '여러 가지 적분법', order: 7 },
    { key: 'H22-M2-08', course: '미적분Ⅱ', name: '정적분의 활용', order: 8 },
    { key: 'H22-GE-01', course: '기하', name: '이차곡선', order: 1 },
    { key: 'H22-GE-02', course: '기하', name: '이차곡선의 접선', order: 2 },
    { key: 'H22-GE-03', course: '기하', name: '공간도형', order: 3 },
    { key: 'H22-GE-04', course: '기하', name: '공간좌표', order: 4 },
    { key: 'H22-GE-05', course: '기하', name: '벡터의 연산', order: 5 },
    { key: 'H22-GE-06', course: '기하', name: '벡터의 성분', order: 6 },
    { key: 'H22-GE-07', course: '기하', name: '벡터의 내적', order: 7 },
    { key: 'H22-GE-08', course: '기하', name: '도형의 방정식', order: 8 }
  ]);
  const HIGH2_UNITS = HIGH_SEMANTIC_UNITS;

  const MIDDLE1_UNITS = Object.freeze([
    { key: 'M22-1-01', course: '중1 수학', name: '소인수분해', order: 1 },
    { key: 'M22-1-02', course: '중1 수학', name: '정수와 유리수', order: 2 },
    { key: 'M22-1-03', course: '중1 수학', name: '문자와 식', order: 3 },
    { key: 'M22-1-04', course: '중1 수학', name: '좌표평면과 그래프', order: 4 },
    { key: 'M22-1-05', course: '중1 수학', name: '기본 도형', order: 5 },
    { key: 'M22-1-06', course: '중1 수학', name: '평면도형', order: 6 },
    { key: 'M22-1-07', course: '중1 수학', name: '입체도형', order: 7 },
    { key: 'M22-1-08', course: '중1 수학', name: '자료의 정리와 해석', order: 8 },
    { key: 'M22-1-X1', course: '중1 수학', name: '경우의 수', order: 9 }
  ]);

  const MIDDLE2_UNITS = Object.freeze([
    { key: 'M22-2-01', course: '중2 수학', name: '유리수와 순환소수', order: 1 },
    { key: 'M22-2-02', course: '중2 수학', name: '식의 계산', order: 2 },
    { key: 'M22-2-03', course: '중2 수학', name: '일차부등식', order: 3 },
    { key: 'M22-2-04', course: '중2 수학', name: '연립일차방정식', order: 4 },
    { key: 'M22-2-05', course: '중2 수학', name: '일차함수', order: 5 },
    { key: 'M22-2-06', course: '중2 수학', name: '삼각형과 사각형의 성질', order: 6 },
    { key: 'M22-2-07', course: '중2 수학', name: '도형의 닮음', order: 7 },
    { key: 'M22-2-08', course: '중2 수학', name: '피타고라스 정리', order: 8 },
    { key: 'M22-2-09', course: '중2 수학', name: '경우의 수와 확률', order: 9 }
  ]);

  const MIDDLE3_UNITS = Object.freeze([
    { key: 'M22-3-01', course: '중3 수학', name: '제곱근과 실수', order: 1 },
    { key: 'M22-3-02', course: '중3 수학', name: '다항식의 곱셈과 인수분해', order: 2 },
    { key: 'M22-3-03', course: '중3 수학', name: '이차방정식', order: 3 },
    { key: 'M22-3-04', course: '중3 수학', name: '이차함수와 그래프', order: 4 },
    { key: 'M22-3-05', course: '중3 수학', name: '삼각비', order: 5 },
    { key: 'M22-3-06', course: '중3 수학', name: '원의 성질', order: 6 },
    { key: 'M22-3-07', course: '중3 수학', name: '통계', order: 7 }
  ]);

  const MIDDLE_UNIT_NAME_MAPS = Object.freeze({
    m1: Object.freeze({
      '소인수분해': 'M22-1-01', '정수와 유리수': 'M22-1-02', '문자와 식': 'M22-1-03',
      '좌표평면과 그래프': 'M22-1-04', '좌표와 그래프': 'M22-1-04',
      '기본 도형': 'M22-1-05', '기본도형': 'M22-1-05',
      '다각형': 'M22-1-06', '평면도형': 'M22-1-06', '평면도형의 성질': 'M22-1-06',
      '평면도형과 입체도형': 'M22-1-06', '입체도형': 'M22-1-07', '입체도형의 성질': 'M22-1-07',
      '통계': 'M22-1-08', '자료의 정리와 해석': 'M22-1-08', '경우의 수': 'M22-1-X1'
    }),
    m2: Object.freeze({
      '수와 식': 'M22-2-01', '유리수와 순환소수': 'M22-2-01',
      '식의 계산': 'M22-2-02', '일차부등식': 'M22-2-03',
      '연립방정식': 'M22-2-04', '연립일차방정식': 'M22-2-04',
      '일차함수': 'M22-2-05', '일차함수와 그래프': 'M22-2-05',
      '도형의 성질': 'M22-2-06', '삼각형과 사각형의 성질': 'M22-2-06',
      '도형의 닮음': 'M22-2-07', '피타고라스 정리': 'M22-2-08',
      '경우의 수와 확률': 'M22-2-09', '확률': 'M22-2-09'
    }),
    m3: Object.freeze({
      '실수와 그 계산': 'M22-3-01', '제곱근과 실수': 'M22-3-01',
      '다항식의 곱셈': 'M22-3-02', '다항식의 곱셈과 인수분해': 'M22-3-02', '인수분해': 'M22-3-02',
      '이차방정식': 'M22-3-03', '이차함수와 그래프': 'M22-3-04',
      '삼각비': 'M22-3-05', '원의 성질': 'M22-3-06', '통계': 'M22-3-07',
      '피타고라스 정리': 'M22-3-05'
    })
  });

  const HIGH1_DIRECT_KEY_MAP = Object.freeze({
    'H15-SA-01': 'H22-C-01', 'H15-SA-02': 'H22-C-02', 'H15-SA-03': 'H22-C-03',
    'H15-SA-04': 'H22-C-04', 'H15-SA-05': 'H22-C-05', 'H15-SA-06': 'H22-C-05',
    'H15-SA-07': 'H22-C-06', 'H15-SA-08': 'H22-C-06', 'H15-SA-09': 'H22-C2-01',
    'H15-SA-10': 'H22-C2-02', 'H15-SA-11': 'H22-C2-03', 'H15-SA-12': 'H22-C2-04',
    'H15-SA-13': 'H22-C-05', 'H15-SB-01': 'H22-C2-05', 'H15-SB-02': 'H22-C2-06',
    'H15-SB-03': 'H22-C2-07', 'H15-SB-04': 'H22-C2-08', 'H15-SB-05': 'H22-C2-09',
    'H15-SB-06': 'H22-C-07', 'H15-SB-07': 'H22-C-08', 'H15-SB-08': 'H22-C-08',
    'M3-04': 'H22-C-05'
  });

  const HIGH1_RAW_KEY_MAP = Object.freeze({
    'RAW-수치계산의공식화': 'H22-C-01', 'RAW-다항식의성질': 'H22-C-01',
    'RAW-다항식의변형': 'H22-C-01', 'RAW-다항식추론': 'H22-C-02',
    'RAW-다항식의결정': 'H22-C-02', 'RAW-서술형': 'H22-C-02',
    'RAW-서술형2': 'H22-C-02', 'RAW-서술형3': 'H22-C-05'
  });

  const HIGH2_DIRECT_KEY_MAP = Object.freeze({
    'H15-M1-01': 'H22-A-01', 'H15-M1-02': 'H22-A-01',
    'H15-M1-03': 'H22-A-02', 'H15-M1-04': 'H22-A-03',
    'H21-M1-01': 'H22-A-01', 'H21-M1-02': 'H22-A-04',
    'H15-M1-05': 'H22-A-04', 'H15-M1-06': 'H22-A-04', 'H15-M1-07': 'H22-A-04',
    'H15-M1-08': 'H22-A-06', 'H15-M1-09': 'H22-A-06',
    'H15-M1-10': 'H22-A-07', 'H15-M1-11': 'H22-A-08',
    'H22-C-01': 'H22-A-01', 'H22-C-02': 'H22-A-01', 'H22-C-03': 'H22-A-02',
    'H22-C-04': 'H22-A-01', 'H22-C-05': 'H22-A-01', 'H22-C-06': 'H22-A-03',
    'H22-C-07': 'H22-A-02', 'H22-C-08': 'H22-A-02',
    'H22-C-09': 'H22-A-04', 'H22-C-10': 'H22-A-04', 'H22-C-11': 'H22-A-04',
    'H15-M2-01': 'H22-M1-01', 'H15-M2-02': 'H22-M1-02', 'H15-M2-03': 'H22-M1-03',
    'H15-M2-04': 'H22-M1-04', 'H15-M2-05': 'H22-M1-05', 'H15-M2-06': 'H22-M1-05',
    'H15-M2-07': 'H22-M1-06', 'H15-M2-08': 'H22-M1-07', 'H15-M2-09': 'H22-M1-08',
    'H22-MI1-01': 'H22-M1-01', 'H22-MI1-02': 'H22-M1-02', 'H22-MI1-03': 'H22-M1-03',
    'H22-MI1-04': 'H22-M1-04', 'H22-MI1-05': 'H22-M1-05', 'H22-MI1-06': 'H22-M1-05',
    'H22-MI1-07': 'H22-M1-06', 'H22-MI1-08': 'H22-M1-07', 'H22-MI1-09': 'H22-M1-08',
    'H15-CALC-01': 'H22-M2-01', 'H15-CALC-02': 'H22-M2-02', 'H15-CALC-03': 'H22-M2-03',
    'H15-CALC-04': 'H22-M2-04', 'H15-CALC-05': 'H22-M2-05', 'H15-CALC-06': 'H22-M2-06',
    'H15-CALC-07': 'H22-M2-07', 'H15-CALC-08': 'H22-M2-08',
    // 2015 기하와 벡터 단원 코드(archive2-unified-units.js HIGH_SEMANTIC_KEYS와 같은 대응). 06·07(성분·내적)은 2022 단원 둘에 걸쳐 유형 힌트에 맡긴다.
    'H15-GV-01': 'H22-GE-01', 'H15-GV-02': 'H22-GE-01', 'H15-GV-03': 'H22-GE-01',
    'H15-GV-04': 'H22-GE-02', 'H15-GV-05': 'H22-GE-05', 'H15-GV-08': 'H22-GE-03', 'H15-GV-09': 'H22-GE-04',
    'H15-PS-01': 'H22-PS-01', 'H15-PS-02': 'H22-PS-02', 'H15-PS-03': 'H22-PS-03',
    'H15-PS-04': 'H22-PS-04', 'H15-PS-05': 'H22-PS-05', 'H15-PS-06': 'H22-PS-06',
    'H_ST_01_01': 'H22-PS-01', 'H_ST_01_02': 'H22-PS-02', 'H_ST_02_01': 'H22-PS-03',
    'STAT-01': 'H22-PS-01', 'STAT-02': 'H22-PS-01'
  });

  const HIGH2_RAW_KEY_MAP = Object.freeze({
    'RAW-로그': 'H22-A-01', 'RAW-로그와이차방정식': 'H22-A-03',
    'RAW-로그의실생활응용': 'H22-A-03', 'RAW-로그의실생활활용(서술형)': 'H22-A-03',
    'RAW-산술기하평균과로그': 'H22-A-01', 'RAW-삼각함수': 'H22-A-04',
    'RAW-삼각함수그래프의해석': 'H22-A-04', 'RAW-삼각함수사이의관계': 'H22-A-04',
    'RAW-삼각함수의각변환': 'H22-A-04', 'RAW-삼각함수의사분면': 'H22-A-04',
    'RAW-이차방정식과지수': 'H22-A-02', 'RAW-지수': 'H22-A-01',
    'RAW-지수/로그의역함수': 'H22-A-02', 'RAW-지수의대소비교': 'H22-A-01'
  });

  const HIGH1_OVERRIDES = Object.freeze({
    'original/high/h1/1final/22_효천고_1학기_기말_고1_기출.js#12': 'H22-C-06'
  });

  const HIGH2_OVERRIDES = Object.freeze((() => {
    const overrides = {
      'original/high/h2/1mid/25_효천고_1학기_중간_고2_대수.js#5': 'H22-A-02',
      'original/high/h2/1final/26_제일고_1학기_기말_고2_대수.js#19': 'H22-A-04'
    };
    const file = 'original/high/h2/2final/25_순천고_2학기_기말_고2_확률과통계.js';
    [1, 2, 9, 10, 11, 13, 15, 21, 22, 23, 24].forEach(id => { overrides[`${file}#${id}`] = 'H22-PS-05'; });
    [3, 4, 5, 6, 7, 8, 12, 14, 16, 17, 18, 19, 20].forEach(id => { overrides[`${file}#${id}`] = 'H22-PS-06'; });
    return overrides;
  })());

  const MIDDLE_OVERRIDES = Object.freeze({
    'original/middle/m2/1mid/21_연향중_1학기_중간_중2_기출.js#20': 'M22-2-02',
    'original/middle/m2/1mid/21_연향중_1학기_중간_중2_기출.js#21': 'M22-2-03',
    'original/middle/m2/1mid/21_팔마중_1학기_중간_중2_기출.js#21': 'M22-2-02',
    'original/middle/m2/1mid/21_팔마중_1학기_중간_중2_기출.js#22': 'M22-2-02',
    'original/middle/m2/1mid/21_팔마중_1학기_중간_중2_기출.js#23': 'M22-2-02',
    'original/middle/m2/1mid/21_팔마중_1학기_중간_중2_기출.js#24': 'M22-2-03',
    'original/middle/m2/1mid/21_풍덕중_1학기_중간_중2_기출.js#23': 'M22-2-02',
    'original/middle/m2/1mid/21_풍덕중_1학기_중간_중2_기출.js#24': 'M22-2-06',
    'original/middle/m2/1mid/24_연향중_1학기_중간_중2_기출.js#21': 'M22-2-02',
    'original/middle/m2/1mid/24_연향중_1학기_중간_중2_기출.js#23': 'M22-2-03',
    'original/middle/m2/1mid/25_연향중_1학기_중간_중2_기출.js#21': 'M22-2-02',
    'original/middle/m2/1mid/25_왕운중_1학기_중간_중2_기출.js#20': 'M22-2-03',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#13': 'M22-3-02',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#14': 'M22-3-02',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#15': 'M22-3-02',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#16': 'M22-3-02',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#17': 'M22-3-02',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#18': 'M22-3-02',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#19': 'M22-3-02',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#20': 'M22-3-02',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#21': 'M22-3-01',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#22': 'M22-3-01',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#23': 'M22-3-02',
    'original/middle/m3/1mid/21_신흥중_1학기_중간_중3_기출.js#24': 'M22-3-02'
  });

  const HIGH_SEMANTIC_SCOPE = Object.freeze({ ...COMMON_SCOPE, id: 'high-semantic-through-2final-v1', sourcePrefix: 'original/high/h2/', sourcePrefixes: Object.freeze(['original/high/h2/', 'original/high/h3/']) });
  const HIGH_SEMANTIC_PROFILE_DATA = Object.freeze({
    catalogId: 'high-semantic',
    scope: HIGH_SEMANTIC_SCOPE,
    courses: Object.freeze(archive2Core.highSemanticSubjectOptions().map(item => item.label)),
    units: HIGH_SEMANTIC_UNITS,
    directKeyMap: HIGH2_DIRECT_KEY_MAP,
    rawKeyMap: HIGH2_RAW_KEY_MAP,
    overrides: HIGH2_OVERRIDES
  });
  const LEGACY_HIGH_UNIT_ALIASES = Object.freeze({
    'H22-MI1-01': 'H22-M1-01',
    'H22-MI1-02': 'H22-M1-02',
    'H22-MI1-03': 'H22-M1-03',
    'H22-MI1-04': 'H22-M1-04',
    'H22-MI1-05': 'H22-M1-05',
    'H22-MI1-06': 'H22-M1-05',
    'H22-MI1-07': 'H22-M1-06',
    'H22-MI1-08': 'H22-M1-07',
    'H22-MI1-09': 'H22-M1-08'
  });

  const PROFILES = Object.freeze({
    h1: Object.freeze({
      id: 'h1', grade: '고1', gradeLabel: '고1', title: '고1 단원별 기출',
      scope: Object.freeze({ ...COMMON_SCOPE, id: 'h1-through-2final-v2', sourcePrefix: 'original/high/h1/' }),
      courses: Object.freeze(['공통수학1', '공통수학2']), units: HIGH1_UNITS,
      directKeyMap: HIGH1_DIRECT_KEY_MAP, rawKeyMap: HIGH1_RAW_KEY_MAP, overrides: HIGH1_OVERRIDES
    }),
    h2: Object.freeze({
      id: 'h2', grade: '고2', gradeLabel: '고2', title: '고2 단원별 기출',
      ...HIGH_SEMANTIC_PROFILE_DATA
    }),
    h3: Object.freeze({
      id: 'h3', grade: '고3', gradeLabel: '고3', title: '고3 단원별 기출',
      ...HIGH_SEMANTIC_PROFILE_DATA
    }),
    m1: Object.freeze({
      id: 'm1', grade: '중1', gradeLabel: '중1', title: '중1 단원별 기출',
      scope: Object.freeze({ ...COMMON_SCOPE, id: 'm1-through-2final-v1', sourcePrefix: 'original/middle/m1/' }),
      courses: Object.freeze(['중1 수학']), units: middleToc ? Object.freeze(middleToc.units('중1')) : MIDDLE1_UNITS,
      legacyUnits: MIDDLE1_UNITS,
      directKeyMap: Object.freeze({}), rawKeyMap: Object.freeze({}), overrides: MIDDLE_OVERRIDES
    }),
    m2: Object.freeze({
      id: 'm2', grade: '중2', gradeLabel: '중2', title: '중2 단원별 기출',
      scope: Object.freeze({ ...COMMON_SCOPE, id: 'm2-through-2final-v1', sourcePrefix: 'original/middle/m2/' }),
      courses: Object.freeze(['중2 수학']), units: middleToc ? Object.freeze(middleToc.units('중2')) : MIDDLE2_UNITS,
      legacyUnits: MIDDLE2_UNITS,
      directKeyMap: Object.freeze({}), rawKeyMap: Object.freeze({}), overrides: MIDDLE_OVERRIDES
    }),
    m3: Object.freeze({
      id: 'm3', grade: '중3', gradeLabel: '중3', title: '중3 단원별 기출',
      scope: Object.freeze({ ...COMMON_SCOPE, id: 'm3-through-2final-v1', sourcePrefix: 'original/middle/m3/' }),
      courses: Object.freeze(['중3 수학']), units: middleToc ? Object.freeze(middleToc.units('중3')) : MIDDLE3_UNITS,
      legacyUnits: MIDDLE3_UNITS,
      directKeyMap: Object.freeze({}), rawKeyMap: Object.freeze({}), overrides: MIDDLE_OVERRIDES
    })
  });

  function normalizePath(value) {
    return String(value || '').replace(/\\/g, '/').replace(/^exams\//, '');
  }

  function getSourceFileCandidates(sourceFile) {
    const normalized = normalizePath(sourceFile);
    const legacyMatch = normalized.match(/^(.*\/)(final|mid)\/([^/]+)$/);
    if (!legacyMatch) return [normalized];

    const [, parent, examType, fileName] = legacyMatch;
    const semester = fileName.match(/(?:^|_)([12])학기(?:_|$)/)?.[1] || '';
    const periods = semester ? [`${semester}${examType}`] : [`1${examType}`, `2${examType}`];
    const candidates = periods.map(period => `${parent}${period}/${fileName}`);
    candidates.push(normalized);
    return [...new Set(candidates)];
  }

  function parseQuestionNo(value) {
    if (typeof value === 'number') {
      return Number.isInteger(value) && value > 0 ? value : null;
    }
    if (typeof value === 'string') {
      const match = value.match(/\d+/);
      if (match) {
        const n = Number(match[0]);
        return Number.isInteger(n) && n > 0 ? n : null;
      }
    }
    return null;
  }

  function matchQuestionNo(questionId, targetNo) {
    const a = parseQuestionNo(questionId);
    const b = parseQuestionNo(targetNo);
    return a !== null && b !== null && a === b;
  }

  function getQuestionNo(record) {
    const direct = parseQuestionNo(record && (record.id ?? record._sourceQuestionNo ?? record.source_question_no));
    if (direct !== null) return direct;
    const match = String(record && (record.qKey || record._qKey) || '').match(/\.js_(\d+)$/);
    return match ? Number(match[1]) : 0;
  }

  function getPeriod(sourceFile) {
    const match = normalizePath(sourceFile).match(/^original\/(?:high\/h\d|middle\/m\d)\/([^/]+)\//);
    return match ? match[1] : '';
  }

  function getProfile(profileOrId) {
    if (profileOrId && typeof profileOrId === 'object' && profileOrId.units) return profileOrId;
    return PROFILES[profileOrId] || PROFILES.h1;
  }

  function isInScope(record, scope = PROFILES.h1.scope) {
    const file = normalizePath(record && (record.sourceFile || record._sourceFile));
    // 고2·고3 단원표는 하나라서 고3 폴더(original/high/h3/)의 시험지도 같은 풀에 든다(scope.sourcePrefixes).
    const prefixes = scope.sourcePrefixes || [scope.sourcePrefix];
    return prefixes.some(prefix => file.startsWith(prefix)) && scope.periods.includes(getPeriod(file));
  }

  function isHighSemanticProfile(profileOrId) {
    const profile = getProfile(profileOrId);
    return profile && profile.catalogId === 'high-semantic';
  }
  function resolveUnitKeyAlias(profileOrId, value) {
    const key = String(value || '').trim();
    if (!key) return '';
    const profile = getProfile(profileOrId);
    if (middleToc && profile.id.startsWith('m')) return currentMiddleUnitKey(profile, key) || key;
    return isHighSemanticProfile(profileOrId) ? (LEGACY_HIGH_UNIT_ALIASES[key] || key) : key;
  }
  // A former combined unit can have several current children. Never pick the first child
  // for an old URL, saved scope or question; one-to-one aliases alone are safe.
  function currentMiddleUnitKey(profile, legacyKey) {
    if (profile.units.some(unit => unit.key === legacyKey)) return legacyKey;
    const matches = profile.units.filter(unit => unit.legacyUnitKeys?.includes(legacyKey));
    return matches.length === 1 ? matches[0].key : '';
  }
  function resolveRpmParent(record, profileOrId) {
    if (!middleToc) return { status: 'OUT_OF_SCOPE', parent: null };
    const profile = profileOrId ? getProfile(profileOrId) : null;
    const sourceFile = String(record?.sourceFile || record?.sourceArchiveFile || record?._sourceFile || '');
    const fileGrade = sourceFile.match(/middle\/m([123])\//)?.[1];
    const grade = profile?.grade || record?.sourceGrade || (fileGrade ? `중${fileGrade}` : '');
    if (!/^중[123]$/.test(grade)) return { status: 'OUT_OF_SCOPE', parent: null };
    const curriculumKey = String(record?.originalCurriculum || record?.curriculumKey || record?.curriculum || record?.rpmCurriculum || record?.metaHintCurriculum ||
      record?.metadataAssignmentEvidence?.rpmMetadata?.rpmCurriculum || record?.rpmPrimaryPath?.curriculum ||
      archive2Core.middleCurriculumFromYear(grade, getExamYear(record)) || '').trim();
    // This object is a read-only classification input. Source metadata and saved paths stay intact.
    const resolution = middleToc.resolveRecord({ ...record, curriculumKey }, grade);
    // The status stays what the canonical resolver said. A reviewed middle parent rides along as an extra field.
    const reviewedParent = resolution.status === 'EXACT' ? null : reviewedMiddleParent(record, profile || grade);
    return reviewedParent ? { ...resolution, reviewedParent } : resolution;
  }
  // 문항별 중단원 지정표(archive/data/archive2-middle-parent-assignments.json)에서 파생된 카탈로그 필드
  // reviewedMiddleParentKey가 가리키는 정본 중단원. 지문이 판정 당시와 같은지는 카탈로그 빌더가 이미 걸러서
  // 값이 남아 있는 문항만 쓴다. 정본 중단원이 아니거나 문항 학년과 다르면 쓰지 않는다(예전 규칙으로 떨어진다).
  // 정본 판정(EXACT)을 대신하지 않으므로 호출하는 쪽이 판정이 EXACT가 아닐 때만 쓴다.
  function reviewedMiddleParent(record, profileOrId) {
    if (!middleToc || !record) return null;
    const key = String(record.reviewedMiddleParentKey || '').trim();
    if (!key) return null;
    const parent = middleToc.parent(key);
    if (!parent) return null;
    const profile = profileOrId && typeof profileOrId === 'object' ? profileOrId : null;
    const grade = (profile && profile.grade) || (typeof profileOrId === 'string' && /^중[123]$/.test(profileOrId) ? profileOrId : '') ||
      (profileOrId ? getProfile(profileOrId).grade : '') || record.effectiveBrowseGrade || record.sourceGrade || '';
    const gradeKey = middleToc.gradeKey(grade);
    return gradeKey && parent.gradeKey === gradeKey ? parent : null;
  }
  function highSemanticSubjectOptions() {
    return archive2Core.highSemanticSubjectOptions();
  }
  function highSemanticSubjectForCourseKey(courseKey) {
    return archive2Core.highSemanticSubjectForCourseKey(courseKey);
  }

  const IGNORED_IDENTITIES = Object.freeze({
    'original/high/h2/1final/25_제일고_1학기_기말_고2_대수c.js#22': '공통수학 문항'
  });

  // True when the classification of this exact question is decided by its file#number identity
  // (manual override or explicit ignore) instead of by its unit key and label alone. Callers that
  // cache classifications by key/label must not reuse a cached result for such a question.
  function hasIdentityRule(record, profileOrId = 'h1') {
    const profile = getProfile(profileOrId);
    const questionNo = getQuestionNo(record);
    if (!questionNo) return false;
    const identity = `${normalizePath(record && (record.sourceFile || record._sourceFile))}#${questionNo}`;
    return Boolean(profile.overrides[identity]) ||
      (isHighSemanticProfile(profile) && Boolean(IGNORED_IDENTITIES[identity]));
  }

  // 옛 대단원 하나가 현행 두 단원으로 갈려 판정이 "세부 분류 확인 필요"로 남던 문항을, 시험지의 옛 소단원 키(subUnitKey)로 가른다.
  // 키는 옛 대단원(standardUnitKey)과 짝이 맞을 때만 쓴다. 표에 없는 키는 건드리지 않고 다음 단계(유형 힌트)로 넘긴다.
  const LEGACY_SUBUNIT_SPLIT = Object.freeze({
    'M2-05': Object.freeze({
      '삼각형의 성질': Object.freeze([
        'M2-05-TRIANGLE_PROPERTIES', 'M2-05-ISOSCELES_PROP', 'M2-05-ISOSCELES_PROOF', 'M2-05-ISOSCELES_FOLD', 'M2-05-CIRCUMCENTER_PROP',
        'M2-05-CIRCUMCENTER_CONST', 'M2-05-INCENTER_PROP', 'M2-05-INCENTER_APPLY', 'M2-05-INCENTER_AREA', 'M2-05-OUT_IN_CENTER',
        'M2-05-OUT_IN_PROP', 'M2-05-OUT_IN_PERIMETER', 'M2-05-TRI_CONGRUENCE', 'M2-05-RIGHT_TRI_CONG',
        'M2-06-ISOSCELES_TRIANGLE', 'M2-06-RIGHT_TRIANGLE_CONGRUENCE', 'M2-06-TRIANGLE_INCENTER', 'M2-06-TRIANGLE_CIRCUMCENTER',
        'M2-06-CIRCUMCENTER_INCENTER']),
      '사각형의 성질': Object.freeze([
        'M2-05-QUADRILATERAL_PROPERTIES', 'M2-05-QUAD_PROPERTIES', 'M2-05-QUAD_DIAGONAL', 'M2-05-PARALLELOGRAM_PROP', 'M2-05-PARALLELOGRAM_COND',
        'M2-05-RHOMBUS_AREA', 'M2-05-PARALLEL_TO_RHOMBUS',
        'M2-08-ISOSCELES_TRAPEZOID', 'M2-08-PARALLELOGRAM_DIAGONAL', 'M2-08-PARALLELOGRAM_CONDITION', 'M2-08-PARALLELOGRAM_SIDE',
        'M2-08-PARALLELOGRAM_INTERNAL_POINT', 'M2-08-RHOMBUS_CONDITION', 'M2-08-RECTANGLE_DIAGONAL_ANGLE', 'M2-08-SQUARE_AREA',
        'M2-08-PARALLEL_LINE_AREA', 'M2-08-QUADRILATERAL_RELATION', 'M2-08-TRAPEZOID_EQUAL_AREA'])
    }),
    'M2-01': Object.freeze({
      '유리수와 순환소수': Object.freeze(['M2-01-REPEATING_DECIMAL', 'M2-01-RATIONAL_NUMBER_REPEATING_DECIMAL']),
      '식의 계산': Object.freeze([
        'M2-01-POLYNOMIAL_OPERATIONS', 'M2-01-EXPONENT_LAW', 'M2-02-EXPONENT_LAWS', 'M2-02-EXPONENT_RULES', 'M2-02-EXPONENT_BASIC',
        'M2-02-EXPONENT_EXPANSION', 'M2-02-EXPONENT_APPLICATION', 'M2-02-EXPONENT_DETERMINATION', 'M2-02-POLYNOMIAL_ARITHMETIC',
        'M2-02-POLYNOMIAL_CALCULATION', 'M2-02-POLYNOMIAL_GEOMETRY', 'M2-02-POLYNOMIAL_ADD_SUB', 'M2-02-POLYNOMIAL_MUL_DIV',
        'M2-02-POLYNOMIAL_SUBSTITUTION', 'M2-02-POLYNOMIAL_SUB', 'M2-02-POLYNOMIAL_ADD', 'M2-02-POLYNOMIAL_EXPANSION',
        'M2-02-POLYNOMIAL_COEFFICIENT', 'M2-02-POLYNOMIAL_DEGREE', 'M2-02-POLYNOMIAL_INVERSE', 'M2-02-MONOMIAL_CALCULATION',
        'M2-02-MONOMIAL_GEOMETRY', 'M2-02-UNKNOWN_MONOMIAL', 'M2-02-INVERSE_CALCULATION', 'M2-02-VOLUME_APPLICATION',
        'M2-02-COMPLEX_SUBSTITUTION', 'M2-02-DIGIT_COUNT', 'M2-02-EXPRESSION_VALUE', 'M2-02-EXPANSION_MATCH'])
    })
  });
  const LEGACY_SUBUNIT_LOOKUP = (() => {
    const lookup = new Map();
    for (const [oldKey, units] of Object.entries(LEGACY_SUBUNIT_SPLIT))
      for (const [unitName, subKeys] of Object.entries(units)) for (const subKey of subKeys) lookup.set(`${oldKey}|${subKey}`, unitName);
    return lookup;
  })();
  // 한 유형(PT)이 닮음 단원과 삼각형·사각형 단원에 함께 연결돼 힌트가 닮음으로 나올 수 있다. 그 문항의 소단원·유형·템플릿 키나 이름에
  // 외심·내심(삼각형의 성질) 또는 사각형·평행사변형·마름모(사각형의 성질)가 있으면 그쪽으로 보낸다(원장 지시 2026-11-24). 새로 추정한 값이 아니라 이미 있는 값을 읽는다.
  const HINT_REDIRECT_FROM = '도형의닮음과피타고라스정리';
  const HINT_REDIRECTS = Object.freeze([
    // 외심·내심 값이 있으면 삼각형의 성질. 유형 TRIANGLE_CENTERS는 무게중심(닮음)도 함께 연결돼 유형 키만으로는 보내지 않고,
    // 템플릿(TPL_TRIANGLE_CENTERS_*)이 외심·내심 템플릿이면서 무게중심 값이 없을 때만 보낸다.
    Object.freeze({ to: '삼각형의성질', pattern: /CIRCUMCENTER|INCENTER|INCIRCLE|외심|내심|외접원|내접원/,
      templatePattern: /TRIANGLE_CENTERS/, excludePattern: /CENTROID|무게중심/ }),
    Object.freeze({ to: '사각형의성질', pattern: /QUADRILATERAL|PARALLELOGRAM|RHOMBUS|사각형|평행사변형|마름모/ })
  ]);
  // 판정이 없던 문항을 채운다: ① 옛 소단원 키 → ② 카탈로그 유형 힌트(metaHintUnit). 값이 없으면 null(미정 그대로).
  function fillUnclassifiedRecord(record, profile) {
    const compact = value => String(value || '').replace(/\s+/g, '');
    const unitByName = name => profile.units.find(unit => compact(unit.name) === compact(name));
    const legacyName = LEGACY_SUBUNIT_LOOKUP.get(`${String(record.standardUnitKey || '').trim()}|${String(record.subUnitKey || '').trim()}`);
    const legacyUnit = legacyName && profile.id.startsWith('m') ? unitByName(legacyName) : null;
    if (legacyUnit) return { status: 'classified', unitKey: legacyUnit.key, reason: 'legacy-subunit' };
    const hint = String(record.metaHintUnit || '').trim();
    if (!hint) return null;
    let hinted = profile.units.find(unit => unit.key === hint) || unitByName(hint);
    if (!hinted) return null;
    if (compact(hinted.name) === HINT_REDIRECT_FROM) {
      const evidence = [record.subUnitKey, record.subUnit, record.problemTypeKey, record.templateKey, record.L3, record.L4, record.conceptLabel].join(' ');
      const templateEvidence = [record.templateKey, record.L4].join(' ');
      const redirect = HINT_REDIRECTS.find(item => item.pattern.test(evidence) ||
        (item.templatePattern && item.templatePattern.test(templateEvidence) && !item.excludePattern.test(evidence)));
      hinted = (redirect && unitByName(redirect.to)) || hinted;
    }
    return { status: 'classified', unitKey: hinted.key, reason: 'type-hint' };
  }

  // options.fillUnits: 기존 판정이 "확인 필요"(review)로 남긴 문항만 위 보충 판정으로 채운다. 기존에 정해진 판정은 바뀌지 않는다.
  function classifyRecord(record, profileOrId = 'h1', options = {}) {
    const base = classifyRecordBase(record, profileOrId);
    const result = options.fillUnits && base.status === 'review'
      ? fillUnclassifiedRecord(record, getProfile(profileOrId)) || base : base;
    if (options.projectAlgebra !== false && result.status === 'classified') {
      const unitKey = algebraUnit(record, result.unitKey);
      if (unitKey !== result.unitKey) return { ...result, unitKey, reason: 'reviewed-algebra' };
    }
    return result;
  }

  function classifyRecordBase(record, profileOrId = 'h1') {
    const profile = getProfile(profileOrId);
    if (!middleToc || !profile.id.startsWith('m')) return classifyLegacyRecord(record, profile);
    const sourceFile = normalizePath(record && (record.sourceFile || record._sourceFile));
    if (!sourceFile || !getQuestionNo(record)) return { status: 'invalid', reason: '원본 파일 또는 문항 번호 없음' };
    const resolution = record.rpmParentResolution || resolveRpmParent(record, profile);
    if (resolution.status === 'EXACT' && resolution.parent)
      return { status: 'classified', unitKey: resolution.parent.unitKey, reason: 'rpm-current-parent', rpmParent: resolution.parent };
    if (resolution.reviewedParent)
      return { status: 'classified', unitKey: resolution.reviewedParent.unitKey, reason: 'reviewed-middle-parent', rpmParent: resolution.reviewedParent };
    if (hasIdentityRule(record, profile)) {
      const legacy = classifyLegacyRecord(record, { ...profile, units: profile.legacyUnits });
      const unitKey = currentMiddleUnitKey(profile, legacy.unitKey);
      return unitKey ? { ...legacy, unitKey } : { status: 'review', reason: '통합 단원의 세부 분류 확인 필요' };
    }
    const sourceUnit = String(record.standardUnit || '').replace(/\s+/g, '');
    const exactUnits = profile.units.filter(unit => unit.name.replace(/\s+/g, '') === sourceUnit);
    if (exactUnits.length === 1) return { status: 'classified', unitKey: exactUnits[0].key, reason: 'rpm-current-unit-label' };
    const parentUnits = [...new Set(middleToc.parents(profile.grade)
      .filter(parent => parent.L2.replace(/\s+/g, '') === sourceUnit).map(parent => parent.unitKey))];
    if (parentUnits.length === 1) return { status: 'classified', unitKey: parentUnits[0], reason: 'rpm-current-chapter-label' };
    const direct = currentMiddleUnitKey(profile, String(record.standardUnitKey || '').trim());
    if (direct) return { status: 'classified', unitKey: direct, reason: 'middle-compatible-unit-key' };
    // "수와 식" was one source unit but spans two current L1s. It needs a narrower path.
    if (profile.id === 'm2' && sourceUnit === '수와식') return { status: 'review', reason: '통합 단원의 세부 분류 확인 필요' };
    const legacy = classifyLegacyRecord(record, { ...profile, units: profile.legacyUnits });
    if (legacy.status !== 'classified') return legacy;
    const unitKey = currentMiddleUnitKey(profile, legacy.unitKey);
    return unitKey ? { ...legacy, unitKey } : { status: 'review', reason: '통합 단원의 세부 분류 확인 필요' };
  }

  function classifyLegacyRecord(record, profileOrId = 'h1') {
    const profile = getProfile(profileOrId);
    const sourceFile = normalizePath(record && (record.sourceFile || record._sourceFile));
    const questionNo = getQuestionNo(record);
    if (!sourceFile || !questionNo) return { status: 'invalid', reason: '원본 파일 또는 문항 번호 없음' };

    const identity = `${sourceFile}#${questionNo}`;
    const overrideKey = profile.overrides[identity];
    if (overrideKey) return { status: 'classified', unitKey: overrideKey, reason: 'manual-override' };

    const sourceKey = String(record && record.standardUnitKey || '').trim();
    const sourceUnit = String(record && record.standardUnit || '').trim();
    const unitByKey = Object.fromEntries(profile.units.map(unit => [unit.key, unit]));

    if (isHighSemanticProfile(profile) && IGNORED_IDENTITIES[identity]) {
      return { status: 'ignored', reason: IGNORED_IDENTITIES[identity] };
    }

    if (record.textbookDisplayUnitKey && Object.hasOwn(unitByKey, record.textbookDisplayUnitKey) &&
        archive2Core?.Canonical?.textbookSource?.(sourceFile)?.unitKeys === 'chapter') {
      return { status: 'classified', unitKey: record.textbookDisplayUnitKey, reason: 'textbook-display-unit' };
    }
    if (unitByKey[sourceKey]) return { status: 'classified', unitKey: sourceKey, reason: 'h22-direct' };

    if (profile.id.startsWith('m')) {
      const byName = MIDDLE_UNIT_NAME_MAPS[profile.id] || {};
      const mappedByName = byName[sourceUnit];
      if (mappedByName) return { status: 'classified', unitKey: mappedByName, reason: 'middle-unit-name' };

      const rawText = `${sourceKey} ${sourceUnit}`.replace(/\s+/g, '');
      if (profile.id === 'm2') {
        if (/피타고라스/.test(rawText)) return { status: 'classified', unitKey: 'M22-2-08', reason: 'middle-raw' };
        if (/내심|외심|이등변삼각형|삼각형의분류|삼각형의성립조건|삼각형의합동/.test(rawText)) return { status: 'classified', unitKey: 'M22-2-06', reason: 'middle-raw' };
        if (/연립|미지수가2개/.test(rawText)) return { status: 'classified', unitKey: 'M22-2-04', reason: 'middle-raw' };
        if (/부등식/.test(rawText)) return { status: 'classified', unitKey: 'M22-2-03', reason: 'middle-raw' };
        if (/지수법칙|다항식|동류항|식의대입|바른계산|바르게계산|자릿수|도형의부피|거듭제곱/.test(rawText)) return { status: 'classified', unitKey: 'M22-2-02', reason: 'middle-raw' };
      }
      if (profile.id === 'm3') {
        if (/분모의유리화/.test(rawText)) return { status: 'classified', unitKey: 'M22-3-01', reason: 'middle-raw' };
        if (/곱셈공식|다항식/.test(rawText)) return { status: 'classified', unitKey: 'M22-3-02', reason: 'middle-raw' };
      }
    }

    let mapped = profile.directKeyMap[sourceKey] || profile.rawKeyMap[sourceKey] || '';

    if (profile.id === 'h1') {
      if (sourceKey === 'H15-SA-02' && sourceUnit === '방정식과 부등식') mapped = 'H22-C-06';
      if (sourceKey === 'H15-SA-03' && sourceUnit === '복소수') mapped = 'H22-C-04';
      if (sourceKey === 'H15-SA-04' && sourceUnit === '이차방정식') mapped = 'H22-C-05';
      if (sourceKey === 'H15-SA-06' && sourceUnit.includes('여러 가지')) mapped = 'H22-C-06';
      if (sourceKey === 'H15-SB-02' && sourceUnit === '함수') mapped = 'H22-C2-07';
    }

    if (mapped && unitByKey[mapped]) return { status: 'classified', unitKey: mapped, reason: 'legacy-map' };
    return { status: 'review', reason: sourceKey ? `미지원 단원 키: ${sourceKey}` : '단원 키 없음' };
  }

  function compareText(a, b) {
    const left = String(a || '');
    const right = String(b || '');
    return left < right ? -1 : left > right ? 1 : 0;
  }

  function normalizeExamYear(value) {
    const n = Number(value);
    if (!Number.isInteger(n) || n < 0) return 0;
    return n < 100 ? 2000 + n : n;
  }

  function getYearFromSourceFile(record) {
    const file = normalizePath(record && (record.sourceFile || record._sourceFile));
    const match = file.split('/').pop().match(/^(\d{2,4})_/);
    if (!match) return 9999;
    return normalizeExamYear(match[1]) || 9999;
  }

  function getExamYear(record) {
    // 유형은행·교재 문항은 시험 연도가 없다(색인의 2000 같은 자리 값은 연도가 아니다): 파일 이름이 연도로 시작할 때만 그 연도.
    if (/^(types|textbooks)\//.test(normalizePath(record && (record.sourceFile || record._sourceFile)))) return getYearFromSourceFile(record);
    const explicit = normalizeExamYear(record && (record.examYear ?? record.exam_year ?? record.year));
    return explicit || getYearFromSourceFile(record);
  }

  function getYear(record) {
    return getExamYear(record);
  }

  function getSchool(record) {
    const explicit = String(record && (record.school || record.schoolName || record.school_name) || '').trim();
    if (explicit) return explicit;
    const file = normalizePath(record && (record.sourceFile || record._sourceFile));
    const filename = file.split('/').pop().replace(/\.js$/i, '');
    const parts = filename.split('_');
    return String(parts[1] || '').trim();
  }

  function normalizeSchoolKey(value) {
    return String(value || '')
      .normalize('NFKC')
      .trim()
      .replace(/\s+/g, '')
      .toLocaleLowerCase();
  }

  function getSchoolKey(record) {
    const explicit = String(record && (record.schoolKey || record.school_key) || '').trim();
    return explicit || normalizeSchoolKey(getSchool(record));
  }

  function getSchoolLabel(record) {
    return getSchool(record) || '학교 미상';
  }

  function getSemester(record) {
    const explicit = String(record && (record.semester || record.semesterNo || record.semester_no) || '').trim();
    if (explicit === '1' || explicit === '2') return explicit;
    const period = getPeriod(record && record.sourceFile);
    return period.startsWith('1') || period.startsWith('2') ? period.slice(0, 1) : '';
  }

  function getExamType(record) {
    const explicit = String(record && (record.examType || record.exam_type) || '').trim().toLowerCase();
    if (explicit === 'mid' || explicit === '중간') return 'mid';
    if (explicit === 'final' || explicit === '기말') return 'final';
    const period = getPeriod(record && record.sourceFile);
    return period.endsWith('mid') || period.endsWith('final') ? period.slice(1) : '';
  }

  function getSourceExamKey(record) {
    return normalizePath(record && (record.sourceExamKey || record.source_exam_key || record.sourceFile || record._sourceFile));
  }

  function compareRecords(a, b) {
    const yearDiff = compareNewestYear(a, b);
    if (yearDiff) return yearDiff;
    const periodOrder = { '1mid': 1, '1final': 2, '2mid': 3, '2final': 4 };
    const periodDiff = (periodOrder[getPeriod(a.sourceFile)] || 99) - (periodOrder[getPeriod(b.sourceFile)] || 99);
    if (periodDiff) return periodDiff;
    const fileDiff = compareText(normalizePath(a.sourceFile), normalizePath(b.sourceFile));
    return fileDiff || getQuestionNo(a) - getQuestionNo(b);
  }
  // Recency order shared with 문제지 만들기 (Archive2Core.RECENCY_POLICY): the newest school year
  // first (2026, 2025, ...), unknown years last.
  function recencyRankOf(record) {
    const year = getYear(record);
    return isValidExamYear(year) ? archive2Core.recencyRank(year) : archive2Core.recencyRank(0);
  }
  function compareNewestYear(a, b) {
    return recencyRankOf(a) - recencyRankOf(b);
  }

  function getCollectionUnitKey(record) {
    const key = String(record && (record.mappedUnitKey || record.collectionUnitKey || record.unitKey) || '').trim();
    return LEGACY_HIGH_UNIT_ALIASES[key] || key;
  }

  function normalizeCollectionScopeMode(value) {
    const mode = String(value || '').trim();
    if (mode === 'unit') return 'current';
    return ['current', 'range', 'cumulative', 'course'].includes(mode) ? mode : 'current';
  }

  function getCollectionScopeUnits(profileOrId, options = {}) {
    const profile = getProfile(profileOrId || options.profile || options.profileId || 'h1');
    const currentKey = resolveUnitKeyAlias(profile, options.unitKey || options.selectedUnitKey || '');
    const current = profile.units.find(unit => unit.key === currentKey);
    const scopeMode = normalizeCollectionScopeMode(options.scopeMode || options.collectionScope);
    const course = String(options.course || options.courseKey || current?.course || '').trim();
    const courseUnits = profile.units.filter(unit => !course || unit.course === course);
    if (scopeMode === 'course') return courseUnits;
    if (!current) return [];
    if (scopeMode === 'cumulative') {
      return courseUnits.filter(unit => unit.order <= current.order);
    }
    if (scopeMode === 'range') {
      const startKey = resolveUnitKeyAlias(profile, options.startUnitKey || options.rangeStartUnitKey || current.key);
      const endKey = resolveUnitKeyAlias(profile, options.endUnitKey || options.rangeEndUnitKey || current.key);
      const start = courseUnits.find(unit => unit.key === startKey) || current;
      const end = courseUnits.find(unit => unit.key === endKey) || current;
      const low = Math.min(start.order, end.order);
      const high = Math.max(start.order, end.order);
      return courseUnits.filter(unit => unit.order >= low && unit.order <= high);
    }
    return [current];
  }

  function getCollectionScopeRecords(records, profileOrId, options = {}) {
    const profile = getProfile(profileOrId || options.profile || options.profileId || 'h1');
    const unitKeys = new Set(getCollectionScopeUnits(profile, options).map(unit => unit.key));
    if (!unitKeys.size) return [];
    return (Array.isArray(records) ? records : []).filter(record => unitKeys.has(getCollectionUnitKey(record)));
  }

  // The archive contains a few legacy values such as "[중]" and values from
  // other level systems ("중1", "고2").  Unit-past-exams deliberately exposes
  // only the three shared difficulty buckets plus an explicit fallback.
  function normalizeDifficulty(value) {
    const normalized = String(value ?? '')
      .trim()
      .replace(/^\[|\]$/g, '')
      .trim();
    // Canonical Archive2 stores the five-level numeric bucket. This three-level
    // Unit Past projection follows the canonical legacy comparison matrix only
    // for filtering/display; source metadata stays numeric and unchanged.
    if (/^[1-5]$/.test(normalized))
      return ({ 1: '하', 2: '중', 3: '중', 4: '상', 5: '상' })[normalized];
    return ['하', '중', '상'].includes(normalized) ? normalized : '미분류';
  }

  function getDifficultyBucket(record) {
    const value = record && (record.difficultyBucket || record.normalizedLevel || record.level);
    return normalizeDifficulty(value);
  }

  // ---- 난이도 단계 (S13) ----------------------------------------------------------------------
  // Numeric difficulty step 1..5 comes ONLY from a numeric difficultyBucket / difficultyStep. The legacy
  // three-level label (하/중/상) is kept apart as display-only information and is never converted into,
  // inferred as, or stored as a numeric step. Records without a numeric step are '단계 미지정'; they are
  // never excluded.
  const DIFFICULTY_STEPS = Object.freeze([1, 2, 3, 4, 5]);
  const STEP_NONE = 'none';
  const STEP_TOKENS = Object.freeze(['1', '2', '3', '4', '5', STEP_NONE]);
  const LEGACY_LABELS = Object.freeze(['하', '중', '상']);
  const LEGACY_NONE = '없음';
  const LEGACY_RANK = Object.freeze({ '하': 0, '중': 1, '상': 2, [LEGACY_NONE]: 3 });
  const STEP_LABEL_NONE = '단계 미지정';

  function parseNumericStep(value) {
    if (typeof value === 'number') return Number.isInteger(value) && value >= 1 && value <= 5 ? value : null;
    const text = String(value ?? '').trim();
    return /^[1-5]$/.test(text) ? Number(text) : null;
  }

  function getDifficultyStep(record) {
    if (!record) return null;
    const direct = parseNumericStep(record.difficultyStep);
    if (direct) return direct;
    return parseNumericStep(record.difficultyBucket);
  }

  function getLegacyDifficultyLabel(record) {
    if (!record) return LEGACY_NONE;
    const explicit = String(record.legacyDifficultyLabel ?? '').trim();
    if (LEGACY_LABELS.includes(explicit)) return explicit;
    for (const value of [record.difficultyBucket, record.level]) {
      const text = String(value ?? '').trim().replace(/^\[|\]$/g, '').trim();
      if (LEGACY_LABELS.includes(text)) return text;
    }
    return LEGACY_NONE;
  }

  function getStepToken(record) {
    const step = getDifficultyStep(record);
    return step ? String(step) : STEP_NONE;
  }

  function stepTokenLabel(token) {
    return token === STEP_NONE ? STEP_LABEL_NONE : `${token}단계`;
  }

  function normalizeStepSelection(input) {
    const list = Array.isArray(input) ? input : typeof input === 'string' ? input.split(',') : input instanceof Set ? [...input] : [];
    const tokens = new Set(list.map(value => String(value ?? '').trim()).filter(value => STEP_TOKENS.includes(value)));
    // Empty or complete selection == every step (the default; titles and snapshot keys stay unchanged).
    if (!tokens.size || tokens.size === STEP_TOKENS.length) return [];
    return STEP_TOKENS.filter(token => tokens.has(token));
  }

  function stepSelectionLabel(selection) {
    const tokens = normalizeStepSelection(selection);
    if (!tokens.length) return '';
    const numeric = tokens.filter(token => token !== STEP_NONE);
    const parts = [];
    if (numeric.length) parts.push(`${numeric.join('·')}단계`);
    if (tokens.includes(STEP_NONE)) parts.push(STEP_LABEL_NONE);
    return parts.join(' · ');
  }

  // Sort keys are computed once per record: step 1..5 then 단계 미지정; inside 단계 미지정 the legacy
  // label 하 -> 중 -> 상 -> 없음; then the recency order (newest year first, unknown last), exam period,
  // source file and question number. This order applies INSIDE one paper; papers themselves are cut in
  // compareRecords order (newest year first) so paper 1 holds the newest exams (buildStepPapers).
  const stepSortKeys = new WeakMap();
  function getStepSortKey(record) {
    let key = record && typeof record === 'object' ? stepSortKeys.get(record) : null;
    if (key) return key;
    const step = getDifficultyStep(record);
    key = {
      step: step || 6,
      legacy: step ? 0 : LEGACY_RANK[getLegacyDifficultyLabel(record)],
      recency: recencyRankOf(record),
      period: ({ '1mid': 1, '1final': 2, '2mid': 3, '2final': 4 })[getPeriod(record.sourceFile)] || 99,
      file: normalizePath(record.sourceFile),
      no: getQuestionNo(record)
    };
    if (record && typeof record === 'object') stepSortKeys.set(record, key);
    return key;
  }

  function compareStepRecords(a, b) {
    const ka = getStepSortKey(a);
    const kb = getStepSortKey(b);
    return ka.step - kb.step || ka.legacy - kb.legacy || ka.recency - kb.recency || ka.period - kb.period ||
      compareText(ka.file, kb.file) || ka.no - kb.no;
  }

  function summarizeSteps(records) {
    const steps = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, [STEP_NONE]: 0 };
    const legacy = { '하': 0, '중': 0, '상': 0, [LEGACY_NONE]: 0 };
    for (const record of Array.isArray(records) ? records : []) {
      const token = getStepToken(record);
      steps[token] += 1;
      if (token === STEP_NONE) legacy[getLegacyDifficultyLabel(record)] += 1;
    }
    return { steps, legacy, total: Object.values(steps).reduce((sum, value) => sum + value, 0) };
  }

  // Section headings for a step-ordered paper: one heading at the first question of every step; inside
  // 단계 미지정 an extra sub-heading '기존 분류: 하/중/상/없음' at each legacy-label change. `at` is the
  // 0-based question index, `uid` guards against a reordered paper (renderers ignore a stale heading).
  function buildStepSections(records) {
    const list = Array.isArray(records) ? records : [];
    const sections = [];
    let previousToken = null;
    let previousLegacy = null;
    list.forEach((record, index) => {
      const token = getStepToken(record);
      const uid = getQuestionUid(record);
      if (token !== previousToken) {
        sections.push({ at: index, uid, title: stepTokenLabel(token), level: 1 });
        previousToken = token;
        previousLegacy = null;
      }
      if (token === STEP_NONE) {
        const legacy = getLegacyDifficultyLabel(record);
        if (legacy !== previousLegacy) {
          sections.push({ at: index, uid, title: `기존 분류: ${legacy}`, level: 2 });
          previousLegacy = legacy;
        }
      }
    });
    return sections;
  }

  function getQuestionUid(record) {
    return String(record && (record.questionUid || record.question_uid) || '').trim();
  }

  function getSubUnitParentKey(record) {
    return String(record && (record.subUnitParentKey || record.sub_unit_parent_key || record.standardUnitKey || record.standard_unit_key) || '').trim();
  }

  // 기출·유사 중 실제 선택 가능한 UID의 표시 경로. 원시험의 교육과정과 메타는 그대로 둔다.
  // 같은 단원으로 접히는 이전 교육과정 문항에도 삼각함수 > 로그 > 지수 순으로 적용한다.
  const algebraSelections = new Map();
  for (const uid of [
    'qid_v1_a75729722eb69405be614760b78dc3e23c9280f0cf75f741a580a07c980f5c06',
    'qid_v1_d37ea6c29e412522c4c54ef968935917d1c7c968754dff49c41135b1a9b328d8',
    'qid_v1_45d2666b9b320ac6971dd3bbce66f2b1ffeaa05627295ddd8de67171681c4aa3',
    'qid_v1_72e68adb1890104eda9dbb74e61dcc21bf76c110a81ca177af6e3140c566a44e',
    'qid_v1_52c525887de843ff434415fa75282ece09201fe5f8440791da757fb1547c6723',
    'qid_v1_140730f2fe171c03b2e464986eb25178b226435c0ffeb52e16fdd9b0ba870393',
    'qid_v1_eb6a7680665479af7eee1474a72047c7b267e14420cb682e110925af04363f68',
    'qid_v1_7fd7537d21156e1ea6f1dfe3c57841ab6fbc353dd6b74ed376923d24026ea7ac',
    'qid_v1_54639b882485766c014d96498eecf528a8b6b0b63579b741829ed92ba2caf1de',
    'qid_v1_06ad679322062e75d5fafb0712ec83bb422face1180d814e82899bd12945351c',
    'qid_v1_88246ef1385ea221a96f6a3b066840b946d45eab30c7eaf3d1ee15f6e9844394',
    'qid_v1_f9f51cee9b9a1c8152c4869721d731fb342278fe67be24b5255d61e126a5334f',
    'qid_v1_5da35eb5792add5c1a40d9f694712263bb6b20efa0c03257b1e45bc2e1e6406a',
    'qid_v1_e4b04f33adbdd64b25f889adad9f241dc3beb11fbf8788cedd5a13687eee0e08',
    'qid_v1_a8a427125249ae8d5e0e18c81a21b8faf8f759715a0ed7bfd47730e47afe534f',
    'qid_v1_c00ef17631acb104a3f44cb1851557c6120e55478734720823de95e1ebd883f0',
    'qid_v1_09a72b80e658af9d48629b61f9073912993dfdab4d569bf74cee689e4fd338ee',
    'qid_v1_ecab5e7c996ea942cdeb053b9da107d6b61b7aeed4a6125df5b981fc6354d161',
    'qid_v1_cceca13e0825347b96863e8710dfdd94130c53623eeb504ecdaed4996e1ff40e',
    'qid_v1_3ce7468b8373a96b033128eb197df90416d07a5dbdca15c388a3a29af3e9bf05',
    'qid_v1_8debb7e57044a4a84f2775095b3c9580de26ac42b0191d74dcc55a62cd4fdae8',
    'qid_v1_30fd0d6a88688f69a1536674e9b0bec5ba7f2392bfc0a83fdce6fafc57ea06bd',
    'qid_v1_9ee493af0e2eb99d98db014a5bee40689d00434183cc75d2a7c1020e331fac6a',
    'qid_v1_4cdbce6e5b861879a0af50dfd01e0f17b7feec2cb0ca109fc6edee8655aec783',
    'qid_v1_6c3b71cf9f1ea2a96c714622c536236aaf4e97bb000a57c0aa3d2cd4068853a2',
    'qid_v1_17c311f60e485e45dcc64dfd23b963beaec1ce1b84af03428e3915767ffcbcd6',
    'qid_v1_6340fec532344812ab1f42d616438ab4d59112fdee55101f8fb6e158ec99b923',
    'qid_v1_8f64744d2b9bfcf9dc22b374b0998dc18fe53a0de346106848aba7a069b26374',
    'qid_v1_c6e3a75ac0142cb8aa6bd7be80b435dc4e2c29a9b43a645bdcaceaed14a748dc',
    'qid_v1_e724eae29bf8a612ef280ed8c24ba7e52e8b14c31bbe36f0b699482b2cf4fd81',
    'qid_v1_2a36bdf6e00bf660b21ea29bbb786a8981f07b78937dffbf5713d0829ecaac7c',
    'qid_v1_060633f691570b7b187b10b06bacaaa881849dae0c35ee02f76eff27470ff008',
    'qid_v1_2eeee737185fa584086321bceb165e73c87ca018459bf9cacefd9b4fe1ebaecc',
    'qid_v1_e0543a83b8d6eede760d3fa3eff57a4f79e46dd5125989b82abfa35fccf995b8',
    'qid_v1_ef04aaf47bfb0a4c245ed19458e3e322712e5489ca27c3196353ea436524060e',
    'qid_v1_4ec36abbebbdcfda6322d7fc1a947cf4cbf2beab283b3b01a77c8e899f4b88e9',
    'qid_v1_5bf3db1d93b831d7924dee7dffe0bb143653bbbead22fa1a51ed7e910bf2cf33',
    'qid_v1_c8a258289153832598e2f1f6ab45728f1b68e36b064a6aa785c873037bbfe99b',
    'qid_v1_f170f03895e0eefe5182af0d3eeb4eb49f7f612e83fd21332e4799dc8c3e6afa',
    'qid_v1_6c215b64f2c4f019691284c5da71ccdaa5f54eca1604ccd941b5f0b525e8d120',
    'qid_v1_a9b861a2f43fdc61b52cb1e838dc1170a0472ba4239b15577c4afb6f6b692502',
    'qid_v1_c9f8613b391dd7e6dac225d4d1ba445335e0c9d967a19b81492dd591b79e5411',
    'qid_v1_5e3fb16187e12f14191cd8ec74b276ef38b742e29d479e9e8bbb2e3d61a66599',
    'qid_v1_6058239ed940d8fb0b5d8dcf0e39f2779c04c57422b69a0bce706292afa608cd',
    'qid_v1_c57cc1832fc58f32e9bc8ab14d9db10ae9e1a3f5df312bf54bafb12e795c0970',
    'qid_v1_ef8e292c3527d0cf2ce26109d244a6cff120c92413c01a4f7fa92f8a34a5820e',
    'qid_v1_a18968cffe2044100b94c5ea7114ff2dbc9bfd153e9f8d4ba4c1ba03d253d821',
    'qid_v1_b567c919568594d155f5c999175faa5a8ed0cbf7aea1e9b2bb9d53ee0f8da9a2',
    'qid_v1_07519eeacb5ad93b36c77fd9fff6335261c19652e2aad7000ccbcc8ebf63b8bc',
    'qid_v1_c484f8591c31ac1ab6b6f2f5b5024b283443ef0095e2376c88483c3eef3f92cd',
    'qid_v1_fa78b85d2ebade80dd0bcd744e40f024bfefb9d3a48950d31135dcf78bd5b457',
    'qid_v1_5db96ddc6dc16c68ee27e6fce63207558a49c0800e45e96762c48ebe39ad82aa',
    'qid_v1_30ebf237763e9c7ba4ec7dd98b69f80d1abf8c982a4fbef9c02281fa4643a494',
    'qid_v1_c7010d15bfa1d8657b3020e05263774f5ccdc3cf1ee8fc3c0ebcc859fe4f5031',
    'qid_v1_e43f4d6328f0b106dc1cb2a4431e2000e25916f366330c0855f9a04ff6e1abf5',
    'qid_v1_aef17bbda9b993683af3c277b5cccd20b5083c4c19a497e91d35ea5bdef721d1',
    'qid_v1_495569c07434f5d45091905d5f4b562768bce23870ee075ce42886568b56fa78',
    'qid_v1_70a5738bb6b0917d64de80a8e20deb2ead27439462c3e17d09c5b9fb3422a8db',
    'qid_v1_3116cfd3321b09bc6b2af3869e9ffa0c429ec5c6bf2a3ab6a1ddbdac461081db',
    'qid_v1_2b435d4ae66e59c2d0840ea3b51f17caf339cf6e0fa82466e07d55bceef9e74f',
    'qid_v1_aef776538ac2dc0cb208577974fdf8f8064e5d9c94320cde167474b9d0e4322c',
    'qid_v1_af7f737b692edc6567c3ca86dd11f4f96c78021de8d014620eef6739b3981aef',
    'qid_v1_be64de035faa32c4c83b31d7da45673ea45d78e228dba4a2882fa330666035f0',
    'qid_v1_061bf983ea0bbd90f54f99a95303488e7da97b9b0d7427eb624a6a925de1fac6',
    'qid_v1_1dd03192ea7f4ea8699d67d023fffe7733505632fd6a110dc9ca67572995b328',
    'qid_v1_4be9f83372eaec58a1d683d1cede997a166dafb231669f0dc63edc0e7a669ae1',
    'qid_v1_a42dde48b2c0027f1a6ad73334bb2fb6631f79e8cf623b21eeaf201d477b5f02',
    'qid_v1_811e6d7a7cca1f4de4f37479e73c12db2beea96f13000ed4b8b9c73f6a8fc9ce',
    'qid_v1_f0b408b55dca58fb8130966f86a87bd5a2a2457f5a9ec2e441e1b8533134977c',
    'qid_v1_b2b97b666a03897e0ee17181ad4b0fd1ccc329c9e1595e22755253f392902864',
    'qid_v1_6f4431f20abd86caa322d220dff7cd0ed93eb9bb6d9be9a608177c9b67315ab6',
    'qid_v1_729d902b8ab9ddc188eb78645685bba9c56eccdec4bbc015d93db4b1e1165f80',
    'qid_v1_b74f6953e49bee1cce4622b9bd382b1d140337444e987efe372de6dea2ac08d2',
    'qid_v1_0e7c307abb73b071c3ae8906415ebb08278235f6744c507dea0a7f1aa1eed701',
    'qid_v1_79e59a1313407f6f8fb0e814d81a82c013df05e982eb85134838a1d04bfc5f32',
    'qid_v1_eedc9f7cddb95ad32a661a06021408950e725d412814c837bc8a30834c0dff6d',
    'qid_v1_33f944b592ca75372d76c1cc02feb79ae6eb24191be356592f17052f33e41cdd',
    'qid_v1_4529ed1c969a86ae857c2f5dc63f1c8282837ec05d83dde4c13e6904108f9185',
    'qid_v1_b2f3b44d4f90ca0ef56fbec617ad75ea0355c158b02b39afce4b80e07c742981',
    'qid_v1_13c0124f08f9f843d59c1035ab817d43529c5473840390383d141a02452407cd',
    'qid_v1_2736db8925e9fa92c55a6674b3c5a4ed4aaa171cc4247407d9115825b09598ff',
    'qid_v1_fbf0dc09fbbeaeac723dde8d9a121cf78f6d0fc3e0dbf9e02843a70b58e83e9b',
    'qid_v1_c01e18e261366de245b91fbbe65d5d29dad154757ae549737d272df73d0fad8d',
    'qid_v1_02585a16f84aac0b7a7482d1816da1c7cb3251edf504beb38733c283a55fde39',
    'qid_v1_3ae86d8ac5dc8c647ffc46bb72677170bb876489b23d5a0297fc2a94f5b1c152',
    'qid_v1_640c293554f9ff0d4112f4eee4ac6b4aec0702c311a2d38255104714d8642799',
    'qid_v1_cd7da52dd201613b9beaafbbe4a2cbe6d097bed7371ac825dd7a16eac76dae77',
    'qid_v1_b79ce282950ae507bb224860371b53f046c1803d499c4eb92161ca463412a9f9',
    'qid_v1_1fb19feb397fa27037d9c52562335d21001333126ecf6534b655a25e5911868a',
    'qid_v1_b94c1ee88e580b37ca4d92313194d40f1ba843b3242efb7705a60bc633225d47',
    'qid_v1_dc1ef623db397a2367a9b4541d3c890393968491e13d901a16a643c536db1272',
    'qid_v1_2d9d8a3d30771f4f7e335a4c9739090ed9ff0b20a45079c0f75eaa4ec749e604',
    'qid_v1_2e7d17a20ea354762a88076650adcb14bef52a78b06089e075d4c5130807683a',
    'qid_v1_332f09a8bcfd98a1dc5d6897a02725dc7a4cfac2b3f46a40ab429d39af24f43f',
    'qid_v1_a53d1f2ef94b107489a6ddf6dcf153f38d7419fbf388c52dc55f92192cb7cbee',
    'qid_v1_372fb67070413dab7912c6520ce455d2272236e0b9bc233731ef86c863c19c8b',
    'qid_v1_b4eaf0ce9ed93ca8d3e16d832a33077fc0f902b6c72f23ee1897ec81d01110d9',
    'qid_v1_011522b11a667dc15654d6137bf041a9279e6d4413b114476f4e7547ca1cf507',
    'qid_v1_4df96a9616a4894eb14ede0da9784f762abafbcff4534ee59f1580446a646ccb',
    'qid_v1_a2eef8cf916a5a7d7aa937e321de2b492e9d1029d247795c85461d0ab5eee9e3',
    'qid_v1_be331935c645d4b7e41032fb1ae3cf554a9d3c0be38a708c90132592443d6498',
    'qid_v1_5940c296e9598f8195d4364a72de5475c31935acd5ba9c96331fc803fe08e383',
    'qid_v1_8df0f186cd39c453e9a4a6286857a57cb38d44b53670e1309ae3dddd098b3a1f',
    'qid_v1_22957f07b98efb40638fc82a252356c55c563581a96c57ec079a5286844ebbcb',
    'qid_v1_8c13fb3cd2a8f222cb58574ab7dd2ea84b5e2e3f2fd7e81b3e665c1c0af1205d',
    'qid_v1_d04692a7964aa9aa54fa85a15fa2e9e5854972e5d596e50242163f8c68946df1',
    'qid_v1_23c52ebd6e41e26a8ec1e826cbc8d5fd9dc76f0102865a99925ce29c43f5cbf9',
    'qid_v1_f4188c932e18e7432f1025d7aab015c592e1bf2837aa8217f46cdbde33fc1562',
    'qid_v1_fb69d8cd5383082ade25692ee604b528962cb7debea86b7229022976d7781076',
    'qid_v1_f10a7714da84ca1519b2d3ab5008257ed352732a09d7c2c3cf96584165d4874a',
    'qid_v1_fc5d8a8382787d07d108f44542bb82a3002e4bad596ea83be7b5ec7ad2176fce',
    'qid_v1_7a4549b7d3ef6be4469081e4eee5a1a0ed0821c9b2144b5355351b89fbaf4fae',
    'qid_v1_4bb3452f5545cf15698c47f0e363c0871983f994c08b97a3a2986ca4ac86a349',
    'qid_v1_d6178a39bc245d584008b9a0fb017666e98c5188293b04ce327f8409c675e6be',
    'qid_v1_2c1e086f0749882fd0314768f81cf09da4e6f93e022584355d5f56c0490aa6f8',
    'qid_v1_f474e8093d38c682bbb75da73f4abaf2235ddb9a12481f5cada5ea17cf3d3046',
    'qid_v1_5ca87fd27245f6119f83137c865a18dcd059b5bbf98ca09b740441c472e613a9',
    'qid_v1_e1814f5ebb373e3f75c4a652d8b0c9aa18ec9ae3ee09d1f855db61fb102a2122',
    'qid_v1_41948e996f2890ea551bc8fcf45835631b827031b0b86361a226ef32b9876ed0',
    'qid_v1_a900cda2e39357e7afb768f8abbe6a9cadb11ed93d6c9869f25c852055ef19a8',
    'qid_v1_bd43125546edeb54024f0edf3f5c307749292a067c05157e8e7da02103a78651',
    'qid_v1_5f517f038cd441b36fefa5168c68c9a5a12631f61f4dbe46b1aaf2637669ce3a',
    'qid_v1_4390ce6a7d1ab19517068c187ce80a7bec44b8cc9bfa6a64874c4c715da1e3cb',
    'qid_v1_1da6b25547036e47db276ddcfdefca3aed48d271a821bb91cb4208fdead5dd1f',
    'qid_v1_7b4bd4120d240869416f92b343f86c44e90fd42894f59446b649733168ab58f1',
    'qid_v1_005dd2dca407fcd254d815b6b57943de689b3b98c89408ede8138703613b16aa',
    'qid_v1_3e37c70bb3347765d2c88ff899adafba75b8382ba640961e267df2f917046114',
    'qid_v1_ecff847aa65f3cfc9dda242365b454419ac870083d08ef789287b7712a4b99ff',
    'qid_v1_1c12ca84e11b7a44c4b26bbc07947be5865109c2912cfe4198cac764895fc912',
    'qid_v1_2a6073e1e0310ee59161a0ae9d42fc4a430a099eec36ad043f6f717ffe935791',
    'qid_v1_1c8c884aa2ab519c54996a95a8bb7a1438a3bd97e423ca6d90df00aa488b5b20',
    'qid_v1_e9f1589399de2c6af814c78f31eae74c694075380b7e61b1d69a308c72ab7218',
    'qid_v1_2a01c8d966e5c4aa931fe3d9dae0f75bde056fd96280cd631c855629ef406ba6',
    'qid_v1_a78a8877eb44534d06fdbe18f612a34f78adda338454345eb97fac7f850b5b42',
    'qid_v1_250f126cec1e0920dd3efe876786c7b13b2d0d244ef34e7544366cdcf5fd71d7',
    'qid_v1_a045518a911efca32442a9c0c5db77620d5cc4d2ce3459c26b658135676e52b0',
    'qid_v1_24450a032cea82161a1a1cc541db42edff8453c42cac6d14d5a5289a74dcf26b',
    'qid_v1_5f4a1146b815bdb17fdb165fa1db3f86d9ef8e070e779b81f2a58aac9cd0d1a0',
    'qid_v1_e3ffbcbb31ca00de2db26e3ffcb2960b5222dcf6195438434e42e8ce038caf2d',
    'qid_v1_5e922293df63f70a10a25222ab60f6bc03866eb94afe4eb4864b171c3e45d4ba',
    'qid_v1_4071141e66e3d7234b25463808f9cf52b41b71abe6455546a1ada274fca857c3',
    'qid_v1_c46b52c31ea8d0ea7b0ae51e64e063dff4d56f00bf861670beae98de037eaa17',
    'qid_v1_5a433196628eb114ce8d04dc91c61d3623356820e98866ed69033c0a38269710',
    'qid_v1_d15fc6258b399bda985125b4cce55e542bda6f7631f3fd4d943739ed1fa64cbb',
    'qid_v1_3622be343a331f2cd67fc24907d7e155d81d16ecb494eac5314067107b0b7d8a',
    'qid_v1_3aafeee23110d389138575f6fa7f1f3a288f92a1199c5b721780a183245b6e3d',
    'qid_v1_b900aeac6266c49d288ba65415180b3f7cc9cbe1fafe294e428d56a28215270d',
    'qid_v1_0a02acd111f850f3d6b46b87eb05b41618004e90ac4bb875afed72f4cb5bf9d2',
    'qid_v1_9dad91f9c3803ffd1c813794625d2f4fb9ecc082bd26c29c26c29889f7d4f9dd',
    'qid_v1_79ba04624ef3603449baa84296f22ff62255cbf8cfb5300a8c429c6d96960f5f',
    'qid_v1_a2f27b376568ee50ffdd82436f0bb276d7e0932342a93304c53bf858a9fd59ed',
    'qid_v1_4ff593e48495672701f7a5705311cdd9509bae8ac472d1e7735b378467a81ee8',
    'qid_v1_88592de44323f5d450feb5d6a1ec2206ef9e9773abf4a970c3b1e705184b97ac',
    'qid_v1_f361b8d6d19ed6067eff1d8aa58e6c3bf7acd76145cc71909b5b8776015496db',
    'qid_v1_35928bc7741120a217fec487bc5e24f962951475e4a0797986a0ce584c6df53a',
    'qid_v1_bb36d5486479b78dd2569386bb4c70bdfda6e2fd12ba93a5cfccc9aef1051713',
    'qid_v1_685ec08ea77892e3fa74318aac01db39dfb1d5d2d6ba8b91a4c549fd4ed46657',
    'qid_v1_cbe8aba9b4a5040455a0843435cd26937c7ce12c636dcf1e836666832295b891',
    'qid_v1_c62fae2cb2642bf42e4e3c24f2b04e68330cf728cd2538f2323575f9fbf4c6f9',
    'qid_v1_f7fe3c61f7d0924fcb8185f1f10ce00dc94524451c82a5c62fef0de5a8206f2e',
    'qid_v1_084c6f4bae13f5d7f7d516a2de5481fd15925b424c1c56206d3f6a3ec675e2ef',
    'qid_v1_6eb2331abacd8564431d0acf9a5d9e2b0c071c94f6e6f04a3f0c6013977abcf5',
    'qid_v1_3d2c6dfee0d1807305f316d51484c764592bac0e330ada93c14e90cb8fd7a0bc',
    'qid_v1_734d9fb80abe992e93dcba2199d9576241ddf031a5ff81472d853fc78e3b48af',
    'qid_v1_5e6de4b74d8cd4fcc673fbdc83051c8f76f3752ddae9aa19d572f583f4300cf3',
    'qid_v1_11be8e71788bd2388193b6e7a57b5e063d1d512058b701d3854217df8efc6b91',
    'qid_v1_5087752352d0eef440423fbdeaef99551c9c053ef58d4118ed01a730349aa33b',
    'qid_v1_1ad13ad14fd68d960ff76864f31e63e74e614b6c4cf19e410999e4b82d139dd3',
    'qid_v1_5f50c60c911892d83b99b4a604c958479c5d8fd52d7b1c78c42b7f94d7de8326',
    'qid_v1_a959783587f970747bb23337c9a692f2e4a94a6e5fd48f5f119288b5e086e604',
    'qid_v1_eaea46fc6efdad18bb1a2cb4f1821cf25f8bc2e85ecd2b11e39c420f2d4ea63b',
    'qid_v1_3a532e209fccb7516e6753269749c1349b4a64192261b9ffac48dc96313efe07',
    'qid_v1_cf2c015f94e3ae9979f732d7b5e36675e2f4d58164d42a975fc95be6b6d8e7ba',
    'qid_v1_f0107a924aa327221bf2ae5dca3d9577dbe55ca06771e8390832ec9123ba2753',
    'qid_v1_fe267775209ae7642d58639faa020d8570254e1ff57a9279a5f85ad11744c766',
    'qid_v1_d4cf01cd8f188af85c878ada3074a46049447a8e1842342dd14e50f81265b105',
    'qid_v1_e340409a6433e0e0cab778ce02c0427b046ee23775bec6e3755279e6a26b3446',
    'qid_v1_9adb2faf0dbb54fb074b77450e8d100e338edb4af8b6019ab0b5fe2f75f6b412',
    'qid_v1_58ffe79e3a9047d5ac619ba1d57cef463af399cb26053c17f91a354537995ff7',
    'qid_v1_725300691009473db8207a4216ea5ae86d73cf9daa2fd54bf67a269c3a31b858',
    'qid_v1_8e009283f2f526878542aa03345ca54e338f7ab99778bbb8b06b27a250933ecf',
    'qid_v1_b73d9cbcf918bf3675c72d9b2e5834f24f38f06d31a352cc78bea424a362e893',
    'qid_v1_6e127966afe84472f47507cb128fe0f555d2009ba5a24a685461d90251784595',
    'qid_v1_f4d35fd65c866787c5624b536e75099902f3b5416e0fb88bd939cf6f27696d0d',
    'qid_v1_8d36fba0c2dca70a037cfb6fb996dd6c57dcffc5396eba150db6a04b8cc75ac3',
    'qid_v1_eb02db46f7c64f02d9b59cf4bce140c1bce2448e93331c2dd0fe6a1001430250',
    'qid_v1_6e3162bc8fb6895539407c5a24262bd8db765f214e91e95c9e9312f73f37096f',
    'qid_v1_8b3efba6f13e25a20f5cf8aeaafcdd0688ffc8a3db9748d103c02e4f12a9ff42',
    'qid_v1_99fb307e070ab05a2870f5519860165886574bbbdc24a0141c12b8e639bd95ef',
    'qid_v1_31abc5868f205f8af68af1437880ea58c4d68eeb1ac62adb011cd6985349ab77',
    'qid_v1_19b5dce42f92f5a2367c33e2d6a4e4b780e5703d6d041bb3d08777226dfed037',
    'qid_v1_24f3f7509e84246967d1429c96196ee30d35ee77b766a8f22da905a4be50e645',
    'qid_v1_8978458c4319b3674b891e18517db2e63375017ff09a06d08659736e6ca75373',
    'qid_v1_e4bfd23ba51485b97b622a475295a643dcf2c0f9ed8c905ce8dac7ba6c9a2f0d',
    'qid_v1_402c4116681cbd30cbb921456468de1c2be168348d215142d496603510389587',
    'qid_v1_e92fb0888302e56ec1e55b889327d5d1dc7aaa6161731083e19e0aefbd43af59',
    'qid_v1_dfed6a3d81788fd65f2ac75cc6858cd9cf2e3e63f5728bd64431d570c4000461',
    'qid_v1_f4b563a06c7daea2bbd961fde30d1af4f3291e90a496707c4fefc587990db96f',
    'qid_v1_117a3df7ca897689bb0f72651e0143ec9493796fc6aae00a45c075a27c9834ba',
    'qid_v1_6642b48d8452b2600cca5973b9048546e4d4a398d692b134738567326eb6d85c',
    'qid_v1_9459a97c2cb61bad57a395956e89ddcd43e8e5046b4f27f3df799a4150b18b7f',
    'qid_v1_c8426bded347b4b3fb4cb795100386d3bc7fe2a9c7e07ebf812bb87ad717d319',
    'qid_v1_1d09ab655dfaceb1c58fa31eba1b26c67270d8444168aaeb8aee73465f81dcb2',
    'qid_v1_4b071556556e3d112e796c5e6901efb38fcf701d1b03b450538168bbd73c0a41',
    'qid_v1_8065655eef8d67a77416687eaf266d2b47547b821d1e1a3231f026839745f59d',
    'qid_v1_13722db864f1c28672ea61937bdec74cb0cc6e9cbb66503c265d5fa4a1703a3f',
    'qid_v1_fae211299c83743b8fb76382b2620bd8f596223ce9ddfae775ed55f317fa14b2',
    'qid_v1_43e31ec6010ee42b3b4cac320fc9f5932ba4472e55b48fe715881d035c9e4a84',
    'qid_v1_e8e52405dd5bada99bff96ef13deac8c2c0ee714179966d2406b9f43a17bb556',
    'qid_v1_d954d4c7382b433b1b80bbdf7ae7f4ac568980a775335e521f0c9301e1e1e6e7',
    'qid_v1_3e8b1c838a63facf3d8a1d2236855e6e2356901a9fcc9ec4daf25e24a07e7845',
    'qid_v1_e13a86024e23fc671a0236b320620c136a8127feba434dbdcbdf0578655733da',
    'qid_v1_b1d686080d6e3a4a16f47a734a4dcb7402c8c46606ea2a21d64e01228050c339',
  ]) algebraSelections.set(uid, 'H22-A-01-EXPONENT');
  for (const uid of [
    'qid_v1_bfc91de3b01b7b7535bf2461e27cc3ff364743142ee76a470ff182204dc4a2bc',
    'qid_v1_94b39f7fddbbaae238272164779967b1e56055e13bdd04fc5ce6ff6cd34f5723',
    'qid_v1_a9a3e5e51b9a392c15cfea0dbc491582e98b06434c59d94bec9314a75b19c382',
    'qid_v1_f797d172de77313d48596633712659b19b1706fcd9db858dd0c041c8a9b18605',
    'qid_v1_0e028899da6994ba734100bc865418687b155fa0eae039c7f016cf71f21b6966',
    'qid_v1_4b811f6dd575d513f7cde3e718737477b8fc3c30f8a07ca198574ae03efc7730',
    'qid_v1_4517fccc2b5e545cbc5ed7f297cd525d84d0ed07a7662463c8d57229c5ffc88b',
    'qid_v1_d380e5ae98b0e4184d7b88e96f5bbb0df9729dfe049c4ae70af1ecea5c1c7ae7',
    'qid_v1_d040640053e3b36bf50bc10e871cdd0ef9bcefd8ff89c8b915a11f39821f068a',
    'qid_v1_857458ca463a297bd9fcaea9563d32af47a9b7f7580e26d59058a2c5054dd30b',
    'qid_v1_6738dc548a4c0a23373b51b3ff1e06d6c25736ab15b318100edbc1703422d958',
    'qid_v1_2eb72bb8d9abc07a5b467e0cc8216e95ff02074da7b45aaf733f43e57cdff2bf',
    'qid_v1_be894d7eb53dab99b1f83a90a82ca3490d93a39ee4673c52176f21cceefc4ee5',
    'qid_v1_cae94c5bb02a61470b8c4fe4dfb6d24995de9a60e3aea2c68f9c4f3792d1558d',
    'qid_v1_7f6e095f88bb75ae60777378646ff999750f484fda9078375822944d5f310c48',
    'qid_v1_6436294d78b15d2211c1263c84a86af0ca8c0f0d545c4fb9ac9ca4adeed7ef6f',
    'qid_v1_723f7521a9c7f1781d8a34f9461c927db5cacc6661b6b5d878bd5ae87239b265',
    'qid_v1_1897b38528222599babe754cf484df544916d297cf86a26a301aa6825f8a36eb',
    'qid_v1_bd8f065b19a3d29bea219296df0806250a5f0ad53a530d1875d2ea3ed3f21e49',
    'qid_v1_1b651b2b48e33a85d53fa3186e6396efec3194fe33cff4959ea8c4b9590f5285',
    'qid_v1_5222bf45cf62fa027f1253f38b2a63273a9b6b71d3d784fc14bca696ed5b3a2f',
    'qid_v1_5ec2fcf023014138cee41fd99a430f468adb95f84f9bb17d0c4037219ce2b32b',
    'qid_v1_9bf3ea9762a760dada07bb1f7d1782dbbc0c2af00924cc9cad3804cb994cadd8',
    'qid_v1_ee438ec1a7be241f0d5095e8f20d7626f0b3bfc0406853151f0256df508fe3c6',
    'qid_v1_3ee8bf913feb1f7ed1d3cb0f342bd2cab754d9963d248af5a225564c701dbf06',
    'qid_v1_487f3318780b7036275fc0a06fa4e60b0219eb8fb92279083bb31cb4a321fc1f',
    'qid_v1_cf1562875eaa928c038d001b0d87bc608288282f2a9a45201ec79cdd24faa7c3',
    'qid_v1_f218b91846095a4b699a9751eb5565b5489634739019ccaad153b462c902c035',
    'qid_v1_e83566bb45c86696cbcd8a9f516e207f008fe7c1eede32d5a217c9740ce40fcf',
    'qid_v1_23092da18fee393dcca9359e1f4caa3f6bdd449750a754501edefa717cce00a1',
    'qid_v1_ab27def02c4b5c28f88ece77bc3cbc0d1b3491e651d09b04922b71b747b238b3',
    'qid_v1_b8d7f1c899f853734ab092eb75b319f6c5e310cebb1f1ba9de96e7c480f00c32',
    'qid_v1_5bbab82fd12d67bda1a61147ad7a8fc39b873a53f6d5835953bb9f766b50a4a2',
    'qid_v1_19ede3754c62acce8d3d0ab80f1ae77050bbdc7db7c251e9c2b5665d5181bbed',
    'qid_v1_0eb5e37f5dff3ad59000cc7fce526466a09b8ca623933d293ff24b2b10013273',
    'qid_v1_b481177001164c8cad43cce8554286706a62d48a8665bb08d124454c85cb305f',
    'qid_v1_51989e6b2b9bf8f0cd3684e4e148a3e5214b5c26c54dc19d18bb5e9a5da40b8f',
    'qid_v1_8e450a118b798519f796f34be802289cb46e304d6ef89cb3e8cf6926f4c23b95',
    'qid_v1_0c7796a07746fd5a44befe46e0c934395c10ca497709ed2a02b81e274fde4939',
    'qid_v1_06540ae41061876befb26482ec3cde5058a53adddee5edb62effeb51f0a77063',
    'qid_v1_416c00e9295e5f24663cb3b46fe8bca085ef9b51fb15036b8a985da2cc8e6944',
    'qid_v1_8cc10eec78fa8089783bc8572ee57c1f12357488099b42a1d00c14e9e83a446b',
    'qid_v1_40fdb8388879a8656bcb4b5634c8080641497ec4409256010cdd1df9b2677dbe',
    'qid_v1_6c9e0c3e94c105917931d21943ff98190e41e3a4153bf13cfbacc9d6284c2f8d',
    'qid_v1_096a074a945fb99d4164401e9f492181be38e50f7df565c1eebfd5237257fe77',
    'qid_v1_ab4af5ebae2833dcef66e7ef493b4ae8e828a529380c3e4be5291f4d46db2a80',
    'qid_v1_b0264fbeb46c1306cb3903380ddf69f97f838dbc097aab002d8d3105bc1504a4',
    'qid_v1_b3da4dea5b1dee8d3820c5cd94803364c91703528a2aabc3d1d20e8b45cc7c5c',
    'qid_v1_7c2b7c579a4cf577e9726c5b60832a8d9cc2710b62a0ac892b43625683bb587c',
    'qid_v1_93d247649b9fbb6b9662e3441088c5b1c7f50ccf90a33a94eb12b7ae868b40b3',
    'qid_v1_24a3ffb20bb9b7ac068b8d1c111013393c11e030ca7daebf599b4a5ba3bb3787',
    'qid_v1_78aed1d3a255deb6089f5e0f2c401f0a9a2302135adab97bf0e86aacf143115f',
    'qid_v1_eb4c12e59e16a54bf1c7a623b3040fc7431914b4b44b0cc4cd5a810950c26aff',
    'qid_v1_3a5103ca133f597cf6c10dc29dd9a5fbd1402fee72c6a2d2a390a553ded74dda',
    'qid_v1_cee93c4a280738cd398006476345eaace819dec1a23d88887e744ac6402d97f5',
    'qid_v1_c89de9d968409783cf3ffa41d9b4d4659d037b541b6dece548fc51280fb9b998',
    'qid_v1_a99e98a25726cfad85abca90fa36b4b6e9f13227657f6dd905fd745174dbda42',
    'qid_v1_055757f0647fb654cdea2ededc64f8fb7a015de4dfad3a22286ef405d9083693',
    'qid_v1_517a4efbf1b96a1948b7599a5f71d005cd3b245415325f4b8a03939881d534fc',
    'qid_v1_932fe1f2d579db9016ee2df2c2c5b77c3f0a8d6f23cd27c686b1a15c7f1e8ee7',
    'qid_v1_85319adad169a2a8e95a0f3dd0b8958a8319a8785685674d675996bd1d2e3994',
    'qid_v1_ed0a2bcf87c5f072e02226c5658c9e86e90c46b7417bc095b4b7d2a418ebbedd',
    'qid_v1_ed3415e3dc7d358a6e1213e0999b1960f3fb08eb2fd2493c3a9a4c1e7d24e37d',
    'qid_v1_65e70ea516dc92db50ac5974bc09160a187185169beeda0bba0cec04fa834886',
    'qid_v1_39bf1f9f2aa4b9a2b348955014000263730078fa41728587a8f130051c39aa79',
    'qid_v1_7ab1db7a6968b29061860660c9e6b7894f3b3ffca08d7b8694518b8e51560a79',
    'qid_v1_c8878a6fa28d183938218a28f797577f9b7d14b26c36f3f402d2796853a05fe3',
    'qid_v1_13cf02c715a86cf66311d2c88efcca635ac6efa834bf4dbd582462666b64cc16',
    'qid_v1_6c93ceed9e029b78cda9fc409fbe9681f7c97c17f7f372cb420019a432fa30d0',
    'qid_v1_47f161b0d17ffbf29fd2e5bee424a0eb1284a5a35f979ad5f7a5b06713ab5e61',
    'qid_v1_90586b5b6a351fa6af677491869febd619388c2dfb77020212551b0ab86265b5',
    'qid_v1_bf774b72ea765ea86fbdf292277086d16cc79a081ec773c0e647f66143450441',
    'qid_v1_0da8beb919eff7b28ac30c24ec9cac68bdf6a32134687fd8713f47af6d062b42',
    'qid_v1_b69096dd2cb83048e7c0f61419ddbf9d24b1b91eab232e60b9e78a0833c1598d',
    'qid_v1_a8037b870e088e7d0b66d7773042688cddedcc212ded70913a71dd03c4a86100',
    'qid_v1_20b061b276923cadcadd2392aeb179472a6b98bc75ba6f111008855caa103efb',
    'qid_v1_16993743ff50fd9136383df7e7448940edfb6c4af64600158768b1f4c294992a',
    'qid_v1_f71f19cb1df4e7ae495d8180a3711a60852907a5565233794b77d567f3a7a67d',
    'qid_v1_5800c46d7abe99f1fcb3a7255510af202e540bae1eeac21070908bb3b9a1bc19',
    'qid_v1_62b89819120619ecef060847c29891d1af154b3575cdfd06ecbc8620e455a23c',
    'qid_v1_26f153c183c2712a2e6158766741f338ce88d480571efd23ab552e8b4c8c10eb',
    'qid_v1_074290838b5aad609c90cb825c7642b2b9f54163101113f65d3574f6a8496c6b',
    'qid_v1_79d3fbd9f2964707fbd620d9770d89e7071890184bf28ce8b9615cec57c00f57',
    'qid_v1_77c06adb032adbef6f8a23c92d19b95a58280419b688a1f9b4f90354a954ffac',
    'qid_v1_9ff11d6e2bcdbd20ab2a205c0603dfd9bece3506d3394214276066b957093f27',
    'qid_v1_169a6ff0fbaf3907dc055833dfeb22b86e8e27cc0e27d1f22d153e7f43141944',
    'qid_v1_cf273c94c39e16ce9fd686430a27aabc1aa2ccc180a0117b885b11d6aca6ba5f',
    'qid_v1_5cd9ee829497b74db19a20d4a947c7bcbf8a81485e28822fb8a3dabfac66314a',
    'qid_v1_4b1bcb1a8b2c22c51cf57eafb859c8d853e3b81060ac51966e38a7692791a517',
    'qid_v1_c2b65369a872c2cc3baa9a22000bcf66c6a2e54e4e45aa989e64fd93e8a35edf',
    'qid_v1_88effb94519fc100ca6e2b0b212a3bfc29b7c90478f9638d7f012313cafb8951',
    'qid_v1_6a78bd41bb89ab5cf108025be8fbe9e1531cb2a16b589c76d4414065929bcc2a',
    'qid_v1_bdbf7fbbc7add1359fa102c437b7d918e7134c30ec0514b2e99b0e6b117c618d',
    'qid_v1_42c29cba8d258e72a5c47fd1c39df0c20b43341f08e9c80a8e3e8115bdace72c',
    'qid_v1_d98a5c374dbc190eeb46a3777b321994063a0a8eee15493e69dff15cc3e6a234',
    'qid_v1_0471644ed1c72d0f9634a77c5df98007b742d088806ebabed91451a95f3cb9b9',
    'qid_v1_0ca67e94cf1651535e0f0a7bea70bd00dbc3e304baf1991c6ee1ad174788fa18',
    'qid_v1_558dcbd03cb190fc3a36165d8bd2184a4628ef74ef50de672666392607db401e',
    'qid_v1_932388d655c52251506981d42b7cc14aead52e0ca51cf23def44c404ab9bfe75',
    'qid_v1_fd36ce3cf39aed1f92189481b67eaaa05b481d1ef181c65a7f8477599080f3b1',
    'qid_v1_2bf359ba78a4c2a19da573706581ecf320ff6e95e383c9aecf5429fe1a29266d',
    'qid_v1_6575c47339440f5a66fb893eb3e2056f7417e17d70f31538bf2505cbf21d03d8',
    'qid_v1_48f5018020cacb5b0e67e3fffe0256d3bc4569c458be75442f00aac25969edb5',
    'qid_v1_67d8de6659be297dba1acbf6dd4c2d0c7c15ac403e4d23fa6a4d252de328d58e',
    'qid_v1_c593d577e7bb855c4b68acb6e009eb4b2829a6702b510b6d34a359afbb01ea85',
    'qid_v1_f6c0837b050c616942f012750bdd183131bb86c1a316ac4794e705b7515d6f7b',
    'qid_v1_b23cdf26eabf9b07134cedad1527ac39bdead1bf8823a3d7c66ef8664205ab91',
    'qid_v1_7fbc2be733e748a99727506e4710f99ff50ecb9f90d906ce1cfc9379abac2bcc',
    'qid_v1_a80d08b2758347c4119092a837671ea3f04a0d568a3c8e81cd70a7dadbbb97e2',
    'qid_v1_413ede7f8c31a437fd6565601beb5babac5c06cc4358dcea2d534945df255aa0',
    'qid_v1_01da163c345808f30b49a77db1f18a56e1faa8d78e07bb5f25e39c524c6055b3',
    'qid_v1_b5085e7cc8bd5da8861ffb636ffbb70d17dc73c197b81bc056e62397e38c71cd',
    'qid_v1_d2d7b3f767e45772ee00ae31b2734a8f30982f9185ca32d2580cfdaa50bcc00d',
    'qid_v1_fdce3636c1cf0d452f4670ef21f86be477dae5085469bebfefc70119d711266c',
    'qid_v1_4db6959bf890e924667bc09df096ba50fa83950974d18e869ce0bbd78ed5ef27',
    'qid_v1_73a4c1127679316b7cdb48186e3f83cd180e8679a8b32abe3eb2a0d94cf88107',
    'qid_v1_93d2e6d7feab4158752d7320ebf38de9b398011e9d2aaaa1354a7cb923e33b33',
    'qid_v1_5bae04d72cbac26ee9274f66544e59a156a4172e20ad401b58abba6c075b6f1c',
    'qid_v1_a15e7b851992da0a5f3d6964da9f096f8baebbea5a9e7b9f1384abfe22a3f53f',
    'qid_v1_86e093d3fd82eda1f1b68c0da23a934973fd58594bd0b4f0122df740485cf137',
    'qid_v1_d3d600a011bf5b1e5598364084b19d43a0ba87e9c74b66b51b5f94233574e489',
    'qid_v1_01eabce166968047338b39ed0a19ea5a0da97e550011ac430efe89aa21d391f5',
    'qid_v1_cb8c74ceb26178dd8240cd6d92822d645609dcb85e61c934794b486dfc619f8d',
    'qid_v1_5faff5e39f76955f9ea95ff696be5af979c197b7ee246d9bec70585bc1d44c36',
    'qid_v1_90c1f1f720c7a0ee564214d1becfa3773d5859077ff97e5d7aa7da9946ff947d',
    'qid_v1_08f104700661f5166d3f6e4d33c5ea9ed3fbaa31b6d95bac7bd9cdeac6a89b80',
    'qid_v1_edbb2c8b1bf2b79b694015defc613f01c45a927efa4a79ab638149f7381313f9',
    'qid_v1_a7786368b3bd144db8235b9f8ec69c3f12ae03ab14733d0400591281b0e5bd08',
    'qid_v1_10edf652ff36c74e54efaa11bd0682f72721f70b1c7dd25179e8e6ab8d56fa82',
    'qid_v1_6b293136e1b52dff71bd444789070a3f0f60468fa79701e48a87add6f79740f6',
    'qid_v1_fc99358f83183d695153acc70f1b57fe9e5491249fe5111b02f9048db011ec3e',
    'qid_v1_351ae0c7f83cb6bc8b315149b91c90bba5a938d6998a955d18b06e90932d7eb7',
    'qid_v1_bd2a537ae4512a1ec41fb2e73df09788e4d9ceda3eeaa50dfd169c6958311175',
    'qid_v1_969ece3beb50c0bfe24a4964391e142ebd2339d408c45d1af3022fcb556ce543',
    'qid_v1_1b5ad1dd5ac7fa244b4fbd83ae7b23e13e61db0ea570a408068898d9db4c8c33',
    'qid_v1_c08379f210bbab864c076abaa9395bb755aab8351ea0a6756aad8f95cb09ae7c',
    'qid_v1_dc1f9be53d7e9813808f786e876b47443346fb1dd7baebbd41b58c037165f3b9',
    'qid_v1_a0ddba51d09bdff73dfbb3195c37bf1b6db42dc834d917ec1a258589311c4c43',
    'qid_v1_008b16d57131e70064420586e44169ef3081476487afd2e49de693fab073cf56',
    'qid_v1_8eb8fa4eb30877770d927ab4e87e04118a6db00f323ef930ff10e4f0f2f90c78',
    'qid_v1_aa37b17e15553ddcf1f4096c01bf58e0dec8043891a2d2e49a621c3e49726791',
    'qid_v1_5cb641bcb65d52fa70dcfd9e227dd342f6e4891caa10689c2c23638436bdad61',
    'qid_v1_17977c0e3e665d6f8b0ea60b5f1d3d8fc5ae40281858521f1bee4c709334b210',
    'qid_v1_fa5fb4f36a4aea8b2e04c9d94481fa57f18588ad983b2007a1760f5549e75f53',
    'qid_v1_050934c87b0c161635de6e5ececeff60d6e28c1cf41cffba72212fa018e35945',
    'qid_v1_21cce2fcfd1ede300cba00c5dc2587fbcec625354f5d5d0fae4fa997d71f9d66',
    'qid_v1_858505beb480a9434b0c5ee7b7c4a20e3df3a1281310bb765ecd3cc7c8140ee1',
    'qid_v1_2b1411bbdcf4e61354c6ca6cb69b4e865a360ccd48d26f0836b4051e9dba1804',
    'qid_v1_6dc1181d839b8299162ee8ad9c3dd571b5d3698cedbcd4b60ac0a04f8ccaa62e',
    'qid_v1_fa1338723618287a23f900fcd92723ffb878a31899b3114b7bfbfb445b3b26d7',
    'qid_v1_20f6ca29b2556c795095e2dc4aa13a4f38e8ab559a4ff6f90ea6d0df3506c392',
    'qid_v1_c67154629e7f948f803d88db7de6f81717b8cbca85e4c8a049bfbbd21f90b0e0',
    'qid_v1_ddb23db8732c6e1add19112c68e1a03331330c82ec8f64085692ae692d78746d',
    'qid_v1_79723975a1acd80a1adc81d8a22bf9d49a70642cacbc4ec27593f6bf294ef824',
    'qid_v1_b025a6438b9b9d90cb6943f6fbd10ab00c53f5a790e32f0993013fbbc8761ba5',
    'qid_v1_54d29dd3c055df2cced45b42eb6fea3af975bb762e33027d7b226c09eda034a4',
    'qid_v1_c852140346e78373c165cbbeade5c60d67072b650d0ea61b06d868130c9c2899',
    'qid_v1_a2fa9e7e3a0729ddd6a37b4f905bdd9177cb353f2c19ea01eff69fa6910d14e0',
    'qid_v1_8dfd7015e70650c848d4bee54cde9747324130c3567530f020372238911855dd',
    'qid_v1_80c26e55f5d95075b983a5ffb4030a5d2af2d1babfe1a14b6ba45d2e5d5befaf',
    'qid_v1_795c86a9c6d486f955434e195a7b9dc4c7a6c2ae1c5a001a22613c6296c5edba',
    'qid_v1_fcdac395458d60755c4fec861b0c7b5b8cfc06ec1b5f3fa58de0ff722d773fb2',
    'qid_v1_6a2606c5b72cc418d0c0d5775f4f7f6e222d1dc2c6a73219dad1f4563dbe9c8a',
    'qid_v1_0a9b55a82f2b92e5adbeb96626e84ded031cb5895087090e0b8a386bcf643c78',
    'qid_v1_225aa8e549dc6bd3c03e145131e0fb24069219ecc8c6c877558a0224bd5f4202',
    'qid_v1_bc6c9e313d491a5f10070e1e0c28250b7c82fc009e8644801ef17a89008011b2',
    'qid_v1_3712a11bd1549422ab0c0ae6c0295f12ab018cca74113141a92fd293735411d3',
    'qid_v1_fa5b756622c26d038694cbddb2582567d8d93d60082681df9167024ef6c07968',
    'qid_v1_751290466001bf7e19ec2d2813b18c908fd7949eaf4bd85eeb22b4d52aa8e6c2',
    'qid_v1_aa490677fdab964574c3017c58f4366aa5ef361b4c8ecb30d37cef88fdd11d3f',
    'qid_v1_a16567ca19630a8cfe3f34bf62fe0c00b514a18dace27d7b45c657d434c9d02b',
    'qid_v1_3e4c95d656b052071b39b795230801acf6946e007e86cb3b8c7c25a831863a85',
    'qid_v1_88fca19bc2fd4e9b7c08c18b19ae060507d154209ee531c74c03446daf10f251',
    'qid_v1_f595a8eb2a62e9ff6072dc29fafec9e28221dc86607c387e36b7bf3340b0807b',
    'qid_v1_76f17a7bd1becaa51c667cc378943762689e72d0e3f18419586035a127cf540e',
    'qid_v1_fa6d86880dda6d4f549c298eafe462350e8a886064cf129aaf865d984d03f7eb',
    'qid_v1_6c3e93d6a4fcb6ff29d6e160bf4b5626be864e8b14bb77f4d8abd9814b51c711',
    'qid_v1_25ce3ad8981aa1471fb6390b375e1da849b580ba95d213eca5541ba050c19fad',
    'qid_v1_68708795a3b73366b9b8b4cec5906f8daa8d7e41ecc4a3723d73213aa3b15ae2',
    'qid_v1_429a45bd17247a05b677f0c642a3946ac4b873a7d89d8ebd1d3c76eed47361ba',
    'qid_v1_2447f0c93c74b6f410c1baf900ffb5d140484796c603bfaf944d3da20a796b52',
    'qid_v1_49e48d4c245514864029ac4aece6be65a379472c8770a5dda1583a2c8c4eca1b',
    'qid_v1_35d7211f041dd2e16c5a6622cee1f732a87d6c45cc566e6b3bd804c811865329',
    'qid_v1_0674a4f87e4a2cfb4f008eacfee3b3dec49489727a9b99462c4a19f0e29e4352',
    'qid_v1_d573a99ef1fa07207a850bc8af058caecdc35d0954405883ee91f3acb53b3e61',
    'qid_v1_685bf6931f14efbd1c3ccf1252a7cc55361ecbb601157fde669a02134a06488d',
    'qid_v1_f798040d01f4700094c323f57bea1e07417cbb2cf395c26cab49c3ab4adf0bf6',
    'qid_v1_af943900d9d062271aa13615b359a54c21ecee2c759cd08b7a7f7c23b59c41b2',
    'qid_v1_107b40c863d2fa580395772bee570b1f8813b8e57e7c0645958970f1a27bfb74',
    'qid_v1_c251a06caad229a586bc3240d93c57ed17ba73c11f25fec0ce80fb8b5f76c7c5',
    'qid_v1_a0479449c86270a74ab01a2386515d34f14e79a5080ddaa6e643fbcd13b0faa0',
    'qid_v1_f505176cccd58cd773b7f3896824402178bf4adf21f37799ad36dd203fd2faa8',
    'qid_v1_836f73e86bdcbababa90b9c7956f2598dd704c21481b27eb161b2af229dcb563',
    'qid_v1_d315985656f6fadbd323bd4d7396c638e6e94e05dc4daeceab4b9d1fb9952fb1',
    'qid_v1_44b19364c06daccea1a8146925e6b8eb5292ea4851f46fc06ac7c37a39344499',
    'qid_v1_95ef37714ac5d9d6d4985ff9a4fa74635110539943e77152c5e968dd7029f339',
    'qid_v1_540d3cbb4917db18b1743211aa070ac407b86ee3963df354dd0c0e6ce06743f3',
    'qid_v1_5cfeed35130530c03234d4e97172923c8944250716100d511debc24860b56e72',
    'qid_v1_bce3f33ada3e13070429d0fa599c2043ce31adfc390d6a604853d1b9ef3516d6',
    'qid_v1_ce9cbd6fadf902d2d6a3031efc4e5ab6697e93a388376dab8b408f4d7a2d10e6',
    'qid_v1_b3333817ebc0a59bad0b993528828498e33e29de818ffcbd87a380bef9e63a71',
    'qid_v1_3f47d742cadbbe70cdd4cea6e110c96a554cc2373b1ac76d1366821632cd922b',
    'qid_v1_87a3082e0fe4ae613304a8451e8900f42ee316d83b7a8a39e8957bed74287717',
    'qid_v1_c0ff0e59305a2af5b677477c928d692e3423a1c7ca09583829c8727f0aec608b',
    'qid_v1_38e315a5103de6e9a14a8fe884825686f95583461ffc6f4c089a44ca1ebae038',
    'qid_v1_1c1fb32c1e7743fee5ca0dc6206d2f4f8e645b9ae08e2bb8b3d10bb1967e70cb',
    'qid_v1_7c0c317335c688ebb0b425060ebaf9d93102ca8ce8cbb332f3c42e22a3530437',
    'qid_v1_8d1ebc9dc8b37c3ebf426e549b7081bb13813367656a459e209d1fed5c9139c1',
    'qid_v1_3bf358451ad56cb4ff92d8ecf29553cd920f8bb6dd0daf473c02b15e2d4ce027',
    'qid_v1_8e00557597236c59af1eeb520ae545c97e86fa6d416dc7119c7663b4609b6ffa',
    'qid_v1_f1cc24761abf6084199b82b7e07ce21b0d9efeb3bf49ec7abe8f984459886f97',
    'qid_v1_d7059d4389da49c991a5e072916dbc2dc2576452e2397b897b448845bce1e6b7',
    'qid_v1_6173e54577f55a542308a92b63e17e7684a2c36d855217355d45c91f85fbb765',
    'qid_v1_b7dadd66bc55e2af9f48f7a821ef06142f9474df9219cd9f7b46fae5a4828c2d',
    'qid_v1_ba5e10cb1c85f943334ed6eccfe19db24bb11ceae610c1edc53fc34f412096db',
    'qid_v1_21bcc73c9aa0facf816a62dd91fe47498751de31219061f75703760e659a17ce',
    'qid_v1_ef2a01b8e5b68afc3410932db132d20498360f1fbbce984f41bab8eb3e63c2a2',
    'qid_v1_dd84ce71c46c315020c16af99a541fe2a5670015ef9af3badaccbd7af4df629b',
    'qid_v1_bf1354da4663c2f180f821190f74634f9480608b6b2bf76167d88dde242dae5e',
    'qid_v1_3259d5b67e214000b65507f4e9cd76afb04931e8ebbdd032284d247101b70c0c',
    'qid_v1_2da96398a2d3b85e9549081a1916499affd00190e4bdd5e26b7181891e0076ec',
    'qid_v1_379b1af70f74b142be22980cb9d7140d589ca6e5661910bd1fe8439d599f0e0a',
    'qid_v1_57749c6076e13aa59affdb31208567c89db1b16c114fcefdd411e53bed5c78e9',
    'qid_v1_fe3028276f25edbda3b0351c2d3c2c8ac5566a1d9635d6a3533e0c19d209ce60',
    'qid_v1_46a2c5b05c770df4a661aaff5277668e2d78e219ee35bc6820ce1748f176d34e',
    'qid_v1_c613a295ec1494aa3c0bf10464f67b23f06666ce439d5c82d4060ff0c19f0071',
    'qid_v1_5c0d700bc86305d5ccd650d5624e8999f30d6ba467a231e9200c7f734eab7545',
    'qid_v1_8fd08d93a5dbdadf98fd9bf581b2c18f0b255ba0f2458e8a3ffb6c7fafece33e',
    'qid_v1_cb0b945a1401636a7aa00760ebb1d52c32158c898716196cfcb788c5cbf32c80',
    'qid_v1_94b1b1ae49cfe4201b086125df7e02650609892c5bc09b70484de67f02fb7631',
    'qid_v1_25c13e807705eef766c916b9b06cb455a6c77c72196dedb7aac4a3b535035ac1',
    'qid_v1_bca7637f7a01bc3e33f64e510c9b05b7e36415486dae15637aecf8223992a3da',
    'qid_v1_02455c0a229b2e91d02b287c65264d26109475f6f7065860e47ce7ce1809e2fc',
    'qid_v1_1541212062f2ff5c6b92b377ce6633f1b2d7f945392a7fd1e0e0d5e84376da0b',
    'qid_v1_2a694dce517a943e1d2d4d92fcf874b8ca37bad0b823a8b26b20c9a383db853e',
    'qid_v1_f820971d1cc7955092d52482784ca71f4e06abc61374ca31466547632097e709',
    'qid_v1_afbc9055d71a28ae177fe2d6638a03bfa53709cedc8c94b9ac0d09606e78ad09',
    'qid_v1_361e96e7cd9888951381272c001115d89ba5c522d004f04c7a7a4e770499a3ae',
    'qid_v1_7f89498d4e3d24b7a16e13a412b513fe3102bcb2d2352672bbb6c5489b9be3a7',
    'qid_v1_a14e2c9c66aee9fcc6a9acd56d70929c12370ed2d105b2a3c59985d60c7071df',
    'qid_v1_9591c3e5de34e3b7a286353707d100a232826615ed464d80d698401286bcb436',
    'qid_v1_9515d2cf953d49d04e1630798d6e6ab90103e3cf2cd431801b463ac72c9714a3',
    'qid_v1_3dc4b6172d672528ec306b58867f9259291a28d71d4e42ac11858fa698d918e3',
    'qid_v1_956e0ea75b0bb7f4859aac33e5c314750e42b3f8fc9b8b2f54785ba3fc420cbf',
    'qid_v1_0c6c04466e53a9d04a9c26b8c5394947f7277cfacf4f12bd60fafea952d2f359',
    'qid_v1_a801a1c8fbbc278c1de9ebcd65ee0bd3eeeeb5d49b73c513af80e167ddc9573c',
    'qid_v1_f93d31e291122d0b5775930cbe3c46cbed29a7b7b1847a6d620d7c86ee123bc1',
    'qid_v1_8f27455472b66b689b0808fdcc09cbf7c8afdeab1dc6abde16fad0d39260d3d3',
    'qid_v1_7a70ec6bd0019d5e1a7fbf0faca20f4c6332e87007db34a7c3254eab33f0bd3a',
    'qid_v1_e81068c32781f9d20d713d87853600c58a4033536db46fd48b7ead1bfdb9b1fb',
    'qid_v1_a35825da465e81c9e698e5aca7720410145e19c74d9e98c7d42a59826860bd22',
    'qid_v1_634363a729cb6669a9d96c623957626e0262615d3e10c5879414a69dc1eaaeb1',
    'qid_v1_69fd370e75dc74218139309e57dc9b1def3d8a3df4afe4192088b8620393b95d',
    'qid_v1_b1343899676308400935fdb08debf645c265bac6f8b22bc67bbf1a8236d35739',
    'qid_v1_f82da337c0ac0beb8e67e1514b82a9dd3c319284a6d68cfdd2287920280a119f',
    'qid_v1_9f9bafee43d060063270bc9115b3857a5080d154206201907c80f15a398b5dff',
    'qid_v1_ff76b6988abdfd57e3de9f2fcd14fa6a37e635b024260934936fda115be75f73',
    'qid_v1_b236df99c9adb367b16f76de4a85afd6dac9fbca7c954c6e5127d388f854d918',
    'qid_v1_afd8c18750d7bd9ce836d5140dc59b47486d53a2fc270268390d643d5f210714',
    'qid_v1_45589960e4d49531c1592a987a09dfd06bc864af37fd98f12913e443a9e97091',
    'qid_v1_a7f6758ebe973d9f2d5c70397cb278ee11a57950661e5a6e5eae69a42d7921bd',
    'qid_v1_499766d604097934fe630c2e0fdcb251ced991d7811f493b73229a68372b9f5e',
    'qid_v1_3887c3a10878ca1128d97eb395266edead380f0f345f5ec5a3decece2c073d00',
    'qid_v1_2fd2570697230516223a864319d8194d3be2f8b8c6d8e1a77194216336aeb9a1',
    'qid_v1_eb597cad2cbf04baa31cd3472eb5899d698f42dfe90c3588271a9907e431a615',
    'qid_v1_9baf34e9fee3ae010f13859cb95c4c12f66703787d862077d3faa94ae45f554b',
    'qid_v1_a8ecf098eb6dbad344050444ec69383522d25f7cceaf6456cea293811a53dc1d',
    'qid_v1_a2aa59699211141f47caf14e86f874bcb8357f460d62f26e92a5b0391a088446',
    'qid_v1_dc48fd4cb5eacf429f4b83ae89ef8b41214ea8e5707ee71e12f602b33723f1a8',
    'qid_v1_cacf61ee026c2f4c4a3fe98a31bb6806b3aade519963ce425a626b0284ae1688',
    'qid_v1_772dc99b436898491fa465382c339f39e681e8478c0ecf490091bc0f1888fb1a',
    'qid_v1_cc06f24046a2d559703fcb8d48daeeca0499a91687fd657d2665d2af0abdf1cf',
    'qid_v1_5e52458886d9c5bbac799e4bb369d334b112d9af3d5f7925f576dd82dd6153b3',
    'qid_v1_c493d508e3b43937b3d014b2043739c022c0c484021de8da57b47167e3e02e86',
    'qid_v1_200078016978d752f7ac1018cc98cdc6f4eaab24b5c3bb2a76e38f99b0b21fea',
    'qid_v1_308f3cccbab1a62c72dd73b6e1e912d6c37cee5ada009e1a0f73279cb971699e',
    'qid_v1_e80b8aeddd1579e0da59d0b64d9c0680dab185283853edbd8895945f75b48c87',
    'qid_v1_20cea55664ad5d69693dc0e81ad6eb279303c88055298bac4af55c31a4b6d873',
    'qid_v1_e69312599a4b153ae34490899be0e3146f07c696bf5be9528829228bc772242b',
    'qid_v1_edd288a1b83061c2bdc5b46d3a4b6e3b497ce8a5598ad15ca2515d23c61fc1a6',
    'qid_v1_af23d74f9fa59cfaf5f6ca62d5d8bc8d4d397687971bd97b4804da9b83fe1f26',
    'qid_v1_1f0777077f59e4f2bc2ddbdba8febfd8f7a65edd31f763772125223d888808af',
    'qid_v1_86e01734f3e6846e808fe027600edaa99113e8eac981e5d0c3fa7d65846541b6',
    'qid_v1_a08295bfffeb48b8434e4ba13874220b6daa7a460896de0a62d49acebc5b7072',
    'qid_v1_1e97e90403ac8a41f2e9dd3c55cee78fcadf3cf42d7023b150799c6157421c98',
    'qid_v1_bfa34c0d58ed68d41fb47c695de45b17eadc6506b16aad82202183a1b3ac0b77',
    'qid_v1_1e3a0f7f7e572569391a457d6b24d897df2d280c1dabf776cbcd82cf30f6c531',
    'qid_v1_ac714af6369079c740cc7cad9f080f1e81ff04b3831c0b6ed1a604fd4d7aaeab',
    'qid_v1_6e687a94d509c65061e56063a852d7bdff10dc995819c913a0378916024c8e9d',
    'qid_v1_c0b4444af48a980c89f56460e4c6ba5de85ba836aabfb9e1062a10b6bcd7125f',
    'qid_v1_4c5b918e1c7715af8217f4a639678a4508228187b725e06bab7d79aeb0e566bb',
    'qid_v1_b7c6493afadab1e83ca3fca6f1db2b6e47c9b227d6db25ea70aab3ad55666cc3',
    'qid_v1_cdb5e027e00f6fc8ded1922f1deb41c5c2f04697c8d8f896a639deb0934aef86',
  ]) algebraSelections.set(uid, 'H22-A-01-LOGARITHM');
  for (const uid of [
    'qid_v1_fe2fe2a56e7d4e7efd7f2987338dd7bef2852dc6b83b9ab0272f992fc6bd75af',
    'qid_v1_29fa700b8a989d0c8727625767f189b6b99c87dcf23fd9b600828d7cc32ab4f4',
    'qid_v1_a3b5ff112a98c29d998e0120a898f3a4f6702810ef7cfdbf295de8899a907f2a',
    'qid_v1_72ad2ea9e76a829bc5bd022dc306c5a7d99d3a3d5885a6e894dc0bb605e969f2',
    'qid_v1_71092a387229258ee4fd6821f586284d06820439a30186cb2e0db9b4191f3eac',
    'qid_v1_6eb82b8e251234b7510565143f15edfbf3337ad07ab976f5eac8faddccb611b0',
    'qid_v1_364325fdac02a150c6ec66cd85f15d35feb7ecb3bb744e7a4da68b9cfeba71a3',
    'qid_v1_0e64b4e2d8964655e3465768b47ecf5e834daec7cae85a39f808d26baea39c80',
    'qid_v1_5410e2165c2d5bd5c697d6c0fb332e7d98917b904c3e22ab085705521b5e183c',
  ]) algebraSelections.set(uid, 'H22-A-04-TRIGONOMETRIC_BASIC');
  for (const uid of [
    'qid_v1_c8898e087c4df096fb1fcffd129a0564c28b51e32c9b55d1885b2eb661ef59b0',
    'qid_v1_b35cf4cf4dedd3174ffaaef375f09f402e035e74891c8620f3b7479fa062ebb9',
    'qid_v1_6f5c13ce3a2695d6a5dbdfdc9f8b7c37e9fc928fed78c3c580dc5238e7f1cbac',
    'qid_v1_360f92d20e3980f51bc54c891d6e421e7f9162ea4cd819c13ae26da4d6e5cbc6',
    'qid_v1_d0033c7c407121a5afedf579e969b6d5899298b33f3c787f77cd14cf6add12a8',
    'qid_v1_4416af2881ec48497ef988b000db5d0e7bd9e69d40c832a2c6779dda9fc2ec08',
    'qid_v1_da75e92cb1839ac8e79f7e867846ba32ac8763062c4029789e34e5fbe987dcdd',
    'qid_v1_2a0705cf9aaec6032fc840e1e36bd46bc4b92f0436aa4203741509523fb168ac',
    'qid_v1_68071dc4c36d562ed489e019acf9bf8d20fbf0118a3666a2fd025edfd4fdaccd',
    'qid_v1_a9df10e813239f3961126678d09d8e0652fde6aeedcf280acaf23cdafd89bf49',
    'qid_v1_279c15abd169f69633fdf4b555370408474230c3e4207ee3f8a6c154564174e6',
    'qid_v1_367af95ddff5f5511a2ed5c6fc3259584fe235c17cb6088fd8a8461f0c165ebb',
    'qid_v1_54d98659b7f906ba8994ef5e842733614c1abedfea6cf5a3360df9de922f573e',
    'qid_v1_41d79d5c6144af5f120b248e6bc00c9e0f468d07185b5dfb88313f1463feb4bb',
    'qid_v1_772f9722bf9500060a10e536aeeb7e21f4fc29324d49b1ce152e7cd0a9d5f79c',
    'qid_v1_61789b9da3f5973c3969e8c0141ca42365ce0df96b4096e0bf2dfab2e1fc8718',
    'qid_v1_b52d68d9792693dd734baae42708085b237c9e19e9aab33df8acaae98d6fc45f',
    'qid_v1_044b31f18c8eafb8acb6724f36547583e84c1de7cc19c45287268b32989c1437',
    'qid_v1_be122208eaf55b7495975bc8a0877514047def4a72d05fd3be30954f6a7d52e7',
    'qid_v1_cdc4a5cd00b80bcc0f6f299d980169499221df2de98bf6794086654a16b32c4b',
    'qid_v1_81e6897bed834dfcd95bc20bec2a25a995159bc39b7a2519bcc5dd6ea83b1b3f',
    'qid_v1_a4ec35ce000bddc4fe7ad53b50453c2a3d24c660e21768ad15c05f2e09c9b456',
    'qid_v1_a63415012b116caf8cf28bc5a80a27af33b09644489bdf770e09f7e13be1c0a3',
    'qid_v1_b6cc317c292aecbecf70d8fd94c44b016b321a20ae1bafea95ad934e9da1969e',
    'qid_v1_6cdb110ace9e933b57fed90099c396d7fbb03b291eac27636555eaba1b73d31b',
    'qid_v1_75e975ffcd6c21d2ae3917c6a5a72932bf74fbe0854ec1f274774179a696ce18',
    'qid_v1_1776f708d4791240ea1104dc9225552a2b440ed36339b2907ba4a889753f3727',
    'qid_v1_b42d9e3fe1c10cca8907da2a6d55801d7cf92596ad334f8702ba6bb22837a13b',
    'qid_v1_4d9c545e997ea85056a868e1a95fbfcb5a750767b16be8a52b261d122830967f',
  ]) algebraSelections.set(uid, 'H22-A-01-FUNCTION_BASIC');

  // 로그 계산과 수열이 함께 필요하면 수열에서만 다룬다.
  algebraSelections.set('qid_v1_56773cb1a20c1ad80ba149186c1a7cd628f4b21b76f2adeff2cada9293cf67ba', 'H15-M1-09-GEOMETRIC_SEQUENCE');
  algebraSelections.set('qid_v1_ec925528c5b46bb8fa55f2dbc46a0ac22b9f1848abad24421d36430eb56aa1a2', 'H15-M1-09-GEOMETRIC_SEQUENCE');
  algebraSelections.set('qid_v1_976826ca09d626f17cbc24139626ba713cdcce745e285019cbb4481abbc86fae', 'H22-A-07-SEQUENCE_SUM');

  function algebraSelection(record) {
    return algebraSelections.get(getQuestionUid(record)) || '';
  }

  function algebraUnit(record, unitKey) {
    if (unitKey !== 'H22-A-01' && unitKey !== 'H22-A-02' && unitKey !== 'H22-A-03') return unitKey;
    const selection = algebraSelection(record);
    if (selection === 'H15-M1-09-GEOMETRIC_SEQUENCE') return 'H22-A-06';
    return selection ? selection.slice(0, 8) : unitKey;
  }

  function getSubUnitKey(record) {
    return String(record && (record.subUnitKey || record.sub_unit_key) || '').trim();
  }

  function getSubUnitLabel(record) {
    const key = getSubUnitKey(record);
    const rawLabel = String(record && (record.subUnit || record.sub_unit) || '').trim();
    const labels = typeof globalThis !== 'undefined' && globalThis.ARCHIVE_SUBUNIT_LABELS && typeof globalThis.ARCHIVE_SUBUNIT_LABELS === 'object'
      ? globalThis.ARCHIVE_SUBUNIT_LABELS
      : null;
    const canonicalLabel = key && labels ? String(labels[key] || '').trim() : '';
    const label = canonicalLabel || rawLabel;
    if (!label) return '';
    return /[A-Za-z]/.test(label) ? '소단원 검토 필요' : label;
  }

  function getProblemTypeKey(record) {
    return String(record && (record.problemTypeKey || record.problem_type_key) || '').trim();
  }

  function selectionSubUnit(record) {
    const resolution = record?.rpmParentResolution || resolveRpmParent(record);
    if (resolution.status === 'EXACT' && resolution.parent) return {
      key: resolution.parent.parentKey, label: resolution.parent.L2,
      order: resolution.parent.order, parent: resolution.parent,
    };
    if (resolution.reviewedParent) return {
      key: resolution.reviewedParent.parentKey, label: resolution.reviewedParent.L2,
      order: resolution.reviewedParent.order, parent: resolution.reviewedParent,
    };
    // Broad 2022 keys cannot stand in for a single official chapter. Historical groups keep
    // their own key and an explicit label; raw metadata and saved source paths are unchanged.
    if (resolution.status !== 'OUT_OF_SCOPE') return { key: '', label: '소단원 분류 확인 필요', order: 9999 };
    const key = getSubUnitKey(record), label = getSubUnitLabel(record);
    const file = String(record?.sourceFile || record?.sourceArchiveFile || '');
    return { key, label: /middle\/m[123]\//.test(file) && label ? `이전 분류 · ${label}` : label, order: 9999 };
  }
  const getSelectionSubUnitKey = record => selectionSubUnit(record).key;
  const getSelectionSubUnitLabel = record => selectionSubUnit(record).label;

  function getTemplateKey(record) {
    return String(record && (record.templateKey || record.template_key) || '').trim();
  }

  // An explicit registry label (set from the recorded-meta facets) names the key; the legacy
  // L3/L4 text remains the label for records that carry no explicit one.
  function getProblemTypeLabel(record) {
    return String(record && (record.problemTypeLabel || record.L3 || record.problemType || '') || '').trim();
  }

  function getTemplateLabel(record) {
    return String(record && (record.templateLabel || record.L4 || record.template || '') || '').trim();
  }

  // S14 recorded concept (L3) / problem type (PT) / solution template (TPL) facets. The page joins
  // them from the final catalog's content-bound usable-meta lane: conceptLabel, problemTypeKey,
  // templateKey and metaFacetStatus {l3, pt, tpl} = 'approved' | 'pending'. Status is shown, never
  // upgraded: only an approved field status counts as 승인.
  function getConceptLabel(record) {
    return String(record && record.conceptLabel || '').trim();
  }

  function getFacetStatus(record, facet) {
    const status = record && record.metaFacetStatus && record.metaFacetStatus[facet];
    return status === 'approved' ? 'approved' : status ? 'pending' : '';
  }

  function facetStatusText(option) {
    const mix = option.pending === 0 ? '승인' : option.approved === 0 ? '검토 대기' : `승인 ${option.approved} · 검토 대기 ${option.pending}`;
    return `${option.count}문항 · ${mix}`;
  }

  function addFacetCount(group, record, facet) {
    group.count += 1;
    if (getFacetStatus(record, facet) === 'approved') group.approved += 1; else group.pending += 1;
  }

  function getProblemTypeOptions(records, filters = {}) {
    const source = filterUnitRecords(records, {
      subUnitKeys: filters.subUnitKeys || [],
      conceptLabels: filters.conceptLabels || [],
      templateKeys: filters.templateKeys || [],
      approvedOnly: filters.approvedOnly === true,
      difficultyBuckets: filters.difficultyBuckets || [],
      includeUnclassified: filters.includeUnclassified === true
    });
    const groups = new Map();
    for (const record of source) {
      const key = getProblemTypeKey(record);
      const label = getProblemTypeLabel(record);
      if (!key || !label || !isProblemTypeSelectable(record)) continue;
      const group = groups.get(key) || { key, label, count: 0, approved: 0, pending: 0 };
      addFacetCount(group, record, 'pt');
      groups.set(key, group);
    }
    return [...groups.values()].sort((a, b) => b.count - a.count || compareText(a.label, b.label));
  }

  function getTemplateOptions(records, filters = {}) {
    const source = filterUnitRecords(records, {
      subUnitKeys: filters.subUnitKeys || [],
      conceptLabels: filters.conceptLabels || [],
      problemTypeKeys: filters.problemTypeKeys || [],
      approvedOnly: filters.approvedOnly === true,
      difficultyBuckets: filters.difficultyBuckets || [],
      includeUnclassified: filters.includeUnclassified === true
    });
    const groups = new Map();
    for (const record of source) {
      const key = getTemplateKey(record);
      const label = getTemplateLabel(record);
      if (!key || !label || !isProblemTypeSelectable(record)) continue;
      const group = groups.get(key) || { key, label, count: 0, approved: 0, pending: 0, parentProblemTypeKey: getProblemTypeKey(record) };
      addFacetCount(group, record, 'tpl');
      groups.set(key, group);
    }
    return [...groups.values()].sort((a, b) => b.count - a.count || compareText(a.label, b.label));
  }

  function getConceptOptions(records, filters = {}) {
    const source = filterUnitRecords(records, {
      subUnitKeys: filters.subUnitKeys || [],
      problemTypeKeys: filters.problemTypeKeys || [],
      templateKeys: filters.templateKeys || [],
      approvedOnly: filters.approvedOnly === true,
      difficultyBuckets: filters.difficultyBuckets || [],
      includeUnclassified: filters.includeUnclassified === true
    });
    const groups = new Map();
    for (const record of source) {
      const label = getConceptLabel(record);
      if (!label) continue;
      const group = groups.get(label) || { key: label, label, count: 0, approved: 0, pending: 0 };
      addFacetCount(group, record, 'l3');
      groups.set(label, group);
    }
    return [...groups.values()].sort((a, b) => b.count - a.count || compareText(a.label, b.label));
  }

  function getRecordIdentity(record) {
    const uid = getQuestionUid(record);
    if (uid) return uid;
    return `${normalizePath(record && record.sourceFile)}#${record && (record.sourceQuestionNo || getQuestionNo(record))}`;
  }

  function isSubUnitInParentScope(subUnitKey, parentUnitKey) {
    const subUnit = String(subUnitKey || '').trim();
    const parentUnit = String(parentUnitKey || '').trim();
    if (!subUnit) return true;
    if (!parentUnit) return false;
    return subUnit === parentUnit || subUnit.startsWith(`${parentUnit}-`);
  }

  function getDifficultySummary(records) {
    const summary = { 하: 0, 중: 0, 상: 0, 미분류: 0 };
    for (const record of Array.isArray(records) ? records : []) summary[getDifficultyBucket(record)] += 1;
    return summary;
  }

  const META_FOUNDATION_SCOPE_FIELDS = Object.freeze(['curriculumKey', 'courseKey', 'L1', 'L2']);
  const META_FOUNDATION_TAXONOMY_FIELDS = Object.freeze([...META_FOUNDATION_SCOPE_FIELDS, 'problemTypeKey', 'templateKey']);

  function metaFoundationTuple(record, fields) {
    return fields.map(field => String((record && record[field]) ?? '').trim()).join('\u001f');
  }

  function createMetaFoundationSelectionAuthority(runtime) {
    const active = Boolean(runtime && runtime.status === 'ACTIVE');
    const ownedScopes = new Set(
      active && Array.isArray(runtime.ownedScopes)
        ? runtime.ownedScopes.map(row => metaFoundationTuple(row, META_FOUNDATION_SCOPE_FIELDS))
        : []
    );
    const taxonomyRows = new Set(
      active && Array.isArray(runtime.taxonomyRows)
        ? runtime.taxonomyRows.map(row => metaFoundationTuple(row, META_FOUNDATION_TAXONOMY_FIELDS))
        : []
    );
    return { active, ownedScopes, taxonomyRows };
  }

  function validateMetaFoundationSelection(record, authority) {
    const runtimeOwnedRecord = String((record && record.metaFoundationStatus) || '').trim() === 'ACTIVE' &&
      Boolean(String((record && record.metaFoundationPackId) || '').trim());
    const scopeKey = metaFoundationTuple(record, META_FOUNDATION_SCOPE_FIELDS);
    const owned = runtimeOwnedRecord || Boolean(authority && authority.active && authority.ownedScopes.has(scopeKey));
    if (!owned) return { owned: false, valid: true, reason: 'NOT_OWNED' };
    if (!authority || !authority.active) return { owned: true, valid: false, reason: 'RUNTIME_UNAVAILABLE' };
    const taxonomyKey = metaFoundationTuple(record, META_FOUNDATION_TAXONOMY_FIELDS);
    const valid = authority.taxonomyRows.has(taxonomyKey);
    return { owned: true, valid, reason: valid ? 'ACTIVE_TAXONOMY_ROW' : 'BROKEN_L2_L3_OR_L4_PARENT' };
  }

  function isDefaultSelectable(record) {
    const value = record && record.defaultSelectable;
    return !(value === false || value === 0 || String(value).trim().toLowerCase() === 'false');
  }

  function isTaxonomySelectable(record) {
    const runtimeAvailable = record && record.metaFoundationRuntimeAvailable;
    if (runtimeAvailable === false || String(runtimeAvailable || '').trim().toLowerCase() === 'false') return false;
    const owned = record && (
      record.metaFoundationOwnedScope === true ||
      String(record.metaFoundationOwnedScope || '').trim().toLowerCase() === 'true'
    );
    if (!owned) return true;
    return record.metaFoundationTaxonomyValid === true ||
      String(record.metaFoundationTaxonomyValid || '').trim().toLowerCase() === 'true';
  }

  // Approved metadata: the former automatic-selection gate (metadata approved as default-selectable
  // and an intact Meta Foundation taxonomy chain). Since the 2026-10-29 user decision it is a
  // PRIORITY tier, not a usage gate.
  function isMetadataApproved(record) {
    return isDefaultSelectable(record) && isTaxonomySelectable(record);
  }

  // Usage gate = 문제지 만들기 generalUseEligibility (verified identity, intact source reference and
  // fingerprint). The page joins the result as `generalUseEligible` from the final catalog; a record
  // that was never joined (no catalog evidence) is not rejected here. Metadata approval, pending
  // review, source-issue annotations and a broken L2/L3/L4 chain are not usage gates.
  function isGeneralUseEligible(record) {
    const value = record && record.generalUseEligible;
    return !(value === false || value === 0 || String(value).trim().toLowerCase() === 'false');
  }

  function isAutomaticSelectable(record) {
    return isGeneralUseEligible(record);
  }

  // A broken or missing L2/L3/L4 chain only disables L3/L4-based selection for that record.
  // Records whose type/template come from the content-bound recorded-meta lane (metaFacetBound) are
  // selectable by those facets: the lane already requires ACTIVE registry keys with a consistent
  // PT -> TPL parent, and the status is shown instead of being a gate.
  function isProblemTypeSelectable(record) {
    return record && record.metaFacetBound === true ? true : isTaxonomySelectable(record);
  }

  function getSubUnitOptions(records) {
    const groups = new Map();
    for (const record of (Array.isArray(records) ? records : []).filter(isAutomaticSelectable)) {
      const selectedSubunit = selectionSubUnit(record);
      const key = selectedSubunit.key || '__unclassified__';
      const label = selectedSubunit.label || '미분류 소단원';
      const group = groups.get(key) || { key, label, order: selectedSubunit.order, count: 0, difficulty: { 하: 0, 중: 0, 상: 0, 미분류: 0 } };
      group.count += 1;
      group.difficulty[getDifficultyBucket(record)] += 1;
      groups.set(key, group);
    }
    return [...groups.values()].sort((a, b) => a.order - b.order || b.count - a.count || compareText(a.label, b.label));
  }

  function filterUnitRecords(records, filters = {}) {
    const source = Array.isArray(records) ? records : [];
    const subUnitKeys = new Set((filters.subUnitKeys || []).map(value => String(value || '').trim()).filter(Boolean));
    const problemTypeKeys = new Set((filters.problemTypeKeys || []).map(value => String(value || '').trim()).filter(Boolean));
    const templateKeys = new Set((filters.templateKeys || []).map(value => String(value || '').trim()).filter(Boolean));
    const conceptLabels = new Set((filters.conceptLabels || []).map(value => String(value || '').trim()).filter(Boolean));
    const approvedOnly = filters.approvedOnly === true;
    const difficultyBuckets = new Set((filters.difficultyBuckets || []).map(normalizeDifficulty));
    return source.filter(record => {
      if (filters.includeNonSelectable !== true && !isAutomaticSelectable(record)) return false;
      const subUnitKey = getSelectionSubUnitKey(record) || '__unclassified__';
      const problemTypeKey = getProblemTypeKey(record);
      const templateKey = getTemplateKey(record);
      const difficulty = getDifficultyBucket(record);
      if (subUnitKeys.size && !subUnitKeys.has(subUnitKey)) return false;
      if ((problemTypeKeys.size || templateKeys.size || conceptLabels.size) && !isProblemTypeSelectable(record)) return false;
      if (conceptLabels.size && !conceptLabels.has(getConceptLabel(record))) return false;
      if (problemTypeKeys.size && !problemTypeKeys.has(problemTypeKey)) return false;
      if (templateKeys.size && !templateKeys.has(templateKey)) return false;
      if (approvedOnly) {
        // Selected facets must be approved; with none selected, every recorded facet must be.
        const required = [];
        if (conceptLabels.size || (!problemTypeKeys.size && !templateKeys.size && getConceptLabel(record))) required.push('l3');
        if (problemTypeKeys.size || (!conceptLabels.size && !templateKeys.size && problemTypeKey)) required.push('pt');
        if (templateKeys.size || (!conceptLabels.size && !problemTypeKeys.size && templateKey)) required.push('tpl');
        if (!required.length || required.some(facet => getFacetStatus(record, facet) !== 'approved')) return false;
      }
      if (difficultyBuckets.size && !difficultyBuckets.has(difficulty)) return false;
      if (filters.includeUnclassified !== true && (subUnitKey === '__unclassified__' || difficulty === '미분류')) return false;
      return true;
    });
  }

  function normalizeCollectionSemester(value) {
    const normalized = String(value ?? '').trim().toLowerCase();
    return ['1', '2'].includes(normalized) ? normalized : '';
  }

  function normalizeCollectionExamType(value) {
    const normalized = String(value ?? '').trim().toLowerCase();
    if (normalized === 'mid' || normalized === '중간') return 'mid';
    if (normalized === 'final' || normalized === '기말') return 'final';
    return '';
  }

  function filterCollectionRecords(records, filters = {}) {
    const semester = normalizeCollectionSemester(filters.semester || filters.collectionSemester);
    const examType = normalizeCollectionExamType(filters.examType || filters.collectionExamType);
    return (Array.isArray(records) ? records : []).filter(record => {
      if (semester && getSemester(record) !== semester) return false;
      if (examType && getExamType(record) !== examType) return false;
      return true;
    });
  }

  function normalizeCollectionYearMode(value) {
    const mode = String(value || '').trim();
    if (mode === 'recent' || mode === 'recent3') return 'recentAvailable';
    if (mode === 'recent5') return 'recentAvailable';
    return ['exact', 'recentAvailable', 'range'].includes(mode) ? mode : 'exact';
  }

  function normalizeCollectionOptions(options = {}) {
    const yearModeInput = options.yearMode || options.collectionYearMode || '';
    const schoolKeys = [...new Set((Array.isArray(options.schoolKeys) ? options.schoolKeys : String(options.schoolKeys || '').split(','))
      .map(value => String(value || '').trim()).filter(Boolean))];
    const difficultyBuckets = [...new Set((Array.isArray(options.difficultyBuckets) ? options.difficultyBuckets : [])
      .map(normalizeDifficulty))];
    const yearMode = normalizeCollectionYearMode(yearModeInput);
    const requestedYear = normalizeExamYear(options.year || options.examYear);
    const recentCount = Math.max(1, Math.min(20, Number(options.yearCount || options.recentYearCount || (String(yearModeInput) === 'recent5' ? 5 : 3))));
    const yearFrom = normalizeExamYear(options.yearFrom || options.rangeYearFrom);
    const yearTo = normalizeExamYear(options.yearTo || options.rangeYearTo);
    const count = Math.max(0, Math.floor(Number(options.count || options.collectionCount || 0)));
    return {
      ...options,
      scopeMode: normalizeCollectionScopeMode(options.scopeMode || options.collectionScope),
      yearMode,
      year: requestedYear,
      yearCount: recentCount,
      yearFrom,
      yearTo,
      schoolKeys,
      subUnitKeys: Array.isArray(options.subUnitKeys) ? options.subUnitKeys : [],
      difficultyBuckets,
      semester: normalizeCollectionSemester(options.semester || options.collectionSemester),
      examType: normalizeCollectionExamType(options.examType || options.collectionExamType),
      includeUnclassified: options.includeUnclassified === true,
      outputMode: options.outputMode === 'combined' ? 'combined' : 'school',
      countMode: options.countMode === 'fixed' ? 'fixed' : 'all',
      count,
      target: Number(options.target || COMMON_SCOPE.targetQuestionsPerPaper),
      max: Number(options.max || COMMON_SCOPE.hardMaxQuestionsPerPaper)
    };
  }

  function isValidExamYear(year) {
    return Number.isInteger(year) && year >= 1900 && year <= 2200;
  }

  function resolveCollectionYearsBySchool(records, options = {}) {
    const normalized = normalizeCollectionOptions(options);
    const yearsBySchool = new Map();
    for (const record of filterCollectionRecords(records, normalized)) {
      const year = getExamYear(record);
      if (!isValidExamYear(year)) continue;
      const key = getSchoolKey(record) || '__unknown__';
      if (!yearsBySchool.has(key)) yearsBySchool.set(key, new Set());
      yearsBySchool.get(key).add(year);
    }

    const bySchool = {};
    const selected = new Set();
    for (const [schoolKey, yearSet] of yearsBySchool.entries()) {
      const available = [...yearSet].sort((a, b) => b - a);
      let years = available;
      if (normalized.yearMode === 'exact') {
        const exact = normalized.year || available[0] || 0;
        years = exact && available.includes(exact) ? [exact] : [];
      } else if (normalized.yearMode === 'recentAvailable') {
        years = available.slice(0, normalized.yearCount);
      } else if (normalized.yearMode === 'range') {
        const low = Math.min(normalized.yearFrom || 0, normalized.yearTo || normalized.yearFrom || 9999);
        const high = Math.max(normalized.yearFrom || 0, normalized.yearTo || normalized.yearFrom || 0);
        years = available.filter(year => year >= low && year <= high);
      }
      bySchool[schoolKey] = years;
      years.forEach(year => selected.add(year));
    }
    return {
      mode: normalized.yearMode,
      year: normalized.year || 0,
      yearCount: normalized.yearCount,
      yearFrom: normalized.yearFrom || 0,
      yearTo: normalized.yearTo || 0,
      bySchool,
      selectedYears: [...selected].sort((a, b) => b - a),
      availableYears: [...new Set(Object.values(bySchool).flatMap(years => years))].sort((a, b) => b - a)
    };
  }

  function getCollectionSelectionContext(records, profileOrId, options = {}) {
    const profile = getProfile(profileOrId || options.profile || options.profileId || 'h1');
    const normalized = normalizeCollectionOptions(options);
    const scoped = getCollectionScopeRecords(records, profile, normalized);
    const detailFiltered = filterCollectionRecords(filterUnitRecords(scoped, normalized), normalized);
    const requestedSchools = new Set(normalized.schoolKeys);
    const schoolFiltered = detailFiltered.filter(record => {
      const schoolKey = getSchoolKey(record) || '__unknown__';
      return !requestedSchools.size || requestedSchools.has(schoolKey);
    });
    const yearSelection = resolveCollectionYearsBySchool(schoolFiltered, normalized);
    const allowedYearsBySchool = new Map(Object.entries(yearSelection.bySchool).map(([key, years]) => [key, new Set(years)]));
    const candidates = dedupeRecords(schoolFiltered.filter(record => {
      const schoolKey = getSchoolKey(record) || '__unknown__';
      const years = allowedYearsBySchool.get(schoolKey);
      return Boolean(years && years.has(getExamYear(record)));
    }));
    return { profile, options: normalized, scoped, detailFiltered, schoolFiltered, candidates, yearSelection };
  }

  function getCollectionSchoolOptions(records, profileOrId, options = {}) {
    const profile = getProfile(profileOrId || options.profile || options.profileId || 'h1');
    const normalized = normalizeCollectionOptions({ ...options, schoolKeys: [] });
    const scoped = getCollectionScopeRecords(records, profile, normalized);
    const filtered = filterCollectionRecords(filterUnitRecords(scoped, normalized), normalized);
    const groups = new Map();
    for (const record of filtered) {
      const key = getSchoolKey(record) || '__unknown__';
      const group = groups.get(key) || { key, label: getSchoolLabel(record), count: 0, years: new Set() };
      group.count += 1;
      const year = getExamYear(record);
      if (isValidExamYear(year)) group.years.add(year);
      groups.set(key, group);
    }
    return [...groups.values()]
      .map(group => ({ ...group, years: [...group.years].sort((a, b) => b - a) }))
      .sort((a, b) => compareText(a.label, b.label) || compareText(a.key, b.key));
  }

  function getCollectionYearOptions(records, profileOrId, options = {}) {
    const profile = getProfile(profileOrId || options.profile || options.profileId || 'h1');
    const normalized = normalizeCollectionOptions({ ...options, schoolKeys: [] });
    const scoped = getCollectionScopeRecords(records, profile, normalized);
    const filtered = filterCollectionRecords(filterUnitRecords(scoped, normalized), normalized);
    return [...new Set(filtered.map(getExamYear).filter(isValidExamYear))].sort((a, b) => b - a);
  }

  function compareCollectionRecords(a, b) {
    const schoolDiff = compareText(getSchoolKey(a), getSchoolKey(b));
    if (schoolDiff) return schoolDiff;
    const yearDiff = compareNewestYear(a, b);
    if (yearDiff) return yearDiff;
    const periodOrder = { '1mid': 1, '1final': 2, '2mid': 3, '2final': 4 };
    const periodDiff = (periodOrder[getPeriod(a.sourceFile)] || 99) - (periodOrder[getPeriod(b.sourceFile)] || 99);
    if (periodDiff) return periodDiff;
    const sourceDiff = compareText(getSourceExamKey(a), getSourceExamKey(b));
    return sourceDiff || getQuestionNo(a) - getQuestionNo(b);
  }

  function selectBalancedCollectionRecords(records, requestedCount) {
    const limit = Math.max(0, Number(requestedCount || 0));
    if (!limit) return [];
    const bySchool = new Map();
    for (const record of dedupeRecords(records)) {
      const schoolKey = getSchoolKey(record) || '__unknown__';
      if (!bySchool.has(schoolKey)) bySchool.set(schoolKey, []);
      bySchool.get(schoolKey).push(record);
    }
    const schoolPools = [...bySchool.entries()]
      .sort((a, b) => compareText(getSchoolLabel(a[1][0]), getSchoolLabel(b[1][0])) || compareText(a[0], b[0]))
      .map(([schoolKey, schoolRecords]) => {
        const byYear = new Map();
        schoolRecords.sort(compareCollectionRecords).forEach(record => {
          const year = getExamYear(record);
          if (!byYear.has(year)) byYear.set(year, []);
          byYear.get(year).push(record);
        });
        return {
          schoolKey,
          groups: [...byYear.entries()].sort((a, b) => archive2Core.recencyRank(a[0]) - archive2Core.recencyRank(b[0])).map(([year, items]) => ({ year, items, index: 0 })),
          pointer: 0
        };
      });
    const selected = [];
    while (selected.length < limit) {
      let progressed = false;
      for (const pool of schoolPools) {
        if (selected.length >= limit) break;
        if (!pool.groups.length) continue;
        for (let attempt = 0; attempt < pool.groups.length; attempt += 1) {
          const group = pool.groups[pool.pointer % pool.groups.length];
          pool.pointer += 1;
          if (group.index >= group.items.length) continue;
          selected.push(group.items[group.index]);
          group.index += 1;
          progressed = true;
          break;
        }
      }
      if (!progressed) break;
    }
    return selected.sort(compareCollectionRecords);
  }

  function buildCollectionPapers(records, profileOrId, options = {}) {
    const context = getCollectionSelectionContext(records, profileOrId, options);
    const { candidates, options: normalized, yearSelection } = context;
    const selectedSchoolKeys = normalized.schoolKeys.length
      ? normalized.schoolKeys
      : [...new Set(context.schoolFiltered.map(record => getSchoolKey(record) || '__unknown__'))];
    const recordsBySchool = new Map();
    const selectedBySchool = new Map();
    for (const record of candidates) {
      const key = getSchoolKey(record) || '__unknown__';
      if (!recordsBySchool.has(key)) recordsBySchool.set(key, []);
      recordsBySchool.get(key).push(record);
    }
    for (const [key, items] of recordsBySchool.entries()) items.sort(compareCollectionRecords);
    const schoolLabel = schoolKey => getSchoolLabel((recordsBySchool.get(schoolKey) || context.schoolFiltered.filter(record => (getSchoolKey(record) || '__unknown__') === schoolKey))[0] || { school: schoolKey });
    selectedSchoolKeys.sort((a, b) => compareText(schoolLabel(a), schoolLabel(b)) || compareText(a, b));

    const paperGroups = [];
    let shortage = 0;
    if (normalized.outputMode === 'school') {
      for (const schoolKey of selectedSchoolKeys) {
        const schoolRecords = recordsBySchool.get(schoolKey) || [];
        const selected = normalized.countMode === 'fixed' ? schoolRecords.slice(0, normalized.count) : schoolRecords.slice();
        if (normalized.countMode === 'fixed' && schoolRecords.length) shortage += Math.max(0, normalized.count - selected.length);
        selectedBySchool.set(schoolKey, selected);
        const chunks = splitIntoPapers(selected, { target: normalized.target, max: normalized.max, compare: compareCollectionRecords });
        chunks.forEach((paperRecords, index) => paperGroups.push({
          records: paperRecords, schoolKey, school: getSchoolLabel(schoolRecords[0] || { school: schoolKey }), index: index + 1
        }));
      }
    } else {
      const selected = normalized.countMode === 'fixed'
        ? selectBalancedCollectionRecords(candidates, normalized.count)
        : candidates.slice().sort(compareCollectionRecords);
      if (normalized.countMode === 'fixed') shortage = Math.max(0, normalized.count - selected.length);
      selected.forEach(record => {
        const key = getSchoolKey(record) || '__unknown__';
        if (!selectedBySchool.has(key)) selectedBySchool.set(key, []);
        selectedBySchool.get(key).push(record);
      });
      const chunks = splitIntoPapers(selected, { target: normalized.target, max: normalized.max, compare: compareCollectionRecords });
      chunks.forEach((paperRecords, index) => paperGroups.push({ records: paperRecords, schoolKey: '', school: '학교 통합', index: index + 1 }));
    }

    const schools = selectedSchoolKeys.map(schoolKey => {
      const schoolRecords = recordsBySchool.get(schoolKey) || [];
      return {
        key: schoolKey,
        label: getSchoolLabel(schoolRecords[0] || { school: schoolKey }),
        candidateCount: schoolRecords.length,
        selectedCount: (selectedBySchool.get(schoolKey) || []).length,
        years: yearSelection.bySchool[schoolKey] || [],
        coverage: normalized.yearMode === 'recentAvailable'
          ? { selected: (yearSelection.bySchool[schoolKey] || []).length, requested: normalized.yearCount }
          : null,
        coverageLabel: normalized.yearMode === 'recentAvailable'
          ? `${(yearSelection.bySchool[schoolKey] || []).length}/${normalized.yearCount}개년`
          : ''
      };
    });
    const selectedCount = paperGroups.reduce((sum, paper) => sum + paper.records.length, 0);
    return {
      ok: selectedCount > 0,
      complete: selectedCount > 0 && shortage === 0,
      options: normalized,
      scopeUnits: getCollectionScopeUnits(context.profile, normalized),
      candidateCount: candidates.length,
      selectedCount,
      shortage,
      yearSelection,
      schools,
      records: candidates,
      papers: paperGroups,
      outputMode: normalized.outputMode
    };
  }

  function stableSelectionScore(record, seed) {
    return fnv1a(`${String(seed || 'unitpast-default')}|${getRecordIdentity(record)}`);
  }

  // Selection order: the newest school year first (RECENCY_POLICY: 2026, 2025, ...,
  // unknown years last); inside a year approved-metadata items first; then a
  // seed-stable random order. The sort keys are computed once per record, not once per comparison.
  function sortForSelection(records, seed) {
    const rows = records.map(record => ({
      record,
      recency: recencyRankOf(record),
      approved: isMetadataApproved(record) ? 0 : 1,
      score: stableSelectionScore(record, seed)
    }));
    rows.sort((a, b) =>
      a.recency - b.recency || a.approved - b.approved ||
      compareText(a.score, b.score) || compareRecords(a.record, b.record));
    return rows.map(row => row.record);
  }

  function dedupeRecords(records) {
    const seen = new Set();
    return (Array.isArray(records) ? records : []).filter(record => {
      const identity = getRecordIdentity(record);
      if (seen.has(identity)) return false;
      seen.add(identity);
      return true;
    });
  }

  function getAdjacentDifficultyBuckets(bucket) {
    const order = ['하', '중', '상'];
    const index = order.indexOf(normalizeDifficulty(bucket));
    if (index < 0) return [];
    return order
      .map((value, valueIndex) => ({ value, distance: Math.abs(valueIndex - index) }))
      .filter(item => item.distance > 0)
      .sort((a, b) => a.distance - b.distance)
      .map(item => item.value);
  }

  function selectionLimit(options = {}) {
    return Math.max(1, Number(options.maxCount || COMMON_SCOPE.hardMaxQuestionsPerPaper));
  }

  function selectRecords(records, options = {}) {
    const candidates = dedupeRecords(filterUnitRecords(records, {
      ...options,
      includeUnclassified: options.includeUnclassified === true
    }));
    const requestedCount = Math.max(0, Number(options.count || 0));
    const limit = selectionLimit(options);
    if (requestedCount > limit) {
      return {
        selected: [], candidates, requestedCount, selectedCount: 0,
        shortage: requestedCount, limit, limitExceeded: true, ok: false
      };
    }
    const selected = sortForSelection(candidates, options.seed).slice(0, requestedCount);
    return {
      selected,
      candidates,
      requestedCount,
      selectedCount: selected.length,
      shortage: Math.max(0, requestedCount - selected.length),
      ok: selected.length === requestedCount
    };
  }

  function selectByBlueprint(records, rows = [], options = {}) {
    const normalizedRows = (Array.isArray(rows) ? rows : []).filter(row => Number(row && row.count) > 0);
    const requestedCount = normalizedRows.reduce((sum, row) => sum + Math.max(0, Number(row.count || 0)), 0);
    const limit = selectionLimit(options);
    const pool = dedupeRecords(filterUnitRecords(records, {
      subUnitKeys: options.subUnitKeys || [],
      conceptLabels: options.conceptLabels || [],
      problemTypeKeys: options.problemTypeKeys || [],
      templateKeys: options.templateKeys || [],
      approvedOnly: options.approvedOnly === true,
      difficultyBuckets: options.allowAdjacentDifficulty ? [] : (options.difficultyBuckets || []),
      includeUnclassified: options.includeUnclassified === true
    }));
    if (requestedCount > limit) {
      return {
        selected: [], candidates: pool,
        rows: normalizedRows.map((row, index) => ({
          index,
          subUnitKey: String(row.subUnitKey || '').trim(),
          conceptLabel: String(row.conceptLabel || '').trim(),
          problemTypeKey: String(row.problemTypeKey || '').trim(),
          templateKey: String(row.templateKey || '').trim(),
          difficultyBucket: row.difficultyBucket ? normalizeDifficulty(row.difficultyBucket) : '',
          requestedCount: Math.max(0, Number(row.count || 0)), availableCount: 0,
          selectedCount: 0, shortage: Math.max(0, Number(row.count || 0)),
          fallbackDifficultyBuckets: [], relaxedCount: 0, ok: false
        })),
        requestedCount, selectedCount: 0, shortage: requestedCount,
        limit, limitExceeded: true, ok: false
      };
    }
    const used = new Set();
    const selected = [];
    const reports = [];
    normalizedRows.forEach((row, index) => {
      const requestedCount = Math.max(0, Number(row.count || 0));
      const rowSubUnitKeys = row.subUnitKeys || (row.subUnitKey ? [row.subUnitKey] : []);
      const rowConceptLabels = row.conceptLabels || (row.conceptLabel ? [row.conceptLabel] : []);
      const rowProblemTypeKeys = row.problemTypeKeys || (row.problemTypeKey ? [row.problemTypeKey] : []);
      const rowTemplateKeys = row.templateKeys || (row.templateKey ? [row.templateKey] : []);
      const rowDifficultyBuckets = row.difficultyBuckets || (row.difficultyBucket ? [row.difficultyBucket] : []);
      const hasRowDifficulty = rowDifficultyBuckets.length > 0;
      const strictBuckets = hasRowDifficulty ? rowDifficultyBuckets : (options.difficultyBuckets || []);
      const rowCandidates = dedupeRecords(filterUnitRecords(pool, {
        subUnitKeys: rowSubUnitKeys,
        conceptLabels: rowConceptLabels,
        problemTypeKeys: rowProblemTypeKeys,
        templateKeys: rowTemplateKeys,
        difficultyBuckets: strictBuckets,
        includeUnclassified: options.includeUnclassified === true
      })).filter(record => !used.has(getRecordIdentity(record)));
      let availableCandidates = rowCandidates;
      const fallbackDifficultyBuckets = [];
      if (options.allowAdjacentDifficulty && hasRowDifficulty && rowCandidates.length < requestedCount) {
        const fallbackBuckets = rowDifficultyBuckets.length === 1 ? getAdjacentDifficultyBuckets(rowDifficultyBuckets[0]) : [];
        for (const bucket of fallbackBuckets) {
          if (availableCandidates.length >= requestedCount) break;
          const fallback = dedupeRecords(filterUnitRecords(pool, {
            subUnitKeys: rowSubUnitKeys,
            conceptLabels: rowConceptLabels,
            problemTypeKeys: rowProblemTypeKeys,
            templateKeys: rowTemplateKeys,
            difficultyBuckets: [bucket],
            includeUnclassified: options.includeUnclassified === true
          })).filter(record => !used.has(getRecordIdentity(record)) && !availableCandidates.some(item => getRecordIdentity(item) === getRecordIdentity(record)));
          if (fallback.length) {
            fallbackDifficultyBuckets.push(bucket);
            availableCandidates = availableCandidates.concat(fallback);
          }
        }
      }
      const picked = sortForSelection(availableCandidates, `${options.seed || 'unitpast-default'}|row-${index}`).slice(0, requestedCount);
      picked.forEach(record => { used.add(getRecordIdentity(record)); selected.push(record); });
      const relaxedCount = picked.filter(record => hasRowDifficulty && !rowDifficultyBuckets.includes(getDifficultyBucket(record))).length;
      reports.push({
        index,
        subUnitKey: String(row.subUnitKey || '').trim(),
        conceptLabel: String(row.conceptLabel || '').trim(),
        problemTypeKey: String(row.problemTypeKey || '').trim(),
        templateKey: String(row.templateKey || '').trim(),
        difficultyBucket: row.difficultyBucket ? normalizeDifficulty(row.difficultyBucket) : '',
        requestedCount,
        availableCount: availableCandidates.length,
        selectedCount: picked.length,
        shortage: Math.max(0, requestedCount - picked.length),
        fallbackDifficultyBuckets,
        relaxedCount,
        ok: picked.length === requestedCount
      });
    });
    return {
      selected,
      candidates: pool,
      rows: reports,
      requestedCount,
      selectedCount: selected.length,
      shortage: reports.reduce((sum, row) => sum + row.shortage, 0),
      limit,
      limitExceeded: false,
      ok: reports.every(row => row.ok)
    };
  }

  function normalizeClassifiedRecord(record, unit, profile) {
    const subUnitKey = getSubUnitKey(record);
    const subUnitParentKey = getSubUnitParentKey(record);
    const safeSubUnitKey = isSubUnitInParentScope(subUnitKey, subUnitParentKey) ? subUnitKey : '';
    return {
      ...record,
      sourceFile: normalizePath(record.sourceFile || record._sourceFile),
      sourceQuestionNo: getQuestionNo(record),
      questionUid: getQuestionUid(record),
      subUnitParentKey,
      subUnitKey: safeSubUnitKey,
       subUnit: safeSubUnitKey ? getSubUnitLabel(record) : '',
      difficultyBucket: getDifficultyBucket(record),
      // 기존 3단계 표기와 분리한다. 메타에 정수 판정이 없으면 같은 원문에서 읽은 값만 쓴다.
      difficultyStep: getDifficultyStep(record) || parseNumericStep(record.sourceDifficultyBucket),
      legacyDifficultyLabel: getLegacyDifficultyLabel(record),
      problemTypeKey: getProblemTypeKey(record),
      templateKey: getTemplateKey(record),
      L3: getProblemTypeLabel(record),
      L4: getTemplateLabel(record),
      defaultSelectable: isDefaultSelectable(record),
      generalUseEligible: isGeneralUseEligible(record),
      metaFoundationOwnedScope: record.metaFoundationOwnedScope === true,
      metaFoundationTaxonomyValid: record.metaFoundationTaxonomyValid === true,
      mappedUnitKey: unit.key,
      mappedUnit: unit.name,
      mappedCourse: unit.course,
      mappedGrade: profile.grade
    };
  }

  function splitOversizedGroup(group, max) {
    if (group.length <= max) return [group];
    const chunks = [];
    for (let i = 0; i < group.length; i += max) chunks.push(group.slice(i, i + max));
    return chunks;
  }

  function splitIntoPapers(records, options = {}) {
    const target = Number(options.target || COMMON_SCOPE.targetQuestionsPerPaper);
    const max = Number(options.max || COMMON_SCOPE.hardMaxQuestionsPerPaper);
    if (!(target > 0 && max >= target)) throw new Error('invalid paper split limits');
    const comparator = typeof options.compare === 'function' ? options.compare : compareRecords;
    const sorted = [...records].sort(comparator);
    const grouped = [];
    for (const record of sorted) {
      const file = normalizePath(record.sourceFile);
      const last = grouped[grouped.length - 1];
      if (last && last[0].sourceFile === file) last.push(record);
      else grouped.push([record]);
    }
    const atomicGroups = grouped.flatMap(group => splitOversizedGroup(group, max));
    const papers = [];
    let current = [];
    const flush = () => { if (current.length) papers.push(current); current = []; };
    for (const group of atomicGroups) {
      if (!current.length) { current = [...group]; continue; }
      const combined = current.length + group.length;
      const keepTogether = combined <= max && Math.abs(target - combined) <= Math.abs(target - current.length);
      if (combined <= target || keepTogether) current.push(...group);
      else { flush(); current = [...group]; }
    }
    flush();
    return papers;
  }

  // Papers of one unit for a difficulty-step selection (default: every step). User decision 2026-11-10:
  // the newest year always comes first, so the selected records are first cut into papers in recency
  // order (compareRecords: newest year, then exam period; target / hard max, one exam kept together),
  // which makes paper 1 the newest exams. Only then is each paper ordered step 1 -> 5 -> 단계 미지정
  // (legacy 하 -> 중 -> 상 -> 없음 inside it) so the step headings (sections) stay per paper.
  function buildStepPapers(unit, records, scope, options = {}) {
    const tokens = normalizeStepSelection(options.difficultySteps);
    const selected = tokens.length ? records.filter(record => tokens.includes(getStepToken(record))) : records;
    const split = splitIntoPapers(selected, {
      target: options.target || scope.targetQuestionsPerPaper,
      max: options.max || scope.hardMaxQuestionsPerPaper,
      compare: compareRecords
    }).map(paperRecords => [...paperRecords].sort(compareStepRecords));
    const label = stepSelectionLabel(tokens);
    const base = label ? `${unit.name} · ${label}` : unit.name;
    return split.map((paperRecords, index) => ({
      index: index + 1,
      title: split.length === 1 ? base : `${base} · 문제지 ${index + 1}`,
      count: paperRecords.length,
      sourceCount: new Set(paperRecords.map(record => record.sourceFile)).size,
      records: paperRecords,
      stepGrouped: true,
      difficultySteps: tokens,
      stepSummary: summarizeSteps(paperRecords),
      sections: buildStepSections(paperRecords),
      snapshotKey: buildSnapshotKey(unit.key, paperRecords, scope, { difficultySteps: tokens })
    }));
  }

  function buildUnitPapers(unit, options = {}) {
    if (!unit || !Array.isArray(unit.selectableRecords)) return [];
    return buildStepPapers(unit, unit.selectableRecords, options.scope || unit.paperScope || COMMON_SCOPE, options);
  }

  // ---- 여러 단원 x 여러 단계 선택 (단원 x 단계 표) ----------------------------------------------------
  // User decision 2026-11-10: teachers pick many units and difficulty steps at once. Default = every
  // question of the chosen cells; "칸마다 N문항" takes at most N per cell and a cell with fewer questions
  // simply gives what it has (reported in `shortages`, never an error). One question is used once.
  const SELECTION_ORDERS = Object.freeze(['recent', 'unit', 'step']);
  const DEFAULT_SELECTION_SEED = 'unitpast-grid-v1';

  function normalizeStepCell(value) {
    if (value === null || value === undefined || value === '') return STEP_NONE;
    const text = String(value).trim();
    if (STEP_TOKENS.includes(text)) return text;
    if (/^(?:none|unknown)$/i.test(text)) return STEP_NONE;
    return null;
  }

  // ---- 유형 거르기 (단원별 기출 표의 "유형" 패널) ----
  // 한 문항의 유형은 problemTypeKey다. 키나 이름이 없거나 유형 연결이 끊긴(isProblemTypeSelectable 거짓) 문항은 모두
  // "유형 미지정"(NO_TYPE_KEY)으로 본다. 중학교는 유형 채움이 7~16%라 미지정이 대부분이므로 선택지로 반드시 둔다.
  // 거르기는 "뺄 유형 목록"(excluded)으로 표현한다: 기본(빈 목록)은 전부이고, 고른 단원이 바뀌어도 새 유형은 켜진 채 나타난다.
  // filterUnitRecords는 미지정 문항을 빼므로 쓰지 않는다.
  const NO_TYPE_KEY = '__none__';

  function getFilterTypeKey(record) {
    const key = getProblemTypeKey(record);
    return key && getProblemTypeLabel(record) && isProblemTypeSelectable(record) ? key : NO_TYPE_KEY;
  }

  function normalizeExcludedTypeKeys(input) {
    return [...new Set((Array.isArray(input) ? input : input instanceof Set ? [...input] : [])
      .map(value => String(value || '').trim()).filter(Boolean))].sort();
  }

  // (record) => boolean. 빼는 유형이 없으면 null(거르지 않음).
  function createTypeFilter(excluded) {
    const keys = new Set(normalizeExcludedTypeKeys(excluded));
    return keys.size ? record => !keys.has(getFilterTypeKey(record)) : null;
  }

  // 유형 패널의 선택지: { options: [{ key, label, count }] (많은 순), noneCount, total }.
  function getTypeFilterOptions(records) {
    const groups = new Map();
    let noneCount = 0;
    let total = 0;
    for (const record of Array.isArray(records) ? records : []) {
      total += 1;
      const key = getFilterTypeKey(record);
      if (key === NO_TYPE_KEY) { noneCount += 1; continue; }
      const group = groups.get(key) || { key, label: getProblemTypeLabel(record), count: 0 };
      group.count += 1;
      groups.set(key, group);
    }
    return { options: [...groups.values()].sort((a, b) => b.count - a.count || compareText(a.label, b.label)), noneCount, total };
  }

  // ---- 출처 거르기 (단원별 기출 표의 "조건 줄": 학교·연도·시험·학기) ----
  // 사용자 결정 2026-11-16: 학교별·연도별로 단원별 기출을 뽑아 "그 학교 시험이 전체적으로 어떤 모양인지" 학생이 알 수 있게 한다.
  // 옛 모아뽑기의 계산 규칙을 그대로 쓴다(학교·연도·학기·중간/기말, "최근 N년"은 학교마다 자료가 있는 최신 N개 연도).
  // 조건이 하나도 없으면 active=false이고 keep=null이라 표·문제지가 조건을 모르던 때와 같다.
  const SOURCE_YEAR_MODES = Object.freeze(['all', 'recent', 'range']);

  function normalizeSourceOptions(input) {
    const source = input && typeof input === 'object' ? input : {};
    const rawSchools = Array.isArray(source.schoolKeys) ? source.schoolKeys : source.schoolKeys instanceof Set ? [...source.schoolKeys] : String(source.schoolKeys || '').split(',');
    const schoolKeys = [...new Set(rawSchools.map(value => String(value || '').trim()).filter(Boolean))].sort();
    let yearMode = SOURCE_YEAR_MODES.includes(source.yearMode) ? source.yearMode : 'all';
    const yearCount = Number(source.yearCount) === 5 ? 5 : 3;
    const toYear = value => (Number(value) ? normalizeExamYear(value) : 0);
    let yearFrom = toYear(source.yearFrom);
    let yearTo = toYear(source.yearTo);
    if (!isValidExamYear(yearFrom)) yearFrom = 0;
    if (!isValidExamYear(yearTo)) yearTo = 0;
    if (yearMode === 'range') {
      if (!yearFrom && !yearTo) yearMode = 'all';
      else {
        if (!yearFrom) yearFrom = yearTo;
        if (!yearTo) yearTo = yearFrom;
        if (yearFrom > yearTo) [yearFrom, yearTo] = [yearTo, yearFrom];
      }
    } else { yearFrom = 0; yearTo = 0; }
    return {
      schoolKeys, yearMode, yearCount: yearMode === 'recent' ? yearCount : 3, yearFrom, yearTo,
      examType: normalizeCollectionExamType(source.examType), semester: normalizeCollectionSemester(source.semester),
      // 학교를 2곳 이상 골랐을 때만 뜻이 있다: 'school' = 학교마다 따로 권, 'mixed' = 한 권으로 섞기.
      group: source.group === 'school' && schoolKeys.length >= 2 ? 'school' : 'mixed'
    };
  }

  // 같은 조건이면 같은 문자열, 조건이 없으면 ''. 권의 snapshotKey와 표 숫자 저장에 쓴다.
  function sourceOptionsKey(options) {
    const o = normalizeSourceOptions(options);
    const parts = [];
    if (o.schoolKeys.length) parts.push(`s=${o.schoolKeys.join(',')}`);
    if (o.yearMode === 'recent') parts.push(`y=r${o.yearCount}`);
    else if (o.yearMode === 'range') parts.push(`y=${o.yearFrom}-${o.yearTo}`);
    if (o.examType) parts.push(`x=${o.examType}`);
    if (o.semester) parts.push(`m=${o.semester}`);
    return parts.join(';');
  }

  function sourcePeriodText(options) {
    const o = normalizeSourceOptions(options);
    return [o.semester ? `${o.semester}학기` : '', o.examType ? (o.examType === 'mid' ? '중간고사' : '기말고사') : ''].filter(Boolean).join(' ');
  }

  function sourceYearText(options) {
    const o = normalizeSourceOptions(options);
    if (o.yearMode === 'recent') return `최근 ${o.yearCount}년`;
    if (o.yearMode === 'range') return o.yearFrom === o.yearTo ? `${o.yearFrom}년` : `${o.yearFrom}~${o.yearTo}년`;
    return '';
  }

  // universe: 그 학년의 문항 전부(보통 모든 단원의 selectableRecords). "최근 N년"은 그 학교의 (학기·시험을 거른 뒤) 자료가 있는 최신 N개 연도다.
  // 반환: { active, options, key, keep(record) | null, yearsOf(schoolKey) }
  function createSourceFilter(universe, input) {
    const options = normalizeSourceOptions(input);
    const key = sourceOptionsKey(options);
    const active = Boolean(key);
    if (!active) return { active: false, options, key: '', keep: null, yearsOf: () => [] };
    const schools = new Set(options.schoolKeys);
    const periodOk = record => (!options.semester || getSemester(record) === options.semester) && (!options.examType || getExamType(record) === options.examType);
    const schoolOf = record => getSchoolKey(record) || '__unknown__';
    let allowed = null;
    if (options.yearMode === 'recent') {
      const yearsBySchool = new Map();
      for (const record of Array.isArray(universe) ? universe : []) {
        if (!periodOk(record)) continue;
        const year = getExamYear(record);
        if (!isValidExamYear(year)) continue;
        const school = schoolOf(record);
        if (!yearsBySchool.has(school)) yearsBySchool.set(school, new Set());
        yearsBySchool.get(school).add(year);
      }
      allowed = new Map([...yearsBySchool].map(([school, years]) => [school, new Set([...years].sort((a, b) => b - a).slice(0, options.yearCount))]));
    }
    const yearOk = record => {
      if (options.yearMode === 'all') return true;
      const year = getExamYear(record);
      if (!isValidExamYear(year)) return false;
      if (options.yearMode === 'range') return year >= options.yearFrom && year <= options.yearTo;
      const years = allowed.get(schoolOf(record));
      return Boolean(years && years.has(year));
    };
    return {
      active, options, key,
      keep: record => periodOk(record) && (!schools.size || schools.has(schoolOf(record))) && yearOk(record),
      yearsOf: schoolKey => (allowed && allowed.get(schoolKey) ? [...allowed.get(schoolKey)].sort((a, b) => b - a) : [])
    };
  }

  // 학교 고르기 목록: 그 학년에 기출이 있는 학교와 (학교를 뺀 나머지 조건으로 센) 문항 수, 문항이 많은 학교부터.
  function getSourceSchoolOptions(universe, input) {
    const filter = createSourceFilter(universe, { ...normalizeSourceOptions(input), schoolKeys: [] });
    const groups = new Map();
    for (const record of Array.isArray(universe) ? universe : []) {
      const school = getSchool(record);
      if (!school) continue;
      const schoolKey = getSchoolKey(record);
      const group = groups.get(schoolKey) || { key: schoolKey, label: school, count: 0, total: 0, years: new Set() };
      group.total += 1;
      if (!filter.keep || filter.keep(record)) {
        group.count += 1;
        const year = getExamYear(record);
        if (isValidExamYear(year)) group.years.add(year);
      }
      groups.set(schoolKey, group);
    }
    return [...groups.values()]
      .map(group => ({ ...group, years: [...group.years].sort((a, b) => b - a) }))
      .sort((a, b) => b.count - a.count || compareText(a.label, b.label) || compareText(a.key, b.key));
  }

  // ---- 출처 등급(기출 → 유사 → 유형은행 → 문제집 → 교과서) ----
  // 기본 풀은 학교 기출(original)이다. 그 밖의 등급은 unit.supplementRecords에 따로 두고, 화면이 options.pool을 넘길 때만 쓴다.
  //   pool = { mode: 'fill' | 'mix', tiers: ['similar', 'types', 'workbook', 'textbook'] 중 켠 것, fillTo: 숫자 }
  //   fill: 기출을 먼저 다 쓰고 모자란 만큼만 다음 등급에서 차례로 채운다(칸마다 N문항이면 칸마다, 있는 만큼 전부면 문제지 fillTo문항까지).
  //   mix:  켠 등급을 기출과 한 풀로 섞어 고른다.
  const SOURCE_TIERS = Object.freeze(['original', 'similar', 'types', 'workbook', 'textbook']);
  const SUPPLEMENT_TIERS = Object.freeze(SOURCE_TIERS.slice(1));
  const SOURCE_TIER_LABELS = Object.freeze({ original: '기출', similar: '유사', types: '유형', workbook: '문제집', textbook: '교과서' });
  const WORKBOOK_PREFIXES = Object.freeze(['textbooks/백발백중']);
  const POOL_FILL_TO_DEFAULT = 20;
  function getSourceTier(record) {
    const file = normalizePath(record && (record.sourceFile || record._sourceFile));
    if (file.startsWith('original/')) return 'original';
    if (file.startsWith('similar/')) return 'similar';
    if (file.startsWith('types/')) return 'types';
    if (file.startsWith('textbooks/')) return WORKBOOK_PREFIXES.some(prefix => file.startsWith(prefix)) ? 'workbook' : 'textbook';
    return '';
  }
  // 교재 폴더(textbooks/<출판사>_<과목>)의 과목 이름 -> 쓰는 학년. 모르는 과목은 어느 학년에도 넣지 않는다(받지 않는다).
  const TEXTBOOK_SUBJECT_GRADES = Object.freeze([
    [/공통수학/, ['고1']],
    [/대수|미적분|확률과\s*통계|기하|수학\s*(I|Ⅰ|II|Ⅱ)/, ['고2', '고3']],
    [/중\s*1|중학\s*수학\s*1/, ['중1']], [/중\s*2|중학\s*수학\s*2/, ['중2']], [/중\s*3|중학\s*수학\s*3/, ['중3']]
  ]);
  function profileGrades(profile) { return isHighSemanticProfile(profile) ? ['고2', '고3'] : [profile.grade]; }
  function textbookGrades(path) {
    const folder = String(path.split('/')[1] || '');
    const subject = folder.slice(folder.indexOf('_') + 1);
    const hit = TEXTBOOK_SUBJECT_GRADES.find(([pattern]) => pattern.test(subject));
    return hit ? hit[1] : [];
  }
  // 그 학년 단원표에 보충으로 들어갈 파일인가(파일 이름만 보고: 샤드를 고를 때도 쓴다). 유사·유형은행은 기출과 같은 학년 폴더,
  // 교재는 폴더의 과목 이름으로 학년을 정한다(다른 학년 교재 샤드를 받지 않게).
  function isSupplementFileInScope(file, profileOrId) {
    const profile = getProfile(profileOrId);
    const path = normalizePath(file);
    const tier = getSourceTier({ sourceFile: path });
    if (!tier || tier === 'original') return false;
    if (tier === 'workbook' || tier === 'textbook') return textbookGrades(path).some(grade => profileGrades(profile).includes(grade));
    const prefixes = profile.scope.sourcePrefixes || [profile.scope.sourcePrefix];
    return prefixes.some(prefix => path.startsWith(String(prefix).replace(/^original\//, `${tier}/`)));
  }
  function isSupplementInScope(record, profileOrId) {
    const profile = getProfile(profileOrId);
    const file = record && (record.sourceFile || record._sourceFile);
    if (!isSupplementFileInScope(file, profile)) return false;
    const tier = getSourceTier(record);
    if (tier !== 'workbook' && tier !== 'textbook') return true;
    const grade = String(record.grade || '').trim();
    return grade === profile.grade || (isHighSemanticProfile(profile) && (grade === '고2' || grade === '고3'));
  }
  // 원본–유사 짝: 같은 시험 같은 번호. 유사 파일 이름 끝의 _유사(_유사2 …)를 떼면 원본 파일과 같다.
  // 같은 시험이 "…_기하.js"와 "…_기하_기출.js" 두 파일로 들어온 경우도 끝의 _기출을 떼어 같은 짝으로 본다(같은 문항이 두 번 나오지 않게).
  function getPairKey(record) {
    const file = normalizePath(record && (record.sourceFile || record._sourceFile));
    const tier = getSourceTier({ sourceFile: file });
    if (tier !== 'original' && tier !== 'similar') return '';
    const no = getQuestionNo(record);
    if (!no) return '';
    return `${file.replace(/^(original|similar)\//, '').replace(/_유사\d*(?=\.js$)/, '').replace(/_기출(?=\.js$)/, '')}#${no}`;
  }
  // 겹치지 않게 할 유형 키: TPL, 없으면 PT. 둘 다 없으면 ''(뒤로 보낸다).
  function getVarietyTypeKey(record) {
    const tpl = getTemplateKey(record);
    if (tpl) return `tpl:${tpl}`;
    const pt = getProblemTypeKey(record);
    return pt ? `pt:${pt}` : '';
  }
  function normalizePoolOptions(input) {
    if (!input || typeof input !== 'object') return null;
    if (input.mode === 'textbook' || input.mode === 'practice') {
      return { mode: input.mode, tiers: input.mode === 'textbook' ? ['textbook'] : ['textbook', 'similar'] };
    }
    const tiers = SUPPLEMENT_TIERS.filter(tier => (Array.isArray(input.tiers) ? input.tiers : input.tiers instanceof Set ? [...input.tiers] : []).includes(tier));
    if (!tiers.length) return null;
    const fillTo = Math.floor(Number(input.fillTo));
    return { mode: input.mode === 'mix' ? 'mix' : 'fill', tiers, fillTo: Number.isFinite(fillTo) && fillTo >= 1 ? fillTo : POOL_FILL_TO_DEFAULT };
  }
  // 문제지 한 권의 다양화 상태: 이미 넣은 유형·연도·짝.
  function createVarietyState() { return { types: new Map(), years: new Map(), pairs: new Set() }; }
  function noteVariety(state, record) {
    const type = getVarietyTypeKey(record);
    if (type) state.types.set(type, (state.types.get(type) || 0) + 1);
    const year = getExamYear(record) || 0;
    state.years.set(year, (state.years.get(year) || 0) + 1);
    const pair = getPairKey(record);
    if (pair) state.pairs.add(pair);
  }
  // 고를 순서(앞에서부터 뽑는다): 원본–유사 짝이 이미 들어간 문항은 뺀다. 그다음 ① 유형이 있는 문항 먼저 ② 덜 쓴 유형
  // ③ 덜 쓴 연도(연도를 고르게 돌려 뽑기: 한 바퀴 안에서는 최신 연도부터) ④ seed 순으로 고르고, 같은 유형 안에서는 덜 쓴 연도 → 최신 연도 → seed.
  // isLast(record): 뒤로 보낼 문항(이미 준 문항). 앞쪽 limit개만 꼼꼼히 고르고 나머지는 같은 기준의 정렬로 붙인다.
  function orderForVariety(records, options = {}) {
    const base = options.state || createVarietyState();
    const state = { types: new Map(base.types), years: new Map(base.years), pairs: new Set(base.pairs) };
    const seed = options.seed || DEFAULT_SELECTION_SEED;
    const isLast = typeof options.isLast === 'function' ? options.isLast : null;
    const limit = Number.isFinite(options.limit) ? Math.max(0, options.limit) : Infinity;
    let rows = (Array.isArray(records) ? records : []).map(record => ({
      record, type: getVarietyTypeKey(record), year: getExamYear(record) || 0, pair: getPairKey(record),
      last: isLast && isLast(record) ? 1 : 0, recency: recencyRankOf(record), approved: isMetadataApproved(record) ? 0 : 1, score: stableSelectionScore(record, seed)
    }));
    const out = [];
    const better = (a, b, typeUseA, typeUseB) =>
      a.last - b.last || (a.type ? 0 : 1) - (b.type ? 0 : 1) || typeUseA - typeUseB ||
      (state.years.get(a.year) || 0) - (state.years.get(b.year) || 0) || a.recency - b.recency || a.approved - b.approved || compareText(a.score, b.score);
    while (rows.length && out.length < limit) {
      rows = rows.filter(row => !row.pair || !state.pairs.has(row.pair));
      if (!rows.length) break;
      let best = rows[0];
      for (const row of rows) if (better(row, best, state.types.get(row.type) || 0, state.types.get(best.type) || 0) < 0) best = row;
      if (best.type) {
        for (const row of rows) {
          if (row.type !== best.type || row.last !== best.last) continue;
          const diff = (state.years.get(row.year) || 0) - (state.years.get(best.year) || 0) || row.recency - best.recency || row.approved - best.approved || compareText(row.score, best.score);
          if (diff < 0) best = row;
        }
      }
      out.push(best.record);
      noteVariety(state, best.record);
      rows = rows.filter(row => row !== best);
    }
    if (rows.length) {
      rows.sort((a, b) => a.last - b.last || (a.type ? 0 : 1) - (b.type ? 0 : 1) || a.recency - b.recency || a.approved - b.approved || compareText(a.score, b.score));
      out.push(...rows.map(row => row.record));
    }
    return out;
  }
  // 한 칸의 등급별 후보: { original: [...], similar: [...], ... } (켠 등급만).
  function poolTiersOf(unit, pool, keep) {
    const out = { original: (Array.isArray(unit && unit.selectableRecords) ? unit.selectableRecords : []).filter(keep) };
    if (!pool) return out;
    const extra = Array.isArray(unit && unit.supplementRecords) ? unit.supplementRecords : [];
    if (pool.mode === 'textbook' || pool.mode === 'practice') {
      out.original = [];
      const books = extra.filter(record => record.sourceTier === 'textbook');
      out.textbook = books.filter(keep);
      if (pool.mode === 'practice') {
        const templates = new Set(books.map(getTemplateKey).filter(Boolean));
        out.similar = extra.filter(record => record.sourceTier === 'similar' && templates.has(getTemplateKey(record)) && keep(record));
      }
      return out;
    }
    for (const tier of pool.tiers) out[tier] = extra.filter(record => record.sourceTier === tier && keep(record));
    return out;
  }

  // Cell counts per unit: { [unitKey]: { 1..5, none, total, children?: { [childKey]: { 1..5, none, total } } } }. Computed per
  // grade by the screen (never inside a render), from the units' automatically selectable records.
  // options.childOf(record, unit) -> childKey ('' = no child): adds the per-중단원/소단원 rows (Archive2UnitTree).
  // options.excludedTypeKeys: records of an excluded 유형 are not counted (same rule as buildSelectionPapers).
  // options.sourceFilter: createSourceFilter(...) 결과. 학교·연도·시험·학기 조건에 맞는 문항만 센다(조건이 없으면 모르는 척한다).
  function countGrid(units, options = {}) {
    const childOf = typeof options.childOf === 'function' ? options.childOf : null;
    const typeKeep = createTypeFilter(options.excludedTypeKeys);
    const sourceKeep = !['textbook', 'practice'].includes(options.pool?.mode) && options.sourceFilter?.active ? options.sourceFilter.keep : null;
    const keep = typeKeep && sourceKeep ? record => typeKeep(record) && sourceKeep(record) : typeKeep || sourceKeep;
    // options.pool(normalizePoolOptions)이 있으면 켠 등급의 보충 문항도 센다: 칸 숫자(1..5, none, total)는 쓸 수 있는 전부,
    // extra는 그중 기출이 아닌 수, bySource는 등급별 수(단원 줄 표시용). pool이 없으면 extra·bySource 없이 이전과 같다.
    const pool = normalizePoolOptions(options.pool);
    const blank = () => ({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, [STEP_NONE]: 0, total: 0, ...(pool ? { extra: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, [STEP_NONE]: 0, total: 0 }, bySource: {} } : {}) });
    const grid = {};
    const add = (row, token, tier) => {
      row[token] += 1;
      row.total += 1;
      if (!pool) return;
      row.bySource[tier] = (row.bySource[tier] || 0) + 1;
      if (tier !== 'original') { row.extra[token] += 1; row.extra.total += 1; }
    };
    for (const unit of Array.isArray(units) ? units : []) {
      const row = blank();
      const children = childOf ? {} : null;
      const tiers = poolTiersOf(unit, pool, record => !keep || keep(record));
      for (const [tier, records] of Object.entries(tiers)) {
        for (const record of records) {
          const token = getStepToken(record);
          add(row, token, tier);
          if (children) {
            const childKey = childOf(record, unit);
            if (childKey) add(children[childKey] || (children[childKey] = blank()), token, tier);
          }
        }
      }
      if (children) row.children = children;
      grid[unit.key] = row;
    }
    return grid;
  }

  function selectionStepLabel(tokens) {
    const list = STEP_TOKENS.filter(token => tokens.includes(token));
    if (!list.length) return '';
    if (list.length === STEP_TOKENS.length) return '전체 단계';
    const numeric = list.filter(token => token !== STEP_NONE).map(Number);
    let text = '';
    if (numeric.length === 1) text = `${numeric[0]}단계`;
    else if (numeric.length > 1) {
      const contiguous = numeric[numeric.length - 1] - numeric[0] + 1 === numeric.length;
      text = contiguous ? `${numeric[0]}~${numeric[numeric.length - 1]}단계` : `${numeric.join('·')}단계`;
    }
    if (list.includes(STEP_NONE)) text = text ? `${text} · ${STEP_LABEL_NONE}` : STEP_LABEL_NONE;
    return text;
  }

  function selectionUnitLabel(unitNames) {
    if (unitNames.length <= 1) return unitNames[0] || '';
    return `${unitNames[0]} 외 ${unitNames.length - 1}단원`;
  }

  // Headings of a paper built from several units. `primary: 'unit'` = unit heading (level 1) with the
  // step as sub heading; `primary: 'step'` = step heading with the unit as sub heading. A one-unit
  // selection has no unit heading (same look as buildStepSections).
  function buildSelectionSections(records, options = {}) {
    const list = Array.isArray(records) ? records : [];
    const primaryUnit = options.primary === 'unit';
    const showUnit = options.showUnit !== false;
    const nameOf = options.unitNames instanceof Map ? options.unitNames : new Map();
    const sections = [];
    let prevUnit = null;
    let prevToken = null;
    let prevLegacy = null;
    list.forEach((record, index) => {
      const unitKey = String(record.mappedUnitKey || '');
      const token = getStepToken(record);
      const uid = getQuestionUid(record);
      const unitTitle = nameOf.get(unitKey) || String(record.mappedUnit || '') || unitKey;
      const push = (title, level) => sections.push({ at: index, uid, title, level });
      const first = prevUnit === null;
      const unitChanged = unitKey !== prevUnit;
      const tokenChanged = token !== prevToken;
      if (primaryUnit && showUnit) {
        if (first || unitChanged) push(unitTitle, 1);
        if (first || unitChanged || tokenChanged) push(stepTokenLabel(token), 2);
      } else if (primaryUnit) {
        if (first || tokenChanged) push(stepTokenLabel(token), 1);
      } else {
        if (first || tokenChanged) push(stepTokenLabel(token), 1);
        if (showUnit && (first || tokenChanged || unitChanged)) push(unitTitle, 2);
      }
      if (token === STEP_NONE) {
        const legacy = getLegacyDifficultyLabel(record);
        if (first || tokenChanged || unitChanged || legacy !== prevLegacy) push(`기존 분류: ${legacy}`, 2);
        prevLegacy = legacy;
      } else prevLegacy = null;
      prevUnit = unitKey;
      prevToken = token;
    });
    return sections;
  }

  // selection: [{ unitKey, step, childKey? }] (step 1..5, or 'none' / null / 'UNKNOWN' = 단계 미지정).
  //   childKey = 그 단원의 중단원(중등) / 소단원 묶음(고등) 하나만(Archive2UnitTree가 정한 키). 없으면 단원 전체.
  //   단원 전체 칸이 같은 단계에 있으면 그 단원의 중단원 칸은 이미 들어 있으므로 따로 세지 않는다.
  // options: { units | catalog, perCell: null | N, order: 'recent' | 'unit' | 'step', seed, target, max,
  //   childOf(record, unit) -> childKey (childKey 칸을 쓰려면 필요), childName(unitKey, childKey) -> 이름(권 제목용),
  //   childRank(unitKey, childKey) -> 목차 순서, excludedTypeKeys: 뺄 유형(NO_TYPE_KEY = 유형 미지정) }.
  //   recent: papers are cut newest year first (paper 1 = newest); inside a paper unit -> easy step first.
  //   unit:   papers are cut in unit order; inside a paper unit -> step -> newest year.
  //   step:   papers are cut easy step first; inside a paper step -> unit -> newest year.
  // Never throws for an empty selection, an unknown unit or an empty cell: it returns what exists.
  function buildSelectionPapers(selection, options = {}) {
    const units = Array.isArray(options.units) ? options.units : (options.catalog && Array.isArray(options.catalog.units) ? options.catalog.units : []);
    const unitByKey = new Map(units.map((unit, index) => [unit.key, { unit, index }]));
    const rawPerCell = Number(options.perCell);
    const perCell = Number.isFinite(rawPerCell) && rawPerCell >= 1 ? Math.floor(rawPerCell) : null;
    const order = SELECTION_ORDERS.includes(options.order) ? options.order : 'recent';
    const seed = options.seed || DEFAULT_SELECTION_SEED;
    const childOf = typeof options.childOf === 'function' ? options.childOf : null;
    const childNameOf = typeof options.childName === 'function' ? options.childName : () => '';
    const childRankOf = typeof options.childRank === 'function' ? options.childRank : () => 0;
    const excludedTypeKeys = normalizeExcludedTypeKeys(options.excludedTypeKeys);
    const typeFilter = createTypeFilter(excludedTypeKeys);
    // 학교·연도·시험·학기 조건(createSourceFilter 결과). 없거나 조건이 없으면 모르는 척한다.
    const sourceFilter = !['textbook', 'practice'].includes(options.pool?.mode) && options.sourceFilter?.active ? options.sourceFilter : null;
    const poolKeep = typeFilter && sourceFilter ? record => typeFilter(record) && sourceFilter.keep(record) : typeFilter || (sourceFilter ? sourceFilter.keep : null);
    const groupBySchool = Boolean(sourceFilter && sourceFilter.options.group === 'school');
    const schoolOf = record => getSchoolKey(record) || '__unknown__';
    const scopeKeyOf = (unitKey, childKey) => (childKey ? `${unitKey}~${childKey}` : unitKey);

    const cellMap = new Map();
    for (const raw of Array.isArray(selection) ? selection : []) {
      const found = raw && unitByKey.get(String(raw.unitKey || '').trim());
      const token = raw ? normalizeStepCell(raw.step) : null;
      if (!found || !token) continue;
      const childKey = childOf ? String(raw.childKey || '').trim() : '';
      cellMap.set(`${scopeKeyOf(found.unit.key, childKey)}|${token}`, { unitKey: found.unit.key, childKey, step: token, unitIndex: found.index });
    }
    const wholeUnitCells = new Set([...cellMap.values()].filter(cell => !cell.childKey).map(cell => `${cell.unitKey}|${cell.step}`));
    const cells = [...cellMap.values()]
      .filter(cell => !cell.childKey || !wholeUnitCells.has(`${cell.unitKey}|${cell.step}`))
      .sort((a, b) => a.unitIndex - b.unitIndex || STEP_TOKENS.indexOf(a.step) - STEP_TOKENS.indexOf(b.step) ||
        (a.childKey ? childRankOf(a.unitKey, a.childKey) : -1) - (b.childKey ? childRankOf(b.unitKey, b.childKey) : -1));

    // 이미 준 문항(givenUids: 이 학생·반에게 준 문항 UID 집합): 칸마다 N문항이면 새 문항으로 먼저 채우고 모자랄 때만 이미 준 문항으로
    // 채운다(빈 자리보다 겹침이 낫다). N을 정하지 않은 "있는 만큼 전부"는 이미 준 문항을 뺀다.
    // 옵션이 없거나 비어 있으면 아래 코드는 이전과 같은 결과를 낸다.
    const givenSet = options.givenUids instanceof Set && options.givenUids.size ? options.givenUids : null;
    const isGiven = givenSet ? record => { const uid = getQuestionUid(record); return Boolean(uid) && givenSet.has(uid); } : null;
    const newFirst = isGiven ? list => [...list.filter(record => !isGiven(record)), ...list.filter(isGiven)] : list => list;
    // 출처 등급(normalizePoolOptions). 학교별로 한 권씩 묶을 때는 학교 기출만 쓴다(보충 문항에는 그 학교 시험이 없다).
    const pool = groupBySchool ? null : normalizePoolOptions(options.pool);
    let taken, picked, unitIndexOf, scopeOfRecord, cellReports, givenSeen, variety;
    const runPicking = dropGiven => {
      taken = new Set();
      picked = [];
      unitIndexOf = new Map();
      scopeOfRecord = new Map();
      cellReports = [];
      givenSeen = new Set(); // 고른 칸 후보 중 이미 준 문항(칸이 겹쳐도 한 번만 센다)
      variety = createVarietyState(); // 문제지 전체에서 이미 넣은 유형·연도·원본–유사 짝
      const take = (record, cell, scopeKey) => {
        if (dropGiven && isGiven(record)) return false;
        const identity = getRecordIdentity(record);
        if (taken.has(identity)) return false;
        const pair = pool ? getPairKey(record) : '';
        if (pair && variety.pairs.has(pair)) return false;
        taken.add(identity);
        picked.push(record);
        noteVariety(variety, record);
        unitIndexOf.set(record, cell.unitIndex);
        scopeOfRecord.set(record, scopeKey);
        return true;
      };
      const reserves = []; // 있는 만큼 전부 + fill: 기출 다음에 채울 칸별 보충 순서
      for (const cell of cells) {
        const unit = unitByKey.get(cell.unitKey).unit;
        const scopeKey = scopeKeyOf(cell.unitKey, cell.childKey);
        const tiers = poolTiersOf(unit, pool, record =>
          getStepToken(record) === cell.step &&
          (!cell.childKey || childOf(record, unit) === cell.childKey) &&
          (!poolKeep || poolKeep(record)));
        const pool0 = tiers.original;
        const extras = pool ? pool.tiers.map(tier => tiers[tier] || []) : [];
        const available = pool0.length + extras.reduce((sum, list) => sum + list.length, 0);
        const candidates = pool ? [...pool0, ...extras.flat()] : pool0;
        if (isGiven) for (const record of candidates) if (isGiven(record)) givenSeen.add(getRecordIdentity(record));
        const cellSeed = `${seed}|${scopeKey}|${cell.step}`;
        const vary = (list, limit) => orderForVariety(list, { state: variety, seed: cellSeed, isLast: isGiven || undefined, limit });
        // 학교별로 한 권씩이면 "칸마다 N문항"은 학교마다 N문항이다(한 학교가 칸을 차지하지 않게).
        let ordered;
        let wanted = perCell;
        if (perCell && groupBySchool) {
          const bySchool = new Map();
          for (const record of pool0) { const school = schoolOf(record); if (!bySchool.has(school)) bySchool.set(school, []); bySchool.get(school).push(record); }
          ordered = [...bySchool.entries()].sort((a, b) => compareText(getSchoolLabel(a[1][0]), getSchoolLabel(b[1][0])) || compareText(a[0], b[0]))
            .flatMap(([school, items]) => newFirst(sortForSelection(items, `${cellSeed}|${school}`)));
          wanted = perCell * bySchool.size;
        } else if (perCell) {
          // 칸마다 N문항: 기출에서 다른 유형·연도부터 고르고(fill), 모자라면 켠 등급 차례로 채운다. mix는 한 풀로 섞는다.
          // mix: 기출과 기출 밖을 번갈아 넣어 기출이 적어도 절반은 들어가게 한다(유형 값이 없는 기출이 유형은행에 밀려 빠지지 않게).
          if (pool && pool.mode !== 'fill') {
            const own = vary(pool0, perCell + 8);
            const other = vary(extras.flat(), perCell + 8);
            ordered = [];
            for (let i = 0; i < Math.max(own.length, other.length); i += 1) {
              if (i < own.length) ordered.push(own[i]);
              if (i < other.length) ordered.push(other[i]);
            }
          } else ordered = [pool0, ...extras].flatMap(list => vary(list, perCell + 8));
        } else {
          ordered = pool && pool.mode !== 'fill' ? candidates : pool0;
          if (pool && pool.mode === 'fill') reserves.push({ cell, scopeKey, lists: extras });
        }
        let got = 0;
        const gotBySchool = new Map();
        for (const record of ordered) {
          if (perCell) {
            if (groupBySchool) { if ((gotBySchool.get(schoolOf(record)) || 0) >= perCell) continue; }
            else if (got >= perCell) break;
          }
          if (!take(record, cell, scopeKey)) continue;
          got += 1;
          if (groupBySchool) gotBySchool.set(schoolOf(record), (gotBySchool.get(schoolOf(record)) || 0) + 1);
        }
        cellReports.push({ unitKey: cell.unitKey, childKey: cell.childKey, scopeKey, step: cell.step, available, wanted, got });
      }
      // 있는 만큼 전부인데 기출이 문제지 한 권(fillTo)에 못 미치면, 고른 칸을 돌아가며 보충 등급에서 모자란 만큼만 채운다.
      if (reserves.length && picked.length < pool.fillTo) {
        for (const tierIndex of pool.tiers.keys()) {
          const queues = reserves.map(item => ({ item, list: [...(item.lists[tierIndex] || [])] }));
          let progress = true;
          while (picked.length < pool.fillTo && progress) {
            progress = false;
            for (const queue of queues) {
              if (picked.length >= pool.fillTo) break;
              const { cell, scopeKey } = queue.item;
              while (queue.list.length) {
                const [best] = orderForVariety(queue.list, { state: variety, seed: `${seed}|${scopeKey}|${cell.step}`, isLast: isGiven || undefined, limit: 1 });
                if (!best) { queue.list = []; break; }
                queue.list = queue.list.filter(record => record !== best);
                if (take(best, cell, scopeKey)) {
                  const report = cellReports.find(item => item.scopeKey === scopeKey && item.step === cell.step);
                  if (report) report.got += 1;
                  progress = true;
                  break;
                }
              }
            }
          }
        }
      }
    };
    runPicking(Boolean(isGiven) && !perCell);
    // 있는 만큼 전부인데 고른 범위가 전부 이미 준 문항이면 빈 문제지 대신 그 문항을 그대로 넣는다.
    let allGivenFallback = false;
    if (isGiven && !perCell && !picked.length && givenSeen.size) { allGivenFallback = true; runPicking(false); }
    const shortages = perCell
      ? cellReports.filter(cell => cell.got < cell.wanted).map(cell => ({ unitKey: cell.unitKey, childKey: cell.childKey, scopeKey: cell.scopeKey, step: cell.step, wanted: cell.wanted, got: cell.got }))
      : [];

    const base = { order, perCell, cells: cellReports, shortages, total: picked.length, papers: [], unitKeys: [], seed, excludedTypeKeys, scopes: [], groupBy: 'mixed', sourceKey: '', sourceLabel: '', schools: [] };
    if (pool) {
      // 어디서 왔는지: 등급별 문항 수(화면 요약·권 줄에 쓴다).
      base.pool = pool;
      base.bySource = {};
      for (const record of picked) { const tier = record.sourceTier || getSourceTier(record); base.bySource[tier] = (base.bySource[tier] || 0) + 1; }
    }
    if (givenSet) {
      // excluded = 고른 칸 후보 중 이미 준 문항인데 결과에서 빠진 수, overlap = 모자라서 이미 준 문항으로 채운 수.
      const overlap = picked.filter(isGiven).length;
      base.given = { active: true, candidates: givenSeen.size, excluded: givenSeen.size - overlap, overlap, allGiven: allGivenFallback };
    }
    if (!picked.length) return base;

    const usedCells = cellReports.filter(cell => cell.got > 0);
    const usedUnitIndexes = [...new Set(usedCells.map(cell => unitByKey.get(cell.unitKey).index))].sort((a, b) => a - b);
    const usedUnits = usedUnitIndexes.map(index => units[index]);
    const usedTokens = [...new Set(usedCells.map(cell => cell.step))];
    const unitNames = new Map(usedUnits.map(unit => [unit.key, unit.name]));
    const multiUnit = usedUnits.length > 1;
    // 표의 한 줄(단원 하나 또는 단원의 중단원 하나)마다 한 항목: 요약표·권 제목·권 줄이 같은 이름을 쓴다.
    const scopeMap = new Map();
    for (const cell of usedCells) {
      if (scopeMap.has(cell.scopeKey)) continue;
      const unit = unitByKey.get(cell.unitKey).unit;
      const childLabel = cell.childKey ? (childNameOf(cell.unitKey, cell.childKey) || cell.childKey) : '';
      scopeMap.set(cell.scopeKey, {
        scopeKey: cell.scopeKey, unitKey: cell.unitKey, childKey: cell.childKey, unitIndex: unitByKey.get(cell.unitKey).index,
        rank: cell.childKey ? childRankOf(cell.unitKey, cell.childKey) : -1,
        label: childLabel ? `${unit.name} › ${childLabel}` : unit.name, childLabel
      });
    }
    const scopes = [...scopeMap.values()].sort((a, b) => a.unitIndex - b.unitIndex || a.rank - b.rank)
      .map(({ unitIndex, rank, ...scope }) => scope);
    const unitScopeLabel = unit => {
      const own = scopes.filter(scope => scope.unitKey === unit.key);
      if (!own.length || own.some(scope => !scope.childKey)) return unit.name;
      return own.length === 1 ? own[0].label : `${unit.name} › ${own[0].childLabel} 외 ${own.length - 1}`;
    };
    const uIdx = record => (unitIndexOf.has(record) ? unitIndexOf.get(record) : 9999);
    const stepOf = record => getStepSortKey(record);
    const legacyThenRest = compareStepRecords;
    const cutCompare = order === 'unit'
      ? (a, b) => uIdx(a) - uIdx(b) || compareRecords(a, b)
      : order === 'step'
        ? (a, b) => stepOf(a).step - stepOf(b).step || stepOf(a).legacy - stepOf(b).legacy || compareRecords(a, b)
        : compareRecords;
    const innerCompare = order === 'step'
      ? (a, b) => stepOf(a).step - stepOf(b).step || stepOf(a).legacy - stepOf(b).legacy || uIdx(a) - uIdx(b) || legacyThenRest(a, b)
      : (a, b) => uIdx(a) - uIdx(b) || legacyThenRest(a, b);

    const scope = (usedUnits[0] && usedUnits[0].paperScope) || options.scope || COMMON_SCOPE;
    const splitOptions = { target: options.target || scope.targetQuestionsPerPaper, max: options.max || scope.hardMaxQuestionsPerPaper, compare: cutCompare };
    const sortInner = records => [...records].sort(innerCompare);
    // books: 한 권마다 { records, schoolKey, school, bookIndex, bookTotal }. 학교별로 한 권씩이면 학교마다 따로 나누고 번호도 학교 안에서 센다.
    let books;
    if (groupBySchool) {
      const bySchool = new Map();
      for (const record of picked) { const school = schoolOf(record); if (!bySchool.has(school)) bySchool.set(school, []); bySchool.get(school).push(record); }
      books = [];
      for (const [schoolKey, items] of [...bySchool.entries()].sort((a, b) => compareText(getSchoolLabel(a[1][0]), getSchoolLabel(b[1][0])) || compareText(a[0], b[0]))) {
        const parts = splitIntoPapers(items, splitOptions).map(sortInner);
        parts.forEach((records, i) => books.push({ records, schoolKey, school: getSchoolLabel(records[0]), bookIndex: i + 1, bookTotal: parts.length }));
      }
    } else {
      const parts = splitIntoPapers(picked, splitOptions).map(sortInner);
      books = parts.map((records, i) => ({ records, schoolKey: '', school: '', bookIndex: i + 1, bookTotal: parts.length }));
    }
    const yearRangeText = records => {
      const years = records.map(getExamYear).filter(isValidExamYear);
      return years.length ? (Math.min(...years) === Math.max(...years) ? String(years[0]) : `${Math.min(...years)}~${Math.max(...years)}`) : '';
    };
    // 조건 줄을 쓴 권: 제목 앞에 학교·연도·시험을 붙인다(조건이 없으면 붙이지 않아 옛 제목·키와 같다).
    const pickedSchools = [];
    if (sourceFilter) {
      const counts = new Map();
      for (const record of picked) { const school = schoolOf(record); counts.set(school, (counts.get(school) || 0) + 1); }
      pickedSchools.push(...[...counts.entries()].map(([key, count]) => ({ key, count, label: getSchoolLabel(picked.find(record => schoolOf(record) === key)) }))
        .sort((a, b) => compareText(a.label, b.label) || compareText(a.key, b.key)));
    }
    const sourcePeriod = sourceFilter ? sourcePeriodText(sourceFilter.options) : '';
    const sourceYear = sourceFilter ? sourceYearText(sourceFilter.options) : '';
    const schoolsText = sourceFilter && sourceFilter.options.schoolKeys.length && pickedSchools.length ? (pickedSchools.length === 1 ? pickedSchools[0].label : `${pickedSchools[0].label} 외 ${pickedSchools.length - 1}교`) : '';
    const sourceLabel = [schoolsText, sourceYear, sourcePeriod].filter(Boolean).join(' · ');

    const unitLabel = selectionUnitLabel(usedUnits.map(unitScopeLabel));
    const stepLabel = selectionStepLabel(usedTokens);
    const baseTitle = [unitLabel, stepLabel].filter(Boolean).join(' · ');
    const snapshotUnitKey = usedUnits.length === 1 ? usedUnits[0].key : `multi-${fnv1a(usedUnits.map(unit => unit.key).join(','))}`;
    const difficultySteps = normalizeStepSelection(usedTokens);
    const sectionOptions = { primary: order === 'step' || !multiUnit ? 'step' : 'unit', showUnit: multiUnit, unitNames };
    // 같은 조건이면 같은 키가 되도록 고른 중단원·소단원과 (거르기를 켰을 때) 남은 유형을 키에 넣는다. 안 쓰면 비어 있어 옛 키와 같다.
    const subUnitKeys = [...new Set(usedCells.filter(cell => cell.childKey).map(cell => cell.scopeKey))].sort();
    const problemTypeKeys = typeFilter ? [...new Set(picked.map(getFilterTypeKey))].sort() : [];
    base.unitKeys = usedUnits.map(unit => unit.key);
    base.unitNames = usedUnits.map(unit => unit.name);
    base.courses = [...new Set(usedUnits.map(unit => unit.course))];
    base.stepLabel = stepLabel;
    base.unitLabel = unitLabel;
    base.snapshotUnitKey = snapshotUnitKey;
    base.scopes = scopes;
    base.groupBy = groupBySchool ? 'school' : 'mixed';
    base.sourceKey = sourceFilter ? sourceFilter.key : '';
    base.sourceLabel = sourceLabel;
    base.schools = pickedSchools;
    base.papers = books.map((book, index) => {
      const records = book.records;
      const years = records.map(getExamYear).filter(isValidExamYear);
      const prefix = !sourceFilter ? '' : groupBySchool ? [book.school, yearRangeText(records), sourcePeriod].filter(Boolean).join(' · ') : sourceLabel;
      const fullTitle = [prefix, baseTitle].filter(Boolean).join(' · ');
      const schoolsHere = sourceFilter ? pickedSchools.filter(item => records.some(record => schoolOf(record) === item.key)) : [];
      const paperUnits = usedUnits.filter(unit => records.some(record => uIdx(record) === unitByKey.get(unit.key).index));
      const paperScopeKeys = new Set(records.map(record => scopeOfRecord.get(record)));
      return {
        index: index + 1,
        gridId: `grid-${index + 1}`,
        title: book.bookTotal === 1 ? fullTitle : `${fullTitle} · ${book.bookIndex}권/${book.bookTotal}권`,
        count: records.length,
        ...(givenSet ? { givenCount: records.filter(isGiven).length } : {}),
        ...(pool ? { bySource: records.reduce((acc, record) => { const tier = record.sourceTier || getSourceTier(record); acc[tier] = (acc[tier] || 0) + 1; return acc; }, {}) } : {}),
        sourceCount: new Set(records.map(record => record.sourceFile)).size,
        records,
        stepGrouped: true,
        selectionGrouped: true,
        sectionOptions,
        difficultySteps,
        stepSummary: summarizeSteps(records),
        unitNames: paperUnits.map(unit => unit.name),
        scopeNames: scopes.filter(item => paperScopeKeys.has(item.scopeKey)).map(item => item.label),
        yearMin: years.length ? Math.min(...years) : 0,
        yearMax: years.length ? Math.max(...years) : 0,
        sections: buildSelectionSections(records, sectionOptions),
        ...(sourceFilter ? {
          sourceLabel: prefix, schools: schoolsHere.map(item => ({ key: item.key, label: item.label, count: records.filter(record => schoolOf(record) === item.key).length })),
          school: schoolsHere.length === 1 ? schoolsHere[0].label : '', schoolKey: schoolsHere.length === 1 ? schoolsHere[0].key : ''
        } : {}),
        snapshotKey: buildSnapshotKey(snapshotUnitKey, records, scope, {
          mode: 'grid',
          difficultySteps,
          subUnitKeys,
          problemTypeKeys,
          seed: `${seed}|${order}|${perCell || 'all'}`,
          paperKey: groupBySchool ? `${book.schoolKey}:${book.bookIndex}/${book.bookTotal}` : `${index + 1}/${books.length}`,
          ...(sourceFilter ? { collection: { source: sourceFilter.key, group: groupBySchool ? 'school' : 'mixed' } } : {})
        })
      };
    });
    return base;
  }

  function fnv1a(text) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  function buildSnapshotKey(unitKey, records, scope, selection = {}) {
    const identity = records.map(getRecordIdentity).join('|');
    const selectionKey = JSON.stringify({
      mode: selection.mode || '',
      subUnitKeys: selection.subUnitKeys || [],
      difficultyBuckets: selection.difficultyBuckets || [],
      problemTypeKeys: selection.problemTypeKeys || [],
      templateKeys: selection.templateKeys || [],
      difficultyPlan: selection.difficultyPlan || [],
      taxonomyPlan: selection.taxonomyPlan || [],
      ...(normalizeStepSelection(selection.difficultySteps).length ? { difficultySteps: normalizeStepSelection(selection.difficultySteps) } : {}),
      seed: selection.seed || '',
      collection: selection.collection || null,
      paperKey: selection.paperKey || ''
    });
    return `unitpast_${scope.id}_${unitKey}_${fnv1a(`${scope.id}|${unitKey}|${selectionKey}|${identity}`)}`;
  }

  function buildCatalog(records, options = {}) {
    const profile = getProfile(options.profile || options.profileId || 'h1');
    const scope = options.scope || profile.scope;
    const scanned = (Array.isArray(records) ? records : []).filter(record => isInScope(record, scope));
    const byUnit = Object.fromEntries(profile.units.map(unit => [unit.key, []]));
    const unitByKey = Object.fromEntries(profile.units.map(unit => [unit.key, unit]));
    const review = [];
    const invalid = [];
    const ignored = [];

    for (const record of scanned) {
      const result = classifyRecord(record, profile, { fillUnits: options.fillUnits !== false });
      // 미분류는 같은 학년의 UID 개별 판정만 복구한다. 제외·오류·사용 자격 판정은 유지한다.
      const route = result.status === 'classified' ? options.progression?.resolve(record, result.unitKey)
        : result.status === 'review' ? options.progression?.reviewedUnit?.(record.questionUid) : null;
      if (result.status === 'classified' || (route && unitByKey[route.unit])) {
        const unit = (route && unitByKey[route.unit]) || unitByKey[result.unitKey];
        const placed = normalizeClassifiedRecord(record, unit, profile);
        if (route && route.unit === unit.key) placed.progressionName = route.name;
        // 보충 판정(옛 소단원 키·유형 힌트)으로 들어온 문항은 근거를 남겨 나중에 셀 수 있게 한다. 기존 판정 문항은 그대로다.
        if (result.reason === 'legacy-subunit' || result.reason === 'type-hint') placed.unitBasis = result.reason;
        byUnit[unit.key].push(placed);
      } else if (result.status === 'invalid') invalid.push({ ...record, classificationReason: result.reason });
      else if (result.status === 'ignored') ignored.push({ ...record, classificationReason: result.reason });
      else review.push({ ...record, classificationReason: result.reason });
    }

    // 보충 등급(유사·유형은행·문제집·교과서): 같은 분류 규칙으로 단원에 넣되 기출 수·문제지에는 섞지 않고 따로 둔다.
    // 화면이 pool 옵션을 넘길 때만 countGrid·buildSelectionPapers가 쓴다. options.supplements === false면 만들지 않는다.
    const supplementByUnit = Object.fromEntries(profile.units.map(unit => [unit.key, []]));
    if (options.supplements !== false) {
      for (const record of Array.isArray(records) ? records : []) {
        if (!isSupplementInScope(record, profile)) continue;
        const result = classifyRecord(record, profile, { fillUnits: options.fillUnits !== false });
        if (result.status !== 'classified' && result.status !== 'review') continue;
        const route = options.progression?.supplement?.(record, result.unitKey);
        const unit = unitByKey[route?.unit || result.unitKey];
        if (!unit) continue;
        const placed = normalizeClassifiedRecord(record, unit, profile);
        if (!isAutomaticSelectable(placed)) continue;
        if (route?.name) placed.progressionName = route.name;
        placed.sourceTier = getSourceTier(record);
        supplementByUnit[unit.key].push(placed);
      }
    }

    const units = profile.units.map(unit => {
      const unitRecords = byUnit[unit.key].sort(compareRecords);
      const selectableRecords = unitRecords.filter(isAutomaticSelectable);
      const supplementRecords = supplementByUnit[unit.key].sort(compareRecords);
      const tierCounts = { original: selectableRecords.length };
      for (const record of supplementRecords) tierCounts[record.sourceTier] = (tierCounts[record.sourceTier] || 0) + 1;
      const papers = buildStepPapers(unit, selectableRecords, scope, options);
      return {
        ...unit,
        count: unitRecords.length,
        selectableCount: selectableRecords.length,
        approvedCount: selectableRecords.filter(isMetadataApproved).length,
        excludedFromAutomaticCount: unitRecords.length - selectableRecords.length,
        records: unitRecords,
        // Shared with the paper rebuild for a chosen difficulty-step subset (buildUnitPapers).
        selectableRecords,
        supplementRecords,
        tierCounts,
        paperScope: scope,
        stepSummary: summarizeSteps(selectableRecords),
        papers
      };
    });

    const classifiedCount = units.reduce((sum, unit) => sum + unit.count, 0);
    const selectableCount = units.reduce((sum, unit) => sum + unit.selectableCount, 0);
    const approvedCount = units.reduce((sum, unit) => sum + unit.approvedCount, 0);
    return {
      profile, scope, scannedCount: scanned.length,
      candidateCount: classifiedCount + review.length,
      classifiedCount,
      selectableCount,
      approvedCount,
      excludedFromAutomaticCount: classifiedCount - selectableCount,
      review, invalid, ignored, units
    };
  }

  return {
    MiddleToc: middleToc,
    PROFILES,
    SCOPE: PROFILES.h1.scope,
    UNITS: HIGH1_UNITS,
    UNIT_BY_KEY: Object.freeze(Object.fromEntries(HIGH1_UNITS.map(unit => [unit.key, unit]))),
    DIRECT_KEY_MAP: HIGH1_DIRECT_KEY_MAP,
    RAW_KEY_MAP: HIGH1_RAW_KEY_MAP,
    QUESTION_OVERRIDES: HIGH1_OVERRIDES,
    getProfile,
    isHighSemanticProfile,
    resolveUnitKeyAlias,
    resolveRpmParent,
    reviewedMiddleParent,
    highSemanticSubjectOptions,
    highSemanticSubjectForCourseKey,
    normalizePath,
    getSourceFileCandidates,
    parseQuestionNo,
    matchQuestionNo,
    getQuestionNo,
    getQuestionUid,
    getPeriod,
    getYear,
    getExamYear,
    getSchool,
    getSchoolKey,
    getSchoolLabel,
    getSemester,
    getExamType,
    getSourceExamKey,
    isInScope,
    classifyRecord,
    hasIdentityRule,
    compareRecords,
    normalizeDifficulty,
    getDifficultyBucket,
    DIFFICULTY_STEPS,
    STEP_TOKENS,
    getDifficultyStep,
    getLegacyDifficultyLabel,
    getStepToken,
    stepTokenLabel,
    normalizeStepSelection,
    stepSelectionLabel,
    compareStepRecords,
    summarizeSteps,
    buildStepSections,
    buildUnitPapers,
    SELECTION_ORDERS,
    NO_TYPE_KEY,
    getFilterTypeKey,
    normalizeExcludedTypeKeys,
    createTypeFilter,
    getTypeFilterOptions,
    normalizeSourceOptions,
    sourceOptionsKey,
    sourcePeriodText,
    sourceYearText,
    createSourceFilter,
    getSourceSchoolOptions,
    countGrid,
    SOURCE_TIERS,
    SUPPLEMENT_TIERS,
    SOURCE_TIER_LABELS,
    getSourceTier,
    isSupplementFileInScope,
    getProfileGrades: profileGrades,
    isSupplementInScope,
    getPairKey,
    getVarietyTypeKey,
    normalizePoolOptions,
    bookRecords(unit, mode) {
      const tiers = poolTiersOf(unit, normalizePoolOptions({ mode }), () => true);
      return [...(tiers.textbook || []), ...(tiers.similar || [])];
    },
    orderForVariety,
    buildSelectionSections,
    selectionStepLabel,
    buildSelectionPapers,
    algebraSelection,
    algebraUnit,
    getSubUnitKey,
    getSubUnitParentKey,
    getSubUnitLabel,
    getSelectionSubUnitKey,
    getSelectionSubUnitLabel,
    getProblemTypeKey,
    getProblemTypeLabel,
    getConceptLabel,
    getFacetStatus,
    facetStatusText,
    getConceptOptions,
    getProblemTypeOptions,
    getTemplateKey,
    getTemplateLabel,
    getTemplateOptions,
    isSubUnitInParentScope,
    getRecordIdentity,
    dedupeRecords,
    getDifficultySummary,
    createMetaFoundationSelectionAuthority,
    validateMetaFoundationSelection,
    isDefaultSelectable,
    isTaxonomySelectable,
    isMetadataApproved,
    isGeneralUseEligible,
    isProblemTypeSelectable,
    isAutomaticSelectable,
    recencyRankOf,
    getSubUnitOptions,
    filterUnitRecords,
    normalizeCollectionSemester,
    normalizeCollectionExamType,
    filterCollectionRecords,
    getCollectionScopeUnits,
    getCollectionScopeRecords,
    getCollectionSchoolOptions,
    getCollectionYearOptions,
    resolveCollectionYearsBySchool,
    compareCollectionRecords,
    selectBalancedCollectionRecords,
    buildCollectionPapers,
    selectRecords,
    selectByBlueprint,
    splitIntoPapers,
    buildSnapshotKey,
    buildCatalog
  };
});
