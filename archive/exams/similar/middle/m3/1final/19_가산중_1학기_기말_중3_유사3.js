window.examTitle = "19_가산중_1학기_기말_중3_유사3";
window.examDisplayTitle = "2019 가산중 1학기 기말고사 중3 수학 유사3";
window.examMeta = {
  "stem": "19_가산중_1학기_기말_중3_유사3",
  "sourceArchiveFile": "original/middle/m3/1final/19_가산중_1학기_기말_중3_수학.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2009",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "questionCount": 20,
  "totalScore": 100,
  "ans_seq": [
    1,
    4,
    4,
    5,
    3,
    2,
    1,
    2,
    4,
    1,
    3,
    4,
    3,
    3,
    2,
    1,
    5,
    5,
    2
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해를 이용한 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "인수분해",
      "두 근"
    ],
    "content": "이차방정식 $(3x + 6)(2x - 8) = 0$의 두 근을 $\\alpha, \\beta$ ($\\alpha < \\beta$)라 할 때, $2\\alpha + 3\\beta$의 값은? [5점]",
    "choices": [
      "$8$",
      "$4$",
      "$2$",
      "$-2$",
      "$-8$"
    ],
    "answer": "①",
    "solution": "$3x + 6 = 0$ 또는 $2x - 8 = 0$에서 $x = -2$ 또는 $x = 4$이다.\n$\\alpha < \\beta$이므로 $\\alpha = -2$, $\\beta = 4$이다.\n따라서 $2\\alpha + 3\\beta = 2(-2) + 3(4) = -4 + 12 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식의 곱으로 인수분해된 이차방정식의 두 근을 크기순으로 구분해 일차식의 값을 계산한다.",
    "primaryMethod": "각 일차식을 $0$으로 두어 두 근을 구하고 대소 조건에 따라 $\\alpha, \\beta$를 정한다.",
    "decisiveStep": "$\\alpha = -2, \\beta = 4$를 대소 조건에 맞게 대응시켜 $2\\alpha + 3\\beta$를 구하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ALPHA_LT_BETA"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 중근 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "중근",
      "완전제곱식"
    ],
    "content": "다음 〈보기〉의 이차방정식 중 중근을 가지는 것의 개수는? [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $x^2 - 10x + 25 = 0$<br>\nㄴ. $4x^2 + 4x + 1 = 0$<br>\nㄷ. $x^2 - 9 = 0$<br>\nㄹ. $x^2 + 6x = -9$<br>\nㅁ. $2x^2 - 8x + 4 = 0$\n</div>",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "④",
    "solution": "ㄱ. $(x - 5)^2 = 0$이므로 중근 $x = 5$를 가진다.\nㄴ. $(2x + 1)^2 = 0$이므로 중근 $x = -\\dfrac{1}{2}$을 가진다.\nㄷ. $(x + 3)(x - 3) = 0$이므로 서로 다른 두 근 $x = \\pm 3$을 가진다.\nㄹ. $x^2 + 6x + 9 = 0$, 즉 $(x + 3)^2 = 0$이므로 중근 $x = -3$을 가진다.\nㅁ. 양변을 $2$로 나누면 $x^2 - 4x + 2 = 0$이고 $(x - 2)^2 = 2$이므로 서로 다른 두 근을 가진다.\n따라서 중근을 가지는 것은 ㄱ, ㄴ, ㄹ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌변을 완전제곱식 꼴로 정리할 수 있는지 판별해 중근을 가지는 이차방정식의 개수를 센다.",
    "primaryMethod": "모든 항을 좌변으로 이항한 뒤 $(mx+n)^2=0$ 꼴이 되는지 확인한다.",
    "decisiveStep": "ㄹ을 이항해 완전제곱식으로 만들고, ㅁ은 $(x-2)^2=2$로 중근이 아님을 구별하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식과 일차방정식의 조건",
    "category": "이차방정식",
    "tags": [
      "일차방정식 조건",
      "이차항 계수",
      "등식 정리"
    ],
    "content": "등식 $(2x + 1)(2x - 3) = (a - 3)^2 x^2 + 2x - 1$이 $x$에 대한 일차방정식이 되도록 하는 모든 상수 $a$의 값의 곱은? [4점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$3$",
      "$5$",
      "$9$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하여 모든 항을 좌변으로 이항하면\n$4x^2 - 4x - 3 - (a - 3)^2 x^2 - 2x + 1 = 0$\n$\\{4 - (a - 3)^2\\}x^2 - 6x - 2 = 0$이다.\n$x$의 계수가 $-6 \\neq 0$이므로 이 식이 $x$에 대한 일차방정식이 되려면 $x^2$의 계수가 $0$이어야 한다.\n즉, $4 - (a - 3)^2 = 0$에서 $(a - 3)^2 = 4$이므로 $a - 3 = 2$ 또는 $a - 3 = -2$이다.\n따라서 $a = 5$ 또는 $a = 1$이고, 구하는 곱은 $5 \\times 1 = 5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변을 전개·이항하여 $x^2$의 계수가 $0$이고 $x$의 계수가 $0$이 아님을 확인한 뒤 모든 $a$의 곱을 구한다.",
    "primaryMethod": "좌변으로 모두 이항해 $x^2$과 $x$의 계수를 정리하고 $(a-3)^2=4$를 푼다.",
    "decisiveStep": "$x$의 계수 $-6 \\neq 0$을 확인하고 $a = 5, 1$을 모두 구해 곱하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근이 주어진 이차방정식",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "두 근",
      "계수 구하기"
    ],
    "content": "이차방정식 $4x^2 + ax + b = 0$의 두 근이 $-\\dfrac{1}{2}$, $\\dfrac{3}{2}$일 때, $2a - b$의 값은? (단, $a, b$는 상수) [4점]",
    "choices": [
      "$11$",
      "$7$",
      "$5$",
      "$-3$",
      "$-5$"
    ],
    "answer": "⑤",
    "solution": "두 근이 $-\\dfrac{1}{2}$, $\\dfrac{3}{2}$이고 $x^2$의 계수가 $4$인 이차방정식은\n$4\\left(x + \\dfrac{1}{2}\\right)\\left(x - \\dfrac{3}{2}\\right) = 0$이다.\n좌변을 정리하면 $(2x + 1)(2x - 3) = 4x^2 - 4x - 3 = 0$이므로 $a = -4$, $b = -3$이다.\n따라서 $2a - b = 2(-4) - (-3) = -8 + 3 = -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 형태의 두 근과 이차항의 계수 $4$를 이용해 이차방정식을 세우고 계수를 구한다.",
    "primaryMethod": "$4(x - \\alpha)(x - \\beta) = 0$을 전개하여 $a, b$를 구한다.",
    "decisiveStep": "$4\\left(x+\\frac{1}{2}\\right)\\left(x-\\frac{3}{2}\\right) = (2x+1)(2x-3)$으로 깔끔히 전개하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식을 이용한 이차방정식의 풀이",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "근의 공식",
      "소수 계수"
    ],
    "content": "이차방정식 $0.25x^2 + \\dfrac{1}{2}x - \\dfrac{1}{4} = 0$의 근이 $x = a \\pm \\sqrt{b}$일 때, $a^2 + b$의 값은? (단, $a, b$는 유리수) [4점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$0.25 = \\dfrac{1}{4}$이므로 방정식의 양변에 $4$를 곱하면 $x^2 + 2x - 1 = 0$이다.\n완전제곱식을 이용하면 $(x + 1)^2 = 2$이므로 $x = -1 \\pm \\sqrt{2}$이다.\n따라서 $a = -1$, $b = 2$이므로 $a^2 + b = (-1)^2 + 2 = 1 + 2 = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수와 분수가 섞인 계수를 정수로 정리한 뒤 무리근을 구해 $a^2+b$를 계산한다.",
    "primaryMethod": "양변에 $4$를 곱해 정수 계수 방정식으로 만든 후 근을 구한다.",
    "decisiveStep": "$x = -1 \\pm \\sqrt{2}$에서 $a=-1, b=2$를 정확히 대응시키는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 꼴로 변형하기",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "완전제곱식",
      "계수 비교"
    ],
    "content": "이차방정식 $4x^2 - 24x + 16 = 0$을 $(x - p)^2 = q$의 꼴로 고칠 때, $p^2 + q$의 값은? (단, $p, q$는 상수) [4점]",
    "choices": [
      "$22$",
      "$14$",
      "$11$",
      "$8$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$4x^2 - 24x + 16 = 0$의 양변을 $4$로 나누면 $x^2 - 6x + 4 = 0$이다.\n상수항을 이항하여 $x^2 - 6x = -4$로 두고, 양변에 $\\left(\\dfrac{-6}{2}\\right)^2 = 9$를 더하면\n$x^2 - 6x + 9 = -4 + 9$, 즉 $(x - 3)^2 = 5$이다.\n따라서 $p = 3$, $q = 5$이므로 $p^2 + q = 3^2 + 5 = 14$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수로 나눈 뒤 $(x-p)^2=q$ 꼴로 고쳐 부호에 유의하여 $p^2+q$를 구한다.",
    "primaryMethod": "양변을 $4$로 나누고 상수항을 이항하여 완전제곱식을 만든다.",
    "decisiveStep": "$(x - 3)^2 = 5$에서 $p = 3, q = 5$를 구하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 근과 식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 근",
      "식의 값",
      "제곱근"
    ],
    "content": "이차방정식 $x^2 - 4x - 16 = 0$의 한 근을 $a$라고 할 때, $\\sqrt{a(a - 4)} - \\dfrac{a^2 - 16}{a}$의 값은? [3점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$a$가 $x^2 - 4x - 16 = 0$의 근이므로 $a^2 - 4a - 16 = 0$이다.\n$a(a - 4) = a^2 - 4a = 16$이고, $a^2 - 16 = 4a$이다. (단, $x=0$은 근이 아니므로 $a \\neq 0$)\n따라서 $\\sqrt{a(a - 4)} - \\dfrac{a^2 - 16}{a} = \\sqrt{16} - \\dfrac{4a}{a} = 4 - 4 = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식에 근을 대입한 관계식 $a^2-4a=16$과 $a^2-16=4a$를 이용해 무리식과 분수식을 동시에 간단히 한다.",
    "primaryMethod": "주어진 방정식에서 $a(a-4)$와 $a^2-16$을 각각 수와 $4a$로 치환한다.",
    "decisiveStep": "$a^2 - 16 = 4a$를 대입해 $\\dfrac{a^2-16}{a} = 4$로 약분하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용 식 세우기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형",
      "식 세우기"
    ],
    "content": "세로의 길이가 가로의 길이보다 $3\\text{ m}$ 더 짧은 직사각형 모양의 화단이 있다. 가로의 길이를 $x\\text{ m}$라 하고, 세로의 길이를 $2\\text{ m}$만큼 늘였더니 화단의 넓이가 $56\\text{ m}^2$가 되었다. $x$를 구하는 이차방정식으로 옳은 것은? [5점]",
    "choices": [
      "$x^2 + x - 56 = 0$",
      "$x^2 - x - 56 = 0$",
      "$x^2 - 5x - 56 = 0$",
      "$x^2 - 3x - 56 = 0$",
      "$x^2 + 5x - 56 = 0$"
    ],
    "answer": "②",
    "solution": "처음 화단의 가로의 길이가 $x\\text{ m}$이므로 처음 세로의 길이는 $(x - 3)\\text{ m}$이다.\n세로의 길이를 $2\\text{ m}$만큼 늘이면 새로운 세로의 길이는 $(x - 3) + 2 = (x - 1)\\text{ m}$가 된다.\n넓이가 $56\\text{ m}^2$이므로 $x(x - 1) = 56$, 즉 $x^2 - x - 56 = 0$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장으로 주어진 길이 변형 조건을 식으로 나타내어 직사각형 넓이에 대한 이차방정식을 세운다.",
    "primaryMethod": "변형된 세로의 길이를 $(x-3)+2 = x-1$로 표현해 넓이 식을 세운다.",
    "decisiveStep": "세로가 $3$ 짧다가 $2$ 늘어나 $(x - 1)$이 됨을 정확히 표현하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용 수에 대한 문제",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "자연수",
      "잘못 계산한 문제"
    ],
    "content": "어떤 자연수를 제곱해야 할 것을 잘못하여 그 수에 $3$을 더한 뒤 $6$을 곱하였더니 원래 구하려고 했던 수보다 $9$만큼 작았다. 원래 구하려고 했던 수는? [4점]",
    "choices": [
      "$36$",
      "$49$",
      "$64$",
      "$81$",
      "$100$"
    ],
    "answer": "④",
    "solution": "어떤 자연수를 $x$라 하면 원래 구하려고 했던 수는 $x^2$이고, 잘못 계산한 수는 $6(x + 3)$이다.\n잘못 계산한 수가 원래 수보다 $9$만큼 작으므로\n$6(x + 3) = x^2 - 9$\n$x^2 - 6x - 27 = 0$\n$(x - 9)(x + 3) = 0$에서 $x$는 자연수이므로 $x = 9$이다.\n따라서 원래 구하려고 했던 수는 $x^2 = 9^2 = 81$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오계산 조건으로 이차방정식을 세워 자연수 $x$를 구한 뒤 최종 목표인 $x^2$을 구한다.",
    "primaryMethod": "어떤 자연수를 $x$로 놓고 등식 $6(x+3) = x^2 - 9$를 풀어 $x^2$을 계산한다.",
    "decisiveStep": "$x = 9$를 구한 뒤 답이 $x$가 아니라 $x^2 = 81$임을 놓치지 않는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "이차방정식의 활용 도형 넓이",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "정사각형",
      "넓이의 합"
    ],
    "content": "길이가 $28\\text{ cm}$인 끈을 두 도막으로 잘라서 정사각형 두 개를 만들었다. 만들어진 두 정사각형의 넓이의 합이 $29\\text{ cm}^2$일 때, 큰 정사각형의 한 변의 길이는? [3점]",
    "choices": [
      "$5\\text{ cm}$",
      "$4\\text{ cm}$",
      "$3\\text{ cm}$",
      "$2\\text{ cm}$",
      "$1\\text{ cm}$"
    ],
    "answer": "①",
    "solution": "두 정사각형 중 한 정사각형의 한 변의 길이를 $x\\text{ cm}$라 하면, 둘레의 합이 $28\\text{ cm}$이므로 두 정사각형의 한 변의 길이의 합은 $\\dfrac{28}{4} = 7\\text{ cm}$이다.\n따라서 다른 정사각형의 한 변의 길이는 $(7 - x)\\text{ cm}$이다.\n두 정사각형의 넓이의 합이 $29\\text{ cm}^2$이므로\n$x^2 + (7 - x)^2 = 29$\n$2x^2 - 14x + 49 = 29$\n$2x^2 - 14x + 20 = 0$, 즉 $x^2 - 7x + 10 = 0$\n$(x - 2)(x - 5) = 0$에서 $x = 2$ 또는 $x = 5$이다.\n두 정사각형의 한 변의 길이는 각각 $2\\text{ cm}$, $5\\text{ cm}$이므로 큰 정사각형의 한 변의 길이는 $5\\text{ cm}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "둘레의 합에서 두 정사각형의 한 변의 합이 7임을 도출하고 넓이의 합으로 이차방정식을 세워 큰 정사각형을 선택한다.",
    "primaryMethod": "한 변을 $x$, 다른 한 변을 $7 - x$로 놓고 $x^2 + (7-x)^2 = 29$를 푼다.",
    "decisiveStep": "두 해 $2, 5$가 각각 작은 정사각형과 큰 정사각형의 한 변임을 파악하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차방정식의 해와 이차함수의 꼭짓점",
    "category": "이차함수",
    "tags": [
      "이차방정식",
      "이차함수",
      "꼭짓점의 좌표"
    ],
    "content": "이차방정식 $x^2 - 5x - 6 = 0$의 두 해를 $a, b$ ($a < b$)라 할 때, 이차함수 $y = ax^2 + bx - 1$의 그래프의 꼭짓점의 좌표는? [4점]",
    "choices": [
      "$(-3, 8)$",
      "$(3, -8)$",
      "$(3, 8)$",
      "$(3, 10)$",
      "$(-3, -10)$"
    ],
    "answer": "③",
    "solution": "$x^2 - 5x - 6 = (x + 1)(x - 6) = 0$에서 $x = -1$ 또는 $x = 6$이다.\n$a < b$이므로 $a = -1$, $b = 6$이다.\n따라서 주어진 이차함수는 $y = -x^2 + 6x - 1$이고, 완전제곱식 꼴로 고치면\n$y = -(x^2 - 6x + 9 - 9) - 1 = -(x - 3)^2 + 8$이다.\n그러므로 꼭짓점의 좌표는 $(3, 8)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 해로 이차함수의 계수를 정한 뒤 표준형으로 고쳐 꼭짓점 좌표를 구한다.",
    "primaryMethod": "방정식을 인수분해해 $a, b$를 구하고 $y = a(x-p)^2+q$ 꼴로 변형한다.",
    "decisiveStep": "$a = -1$일 때 $-(x^2 - 6x + 9) + 9 - 1$의 부호를 정확히 처리하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 y=ax^2 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "볼록 방향",
      "그래프의 폭"
    ],
    "content": "다음 〈보기〉의 이차함수 중 그래프가 <b>위로 볼록</b>하고, 그래프의 폭이 이차함수 $y = 2x^2$의 그래프보다 <b>넓은</b> 것만을 있는 대로 고른 것은? [5점]\n\n<div style=\"border:1px solid #000; padding:10px; margin:8px 0;\">\nㄱ. $y = -3x^2$ &nbsp;&nbsp;&nbsp; ㄴ. $y = -\\dfrac{3}{2}x^2$ &nbsp;&nbsp;&nbsp; ㄷ. $y = \\dfrac{1}{2}x^2$<br>\nㄹ. $y = -x^2$ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ㅁ. $y = -\\dfrac{5}{2}x^2$\n</div>",
    "choices": [
      "ㄱ, ㅁ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ, ㅁ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "그래프가 위로 볼록하려면 $x^2$의 계수 $a$가 음수($a < 0$)이어야 한다.\n또한 그래프의 폭이 $y = 2x^2$의 그래프보다 넓으려면 $|a| < 2$이어야 한다.\nㄱ. $a = -3 < 0$, $|-3| = 3 > 2$ (폭이 좁다)\nㄴ. $a = -\\dfrac{3}{2} < 0$, $\\left|-\\dfrac{3}{2}\\right| = \\dfrac{3}{2} < 2$ (조건 만족)\nㄷ. $a = \\dfrac{1}{2} > 0$ (아래로 볼록)\nㄹ. $a = -1 < 0$, $|-1| = 1 < 2$ (조건 만족)\nㅁ. $a = -\\dfrac{5}{2} < 0$, $\\left|-\\dfrac{5}{2}\\right| = \\dfrac{5}{2} > 2$ (폭이 좁다)\n따라서 옳은 것은 ㄴ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $a$의 부호(볼록 방향)와 절댓값(그래프의 폭) 두 조건을 동시에 판별한다.",
    "primaryMethod": "$a < 0$과 $|a| < 2$를 모두 만족하는 식을 고른다.",
    "decisiveStep": "절댓값 $|a|$가 작을수록 폭이 넓어짐을 적용하여 $-2 < a < 0$인 것을 찾는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 x축 대칭",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x축 대칭",
      "함숫값"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 점 $(2, -12)$를 지난다. 이 그래프와 $x$축에 대하여 대칭인 그래프가 점 $(-3, k)$를 지날 때, $k$의 값은? [5점]",
    "choices": [
      "$-27$",
      "$-18$",
      "$27$",
      "$30$",
      "$36$"
    ],
    "answer": "③",
    "solution": "$y = ax^2$의 그래프가 점 $(2, -12)$를 지나므로 $-12 = a \\cdot 2^2 = 4a$에서 $a = -3$이다.\n즉, 이차함수 $y = -3x^2$의 그래프와 $x$축에 대하여 대칭인 그래프의 식은 $y = 3x^2$이다.\n이 그래프가 점 $(-3, k)$를 지나므로 $k = 3 \\times (-3)^2 = 27$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 점으로 $y=ax^2$의 식을 결정한 뒤 $x$축 대칭 식에 다른 점을 대입해 미지수를 구한다.",
    "primaryMethod": "점을 대입해 $a$를 구하고 $y=-ax^2$에 $(-3, k)$를 대입한다.",
    "decisiveStep": "$x$축 대칭 시 $y=ax^2$의 계수 부호가 반대가 됨을 적용하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프의 폭 비교",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "그래프의 폭",
      "절댓값"
    ],
    "content": "다음 이차함수의 그래프를 폭이 <b>좁은 것부터</b> 차례로 나열할 때, 두 번째에 오는 것은? [5점]",
    "choices": [
      "$y = -5x^2$",
      "$y = -2x^2$",
      "$y = \\dfrac{7}{2}x^2$",
      "$y = \\dfrac{3}{4}x^2$",
      "$y = -\\dfrac{1}{3}x^2$"
    ],
    "answer": "③",
    "solution": "이차함수 $y = ax^2$의 그래프는 $|a|$의 값이 클수록 폭이 좁아진다.\n각 이차함수의 $|a|$ 값을 비교하면 다음과 같다.\n$|-5| = 5$, $\\left|\\dfrac{7}{2}\\right| = 3.5$, $|-2| = 2$, $\\left|\\dfrac{3}{4}\\right| = 0.75$, $\\left|-\\dfrac{1}{3}\\right| = \\dfrac{1}{3}$\n따라서 폭이 좁은 것부터 차례로 나열하면 두 번째에 오는 것은 $y = \\dfrac{7}{2}x^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 이차함수에서 $x^2$ 계수의 절댓값 크기를 비교해 순서대로 나열한다.",
    "primaryMethod": "각 식의 $|a|$ 값을 구해 큰 순서대로 배열한다.",
    "decisiveStep": "$|-5| = 5$ 다음으로 $\\left|\\frac{7}{2}\\right| = 3.5$가 두 번째로 큼을 확인하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 함숫값과 미정계수",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "함숫값",
      "미정계수"
    ],
    "content": "이차함수 $f(x) = x^2 + ax - 4$에 대하여 $f(2) = 6$일 때, $f(-3)$의 값은? (단, $a$는 상수) [4점]",
    "choices": [
      "$-13$",
      "$-4$",
      "$4$",
      "$5$",
      "$14$"
    ],
    "answer": "②",
    "solution": "$f(2) = 2^2 + 2a - 4 = 2a$이고 $f(2) = 6$이므로 $2a = 6$, 즉 $a = 3$이다.\n따라서 $f(x) = x^2 + 3x - 4$이므로\n$f(-3) = (-3)^2 + 3(-3) - 4 = 9 - 9 - 4 = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 함숫값으로 일차항 계수를 먼저 구한 뒤 다른 $x$에 대한 함숫값을 계산한다.",
    "primaryMethod": "$f(2)=6$을 대입해 $a$를 결정하고 $f(-3)$을 계산한다.",
    "decisiveStep": "$a = 3$을 구해 $f(-3) = 9 - 9 - 4 = -4$로 음수 부호를 정확히 처리하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 그래프와 삼각형의 넓이",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "x절편",
      "삼각형의 넓이"
    ],
    "content": "이차함수 $y = ax^2 - 4ax$ ($a > 0$)의 그래프가 $x$축과 만나는 두 점을 각각 $\\mathrm{A, B}$라 하고 꼭짓점을 $\\mathrm{C}$라 하자. $\\triangle\\mathrm{ABC}$의 넓이가 $16$일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$y = ax^2 - 4ax$에서 $y = 0$을 대입하면 $ax(x - 4) = 0$이므로 $x = 0$ 또는 $x = 4$이다.\n따라서 $x$축과 만나는 두 점의 좌표는 $(0, 0)$, $(4, 0)$이므로 $\\overline{\\mathrm{AB}} = 4$이다.\n또, 식을 표준형으로 고치면 $y = a(x - 2)^2 - 4a$이므로 꼭짓점 $\\mathrm{C}$의 좌표는 $(2, -4a)$이다.\n$a > 0$이므로 $\\triangle\\mathrm{ABC}$의 높이는 $|-4a| = 4a$이다.\n$\\triangle\\mathrm{ABC}$의 넓이가 $16$이므로 $\\dfrac{1}{2} \\times 4 \\times 4a = 8a = 16$, 즉 $a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편과 꼭짓점의 좌표를 문자 $a$로 나타낸 뒤 주어진 삼각형의 넓이로부터 $a$를 역산한다.",
    "primaryMethod": "$x$축 교점의 거리와 꼭짓점의 $y$좌표를 이용해 넓이 식을 세운다.",
    "decisiveStep": "꼭짓점 $(2, -4a)$로부터 높이가 $4a$($a>0$)임을 구해 $8a = 16$을 푸는 단계.",
    "crossConceptKeys": [
      "CC_TRIANGLE_AREA"
    ],
    "conditionKeys": [
      "COND_A_POSITIVE"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "최댓값·최솟값과 이차함수의 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "이차함수의 식"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$의 그래프는 $x = 2$일 때 최솟값 $-6$을 가지고, 점 $(4, 2)$를 지난다. 이때 $a - b + c$의 값은? (단, $a, b, c$는 상수) [4점]",
    "choices": [
      "$-8$",
      "$-4$",
      "$4$",
      "$8$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$x = 2$일 때 최솟값 $-6$을 가지므로 꼭짓점의 좌표는 $(2, -6)$이고,\n이차함수의 식을 $y = a(x - 2)^2 - 6$으로 놓을 수 있다.\n이 그래프가 점 $(4, 2)$를 지나므로 $2 = a(4 - 2)^2 - 6 = 4a - 6$에서 $4a = 8$, 즉 $a = 2$이다.\n따라서 $y = 2(x - 2)^2 - 6 = 2x^2 - 8x + 2$이므로 $a = 2, b = -8, c = 2$이다.\n그러므로 $a - b + c = 2 - (-8) + 2 = 12$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값 조건으로 꼭짓점을 파악해 표준형을 세우고 지나는 한 점으로 식을 완성한다.",
    "primaryMethod": "$y = a(x - 2)^2 - 6$에 $(4, 2)$를 대입해 $a$를 구하고 전개한다.",
    "decisiveStep": "$a = 2, b = -8, c = 2$를 구한 뒤 $a - b + c$의 부호를 정확히 계산하는 단계.",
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 그래프가 지나는 사분면",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "사분면 조건"
    ],
    "content": "이차함수 $y = ax^2 + bx + c$는 최솟값이 $-4$이고, 그래프의 축의 방정식이 $x = -3$이다. 이 이차함수의 그래프가 제$4$사분면을 지나지 않을 때, 상수 $a$의 값의 범위는? [4점]",
    "choices": [
      "$a > \\dfrac{4}{9}$",
      "$0 < a \\le \\dfrac{4}{9}$",
      "$a \\ge \\dfrac{9}{4}$",
      "$a \\le \\dfrac{4}{9}$",
      "$a \\ge \\dfrac{4}{9}$"
    ],
    "answer": "⑤",
    "solution": "최솟값이 $-4$이고 축의 방정식이 $x = -3$이므로 $a > 0$이고 $y = a(x + 3)^2 - 4$이다.\n꼭짓점 $(-3, -4)$는 제$3$사분면에 있고 그래프가 아래로 볼록하므로,\n이 그래프가 제$4$사분면을 지나지 않으려면 $x = 0$일 때의 $y$좌표($y$절편)가 $0$ 이상이어야 한다.\n$x = 0$을 대입하면 $y = 9a - 4$이므로 $9a - 4 \\ge 0$, 즉 $a \\ge \\dfrac{4}{9}$이다.\n이는 $a > 0$을 만족하므로 구하는 범위는 $a \\ge \\dfrac{4}{9}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최솟값과 축의 위치로부터 그래프의 개형을 파악하고 제4사분면을 지나지 않을 y절편 경계 조건을 구한다.",
    "primaryMethod": "$y = a(x+3)^2 - 4$ ($a > 0$)에서 $y$절편 $9a - 4 \\ge 0$을 푼다.",
    "decisiveStep": "원점 $(0, 0)$을 지날 때는 제4사분면을 지나지 않으므로 등호가 포함됨을 판별하는 단계.",
    "crossConceptKeys": [
      "CC_Y_INTERCEPT_BOUNDARY"
    ],
    "conditionKeys": [
      "COND_NOT_QUADRANT_4"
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
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수의 최댓값·최솟값 활용",
    "category": "이차함수",
    "tags": [
      "이차함수",
      "최솟값",
      "두 수의 제곱의 합"
    ],
    "content": "합이 $12$인 두 수 $a$, $b$에 대하여 $a^2 + b^2$이 최소가 될 때, 그 최솟값은? [4점]",
    "choices": [
      "$64$",
      "$72$",
      "$80$",
      "$96$",
      "$144$"
    ],
    "answer": "②",
    "solution": "$a + b = 12$이므로 $b = 12 - a$이다.\n$a^2 + b^2 = a^2 + (12 - a)^2 = 2a^2 - 24a + 144$\n$= 2(a^2 - 12a + 36 - 36) + 144 = 2(a - 6)^2 + 72$이다.\n따라서 $a = 6$, $b = 6$일 때 $a^2 + b^2$의 최솟값은 $72$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 문자를 소거해 이차함수로 나타낸 뒤 완전제곱식으로 변형하여 최솟값을 구한다.",
    "primaryMethod": "$b = 12 - a$를 대입해 $a$에 대한 이차식의 최솟값을 구한다.",
    "decisiveStep": "$2a^2 - 24a + 144 = 2(a - 6)^2 + 72$로 표준형을 완성하는 단계.",
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "curriculum": "2015",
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
    "content": "[서술형 1번] 아래의 이차함수 $y = ax^2 + bx + c$의 그래프를 보고 물음에 답하여라. (1)번 ~ (6)번. [총 20점]\n\n(1) 꼭짓점의 좌표를 구하여라. (3점)\n(2) 축의 방정식을 구하여라. (3점)\n(3) 최댓값 또는 최솟값을 구하여라. (3점)\n(4) $a, b, c$의 값을 구하여라. (풀이과정을 쓰시오.) (6점)\n(5) 위에 주어진 이차함수 $y = ax^2 + bx + c$의 그래프를 $x$축 방향으로 $-1$만큼, $y$축 방향으로 $4$만큼 평행이동하면 점 $(3, k)$를 지난다. 이때 $k$의 값을 구하여라. (풀이과정을 쓰시오.) (3점)\n(6) 위에 주어진 이차함수 $y = ax^2 + bx + c$ 그래프의 $x \\ge 2$ 부분과 이 부분을 $x$축 방향으로 $3$만큼 평행이동한 그래프 및 $y = -3, \\; y = 5$로 둘러싸인 부분의 넓이를 구하여라. (풀이과정을 쓰시오.) (2점)",
    "choices": [],
    "answer": "(1) $(2, -3)$, (2) $x = 2$, (3) $x = 2$일 때 최솟값 $-3$, (4) $a = 2, b = -8, c = 5$, (5) $k = 9$, (6) $24$",
    "solution": "(1) 그래프에서 꼭짓점의 좌표는 $(2, -3)$이다.\n(2) 축의 방정식은 $x = 2$이다.\n(3) 그래프가 아래로 볼록하므로 $x = 2$일 때 최솟값 $-3$을 가진다. (최댓값은 없다.)\n(4) 꼭짓점이 $(2, -3)$이므로 $y = a(x - 2)^2 - 3$으로 놓고, 그래프가 $y$축과 만나는 점 $(0, 5)$를 대입하면\n$5 = a(0 - 2)^2 - 3 = 4a - 3$에서 $4a = 8$, 즉 $a = 2$이다.\n식을 전개하면 $y = 2(x - 2)^2 - 3 = 2(x^2 - 4x + 4) - 3 = 2x^2 - 8x + 5$이므로 $a = 2, b = -8, c = 5$이다.\n(5) $y = 2(x - 2)^2 - 3$의 그래프를 $x$축 방향으로 $-1$만큼, $y$축 방향으로 $4$만큼 평행이동한 식은\n$y = 2(x - 2 + 1)^2 - 3 + 4 = 2(x - 1)^2 + 1$이다.\n이 그래프가 점 $(3, k)$를 지나므로 $k = 2(3 - 1)^2 + 1 = 8 + 1 = 9$이다.\n(6) $x \\ge 2$인 그래프를 $x$축 방향으로 $3$만큼 평행이동하였으므로 두 그래프 사이의 가로 방향 거리는 항상 $3$으로 일정하다.\n두 직선 $y = -3$과 $y = 5$ 사이의 세로 길이는 $5 - (-3) = 8$이므로,\n둘러싸인 부분의 넓이는 밑변의 길이가 $3$이고 높이가 $8$인 직사각형의 넓이와 같은 $3 \\times 8 = 24$이다.",
    "questionPlan": {
      "mode": "ENGINE",
      "capability": "piecewise-polynomial-spike-v1",
      "planPath": "19_가산중_1학기_기말_중3_유사3_plans/q20-problem.plan.json"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록한 포물선 그래프에서 꼭짓점·축·최솟값·방정식을 모두 구하고, 평행이동한 식의 함숫값과 등적변형을 통한 곡선 영역 넓이까지 종합 평가한다.",
    "primaryMethod": "그래프의 꼭짓점과 $y$절편으로 식을 구한 뒤 평행이동 공식과 등적변형(직사각형 넓이 환산)을 적용한다.",
    "decisiveStep": "곡선으로 둘러싸인 도형을 평행이동의 성질로 가로 $3$, 세로 $8$인 직사각형의 넓이 $24$로 환산하는 단계.",
    "crossConceptKeys": [
      "CC_TRANSLATION_AREA_INVARIANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "hold": "",
    "image": "assets/images/19_가산중_1학기_기말_중3_유사3/q20-problem.svg",
    "rpmPrimaryRecordId": "M3-RPM-051",
    "problemTypeKey": null,
    "templateKey": null
  }
];
