window.examTitle = "23_매산여고_1학기_중간_고2_수학I_유사5";
window.examDisplayTitle = "23_매산여고_1학기_중간_고2_수학I_유사3";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "$\\sqrt[3]{256} \\times 4^{-\\frac{1}{3}}$의 값은?",
    "choices": [
      "$2\\sqrt[3]{4}$",
      "$4$",
      "$4\\sqrt[3]{4}$",
      "$8$",
      "$16$"
    ],
    "answer": "②",
    "solution": "세제곱근을 유리수 지수로 나타내면 $\\sqrt[3]{256} = (4^4)^{\\frac{1}{3}} = 4^{\\frac{4}{3}}$이다.\n$$\n\\begin{aligned}\n\\sqrt[3]{256} \\times 4^{-\\frac{1}{3}} &= 4^{\\frac{4}{3}} \\times 4^{-\\frac{1}{3}} \\\\\n&= 4^{\\frac{4}{3} - \\frac{1}{3}} \\\\\n&= 4^1 = 4\n\\end{aligned}\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근의 유리수 지수 변환 및 곱셈 계산 문항으로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙 식 변형만으로 풀이가 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 4로 통일해 유리수 지수를 더하기만 하면 즉시 값이 구해진다.",
    "primaryMethod": "세제곱근 256^(1/3)을 4^(4/3)으로 고친 뒤 지수법칙으로 4^(-1/3)과 곱한다.",
    "decisiveStep": "256 = 4^4임을 이용해 지수의 합 4/3 - 1/3 = 1을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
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
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-SUB"
    ],
    "content": "$\\log_2 96 - \\log_2 3$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "밑이 $2$로 같은 로그의 차는 진수의 나눗셈으로 정리한다.\n$$\n\\begin{aligned}\n\\log_2 96 - \\log_2 3 &= \\log_2 \\frac{96}{3} \\\\\n&= \\log_2 32 \\\\\n&= \\log_2 2^5 = 5\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단순 로그 뺄셈 계산 문항이므로 도형이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수의 나눗셈과 거듭제곱 정리만으로 충분하다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 뺄셈 성질을 한 번 적용하면 2의 거듭제곱으로 바로 계산된다.",
    "primaryMethod": "밑이 2로 같은 두 로그의 차를 진수의 몫 96/3 = 32의 로그로 계산한다.",
    "decisiveStep": "log_2 32 = log_2 2^5 = 5를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-03-EXPINEQ-BASIC"
    ],
    "content": "$7^{2x-3} < 7^{19}$을 만족시키는 정수 $x$의 최댓값은?",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "②",
    "solution": "밑이 $7 > 1$이므로 지수의 부등호 방향이 그대로 유지된다.\n$$\n\\begin{aligned}\n2x - 3 &< 19 \\\\\n2x &< 22 \\\\\nx &< 11\n\\end{aligned}\n$$\n따라서 $x < 11$을 만족시키는 정수 $x$의 최댓값은 $10$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "단순 지수부등식의 정수 해 최댓값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식 풀이로 완결되므로 그림이 불필요하다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등호 방향 유지 조건만 확인하면 일차부등식으로 바로 풀린다.",
    "primaryMethod": "밑 7 > 1의 증가성을 이용해 지수부등식 2x - 3 < 19를 풀어 정수 최댓값을 구한다.",
    "decisiveStep": "x < 11에서 최대 정수 10을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "지수부등식"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN-DEG"
    ],
    "content": "호도법으로 나타낸 각 $\\frac{7}{6}\\pi$를 육십분법으로 바르게 나타낸 것은?",
    "choices": [
      "$120^\\circ$",
      "$150^\\circ$",
      "$180^\\circ$",
      "$210^\\circ$",
      "$240^\\circ$"
    ],
    "answer": "④",
    "solution": "$\\pi$ 라디안이 $180^\\circ$이므로 다음과 같이 변환한다.\n$$\n\\begin{aligned}\n\\frac{7}{6}\\pi &= \\frac{7}{6} \\times 180^\\circ \\\\\n&= 210^\\circ\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호도법 각도를 육십분법으로 단위 변환하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "비례 계산 한 줄로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단위 환산 공식 π = 180°를 그대로 적용하는 기초 문항이다.",
    "primaryMethod": "π 라디안 = 180° 관계를 대입해 7π/6을 도 단위 각도로 바꾼다.",
    "decisiveStep": "(7/6) × 180° = 210°를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "호도법"
      ],
      "goal": [
        "각"
      ],
      "method": [
        "비례"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_RADIAN_DEGREE_QUADRANT_JUDGMENT",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIANGLE-ANGLE"
    ],
    "content": "예각삼각형 $\\mathrm{ABC}$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기>\nㄱ. $\\sin(A+B) = \\sin C$\nㄴ. $\\cos\\frac{B+C}{2} = \\sin\\frac{A}{2}$\nㄷ. $\\tan(A+C) - \\tan B = 0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{ABC}$의 세 내각의 합이 $A + B + C = \\pi$이므로 각 보기를 확인한다.\n$$\n\\begin{aligned}\n\\text{ㄱ. } & A+B = \\pi - C\\text{이므로 } \\sin(A+B) = \\sin(\\pi - C) = \\sin C \\quad (\\text{참}) \\\\\n\\text{ㄴ. } & \\frac{B+C}{2} = \\frac{\\pi}{2} - \\frac{A}{2}\\text{이므로 } \\cos\\frac{B+C}{2} = \\cos\\left(\\frac{\\pi}{2} - \\frac{A}{2}\\right) = \\sin\\frac{A}{2} \\quad (\\text{참}) \\\\\n\\text{ㄷ. } & A+C = \\pi - B\\text{이므로 } \\tan(A+C) - \\tan B = \\tan(\\pi - B) - \\tan B = -2\\tan B \\\\\n& \\text{예각삼각형이므로 } 0 < B < \\frac{\\pi}{2}\\text{에서 } \\tan B > 0\\text{이고, 따라서 } -2\\tan B \\ne 0 \\quad (\\text{거짓})\n\\end{aligned}\n$$\n따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 내각 합을 이용한 삼각함수 각변환 진위 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "A+B+C=π 관계와 삼각함수 각변환 식 전개로 충분하다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "π-θ와 π/2-θ 각변환을 정확히 적용하고 예각 조건까지 확인해야 한다.",
    "primaryMethod": "A+B+C=π를 대입해 삼각함수의 각변환 공식을 적용하고 예각 조건으로 0 여부를 판별한다.",
    "decisiveStep": "tan(π-B) - tan B = -2tan B이며 예각삼각형에서 tan B > 0이므로 0이 아님을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 성질",
      "l4": "삼각형에서의 각변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형"
      ],
      "goal": [
        "등식"
      ],
      "method": [
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-VIETA"
    ],
    "content": "이차방정식 $2x^2 - x\\log_7 16 + 4 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $7^{\\alpha^2\\beta + \\alpha\\beta^2}$의 값은?",
    "choices": [
      "$4$",
      "$7$",
      "$8$",
      "$12$",
      "$16$"
    ],
    "answer": "⑤",
    "solution": "이차방정식의 근과 계수의 관계에 의하여\n$$\n\\begin{aligned}\n\\alpha + \\beta &= \\frac{\\log_7 16}{2} = \\log_7 4 \\\\\n\\alpha\\beta &= \\frac{4}{2} = 2\n\\end{aligned}\n$$\n지수를 인수분해하여 대입하면 다음과 같다.\n$$\n\\begin{aligned}\n\\alpha^2\\beta + \\alpha\\beta^2 &= \\alpha\\beta(\\alpha + \\beta) \\\\\n&= 2\\log_7 4 \\\\\n&= \\log_7 4^2 = \\log_7 16\n\\end{aligned}\n$$\n따라서 구하는 값은 다음과 같다.\n$$\n7^{\\alpha^2\\beta + \\alpha\\beta^2} = 7^{\\log_7 16} = 16\n$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 계수의 관계 및 로그 항등식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수적 인수분해와 a^(log_a b) = b 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계, 곱셈공식 변형, 로그의 밑·지수 변환을 모두 연결해야 한다.",
    "primaryMethod": "근과 계수의 관계로 α+β = log_7 4, αβ = 2를 구한 뒤 αβ(α+β)를 지수에 대입해 7^(log_7 16)을 계산한다.",
    "decisiveStep": "αβ(α+β) = 2log_7 4 = log_7 16으로 정리해 밑 7과 상쇄하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "근과 계수의 관계와 로그"
    },
    "crossConceptKeys": [
      "CC_ROOTS_COEFFICIENTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "이차방정식",
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "근과계수의관계",
        "인수분해"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-005",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_QUADRATIC_ROOTS_EXPONENT_EVALUATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXP-TRANSFORM"
    ],
    "content": "함수 $y = 5^{x+1}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 후 $y$축에 대하여 대칭이동하였더니 함수 $y = 25 \\times \\left(\\frac{1}{5}\\right)^{x-2} + 4$의 그래프와 겹쳐졌다. 상수 $m, n$에 대하여 $m+n$의 값은?",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "함수 $y = 5^{x+1}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하면\n$$y = 5^{x - m + 1} + n$$\n이를 $y$축에 대하여 대칭이동($x \\mapsto -x$)하면\n$$y = 5^{-x - m + 1} + n$$\n한편, 주어진 식을 밑이 $5$인 거듭제곱으로 정리하면 다음과 같다.\n$$\n\\begin{aligned}\ny &= 25 \\times \\left(\\frac{1}{5}\\right)^{x-2} + 4 \\\\\n&= 5^2 \\times 5^{-x+2} + 4 \\\\\n&= 5^{-x+4} + 4\n\\end{aligned}\n$$\n두 식이 일치해야 하므로 $-m + 1 = 4$, $n = 4$에서 $m = -3$, $n = 4$이다.\n따라서 $m + n = -3 + 4 = 1$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수함수의 평행이동과 대칭이동 결과 식을 비교하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변환과 계수 비교만으로 명쾌하게 풀린다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 후 대칭이동 순서에 따른 부호 변화와 25×(1/5)^(x-2)의 밑 통일을 정확히 처리해야 한다.",
    "primaryMethod": "y=5^(x+1)에 평행이동과 y축 대칭이동을 차례로 적용한 식과 25×(1/5)^(x-2)+4를 같은 밑 5로 정리해 비교한다.",
    "decisiveStep": "5^(-x-m+1)+n = 5^(-x+4)+4에서 -m+1=4, n=4를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동과 대칭이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "평행이동",
        "대칭이동"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-014",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 그래프"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-INT"
    ],
    "content": "$10 < x < 1000$이고, $\\log\\sqrt[3]{x}$와 $\\log x^4$의 차가 정수일 때, 모든 실수 $x$의 곱이 $10^{\\frac{q}{p}}$이다. 이때 $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$158$",
      "$159$",
      "$160$",
      "$161$",
      "$162$"
    ],
    "answer": "①",
    "solution": "$10 < x < 1000$이므로 $1 < \\log x < 3$이다.\n두 상용로그의 차 $\\log x^4 - \\log\\sqrt[3]{x}$를 정리하면 다음과 같다.\n$$\n\\begin{aligned}\n\\log x^4 - \\log x^{\\frac{1}{3}} &= 4\\log x - \\frac{1}{3}\\log x \\\\\n&= \\frac{11}{3}\\log x\n\\end{aligned}\n$$\n$1 < \\log x < 3$에서 각 변에 $\\frac{11}{3}$을 곱하면\n$$\\frac{11}{3} < \\frac{11}{3}\\log x < 11$$\n즉 $3.\\dot{6} < \\frac{11}{3}\\log x < 11$이고 $\\frac{11}{3}\\log x$가 정수이므로 가능한 정수는 $4, 5, 6, 7, 8, 9, 10$이다.\n각 경우에 해당하는 $\\log x$의 값의 합은 다음과 같다.\n$$\n\\begin{aligned}\n\\sum \\log x &= \\frac{3}{11}(4 + 5 + 6 + 7 + 8 + 9 + 10) \\\\\n&= \\frac{3}{11} \\times 49 = \\frac{147}{11}\n\\end{aligned}\n$$\n따라서 모든 실수 $x$의 곱은 $10^{\\frac{147}{11}}$이고 $p=11, q=147$($11$과 $147$은 서로소)이므로 $p + q = 11 + 147 = 158$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그의 차가 정수일 조건을 부등식 범위로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 범위 내 정수 나열 및 지수 합산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부등식 범위를 변환해 정수 후보를 빠짐없이 구한 뒤, x의 곱이 log x의 합에 대응함을 연결해야 한다.",
    "primaryMethod": "1 < log x < 3 범위에서 두 로그의 차 (11/3)log x가 정수가 되는 값들을 모두 찾아 log x의 합을 구한다.",
    "decisiveStep": "11/3 < (11/3)log x < 11인 정수 4~10의 합 49에 3/11을 곱해 147/11을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 차가 정수인 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "상용로그",
        "정수"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "로그",
        "부등식"
      ],
      "condition": [
        "서로소"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_DIFF",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXP-ABS-GRAPH"
    ],
    "content": "함수 $y = 5^{|x-2|} + 3$의 그래프와 직선 $y = k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$k > 4$",
      "$k \\ge 4$",
      "$k > 3$",
      "$k \\ge 3$",
      "$3 < k < 4$"
    ],
    "answer": "①",
    "solution": "$|x - 2| \\ge 0$이고 밑이 $5 > 1$이므로\n$$\n\\begin{aligned}\n5^{|x-2|} &\\ge 5^0 = 1 \\\\\ny = 5^{|x-2|} + 3 &\\ge 4\n\\end{aligned}\n$$\n함수 $y = 5^{|x-2|} + 3$의 그래프는 직선 $x = 2$에 대하여 대칭이고, $x = 2$에서 최솟값 $4$를 가지며 $x > 2$에서 증가하고 $x < 2$에서 감소한다.\n따라서 직선 $y = k$와 서로 다른 두 점에서 만나려면 $k > 4$이어야 한다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 지수함수의 최솟값과 수평선 교점 개수를 묻는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_ABS_GRAPH",
      "domain": "[-1, 5]",
      "elements": [
        "y = 5^|x-2| + 3 (x=2 대칭 V자형 곡선)",
        "최솟점 (2, 4)",
        "수평선 y=k (k>4)",
        "대칭축 x=2 점선"
      ],
      "reason": "x=2를 축으로 하는 대칭 그래프와 직선 y=k의 교점 개수가 k=4를 경계로 달라짐을 시각화한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=2에서의 최솟값 4를 구하고 등호 제외(k>4)를 구분하면 바로 풀린다.",
    "primaryMethod": "y = 5^|x-2| + 3이 x=2 대칭이고 최솟값 4를 가짐을 파악해 교점이 2개인 k의 범위를 구한다.",
    "decisiveStep": "x=2에서 최솟값 4(교점 1개)보다 큰 k > 4일 때 교점이 2개임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "절댓값이 포함된 지수함수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "절댓값",
        "직선"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "그래프",
        "대칭성"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_ABSOLUTE_PIECEWISE",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-QUAD-INEQ"
    ],
    "content": "모든 실수 $x$에 대하여 부등식\n$$x^2 - 4x\\cos\\left(\\frac{\\pi}{2}-\\theta\\right) - 2\\sqrt{3}\\cos\\left(\\frac{\\pi}{2}+\\theta\\right) > 0$$\n이 성립하도록 하는 $\\theta$의 값의 범위가 $\\alpha < \\theta < \\beta$이다. $\\alpha + \\beta$의 값은? (단, $\\frac{\\pi}{2} < \\theta < \\pi$)",
    "choices": [
      "$\\frac{7}{6}\\pi$",
      "$\\frac{5}{4}\\pi$",
      "$\\frac{4}{3}\\pi$",
      "$\\frac{3}{2}\\pi$",
      "$\\frac{5}{3}\\pi$"
    ],
    "answer": "⑤",
    "solution": "각변환 공식 $\\cos\\left(\\frac{\\pi}{2}-\\theta\\right) = \\sin\\theta$, $\\cos\\left(\\frac{\\pi}{2}+\\theta\\right) = -\\sin\\theta$를 대입한다.\n$$x^2 - 4(\\sin\\theta)x + 2\\sqrt{3}\\sin\\theta > 0$$\n이 이차부등식이 모든 실수 $x$에 대하여 성립하려면 판별식 $D < 0$이어야 한다.\n$$\n\\begin{aligned}\n\\frac{D}{4} = (-2\\sin\\theta)^2 - 2\\sqrt{3}\\sin\\theta &< 0 \\\\\n4\\sin^2\\theta - 2\\sqrt{3}\\sin\\theta &< 0 \\\\\n2\\sin\\theta(2\\sin\\theta - \\sqrt{3}) &< 0 \\\\\n0 < \\sin\\theta &< \\frac{\\sqrt{3}}{2}\n\\end{aligned}\n$$\n$\\frac{\\pi}{2} < \\theta < \\pi$인 범위에서 $0 < \\sin\\theta < \\frac{\\sqrt{3}}{2}$을 만족시키는 $\\theta$의 범위는 $\\frac{2}{3}\\pi < \\theta < \\pi$이다.\n따라서 $\\alpha = \\frac{2}{3}\\pi$, $\\beta = \\pi$이므로 $\\alpha + \\beta = \\frac{5}{3}\\pi$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차부등식의 절대부등식 판별식과 삼각부등식을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "domain": "[pi/2, pi]",
      "elements": [
        "y = sin(theta) 곡선",
        "수평선 y = sqrt(3)/2",
        "해 구간 (2pi/3, pi) 표시"
      ],
      "reason": "제2사분면에서 sinθ < √3/2의 해 구간을 사인 그래프 위에서 직관적으로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각변환의 부호, 이차부등식 판별식, 사분면 제한 삼각부등식의 세 단계를 모두 정확히 연결해야 한다.",
    "primaryMethod": "cos(π/2±θ)를 각변환한 뒤 이차부등식의 판별식 D/4 < 0으로부터 0 < sinθ < √3/2의 해를 구한다.",
    "decisiveStep": "4sin^2θ - 2√3 sinθ < 0에서 0 < sinθ < √3/2을 얻고 (π/2, π)에서 (2π/3, π)를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각부등식",
      "l4": "판별식과 삼각부등식"
    },
    "crossConceptKeys": [
      "CC_TRIGONOMETRIC_IDENTITY",
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "이차부등식",
        "삼각함수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "판별식",
        "삼각부등식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각부등식"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TERMINAL-RAY"
    ],
    "content": "각 $4\\theta$를 나타내는 동경과 각 $9\\theta$를 나타내는 동경이 일직선 위에 있고 방향이 반대일 때, $\\tan\\left(\\theta - \\frac{7}{20}\\pi\\right)$의 값은? (단, $\\frac{\\pi}{2} < \\theta < \\pi$)",
    "choices": [
      "$-\\sqrt{3}$",
      "$-1$",
      "$1$",
      "$\\sqrt{3}$",
      "$2$"
    ],
    "answer": "③",
    "solution": "두 동경이 일직선 위에 있고 방향이 반대이므로 두 각의 차는 $(2n+1)\\pi$ ($n$은 정수) 꼴이다.\n$$\n\\begin{aligned}\n9\\theta - 4\\theta &= 2n\\pi + \\pi \\\\\n5\\theta &= (2n+1)\\pi \\\\\n\\theta &= \\frac{2n+1}{5}\\pi\n\\end{aligned}\n$$\n$\\frac{\\pi}{2} < \\theta < \\pi$이므로\n$$\\frac{1}{2} < \\frac{2n+1}{5} < 1 \\implies \\frac{5}{2} < 2n+1 < 5$$\n이를 만족시키는 정수 $n$은 $n = 1$뿐이므로 $\\theta = \\frac{3}{5}\\pi$이다.\n따라서 구하는 값은 다음과 같다.\n$$\n\\begin{aligned}\n\\tan\\left(\\theta - \\frac{7}{20}\\pi\\right) &= \\tan\\left(\\frac{3}{5}\\pi - \\frac{7}{20}\\pi\\right) \\\\\n&= \\tan\\left(\\frac{12 - 7}{20}\\pi\\right) \\\\\n&= \\tan\\frac{\\pi}{4} = 1\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경의 위치 관계(일직선 반대 방향)를 일반각으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차의 일반각 식과 범위 내 정수 결정으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반각 조건에서 범위 내 유일한 정수 n을 고른 뒤 특수각 탄젠트 값을 계산해야 한다.",
    "primaryMethod": "9θ - 4θ = (2n+1)π에서 범위 내 θ = 3π/5를 구한 뒤 tan(θ - 7π/20)에 대입한다.",
    "decisiveStep": "5θ = (2n+1)π와 π/2 < θ < π에서 n=1, θ = 3π/5를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "두 동경의 위치 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각",
        "일반각"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "일차방정식",
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-029",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_COTERMINAL_ANGLES_SYMMETRY_SYSTEM",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-BASE-CHANGE"
    ],
    "content": "$1$이 아닌 양수 $x, y$에 대하여\n$$\\frac{1}{\\log_x 11} + \\frac{1}{\\log_{y^2} 121} - \\frac{1}{\\log_5 11} = \\log_{11} 15$$\n을 만족시키는 $xy$의 값은?",
    "choices": [
      "$60$",
      "$75$",
      "$90$",
      "$105$",
      "$120$"
    ],
    "answer": "②",
    "solution": "로그의 밑과 진수를 바꾸는 역수 성질 $\\frac{1}{\\log_a b} = \\log_b a$를 적용한다.\n특히 $\\log_{y^2} 121 = \\log_{y^2} 11^2 = \\frac{2}{2}\\log_y 11 = \\log_y 11$이므로 좌변은 다음과 같이 정리된다.\n$$\n\\begin{aligned}\n\\frac{1}{\\log_x 11} + \\frac{1}{\\log_{y^2} 121} - \\frac{1}{\\log_5 11} &= \\log_{11} x + \\log_{11} y - \\log_{11} 5 \\\\\n&= \\log_{11} \\frac{xy}{5}\n\\end{aligned}\n$$\n주어진 등식에 의해 $\\log_{11} \\frac{xy}{5} = \\log_{11} 15$이므로\n$$\\frac{xy}{5} = 15 \\implies xy = 75$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑 변환 역수 성질과 방정식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수적 로그 식 정리만으로 충분하다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "y^2과 121=11^2의 거듭제곱 처리 및 세 항의 밑 통일을 정확히 수행해야 한다.",
    "primaryMethod": "1/log_a b = log_b a 성질로 모든 항의 밑을 11로 통일해 log_11(xy/5) = log_11 15를 푼다.",
    "decisiveStep": "log_{y^2} 121 = log_y 11임을 파악해 역수가 log_11 y가 됨을 정리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "양수"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "밑변환",
        "로그방정식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-SET-ABS"
    ],
    "content": "전체집합 $U = \\{\\theta \\mid 0 \\le \\theta < 2\\pi\\}$의 두 부분집합\n$$A = \\{\\theta \\mid |\\sin\\theta| - |\\cos\\theta| = \\sin\\theta - \\cos\\theta\\}$$\n$$B = \\left\\{\\theta \\;\\middle|\\; \\cos\\left(\\frac{\\pi}{2} - \\theta\\right) \\ge \\frac{\\sqrt{3}}{2}\\right\\}$$\n에 대하여 집합 $A \\cup B = \\{\\theta \\mid \\alpha \\le \\theta \\le \\beta \\text{ 또는 } \\theta = \\gamma\\}$이다. 이때 $\\alpha + \\beta + \\gamma$의 값은?",
    "choices": [
      "$\\frac{19}{12}\\pi$",
      "$\\frac{5}{3}\\pi$",
      "$\\frac{7}{4}\\pi$",
      "$\\frac{11}{6}\\pi$",
      "$\\frac{23}{12}\\pi$"
    ],
    "answer": "⑤",
    "solution": "먼저 집합 $A$의 조건식을 $|\\sin\\theta| - \\sin\\theta = |\\cos\\theta| - \\cos\\theta$로 변형하여 $0 \\le \\theta < 2\\pi$에서 사분면별로 확인한다.\n$$\n\\begin{aligned}\n&\\text{(i) } 0 \\le \\theta \\le \\frac{\\pi}{2}\\text{: } \\sin\\theta \\ge 0, \\cos\\theta \\ge 0\\text{이므로 } 0 = 0\\text{ (항상 성립)} \\\\\n&\\text{(ii) } \\frac{\\pi}{2} < \\theta \\le \\pi\\text{: } \\sin\\theta \\ge 0, \\cos\\theta < 0\\text{이므로 } 0 = -2\\cos\\theta \\text{ (해 없음)} \\\\\n&\\text{(iii) } \\pi < \\theta \\le \\frac{3}{2}\\pi\\text{: } \\sin\\theta < 0, \\cos\\theta \\le 0\\text{이므로 } -2\\sin\\theta = -2\\cos\\theta \\implies \\theta = \\frac{5}{4}\\pi \\\\\n&\\text{(iv) } \\frac{3}{2}\\pi < \\theta < 2\\pi\\text{: } \\sin\\theta < 0, \\cos\\theta > 0\\text{이므로 } -2\\sin\\theta = 0 \\text{ (해 없음)}\n\\end{aligned}\n$$\n따라서 $A = \\left\\{\\theta \\;\\middle|\\; 0 \\le \\theta \\le \\frac{\\pi}{2} \\text{ 또는 } \\theta = \\frac{5}{4}\\pi\\right\\}$이다.\n다음으로 집합 $B$는 $\\cos\\left(\\frac{\\pi}{2}-\\theta\\right) = \\sin\\theta \\ge \\frac{\\sqrt{3}}{2}$이므로\n$$B = \\left\\{\\theta \\;\\middle|\\; \\frac{\\pi}{3} \\le \\theta \\le \\frac{2}{3}\\pi\\right\\}$$\n그러므로 합집합 $A \\cup B$는 다음과 같다.\n$$A \\cup B = \\left\\{\\theta \\;\\middle|\\; 0 \\le \\theta \\le \\frac{2}{3}\\pi \\text{ 또는 } \\theta = \\frac{5}{4}\\pi\\right\\}$$\n따라서 $\\alpha = 0$, $\\beta = \\frac{2}{3}\\pi$, $\\gamma = \\frac{5}{4}\\pi$이므로 $\\alpha + \\beta + \\gamma = \\frac{2}{3}\\pi + \\frac{5}{4}\\pi = \\frac{23}{12}\\pi$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 삼각방정식과 삼각부등식의 해집합 합집합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE_SUBSET",
      "elements": [
        "단위원",
        "집합 A 구간 [0, pi/2] 및 점 5pi/4 표시",
        "집합 B 구간 [pi/3, 2pi/3] 표시",
        "합집합 [0, 2pi/3] 확인"
      ],
      "reason": "단위원 위에서 집합 A의 점·호와 집합 B의 호가 합쳐지는 기하 구조를 보여준다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 등식을 사분면별로 빠짐없이 분류해 고립해 5π/4를 찾아내고 합집합 구간을 정확히 합쳐야 한다.",
    "primaryMethod": "집합 A를 사분면별 부호 분류로 구하고 집합 B는 sinθ ≥ √3/2의 해로 구해 A∪B의 경계를 합산한다.",
    "decisiveStep": "집합 A에 제1사분면 [0, π/2]뿐 아니라 제3사분면의 고립점 θ = 5π/4가 포함됨을 찾아내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각방정식과 부등식",
      "l4": "절댓값이 포함된 삼각식의 집합"
    },
    "crossConceptKeys": [
      "CC_TRIGONOMETRIC_IDENTITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "집합",
        "삼각함수",
        "절댓값"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "경우분류",
        "삼각부등식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각부등식"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-DEF-REL"
    ],
    "content": "원 $x^2 + y^2 = 16$ 위의 점 $\\mathrm{P}(x, y)$에 대하여 원점 $\\mathrm{O}$와 점 $\\mathrm{P}$를 지나는 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 하자. $\\frac{y}{x} + \\frac{x}{y} = -\\frac{13}{6}$일 때, $\\sin\\theta - \\cos\\theta$의 값은? (단, 점 $\\mathrm{P}$는 제$4$사분면 위의 점이다.)",
    "choices": [
      "$-\\frac{7\\sqrt{13}}{13}$",
      "$-\\frac{5\\sqrt{13}}{13}$",
      "$-\\frac{3\\sqrt{13}}{13}$",
      "$\\frac{5\\sqrt{13}}{13}$",
      "$\\frac{7\\sqrt{13}}{13}$"
    ],
    "answer": "②",
    "solution": "삼각함수의 정의에 의해 $\\tan\\theta = \\frac{y}{x}$이므로 주어진 조건을 변형하면\n$$\n\\begin{aligned}\n\\frac{y}{x} + \\frac{x}{y} &= \\tan\\theta + \\frac{1}{\\tan\\theta} \\\\\n&= \\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta} \\\\\n&= \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} \\\\\n&= \\frac{1}{\\sin\\theta\\cos\\theta} = -\\frac{13}{6}\n\\end{aligned}\n$$\n따라서 $\\sin\\theta\\cos\\theta = -\\frac{6}{13}$이다.\n이제 $(\\sin\\theta - \\cos\\theta)^2$을 구하면 다음과 같다.\n$$\n\\begin{aligned}\n(\\sin\\theta - \\cos\\theta)^2 &= 1 - 2\\sin\\theta\\cos\\theta \\\\\n&= 1 - 2\\left(-\\frac{6}{13}\\right) = \\frac{25}{13}\n\\end{aligned}\n$$\n점 $\\mathrm{P}$가 제$4$사분면 위의 점이므로 $\\sin\\theta < 0$, $\\cos\\theta > 0$이고, 따라서 $\\sin\\theta - \\cos\\theta < 0$이다.\n$$\\sin\\theta - \\cos\\theta = -\\sqrt{\\frac{25}{13}} = -\\frac{5\\sqrt{13}}{13}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위의 동경과 삼각함수 정의·상호관계를 이용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "y/x = tanθ 변환 및 제곱근 부호 판별로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표비를 삼각함수의 곱으로 바꾸고 완전제곱식과 사분면 부호 판정까지 연계해야 한다.",
    "primaryMethod": "y/x = tanθ임을 이용해 sinθcosθ = -6/13을 구한 뒤 (sinθ - cosθ)^2과 사분면 부호로 값을 구한다.",
    "decisiveStep": "제4사분면에서 sinθ < 0, cosθ > 0이므로 sinθ - cosθ < 0임을 적용해 음의 제곱근을 택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 정의와 식 변형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "각",
        "사분면"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의상호관계",
        "곱셈공식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
    "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-INEQ-PARAM"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $9^x + 5 \\times 3^x - 5 \\ge k(3^x - 1)$이 성립하도록 하는 상수 $k$의 값의 범위는?",
    "choices": [
      "$5 \\le k \\le 9$",
      "$5 < k < 9$",
      "$k \\le 5$ 또는 $k \\ge 9$",
      "$1 \\le k \\le 9$",
      "$k \\ge 5$"
    ],
    "answer": "①",
    "solution": "$t = 3^x$ ($t > 0$)이라 치환하면 주어진 부등식은 $t > 0$인 모든 $t$에 대하여 다음이 성립하는 조건과 같다.\n$$t^2 + (5 - k)t + (k - 5) \\ge 0$$\n$h(t) = t^2 + (5 - k)t + (k - 5)$라 하면 이차함수 $h(t)$의 그래프의 축은 $t = \\frac{k - 5}{2}$이다.\n$$\n\\begin{aligned}\n&\\text{(i) } \\frac{k - 5}{2} \\le 0\\text{, 즉 } k \\le 5\\text{일 때:} \\\\\n&\\quad t > 0\\text{에서 } h(t)\\text{는 증가하므로 } h(0) = k - 5 \\ge 0\\text{이어야 한다.} \\\\\n&\\quad\\text{따라서 } k = 5\\text{이다.} \\\\[6pt]\n&\\text{(ii) } \\frac{k - 5}{2} > 0\\text{, 즉 } k > 5\\text{일 때:} \\\\\n&\\quad\\text{최솟값이 꼭짓점에서 나타나므로 판별식 } D \\le 0\\text{이어야 한다.} \\\\\n&\\quad D = (5 - k)^2 - 4(k - 5) = (k - 5)(k - 9) \\le 0 \\\\\n&\\quad\\text{따라서 } 5 < k \\le 9\\text{이다.}\n\\end{aligned}\n$$\n(i), (ii)에 의하여 구하는 상수 $k$의 값의 범위는 $5 \\le k \\le 9$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환된 지수부등식이 항상 성립할 상수 범위를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "QUADRATIC_ON_RAY",
      "domain": "t > 0",
      "elements": [
        "t > 0 영역",
        "축 t=(k-5)/2 <= 0일 때 h(0)>=0",
        "축 t=(k-5)/2 > 0일 때 D<=0 포물선 개형"
      ],
      "reason": "t > 0 제한 범위에서 이차함수의 축 위치에 따른 경계 분류를 한눈에 이해할 수 있다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환 후 t > 0 제한 때문에 단순 판별식 D ≤ 0 외에 축이 0 이하인 경계 k=5를 반드시 점검해야 한다.",
    "primaryMethod": "3^x = t(>0)로 치환한 이차부등식 h(t) >= 0의 축 위치 (k-5)/2의 부호로 경우를 나누어 k의 범위를 구한다.",
    "decisiveStep": "t > 0 제한 구간 때문에 축 ≤ 0인 경우 h(0) ≥ 0에서 k=5가 포함됨을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "항상 성립하는 지수부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "지수부등식",
        "상수"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "치환",
        "경우분류",
        "판별식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-018",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-COMP-INEQ"
    ],
    "content": "두 함수 $f(x) = \\log_{\\sqrt{2}} \\frac{x}{4}$, $g(x) = x^2 - 3x$에 대하여 연립부등식\n$$\\begin{cases} g(f(x)) < 0 \\\\ f(g(x) + 4) < c \\end{cases}$$\n를 만족시키는 정수 $x$의 개수가 $4$가 되도록 하는 자연수 $c$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "첫 번째 부등식 $g(f(x)) < 0$에서 진수 조건 $x > 0$이고\n$$\n\\begin{aligned}\n\\{f(x)\\}^2 - 3f(x) < 0 &\\implies 0 < f(x) < 3 \\\\\n&\\implies 0 < \\log_{\\sqrt{2}} \\frac{x}{4} < 3 \\\\\n&\\implies 1 < \\frac{x}{4} < (\\sqrt{2})^3 = 2\\sqrt{2} \\\\\n&\\implies 4 < x < 8\\sqrt{2}\n\\end{aligned}\n$$\n$8\\sqrt{2} = \\sqrt{128} \\approx 11.31$이므로 첫 번째 부등식을 만족시키는 정수 $x$는 $5, 6, 7, 8, 9, 10, 11$이다.\n두 번째 부등식 $f(g(x)+4) < c$에서\n$$\\log_{\\sqrt{2}} \\frac{x^2 - 3x + 4}{4} < c \\implies 0 < x^2 - 3x + 4 < 4 \\cdot (\\sqrt{2})^c$$\n이때 $x^2 - 3x + 4 = \\left(x - \\frac{3}{2}\\right)^2 + \\frac{7}{4} > 0$은 항상 성립하며, $x = 5, 6, 7, 8, 9$에 대한 $x^2 - 3x + 4$의 값은 다음과 같다.\n$$\n\\begin{aligned}\nx = 5 &: 25 - 15 + 4 = 14 \\\\\nx = 6 &: 36 - 18 + 4 = 22 \\\\\nx = 7 &: 49 - 21 + 4 = 32 \\\\\nx = 8 &: 64 - 24 + 4 = 44 \\\\\nx = 9 &: 81 - 27 + 4 = 58\n\\end{aligned}\n$$\n연립부등식을 만족시키는 정수 $x$가 $5, 6, 7, 8$의 $4$개가 되려면\n$$44 < 4 \\cdot (\\sqrt{2})^c \\le 58 \\implies 11 < 2^{\\frac{c}{2}} \\le 14.5$$\n$c = 6$이면 $2^3 = 8$, $c = 7$이면 $2^{3.5} = 8\\sqrt{2} \\approx 11.31$, $c = 8$이면 $2^4 = 16$이므로 이를 만족시키는 자연수 $c$는 $7$뿐이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성함수와 로그부등식을 연립해 정수 해 개수를 맞추는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정수 후보 대입과 지수 부등식 범위 판별로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수 부등식 두 개를 차례로 풀고 정수 개수가 4개가 되는 경계 부등식을 세워야 한다.",
    "primaryMethod": "첫째 부등식으로 정수 후보 {5..11}을 구한 뒤, 둘째 부등식에 대입해 44 < 4·(√2)^c <= 58인 자연수 c를 찾는다.",
    "decisiveStep": "x=8일 때 값 44와 x=9일 때 값 58 사이에 4·2^(c/2)가 놓이도록 자연수 c=7을 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "연립로그부등식의 정수해"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "이차함수",
        "연립부등식"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "합성함수",
        "로그부등식"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-026",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXP-GEOM-RATIO"
    ],
    "content": "함수 $y = \\left(\\frac{1}{25}\\right)^x$의 그래프 위의 점 $\\mathrm{A}$를 지나는 직선이 함수 $y = \\left(\\frac{1}{5}\\right)^x$의 그래프와 만나는 점을 $\\mathrm{B}$, $x$축과 만나는 점을 $\\mathrm{C}$라 하고, 점 $\\mathrm{B}$를 지나고 $x$축에 평행한 직선이 곡선 $y = \\left(\\frac{1}{25}\\right)^x$과 만나는 점을 $\\mathrm{D}$라 하자. $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 2 : 1$이고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}}$일 때, 삼각형 $\\mathrm{ABD}$의 넓이는? (단, 점 $\\mathrm{B}$의 $y$좌표는 $1$보다 크다.)",
    "choices": [
      "$9\\log_5 3$",
      "$18\\log_5 3$",
      "$6\\log_5 3$",
      "$9\\log_5 2$",
      "$12\\log_5 3$"
    ],
    "answer": "①",
    "solution": "두 점 $\\mathrm{A}$, $\\mathrm{B}$의 $x$좌표를 각각 $a$, $b$라 하고, 점 $\\mathrm{D}$의 $x$좌표를 $d$라 하자.\n점 $\\mathrm{B}\\left(b, 5^{-b}\\right)$와 점 $\\mathrm{D}\\left(d, 5^{-2d}\\right)$의 $y$좌표가 같으므로 $5^{-b} = 5^{-2d}$에서 $d = \\frac{b}{2}$이다.\n한편 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}}$이고 $\\overline{\\mathrm{BD}}$가 $x$축과 평행하므로, 점 $\\mathrm{A}$에서 선분 $\\mathrm{BD}$에 내린 수선의 발이 $\\mathrm{BD}$의 중점이다. 따라서\n$$a = \\frac{b + d}{2} = \\frac{b + \\frac{b}{2}}{2} = \\frac{3}{4}b$$\n또한 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 2 : 1$이고 점 $\\mathrm{C}$가 $x$축 위의 점이므로, 두 점 $\\mathrm{A}$, $\\mathrm{B}$의 $y$좌표의 비는 다음과 같다.\n$$y_{\\mathrm{A}} : y_{\\mathrm{B}} = (2 + 1) : 1 = 3 : 1$$\n즉 $5^{-2a} = 3 \\cdot 5^{-b}$에 $a = \\frac{3}{4}b$를 대입하면\n$$\n\\begin{aligned}\n5^{-\\frac{3}{2}b} &= 3 \\cdot 5^{-b} \\\\\n5^{-\\frac{b}{2}} &= 3\n\\end{aligned}\n$$\n따라서 $y_{\\mathrm{B}} = 5^{-b} = 3^2 = 9$, $y_{\\mathrm{A}} = 3 \\cdot 9 = 27$이고, $-\\frac{b}{2} = \\log_5 3$이다.\n선분 $\\mathrm{BD}$의 길이는 $d - b = \\frac{b}{2} - b = -\\frac{b}{2} = \\log_5 3$ (점 $\\mathrm{B}$의 $y$좌표가 $1$보다 크므로 $b < 0$이고 $d > b$)이고, 높이는 $y_{\\mathrm{A}} - y_{\\mathrm{B}} = 27 - 9 = 18$이다.\n따라서 삼각형 $\\mathrm{ABD}$의 넓이는 다음과 같다.\n$$\\frac{1}{2} \\times \\overline{\\mathrm{BD}} \\times (y_{\\mathrm{A}} - y_{\\mathrm{B}}) = \\frac{1}{2} \\times \\log_5 3 \\times 18 = 9\\log_5 3$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수함수 곡선 위의 점들의 길이 비와 이등변삼각형 조건이 문장으로 명확히 주어진다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_GEOMETRY",
      "domain": "[-3, 1]",
      "elements": [
        "y=(1/25)^x 곡선",
        "y=(1/5)^x 곡선",
        "직선 ABC와 x축 교점 C",
        "수평선 BD (y=9)",
        "이등변삼각형 ABD (AB=AD) 및 수선의 발"
      ],
      "reason": "수평선 BD와 이등변삼각형 ABD의 중점 성질(a=(b+d)/2) 및 높이 비(3:1)를 도형으로 명확히 보여준다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이등변삼각형 대칭으로 x좌표 비를 찾고, 닮음으로 y좌표 비를 연결해 지수방정식을 풀어야 한다.",
    "primaryMethod": "y좌표 동일 조건으로 d=b/2, 이등변삼각형 AB=AD로 a=3b/4를 구한 뒤 내분비 3:1로 5^(-b/2)=3을 이끌어 넓이를 구한다.",
    "decisiveStep": "이등변삼각형 성질에서 a = (b+d)/2 = 3b/4를 찾고 y_A = 3y_B에 대입해 5^(-b/2) = 3을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "지수함수 그래프와 도형의 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "직선",
        "이등변삼각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "좌표",
        "닮음"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-LINE-DIST"
    ],
    "content": "기울기가 $-1$인 직선 $l$이 곡선 $y = \\log_3 x$와 만나는 점을 $\\mathrm{A}(a, b)$, 곡선 $y = \\log_9(x+9)$와 만나는 점을 $\\mathrm{B}(c, d)$라 하자. $\\overline{\\mathrm{AB}} = \\sqrt{2}$일 때, $a + c$의 값은? (단, $1 < a < c$)",
    "choices": [
      "$27$",
      "$29$",
      "$30$",
      "$31$",
      "$33$"
    ],
    "answer": "④",
    "solution": "직선 $l$의 기울기가 $-1$이고 $\\overline{\\mathrm{AB}} = \\sqrt{2}$, $a < c$이므로\n$$c - a = 1, \\quad b - d = 1$$\n즉 $c = a + 1$, $d = b - 1$이다.\n점 $\\mathrm{A}(a, b)$는 $y = \\log_3 x$ 위의 점이므로 $b = \\log_3 a$이고, 점 $\\mathrm{B}(a+1, b-1)$은 $y = \\log_9(x+9)$ 위의 점이므로\n$$\n\\begin{aligned}\n\\log_3 a - 1 &= \\log_9(a + 10) \\\\\n2\\log_3 a - 2 &= \\log_3(a + 10) \\\\\n\\log_3 \\frac{a^2}{9} &= \\log_3(a + 10)\n\\end{aligned}\n$$\n따라서 방정식을 풀면 다음과 같다.\n$$\n\\begin{aligned}\na^2 &= 9a + 90 \\\\\na^2 - 9a - 90 &= 0 \\\\\n(a - 15)(a + 6) &= 0\n\\end{aligned}\n$$\n$a > 1$이므로 $a = 15$이고, $c = a + 1 = 16$이다.\n따라서 $a + c = 15 + 16 = 31$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기울기가 -1인 직선과 두 로그곡선의 교점 거리를 다루는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_LINE_INTERSECT",
      "domain": "[1, 20]",
      "elements": [
        "y=log_3 x 곡선",
        "y=log_9(x+9) 곡선",
        "기울기 -1 직선 l",
        "교점 A(15, log_3 15), B(16, log_3 5)",
        "가로 1, 세로 1 직각삼각형 표시"
      ],
      "reason": "기울기 -1 직선과 거리 √2로부터 가로·세로 차가 각각 1임을 기하적으로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기와 선분 길이를 좌표 차로 환원한 뒤 밑이 다른 로그방정식을 이차방정식으로 풀어야 한다.",
    "primaryMethod": "기울기 -1과 거리 √2에서 c=a+1, d=b-1을 얻어 로그방정식 a^2 = 9(a+10)을 푼다.",
    "decisiveStep": "log_3 a - 1 = log_9(a+10)을 밑 3으로 통일해 이차방정식 a^2 - 9a - 90 = 0을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "기울기가 주어진 직선과 로그함수"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "기울기"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "좌표",
        "로그방정식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-EQ-SUB"
    ],
    "content": "방정식 $(\\log_4 4x)(\\log_{16} 64x) = 4$를 만족시키는 모든 실수 $x$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{1}{1024}, 4$",
    "solution": "진수 조건은 $x > 0$이다. 밑을 $4$로 통일하면 $\\log_{16} 64x = \\frac{1}{2}\\log_4(64x) = \\frac{1}{2}(\\log_4 x + 3)$이므로 $t = \\log_4 x$라 치환한다.\n$$\n\\begin{aligned}\n(t + 1) \\cdot \\frac{t + 3}{2} &= 4 \\\\\n(t + 1)(t + 3) &= 8 \\\\\nt^2 + 4t - 5 &= 0 \\\\\n(t + 5)(t - 1) &= 0\n\\end{aligned}\n$$\n따라서 $t = -5$ 또는 $t = 1$이다.\n$\\log_4 x = -5 \\implies x = 4^{-5} = \\frac{1}{1024}$, $\\log_4 x = 1 \\implies x = 4^1 = 4$이며 모두 $x > 0$을 만족시킨다.\n따라서 구하는 모든 실수 $x$의 값은 $\\frac{1}{1024}, 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그방정식을 치환해 이차방정식으로 푸는 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 통일과 t 치환 전개로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 16을 4^2으로 변환해 분수 계수를 정리하고 치환 방정식의 두 근을 모두 x로 환원해야 한다.",
    "primaryMethod": "밑을 4로 통일하고 t = log_4 x로 치환해 이차방정식 t^2 + 4t - 5 = 0의 해를 구한다.",
    "decisiveStep": "(t+1)(t+3)/2 = 4에서 t = -5, 1을 구해 x = 4^t로 되돌리는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "치환을 이용한 로그방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그방정식"
      ],
      "goal": [
        "실근"
      ],
      "method": [
        "치환",
        "이차방정식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-023",
    "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
    "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-QUAD-MAXMIN"
    ],
    "content": "실수 $k$에 대하여 함수\n$$f(x) = \\cos^2\\left(x - \\frac{7}{12}\\pi\\right) - \\cos\\left(x - \\frac{\\pi}{12}\\right) + k$$\n의 최댓값이 $7$, 최솟값이 $m$일 때, $m$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{19}{4}$",
    "solution": "$x - \\frac{7}{12}\\pi = \\left(x - \\frac{\\pi}{12}\\right) - \\frac{\\pi}{2}$이므로 각변환에 의하여\n$$\\cos\\left(x - \\frac{7}{12}\\pi\\right) = \\sin\\left(x - \\frac{\\pi}{12}\\right)$$\n따라서 $t = \\cos\\left(x - \\frac{\\pi}{12}\\right)$ ($-1 \\le t \\le 1$)이라 치환하면 $\\sin^2\\left(x - \\frac{\\pi}{12}\\right) = 1 - t^2$이므로\n$$\n\\begin{aligned}\nf(x) &= (1 - t^2) - t + k \\\\\n&= -\\left(t + \\frac{1}{2}\\right)^2 + k + \\frac{5}{4}\n\\end{aligned}\n$$\n$-1 \\le t \\le 1$에서 $t = -\\frac{1}{2}$일 때 최댓값 $k + \\frac{5}{4}$를 가지므로\n$$k + \\frac{5}{4} = 7 \\implies k = \\frac{23}{4}$$\n또한 $t = 1$일 때 최솟값 $m$을 가지므로\n$$m = 1 - 1^2 - 1 + \\frac{23}{4} = \\frac{19}{4}$$\n따라서 $m = \\frac{19}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 각변환과 이차함수 치환으로 최대·최소를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제한된 구간 [-1, 1]에서의 이차함수 완전제곱식 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 각의 차가 π/2임을 포착해 각변환하고 [-1, 1]에서 이차함수의 최댓값·최솟값을 구해야 한다.",
    "primaryMethod": "x - 7π/12 = (x - π/12) - π/2 관계로 각변환한 뒤 cos(x - π/12) = t ∈ [-1, 1]로 치환해 최대·최소를 구한다.",
    "decisiveStep": "각변환으로 sin^2을 1-t^2으로 바꾸고 t=-1/2에서 최대, t=1에서 최소임을 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 최대·최소",
      "l4": "치환을 이용한 최대·최소"
    },
    "crossConceptKeys": [
      "CC_TRIGONOMETRIC_IDENTITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수",
        "최댓값"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "삼각함수의성질",
        "치환",
        "이차함수"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-042",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXP-LOG-INV"
    ],
    "content": "$1$보다 큰 상수 $a$에 대하여 직선 $y = -x + 9$가 두 곡선 $y = a^x$, $y = \\log_a x$와 제$1$사분면에서 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 함수 $y = a^x$의 그래프와 $y$축의 교점을 $\\mathrm{C}$, 함수 $y = \\log_a x$의 그래프와 $x$축의 교점을 $\\mathrm{D}$라 하고 사각형 $\\mathrm{ACDB}$의 넓이가 $32$일 때, 다음 물음에 답하시오.\n\n\n(1) 선분 $\\mathrm{AB}$의 길이를 구하시오. [3점]\n(2) 점 $\\mathrm{A}$의 좌표와 상수 $a$의 값을 각각 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $7\\sqrt{2}$, (2) $\\mathrm{A}(1, 8),\\ a = 8$",
    "solution": "(1) 두 함수 $y = a^x$과 $y = \\log_a x$는 서로 역함수 관계이므로 직선 $y = x$에 대하여 대칭이다.\n직선 $y = -x + 9$도 직선 $y = x$에 대하여 대칭이므로 두 교점 $\\mathrm{A}$, $\\mathrm{B}$는 $y = x$ 대칭이고, $\\mathrm{A}(p, q)$라 하면 $\\mathrm{B}(q, p)$이다.\n또한 $\\mathrm{C}(0, 1)$, $\\mathrm{D}(1, 0)$이므로 직선 $\\mathrm{CD}$의 방정식은 $x + y = 1$이고 $\\overline{\\mathrm{CD}} = \\sqrt{2}$이다.\n두 직선 $x + y = 1$과 $x + y = 9$는 평행하므로 사각형 $\\mathrm{ACDB}$는 등변사다리꼴이며 높이 $h$는 두 직선 사이의 거리이다.\n$$h = \\frac{|9 - 1|}{\\sqrt{1^2 + 1^2}} = \\frac{8}{\\sqrt{2}} = 4\\sqrt{2}$$\n사각형 $\\mathrm{ACDB}$의 넓이가 $32$이므로\n$$\\frac{1}{2}(\\overline{\\mathrm{CD}} + \\overline{\\mathrm{AB}}) \\times h = 32 \\implies \\frac{1}{2}(\\sqrt{2} + \\overline{\\mathrm{AB}}) \\times 4\\sqrt{2} = 32$$\n따라서 $\\sqrt{2} + \\overline{\\mathrm{AB}} = 8\\sqrt{2}$에서 $\\overline{\\mathrm{AB}} = 7\\sqrt{2}$이다.\n\n\n(2) $\\overline{\\mathrm{AB}} = \\sqrt{2}(q - p) = 7\\sqrt{2}$이므로 $|q-p|=7$이다.\n또한 점 $\\mathrm{A}(p, q)$가 직선 $y = -x + 9$ 위의 점이므로 $p + q = 9$이다.\n두 식을 만족하는 점 $\\mathrm A$는 $(1,8)$ 또는 $(8,1)$이다. 그런데 $a>1$이면 $a^8>1$이므로 $(8,1)$은 $y=a^x$ 위에 있을 수 없다. 따라서 $\\mathrm A=(1,8)$이다.\n점 $\\mathrm{A}(1, 8)$이 곡선 $y = a^x$ 위의 점이므로 $a^1 = 8$, 즉 $a = 8$이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "EXP_LOG_INVERSE_TRAP",
      "domain": "[0, 10]",
      "elements": [
        "y=a^x 곡선",
        "y=log_a x 곡선",
        "직선 y=-x+9",
        "점 A, B, C(0,1), D(1,0)",
        "사각형 ACDB"
      ],
      "reason": "원본에 그림이 포함된 문항으로 역함수 대칭성과 사다리꼴 ACDB 구조를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_LOG_INVERSE_TRAP",
      "domain": "[0, 10]",
      "elements": [
        "y=a^x 곡선",
        "y=log_a x 곡선",
        "대칭축 y=x 점선",
        "직선 y=-x+9 및 직선 CD(x+y=1)",
        "높이 h=4sqrt(2) 수선 표시",
        "점 A(1,8), B(8,1), C(0,1), D(1,0)"
      ],
      "reason": "역함수 대칭성, 평행한 두 직선 사이 거리(높이), 좌표 연립 과정을 함께 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 대칭성으로 등변사다리꼴 구조를 파악하고 평행선 거리와 좌표 연립을 단계적으로 서술해야 한다.",
    "primaryMethod": "역함수 대칭성과 평행선 x+y=1, x+y=9 사이 거리 h=4√2로 AB 길이를 구한 뒤 p+q=9, q-p=7을 연립한다.",
    "decisiveStep": "사다리꼴 ACDB의 높이 4√2로부터 AB = 7√2, 즉 q-p = 7을 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수와 로그함수의 관계",
      "l4": "역함수와 도형의 넓이"
    },
    "crossConceptKeys": [
      "CC_LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "직선",
        "넓이"
      ],
      "goal": [
        "길이",
        "좌표",
        "상수"
      ],
      "method": [
        "역함수",
        "대칭성",
        "연립방정식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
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
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-PARAM"
    ],
    "content": "함수 $y = a\\cos bx$의 그래프를 $x$축의 방향으로 $\\frac{\\pi}{3}$만큼, $y$축의 방향으로 $1$만큼 평행이동한 그래프를 나타내는 함수를 $y = f(x)$라 하자. 함수 $f(x)$의 주기가 $10\\pi$이고 최댓값이 $5$일 때, $f(2\\pi)$의 값을 구하시오. (단, $a, b$는 양의 상수이다.)",
    "choices": [],
    "answer": "$3$",
    "solution": "함수 $y = a\\cos bx$의 그래프를 $x$축의 방향으로 $\\frac{\\pi}{3}$만큼, $y$축의 방향으로 $1$만큼 평행이동하면\n$$f(x) = a\\cos b\\left(x - \\frac{\\pi}{3}\\right) + 1$$\n함수 $f(x)$의 주기가 $10\\pi$이고 $b > 0$이므로\n$$\\frac{2\\pi}{b} = 10\\pi \\implies b = \\frac{1}{5}$$\n또한 $a > 0$이고 $-1 \\le \\cos b\\left(x - \\frac{\\pi}{3}\\right) \\le 1$이므로 최댓값은 $a + 1$이다.\n$$a + 1 = 5 \\implies a = 4$$\n따라서 $f(x) = 4\\cos\\frac{1}{5}\\left(x - \\frac{\\pi}{3}\\right) + 1$이고, 구하는 함숫값은 다음과 같다.\n$$\n\\begin{aligned}\nf(2\\pi) &= 4\\cos\\frac{1}{5}\\left(2\\pi - \\frac{\\pi}{3}\\right) + 1 \\\\\n&= 4\\cos\\left(\\frac{1}{5} \\times \\frac{5\\pi}{3}\\right) + 1 \\\\\n&= 4\\cos\\frac{\\pi}{3} + 1 \\\\\n&= 4 \\times \\frac{1}{2} + 1 = 3\n\\end{aligned}\n$$\n따라서 $f(2\\pi) = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수의 평행이동 식과 주기·최댓값 조건으로 상수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "주기와 최댓값 공식으로 a, b를 구한 뒤 대입 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식을 정확히 세우고 주기·최댓값 조건으로 두 상수를 구해 특수각 함숫값까지 계산해야 한다.",
    "primaryMethod": "평행이동 식 f(x)=a cos b(x-π/3)+1에서 주기 2π/b=10π와 최댓값 a+1=5로 a, b를 구해 f(2π)를 계산한다.",
    "decisiveStep": "a=4, b=1/5를 구한 뒤 f(2π) = 4cos(π/3)+1 = 3을 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "평행이동과 주기·최댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "주기",
        "최댓값"
      ],
      "goal": [
        "함숫값"
      ],
      "method": [
        "평행이동",
        "대입"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-039",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_GRAPH",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-RATIONAL-CNT"
    ],
    "content": "$2 \\le a \\le 150$인 자연수 $a$와 유리수 $b$에 대하여 집합\n$$\\left\\{\\log_a b \\;\\middle|\\; \\frac{1}{a} \\le b \\le a^3\\right\\}$$\n의 원소 중 유리수의 개수를 $f(a)$라 하자. $f(a) \\ge 9$를 만족시키는 자연수 $a$의 개수를 구하시오.",
    "choices": [],
    "answer": "$16$",
    "solution": "$a$를 거듭제곱의 밑이 가장 작은 자연수 $k$($k \\ge 2$, $k$는 다른 자연수의 $2$제곱 이상으로 나타내어지지 않는 자연수)를 써서 $a = k^m$ ($m$은 자연수)이라 하자.\n$\\log_a b = r$ ($r$은 유리수)라 하면 $b = a^r = k^{mr}$이다.\n이때 $b$가 유리수이고 $k$가 어떤 유리수의 거듭제곱($2$제곱 이상)으로 나타낼 수 없는 자연수이므로 $mr$은 정수 $t$이어야 한다. (만약 $mr$이 정수가 아니면 기약분수 $\\frac{p}{q}$ ($q \\ge 2$) 꼴에서 $b^q = k^p$가 되는데, $k$의 소인수 지수들 중 $q$의 배수가 아닌 것이 존재하여 모순이다.)\n따라서 $b = k^t$ ($t$는 정수)이고 $\\frac{1}{a} \\le b \\le a^3$에서\n$$k^{-m} \\le k^t \\le k^{3m} \\implies -m \\le t \\le 3m$$\n이를 만족시키는 정수 $t$의 개수는 $3m - (-m) + 1 = 4m + 1$이므로\n$$f(a) = 4m + 1$$\n$f(a) \\ge 9$이려면 $4m + 1 \\ge 9$, 즉 $m \\ge 2$이어야 한다.\n따라서 $2 \\le a \\le 150$에서 $a$가 어떤 자연수의 $2$제곱 이상($k^m$, $m \\ge 2$)인 수를 모두 찾으면 다음과 같다.\n$$\n\\begin{aligned}\n&2\\text{의 거듭제곱: } 4, 8, 16, 32, 64, 128 \\quad (6\\text{개}) \\\\\n&3\\text{의 거듭제곱: } 9, 27, 81 \\quad (3\\text{개}) \\\\\n&5\\text{의 거듭제곱: } 25, 125 \\quad (2\\text{개}) \\\\\n&6^2=36,\\\\ 7^2=49,\\\\ 10^2=100,\\\\ 11^2=121,\\\\ 12^2=144 \\quad (5\\text{개})\n\\end{aligned}\n$$\n(단, $4^2=16, 8^2=64, 9^2=81$ 등은 위 목록에 이미 포함되어 중복을 제외한다.)\n따라서 구하는 자연수 $a$의 개수는 $6 + 3 + 2 + 5 = 16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 집합 내 유리수 원소의 개수를 정수론적으로 세는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "a=k^m 분해와 정수 지수 t의 범위 [-m, 3m] 카운팅으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "b와 log_a b가 모두 유리수일 조건을 최대 지수 m으로 일반화하고 150 이하 거듭제곱수를 중복 없이 세어야 하는 최고난도 문항이다.",
    "primaryMethod": "a = k^m(m 최대)으로 놓을 때 b가 유리수이면서 log_a b도 유리수이려면 b = k^t(t 정수)임을 증명해 f(a)=4m+1을 얻는다.",
    "decisiveStep": "f(a) = 4m+1 >= 9로부터 m >= 2(거듭제곱수)임을 도출하고 [2, 150]에서 중복 없이 16개를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그가 유리수가 될 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "집합",
        "로그",
        "자연수",
        "유리수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "소인수분해",
        "경우분류"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_POWER",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  }
];
