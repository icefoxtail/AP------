window.examTitle = "25_왕운중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2025 왕운중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "25_왕운중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/25_왕운중_1학기_기말_중3_기출c.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    5,
    2,
    1,
    4,
    2,
    3,
    5,
    1,
    3,
    4,
    1,
    4,
    2,
    5,
    3,
    4,
    2,
    3,
    1,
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 뜻과 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이항 정리"
    ],
    "content": "다음 중 모든 항을 한쪽으로 이항하여 정리했을 때 $x$에 대한 이차방정식이 되는 것은? [3점]",
    "choices": [
      "$3x^2 - 2x + 1$",
      "$x(x + 4) = x^2 - 8$",
      "$(x - 1)^2 = x^2 - 2x + 1$",
      "$2x + \\dfrac{1}{x^2} = 3$",
      "$(x + 3)(x - 1) = 2x^2 + 5$"
    ],
    "answer": "⑤",
    "solution": "• $3x^2 - 2x + 1$은 등호가 없으므로 방정식이 아니다.\n• $x^2 + 4x = x^2 - 8 \\implies 4x + 8 = 0$ (일차방정식)\n• $x^2 - 2x + 1 = x^2 - 2x + 1 \\implies 0 = 0$ (항등식)\n• 분모에 $x^2$이 있으므로 이차방정식이 아니다.\n• $x^2 + 2x - 3 = 2x^2 + 5 \\implies -x^2 + 2x - 8 = 0$ (이차방정식)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호 유무와 이항 후 $x^2$항의 소거 여부를 판별하는 기본 문항이다.",
    "primaryMethod": "모든 항을 좌변으로 이항하여 $ax^2+bx+c=0$ $(a\\ne 0)$ 꼴인지 확인한다.",
    "decisiveStep": "$(x+3)(x-1)=2x^2+5$에서 이차항이 $-x^2$으로 남음을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-029",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주어진 수 집합에서 해 구하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "수의 범위"
    ],
    "content": "다음 중 이차방정식 $x^2-3x+2=-x+5$의 해인 것은? [3점]",
    "choices": [
      "$x = -2$",
      "$x = -1$",
      "$x = 0$",
      "$x = 1$",
      "$x = 2$"
    ],
    "answer": "②",
    "solution": "우변의 항을 좌변으로 이항하여 정리하면\n$x^2 - 2x - 3 = 0 \\implies (x - 3)(x + 1) = 0$\n따라서 $x = -1$ 또는 $x = 3$이고, 주어진 $x$의 값 중 해가 되는 것은 $x = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 정리해 푼 뒤 주어진 집합에 속하는 해를 고르는 기본 문항이다.",
    "primaryMethod": "방정식을 한쪽으로 정리해 인수분해한 뒤 주어진 범위 안의 해를 선택한다.",
    "decisiveStep": "$x=-1$ 또는 $x=3$ 중 $-1$만 주어진 집합에 속함을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "CD_FINITE_DOMAIN"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-034",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해를 이용한 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "두 근의 차"
    ],
    "content": "이차방정식 $x^2 - 5x - 24 = 0$의 두 근 중 큰 근에서 작은 근을 뺀 값은? [3점]",
    "choices": [
      "$11$",
      "$10$",
      "$8$",
      "$5$",
      "$3$"
    ],
    "answer": "①",
    "solution": "$x^2 - 5x - 24 = (x - 8)(x + 3) = 0$\n두 근은 $x = -3$ 또는 $x = 8$이므로 큰 근에서 작은 근을 뺀 값은\n$8 - (-3) = 11$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 근을 구한 뒤 두 근의 차를 계산하는 기본 문항이다.",
    "primaryMethod": "인수분해하여 두 근을 구하고 큰 근에서 작은 근을 뺀다.",
    "decisiveStep": "$8-(-3)=11$을 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-031",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근 조건과 중근 구하기",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 + 16x + a - 3 = 0$이 중근을 가질 때, 상수 $a$의 값과 중근을 차례로 구하면? [3점]",
    "choices": [
      "$61$, $x = -8$",
      "$64$, $x = 8$",
      "$67$, $x = 8$",
      "$67$, $x = -8$",
      "$61$, $x = 8$"
    ],
    "answer": "④",
    "solution": "중근을 가지려면 좌변이 완전제곱식이어야 하므로\n$a - 3 = \\left(\\dfrac{16}{2}\\right)^2 = 64 \\implies a = 67$\n이때 방정식은 $x^2 + 16x + 64 = (x + 8)^2 = 0$이므로 중근은 $x = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 조건으로 상수 $a$를 구하고 그때의 중근까지 함께 찾는 문항이다.",
    "primaryMethod": "상수항 $a-3$을 $8^2$과 같게 두고 완전제곱식에서 중근을 구한다.",
    "decisiveStep": "$a=67$과 중근 $x=-8$을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-034",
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "제곱근 꼴 해와 미정계수",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "미정계수"
    ],
    "content": "이차방정식 $3(x + a)^2 = 15$의 해가 $x = \\dfrac{4}{3} \\pm \\sqrt{b}$일 때, $ab$의 값은? (단, $a, b$는 유리수이다.) [4점]",
    "choices": [
      "$-\\dfrac{25}{3}$",
      "$-\\dfrac{20}{3}$",
      "$-\\dfrac{4}{3}$",
      "$\\dfrac{20}{3}$",
      "$\\dfrac{25}{3}$"
    ],
    "answer": "②",
    "solution": "양변을 $3$으로 나누면 $(x + a)^2 = 5$이므로\n$x + a = \\pm\\sqrt{5} \\implies x = -a \\pm \\sqrt{5}$\n주어진 해와 비교하면 $-a = \\dfrac{4}{3}$, $b = 5$이므로 $a = -\\dfrac{4}{3}$이다.\n따라서 $ab = \\left(-\\dfrac{4}{3}\\right) \\times 5 = -\\dfrac{20}{3}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱 꼴 방정식의 해를 구해 유리수 부분과 근호 안을 비교하는 문항이다.",
    "primaryMethod": "$(x+a)^2=5$를 풀어 $x=-a\\pm\\sqrt{5}$와 비교한다.",
    "decisiveStep": "$a=-\\frac{4}{3}, b=5$에서 $ab=-\\frac{20}{3}$을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-033",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "분수 계수 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "분수 계수",
      "인수분해"
    ],
    "content": "이차방정식 $\\dfrac{(x - 3)(x + 2)}{3} = \\dfrac{x(x + 1)}{4} - \\dfrac{1}{2}$의 해는? [4점]",
    "choices": [
      "$x = -9$ 또는 $x = 2$",
      "$x = -3$ 또는 $x = 6$",
      "$x = -2$ 또는 $x = 9$",
      "$x = -6$ 또는 $x = 3$",
      "$x = 2$ 또는 $x = 9$"
    ],
    "answer": "③",
    "solution": "양변에 분모의 최소공배수 $12$를 곱하면\n$4(x - 3)(x + 2) = 3x(x + 1) - 6$\n$4(x^2 - x - 6) = 3x^2 + 3x - 6$\n$4x^2 - 4x - 24 = 3x^2 + 3x - 6$\n$x^2 - 7x - 18 = 0 \\implies (x - 9)(x + 2) = 0$\n따라서 $x = -2$ 또는 $x = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 최소공배수를 곱해 정수 계수 이차방정식으로 고친 뒤 인수분해로 푸는 문항이다.",
    "primaryMethod": "양변에 $12$를 곱해 정리한 뒤 인수분해한다.",
    "decisiveStep": "$x^2-7x-18=(x-9)(x+2)=0$을 푸는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-032",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "공통근이 주어질 때 미정계수",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "미정계수"
    ],
    "content": "두 이차방정식 $x^2 - 4x + m = 0$, $nx^2 + \\dfrac{2}{3}x - 11 = 0$의 공통인 해가 $x = 3$일 때, 상수 $m, n$에 대하여 $mn$의 값은? [4점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$x = 3$을 $x^2 - 4x + m = 0$에 대입하면 $9 - 12 + m = 0 \\implies m = 3$\n$x = 3$을 $nx^2 + \\dfrac{2}{3}x - 11 = 0$에 대입하면 $9n + 2 - 11 = 0 \\implies 9n = 9 \\implies n = 1$\n따라서 $mn = 3 \\times 1 = 3$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 공통근을 두 방정식에 각각 대입해 두 미정계수의 곱을 구하는 문항이다.",
    "primaryMethod": "두 식에 모두 $x=3$을 대입해 $m, n$을 구한다.",
    "decisiveStep": "$m=3, n=1$에서 $mn=3$을 계산하는 단계.",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주사위 눈과 중근 확률",
    "category": "이차방정식",
    "tags": [
      "중근",
      "확률",
      "주사위"
    ],
    "content": "한 개의 주사위를 두 번 던져서 처음 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라 할 때, 이차방정식 $ax^2 + 2bx + 4a = 0$이 중근을 가질 확률은? [4점]",
    "choices": [
      "$\\dfrac{1}{12}$",
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "①",
    "solution": "모든 경우의 수는 $6 \\times 6 = 36$이다.\n$ax^2 + 2bx + 4a = 0$이 중근을 가지려면 $(2b)^2 - 4 \\cdot a \\cdot 4a = 0$이어야 하므로\n$4b^2 = 16a^2 \\implies b^2 = 4a^2$\n$a > 0, b > 0$이므로 $b = 2a$이다.\n이를 만족하는 순서쌍 $(a, b)$는 $(1, 2)$, $(2, 4)$, $(3, 6)$의 $3$가지이다.\n따라서 구하는 확률은 $\\dfrac{3}{36} = \\dfrac{1}{12}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 중근 조건을 주사위 눈의 관계식 $b=2a$로 바꾸어 확률을 구하는 고난도 융합 문항이다.",
    "primaryMethod": "중근 조건 $(2b)^2-16a^2=0$에서 $b=2a$인 순서쌍을 센다.",
    "decisiveStep": "$(1,2), (2,4), (3,6)$의 $3$가지를 전체 $36$가지로 나누어 $\\frac{1}{12}$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_PROBABILITY"
    ],
    "conditionKeys": [
      "CD_DICE_DOMAIN"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-036",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근이 주어질 때 계수의 비",
    "category": "이차방정식",
    "tags": [
      "두 근과 계수",
      "비례식"
    ],
    "content": "이차방정식 $ax^2 + bx + c = 0$의 해가 $x = -\\dfrac{1}{4}$ 또는 $x = 2$일 때, $(a + b) : (b + c)$를 가장 간단한 자연수의 비로 나타내면? (단, $a, b, c$는 상수이다.) [4점]",
    "choices": [
      "$1 : 2$",
      "$2 : 3$",
      "$1 : 3$",
      "$3 : 1$",
      "$3 : 4$"
    ],
    "answer": "③",
    "solution": "두 근이 $-\\dfrac{1}{4}$, $2$이므로 이차방정식은\n$a\\left(x + \\dfrac{1}{4}\\right)(x - 2) = 0$\n$a\\left(x^2 - \\dfrac{7}{4}x - \\dfrac{1}{2}\\right) = 0$\n따라서 $b = -\\dfrac{7}{4}a$, $c = -\\dfrac{1}{2}a$이므로\n$a + b = -\\dfrac{3}{4}a$, $b + c = -\\dfrac{9}{4}a$\n$a \\ne 0$이므로 $(a + b) : (b + c) = \\left(-\\dfrac{3}{4}a\\right) : \\left(-\\dfrac{9}{4}a\\right) = 1 : 3$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근으로 $b, c$를 $a$에 대한 식으로 나타낸 뒤 계수 합의 비를 간단히 하는 문항이다.",
    "primaryMethod": "$a(x+\\frac{1}{4})(x-2)=0$을 전개해 $b, c$를 $a$로 나타낸다.",
    "decisiveStep": "$(-\\frac{3}{4}a) : (-\\frac{9}{4}a) = 1 : 3$으로 약분하는 단계.",
    "crossConceptKeys": [
      "CC_RATIO_PROPORTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-032",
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "두 정사각형 넓이 합 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "정사각형 넓이"
    ],
    "content": "크고 작은 두 개의 정사각형이 있다. 두 정사각형의 넓이의 합은 $269\\text{ cm}^2$이고, 큰 정사각형의 한 변의 길이는 작은 정사각형의 한 변의 길이보다 $3\\text{ cm}$만큼 더 길다. 이때 큰 정사각형의 한 변의 길이는? [4점]",
    "choices": [
      "$10\\text{ cm}$",
      "$11\\text{ cm}$",
      "$12\\text{ cm}$",
      "$13\\text{ cm}$",
      "$14\\text{ cm}$"
    ],
    "answer": "④",
    "solution": "큰 정사각형의 한 변의 길이를 $x\\text{ cm}$ ($x > 3$)라 하면 작은 정사각형의 한 변의 길이는 $(x - 3)\\text{ cm}$이다.\n넓이의 합이 $269\\text{ cm}^2$이므로\n$x^2 + (x - 3)^2 = 269$\n$2x^2 - 6x + 9 = 269 \\implies 2x^2 - 6x - 260 = 0$\n$x^2 - 3x - 130 = 0 \\implies (x - 13)(x + 10) = 0$\n$x > 3$이므로 $x = 13\\text{ (cm)}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정사각형의 한 변의 길이 차와 넓이의 합 조건을 이차방정식으로 세워 푸는 문항이다.",
    "primaryMethod": "큰 정사각형 한 변을 $x$로 두고 $x^2+(x-3)^2=269$를 푼다.",
    "decisiveStep": "$(x-13)(x+10)=0$에서 $x>3$ 조건으로 $13$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "CD_POSITIVE_LENGTH_DOMAIN"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-039",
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수가 될 조건",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻",
      "이차항 계수 조건"
    ],
    "content": "함수 $y = ax(x + 3) - (2x - 1)(x + 4)$가 $x$에 대한 이차함수가 되기 위해 상수 $a$가 될 수 없는 값은? [4점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "우변을 전개하여 정리하면\n$y = ax^2 + 3ax - (2x^2 + 7x - 4) = (a - 2)x^2 + (3a - 7)x + 4$\n이 식이 $x$에 대한 이차함수가 되려면 $x^2$의 계수가 $0$이 아니어야 하므로\n$a - 2 \\ne 0 \\implies a \\ne 2$\n따라서 $a$가 될 수 없는 값은 $2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자가 포함된 식을 전개해 $x^2$의 계수가 $0$이 되지 않을 조건을 구하는 문항이다.",
    "primaryMethod": "우변을 전개하여 $x^2$의 계수 $a-2\\ne 0$을 확인한다.",
    "decisiveStep": "$a-2=0$인 $a=2$를 찾는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-043",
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "도형 넓이 이차함수와 함숫값",
    "category": "이차함수",
    "tags": [
      "이차함수의 활용",
      "함숫값"
    ],
    "content": "밑변의 길이가 $(3x + 2)\\text{ cm}$, 높이가 $(2x - 1)\\text{ cm}$인 삼각형의 넓이를 $y\\text{ cm}^2$이라 하고 $y = f(x)$라 할 때, $f(4)$의 값은? [4점]",
    "choices": [
      "$35$",
      "$42$",
      "$45$",
      "$49$",
      "$98$"
    ],
    "answer": "④",
    "solution": "삼각형의 넓이는 $y = f(x) = \\dfrac{1}{2}(3x + 2)(2x - 1)$이다.\n따라서 $f(4) = \\dfrac{1}{2}(3 \\cdot 4 + 2)(2 \\cdot 4 - 1) = \\dfrac{1}{2} \\times 14 \\times 7 = 49$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 넓이 공식으로 이차함수를 세우고 $f(4)$를 계산하는 기본 문항이다.",
    "primaryMethod": "$f(x)=\\frac{1}{2}(3x+2)(2x-1)$에 $x=4$를 대입한다.",
    "decisiveStep": "$\\frac{1}{2}\\times 14\\times 7=49$를 계산하는 단계.",
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-044",
    "problemTypeKey": "PT_FUNCTION_VALUE",
    "templateKey": "TPL_FUNCTION_VALUE_DIRECT"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax^2 그래프의 폭 순서",
    "category": "이차함수",
    "tags": [
      "그래프의 폭",
      "이차항 계수"
    ],
    "content": "다음 &lt;보기&gt;의 이차함수에서 그 그래프의 폭이 좁은 것부터 차례로 나열한 것은? [4점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>ㄱ. $y = \\dfrac{3}{4}x^2$ &emsp; ㄴ. $y = -3x^2$ &emsp; ㄷ. $y = -\\dfrac{5}{3}x^2$ &emsp; ㄹ. $y = 4x^2$</div>",
    "choices": [
      "ㄱ - ㄷ - ㄴ - ㄹ",
      "ㄹ - ㄴ - ㄷ - ㄱ",
      "ㄹ - ㄷ - ㄴ - ㄱ",
      "ㄴ - ㄹ - ㄷ - ㄱ",
      "ㄱ - ㄴ - ㄷ - ㄹ"
    ],
    "answer": "②",
    "solution": "이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 클수록 폭이 좁아진다.\n각 식의 $|a|$의 값은 ㄱ: $\\dfrac{3}{4}$, ㄴ: $3$, ㄷ: $\\dfrac{5}{3}$, ㄹ: $4$이고,\n$4 > 3 > \\dfrac{5}{3} > \\dfrac{3}{4}$이므로 폭이 좁은 것부터 나열하면 ㄹ - ㄴ - ㄷ - ㄱ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수의 절댓값 크기를 비교해 폭이 좁은 순서대로 나열하는 기본 문항이다.",
    "primaryMethod": "각 식에서 $|a|$의 크기를 큰 것부터 비교한다.",
    "decisiveStep": "$4 > 3 > \\frac{5}{3} > \\frac{3}{4}$ 순으로 나열하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-045",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y축 평행이동과 대칭 점의 곱",
    "category": "이차함수",
    "tags": [
      "y축 평행이동",
      "지나는 점"
    ],
    "content": "이차함수 $y = -2x^2$의 그래프를 $y$축의 방향으로 $7$만큼 평행이동한 그래프가 점 $(k, -11)$을 지날 때, 모든 $k$의 값의 곱은? [4점]",
    "choices": [
      "$9$",
      "$3$",
      "$-3$",
      "$-6$",
      "$-9$"
    ],
    "answer": "⑤",
    "solution": "$y = -2x^2$의 그래프를 $y$축의 방향으로 $7$만큼 평행이동한 그래프의 식은 $y = -2x^2 + 7$이다.\n점 $(k, -11)$을 지나므로\n$-11 = -2k^2 + 7 \\implies 2k^2 = 18 \\implies k^2 = 9 \\implies k = \\pm 3$\n따라서 모든 $k$의 값의 곱은 $3 \\times (-3) = -9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 평행이동 후 주어진 $y$좌표에 대응하는 두 $x$좌표를 구해 곱하는 문항이다.",
    "primaryMethod": "$y=-2x^2+7$에 $(k, -11)$을 대입해 $k$를 구한다.",
    "decisiveStep": "$k^2=9$에서 $k=\\pm 3$의 곱 $-9$를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 평행이동과 식 비교",
    "category": "이차함수",
    "tags": [
      "x축 평행이동",
      "표준형"
    ],
    "content": "이차함수 $y = ax^2 + 5$의 그래프를 $x$축의 방향으로 $4$만큼 평행이동하였더니 이차함수 $y = 3(x + b)^2 + 5$의 그래프와 일치하였다. 이때 $a + b$의 값은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$-7$",
      "$-4$",
      "$-1$",
      "$1$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$y = ax^2 + 5$의 그래프를 $x$축의 방향으로 $4$만큼 평행이동하면 $y = a(x - 4)^2 + 5$이다.\n이 식이 $y = 3(x + b)^2 + 5$와 일치하므로 $a = 3$, $b = -4$이다.\n따라서 $a + b = 3 + (-4) = -1$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 평행이동 식과 주어진 표준형 식의 계수 및 부호를 비교해 합을 구하는 문항이다.",
    "primaryMethod": "$y=a(x-4)^2+5$와 $y=3(x+b)^2+5$를 비교한다.",
    "decisiveStep": "$a=3, b=-4$에서 $a+b=-1$을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 개형에서 일차함수 개형 추론",
    "category": "이차함수",
    "tags": [
      "계수의 부호",
      "일차함수의 그래프"
    ],
    "content": "이차함수 $y = a(x - 2)^2 + b$의 그래프가 아래 그림과 같이 위로 볼록하고 꼭짓점이 제$4$사분면 위에 있을 때, 일차함수 $y = ax + b$의 그래프를 바르게 설명한 것은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "기울기가 양수이고 $y$절편이 양수인 직선",
      "기울기가 양수이고 $y$절편이 음수인 직선",
      "기울기가 음수이고 $y$절편이 양수인 직선",
      "기울기가 음수이고 $y$절편이 음수인 직선",
      "원점을 지나고 기울기가 음수인 직선"
    ],
    "answer": "④",
    "solution": "이차함수의 그래프가 위로 볼록하므로 $a < 0$이다.\n꼭짓점 $(2, b)$가 제$4$사분면 위에 있으므로 $b < 0$이다.\n따라서 일차함수 $y = ax + b$는 기울기 $a < 0$, $y$절편 $b < 0$인 직선이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "25_왕운중_1학기_기말_중3_유사3_plans/q16-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선의 볼록성과 꼭짓점 위치로 $a, b$의 부호를 구한 뒤 일차함수의 기울기·절편에 적용하는 문항이다.",
    "primaryMethod": "포물선에서 $a<0, b<0$을 구해 일차함수 기울기와 $y$절편 부호를 판별한다.",
    "decisiveStep": "기울기 $a<0$, $y$절편 $b<0$인 직선을 고르는 단계.",
    "crossConceptKeys": [
      "CC_LINEAR_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_1학기_기말_중3_유사3/q16-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-053",
    "problemTypeKey": null,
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 y절편으로 이차함수의 식 구하기",
    "category": "이차함수",
    "tags": [
      "꼭짓점",
      "y절편",
      "일반형"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프가 그림과 같이 꼭짓점이 $(2, -3)$이고 $y$축과 점 $(0, 5)$에서 만날 때, 이 이차함수의 식은? (단, $a, b, c$는 상수이다.) [5점]",
    "choices": [
      "$y = 2x^2 + 8x + 5$",
      "$y = 2x^2 - 8x + 5$",
      "$y = x^2 - 4x + 5$",
      "$y = -2x^2 + 8x + 5$",
      "$y = 2x^2 - 4x + 5$"
    ],
    "answer": "②",
    "solution": "꼭짓점이 $(2, -3)$이므로 $y = a(x - 2)^2 - 3$이라 놓을 수 있다.\n점 $(0, 5)$를 지나므로 $5 = a(0 - 2)^2 - 3 = 4a - 3 \\implies 4a = 8 \\implies a = 2$\n따라서 $y = 2(x - 2)^2 - 3 = 2(x^2 - 4x + 4) - 3 = 2x^2 - 8x + 5$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "25_왕운중_1학기_기말_중3_유사3_plans/q17-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점과 $y$절편으로 표준형 식을 세워 일반형으로 전개하는 문항이다.",
    "primaryMethod": "$y=a(x-2)^2-3$에 $(0, 5)$를 대입해 $a$를 구한 뒤 전개한다.",
    "decisiveStep": "$a=2$를 구해 $y=2x^2-8x+5$로 전개하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_1학기_기말_중3_유사3/q17-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 이차함수의 꼭짓점이 일치할 조건",
    "category": "이차함수",
    "tags": [
      "표준형 변환",
      "꼭짓점 일치"
    ],
    "content": "이차함수 $y = 2x^2 - 12ax + 18a^2 + 6a$와 $y = 3x^2 - 6bx + 3b^2 + a^2$의 그래프의 꼭짓점이 서로 일치할 때, $a + b$의 값은? (단, $a, b$는 $0$이 아닌 상수이다.) [5점]",
    "choices": [
      "$12$",
      "$18$",
      "$24$",
      "$27$",
      "$30$"
    ],
    "answer": "③",
    "solution": "두 이차함수를 각각 표준형으로 고치면\n$y = 2(x^2 - 6ax + 9a^2) + 6a = 2(x - 3a)^2 + 6a \\implies$ 꼭짓점 $(3a, 6a)$\n$y = 3(x^2 - 2bx + b^2) + a^2 = 3(x - b)^2 + a^2 \\implies$ 꼭짓점 $(b, a^2)$\n두 꼭짓점이 일치하므로 $3a = b$, $6a = a^2$이다.\n$a \\ne 0$이므로 $a = 6$이고, $b = 3 \\times 6 = 18$이다.\n따라서 $a + b = 6 + 18 = 24$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자가 포함된 두 이차함수의 꼭짓점을 각각 구해 연립방정식으로 $a, b$를 구하는 고난도 문항이다.",
    "primaryMethod": "두 식을 표준형으로 고쳐 꼭짓점 좌표를 각각 같다고 둔다.",
    "decisiveStep": "$6a=a^2$ ($a\\ne 0$)에서 $a=6$, $b=18$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATIONS"
    ],
    "conditionKeys": [
      "CD_NONZERO_PARAM"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동과 꼭짓점 좌표 미정계수",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "꼭짓점"
    ],
    "content": "이차함수 $y = a(x - p)^2 + 8$의 그래프는 이차함수 $y = -3x^2$의 그래프를 평행이동한 것이고, 꼭짓점의 좌표가 $(4, r)$일 때, $a + p + r$의 값은? (단, $a, p, r$은 상수이다.) [5점]",
    "choices": [
      "$9$",
      "$10$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "$y = -3x^2$의 그래프를 평행이동한 것이므로 $a = -3$이다.\n$y = a(x - p)^2 + 8$의 꼭짓점의 좌표는 $(p, 8)$이고, $(4, r)$과 같으므로 $p = 4$, $r = 8$이다.\n따라서 $a + p + r = -3 + 4 + 8 = 9$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 시 이차항 계수 불변과 표준형 꼭짓점 읽기를 결합한 문항이다.",
    "primaryMethod": "평행이동 조건으로 $a$를, 꼭짓점 비교로 $p, r$을 구한다.",
    "decisiveStep": "$a=-3, p=4, r=8$에서 합 $9$를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-049",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선의 꼭짓점·y축 대칭점 두 삼각형 넓이 비",
    "category": "이차함수",
    "tags": [
      "꼭짓점",
      "y절편",
      "삼각형의 넓이 비"
    ],
    "content": "아래 그림은 이차함수 $y = x^2 - 4x - 12$의 그래프이다. $x$축과 만나는 두 점을 $\\mathrm{A, B}$라 하고, 꼭짓점을 $\\mathrm{C}$, $y$축과 만나는 점을 $\\mathrm{D}$, 점 $\\mathrm{D}$와 원점에 대하여 대칭인 점을 $\\mathrm{E}$라 할 때, $\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ABE}$의 넓이의 비는? [5점]",
    "choices": [
      "$3 : 4$",
      "$4 : 5$",
      "$5 : 4$",
      "$12 : 13$",
      "$4 : 3$"
    ],
    "answer": "⑤",
    "solution": "$y = x^2 - 4x - 12 = (x - 2)^2 - 16$이므로 꼭짓점은 $\\mathrm{C}(2, -16)$이다.\n또 $x = 0$일 때 $y = -12$이므로 $\\mathrm{D}(0, -12)$이고, 원점에서 $\\mathrm{D}$까지의 거리와 같은 $y$축 위의 다른 점은 $\\mathrm{E}(0, 12)$이다.\n$\\triangle\\mathrm{ABC}$와 $\\triangle\\mathrm{ABE}$는 밑변 $\\overline{\\mathrm{AB}}$를 공유하므로 넓이의 비는 두 삼각형의 높이의 비와 같다.\n$\\triangle\\mathrm{ABC}$의 높이는 $|-16| = 16$, $\\triangle\\mathrm{ABE}$의 높이는 $12$이므로\n$\\triangle\\mathrm{ABC} : \\triangle\\mathrm{ABE} = 16 : 12 = 4 : 3$",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "25_왕운중_1학기_기말_중3_유사3_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 위의 두 삼각형이 밑변 $\\overline{\\mathrm{AB}}$를 공유함을 이용해 꼭짓점과 $y$절편의 $y$좌표 절댓값 비로 넓이 비를 구하는 고난도 문항이다.",
    "primaryMethod": "공통 밑변 $\\overline{\\mathrm{AB}}$를 이용해 두 삼각형의 높이 비만 구한다.",
    "decisiveStep": "꼭짓점 $y$좌표 $|-16|=16$과 점 $\\mathrm{E}$의 $y$좌표 $12$의 비 $4:3$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_RATIO_PROPORTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "hold": "",
    "image": "assets/images/25_왕운중_1학기_기말_중3_유사3/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-050",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근 대입 후 다른 근을 다른 방정식에 대입",
    "category": "이차방정식",
    "tags": [
      "한 근 대입",
      "인수분해",
      "미정계수"
    ],
    "content": "[서술형 1] 이차방정식 $x^2 - 9x + p = 0$의 한 근이 $x = 4$이고 다른 한 근은 이차방정식 $3x^2 + qx - 2q - 15 = 0$의 근일 때, 상수 $p, q$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$p = 20$, $q = -20$",
    "solution": "$x = 4$를 $x^2 - 9x + p = 0$에 대입하면\n$4^2 - 9 \\cdot 4 + p = 0 \\implies 16 - 36 + p = 0 \\implies p = 20$\n따라서 $x^2 - 9x + 20 = (x - 4)(x - 5) = 0$이므로 다른 한 근은 $x = 5$이다.\n$x = 5$가 $3x^2 + qx - 2q - 15 = 0$의 근이므로 대입하면\n$3 \\cdot 5^2 + 5q - 2q - 15 = 0 \\implies 75 + 3q - 15 = 0 \\implies 3q = -60 \\implies q = -20$\n따라서 $p = 20$, $q = -20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근으로 첫째 방정식을 완성하고 다른 한 근을 찾아 둘째 방정식에 대입하는 서술형 문항이다.",
    "primaryMethod": "$x=4$를 대입해 $p$를 구하고 인수분해로 얻은 다른 근을 둘째 식에 대입한다.",
    "decisiveStep": "$p=20$에서 다른 한 근 $x=5$를 구하고 대입해 $q=-20$을 얻는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-031",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "황금비 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "황금비",
      "비례식"
    ],
    "content": "[서술형 2] 다음 그림과 같이 선분을 두 부분으로 나눌 때, 다음과 같은 비율을 황금비라고 한다.<br>(짧은 부분의 길이) : (긴 부분의 길이) = (긴 부분의 길이) : (전체의 길이)<br>짧은 부분의 길이가 $4$일 때, 이차방정식을 이용하여 긴 부분의 길이를 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$2 + 2\\sqrt{5}$",
    "solution": "긴 부분의 길이를 $x$ ($x > 4$)라 하면 전체의 길이는 $x + 4$이다.\n황금비의 조건에 의해 $4 : x = x : (x + 4)$이므로\n$x^2 = 4(x + 4) \\implies x^2 - 4x - 16 = 0$\n근의 공식을 적용하면\n$x = 2 \\pm \\sqrt{(-2)^2 - 1 \\cdot (-16)} = 2 \\pm \\sqrt{20} = 2 \\pm 2\\sqrt{5}$\n이때 $x > 4$이어야 하므로 구하는 긴 부분의 길이는 $2 + 2\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "25_왕운중_1학기_기말_중3_유사3_plans/q22-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "황금비 비례식을 이차방정식으로 바꾸어 근의 공식으로 무리수 길이를 구하는 서술형 문항이다.",
    "primaryMethod": "긴 부분 $x$에 대해 비례식 $4:x=x:(x+4)$를 세워 근의 공식으로 푼다.",
    "decisiveStep": "$x=2\\pm 2\\sqrt{5}$ 중 $x>4$인 $2+2\\sqrt{5}$를 선택하는 단계.",
    "crossConceptKeys": [
      "CC_RATIO_PROPORTION"
    ],
    "conditionKeys": [
      "CD_POSITIVE_LENGTH_DOMAIN"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/25_왕운중_1학기_기말_중3_유사3/q22-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-039",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "꼭짓점과 한 점으로 일반형 구하기",
    "category": "이차함수",
    "tags": [
      "꼭짓점",
      "지나는 점",
      "일반형"
    ],
    "content": "[서술형 3] 이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점의 좌표가 $(3, -5)$이고, 점 $(1, 11)$을 지날 때, 이 이차함수의 식을 구하는 과정을 서술하시오. (단, $a, b, c$는 상수이다.) [5점]",
    "choices": [],
    "answer": "$y = 4x^2 - 24x + 31$",
    "solution": "꼭짓점의 좌표가 $(3, -5)$이므로 이차함수의 식을 $y = a(x - 3)^2 - 5$ ($a \\ne 0$)라 하자.\n점 $(1, 11)$을 지나므로 대입하면\n$11 = a(1 - 3)^2 - 5 = 4a - 5 \\implies 4a = 16 \\implies a = 4$\n따라서 구하는 이차함수의 식은\n$y = 4(x - 3)^2 - 5 = 4(x^2 - 6x + 9) - 5 = 4x^2 - 24x + 31$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점으로 표준형을 세우고 지나는 한 점을 대입해 일반형으로 전개하는 서술형 문항이다.",
    "primaryMethod": "$y=a(x-3)^2-5$에 $(1, 11)$을 대입해 $a$를 구한 뒤 전개한다.",
    "decisiveStep": "$a=4$를 구해 $y=4x^2-24x+31$로 전개하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-054",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "조건을 만족하는 이차함수 식 결정",
    "category": "이차함수",
    "tags": [
      "y절편",
      "대칭축",
      "정수 계수"
    ],
    "content": "[서술형 4] 이차함수 $f(x) = ax^2 + bx + c$가 다음 세 조건을 만족시킬 때, $f(x)$를 구하는 과정을 서술하시오. (단, $a, b, c$는 상수이다.) [5점]<br><div class='note-box'>(가) $f(x)$의 그래프는 이차함수 $y = (x + 1)^2 + 4$의 그래프와 $y$축에서 만난다.<br>(나) $f(-2) = f(4)$를 만족시킨다.<br>(다) $a$는 $\\dfrac{3}{2} < a < \\dfrac{5}{2}$인 정수이다.</div>",
    "choices": [],
    "answer": "$f(x) = 2x^2 - 4x + 5$",
    "solution": "조건 (다)에서 $\\dfrac{3}{2} < a < \\dfrac{5}{2}$인 정수는 $a = 2$이다.\n조건 (나)에서 $f(-2) = f(4)$이므로 대칭축은 $x = \\dfrac{-2 + 4}{2} = 1$이다.\n따라서 $f(x) = 2(x - 1)^2 + q$라 놓을 수 있다.\n조건 (가)에서 $y = (x + 1)^2 + 4$의 $y$절편은 $(0 + 1)^2 + 4 = 5$이므로 $f(0) = 5$이다.\n$f(0) = 2(0 - 1)^2 + q = 2 + q = 5 \\implies q = 3$\n따라서 $f(x) = 2(x - 1)^2 + 3 = 2x^2 - 4x + 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 범위, 대칭성 $f(-2)=f(4)$, $y$축 교점 조건을 차례로 결합해 이차함수를 결정하는 고난도 서술형 문항이다.",
    "primaryMethod": "(다)에서 $a$, (나)에서 축의 방정식, (가)에서 $y$절편을 각각 구해 식을 완성한다.",
    "decisiveStep": "$a=2$, 축 $x=1$, $f(0)=5$를 결합해 $f(x)=2x^2-4x+5$를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "CD_INTEGER_PARAM"
    ],
    "integrationPattern": "MULTI_STEP",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  }
];
