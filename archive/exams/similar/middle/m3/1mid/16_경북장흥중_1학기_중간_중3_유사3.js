window.examTitle = "16_경북장흥중_1학기_중간_중3_유사3";
window.examDisplayTitle = "2016 경북장흥중 1학기 중간고사 중3 수학 유사3";
window.examMeta = {
  "stem": "16_경북장흥중_1학기_중간_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1mid/16_경북장흥중_1학기_중간_중3_수학.js",
  "examFolder": "1mid",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    4,
    5,
    4,
    1,
    4,
    3,
    1,
    5,
    1,
    2,
    3,
    2,
    4,
    2,
    1,
    5,
    3,
    2,
    5,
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻과 성질 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "참거짓판별"
    ],
    "content": "다음 중 제곱근에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{(-7)^2} = -7$이다.",
      "$0.4$의 양의 제곱근은 $0.2$이다.",
      "$\\sqrt{64}$의 값은 $\\pm 8$이다.",
      "$-\\sqrt{0.\\dot{4}} = -\\dfrac{2}{3}$이다.",
      "$(-9)^2$의 제곱근은 $\\pm 3$이다."
    ],
    "answer": "④",
    "solution": "① $\\sqrt{(-7)^2} = 7$이다.\n② $0.2^2 = 0.04 \\ne 0.4$이므로 $0.4$의 양의 제곱근은 $\\sqrt{0.4}$이다.\n③ $\\sqrt{64} = 8$이다.\n④ $0.\\dot{4} = \\dfrac{4}{9}$이므로 $-\\sqrt{0.\\dot{4}} = -\\sqrt{\\dfrac{4}{9}} = -\\dfrac{2}{3}$이다.\n⑤ $(-9)^2 = 81$의 제곱근은 $\\pm 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱의 제곱근, 소수의 제곱근, 순환소수의 제곱근 중 옳은 진술을 가려내는 기본 문항이다.",
    "primaryMethod": "순환소수를 분수로 고치고 근호 기호의 값을 정확히 계산한다.",
    "decisiveStep": "$0.\\dot{4} = \\dfrac{4}{9}$를 이용해 $-\\sqrt{\\dfrac{4}{9}} = -\\dfrac{2}{3}$임을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_SQUARE_OF_SQUARE_ROOT"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근과 가장 가까운 정수 함수 합과 개수",
    "category": "제곱근과 실수",
    "tags": [
      "근사정수",
      "부등식범위"
    ],
    "content": "자연수 $n$에 대하여 $\\langle n \\rangle$을 $\\sqrt{n}$과 가장 가까운 정수라 할 때, $\\langle n \\rangle = 4$를 만족시키는 자연수 $n$의 개수를 $A$, $\\langle 1 \\rangle + \\langle 2 \\rangle + \\cdots + \\langle 16 \\rangle$의 값을 $B$라 하자. $B - A$의 값은? [5점]",
    "choices": [
      "$32$",
      "$33$",
      "$34$",
      "$35$",
      "$36$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{n}$과 가장 가까운 정수가 $k$이려면 $k - 0.5 < \\sqrt{n} < k + 0.5$여야 한다.\n• $k = 1$: $0.25 < n < 2.25 \\implies n = 1, 2$ ($2$개)\n• $k = 2$: $2.25 < n < 6.25 \\implies n = 3, 4, 5, 6$ ($4$개)\n• $k = 3$: $6.25 < n < 12.25 \\implies n = 7, 8, \\dots, 12$ ($6$개)\n• $k = 4$: $12.25 < n < 20.25 \\implies n = 13, 14, \\dots, 20$ ($8$개)이므로 $A = 8$이다.\n$n = 1$부터 $16$까지 중 $k = 4$인 항은 $13, 14, 15, 16$의 $4$개이므로\n$B = 1 \\times 2 + 2 \\times 4 + 3 \\times 6 + 4 \\times 4 = 2 + 8 + 18 + 16 = 44$이다.\n따라서 $B - A = 44 - 8 = 36$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(k-0.5)^2 < n < (k+0.5)^2$으로 구간별 개수를 구해 $A$와 $B$의 차를 계산하는 심화 문항이다.",
    "primaryMethod": "반정수 경계를 제곱해 각 정수에 대응하는 자연수 구간을 나눈다.",
    "decisiveStep": "$A = 8$, $B = 44$를 구해 $B - A = 36$을 얻는 단계.",
    "crossConceptKeys": [
      "CC_REAL_NUMBER_ORDERING"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 골라내기",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수"
    ],
    "content": "다음 중 무리수인 것만을 있는 대로 고른 것은? [4점]<div class='box'>㉠ $\\sqrt{49}$ &nbsp;&nbsp; ㉡ $3 - \\pi$ &nbsp;&nbsp; ㉢ $\\sqrt{0.09}$<br>㉣ $-\\sqrt{\\dfrac{4}{7}}$ &nbsp;&nbsp; ㉤ $1 + \\sqrt{27}$ &nbsp;&nbsp; ㉥ $0.\\dot{1}\\dot{5}$</div>",
    "choices": [
      "㉠, ㉢, ㉥",
      "㉡, ㉣",
      "㉡, ㉤, ㉥",
      "㉡, ㉣, ㉤",
      "㉠, ㉡, ㉣, ㉤"
    ],
    "answer": "④",
    "solution": "㉠ $\\sqrt{49} = 7$ (유리수)\n㉡ $3 - \\pi$ (무리수)\n㉢ $\\sqrt{0.09} = 0.3$ (유리수)\n㉣ $-\\sqrt{\\dfrac{4}{7}} = -\\dfrac{2}{\\sqrt{7}}$ (무리수)\n㉤ $1 + \\sqrt{27} = 1 + 3\\sqrt{3}$ (무리수)\n㉥ $0.\\dot{1}\\dot{5} = \\dfrac{15}{99}$ (유리수)\n따라서 무리수인 것은 ㉡, ㉣, ㉤이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제시된 여섯 개의 수 중 순환하지 않는 무한소수인 무리수만 골라내는 기본 문항이다.",
    "primaryMethod": "근호를 없앨 수 있는 수와 순환소수를 유리수로 분류하고 나머지를 고른다.",
    "decisiveStep": "㉡, ㉣, ㉤이 모두 근호나 $\\pi$가 남아 무리수임을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-003",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 성질과 부호 역추적",
    "category": "제곱근과 실수",
    "tags": [
      "근호풀기",
      "부호판정"
    ],
    "content": "$\\sqrt{a^2} = a$, $\\sqrt{(-b)^2} = -b$일 때, $3a - \\sqrt{(-2a)^2} + \\sqrt{16b^2}$을 간단히 하면? (단, $ab \\ne 0$) [4점]",
    "choices": [
      "$a - 4b$",
      "$a + 4b$",
      "$5a - 4b$",
      "$-a - 4b$",
      "$5a + 4b$"
    ],
    "answer": "①",
    "solution": "$ab \\ne 0$이고 $\\sqrt{a^2} = a$, $\\sqrt{(-b)^2} = -b$이므로 $a > 0$, $b < 0$이다.\n따라서 $-2a < 0$, $4b < 0$이므로 $\\sqrt{(-2a)^2} = 2a$, $\\sqrt{16b^2} = \\sqrt{(4b)^2} = -4b$이다.\n주어진 식을 간단히 하면 $3a - 2a + (-4b) = a - 4b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근 항등식에서 $a$, $b$의 부호를 먼저 추론하고 이를 식의 정리에 적용하는 문항이다.",
    "primaryMethod": "$\\sqrt{A^2} = |A|$를 이용해 $a>0$, $b<0$을 구한 뒤 각 근호를 푼다.",
    "decisiveStep": "$b<0$이므로 $\\sqrt{16b^2} = -4b$임을 판정하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_AB_NE_ZERO"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-002",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 두 무리수 대응점의 차",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스",
      "무리수좌표"
    ],
    "content": "그림과 같이 수직선에서 점 $\\mathrm{A}(-2)$를 기준으로 가로 $3$, 세로 $1$인 직각삼각형의 빗변 $\\mathrm{AD}$에 대하여 $\\overline{\\mathrm{AD}} = \\overline{\\mathrm{AQ}}$가 되도록 점 $\\mathrm{A}$의 오른쪽에 점 $\\mathrm{Q}$를 잡고, 점 $\\mathrm{B}(5)$를 기준으로 가로 $3$, 세로 $1$인 직각삼각형의 빗변 $\\mathrm{BC}$에 대하여 $\\overline{\\mathrm{BC}} = \\overline{\\mathrm{BP}}$가 되도록 점 $\\mathrm{B}$의 왼쪽에 점 $\\mathrm{P}$를 잡았다. 두 점 $\\mathrm{P, Q}$에 대응하는 수를 각각 $a, b$라 할 때, $b - a$의 값은? [4점]",
    "choices": [
      "$2\\sqrt{10} + 3$",
      "$3$",
      "$7 - 2\\sqrt{10}$",
      "$2\\sqrt{10} - 7$",
      "$-7$"
    ],
    "answer": "④",
    "solution": "가로 $3$, 세로 $1$인 직각삼각형의 빗변의 길이는 $\\sqrt{3^2 + 1^2} = \\sqrt{10}$이다.\n점 $\\mathrm{P}$는 점 $\\mathrm{B}(5)$의 왼쪽에 있으므로 $a = 5 - \\sqrt{10}$,\n점 $\\mathrm{Q}$는 점 $\\mathrm{A}(-2)$의 오른쪽에 있으므로 $b = -2 + \\sqrt{10}$이다.\n따라서 $b - a = (-2 + \\sqrt{10}) - (5 - \\sqrt{10}) = 2\\sqrt{10} - 7$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_경북장흥중_1학기_중간_중3_유사3_plans/q05-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "빗변 길이 $\\sqrt{10}$을 구해 두 기준점에서 좌우로 이동한 좌표를 찾고 차를 구하는 문항이다.",
    "primaryMethod": "피타고라스 정리로 빗변 길이를 구하고 각 기준점의 좌표에 더하거나 빼서 $a, b$를 구한다.",
    "decisiveStep": "$a = 5 - \\sqrt{10}$, $b = -2 + \\sqrt{10}$으로부터 $b - a = 2\\sqrt{10} - 7$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_PYTHAGORAS_M2"
    ],
    "conditionKeys": [
      "COND_UNIT_GRID"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/16_경북장흥중_1학기_중간_중3_유사3/q05-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-005",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근이 자연수가 될 두 자리 자연수 개수",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "두자리자연수"
    ],
    "content": "$\\sqrt{12a}$의 값이 자연수가 되게 하는 두 자리 자연수 $a$의 개수는? [5점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$12a = 2^2 \\times 3 \\times a$이므로 $\\sqrt{12a}$가 자연수가 되려면 $a = 3k^2$($k$는 자연수) 꼴이어야 한다.\n$a$가 두 자리 자연수이므로 $10 \\le 3k^2 \\le 99$, 즉 $4 \\le k^2 \\le 33$이다.\n이를 만족시키는 자연수 $k$는 $2, 3, 4, 5$($a = 12, 27, 48, 75$)의 $4$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소인수분해로 $a=3k^2$ 꼴을 구한 뒤 두 자리 자연수 범위에 속하는 $k$의 개수를 세는 문항이다.",
    "primaryMethod": "$12 = 2^2 \\times 3$으로 소인수분해하고 $a=3k^2$이 두 자리 수가 되는 $k$를 찾는다.",
    "decisiveStep": "$10 \\le 3k^2 \\le 99$를 만족하는 자연수 $k$가 $2, 3, 4, 5$의 $4$개임을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_TWO_DIGIT_NATURAL"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수의 대소 비교",
    "category": "제곱근과 실수",
    "tags": [
      "무리수대소비교",
      "부등호"
    ],
    "content": "다음 중 두 수의 대소 관계가 옳은 것은? [4점]",
    "choices": [
      "$\\sqrt{147} > \\sqrt{48} + 2\\sqrt{6}$",
      "$6 < \\sqrt{23} + 1$",
      "$\\sqrt{17} > 5$",
      "$2 - \\sqrt{5} > 0$",
      "$4 + \\sqrt{6} < \\sqrt{15} + \\sqrt{6}$"
    ],
    "answer": "①",
    "solution": "① $\\sqrt{147} - \\sqrt{48} = 7\\sqrt{3} - 4\\sqrt{3} = 3\\sqrt{3} = \\sqrt{27}$이고 $2\\sqrt{6} = \\sqrt{24}$이므로 $3\\sqrt{3} > 2\\sqrt{6}$, 즉 $\\sqrt{147} > \\sqrt{48} + 2\\sqrt{6}$이다.\n② $5 = \\sqrt{25} > \\sqrt{23}$이므로 $6 > \\sqrt{23} + 1$이다.\n③ $5 = \\sqrt{25} > \\sqrt{17}$이다.\n④ $2 = \\sqrt{4} < \\sqrt{5}$이므로 $2 - \\sqrt{5} < 0$이다.\n⑤ $4 = \\sqrt{16} > \\sqrt{15}$이므로 $4 + \\sqrt{6} > \\sqrt{15} + \\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동류항 정리가 가능한 무리수 항을 이항해 두 무리수의 크기를 비교하는 문항이다.",
    "primaryMethod": "각 부등식에서 같은 항을 빼거나 동류항을 정리한 뒤 근호 안의 수를 비교한다.",
    "decisiveStep": "$7\\sqrt{3} - 4\\sqrt{3} = \\sqrt{27} > \\sqrt{24} = 2\\sqrt{6}$임을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-004",
    "problemTypeKey": null,
    "templateKey": null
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "분수 형태 제곱근의 곱셈과 나눗셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈나눗셈",
      "유리화"
    ],
    "content": "$\\sqrt{\\dfrac{55}{6}} \\times \\sqrt{\\dfrac{18}{22}} \\div \\sqrt{3}$을 계산하면? [3점]",
    "choices": [
      "$\\sqrt{10}$",
      "$\\sqrt{5}$",
      "$2$",
      "$\\sqrt{3}$",
      "$\\dfrac{\\sqrt{10}}{2}$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{\\dfrac{55}{6}} \\times \\sqrt{\\dfrac{18}{22}} \\div \\sqrt{3} = \\sqrt{\\dfrac{55}{6} \\times \\dfrac{18}{22} \\times \\dfrac{1}{3}} = \\sqrt{\\dfrac{5}{2}} = \\dfrac{\\sqrt{5}}{\\sqrt{2}} = \\dfrac{\\sqrt{10}}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 근호 안에서 약분한 뒤 분모를 유리화하여 값을 구하는 기본 문항이다.",
    "primaryMethod": "근호 안의 분수들을 약분하고 분모를 유리화한다.",
    "decisiveStep": "$\\sqrt{\\dfrac{5}{2}}$를 유리화하여 $\\dfrac{\\sqrt{10}}{2}$를 얻는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-008",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근표를 이용한 제곱근의 어림값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "아래 주어진 표는 제곱근표의 일부분이다. 이를 이용하여 제곱근을 소수로 나타낼 때, 옳지 않은 것은? [4점]$$\\begin{array}{|c|c|c|c|c|}\\hline\\text{수} & 0 & 1 & 2 & 3 \\\\\\hline 2.0 & 1.414 & 1.418 & 1.421 & 1.425 \\\\ 2.1 & 1.449 & 1.453 & 1.456 & 1.459 \\\\ \\vdots & \\vdots & \\vdots & \\vdots & \\vdots \\\\ 3.0 & 1.732 & 1.735 & 1.738 & 1.741 \\\\\\hline\\end{array}$$",
    "choices": [
      "$\\sqrt{0.301} \\fallingdotseq 0.1735$",
      "$\\sqrt{202} \\fallingdotseq 14.21$",
      "$\\sqrt{213} \\fallingdotseq 14.59$",
      "$\\sqrt{0.0211} \\fallingdotseq 0.1453$",
      "$\\sqrt{30300} \\fallingdotseq 174.1$"
    ],
    "answer": "①",
    "solution": "① $\\sqrt{0.301} = \\sqrt{\\dfrac{30.1}{100}}$이므로 표의 $3.01$ 값을 이용해 구할 수 없다. ($\\sqrt{0.0301} = \\dfrac{\\sqrt{3.01}}{10} \\fallingdotseq 0.1735$)\n② $\\sqrt{202} = 10\\sqrt{2.02} \\fallingdotseq 14.21$\n③ $\\sqrt{213} = 10\\sqrt{2.13} \\fallingdotseq 14.59$\n④ $\\sqrt{0.0211} = \\dfrac{\\sqrt{2.11}}{10} \\fallingdotseq 0.1453$\n⑤ $\\sqrt{30300} = 100\\sqrt{3.03} \\fallingdotseq 174.1$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표에서 $10^2$ 배수 단위로 소수점을 옮겨야 함을 판별하는 문항이다.",
    "primaryMethod": "근호 안의 수를 $100$의 거듭제곱과 표에 있는 수의 곱·나눗셈으로 변형한다.",
    "decisiveStep": "$0.301$은 $100$으로 나눈 $3.01$이 아니라 $30.1$이므로 표의 $3.01$ 값을 쓸 수 없음을 확인하는 단계.",
    "crossConceptKeys": [],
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 덧셈과 뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근덧셈뺄셈",
      "동류항"
    ],
    "content": "$\\sqrt{44} + 2\\sqrt{11} - \\sqrt{99} + \\sqrt{176}$을 계산하면? [3점]",
    "choices": [
      "$6\\sqrt{11}$",
      "$5\\sqrt{11}$",
      "$4\\sqrt{11}$",
      "$3\\sqrt{11}$",
      "$2\\sqrt{11}$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{44} = 2\\sqrt{11}$, $\\sqrt{99} = 3\\sqrt{11}$, $\\sqrt{176} = 4\\sqrt{11}$이므로\n$2\\sqrt{11} + 2\\sqrt{11} - 3\\sqrt{11} + 4\\sqrt{11} = 5\\sqrt{11}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 항을 $k\\sqrt{11}$ 꼴로 고쳐 동류항 계산을 수행하는 기본 문항이다.",
    "primaryMethod": "근호 안의 제곱인수를 밖으로 꺼낸 뒤 $\\sqrt{11}$의 계수를 계산한다.",
    "decisiveStep": "$2+2-3+4 = 5$를 계산해 $5\\sqrt{11}$을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-009",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "유리화 후 이차식의 값",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "식의값"
    ],
    "content": "$x = \\dfrac{3}{\\sqrt{7} - 2}$일 때, $x^2 - 4x - 2$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$3$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x = \\dfrac{3(\\sqrt{7} + 2)}{(\\sqrt{7} - 2)(\\sqrt{7} + 2)} = \\dfrac{3(\\sqrt{7} + 2)}{3} = \\sqrt{7} + 2$이다.\n$x - 2 = \\sqrt{7}$의 양변을 제곱하면 $x^2 - 4x + 4 = 7$, 즉 $x^2 - 4x = 3$이다.\n따라서 $x^2 - 4x - 2 = 3 - 2 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리화 후 유리수 $2$를 이항하여 양변을 제곱해 이차식의 값을 구하는 문항이다.",
    "primaryMethod": "분모를 유리화한 뒤 $x-2 = \\sqrt{7}$을 제곱한다.",
    "decisiveStep": "$(x-2)^2 = 7$에서 $x^2-4x = 3$을 얻는 단계.",
    "crossConceptKeys": [],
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근을 문자로 나타내기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "소인수분해",
      "제곱근문자표현"
    ],
    "content": "$\\sqrt{2} = a$, $\\sqrt{7} = b$라 할 때, $\\sqrt{56}$을 $a, b$를 사용하여 나타내면? [3점]",
    "choices": [
      "$ab$",
      "$2ab$",
      "$4ab$",
      "$a^2 b$",
      "$a b^2$"
    ],
    "answer": "②",
    "solution": "$56 = 2^2 \\times 2 \\times 7$이므로 $\\sqrt{56} = \\sqrt{2^2 \\times 14} = 2\\sqrt{2}\\sqrt{7} = 2ab$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱인수 $2^2$을 근호 밖으로 꺼낸 뒤 $\\sqrt{2}$와 $\\sqrt{7}$에 문자를 대입하는 기본 문항이다.",
    "primaryMethod": "$56 = 4 \\times 2 \\times 7$로 분해하여 $2\\sqrt{2}\\sqrt{7}$에 $a, b$를 대입한다.",
    "decisiveStep": "$\\sqrt{56} = 2\\sqrt{2}\\sqrt{7} = 2ab$를 얻는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-007",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "직육면체의 겉넓이와 제곱근의 사칙연산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "직육면체겉넓이",
      "분배법칙"
    ],
    "content": "가로의 길이가 $(\\sqrt{2} + \\sqrt{7})\\,\\text{cm}$, 세로의 길이가 $\\sqrt{2}\\,\\text{cm}$, 높이가 $\\sqrt{7}\\,\\text{cm}$인 직육면체의 겉넓이는? (단위: $\\text{cm}^2$) [4점]",
    "choices": [
      "$9 + 3\\sqrt{14}$",
      "$18 + 3\\sqrt{14}$",
      "$14 + 6\\sqrt{14}$",
      "$18 + 6\\sqrt{14}$",
      "$18 + 8\\sqrt{14}$"
    ],
    "answer": "④",
    "solution": "직육면체의 겉넓이는\n$2\\{(\\sqrt{2} + \\sqrt{7})\\sqrt{2} + \\sqrt{2}\\cdot\\sqrt{7} + \\sqrt{7}(\\sqrt{2} + \\sqrt{7})\\}$\n$= 2\\{(2 + \\sqrt{14}) + \\sqrt{14} + (\\sqrt{14} + 7)\\}$\n$= 2(9 + 3\\sqrt{14}) = 18 + 6\\sqrt{14}\\,(\\text{cm}^2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 세 면의 넓이를 무리수 분배법칙으로 계산해 $2$배 하는 문항이다.",
    "primaryMethod": "겉넓이 공식 $2(ab + bc + ca)$에 세 모서리 길이를 대입하여 전개·정리한다.",
    "decisiveStep": "$ab+bc+ca = 9 + 3\\sqrt{14}$를 구해 $2$배 하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-014",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "삼차다항식의 인수분해와 인수 판별",
    "category": "다항식의 인수분해",
    "tags": [
      "공통인수",
      "인수판별"
    ],
    "content": "다음 중 다항식 $a^3 - a^2 - 12a$의 인수가 아닌 것은? [4점]",
    "choices": [
      "$a$",
      "$a + 4$",
      "$a - 4$",
      "$a(a + 3)$",
      "$a^2 - a - 12$"
    ],
    "answer": "②",
    "solution": "$a^3 - a^2 - 12a = a(a^2 - a - 12) = a(a - 4)(a + 3)$이다.\n따라서 $a$, $a - 4$, $a(a + 3)$, $a^2 - a - 12$는 모두 인수이지만 $a + 4$는 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $a$로 묶은 뒤 이차식을 인수분해하여 인수가 아닌 것을 찾는 문항이다.",
    "primaryMethod": "공통인수 $a$로 묶어 $a(a-4)(a+3)$으로 완전 인수분해한다.",
    "decisiveStep": "인수분해 결과에 $a+4$가 포함되지 않음을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-021",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차 공식을 이용한 식의 값",
    "category": "다항식의 인수분해",
    "tags": [
      "합차공식",
      "식의값"
    ],
    "content": "$x = 4 + \\sqrt{5}$, $y = 4 - \\sqrt{5}$일 때, $x^2 - y^2$의 값은? [4점]",
    "choices": [
      "$16\\sqrt{5}$",
      "$21$",
      "$8\\sqrt{5}$",
      "$11$",
      "$4\\sqrt{5}$"
    ],
    "answer": "①",
    "solution": "$x + y = (4 + \\sqrt{5}) + (4 - \\sqrt{5}) = 8$, $x - y = (4 + \\sqrt{5}) - (4 - \\sqrt{5}) = 2\\sqrt{5}$이다.\n따라서 $x^2 - y^2 = (x + y)(x - y) = 8 \\times 2\\sqrt{5} = 16\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수의 합과 차를 구해 합차 공식에 대입하는 문항이다.",
    "primaryMethod": "$x^2 - y^2 = (x+y)(x-y)$로 인수분해한 뒤 $x+y$, $x-y$를 대입한다.",
    "decisiveStep": "$x+y=8$, $x-y=2\\sqrt{5}$의 곱으로 $16\\sqrt{5}$를 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_CONJUGATE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-027",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식의 인수분해 계수 합",
    "category": "다항식의 인수분해",
    "tags": [
      "인수분해",
      "계수합"
    ],
    "content": "$3x^2 - 10x - 8 = (x + a)(bx + c)$이 $x$에 대한 항등식일 때, $a + b + c$의 값은? (단, $a, b, c$는 정수) [3점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$3x^2 - 10x - 8 = (x - 4)(3x + 2)$이므로 $a = -4$, $b = 3$, $c = 2$이다.\n따라서 $a + b + c = -4 + 3 + 2 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $3$인 이차식을 인수분해해 세 정수의 합을 구하는 기본 문항이다.",
    "primaryMethod": "대각선 인수분해로 $(x-4)(3x+2)$를 구해 계수를 비교한다.",
    "decisiveStep": "$a=-4, b=3, c=2$를 구해 합 $1$을 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_ABC"
    ],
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차 공식을 이용한 큰 수의 소인수분해",
    "category": "다항식의 인수분해",
    "tags": [
      "합차공식활용",
      "소인수분해"
    ],
    "content": "인수분해 공식을 이용하여 $3^8 - 1$을 소인수분해할 때, 가장 큰 소인수는? [5점]",
    "choices": [
      "$5$",
      "$17$",
      "$41$",
      "$73$",
      "$82$"
    ],
    "answer": "③",
    "solution": "$3^8 - 1 = (3^4 - 1)(3^4 + 1) = (3^2 - 1)(3^2 + 1)(81 + 1)$\n$= 8 \\times 10 \\times 82 = 2^3 \\times (2 \\times 5) \\times (2 \\times 41) = 2^5 \\times 5 \\times 41$이다.\n따라서 $3^8 - 1$의 가장 큰 소인수는 $41$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식을 거듭 적용해 $3^8 - 1$을 소인수분해하고 가장 큰 소인수를 찾는 심화 문항이다.",
    "primaryMethod": "$a^2-b^2=(a-b)(a+b)$를 연속 적용해 작은 수의 곱으로 쪼갠 뒤 소인수분해한다.",
    "decisiveStep": "$3^4 + 1 = 82 = 2 \\times 41$을 소인수분해해 최대 소인수 $41$을 찾는 단계.",
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_M1"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-026",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 계수 일차식으로 인수분해되는 상수항 개수",
    "category": "다항식의 인수분해",
    "tags": [
      "인수분해조건",
      "자연수쌍"
    ],
    "content": "자연수 $k$ ($1 \\le k \\le 46$)에 대하여 다항식 $x^2 - 14x + k$가 일차항의 계수와 상수항이 모두 정수인 두 일차식의 곱으로 인수분해되는 $k$의 개수는? [5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$x^2 - 14x + k = (x - a)(x - b)$라 하면 두 정수 $a, b$에 대하여 $a + b = 14$, $ab = k$이다.\n$k = ab \\ge 1$이고 $a + b = 14 > 0$이므로 $a, b$는 모두 자연수이다.\n$a \\le b$로 두고 순서쌍 $(a, b)$와 $k = ab$를 구하면\n$(1, 13) \\to 13$, $(2, 12) \\to 24$, $(3, 11) \\to 33$, $(4, 10) \\to 40$, $(5, 9) \\to 45$, $(6, 8) \\to 48$, $(7, 7) \\to 49$이다.\n이 중 $1 \\le k \\le 46$을 만족시키는 $k$는 $13, 24, 33, 40, 45$의 $5$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a+b=14$인 자연수 쌍에서 곱 $k=ab$가 $46$ 이하인 경우를 빠짐없이 세는 심화 문항이다.",
    "primaryMethod": "$a+b=14$를 만족하는 자연수 쌍 $(a, b)$를 나열해 $ab \\le 46$인 $k$를 센다.",
    "decisiveStep": "$(5,9)$의 $45$까지 포함되고 $(6,8)$의 $48$부터 제외되어 $5$개임을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_FACTORS",
      "COND_1_LE_K_LE_46"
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식이 될 조건",
    "category": "이차방정식",
    "tags": [
      "이차방정식의정의",
      "계수조건"
    ],
    "content": "등식 $(2x - 3)(2x + 5) = (a + 3)^2 x^2 + 1$이 $x$에 대한 이차방정식이 되도록 하는 상수 $a$의 값의 조건은? [4점]",
    "choices": [
      "$a \\ne -3$",
      "$a \\ne -1$",
      "$a \\ne 1$이고 $a \\ne -5$",
      "$a \\ne -1$ 또는 $a \\ne -5$",
      "$a \\ne -1$이고 $a \\ne -5$"
    ],
    "answer": "⑤",
    "solution": "좌변을 전개하여 한쪽으로 이항하면\n$4x^2 + 4x - 15 - (a + 3)^2 x^2 - 1 = 0$\n$\\{4 - (a + 3)^2\\}x^2 + 4x - 16 = 0$이다.\n이 식이 $x$에 대한 이차방정식이 되려면 $x^2$의 계수가 $0$이 아니어야 하므로 $(a + 3)^2 \\ne 4$이어야 한다.\n따라서 $a + 3 \\ne \\pm 2$, 즉 $a \\ne -1$이고 $a \\ne -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $0$이 되지 않는 두 제외 조건을 '이고'로 연결해 정확히 고르는 문항이다.",
    "primaryMethod": "모든 항을 한변으로 이항해 $x^2$의 계수가 $0$이 아니라는 부등식을 푼다.",
    "decisiveStep": "$(a+3)^2 \\ne 4$에서 $a \\ne -1$이고 $a \\ne -5$임을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NONZERO_LEAD_COEFF"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-029",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근 조건을 만족하는 상수의 합",
    "category": "이차방정식",
    "tags": [
      "중근",
      "완전제곱식"
    ],
    "content": "이차방정식 $x^2 + (k - 1)x + 25 = 0$이 중근을 가질 때, 모든 상수 $k$의 값의 합은? [4점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$x^2 + (k - 1)x + 25 = 0$이 중근을 가지려면 좌변이 $(x \\pm 5)^2$ 꼴의 완전제곱식이어야 한다.\n따라서 $k - 1 = \\pm 10$이므로 $k = 11$ 또는 $k = -9$이다.\n모든 상수 $k$의 값의 합은 $11 + (-9) = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식의 일차항 계수에 양·음 두 부호가 가능함을 이용해 $k$의 합을 구하는 기본 문항이다.",
    "primaryMethod": "$k - 1 = \\pm 2 \\times 5$에서 두 $k$의 값을 구해 더한다.",
    "decisiveStep": "$k = 11$과 $k = -9$의 합이 $2$임을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-034",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "서술형1",
    "displayNo": "서술형1",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "큰 수의 제곱근 정수·소수 부분과 유리화",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "소수부분",
      "유리화",
      "서술형"
    ],
    "content": "【서술형 1】 다음 물음에 답하시오. [5점]<br>(1) $\\sqrt{2016^2 + 5}$의 소수 부분을 $a$라 할 때, $a$를 나타내시오. [$1$점]<br>(2) $\\sqrt{2016^2 - 6 \\times 2016 + 8}$의 정수 부분을 $b$라 할 때, $b$의 값을 구하시오. [$2$점]<br>(3) $\\dfrac{5 - ab}{a}$의 정수 부분을 구하시오. [$2$점]",
    "choices": [],
    "answer": "(1) $\\sqrt{2016^2 + 5} - 2016$  (2) $2012$  (3) $2020$",
    "solution": "(1) $2016^2 < 2016^2 + 5 < 2017^2$이므로 $2016 < \\sqrt{2016^2 + 5} < 2017$이다.\n따라서 소수 부분 $a = \\sqrt{2016^2 + 5} - 2016$이다.\n(2) $2016^2 - 8 \\times 2016 + 16 < 2016^2 - 6 \\times 2016 + 8 < 2016^2 - 6 \\times 2016 + 9$, 즉 $(2016 - 4)^2 < 2016^2 - 6 \\times 2016 + 8 < (2016 - 3)^2$이므로\n$2012 < \\sqrt{2016^2 - 6 \\times 2016 + 8} < 2013$이다. 따라서 정수 부분 $b = 2012$이다.\n(3) $\\dfrac{5}{a} = \\dfrac{5}{\\sqrt{2016^2 + 5} - 2016} = \\dfrac{5(\\sqrt{2016^2 + 5} + 2016)}{(2016^2 + 5) - 2016^2} = \\sqrt{2016^2 + 5} + 2016$이다.\n따라서 $\\dfrac{5 - ab}{a} = \\dfrac{5}{a} - b = \\sqrt{2016^2 + 5} + 2016 - 2012 = \\sqrt{2016^2 + 5} + 4$이다.\n$2016 < \\sqrt{2016^2 + 5} < 2017$이므로 $2020 < \\sqrt{2016^2 + 5} + 4 < 2021$이고, 구하는 정수 부분은 $2020$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자의 제곱식 부등식으로 큰 수의 정수·소수 부분을 구하고 분모를 유리화해 식의 정수 부분을 찾는 심화 서술형 문항이다.",
    "primaryMethod": "연속한 두 제곱수 사이의 부등식으로 정수·소수 부분을 구한 뒤 $\\frac{5}{a}$를 유리화한다.",
    "decisiveStep": "$\\dfrac{5}{a} = \\sqrt{2016^2 + 5} + 2016$임을 이용해 $\\dfrac{5}{a} - b$의 범위를 구하는 단계.",
    "crossConceptKeys": [
      "CC_RATIONALIZE_DENOM"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-006",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "서술형2",
    "displayNo": "서술형2",
    "sourceOrdinal": 22,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "유리화와 제곱근의 덧셈·뺄셈",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "제곱근덧셈뺄셈",
      "서술형"
    ],
    "content": "【서술형 2】 $\\sqrt{63} - \\dfrac{14}{\\sqrt{7}} + \\sqrt{112}$를 계산하시오. [5점]",
    "choices": [],
    "answer": "$5\\sqrt{7}$",
    "solution": "$\\sqrt{63} = 3\\sqrt{7}$, $\\dfrac{14}{\\sqrt{7}} = \\dfrac{14\\sqrt{7}}{7} = 2\\sqrt{7}$, $\\sqrt{112} = 4\\sqrt{7}$이므로\n$\\sqrt{63} - \\dfrac{14}{\\sqrt{7}} + \\sqrt{112} = 3\\sqrt{7} - 2\\sqrt{7} + 4\\sqrt{7} = 5\\sqrt{7}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱인수 꺼내기와 분모 유리화를 거쳐 $\\sqrt{7}$의 동류항을 정리하는 기본 서술형 문항이다.",
    "primaryMethod": "각 항을 $k\\sqrt{7}$ 꼴로 변형해 덧셈·뺄셈을 계산한다.",
    "decisiveStep": "$3\\sqrt{7} - 2\\sqrt{7} + 4\\sqrt{7} = 5\\sqrt{7}$을 정리하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-011",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "서술형3",
    "displayNo": "서술형3",
    "sourceOrdinal": 23,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "항이 4개인 다항식의 인수분해와 공통인수",
    "category": "다항식의 인수분해",
    "tags": [
      "공통인수",
      "항이4개인식",
      "서술형"
    ],
    "content": "【서술형 3】 두 다항식 $x^2 y - x y^2 - 9x + 9y$와 $(x - y)(y + z) + (x + z)(x - y)$에 대하여 다음 물음에 답하시오. [5점]<br>(1) 두 다항식을 각각 인수분해하시오. [$4$점]<br>(2) 두 다항식에 공통으로 들어 있는 일차인수 중 $x$의 계수가 $1$인 것을 구하시오. [$1$점]",
    "choices": [],
    "answer": "(1) $(x - y)(xy - 9)$, $(x - y)(x + y + 2z)$  (2) $x - y$",
    "solution": "(1) $x^2 y - x y^2 - 9x + 9y = xy(x - y) - 9(x - y) = (x - y)(xy - 9)$\n$(x - y)(y + z) + (x + z)(x - y) = (x - y)(y + z + x + z) = (x - y)(x + y + 2z)$\n(2) 두 다항식의 공통인 일차인수는 $x - y$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 항씩 묶어 공통인수 $(x-y)$를 끌어낸 뒤 공통인 일차인수를 구하는 서술형 문항이다.",
    "primaryMethod": "첫째 식은 두 항씩 묶고 둘째 식은 $(x-y)$로 묶어 인수분해한다.",
    "decisiveStep": "두 식 모두 $(x-y)$를 인수로 가짐을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-021",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "서술형4",
    "displayNo": "서술형4",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해의 도형(산책로 넓이) 활용",
    "category": "다항식의 인수분해",
    "tags": [
      "산책로넓이",
      "합차공식활용",
      "서술형"
    ],
    "content": "【서술형 4】 다음 그림과 같이 한 변의 길이가 $r\\,\\text{m}$인 정사각형 모양의 화단 주변에 폭이 $2a\\,\\text{m}$인 산책로가 있다. 이 산책로의 한가운데를 지나는 점선의 길이를 $l\\,\\text{m}$라 할 때, 다음 물음에 답하시오. [5점]<br>(1) $l$을 $a, r$을 사용하여 나타내시오. [$3$점]<br>(2) 이 산책로의 넓이를 $a, l$을 사용하여 나타내시오. [$2$점]",
    "choices": [],
    "answer": "(1) $l = 4r + 8a$ (또는 $4(r + 2a)$)  (2) $2al$",
    "solution": "(1) 점선이 이루는 정사각형의 한 변의 길이는 $r + a + a = r + 2a\\,(\\text{m})$이므로\n$l = 4(r + 2a) = 4r + 8a$이다.\n(2) 산책로의 넓이는 바깥 정사각형 넓이에서 화단 넓이를 뺀 것과 같으므로\n$(r + 4a)^2 - r^2 = (r + 4a + r)(r + 4a - r) = 4a(2r + 4a) = 2a(4r + 8a) = 2al$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "16_경북장흥중_1학기_중간_중3_유사3_plans/q24-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점선 정사각형의 둘레 $l$을 구하고 합차 공식으로 산책로의 넓이를 $2al$로 정리하는 서술형 문항이다.",
    "primaryMethod": "점선 정사각형의 한 변 $r+2a$로 $l$을 구하고 $(r+4a)^2 - r^2$을 합차 공식으로 인수분해한다.",
    "decisiveStep": "$4a(2r+4a) = 2a(4r+8a) = 2al$로 치환하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SQUARE_WALKWAY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/16_경북장흥중_1학기_중간_중3_유사3/q24-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-024",
    "problemTypeKey": null,
    "templateKey": null
  }
];
