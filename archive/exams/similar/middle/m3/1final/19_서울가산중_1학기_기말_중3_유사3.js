window.examTitle = "19_서울가산중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2019 서울가산중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "19_서울가산중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/19_서울가산중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 20,
  "totalScore": 100,
  "ans_seq": [
    2,
    1,
    4,
    5,
    4,
    1,
    5,
    2,
    3,
    1,
    5,
    3,
    5,
    2,
    3,
    1,
    2,
    4,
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해를 이용한 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "인수분해",
      "두 해"
    ],
    "content": "이차방정식 $(2x - 10)(3x + 6) = 0$의 두 해를 $\\alpha, \\beta$ ($\\alpha > \\beta$)라 할 때, $\\alpha^2 - \\beta^2$의 값은? [5점]",
    "choices": [
      "$19$",
      "$21$",
      "$23$",
      "$25$",
      "$29$"
    ],
    "answer": "②",
    "solution": "$2x - 10 = 0$ 또는 $3x + 6 = 0$에서 $x = 5$ 또는 $x = -2$이다.\n$\\alpha > \\beta$이므로 $\\alpha = 5$, $\\beta = -2$이다.\n따라서 $\\alpha^2 - \\beta^2 = 5^2 - (-2)^2 = 25 - 4 = 21$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식의 곱이 $0$인 이차방정식의 두 해를 대소 비교해 제곱의 차를 계산한다.",
    "primaryMethod": "각 일차식을 $0$으로 두어 두 해를 구한 뒤 $\\alpha > \\beta$에 맞게 대입한다.",
    "decisiveStep": "$\\beta = -2$의 제곱 $(-2)^2 = 4$의 부호를 정확히 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALPHA_GT_BETA"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-032",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 중근 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "〈보기〉"
    ],
    "content": "다음 〈보기〉의 이차방정식 중 중근을 가지는 것만을 있는 대로 고른 것은? [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $x^2 + 12x + 36 = 0$<br>\nㄴ. $9x^2 - 6x + 1 = 0$<br>\nㄷ. $x^2 - 4x = 0$<br>\nㄹ. $x^2 + 16 = 8x$<br>\nㅁ. $3x^2 - 12x + 6 = 0$\n</div>",
    "choices": [
      "ㄱ, ㄴ, ㄹ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄹ, ㅁ",
      "ㄱ, ㄴ, ㄹ, ㅁ"
    ],
    "answer": "①",
    "solution": "ㄱ. $(x + 6)^2 = 0$이므로 중근 $x = -6$을 가진다.\nㄴ. $(3x - 1)^2 = 0$이므로 중근 $x = \\dfrac{1}{3}$을 가진다.\nㄷ. $x(x - 4) = 0$이므로 서로 다른 두 근 $x = 0, 4$를 가진다.\nㄹ. $x^2 - 8x + 16 = 0$, 즉 $(x - 4)^2 = 0$이므로 중근 $x = 4$를 가진다.\nㅁ. $x^2 - 4x + 2 = 0$에서 $(x - 2)^2 = 2$이므로 서로 다른 두 근을 가진다.\n따라서 중근을 가지는 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 이차방정식을 정리해 완전제곱식 $= 0$ 꼴이 되는 것만을 고른다.",
    "primaryMethod": "모든 항을 좌변으로 이항해 $(mx+n)^2=0$ 꼴 여부를 판별한다.",
    "decisiveStep": "ㄹ을 이항해 완전제곱식으로 만들고 ㅁ은 $(x-2)^2=2$로 중근이 아님을 구별하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-036",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식과 일차방정식의 조건",
    "category": "이차방정식",
    "tags": [
      "일차방정식 조건",
      "이차항 계수",
      "합 구하기"
    ],
    "content": "등식 $(3x - 2)(3x + 4) = (a + 2)^2 x^2 - 3x + 1$이 $x$에 대한 일차방정식이 되도록 하는 모든 상수 $a$의 값의 합은? [4점]",
    "choices": [
      "$4$",
      "$2$",
      "$-2$",
      "$-4$",
      "$-6$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하여 모든 항을 좌변으로 이항하면\n$9x^2 + 6x - 8 - (a + 2)^2 x^2 + 3x - 1 = 0$\n$\\{9 - (a + 2)^2\\}x^2 + 9x - 9 = 0$이다.\n$x$의 계수가 $9 \\neq 0$이므로 이 식이 $x$에 대한 일차방정식이 되려면 $x^2$의 계수가 $0$이어야 한다.\n$9 - (a + 2)^2 = 0$에서 $(a + 2)^2 = 9$이므로 $a + 2 = 3$ 또는 $a + 2 = -3$이다.\n따라서 $a = 1$ 또는 $a = -5$이고, 모든 상수 $a$의 값의 합은 $1 + (-5) = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 정리해 $x^2$의 계수가 $0$이고 $x$의 계수가 $0$이 아님을 확인한 뒤 모든 $a$의 합을 구한다.",
    "primaryMethod": "좌변으로 이항해 $(a+2)^2 = 9$를 풀어 두 $a$ 값을 구한다.",
    "decisiveStep": "$a + 2 = \\pm 3$에서 $a = 1, -5$를 모두 구해 더하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-029",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근이 주어진 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "두 근",
      "계수 구하기"
    ],
    "content": "이차방정식 $6x^2 + ax + b = 0$의 두 근이 $-\\dfrac{1}{2}$, $\\dfrac{1}{3}$일 때, $a - 3b$의 값은? (단, $a, b$는 상수) [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "두 근이 $-\\dfrac{1}{2}$, $\\dfrac{1}{3}$이고 $x^2$의 계수가 $6$인 이차방정식은\n$6\\left(x + \\dfrac{1}{2}\\right)\\left(x - \\dfrac{1}{3}\\right) = 0$이다.\n좌변을 정리하면 $(2x + 1)(3x - 1) = 6x^2 + x - 1 = 0$이므로 $a = 1$, $b = -1$이다.\n따라서 $a - 3b = 1 - 3(-1) = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 형태의 두 근과 이차항 계수 $6$으로부터 방정식을 세워 계수를 결정한다.",
    "primaryMethod": "$6(x - \\alpha)(x - \\beta) = 0$을 $(2x+1)(3x-1)=0$으로 고쳐 전개한다.",
    "decisiveStep": "$b = -1$의 부호에 유의하여 $a - 3b = 1 - (-3) = 4$를 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-032",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식",
      "소수 계수"
    ],
    "content": "이차방정식 $0.2x^2 - 0.6x - \\dfrac{1}{5} = 0$의 근이 $x = \\dfrac{a \\pm \\sqrt{b}}{2}$일 때, $b - a^2$의 값은? (단, $a, b$는 유리수) [4점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$2$",
      "$4$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$0.2 = \\dfrac{1}{5}$, $0.6 = \\dfrac{3}{5}$이므로 방정식의 양변에 $5$를 곱하면 $x^2 - 3x - 1 = 0$이다.\n근의 공식을 이용하면 $x = \\dfrac{3 \\pm \\sqrt{(-3)^2 - 4 \\cdot 1 \\cdot (-1)}}{2} = \\dfrac{3 \\pm \\sqrt{13}}{2}$이다.\n따라서 $a = 3$, $b = 13$이므로 $b - a^2 = 13 - 3^2 = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수와 분수 계수를 정수로 정리한 뒤 근의 공식으로 무리근을 구해 $b - a^2$을 계산한다.",
    "primaryMethod": "양변에 $5$를 곱해 정수 계수 방정식으로 만들고 근의 공식을 적용한다.",
    "decisiveStep": "$x = \\dfrac{3 \\pm \\sqrt{13}}{2}$에서 $a=3, b=13$을 구해 $13 - 9 = 4$를 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-035",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 꼴로 변형하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "완전제곱식",
      "계수 비교"
    ],
    "content": "이차방정식 $3x^2 + 12x - 15 = 0$을 $(x + p)^2 = q$의 꼴로 고칠 때, $q - 2p$의 값은? (단, $p, q$는 상수) [4점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$3x^2 + 12x - 15 = 0$의 양변을 $3$으로 나누면 $x^2 + 4x - 5 = 0$이다.\n상수항을 이항하여 $x^2 + 4x = 5$로 두고 양변에 $\\left(\\dfrac{4}{2}\\right)^2 = 4$를 더하면\n$x^2 + 4x + 4 = 5 + 4$, 즉 $(x + 2)^2 = 9$이다.\n따라서 $p = 2$, $q = 9$이므로 $q - 2p = 9 - 2(2) = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수로 나눈 뒤 완전제곱식 꼴 $(x+p)^2=q$로 고쳐 $q-2p$를 계산한다.",
    "primaryMethod": "양변을 $3$으로 나누고 상수항을 이항하여 완전제곱식을 만든다.",
    "decisiveStep": "$(x + 2)^2 = 9$에서 $p = 2, q = 9$를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-034",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 근과 식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 근",
      "식의 값",
      "제곱근"
    ],
    "content": "이차방정식 $x^2 + 6x - 9 = 0$의 한 근을 $a$라고 할 때, $\\sqrt{a(a + 6)} - \\dfrac{a^2 - 9}{a}$의 값은? [3점]",
    "choices": [
      "$-3$",
      "$0$",
      "$3$",
      "$6$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$a$가 $x^2 + 6x - 9 = 0$의 근이므로 $a^2 + 6a - 9 = 0$이다.\n즉, $a(a + 6) = a^2 + 6a = 9$이고, $a^2 - 9 = -6a$이다. ($x = 0$은 근이 아니므로 $a \\neq 0$)\n따라서 $\\sqrt{a(a + 6)} - \\dfrac{a^2 - 9}{a} = \\sqrt{9} - \\dfrac{-6a}{a} = 3 - (-6) = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식에서 얻은 두 관계식 $a(a+6)=9$와 $a^2-9=-6a$를 이용해 무리식과 분수식을 계산한다.",
    "primaryMethod": "근을 대입한 등식을 두 가지 형태로 변형해 각각 치환한다.",
    "decisiveStep": "$-\\dfrac{-6a}{a} = +6$의 부호를 실수 없이 처리해 $3 + 6 = 9$를 얻는 단계.",
    "crossConceptKeys": [
      "CC_SQUARE_ROOT_EVAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-030",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용 식 세우기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형",
      "식 세우기"
    ],
    "content": "가로의 길이가 세로의 길이보다 $4\\text{ m}$ 더 긴 직사각형 모양의 밭이 있다. 세로의 길이를 $x\\text{ m}$라 하고, 가로의 길이를 $2\\text{ m}$만큼 줄였더니 밭의 넓이가 $48\\text{ m}^2$가 되었다. $x$를 구하는 이차방정식으로 옳은 것은? [5점]",
    "choices": [
      "$x^2 - 2x - 48 = 0$",
      "$x^2 + 2x - 48 = 0$",
      "$x^2 + 4x - 48 = 0$",
      "$x^2 + 6x - 48 = 0$",
      "$x^2 - 6x - 48 = 0$"
    ],
    "answer": "②",
    "solution": "세로의 길이가 $x\\text{ m}$이므로 처음 가로의 길이는 $(x + 4)\\text{ m}$이다.\n가로의 길이를 $2\\text{ m}$만큼 줄이면 새로운 가로의 길이는 $(x + 4) - 2 = (x + 2)\\text{ m}$가 된다.\n넓이가 $48\\text{ m}^2$이므로 $x(x + 2) = 48$, 즉 $x^2 + 2x - 48 = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세로의 길이를 미지수 $x$로 두고 가로의 길이 변형 조건을 적용해 넓이 방정식을 세운다.",
    "primaryMethod": "새로운 가로의 길이를 $(x+4)-2 = x+2$로 나타내 넓이 식을 정리한다.",
    "decisiveStep": "가로를 $x+4$에서 $2$ 줄여 $x+2$가 됨을 정확히 세우는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-039",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용 수에 대한 문제",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "자연수",
      "잘못 계산한 문제"
    ],
    "content": "어떤 자연수 $x$에 대하여 $x$보다 $2$만큼 큰 수의 제곱을 구해야 할 것을 잘못하여 $x$의 $6$배에 $12$를 더하였더니 원래 구하려고 했던 수보다 $16$만큼 작았다. 원래 구하려고 했던 수는? [4점]",
    "choices": [
      "$36$",
      "$48$",
      "$64$",
      "$81$",
      "$100$"
    ],
    "answer": "③",
    "solution": "원래 구하려고 했던 수는 $(x + 2)^2$이고, 잘못 계산한 수는 $6x + 12$이다.\n잘못 계산한 수가 원래 수보다 $16$만큼 작으므로\n$6x + 12 = (x + 2)^2 - 16$\n$6x + 12 = x^2 + 4x - 12$\n$x^2 - 2x - 24 = 0$, 즉 $(x - 6)(x + 4) = 0$이다.\n$x$는 자연수이므로 $x = 6$이고, 원래 구하려고 했던 수는 $(6 + 2)^2 = 64$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오계산 조건으로부터 자연수 $x$를 구한 뒤 최종 목표인 $(x+2)^2$을 계산한다.",
    "primaryMethod": "조건에 따라 등식 $6x+12 = (x+2)^2 - 16$을 세워 푼다.",
    "decisiveStep": "$x = 6$을 구한 뒤 답이 $6$이나 $6^2=36$이 아니라 $(6+2)^2 = 64$임을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_X"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-038",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용 도형 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "정사각형",
      "넓이의 합"
    ],
    "content": "길이가 $36\\text{ cm}$인 철사를 두 도막으로 잘라서 정사각형 두 개를 만들었다. 만들어진 두 정사각형의 넓이의 합이 $45\\text{ cm}^2$일 때, 작은 정사각형의 한 변의 길이는? [3점]",
    "choices": [
      "$3\\text{ cm}$",
      "$4\\text{ cm}$",
      "$5\\text{ cm}$",
      "$6\\text{ cm}$",
      "$7\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "두 정사각형의 둘레의 합이 $36\\text{ cm}$이므로 한 변의 길이의 합은 $\\dfrac{36}{4} = 9\\text{ cm}$이다.\n한 정사각형의 한 변의 길이를 $x\\text{ cm}$라 하면 다른 정사각형의 한 변의 길이는 $(9 - x)\\text{ cm}$이다.\n두 정사각형의 넓이의 합이 $45\\text{ cm}^2$이므로\n$x^2 + (9 - x)^2 = 45$\n$2x^2 - 18x + 81 = 45$\n$2x^2 - 18x + 36 = 0$, 즉 $x^2 - 9x + 18 = 0$\n$(x - 3)(x - 6) = 0$에서 $x = 3$ 또는 $x = 6$이다.\n따라서 두 정사각형의 한 변의 길이는 각각 $3\\text{ cm}$, $6\\text{ cm}$이므로 작은 정사각형의 한 변의 길이는 $3\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "철사의 길이에서 두 정사각형의 한 변의 합이 9임을 구하고 넓이의 합 방정식을 세워 작은 변을 구한다.",
    "primaryMethod": "한 변을 $x$, 다른 한 변을 $9-x$로 두고 $x^2+(9-x)^2=45$를 푼다.",
    "decisiveStep": "두 해 $3, 6$ 중 작은 정사각형의 한 변 $3\\text{ cm}$를 선택하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차방정식의 해와 이차함수의 꼭짓점",
    "category": "이차함수",
    "tags": [
      "이차방정식",
      "이차함수",
      "꼭짓점의 좌표"
    ],
    "content": "이차방정식 $x^2 - 10x + 16 = 0$의 두 해를 $a, b$ ($a < b$)라 할 때, 이차함수 $y = ax^2 - bx + 3$의 그래프의 꼭짓점의 좌표는? [4점]",
    "choices": [
      "$(-2, -5)$",
      "$(2, 5)$",
      "$(4, -13)$",
      "$(2, -1)$",
      "$(2, -5)$"
    ],
    "answer": "⑤",
    "solution": "$x^2 - 10x + 16 = (x - 2)(x - 8) = 0$에서 $x = 2$ 또는 $x = 8$이다.\n$a < b$이므로 $a = 2$, $b = 8$이다.\n주어진 이차함수는 $y = 2x^2 - 8x + 3$이고 표준형으로 고치면\n$y = 2(x^2 - 4x + 4 - 4) + 3 = 2(x - 2)^2 - 5$이다.\n따라서 꼭짓점의 좌표는 $(2, -5)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 해로 계수를 정한 뒤 표준형으로 변형하여 꼭짓점 좌표를 구한다.",
    "primaryMethod": "인수분해로 $a, b$를 구하고 $y = 2x^2 - 8x + 3$을 완전제곱식 꼴로 고친다.",
    "decisiveStep": "$2(x^2 - 4x + 4 - 4) + 3 = 2(x - 2)^2 - 5$에서 상수항 계산을 정확히 하는 단계.",
    "crossConceptKeys": [
      "CC_QUADRATIC_EQUATION_SOLVING"
    ],
    "conditionKeys": [
      "COND_A_LT_B"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 y=ax^2 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "볼록 방향",
      "그래프의 폭"
    ],
    "content": "다음 〈보기〉의 이차함수 중 그래프가 <b>아래로 볼록</b>하고, 그래프의 폭이 이차함수 $y = -3x^2$의 그래프보다 <b>좁은</b> 것만을 있는 대로 고른 것은? [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $y = 4x^2$ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ㄴ. $y = -5x^2$ &nbsp;&nbsp;&nbsp; ㄷ. $y = \\dfrac{5}{2}x^2$<br>\nㄹ. $y = \\dfrac{7}{2}x^2$ &nbsp;&nbsp;&nbsp; ㅁ. $y = 2x^2$\n</div>",
    "choices": [
      "ㄱ, ㄴ",
      "ㄷ, ㄹ",
      "ㄱ, ㄹ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "그래프가 아래로 볼록하려면 $x^2$의 계수 $a$가 양수($a > 0$)이어야 한다.\n또한 그래프의 폭이 $y = -3x^2$의 그래프보다 좁으려면 $|a| > |-3| = 3$이어야 한다.\nㄱ. $a = 4 > 0$, $|4| = 4 > 3$ (조건 만족)\nㄴ. $a = -5 < 0$ (위로 볼록)\nㄷ. $a = \\dfrac{5}{2} > 0$, $\\left|\\dfrac{5}{2}\\right| = 2.5 < 3$ (폭이 넓다)\nㄹ. $a = \\dfrac{7}{2} > 0$, $\\left|\\dfrac{7}{2}\\right| = 3.5 > 3$ (조건 만족)\nㅁ. $a = 2 > 0$, $|2| = 2 < 3$ (폭이 넓다)\n따라서 옳은 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수의 부호(아래로 볼록)와 절댓값($|a| > 3$, 폭이 좁음) 두 조건을 동시에 판별한다.",
    "primaryMethod": "$a > 0$이면서 $|a| > 3$인 식을 고른다.",
    "decisiveStep": "$y = -3x^2$과 비교할 때 음수 부호를 뗀 절댓값 $3$보다 큰 양수 계수를 찾는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-045",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 x축 대칭",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x축 대칭",
      "함숫값"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 점 $(-2, 8)$을 지난다. 이 그래프와 $x$축에 대하여 대칭인 그래프가 점 $(4, k)$를 지날 때, $k$의 값은? [5점]",
    "choices": [
      "$32$",
      "$16$",
      "$-8$",
      "$-16$",
      "$-32$"
    ],
    "answer": "⑤",
    "solution": "$y = ax^2$의 그래프가 점 $(-2, 8)$을 지나므로 $8 = a(-2)^2 = 4a$에서 $a = 2$이다.\n즉, $y = 2x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = -2x^2$이다.\n이 그래프가 점 $(4, k)$를 지나므로 $k = -2 \\times 4^2 = -32$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 점으로 $a$를 구한 뒤 $x$축 대칭 그래프의 식에 다른 점을 대입해 $k$를 구한다.",
    "primaryMethod": "$(-2, 8)$을 대입해 $a=2$를 구하고 $y=-2x^2$에 $(4, k)$를 대입한다.",
    "decisiveStep": "$x$축 대칭 변환 시 $y = -2x^2$이 됨을 확인해 부호를 음수로 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-048",
    "problemTypeKey": "PT_H1_QUADRATIC_RECONSTRUCTION",
    "templateKey": null
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 폭 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 폭",
      "절댓값"
    ],
    "content": "다음 이차함수의 그래프를 폭이 <b>넓은 것부터</b> 차례로 나열할 때, 두 번째에 오는 것은? [5점]",
    "choices": [
      "$y = \\dfrac{1}{4}x^2$",
      "$y = -\\dfrac{2}{3}x^2$",
      "$y = \\dfrac{3}{2}x^2$",
      "$y = -3x^2$",
      "$y = 4x^2$"
    ],
    "answer": "②",
    "solution": "이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 작을수록 폭이 넓어진다.\n각 이차함수의 $|a|$ 값을 비교하면 다음과 같다.\n$\\left|\\dfrac{1}{4}\\right| = 0.25 < \\left|-\\dfrac{2}{3}\\right| < \\left|\\dfrac{3}{2}\\right| = 1.5 < |-3| = 3 < |4| = 4$\n따라서 폭이 넓은 것부터 차례로 나열하면 두 번째에 오는 것은 $y = -\\dfrac{2}{3}x^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 이차함수에서 $|a|$의 크기를 작은 것부터 비교해 순서대로 나열한다.",
    "primaryMethod": "각 식의 $|a|$ 값을 구해 작은 순서대로 배열한다.",
    "decisiveStep": "$\\dfrac{1}{4}$ 다음으로 $\\left|-\\dfrac{2}{3}\\right|$가 두 번째로 작음을 확인하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-045",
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 함숫값과 미정계수",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "함숫값",
      "미정계수"
    ],
    "content": "이차함수 $f(x) = -x^2 + ax + 5$에 대하여 $f(-2) = -7$일 때, $f(3)$의 값은? (단, $a$는 상수) [4점]",
    "choices": [
      "$-16$",
      "$-4$",
      "$8$",
      "$12$",
      "$14$"
    ],
    "answer": "③",
    "solution": "$f(-2) = -(-2)^2 + a(-2) + 5 = -4 - 2a + 5 = 1 - 2a$이다.\n$1 - 2a = -7$에서 $-2a = -8$, 즉 $a = 4$이다.\n따라서 $f(x) = -x^2 + 4x + 5$이므로 $f(3) = -3^2 + 4(3) + 5 = -9 + 12 + 5 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 함숫값으로부터 일차항 계수를 구한 뒤 다른 함숫값을 계산한다.",
    "primaryMethod": "$f(-2)=-7$을 대입해 $a$를 구하고 $f(3)$을 계산한다.",
    "decisiveStep": "$-(-2)^2 = -4$의 부호 처리를 정확히 하여 $a = 4$를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-044",
    "problemTypeKey": "PT_FUNCTION_VALUE",
    "templateKey": "TPL_FUNCTION_VALUE_DIRECT"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프와 삼각형의 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x절편",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y = ax^2 + 6ax$ ($a < 0$)의 그래프가 $x$축과 만나는 두 점을 각각 $\\mathrm{A, B}$라 하고 꼭짓점을 $\\mathrm{C}$라 하자. $\\triangle\\mathrm{ABC}$의 넓이가 $27$일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$-3$",
      "$-4$",
      "$-5$"
    ],
    "answer": "①",
    "solution": "$y = ax^2 + 6ax$에서 $y = 0$을 대입하면 $ax(x + 6) = 0$이므로 $x = -6$ 또는 $x = 0$이다.\n따라서 $x$축과 만나는 두 점은 $(-6, 0)$, $(0, 0)$이므로 $\\overline{\\mathrm{AB}} = 6$이다.\n또, $y = a(x + 3)^2 - 9a$이므로 꼭짓점 $\\mathrm{C}$의 좌표는 $(-3, -9a)$이다.\n$a < 0$이므로 $-9a > 0$이고, $\\triangle\\mathrm{ABC}$의 높이는 $-9a$이다.\n넓이가 $27$이므로 $\\dfrac{1}{2} \\times 6 \\times (-9a) = -27a = 27$, 즉 $a = -1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 계수 $a < 0$인 포물선의 $x$절편과 꼭짓점을 $a$로 나타낸 뒤 삼각형의 넓이 조건으로 $a$를 역산한다.",
    "primaryMethod": "밑변 $\\overline{\\mathrm{AB}}=6$과 높이 $-9a$를 구해 넓이 식을 세운다.",
    "decisiveStep": "$a < 0$일 때 꼭짓점의 $y$좌표 $-9a$가 양수이므로 높이가 $-9a$임을 파악하는 단계.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_A_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-050",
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값·최솟값과 이차함수의 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "이차함수의 식"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프는 $x = -3$일 때 최댓값 $8$을 가지고, 점 $(-1, 0)$을 지난다. 이때 $a + b - c$의 값은? (단, $a, b, c$는 상수) [4점]",
    "choices": [
      "$-14$",
      "$-4$",
      "$-2$",
      "$4$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$x = -3$일 때 최댓값 $8$을 가지므로 꼭짓점의 좌표는 $(-3, 8)$이고,\n이차함수의 식을 $y = a(x + 3)^2 + 8$로 놓을 수 있다.\n이 그래프가 점 $(-1, 0)$을 지나므로 $0 = a(-1 + 3)^2 + 8 = 4a + 8$에서 $a = -2$이다.\n따라서 $y = -2(x + 3)^2 + 8 = -2x^2 - 12x - 10$이므로 $a = -2, b = -12, c = -10$이다.\n그러므로 $a + b - c = -2 + (-12) - (-10) = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값 조건으로 꼭짓점을 세우고 지나는 한 점으로 식을 완성한 뒤 계수 식의 값을 구한다.",
    "primaryMethod": "$y = a(x + 3)^2 + 8$에 $(-1, 0)$을 대입해 $a$를 구하고 전개한다.",
    "decisiveStep": "$a = -2, b = -12, c = -10$의 음수 부호를 정확히 유지하여 $a + b - c$를 계산하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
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
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 그래프가 지나는 사분면",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "사분면 조건"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 최댓값이 $8$이고, 그래프의 축의 방정식이 $x = 4$이다. 이 이차함수의 그래프가 제$2$사분면을 지나지 않을 때, 상수 $a$의 값의 범위는? [4점]",
    "choices": [
      "$a < -\\dfrac{1}{2}$",
      "$-\\dfrac{1}{2} \\le a < 0$",
      "$a \\le -2$",
      "$a \\le -\\dfrac{1}{2}$",
      "$a \\ge -\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "최댓값이 $8$이고 축의 방정식이 $x = 4$이므로 $a < 0$이고 $y = a(x - 4)^2 + 8$이다.\n꼭짓점 $(4, 8)$이 제$1$사분면에 있고 그래프가 위로 볼록하므로,\n이 그래프가 제$2$사분면($x < 0, y > 0$)을 지나지 않으려면 $x = 0$일 때의 $y$좌표($y$절편)가 $0$ 이하이어야 한다.\n$x = 0$을 대입하면 $y = 16a + 8$이므로 $16a + 8 \\le 0$, 즉 $a \\le -\\dfrac{1}{2}$이다.\n이는 $a < 0$을 만족하므로 구하는 범위는 $a \\le -\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값과 축으로부터 그래프 개형을 파악하고 제2사분면을 지나지 않을 $y$절편 경계 조건을 구한다.",
    "primaryMethod": "$y = a(x-4)^2 + 8$ ($a < 0$)에서 $y$절편 $16a + 8 \\le 0$을 푼다.",
    "decisiveStep": "원점 $(0, 0)$을 지날 때는 제2사분면을 지나지 않으므로 등호가 포함됨을 판별하는 단계.",
    "crossConceptKeys": [
      "CC_Y_INTERCEPT_BOUNDARY"
    ],
    "conditionKeys": [
      "COND_NOT_QUADRANT_2"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-053",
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
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 최댓값·최솟값 활용",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최댓값",
      "직각삼각형 넓이"
    ],
    "content": "직각을 낀 두 변의 길이의 합이 $14\\text{ cm}$인 직각삼각형의 넓이의 최댓값은? [4점]",
    "choices": [
      "$20\\text{ cm}^2$",
      "$\\dfrac{45}{2}\\text{ cm}^2$",
      "$24\\text{ cm}^2$",
      "$\\dfrac{49}{2}\\text{ cm}^2$",
      "$25\\text{ cm}^2$"
    ],
    "answer": "④",
    "solution": "직각을 낀 두 변 중 한 변의 길이를 $x\\text{ cm}$ ($0 < x < 14$)라 하면 다른 한 변의 길이는 $(14 - x)\\text{ cm}$이다.\n직각삼각형의 넓이를 $y\\text{ cm}^2$라 하면\n$y = \\dfrac{1}{2}x(14 - x) = -\\dfrac{1}{2}(x^2 - 14x) = -\\dfrac{1}{2}(x - 7)^2 + \\dfrac{49}{2}$이다.\n따라서 $x = 7$일 때 넓이의 최댓값은 $\\dfrac{49}{2}\\text{ cm}^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각을 낀 두 변의 합이 일정할 때 삼각형 넓이를 이차함수로 세워 최댓값을 구한다.",
    "primaryMethod": "넓이 식 $y = \\frac{1}{2}x(14-x)$를 표준형으로 고쳐 꼭짓점의 $y$좌표를 구한다.",
    "decisiveStep": "삼각형 넓이 계수 $\\dfrac{1}{2}$을 포함해 완전제곱식 $-\\dfrac{1}{2}(x-7)^2 + \\dfrac{49}{2}$로 정리하는 단계.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_0_LT_X_LT_14"
    ],
    "integrationPattern": "NONE",
    "hold": "",
    "rpmPrimaryRecordId": "M3-RPM-052",
    "problemTypeKey": null,
    "templateKey": null
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 20,
    "score": 20,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프 종합 분석 및 평행이동 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "꼭짓점",
      "평행이동",
      "넓이"
    ],
    "content": "[서술형 1번] 아래의 이차함수 $y = ax^2 + bx + c$의 그래프를 보고 물음에 답하여라. (1)번 ~ (6)번. [총 20점]\n\n(1) 꼭짓점의 좌표를 구하여라. (3점)\n(2) 축의 방정식을 구하여라. (3점)\n(3) 최댓값 또는 최솟값을 구하여라. (3점)\n(4) $a, b, c$의 값을 구하여라. (풀이과정을 쓰시오.) (6점)\n(5) 위에 주어진 이차함수 $y = ax^2 + bx + c$의 그래프를 $x$축 방향으로 $5$만큼, $y$축 방향으로 $1$만큼 평행이동하면 점 $(4, k)$를 지난다. 이때 $k$의 값을 구하여라. (풀이과정을 쓰시오.) (3점)\n(6) 위에 주어진 이차함수 $y = ax^2 + bx + c$ 그래프의 $x \\ge -3$ 부분과 이 부분을 $x$축 방향으로 $4$만큼 평행이동한 그래프 및 $y = -4, \\; y = 5$로 둘러싸인 부분의 넓이를 구하여라. (풀이과정을 쓰시오.) (2점)",
    "choices": [],
    "answer": "(1) $(-3, -4)$, (2) $x = -3$, (3) $x = -3$일 때 최솟값 $-4$, (4) $a = 1, b = 6, c = 5$, (5) $k = 1$, (6) $36$",
    "solution": "(1) 그래프에서 꼭짓점의 좌표는 $(-3, -4)$이다.\n(2) 축의 방정식은 $x = -3$이다.\n(3) 그래프가 아래로 볼록하므로 $x = -3$일 때 최솟값 $-4$를 가진다. (최댓값은 없다.)\n(4) 꼭짓점이 $(-3, -4)$이므로 $y = a(x + 3)^2 - 4$로 놓고, 그래프가 $y$축과 만나는 점 $(0, 5)$를 대입하면\n$5 = a(0 + 3)^2 - 4 = 9a - 4$에서 $9a = 9$, 즉 $a = 1$이다.\n식을 전개하면 $y = (x + 3)^2 - 4 = x^2 + 6x + 5$이므로 $a = 1, b = 6, c = 5$이다.\n(5) $y = (x + 3)^2 - 4$의 그래프를 $x$축 방향으로 $5$만큼, $y$축 방향으로 $1$만큼 평행이동한 식은\n$y = (x + 3 - 5)^2 - 4 + 1 = (x - 2)^2 - 3$이다.\n이 그래프가 점 $(4, k)$를 지나므로 $k = (4 - 2)^2 - 3 = 4 - 3 = 1$이다.\n(6) $x \\ge -3$인 그래프를 $x$축 방향으로 $4$만큼 평행이동하였으므로 두 그래프 사이의 가로 방향 거리는 항상 $4$로 일정하다.\n두 직선 $y = -4$와 $y = 5$ 사이의 세로 길이는 $5 - (-4) = 9$이므로,\n둘러싸인 부분의 넓이는 밑변의 길이가 $4$이고 높이가 $9$인 직사각형의 넓이와 같은 $4 \\times 9 = 36$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_서울가산중_1학기_기말_중3_유사3_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면 꼭짓점의 아래로 볼록 포물선에서 꼭짓점·축·최솟값·방정식·평행이동 함숫값·등적변형 넓이까지 종합 평가한다.",
    "primaryMethod": "꼭짓점과 $y$절편으로 식을 세운 뒤 평행이동 공식과 등적변형(직사각형 넓이 환산)을 적용한다.",
    "decisiveStep": "평행이동된 곡선 영역을 가로 $4$, 세로 $9$인 직사각형 넓이 $36$으로 환산하는 단계.",
    "crossConceptKeys": [
      "CC_TRANSLATION_AREA_INVARIANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/19_서울가산중_1학기_기말_중3_유사3/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  }
];
