window.examTitle = "21_왕운중_1학기_중간_중3_유사3";
window.examDisplayTitle = "2021 왕운중 1학기 중간고사 중3 수학 유사3";
window.examMeta = {
  "stem": "21_왕운중_1학기_중간_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1mid/21_왕운중_1학기_중간_중3_기출.js",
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
    5,
    2,
    4,
    1,
    3,
    5,
    1,
    4,
    2,
    5,
    3,
    1,
    4,
    2,
    3,
    5,
    2,
    4,
    1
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근과 분수 제곱근의 사칙 혼합 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근성질",
      "사칙연산"
    ],
    "content": "$\\sqrt{(-8)^2} \\div \\left(-\\sqrt{\\frac{16}{9}}\\right) + (-\\sqrt{7})^2 \\times \\sqrt{\\frac{4}{49}}$을 계산하면? [3점]",
    "choices": [
      "$8$",
      "$4$",
      "$2$",
      "$-2$",
      "$-4$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{(-8)^2} = |-8| = 8$, $-\\sqrt{\\frac{16}{9}} = -\\frac{4}{3}$, $(-\\sqrt{7})^2 = 7$, $\\sqrt{\\frac{4}{49}} = \\frac{2}{7}$이다.\n따라서 주어진 식은\n$8 \\div \\left(-\\frac{4}{3}\\right) + 7 \\times \\frac{2}{7} = 8 \\times \\left(-\\frac{3}{4}\\right) + 2 = -6 + 2 = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 성질과 사칙연산 우선순위를 적용해 계산하는 기본 문항이다.",
    "primaryMethod": "각 제곱근의 값을 먼저 간단히 한 뒤 나눗셈과 곱셈을 우선 계산한다.",
    "decisiveStep": "$-6 + 2 = -4$를 부호 실수 없이 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-008",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "일차항 계수가 1이 아닌 이차식 인수분해 항등식",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "계수비교"
    ],
    "content": "두 상수 $a, b$에 대하여 $2x^2 - 5x + a = (2x + b)(x - 4)$이 $x$에 대한 항등식일 때, $a + b$의 값은? [3점]",
    "choices": [
      "$-15$",
      "$-9$",
      "$-3$",
      "$9$",
      "$15$"
    ],
    "answer": "②",
    "solution": "우변을 전개하면 $(2x + b)(x - 4) = 2x^2 + (b - 8)x - 4b$이다.\n좌변과 계수를 비교하면 $b - 8 = -5$에서 $b = 3$이고, $a = -4b = -12$이다.\n따라서 $a + b = -12 + 3 = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 우변을 전개해 일차항과 상수항의 미지수를 구하는 기본 문항이다.",
    "primaryMethod": "우변 $(2x+b)(x-4)$를 전개해 좌변의 계수와 비교한다.",
    "decisiveStep": "$b - 8 = -5$에서 $b = 3$, $a = -12$를 구해 합 $-9$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "다항식의 공통인수 묶기와 인수 판별",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "인수판별"
    ],
    "content": "$4a^2b - 8ab^2 + 12ab$의 인수가 아닌 것은? [3점]",
    "choices": [
      "$2a$",
      "$ab$",
      "$a - 2b + 3$",
      "$a - 2b$",
      "$4b$"
    ],
    "answer": "④",
    "solution": "$4a^2b - 8ab^2 + 12ab = 4ab(a - 2b + 3)$이다.\n따라서 $2a$, $ab$, $a - 2b + 3$, $4b$는 모두 인수이지만, $a - 2b$는 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 항의 공통인수 $4ab$를 묶어 인수 여부를 판별하는 기본 문항이다.",
    "primaryMethod": "공통인수 $4ab$를 묶어 $4ab(a - 2b + 3)$으로 인수분해한다.",
    "decisiveStep": "부분식 $a - 2b$가 다항식의 인수가 아님을 판별하는 단계.",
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "분수 계수 완전제곱식의 동치 변형",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "식의변형"
    ],
    "content": "$\\left(-\\frac{2}{3}x + 4\\right)^2$과 전개식이 같은 것은? [4점]",
    "choices": [
      "$\\frac{4}{9}(x - 6)^2$",
      "$\\frac{4}{9}(x + 6)^2$",
      "$-\\frac{4}{9}(x - 6)^2$",
      "$\\frac{2}{3}(x - 6)^2$",
      "$\\frac{4}{9}(x - 3)^2$"
    ],
    "answer": "①",
    "solution": "$\\left(-\\frac{2}{3}x + 4\\right)^2 = \\left\\{-\\frac{2}{3}(x - 6)\\right\\}^2 = \\left(-\\frac{2}{3}\\right)^2 (x - 6)^2 = \\frac{4}{9}(x - 6)^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱 안의 공통인수 $-\\frac{2}{3}$를 밖으로 꺼내 식을 변형하는 문항이다.",
    "primaryMethod": "$-\\frac{2}{3}x + 4 = -\\frac{2}{3}(x - 6)$으로 묶어 제곱한다.",
    "decisiveStep": "$(-\\frac{2}{3})^2 = \\frac{4}{9}$이고 괄호 안의 부호가 $(x - 6)^2$임을 판별하는 단계.",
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "전개식 정리 후 xy의 계수 조건",
    "category": "다항식의 곱셈",
    "tags": [
      "전개식계수",
      "일차식곱"
    ],
    "content": "$(2x - y)^2 + (x + ay)(3x - y)$를 전개하여 간단히 하면 $xy$의 계수가 $4$일 때, 상수 $a$의 값은? [3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$(2x - y)^2 + (x + ay)(3x - y) = (4x^2 - 4xy + y^2) + \\{3x^2 + (3a - 1)xy - ay^2\\}$\n$= 7x^2 + (3a - 5)xy + (1 - a)y^2$\n$xy$의 계수가 $4$이므로 $3a - 5 = 4$에서 $3a = 9$, 즉 $a = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 합을 전개해 $xy$의 계수 방정식을 푸는 문항이다.",
    "primaryMethod": "$xy$항이 나오는 부분만 정확히 모아 $3a - 5 = 4$를 세운다.",
    "decisiveStep": "$-4 + (3a - 1) = 4$에서 $a = 3$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_EXPANSION",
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈 공식 전개식의 정오 판별",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "오류판별"
    ],
    "content": "다음 &lt;보기&gt;의 전개식 중 옳지 않은 것만을 있는 대로 고른 것은? [4점]<div class='box'>ㄱ. $(x - 5)(x + 5) = x^2 - 25$<br>ㄴ. $(-3x - y)^2 = 9x^2 - 6xy + y^2$<br>ㄷ. $(4x + 1)(x - 2) = 4x^2 - 7x - 2$<br>ㄹ. $(2x - 5y)(2x + 5y) = 2x^2 - 5y^2$<br>ㅁ. $(3x - 2)(x + 4) = 3x^2 + 10x - 8$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㅁ",
      "ㄷ, ㄹ",
      "ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $(x - 5)(x + 5) = x^2 - 25$ (옳음)\nㄴ. $(-3x - y)^2 = (3x + y)^2 = 9x^2 + 6xy + y^2$ (옳지 않음)\nㄷ. $(4x + 1)(x - 2) = 4x^2 - 7x - 2$ (옳음)\nㄹ. $(2x - 5y)(2x + 5y) = 4x^2 - 25y^2$ (옳지 않음)\nㅁ. $(3x - 2)(x + 4) = 3x^2 + 10x - 8$ (옳음)\n따라서 옳지 않은 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "5개 곱셈 공식 전개식에서 부호 오류와 계수 제곱 누락을 찾아내는 문항이다.",
    "primaryMethod": "각 보기를 곱셈 공식으로 전개해 우변과 비교한다.",
    "decisiveStep": "ㄴ의 가운데 항 부호($+6xy$)와 ㄹ의 계수 제곱($4x^2 - 25y^2$) 오류를 가려내는 단계.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_EXPANSION",
      "CC_DIFFERENCE_OF_SQUARES"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-182",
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
    "conceptClusterKey": "유리수·무리수와 수직선 명제 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수분류",
      "수직선"
    ],
    "content": "다음 &lt;보기&gt; 중 옳은 것만을 있는 대로 고른 것은? [4점]<div class='box'>ㄱ. 모든 순환소수는 유리수이다.<br>ㄴ. 무리수와 무리수의 합은 항상 무리수이다.<br>ㄷ. 유리수와 무리수를 통틀어 실수라고 한다.<br>ㄹ. 수직선 위의 모든 점은 유리수로 나타낼 수 있다.</div>",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. 순환소수는 모두 분수로 나타낼 수 있으므로 유리수이다. (참)\nㄴ. 예를 들어 $\\sqrt{2} + (-\\sqrt{2}) = 0$은 유리수이므로 거짓이다.\nㄷ. 유리수와 무리수를 통틀어 실수라고 한다. (참)\nㄹ. 수직선은 유리수와 무리수, 즉 실수에 대응하는 점으로 완전히 메울 수 있으므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순환소수·무리수 연산·실수 체계·수직선 대응의 참·거짓을 판별하는 문항이다.",
    "primaryMethod": "거짓 명제에 대해서는 반례($\\sqrt{2}+(-\\sqrt{2})=0$ 등)를 떠올려 확인한다.",
    "decisiveStep": "ㄱ, ㄷ만 참이고 ㄴ, ㄹ은 거짓임을 판별하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_CLASSIFICATION",
      "CC_REAL_NUMBER_LINE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-003",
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
    "conceptClusterKey": "유리수와 무리수의 개수 구별 및 차",
    "category": "제곱근과 실수",
    "tags": [
      "유리수무리수",
      "개수차"
    ],
    "content": "다음 수 중에서 유리수의 개수를 $a$, 무리수의 개수를 $b$라 할 때, $a - b$의 값은? [4점]<div class='box'>$-\\frac{7}{4},\\quad \\sqrt{1.44},\\quad \\sqrt{0.9},\\quad 2 - \\sqrt{3},\\quad \\frac{\\pi}{2},\\quad \\sqrt{\\frac{49}{64}},\\quad 1.\\dot{3},\\quad \\sqrt{\\frac{18}{50}},\\quad -3\\sqrt{5}$</div>",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "④",
    "solution": "근호를 간단히 하면 $\\sqrt{1.44} = 1.2$, $\\sqrt{\\frac{49}{64}} = \\frac{7}{8}$, $\\sqrt{\\frac{18}{50}} = \\sqrt{\\frac{9}{25}} = \\frac{3}{5}$이다.\n유리수: $-\\frac{7}{4}$, $\\sqrt{1.44}$, $\\sqrt{\\frac{49}{64}}$, $1.\\dot{3}$, $\\sqrt{\\frac{18}{50}}$의 $5$개이므로 $a = 5$\n무리수: $\\sqrt{0.9}$, $2 - \\sqrt{3}$, $\\frac{\\pi}{2}$, $-3\\sqrt{5}$의 $4$개이므로 $b = 4$\n따라서 $a - b = 5 - 4 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "약분·근호 제거 후 유리수와 무리수를 각각 세어 차이를 구하는 문항이다.",
    "primaryMethod": "$\\sqrt{\\frac{18}{50}}$을 기약분수로 약분해 제곱수 여부를 확인한다.",
    "decisiveStep": "유리수 $5$개, 무리수 $4$개를 정확히 분류해 $5 - 4 = 1$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_CLASSIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-003",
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 어림한 값과 소수점 이동 오류 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의값",
      "오류찾기"
    ],
    "content": "$\\sqrt{5.8} \\approx 2.408$, $\\sqrt{58} \\approx 7.616$이다. 이 근삿값을 이용한 계산 결과로 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{580} \\approx 24.08$",
      "$\\sqrt{0.0058} \\approx 0.02408$",
      "$\\sqrt{0.58} \\approx 0.7616$",
      "$\\sqrt{0.058} \\approx 0.2408$",
      "$\\sqrt{5800} \\approx 76.16$"
    ],
    "answer": "②",
    "solution": "① $\\sqrt{580} = \\sqrt{5.8 \\times 100} = 10\\sqrt{5.8} \\approx 24.08$ (옳음)\n② $\\sqrt{0.0058} = \\sqrt{\\frac{58}{10000}} = \\frac{\\sqrt{58}}{100} \\approx 0.07616 \\neq 0.02408$ (옳지 않음)\n③ $\\sqrt{0.58} = \\sqrt{\\frac{58}{100}} = \\frac{\\sqrt{58}}{10} \\approx 0.7616$ (옳음)\n④ $\\sqrt{0.058} = \\sqrt{\\frac{5.8}{100}} = \\frac{\\sqrt{5.8}}{10} \\approx 0.2408$ (옳음)\n⑤ $\\sqrt{5800} = \\sqrt{58 \\times 100} = 10\\sqrt{58} \\approx 76.16$ (옳음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수점 $2$칸 단위 이동 규칙에 어긋난 선택지를 찾아내는 문항이다.",
    "primaryMethod": "근호 안을 $5.8$ 또는 $58$에 $10^{2k}$을 곱하거나 나눈 꼴로 고친다.",
    "decisiveStep": "$0.0058 = \\frac{58}{100^2}$이므로 $\\sqrt{58}$을 $100$으로 나누어야 함을 판별하는 단계.",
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
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 부등식을 만족하는 자연수의 최대·최소 차",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근부등식",
      "자연수최대최소"
    ],
    "content": "부등식 $4 < \\frac{\\sqrt{5(n - 2)}}{2} \\le 5$를 만족시키는 자연수 $n$ 중 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "부등식의 각 변에 $2$를 곱하면 $8 < \\sqrt{5(n - 2)} \\le 10$이다.\n각 변이 모두 양수이므로 제곱하면 $64 < 5(n - 2) \\le 100$이다.\n$5$로 나누면 $12.8 < n - 2 \\le 20$이므로 $14.8 < n \\le 22$이다.\n따라서 자연수 $n$은 $15, 16, \\dots, 22$이므로 최댓값 $M = 22$, 최솟값 $m = 15$이다.\n$M - m = 22 - 15 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수형 제곱근 부등식을 제곱해 풀고 자연수 최댓값과 최솟값의 차를 구하는 문항이다.",
    "primaryMethod": "양변에 $2$를 곱한 뒤 제곱해 $n$의 부등식 $14.8 < n \\le 22$를 얻는다.",
    "decisiveStep": "$m = 15$, $M = 22$를 확정해 $M - m = 7$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_COMPARISON"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "세 항의 곱에서 부호 묶기와 합차 공식",
    "category": "다항식의 곱셈",
    "tags": [
      "공통부분",
      "합차공식"
    ],
    "content": "$(3x + y - 2)(3x - y + 2)$를 전개하면? [4점]",
    "choices": [
      "$9x^2 - y^2 - 4y - 4$",
      "$9x^2 + y^2 - 4y + 4$",
      "$9x^2 - y^2 + 4y - 4$",
      "$9x^2 - y^2 + 4y + 4$",
      "$3x^2 - y^2 + 4y - 4$"
    ],
    "answer": "③",
    "solution": "$(3x + y - 2)(3x - y + 2) = \\{3x + (y - 2)\\}\\{3x - (y - 2)\\}$\n$= (3x)^2 - (y - 2)^2$\n$= 9x^2 - (y^2 - 4y + 4)$\n$= 9x^2 - y^2 + 4y - 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호가 반대인 두 항 $y - 2$를 묶어 합차 공식으로 전개하는 문항이다.",
    "primaryMethod": "$(y - 2)$를 한 덩어리로 묶어 $(3x)^2 - (y - 2)^2$을 계산한다.",
    "decisiveStep": "$-(y^2 - 4y + 4)$의 부호를 분배해 $+4y - 4$를 얻는 단계.",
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "도형 길이·넓이 중 유리수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "도형과실수",
      "유리수판별"
    ],
    "content": "다음 &lt;보기&gt;의 수 중 유리수인 것만을 있는 대로 고른 것은? [4점]<div class='box'>ㄱ. 한 변의 길이가 $4$인 정삼각형의 넓이<br>ㄴ. 가로의 길이가 $8$, 세로의 길이가 $15$인 직사각형의 대각선의 길이<br>ㄷ. 넓이가 $\\frac{49}{81}$인 정사각형의 둘레의 길이<br>ㄹ. 넓이가 $16\\pi$인 원의 둘레의 길이</div>",
    "choices": [
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "ㄱ. 정삼각형의 넓이는 $\\frac{\\sqrt{3}}{4} \\times 4^2 = 4\\sqrt{3}$이므로 무리수이다.\nㄴ. 대각선의 길이는 $\\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17$이므로 유리수이다.\nㄷ. 한 변의 길이는 $\\sqrt{\\frac{49}{81}} = \\frac{7}{9}$이므로 둘레의 길이는 $4 \\times \\frac{7}{9} = \\frac{28}{9}$로 유리수이다.\nㄹ. 반지름의 길이가 $4$이므로 원의 둘레의 길이는 $8\\pi$로 무리수이다.\n따라서 유리수인 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 공식으로 구한 값이 유리수인지 무리수인지 판별하는 문항이다.",
    "primaryMethod": "각 도형의 길이와 넓이를 직접 계산한 뒤 근호나 $\\pi$의 잔존 여부를 확인한다.",
    "decisiveStep": "$\\sqrt{289} = 17$과 $\\frac{28}{9}$가 유리수임을 판별하는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_CLASSIFICATION",
      "CC_PYTHAGOREAN_DIAGONAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호의 곱셈·나눗셈과 계수·피제곱수 합",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "근호곱셈나눗셈",
      "미지수합"
    ],
    "content": "$\\frac{3}{\\sqrt{2}} \\times (-\\sqrt{28}) \\div \\left(-\\frac{7\\sqrt{12}}{\\sqrt{24}}\\right) = k\\sqrt{a}$일 때, $k + a$의 값은? (단, $k$는 유리수, $a$는 소수이다.) [4점]",
    "choices": [
      "$\\frac{6}{7}$",
      "$\\frac{43}{7}$",
      "$7$",
      "$\\frac{55}{7}$",
      "$\\frac{61}{7}$"
    ],
    "answer": "④",
    "solution": "$\\frac{3}{\\sqrt{2}} \\times (-2\\sqrt{7}) \\div \\left(-\\frac{7}{\\sqrt{2}}\\right) = \\frac{3}{\\sqrt{2}} \\times (-2\\sqrt{7}) \\times \\left(-\\frac{\\sqrt{2}}{7}\\right) = \\frac{6}{7}\\sqrt{7}$\n$k = \\frac{6}{7}$, $a = 7$이므로 $k + a = \\frac{6}{7} + 7 = \\frac{55}{7}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호의 곱셈·나눗셈을 정리해 유리수 계수와 소수인 근호 안 수의 합을 구하는 문항이다.",
    "primaryMethod": "나눗셈을 역수 곱셈으로 바꾸고 $\\frac{\\sqrt{12}}{\\sqrt{24}} = \\frac{1}{\\sqrt{2}}$를 먼저 약분한다.",
    "decisiveStep": "$k = \\frac{6}{7}$, $a = 7$에서 $k + a = \\frac{55}{7}$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION_DIVISION"
    ],
    "conditionKeys": [
      "COND_RATIONAL",
      "COND_PRIME"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-008",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차항 계수가 4인 완전제곱식 조건 판별",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "계수조건"
    ],
    "content": "이차식 $4x^2 + mx + n$이 완전제곱식이 되도록 하는 $m, n$의 값으로 옳지 않은 것은? [4점]",
    "choices": [
      "$m = 4,\\; n = 1$",
      "$m = -4,\\; n = 4$",
      "$m = -12,\\; n = 9$",
      "$m = 2,\\; n = \\frac{1}{4}$",
      "$m = -\\frac{8}{3},\\; n = \\frac{4}{9}$"
    ],
    "answer": "②",
    "solution": "$4x^2 + mx + n = (2x \\pm \\sqrt{n})^2 = 4x^2 \\pm 4\\sqrt{n}x + n$이므로 $m^2 = 16n$이어야 한다.\n① $4^2 = 16 \\times 1$ (옳음)\n② $(-4)^2 = 16 \\neq 16 \\times 4 = 64$ (옳지 않음)\n③ $(-12)^2 = 144 = 16 \\times 9$ (옳음)\n④ $2^2 = 4 = 16 \\times \\frac{1}{4}$ (옳음)\n⑤ $\\left(-\\frac{8}{3}\\right)^2 = \\frac{64}{9} = 16 \\times \\frac{4}{9}$ (옳음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $4$일 때의 완전제곱식 조건 $m^2 = 16n$을 검증하는 문항이다.",
    "primaryMethod": "$(2x \\pm \\sqrt{n})^2$을 전개해 $m = \\pm 4\\sqrt{n}$ 또는 $m^2 = 16n$ 조건을 세운다.",
    "decisiveStep": "②에서 $(-4)^2 = 16$과 $16 \\times 4 = 64$가 다름을 판별하는 단계.",
    "crossConceptKeys": [
      "CC_FACTORING_PERFECT_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차와 공통인수를 이용한 식의 값",
    "category": "인수분해",
    "tags": [
      "식의값",
      "인수분해활용"
    ],
    "content": "$x + y = 5$, $x - y = -2$일 때, $x^2 - y^2 - 3x - 3y$의 값은? [4점]",
    "choices": [
      "$-35$",
      "$-30$",
      "$-25$",
      "$-15$",
      "$-10$"
    ],
    "answer": "③",
    "solution": "$x^2 - y^2 - 3x - 3y = (x + y)(x - y) - 3(x + y) = (x + y)(x - y - 3)$\n$x + y = 5$, $x - y = -2$를 대입하면\n$5 \\times (-2 - 3) = 5 \\times (-5) = -25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항씩 짝지어 인수분해한 뒤 주어진 합과 차를 대입하는 문항이다.",
    "primaryMethod": "$-3x - 3y = -3(x + y)$로 묶어 공통인수 $(x + y)$를 뽑아낸다.",
    "decisiveStep": "$(x + y)(x - y - 3)$에 $5$와 $-2$를 대입해 $-25$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_FACTORING_DIFF_OF_SQUARES",
      "CC_FACTORING_BY_GROUPING"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-021",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "두 제곱근의 합과 단일 제곱근의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소관계",
      "제곱비교"
    ],
    "content": "다음 중 두 수의 대소 관계가 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{2} + \\sqrt{10} < \\sqrt{21}$",
      "$\\sqrt{3} + \\sqrt{11} > \\sqrt{25}$",
      "$\\sqrt{5} + \\sqrt{7} < \\sqrt{24}$",
      "$\\sqrt{6} + \\sqrt{8} > \\sqrt{27}$",
      "$\\sqrt{7} + \\sqrt{11} < \\sqrt{35}$"
    ],
    "answer": "⑤",
    "solution": "양수끼리의 대소는 제곱하여 비교한다.\n① $(\\sqrt{2}+\\sqrt{10})^2 = 12 + \\sqrt{80} < 12 + 9 = 21$ (옳음)\n② $(\\sqrt{3}+\\sqrt{11})^2 = 14 + \\sqrt{132} > 14 + 11 = 25$ (옳음)\n③ $(\\sqrt{5}+\\sqrt{7})^2 = 12 + \\sqrt{140} < 12 + 12 = 24$ (옳음)\n④ $(\\sqrt{6}+\\sqrt{8})^2 = 14 + \\sqrt{192} > 14 + 13 = 27$ (옳음)\n⑤ $(\\sqrt{7}+\\sqrt{11})^2 = 18 + 2\\sqrt{77} = 18 + \\sqrt{308} > 18 + \\sqrt{289} = 18 + 17 = 35$이므로 $\\sqrt{7} + \\sqrt{11} > \\sqrt{35}$이다. (옳지 않음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 양의 무리수의 합을 제곱해 정수와 근호 부분의 크기를 어림·비교하는 발전형 문항이다.",
    "primaryMethod": "양변을 제곱한 뒤 $2\\sqrt{ab} = \\sqrt{4ab}$와 자연수 제곱을 비교한다.",
    "decisiveStep": "⑤에서 $\\sqrt{308} > \\sqrt{289} = 17$이므로 합이 $35$보다 큼을 가려내는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_COMPARISON",
      "CC_PERFECT_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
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
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "실수 6개 대소 배열 후 특정 순위 제곱차",
    "category": "제곱근과 실수",
    "tags": [
      "대소배열",
      "제곱의차"
    ],
    "content": "다음 여섯 개의 수 중 가장 큰 수를 $a$, 두 번째로 작은 수를 $b$라 할 때, $a^2 - b^2$의 값은? [4점]<div class='box'>$\\sqrt{10},\\quad -\\sqrt{\\frac{25}{4}},\\quad -\\sqrt{6},\\quad \\frac{7}{2},\\quad -\\sqrt{\\frac{11}{2}},\\quad \\sqrt{\\frac{21}{2}}$</div>",
    "choices": [
      "$\\frac{27}{4}$",
      "$\\frac{25}{4}$",
      "$\\frac{23}{4}$",
      "$\\frac{19}{4}$",
      "$\\frac{17}{4}$"
    ],
    "answer": "②",
    "solution": "양수는 $\\sqrt{10}$, $\\sqrt{\\frac{21}{2}} = \\sqrt{10.5}$, $\\frac{7}{2} = \\sqrt{\\frac{49}{4}} = \\sqrt{12.25}$이므로 가장 큰 수는 $a = \\frac{7}{2}$이다.\n음수는 $-\\sqrt{\\frac{25}{4}} = -\\sqrt{6.25}$, $-\\sqrt{6}$, $-\\sqrt{\\frac{11}{2}} = -\\sqrt{5.5}$이므로\n$-\\sqrt{\\frac{25}{4}} < -\\sqrt{6} < -\\sqrt{\\frac{11}{2}}$이다. 따라서 두 번째로 작은 수는 $b = -\\sqrt{6}$이다.\n그러므로 $a^2 - b^2 = \\left(\\frac{7}{2}\\right)^2 - (-\\sqrt{6})^2 = \\frac{49}{4} - 6 = \\frac{25}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수·정수·근호 수를 모두 근호 안으로 통일해 크기를 나열하는 문항이다.",
    "primaryMethod": "$\\frac{7}{2} = \\sqrt{\\frac{49}{4}}$로 고쳐 양수끼리, 음수끼리 각각 대소를 비교한다.",
    "decisiveStep": "음수의 크기 순서에서 두 번째로 작은 수 $b = -\\sqrt{6}$을 정확히 고르는 단계.",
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "두 일차식의 곱에 상수를 더해 완전제곱식 만들기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "상수결정"
    ],
    "content": "$(4x - 3)(4x + 7) + k$가 완전제곱식이 되도록 하는 상수 $k$의 값은? [4점]",
    "choices": [
      "$4$",
      "$16$",
      "$21$",
      "$25$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$(4x - 3)(4x + 7) + k = 16x^2 + 16x - 21 + k$\n$= (4x)^2 + 2 \\cdot (4x) \\cdot 2 + (-21 + k)$\n이 식이 $(4x + 2)^2 = 16x^2 + 16x + 4$가 되려면 $-21 + k = 4$여야 하므로 $k = 25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수 $16$으로부터 필요한 상수항 $4$를 찾아 $k$를 구하는 문항이다.",
    "primaryMethod": "좌변을 전개한 뒤 $(4x + c)^2$ 꼴과 비교한다.",
    "decisiveStep": "$-21 + k = 4$에서 $k = 25$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_POLYNOMIAL_EXPANSION",
      "CC_FACTORING_PERFECT_SQUARE"
    ],
    "conditionKeys": [],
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "구간별 이차식 제곱근의 차 계산",
    "category": "제곱근과 실수",
    "tags": [
      "이차식제곱근",
      "구간나누기"
    ],
    "content": "$A = 3\\sqrt{x^2 - 4x + 4} - 2\\sqrt{x^2 + 6x + 9}$일 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? [5점]<div class='box'>ㄱ. $x < -3$이면 $A = -x + 12$<br>ㄴ. $-3 < x < 2$이면 $A = -5x$<br>ㄷ. $x > 2$이면 $A = x + 12$</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$A = 3\\sqrt{(x - 2)^2} - 2\\sqrt{(x + 3)^2} = 3|x - 2| - 2|x + 3|$이다.\nㄱ. $x < -3$이면 $x - 2 < 0$, $x + 3 < 0$이므로\n$A = 3(-x + 2) - 2(-x - 3) = -3x + 6 + 2x + 6 = -x + 12$ (참)\nㄴ. $-3 < x < 2$이면 $x - 2 < 0$, $x + 3 > 0$이므로\n$A = 3(-x + 2) - 2(x + 3) = -3x + 6 - 2x - 6 = -5x$ (참)\nㄷ. $x > 2$이면 $x - 2 > 0$, $x + 3 > 0$이므로\n$A = 3(x - 2) - 2(x + 3) = 3x - 6 - 2x - 6 = x - 12 \\neq x + 12$ (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 두 완전제곱식을 구간별 부호로 나누어 뺄셈까지 정확히 정리하는 발전형 문항이다.",
    "primaryMethod": "$A = 3|x - 2| - 2|x + 3|$으로 고치고 기준점 $x = -3, 2$로 구간을 나눈다.",
    "decisiveStep": "세 구간 각각에서 $-2|x+3|$의 괄호 앞 음수 부호를 실수 없이 분배하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_FACTORING_PERFECT_SQUARE"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_RANGE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-014",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "단답형 1",
    "displayNo": "단답형 1",
    "sourceOrdinal": 20,
    "points": 4,
    "score": 4,
    "questionType": "단답형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "원기둥의 겉넓이/부피 비율의 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "원기둥부피겉넓이",
      "분모유리화"
    ],
    "content": "[단답형 1] 다음 그림과 같이 밑면의 반지름의 길이가 $\\sqrt{7}\\,\\mathrm{cm}$, 높이가 $2\\sqrt{2}\\,\\mathrm{cm}$인 원기둥의 부피를 $A\\,\\mathrm{cm}^3$, 겉넓이를 $B\\,\\mathrm{cm}^2$라 할 때, $\\frac{B}{A} = a\\sqrt{2} + b\\sqrt{7}$이다. 이때 두 유리수 $a, b$에 대하여 $a + b$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$\\frac{11}{14}$",
    "solution": "반지름 $r = \\sqrt{7}$, 높이 $h = 2\\sqrt{2}$라 하면\n부피 $A = \\pi r^2 h = \\pi (\\sqrt{7})^2 (2\\sqrt{2}) = 14\\sqrt{2}\\pi$\n겉넓이 $B = 2\\pi r^2 + 2\\pi r h = 2\\pi (7) + 2\\pi (\\sqrt{7})(2\\sqrt{2}) = (14 + 4\\sqrt{14})\\pi$\n따라서\n$\\frac{B}{A} = \\frac{14 + 4\\sqrt{14}}{14\\sqrt{2}} = \\frac{1}{\\sqrt{2}} + \\frac{2\\sqrt{7}}{7} = \\frac{\\sqrt{2}}{2} + \\frac{2}{7}\\sqrt{7}$\n$a = \\frac{1}{2}$, $b = \\frac{2}{7}$이므로 $a + b = \\frac{1}{2} + \\frac{2}{7} = \\frac{11}{14}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "solid-figure-v1",
      "planPath": "21_왕운중_1학기_중간_중3_유사3_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원기둥의 부피와 겉넓이를 무리수로 표현한 뒤 나눗셈과 유리화를 수행하는 발전형 단답형 문항이다.",
    "primaryMethod": "$\\frac{B}{A} = \\frac{2\\pi r^2 + 2\\pi rh}{\\pi r^2 h} = \\frac{2}{h} + \\frac{2}{r}$ 관계를 이용한다.",
    "decisiveStep": "$\\frac{1}{\\sqrt{2}} + \\frac{2}{\\sqrt{7}}$을 유리화해 $a = \\frac{1}{2}, b = \\frac{2}{7}$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZATION",
      "CC_RADICAL_MULTIPLICATION_DIVISION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/21_왕운중_1학기_중간_중3_유사3/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "단답형 2",
    "displayNo": "단답형 2",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "단답형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "새 연산 기호(최대·최소)와 무리수 나눗셈",
    "category": "제곱근과 실수",
    "tags": [
      "새로운연산",
      "대소비교"
    ],
    "content": "[단답형 2] 두 실수 $a, b$에 대하여 $a \\odot b$는 $a, b$ 중 큰 수, $a * b$는 $a, b$ 중 작은 수라 하자. $(2\\sqrt{15} \\odot 3\\sqrt{6}) \\div \\{(-4\\sqrt{5}) * (-3\\sqrt{10})\\}$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$-\\frac{\\sqrt{6}}{3}$",
    "solution": "$2\\sqrt{15} = \\sqrt{60}$, $3\\sqrt{6} = \\sqrt{54}$이므로 $2\\sqrt{15} > 3\\sqrt{6}$이다.\n따라서 $2\\sqrt{15} \\odot 3\\sqrt{6} = 2\\sqrt{15}$이다.\n또한 $-4\\sqrt{5} = -\\sqrt{80}$, $-3\\sqrt{10} = -\\sqrt{90}$이므로 $-4\\sqrt{5} > -3\\sqrt{10}$이다.\n따라서 $(-4\\sqrt{5}) * (-3\\sqrt{10}) = -3\\sqrt{10}$이다.\n구하는 값은\n$\\frac{2\\sqrt{15}}{-3\\sqrt{10}} = -\\frac{2\\sqrt{3}}{3\\sqrt{2}} = -\\frac{2\\sqrt{6}}{6} = -\\frac{\\sqrt{6}}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정의된 대소 선택 연산과 음수 무리수의 대소 비교, 나눗셈 유리화를 결합한 문항이다.",
    "primaryMethod": "모든 수를 $\\pm\\sqrt{k}$ 꼴로 고쳐 크기를 비교한 뒤 나눗셈을 유리화한다.",
    "decisiveStep": "$-\\sqrt{80} > -\\sqrt{90}$이므로 작은 수가 $-3\\sqrt{10}$임을 가려내는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_COMPARISON",
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형 1",
    "displayNo": "서술형 1",
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "인수분해 공식을 이용한 큰 수의 계산",
    "category": "인수분해",
    "tags": [
      "수의계산",
      "인수분해활용"
    ],
    "content": "[서술형 1] 인수분해 공식을 이용하여 $B - A$의 값을 구하시오. [6점]<div class='box'>$A = \\frac{999 \\times 991 + 999 \\times 6}{998^2 - 1},\\qquad B = \\sqrt{2025 \\times 2023 + 1}$</div>",
    "choices": [],
    "answer": "$2023$",
    "solution": "$A$의 분자를 공통인수 $999$로 묶고, 분모를 합차 공식으로 인수분해하면\n$A = \\frac{999 \\times (991 + 6)}{(998 + 1)(998 - 1)} = \\frac{999 \\times 997}{999 \\times 997} = 1$\n$B$에서 $2024 = t$로 놓으면\n$B = \\sqrt{(t + 1)(t - 1) + 1} = \\sqrt{t^2 - 1 + 1} = \\sqrt{t^2} = t = 2024$\n따라서 $B - A = 2024 - 1 = 2023$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 묶기·합차 공식·치환을 이용해 큰 수의 분수식과 제곱근을 계산하는 서술형 문항이다.",
    "primaryMethod": "$A$는 $999$와 합차 공식으로 약분하고, $B$는 $2024$를 치환해 근호를 벗긴다.",
    "decisiveStep": "$A = 1$, $B = 2024$를 구해 $B - A = 2023$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_FACTORING_DIFF_OF_SQUARES",
      "CC_COMMON_FACTOR_EXTRACTION"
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
    "sourceQuestionNo": "서술형 2",
    "displayNo": "서술형 2",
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
    "conceptClusterKey": "세 실수의 차를 이용한 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "대소비교",
      "차의부호"
    ],
    "content": "[서술형 2] 세 수 $A = 2\\sqrt{3} - 1$, $B = 5 - 2\\sqrt{3}$, $C = 5 - \\sqrt{15}$의 대소를 비교하시오. [7점]",
    "choices": [],
    "answer": "$C < B < A$",
    "solution": "먼저 $B$와 $C$를 비교하면\n$B - C = (5 - 2\\sqrt{3}) - (5 - \\sqrt{15}) = \\sqrt{15} - 2\\sqrt{3} = \\sqrt{15} - \\sqrt{12} > 0$\n이므로 $C < B$이다.\n다음으로 $A$와 $B$를 비교하면\n$A - B = (2\\sqrt{3} - 1) - (5 - 2\\sqrt{3}) = 4\\sqrt{3} - 6 = \\sqrt{48} - \\sqrt{36} > 0$\n이므로 $B < A$이다.\n따라서 세 수의 대소 관계는 $C < B < A$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수씩 뺀 값의 부호를 근호 크기로 판별해 세 수의 대소를 서술하는 문항이다.",
    "primaryMethod": "$B - C$와 $A - B$를 각각 계산해 양수임을 보인다.",
    "decisiveStep": "$4\\sqrt{3} - 6 = \\sqrt{48} - \\sqrt{36} > 0$을 엄밀하게 서술하는 단계.",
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "서술형 3",
    "displayNo": "서술형 3",
    "sourceOrdinal": 24,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분모의 유리화 후 대칭식 인수분해 값 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모유리화",
      "대칭식값"
    ],
    "content": "[서술형 3] $x = \\frac{4}{\\sqrt{6} + \\sqrt{2}}$, $y = \\frac{4}{\\sqrt{6} - \\sqrt{2}}$일 때, $x^2y + xy^2$의 값을 구하시오. [6점]",
    "choices": [],
    "answer": "$8\\sqrt{6}$",
    "solution": "$x, y$의 분모를 각각 유리화하면\n$x = \\frac{4(\\sqrt{6} - \\sqrt{2})}{(\\sqrt{6} + \\sqrt{2})(\\sqrt{6} - \\sqrt{2})} = \\frac{4(\\sqrt{6} - \\sqrt{2})}{4} = \\sqrt{6} - \\sqrt{2}$\n$y = \\frac{4(\\sqrt{6} + \\sqrt{2})}{(\\sqrt{6} - \\sqrt{2})(\\sqrt{6} + \\sqrt{2})} = \\frac{4(\\sqrt{6} + \\sqrt{2})}{4} = \\sqrt{6} + \\sqrt{2}$\n따라서 $x + y = 2\\sqrt{6}$, $xy = (\\sqrt{6})^2 - (\\sqrt{2})^2 = 6 - 2 = 4$이다.\n구하는 식을 인수분해하면\n$x^2y + xy^2 = xy(x + y) = 4 \\times 2\\sqrt{6} = 8\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리수의 분모를 유리화한 뒤 공통인수로 묶어 합과 곱을 대입하는 발전형 서술형 문항이다.",
    "primaryMethod": "$x, y$를 유리화한 후 $x^2y + xy^2 = xy(x + y)$로 인수분해한다.",
    "decisiveStep": "$xy = 4$, $x + y = 2\\sqrt{6}$을 구해 $8\\sqrt{6}$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZATION",
      "CC_COMMON_FACTOR_EXTRACTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  }
];
