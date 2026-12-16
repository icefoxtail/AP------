window.examTitle = "19_서울봉원중_1학기_중간_중3_유사3";
window.examDisplayTitle = "2019 서울봉원중 1학기 중간고사 중3 수학 유사3";
window.examMeta = {
  "stem": "19_서울봉원중_1학기_중간_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1mid/19_서울봉원중_1학기_중간_중3_수학.js",
  "examFolder": "1mid",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 24,
  "totalScore": 100,
  "ans_seq": [
    2,
    5,
    1,
    4,
    3,
    1,
    4,
    2,
    5,
    3,
    5,
    2,
    4,
    1,
    3,
    4,
    1,
    5,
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
    "conceptClusterKey": "모눈종이 위 정사각형의 대각선 길이",
    "category": "제곱근과 실수",
    "tags": [
      "피타고라스",
      "정사각형대각선"
    ],
    "content": "아래 그림과 같이 정사각형 $ABCD$의 한 변 $AB$가 가로의 길이가 $1$, 세로의 길이가 $3$인 직각삼각형의 빗변일 때, 대각선 $AC$의 길이는? [4점]",
    "choices": [
      "$\\sqrt{10}$",
      "$2\\sqrt{5}$",
      "$5\\sqrt{2}$",
      "$10$",
      "$4\\sqrt{10}$"
    ],
    "answer": "②",
    "solution": "선분 $AB$는 가로 $1$, 세로 $3$인 직각삼각형의 빗변이므로 한 변의 길이는 $\\overline{AB} = \\sqrt{1^2 + 3^2} = \\sqrt{10}$이다.\n정사각형 $ABCD$의 대각선 $AC$의 길이는 한 변의 길이의 $\\sqrt{2}$배이므로\n$\\overline{AC} = \\sqrt{10} \\times \\sqrt{2} = \\sqrt{20} = 2\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_서울봉원중_1학기_중간_중3_유사3_plans/q01-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모눈종이 위 기울어진 정사각형의 한 변을 구한 뒤 대각선의 길이까지 구하는 문항이다.",
    "primaryMethod": "피타고라스 정리로 한 변 $\\sqrt{10}$을 구하고 $\\sqrt{2}$배 하여 대각선 길이를 계산한다.",
    "decisiveStep": "$\\sqrt{10} \\times \\sqrt{2} = 2\\sqrt{5}$를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/19_서울봉원중_1학기_중간_중3_유사3/q01-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-002",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "다섯 실수의 크기 순 나열",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소관계",
      "정렬"
    ],
    "content": "다음 수를 큰 것부터 차례로 나열할 때, 두 번째에 오는 수는? [4점]<div class='box'>$\\sqrt{0.8}$, $\\quad \\sqrt{\\left(-\\frac{4}{5}\\right)^2}$, $\\quad -\\sqrt{5}$, $\\quad (-\\sqrt{3})^2$, $\\quad -2.1$</div>",
    "choices": [
      "$\\sqrt{\\left(-\\frac{4}{5}\\right)^2}$",
      "$(-\\sqrt{3})^2$",
      "$-\\sqrt{5}$",
      "$-2.1$",
      "$\\sqrt{0.8}$"
    ],
    "answer": "⑤",
    "solution": "각 수를 정리하면 $(-\\sqrt{3})^2 = 3$, $\\sqrt{\\left(-\\frac{4}{5}\\right)^2} = \\frac{4}{5} = 0.8 = \\sqrt{0.64}$이다.\n양수는 $(-\\sqrt{3})^2 = 3 > \\sqrt{0.8} > \\sqrt{0.64} = 0.8$이고,\n음수는 $-2.1 = -\\sqrt{4.41} > -\\sqrt{5}$이다.\n따라서 큰 것부터 나열하면 $(-\\sqrt{3})^2$, $\\sqrt{0.8}$, $\\sqrt{\\left(-\\frac{4}{5}\\right)^2}$, $-2.1$, $-\\sqrt{5}$이므로 두 번째에 오는 수는 $\\sqrt{0.8}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수와 양수, 소수와 분수가 섞인 다섯 실수의 크기를 비교해 두 번째로 큰 수를 찾는 문항이다.",
    "primaryMethod": "부호로 양수·음수를 먼저 가른 뒤 근호 안의 수로 크기를 비교한다.",
    "decisiveStep": "$\\sqrt{0.8}$과 $0.8 = \\sqrt{0.64}$의 대소를 비교하는 단계.",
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
    "conceptClusterKey": "유리수와 무리수 개수 판별",
    "category": "제곱근과 실수",
    "tags": [
      "무리수판별",
      "실수의분류"
    ],
    "content": "다음 &lt;보기&gt;에서 무리수의 개수는? [4점]<div class='box'>ㄱ. $\\sqrt{169}$ &nbsp;&nbsp; ㄴ. $\\sqrt{11} + 3$ &nbsp;&nbsp; ㄷ. $-\\sqrt{0.9}$ &nbsp;&nbsp; ㄹ. $1.\\dot{2}\\dot{7}$<br>ㅁ. $\\sqrt{\\frac{16}{49}}$ &nbsp;&nbsp; ㅂ. $2\\pi - 3$ &nbsp;&nbsp; ㅅ. $\\sqrt{0.01}$ &nbsp;&nbsp; ㅇ. $\\frac{\\sqrt{32}}{\\sqrt{2}}$</div>",
    "choices": [
      "$3$개",
      "$4$개",
      "$5$개",
      "$6$개",
      "$7$개"
    ],
    "answer": "①",
    "solution": "ㄱ. $\\sqrt{169} = 13$ (유리수)\nㄴ. $\\sqrt{11} + 3$ (무리수)\nㄷ. $-\\sqrt{0.9}$ (무리수)\nㄹ. $1.\\dot{2}\\dot{7}$ (순환소수이므로 유리수)\nㅁ. $\\sqrt{\\frac{16}{49}} = \\frac{4}{7}$ (유리수)\nㅂ. $2\\pi - 3$ (무리수)\nㅅ. $\\sqrt{0.01} = 0.1$ (유리수)\nㅇ. $\\frac{\\sqrt{32}}{\\sqrt{2}} = \\sqrt{16} = 4$ (유리수)\n따라서 무리수는 ㄴ, ㄷ, ㅂ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8개의 수 중 근호가 없어지는 수와 순환소수를 가려내어 무리수의 개수를 세는 문항이다.",
    "primaryMethod": "각 수를 간단히 하여 분수 꼴로 나타낼 수 있는지 확인한다.",
    "decisiveStep": "$-\\sqrt{0.9}$는 무리수이고 $\\frac{\\sqrt{32}}{\\sqrt{2}} = 4$는 유리수임을 구분하는 단계.",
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "근호 밖으로 꺼내기 미정계수",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의성질",
      "계수구하기"
    ],
    "content": "등식 $\\frac{2}{3}\\sqrt{45} = a\\sqrt{5}$에서 상수 $a$의 값은? [4점]",
    "choices": [
      "$6$",
      "$5$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$\\frac{2}{3}\\sqrt{45} = \\frac{2}{3} \\times 3\\sqrt{5} = 2\\sqrt{5}$이므로 $a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{45} = 3\\sqrt{5}$로 변형한 뒤 분수 계수를 약분하여 $a$를 구하는 기본 문항이다.",
    "primaryMethod": "$45 = 3^2 \\times 5$임을 이용해 근호를 간단히 한다.",
    "decisiveStep": "$\\frac{2}{3} \\times 3 = 2$로 계수를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "conceptClusterKey": "제곱근의 곱셈과 나눗셈 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의곱셈과나눗셈",
      "사칙연산"
    ],
    "content": "$\\sqrt{42} \\times (-2\\sqrt{7}) \\div \\sqrt{6}$을 계산한 값은? [4점]",
    "choices": [
      "$-28$",
      "$-21$",
      "$-14$",
      "$-7$",
      "$14$"
    ],
    "answer": "③",
    "solution": "$\\sqrt{42} \\times (-2\\sqrt{7}) \\div \\sqrt{6} = -2\\sqrt{\\frac{42 \\times 7}{6}} = -2\\sqrt{7 \\times 7} = -2 \\times 7 = -14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 부호가 포함된 제곱근의 곱셈과 나눗셈을 한 번에 약분해 계산하는 기본 문항이다.",
    "primaryMethod": "근호 밖의 계수와 근호 안의 수를 분리해 계산한다.",
    "decisiveStep": "$\\frac{42 \\times 7}{6} = 49$에서 $\\sqrt{49} = 7$을 구하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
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
    "conceptClusterKey": "제곱근의 덧셈·뺄셈과 분모의 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근의덧셈과뺄셈",
      "유리화"
    ],
    "content": "$\\sqrt{6} + \\sqrt{54} - \\frac{30}{\\sqrt{6}}$을 간단히 한 것은? [4점]",
    "choices": [
      "$-\\sqrt{6}$",
      "$0$",
      "$\\sqrt{6}$",
      "$2\\sqrt{6}$",
      "$3\\sqrt{6}$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{54} = 3\\sqrt{6}$이고 $\\frac{30}{\\sqrt{6}} = \\frac{30\\sqrt{6}}{6} = 5\\sqrt{6}$이다.\n따라서 $\\sqrt{6} + 3\\sqrt{6} - 5\\sqrt{6} = -\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱인수 꺼내기와 분모의 유리화를 거쳐 동류근호를 정리하는 문항이다.",
    "primaryMethod": "모든 항을 $k\\sqrt{6}$ 꼴로 고쳐 계수를 더하고 뺀다.",
    "decisiveStep": "$1 + 3 - 5 = -1$로 계수를 정리하는 단계.",
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "음수 조건에서 근호 식 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "부호판별"
    ],
    "content": "$a < 0$일 때, $3\\sqrt{(-3a)^2} + 2a - \\sqrt{(4a)^2}$을 간단히 하면? [4점]",
    "choices": [
      "$-15a$",
      "$-11a$",
      "$-5a$",
      "$-3a$",
      "$3a$"
    ],
    "answer": "④",
    "solution": "$a < 0$이므로 $-3a > 0$, $4a < 0$이다.\n따라서 $\\sqrt{(-3a)^2} = -3a$, $\\sqrt{(4a)^2} = -4a$이다.\n주어진 식은 $3(-3a) + 2a - (-4a) = -9a + 2a + 4a = -3a$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a < 0$ 조건에서 $-3a$와 $4a$의 부호를 구분해 절댓값 기호를 벗기는 문항이다.",
    "primaryMethod": "$\\sqrt{A^2} = |A|$를 적용해 $a < 0$일 때의 부호를 반영한다.",
    "decisiveStep": "$-\\sqrt{(4a)^2} = -(-4a) = +4a$로 부호를 정리하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_SIGN_DETERMINATION"
    ],
    "conditionKeys": [
      "COND_NEGATIVE"
    ],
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
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "0과 1 사이 수의 제곱근 대소와 성질",
    "category": "제곱근과 실수",
    "tags": [
      "문자의대소",
      "오류판별"
    ],
    "content": "$0 < a < 1$일 때, 다음 다섯 식 중 옳지 않은 것은? [4점]",
    "choices": [
      "$\\sqrt{a} > a^2$",
      "$\\sqrt{(1 - a)^2} = a - 1$",
      "$\\frac{1}{a} > \\sqrt{a}$",
      "$a > a^2$",
      "$\\sqrt{\\frac{1}{a}} > 1$"
    ],
    "answer": "②",
    "solution": "$0 < a < 1$이면 $1 - a > 0$이므로 $\\sqrt{(1 - a)^2} = 1 - a$이다.\n따라서 $\\sqrt{(1 - a)^2} = a - 1$은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$0 < a < 1$ 범위에서 대소 관계와 $\\sqrt{(1-a)^2}$의 부호를 판별하는 문항이다.",
    "primaryMethod": "각 식의 부호와 역수·거듭제곱의 크기 관계를 확인한다.",
    "decisiveStep": "$1 - a > 0$이므로 $\\sqrt{(1 - a)^2} = 1 - a$임을 파악하는 단계.",
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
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
    "conceptClusterKey": "제곱근표의 성질과 소수점 이동",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "소수점이동"
    ],
    "content": "제곱근표에서 $\\sqrt{5.42}\\approx 2.328$이다. 다음 중 이 표의 값을 이용하여 $\\sqrt{a}$의 근삿값을 $23.28$로 구할 수 있는 $a$는? [4점]",
    "choices": [
      "$0.0542$",
      "$0.542$",
      "$5.42$",
      "$54.2$",
      "$542$"
    ],
    "answer": "⑤",
    "solution": "$23.28=10\\times 2.328$이므로 근호 안의 수를 $5.42$의 $100$배로 한다.\n$\\sqrt{542}=10\\sqrt{5.42}\\approx 10\\times 2.328=23.28$이므로 $a=542$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 값이 $10$배 될 때 근호 안의 수는 $100$배 됨을 이용하는 기본 문항이다.",
    "primaryMethod": "$10\\sqrt{5.42} = \\sqrt{10^2 \\times 5.42}$로 변형한다.",
    "decisiveStep": "소수점 오른쪽 $1$칸 이동이 근호 안에서는 $100$배($2$칸 이동)에 대응함을 적용하는 단계.",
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
    "conceptClusterKey": "완전제곱식 인수분해 미정계수",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "이차식 $x^2 - 14x + A$를 인수분해하면 $(x + B)^2$이 될 때, $A - B$의 값은? (단, $A, B$는 상수) [4점]",
    "choices": [
      "$28$",
      "$49$",
      "$56$",
      "$63$",
      "$70$"
    ],
    "answer": "③",
    "solution": "$(x + B)^2 = x^2 + 2Bx + B^2$이므로 $2B = -14$에서 $B = -7$이다.\n따라서 $A = B^2 = (-7)^2 = 49$이므로 $A - B = 49 - (-7) = 56$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항의 계수 $-14$로부터 $B$와 $A$를 순서대로 구해 $A - B$를 계산하는 기본 문항이다.",
    "primaryMethod": "우변을 전개하여 계수를 비교한다.",
    "decisiveStep": "$B = -7$, $A = 49$에서 $49 - (-7) = 56$을 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-023",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차 공식을 이용한 켤레 무리수 식의 값",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "켤레무리수"
    ],
    "content": "$x = \\sqrt{11} - 3$, $y = \\sqrt{11} + 3$일 때, $x^2 - y^2$의 값은? [4점]",
    "choices": [
      "$12\\sqrt{11}$",
      "$6\\sqrt{11}$",
      "$0$",
      "$-6\\sqrt{11}$",
      "$-12\\sqrt{11}$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - y^2 = (x + y)(x - y)$이고,\n$x + y = (\\sqrt{11} - 3) + (\\sqrt{11} + 3) = 2\\sqrt{11}$,\n$x - y = (\\sqrt{11} - 3) - (\\sqrt{11} + 3) = -6$이다.\n따라서 $x^2 - y^2 = 2\\sqrt{11} \\times (-6) = -12\\sqrt{11}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직접 제곱하는 대신 $x^2 - y^2 = (x + y)(x - y)$로 인수분해해 간단히 구하는 문항이다.",
    "primaryMethod": "합차 공식으로 인수분해한 뒤 $x + y$와 $x - y$를 대입한다.",
    "decisiveStep": "$x - y = -6$의 부호를 확인해 $-12\\sqrt{11}$을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-027",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "대수 타일로 만든 직사각형의 둘레",
    "category": "인수분해",
    "tags": [
      "대수타일",
      "인수분해"
    ],
    "content": "한 변의 길이가 $x$인 정사각형 $2$개, 두 변의 길이가 $x$와 $1$인 직사각형 $7$개, 한 변의 길이가 $1$인 정사각형 $3$개를 아래 그림과 같이 빈틈없이 붙였다. 만들어진 큰 직사각형의 둘레의 길이는? [4점]",
    "choices": [
      "$3x + 4$",
      "$6x + 8$",
      "$6x + 4$",
      "$4x + 8$",
      "$2x^2 + 7x + 3$"
    ],
    "answer": "②",
    "solution": "만들어진 큰 직사각형의 넓이는 $2x^2 + 7x + 3$이다.\n인수분해하면 $2x^2 + 7x + 3 = (2x + 1)(x + 3)$이므로 가로와 세로의 길이는 각각 $2x + 1$, $x + 3$이다.\n따라서 직사각형의 둘레의 길이는 $2\\{(2x + 1) + (x + 3)\\} = 2(3x + 4) = 6x + 8$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "construction-spike-v1",
      "planPath": "19_서울봉원중_1학기_중간_중3_유사3_plans/q12-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "EXEMPT",
      "reason": "문제 그림과 해설의 수식으로 풀이를 확인할 수 있다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타일의 넓이 합을 인수분해하여 직사각형의 두 변을 구한 뒤 둘레를 계산하는 문항이다.",
    "primaryMethod": "넓이 $2x^2 + 7x + 3$을 인수분해해 가로·세로 식을 구한다.",
    "decisiveStep": "$2\\{(2x + 1) + (x + 3)\\} = 6x + 8$을 계산하는 단계.",
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/19_서울봉원중_1학기_중간_중3_유사3/q12-problem.svg",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식의 정수 계수 최댓값과 최솟값의 차",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "자연수쌍"
    ],
    "content": "$x^2 + mx + 40$이 $(x + a)(x + b)$로 인수분해될 때, 정수 $m$이 될 수 있는 가장 큰 값과 가장 작은 값의 차는? (단, $a, b$는 자연수) [4점]",
    "choices": [
      "$13$",
      "$15$",
      "$27$",
      "$28$",
      "$41$"
    ],
    "answer": "④",
    "solution": "$ab = 40$, $a + b = m$이고 $a, b$는 자연수이므로 $(a, b)$의 쌍을 순서 없이 구하면 $(1, 40)$, $(2, 20)$, $(4, 10)$, $(5, 8)$이다.\n따라서 가능한 $m$의 값은 $41, 22, 14, 13$이다.\n가장 큰 값은 $41$, 가장 작은 값은 $13$이므로 그 차는 $41 - 13 = 28$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 조건에서 곱이 $40$인 두 수의 합 $m$의 최댓값과 최솟값을 구해 차를 계산하는 발전 문항이다.",
    "primaryMethod": "$40$의 양의 약수 쌍 $(a, b)$를 모두 나열해 $a + b$를 비교한다.",
    "decisiveStep": "최댓값 $41$과 최솟값 $13$의 차 $28$을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-025",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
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
    "conceptClusterKey": "두 이차식의 공통인 인수 구하기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "이차식인수분해"
    ],
    "content": "두 다항식 $x^2 + 2x - 15$, $2x^2 - 7x + 3$의 공통인 인수는? [4점]",
    "choices": [
      "$x - 3$",
      "$x + 5$",
      "$2x - 1$",
      "$x + 3$",
      "$2x + 1$"
    ],
    "answer": "①",
    "solution": "$x^2 + 2x - 15 = (x + 5)(x - 3)$,\n$2x^2 - 7x + 3 = (2x - 1)(x - 3)$이다.\n따라서 두 다항식의 공통인 인수는 $x - 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식을 각각 인수분해하여 공통으로 들어 있는 일차 인수를 찾는 문항이다.",
    "primaryMethod": "두 다항식을 각각 인수분해한 뒤 공통 인수를 비교한다.",
    "decisiveStep": "두 식 모두 $(x - 3)$을 인수로 가짐을 확인하는 단계.",
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 뜻과 개수 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의뜻",
      "방정식판별"
    ],
    "content": "다음 &lt;보기&gt; 중 $x$에 대한 이차방정식은 모두 몇 개인가? [4점]<div class='box'>ㄱ. $2x^2 - 5x + 1 = 0$<br>ㄴ. $3x(x - 1) - x(3x + 2) = 0$<br>ㄷ. $x^2 - 4x = 3x - 2$<br>ㄹ. $2x^2 + 5x - 7$<br>ㅁ. $(x - 2)(x + 3) = x^2 + 1$<br>ㅂ. $(x + 1)^2 = 2x$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "ㄱ. $x$에 대한 이차식이 $= 0$ 꼴이므로 이차방정식이다.\nㄴ. 정리하면 $-5x = 0$이므로 일차방정식이다.\nㄷ. 이항하면 $x^2 - 7x + 2 = 0$이므로 이차방정식이다.\nㄹ. 등호가 없으므로 방정식이 아니다.\nㅁ. 전개하면 $x^2 + x - 6 = x^2 + 1$, 즉 $x - 7 = 0$이므로 일차방정식이다.\nㅂ. 전개하면 $x^2 + 2x + 1 = 2x$, 즉 $x^2 + 1 = 0$이므로 이차방정식이다.\n따라서 이차방정식은 ㄱ, ㄷ, ㅂ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 정리했을 때 $x^2$ 항이 남는지, 등호가 있는지를 꼼꼼히 따지는 문항이다.",
    "primaryMethod": "모든 항을 좌변으로 이항하여 $ax^2 + bx + c = 0$ ($a \\neq 0$) 꼴인지 확인한다.",
    "decisiveStep": "ㄴ과 ㅁ에서 $x^2$ 항이 소거됨과 ㄹ이 다항식임을 거르는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-029",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 한 근이 주어질 때 다른 한 근",
    "category": "이차방정식",
    "tags": [
      "이차방정식의근",
      "인수분해해법"
    ],
    "content": "이차방정식 $(a - 2)x^2 + 5x - 3 = 0$의 한 근이 $x = 1$일 때, 다른 한 근은? (단, $a$는 상수) [4점]",
    "choices": [
      "$x = -\\frac{3}{2}$",
      "$x = -1$",
      "$x = \\frac{2}{3}$",
      "$x = \\frac{3}{2}$",
      "$x = 3$"
    ],
    "answer": "④",
    "solution": "$x = 1$을 대입하면 $(a - 2) + 5 - 3 = 0$이므로 $a = 0$이다.\n$a = 0$을 대입하면 $-2x^2 + 5x - 3 = 0$, 즉 $2x^2 - 5x + 3 = 0$이다.\n인수분해하면 $(2x - 3)(x - 1) = 0$이므로 $x = \\frac{3}{2}$ 또는 $x = 1$이다.\n따라서 다른 한 근은 $x = \\frac{3}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 한 근을 대입해 미정계수 $a$를 먼저 구한 뒤 방정식을 다시 풀어 다른 한 근을 찾는 문항이다.",
    "primaryMethod": "$x = 1$ 대입으로 $a$를 결정하고 인수분해로 두 근을 구한다.",
    "decisiveStep": "$2x^2 - 5x + 3 = (2x - 3)(x - 1) = 0$에서 다른 한 근 $\\frac{3}{2}$을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-031",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱꼴 이차방정식 두 근의 차 조건",
    "category": "이차방정식",
    "tags": [
      "제곱근을이용한풀이",
      "두근의차"
    ],
    "content": "이차방정식 $5(x + 2)^2 = a$의 두 근의 차가 $4$일 때, 양수 $a$의 값은? [4점]",
    "choices": [
      "$20$",
      "$25$",
      "$40$",
      "$60$",
      "$80$"
    ],
    "answer": "①",
    "solution": "$(x + 2)^2 = \\frac{a}{5}$에서 $x = -2 \\pm \\sqrt{\\frac{a}{5}}$이다.\n두 근의 차는 $\\left(-2 + \\sqrt{\\frac{a}{5}}\\right) - \\left(-2 - \\sqrt{\\frac{a}{5}}\\right) = 2\\sqrt{\\frac{a}{5}}$이다.\n$2\\sqrt{\\frac{a}{5}} = 4$이므로 $\\sqrt{\\frac{a}{5}} = 2$, 양변을 제곱하면 $\\frac{a}{5} = 4$에서 $a = 20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근으로 표현된 두 근의 차가 $4$라는 조건으로부터 상수 $a$를 역산하는 발전 문항이다.",
    "primaryMethod": "두 근을 $-2 \\pm \\sqrt{\\frac{a}{5}}$로 나타낸 뒤 차가 $2\\sqrt{\\frac{a}{5}}$임을 이용한다.",
    "decisiveStep": "$2\\sqrt{\\frac{a}{5}} = 4$로부터 $a = 20$을 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식이 중근을 가질 조건",
    "category": "이차방정식",
    "tags": [
      "중근조건",
      "이차방정식"
    ],
    "content": "이차방정식 $(x + 4)^2 = k - 5$가 중근 $x = a$를 가질 때, $a + k$의 값은? (단, $a, k$는 상수) [4점]",
    "choices": [
      "$9$",
      "$5$",
      "$4$",
      "$2$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $(x + 4)^2 = k - 5$가 중근을 가지려면 우변이 $0$이어야 하므로 $k - 5 = 0$, 즉 $k = 5$이다.\n이때 $(x + 4)^2 = 0$에서 중근은 $x = -4$이므로 $a = -4$이다.\n따라서 $a + k = -4 + 5 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x - p)^2 = q$ 꼴이 중근을 가질 조건 $q = 0$을 적용하는 기본 문항이다.",
    "primaryMethod": "우변 $k - 5 = 0$에서 $k$를 구하고 중근 $a$를 찾는다.",
    "decisiveStep": "$k = 5$, $a = -4$로부터 $a + k = 1$을 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-036",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "근의공식",
      "이차방정식해"
    ],
    "content": "이차방정식 $x^2 - 6x + 2 = 0$의 해를 구하면? [4점]",
    "choices": [
      "$x = -3 \\pm \\sqrt{7}$",
      "$x = 3 \\pm \\sqrt{7}$",
      "$x = 3 \\pm \\sqrt{11}$",
      "$x = 6 \\pm \\sqrt{7}$",
      "$x = 3 \\pm 2\\sqrt{7}$"
    ],
    "answer": "②",
    "solution": "일차항 계수가 짝수인 근의 공식을 적용하면\n$x = \\frac{-(-3) \\pm \\sqrt{(-3)^2 - 1 \\times 2}}{1} = 3 \\pm \\sqrt{9 - 2} = 3 \\pm \\sqrt{7}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 변형 또는 짝수 근의 공식을 이용해 무리수 근을 구하는 기본 문항이다.",
    "primaryMethod": "$x^2 - 6x + 9 = 7$ 또는 짝수 근의 공식을 적용한다.",
    "decisiveStep": "근호 안의 값이 $3^2 - 2 = 7$임을 정확히 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-034",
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "원의 반지름 증가에 따른 넓이 변화 방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식활용",
      "원의넓이"
    ],
    "content": "반지름의 길이가 $4\\,\\mathrm{cm}$인 원에서 반지름의 길이를 $x\\,\\mathrm{cm}$만큼 늘였더니 넓이가 처음 원의 넓이보다 $33\\pi\\,\\mathrm{cm}^2$만큼 더 커졌다. 이때 $x$의 값은? [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$7$"
    ],
    "answer": "③",
    "solution": "반지름을 늘인 원의 반지름은 $(4 + x)\\,\\mathrm{cm}$이므로\n$\\pi(4 + x)^2 - \\pi \\times 4^2 = 33\\pi$이다.\n양변을 $\\pi$로 나누면 $(4 + x)^2 - 16 = 33$, 즉 $(4 + x)^2 = 49$이다.\n$x > 0$이므로 $4 + x = 7$에서 $x = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 넓이 증가량을 이차방정식으로 세우고 양수 해를 구하는 문장제 발전 문항이다.",
    "primaryMethod": "넓이의 차 $\\pi(4 + x)^2 - 16\\pi = 33\\pi$를 세워 방정식을 푼다.",
    "decisiveStep": "$(4 + x)^2 = 49$에서 $x > 0$ 조건으로 $x = 3$을 선택하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GEOMETRY",
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-039",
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수 차의 정수·소수 부분 활용",
    "category": "제곱근과 실수",
    "tags": [
      "정수부분",
      "소수부분"
    ],
    "content": "[서술형 1] $7 - \\sqrt{6}$의 정수 부분을 $a$, 소수 부분을 $b$라 할 때, $2a - 3b$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-1 + 3\\sqrt{6}$",
    "solution": "$2 < \\sqrt{6} < 3$이므로 $-3 < -\\sqrt{6} < -2$이다.\n각 변에 $7$을 더하면 $4 < 7 - \\sqrt{6} < 5$이므로 정수 부분은 $a = 4$이다.\n소수 부분은 $b = (7 - \\sqrt{6}) - 4 = 3 - \\sqrt{6}$이다.\n따라서 $2a - 3b = 2 \\times 4 - 3(3 - \\sqrt{6}) = 8 - 9 + 3\\sqrt{6} = -1 + 3\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$7 - \\sqrt{6}$의 정수 부분과 소수 부분을 구해 일차식의 값을 계산하는 서술형 문항이다.",
    "primaryMethod": "$2 < \\sqrt{6} < 3$ 부등식을 변형해 $7 - \\sqrt{6}$의 범위를 찾는다.",
    "decisiveStep": "$b = 3 - \\sqrt{6}$을 대입할 때 $-3(-\\sqrt{6}) = +3\\sqrt{6}$ 부호를 챙기는 단계.",
    "crossConceptKeys": [
      "CC_INT_PART_FRAC_PART"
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
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "켤레 무리수 분수식의 제곱 간단히 하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "곱셈공식"
    ],
    "content": "[서술형 2] 다음 식을 간단히 하시오. [5점]<br>$\\frac{(\\sqrt{7} + \\sqrt{6})^2}{(\\sqrt{7} - \\sqrt{6})^2}$",
    "choices": [],
    "answer": "$337 + 52\\sqrt{42}$",
    "solution": "$\\frac{\\sqrt{7} + \\sqrt{6}}{\\sqrt{7} - \\sqrt{6}} = \\frac{(\\sqrt{7} + \\sqrt{6})^2}{(\\sqrt{7} - \\sqrt{6})(\\sqrt{7} + \\sqrt{6})} = \\frac{7 + 2\\sqrt{42} + 6}{7 - 6} = 13 + 2\\sqrt{42}$이다.\n따라서 주어진 식은 $\\left(\\frac{\\sqrt{7} + \\sqrt{6}}{\\sqrt{7} - \\sqrt{6}}\\right)^2 = (13 + 2\\sqrt{42})^2 = 169 + 52\\sqrt{42} + 168 = 337 + 52\\sqrt{42}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모의 유리화를 먼저 수행한 뒤 제곱을 전개하여 큰 정수와 근호 항을 정리하는 서술형 발전 문항이다.",
    "primaryMethod": "전체 제곱으로 묶어 안쪽 분수를 먼저 유리화한 뒤 제곱한다.",
    "decisiveStep": "$(13 + 2\\sqrt{42})^2 = 169 + 52\\sqrt{42} + 168 = 337 + 52\\sqrt{42}$를 계산하는 단계.",
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-012",
    "problemTypeKey": "PT_RADICAL_EXPRESSION",
    "templateKey": "TPL_RADICAL_EXPRESSION_SIMPLIFY"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차 공식을 이용한 소인수분해 암호 해독",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "수의소인수분해"
    ],
    "content": "[서술형 3] 사물함의 네 자리 비밀번호는 다음과 같은 규칙으로 정해진다.<div class='box'>안내 숫자로 주어진 네 자리 자연수는 두 소수의 곱이다. 두 소수를 찾아 작은 소수부터 큰 소수 순서대로 나열하여 쓰면 비밀번호가 된다.</div>안내 숫자가 $4891$일 때, 사물함의 비밀번호를 구하시오. [4점]",
    "choices": [],
    "answer": "$6773$",
    "solution": "$4891 = 4900 - 9 = 70^2 - 3^2 = (70 - 3)(70 + 3) = 67 \\times 73$이다.\n$67$과 $73$은 모두 소수이므로 작은 소수부터 차례로 나열하면 사물함의 비밀번호는 $6773$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 자리 자연수 $4891$을 $70^2 - 3^2$ 꼴로 변형해 합차 공식으로 두 소수의 곱을 찾는 서술형 문항이다.",
    "primaryMethod": "$4891$에 가까운 제곱수 $4900 = 70^2$을 기준으로 $a^2 - b^2$ 꼴을 만든다.",
    "decisiveStep": "$70^2 - 3^2 = 67 \\times 73$으로 두 소수를 찾는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-026",
    "problemTypeKey": null,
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 이차방정식의 계수 결정",
    "category": "이차방정식",
    "tags": [
      "근의공식",
      "서술형"
    ],
    "content": "[서술형 4] 이차방정식 $3x^2 = 10x - 4$의 해를 $x = \\frac{A \\pm B\\sqrt{C}}{3}$라 할 때, 유리수 $A, B, C$의 값을 구하시오. (단, $B > 0$이고 $C$는 1보다 큰 완전제곱수를 약수로 갖지 않는 자연수이다.) [6점]",
    "choices": [],
    "answer": "$A = 5$, $B = 1$, $C = 13$",
    "solution": "주어진 이차방정식을 정리하면 $3x^2 - 10x + 4 = 0$이다.\n일차항 계수가 짝수인 근의 공식을 적용하면\n$x = \\frac{-(-5) \\pm \\sqrt{(-5)^2 - 3 \\times 4}}{3} = \\frac{5 \\pm \\sqrt{25 - 12}}{3} = \\frac{5 \\pm \\sqrt{13}}{3}$이다.\n따라서 $A = 5$, $B = 1$, $C = 13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 일반형으로 정리한 뒤 근의 공식을 적용하여 유리수 $A, B, C$를 구하는 서술형 문항이다.",
    "primaryMethod": "우변의 항을 좌변으로 이항하여 짝수 근의 공식을 적용한다.",
    "decisiveStep": "$\\frac{5 \\pm \\sqrt{13}}{3}$에서 $A = 5$, $B = 1$, $C = 13$을 읽어내는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-035",
    "problemTypeKey": null,
    "templateKey": null
  }
];
