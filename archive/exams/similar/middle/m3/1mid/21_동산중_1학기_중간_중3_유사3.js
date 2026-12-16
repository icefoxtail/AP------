window.examTitle = "21_동산중_1학기_중간_중3_유사3";
window.examDisplayTitle = "2021년 동산중학교 1학기 중간고사 중3 유사3";
window.examMeta = {
  "stem": "21_동산중_1학기_중간_중3_유사3",
  "examTitle": "2021학년도 동산중학교 3학년 1학기 중간고사 수학 (유사3)",
  "examDisplayTitle": "2021 동산중 3-1 중간 유사3",
  "sourceArchiveFile": "original/middle/m3/1mid/21_동산중_1학기_중간_중3_기출.js",
  "examFolder": "1mid",
  "year": 2021,
  "school": "동산중",
  "grade": "중3",
  "semester": "1학기 중간",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 25,
  "totalScore": 100,
  "ans_seq": [
    2,
    5,
    1,
    4,
    2,
    3,
    5,
    4,
    1,
    3,
    2,
    5,
    4,
    1,
    2,
    4,
    3,
    5,
    1,
    4,
    2,
    3
  ]
};
window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻과 근호 성질 옳지 않은 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt; 중 옳지 않은 것은 모두 몇 개인가? [3점]<div class='box'>ㄱ. $\\sqrt{169}$의 제곱근은 $\\pm 13$이다.<br>ㄴ. 제곱근 $81$은 $9$이다.<br>ㄷ. $(-8)^2$의 양의 제곱근은 $8$이다.<br>ㄹ. $\\sqrt{(-5)^2} = -5$이다.<br>ㅁ. 음수의 제곱근은 실수 범위에서 없다.</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "②",
    "solution": "ㄱ. $\\sqrt{169} = 13$이므로 $13$의 제곱근은 $\\pm\\sqrt{13}$이다. (거짓)\nㄴ. 제곱근 $81$은 $\\sqrt{81} = 9$이다.\nㄷ. $(-8)^2 = 64$의 양의 제곱근은 $8$이다.\nㄹ. $\\sqrt{(-5)^2} = |-5| = 5$이다. (거짓)\nㅁ. 음수의 제곱근은 실수 범위에서 없다.\n따라서 옳지 않은 것은 ㄱ, ㄹ의 $2$개이다.",
    "questionPlan": {
      "reason": "텍스트 명제 판별 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱근의 정의와 부호 성질만으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 정의와 성질 오류 개수 판별",
    "primaryMethod": "각 보기의 근호 표현을 먼저 수로 정리한 뒤 제곱근의 개수와 부호를 판별한다.",
    "decisiveStep": "ㄱ의 $\\sqrt{169}=13$의 제곱근이 $\\pm\\sqrt{13}$임과 ㄹ의 $\\sqrt{(-5)^2}=5$임을 구분하는 단계.",
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-001",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 일차식 부등식을 만족하는 자연수 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근부등식",
      "자연수합"
    ],
    "content": "부등식 $4 < \\sqrt{3n + 1} \\le 6$을 만족시키는 모든 자연수 $n$의 값의 합은? [4점]",
    "choices": [
      "$31$",
      "$36$",
      "$41$",
      "$46$",
      "$51$"
    ],
    "answer": "⑤",
    "solution": "각 변이 양수이므로 세 변을 제곱하면 $16 < 3n + 1 \\le 36$이다.\n각 변에서 $1$을 빼면 $15 < 3n \\le 35$이고, $3$으로 나누면 $5 < n \\le \\frac{35}{3}$이다.\n$\\frac{35}{3} = 11.\\dot{6}$이므로 조건을 만족시키는 자연수 $n$은 $6, 7, 8, 9, 10, 11$이다.\n따라서 구하는 합은 $6 + 7 + 8 + 9 + 10 + 11 = 51$이다.",
    "questionPlan": {
      "reason": "부등식 풀이 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 변형과 자연수 합산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 제곱근 부등식 자연수 합",
    "primaryMethod": "세 변을 제곱해 $n$의 범위를 구하고, 부등호 포함 여부를 구분해 자연수를 합산한다.",
    "decisiveStep": "$5 < n \\le 11.\\dot{6}$에서 $n = 6, 7, 8, 9, 10, 11$을 빠짐없이 더해 $51$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱수와 소수점 위치를 이용한 제곱근 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의값",
      "소수점이동"
    ],
    "content": "$29^2 = 841$임을 이용하여 $\\sqrt{84100} + \\sqrt{8.41} - \\sqrt{0.0841}$을 계산한 값은? [4점]",
    "choices": [
      "$292.61$",
      "$290.29$",
      "$287.39$",
      "$286.81$",
      "$284.9$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{84100} = \\sqrt{841 \\times 100} = 29 \\times 10 = 290$\n$\\sqrt{8.41} = \\sqrt{\\frac{841}{100}} = \\frac{29}{10} = 2.9$\n$\\sqrt{0.0841} = \\sqrt{\\frac{841}{10000}} = \\frac{29}{100} = 0.29$\n따라서 $290 + 2.9 - 0.29 = 292.61$이다.",
    "questionPlan": {
      "reason": "제곱근 어림값 계산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "10의 거듭제곱 분리와 소수 덧셈·뺄셈으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 조건을 이용한 제곱근 혼합 계산",
    "primaryMethod": "각 수에서 $10^{2k}$을 분리해 $29$의 배율로 고친 뒤 소수점 자릿수를 맞추어 계산한다.",
    "decisiveStep": "$290 + 2.9 - 0.29 = 292.61$을 정확히 계산하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 밖으로 제곱 인자 꺼내기 계수 제곱 차",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호간단히하기"
    ],
    "content": "$\\sqrt{245} = a\\sqrt{5}$이고 $\\sqrt{180} = b\\sqrt{5}$일 때, 두 자연수 $a, b$에 대하여 $a^2 - b^2$의 값은? [3점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{245} = \\sqrt{49 \\times 5} = 7\\sqrt{5}$이므로 $a = 7$이다.\n$\\sqrt{180} = \\sqrt{36 \\times 5} = 6\\sqrt{5}$이므로 $b = 6$이다.\n따라서 $a^2 - b^2 = 7^2 - 6^2 = 49 - 36 = 13$이다.",
    "questionPlan": {
      "reason": "근호 변형 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "소인수분해와 제곱 차 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 변형 계수의 제곱 차",
    "primaryMethod": "$245$와 $180$에서 제곱 인수를 꺼내어 $a, b$를 구한 뒤 $a^2 - b^2$을 계산한다.",
    "decisiveStep": "$a = 7, b = 6$에서 $a^2 - b^2 = 13$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-007",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 곱셈과 나눗셈 혼합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의곱셈나눗셈"
    ],
    "content": "$3\\sqrt{20} \\div \\sqrt{5} \\times \\sqrt{7} \\div 2$를 간단히 하면? [3점]",
    "choices": [
      "$2\\sqrt7$",
      "$3\\sqrt7$",
      "$4\\sqrt7$",
      "$5\\sqrt7$",
      "$6\\sqrt7$"
    ],
    "answer": "②",
    "solution": "앞에서부터 차례로 계산하면\n$3\\sqrt{20} \\div \\sqrt{5} \\times \\sqrt{7} \\div 2 = 3\\sqrt{\\frac{20}{5}} \\times \\sqrt{7} \\times \\frac{1}{2} = 3 \\times 2 \\times \\sqrt{7} \\times \\frac{1}{2} = 3\\sqrt{7}$이다.",
    "questionPlan": {
      "reason": "수식 계산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "근호의 곱셈·나눗셈 순서 적용으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 곱셈·나눗셈 혼합 식 간단히 하기",
    "primaryMethod": "나눗셈을 분수 또는 역수 곱셈으로 고쳐 순서대로 계산한다.",
    "decisiveStep": "$\\sqrt{20} \\div \\sqrt{5} = 2$가 분모 $2$와 약분되어 $3\\sqrt{7}$이 되는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MIXED_OPERATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-008",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모의 유리화와 근호 동류항 정리",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "근호덧셈뺄셈"
    ],
    "content": "$5\\sqrt{6} - \\sqrt{150} + \\frac{18}{\\sqrt{6}} - \\sqrt{24}$를 간단히 하면? [3점]",
    "choices": [
      "$-\\sqrt6$",
      "$0$",
      "$\\sqrt6$",
      "$2\\sqrt6$",
      "$3\\sqrt6$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{150} = 5\\sqrt{6}$, $\\frac{18}{\\sqrt{6}} = \\frac{18\\sqrt{6}}{6} = 3\\sqrt{6}$, $\\sqrt{24} = 2\\sqrt{6}$이다.\n주어진 식에 대입하면 $5\\sqrt{6} - 5\\sqrt{6} + 3\\sqrt{6} - 2\\sqrt{6} = \\sqrt{6}$이다.",
    "questionPlan": {
      "reason": "근호 식 정리 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유리화와 동류항 계수 정리로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 변형 및 유리화 동류항 정리",
    "primaryMethod": "각 항을 $k\\sqrt{6}$ 꼴로 정리한 뒤 계수끼리 더하고 뺀다.",
    "decisiveStep": "$5 - 5 + 3 - 2 = 1$로 정리하여 $\\sqrt{6}$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR",
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "나눗셈 유리화와 제곱근 덧셈·뺄셈 혼합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "사칙연산"
    ],
    "content": "$\\sqrt{125} - 20 \\div \\sqrt{5} + \\sqrt{45}$를 간단히 하면? [4점]",
    "choices": [
      "$\\sqrt5$",
      "$2\\sqrt5$",
      "$\\frac{5\\sqrt5}{2}$",
      "$3\\sqrt5$",
      "$4\\sqrt5$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{125} = 5\\sqrt{5}$, $20 \\div \\sqrt{5} = \\frac{20}{\\sqrt{5}} = 4\\sqrt{5}$, $\\sqrt{45} = 3\\sqrt{5}$이다.\n따라서 $5\\sqrt{5} - 4\\sqrt{5} + 3\\sqrt{5} = 4\\sqrt{5}$이다.",
    "questionPlan": {
      "reason": "근호 사칙연산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "나눗셈 유리화와 동류항 합산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 포함 근호 식 간단히 하기",
    "primaryMethod": "근호 안의 제곱 인수를 꺼내고 $20\\div\\sqrt{5}$를 유리화하여 동류항을 정리한다.",
    "decisiveStep": "$20 \\div \\sqrt{5} = 4\\sqrt{5}$를 구해 $(5 - 4 + 3)\\sqrt{5} = 4\\sqrt{5}$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR",
      "CC_RADICAL_MIXED_OPERATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수의 대소 관계 옳지 않은 것 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "무리수비교"
    ],
    "content": "다음 중 두 실수의 대소 관계가 옳지 않은 것은? [3점]",
    "choices": [
      "$\\sqrt{0.16} > 0.04$",
      "$\\sqrt{6} - 1 < 2$",
      "$3 + \\sqrt{2} > 4$",
      "$\\sqrt{13} - 2 > 2$",
      "$2\\sqrt{7} > 5$"
    ],
    "answer": "④",
    "solution": "① $\\sqrt{0.16} = 0.4 > 0.04$ (옳음)\n② $\\sqrt{6} < \\sqrt{9} = 3$이므로 $\\sqrt{6} - 1 < 2$ (옳음)\n③ $\\sqrt{2} > 1$이므로 $3 + \\sqrt{2} > 4$ (옳음)\n④ $\\sqrt{13} < \\sqrt{16} = 4$이므로 $\\sqrt{13} - 2 < 2$이다. (옳지 않음)\n⑤ $2\\sqrt{7} = \\sqrt{28} > \\sqrt{25} = 5$ (옳음)\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "reason": "대소 비교 판별 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "제곱 비교와 부등식 이항으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 대소 관계 오류 판별",
    "primaryMethod": "이항 또는 근호 안으로 넣기 방법을 적용해 다섯 부등식의 참·거짓을 가린다.",
    "decisiveStep": "④에서 $\\sqrt{13} < 4$이므로 $\\sqrt{13} - 2 < 2$임을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "일차식 곱 전개 후 계수 연산",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식전개",
      "계수구하기"
    ],
    "content": "$(4x - 3)(3x + 2)$를 전개한 식에서 $x^2$의 계수를 $a$, $x$의 계수를 $b$, 상수항을 $c$라 할 때, $a + b - c$의 값은? [3점]",
    "choices": [
      "$17$",
      "$16$",
      "$15$",
      "$14$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$(4x - 3)(3x + 2) = 12x^2 + 8x - 9x - 6 = 12x^2 - x - 6$이다.\n따라서 $a = 12$, $b = -1$, $c = -6$이므로 $a + b - c = 12 + (-1) - (-6) = 17$이다.",
    "questionPlan": {
      "reason": "다항식 전개 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분배법칙 전개와 계수 합차로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식 곱 전개 계수 연산",
    "primaryMethod": "두 일차식을 전개해 $x^2, x$의 계수와 상수항을 구한 뒤 $a + b - c$를 계산한다.",
    "decisiveStep": "$a=12, b=-1, c=-6$의 부호에 유의하여 $12 - 1 + 6 = 17$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-017",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "이항식과 삼항식 곱에서 특정 항의 계수 곱",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식전개",
      "특정항의계수"
    ],
    "content": "$(3x + 2y)(2x - y + 4)$를 전개하여 간단히 하였을 때, $xy$의 계수와 $y$의 계수의 곱은? [3점]",
    "choices": [
      "$-8$",
      "$7$",
      "$8$",
      "$9$",
      "$16$"
    ],
    "answer": "③",
    "solution": "전개식에서 $xy$ 항은 $3x \\times (-y) + 2y \\times 2x = (-3 + 4)xy = xy$이므로 $xy$의 계수는 $1$이다.\n$y$ 항은 $2y \\times 4 = 8y$이므로 $y$의 계수는 $8$이다.\n따라서 두 계수의 곱은 $1 \\times 8 = 8$이다.",
    "questionPlan": {
      "reason": "특정 항 계수 추출 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부분 전개 및 동류항 계수 계산으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 곱에서 두 항 계수의 곱",
    "primaryMethod": "$xy$ 항과 $y$ 항이 만들어지는 곱만 골라 계수를 구한 뒤 곱한다.",
    "decisiveStep": "$xy$의 계수 $1$과 $y$의 계수 $8$을 각각 구해 $8$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-017",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모 유리화 켤레 두 수의 대칭식 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "곱셈공식의변형"
    ],
    "content": "$a = \\frac{\\sqrt{6} + \\sqrt{5}}{\\sqrt{6} - \\sqrt{5}}$, $b = \\frac{\\sqrt{6} - \\sqrt{5}}{\\sqrt{6} + \\sqrt{5}}$일 때, $a^2 - ab + b^2$의 값은? [4점]",
    "choices": [
      "$479$",
      "$481$",
      "$482$",
      "$483$",
      "$484$"
    ],
    "answer": "②",
    "solution": "각 분모를 유리화하면\n$a = \\frac{(\\sqrt{6} + \\sqrt{5})^2}{6 - 5} = 11 + 2\\sqrt{30}$, $b = \\frac{(\\sqrt{6} - \\sqrt{5})^2}{6 - 5} = 11 - 2\\sqrt{30}$이다.\n따라서 $a + b = 22$, $ab = 11^2 - (2\\sqrt{30})^2 = 121 - 120 = 1$이다.\n곱셈 공식의 변형에 의해 $a^2 - ab + b^2 = (a + b)^2 - 3ab = 22^2 - 3 \\times 1 = 484 - 3 = 481$이다.",
    "questionPlan": {
      "reason": "무리수 대칭식 계산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "분모 유리화와 곱셈 공식 변형으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리화 켤레 무리수 대칭식의 값",
    "primaryMethod": "두 분수를 유리화하여 $a+b$와 $ab$를 구한 뒤 $(a+b)^2 - 3ab$에 대입한다.",
    "decisiveStep": "$a+b=22, ab=1$을 구하고 $22^2 - 3 = 481$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR",
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-012",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "나눗셈 조건으로 이차식 복원 후 인수분해",
    "category": "인수분해",
    "tags": [
      "나눗셈관계식",
      "이차식인수분해"
    ],
    "content": "$x$에 대한 어떤 이차식을 $2x - 1$로 나누었을 때 몫이 $x + 5$이고 나머지가 $-6$이다. 이 이차식을 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$(2x - 11)(x + 1)$",
      "$(2x + 1)(x - 11)$",
      "$(2x - 1)(x + 5)$",
      "$(2x + 5)(x - 1)$",
      "$(2x + 11)(x - 1)$"
    ],
    "answer": "⑤",
    "solution": "구하는 이차식은 $(2x - 1)(x + 5) - 6 = 2x^2 + 9x - 5 - 6 = 2x^2 + 9x - 11$이다.\n이를 인수분해하면 $2x^2 + 9x - 11 = (2x + 11)(x - 1)$이다.",
    "questionPlan": {
      "reason": "다항식 복원 및 인수분해 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개 후 인수분해로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "몫과 나머지 조건 이차식 인수분해",
    "primaryMethod": "나누는 식×몫+나머지로 이차식을 구한 뒤 다시 인수분해한다.",
    "decisiveStep": "$2x^2 + 9x - 11$을 구해 $(2x + 11)(x - 1)$로 인수분해하는 단계.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULAS",
      "CC_FACTORIZATION_CROSS_METHOD"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "켤레 무리수 대입 시 식 간단히 하여 값 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식전개",
      "대칭식"
    ],
    "content": "$x = 5 + 3\\sqrt{2}$, $y = 5 - 3\\sqrt{2}$일 때, $(x + 3)(y + 3) - (x - 1)(y - 1)$의 값은? [4점]",
    "choices": [
      "$32$",
      "$40$",
      "$42$",
      "$48$",
      "$52$"
    ],
    "answer": "④",
    "solution": "주어진 식을 먼저 전개하여 정리하면\n$(xy + 3x + 3y + 9) - (xy - x - y + 1) = 4(x + y) + 8$이다.\n$x + y = (5 + 3\\sqrt{2}) + (5 - 3\\sqrt{2}) = 10$이므로\n구하는 값은 $4 \\times 10 + 8 = 48$이다.",
    "questionPlan": {
      "reason": "식 변형 대입 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "동류항 소거와 합 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 소거를 이용한 무리수 식의 값",
    "primaryMethod": "식을 전개해 $xy$ 항을 소거하고 $x+y$만 남긴 뒤 주어진 값을 대입한다.",
    "decisiveStep": "주어진 식이 $4(x+y)+8$로 정리됨을 확인하고 $x+y=10$을 대입하는 단계.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-019",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈 공식 변형으로 합의 제곱 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식의변형"
    ],
    "content": "$a - b = 4$, $a^2 + b^2 = 26$일 때, $(a + b)^2$의 값은? [4점]",
    "choices": [
      "$36$",
      "$38$",
      "$40$",
      "$42$",
      "$46$"
    ],
    "answer": "①",
    "solution": "$a^2 + b^2 = (a - b)^2 + 2ab$이므로 $26 = 4^2 + 2ab = 16 + 2ab$에서 $2ab = 10$이다.\n따라서 $(a + b)^2 = a^2 + b^2 + 2ab = 26 + 10 = 36$이다.",
    "questionPlan": {
      "reason": "곱셈 공식 변형 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "대칭식 항등식 적용으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "차와 제곱합으로 합의 제곱 구하기",
    "primaryMethod": "$a^2+b^2 = (a-b)^2 + 2ab$에서 $2ab$를 구해 $(a+b)^2$에 대입한다.",
    "decisiveStep": "$2ab = 10$을 구하고 $(a+b)^2 = 26 + 10 = 36$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-019",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분모 유리화 후 근호 소거를 이용한 이차식의 값",
    "category": "다항식의 곱셈",
    "tags": [
      "분모의유리화",
      "식의값"
    ],
    "content": "$x = \\frac{3}{4 - \\sqrt{13}}$일 때, $x^2 - 8x + 11$의 값은? [4점]",
    "choices": [
      "$4$",
      "$8$",
      "$10$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "분모를 유리화하면 $x = \\frac{3(4 + \\sqrt{13})}{16 - 13} = 4 + \\sqrt{13}$이다.\n$4$를 이항하면 $x - 4 = \\sqrt{13}$이고, 양변을 제곱하면 $x^2 - 8x + 16 = 13$, 즉 $x^2 - 8x = -3$이다.\n따라서 $x^2 - 8x + 11 = -3 + 11 = 8$이다.",
    "questionPlan": {
      "reason": "식의 값 계산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "유리화 및 이항 제곱 변형으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모 유리화 후 제곱 변형 식의 값",
    "primaryMethod": "분모를 유리화한 뒤 무리수 항만 우변에 남겨 양변을 제곱한다.",
    "decisiveStep": "$x - 4 = \\sqrt{13}$을 제곱해 $x^2 - 8x = -3$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOMINATOR",
      "CC_MULTIPLICATION_FORMULAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-019",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "합차 공식을 이용한 분수 꼴 수의 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "수의계산"
    ],
    "content": "곱셈 공식을 이용하여 $\\frac{2026^2 - 2024^2}{2025}$을 계산한 값은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$8$"
    ],
    "answer": "④",
    "solution": "분자에 합차 공식 $a^2 - b^2 = (a + b)(a - b)$를 적용하면\n$\\frac{2026^2 - 2024^2}{2025} = \\frac{(2026 + 2024)(2026 - 2024)}{2025} = \\frac{4050 \\times 2}{2025} = 2 \\times 2 = 4$이다.",
    "questionPlan": {
      "reason": "수의 계산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합차 공식과 약분으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식을 이용한 분수 수 계산",
    "primaryMethod": "분자의 제곱의 차를 합차 공식으로 인수분해한 뒤 분모 $2025$와 약분한다.",
    "decisiveStep": "$2026 + 2024 = 4050 = 2 \\times 2025$임을 이용해 약분하는 단계.",
    "crossConceptKeys": [
      "CC_MULTIPLICATION_FORMULAS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-018",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "전개 항등식의 미정계수 결정 및 합차",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식전개",
      "미정계수"
    ],
    "content": "$(ax - 4)(5x + b) = 15x^2 + cx - 28$가 $x$에 대한 항등식일 때, 상수 $a, b, c$에 대하여 $a - b + c$의 값은? [4점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$3$",
      "$11$"
    ],
    "answer": "③",
    "solution": "좌변을 전개하면 $(ax - 4)(5x + b) = 5ax^2 + (ab - 20)x - 4b$이다.\n양변의 계수를 비교하면 $5a = 15$에서 $a = 3$, $-4b = -28$에서 $b = 7$이다.\n따라서 $c = ab - 20 = 3 \\times 7 - 20 = 1$이고, $a - b + c = 3 - 7 + 1 = -3$이다.",
    "questionPlan": {
      "reason": "항등식 계수 비교 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "전개와 계수 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 전개 항등식 미정계수",
    "primaryMethod": "좌변을 전개해 $x^2$의 계수, 상수항, $x$의 계수를 차례로 비교한다.",
    "decisiveStep": "$a=3, b=7$을 먼저 구해 $c=1$을 얻고 $a-b+c=-3$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_COEFFICIENT_MATCHING"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-017",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수 묶기를 통한 인수 판별",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수찾기"
    ],
    "content": "다음 중 다항식 $4x^3y - 12x^2y^2$의 인수가 아닌 것은? [3점]",
    "choices": [
      "$4x^2$",
      "$xy$",
      "$x - 3y$",
      "$2x(x - 3y)$",
      "$x - 3$"
    ],
    "answer": "⑤",
    "solution": "공통인수 $4x^2y$로 묶으면 $4x^3y - 12x^2y^2 = 4x^2y(x - 3y)$이다.\n따라서 $4x^2$, $xy$, $x - 3y$, $2x(x - 3y)$는 모두 인수이지만 $x - 3$은 인수가 아니다.",
    "questionPlan": {
      "reason": "공통인수 판별 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "공통인수 추출과 인수 확인으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 묶기 후 인수가 아닌 것 고르기",
    "primaryMethod": "공통인수 $4x^2y$를 묶어 낸 뒤 각 선지가 약수 형태인지 확인한다.",
    "decisiveStep": "일차식 인수가 $x - 3y$이므로 $x - 3$은 인수가 아님을 판별하는 단계.",
    "crossConceptKeys": [
      "CC_COMMON_FACTOR_EXTRACTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "분수 상수항을 포함한 완전제곱식 일차항 계수",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "식 $16x^2 + \\square x + \\frac{1}{9}$이 완전제곱식이 되도록 하는 $\\square$ 안에 알맞은 수는? [4점]",
    "choices": [
      "$\\pm\\frac{8}{3}$",
      "$\\pm\\frac{4}{3}$",
      "$\\pm\\frac{8}{9}$",
      "$\\pm\\frac{2}{3}$",
      "$\\pm\\frac{4}{9}$"
    ],
    "answer": "①",
    "solution": "$16x^2 = (4x)^2$, $\\frac{1}{9} = \\left(\\frac{1}{3}\\right)^2$이므로 완전제곱식이 되려면\n$\\left(4x \\pm \\frac{1}{3}\\right)^2 = 16x^2 \\pm \\frac{8}{3}x + \\frac{1}{9}$이어야 한다.\n따라서 $\\square$ 안에 알맞은 수는 $\\pm\\frac{8}{3}$이다.",
    "questionPlan": {
      "reason": "완전제곱식 조건 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 공식 적용으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 일차항 계수 구하기",
    "primaryMethod": "양 끝 항을 $(4x)^2$과 $(\\frac{1}{3})^2$으로 보고 가운데 항 $\\pm 2ab$를 구한다.",
    "decisiveStep": "부호가 양·음 모두 가능하므로 $\\pm\\frac{8}{3}$임을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_CONDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-023",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "범위 조건에서 완전제곱식 제곱근 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "완전제곱식"
    ],
    "content": "$-2 < x < 3$일 때, $\\sqrt{x^2 + 4x + 4} + \\sqrt{x^2 - 6x + 9}$를 간단히 하면? [4점]",
    "choices": [
      "$2x - 1$",
      "$1 - 2x$",
      "$-5$",
      "$5$",
      "$2x + 5$"
    ],
    "answer": "④",
    "solution": "근호 안을 완전제곱식으로 고치면 $\\sqrt{(x + 2)^2} + \\sqrt{(x - 3)^2} = |x + 2| + |x - 3|$이다.\n$-2 < x < 3$이므로 $x + 2 > 0$, $x - 3 < 0$이다.\n따라서 $|x + 2| + |x - 3| = (x + 2) - (x - 3) = 5$이다.",
    "questionPlan": {
      "reason": "근호 식 정리 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "완전제곱식 변환과 부호 판별으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "범위 조건 완전제곱식 제곱근 정리",
    "primaryMethod": "근호 안을 완전제곱식으로 바꾸고 범위 $-2 < x < 3$으로 각 식의 부호를 판별한다.",
    "decisiveStep": "$x+2 > 0$과 $x-3 < 0$을 적용해 $(x+2) + (3-x) = 5$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_SIGN_DETERMINATION"
    ],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "세 항 완전제곱식 묶기 후 합차 공식 인수분해",
    "category": "인수분해",
    "tags": [
      "복잡한인수분해",
      "합차공식"
    ],
    "content": "다항식 $9x^2 - y^2 - 16z^2 + 8yz$를 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$(3x + y + 4z)(3x - y - 4z)$",
      "$(3x + y - 4z)(3x - y + 4z)$",
      "$(3x + y - 4z)(3x + y + 4z)$",
      "$(3x - y - 4z)(3x - y + 4z)$",
      "$(9x + y - 4z)(x - y + 4z)$"
    ],
    "answer": "②",
    "solution": "뒤의 세 항을 $-1$로 묶으면 완전제곱식이 된다.\n$9x^2 - (y^2 - 8yz + 16z^2) = (3x)^2 - (y - 4z)^2$\n합차 공식을 적용하면 $(3x + y - 4z)(3x - y + 4z)$이다.",
    "questionPlan": {
      "reason": "항 4개 인수분해 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "3항+1항 군분류와 합차 공식 적용으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4항 다항식 완전제곱식·합차 인수분해",
    "primaryMethod": "$y, z$가 들어 있는 세 항을 음수로 묶어 완전제곱식으로 만든 뒤 합차 공식을 적용한다.",
    "decisiveStep": "$-(y - 4z)^2$을 빼는 과정에서 두 번째 인수의 부호가 $-y + 4z$가 됨을 주의하는 단계.",
    "crossConceptKeys": [
      "CC_FACTORIZATION_GROUPING",
      "CC_FACTORIZATION_DIFF_SQUARES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-024",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "거듭제곱의 차 인수분해를 이용한 두 자리 약수 판별",
    "category": "인수분해",
    "tags": [
      "인수분해활용",
      "약수판별"
    ],
    "content": "인수분해 공식을 이용하여 $5^4 - 1$의 약수를 구할 때, 다음 두 자리 자연수 중 $5^4 - 1$의 약수가 아닌 것은? [4점]",
    "choices": [
      "$12$",
      "$13$",
      "$18$",
      "$26$",
      "$39$"
    ],
    "answer": "③",
    "solution": "합차 공식을 차례로 적용하면\n$5^4 - 1 = (5^2 + 1)(5^2 - 1) = 26 \\times 24 = (2 \\times 13) \\times (2^3 \\times 3) = 2^4 \\times 3 \\times 13$이다.\n따라서 $12 = 2^2 \\times 3$, $13$, $26 = 2 \\times 13$, $39 = 3 \\times 13$은 모두 약수이지만,\n$18 = 2 \\times 3^2$은 소인수 $3$이 두 번 곱해져 있으므로 약수가 아니다.",
    "questionPlan": {
      "reason": "수의 인수분해 활용 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합차 공식 분해와 소인수 비교로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱 차의 인수분해와 약수 판별",
    "primaryMethod": "$5^4 - 1$을 합차 공식으로 인수분해해 소인수분해 결과를 구한 뒤 각 선지를 판별한다.",
    "decisiveStep": "$5^4 - 1 = 2^4 \\times 3 \\times 13$에는 $3$이 $1$개뿐이므로 $18 = 2 \\times 3^2$이 약수가 아님을 찾는 단계.",
    "crossConceptKeys": [
      "CC_FACTORIZATION_DIFF_SQUARES",
      "CC_PRIME_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-026",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수의 정수 부분과 소수 부분을 이용한 식의 값 서술형",
    "category": "제곱근과 실수",
    "tags": [
      "서술형",
      "정수부분",
      "소수부분"
    ],
    "content": "[서술형 1] $4\\sqrt{2}$의 정수 부분을 $a$, 소수 부분을 $b$라 할 때, $a, b$의 값과 $\\sqrt{2}a - 2b$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$a = 5$, $b = 4\\sqrt{2} - 5$, $\\sqrt{2}a - 2b = 10 - 3\\sqrt{2}$",
    "solution": "$4\\sqrt{2} = \\sqrt{32}$이고 $25 < 32 < 36$이므로 $5 < \\sqrt{32} < 6$이다.\n따라서 정수 부분은 $a = 5$, 소수 부분은 $b = 4\\sqrt{2} - 5$이다.\n이를 $\\sqrt{2}a - 2b$에 대입하면\n$\\sqrt{2} \\times 5 - 2(4\\sqrt{2} - 5) = 5\\sqrt{2} - 8\\sqrt{2} + 10 = 10 - 3\\sqrt{2}$이다.",
    "questionPlan": {
      "reason": "무리수의 정수·소수 부분 계산 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "부등식 범위 추정과 식 대입으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리수의 정수·소수 부분 식의 값 서술형",
    "primaryMethod": "$4\\sqrt{2}=\\sqrt{32}$로 고쳐 연속한 두 제곱수 $25, 36$ 사이에 있음을 이용해 $a, b$를 구한다.",
    "decisiveStep": "$a = 5, b = 4\\sqrt{2} - 5$를 구한 뒤 $5\\sqrt{2} - 2(4\\sqrt{2}-5) = 10 - 3\\sqrt{2}$를 계산하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY",
      "CC_RADICAL_MIXED_OPERATIONS"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-006",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "두 직각삼각형의 빗변을 이용한 수직선 위 두 점 사이의 거리",
    "category": "제곱근과 실수",
    "tags": [
      "서술형",
      "수직선",
      "무리수작도"
    ],
    "content": "[서술형 2] 아래 그림과 같이 수직선에서 $\\overline{AB} = \\overline{PB}$, $\\overline{CD} = \\overline{CQ}$가 되도록 두 점 $P, Q$를 정하였다. (단, $B$는 $-1$, $C$는 $3$에 대응하고, $P$는 $B$의 왼쪽, $Q$는 $C$의 오른쪽에 있으며, $AB$는 가로 $3$, 세로 $2$, $CD$는 가로 $2$, 세로 $1$인 직각삼각형의 빗변이다.) 점 $P$에 대응하는 수, 점 $Q$에 대응하는 수, 그리고 선분 $PQ$의 길이를 각각 구하시오. [7점]",
    "choices": [],
    "answer": "$P: -1 - \\sqrt{13}$, $Q: 3 + \\sqrt{5}$, $\\overline{PQ} = 4 + \\sqrt{5} + \\sqrt{13}$",
    "solution": "직각삼각형의 빗변의 길이를 피타고라스 정리로 구하면 $\\overline{AB} = \\sqrt{3^2 + 2^2} = \\sqrt{13}$, $\\overline{CD} = \\sqrt{2^2 + 1^2} = \\sqrt{5}$이다.\n점 $P$는 $B(-1)$의 왼쪽에 있으므로 대응하는 수는 $-1 - \\sqrt{13}$이고,\n점 $Q$는 $C(3)$의 오른쪽에 있으므로 대응하는 수는 $3 + \\sqrt{5}$이다.\n따라서 선분 $PQ$의 길이는 $(3 + \\sqrt{5}) - (-1 - \\sqrt{13}) = 4 + \\sqrt{5} + \\sqrt{13}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_동산중_1학기_중간_중3_유사3_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림에 주어진 관계에서 좌표를 계산한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직선 위 두 무리수 점 좌표와 거리 서술형",
    "primaryMethod": "피타고라스 정리로 두 대각선 길이를 구하고, 왼쪽·오른쪽 방향에 맞춰 좌표를 정한 뒤 차로 거리를 구한다.",
    "decisiveStep": "$(3 + \\sqrt{5}) - (-1 - \\sqrt{13}) = 4 + \\sqrt{5} + \\sqrt{13}$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_RADICAL_CONSTRUCT",
      "CC_RADICAL_MIXED_OPERATIONS"
    ],
    "conditionKeys": [
      "COND_LEFT_DIRECTION",
      "COND_RIGHT_DIRECTION"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/21_동산중_1학기_중간_중3_유사3/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-005",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식의 인수분해와 공통인수 구하기 서술형",
    "category": "인수분해",
    "tags": [
      "서술형",
      "공통인수",
      "인수분해"
    ],
    "content": "[서술형 3] 다음 두 다항식을 각각 인수분해하고, 두 다항식의 공통인수를 구하시오. [6점]<div class='box'>$9x^2 - 16y^2,\\qquad 9x^2 + 24xy + 16y^2$</div> 공통인수는 $x,y$의 계수가 서로소인 정수이고 $x$의 계수가 양수인 일차식으로 구하시오.",
    "choices": [],
    "answer": "$(3x + 4y)(3x - 4y)$, $(3x + 4y)^2$, 공통인수: $3x + 4y$",
    "solution": "합차 공식에 의해 $9x^2 - 16y^2 = (3x)^2 - (4y)^2 = (3x + 4y)(3x - 4y)$이다.\n완전제곱식 공식에 의해 $9x^2 + 24xy + 16y^2 = (3x)^2 + 2 \\cdot 3x \\cdot 4y + (4y)^2 = (3x + 4y)^2$이다.\n따라서 두 다항식의 공통인수는 $3x + 4y$이다. 두 계수가 서로소이고 $x$의 계수가 양수인 대표 공통인수는 $3x+4y$이다.",
    "questionPlan": {
      "reason": "다항식 인수분해 문항으로 시각자료가 불필요하다.",
      "mode": "EXEMPT"
    },
    "solutionPlan": {
      "reason": "합차 공식과 완전제곱식 적용으로 완결된다.",
      "mode": "EXEMPT"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식 인수분해와 공통인수 서술형",
    "primaryMethod": "두 이차식을 각각 합차 공식과 완전제곱식으로 인수분해한 뒤 공통인수를 찾는다.",
    "decisiveStep": "공통으로 들어 있는 일차식 인수가 $3x + 4y$임을 찾는 단계.",
    "crossConceptKeys": [
      "CC_FACTORIZATION_DIFF_SQUARES",
      "CC_PERFECT_SQUARE_CONDITION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  }
];
