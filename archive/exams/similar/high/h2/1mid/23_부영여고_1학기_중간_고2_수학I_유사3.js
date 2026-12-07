/* 23_부영여고_1학기_중간_고2_수학I_유사3 */
window.examTitle = "23_부영여고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "23_부영여고_1학기_중간_고2_수학I_유사3";
window.examMeta = {
  "stem": "23_부영여고_1학기_중간_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/23_부영여고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100,
  "generatedAt": "2026-12-02",
  "round": 3
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-ADD",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-ADD"
    ],
    "content": "등식 $\\sqrt[3]{189} + \\sqrt[3]{448} + \\sqrt[3]{7} = a \\times \\sqrt[3]{7}$을 만족시키는 유리수 $a$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "세제곱근 안의 수를 소인수분해하여 $\\sqrt[3]{7}$ 꼴로 정리한다.\n$$\n\\begin{aligned}\n\\sqrt[3]{189} &= \\sqrt[3]{3^3 \\cdot 7} = 3\\sqrt[3]{7} \\\\\n\\sqrt[3]{448} &= \\sqrt[3]{4^3 \\cdot 7} = 4\\sqrt[3]{7}\n\\end{aligned}\n$$\n따라서 좌변을 계산하면 다음과 같다.\n$$3\\sqrt[3]{7} + 4\\sqrt[3]{7} + \\sqrt[3]{7} = (3 + 4 + 1)\\sqrt[3]{7} = 8\\sqrt[3]{7}$$\n그러므로 $a = 8$이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱근의 덧셈 계산 문항으로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해와 동류항 덧셈 전개만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 인수를 근호 밖으로 꺼내 동류항처럼 더하는 기초 연산 문항이다.",
    "level": "하",
    "primaryMethod": "세제곱근 안의 세제곱 인수 3^3, 4^3을 근호 밖으로 꺼내 sqrt[3](7)의 계수를 합산한다.",
    "decisiveStep": "189 = 3^3×7, 448 = 4^3×7을 분해해 계수 합 3+4+1 = 8을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "세제곱근을 간단히 하여 무리수의 계수를 구하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "등식"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "거듭제곱근",
        "소인수분해"
      ],
      "condition": [
        "유리수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGINEQ-BASIC",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGINEQ-BASIC"
    ],
    "content": "부등식 $\\log_4(2x - 6) < 2$를 만족시키는 자연수 $x$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "로그의 진수 조건에 의하여 $2x - 6 > 0$, 즉 $x > 3$이다.\n또한 밑이 $4 > 1$이므로 부등호 방향이 유지되어\n$$2x - 6 < 4^2 = 16 \\implies 2x < 22 \\implies x < 11$$\n진수 조건과 연립하면 $3 < x < 11$이므로 이를 만족시키는 자연수 $x$는 $4, 5, 6, 7, 8, 9, 10$의 $7$개이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "일차 로그부등식의 자연수 해 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 일차부등식 연립으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건과 단일 로그부등식을 연립해 자연수 개수를 세는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 2x - 6 > 0과 밑 4 > 1인 로그부등식 2x - 6 < 16을 연립해 자연수 해를 센다.",
    "decisiveStep": "3 < x < 11 범위에서 자연수 4~10의 개수 7을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차 로그부등식의 진수 조건과 자연수 해 개수를 구하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "DOMAIN_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "진수조건",
        "로그부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXPFUNC-MAXMIN",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPFUNC-MAXMIN"
    ],
    "content": "$2 \\le x \\le 4$일 때, 함수 $y = \\left(\\frac{1}{5}\\right)^{x-4} + 1$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M - m$의 값은?",
    "choices": [
      "$20$",
      "$22$",
      "$23$",
      "$24$",
      "$26$"
    ],
    "answer": "④",
    "solution": "밑 $\\frac{1}{5}$이 $0 < \\frac{1}{5} < 1$이므로 주어진 지수함수는 감소함수이다.\n따라서 구간 $2 \\le x \\le 4$에서 $x = 2$일 때 최댓값 $M$, $x = 4$일 때 최솟값 $m$을 갖는다.\n$$\n\\begin{aligned}\nM &= \\left(\\frac{1}{5}\\right)^{2-4} + 1 = \\left(\\frac{1}{5}\\right)^{-2} + 1 = 25 + 1 = 26 \\\\\nm &= \\left(\\frac{1}{5}\\right)^{4-4} + 1 = \\left(\\frac{1}{5}\\right)^0 + 1 = 1 + 1 = 2\n\\end{aligned}\n$$\n그러므로 $M - m = 26 - 2 = 24$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "닫힌구간에서 지수함수의 최댓값과 최솟값의 차를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 범위에 따른 감소 판정과 양 끝점 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 단조감소 성질로 양 끝점의 함숫값만 계산하면 되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑 1/5이 0과 1 사이이므로 감소함수임을 이용해 구간 [2, 4]의 양 끝점에서 M과 m을 구한다.",
    "decisiveStep": "M = 26, m = 2를 각각 계산하여 차 24를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대·최소",
      "l4": "제한된 범위의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "감소하는 지수함수의 닫힌구간 최대·최소 차를 구하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "정의역"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "증가감소"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-FRAC",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-FRAC"
    ],
    "content": "실수 $x$에 대하여 $\\frac{7^x - 7^{-x}}{7^x + 7^{-x}} = \\frac{3}{5}$일 때, $49^x - 49^{-x}$의 값은?",
    "choices": [
      "$\\frac{9}{4}$",
      "$3$",
      "$\\frac{13}{4}$",
      "$\\frac{7}{2}$",
      "$\\frac{15}{4}$"
    ],
    "answer": "⑤",
    "solution": "주어진 식의 좌변의 분자·분모에 각각 $7^x$을 곱하면\n$$\n\\begin{aligned}\n\\frac{7^{2x} - 1}{7^{2x} + 1} &= \\frac{3}{5} \\\\\n5(7^{2x} - 1) &= 3(7^{2x} + 1) \\\\\n5 \\cdot 7^{2x} - 5 &= 3 \\cdot 7^{2x} + 3 \\\\\n2 \\cdot 7^{2x} &= 8 \\\\\n7^{2x} &= 4\n\\end{aligned}\n$$\n따라서 $49^x = 7^{2x} = 4$이므로 구하는 값은 다음과 같다.\n$$49^x - 49^{-x} = 4 - \\frac{1}{4} = \\frac{15}{4}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 분수식에서 a^(2x)의 값을 구해 식의 값을 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분자·분모에 7^x을 곱하는 대수 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분자·분모에 7^x을 곱하여 일차방정식으로 7^(2x)를 구하는 표준 계산 문항이다.",
    "level": "중",
    "primaryMethod": "분자·분모에 7^x을 곱해 7^(2x) = 4를 구한 뒤 49^x - 49^(-x)를 계산한다.",
    "decisiveStep": "(7^(2x)-1)/(7^(2x)+1) = 3/5에서 7^(2x) = 4를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "a^x ± a^(-x) 꼴의 식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수 분수식 조건에서 a^(2x)를 구해 거듭제곱 차를 계산하는 문항"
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
        "식의값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENTIAL_EQUATION",
    "templateKey": "TPL_EXPONENTIAL_SUBSTITUTION_EVALUATION"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-SECTOR",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR"
    ],
    "content": "호의 길이가 $10\\pi$, 넓이가 $50\\pi$인 부채꼴의 반지름의 길이를 $r$, 중심각의 크기를 $\\theta$라 할 때, $\\frac{r\\pi}{\\theta}$의 값은?",
    "choices": [
      "$5$",
      "$8$",
      "$10$",
      "$12$",
      "$20$"
    ],
    "answer": "③",
    "solution": "부채꼴의 넓이 공식 $S = \\frac{1}{2}rl$에 $l = 10\\pi$, $S = 50\\pi$를 대입하면\n$$50\\pi = \\frac{1}{2} \\times r \\times 10\\pi \\implies 5\\pi r = 50\\pi \\implies r = 10$$\n또한 $l = r\\theta$이므로\n$$10\\pi = 10\\theta \\implies \\theta = \\pi$$\n따라서 구하는 값은 다음과 같다.\n$$\\frac{r\\pi}{\\theta} = \\frac{10\\pi}{\\pi} = 10$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이 공식으로 반지름과 중심각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=10",
        "호의 길이 l=10pi",
        "중심각 theta=pi"
      ],
      "reason": "넓이와 호의 길이로 반지름 10과 중심각 π를 구하는 부채꼴 구조를 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 공식 두 개를 차례로 대입하면 바로 풀리는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "S = (1/2)rl로 r=10을 구하고 l = rθ로 θ=π를 구해 rπ/θ를 계산한다.",
    "decisiveStep": "50π = (1/2)r(10π)에서 r=10, θ=π를 순차 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "부채꼴의 호의 길이와 넓이에서 반지름과 중심각을 구해 비율을 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "호",
        "넓이"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIG-QUAD-VAL",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-QUAD-VAL"
    ],
    "content": "각 $\\theta$가 제$3$사분면의 각이고 $\\tan\\theta = \\frac{7}{24}$일 때, $\\sin\\theta$의 값은?",
    "choices": [
      "$-\\frac{24}{25}$",
      "$-\\frac{7}{24}$",
      "$-\\frac{7}{25}$",
      "$\\frac{7}{25}$",
      "$\\frac{24}{25}$"
    ],
    "answer": "③",
    "solution": "$\\theta$가 제$3$사분면의 각이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$이다.\n$\\tan\\theta = \\frac{7}{24}$이고 직각삼각형의 변의 비가 $7 : 24 : 25$ ($7^2 + 24^2 = 25^2$)이므로\n$$\\sin\\theta = -\\frac{7}{25}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사분면 조건과 탄젠트 값으로 사인 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE_RIGHT_TRI",
      "elements": [
        "좌표평면 제3사분면 동경",
        "점 (-24, -7)",
        "빗변 길이 25 직각삼각형"
      ],
      "reason": "제3사분면 위 직각삼각형의 부호와 7-24-25 피타고라스 비를 시각화한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수의 정의와 제3사분면의 부호 판정을 함께 적용해야 한다.",
    "level": "중",
    "primaryMethod": "제3사분면의 부호(sinθ < 0)와 7-24-25 직각삼각형 비를 이용해 sinθ를 구한다.",
    "decisiveStep": "제3사분면이므로 음수 부호를 붙이고 빗변 √(7^2+24^2)=25로 나누는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수의 값과 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "사분면과 tanθ 값으로부터 sinθ의 값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "사분면"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각비"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT_REWRITE",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-NTH-ROOT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT"
    ],
    "content": "$n$이 $2$ 이상의 자연수일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기>\nㄱ. $n$이 짝수일 때, $-16$의 $n$제곱근 중 실수인 것은 없다.\nㄴ. $n$이 홀수일 때, $0$의 $n$제곱근은 $0$뿐이다.\nㄷ. $n$이 짝수일 때, 양수 $a$의 $n$제곱근 중 실수인 것은 $\\sqrt[n]{a}$뿐이다.\nㄹ. $n$이 홀수일 때, 음수 $a$의 $n$제곱근 중 실수인 것은 $-\\sqrt[n]{-a}$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "각 보기의 참·거짓을 실수 $n$제곱근의 성질로 판별한다.\n$$\n\\begin{aligned}\n\\text{ㄱ. } & n\\text{이 짝수일 때, } x^n \\ge 0\\text{이므로 } x^n = -16\\text{을 만족시키는 실수 } x\\text{는 없다. (참)} \\\\\n\\text{ㄴ. } & x^n = 0\\text{의 해는 } x = 0\\text{뿐이다. (참)} \\\\\n\\text{ㄷ. } & n\\text{이 짝수이고 } a > 0\\text{이면 실수인 } n\\text{제곱근은 } \\pm\\sqrt[n]{a}\\text{로 } 2\\text{개이다. (거짓)} \\\\\n\\text{ㄹ. } & n\\text{이 홀수이고 } a < 0\\text{이면 } -a > 0\\text{이고 } (-\\sqrt[n]{-a})^n = -(-a) = a\\text{이므로 실수인 } n\\text{제곱근은 } -\\sqrt[n]{-a}\\\\ (=\\sqrt[n]{a})\\text{이다. (참)}\n\\end{aligned}\n$$\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "n제곱근 중 실수인 것의 개수와 표기 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n의 홀짝과 a의 부호에 따른 방정식 x^n = a의 실근 판별로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수 제곱근의 ± 표기와 홀수 제곱근에서 음수 a에 대한 -sqrt[n]{-a} 표현을 정확히 구별해야 한다.",
    "level": "상",
    "primaryMethod": "n의 홀짝성과 a의 부호에 따라 방정식 x^n = a의 실근 개수와 부호 표기를 판별한다.",
    "decisiveStep": "ㄹ에서 a<0일 때 -sqrt[n]{-a}의 n제곱이 a가 됨을 확인하고 ㄷ의 누락된 음근을 짚는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수인 거듭제곱근의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "n제곱근 중 실수인 것의 정의와 부호 표현의 참·거짓을 가리는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "자연수"
      ],
      "goal": [
        "등식"
      ],
      "method": [
        "경우분류"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT_REWRITE",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-LAW",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-LAW"
    ],
    "content": "<보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $x > 0$, $y > 0$, $a > 0$, $a \\ne 1$, $y \\ne 1$)\n\n\n<보기>\nㄱ. $\\log_a(x + y) = \\log_a x + \\log_a y$\nㄴ. $\\frac{\\log_a x}{\\log_a y} = \\log_y x$\nㄷ. $\\log_a x - \\log_a y = \\log_a(x - y)$ (단, $x > y$)\nㄹ. $\\log_a x^n = n\\log_a x$ (단, $n$은 자연수)",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "로그의 성질과 밑의 변환 공식을 적용해 각 보기를 판별한다.\n$$\n\\begin{aligned}\n\\text{ㄱ. } & \\log_a x + \\log_a y = \\log_a(xy)\\text{이므로 거짓이다.} \\\\\n\\text{ㄴ. } & \\text{밑의 변환 공식에 의해 } \\frac{\\log_a x}{\\log_a y} = \\log_y x\\text{이므로 참이다.} \\\\\n\\text{ㄷ. } & \\log_a x - \\log_a y = \\log_a\\frac{x}{y}\\text{이므로 거짓이다.} \\\\\n\\text{ㄹ. } & \\text{진수의 거듭제곱 지수는 로그 앞으로 나올 수 있으므로 } \\log_a x^n = n\\log_a x\\text{는 참이다.}\n\\end{aligned}\n$$\n따라서 옳은 것은 ㄴ, ㄹ이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 기본 성질과 오개념(진수의 합·차)을 구별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 연산 법칙 대조만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 기본 연산 성질을 정확히 암기하고 적용하면 판별할 수 있다.",
    "level": "상",
    "primaryMethod": "로그의 합·차·거듭제곱 성질과 밑변환 공식이 성립하는 등식만 골라낸다.",
    "decisiveStep": "진수의 덧셈·뺄셈 오류(ㄱ, ㄷ)를 배제하고 밑변환(ㄴ)과 지수 내림(ㄹ)을 고르는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그의 기본 성질 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 연산의 대표적인 오개념과 옳은 성질을 구분하는 진위 판별 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "등식"
      ],
      "method": [
        "로그",
        "밑변환"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_DEFINITION_CONDITION",
    "templateKey": "TPL_LOG_PROPERTY_JUDGMENT"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-WORD",
    "category": "지수와 로그의 활용",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-COMMON-LOG-WORD"
    ],
    "content": "어느 지역의 미세 먼지 농도가 매년 $15\\%$씩 증가할 때, 현재의 $3$배 이상이 되는 것은 최소 몇 년 후인가? (단, $\\log 3 = 0.4771$, $\\log 1.15 = 0.0607$로 계산한다.)",
    "choices": [
      "$6$년 후",
      "$7$년 후",
      "$8$년 후",
      "$9$년 후",
      "$10$년 후"
    ],
    "answer": "③",
    "solution": "현재 미세 먼지 농도를 $A$라 하면 $n$년 후의 농도는 $A(1 + 0.15)^n = A(1.15)^n$이다.\n현재의 $3$배 이상이 되는 조건은\n$$A(1.15)^n \\ge 3A \\implies (1.15)^n \\ge 3$$\n양변에 상용로그를 취하면\n$$\n\\begin{aligned}\nn\\log 1.15 &\\ge \\log 3 \\\\\n0.0607n &\\ge 0.4771 \\\\\nn &\\ge \\frac{0.4771}{0.0607} \\approx 7.86\n\\end{aligned}\n$$\n따라서 자연수 $n$의 최솟값은 $8$이므로 최소 $8$년 후이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매년 일정 비율 증가 조건에 상용로그를 적용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식 식 세우기와 상용로그 나눗셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식 (1.15)^n >= 3을 세우고 주어진 상용로그 값으로 나눗셈만 하면 바로 답이 나온다.",
    "level": "하",
    "primaryMethod": "(1.15)^n >= 3의 양변에 상용로그를 취해 0.0607n >= 0.4771의 최소 자연수 해 n을 구한다.",
    "decisiveStep": "0.4771 / 0.0607 ≈ 7.86에서 올림하여 최소 8년 후를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "매년 일정률로 증가할 때 목표 배수 이상이 되는 최소 연수를 상용로그로 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "지수부등식"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "로그",
        "부등식"
      ],
      "condition": []
    },
    "hold": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_APPLICATION_GROWTH"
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
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-ORDER",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-ORDER"
    ],
    "content": "네 수 $\\sqrt{\\sqrt{\\frac{1}{64}}}$, $\\sqrt[3]{\\frac{1}{128}}$, $\\left(\\frac{1}{16}\\right)^{\\frac{2}{5}}$, $32^{-0.2}$ 중 가장 큰 수를 $M$이라 할 때, $M^{-3}$의 값은?",
    "choices": [
      "$2\\sqrt{2}$",
      "$8$",
      "$16$",
      "$32$",
      "$128$"
    ],
    "answer": "②",
    "solution": "네 수를 모두 밑이 $2$인 거듭제곱으로 나타낸다.\n$$\n\\begin{aligned}\n\\sqrt{\\sqrt{\\frac{1}{64}}} &= \\left(2^{-6}\\right)^{\\frac{1}{4}} = 2^{-\\frac{3}{2}} \\\\\n\\sqrt[3]{\\frac{1}{128}} &= \\left(2^{-7}\\right)^{\\frac{1}{3}} = 2^{-\\frac{7}{3}} \\\\\n\\left(\\frac{1}{16}\\right)^{\\frac{2}{5}} &= \\left(2^{-4}\\right)^{\\frac{2}{5}} = 2^{-\\frac{8}{5}} \\\\\n32^{-0.2} &= \\left(2^5\\right)^{-\\frac{1}{5}} = 2^{-1}\n\\end{aligned}\n$$\n밑이 $2 > 1$이므로 지수가 클수록 값이 크다. 네 지수 $-\\frac{7}{3}, -\\frac{8}{5}, -\\frac{3}{2}, -1$ 중 가장 큰 것은 $-1$이므로 가장 큰 수 $M$은 $2^{-1}$이다.\n따라서 $M^{-3} = (2^{-1})^{-3} = 2^3 = 8$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근과 유리수 지수를 밑 2로 통일해 대소를 비교하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수 변환과 지수 대소 비교로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 개의 음수 유리수 지수를 정확히 계산하고 크기를 비교해야 한다.",
    "level": "상",
    "primaryMethod": "네 수를 밑 2의 거듭제곱으로 통일해 지수를 비교함으로써 최댓값 M = 2^(-1)을 찾는다.",
    "decisiveStep": "-7/3 < -8/5 < -3/2 < -1에서 M = 2^(-1)을 확정해 M^(-3) = 8을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수의 대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "서로 다른 거듭제곱근·소수 지수 네 수를 공통 밑으로 고쳐 최대 수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "거듭제곱"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙",
        "증가감소"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG-INV-RANGE",
    "category": "로그함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-04-LOG-INV-RANGE"
    ],
    "content": "두 함수 $y = \\log_2(5 - x) + 2$, $y = \\log_{\\frac{1}{3}}(x - 11) + 4$의 역함수를 각각 $f(x)$, $g(x)$라 하자. 모든 실수 $x$에 대하여 $f(x) < n < g(x)$를 만족시키는 정수 $n$의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "두 함수의 정의역이 각각 역함수 $f(x)$, $g(x)$의 치역과 같으므로 원함수의 정의역을 먼저 구한다.\n$$\n\\begin{aligned}\n5 - x > 0 &\\implies x < 5 \\\\\nx - 11 > 0 &\\implies x > 11\n\\end{aligned}\n$$\n(직접 역함수를 구하면 $f(x) = 5 - 2^{x-2}$, $g(x) = 11 + \\left(\\frac{1}{3}\\right)^{x-4}$이다.)\n모든 실수 $x$에 대하여 $2^{x-2} > 0$이고 $\\left(\\frac{1}{3}\\right)^{x-4} > 0$이므로\n$$f(x) < 5, \\quad g(x) > 11$$\n특히 $x \\to -\\infty$일 때 $f(x) \\to 5$이고 $x \\to \\infty$일 때 $g(x) \\to 11$이므로, 모든 실수 $x$에 대하여 $f(x) < n < g(x)$가 성립하려면\n$$5 \\le n \\le 11$$\n이를 만족시키는 정수 $n$은 $5, 6, 7, 8, 9, 10, 11$의 $7$개이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그함수의 역함수 치역을 이용해 사이 정수의 개수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_ASYMPTOTE_COMPARE",
      "domain": "[-2, 10]",
      "elements": [
        "f(x)=5-2^(x-2) 곡선 (점근선 y=5)",
        "g(x)=11+(1/3)^(x-4) 곡선 (점근선 y=11)",
        "두 점근선 사이 정수 5~11 영역"
      ],
      "reason": "두 지수함수의 점근선 y=5와 y=11이 경계로 포함되어 5 <= n <= 11이 됨을 그래프로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 값 5와 11에 함숫값이 도달하지 않아 n=5, 11도 부등식을 만족시킴을 정확히 판단해야 한다.",
    "level": "상",
    "primaryMethod": "원함수 정의역 x<5, x>11이 곧 역함수의 치역 f(x)<5, g(x)>11임을 이용해 5 <= n <= 11인 정수를 센다.",
    "decisiveStep": "f(x) < 5와 g(x) > 11이 점근선에 닿지 않으므로 경계 등호가 들어가 5 <= n <= 11이 됨을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 역함수",
      "l4": "역함수의 치역과 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 로그함수의 역함수의 치역(점근선) 사이에 놓인 정수의 개수를 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [],
    "integrationPattern": "INVERSE_SYMMETRY",
    "item4slot": {
      "given": [
        "로그함수",
        "역함수",
        "부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "역함수",
        "점근선"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_부영여고_1학기_중간_고2_수학I_유사3/q11-solution.plan.json",
    "solutionImage": "assets/images/23_부영여고_1학기_중간_고2_수학I_유사3/q11-solution.svg"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-REDUCTION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-REDUCTION"
    ],
    "content": "모든 실수 $\\theta$에 대하여 등식\n$$3\\sin^2\\left(\\frac{3}{2}\\pi - \\theta\\right) + 5\\cos^2\\left(\\frac{\\pi}{2} + \\theta\\right) - \\sin(\\pi - \\theta)\\cos\\left(\\frac{3}{2}\\pi - \\theta\\right) = a\\cos^2\\theta + b\\sin^2\\theta$$\n가 성립할 때, 두 상수 $a, b$에 대하여 $a^2 + b^2$의 값은?",
    "choices": [
      "$34$",
      "$40$",
      "$41$",
      "$45$",
      "$50$"
    ],
    "answer": "④",
    "solution": "삼각함수의 각변환 공식을 적용한다.\n$$\n\\begin{aligned}\n\\sin\\left(\\frac{3}{2}\\pi - \\theta\\right) &= -\\cos\\theta \\\\\n\\cos\\left(\\frac{\\pi}{2} + \\theta\\right) &= -\\sin\\theta \\\\\n\\sin(\\pi - \\theta) &= \\sin\\theta \\\\\n\\cos\\left(\\frac{3}{2}\\pi - \\theta\\right) &= -\\sin\\theta\n\\end{aligned}\n$$\n이를 좌변에 대입하여 정리하면 다음과 같다.\n$$\n\\begin{aligned}\n&3(-\\cos\\theta)^2 + 5(-\\sin\\theta)^2 - (\\sin\\theta)(-\\sin\\theta) \\\\\n&= 3\\cos^2\\theta + 5\\sin^2\\theta + \\sin^2\\theta \\\\\n&= 3\\cos^2\\theta + 6\\sin^2\\theta\n\\end{aligned}\n$$\n모든 실수 $\\theta$에 대하여 $3\\cos^2\\theta + 6\\sin^2\\theta = a\\cos^2\\theta + b\\sin^2\\theta$가 성립하므로 $a = 3$, $b = 6$이다. (만약 $a\\cos^2\\theta + b\\sin^2\\theta = c$로 보면 $\\cos^2\\theta, \\sin^2\\theta$는 일차독립이므로 계수 비교가 유일하다.)\n따라서 $a^2 + b^2 = 3^2 + 6^2 = 9 + 36 = 45$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 각변환과 항등식 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각변환 공식 적용과 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3π/2 - θ, π/2 + θ, π - θ의 부호를 모두 실수 없이 변환하고 제곱항 계수를 합산해야 한다.",
    "level": "상",
    "primaryMethod": "네 개의 삼각함수 항을 각변환 공식으로 변환한 뒤 cos^2θ, sin^2θ의 계수를 비교해 a, b를 구한다.",
    "decisiveStep": "sin(π-θ)cos(3π/2-θ) = -sin^2θ의 부호를 정확히 처리해 3cos^2θ + 6sin^2θ를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 성질",
      "l4": "각변환과 식의 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "여러 각변환 공식이 섞인 삼각함수 항등식을 정리해 계수를 비교하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의성질"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_RELATION_ANGLE_FORMULA"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG-PARAM",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-PARAM"
    ],
    "content": "두 양수 $a, b$와 $c > 0$인 상수 $c$에 대하여 함수 $y = a\\cos(bx - c)$의 최댓값이 $5$, 최솟값이 $-5$, 주기가 $\\frac{\\pi}{2}$이고, $x = \\frac{\\pi}{8}$에서 최댓값을 가질 때, $\\frac{abc}{\\pi}$의 최솟값은?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$a > 0$이고 최댓값이 $5$, 최솟값이 $-5$이므로 $a = 5$이다.\n$b > 0$이고 주기가 $\\frac{\\pi}{2}$이므로\n$$\\frac{2\\pi}{b} = \\frac{\\pi}{2} \\implies b = 4$$\n함수 $y = 5\\cos(4x - c)$가 $x = \\frac{\\pi}{8}$에서 최댓값 $5$를 가지므로\n$$\\cos\\left(4 \\cdot \\frac{\\pi}{8} - c\\right) = 1 \\implies \\cos\\left(\\frac{\\pi}{2} - c\\right) = 1$$\n따라서 $\\frac{\\pi}{2} - c = 2k\\pi$ ($k$는 정수), 즉 $c = \\frac{\\pi}{2} - 2k\\pi$이다.\n$c > 0$인 $c$의 최솟값은 $k = 0$일 때 $c = \\frac{\\pi}{2}$이다.\n그러므로 $\\frac{abc}{\\pi}$의 최솟값은 다음과 같다.\n$$\\frac{5 \\times 4 \\times \\frac{\\pi}{2}}{\\pi} = 10$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인함수의 최댓값·최솟값·주기·최댓값 위치 조건으로 계수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "domain": "[0, pi/2]",
      "elements": [
        "y = 5cos(4x - pi/2) 곡선",
        "주기 pi/2 표시",
        "최댓점 (pi/8, 5) 표시",
        "y=5, y=-5 점선"
      ],
      "reason": "최댓값 5, 주기 π/2, x=π/8에서의 최댓값 위치를 그래프 개형으로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주기·진폭 결정 후 위상 c가 주기성 때문에 여러 값을 가질 수 있음을 이용해 최소 양수 c를 골라야 한다.",
    "level": "상",
    "primaryMethod": "최댓값 5로 a=5, 주기 π/2로 b=4를 구하고 cos(π/2 - c) = 1에서 최소 양수 c=π/2를 찾는다.",
    "decisiveStep": "π/2 - c = 2kπ에서 양수 c의 최솟값 π/2를 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "그래프의 성질로 계수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "코사인함수의 진폭, 주기, 최댓값 위치 조건으로 미정계수 곱의 최솟값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "주기",
        "최댓값",
        "최솟값"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "주기",
        "대입"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_GRAPH"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-AMGM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-AMGM"
    ],
    "content": "$1$이 아닌 서로 다른 두 양수 $a, b$가 $\\log_a b = \\log_b a$를 만족시킬 때, $(4a + 5)(b + 5)$의 최솟값은?",
    "choices": [
      "$45$",
      "$47$",
      "$49$",
      "$51$",
      "$54$"
    ],
    "answer": "③",
    "solution": "$\\log_a b = \\log_b a = \\frac{1}{\\log_a b}$이므로 $(\\log_a b)^2 = 1$이다.\n즉 $\\log_a b = 1$ 또는 $\\log_a b = -1$에서 $b = a$ 또는 $b = \\frac{1}{a}$이다.\n$a$와 $b$는 서로 다르므로 $b = \\frac{1}{a}$, 즉 $ab = 1$이다.\n따라서 식을 전개하여 산술평균과 기하평균의 관계를 적용한다. ($a > 0, b > 0$)\n$$\n\\begin{aligned}\n(4a + 5)(b + 5) &= 4ab + 20a + 5b + 25 \\\\\n&= 4(1) + 25 + 20a + 5b \\\\\n&= 29 + 20a + 5b \\\\\n&\\ge 29 + 2\\sqrt{20a \\cdot 5b} \\\\\n&= 29 + 2\\sqrt{100ab} \\\\\n&= 29 + 20 = 49\n\\end{aligned}\n$$\n등호는 $20a = 5b$, 즉 $b = 4a$와 $ab = 1$을 연립한 $a = \\frac{1}{2}$, $b = 2$ ($1$이 아닌 서로 다른 두 양수)일 때 성립한다.\n따라서 구하는 최솟값은 $49$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 조건에서 ab=1을 구한 뒤 산술·기하 평균을 적용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개와 산술·기하 부등식 및 등호 조건 확인으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 양수 조건으로 b=a를 제외해 ab=1을 찾고 산술·기하 등호 조건이 a≠b, ≠1을 만족하는지 검증해야 한다.",
    "level": "상",
    "primaryMethod": "log_a b = log_b a와 a≠b에서 ab=1을 도출한 뒤 전개식 29 + 20a + 5b에 산술·기하 평균을 적용한다.",
    "decisiveStep": "ab = 1과 등호 성립 조건 a = 1/2, b = 2(서로 다름, ≠1)까지 확인하여 최솟값 49를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "산술·기하 평균과 로그"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "서로 역수 관계인 로그 등식에서 ab=1을 얻고 산술·기하 평균으로 최솟값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "AM_GM_BRIDGE",
    "item4slot": {
      "given": [
        "로그",
        "양수",
        "등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "밑변환",
        "산술기하평균"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_SYMMETRIC"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT_REWRITE",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG-QUAD-PROP",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-QUAD-PROP"
    ],
    "content": "함수 $y = \\log_3(x - 1) + \\log_3(19 - x)$에 대한 설명으로 옳은 것은?",
    "choices": [
      "그래프는 직선 $x = 10$에 대하여 대칭이다.",
      "정의역은 $\\{x \\mid x > 1\\}$이다.",
      "최솟값은 $4$이다.",
      "그래프는 점 $(2, 1)$을 지난다.",
      "치역은 실수 전체의 집합이다."
    ],
    "answer": "①",
    "solution": "진수 조건은 $x - 1 > 0$이고 $19 - x > 0$이므로 정의역은 $\\{x \\mid 1 < x < 19\\}$이다. (② 거짓)\n정의역 위에서 식을 합치면\n$$y = \\log_3\\{(x - 1)(19 - x)\\} = \\log_3\\{-(x - 10)^2 + 81\\}$$\n진수 $-(x - 10)^2 + 81$은 직선 $x = 10$에 대하여 대칭이고, $x = 10$일 때 최댓값 $81$을 갖는다.\n밑 $3 > 1$이므로 함수 $y$도 직선 $x = 10$에 대하여 대칭이고(① 참), $x = 10$에서 최댓값 $\\log_3 81 = 4$를 가지며 치역은 $\\{y \\mid y \\le 4\\}$이다. (③, ⑤ 거짓)\n또한 $x = 2$일 때 $y = \\log_3(1 \\cdot 17) = \\log_3 17 \\ne 1$이다. (④ 거짓)\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성된 로그함수의 정의역, 치역, 최댓값, 대칭성을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_QUADRATIC_GRAPH",
      "domain": "(1, 19)",
      "elements": [
        "y = log_3((x-1)(19-x)) 위로 볼록 곡선",
        "점근선 x=1, x=19 점선",
        "대칭축 x=10 및 최댓점 (10, 4)"
      ],
      "reason": "양 끝 점근선 x=1, x=19와 대칭축 x=10, 최댓값 4 구조를 그래프로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건으로 정의역을 제한하고 이차식의 대칭성과 최댓값에 따른 치역을 종합 판단해야 한다.",
    "level": "상",
    "primaryMethod": "진수 조건 1 < x < 19에서 진수를 이차식 -(x-10)^2 + 81로 정리해 대칭축 x=10과 최댓값 4를 판별한다.",
    "decisiveStep": "진수 곱을 완전제곱식으로 바꾸어 대칭축 x=10 및 치역 y <= 4를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "진수가 이차식인 로그함수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 일차 로그의 합으로 정의된 함수의 정의역, 치역, 최댓값, 대칭성을 판별하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [
      "DOMAIN_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "대칭성"
      ],
      "method": [
        "진수조건",
        "이차함수"
      ],
      "condition": []
    },
    "hold": "",
    "subUnit": "로그함수의 그래프",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIG-PARAM-RANGE",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-PARAM-RANGE"
    ],
    "content": "방정식 $3\\cos^2 x - 4\\sin x + 2 - k = 0$이 실근을 갖도록 하는 실수 $k$의 값의 범위가 $a \\le k \\le b$일 때, $b - a$의 값은?",
    "choices": [
      "$7$",
      "$\\frac{22}{3}$",
      "$\\frac{23}{3}$",
      "$8$",
      "$\\frac{25}{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\cos^2 x = 1 - \\sin^2 x$를 대입하고 $t = \\sin x$ ($-1 \\le t \\le 1$)라 치환하면 방정식은\n$$k = 3(1 - t^2) - 4t + 2 = -3t^2 - 4t + 5$$\n이 방정식이 실근을 가지려면 $k$의 값이 $-1 \\le t \\le 1$에서 이차함수 $h(t) = -3t^2 - 4t + 5$의 치역에 속해야 한다.\n$$h(t) = -3\\left(t + \\frac{2}{3}\\right)^2 + \\frac{19}{3}$$\n꼭짓점 $t = -\\frac{2}{3}$가 구간 $[-1, 1]$에 속하므로\n$$\n\\begin{aligned}\n\\text{최댓값 } b &= h\\left(-\\frac{2}{3}\\right) = \\frac{19}{3} \\\\\n\\text{최솟값 } a &= h(1) = -3 - 4 + 5 = -2\n\\end{aligned}\n$$\n따라서 $b - a = \\frac{19}{3} - (-2) = \\frac{25}{3}$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식의 실근 존재 조건을 이차함수 치역으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "QUADRATIC_INTERVAL",
      "domain": "[-1, 1]",
      "elements": [
        "h(t) = -3t^2 - 4t + 5 포물선",
        "꼭짓점 (-2/3, 19/3) 최댓값",
        "끝점 (1, -2) 최솟값"
      ],
      "reason": "t ∈ [-1, 1]에서 꼭짓점과 양 끝점의 높이를 비교해 치역 [-2, 19/3]을 시각적으로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "sin x 치환 범위 [-1, 1] 내에서 축과 더 먼 끝점 t=1을 정확히 골라 치역의 양 끝을 구해야 한다.",
    "level": "상",
    "primaryMethod": "cos^2 x = 1 - sin^2 x로 통일하고 sin x = t ∈ [-1, 1]로 치환해 k = h(t)의 최댓값과 최솟값을 구한다.",
    "decisiveStep": "축 t = -2/3가 [-1, 1] 안에 있음을 확인하고 t=1에서 최솟값 -2를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "실근을 가질 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차 삼각방정식이 실근을 갖도록 하는 상수 k의 최댓값과 최솟값의 차를 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-06"
    ],
    "conditionKeys": [],
    "integrationPattern": "SUBSTITUTION_OPT",
    "item4slot": {
      "given": [
        "삼각방정식",
        "실근"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "치환",
        "이차함수"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_SUBSTITUTION_ROOTS"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-VIETA",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-VIETA"
    ],
    "content": "이차방정식 $x^2 - 5x - 3 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $8^{\\frac{1}{\\alpha^2 - 3}} \\times 8^{\\frac{1}{\\beta^2 - 3}}$의 값은?",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{\\sqrt{2}}{2}$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$\\alpha, \\beta$가 $x^2 - 5x - 3 = 0$의 두 근이므로 $\\alpha^2 - 5\\alpha - 3 = 0$, 즉 $\\alpha^2 - 3 = 5\\alpha$이고 마찬가지로 $\\beta^2 - 3 = 5\\beta$이다.\n또한 근과 계수의 관계에 의해 $\\alpha + \\beta = 5$, $\\alpha\\beta = -3$이다.\n따라서 지수의 합을 계산하면 다음과 같다.\n$$\n\\begin{aligned}\n\\frac{1}{\\alpha^2 - 3} + \\frac{1}{\\beta^2 - 3} &= \\frac{1}{5\\alpha} + \\frac{1}{5\\beta} \\\\\n&= \\frac{\\alpha + \\beta}{5\\alpha\\beta} \\\\\n&= \\frac{5}{5 \\times (-3)} = -\\frac{1}{3}\n\\end{aligned}\n$$\n그러므로 구하는 값은 다음과 같다.\n$$8^{-\\frac{1}{3}} = (2^3)^{-\\frac{1}{3}} = 2^{-1} = \\frac{1}{2}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 근의 차수 낮추기와 근과 계수의 관계를 결합한 지수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "α^2 - 3 = 5α 치환과 근과 계수의 관계 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 방정식 대입(차수 낮추기)을 떠올리지 못하면 계산이 복잡해지는 중상위권 문항이다.",
    "level": "하",
    "primaryMethod": "α^2 - 3 = 5α, β^2 - 3 = 5β로 차수를 낮춘 뒤 근과 계수의 관계로 지수의 합 -1/3을 구한다.",
    "decisiveStep": "분모 α^2-3을 일차식 5α로 바꾸어 통분 (α+β)/(5αβ) = -1/3을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "이차방정식의 두 근과 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식의 근을 대입해 분모의 차수를 낮춘 뒤 지수법칙으로 값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "VIETA_EXP",
    "item4slot": {
      "given": [
        "이차방정식",
        "거듭제곱"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "근과계수의관계",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_QUADRATIC_ROOTS_EXPONENT_EVALUATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIG-QUAD-INEQ",
    "category": "삼각부등식",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
      "H15-M1-07-TRIG-QUAD-INEQ"
    ],
    "content": "$-\\pi \\le x \\le \\pi$에서 부등식 $2\\sin^2\\left(x - \\frac{\\pi}{4}\\right) - 3\\cos\\left(x + \\frac{\\pi}{4}\\right) + 1 \\le 0$의 해가 $a\\pi \\le x \\le b\\pi$일 때, $b - a$의 값은?",
    "choices": [
      "$\\frac{1}{3}$",
      "$\\frac{5}{12}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{4}$"
    ],
    "answer": "④",
    "solution": "$x - \\frac{\\pi}{4} = \\left(x + \\frac{\\pi}{4}\\right) - \\frac{\\pi}{2}$이므로 각변환에 의하여\n$$\\sin\\left(x - \\frac{\\pi}{4}\\right) = -\\cos\\left(x + \\frac{\\pi}{4}\\right)$$\n$t = \\cos\\left(x + \\frac{\\pi}{4}\\right)$라 치환하면 주어진 부등식은\n$$2t^2 - 3t + 1 \\le 0 \\implies (2t - 1)(t - 1) \\le 0 \\implies \\frac{1}{2} \\le t \\le 1$$\n즉 $\\cos\\left(x + \\frac{\\pi}{4}\\right) \\ge \\frac{1}{2}$이다.\n$-\\pi \\le x \\le \\pi$에서 $-\\frac{3}{4}\\pi \\le x + \\frac{\\pi}{4} \\le \\frac{5}{4}\\pi$이므로 이 범위에서 $\\cos\\left(x + \\frac{\\pi}{4}\\right) \\ge \\frac{1}{2}$의 해는\n$$-\\frac{\\pi}{3} \\le x + \\frac{\\pi}{4} \\le \\frac{\\pi}{3}$$\n각 변에서 $\\frac{\\pi}{4}$를 빼면 $-\\frac{7}{12}\\pi \\le x \\le \\frac{1}{12}\\pi$이다.\n따라서 $a = -\\frac{7}{12}$, $b = \\frac{1}{12}$이므로 $b - a = \\frac{1}{12} - \\left(-\\frac{7}{12}\\right) = \\frac{8}{12} = \\frac{2}{3}$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각변환 후 이차 삼각부등식의 해 구간 길이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "domain": "[-3pi/4, 5pi/4]",
      "elements": [
        "y = cos(u) 곡선",
        "직선 y = 1/2",
        "해 구간 [-pi/3, pi/3] 표시"
      ],
      "reason": "치환 각 u = x + π/4의 범위 [-3π/4, 5π/4]에서 cos u >= 1/2의 해 구간을 그래프로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각변환, 이차부등식, 치환 범위 [-3π/4, 5π/4]에서의 삼각부등식 풀이를 모두 정확히 수행해야 한다.",
    "level": "상",
    "primaryMethod": "sin(x-π/4) = -cos(x+π/4)로 각변환한 뒤 cos(x+π/4) >= 1/2을 평행이동 범위 [-3π/4, 5π/4]에서 푼다.",
    "decisiveStep": "범위 [-3π/4, 5π/4]에서 cos u >= 1/2의 해가 [-π/3, π/3]임을 정확히 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "각변환이 포함된 이차 삼각부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "π/2 차이나는 두 각을 각변환으로 통일해 이차 삼각부등식의 해 구간 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "SUBSTITUTION_INEQ",
    "item4slot": {
      "given": [
        "삼각부등식",
        "범위"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "삼각함수의성질",
        "치환",
        "이차부등식"
      ],
      "condition": []
    },
    "hold": "",
    "subUnit": "삼각부등식",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-07-TRIG-EQ-GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-07-TRIG-EQ-GRAPH"
    ],
    "content": "[서술형 1] 방정식 $|\\sin(\\pi x)| = \\frac{1}{7}x$의 서로 다른 실근의 개수를 구하시오.",
    "choices": [],
    "answer": "$14$",
    "solution": "방정식 $|\\sin(\\pi x)| = \\frac{1}{7}x$의 실근의 개수는 두 함수 $y = |\\sin(\\pi x)|$와 $y = \\frac{1}{7}x$의 그래프의 교점의 개수와 같다.\n먼저 $|\\sin(\\pi x)| \\ge 0$이므로 $x < 0$에서는 $\\frac{1}{7}x < 0$이 되어 교점이 존재하지 않는다.\n또한 $x > 7$에서는 $\\frac{1}{7}x > 1$이고 $|\\sin(\\pi x)| \\le 1$이므로 교점이 존재하지 않는다.\n따라서 $0 \\le x \\le 7$인 범위에서만 교점을 세면 된다.\n함수 $y = |\\sin(\\pi x)|$는 주기가 $1$이고 각 구간 $[k, k+1]$ ($k = 0, 1, \\dots, 6$)에서 위로 볼록한 아치 모양을 이루며 $x = k + \\frac{1}{2}$에서 최댓값 $1$을 갖는다.\n직선 $y = \\frac{1}{7}x$는 원점 $(0, 0)$과 점 $(7, 1)$을 잇는 직선이므로:\n- 구간 $[0, 1]$: $x = 0$에서 만나고, $x = \\frac{1}{2}$에서 $\\frac{1}{14} < 1$이므로 $(0, 1)$에서 $1$번 더 만나 총 $2$개의 교점이 생긴다.\n- 각 구간 $[k, k+1]$ ($k = 1, 2, \\dots, 6$): $x = k$에서 직선의 함숫값은 $\\frac{k}{7} > 0$, $x = k + \\frac{1}{2}$에서 직선의 함숫값은 $\\frac{2k+1}{14} < 1$ ($k=6$일 때도 $\\frac{13}{14} < 1$), $x = k+1$에서 직선의 함숫값은 $\\frac{k+1}{7} > 0$이므로 각 구간마다 정확히 $2$개의 교점이 생긴다.\n(특히 $x = 7$에서는 $|\\sin(7\\pi)| = 0 \\ne 1$이므로 교점이 아니다.)\n따라서 구하는 서로 다른 실근의 개수는 $2 \\times 7 = 14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 절댓값 그래프와 원점 통과 직선의 교점 개수를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_LINE_INTERSECT",
      "domain": "[-1, 8]",
      "elements": [
        "y = |sin(pi x)| 주기 1 아치 7개",
        "직선 y = x/7",
        "원점 (0,0) 및 점 (7, 1) 표시",
        "교점 14개 강조"
      ],
      "reason": "주기 1의 아치 7개와 점 (0,0), (7,1)을 지나는 직선의 교점이 각 구간마다 2개씩 총 14개임을 한눈에 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계점 x=0 포함 여부와 x=7 제외 여부, 그리고 마지막 구간 [6,7]의 꼭짓점 높이 비교(13/14 < 1)를 명확히 서술해야 한다.",
    "level": "상",
    "primaryMethod": "y = |sin(πx)|의 주기 1, 치역 [0, 1]과 직선 y = x/7이 (0,0), (7,1)을 지남을 이용해 구간별 교점 개수를 센다.",
    "decisiveStep": "0 <= x <= 7의 7개 단위 구간 각각에서 교점이 2개씩 생기고 x=7은 교점이 아님을 확인해 14개를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식",
      "l4": "삼각함수 그래프와 직선의 교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "|sin(πx)|와 일차함수의 교점 개수를 그래프의 주기성과 최댓값 1을 이용해 세는 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-07"
    ],
    "conditionKeys": [],
    "integrationPattern": "GRAPH_INTERSECT_CNT",
    "item4slot": {
      "given": [
        "삼각함수",
        "절댓값",
        "직선"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "그래프",
        "주기"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_GRAPH_INTERSECTION_COUNT",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_부영여고_1학기_중간_고2_수학I_유사3/q19-solution.plan.json",
    "solutionImage": "assets/images/23_부영여고_1학기_중간_고2_수학I_유사3/q19-solution.svg"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-RECIP-BRIDGE",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RECIP-BRIDGE"
    ],
    "content": "[서술형 2] 네 양수 $x, y, z, a$에 대하여 다음 두 조건을 만족시킬 때, $a^3$의 값을 구하시오.\n\n\n(가) $2^x = 5^y = a^z$\n(나) $\\log 3 + \\log xy - \\log(3x - y) = \\log z$",
    "choices": [],
    "answer": "$\\frac{125}{2}$",
    "solution": "조건 (가)에서 $2^x = 5^y = a^z = k$ ($k > 0$, $k \\ne 1$)이라 하면\n$$2 = k^{\\frac{1}{x}}, \\quad 5 = k^{\\frac{1}{y}}, \\quad a = k^{\\frac{1}{z}}$$\n(이미 $x>0$이므로 $k=2^x>1$이다.)\n다음으로 조건 (나)의 좌변을 로그의 성질로 합치면\n$$\\log\\frac{3xy}{3x - y} = \\log z \\implies \\frac{3xy}{3x - y} = z$$\n양변의 역수를 취하면 다음과 같다.\n$$\\frac{1}{z} = \\frac{3x - y}{3xy} = \\frac{1}{y} - \\frac{1}{3x}$$\n따라서 지수법칙에 의하여 $a^3$의 값은 다음과 같다.\n$$\n\\begin{aligned}\na^3 &= \\left(k^{\\frac{1}{z}}\\right)^3 = k^{\\frac{3}{z}} \\\\\n&= k^{\\frac{3}{y} - \\frac{1}{x}} \\\\\n&= \\frac{\\left(k^{\\frac{1}{y}}\\right)^3}{k^{\\frac{1}{x}}} \\\\\n&= \\frac{5^3}{2} = \\frac{125}{2}\n\\end{aligned}\n$$\n따라서 구하는 값은 $\\frac{125}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연립 지수·로그 조건식으로 미지수의 거듭제곱 값을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "k 치환과 역수 변형 대수 전개만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 식에서 진수 관계식을 끌어낸 뒤 역수를 취해 지수 법칙의 역수 형태와 결합해야 한다.",
    "level": "상",
    "primaryMethod": "2^x=5^y=a^z=k로 놓고 조건 (나)를 1/z = 1/y - 1/(3x)로 변형해 a^3 = 5^3 / 2를 구한다.",
    "decisiveStep": "3xy/(3x-y) = z의 양변 역수를 취해 3/z = 3/y - 1/x로 연결하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수와 로그의 복합 연립"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수 등식과 로그 등식을 역수 지수 관계로 연결해 값을 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "EXP_LOG_BRIDGE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "로그",
        "양수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙",
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-01-EXP-INT-SUM",
    "category": "로그의 뜻과 성질",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-01-EXP-INT-SUM"
    ],
    "content": "[서술형 3] 두 자연수 $a, b$에 대하여 부등식 $b < 2^n \\times a \\le 16b$를 만족시키는 모든 정수 $n$의 합이 $6$일 때, $a + b$가 최소가 되도록 하는 $a, b$의 값을 구하시오.",
    "choices": [],
    "answer": "$a = 2,\\ b = 1$",
    "solution": "주어진 부등식의 각 변을 양수 $a$로 나누면\n$$\\frac{b}{a} < 2^n \\le 16\\frac{b}{a}$$\n밑이 $2$인 로그를 취하면 $\\log_2\\frac{b}{a} < n \\le \\log_2\\frac{b}{a} + 4$이다.\n구간 $\\left(\\log_2\\frac{b}{a},\\ \\log_2\\frac{b}{a} + 4\\right]$의 길이는 항상 $4$이므로, 이 구간 안에 포함되는 정수 $n$은 항상 연속된 $4$개의 정수이다.\n가장 작은 정수를 $m$이라 하면 연속된 $4$개 정수의 합이 $6$이어야 하므로\n$$m + (m + 1) + (m + 2) + (m + 3) = 4m + 6 = 6 \\implies m = 0$$\n따라서 조건을 만족시키는 정수 $n$은 $0, 1, 2, 3$이다.\n이로부터 부등식의 경계 조건을 세우면 다음과 같다.\n$$-1 \\le \\log_2\\frac{b}{a} < 0 \\implies \\frac{1}{2} \\le \\frac{b}{a} < 1 \\implies b < a \\le 2b$$\n이 조건을 만족시키는 자연수 $a, b$ 중 $a + b$가 최소가 되려면 가장 작은 자연수 $b = 1$을 택할 때 $1 < a \\le 2$에서 $a = 2$이다.\n(검산: $a=2, b=1$일 때 $1 < 2^{n+1} \\le 16 \\implies 0 < n+1 \\le 4 \\implies n = 0, 1, 2, 3$으로 합이 $6$이다.)\n따라서 구하는 값은 $a = 2$, $b = 1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식의 정수 해 합 조건으로 자연수 쌍의 최솟값을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간 길이 4의 연속 정수 합 6 분석과 자연수 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간 (t, t+4] 안에 정수가 항상 4개 들어있음을 논증하고 b < a <= 2b에서 최소 자연수 쌍을 찾아야 한다.",
    "level": "상",
    "primaryMethod": "부등식을 log_2(b/a) < n <= log_2(b/a)+4로 바꾸어 연속한 4개 정수의 합이 6임을 이용해 1/2 <= b/a < 1을 구한다.",
    "decisiveStep": "구간 길이가 4이므로 정수 해가 항상 연속 4개임을 파악해 {0,1,2,3}을 확정하고 b < a <= 2b를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수부등식",
      "l4": "정수 해의 조건과 자연수 쌍"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수부등식을 만족하는 정수 n의 합 조건에서 두 자연수의 합의 최솟값을 구하는 킬러 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGER_CONDITION",
    "item4slot": {
      "given": [
        "지수부등식",
        "자연수",
        "합"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "로그",
        "부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질",
    "problemTypeKey": "PT_LOG_FLOOR_INTERVAL_ENUMERATION"
  }
];
