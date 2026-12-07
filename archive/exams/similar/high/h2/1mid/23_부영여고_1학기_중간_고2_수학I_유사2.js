window.examTitle = "23_부영여고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "23_부영여고_1학기_중간_고2_수학I_유사2";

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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-ADD"
    ],
    "content": "등식 $\\sqrt[3]{40} + \\sqrt[3]{320} + \\sqrt[3]{5} = a \\times \\sqrt[3]{5}$을 만족시키는 유리수 $a$의 값은?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "세제곱근 안의 수를 소인수분해하여 $\\sqrt[3]{5}$ 꼴로 정리하면 $$\\begin{aligned} \\sqrt[3]{40} &= \\sqrt[3]{2^3 \\cdot 5} = 2\\sqrt[3]{5} \\\\ \\sqrt[3]{320} &= \\sqrt[3]{4^3 \\cdot 5} = 4\\sqrt[3]{5} \\end{aligned}$$ 이다. 따라서 좌변은 $$2\\sqrt[3]{5} + 4\\sqrt[3]{5} + \\sqrt[3]{5} = (2 + 4 + 1)\\sqrt[3]{5} = 7\\sqrt[3]{5}$$ 이므로 $a = 7$이다. 정답은 ①이다.",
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
    "difficultyReason": "세제곱 인수를 꺼내 동류항처럼 더하는 기초 거듭제곱근 연산 문항이다.",
    "primaryMethod": "세제곱근 안의 세제곱 인수 2^3, 4^3을 근호 밖으로 꺼내 sqrt[3](5)의 동류항 덧셈을 정리한다.",
    "decisiveStep": "40=2^3*5, 320=4^3*5를 분해해 계수 합 2+4+1=7을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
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
        "매개변수"
      ],
      "method": [
        "거듭제곱근",
        "소인수분해"
      ],
      "condition": [
        "유리수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-001: NO_ACTIVE_MAPPING)",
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
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGINEQ-BASIC"
    ],
    "content": "부등식 $\\log_3(2x - 6) < 2$를 만족시키는 자연수 $x$의 개수는?",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$1$",
      "$0$"
    ],
    "answer": "①",
    "solution": "로그의 진수 조건에 의해 $2x - 6 > 0$, 즉 $x > 3$이다. 밑이 $3 > 1$이므로 부등호 방향이 유지되어 $$2x - 6 < 3^2 = 9 \\implies 2x < 15 \\implies x < \\frac{15}{2}$$ 이다. 진수 조건과 연립하면 $3 < x < \\frac{15}{2}$이므로 자연수 $x$는 $4, 5, 6, 7$의 $4$개이다. 정답은 ①이다.",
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
    "difficultyReason": "진수 조건과 단일 로그부등식을 연립해 자연수 개수를 세는 기초 문항이다.",
    "primaryMethod": "진수 조건 2x-6>0과 밑 3>1의 로그부등식 2x-6<9를 연립해 자연수 해를 센다.",
    "decisiveStep": "3 < x < 15/2 범위에서 자연수 4, 5, 6, 7의 개수를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "rpmPrimaryRecordId": "H2-M1-RPM-025",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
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
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-MAXMIN"
    ],
    "content": "$1 \\le x \\le 3$일 때, 함수 $y = \\left(\\frac{1}{4}\\right)^{x-3} + 2$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M - m$의 값은?",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "③",
    "solution": "밑 $\\frac{1}{4}$이 $0 < \\frac{1}{4} < 1$이므로 주어진 지수함수는 감소함수이다. 따라서 구간 $1 \\le x \\le 3$에서 $x = 1$일 때 최댓값, $x = 3$일 때 최솟값을 갖는다. $$\\begin{aligned} M &= \\left(\\frac{1}{4}\\right)^{1-3} + 2 = \\left(\\frac{1}{4}\\right)^{-2} + 2 = 16 + 2 = 18 \\\\ m &= \\left(\\frac{1}{4}\\right)^{3-3} + 2 = \\left(\\frac{1}{4}\\right)^0 + 2 = 1 + 2 = 3 \\end{aligned}$$ 그러므로 $M - m = 18 - 3 = 15$이다. 정답은 ③이다.",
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
    "difficultyReason": "지수함수의 감소 성질로 양 끝점의 함숫값만 계산하면 되는 기초 문항이다.",
    "primaryMethod": "밑 1/4이 0과 1 사이이므로 감소함수임을 이용해 구간 [1, 3]의 양 끝점에서 M과 m을 구한다.",
    "decisiveStep": "M = 18, m = 3을 각각 계산해 차 M - m = 15를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "범위"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "증가감소",
        "최댓값",
        "최솟값"
      ],
      "condition": []
    },
    "hold": "FAMILY_BINDING_GAP (H2-M1-RPM-019)",
    "rpmPrimaryRecordId": "H2-M1-RPM-019",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RATIO"
    ],
    "content": "실수 $x$에 대하여 $\\frac{5^x - 5^{-x}}{5^x + 5^{-x}} = \\frac{2}{3}$일 때, $25^x - 25^{-x}$의 값은?",
    "choices": [
      "$\\frac{12}{5}$",
      "$\\frac{18}{5}$",
      "$\\frac{24}{5}$",
      "$5$",
      "$\\frac{26}{5}$"
    ],
    "answer": "③",
    "solution": "주어진 등식의 좌변의 분모와 분자에 $5^x$을 곱하면 $$\\frac{5^{2x} - 1}{5^{2x} + 1} = \\frac{2}{3}$$ 이다. 양변을 정리하면 $$3(5^{2x} - 1) = 2(5^{2x} + 1) \\implies 3 \\cdot 5^{2x} - 3 = 2 \\cdot 5^{2x} + 2 \\implies 5^{2x} = 5$$ 이므로 $25^x = 5$이다. 따라서 $$25^x - 25^{-x} = 5 - \\frac{1}{5} = \\frac{24}{5}$$ 이다. 정답은 ③이다.",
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
    "difficultyReason": "분모·분자에 5^x을 곱해 5^(2x) 값을 먼저 구한 뒤 대입하는 2단계 대수 문항이다.",
    "primaryMethod": "분수식의 분모·분자에 5^x을 곱해 5^(2x) = 25^x = 5를 구한 뒤 25^x - 25^(-x)를 계산한다.",
    "decisiveStep": "5^(2x) = 5를 구하여 5 - 1/5 = 24/5를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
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
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-006",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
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
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR-AREA"
    ],
    "content": "호의 길이가 $6\\pi$, 넓이가 $36\\pi$인 부채꼴의 반지름의 길이를 $r$, 중심각의 크기를 $\\theta$라 할 때, $\\frac{r\\pi}{\\theta}$의 값은?",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "①",
    "solution": "부채꼴의 호의 길이 $l = 6\\pi$, 넓이 $S = 36\\pi$이므로 $S = \\frac{1}{2}rl$에서 $$36\\pi = \\frac{1}{2} \\cdot r \\cdot 6\\pi = 3\\pi r \\implies r = 12$$ 이다. 또 $l = r\\theta$에서 $$6\\pi = 12\\theta \\implies \\theta = \\frac{\\pi}{2}$$ 이다. 따라서 $$\\frac{r\\pi}{\\theta} = \\frac{12\\pi}{\\frac{\\pi}{2}} = 24$$ 이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이로 반지름과 중심각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=12",
        "호의 길이 l=6π",
        "중심각 θ=π/2 직각 표식"
      ],
      "reason": "부채꼴의 반지름 r=12와 중심각 θ=π/2를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이와 넓이 공식을 연립해 r과 theta를 차례로 구하는 표준 문항이다.",
    "primaryMethod": "부채꼴 넓이 공식 S = rl/2로 반지름 r=12를 구하고 l = r*theta로 중심각 theta = pi/2를 구한다.",
    "decisiveStep": "r=12, theta=pi/2를 구하여 r*pi/theta = 24를 계산하는 단계",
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
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_FORMULA",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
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
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-VALUE"
    ],
    "content": "각 $\\theta$가 제$3$사분면의 각이고 $\\tan\\theta = \\frac{8}{15}$일 때, $\\sin\\theta$의 값은?",
    "choices": [
      "$-\\frac{15}{17}$",
      "$-\\frac{8}{15}$",
      "$-\\frac{8}{17}$",
      "$\\frac{8}{17}$",
      "$\\frac{15}{17}$"
    ],
    "answer": "③",
    "solution": "각 $\\theta$가 제$3$사분면의 각이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$이다. $\\tan\\theta = \\frac{8}{15}$이고 피타고라스 정리에 의해 빗변의 길이가 $\\sqrt{15^2 + 8^2} = \\sqrt{289} = 17$인 직각삼각형을 생각하면 $$\\sin\\theta = -\\frac{8}{17}$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제3사분면 각의 탄젠트 값으로 사인 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "제3사분면 동경",
        "좌표 (-15, -8) 및 반지름 17 직각삼각형"
      ],
      "reason": "제3사분면에서 tanθ=8/15일 때 sinθ=-8/17임을 직각삼각형으로 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 변의 비와 사분면 부호 판정을 결합한 기본 문항이다.",
    "primaryMethod": "tan theta = 8/15에 대응하는 직각삼각형(8, 15, 17)과 제3사분면의 부호 조건 sin theta < 0을 결합한다.",
    "decisiveStep": "빗변 17을 구하고 제3사분면 부호를 적용해 -8/17을 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "피타고라스정리",
        "부호"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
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
    "variationType": "CONDITION",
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
      "H15-M1-01-NTH-ROOT"
    ],
    "content": "$n$이 $2$ 이상의 자연수일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $n$이 짝수일 때, 양의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\pm\\sqrt[n]{a}$이다. ㄴ. $n$이 짝수일 때, 음의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $-\\sqrt[n]{a}$이다. ㄷ. $n$이 홀수일 때, 음의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\sqrt[n]{a}$이다. ㄹ. $n$이 홀수일 때, 양의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\sqrt[n]{a}$뿐이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "실수 $a$의 $n$제곱근 중 실수인 것은 방정식 $x^n = a$의 실근이다. ㄱ. $n$이 짝수이고 $a > 0$이면 실근은 $\\pm\\sqrt[n]{a}$의 $2$개이다. (참) ㄴ. $n$이 짝수이고 $a < 0$이면 짝수 제곱하여 음수가 되는 실수는 존재하지 않는다. (거짓) ㄷ. $n$이 홀수이고 $a < 0$이면 실근은 $\\sqrt[n]{a}$의 $1$개이다. (참) ㄹ. $n$이 홀수이고 $a > 0$이면 실근은 $\\sqrt[n]{a}$뿐이다. (참) 따라서 옳은 것은 ㄱ, ㄷ, ㄹ이므로 정답은 ④이다.",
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
    "difficultyReason": "거듭제곱근의 정의와 실근 조건을 정확히 구분해야 하는 개념 판별 문항이다.",
    "primaryMethod": "n의 홀짝과 a의 부호에 따른 방정식 x^n = a의 실근 개수와 표현을 진술별로 판별한다.",
    "decisiveStep": "n이 짝수이고 a < 0일 때 실수인 n제곱근이 없음을 확인해 ㄴ을 거짓으로 가리는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "분류",
        "실근"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-001",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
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
      "H15-M1-02-LOG-PROP"
    ],
    "content": "<보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $x > 0$, $y > 0$, $a > 0$, $a \\neq 1$, $x\\ne1$, $y\\ne1$)\n\n\n<보기> ㄱ. $\\log_a (xy) = \\log_a x \\cdot \\log_a y$ ㄴ. $\\log_a x \\cdot \\log_x y = \\log_a y$ ㄷ. $\\log_a \\frac{x}{y} = \\frac{\\log_a x}{\\log_a y}$ ㄹ. $\\log_a x^n = (\\log_a x)^n$ (단, $n$은 자연수)",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "②",
    "solution": "로그의 기본 성질과 밑의 변환 공식을 적용한다. ㄱ. $\\log_a (xy) = \\log_a x + \\log_a y$이므로 거짓이다. ㄴ. 밑의 변환 공식에 의해 $\\log_a x \\cdot \\log_x y = \\frac{\\log x}{\\log a} \\cdot \\frac{\\log y}{\\log x} = \\frac{\\log y}{\\log a} = \\log_a y$이므로 참이다. ㄷ. $\\log_a \\frac{x}{y} = \\log_a x - \\log_a y$이므로 거짓이다. ㄹ. $\\log_a x^n = n\\log_a x$이므로 거짓이다. 따라서 옳은 것은 ㄴ뿐이므로 정답은 ②이다.",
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
    "difficultyReason": "로그의 기본 성질을 정확히 암기·구별할 수 있는지 묻는 기초 개념 문항이다.",
    "primaryMethod": "로그의 덧셈·뺄셈·거듭제곱 성질과 밑 변환 공식을 각 보기에 대조해 참인 성질을 고른다.",
    "decisiveStep": "밑 변환 공식으로 log_a x * log_x y = log_a y임을 확인하는 단계",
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
        "로그"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "로그",
        "밑변환"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_DEFINITION_CONDITION",
    "templateKey": "TPL_LOG_PROPERTY_JUDGMENT",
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
    "conceptClusterKey": "H15_M1_02_EXPONENT_LOG_APPLICATION",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-WORD"
    ],
    "content": "어느 지역의 미세 먼지 농도가 매년 $12\\%$씩 증가할 때, 현재의 $3$배 이상이 되는 것은 최소 몇 년 후인가? (단, $\\log 3 = 0.4771$, $\\log 1.12 = 0.0492$로 계산한다.)",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "②",
    "solution": "현재 미세 먼지 농도를 $A$라 하면 $n$년 후의 농도는 $A(1 + 0.12)^n = A(1.12)^n$이다. $n$년 후의 농도가 현재의 $3$배 이상이 되려면 $$A(1.12)^n \\ge 3A \\implies (1.12)^n \\ge 3$$ 양변에 상용로그를 취하면 $$n\\log 1.12 \\ge \\log 3 \\implies 0.0492n \\ge 0.4771$$ 이므로 $$n \\ge \\frac{4771}{492} \\approx 9.697$$ 이다. 따라서 최소 $10$년 후이므로 정답은 ②이다.",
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
    "difficultyReason": "실생활 비율 증가 식을 세우고 상용로그를 취해 나눗셈으로 최소 정수를 구하는 표준 활용 문항이다.",
    "primaryMethod": "1.12^n >= 3의 양변에 상용로그를 취해 0.0492n >= 0.4771을 풀어 최소 자연수 n을 구한다.",
    "decisiveStep": "n >= 4771/492 = 9.697...에서 최소 자연수 10을 결정하는 단계",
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
        "비율"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "로그"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-011: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-011",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_EXPONENTIAL_GROWTH_MODEL",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용"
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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-COMPARE"
    ],
    "content": "네 수 $\\sqrt{\\sqrt{\\frac{1}{16}}}$, $\\sqrt[3]{\\frac{1}{32}}$, $\\left(\\frac{1}{8}\\right)^{\\frac{2}{9}}$, $64^{-0.2}$ 중 가장 큰 수를 $M$이라 할 때, $M^{-3}$의 값은?",
    "choices": [
      "$16$",
      "$12$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "네 수를 각각 밑이 $2$인 거듭제곱으로 나타내면 $$\\begin{aligned} \\sqrt{\\sqrt{\\frac{1}{16}}} &= (2^{-4})^{\\frac{1}{4}} = 2^{-1} \\\\ \\sqrt[3]{\\frac{1}{32}} &= (2^{-5})^{\\frac{1}{3}} = 2^{-\\frac{5}{3}} \\\\ \\left(\\frac{1}{8}\\right)^{\\frac{2}{9}} &= (2^{-3})^{\\frac{2}{9}} = 2^{-\\frac{2}{3}} \\\\ 64^{-0.2} &= (2^6)^{-\\frac{1}{5}} = 2^{-\\frac{6}{5}} \\end{aligned}$$ 이다. 밑 $2 > 1$이므로 지수가 가장 큰 수가 가장 큰 수이다. $$-\\frac{5}{3} < -\\frac{6}{5} < -1 < -\\frac{2}{3}$$ 이므로 가장 큰 수 $M = 2^{-\\frac{2}{3}}$이다. 따라서 $$M^{-3} = \\left(2^{-\\frac{2}{3}}\\right)^{-3} = 2^2 = 4$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "네 수의 밑을 2로 통일하고 음의 분수 지수를 비교해 거듭제곱을 계산하는 표준 문항이다.",
    "primaryMethod": "네 수를 모두 밑 2의 유리수 지수 꼴로 통일한 뒤 지수의 대소를 비교해 최댓값 M = 2^(-2/3)을 찾는다.",
    "decisiveStep": "음의 유리수 지수 중 가장 큰 -2/3을 찾아 (2^(-2/3))^(-3) = 4를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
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
        "최댓값",
        "식의값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-003: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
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
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-INV-RANGE"
    ],
    "content": "두 함수 $y = \\log_2(4 - x) + 1$, $y = \\log_{\\frac{1}{5}}(x - 9) + 3$의 역함수를 각각 $f(x)$, $g(x)$라 하자. 모든 실수 $x$에 대하여 $f(x) < n < g(x)$를 만족시키는 정수 $n$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "함수 $y = \\log_2(4 - x) + 1$의 정의역은 $4 - x > 0$, 즉 $x < 4$이므로 역함수 $y = f(x)$의 치역은 ${y \\mid y < 4}$이다. (실제로 $f(x) = 4 - 2^{x-1} < 4$이다.) 마찬가지로 함수 $y = \\log_{\\frac{1}{5}}(x - 9) + 3$의 정의역은 $x - 9 > 0$, 즉 $x > 9$이므로 역함수 $y = g(x)$의 치역은 ${y \\mid y > 9}$이다. (실제로 $g(x) = 9 + \\left(\\frac{1}{5}\\right)^{x-3} > 9$이다.) 따라서 모든 실수 $x$에 대하여 $f(x) < n < g(x)$가 성립하려면 $$4 \\le n \\le 9$$ 여야 한다. 이를 만족시키는 정수 $n$은 $4, 5, 6, 7, 8, 9$의 $6$개이다. 정답은 ④이다.",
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
    "difficultyReason": "역함수의 치역이 원함수의 정의역과 같다는 성질과 점근선 경계의 등호 포함 여부를 정확히 판단해야 한다.",
    "primaryMethod": "원래 로그함수의 정의역 x<4, x>9가 역함수 f(x), g(x)의 치역 y<4, y>9임을 이용해 4<=n<=9를 구한다.",
    "decisiveStep": "f(x)<4와 g(x)>9가 모든 실수 x에 대한 점근선 경계이므로 등호가 포함되는 4 <= n <= 9를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "crossConceptKeys": [
      "CC_LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "역함수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "역함수",
        "치역"
      ],
      "condition": [
        "정수",
        "실수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-014)",
    "rpmPrimaryRecordId": "H2-M1-RPM-013",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 그래프"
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
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-ANGLE-REDUCTION"
    ],
    "content": "모든 실수 $\\theta$에 대하여 등식 $$2\\sin^2\\left(\\frac{3}{2}\\pi - \\theta\\right) + 4\\cos^2\\left(\\frac{\\pi}{2} + \\theta\\right) - \\sin(\\pi + \\theta)\\cos\\left(\\frac{\\pi}{2} - \\theta\\right) = a\\cos^2\\theta + b\\sin^2\\theta$$ 가 성립할 때, 두 상수 $a, b$에 대하여 $a^2 + b^2$의 값은?",
    "choices": [
      "$29$",
      "$34$",
      "$41$",
      "$50$",
      "$61$"
    ],
    "answer": "①",
    "solution": "삼각함수의 성질에 의해 $$\\sin\\left(\\frac{3}{2}\\pi - \\theta\\right) = -\\cos\\theta, \\quad \\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = -\\sin\\theta, \\quad \\sin(\\pi + \\theta) = -\\sin\\theta, \\quad \\cos\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$$ 이다. 이를 주어진 식의 좌변에 대입하면 $$\\begin{aligned} 2(-\\cos\\theta)^2 + 4(-\\sin\\theta)^2 - (-\\sin\\theta)(\\sin\\theta) &= 2\\cos^2\\theta + 4\\sin^2\\theta + \\sin^2\\theta \\\\ &= 2\\cos^2\\theta + 5\\sin^2\\theta \\end{aligned}$$ 이다. 따라서 $a = 2$, $b = 5$이므로 $$a^2 + b^2 = 2^2 + 5^2 = 29$$ 이다. 정답은 ①이다.",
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
    "difficultyReason": "4개의 각 변환 부호를 실수 없이 처리해 동류항을 정리해야 하는 중난도 문항이다.",
    "primaryMethod": "네 개의 삼각함수 각 변환을 각각 적용한 뒤 cos^2 theta와 sin^2 theta의 계수 a=2, b=5를 구한다.",
    "decisiveStep": "-sin(pi+theta)cos(pi/2-theta) = +sin^2 theta로 부호를 정확히 정리해 b=5를 얻는 단계",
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
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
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
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-GRAPH-PARAM"
    ],
    "content": "두 양수 $a, b$와 $c > 0$인 상수 $c$에 대하여 함수 $y = a\\cos(bx - c)$의 최댓값이 $3$, 최솟값이 $-3$, 주기가 $\\frac{\\pi}{3}$이고, $x = \\frac{\\pi}{4}$에서 최댓값을 가질 때, $\\frac{abc}{\\pi}$의 최솟값은?",
    "choices": [
      "$9$",
      "$12$",
      "$18$",
      "$27$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$a > 0$이고 최댓값이 $3$이므로 $a = 3$이다. $b > 0$이고 주기 $\\frac{2\\pi}{b} = \\frac{\\pi}{3}$이므로 $b = 6$이다. 또한 $x = \\frac{\\pi}{4}$에서 최댓값 $3$을 가지므로 $$\\cos\\left(6 \\cdot \\frac{\\pi}{4} - c\\right) = 1 \\implies \\frac{3}{2}\\pi - c = 2n\\pi \\quad (n\\text{은 정수})$$ 이다. 따라서 $c = \\frac{3}{2}\\pi - 2n\\pi$이고 $c > 0$이 최소가 되는 경우는 $n = 0$일 때 $c = \\frac{3}{2}\\pi$이다. 그러므로 $\\frac{abc}{\\pi}$의 최솟값은 $$\\frac{3 \\times 6 \\times \\frac{3}{2}\\pi}{\\pi} = 27$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "a, b를 구한 뒤 주기성을 반영해 양수 c의 최솟값을 정확히 골라내야 하는 문항이다.",
    "primaryMethod": "최댓값 3에서 a=3, 주기 pi/3에서 b=6을 구하고 x=pi/4에서 cos(3pi/2 - c)=1로부터 양수 c의 최솟값 3pi/2를 찾는다.",
    "decisiveStep": "3pi/2 - c = 2n*pi에서 양수 c의 최솟값 3pi/2를 확정해 abc/pi = 27을 구하는 단계",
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
        "최댓값",
        "최솟값",
        "주기"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "주기",
        "평행이동"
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
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-AMGM"
    ],
    "content": "$1$이 아닌 서로 다른 두 양수 $a, b$가 $\\log_a b = \\log_b a$를 만족시킬 때, $(9a + 4)(b + 4)$의 최솟값은?",
    "choices": [
      "$36$",
      "$45$",
      "$49$",
      "$52$",
      "$64$"
    ],
    "answer": "③",
    "solution": "밑의 변환 공식에 의해 $\\log_b a = \\frac{1}{\\log_a b}$이므로 주어진 등식은 $$(\\log_a b)^2 = 1 \\implies \\log_a b = 1 \\text{ 또는 } \\log_a b = -1$$ 이다. $a \\neq b$이므로 $\\log_a b \\neq 1$이고, 따라서 $\\log_a b = -1$, 즉 $b = a^{-1}$이므로 $ab = 1$이다. 이를 대입하여 전개하면 $$\\begin{aligned} (9a + 4)(b + 4) &= 9ab + 36a + 4b + 16 \\\\ &= 9(1) + 16 + 36a + 4b \\\\ &= 25 + 36a + 4b \\end{aligned}$$ 이다. $a > 0$, $b > 0$이므로 산술·기하 평균의 관계에 의해 $$36a + 4b \\ge 2\\sqrt{36a \\cdot 4b} = 2\\sqrt{144ab} = 2 \\times 12 = 24$$ (단, 등호는 $36a = 4b$, 즉 $b = 9a$이고 $ab = 1$인 $a = \\frac{1}{3}$, $b = 3$일 때 성립하며, $a \\neq b$, $a \\neq 1$, $b \\neq 1$ 조건을 만족한다.) 따라서 최솟값은 $25 + 24 = 49$이다. 정답은 ③이다.",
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
    "difficultyReason": "로그 조건에서 ab=1을 끌어내고 전개식에 산술·기하 평균과 등호 성립 조건을 적용해야 한다.",
    "primaryMethod": "log_a b = log_b a와 a!=b로부터 ab=1을 얻고, (9a+4)(b+4)=25+36a+4b에 산술·기하 평균을 적용한다.",
    "decisiveStep": "a!=b 조건으로 log_a b = -1 (ab=1)을 확정한 뒤 36a + 4b >= 24를 구하는 단계",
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
        "최솟값"
      ],
      "method": [
        "밑변환",
        "산술기하평균"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
      "H15-M1-04-COMP-RANGE"
    ],
    "content": "함수 $y = \\log_2(x - 1) + \\log_2(9 - x)$에 대한 설명으로 옳은 것은?",
    "choices": [
      "그래프는 점 $(5, 3)$을 지난다.",
      "정의역은 ${x \\mid 1 \\le x \\le 9}$이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다.",
      "치역은 ${y \\mid y \\le 4}$이다.",
      "최솟값은 $0$이다."
    ],
    "answer": "④",
    "solution": "진수 조건에 의해 $x - 1 > 0$이고 $9 - x > 0$이므로 정의역은 ${x \\mid 1 < x < 9}$이다. 정의역에서 함수식을 정리하면 $$y = \\log_2{(x - 1)(9 - x)} = \\log_2{-(x - 5)^2 + 16}$$ 이다. $1 < x < 9$일 때 진수 $-(x - 5)^2 + 16$의 값의 범위는 $0 < -(x - 5)^2 + 16 \\le 16$이고, 밑이 $2 > 1$이므로 $$y \\le \\log_2 16 = 4$$ 이다. 각 선지를 확인하면 ① $x=5$일 때 $y = \\log_2 16 = 4$이므로 점 $(5, 4)$를 지난다. (거짓) ② 정의역은 ${x \\mid 1 < x < 9}$이다. (거짓) ③ $1 < x < 5$에서는 증가하고 $5 < x < 9$에서는 감소한다. (거짓) ④ 치역은 ${y \\mid y \\le 4}$이다. (참) ⑤ 최댓값은 $4$이지만 최솟값은 존재하지 않는다. (거짓) 따라서 정답은 ④이다.",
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
    "difficultyReason": "진수 조건과 이차함수 합성의 치역을 구해 5개 성질 진술을 모두 검증해야 하는 문항이다.",
    "primaryMethod": "진수 조건 1<x<9를 구한 뒤 y = log_2(-(x-5)^2 + 16)으로 변형해 치역 y<=4와 각 성질을 판별한다.",
    "decisiveStep": "진수 -(x-5)^2+16의 최댓값 16으로부터 치역 {y | y <= 4}를 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "진수조건",
        "최댓값",
        "치역"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-027",
    "problemTypeKey": "PT_LOG_FUNCTION_INEQUALITY",
    "templateKey": "TPL_LOG_FUNCTION_INEQUALITY_RANGE",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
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
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-QUAD-PARAM"
    ],
    "content": "방정식 $2\\cos^2 x - 2\\sin x + 1 - k = 0$이 실근을 갖도록 하는 실수 $k$의 값의 범위가 $a \\le k \\le b$일 때, $b - a$의 값은?",
    "choices": [
      "$4$",
      "$\\frac{9}{2}$",
      "$5$",
      "$\\frac{11}{2}$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$\\cos^2 x = 1 - \\sin^2 x$를 대입하고 $t = \\sin x$ ($-1 \\le t \\le 1$)라 치환하면 $$k = 2(1 - t^2) - 2t + 1 = -2t^2 - 2t + 3 = -2\\left(t + \\frac{1}{2}\\right)^2 + \\frac{7}{2}$$ 이다. $-1 \\le t \\le 1$에서 이 이차함수는\n\n\n* $t = -\\frac{1}{2}$일 때 최댓값 $b = \\frac{7}{2}$,\n* $t = 1$일 때 최솟값 $a = -2(1)^2 - 2(1) + 3 = -1$ 을 갖는다. 따라서 실근을 갖도록 하는 $k$의 범위는 $-1 \\le k \\le \\frac{7}{2}$이므로 $$b - a = \\frac{7}{2} - (-1) = \\frac{9}{2}$$ 이다. 정답은 ②이다.",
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
    "difficultyReason": "t = sin x 치환 범위 [-1, 1]에서 꼭짓점과 양 끝점의 함숫값을 비교해 k의 치역을 구해야 한다.",
    "primaryMethod": "cos^2 x = 1-sin^2 x로 치환해 k = -2t^2 - 2t + 3 (-1<=t<=1)의 최댓값 b와 최솟값 a의 차를 구한다.",
    "decisiveStep": "t=-1/2에서 최댓값 7/2, t=1에서 최솟값 -1을 구해 b-a = 9/2를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각방정식"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "치환",
        "최댓값",
        "최솟값"
      ],
      "condition": [
        "실근"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-035: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각방정식"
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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-QUAD"
    ],
    "content": "이차방정식 $x^2 - 2x - 7 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $5^{\\frac{1}{\\alpha^2 - 7}} \\times 5^{\\frac{1}{\\beta^2 - 7}}$의 값은?",
    "choices": [
      "$\\frac{1}{\\sqrt[7]{5^3}}$",
      "$\\frac{1}{\\sqrt[7]{5^2}}$",
      "$\\sqrt[7]{5}$",
      "$\\frac{2}{\\sqrt[7]{5}}$",
      "$\\frac{1}{\\sqrt[7]{5}}$"
    ],
    "answer": "⑤",
    "solution": "$\\alpha, \\beta$가 이차방정식 $x^2 - 2x - 7 = 0$의 두 근이므로 $$\\alpha^2 - 7 = 2\\alpha, \\qquad \\beta^2 - 7 = 2\\beta$$ 이고, 근과 계수의 관계에 의해 $\\alpha + \\beta = 2$, $\\alpha\\beta = -7$이다. 따라서 구하는 식의 지수는 $$\\frac{1}{\\alpha^2 - 7} + \\frac{1}{\\beta^2 - 7} = \\frac{1}{2\\alpha} + \\frac{1}{2\\beta} = \\frac{\\alpha + \\beta}{2\\alpha\\beta} = \\frac{2}{2(-7)} = -\\frac{1}{7}$$ 이므로 $$5^{\\frac{1}{\\alpha^2 - 7}} \\times 5^{\\frac{1}{\\beta^2 - 7}} = 5^{-\\frac{1}{7}} = \\frac{1}{\\sqrt[7]{5}}$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "이차방정식의 근을 대입해 분모의 차수를 1차로 줄이는 변형 발상이 필요한 문항이다.",
    "primaryMethod": "근의 성질 alpha^2-7=2alpha, beta^2-7=2beta로 지수를 일차식의 역수로 낮춘 뒤 근과 계수의 관계로 합산한다.",
    "decisiveStep": "1/(2alpha) + 1/(2beta) = (alpha+beta)/(2alpha*beta) = -1/7을 구해 5^(-1/7)을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "rpmPrimaryRecordId": "H2-M1-RPM-005",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_QUADRATIC_ROOTS_EXPONENT_EVALUATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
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
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-INEQ-SUB"
    ],
    "content": "$-\\pi \\le x \\le \\pi$에서 부등식 $2\\sin^2\\left(x + \\frac{\\pi}{4}\\right) - 3\\cos\\left(x - \\frac{\\pi}{4}\\right) + 1 \\le 0$의 해가 $a\\pi \\le x \\le b\\pi$일 때, $b - a$의 값은?",
    "choices": [
      "$\\frac{1}{3}$",
      "$\\frac{5}{12}$",
      "$\\frac{1}{2}$",
      "$\\frac{7}{12}$",
      "$\\frac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\left(x + \\frac{\\pi}{4}\\right) = \\left(x - \\frac{\\pi}{4}\\right) + \\frac{\\pi}{2}$이므로 $$\\sin\\left(x + \\frac{\\pi}{4}\\right) = \\sin\\left\\{\\left(x - \\frac{\\pi}{4}\\right) + \\frac{\\pi}{2}\\right\\} = \\cos\\left(x - \\frac{\\pi}{4}\\right)$$ 이다. 이제 $t = \\cos\\left(x - \\frac{\\pi}{4}\\right)$ ($-1 \\le t \\le 1$)라 치환하면 주어진 부등식은 $$2t^2 - 3t + 1 \\le 0 \\implies (2t - 1)(t - 1) \\le 0 \\implies \\frac{1}{2} \\le t \\le 1$$ 이다. 즉 $\\cos\\left(x - \\frac{\\pi}{4}\\right) \\ge \\frac{1}{2}$을 풀면 된다. $-\\pi \\le x \\le \\pi$에서 $-\\frac{5}{4}\\pi \\le x - \\frac{\\pi}{4} \\le \\frac{3}{4}\\pi$이므로 $\\cos\\left(x - \\frac{\\pi}{4}\\right) \\ge \\frac{1}{2}$의 해는 $$-\\frac{\\pi}{3} \\le x - \\frac{\\pi}{4} \\le \\frac{\\pi}{3} \\implies -\\frac{\\pi}{12} \\le x \\le \\frac{7}{12}\\pi$$ 이다. 따라서 $a = -\\frac{1}{12}$, $b = \\frac{7}{12}$이므로 $$b - a = \\frac{7}{12} - \\left(-\\frac{1}{12}\\right) = \\frac{8}{12} = \\frac{2}{3}$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "각의 차 pi/2를 이용해 함수를 통일한 뒤 평행이동된 구간 [-5pi/4, 3pi/4]에서 부등식의 해를 구해야 한다.",
    "primaryMethod": "sin(x+pi/4)=cos(x-pi/4)로 각을 통일해 이차부등식 2t^2-3t+1<=0을 풀고 평행이동 범위에서 cos >= 1/2의 해 길이를 구한다.",
    "decisiveStep": "-5pi/4 <= x-pi/4 <= 3pi/4 범위에서 cos(x-pi/4) >= 1/2의 해 -pi/3 <= x-pi/4 <= pi/3을 구하는 단계",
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
        "삼각부등식",
        "범위"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "삼각함수의성질",
        "치환",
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
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-GRAPH-INTERSECT"
    ],
    "content": "[서술형 1] 방정식 $|\\sin(\\pi x)| = \\frac{1}{6}x$의 서로 다른 실근의 개수를 구하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "두 함수 $y = |\\sin(\\pi x)|$와 $y = \\frac{1}{6}x$의 그래프의 교점의 개수를 구한다. (i) $x < 0$일 때: $|\\sin(\\pi x)| \\ge 0 > \\frac{1}{6}x$이므로 교점이 없다. (ii) $x > 6$일 때: $\\frac{1}{6}x > 1 \\ge |\\sin(\\pi x)|$이므로 교점이 없다. (iii) $0 \\le x \\le 6$일 때: 함수 $y = |\\sin(\\pi x)|$는 주기가 $1$이고, 각 구간 $[k, k+1]$ ($k = 0, 1, 2, 3, 4, 5$)에서 $x = k$, $x = k+1$일 때 함숫값이 $0$, $x = k + \\frac{1}{2}$일 때 최댓값 $1$을 갖는 볼록한 곡선이다. 직선 $y = \\frac{1}{6}x$는 $(0, 0)$과 $(6, 1)$을 잇는 직선이므로\n\n\n* $[0, 1]$ 구간에서 원점 $(0, 0)$과 $0 < x < 1$인 한 점에서 만나 $2$개의 교점을 갖는다.\n* 각 구간 $[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]$에서는 양 끝점의 함숫값이 $0 < \\frac{1}{6}x$이고 중점 $x = k + \\frac{1}{2}$에서 $|\\sin(\\pi(k+\\frac{1}{2}))| = 1 > \\frac{1}{6}(k + \\frac{1}{2})$이므로 각 구간마다 $2$개씩의 교점을 갖는다. 따라서 서로 다른 실근의 개수는 $2 \\times 6 = 12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 사인곡선과 직선의 교점 개수를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=|sin(πx)| (0<=x<=6, 최댓값 1)",
        "직선 y=x/6 (원점과 (6,1) 통과)",
        "구간별 교점 11개 표시"
      ],
      "reason": "구간 [0, 6]에서 y=|sin(πx)|의 6개 봉우리와 직선 y=x/6의 교점 개수를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 주기함수의 그래프와 직선의 교점을 경계점 x=0, x=6까지 빠짐없이 논증해야 하는 서술형 문항이다.",
    "primaryMethod": "y=|sin(pi x)|의 주기 1과 최댓값 1을 이용해 직선 y=x/6이 0<=x<=6의 6개 주기 구간과 만나는 교점 개수를 센다.",
    "decisiveStep": "0<=x<=6의 각 단위 구간 [k, k+1]마다 직선 y=x/6과 2번씩 만나 총 12개임을 밝히는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "방정식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "교점",
        "주기"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-041)",
    "rpmPrimaryRecordId": "H2-M1-RPM-041",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_ABSOLUTE_PIECEWISE",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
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
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-EXP-LOG-COMB"
    ],
    "content": "[서술형 2] 네 양수 $x, y, z, a$에 대하여 다음 두 조건을 만족시킬 때, $a^4$의 값을 구하시오. (가) $5^x = 3^y = a^z$ (나) $\\log 4 + \\log xy - \\log(4x - y) = \\log z$",
    "choices": [],
    "answer": "$\\frac{81}{5}$",
    "solution": "조건 (나)에서 진수 조건에 의해 $4x - y > 0$이고, 로그의 성질을 적용하면 $$\\log \\frac{4xy}{4x - y} = \\log z \\implies \\frac{4xy}{4x - y} = z$$ 이다. 양변의 역수를 취하면 $$\\frac{1}{z} = \\frac{4x - y}{4xy} = \\frac{1}{y} - \\frac{1}{4x}$$ 이다. 한편 조건 (가)에서 $5^x = 3^y = a^z = k$ ($k > 0$)라 두면 $$5 = k^{\\frac{1}{x}}, \\qquad 3 = k^{\\frac{1}{y}}, \\qquad a = k^{\\frac{1}{z}}$$ 이다. 따라서 $$a = k^{\\frac{1}{z}} = k^{\\frac{1}{y} - \\frac{1}{4x}} = \\frac{k^{\\frac{1}{y}}}{\\left(k^{\\frac{1}{x}}\\right)^{\\frac{1}{4}}} = \\frac{3}{5^{\\frac{1}{4}}}$$ 이므로 양변을 $4$제곱하면 $$a^4 = \\frac{3^4}{5} = \\frac{81}{5}$$ 이다.",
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
    "difficultyReason": "로그 방정식을 역수 관계식으로 변형하고 지수 등식의 매개변수 k에 대입해야 하는 고난도 서술형이다.",
    "primaryMethod": "조건 (나)에서 1/z = 1/y - 1/(4x)를 도출하고, 조건 (가)를 k로 두어 a = k^(1/y - 1/(4x))로 계산한다.",
    "decisiveStep": "4xy/(4x-y) = z의 역수를 취해 1/z = 1/y - 1/(4x)를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "거듭제곱",
        "로그",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙",
        "로그"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_EXPONENT_RECIPROCAL_CANCEL",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-INEQ-INT"
    ],
    "content": "[서술형 3] 두 자연수 $a, b$에 대하여 부등식 $b < 2^n \\times a \\le 16b$를 만족시키는 모든 정수 $n$의 합이 $14$일 때, $a + b$가 최소가 되도록 하는 $a, b$의 값을 구하시오.",
    "choices": [],
    "answer": "$a = 1$, $b = 2$",
    "solution": "$a > 0$이므로 부등식의 각 변을 $a$로 나누면 $$\\frac{b}{a} < 2^n \\le 16 \\cdot \\frac{b}{a}$$ 이다. 양변에 밑이 $2$인 로그를 취하면 $$\\log_2 \\frac{b}{a} < n \\le \\log_2 \\frac{b}{a} + 4$$ 이다. 구간의 길이가 $4$인 반열린구간 $(t, t+4]$ 안에는 항상 정확히 $4$개의 연속한 정수가 포함된다. 이 $4$개의 연속한 정수를 $m, m+1, m+2, m+3$이라 하면 그 합이 $14$이므로 $$m + (m+1) + (m+2) + (m+3) = 4m + 6 = 14 \\implies 4m = 8 \\implies m = 2$$ 이다. 따라서 부등식을 만족시키는 정수 $n$은 $2, 3, 4, 5$여야 한다. 그러기 위해서는 $$1 \\le \\log_2 \\frac{b}{a} < 2 \\implies 2 \\le \\frac{b}{a} < 4 \\implies 2a \\le b < 4a$$ 여야 한다. $a, b$가 자연수이므로 $a \\ge 1$, $b \\ge 2a$에서 $a + b \\ge 3a \\ge 3$이다. 따라서 $a + b$가 최소가 되는 경우는 $a = 1$, $b = 2$일 때이다.",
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
    "difficultyReason": "구간 길이가 4임을 이용해 연속 4정수를 특정하고 로그 경계 부등식 1 <= log_2(b/a) < 2의 등호 포함 여부를 엄밀히 다뤄야 한다.",
    "primaryMethod": "부등식을 log_2(b/a) < n <= log_2(b/a)+4로 바꾸어 연속한 4개 정수의 합 14로부터 n={2,3,4,5}와 2a <= b < 4a를 구한다.",
    "decisiveStep": "길이가 4인 반열린구간에 연속한 4개 정수가 들어감을 파악해 m=2와 2 <= b/a < 4를 도출하는 단계",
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
        "지수부등식",
        "자연수"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "지수부등식",
        "부등식"
      ],
      "condition": [
        "정수",
        "최솟값"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  }
];
