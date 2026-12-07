window.examTitle = "23_매산여고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "23_매산여고_1학기_중간_고2_수학I_유사2";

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
    "content": "$\\sqrt[3]{625} \\times 5^{-\\frac{1}{3}}$의 값은?",
    "choices": [
      "$\\sqrt[3]{25}$",
      "$5$",
      "$5\\sqrt[3]{5}$",
      "$5\\sqrt[3]{25}$",
      "$25$"
    ],
    "answer": "②",
    "solution": "세제곱근을 유리수 지수로 나타내면 $\\sqrt[3]{625} = (5^4)^{\\frac{1}{3}} = 5^{\\frac{4}{3}}$이다. $$\\begin{aligned} \\sqrt[3]{625} \\times 5^{-\\frac{1}{3}} &= 5^{\\frac{4}{3}} \\times 5^{-\\frac{1}{3}} \\\\ &= 5^{\\frac{4}{3} - \\frac{1}{3}} \\\\ &= 5^1 = 5 \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "거듭제곱근을 유리수 지수로 고쳐 지수법칙만 적용하면 바로 풀리는 기초 문항이다.",
    "primaryMethod": "세제곱근 625^(1/3)을 5^(4/3)으로 고친 뒤 지수법칙으로 5^(-1/3)과 곱한다.",
    "decisiveStep": "625=5^4에서 지수의 합 4/3 - 1/3 = 1을 구하는 단계",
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
    "content": "$\\log_3 486 - \\log_3 6$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "밑이 같은 로그의 차는 진수의 나눗셈으로 합칠 수 있다. $$\\begin{aligned} \\log_3 486 - \\log_3 6 &= \\log_3 \\frac{486}{6} \\\\ &= \\log_3 81 \\\\ &= \\log_3 3^4 = 4 \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 뺄셈 성질로 진수를 나눈 뒤 밑의 거듭제곱으로 값을 읽는 기초 문항이다.",
    "primaryMethod": "밑이 3으로 같은 두 로그의 차를 진수의 몫 486/6=81의 로그로 정리한다.",
    "decisiveStep": "log_3 81 = 4를 계산하는 단계",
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
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPINEQ-BASIC"
    ],
    "content": "$3^{2x-7} < 3^{13}$을 만족시키는 정수 $x$의 최댓값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "밑이 $3 > 1$이므로 지수의 부등호 방향이 그대로 유지된다. $$\\begin{aligned} 2x - 7 &< 13 \\\\ 2x &< 20 \\\\ x &< 10 \\end{aligned}$$ 따라서 $x < 10$을 만족시키는 정수 $x$의 최댓값은 $9$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1보다 큰 단순 지수부등식을 일차부등식으로 풀어내는 기초 문항이다.",
    "primaryMethod": "밑 3 > 1의 증가성을 이용해 지수부등식 2x-7 < 13을 풀어 정수 최댓값을 구한다.",
    "decisiveStep": "x < 10에서 최대 정수 9를 확정하는 단계",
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
    "content": "호도법으로 나타낸 각 $\\frac{3}{4}\\pi$를 육십분법으로 바르게 나타낸 것은?",
    "choices": [
      "$120^\\circ$",
      "$135^\\circ$",
      "$150^\\circ$",
      "$210^\\circ$",
      "$225^\\circ$"
    ],
    "answer": "②",
    "solution": "$\\pi$ 라디안이 $180^\\circ$이므로 $$\\frac{3}{4}\\pi = \\frac{3}{4} \\times 180^\\circ = 135^\\circ$$ 이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법과 육십분법의 기본 환산 공식만 적용하면 즉시 답이 구해진다.",
    "primaryMethod": "pi 라디안 = 180도를 대입해 3pi/4를 육십분법 각도로 변환한다.",
    "decisiveStep": "(3/4) × 180° = 135°를 계산하는 단계",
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
        "각"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "호도법"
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
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-ANGLE-REDUCTION"
    ],
    "content": "예각삼각형 $\\mathrm{ABC}$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $\\tan\\frac{B+C}{2} = \\frac{1}{\\tan\\frac{A}{2}}$ ㄴ. $\\cos\\frac{A+B}{2} + \\sin\\frac{C}{2} = 0$ ㄷ. $\\sin A - \\sin(B+C) = 0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{ABC}$에서 $A + B + C = \\pi$이고 예각삼각형이므로 $0 < A, B, C < \\frac{\\pi}{2}$이다. ㄱ. $\\frac{B+C}{2} = \\frac{\\pi}{2} - \\frac{A}{2}$이므로 $$\\tan\\frac{B+C}{2} = \\tan\\left(\\frac{\\pi}{2} - \\frac{A}{2}\\right) = \\frac{1}{\\tan\\frac{A}{2}}$$ 이다. (참) ㄴ. $\\frac{A+B}{2} = \\frac{\\pi}{2} - \\frac{C}{2}$이므로 $\\cos\\frac{A+B}{2} = \\sin\\frac{C}{2}$이다. 따라서 $$\\cos\\frac{A+B}{2} + \\sin\\frac{C}{2} = 2\\sin\\frac{C}{2} > 0$$ 이므로 $0$이 아니다. (거짓) ㄷ. $B + C = \\pi - A$이므로 $\\sin(B+C) = \\sin(\\pi - A) = \\sin A$이다. 따라서 $$\\sin A - \\sin(B+C) = \\sin A - \\sin A = 0$$ 이다. (참) 그러므로 옳은 것은 ㄱ, ㄷ이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 보기에 대하여 보각·여각 변환을 각각 적용해 참과 거짓을 가리는 기본 성질 문항이다.",
    "primaryMethod": "삼각형 내각의 합 A+B+C=pi를 이용해 B+C=pi-A, (B+C)/2=pi/2-A/2로 바꾸어 각 변환을 적용한다.",
    "decisiveStep": "반각과 보각 변환에서 cos((A+B)/2)=sin(C/2)이므로 합이 2sin(C/2) != 0임을 판별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형",
        "삼각함수"
      ],
      "goal": [
        "판정"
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
      "H15-M1-02-LOG-QUAD"
    ],
    "content": "이차방정식 $2x^2 - x\\log_5 36 + 6 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $5^{\\alpha^2\\beta + \\alpha\\beta^2}$의 값은?",
    "choices": [
      "$216$",
      "$125$",
      "$64$",
      "$36$",
      "$8$"
    ],
    "answer": "①",
    "solution": "이차방정식 $2x^2 - x\\log_5 36 + 6 = 0$의 근과 계수의 관계에 의해 $$\\begin{aligned} \\alpha + \\beta &= \\frac{\\log_5 36}{2} = \\frac{1}{2}\\log_5 6^2 = \\log_5 6 \\\\ \\alpha\\beta &= \\frac{6}{2} = 3 \\end{aligned}$$ 이다. 따라서 지수는 $$\\alpha^2\\beta + \\alpha\\beta^2 = \\alpha\\beta(\\alpha + \\beta) = 3\\log_5 6 = \\log_5 6^3 = \\log_5 216$$ 이므로 $$5^{\\alpha^2\\beta + \\alpha\\beta^2} = 5^{\\log_5 216} = 216$$ 이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 얻은 합과 곱을 로그 항등식에 대입하는 2단계 계산 문항이다.",
    "primaryMethod": "이차방정식의 근과 계수의 관계로 alpha+beta = log_5 6, alpha*beta = 3을 구한 뒤 5^(alpha*beta*(alpha+beta))를 계산한다.",
    "decisiveStep": "3 log_5 6 = log_5 216으로 정리해 5^(log_5 216) = 216을 얻는 단계",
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
        "이차방정식",
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "근과계수의관계",
        "로그"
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
      "H15-M1-03-EXP-TRANS"
    ],
    "content": "함수 $y = 2^{x+2}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 후 $y$축에 대하여 대칭이동하였더니 함수 $y = 8 \\times \\left(\\frac{1}{2}\\right)^{x-3} + 5$의 그래프와 겹쳐졌다. 상수 $m, n$에 대하여 $m+n$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "함수 $y = 2^{x+2}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하면 $$y = 2^{x - m + 2} + n$$ 이고, 이를 $y$축에 대하여 대칭이동하면 $x$ 대신 $-x$를 대입하여 $$y = 2^{-x - m + 2} + n$$ 이 된다. 한편 겹쳐지는 함수의 식을 밑이 $2$인 거듭제곱으로 정리하면 $$\\begin{aligned} y &= 8 \\times \\left(\\frac{1}{2}\\right)^{x-3} + 5 \\\\ &= 2^3 \\times 2^{-x+3} + 5 \\\\ &= 2^{-x+6} + 5 \\end{aligned}$$ 이다. 두 식이 같으므로 $-m + 2 = 6$, $n = 5$에서 $m = -4$, $n = 5$이다. 따라서 $m + n = -4 + 5 = 1$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동과 대칭이동의 적용 순서를 지키고 밑을 2로 통일해 계수를 비교하는 표준 문항이다.",
    "primaryMethod": "y=2^(x+2)를 평행이동 후 y축 대칭이동한 식 y=2^(-x-m+2)+n을 2^(-x+6)+5와 계수 비교한다.",
    "decisiveStep": "8*(1/2)^(x-3)을 2^(-x+6)으로 통일해 -m+2=6, n=5를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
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
        "축대칭"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-014)",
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
    "content": "$10 < x < 1000$이고, $\\log\\sqrt[5]{x}$와 $\\log x^2$의 차가 정수일 때, 모든 실수 $x$의 곱이 $10^{\\frac{q}{p}}$이다. 이때 $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$75$",
      "$76$",
      "$77$",
      "$78$",
      "$79$"
    ],
    "answer": "⑤",
    "solution": "$10 < x < 1000$이므로 $1 < \\log x < 3$이다. $\\log x^2 - \\log\\sqrt[5]{x}$가 정수이므로 $$\\log x^2 - \\log x^{\\frac{1}{5}} = \\left(2 - \\frac{1}{5}\\right)\\log x = \\frac{9}{5}\\log x$$ 가 정수이다. $1 < \\log x < 3$에서 $$\\frac{9}{5} < \\frac{9}{5}\\log x < \\frac{27}{5} = 5.4$$ 이므로 정수 $\\frac{9}{5}\\log x$는 $2, 3, 4, 5$가 될 수 있다. 각각에 대하여 $\\log x = \\frac{5}{9} \\times 2, \\frac{5}{9} \\times 3, \\frac{5}{9} \\times 4, \\frac{5}{9} \\times 5$이므로 모든 실수 $x$의 곱을 $P$라 하면 $$\\begin{aligned} \\log P &= \\frac{5}{9}(2 + 3 + 4 + 5) \\\\ &= \\frac{5}{9} \\times 14 \\\\ &= \\frac{70}{9} \\end{aligned}$$ 이다. 따라서 $P = 10^{\\frac{70}{9}}$이고 $p = 9$, $q = 70$ (서로소)이므로 $p + q = 9 + 70 = 79$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 차를 단일 비례식으로 정리한 뒤 부등식 범위 안의 정수를 추출해 합산해야 한다.",
    "primaryMethod": "두 상용로그의 차 (9/5)log x가 정수 k가 되는 범위 9/5 < k < 27/5에서 k=2,3,4,5를 구해 모든 x의 곱을 계산한다.",
    "decisiveStep": "log P가 각 log x의 합 (5/9)(2+3+4+5) = 70/9임을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "범위"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그",
        "정수"
      ],
      "condition": [
        "서로소"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-011: NO_ACTIVE_MAPPING)",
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
      "H15-M1-03-EXP-ABS-GRAPH"
    ],
    "content": "함수 $y = 4^{|x-3|} + 2$의 그래프와 직선 $y = k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$k < 2$",
      "$k > 2$",
      "$k > 3$",
      "$2 < k < 3$",
      "$k \\ge 3$"
    ],
    "answer": "③",
    "solution": "함수 $y = 4^{|x-3|} + 2$는 직선 $x = 3$에 대하여 대칭이고, $x \\ge 3$일 때 $y = 4^{x-3} + 2$로 순증가한다. 따라서 $x = 3$일 때 최솟값 $$y = 4^0 + 2 = 3$$ 을 갖는다. 직선 $y = k$와 서로 다른 두 점에서 만나려면 $k$가 최솟값 $3$보다 커야 하므로 $$k > 3$$ 이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 지수함수와 수평선의 교점 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_GRAPH",
      "elements": [
        "곡선 y=4^(|x-3|)+2 (x=3 대칭)",
        "최솟값 점 (3, 3)",
        "수평선 y=k (k>3) 두 교점 표시"
      ],
      "reason": "x=3에서 최솟값 3을 갖는 대칭 그래프와 직선 y=k의 교점 조건을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 대칭축과 최솟값을 구하면 교점 개수 조건이 바로 결정된다.",
    "primaryMethod": "y = 4^|x-3| + 2가 x=3 대칭이고 최솟값이 3임을 파악해 직선 y=k와 두 점에서 만나는 조건 k > 3을 구한다.",
    "decisiveStep": "x=3에서의 꼭짓점 함숫값 4^0 + 2 = 3을 경계로 k > 3을 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "직선"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "대칭성",
        "최솟값"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-020)",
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
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-INEQ-QUAD"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $$x^2 - 2x\\cos\\left(\\frac{\\pi}{2}-\\theta\\right) - \\frac{\\sqrt{3}}{2}\\cos\\left(\\frac{\\pi}{2}+\\theta\\right) > 0$$ 이 성립하도록 하는 $\\theta$의 값의 범위가 $\\alpha < \\theta < \\beta$이다. $\\alpha+\\beta$의 값은? (단, $\\frac{\\pi}{2} < \\theta < \\pi$)",
    "choices": [
      "$\\frac{7}{6}\\pi$",
      "$\\frac{3}{2}\\pi$",
      "$\\frac{5}{3}\\pi$",
      "$\\frac{7}{4}\\pi$",
      "$\\frac{11}{6}\\pi$"
    ],
    "answer": "③",
    "solution": "삼각함수의 성질에 의해 $\\cos\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$, $\\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = -\\sin\\theta$이므로 주어진 부등식은 $$x^2 - 2(\\sin\\theta)x + \\frac{\\sqrt{3}}{2}\\sin\\theta > 0$$ 이다. 모든 실수 $x$에 대하여 이 이차부등식이 성립하려면 판별식 $D < 0$이어야 하므로 $$\\frac{D}{4} = \\sin^2\\theta - \\frac{\\sqrt{3}}{2}\\sin\\theta < 0 \\implies \\sin\\theta\\left(\\sin\\theta - \\frac{\\sqrt{3}}{2}\\right) < 0$$ 에서 $$0 < \\sin\\theta < \\frac{\\sqrt{3}}{2}$$ 이다. $\\frac{\\pi}{2} < \\theta < \\pi$에서 $\\sin\\theta > 0$이므로 $\\sin\\theta < \\frac{\\sqrt{3}}{2}$을 풀면 $$\\frac{2}{3}\\pi < \\theta < \\pi$$ 이다. 따라서 $\\alpha = \\frac{2}{3}\\pi$, $\\beta = \\pi$이므로 $$\\alpha + \\beta = \\frac{2}{3}\\pi + \\pi = \\frac{5}{3}\\pi$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 변환, 이차부등식 판별식, 제한된 범위의 삼각부등식을 순차적으로 연결해야 한다.",
    "primaryMethod": "cos(pi/2-theta)=sin theta, cos(pi/2+theta)=-sin theta로 변환한 뒤 판별식 D/4 < 0으로 삼각부등식 0 < sin theta < sqrt(3)/2를 푼다.",
    "decisiveStep": "pi/2 < theta < pi 범위에서 sin theta < sqrt(3)/2의 해 2pi/3 < theta < pi를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "crossConceptKeys": [
      "CC_TRIGONOMETRIC_IDENTITY"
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
        "삼각함수의성질",
        "판별식",
        "삼각부등식"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-035: NO_ACTIVE_MAPPING)",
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
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-COTERMINAL-OPP"
    ],
    "content": "각 $2\\theta$를 나타내는 동경과 각 $8\\theta$를 나타내는 동경이 일직선 위에 있고 방향이 반대일 때, $\\tan\\left(\\theta - \\frac{\\pi}{12}\\right)$의 값은? (단, $\\frac{\\pi}{2} < \\theta < \\pi$)",
    "choices": [
      "$-1$",
      "$-\\frac{\\sqrt{3}}{3}$",
      "$0$",
      "$\\frac{\\sqrt{3}}{3}$",
      "$1$"
    ],
    "answer": "①",
    "solution": "두 동경이 일직선 위에 있고 방향이 반대이므로 두 각의 차는 $(2n+1)\\pi$ ($n$은 정수)이다. $$8\\theta - 2\\theta = (2n+1)\\pi \\implies 6\\theta = (2n+1)\\pi \\implies \\theta = \\frac{2n+1}{6}\\pi$$ $\\frac{\\pi}{2} < \\theta < \\pi$이므로 $$\\frac{\\pi}{2} < \\frac{2n+1}{6}\\pi < \\pi \\implies 3 < 2n+1 < 6$$ $2n+1$은 홀수이므로 $2n+1 = 5$, 즉 $\\theta = \\frac{5}{6}\\pi$이다. 따라서 $$\\tan\\left(\\theta - \\frac{\\pi}{12}\\right) = \\tan\\left(\\frac{5}{6}\\pi - \\frac{\\pi}{12}\\right) = \\tan\\frac{3}{4}\\pi = -1$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경이 일직선 위에 있고 반대 방향일 때 각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "동경 2θ",
        "반대 방향 일직선 위 동경 8θ",
        "원점 대칭 표기"
      ],
      "reason": "두 동경의 차 8θ-2θ=(2n+1)π 관계를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경의 반대 방향 조건식에 정수 n을 대입해 범위 내 각도를 찾는 표준 일반각 문항이다.",
    "primaryMethod": "두 동경이 일직선 위 반대 방향인 조건 8theta - 2theta = (2n+1)pi로 theta = 5pi/6을 확정하고 tan(3pi/4)를 계산한다.",
    "decisiveStep": "pi/2 < (2n+1)pi/6 < pi에서 2n+1 = 5를 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "일반각",
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "일반각"
      ],
      "condition": [
        "사분면"
      ]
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
    "content": "$1$이 아닌 양수 $x, y$에 대하여 $$\\frac{1}{\\log_x 7} + \\frac{1}{\\log_{y^2} 49} - \\frac{1}{\\log_6 7} = \\log_7 10$$ 을 만족시키는 $xy$의 값은?",
    "choices": [
      "$16$",
      "$24$",
      "$36$",
      "$48$",
      "$60$"
    ],
    "answer": "⑤",
    "solution": "밑의 변환 공식 $\\frac{1}{\\log_a b} = \\log_b a$를 이용하면 $$\\frac{1}{\\log_x 7} = \\log_7 x, \\quad \\frac{1}{\\log_{y^2} 49} = \\log_{49} y^2 = \\log_7 y, \\quad \\frac{1}{\\log_6 7} = \\log_7 6$$ 이다. 이를 주어진 등식에 대입하면 $$\\begin{aligned} \\log_7 x + \\log_7 y - \\log_7 6 &= \\log_7 10 \\\\ \\log_7 \\frac{xy}{6} &= \\log_7 10 \\\\ \\frac{xy}{6} &= 10 \\\\ xy &= 60 \\end{aligned}$$ 이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 서로 다른 역수 로그들을 단일 밑 7로 통일하면 바로 곱이 구해지는 기본 문항이다.",
    "primaryMethod": "역수 형태의 로그 항들을 밑 7의 로그로 변환하여 log_7(xy/6) = log_7 10으로 정리한다.",
    "decisiveStep": "1/log_(y^2) 49 = log_49 y^2 = log_7 y로 간단히 정리해 xy = 60을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "등식"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "밑변환",
        "로그"
      ],
      "condition": [
        "양수"
      ]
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
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-SET-UNION"
    ],
    "content": "전체집합 $U = {\\theta \\mid 0 \\le \\theta < 2\\pi}$의 두 부분집합 $$A = {\\theta \\mid |\\sin\\theta| - |\\cos\\theta| = \\sin\\theta - \\cos\\theta}$$ $$B = \\left\\{\\theta \\,\\middle|\\, \\cos\\left(\\frac{\\pi}{2}-\\theta\\right) \\ge \\frac{\\sqrt{3}}{2}\\right\\}$$ 에 대하여 집합 $A \\cup B = {\\theta \\mid \\alpha \\le \\theta \\le \\beta \\text{ 또는 } \\theta = \\gamma}$이다. 이때 $\\alpha + \\beta + \\gamma$의 값은?",
    "choices": [
      "$\\frac{23}{12}\\pi$",
      "$\\frac{11}{6}\\pi$",
      "$\\frac{7}{4}\\pi$",
      "$\\frac{5}{3}\\pi$",
      "$\\frac{19}{12}\\pi$"
    ],
    "answer": "①",
    "solution": "먼저 집합 $A$를 구한다. $|\\sin\\theta| - |\\cos\\theta| = \\sin\\theta - \\cos\\theta$에서 (i) $\\sin\\theta \\ge 0$, $\\cos\\theta \\ge 0$일 때 ($0 \\le \\theta \\le \\frac{\\pi}{2}$): 항상 성립한다. (ii) $\\sin\\theta > 0$, $\\cos\\theta < 0$일 때: $\\sin\\theta + \\cos\\theta = \\sin\\theta - \\cos\\theta \\implies \\cos\\theta = 0$이므로 해가 없다. (iii) $\\sin\\theta \\le 0$, $\\cos\\theta \\le 0$일 때 ($\\pi \\le \\theta \\le \\frac{3}{2}\\pi$): $-\\sin\\theta + \\cos\\theta = \\sin\\theta - \\cos\\theta \\implies \\sin\\theta = \\cos\\theta$이므로 $\\theta = \\frac{5}{4}\\pi$이다. (iv) $\\sin\\theta < 0$, $\\cos\\theta > 0$일 때: $-\\sin\\theta - \\cos\\theta = \\sin\\theta - \\cos\\theta \\implies \\sin\\theta = 0$이므로 해가 없다. 따라서 $A = {\\theta \\mid 0 \\le \\theta \\le \\frac{\\pi}{2} \\text{ 또는 } \\theta = \\frac{5}{4}\\pi}$이다. 다음으로 집합 $B$는 $\\cos\\left(\\frac{\\pi}{2}-\\theta\\right) = \\sin\\theta \\ge \\frac{\\sqrt{3}}{2}$이므로 $$B = \\left\\{\\theta \\,\\middle|\\, \\frac{\\pi}{3} \\le \\theta \\le \\frac{2}{3}\\pi\\right\\}$$ 이다. 그러므로 $$A \\cup B = \\left\\{\\theta \\,\\middle|\\, 0 \\le \\theta \\le \\frac{2}{3}\\pi \\text{ 또는 } \\theta = \\frac{5}{4}\\pi\\right\\}$$ 이므로 $\\alpha = 0$, $\\beta = \\frac{2}{3}\\pi$, $\\gamma = \\frac{5}{4}\\pi$이다. 따라서 $$\\alpha + \\beta + \\gamma = 0 + \\frac{2}{3}\\pi + \\frac{5}{4}\\pi = \\frac{23}{12}\\pi$$ 이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사분면별 4가지 부호 경우를 모두 검토해 고립해 5pi/4까지 찾아내야 하는 고난도 문항이다.",
    "primaryMethod": "사분면별로 절댓값 등식 |sin|-|cos|=sin-cos을 풀어 A를 구하고 sin theta >= sqrt(3)/2의 해 B와 합집합을 구한다.",
    "decisiveStep": "제3사분면에서 sin theta = cos theta인 점 theta = 5pi/4가 집합 A에 포함됨을 놓치지 않는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "crossConceptKeys": [
      "CC_TRIGONOMETRIC_IDENTITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "집합",
        "삼각함수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "분류",
        "삼각부등식"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-035: NO_ACTIVE_MAPPING)",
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
      "H15-M1-05-IDENTITY"
    ],
    "content": "원 $x^2 + y^2 = 12$ 위의 점 $\\mathrm{P}(x, y)$에 대하여 원점 $\\mathrm{O}$와 점 $\\mathrm{P}$를 지나는 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 하자. $\\frac{y}{x} + \\frac{x}{y} = -\\frac{13}{6}$일 때, $\\sin\\theta - \\cos\\theta$의 값은? (단, 점 $\\mathrm{P}$는 제$4$사분면 위의 점이다.)",
    "choices": [
      "$-\\sqrt{2}$",
      "$-\\frac{5\\sqrt{13}}{13}$",
      "$-\\frac{4}{3}$",
      "$-\\frac{5}{4}$",
      "$-\\frac{6}{5}$"
    ],
    "answer": "②",
    "solution": "삼각함수의 정의에 의해 $\\frac{y}{x} = \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$이므로 $$\\frac{y}{x} + \\frac{x}{y} = \\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\frac{1}{\\sin\\theta\\cos\\theta}$$ 이다. 주어진 조건에 의해 $\\frac{1}{\\sin\\theta\\cos\\theta} = -\\frac{13}{6}$이므로 $\\sin\\theta\\cos\\theta = -\\frac{6}{13}$이다. 따라서 $$(\\sin\\theta - \\cos\\theta)^2 = 1 - 2\\sin\\theta\\cos\\theta = 1 - 2\\left(-\\frac{6}{13}\\right) = \\frac{25}{13}$$ 이다. 점 $\\mathrm{P}$가 제$4$사분면 위의 점이므로 $\\sin\\theta < 0$, $\\cos\\theta > 0$이고 $\\sin\\theta - \\cos\\theta < 0$이다. 그러므로 $$\\sin\\theta - \\cos\\theta = -\\sqrt{\\frac{25}{13}} = -\\frac{5\\sqrt{13}}{13}$$ 이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위의 점과 동경 각의 삼각함수 식 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "원 x^2+y^2=12 (반지름 2sqrt(3))",
        "점 P(x, y)와 동경 OP (각 θ)"
      ],
      "reason": "원 위의 점 P(x, y)와 tanθ=y/x의 관계를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표의 비를 탄젠트와 그 역수의 합으로 바꾸어 sin*cos를 구한 뒤 부호 판정까지 수행해야 한다.",
    "primaryMethod": "y/x + x/y = 1/(sin theta cos theta) = -13/6에서 sin theta cos theta = -6/13을 구하고 제4사분면 부호로 sin-cos를 구한다.",
    "decisiveStep": "(sin theta - cos theta)^2 = 25/13에서 제4사분면 조건으로 음의 제곱근 -5sqrt(13)/13을 택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "일반각",
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의상호관계",
        "부호"
      ],
      "condition": [
        "사분면"
      ]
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
      "H15-M1-03-EXP-INEQ-PARAM"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $4^x + 5 \\times 2^x - 5 \\ge k(2^x - 1)$이 성립하도록 하는 상수 $k$의 값의 범위는?",
    "choices": [
      "$k > 5$",
      "$k \\ge 5$",
      "$5 \\le k < 9$",
      "$5 < k \\le 9$",
      "$5 \\le k \\le 9$"
    ],
    "answer": "⑤",
    "solution": "$t = 2^x$ ($t > 0$)이라 치환하면 주어진 부등식은 $$t^2 + 5t - 5 \\ge k(t - 1)$$ 이다. (i) $t = 1$ ($x = 0$)일 때: $1 + 5 - 5 = 1 \\ge 0$이므로 모든 실수 $k$에 대하여 성립한다. (ii) $t > 1$일 때: $t - 1 > 0$이므로 양변을 $t - 1$로 나누면 $$k \\le \\frac{t^2 + 5t - 5}{t - 1} = \\frac{(t-1)^2 + 7(t-1) + 1}{t - 1} = (t - 1) + \\frac{1}{t - 1} + 7$$ 이다. $t - 1 > 0$이므로 산술·기하 평균의 관계에 의해 $$(t - 1) + \\frac{1}{t - 1} + 7 \\ge 2\\sqrt{(t-1) \\cdot \\frac{1}{t-1}} + 7 = 9$$ (등호는 $t = 2$일 때 성립)이므로 $k \\le 9$이다. (iii) $0 < t < 1$일 때: $t - 1 < 0$이므로 양변을 $t - 1$로 나누면 부등호 방향이 바뀌어 $$k \\ge (t - 1) + \\frac{1}{t - 1} + 7 = 7 - \\left\\{(1 - t) + \\frac{1}{1 - t}\\right\\}$$ 이다. $1 - t > 0$이므로 $(1 - t) + \\frac{1}{1 - t} \\ge 2$이고, 따라서 우변의 최댓값은 $7 - 2 = 5$ (등호는 $t = 0$에는 도달 불가하므로 $0 < t < 1$에서... 잠깐, $t=0$은 범위 밖이지만 $0 < t < 1$이면 $1-t \\in (0, 1)$이므로 $(1-t)+\\frac{1}{1-t} > 2$이다! 즉 우변 $< 5$이므로 모든 $0 < t < 1$에 대해 $k \\ge$ 우변이 성립하려면 $k \\ge 5$여야 한다.) 따라서 (i), (ii), (iii)을 모두 만족시키는 $k$의 값의 범위는 $5 \\le k \\le 9$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "t-1의 부호에 따라 구간을 나누어 k를 분리하고 산술·기하 평균의 등호 조건까지 검증해야 한다.",
    "primaryMethod": "t=2^x > 0으로 치환한 뒤 t > 1과 0 < t < 1로 나누어 k와 (t-1) + 1/(t-1) + 7의 대소를 비교한다.",
    "decisiveStep": "0 < t < 1에서 (1-t) + 1/(1-t) > 2이므로 7 - ((1-t)+1/(1-t)) < 5가 되어 k >= 5를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "치환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "치환",
        "분류",
        "산술기하평균"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-018: NO_ACTIVE_MAPPING)",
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
      "H15-M1-04-COMP-LOG-INEQ"
    ],
    "content": "두 함수 $f(x) = \\log_{\\sqrt{2}} \\frac{x}{2}$, $g(x) = x^2 - 4x$에 대하여 연립부등식 $$\\begin{cases} g(f(x)) < 0 \\\\ f(g(x) + 4) < c \\end{cases}$$ 를 만족시키는 정수 $x$의 개수가 $4$가 되도록 하는 자연수 $c$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "첫 번째 부등식 $g(f(x)) < 0$에서 ${f(x)}^2 - 4f(x) < 0$이므로 $$0 < f(x) < 4$$ 이다. $f(x) = \\log_{\\sqrt{2}} \\frac{x}{2}$이므로 $$0 < \\log_{\\sqrt{2}} \\frac{x}{2} < 4 \\implies 1 < \\frac{x}{2} < (\\sqrt{2})^4 = 4 \\implies 2 < x < 8$$ 이다. 이 범위에 속하는 정수 $x$는 $3, 4, 5, 6, 7$의 $5$개이다. 두 번째 부등식 $f(g(x) + 4) < c$에서 $g(x) + 4 = x^2 - 4x + 4 = (x-2)^2$이고, $2 < x < 8$에서는 진수 $(x-2)^2 > 0$이 항상 성립한다. 따라서 $$\\log_{\\sqrt{2}} \\frac{(x-2)^2}{2} < c \\implies \\frac{(x-2)^2}{2} < (\\sqrt{2})^c \\implies (x-2)^2 < 2^{\\frac{c}{2} + 1}$$ 이다. $x \\in {3, 4, 5, 6, 7}$에 대하여 $(x-2)^2$의 값은 각각 $1, 4, 9, 16, 25$이다. 연립부등식을 만족시키는 정수 $x$가 $4$개 ($3, 4, 5, 6$)이려면 $$16 < 2^{\\frac{c}{2} + 1} \\le 25$$ 여야 한다. $2^4 = 16$, $2^5 = 32$이고 $c$가 자연수이므로 $\\frac{c}{2} + 1 = \\frac{9}{2}$일 때 $2^{4.5} = 16\\sqrt{2} \\approx 22.63$으로 $16 < 16\\sqrt{2} \\le 25$를 만족시킨다. ($c = 6$이면 $2^4 = 16$으로 $3$개, $c = 8$이면 $2^5 = 32 > 25$로 $5$개이다.) 따라서 자연수 $c = 7$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 합성 부등식을 차례로 풀어 5개의 정수 후보 중 4개만 남는 지수 부등식 범위를 결정해야 한다.",
    "primaryMethod": "g(f(x))<0에서 2<x<8을 구한 뒤 f(g(x)+4)<c를 (x-2)^2 < 2^(c/2+1)로 바꾸어 정수 해가 4개가 되는 c를 찾는다.",
    "decisiveStep": "정수 x=3,4,5,6,7의 (x-2)^2 값 1,4,9,16,25 중 4개만 포함되도록 16 < 2^(c/2+1) <= 25를 만족하는 c=7을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "치환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식",
        "이차함수",
        "정수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "합성함수",
        "로그부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-026: NO_ACTIVE_MAPPING)",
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
      "H15-M1-03-EXP-GRAPH-AREA"
    ],
    "content": "함수 $y = \\left(\\frac{1}{16}\\right)^x$의 그래프 위의 점 $\\mathrm{A}$를 지나는 직선이 함수 $y = \\left(\\frac{1}{4}\\right)^x$의 그래프와 만나는 점을 $\\mathrm{B}$, $x$축과 만나는 점을 $\\mathrm{C}$라 하고, 점 $\\mathrm{B}$를 지나고 $x$축에 평행한 직선이 곡선 $y = \\left(\\frac{1}{16}\\right)^x$과 만나는 점을 $\\mathrm{D}$라 하자. $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 3 : 1$이고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}}$일 때, 삼각형 $\\mathrm{ABD}$의 넓이는? (단, 점 $\\mathrm{B}$의 $y$좌표는 $1$보다 크다.)",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$24$",
      "$32$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{B}$의 $y$좌표를 $k$ ($k > 1$)라 두자. 점 $\\mathrm{C}$가 $x$축 위의 점이므로 $y$좌표가 $0$이고, $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 3 : 1$이므로 점 $\\mathrm{A}$의 $y$좌표는 $4k$이다. 각 점의 $x$좌표를 구하면 $$\\begin{aligned} \\mathrm{B}: \\left(\\frac{1}{4}\\right)^x &= k \\implies x_B = -\\log_4 k \\\\ \\mathrm{D}: \\left(\\frac{1}{16}\\right)^x &= k \\implies x_D = -\\frac{1}{2}\\log_4 k \\\\ \\mathrm{A}: \\left(\\frac{1}{16}\\right)^x &= 4k \\implies x_A = -\\frac{1}{2}\\log_4(4k) \\end{aligned}$$ 이다. 점 $\\mathrm{B}$와 $\\mathrm{D}$의 $y$좌표가 $k$로 같고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}}$이므로 점 $\\mathrm{A}$는 선분 $\\mathrm{BD}$의 수직이등분선 위에 있다. 즉 $x_A = \\frac{x_B + x_D}{2}$이므로 $$-\\frac{1}{2}\\log_4(4k) = \\frac{-\\log_4 k - \\frac{1}{2}\\log_4 k}{2} = -\\frac{3}{4}\\log_4 k$$ 이다. 양변에 $-4$를 곱하면 $$2\\log_4(4k) = 3\\log_4 k \\implies (4k)^2 = k^3 \\implies k = 16 \\quad (k > 1)$$ 이다. 따라서 $\\overline{\\mathrm{BD}} = x_D - x_B = \\frac{1}{2}\\log_4 16 = 1$이고, 높이는 $4k - k = 3k = 48$이다. 그러므로 삼각형 $\\mathrm{ABD}$의 넓이는 $$\\frac{1}{2} \\times 1 \\times 48 = 24$$ 이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수곡선과 직선의 내분점·평행선 조건으로 x좌표 차이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=(1/16)^x, y=(1/4)^x",
        "직선과 교점 A, B 및 x축 교점 C (AB:BC=3:1)",
        "점 B 지나고 x축에 평행한 직선"
      ],
      "reason": "점 A, B의 y좌표 비 4k : k로부터 x좌표 관계를 구하는 과정을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 비와 이등변삼각형의 중점 조건을 지수함수 좌표에 결합해 미지수 k를 결정해야 하는 고난도 문항이다.",
    "primaryMethod": "y_B=k로 두고 AB:BC=3:1에서 y_A=4k, AB=AD에서 x_A=(x_B+x_D)/2를 세워 k=16과 삼각형 ABD 넓이 24를 구한다.",
    "decisiveStep": "이등변삼각형 성질 x_A = (x_B + x_D)/2로 방정식 (4k)^2 = k^3을 세워 k=16을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "직선",
        "삼각형",
        "비율"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "중점",
        "지수방정식"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-020)",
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
      "H15-M1-04-GRAPH-INTERSECT"
    ],
    "content": "기울기가 $-1$인 직선 $l$이 곡선 $y = \\log_2 x$와 만나는 점을 $\\mathrm{A}(a, b)$, 곡선 $y = \\log_4(x+6)$과 만나는 점을 $\\mathrm{B}(c, d)$라 하자. $\\overline{\\mathrm{AB}} = 3\\sqrt{2}$일 때, $a+c$의 값은? (단, $1 < a < c$)",
    "choices": [
      "$144$",
      "$145$",
      "$146$",
      "$147$",
      "$148$"
    ],
    "answer": "④",
    "solution": "직선 $l$의 기울기가 $-1$이고 $a < c$, $\\overline{\\mathrm{AB}} = 3\\sqrt{2}$이므로 $$c - a = 3, \\qquad b - d = 3$$ 이다. 즉 $c = a + 3$이고, $b = \\log_2 a$, $d = \\log_4(c+6) = \\log_4(a+9)$이므로 $$\\begin{aligned} \\log_2 a - \\log_4(a + 9) &= 3 \\\\ \\log_4 a^2 - \\log_4(a + 9) &= 3 \\\\ \\log_4 \\frac{a^2}{a + 9} &= 3 \\\\ \\frac{a^2}{a + 9} &= 4^3 = 64 \\end{aligned}$$ 이다. 이를 정리하면 $$a^2 - 64a - 576 = 0 \\implies (a - 72)(a + 8) = 0$$ 이고, $a > 1$이므로 $a = 72$이다. 따라서 $c = 72 + 3 = 75$이고 $$a + c = 72 + 75 = 147$$ 이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 -1인 직선과 두 로그곡선 교점 거리로 좌표를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_2(x), y=log_4(x+6)",
        "기울기 -1 직선 l과 교점 A(a,b), B(c,d)",
        "직각이등변삼각형 (밑변 3, 높이 3, 빗변 3sqrt(2))"
      ],
      "reason": "기울기 -1과 거리 3sqrt(2)로부터 c-a=3, b-d=3임을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선의 기울기와 선분 길이를 좌표 차로 환산한 뒤 밑이 다른 로그방정식을 이차방정식으로 풀어야 한다.",
    "primaryMethod": "기울기 -1과 거리 3sqrt(2)로 c=a+3, b-d=3을 얻은 뒤 log_2 a - log_4(a+9) = 3을 이차방정식으로 풀어 a=72를 구한다.",
    "decisiveStep": "a^2/(a+9) = 64를 인수분해해 a=72, c=75를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "교점",
        "길이"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "기울기",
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
      "H15-M1-04",
      "H15-M1-04-LOG-EQ-SUB"
    ],
    "content": "방정식 $(\\log_5 5x)(\\log_{25} 125x) = 4$를 만족시키는 모든 실수 $x$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{1}{3125}, 5$",
    "solution": "진수 조건에 의해 $x > 0$이다. $t = \\log_5 x$라 치환하면 $$\\begin{aligned} \\log_5 5x &= 1 + \\log_5 x = t + 1 \\\\ \\log_{25} 125x &= \\frac{1}{2}\\log_5(5^3 x) = \\frac{t + 3}{2} \\end{aligned}$$ 이다. 주어진 방정식에 대입하면 $$\\begin{aligned} (t + 1) \\cdot \\frac{t + 3}{2} &= 4 \\\\ t^2 + 4t + 3 &= 8 \\\\ t^2 + 4t - 5 &= 0 \\\\ (t + 5)(t - 1) &= 0 \\end{aligned}$$ 이므로 $t = -5$ 또는 $t = 1$이다. 따라서 $\\log_5 x = -5$에서 $x = 5^{-5} = \\frac{1}{3125}$, $\\log_5 x = 1$에서 $x = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 25를 5로 통일해 치환하면 간단한 이차방정식으로 귀결되는 표준 문항이다.",
    "primaryMethod": "t = log_5 x로 치환해 (t+1)(t+3)/2 = 4를 이차방정식으로 풀어 t = -5, 1에서 x를 구한다.",
    "decisiveStep": "log_25(125x)를 (t+3)/2로 밑 변환하여 t^2 + 4t - 5 = 0을 푸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "치환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그방정식"
      ],
      "goal": [
        "실근"
      ],
      "method": [
        "치환",
        "밑변환"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-024: NO_ACTIVE_MAPPING)",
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
    "content": "실수 $k$에 대하여 함수 $$f(x) = \\cos^2\\left(x - \\frac{2}{3}\\pi\\right) - \\cos\\left(x - \\frac{\\pi}{6}\\right) + k$$ 의 최댓값이 $6$, 최솟값이 $m$일 때, $m$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{15}{4}$",
    "solution": "$x - \\frac{2}{3}\\pi = \\left(x - \\frac{\\pi}{6}\\right) - \\frac{\\pi}{2}$이므로 $$\\cos\\left(x - \\frac{2}{3}\\pi\\right) = \\cos\\left\\{\\left(x - \\frac{\\pi}{6}\\right) - \\frac{\\pi}{2}\\right\\} = \\sin\\left(x - \\frac{\\pi}{6}\\right)$$ 이다. 이제 $t = \\cos\\left(x - \\frac{\\pi}{6}\\right)$라 두면 $-1 \\le t \\le 1$이고, $\\sin^2\\left(x - \\frac{\\pi}{6}\\right) = 1 - t^2$이므로 $$\\begin{aligned} f(x) &= (1 - t^2) - t + k \\\\ &= -\\left(t + \\frac{1}{2}\\right)^2 + k + \\frac{5}{4} \\end{aligned}$$ 이다. $-1 \\le t \\le 1$에서\n\n\n* $t = -\\frac{1}{2}$일 때 최댓값은 $k + \\frac{5}{4} = 6$이므로 $k = \\frac{19}{4}$이다.\n* $t = 1$일 때 최솟값 $m$은 $m = -1 - 1 + 1 + k = k - 1 = \\frac{19}{4} - 1 = \\frac{15}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 각의 차 pi/2를 포착해 하나의 삼각함수로 통일하고 치환된 이차함수의 최댓값·최솟값을 연결해야 한다.",
    "primaryMethod": "cos(x-2pi/3) = sin(x-pi/6)으로 각을 통일하고 t = cos(x-pi/6) (-1<=t<=1)로 치환해 이차함수의 최대·최소를 구한다.",
    "decisiveStep": "최댓값 k + 5/4 = 6에서 k = 19/4를 구한 뒤 t=1에서 최솟값 15/4를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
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
        "최댓값",
        "최솟값"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-042)",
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-INV-TRAPEZOID"
    ],
    "content": "$1$보다 큰 상수 $a$에 대하여 직선 $y = -x + 6$이 두 곡선 $y = a^x$, $y = \\log_a x$와 제$1$사분면에서 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 함수 $y = a^x$의 그래프와 $y$축의 교점을 $\\mathrm{C}$, 함수 $y = \\log_a x$의 그래프와 $x$축의 교점을 $\\mathrm{D}$라 하고 사각형 $\\mathrm{ACDB}$의 넓이가 $\\frac{25}{2}$일 때, 다음 물음에 답하시오. (단, $\\mathrm{O}$는 원점이고, $a$는 상수이다.)\n\n\n(1) 선분 $\\mathrm{AB}$의 길이를 구하시오. [3점]\n\n\n(2) 점 $\\mathrm{A}$의 좌표와 상수 $a$의 값을 각각 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $4\\sqrt{2}$, (2) $\\mathrm{A}(1, 5)$, $a = 5$",
    "solution": "(1) 점 $\\mathrm{C}$는 $y = a^x$의 $y$절편이므로 $\\mathrm{C}(0, 1)$, 점 $\\mathrm{D}$는 $y = \\log_a x$의 $x$절편이므로 $\\mathrm{D}(1, 0)$이다. 직선 $\\mathrm{CD}$의 방정식은 $x + y - 1 = 0$이고 $\\overline{\\mathrm{CD}} = \\sqrt{1^2 + 1^2} = \\sqrt{2}$이다. 직선 $\\mathrm{AB}$의 방정식은 $x + y - 6 = 0$이므로 두 직선 $\\mathrm{AB}$와 $\\mathrm{CD}$는 평행하고, 사각형 $\\mathrm{ACDB}$는 사다리꼴이다. 두 평행선 사이의 거리(높이) $h$는 $$h = \\frac{|6 - 1|}{\\sqrt{1^2 + 1^2}} = \\frac{5}{\\sqrt{2}}$$ 이다. 사각형 $\\mathrm{ACDB}$의 넓이가 $\\frac{25}{2}$이므로 $$\\frac{1}{2}(\\overline{\\mathrm{AB}} + \\sqrt{2}) \\times \\frac{5}{\\sqrt{2}} = \\frac{25}{2} \\implies \\overline{\\mathrm{AB}} + \\sqrt{2} = 5\\sqrt{2} \\implies \\overline{\\mathrm{AB}} = 4\\sqrt{2}$$ 이다.\n\n\n(2) 두 곡선 $y = a^x$과 $y = \\log_a x$는 직선 $y = x$에 대하여 대칭이고, 직선 $y = -x + 6$도 직선 $y = x$에 대하여 대칭이므로 두 점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $y = x$에 대하여 대칭이다. 점 $\\mathrm{A}$의 좌표를 $(p, q)$라 하면 $\\mathrm{B}(q, p)$이고, $y = a^x$의 증가와 $a > 1$, 제$1$사분면 조건에서 $p < q$이다. 직선 $y = -x + 6$ 위의 점이므로 $p + q = 6$이고, $\\overline{\\mathrm{AB}} = \\sqrt{2}(q - p) = 4\\sqrt{2}$이므로 $q - p = 4$이다. 두 식을 연립하면 $p = 1$, $q = 5$이므로 $\\mathrm{A}(1, 5)$이다. 점 $\\mathrm{A}(1, 5)$가 곡선 $y = a^x$ 위의 점이므로 $a^1 = 5$, 즉 $a = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그 역함수 곡선과 직선의 교점 및 선분 길이 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=a^x, y=log_a(x) (y=x 대칭)",
        "직선 y=-x+6과 교점 A, B",
        "절편 C(0,1), D(1,0) 및 사다리꼴 ACDB 표시"
      ],
      "reason": "직선 y=-x+6과 대칭축 y=x의 수직 관계 및 사다리꼴 구조를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행선 거리와 사다리꼴 넓이, 역함수의 y=x 대칭성을 순차적으로 결합해 미지수를 푸는 서술형 문항이다.",
    "primaryMethod": "C(0,1), D(1,0)과 AB의 평행성으로 사다리꼴 넓이에서 AB=4sqrt(2)를 구하고, y=x 대칭으로 A(1,5)와 a=5를 구한다.",
    "decisiveStep": "평행선 거리 5/sqrt(2)로 AB=4sqrt(2)를 구한 뒤 p+q=6, q-p=4를 연립해 A(1,5)를 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [
      "CC_EXPONENTIAL_FUNCTION_GRAPH"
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
        "값"
      ],
      "method": [
        "역함수",
        "대칭성",
        "점과직선사이의거리"
      ],
      "condition": [
        "사분면"
      ]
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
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
      "H15-M1-06-TRANS-EVAL"
    ],
    "content": "함수 $y = a\\cos bx$의 그래프를 $x$축의 방향으로 $\\frac{\\pi}{3}$만큼, $y$축의 방향으로 $4$만큼 평행이동한 그래프를 나타내는 함수를 $y = f(x)$라 하자. 함수 $f(x)$의 주기가 $12\\pi$이고 최댓값이 $7$일 때, $f\\left(\\frac{7}{3}\\pi\\right)$의 값을 구하시오. (단, $a, b$는 양의 상수이다.)",
    "choices": [],
    "answer": "$\\frac{11}{2}$",
    "solution": "함수 $y = a\\cos bx$를 $x$축의 방향으로 $\\frac{\\pi}{3}$만큼, $y$축의 방향으로 $4$만큼 평행이동하면 $$f(x) = a\\cos b\\left(x - \\frac{\\pi}{3}\\right) + 4$$ 이다. $b > 0$이고 주기 $\\frac{2\\pi}{b} = 12\\pi$이므로 $b = \\frac{1}{6}$이다. 또 $a > 0$이고 최댓값 $a + 4 = 7$이므로 $a = 3$이다. 따라서 $f(x) = 3\\cos\\left\\{\\frac{1}{6}\\left(x - \\frac{\\pi}{3}\\right)\\right\\} + 4$이므로 $$\\begin{aligned} f\\left(\\frac{7}{3}\\pi\\right) &= 3\\cos\\left\\{\\frac{1}{6}\\left(\\frac{7}{3}\\pi - \\frac{\\pi}{3}\\right)\\right\\} + 4 \\\\ &= 3\\cos\\frac{\\pi}{3} + 4 \\\\ &= 3 \\times \\frac{1}{2} + 4 \\\\ &= \\frac{11}{2} \\end{aligned}$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동 식을 세우고 주기와 최댓값에서 a, b를 구한 뒤 대입하는 표준 서술형 문항이다.",
    "primaryMethod": "평행이동한 식 f(x)=a cos b(x-pi/3)+4에서 주기 12pi와 최댓값 7로 a=3, b=1/6을 구한 뒤 f(7pi/3)을 계산한다.",
    "decisiveStep": "a=3, b=1/6을 대입해 f(7pi/3) = 3cos(pi/3) + 4 = 11/2를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "평행이동"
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
        "주기"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-040)",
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
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
      "H15-M1-02-LOG-RATIONAL"
    ],
    "content": "$2 \\le a \\le 150$인 자연수 $a$와 자연수 $b$에 대하여 집합 $$\\left\\{\\log_a b \\,\\middle|\\, 1 \\le b \\le a^3\\right\\}$$ 의 원소 중 유리수의 개수를 $f(a)$라 하자. $f(a) \\ge 7$을 만족시키는 자연수 $a$의 개수를 구하시오.",
    "choices": [],
    "answer": "$16$",
    "solution": "$a$의 소인수 지수의 최대공약수를 $m$이라 하면 $a=c^m$에서 $c$의 소인수 지수들의 최대공약수는 $1$이다. $\\log_a b$가 유리수이면 어떤 서로소 정수 $p,q$ ($p\\ge0,q>0$)에 대해 $b^q=c^{mp}$이다. 소인수 지수를 비교하면 $q$가 $c$의 각 소인수 지수에 $mp$를 곱한 수를 모두 나누므로 $q\\mid mp$이다. 따라서 $b=c^j$ ($j=mp/q$는 음이 아닌 정수)이다. 반대로 이 형태의 $b$는 모두 유리수 로그를 준다.\n\n$1\\le b\\le a^3$에서 $j=0,1,\\ldots,3m$이므로 $f(a)=3m+1$이다. 따라서 $f(a)\\ge7$인 경우는 $a$가 완전거듭제곱인 경우이다. 지수가 합성수이면 그 소인수 중 하나의 거듭제곱으로 나타낼 수 있고, $2^{11}>150$이므로 소수 지수 $2,3,5,7$만 확인하면 된다.\n\n- 제곱수: $2^2$부터 $12^2$까지 $11$개\n- 제곱수가 아닌 세제곱수: $8,27,125$의 $3$개\n- 새로 세는 다섯제곱수: $32$ 한 개\n- 새로 세는 일곱제곱수: $128$ 한 개\n\n따라서 $11+3+1+1=16$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 기저 c의 m제곱으로 일반화해 f(a)=3m+1을 증명하고 범위 내 거듭제곱수를 중복 없이 계수하는 최고난도 문항이다.",
    "primaryMethod": "a = c^m (c는 거듭제곱근이 아닌 자연수)으로 표현해 b = c^k (0<=k<=3m)에서 f(a) = 3m+1 >= 7, 즉 m >= 2인 거듭제곱수 개수를 센다.",
    "decisiveStep": "f(a)=3m+1≥7에서 m≥2를 얻고 2≤a≤150인 완전거듭제곱을 소수 지수 2·3·5·7별로 중복 없이 세어 11+3+1+1=16개를 얻는다.",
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
        "로그",
        "집합",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "로그",
        "분류"
      ],
      "condition": [
        "유리수"
      ]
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
