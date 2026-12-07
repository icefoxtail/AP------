/* 23_팔마고_1학기_중간_고2_수학I_유사4 */
window.examTitle = "23_팔마고_1학기_중간_고2_수학I_유사4";
window.examDisplayTitle = "23_팔마고_1학기_중간_고2_수학I_유사4";
window.examMeta = {
  "stem": "23_팔마고_1학기_중간_고2_수학I_유사4",
  "sourceArchiveFile": "original/high/h2/1mid/23_팔마고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-12-02",
  "round": 4
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "$27^{-1} \\div \\left(\\frac{1}{3} \\times \\sqrt[3]{9}\\right)^{3}$의 값은?",
    "choices": [
      "$\\frac{1}{81}$",
      "$\\frac{1}{27}$",
      "$\\frac{1}{9}$",
      "$\\frac{1}{3}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "지수법칙을 적용하여 괄호 안의 거듭제곱을 먼저 계산하면\n$$\n\\begin{aligned}\n27^{-1} \\div \\left(\\frac{1}{3} \\times \\sqrt[3]{9}\\right)^{3} &= \\frac{1}{27} \\div \\left\\{\\left(\\frac{1}{3}\\right)^{3} \\times \\left(\\sqrt[3]{9}\\right)^{3}\\right\\} \\\\\n&= \\frac{1}{27} \\div \\left(\\frac{1}{27} \\times 9\\right) \\\\\n&= \\frac{1}{27} \\div \\frac{1}{3} = \\frac{1}{27} \\times 3 = \\frac{1}{9}\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근과 음의 지수의 나눗셈 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙으로 괄호를 전개해 분수 나눗셈을 수행하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙을 괄호에 분배하여 바로 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "괄호 전체의 세제곱을 분배해 (1/3)^3 × 9 = 1/3을 구하고 27^(-1)=1/27에서 나눈다.",
    "decisiveStep": "(1/3 × cbrt(9))^3 = 1/3임을 구해 1/27 ÷ 1/3 = 1/9를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음의 지수와 세제곱근의 거듭제곱 나눗셈 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "거듭제곱근"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-RATIO",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RATIO"
    ],
    "content": "실수 $a$에 대하여 $9^a = 7$일 때, $\\frac{3^a - 3^{-a}}{3^a + 3^{-a}}$의 값을 $\\frac{q}{p}$라 하자. $p + q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "분모와 분자에 각각 $3^a$을 곱하면\n$$\n\\begin{aligned}\n\\frac{3^a - 3^{-a}}{3^a + 3^{-a}} &= \\frac{3^{2a} - 1}{3^{2a} + 1} = \\frac{9^a - 1}{9^a + 1} \\\\\n&= \\frac{7 - 1}{7 + 1} = \\frac{6}{8} = \\frac{3}{4}\n\\end{aligned}\n$$\n이므로 $p = 4$, $q = 3$이다($4$와 $3$은 서로소).\n따라서 $p + q = 4 + 3 = 7$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 분수식의 변형 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모·분자에 3^a을 곱해 9^a = 7을 대입하면 즉시 풀린다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모에 3^a을 곱해 기약분수를 구하는 기본 유형이다.",
    "level": "중",
    "primaryMethod": "분모와 분자에 3^a을 곱해 9^a 꼴로 바꾼 뒤 9^a = 7을 대입한다.",
    "decisiveStep": "(9^a - 1)/(9^a + 1) = 6/8 = 3/4로 기약분수를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수 역수 분수식에 3^a을 곱해 조건 값을 대입하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "서로소",
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIG_DEF",
    "conceptClusterKey": "H15-M1-05-ARC-AREA",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIG_DEF",
      "H15-M1-05-ARC-AREA"
    ],
    "content": "반지름의 길이가 $9$이고 호의 길이가 $15\\pi$인 부채꼴의 중심각의 크기는?",
    "choices": [
      "$\\frac{2}{3}\\pi$",
      "$\\frac{3}{4}\\pi$",
      "$\\frac{4}{3}\\pi$",
      "$\\frac{3}{2}\\pi$",
      "$\\frac{5}{3}\\pi$"
    ],
    "answer": "⑤",
    "solution": "반지름의 길이가 $r = 9$, 호의 길이가 $l = 15\\pi$인 부채꼴의 중심각의 크기를 $\\theta$라 하면 $l = r\\theta$이므로\n$$\n\\theta = \\frac{l}{r} = \\frac{15\\pi}{9} = \\frac{5}{3}\\pi\n$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴 호의 길이 공식의 단순 대입 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "l = r*theta 공식 한 줄로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "l = rθ 공식에 두 값을 바로 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴의 호의 길이 공식 l = rθ에 r = 9, l = 15π를 대입해 θ를 구한다.",
    "decisiveStep": "θ = 15π / 9 = 5π/3을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "반지름과 호의 길이로 부채꼴 중심각을 구하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "길이"
      ],
      "goal": [
        "각"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOG",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOG",
      "H15-M1-02-COMMON-LOG"
    ],
    "content": "$\\frac{1}{4}\\log 2^n + \\frac{1}{8}\\log 25^n$이 정수가 되도록 하는 $60$ 이하의 자연수 $n$의 개수는?",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "로그의 성질을 이용하여 주어진 식을 간단히 하면\n$$\n\\begin{aligned}\n\\frac{1}{4}\\log 2^n + \\frac{1}{8}\\log 25^n &= \\frac{n}{4}\\log 2 + \\frac{2n}{8}\\log 5 \\\\\n&= \\frac{n}{4}(\\log 2 + \\log 5) = \\frac{n}{4}\\log 10 = \\frac{n}{4}\n\\end{aligned}\n$$\n이 값이 정수가 되려면 자연수 $n$이 $4$의 배수이어야 한다.\n$60$ 이하의 자연수 중 $4$의 배수는 $4, 8, 12, \\dots, 60$으로 모두 $15$개이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그의 성질을 이용한 정수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log 2 + log 5 = 1로 식을 n/4로 정리해 배수 개수를 세면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 계수를 맞춰 log 10 = 1을 끌어내는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "로그 성질로 식을 (n/4)(log 2 + log 5) = n/4로 정리한 뒤 60 이하 4의 배수를 센다.",
    "decisiveStep": "주어진 식이 n/4임을 이끌어내고 60/4 = 15를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "log 2 + log 5 = 1을 이용해 식을 유리수로 정리하고 배수 개수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "상용로그"
      ],
      "condition": [
        "정수",
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOG",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-APP",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOG",
      "H15-M1-02-COMMON-LOG-APP"
    ],
    "content": "외부 자극의 세기를 $I$, 감각의 세기를 $S$라고 하면\n$$S = k\\log I \\quad (k\\text{는 상수})$$\n인 관계가 성립한다고 한다. 어느 자극의 세기가 $250$일 때 감각의 세기가 $1.2$라고 하면, 이 자극의 세기가 $25$일 때 감각의 세기는 얼마인가? (단, $\\log 2.5 = 0.4$로 계산한다.)",
    "choices": [
      "$0.65$",
      "$0.7$",
      "$0.75$",
      "$0.8$",
      "$0.85$"
    ],
    "answer": "②",
    "solution": "$I = 250$일 때 $S = 1.2$이므로\n$$\n\\begin{aligned}\n1.2 &= k\\log 250 = k(\\log 2.5 + \\log 100) \\\\\n&= k(0.4 + 2) = 2.4k\n\\end{aligned}\n$$\n에서 $k = \\frac{1.2}{2.4} = 0.5$이다.\n따라서 $I = 25$일 때 감각의 세기 $S$는\n$$\n\\begin{aligned}\nS &= 0.5 \\log 25 = 0.5(\\log 2.5 + \\log 10) \\\\\n&= 0.5(0.4 + 1) = 0.5 \\times 1.4 = 0.7\n\\end{aligned}\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 실생활 관계식 대입 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수 k를 구해 I=25에 대입하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 조건을 차례로 대입해 상수 k와 함숫값을 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "log 250 = 2.4로부터 k = 0.5를 구하고, S = 0.5 log 25를 계산한다.",
    "decisiveStep": "log 250 = 2 + log 2.5 = 2.4를 이용해 k = 0.5를 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상용로그 실생활 식에서 비례상수 k를 구해 다른 자극 세기의 값을 찾는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "상용로그"
      ],
      "condition": [
        "상수"
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIG_DEF",
    "conceptClusterKey": "H15-M1-05-TRIG-VALUES",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIG_DEF",
      "H15-M1-05-TRIG-VALUES"
    ],
    "content": "$\\sin\\left(-\\frac{5}{6}\\pi\\right) + \\cos\\left(-\\frac{2}{3}\\pi\\right) + \\tan\\frac{5}{4}\\pi$의 값은?",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "각각의 삼각함수의 값을 구하면\n$$\n\\begin{aligned}\n\\sin\\left(-\\frac{5}{6}\\pi\\right) &= -\\sin\\frac{5}{6}\\pi = -\\sin\\left(\\pi - \\frac{\\pi}{6}\\right) = -\\sin\\frac{\\pi}{6} = -\\frac{1}{2}, \\\\\n\\cos\\left(-\\frac{2}{3}\\pi\\right) &= \\cos\\frac{2}{3}\\pi = \\cos\\left(\\pi - \\frac{\\pi}{3}\\right) = -\\cos\\frac{\\pi}{3} = -\\frac{1}{2}, \\\\\n\\tan\\frac{5}{4}\\pi &= \\tan\\left(\\pi + \\frac{\\pi}{4}\\right) = \\tan\\frac{\\pi}{4} = 1\n\\end{aligned}\n$$\n이므로\n$$\n\\left(-\\frac{1}{2}\\right) + \\left(-\\frac{1}{2}\\right) + 1 = 0\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 각 변환과 특수각 값 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 항의 특수각 값을 각각 구해 더하면 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환 공식을 바로 적용하면 특수각 값으로 계산되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "음각 공식과 π±θ 변환 공식을 적용해 특수각 삼각함수 값을 합산한다.",
    "decisiveStep": "sin(-5π/6)=-1/2, cos(-2π/3)=-1/2, tan(5π/4)=1을 정확히 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "각 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음각과 사분면 각 변환을 이용한 특수각 삼각함수 계산 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "각"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H15-M1-03-EXP-MAXMIN",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION",
      "H15-M1-03-EXP-MAXMIN"
    ],
    "content": "$a > 0$, $a \\ne 1$인 상수 $a$에 대하여 정의역이 $\\{x \\mid 1 \\le x \\le 2\\}$인 함수 $y = a^x + 2$의 최댓값이 $\\frac{7}{3}$일 때, 최솟값은?",
    "choices": [
      "$\\frac{13}{9}$",
      "$\\frac{16}{9}$",
      "$\\frac{17}{9}$",
      "$\\frac{19}{9}$",
      "$\\frac{20}{9}$"
    ],
    "answer": "④",
    "solution": "(i) $a > 1$일 때: $y = a^x + 2$는 증가함수이므로 $x = 2$에서 최댓값을 갖는다.\n$a^2 + 2 = \\frac{7}{3}$에서 $a^2 = \\frac{1}{3}$이 되어 $a > 1$에 모순이다.\n(ii) $0 < a < 1$일 때: $y = a^x + 2$는 감소함수이므로 $x = 1$에서 최댓값을 갖는다.\n$a^1 + 2 = \\frac{7}{3}$에서 $a = \\frac{1}{3}$이고 $0 < \\frac{1}{3} < 1$을 만족한다.\n따라서 함수 $y = \\left(\\frac{1}{3}\\right)^x + 2$는 $x = 2$에서 최솟값을 가지므로\n$$\n\\left(\\frac{1}{3}\\right)^2 + 2 = \\frac{1}{9} + 2 = \\frac{19}{9}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 범위에 따른 지수함수의 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a > 1과 0 < a < 1 두 경우로 나누어 판정하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑의 두 범위를 모두 확인해 모순을 제거하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "밑 a > 1과 0 < a < 1로 나누어 최댓값 조건으로부터 a = 1/3을 확정하고 x=2에서 최솟값을 구한다.",
    "decisiveStep": "a > 1이면 a^2 = 1/3로 모순이므로 0 < a < 1에서 a = 1/3임을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대와 최소",
      "l4": "미정계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "밑의 조건을 분류해 지수함수의 최댓값으로부터 최솟값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "CASES_BASE_LT1_GT1"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "정의역",
        "최댓값"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "증가감소"
      ],
      "condition": [
        "상수"
      ]
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H15-M1-03-EXP-EQ",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION",
      "H15-M1-03-EXP-EQ"
    ],
    "content": "$y = \\log_3(x + 2)$의 역함수를 $g(x)$라 할 때, 방정식 $g(2x) + g(x + 2) - 248 = 0$의 실수해를 $\\beta$라 하자. $g(\\beta)$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "$y = \\log_3(x + 2)$에서 $x$와 $y$를 바꾸면 $x = \\log_3(y + 2)$이므로\n$$\n3^x = y + 2 \\implies g(x) = 3^x - 2\n$$\n이다. 이를 방정식에 대입하면\n$$\n(3^{2x} - 2) + (3^{x+2} - 2) - 248 = 0\n$$\n$t = 3^x$ ($t > 0$)이라 놓으면\n$$\nt^2 + 9t - 252 = 0 \\implies (t - 12)(t + 21) = 0\n$$\n$t > 0$이므로 $t = 3^{\\beta} = 12$이다.\n따라서 $g(\\beta) = 3^{\\beta} - 2 = 12 - 2 = 10$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 역함수와 지수방정식 치환 풀이 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 g(x)를 구한 뒤 t=3^x 치환 이차방정식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수를 직접 구한 뒤 지수방정식으로 연결하고 g(β)까지 계산하는 표준 중상 문항이다.",
    "level": "중",
    "primaryMethod": "로그함수의 역함수 g(x) = 3^x - 2를 구해 대입하고 t = 3^x로 치환해 이차방정식을 푼다.",
    "decisiveStep": "t^2 + 9t - 252 = (t-12)(t+21) = 0에서 3^β = 12를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "역함수와 치환형 지수방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그함수의 역함수를 지수함수로 구해 치환형 지수방정식을 푸는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "로그함수",
        "역함수",
        "방정식"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "역함수",
        "치환"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H15-M1-04-LOG-TRANSFORM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION",
      "H15-M1-04-LOG-TRANSFORM"
    ],
    "content": "다음 중 로그함수 $y = -\\log_4(7 - x) + 2$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "정의역은 $\\{x \\mid x < 7\\}$이다.",
      "그래프는 점 $(6, 2)$를 지난다.",
      "그래프는 $y = \\log_4 x$의 그래프를 평행이동하면 겹쳐진다.",
      "그래프의 점근선의 방정식은 $x = 7$이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "③",
    "solution": "$y = -\\log_4(7 - x) + 2 = -\\log_4(-(x - 7)) + 2$에서\n① 진수 조건 $7 - x > 0$이므로 정의역은 $\\{x \\mid x < 7\\}$이다. (참)\n② $x = 6$을 대입하면 $y = -\\log_4 1 + 2 = 2$이므로 점 $(6, 2)$를 지난다. (참)\n③ $y = \\log_4 x$의 그래프를 원점에 대하여 대칭이동($x \\to -x$, $y \\to -y$)한 후 $x$축 방향으로 $7$, $y$축 방향으로 $2$만큼 평행이동해야 겹쳐진다. 평행이동만으로는 겹쳐지지 않는다. (거짓)\n④ 진수가 $0$이 되는 직선 $x = 7$이 점근선이다. (참)\n⑤ $x$가 증가하면 $7 - x$는 감소하고, 밑이 $4 > 1$이므로 $\\log_4(7 - x)$는 감소하며, 따라서 $-\\log_4(7 - x) + 2$는 증가한다. (참)\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 정의역, 점근선, 대칭·평행이동 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 선지의 참·거짓을 식의 변환으로 확인하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그함수의 대칭·평행이동과 증감을 모두 점검하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "y = -log_4(-(x-7)) + 2를 원점 대칭이동과 평행이동의 결합으로 해석해 각 성질을 판별한다.",
    "decisiveStep": "부호 반전이 두 번 들어가 평행이동만으로는 y = log_4 x와 겹쳐지지 않음을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프와 성질",
      "l4": "평행이동과 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "대칭이동이 포함된 로그함수의 성질 옳고 그름을 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "평행이동",
        "대칭이동"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIG_DEF",
    "conceptClusterKey": "H15-M1-05-TERMINAL-RAY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIG_DEF",
      "H15-M1-05-TERMINAL-RAY"
    ],
    "content": "양수 $\\theta$가 다음 조건을 만족시킨다.\n\n\n(가) $\\sin\\theta\\cos\\theta > 0$, $\\sin\\theta\\tan\\theta < 0$\n(나) 좌표평면에서 각 $\\theta$를 나타내는 동경과 $7\\theta$를 나타내는 동경이 서로 $y$축에 대하여 대칭이다.\n\n\n$\\theta$의 최솟값을 $\\alpha$라 할 때, $\\sin\\alpha \\times \\cos\\alpha$의 값은? (단, 좌표평면에서 시초선은 원점에서 $x$축의 양의 방향으로 정한다.)",
    "choices": [
      "$-\\frac{\\sqrt{2}}{4}$",
      "$-\\frac{1}{4}$",
      "$\\frac{\\sqrt{2}}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{\\sqrt{2}}{2}$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $\\sin\\theta\\tan\\theta = \\frac{\\sin^2\\theta}{\\cos\\theta} < 0$이므로 $\\cos\\theta < 0$이다.\n또 $\\sin\\theta\\cos\\theta > 0$이므로 $\\sin\\theta < 0$이다. 따라서 $\\theta$는 제$3$사분면의 각이다.\n조건 (나)에서 두 동경이 $y$축에 대하여 대칭이므로\n$$\n\\theta + 7\\theta = (2k + 1)\\pi \\quad (k\\text{는 정수}) \\implies \\theta = \\frac{2k + 1}{8}\\pi\n$$\n$\\theta$가 제$3$사분면의 각이므로 어떤 정수 $m$에 대하여 $2m\\pi + \\pi < \\theta < 2m\\pi + \\frac{3}{2}\\pi$이고, 양수 $\\theta$ 중 최솟값은 $2m = 0$일 때 $\\pi < \\frac{2k + 1}{8}\\pi < \\frac{3}{2}\\pi$, 즉 $8 < 2k + 1 < 12$에서 나온다.\n홀수 $2k + 1 \\in \\{9, 11\\}$ 중 최솟값은 $2k + 1 = 9$일 때 $\\alpha = \\frac{9}{8}\\pi$이다.\n따라서\n$$\n\\begin{aligned}\n\\sin\\alpha \\times \\cos\\alpha &= \\sin\\left(\\pi + \\frac{\\pi}{8}\\right)\\cos\\left(\\pi + \\frac{\\pi}{8}\\right) \\\\\n&= \\sin\\frac{\\pi}{8}\\cos\\frac{\\pi}{8} = \\frac{1}{2}\\sin\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{4}\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 부호 판별과 동경의 y축 대칭 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제3사분면 판정 후 8θ=(2k+1)π와 배각(1/2 sin(π/4)) 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분면 판정, 동경 대칭 일반각, 그리고 π/8 각의 곱 계산까지 결합된 중상 문항이다.",
    "level": "중",
    "primaryMethod": "부호 조건으로 제3사분면을 확정하고 y축 대칭 식 8θ=(2k+1)π에서 최솟값 α=9π/8을 구한다.",
    "decisiveStep": "sin(9π/8)cos(9π/8) = sin(π/8)cos(π/8) = (1/2)sin(π/4) = sqrt(2)/4를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "동경의 위치 관계",
      "l4": "사분면 판별과 동경의 대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "부호 조건으로 사분면을 정하고 y축 대칭 동경의 최솟값에 대해 sin·cos 곱을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부등식",
        "삼각함수",
        "일반각"
      ],
      "goal": [
        "최솟값",
        "식의값"
      ],
      "method": [
        "일반각",
        "대칭이동"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIG_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG-INTERSECT",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIG_GRAPH",
      "H15-M1-06-TRIG-INTERSECT"
    ],
    "content": "$0 \\le x \\le 2$에서 함수 $y = \\tan\\pi x$의 그래프와 직선 $y = -\\frac{15}{4}x + n$이 서로 다른 세 점에서 만나도록 하는 자연수 $n$의 최댓값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "구간 $[0, 2]$에서 함수 $y = \\tan\\pi x$의 그래프는 점근선 $x = \\frac{1}{2}$, $x = \\frac{3}{2}$에 의해 다음 세 부분으로 나뉜다.\n(i) $0 \\le x < \\frac{1}{2}$: $(0, 0)$에서 출발해 $+\\infty$로 증가한다.\n(ii) $\\frac{1}{2} < x < \\frac{3}{2}$: $-\\infty$에서 $+\\infty$까지 모든 실수 값을 가지며 증가한다.\n(iii) $\\frac{3}{2} < x \\le 2$: $-\\infty$에서 증가하여 $(2, 0)$에서 끝난다.\n\n\n기울기가 $-\\frac{15}{4} < 0$인 직선 $y = -\\frac{15}{4}x + n$은 감소하므로 각 구간에서 $y = \\tan\\pi x$와 최대 한 점에서 만난다.\n따라서 세 점에서 만나려면 세 구간 모두에서 한 점씩 만나야 한다.\n- 구간 (ii)에서는 항상 한 점에서 만난다.\n- 구간 (i)에서 만나려면 $x = 0$에서의 직선의 $y$좌표가 $0$ 이상이어야 하므로 $n \\ge 0$이다.\n- 구간 (iii)에서 만나려면 $x = 2$에서의 직선의 $y$좌표가 $0$ 이하이어야 하므로\n$$\n-\\frac{15}{4} \\times 2 + n \\le 0 \\implies n \\le \\frac{15}{2} = 7.5\n$$\n따라서 자연수 $n$은 $1, 2, \\dots, 7$이므로 최댓값은 $7$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트함수 그래프와 직선의 교점 개수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TAN_LINE_INTERSECTION",
      "domain": "[0, 2]",
      "elements": [
        "y = tan(πx) 세 가지(0<=x<1/2, 1/2<x<3/2, 3/2<x<=2)",
        "점근선 x=1/2, x=3/2",
        "직선 y = -15/4 x + 7 및 경계 x=2 점 (2, 0)"
      ],
      "reason": "탄젠트함수의 세 구간별 치역과 음수 기울기 직선의 양 끝점 함숫값 부등식을 시각화한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선으로 나뉜 세 구간과 끝점 조건을 정확히 분석해야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "y = tan(πx)의 세 구간에서 기울기 음수인 직선이 각각 만날 끝점 부등식 n >= 0과 -15/2 + n <= 0을 세운다.",
    "decisiveStep": "x = 2에서 직선의 y좌표가 0 이하(-15/2 + n <= 0)여야 세 번째 가지와 만남을 판단하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "탄젠트함수의 그래프",
      "l4": "교점의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "유한구간에서 탄젠트함수 그래프와 일차함수가 세 점에서 만날 y절편 최댓값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "교점"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "그래프",
        "부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIG_GRAPH",
    "conceptClusterKey": "H15-M1-06-SIN-COEFF",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIG_GRAPH",
      "H15-M1-06-SIN-COEFF"
    ],
    "content": "함수 $y = a\\sin bx + c$ ($a > 0$, $b > 0$)의 그래프에서 서로 이웃한 두 최고점은 $y = 4$에서 $x = \\frac{\\pi}{6}$과 $x = \\frac{5}{6}\\pi$에 있고, 그 사이의 최저점은 $y = -2$에서 $x = \\frac{\\pi}{2}$에 있을 때, 세 상수 $a, b, c$에 대하여 $a + b + c$의 값은?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$a > 0$이므로 함수 $y = a\\sin bx + c$의 최댓값은 $a + c$, 최솟값은 $-a + c$이다.\n$$\n\\begin{cases} a + c = 4 \\\\ -a + c = -2 \\end{cases}\n$$\n두 식을 더하면 $2c = 2$에서 $c = 1$, $a = 3$이다.\n또 두 최고점 $x = \\frac{\\pi}{6}$과 $x = \\frac{5}{6}\\pi$ 사이의 거리가 한 주기이므로 주기 $T$는\n$$\nT = \\frac{5}{6}\\pi - \\frac{\\pi}{6} = \\frac{2}{3}\\pi\n$$\n$b > 0$이므로 $\\frac{2\\pi}{b} = \\frac{2}{3}\\pi$에서 $b = 3$이다.\n따라서 $a + b + c = 3 + 3 + 1 = 7$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "최고점 간격과 높이를 발문에 명시했으며, 수치 그래프는 정답을 드러내므로 발문에서 제외한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SIN_GRAPH_PARAMS",
      "domain": "[0, pi]",
      "elements": [
        "곡선 y = 3sin(3x) + 1",
        "최고점 (π/6, 4), (5π/6, 4)",
        "최저점 (π/2, -2)",
        "y=4, y=-2 점선 안내선"
      ],
      "reason": "풀이로 얻은 그래프를 해설에서만 보여 준다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진폭, 평행이동, 주기를 그래프의 극점 좌표에서 읽어내는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "최댓값 a+c=4, 최솟값 -a+c=-2로 a, c를 구하고 두 극대점 x좌표 차 2π/3으로 b=3을 결정한다.",
    "decisiveStep": "두 최고점 사이의 거리 5π/6 - π/6 = 2π/3이 주기 2π/b임을 파악하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "사인함수의 그래프",
      "l4": "최대최소와 주기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "그래프의 최고점과 최저점 좌표로부터 y=a sin(bx)+c의 미정계수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "그래프"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "주기",
        "연립방정식"
      ],
      "condition": [
        "양수",
        "상수"
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG-INEQ-GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ-GRAPH"
    ],
    "content": "그림과 같이 아래로 볼록한 이차함수 $y = f(x)$의 그래프의 $x$절편은 $-5, 5$이고, 증가하는 일차함수 $y = g(x)$의 그래프의 $x$절편은 $\\frac{1}{2}$이며, 두 그래프의 교점의 $x$좌표는 $-4, 6$이다. 부등식 $\\log_4 f\\left(\\frac{x}{4}\\right) \\le \\log_4 g\\left(\\frac{x}{4}\\right)$를 만족시키는 정수 $x$의 개수는?<br>※ 위치 관계를 나타낸 개형이며 그림의 길이 비율은 사용하지 않는다.",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$t = \\frac{x}{4}$라 놓으면 부등식은 $\\log_4 f(t) \\le \\log_4 g(t)$이다.\n진수 조건과 밑이 $4 > 1$인 로그의 증가성에 의해\n$$\n0 < f(t) \\le g(t)\n$$\n를 만족시켜야 한다.\n(i) $f(t) > 0$: 아래로 볼록한 이차함수 $f(t)$의 $x$절편이 $-5, 5$이므로 $t < -5$ 또는 $t > 5$이다.\n(ii) $f(t) \\le g(t)$: 두 그래프의 교점의 $x$좌표가 $-4, 6$이고 $f$가 아래로 볼록하므로 $-4 \\le t \\le 6$이다.\n두 조건을 동시에 만족시키는 $t$의 범위는\n$$\n5 < t \\le 6 \\implies 5 < \\frac{x}{4} \\le 6 \\implies 20 < x \\le 24\n$$\n따라서 정수 $x$는 $21, 22, 23, 24$의 $4$개이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_팔마고_1학기_중간_고2_수학I_유사4/q13-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_팔마고_1학기_중간_고2_수학I_유사4/q13-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x/4 치환과 진수 조건, 그래프 영역 해석이 함께 요구되는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "t=x/4 치환 후 진수 조건 f(t)>0과 대소 관계 f(t)<=g(t)의 공통 범위를 그래프에서 읽어 정수 x를 센다.",
    "decisiveStep": "f(t) > 0과 -4 <= t <= 6의 교집합이 5 < t <= 6임을 포착하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "그래프를 이용한 부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "CONDITION_LOG_DOMAIN"
    ],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "이차함수",
        "일차함수",
        "부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "그래프",
        "치환"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-025",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
    "image": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사4/q13-problem.svg",
    "imageAlt": "포물선은 가로축의 마이너스 5와 5에서 만나고, 오름 직선은 2분의 1에서 만난다. 두 그래프는 가로 좌표가 마이너스 4와 6인 점에서 만난다. 높이는 비례를 뜻하지 않는다.",
    "imageSize": "full",
    "solutionImage": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사4/q13-solution.svg",
    "solutionImageAlt": "첫 줄에서 마이너스 5와 5는 열린 점이고, 둘째 줄의 마이너스 4와 6은 닫힌 점이다. 공통구간은 5를 빼고 6을 포함한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOG",
    "conceptClusterKey": "H15-M1-02-LOG-AMGM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOG",
      "H15-M1-02-LOG-AMGM"
    ],
    "content": "세 양수 $a, b, c$가 다음 조건을 만족시킨다.\n\n\n(가) $\\sqrt{a} = \\sqrt[3]{b} = \\sqrt[4]{c}$\n(나) $\\log_4 \\frac{ab}{c} = 2$\n\n\n$1$보다 큰 실수 $m, n$이 $\\log_4 a \\times \\log_m b \\times \\log_n c = 3$을 만족시킬 때, $\\log_4 mn$의 최솟값은?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 $\\sqrt{a} = \\sqrt[3]{b} = \\sqrt[4]{c} = k$ ($k > 0$)라 하면\n$$\na = k^2, \\quad b = k^3, \\quad c = k^4\n$$\n이다. 조건 (나)에 대입하면\n$$\n\\log_4 \\frac{k^2 \\cdot k^3}{k^4} = \\log_4 k = 2 \\implies k = 4^2 = 16\n$$\n이므로 $a = 4^4$, $b = 4^6$, $c = 4^8$이다.\n밑변환 공식에 의해\n$$\n\\begin{aligned}\n\\log_4 a \\times \\log_m b \\times \\log_n c &= 4 \\times \\frac{\\log_4 4^6}{\\log_4 m} \\times \\frac{\\log_4 4^8}{\\log_4 n} \\\\\n&= \\frac{4 \\times 6 \\times 8}{\\log_4 m \\cdot \\log_4 n} = \\frac{192}{\\log_4 m \\cdot \\log_4 n} = 3\n\\end{aligned}\n$$\n이므로 $\\log_4 m \\cdot \\log_4 n = 64$이다.\n$m > 1$, $n > 1$이므로 $\\log_4 m > 0$, $\\log_4 n > 0$이다. 산술평균과 기하평균의 관계에 의해\n$$\n\\log_4 mn = \\log_4 m + \\log_4 n \\ge 2\\sqrt{\\log_4 m \\cdot \\log_4 n} = 2\\sqrt{64} = 16\n$$\n(등호는 $\\log_4 m = \\log_4 n = 8$, 즉 $m = n = 4^8$일 때 성립)\n따라서 $\\log_4 mn$의 최솟값은 $16$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연비 지수 조건, 로그 밑변환, 산술-기하 평균 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k 치환으로 a, b, c를 4의 거듭제곱으로 나타낸 뒤 산술-기하 부등식으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "연비 k 치환, 밑변환 곱, 산술-기하 평균의 등호 조건까지 확인해야 하는 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "k 치환으로 a=4^4, b=4^6, c=4^8을 구한 뒤 밑변환으로 log_4 m · log_4 n = 64를 얻어 산술-기하 평균을 적용한다.",
    "decisiveStep": "log_4 m · log_4 n = 64로부터 log_4(mn) >= 2*sqrt(64) = 16을 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 밑의 변환",
      "l4": "산술·기하 평균과의 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 등식 조건을 밑변환과 산술·기하 평균으로 연결해 최솟값을 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "로그",
        "등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "밑변환",
        "산술기하평균"
      ],
      "condition": [
        "양수",
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H15-M1-04-LOG-QUAD-MAXMIN",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION",
      "H15-M1-04-LOG-QUAD-MAXMIN"
    ],
    "content": "정의역이 $\\{x \\mid 1 \\le x \\le 64\\}$인 함수 $y = (\\log_2 x)\\left(\\log_{\\frac{1}{2}} x\\right) + 4\\log_2 x + 6$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값은?",
    "choices": [
      "$16$",
      "$14$",
      "$12$",
      "$10$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$t = \\log_2 x$라 놓으면 $1 \\le x \\le 64$에서 $0 \\le t \\le 6$이다.\n또 $\\log_{\\frac{1}{2}} x = -\\log_2 x = -t$이므로\n$$\n\\begin{aligned}\ny &= t(-t) + 4t + 6 \\\\\n&= -t^2 + 4t + 6 = -(t - 2)^2 + 10\n\\end{aligned}\n$$\n$0 \\le t \\le 6$에서 꼭짓점 $t = 2$일 때 최댓값 $M = 10$을 갖고, 축에서 가장 먼 $t = 6$일 때 최솟값 $m = -(6 - 2)^2 + 10 = -6$을 갖는다.\n따라서 $M - m = 10 - (-6) = 16$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 이차식 치환형 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "t = log_2 x in [0, 6] 치환 후 이차함수의 최댓값과 최솟값을 구하면 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 변환 후 제한된 범위에서의 이차함수 최대·최소를 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "t = log_2 x (0 <= t <= 6)로 치환하고 log_{1/2} x = -t를 대입해 이차함수의 최대·최소를 구한다.",
    "decisiveStep": "y = -(t-2)^2 + 10 (0 <= t <= 6)에서 M = 10, m = -6을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대와 최소",
      "l4": "이차함수 꼴 치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "log_{1/2}x = -log_2 x 변환과 제한된 범위의 이차함수 최대·최소 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "정의역"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "치환",
        "완전제곱식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H15-M1-03-EXP-ABS-GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION",
      "H15-M1-03-EXP-ABS-GRAPH"
    ],
    "content": "함수 $y = \\log_{\\frac{1}{4}}(4x - t)$의 그래프와 직선 $x = 3$이 한 점에서 만나고, 함수 $y = |4^{-x} - t|$의 그래프와 직선 $y = 3$이 두 점에서 만나도록 하는 모든 정수 $t$의 값의 합은?",
    "choices": [
      "$54$",
      "$60$",
      "$66$",
      "$72$",
      "$78$"
    ],
    "answer": "②",
    "solution": "첫째, 함수 $y = \\log_{\\frac{1}{4}}(4x - t)$의 그래프와 직선 $x = 3$이 한 점에서 만나려면 $x = 3$이 정의역에 속해야 하므로\n$$\n4 \\cdot 3 - t > 0 \\implies t < 12\n$$\n둘째, 함수 $y = |4^{-x} - t|$의 그래프는 지수함수 $y = 4^{-x} - t$ (점근선 $y = -t$, 감소함수, 치역 $(-t, +\\infty)$)의 $x$축 아래 부분을 꺾어 올린 것이다.\n- $t \\le 0$이면 $4^{-x} - t > 0$이므로 $y = 4^{-x} - t$는 순감소하며 직선 $y = 3$과 최대 한 점에서 만난다.\n- $t > 0$이면 꺾여 올라간 점근선이 $y = t$가 되고, $y = 0$까지 내려갔다 $+\\infty$로 올라가는 V자형 곡선이 된다. 이 그래프가 직선 $y = 3$과 서로 다른 두 점에서 만나려면 점근선 $y = t$가 $y = 3$보다 위쪽에 있어야 하므로\n$$\nt > 3\n$$\n두 조건을 합치면 $3 < t < 12$이므로 정수 $t$는 $4, 5, 6, 7, 8, 9, 10, 11$이다.\n따라서 모든 정수 $t$의 합은\n$$\n4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 = 60\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수 정의역과 절댓값 지수함수의 교점 개수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "ABS_EXP_INTERSECTION",
      "domain": "[-2, 3]",
      "elements": [
        "y = |4^(-x) - t| (t > 3일 때)",
        "점근선 y = t (> 3)",
        "수평선 y = 3과의 두 교점"
      ],
      "reason": "y = |4^(-x) - t|가 직선 y = 3과 두 점에서 만나기 위한 점근선 조건 t > 3을 시각적으로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꺾여 올라간 지수함수 그래프의 점근선과 수평선의 교점 조건을 정확히 판정해야 하는 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "로그 진수 조건에서 t < 12를 구하고, |4^(-x)-t|의 점근선 t가 3보다 커야 y=3과 두 점에서 만남을 이용한다.",
    "decisiveStep": "y = |4^(-x) - t|의 꺾여 올라간 점근선 y = t가 직선 y = 3보다 위쪽(t > 3)에 있어야 두 점에서 만남을 파악하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "절댓값이 포함된 지수함수",
      "l4": "점근선과 교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 정의역과 절댓값 지수함수의 수평선 교점 개수를 결합한 정수 합 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [
      "CONDITION_LOG_DOMAIN"
    ],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "로그함수",
        "지수함수",
        "직선",
        "교점"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "그래프",
        "점근선"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H15-M1-04-LOG-SHIFT-RATIO",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION",
      "H15-M1-04-LOG-SHIFT-RATIO"
    ],
    "content": "그림과 같이 직선 $y = -\\frac{1}{3}x + 7$이 $y$축, $x$축과 만나는 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하고, 직선 $y = -\\frac{1}{3}x + 7$이 두 함수 $y = \\log_a(x - 3)$, $y = \\log_a(x - 6) - 1$의 그래프와 만나는 점을 각각 $\\mathrm{P}, \\mathrm{Q}$라 하자. $\\overline{\\mathrm{AP}} = 2\\overline{\\mathrm{QB}}$일 때, 상수 $a^3$의 값은? (단, $a > 1$)<br>※ 위치 관계를 나타낸 개형이며 그림의 길이 비율은 사용하지 않는다.",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "직선 $y = -\\frac{1}{3}x + 7$이 $y$축, $x$축과 만나는 점은 각각 $\\mathrm{A}(0, 7)$, $\\mathrm{B}(21, 0)$이다.\n곡선 $y = \\log_a(x - 6) - 1$은 곡선 $y = \\log_a(x - 3)$을 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $-1$만큼 평행이동한 것이고, 이때 이동 벡터 $(3, -1)$의 기울기가 $-\\frac{1}{3}$으로 직선 $\\mathrm{AB}$의 기울기와 같다.\n따라서 점 $\\mathrm{P}(t, -\\frac{1}{3}t + 7)$을 $x$축으로 $3$, $y$축으로 $-1$만큼 평행이동하면 직선 위이면서 $y = \\log_a(x - 6) - 1$ 위의 점 $\\mathrm{Q}(t + 3, -\\frac{1}{3}(t + 3) + 7)$이 된다.\n선분 $\\mathrm{AB}$ 위의 점들의 $x$좌표 비로 $\\overline{\\mathrm{AP}} = 2\\overline{\\mathrm{QB}}$를 나타내면\n$$\nt - 0 = 2\\{21 - (t + 3)\\} \\implies t = 36 - 2t \\implies 3t = 36 \\implies t = 12\n$$\n따라서 $\\mathrm{P}(12, 3)$이 곡선 $y = \\log_a(x - 3)$ 위에 있으므로\n$$\n\\log_a(12 - 3) = 3 \\implies \\log_a 9 = 3 \\implies a^3 = 9\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_팔마고_1학기_중간_고2_수학I_유사4/q17-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_팔마고_1학기_중간_고2_수학I_유사4/q17-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동과 직선 기울기의 일치를 발견하지 못하면 풀기 어려운 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동 벡터 (3, -1)과 직선 기울기 -1/3의 일치를 이용해 x_Q = x_P + 3으로 두고 AP = 2QB 비례식을 푼다.",
    "decisiveStep": "Q = P + (3, -1)로부터 t = 2(21 - (t+3))을 세워 P(12, 3)을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "평행이동과 직선",
      "l4": "선분의 길이 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "평행이동 벡터가 직선의 방향벡터와 일치함을 이용해 교점 좌표를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "길이"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "평행이동",
        "닮음"
      ],
      "condition": [
        "상수"
      ]
    },
    "hold": "",
    "image": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사4/q17-problem.svg",
    "imageAlt": "직선의 축 절편 A, B와 로그곡선과 만나는 교점 P, Q만 표시한 개형이다. 눈금과 길이 비율을 표시하지 않는다.",
    "imageSize": "full",
    "solutionImage": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사4/q17-solution.svg",
    "solutionImageAlt": "파란 곡선의 교점 P와 주황 곡선의 교점 Q는 초록 내림 직선 위에 있다. 가로 좌표 12와 15의 차이 3, 높이 차이 마이너스 1만큼 평행이동한다.",
    "solutionImageSize": "full"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIG_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG-QUAD-MAXMIN",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIG_GRAPH",
      "H15-M1-06-TRIG-QUAD-MAXMIN"
    ],
    "content": "[서답형 1(단답형 1)] 함수 $f(x) = \\cos^2\\left(x - \\frac{5}{6}\\pi\\right) - \\cos\\left(x - \\frac{\\pi}{3}\\right) + \\frac{15}{4}$의 최댓값을 $M$이라 할 때, $M$의 값을 구하시오.",
    "choices": [],
    "answer": "5",
    "solution": "$x - \\frac{5}{6}\\pi = \\left(x - \\frac{\\pi}{3}\\right) - \\frac{\\pi}{2}$이므로\n$$\n\\cos\\left(x - \\frac{5}{6}\\pi\\right) = \\cos\\left(\\frac{\\pi}{2} - \\left(x - \\frac{\\pi}{3}\\right)\\right) = \\sin\\left(x - \\frac{\\pi}{3}\\right)\n$$\n따라서 $\\cos^2\\left(x - \\frac{5}{6}\\pi\\right) = \\sin^2\\left(x - \\frac{\\pi}{3}\\right) = 1 - \\cos^2\\left(x - \\frac{\\pi}{3}\\right)$이다.\n$t = \\cos\\left(x - \\frac{\\pi}{3}\\right)$라 놓으면 $-1 \\le t \\le 1$이고\n$$\n\\begin{aligned}\nf(x) &= 1 - t^2 - t + \\frac{15}{4} \\\\\n&= -t^2 - t + \\frac{19}{4} = -\\left(t + \\frac{1}{2}\\right)^2 + 5\n\\end{aligned}\n$$\n$-1 \\le t \\le 1$ 범위 안에 꼭짓점 $t = -\\frac{1}{2}$이 포함되므로 최댓값은 $M = 5$이다.\n따라서 정답은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환 후 이차함수 치환으로 삼각함수 최댓값을 구하는 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "π/2 각 변환과 t=cos(x-π/3) 치환 이차함수로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 각의 차가 π/2임을 포착해 동종 삼각함수로 통일하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "cos(x - 5π/6) = sin(x - π/3)으로 각을 통일하고 t = cos(x - π/3) in [-1, 1] 치환 이차함수의 최댓값을 구한다.",
    "decisiveStep": "두 각의 차가 π/2임을 이용해 cos^2(x-5π/6) = 1 - cos^2(x-π/3)으로 바꾸는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 최대와 최소",
      "l4": "이차식 치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "π/2 위상차 각 변환 후 삼각함수 이차식의 최댓값을 구하는 단답형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "삼각함수의성질",
        "치환"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H15-M1-04-LOG-CIRCLE-GEOM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION",
      "H15-M1-04-LOG-CIRCLE-GEOM"
    ],
    "content": "[서답형 2(단답형 2)] 그림과 같이 $1$보다 큰 두 양수 $a, b$ ($a > b$)에 대하여 점 $\\mathrm{A}(5, 0)$을 지나고 기울기가 $1$인 직선이 두 함수 $y = \\log_a x$, $y = \\log_b x$의 그래프와 제$1$사분면에서 만나는 점을 각각 $\\mathrm{P}, \\mathrm{Q}$라 하자. 점 $\\mathrm{P}$를 중심으로 하는 원을 $\\mathrm{C}$라 할 때, 원 $\\mathrm{C}$는 두 점 $\\mathrm{A}, \\mathrm{Q}$를 지난다. 이 원 $\\mathrm{C}$와 $x$축이 만나는 점 중 $\\mathrm{A}$가 아닌 점 $\\mathrm{R}$에 대하여 $\\overline{\\mathrm{AR}} = 2$이다. $a^2 + b^2$의 값을 구하시오.<br>※ 위치 관계를 나타낸 개형이며 그림의 길이 비율은 사용하지 않는다.",
    "choices": [],
    "answer": "43",
    "solution": "원 $\\mathrm{C}$가 $x$축과 두 점 $\\mathrm{A}(5, 0)$, $\\mathrm{R}$에서 만나고 $\\overline{\\mathrm{AR}} = 2$이다.\n직선 $\\mathrm{AQ}$는 $\\mathrm{A}(5, 0)$을 지나고 기울기가 $1$이므로 방정식은 $y = x - 5$이다.\n제$1$사분면 위의 중심 $\\mathrm{P}$의 $x$좌표는 현 $\\mathrm{AR}$의 수직이등분선 위에 있으므로 $\\mathrm{R}$은 $\\mathrm{A}$의 오른쪽 점 $(7, 0)$이고, $\\mathrm{P}$의 $x$좌표는 $\\frac{5 + 7}{2} = 6$이다.\n점 $\\mathrm{P}$가 직선 $y = x - 5$ 위의 점이므로 $\\mathrm{P}(6, 1)$이다.\n한편 점 $\\mathrm{P}$는 선분 $\\mathrm{AQ}$의 중점이므로($\\mathrm{A}, \\mathrm{Q}$가 원 $\\mathrm{C}$ 위의 점이고 직선 $\\mathrm{AQ}$가 중심 $\\mathrm{P}$를 지남)\n$$\n\\mathrm{Q} = (2 \\cdot 6 - 5, \\; 2 \\cdot 1 - 0) = (7, 2)\n$$\n점 $\\mathrm{P}(6, 1)$이 $y = \\log_a x$ 위에 있으므로 $\\log_a 6 = 1 \\implies a = 6$이다.\n점 $\\mathrm{Q}(7, 2)$가 $y = \\log_b x$ 위에 있으므로 $\\log_b 7 = 2 \\implies b^2 = 7$이다($a > b > 1$ 만족).\n따라서 $a^2 + b^2 = 36 + 7 = 43$이다.\n따라서 정답은 $43$이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_팔마고_1학기_중간_고2_수학I_유사4/q19-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_팔마고_1학기_중간_고2_수학I_유사4/q19-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 현 수직이등분선과 지름 중점 성질로 두 교점 좌표를 모두 확정해야 하는 준킬러 문항이다.",
    "level": "상",
    "primaryMethod": "현 AR=2의 수직이등분선으로 중심 P(6,1)을 구하고, 지름 AQ의 중점 성질로 Q(7,2)를 구해 a, b^2을 계산한다.",
    "decisiveStep": "P가 현 AR의 수직이등분선 x=6 위이고 동시에 지름 AQ의 중점임을 이용해 P(6,1), Q(7,2)를 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프와 도형",
      "l4": "원과 직선의 기하 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "원의 현과 지름 성질을 결합해 두 로그함수의 밑을 결정하는 기하 결합 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "원",
        "길이"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "중점",
        "대입"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "image": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사4/q19-problem.svg",
    "imageAlt": "가로축 위 A(5, 0)와 R, 오름 직선 위 A, P, Q가 있다. P가 원의 중심이고 A, Q, R은 그 원 위에 있다. 주어진 A 이외의 좌표와 로그의 밑은 표시하지 않는다.",
    "imageSize": "full",
    "solutionImage": "assets/images/23_팔마고_1학기_중간_고2_수학I_유사4/q19-solution.svg",
    "solutionImageAlt": "가로축 위 A와 R 사이의 중점에서 수직으로 올라가면 중심 P이고, 중심을 지나는 직선의 A와 Q는 지름의 두 끝점이다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "현과 지름의 관계를 보기 위한 도형 (로그곡선 생략)"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOG",
    "conceptClusterKey": "H15-M1-02-LOG-DEF",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOG",
      "H15-M1-02-LOG-DEF"
    ],
    "content": "[서답형 3(서술형 1)] 모든 실수 $x$에 대하여 $\\log_{|a - 4|}(x^2 + 2ax + 8a)$가 정의되기 위한 모든 정수 $a$의 값의 합을 구하시오.",
    "choices": [],
    "answer": "16",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족시켜야 한다.\n(i) 밑 조건: $|a - 4| > 0$이고 $|a - 4| \\ne 1$이어야 하므로\n$$\na \\ne 4, \\quad a \\ne 3, \\quad a \\ne 5\n$$\n(ii) 진수 조건: 모든 실수 $x$에 대하여 $x^2 + 2ax + 8a > 0$이어야 하므로 이차방정식 $x^2 + 2ax + 8a = 0$의 판별식 $D$가 $D < 0$이어야 한다.\n$$\n\\frac{D}{4} = a^2 - 8a = a(a - 8) < 0 \\implies 0 < a < 8\n$$\n(i)과 (ii)를 모두 만족시키는 정수 $a$는 $1, 2, 6, 7$이다.\n따라서 모든 정수 $a$의 값의 합은\n$$\n1 + 2 + 6 + 7 = 16\n$$\n따라서 정답은 $16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑 조건과 이차부등식 절대부등식 조건 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 조건(|a-4|!=0, 1)과 판별식 D/4 < 0을 연립해 정수를 합산하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 조건과 판별식 조건을 빠짐없이 서술해 제외값 3, 4, 5를 걸러내야 하는 중상 문항이다.",
    "level": "중",
    "primaryMethod": "밑 조건(|a-4|>0, !=1)과 모든 실수 x에 대한 진수 조건(판별식 D/4 < 0)을 연립해 정수 a를 구한다.",
    "decisiveStep": "0 < a < 8에서 밑 조건에 의해 a = 3, 4, 5를 제외하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 정의",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 정의 조건을 절댓값 밑과 이차부등식 판별식으로 푸는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "CONDITION_LOG_DOMAIN"
    ],
    "integrationPattern": "DOMAIN_INTEGRATION",
    "item4slot": {
      "given": [
        "로그",
        "이차식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "판별식",
        "연립부등식"
      ],
      "condition": [
        "실수",
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIG_DEF",
    "conceptClusterKey": "H15-M1-05-TRIG-PAIR-SUM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIG_DEF",
      "H15-M1-05-TRIG-PAIR-SUM"
    ],
    "content": "[서답형 4(서술형 2)] 크기가 $\\frac{\\pi}{2}$인 각을 $16$등분한 한 각의 크기를 $\\theta$라 하자.\n$$\\sin^2\\theta + \\sin^2 2\\theta + \\sin^2 3\\theta + \\cdots + \\sin^2 16\\theta$$\n의 값을 $k$라 하자. $2k$의 값을 구하시오.",
    "choices": [],
    "answer": "17",
    "solution": "$16\\theta = \\frac{\\pi}{2}$이므로 $\\theta = \\frac{\\pi}{32}$이다.\n$m = 1, 2, \\dots, 7$에 대하여 $(16 - m)\\theta = \\frac{\\pi}{2} - m\\theta$이므로\n$$\n\\sin(16 - m)\\theta = \\sin\\left(\\frac{\\pi}{2} - m\\theta\\right) = \\cos(m\\theta)\n$$\n따라서\n$$\n\\sin^2(m\\theta) + \\sin^2(16 - m)\\theta = \\sin^2(m\\theta) + \\cos^2(m\\theta) = 1\n$$\n이 성립한다. 주어진 합을 짝지으면\n$$\n\\begin{aligned}\nk &= \\sum_{m=1}^{7} \\left\\{\\sin^2(m\\theta) + \\sin^2(16 - m)\\theta\\right\\} + \\sin^2 8\\theta + \\sin^2 16\\theta \\\\\n&= 7 \\times 1 + \\sin^2\\frac{\\pi}{4} + \\sin^2\\frac{\\pi}{2} \\\\\n&= 7 + \\left(\\frac{\\sqrt{2}}{2}\\right)^2 + 1^2 = 7 + \\frac{1}{2} + 1 = \\frac{17}{2}\n\\end{aligned}\n$$\n따라서 $2k = 2 \\times \\frac{17}{2} = 17$이다.\n따라서 정답은 $17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 여각 관계와 피타고라스 항등식을 이용한 수열 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "m과 16-m 쌍이 각각 1이 되고 가운데 8θ, 마지막 16θ를 더하면 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "16등분에서 대칭쌍 7개와 중앙항 8θ, 끝항 16θ를 구분해 합산해야 하는 중상 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "16θ = π/2를 이용해 sin((16-m)θ) = cos(mθ)로 짝지어 7쌍의 합 7에 sin^2(8θ)=1/2, sin^2(16θ)=1을 더한다.",
    "decisiveStep": "m=1..7의 대칭쌍 합 7과 중앙항 sin^2(π/4)=1/2, 끝항 sin^2(π/2)=1을 빠짐없이 합산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "여각 공식과 제곱의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "π/2의 16등분각에 대한 sin^2 합을 여각 공식으로 계산하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각",
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG-INEQ-INT",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ-INT"
    ],
    "content": "[서답형 5(서술형 3)] 로그부등식\n$$|\\log_2 a - \\log_2 16| + \\log_2 b \\le 1$$\n을 만족시키는 두 자연수 $a, b$에 대하여 $a + b$의 최솟값을 구하시오.",
    "choices": [],
    "answer": "9",
    "solution": "$|\\log_2 a - \\log_2 16| \\ge 0$이므로 $\\log_2 b \\le 1$에서 자연수 $b$는 $b = 1$ 또는 $b = 2$만 가능하다.\n(i) $b = 2$일 때: $\\log_2 2 = 1$이므로 $|\\log_2 a - 4| \\le 0$에서 $\\log_2 a = 4$, 즉 $a = 16$이다. 이때 $a + b = 16 + 2 = 18$이다.\n(ii) $b = 1$일 때: $\\log_2 1 = 0$이므로\n$$\n|\\log_2 a - 4| \\le 1 \\implies -1 \\le \\log_2 a - 4 \\le 1 \\implies 3 \\le \\log_2 a \\le 5 \\implies 8 \\le a \\le 32\n$$\n이므로 자연수 $a$의 최솟값은 $8$이다. 이때 $a + b = 8 + 1 = 9$이다.\n(i), (ii)에 의해 $a + b$의 최솟값은 $9$이다.\n따라서 정답은 $9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 로그부등식과 자연수 부정방정식 최적화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "log_2 b <= 1로부터 b=1, 2 경우만 나누어 a+b 최솟값을 비교하면 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값의 비음수 성질로 b의 범위를 1, 2로 압축한 뒤 두 경우를 모두 비교해야 하는 준킬러 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "절댓값 >= 0으로부터 log_2 b <= 1(b=1, 2)을 먼저 제한하고 각 경우의 최소 자연수 a를 구해 비교한다.",
    "decisiveStep": "b가 1 또는 2만 가능함을 먼저 좁힌 뒤 b=1일 때 8 <= a <= 32에서 a=8을 선택하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정수·자연수 해의 최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "절댓값이 포함된 로그부등식에서 자연수 쌍의 합 최솟값을 구하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "절댓값",
        "부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  }
];
