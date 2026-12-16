window.examTitle = "21_동산중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2021 동산중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "21_동산중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/21_동산중_1학기_기말_중3_기출c.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 25,
  "totalScore": 100,
  "ans_seq": [
    3,
    1,
    5,
    2,
    4,
    1,
    3,
    5,
    2,
    4,
    1,
    5,
    2,
    1,
    1,
    4,
    5,
    2,
    3,
    3,
    4,
    5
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해와 두 상수의 차의 절댓값",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "전개"
    ],
    "content": "등식 $(x - 2)(x + 8) - 11 = (x + a)(x + b)$가 $x$에 대한 항등식일 때, 두 상수 $a, b$에 대하여 $|a - b|$의 값은? [3점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "③",
    "solution": "좌변을 전개하여 정리하면\n$$(x - 2)(x + 8) - 11 = x^2 + 6x - 16 - 11 = x^2 + 6x - 27 = (x + 9)(x - 3)$$\n따라서 두 상수 $a, b$는 $9$와 $-3$이므로 $|a - b| = |9 - (-3)| = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "인수의 순서가 달라도 절댓값이 같음을 이해한다.",
    "primaryMethod": "전개 후 인수분해한다.",
    "decisiveStep": "$(x-3)(x+9)$에서 두 상수의 차의 절댓값은 12이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차항 계수가 1이 아닌 이차식의 인수분해",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "이차식"
    ],
    "content": "다항식 $6x^2 - 11x - 10$을 인수분해하면 $(ax + b)(cx + d)$가 될 때, $ac - bd$의 값은? (단, $a, b, c, d$는 정수이고 $a > c > 0$이다.) [3점]",
    "choices": [
      "$16$",
      "$11$",
      "$4$",
      "$-4$",
      "$-16$"
    ],
    "answer": "①",
    "solution": "$6x^2 - 11x - 10 = (3x + 2)(2x - 5)$이고 $a > c > 0$이므로 $a = 3$, $b = 2$, $c = 2$, $d = -5$이다.\n따라서 $ac - bd = 3 \\times 2 - 2 \\times (-5) = 6 + 10 = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 음수임에 유의해 뺄셈한다.",
    "primaryMethod": "최고차항과 상수항을 비교한다.",
    "decisiveStep": "$ac=6,bd=-10$이므로 차는 16이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해된 두 일차식의 합",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "일차식"
    ],
    "content": "계수가 모두 정수이고 $x$의 계수가 양수인 두 일차식의 곱이 $6x^2 + 13x - 5$이다. 두 일차식의 합은? [4점]",
    "choices": [
      "$5x - 4$",
      "$x - 6$",
      "$5x + 6$",
      "$6x + 4$",
      "$5x + 4$"
    ],
    "answer": "⑤",
    "solution": "$6x^2 + 13x - 5 = (3x - 1)(2x + 5)$이므로 두 일차식은 $3x - 1$과 $2x + 5$이다.\n따라서 두 일차식의 합은 $(3x - 1) + (2x + 5) = 5x + 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 인수의 부호와 합을 함께 확인한다.",
    "primaryMethod": "일차항의 계수로 인수 조합을 찾는다.",
    "decisiveStep": "$(3x-1)+(2x+5)=5x+4$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해가 가능한 일차항 계수의 개수",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "정수 조건"
    ],
    "content": "두 정수 $a, b$에 대하여 $x^2 + kx - 20 = (x + a)(x + b)$가 성립할 때, 양의 정수 $k$의 값이 될 수 있는 것의 개수는? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "우변을 전개하면 $x^2 + (a + b)x + ab$이므로 $ab = -20$, $k = a + b$이다.\n$ab = -20$이고 $k = a + b > 0$인 두 정수 $a, b$의 순서쌍(순서 무관)은 $(-1, 20)$, $(-2, 10)$, $(-4, 5)$의 $3$가지이고, 이때의 $k$의 값은 각각 $19, 8, 1$이다.\n따라서 양의 정수 $k$의 개수는 $3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "약수 쌍과 부호 조건을 동시에 적용한다.",
    "primaryMethod": "곱이 음수이고 합이 양수인 인수 쌍을 찾는다.",
    "decisiveStep": "$k=19,8,1$이 가능하다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-028",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해를 이용한 직사각형의 둘레",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "도형의 활용"
    ],
    "content": "그림과 같이 넓이 $S$가 $8x^2 + 14x - 15$이고 가로의 길이가 $4x - 3$인 직사각형의 둘레의 길이는? (단, $x > \\dfrac{3}{4}$) [4점]",
    "choices": [
      "$2x + 5$",
      "$6x + 2$",
      "$12x - 4$",
      "$12x + 4$",
      "$12x + 16$"
    ],
    "answer": "④",
    "solution": "$8x^2 + 14x - 15 = (4x - 3)(2x + 5)$이고 가로의 길이가 $4x - 3$이므로 세로의 길이는 $2x + 5$이다.\n따라서 직사각형의 둘레의 길이는 $2\\{(4x - 3) + (2x + 5)\\} = 2(6x + 2) = 12x + 4$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_동산중_1학기_기말_중3_유사3_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해한 뒤 두 변의 합을 두 배 한다.",
    "primaryMethod": "넓이를 인수분해해 세로 길이를 구한다.",
    "decisiveStep": "세로는 $2x+5$이므로 둘레는 $2(6x+2)$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/21_동산중_1학기_기말_중3_유사3/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식이 되기 위한 계수 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "계수 조건"
    ],
    "content": "등식 $2ax^2 - 3x + 4 = 5x(x + 1) + x^2$이 $x$에 대한 이차방정식이 되기 위한 상수 $a$의 조건은? [3점]",
    "choices": [
      "$a \\ne 3$",
      "$a = 3$",
      "$a \\ne 6$",
      "$a \\ne -3$",
      "$a \\ne 5$"
    ],
    "answer": "①",
    "solution": "우변을 전개하면 $5x^2 + 5x + x^2 = 6x^2 + 5x$이므로 좌변으로 모두 이항하여 정리하면\n$$(2a - 6)x^2 - 8x + 4 = 0$$\n$x$에 대한 이차방정식이 되려면 $x^2$의 계수가 $0$이 아니어야 하므로 $2a - 6 \\ne 0$, 즉 $a \\ne 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "이차항이 소거되는 경우만 제외한다.",
    "primaryMethod": "양변의 이차항을 정리한다.",
    "decisiveStep": "$2a-6\\ne0$이어야 한다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-029",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어진 이차방정식의 다른 한 근",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "인수분해"
    ],
    "content": "이차방정식 $4x^2 + (a - 3)x - 10 = 0$의 한 근이 $x = -2$일 때, 상수 $a$의 값과 다른 한 근의 합은? [3점]",
    "choices": [
      "$\\dfrac{11}{4}$",
      "$\\dfrac{25}{4}$",
      "$\\dfrac{29}{4}$",
      "$\\dfrac{31}{4}$",
      "$\\dfrac{33}{4}$"
    ],
    "answer": "③",
    "solution": "$x = -2$를 대입하면 $16 - 2(a - 3) - 10 = 0$이므로 $12 - 2a = 0$, 즉 $a = 6$이다.\n원래 방정식 $4x^2 + 3x - 10 = 0$을 인수분해하면 $(x + 2)(4x - 5) = 0$이므로 다른 한 근은 $x = \\dfrac{5}{4}$이다.\n따라서 $a$와 다른 한 근의 합은 $6 + \\dfrac{5}{4} = \\dfrac{29}{4}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수를 정한 뒤 다른 근의 분수 값을 더한다.",
    "primaryMethod": "한 근을 대입하고 인수분해한다.",
    "decisiveStep": "$a=6$이고 나머지 근은 $5/4$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-031",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "AB=0 꼴 방정식의 서로 다른 해의 합",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "중복 해 제외"
    ],
    "content": "두 이차식 $A = x^2 - 7x + 12$, $B = 3x^2 - 11x - 4$에 대하여 방정식 $AB = 0$의 모든 해의 합은? [4점]",
    "choices": [
      "$\\dfrac{32}{3}$",
      "$8$",
      "$\\dfrac{22}{3}$",
      "$7$",
      "$\\dfrac{20}{3}$"
    ],
    "answer": "⑤",
    "solution": "$A = (x - 3)(x - 4) = 0$에서 $x = 3$ 또는 $x = 4$이고, $B = (3x + 1)(x - 4) = 0$에서 $x = -\\dfrac{1}{3}$ 또는 $x = 4$이다.\n따라서 방정식 $AB = 0$의 서로 다른 모든 해는 $-\\dfrac{1}{3},\\ 3,\\ 4$이므로 그 합은 $-\\dfrac{1}{3} + 3 + 4 = \\dfrac{20}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "두 방정식의 해가 겹치는지 확인해야 한다.",
    "primaryMethod": "각 이차식이 영이 되는 경우를 합친다.",
    "decisiveStep": "공통근 4는 한 번만 세어 $3+4-1/3$을 구한다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-032",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근을 이용한 식의 변형과 대입",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "식의 값"
    ],
    "content": "이차방정식 $x^2 - 5x - 3 = 0$의 한 근이 $x = \\alpha$일 때, $\\left(\\alpha - \\dfrac{3}{\\alpha}\\right)^2 - 2\\alpha^2 + 10\\alpha$의 값은? [4점]",
    "choices": [
      "$13$",
      "$19$",
      "$25$",
      "$31$",
      "$37$"
    ],
    "answer": "②",
    "solution": "$x = \\alpha$를 대입하면 $\\alpha^2 - 5\\alpha - 3 = 0$이다. $\\alpha \\ne 0$이므로 양변을 $\\alpha$로 나누면 $\\alpha - 5 - \\dfrac{3}{\\alpha} = 0$, 즉 $\\alpha - \\dfrac{3}{\\alpha} = 5$이다.\n또한 $\\alpha^2 - 5\\alpha = 3$이므로 $-2\\alpha^2 + 10\\alpha = -2(\\alpha^2 - 5\\alpha) = -6$이다.\n따라서 구하는 식의 값은 $5^2 + (-6) = 25 - 6 = 19$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근을 직접 구하지 않고 서로 다른 두 형태로 식을 변형한다.",
    "primaryMethod": "근의 등식을 나누거나 묶어서 이용한다.",
    "decisiveStep": "$\\alpha-3/\\alpha=5$이고 $\\alpha^2-5\\alpha=3$이다.",
    "crossConceptKeys": [
      "M3-02-MULT_FORMULA"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CHAIN",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-030",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주어진 두 근으로 계수를 구해 새 방정식 풀기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "계수 비교"
    ],
    "content": "이차방정식 $3x^2 + px + q = 0$의 두 근이 $x = -\\dfrac{2}{3}$과 $x = 5$일 때, 이차방정식 $qx^2 + px + 3 = 0$의 두 근의 합은? (단, $p, q$는 상수이다.) [4점]",
    "choices": [
      "$\\dfrac{13}{10}$",
      "$\\dfrac{10}{13}$",
      "$-\\dfrac{3}{10}$",
      "$-\\dfrac{13}{10}$",
      "$-\\dfrac{17}{10}$"
    ],
    "answer": "④",
    "solution": "$x^2$의 계수가 $3$이고 두 근이 $-\\dfrac{2}{3},\\ 5$인 이차방정식은 $(3x + 2)(x - 5) = 3x^2 - 13x - 10 = 0$이므로 $p = -13$, $q = -10$이다.\n이를 대입한 $-10x^2 - 13x + 3 = 0$, 즉 $10x^2 + 13x - 3 = 0$을 인수분해하면 $(2x + 3)(5x - 1) = 0$이므로 두 근은 $x = -\\dfrac{3}{2}$ 또는 $x = \\dfrac{1}{5}$이다.\n따라서 두 근의 합은 $-\\dfrac{3}{2} + \\dfrac{1}{5} = -\\dfrac{13}{10}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 차례의 인수분해와 분수 덧셈이 필요하다.",
    "primaryMethod": "첫 식을 복원하고 계수를 바꾼 식을 푼다.",
    "decisiveStep": "$p=-13,q=-10$에서 새 근은 $-3/2,1/5$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-032",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정리 후 이차방정식의 두 근 대소 비교",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 풀이",
      "인수분해"
    ],
    "content": "이차방정식 $3x(x - 2) = 5 - 4x$의 큰 근을 $\\alpha$, 작은 근을 $\\beta$라 할 때, $3\\alpha - 2\\beta$의 값은? [4점]",
    "choices": [
      "$7$",
      "$5$",
      "$3$",
      "$-3$",
      "$-7$"
    ],
    "answer": "①",
    "solution": "주어진 식을 정리하면 $3x^2 - 6x = 5 - 4x$, 즉 $3x^2 - 2x - 5 = 0$이다.\n인수분해하면 $(3x - 5)(x + 1) = 0$이므로 $\\alpha = \\dfrac{5}{3}$, $\\beta = -1$이다.\n따라서 $3\\alpha - 2\\beta = 3 \\times \\dfrac{5}{3} - 2 \\times (-1) = 5 + 2 = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수와 음수의 대소를 판별하여 식에 대입한다.",
    "primaryMethod": "이항 후 인수분해하고 두 근을 비교한다.",
    "decisiveStep": "$\\alpha=5/3,\\beta=-1$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-032",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근의 차가 주어진 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "두 근의 차"
    ],
    "content": "이차방정식 $x^2 - 15x + k = 0$의 두 근의 비가 $1 : 4$일 때, 상수 $k$의 값은? [4점]",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$30$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "두 근을 $m,\\ 4m$ ($m \\ne 0$)이라 하면 이차방정식은 $(x - m)(x - 4m) = x^2 - 5mx + 4m^2 = 0$이다.\n계수를 비교하면 $-5m = -15$이므로 $m = 3$이고, 따라서 $k = 4m^2 = 4 \\times 9 = 36$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비를 일차인수에 반영해 계수를 비교한다.",
    "primaryMethod": "두 근을 같은 문자로 나타낸다.",
    "decisiveStep": "$5m=15$에서 $m=3$, $k=4m^2=36$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-031",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근을 가질 조건과 중근의 값",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 + 8x + 16 = 4(x + k)$가 중근 $x = m$을 가질 때, $k - m$의 값은? (단, $k$는 상수이다.) [4점]",
    "choices": [
      "$6$",
      "$5$",
      "$1$",
      "$-1$",
      "$-5$"
    ],
    "answer": "②",
    "solution": "식을 좌변으로 정리하면 $x^2 + 4x + 16 - 4k = 0$이다.\n중근을 가지려면 $16 - 4k = \\left(\\dfrac{4}{2}\\right)^2 = 4$이어야 하므로 $4k = 12$, 즉 $k = 3$이다.\n이때 방정식은 $(x + 2)^2 = 0$이므로 중근은 $m = -2$이다. 따라서 $k - m = 3 - (-2) = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항과 중근의 부호를 함께 확인한다.",
    "primaryMethod": "중근이 되도록 완전제곱식을 만든다.",
    "decisiveStep": "$16-4k=4$이므로 $k=3,m=-2$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "서로 다른 두 실근을 가질 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "해의 조건"
    ],
    "content": "이차방정식 $a(x + p)^2 + q = 0$ ($a \\ne 0$)이 서로 다른 두 근을 갖기 위한 조건으로 옳은 것은? (단, $a, p, q$는 상수이다.) [3점]",
    "choices": [
      "$aq < 0$",
      "$q > 0$",
      "$aq > 0$",
      "$aq = 0$",
      "$p > 0$"
    ],
    "answer": "①",
    "solution": "주어진 방정식을 정리하면 $(x + p)^2 = -\\dfrac{q}{a}$이다.\n서로 다른 두 근을 가지려면 우변이 양수여야 하므로 $-\\dfrac{q}{a} > 0$, 즉 $\\dfrac{q}{a} < 0$이므로 $a$와 $q$의 부호가 서로 달라야 한다. 따라서 $aq < 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "분모의 부호를 정하지 않고 두 상수의 부호 관계를 찾는다.",
    "primaryMethod": "제곱한 값이 양수인지 확인한다.",
    "decisiveStep": "$-q/a>0$이므로 $aq<0$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-036",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 변형을 이용한 이차방정식 정리",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "이차방정식의 풀이"
    ],
    "content": "이차방정식 $3x^2 - 12x + 5 = 0$을 $(x + p)^2 = q$의 꼴로 나타낼 때, 두 상수 $p, q$에 대하여 $q - p$의 값은? [3점]",
    "choices": [
      "$\\dfrac{13}{3}$",
      "$\\dfrac{7}{3}$",
      "$\\dfrac{1}{3}$",
      "$-\\dfrac{1}{3}$",
      "$-\\dfrac{7}{3}$"
    ],
    "answer": "①",
    "solution": "양변을 $3$으로 나누어 상수항을 이항하면 $x^2 - 4x = -\\dfrac{5}{3}$이다.\n양변에 $4$를 더하면 $x^2 - 4x + 4 = -\\dfrac{5}{3} + 4$, 즉 $(x - 2)^2 = \\dfrac{7}{3}$이다.\n따라서 $p = -2$, $q = \\dfrac{7}{3}$이므로 $q - p = \\dfrac{7}{3} - (-2) = \\dfrac{13}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "괄호 안 상수의 부호를 반영해 차를 구한다.",
    "primaryMethod": "양변을 3으로 나누고 제곱을 완성한다.",
    "decisiveStep": "$(x-2)^2=7/3$에서 $p=-2$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-034",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 형태로부터 이차방정식 계수 역추적",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "계수 결정"
    ],
    "content": "이차방정식 $2x^2 + ax - b = 0$의 두 근이 $x = \\dfrac{-3 \\pm \\sqrt{17}}{4}$일 때, 두 상수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$-2$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "근의 공식을 적용하면 $x = \\dfrac{-a \\pm \\sqrt{a^2 + 8b}}{4}$이다.\n주어진 근과 비교하면 $-a = -3$이므로 $a = 3$이고, $a^2 + 8b = 17$에서 $9 + 8b = 17$이므로 $b = 1$이다.\n따라서 $a + b = 3 + 1 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항이 음의 기호를 포함하는 식에 근의 공식을 적용한다.",
    "primaryMethod": "근의 공식과 주어진 해를 비교한다.",
    "decisiveStep": "$a=3$이고 $9+8b=17$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-035",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 이차방정식 근의 포함 관계와 정수 개수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "부등식"
    ],
    "content": "$x$에 대한 이차방정식 $x^2 - 2ax + a^2 - 9 = 0$의 두 근이 모두 이차방정식 $x^2 - 2x - 24 = 0$의 두 근 사이에 있도록 하는 정수 $a$의 개수는? [4점]",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 2ax + a^2 - 9 = (x - a)^2 - 9 = (x - a - 3)(x - a + 3) = 0$이므로 두 근은 $a - 3$과 $a + 3$이다.\n또한 $x^2 - 2x - 24 = (x - 6)(x + 4) = 0$의 두 근은 $-4$와 $6$이다.\n두 근 $a - 3$, $a + 3$이 모두 $-4$와 $6$ 사이에 있어야 하므로 $-4 < a - 3$이고 $a + 3 < 6$, 즉 $-1 < a < 3$이다.\n따라서 정수 $a$는 $0, 1, 2$의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 식에서 네 근을 구하고 양 끝을 제외해 정수 개수를 센다.",
    "primaryMethod": "두 근이 모두 열린 구간에 놓일 조건을 구한다.",
    "decisiveStep": "$-4<a-3<a+3<6$이므로 $-1<a<3$이다.",
    "crossConceptKeys": [
      "M2-02-INEQ_LINEAR"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CHAIN",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-033",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용 (의자 배치)",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "실생활"
    ],
    "content": "어느 전시회장의 한 줄에 놓인 의자 수는 전체 줄 수보다 $5$만큼 적다. 전시장에 놓인 전체 의자의 개수가 $176$일 때, 한 줄에 놓인 의자 수는? [4점]",
    "choices": [
      "$10$개",
      "$11$개",
      "$12$개",
      "$15$개",
      "$16$개"
    ],
    "answer": "②",
    "solution": "한 줄에 놓인 의자 수를 $x$개($x > 0$)라 하면 전체 줄 수는 $(x + 5)$줄이다.\n$x(x + 5) = 176$에서 $x^2 + 5x - 176 = 0$, 즉 $(x - 11)(x + 16) = 0$이다.\n$x > 0$이므로 $x = 11$, 즉 한 줄에 놓인 의자 수는 $11$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수 중 작은 쪽이 한 줄의 의자 수임을 구별한다.",
    "primaryMethod": "한 줄의 의자 수와 줄 수의 곱을 이용한다.",
    "decisiveStep": "$x(x+5)=176$에서 $x=11$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-042",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "높이가 일정 값 이상인 시간 간격",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "속력·높이"
    ],
    "content": "지면으로부터 $3\\text{ m}$ 높이의 발사대에서 쏘아 올린 공의 $t$초 후의 높이를 $(-5t^2 + 35t + 3)\\text{ m}$라 하자. 이 공이 지상으로부터 높이가 $53\\text{ m}$ 이상인 곳에 머무르는 시간은 몇 초 동안인가? [4점]",
    "choices": [
      "$1$초",
      "$2$초",
      "$3$초",
      "$4$초",
      "$5$초"
    ],
    "answer": "③",
    "solution": "높이가 $53\\text{ m}$가 되는 시각을 구하면 $-5t^2 + 35t + 3 = 53$에서 $5t^2 - 35t + 50 = 0$, 즉 $t^2 - 7t + 10 = 0$이다.\n$(t - 2)(t - 5) = 0$이므로 $t = 2$ 또는 $t = 5$이다.\n공은 $2$초 후부터 $5$초 후까지 높이 $53\\text{ m}$ 이상인 곳에 있으므로 머무르는 시간은 $5 - 2 = 3$초 동안이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "두 해를 도달 시각으로 해석하고 지속 시간을 구한다.",
    "primaryMethod": "기준 높이에 이르는 두 시각을 구한다.",
    "decisiveStep": "2초부터 5초까지이므로 3초이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-041",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 판별 (보기 조합형)",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "이차함수의 뜻"
    ],
    "content": "다음 〈보기〉에서 $y$가 $x$에 대한 이차함수인 것만을 있는 대로 고른 것은? [3점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. 밑변의 길이가 $2x\\text{ cm}$, 높이가 $(x + 3)\\text{ cm}$인 삼각형의 넓이 $y\\text{ cm}^2$<br>\nㄴ. 반지름의 길이가 $x\\text{ cm}$인 원의 둘레의 길이 $y\\text{ cm}$<br>\nㄷ. 한 변의 길이가 $x\\text{ cm}$인 정육면체의 겉넓이 $y\\text{ cm}^2$<br>\nㄹ. $300\\text{ km}$의 거리를 시속 $x\\text{ km}$로 달렸을 때 걸린 시간 $y$시간\n</div>",
    "choices": [
      "ㄷ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "ㄱ. $y = \\dfrac{1}{2} \\times 2x \\times (x + 3) = x^2 + 3x$ (이차함수)\nㄴ. $y = 2\\pi x$ (일차함수)\nㄷ. $y = 6x^2$ (이차함수)\nㄹ. $y = \\dfrac{300}{x}$ (반비례 관계)\n따라서 $y$가 $x$에 대한 이차함수인 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "도형과 이동 상황을 함수의 차수로 구분한다.",
    "primaryMethod": "각 상황을 식으로 표현한다.",
    "decisiveStep": "삼각형의 넓이와 정육면체의 겉넓이는 $x(x+3)$과 $6x^2$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-043",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 성질 판별",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수 그래프",
      "그래프 성질"
    ],
    "content": "이차함수 $y = -\\dfrac{3}{4}x^2$의 그래프에 대한 설명으로 옳지 않은 것은? [3점]",
    "choices": [
      "위로 볼록한 포물선이다.",
      "$x > 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다.",
      "이차함수 $y = \\dfrac{3}{4}x^2$의 그래프와 $x$축에 대하여 대칭이다.",
      "이차함수 $y = -\\dfrac{1}{2}x^2$의 그래프보다 폭이 넓다.",
      "점 $(-4, -12)$를 지난다."
    ],
    "answer": "④",
    "solution": "① $x^2$의 계수가 $-\\dfrac{3}{4} < 0$이므로 위로 볼록하다. (참)\n② 축이 $x = 0$이고 위로 볼록하므로 $x > 0$일 때 $x$가 증가하면 $y$는 감소한다. (참)\n③ $x^2$의 계수의 부호가 반대이므로 $x$축에 대하여 대칭이다. (참)\n④ $\\left|-\\dfrac{3}{4}\\right| > \\left|-\\dfrac{1}{2}\\right|$이므로 $y = -\\dfrac{1}{2}x^2$의 그래프보다 폭이 좁다. (거짓)\n⑤ $x = -4$일 때 $y = -\\dfrac{3}{4} \\times 16 = -12$이므로 점 $(-4, -12)$를 지난다. (참)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "B12",
    "difficultyReason": "계수의 절댓값과 폭의 관계를 이용한다.",
    "primaryMethod": "이차항 계수의 절댓값을 비교한다.",
    "decisiveStep": "$3/4>1/2$이므로 주어진 그래프가 더 좁다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-045",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 대칭 그래프와 지나는 점",
    "category": "이차함수와 그래프",
    "tags": [
      "이차함수",
      "대칭이동"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 점 $(-2, 12)$를 지나고, 이 그래프와 $x$축에 대하여 대칭인 그래프가 점 $(3, k)$를 지날 때, $a + k$의 값은? (단, $a, k$는 상수이다.) [4점]",
    "choices": [
      "$30$",
      "$27$",
      "$24$",
      "$-21$",
      "$-24$"
    ],
    "answer": "⑤",
    "solution": "$y = ax^2$에 $(-2, 12)$를 대입하면 $12 = 4a$이므로 $a = 3$이다.\n$y = 3x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = -3x^2$이다.\n이 그래프가 점 $(3, k)$를 지나므로 $k = -3 \\times 9 = -27$이다. 따라서 $a + k = 3 + (-27) = -24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭이동한 식에 두 번째 점의 좌표를 대입한다.",
    "primaryMethod": "주어진 점으로 계수를 구하고 대칭이동한다.",
    "decisiveStep": "$a=3$이고 $k=-3\\times9=-27$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 8,
    "score": 8,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "잘못 본 계수에서 이차항 계수가 1이 아닌 식 복원",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "서술형"
    ],
    "content": "[서답형 1] $x^2$의 계수가 $3$인 어떤 이차식을 하은이는 $x$의 계수를 잘못 보고 $(3x - 2)(x + 6)$으로 인수분해하였고, 준서는 상수항을 잘못 보고 $(3x - 8)(x + 1)$로 인수분해하였다. 처음의 이차식을 구하고, 이를 바르게 인수분해하여라. [8점]",
    "choices": [],
    "answer": "$3x^2 - 5x - 12 = (3x + 4)(x - 3)$",
    "solution": "하은이가 잘못 보고 인수분해한 식을 전개하면 $(3x - 2)(x + 6) = 3x^2 + 16x - 12$이므로 바른 상수항은 $-12$이다.\n준서가 잘못 보고 인수분해한 식을 전개하면 $(3x - 8)(x + 1) = 3x^2 - 5x - 8$이므로 바른 $x$의 계수는 $-5$이다.\n따라서 처음의 이차식은 $3x^2 - 5x - 12$이고, 이를 바르게 인수분해하면 $(3x + 4)(x - 3)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 전개식에서 필요한 정보를 골라 다시 인수분해한다.",
    "primaryMethod": "각자 바르게 본 계수를 모아 식을 복원한다.",
    "decisiveStep": "상수항은 $-12$, 일차항 계수는 $-5$이다.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "차와 제곱의 합이 주어진 두 자연수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "서술형"
    ],
    "content": "[서답형 2] 두 자연수의 차는 $4$이고, 두 수의 제곱의 합은 $106$이다. 이 두 자연수를 구하여라. [6점]",
    "choices": [],
    "answer": "$5, 9$",
    "solution": "두 자연수 중 작은 수를 $x$라 하면 큰 수는 $x + 4$이다.\n$x^2 + (x + 4)^2 = 106$을 정리하면 $2x^2 + 8x + 16 = 106$, 즉 $x^2 + 4x - 45 = 0$이다.\n인수분해하면 $(x - 5)(x + 9) = 0$이고 $x$는 자연수이므로 $x = 5$, $x + 4 = 9$이다.\n따라서 구하는 두 자연수는 $5$와 $9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 자연수의 차를 반영하고 음의 해를 제외한다.",
    "primaryMethod": "작은 수를 기준으로 제곱의 합을 나타낸다.",
    "decisiveStep": "$x^2+(x+4)^2=106$에서 양의 근은 5이다.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-038",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "일차함수 그래프 위 점과 직사각형 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "일차함수",
      "서술형"
    ],
    "content": "[서답형 3] 그림과 같이 일차함수 $y = -x + 10$의 그래프가 $x$축, $y$축과 만나는 점을 각각 $B, A$라 하자. 선분 $AB$ 위에서 제1사분면에 있는 점 $Q$에서 $x$축, $y$축에 내린 수선의 발을 각각 $P, R$이라 할 때, 직사각형 $OPQR$의 넓이가 $21$이 되도록 하는 점 $P(a, 0)$의 좌표를 모두 구하여라. (단, $O$는 원점이고, $0 < a < 10$이다.) [6점]",
    "choices": [],
    "answer": "$(3, 0), (7, 0)$",
    "solution": "점 $P$의 좌표가 $(a, 0)$이고 점 $Q$가 직선 $y = -x + 10$ 위의 점이므로 점 $Q$의 좌표는 $(a, -a + 10)$이다.\n직사각형 $OPQR$의 가로 길이는 $a$, 세로 길이는 $-a + 10$이므로 넓이가 $21$이라는 조건에서\n$$a(-a + 10) = 21 \\implies a^2 - 10a + 21 = 0 \\implies (a - 3)(a - 7) = 0$$\n따라서 $a = 3$ 또는 $a = 7$($0 < a < 10$ 모두 만족)이므로 점 $P$의 좌표는 $(3, 0),\\ (7, 0)$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "21_동산중_1학기_기말_중3_유사3_plans/q25-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함숫값과 넓이를 연결하고 두 좌표를 빠짐없이 구한다.",
    "primaryMethod": "직선 위의 점으로 직사각형의 넓이를 나타낸다.",
    "decisiveStep": "$a(10-a)=21$의 두 해 3과 7이 모두 범위에 속한다.",
    "crossConceptKeys": [
      "M2-03-LINEAR_FUNC"
    ],
    "conditionKeys": [
      "COND_BOUNDED_RANGE"
    ],
    "integrationPattern": "CHAIN",
    "hold": "",
    "image": "assets/images/21_동산중_1학기_기말_중3_유사3/q25-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  }
];
