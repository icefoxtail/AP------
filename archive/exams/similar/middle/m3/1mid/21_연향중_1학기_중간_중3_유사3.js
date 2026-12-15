window.examTitle = "21_연향중_1학기_중간_중3_유사3";
window.examDisplayTitle = "2021 연향중 1학기 중간고사 중3 수학 유사3";
window.examMeta = {
  "stem": "21_연향중_1학기_중간_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1mid/21_연향중_1학기_중간_중3_기출.js",
  "examFolder": "1mid",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-12-12",
  "ans_seq": [
    3,
    5,
    1,
    4,
    2,
    5,
    2,
    3,
    1,
    4,
    2,
    5,
    3,
    1,
    4,
    1,
    3,
    5,
    2,
    4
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
    "conceptClusterKey": "제곱근의 뜻과 성질 거짓 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "거짓판별"
    ],
    "content": "다음 &lt;보기&gt; 중 옳지 않은 것만을 있는 대로 고른 것은? [3점]<div class='box'>ㄱ. $0$의 제곱근은 $0$ 하나뿐이다.<br>ㄴ. $\\sqrt{(-5)^2}$의 음의 제곱근은 $-5$이다.<br>ㄷ. $-\\sqrt{121} = -11$<br>ㄹ. 양수 $a$의 제곱근은 $\\pm\\sqrt{a}$로 두 개이고, 그 합은 항상 $0$이다.<br>ㅁ. $\\sqrt{0.09} = 0.03$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄴ, ㅁ",
      "ㄷ, ㅁ",
      "ㄱ, ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "ㄱ. $x^2 = 0$을 만족시키는 $x$는 $0$뿐이므로 옳다.\nㄴ. $\\sqrt{(-5)^2} = |-5| = 5$이므로 $5$의 음의 제곱근은 $-\\sqrt{5}$이다. (옳지 않음)\nㄷ. $-\\sqrt{121} = -\\sqrt{11^2} = -11$이므로 옳다.\nㄹ. 양수 $a$의 두 제곱근 $\\sqrt{a}$와 $-\\sqrt{a}$의 합은 $\\sqrt{a} + (-\\sqrt{a}) = 0$이므로 옳다.\nㅁ. $0.3^2 = 0.09$이므로 $\\sqrt{0.09} = 0.3$이다. (옳지 않음)\n따라서 옳지 않은 것은 ㄴ, ㅁ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 성질과 소수의 제곱근에서 옳지 않은 보기를 가려내는 기본 문항이다.",
    "primaryMethod": "각 보기를 제곱근의 정의와 성질에 따라 참·거짓으로 판별한다.",
    "decisiveStep": "ㄴ에서 $\\sqrt{(-5)^2}=5$의 제곱근을 $-\\sqrt{5}$로, ㅁ에서 $\\sqrt{0.09}=0.3$으로 바로잡는 단계.",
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
    "conceptClusterKey": "제곱근표와 100의 거듭제곱근 차 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의값",
      "근호변환"
    ],
    "content": "$\\sqrt{2.9} \\approx 1.703$, $\\sqrt{29} \\approx 5.385$일 때, $\\sqrt{2900} - \\sqrt{0.029}$의 근삿값은? [3점]",
    "choices": [
      "$16.8597$",
      "$52.147$",
      "$53.3115$",
      "$53.532$",
      "$53.6797$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{2900} = \\sqrt{29 \\times 100} = 10\\sqrt{29} \\approx 10 \\times 5.385 = 53.85$\n$\\sqrt{0.029} = \\sqrt{\\frac{2.9}{100}} = \\frac{\\sqrt{2.9}}{10} \\approx \\frac{1.703}{10} = 0.1703$\n따라서 $\\sqrt{2900} - \\sqrt{0.029} \\approx 53.85 - 0.1703 = 53.6797$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$10^2$ 배율 이동을 두 항에 각각 적용해 차를 구하는 기본 문항이다.",
    "primaryMethod": "근호 안의 수를 $29 \\times 100$과 $\\frac{2.9}{100}$으로 분리한다.",
    "decisiveStep": "$53.85 - 0.1703 = 53.6797$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-006",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "유리화와 근호 덧셈 뺄셈 계수 비교",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모유리화",
      "동류항정리"
    ],
    "content": "$\\frac{12}{\\sqrt{3}} + \\sqrt{98} - \\sqrt{27} - \\frac{6}{\\sqrt{2}} = a\\sqrt{2} + b\\sqrt{3}$일 때, 두 유리수 $a, b$에 대하여 $ab$의 값은? [3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$\\frac{12}{\\sqrt{3}} = \\frac{12\\sqrt{3}}{3} = 4\\sqrt{3}$, $\\sqrt{98} = 7\\sqrt{2}$, $\\sqrt{27} = 3\\sqrt{3}$, $\\frac{6}{\\sqrt{2}} = \\frac{6\\sqrt{2}}{2} = 3\\sqrt{2}$\n주어진 식은\n$(7\\sqrt{2} - 3\\sqrt{2}) + (4\\sqrt{3} - 3\\sqrt{3}) = 4\\sqrt{2} + \\sqrt{3}$\n따라서 $a = 4$, $b = 1$이므로 $ab = 4 \\times 1 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화와 제곱인수 정리를 함께 수행해 계수를 비교하는 문항이다.",
    "primaryMethod": "각 항을 유리화하고 간단히 한 뒤 $\\sqrt{2}$, $\\sqrt{3}$의 동류항으로 묶는다.",
    "decisiveStep": "$a = 4$, $b = 1$을 구해 $ab = 4$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZATION",
      "CC_RADICAL_ADDITION_SUBTRACTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수의 대소 관계 순위 판별",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "실수비교"
    ],
    "content": "다음 다섯 개의 수 중 두 번째로 큰 수는? [3점]",
    "choices": [
      "$2\\sqrt{6}-1$",
      "$4$",
      "$5-\\sqrt{2}$",
      "$3\\sqrt{3}-1$",
      "$\\sqrt{15}+1$"
    ],
    "answer": "④",
    "solution": "$\\sqrt{15} + 1$에서 $3 < \\sqrt{15} < 4$이므로 $4 < \\sqrt{15} + 1 < 5$이다.\n$3\\sqrt{3} - 1 = \\sqrt{27} - 1$에서 $5 < \\sqrt{27} < 6$이므로 $4 < 3\\sqrt{3} - 1 < 5$이다.\n두 수를 비교하면 $(\\sqrt{15} + 1) - (\\sqrt{27} - 1) = \\sqrt{15} + 2 - \\sqrt{27}$이고,\n$(\\sqrt{15} + 2)^2 = 19 + 4\\sqrt{15} > 19 + 12 = 31 > 27 = (\\sqrt{27})^2$이므로 $\\sqrt{15} + 1 > 3\\sqrt{3} - 1 > 4$이다.\n또한 $2\\sqrt{6} - 1 = \\sqrt{24} - 1 < 5 - 1 = 4$이고, $5 - \\sqrt{2} < 5 - 1 = 4$이다.\n따라서 다섯 수 중 가장 큰 수는 $\\sqrt{15} + 1$, 두 번째로 큰 수는 $3\\sqrt{3} - 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호가 포함된 다섯 실수의 크기를 비교해 순위를 정하는 문항이다.",
    "primaryMethod": "기준값 $4$를 중심으로 분류한 뒤 $4$보다 큰 두 수의 차를 비교한다.",
    "decisiveStep": "$\\sqrt{15} + 1 > 3\\sqrt{3} - 1 > 4$임을 판별하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "제곱근 표현 이중 해석 및 식의 값",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "식의값"
    ],
    "content": "$a$가 $\\sqrt{(-16)^2}$의 양의 제곱근이고, $b$가 $\\sqrt{81}$의 음의 제곱근일 때, $a - 2b$의 값은? [4점]",
    "choices": [
      "$7$",
      "$10$",
      "$12$",
      "$14$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{(-16)^2} = |-16| = 16$이므로 $16$의 양의 제곱근은 $a = 4$이다.\n$\\sqrt{81} = 9$이므로 $9$의 음의 제곱근은 $b = -3$이다.\n따라서 $a - 2b = 4 - 2 \\times (-3) = 4 + 6 = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 표현의 값을 먼저 구한 뒤 그 수의 제곱근을 찾아 식에 대입하는 문항이다.",
    "primaryMethod": "$\\sqrt{(-16)^2}=16$과 $\\sqrt{81}=9$를 먼저 계산한 뒤 각각의 양·음의 제곱근을 구한다.",
    "decisiveStep": "$a = 4$, $b = -3$을 얻어 $a - 2b = 10$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "범위 조건에서의 제곱근 부호 판별",
    "category": "제곱근과 실수",
    "tags": [
      "근호성질",
      "부호판별"
    ],
    "content": "$1 < a < 4$일 때, $\\sqrt{(a-1)^2} - \\sqrt{(a-4)^2} + \\sqrt{(2a-10)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$2a - 5$",
      "$-2a + 5$",
      "$4a - 15$",
      "$-5$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$1 < a < 4$이므로 $a - 1 > 0$, $a - 4 < 0$, $2a - 10 < 0$이다.\n$\\sqrt{(a-1)^2} = |a-1| = a - 1$\n$\\sqrt{(a-4)^2} = |a-4| = -(a - 4) = -a + 4$\n$\\sqrt{(2a-10)^2} = |2a-10| = -(2a - 10) = -2a + 10$\n따라서 주어진 식은\n$(a - 1) - (-a + 4) + (-2a + 10) = a - 1 + a - 4 - 2a + 10 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "범위 $1 < a < 4$에서 각 일차식의 부호를 판별해 근호를 벗기는 문항이다.",
    "primaryMethod": "$\\sqrt{A^2} = |A|$를 이용해 각 식의 부호에 따라 절댓값을 푼다.",
    "decisiveStep": "$-(-a + 4)$의 괄호 앞 음수 부호를 정확히 분배해 상수 $5$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "정사각형 넓이의 차와 둘레 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "정사각형넓이",
      "도형응용"
    ],
    "content": "한 변의 길이가 $\\sqrt{41}\\,\\mathrm{m}$인 정사각형 모양의 땅에서 한 변의 길이가 $4\\,\\mathrm{m}$인 정사각형 모양의 연못을 제외한 나머지 부분의 넓이와 같은 넓이를 갖는 정사각형 모양의 화단을 만들 때, 이 화단의 둘레의 길이는? [4점]",
    "choices": [
      "$5\\,\\mathrm{m}$",
      "$20\\,\\mathrm{m}$",
      "$24\\,\\mathrm{m}$",
      "$25\\,\\mathrm{m}$",
      "$40\\,\\mathrm{m}$"
    ],
    "answer": "②",
    "solution": "땅의 넓이는 $(\\sqrt{41})^2 = 41\\,\\mathrm{m}^2$이고, 연못의 넓이는 $4^2 = 16\\,\\mathrm{m}^2$이다.\n나머지 부분의 넓이는 $41 - 16 = 25\\,\\mathrm{m}^2$이다.\n넓이가 $25\\,\\mathrm{m}^2$인 정사각형 화단의 한 변의 길이는 $\\sqrt{25} = 5\\,\\mathrm{m}$이므로,\n화단의 둘레의 길이는 $4 \\times 5 = 20\\,\\mathrm{m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형 넓이의 차로 새 정사각형의 한 변과 둘레를 구하는 문항이다.",
    "primaryMethod": "두 정사각형의 넓이 차 $41 - 16 = 25$에서 한 변의 길이 $5$를 구한 뒤 $4$배한다.",
    "decisiveStep": "한 변의 길이 $5\\,\\mathrm{m}$에서 멈추지 않고 둘레 $20\\,\\mathrm{m}$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "실수와 수직선의 성질 옳은 설명 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "실수체계",
      "수직선대응"
    ],
    "content": "다음 중 두 실수와 수직선에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "유리수와 무리수를 통틀어 정수라고 한다.",
      "$\\sqrt{2}$와 $\\sqrt{3}$ 사이에는 유리수가 존재하지 않는다.",
      "서로 다른 두 무리수 사이에는 무수히 많은 유리수와 무수히 많은 무리수가 있다.",
      "유한소수로 나타낼 수 없는 수는 모두 무리수이다.",
      "수직선 위의 한 점에는 유리수 또는 무리수 중 둘 다 대응할 수 있는 점도 있다."
    ],
    "answer": "③",
    "solution": "① 유리수와 무리수를 통틀어 실수라고 한다. (거짓)\n② $\\sqrt{2}$와 $\\sqrt{3}$ 사이에는 무수히 많은 유리수가 있다. (거짓)\n③ 서로 다른 두 실수(무리수 포함) 사이에는 무수히 많은 유리수와 무리수가 있다. (참)\n④ 유한소수로 나타낼 수 없는 소수 중 순환소수는 유리수이다. (거짓)\n⑤ 실수와 수직선 위의 점은 일대일 대응이므로 한 점에는 유리수 또는 무리수 중 하나만 대응한다. (거짓)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수의 분류, 조밀성, 수직선 일대일 대응 개념을 정확히 구별하는 문항이다.",
    "primaryMethod": "실수 체계와 순환소수, 수직선 대응의 기본 명제를 하나씩 검증한다.",
    "decisiveStep": "유리수·무리수의 조밀성 명제인 ③이 참임을 판별하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_DENSITY",
      "CC_REAL_NUMBER_LINE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-005",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "분배법칙을 포함한 근호의 혼합 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분배법칙",
      "근호혼합계산"
    ],
    "content": "$2\\sqrt{3}(\\sqrt{6} - \\sqrt{3}) + \\sqrt{8}(3 - \\sqrt{2}) - \\sqrt{18} = a + b\\sqrt{2}$일 때, 두 유리수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$1$",
      "$7$",
      "$13$",
      "$19$"
    ],
    "answer": "①",
    "solution": "$2\\sqrt{3}(\\sqrt{6} - \\sqrt{3}) = 2\\sqrt{18} - 6 = 6\\sqrt{2} - 6$\n$\\sqrt{8}(3 - \\sqrt{2}) = 3\\sqrt{8} - \\sqrt{16} = 6\\sqrt{2} - 4$\n$-\\sqrt{18} = -3\\sqrt{2}$\n모두 더하면\n$(6\\sqrt{2} - 6) + (6\\sqrt{2} - 4) - 3\\sqrt{2} = -10 + 9\\sqrt{2}$\n따라서 $a = -10$, $b = 9$이므로 $a + b = -10 + 9 = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "괄호가 있는 무리식 전개 후 유리수 부분과 무리수 부분을 분리하는 문항이다.",
    "primaryMethod": "분배법칙으로 괄호를 푼 뒤 $\\sqrt{18}=3\\sqrt{2}$, $\\sqrt{8}=2\\sqrt{2}$로 고쳐 정리한다.",
    "decisiveStep": "$a = -10$, $b = 9$를 얻어 $a + b = -1$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION_DIVISION",
      "CC_RADICAL_ADDITION_SUBTRACTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-010",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "유리화와 근호 식의 나눗셈 값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모유리화",
      "식의값"
    ],
    "content": "$a = \\sqrt{54} - \\frac{12}{\\sqrt{6}}$, $b = \\frac{\\sqrt{10}}{2\\sqrt{5}} + \\frac{3}{\\sqrt{2}}$일 때, $\\frac{b}{a}$의 값은? [4점]",
    "choices": [
      "$\\frac{\\sqrt{3}}{3}$",
      "$\\frac{2\\sqrt{2}}{3}$",
      "$1$",
      "$\\frac{2\\sqrt{3}}{3}$",
      "$2\\sqrt{3}$"
    ],
    "answer": "④",
    "solution": "$a = 3\\sqrt{6} - \\frac{12\\sqrt{6}}{6} = 3\\sqrt{6} - 2\\sqrt{6} = \\sqrt{6}$\n$b = \\frac{\\sqrt{2}}{2} + \\frac{3\\sqrt{2}}{2} = \\frac{4\\sqrt{2}}{2} = 2\\sqrt{2}$\n따라서 $\\frac{b}{a} = \\frac{2\\sqrt{2}}{\\sqrt{6}} = \\frac{2}{\\sqrt{3}} = \\frac{2\\sqrt{3}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a, b$를 각각 유리화하여 간단히 한 뒤 몫 $\\frac{b}{a}$를 유리화하는 문항이다.",
    "primaryMethod": "$a, b$를 동류항으로 정리한 다음 $\\frac{b}{a}$의 분모를 다시 유리화한다.",
    "decisiveStep": "$a = \\sqrt{6}$, $b = 2\\sqrt{2}$에서 $\\frac{2\\sqrt{2}}{\\sqrt{6}} = \\frac{2\\sqrt{3}}{3}$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZATION",
      "CC_RADICAL_MULTIPLICATION_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "세 정사각형 이어 붙인 도형의 둘레 역산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정사각형둘레",
      "근호방정식"
    ],
    "content": "다음 그림과 같이 넓이가 각각 $a\\,\\mathrm{cm}^2$, $4a\\,\\mathrm{cm}^2$, $9a\\,\\mathrm{cm}^2$ ($a > 0$)인 세 정사각형 모양의 종이를 왼쪽부터 주어진 순서대로 밑변이 한 직선 위에 놓이도록 빈틈없이 차례로 이어 붙였다. 이 도형 전체의 둘레의 길이가 $36\\sqrt{3}\\,\\mathrm{cm}$일 때, 가장 큰 정사각형의 넓이는? [4점]",
    "choices": [
      "$72\\,\\mathrm{cm}^2$",
      "$108\\,\\mathrm{cm}^2$",
      "$144\\,\\mathrm{cm}^2$",
      "$192\\,\\mathrm{cm}^2$",
      "$216\\,\\mathrm{cm}^2$"
    ],
    "answer": "②",
    "solution": "세 정사각형의 한 변의 길이는 각각 $\\sqrt{a}\\,\\mathrm{cm}$, $\\sqrt{4a} = 2\\sqrt{a}\\,\\mathrm{cm}$, $\\sqrt{9a} = 3\\sqrt{a}\\,\\mathrm{cm}$이다.\n도형 전체의 가로 길이는 $\\sqrt{a} + 2\\sqrt{a} + 3\\sqrt{a} = 6\\sqrt{a}\\,\\mathrm{cm}$이고, 가장 높은 세로 길이는 $3\\sqrt{a}\\,\\mathrm{cm}$이다.\n따라서 전체 둘레의 길이는\n$2(6\\sqrt{a} + 3\\sqrt{a}) = 18\\sqrt{a}\\,\\mathrm{cm}$\n$18\\sqrt{a} = 36\\sqrt{3}$에서 $\\sqrt{a} = 2\\sqrt{3}$이므로 $a = (2\\sqrt{3})^2 = 12$이다.\n따라서 가장 큰 정사각형의 넓이는 $9a = 9 \\times 12 = 108\\,\\mathrm{cm}^2$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_연향중_1학기_중간_중3_유사3_plans/q11-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레의 길이가 주어졌을 때 한 변의 길이 비율을 이용해 거꾸로 넓이를 구하는 문항이다.",
    "primaryMethod": "세 정사각형의 한 변을 $\\sqrt{a}, 2\\sqrt{a}, 3\\sqrt{a}$로 두고 둘레 식 $18\\sqrt{a} = 36\\sqrt{3}$을 세운다.",
    "decisiveStep": "$\\sqrt{a} = 2\\sqrt{3}$에서 $a = 12$를 구해 $9a = 108$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION",
      "CC_RADICAL_ADDITION_SUBTRACTION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/21_연향중_1학기_중간_중3_유사3/q11-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": null,
    "templateKey": null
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
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "다항식 전개 항등식 계수 역추적",
    "category": "다항식의 곱셈",
    "tags": [
      "전개식계수",
      "항등식"
    ],
    "content": "$(2x + a)(5x - b)$를 전개한 식이 $10x^2 + 11x - 6$일 때, 두 정수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$(2x + a)(5x - b) = 10x^2 + (5a - 2b)x - ab$\n주어진 식과 계수를 비교하면 $5a - 2b = 11$, $ab = 6$이다.\n$ab = 6$인 정수 쌍 중 $5a - 2b = 11$을 만족시키는 것은 $a = 3$, $b = 2$이다.\n($5 \\times 3 - 2 \\times 2 = 15 - 4 = 11$)\n따라서 $a - b = 3 - 2 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식의 일차항 계수와 상수항을 연립해 두 정수를 구하는 문항이다.",
    "primaryMethod": "좌변을 전개해 $5a - 2b = 11$, $ab = 6$을 세운다.",
    "decisiveStep": "정수 조건에서 $a = 3, b = 2$를 확정해 $a - b = 1$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_EXPANSION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-017",
    "problemTypeKey": null,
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
    "conceptClusterKey": "완전제곱식 전개와 계수 합",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "곱셈공식"
    ],
    "content": "$(2x - a)^2 = bx^2 - 12x + c$이 $x$에 대한 항등식일 때, 세 상수 $a, b, c$에 대하여 $a + b + c$의 값은? [4점]",
    "choices": [
      "$12$",
      "$13$",
      "$16$",
      "$19$",
      "$22$"
    ],
    "answer": "③",
    "solution": "$(2x - a)^2 = 4x^2 - 4ax + a^2$이므로\n$b = 4$, $-4a = -12$에서 $a = 3$, $c = a^2 = 3^2 = 9$이다.\n따라서 $a + b + c = 3 + 4 + 9 = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항의 계수가 먼저 주어진 완전제곱식에서 나머지 상수를 구하는 문항이다.",
    "primaryMethod": "$(2x - a)^2 = 4x^2 - 4ax + a^2$과 우변의 각 항 계수를 비교한다.",
    "decisiveStep": "$-4a = -12$에서 $a = 3$을 먼저 구해 $c = 9$로 연결하는 단계.",
    "crossConceptKeys": [
      "CC_PERFECT_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-015",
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
    "conceptClusterKey": "합차 구조를 포함한 직육면체 겉넓이",
    "category": "다항식의 곱셈",
    "tags": [
      "직육면체겉넓이",
      "곱셈공식활용"
    ],
    "content": "다음 그림과 같이 밑면의 가로와 세로의 길이가 각각 $2x + 5$, $2x - 5$이고 높이가 $3x + 1$인 직육면체의 겉넓이는? (단, $x > \\frac{5}{2}$) [4점]",
    "choices": [
      "$32x^2 + 8x - 50$",
      "$16x^2 + 4x - 25$",
      "$32x^2 - 8x - 50$",
      "$32x^2 + 8x + 50$",
      "$28x^2 + 8x - 50$"
    ],
    "answer": "①",
    "solution": "직육면체의 겉넓이는 $2 \\times (\\text{밑넓이}) + (\\text{옆넓이})$이다.\n두 밑면의 넓이의 합: $2(2x + 5)(2x - 5) = 2(4x^2 - 25) = 8x^2 - 50$\n옆넓이: $2\\{(2x + 5) + (2x - 5)\\}(3x + 1) = 2(4x)(3x + 1) = 8x(3x + 1) = 24x^2 + 8x$\n따라서 겉넓이는 $(8x^2 - 50) + (24x^2 + 8x) = 32x^2 + 8x - 50$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "solid-figure-v1",
      "planPath": "21_연향중_1학기_중간_중3_유사3_plans/q14-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식이 적용되는 밑면을 가진 직육면체의 겉넓이를 구하는 문항이다.",
    "primaryMethod": "두 밑넓이 합과 밑면 둘레에 높이를 곱한 옆넓이를 각각 계산해 더한다.",
    "decisiveStep": "$2(2x+5)(2x-5) = 8x^2 - 50$과 옆넓이 $24x^2 + 8x$를 합산하는 단계.",
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES",
      "CC_POLYNOMIAL_EXPANSION"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/21_연향중_1학기_중간_중3_유사3/q14-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-020",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "세 항의 곱 부호 묶기와 합차 공식 전개",
    "category": "다항식의 곱셈",
    "tags": [
      "공통부분치환",
      "합차공식"
    ],
    "content": "$(x + 3y - 4)(x - 3y + 4)$를 전개하면? [4점]",
    "choices": [
      "$x^2 - 9y^2 - 24y - 16$",
      "$x^2 + 9y^2 - 24y + 16$",
      "$x^2 - 9y^2 + 24y + 16$",
      "$x^2 - 9y^2 + 24y - 16$",
      "$x^2 - 9y^2 + 12y - 16$"
    ],
    "answer": "④",
    "solution": "뒤의 두 항을 부호로 묶으면\n$(x + 3y - 4)(x - 3y + 4) = \\{x + (3y - 4)\\}\\{x - (3y - 4)\\}$\n합차 공식을 적용하면\n$= x^2 - (3y - 4)^2$\n$= x^2 - (9y^2 - 24y + 16)$\n$= x^2 - 9y^2 + 24y - 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 반대인 두 항 $(3y-4)$를 묶어 합차 공식으로 전개하는 문항이다.",
    "primaryMethod": "$3y - 4$를 한 문자로 보고 합차 공식 $A^2 - B^2$을 적용한다.",
    "decisiveStep": "$-(9y^2 - 24y + 16)$의 괄호를 풀 때 부호를 정확히 바꾸는 단계.",
    "crossConceptKeys": [
      "CC_DIFFERENCE_OF_SQUARES",
      "CC_PERFECT_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-017",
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식의 인수분해와 공통인수",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "이차식인수분해"
    ],
    "content": "두 다항식 $3x^2 - 12x + 12$, $2x^2 - x - 6$의 공통인 일차인수 중 $x$의 계수가 $1$인 것은? [4점]",
    "choices": [
      "$x - 2$",
      "$x + 2$",
      "$2x + 3$",
      "$2x - 3$",
      "$3(x - 2)$"
    ],
    "answer": "①",
    "solution": "$3x^2 - 12x + 12 = 3(x^2 - 4x + 4) = 3(x - 2)^2$\n$2x^2 - x - 6 = (2x + 3)(x - 2)$\n따라서 두 다항식의 공통인 인수는 $x - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식과 일반 이차식을 각각 인수분해해 공통인수를 찾는 문항이다.",
    "primaryMethod": "첫째 식은 공통인수 $3$을 묶어 완전제곱식으로, 둘째 식은 대각선 곱으로 인수분해한다.",
    "decisiveStep": "두 식에 공통으로 들어 있는 일차식 인수 $x - 2$를 찾는 단계.",
    "crossConceptKeys": [
      "CC_FACTORING_PERFECT_SQUARE",
      "CC_FACTORING_GENERAL_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수 묶기 후 합차 공식 완전 인수분해",
    "category": "인수분해",
    "tags": [
      "공통인수묶기",
      "합차인수분해"
    ],
    "content": "$3a(x - 1)^2 - 12a$를 완전히 인수분해하면? [5점]",
    "choices": [
      "$3a(x - 1)(x - 3)$",
      "$3a(x + 2)(x - 2)$",
      "$3a(x + 1)(x - 3)$",
      "$3a(x - 1)^2$",
      "$3a(x + 3)(x - 1)$"
    ],
    "answer": "③",
    "solution": "공통인수 $3a$로 먼저 묶으면\n$3a(x - 1)^2 - 12a = 3a\\{(x - 1)^2 - 4\\}$\n$= 3a\\{(x - 1)^2 - 2^2\\}$\n합차 공식을 적용하면\n$= 3a(x - 1 + 2)(x - 1 - 2) = 3a(x + 1)(x - 3)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $3a$를 묶어낸 뒤 $(x-1)^2 - 2^2$에 합차 공식을 적용하는 문항이다.",
    "primaryMethod": "먼저 $3a$를 묶고, 남은 제곱의 차를 합차 공식으로 인수분해한다.",
    "decisiveStep": "$(x - 1 + 2)(x - 1 - 2) = (x + 1)(x - 3)$으로 정리하는 단계.",
    "crossConceptKeys": [
      "CC_COMMON_FACTOR_EXTRACTION",
      "CC_FACTORING_DIFF_OF_SQUARES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "직사각형 넓이 이차식 계수 결정과 둘레 연결",
    "category": "인수분해",
    "tags": [
      "도형인수분해",
      "계수역산"
    ],
    "content": "넓이가 $6x^2 + axy - 12y^2$인 직사각형의 가로의 길이가 $2x - 3y$이다. 이 직사각형의 둘레의 길이를 $x, y$에 대한 일차식으로 나타낸 식이 $px + qy$일 때, 세 상수 $a, p, q$에 대하여 $a + p + q$의 값은? (단, $x > 2y > 0$) [5점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "넓이 $6x^2 + axy - 12y^2$이 $(2x - 3y)(mx + ny)$로 인수분해된다고 하자.\n$x^2$의 계수에서 $2m = 6 \\implies m = 3$, $y^2$의 계수에서 $-3n = -12 \\implies n = 4$이다.\n따라서 세로의 길이는 $3x + 4y$이고,\n$(2x - 3y)(3x + 4y) = 6x^2 + 8xy - 9xy - 12y^2 = 6x^2 - xy - 12y^2$이므로 $a = -1$이다.\n둘레의 길이는 $2\\{(2x - 3y) + (3x + 4y)\\} = 2(5x + y) = 10x + 2y$이므로 $p = 10$, $q = 2$이다.\n따라서 $a + p + q = -1 + 10 + 2 = 11$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수 계수 $a$와 세로 길이를 동시에 역산한 뒤 둘레 계수까지 합산하는 발전형 문항이다.",
    "primaryMethod": "가로의 길이 $2x - 3y$와 최고차항·상수항 계수로 세로의 길이 $3x + 4y$를 먼저 확정한다.",
    "decisiveStep": "$a = -1$, $p = 10$, $q = 2$를 모두 구해 $a + p + q = 11$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_FACTORING_GENERAL_QUADRATIC",
      "CC_POLYNOMIAL_EXPANSION"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "복합 부호 조건과 다섯 항 근호·절댓값 간단히",
    "category": "제곱근과 실수",
    "tags": [
      "부호추론",
      "근호와절댓값"
    ],
    "content": "$ab < 0$, $a + b > 0$, $a < b$일 때, 다음 식을 간단히 하면? [5점]<div class='box'>$\\sqrt{(a + b)^2} - \\sqrt{(a - b)^2} + \\sqrt{(-2a)^2} - \\sqrt{(3b)^2} + |ab|$</div>",
    "choices": [
      "$4a - 3b - ab$",
      "$-3b - ab$",
      "$-3b + ab$",
      "$-4a - 3b - ab$",
      "$2a - 3b - ab$"
    ],
    "answer": "②",
    "solution": "$ab < 0$이고 $a < b$이므로 $a < 0 < b$이다.\n또한 $a + b > 0$, $a - b < 0$, $-2a > 0$, $3b > 0$이다.\n따라서 각 항을 간단히 하면\n$\\sqrt{(a + b)^2} = a + b$\n$\\sqrt{(a - b)^2} = -(a - b) = -a + b$\n$\\sqrt{(-2a)^2} = -2a$\n$\\sqrt{(3b)^2} = 3b$\n$|ab| = -ab$\n주어진 식은\n$(a + b) - (-a + b) + (-2a) - 3b + (-ab) = a + b + a - b - 2a - 3b - ab = -3b - ab$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 부등식 조건에서 $a, b$ 및 $a+b, a-b$의 부호를 모두 추론해 5개 항을 정리하는 발전형 문항이다.",
    "primaryMethod": "$ab < 0$과 $a < b$에서 $a < 0 < b$를 먼저 확정하고 각 제곱식과 절댓값의 부호를 판별한다.",
    "decisiveStep": "$-(-a + b)$의 부호 처리와 $a$ 항의 소거($a + a - 2a = 0$)를 정확히 수행하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_PRODUCT_SIGN",
      "COND_SUM_SIGN"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수와 다항식 내림차순 완전인수분해",
    "category": "인수분해",
    "tags": [
      "내림차순정리",
      "공통인수만들기"
    ],
    "content": "다항식 $k^2y^2 + k^2y - 3ky^2 - 6k^2 - 3ky + 18k$가 $k(k - a)(y + b)(y - c)$로 인수분해될 때, 세 자연수 $a, b, c$에 대하여 $a + b + c$의 값은? [5점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "먼저 모든 항의 공통인수 $k$로 묶고 $k$에 대하여 정리하면\n$k^2y^2 + k^2y - 3ky^2 - 6k^2 - 3ky + 18k$\n$= k\\{k(y^2 + y - 6) - 3(y^2 + y - 6)\\}$\n$= k(k - 3)(y^2 + y - 6)$\n$= k(k - 3)(y + 3)(y - 2)$\n따라서 $a = 3$, $b = 3$, $c = 2$이므로 $a + b + c = 3 + 3 + 2 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6개 항의 다항식에서 공통인수 $k$를 묶은 뒤 공통부분 $y^2+y-6$을 만들어 완전인수분해하는 발전형 문항이다.",
    "primaryMethod": "$k$로 먼저 묶은 뒤 $k$가 있는 항과 없는 항으로 나누어 공통인수 $y^2 + y - 6$을 찾는다.",
    "decisiveStep": "$(y^2 + y - 6) = (y + 3)(y - 2)$까지 인수분해해 $a, b, c$를 확정하는 단계.",
    "crossConceptKeys": [
      "CC_COMMON_FACTOR_EXTRACTION",
      "CC_FACTORING_BY_GROUPING",
      "CC_FACTORING_GENERAL_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분수 꼴 제곱근이 자연수가 될 확률",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근자연수조건",
      "주사위확률"
    ],
    "content": "[서술형 1] 서로 다른 두 개의 주사위 $A, B$를 동시에 던져 나오는 눈의 수를 각각 $a, b$라 할 때, $\\sqrt{\\frac{108a}{b}}$가 자연수가 될 확률을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac16$",
    "solution": "두 주사위의 눈을 순서쌍 $(a,b)$로 나타내면 전체 경우의 수는 $6\\times6=36$이다.\n$\\dfrac{108a}{b}$가 자연수의 제곱인 경우를 $b$의 값에 따라 찾으면\n$b=1$일 때 $a=3$, $b=2$일 때 $a=6$,\n$b=3$일 때 $a=1,4$, $b=4$일 때 $a=3$,\n$b=5$일 때는 없고 $b=6$일 때 $a=2$이다.\n따라서 구하는 확률은 $\\dfrac6{36}=\\dfrac16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 꼴 근호 안의 제곱 인자를 분리하고 $k^2$ 경우를 모두 분류해 확률을 구하는 발전형 서술형 문항이다.",
    "primaryMethod": "두 번째 주사위의 눈을 고정하고 첫 번째 눈으로 가능한 여섯 수를 각각 확인한다.",
    "decisiveStep": "(3,4)일 때도 108×3÷4=81이므로 총 6가지이다.",
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_DICE_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "유리수가 될 조건을 만족하는 미지수 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수조건",
      "무리수항소거"
    ],
    "content": "[서술형 2] $\\frac{a}{\\sqrt{2}}(3\\sqrt{6} - 4\\sqrt{2}) + \\sqrt{3}(2a - 10)$을 계산한 결과가 유리수가 되도록 하는 유리수 $a$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "주어진 식을 전개해 정리하면\n$\\frac{a}{\\sqrt{2}}(3\\sqrt{6} - 4\\sqrt{2}) + \\sqrt{3}(2a - 10)$\n$= 3a\\sqrt{3} - 4a + 2a\\sqrt{3} - 10\\sqrt{3}$\n$= -4a + (5a - 10)\\sqrt{3}$\n$a$가 유리수이므로 계산 결과가 유리수가 되려면 무리수 $\\sqrt{3}$의 계수가 $0$이어야 한다.\n따라서 $5a - 10 = 0$에서 $a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙 전개 후 유리수 부분과 $\\sqrt{3}$ 부분을 분리해 무리수 계수가 $0$이 되도록 $a$를 구하는 서술형 문항이다.",
    "primaryMethod": "식을 전개해 $A + B\\sqrt{3}$ 꼴로 정리한 뒤 $B = 0$ 조건을 적용한다.",
    "decisiveStep": "$(5a - 10)\\sqrt{3}$에서 $5a - 10 = 0$을 세워 $a = 2$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION_DIVISION",
      "CC_RADICAL_ADDITION_SUBTRACTION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-009",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "두 다항식의 곱의 차 전개 및 계수 비교",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식전개",
      "계수구하기"
    ],
    "content": "[서술형 3] $(3x - 2y)(x + 5y - 2) - (x - 4y)(2x + y)$를 전개하여 간단히 정리한 후, $xy$의 계수와 $y^2$의 계수의 차($xy$의 계수 $-$ $y^2$의 계수)를 구하시오. [5점]",
    "choices": [],
    "answer": "$26$",
    "solution": "$(3x - 2y)(x + 5y - 2) = 3x^2 + 15xy - 6x - 2xy - 10y^2 + 4y = 3x^2 + 13xy - 10y^2 - 6x + 4y$\n$(x - 4y)(2x + y) = 2x^2 + xy - 8xy - 4y^2 = 2x^2 - 7xy - 4y^2$\n앞의 식에서 뒤의 식을 빼면\n$(3x^2 + 13xy - 10y^2 - 6x + 4y) - (2x^2 - 7xy - 4y^2) = x^2 + 20xy - 6y^2 - 6x + 4y$\n따라서 $xy$의 계수는 $20$, $y^2$의 계수는 $-6$이므로 구하는 차는 $20 - (-6) = 26$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 곱을 각각 전개해 뺀 뒤 $xy$와 $y^2$의 계수의 차를 구하는 서술형 문항이다.",
    "primaryMethod": "각 곱을 전개한 뒤 뺄셈의 부호를 정확히 분배해 동류항을 정리한다.",
    "decisiveStep": "$20 - (-6) = 26$에서 음수 부호 빼기를 정확히 계산하는 단계.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-017",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "서술형 4",
    "displayNo": "서술형 4",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해와 두 일차식 인수의 합",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "인수의합"
    ],
    "content": "[서술형 4] 이차식 $8x^2 + 2x - 15$를 인수분해하여 계수가 모두 정수이고 $x$의 계수가 양수인 두 일차식인 인수를 구하고, 두 인수의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$6x - 2$",
    "solution": "$8x^2 + 2x - 15$에서 곱해서 $8$이 되는 두 수 $2, 4$와 곱해서 $-15$가 되는 두 수 $3, -5$를 대각선으로 곱하여 더하면\n$2 \\times (-5) + 4 \\times 3 = -10 + 12 = 2$이다.\n따라서 $8x^2 + 2x - 15 = (2x + 3)(4x - 5)$이므로 두 일차식인 인수는 $2x + 3$, $4x - 5$이다.\n두 인수의 합은 $(2x + 3) + (4x - 5) = 6x - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항의 계수가 $1$이 아닌 이차식을 인수분해하고 두 인수의 합을 구하는 기본 서술형 문항이다.",
    "primaryMethod": "대각선 곱의 합이 $+2$가 되는 정수 쌍을 찾아 인수분해한다.",
    "decisiveStep": "두 일차식 $(2x + 3)$과 $(4x - 5)$를 더해 $6x - 2$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_FACTORING_GENERAL_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  }
];
