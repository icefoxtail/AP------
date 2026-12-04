/* 23_부영여고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_부영여고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_부영여고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_부영여고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_부영여고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100,
  "generatedAt": "2026-11-19",
  "round": 1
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
    "content": "등식 $\\sqrt[3]{24} + \\sqrt[3]{81} + \\sqrt[3]{3} = a \\times \\sqrt[3]{3}$을 만족시키는 유리수 $a$의 값은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "세제곱근 안의 수를 소인수분해하여 $\\sqrt[3]{3}$ 꼴로 정리하면\n$$\\begin{aligned}\n\\sqrt[3]{24} &= \\sqrt[3]{2^3 \\cdot 3} = 2\\sqrt[3]{3} \\\\\n\\sqrt[3]{81} &= \\sqrt[3]{3^3 \\cdot 3} = 3\\sqrt[3]{3}\n\\end{aligned}$$\n이다. 따라서 좌변은\n$$2\\sqrt[3]{3} + 3\\sqrt[3]{3} + \\sqrt[3]{3} = (2 + 3 + 1)\\sqrt[3]{3} = 6\\sqrt[3]{3}$$\n이므로 $a = 6$이다. 정답은 ②이다.",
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
    "difficultyReason": "거듭제곱근의 간단한 소인수분해와 덧셈만으로 해결되는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "세제곱근 안의 세제곱 인수를 근호 밖으로 꺼내어 동류항처럼 덧셈을 정리한다.",
    "decisiveStep": "24=2^3*3, 81=3^3*3을 분해해 sqrt[3](3)의 계수 합 2+3+1을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-001 (RPM_ONLY): 거듭제곱근의 성질을 이용한 계산 문항으로 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음."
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
    "hold": "RPM_ONLY: high2-math1-algebra.json(H2-M1-RPM-001)에서 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (NO_ACTIVE_MAPPING)"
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
    "content": "부등식 $\\log_2(2x - 4) < 3$을 만족시키는 자연수 $x$의 개수는?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "로그의 진수 조건에 의해 $2x - 4 > 0$, 즉 $x > 2$이다.\n밑이 $2 > 1$이므로 로그부등식을 풀면\n$$2x - 4 < 2^3 = 8 \\implies 2x < 12 \\implies x < 6$$\n이다. 진수 조건과 연립하면 $2 < x < 6$이므로 자연수 $x$는 $3, 4, 5$의 $3$개이다. 정답은 ④이다.",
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
    "difficultyReason": "일차 로그부등식의 진수 조건과 해의 개수를 묻는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 2x-4>0과 밑 2>1의 로그부등식 2x-4<8을 연립해 자연수 해를 센다.",
    "decisiveStep": "2<x<6 범위를 얻어 자연수 3, 4, 5의 개수를 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "high2-math1-algebra.json H2-M1-RPM-025 (DIRECT_ACTIVE): 진수 조건과 밑 조건을 연립하는 로그부등식 문항으로 PT_LOG_INEQUALITY_DOMAIN에 직접 매핑됨."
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
    "hold": ""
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
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-03-EXPFUNC-MAXMIN",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-MAXMIN"
    ],
    "content": "$2 \\le x \\le 4$일 때, 함수 $y = \\left(\\frac{1}{2}\\right)^{x-4} + 5$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M - m$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "밑 $\\frac{1}{2}$이 $0 < \\frac{1}{2} < 1$이므로 주어진 지수함수는 감소함수이다.\n따라서 정의역 $2 \\le x \\le 4$에서 왼쪽 끝 $x=2$일 때 최댓값, 오른쪽 끝 $x=4$일 때 최솟값을 갖는다.\n$$\\begin{aligned}\nM &= \\left(\\frac{1}{2}\\right)^{2-4} + 5 = \\left(\\frac{1}{2}\\right)^{-2} + 5 = 4 + 5 = 9 \\\\\nm &= \\left(\\frac{1}{2}\\right)^{4-4} + 5 = \\left(\\frac{1}{2}\\right)^0 + 5 = 1 + 5 = 6\n\\end{aligned}$$\n그러므로 $M - m = 9 - 6 = 3$이다. 정답은 ①이다.",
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
    "difficultyReason": "감소하는 단일 지수함수의 닫힌구간 최대·최소 차를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 1/2인 지수함수의 감소성을 이용해 구간 [2, 4]의 양 끝점에서 최댓값과 최솟값을 구한다.",
    "decisiveStep": "0<1/2<1이므로 x=2에서 최대, x=4에서 최소임을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "high2-math1-algebra.json H2-M1-RPM-019 (FAMILY_BINDING_GAP): 감소하는 지수함수의 닫힌구간 양 끝점 최대·최소 문항으로 TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT 선택 (exact binding MISSING)."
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
        "차",
        "최댓값",
        "최솟값"
      ],
      "method": [
        "지수함수",
        "증가감소"
      ],
      "condition": [
        "닫힌구간"
      ]
    },
    "hold": "FAMILY_BINDING_GAP: high2-math1-algebra.json(H2-M1-RPM-019)에서 PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding이 MISSING임 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "content": "실수 $x$에 대하여 $\\frac{3^x - 3^{-x}}{3^x + 3^{-x}} = \\frac{1}{3}$일 때, $9^x - 9^{-x}$의 값은?",
    "choices": [
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$1$",
      "$\\frac{4}{3}$",
      "$\\frac{3}{2}$"
    ],
    "answer": "⑤",
    "solution": "주어진 분수식의 분자·분모에 각각 $3^x$을 곱하면\n$$\\frac{3^{2x} - 1}{3^{2x} + 1} = \\frac{9^x - 1}{9^x + 1} = \\frac{1}{3}$$\n이다. 양변에 $3(9^x + 1)$을 곱하여 정리하면\n$$3(9^x - 1) = 9^x + 1 \\implies 3 \\cdot 9^x - 3 = 9^x + 1 \\implies 2 \\cdot 9^x = 4 \\implies 9^x = 2$$\n이다. 따라서 구하는 값은\n$$9^x - 9^{-x} = 2 - \\frac{1}{2} = \\frac{3}{2}$$\n이다. 정답은 ⑤이다.",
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
    "difficultyReason": "지수 분수식의 분자·분모에 적절한 거듭제곱을 곱해 값을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "분자·분모에 3^x을 곱해 9^x에 관한 일차방정식으로 바꾼 뒤 9^x=2를 구해 대입한다.",
    "decisiveStep": "분자·분모에 3^x을 곱해 (9^x-1)/(9^x+1)=1/3을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
      "why": "high2-math1-algebra.json H2-M1-RPM-006 (FAMILY_ACTIVE): 3^x와 3^(-x)의 역수 거듭제곱 조건식 변형 문항으로 TPL_EXPONENT_LAW_RECIPROCAL_POWER 선택."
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
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-SECTOR-VAL",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR-VAL"
    ],
    "content": "호의 길이가 $6\\pi$, 넓이가 $27\\pi$인 부채꼴의 반지름의 길이를 $r$, 중심각의 크기를 $\\theta$라 할 때, $\\frac{r\\pi}{\\theta}$의 값은?",
    "choices": [
      "$\\frac{21}{2}$",
      "$12$",
      "$\\frac{27}{2}$",
      "$15$",
      "$\\frac{33}{2}$"
    ],
    "answer": "③",
    "solution": "부채꼴의 넓이 공식 $S = \\frac{1}{2}rl$에 $l = 6\\pi$, $S = 27\\pi$를 대입하면\n$$27\\pi = \\frac{1}{2} \\cdot r \\cdot 6\\pi = 3\\pi r \\implies r = 9$$\n이다. 또한 호의 길이 공식 $l = r\\theta$에 대입하면\n$$6\\pi = 9\\theta \\implies \\theta = \\frac{6\\pi}{9} = \\frac{2}{3}\\pi$$\n이다. 따라서 구하는 값은\n$$\\frac{r\\pi}{\\theta} = \\frac{9\\pi}{\\frac{2}{3}\\pi} = \\frac{27}{2}$$\n이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이로 반지름과 중심각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=9",
        "호의 길이 l=6π",
        "중심각 θ=2π/3 표기"
      ],
      "reason": "부채꼴의 반지름 r=9와 중심각 θ=2π/3를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 넓이·호의 길이 공식 두 가지를 차례로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴 넓이 S=(1/2)rl에서 r=9를 구하고 l=r*theta에서 theta=2pi/3을 구해 식의 값을 계산한다.",
    "decisiveStep": "r=9와 theta=2pi/3을 연쇄 도출하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "high2-math1-algebra.json H2-M1-RPM-030 (DIRECT_ACTIVE): 부채꼴 넓이와 호의 길이 공식으로 반지름과 중심각을 구하는 문항으로 PT_RADIAN_SECTOR_GEOMETRY에 직접 매핑됨."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "호",
        "길이",
        "넓이"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "부채꼴",
        "호도법"
      ],
      "condition": []
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-TRIG-QUADRANT",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-QUADRANT"
    ],
    "content": "각 $\\theta$가 제$3$사분면의 각이고 $\\tan\\theta = \\frac{5}{12}$일 때, $\\sin\\theta$의 값은?",
    "choices": [
      "$-\\frac{5}{13}$",
      "$-\\frac{12}{13}$",
      "$-\\frac{5}{12}$",
      "$\\frac{5}{13}$",
      "$\\frac{12}{13}$"
    ],
    "answer": "①",
    "solution": "$\\theta$가 제$3$사분면의 각이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$이다.\n제$3$사분면에서 동경 위의 점 $(-12, -5)$를 잡으면 원점까지의 거리는 $r = \\sqrt{(-12)^2 + (-5)^2} = \\sqrt{169} = 13$이고 $\\tan\\theta = \\frac{-5}{-12} = \\frac{5}{12}$를 만족한다.\n따라서\n$$\\sin\\theta = \\frac{-5}{13} = -\\frac{5}{13}$$\n이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제3사분면 각의 탄젠트 값으로 사인 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "제3사분면 동경",
        "좌표 (-12, -5) 및 반지름 13 직각삼각형"
      ],
      "reason": "제3사분면에서 tanθ=5/12일 때 sinθ=-5/13임을 직각삼각형으로 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 값과 사분면 조건에서 사인 값을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "제3사분면 부호 조건과 tan theta=5/12로부터 직각삼각형·동경 좌표 (-12, -5)를 이용해 sin theta를 구한다.",
    "decisiveStep": "제3사분면에서 sin theta < 0임을 적용해 -5/13을 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "high2-math1-algebra.json H2-M1-RPM-032 (DIRECT_ACTIVE): 사분면 부호 조건과 탄젠트 값으로 사인 값을 구하는 문항으로 PT_TRIG_QUADRANT_EVALUATION에 직접 매핑됨."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각비",
        "삼각함수의상호관계"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": ""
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-THEORY",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-THEORY"
    ],
    "content": "$n$이 $2$ 이상의 자연수일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기>\nㄱ. $n$이 홀수일 때, 양의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\pm\\sqrt[n]{a}$이다.\nㄴ. $n$이 홀수일 때, 음의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\sqrt[n]{a}$이다.\nㄷ. $n$이 짝수일 때, 양의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\pm\\sqrt[n]{a}$이다.\nㄹ. $n$이 짝수일 때, 음의 실수 $a$의 $n$제곱근 중에서 실수인 것은 존재하지 않는다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄹ"
    ],
    "answer": "④",
    "solution": "방정식 $x^n = a$의 실근의 개수와 표현을 $n$의 홀짝과 $a$의 부호에 따라 확인한다.\n\n\nㄱ. $n$이 홀수일 때 양수 $a$의 실수인 $n$제곱근은 오직 양수 $\\sqrt[n]{a}$ 하나뿐이다. (거짓)\n\n\nㄴ. $n$이 홀수일 때 음수 $a$의 실수인 $n$제곱근은 $\\sqrt[n]{a}$ ($<0$) 하나 존재한다. (참)\n\n\nㄷ. $n$이 짝수일 때 양수 $a$의 실수인 $n$제곱근은 $\\sqrt[n]{a}$와 $-\\sqrt[n]{a}$ 두 개이다. (참)\n\n\nㄹ. $n$이 짝수일 때 실수 $x$에 대해 $x^n \\ge 0$이므로 음수 $a$의 실수인 $n$제곱근은 존재하지 않는다. (참)\n\n\n따라서 옳은 것은 ㄴ, ㄷ, ㄹ이므로 정답은 ④이다.",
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
    "difficultyReason": "실수인 n제곱근의 존재 조건과 표기 규칙을 보기형으로 점검하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "n의 홀짝성과 a의 부호에 따른 실수인 n제곱근의 개수와 기호 표현을 보기별로 판별한다.",
    "decisiveStep": "홀수 거듭제곱근은 부호와 무관하게 실근이 1개뿐임을 적용해 ㄱ을 거짓 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-001 (RPM_ONLY): 실수인 n제곱근의 개수와 표기 판별 문항으로 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음."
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
        "거듭제곱근"
      ],
      "condition": [
        "자연수",
        "실수"
      ]
    },
    "hold": "RPM_ONLY: high2-math1-algebra.json(H2-M1-RPM-001)에서 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (NO_ACTIVE_MAPPING)"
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-LAWS",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-LAWS"
    ],
    "content": "<보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $x > 0$, $y > 0$, $a > 0$, $a \\ne 1$, $y \\ne 1$)\n\n\n<보기>\nㄱ. $\\log_a x \\cdot \\log_a y = \\log_a (x + y)$\nㄴ. $\\frac{\\log_a x}{\\log_a y} = \\log_y x$\nㄷ. $\\log_a (x + y) = \\log_a x + \\log_a y$\nㄹ. $(\\log_a x)^n = n \\log_a x$ (단, $n$은 자연수)",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "로그의 성질과 밑변환 공식을 각 보기에 적용한다.\n\n\nㄱ. $\\log_a x + \\log_a y = \\log_a(xy)$이므로 곱셈에 대한 등식은 성립하지 않는다. (거짓)\n\n\nㄴ. 밑변환 공식에 의해 $\\frac{\\log_a x}{\\log_a y} = \\log_y x$는 항상 성립한다. (참)\n\n\nㄷ. $\\log_a x + \\log_a y = \\log_a(xy)$이므로 진수의 합과 같지 않다. (거짓)\n\n\nㄹ. $\\log_a(x^n) = n\\log_a x$이지만 $(\\log_a x)^n$과는 다르다. (거짓)\n\n\n따라서 옳은 것은 ㄴ뿐이므로 정답은 ②이다.",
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
    "difficultyReason": "로그 성질의 대표적 오개념들을 구별하는 기본 개념 판별 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 연산 성질과 밑변환 공식을 혼동하기 쉬운 오답 보기로 판별한다.",
    "decisiveStep": "밑변환 공식 log_a x / log_a y = log_y x만 참임을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "high2-math1-algebra.json H2-M1-RPM-010 (FAMILY_ACTIVE): 로그의 성질과 밑변환 공식의 참·거짓 판별 문항으로 밑변환 공식에 해당하는 TPL_LOG_BASE_CHANGE_PARAMETER 선택."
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
      "condition": [
        "양수"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-02-COMMONLOG-GROWTH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-02-COMMONLOG-GROWTH"
    ],
    "content": "어느 지역의 미세 먼지 농도가 매년 $8\\%$씩 증가할 때, 현재의 $2$배 이상이 되는 것은 최소 몇 년 후인가? (단, $\\log 2 = 0.3010$, $\\log 1.08 = 0.0334$로 계산한다.)",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "⑤",
    "solution": "현재 미세 먼지 농도를 $A$ ($A > 0$)라 하면 $n$년 후의 농도는 $A(1 + 0.08)^n = A(1.08)^n$이다.\n현재의 $2$배 이상이 되는 조건은\n$$A(1.08)^n \\ge 2A \\implies (1.08)^n \\ge 2$$\n이다. 양변에 상용로그를 취하면\n$$n\\log 1.08 \\ge \\log 2 \\implies 0.0334n \\ge 0.3010 \\implies n \\ge \\frac{0.3010}{0.0334} = \\frac{3010}{334} \\approx 9.0119$$\n이다. 따라서 최소 $10$년 후이다. 정답은 ⑤이다.",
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
    "difficultyReason": "지수 증가 모델링과 상용로그 부등식을 계산하는 표준 문항이다.",
    "level": "하",
    "primaryMethod": "매년 8% 증가 식 (1.08)^n >= 2에 상용로그를 취해 최소 자연수 n을 구한다.",
    "decisiveStep": "n >= 0.3010/0.0334 = 9.0119...으로부터 올림하여 10을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY",
      "why": "high2-math1-algebra.json H2-M1-RPM-017 (FAMILY_ACTIVE): 지수 증가 부등식 (1.08)^n >= 2에 상용로그를 취해 해를 구하는 문항으로 TPL_VARIABLE_EXPONENT_LOG_INEQUALITY 선택."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "상용로그",
        "지수부등식"
      ],
      "condition": [
        "자연수"
      ]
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
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-COMPARE",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-COMPARE"
    ],
    "content": "네 수 $\\sqrt{\\sqrt{\\frac{1}{27}}}$, $\\sqrt[3]{\\frac{1}{81}}$, $\\left(\\frac{1}{27}\\right)^{\\frac{2}{9}}$, $243^{-0.3}$ 중 가장 큰 수를 $M$이라 할 때, $M^{-3}$의 값은?",
    "choices": [
      "$3$",
      "$6$",
      "$9$",
      "$12$",
      "$27$"
    ],
    "answer": "③",
    "solution": "네 수를 모두 밑이 $3$인 거듭제곱으로 나타내면 다음과 같다.\n\n\n$$\\begin{aligned}\n\\sqrt{\\sqrt{\\frac{1}{27}}} &= \\left(3^{-3}\\right)^{\\frac{1}{4}} = 3^{-\\frac{3}{4}} = 3^{-0.75} \\\\\n\\sqrt[3]{\\frac{1}{81}} &= \\left(3^{-4}\\right)^{\\frac{1}{3}} = 3^{-\\frac{4}{3}} \\\\\n\\left(\\frac{1}{27}\\right)^{\\frac{2}{9}} &= \\left(3^{-3}\\right)^{\\frac{2}{9}} = 3^{-\\frac{2}{3}} \\\\\n243^{-0.3} &= \\left(3^5\\right)^{-0.3} = 3^{-1.5}\n\\end{aligned}$$\n\n\n밑이 $3 > 1$이므로 지수가 가장 큰 수가 가장 큰 수이다. 네 지수를 비교하면\n$$-\\frac{2}{3} > -\\frac{3}{4} > -\\frac{4}{3} > -\\frac{3}{2}$$\n이므로 가장 큰 수 $M = 3^{-\\frac{2}{3}}$이다. 따라서\n$$M^{-3} = \\left(3^{-\\frac{2}{3}}\\right)^{-3} = 3^2 = 9$$\n이다. 정답은 ③이다.",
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
    "difficultyReason": "복잡한 거듭제곱근과 소수 지수를 동일 밑으로 정리해 대소를 비교하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "네 수를 밑 3의 유리수 지수로 통일해 지수의 대소를 비교하여 최댓값 M을 찾은 뒤 M^(-3)을 구한다.",
    "decisiveStep": "음의 유리수 지수 -2/3, -3/4, -4/3, -3/2 중 -2/3이 최대임을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-003 (RPM_ONLY): 거듭제곱근과 소수 지수를 유리수 지수로 통일해 대소를 비교하는 문항으로 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음."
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
        "지수법칙",
        "대소비교"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY: high2-math1-algebra.json(H2-M1-RPM-003)에서 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (NO_ACTIVE_MAPPING)"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-04-LOGFUNC-INV-RANGE",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGFUNC-INV-RANGE"
    ],
    "content": "두 함수 $y = \\log_2(3-x) + 4$, $y = \\log_{\\frac{1}{3}}(x-10) + 2$의 역함수를 각각 $f(x)$, $g(x)$라 하자. 모든 실수 $x$에 대하여 $f(x) < n < g(x)$를 만족시키는 정수 $n$의 개수는?",
    "choices": [
      "$8$",
      "$6$",
      "$7$",
      "$9$",
      "$10$"
    ],
    "answer": "①",
    "solution": "각 함수의 역함수를 구하면 다음과 같다.\n- $y = \\log_2(3-x) + 4$에서 $x$와 $y$를 바꾸면 $x - 4 = \\log_2(3 - y) \\implies 3 - y = 2^{x-4}$이므로\n$$f(x) = 3 - 2^{x-4}$$\n이다. 모든 실수 $x$에 대해 $2^{x-4} > 0$이므로 $f(x)$의 치역은 $\\{y \\mid y < 3\\}$이다.\n- $y = \\log_{\\frac{1}{3}}(x-10) + 2$에서 $x$와 $y$를 바꾸면 $x - 2 = \\log_{\\frac{1}{3}}(y - 10) \\implies y - 10 = \\left(\\frac{1}{3}\\right)^{x-2} = 3^{2-x}$이므로\n$$g(x) = 10 + 3^{2-x}$$\n이다. 모든 실수 $x$에 대해 $3^{2-x} > 0$이므로 $g(x)$의 치역은 $\\{y \\mid y > 10\\}$이다.\n\n\n모든 실수 $x$에 대하여 $f(x) < n < g(x)$가 성립하려면 $n$은 $f(x)$의 상한 $3$ 이상이고 $g(x)$의 하한 $10$ 이하이어야 한다.\n$$3 \\le n \\le 10$$\n따라서 가능한 정수 $n$은 $3, 4, 5, 6, 7, 8, 9, 10$으로 모두 $8$개이다. 정답은 ①이다.",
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
    "difficultyReason": "로그함수의 역함수 계산과 지수함수 치역의 등호 경계 판정을 결합한 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "두 로그함수의 역함수 f(x)=3-2^(x-4), g(x)=10+3^(2-x)를 구해 치역 경계 3<=n<=10의 정수 개수를 센다.",
    "decisiveStep": "치역이 y<3과 y>10이므로 경계값 3과 10이 모두 정수 n에 포함됨을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "high2-math1-algebra.json H2-M1-RPM-021 (DIRECT_BINDING_GAP): 로그함수의 역함수 및 치역 경계 성질 판정 문항으로 PT_FUNCTION_GRAPH_PROPERTIES에 매핑됨 (exact binding MISSING)."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
        "치역"
      ],
      "condition": [
        "실수",
        "정수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP: high2-math1-algebra.json(H2-M1-RPM-021)에서 PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding이 MISSING임 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "conceptClusterKey": "H15-M1-05-TRIG-REDUCTION-ID",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-REDUCTION-ID"
    ],
    "content": "모든 실수 $\\theta$에 대하여 등식\n$$\\sin^2\\left(\\frac{3}{2}\\pi - \\theta\\right) + 3\\cos^2\\left(\\frac{\\pi}{2} + \\theta\\right) - \\sin(\\pi - \\theta)\\cos\\left(\\frac{3}{2}\\pi + \\theta\\right) = a\\cos^2\\theta + b\\sin^2\\theta$$\n가 성립할 때, 두 상수 $a, b$에 대하여 $a^2 + b^2$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$5$",
      "$8$",
      "$10$"
    ],
    "answer": "③",
    "solution": "각 변환 공식을 좌변의 각 항에 적용하면 다음과 같다.\n$$\\begin{aligned}\n\\sin\\left(\\frac{3}{2}\\pi - \\theta\\right) &= -\\cos\\theta \\\\\n\\cos\\left(\\frac{\\pi}{2} + \\theta\\right) &= -\\sin\\theta \\\\\n\\sin(\\pi - \\theta) &= \\sin\\theta, \\quad \\cos\\left(\\frac{3}{2}\\pi + \\theta\\right) = \\sin\\theta\n\\end{aligned}$$\n따라서 좌변은\n$$(-\\cos\\theta)^2 + 3(-\\sin\\theta)^2 - \\sin\\theta \\cdot \\sin\\theta = \\cos^2\\theta + 3\\sin^2\\theta - \\sin^2\\theta = \\cos^2\\theta + 2\\sin^2\\theta$$\n이다. 항등식 $\\cos^2\\theta + 2\\sin^2\\theta = a\\cos^2\\theta + b\\sin^2\\theta$에 $\\theta = 0$을 대입하면 $a = 1$, $\\theta = \\frac{\\pi}{2}$를 대입하면 $b = 2$이다.\n\n\n그러므로 $a^2 + b^2 = 1^2 + 2^2 = 5$이다. 정답은 ③이다.",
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
    "difficultyReason": "여러 각 변환 공식을 정확히 적용해 항등식의 계수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "각 변환 공식으로 좌변을 cos^2 theta + 2sin^2 theta로 정리한 뒤 항등식 계수를 비교한다.",
    "decisiveStep": "각 변환 결과를 정리해 theta=0, pi/2 대입으로 a=1, b=2를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "high2-math1-algebra.json H2-M1-RPM-034 (FAMILY_ACTIVE): 각 변환과 삼각함수 항등식 계수 비교 문항으로 TPL_TRIG_RATIONAL_IDENTITY_RECOVERY 선택."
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
        "삼각함수의성질",
        "계수비교"
      ],
      "condition": [
        "실수"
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
    "conceptClusterKey": "H15-M1-06-COS-PARAMS-MIN",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-COS-PARAMS-MIN"
    ],
    "content": "두 양수 $a, b$와 $c > 0$인 상수 $c$에 대하여 함수 $y = a\\cos(bx - c)$의 최댓값이 $4$, 최솟값이 $-4$, 주기가 $\\frac{2}{3}\\pi$이고, $x = \\frac{\\pi}{4}$에서 최댓값을 가질 때, $\\frac{abc}{\\pi}$의 최솟값은?",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "②",
    "solution": "$a > 0$이므로 최댓값이 $4$, 최솟값이 $-4$에서 $a = 4$이다.\n$b > 0$이고 주기가 $\\frac{2}{3}\\pi$이므로\n$$\\frac{2\\pi}{b} = \\frac{2}{3}\\pi \\implies b = 3$$\n이다. 함수 $y = 4\\cos(3x - c)$가 $x = \\frac{\\pi}{4}$에서 최댓값 $4$를 가지므로 $\\cos\\left(\\frac{3\\pi}{4} - c\\right) = 1$이어야 한다.\n$$\\frac{3\\pi}{4} - c = 2n\\pi \\quad (n\\text{은 정수}) \\implies c = \\frac{3}{4}\\pi - 2n\\pi$$\n$c > 0$인 $c$ 중 최솟값은 $n = 0$일 때 $c = \\frac{3}{4}\\pi$이다.\n\n\n따라서 $\\frac{abc}{\\pi}$의 최솟값은\n$$\\frac{4 \\times 3 \\times \\frac{3}{4}\\pi}{\\pi} = 9$$\n이다. 정답은 ②이다.",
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
    "difficultyReason": "코사인함수의 진폭, 주기, 위상 이동 조건에서 양수 c의 최솟값을 구하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "최댓값으로 a=4, 주기로 b=3을 구한 뒤 x=pi/4 최댓값 조건에서 최소 양수 c=3pi/4을 찾는다.",
    "decisiveStep": "cos(3pi/4 - c) = 1을 만족하는 양수 c의 최솟값이 3pi/4임을 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "high2-math1-algebra.json H2-M1-RPM-039 (DIRECT_BINDING_GAP): 코사인함수의 진폭·주기·평행이동 조건 해석 문항으로 PT_FUNCTION_GRAPH_TRANSFORM에 매핑됨 (exact binding MISSING)."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
        "삼각함수",
        "주기",
        "평행이동"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP: high2-math1-algebra.json(H2-M1-RPM-039)에서 PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding이 MISSING임 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "content": "$1$이 아닌 서로 다른 두 양수 $a, b$가 $\\log_a b = \\log_b a$를 만족시킬 때, $(4a+3)(b+3)$의 최솟값은?",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "⑤",
    "solution": "$\\log_b a = \\frac{1}{\\log_a b}$이므로 주어진 식 $\\log_a b = \\log_b a$에서\n$$(\\log_a b)^2 = 1 \\implies \\log_a b = 1 \\text{ 또는 } \\log_a b = -1$$\n이다. $a \\ne b$이므로 $\\log_a b = -1$이고, 따라서 $b = a^{-1}$, 즉 $ab = 1$이다.\n\n\n이를 구하는 식에 대입하여 전개하면\n$$(4a + 3)(b + 3) = 4ab + 3(4a + b) + 9 = 4(1) + 3(4a + b) + 9 = 13 + 3(4a + b)$$\n이다. $a > 0$, $b > 0$이므로 산술평균과 기하평균의 관계에 의해\n$$4a + b \\ge 2\\sqrt{4ab} = 2\\sqrt{4 \\times 1} = 4$$\n이고, 등호는 $4a = b$이면서 $ab = 1$일 때, 즉 $a = \\frac{1}{2}$, $b = 2$ ($a \\ne b$, $a, b \\ne 1$)일 때 성립한다.\n\n\n따라서 $(4a+3)(b+3)$의 최솟값은 $13 + 3 \\times 4 = 25$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "로그 역수 방정식에서 곱의 일정 조건 ab=1을 이끌어내 산술기하평균을 적용하는 문항이다.",
    "level": "상",
    "primaryMethod": "log_a b = log_b a와 a!=b 조건으로 ab=1을 도출한 뒤 산술기하평균으로 (4a+3)(b+3)의 최솟값을 구한다.",
    "decisiveStep": "ab=1을 구한 뒤 4a+b >= 2sqrt(4ab)=4의 등호가 a=1/2, b=2에서 성립함을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "high2-math1-algebra.json H2-M1-RPM-010 (FAMILY_ACTIVE): 로그 밑변환 역수 관계에서 ab=1을 도출해 산술기하평균을 적용하는 문항으로 TPL_LOG_BASE_CHANGE_PARAMETER 선택."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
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
    "hold": ""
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": null,
    "conceptClusterKey": "H15-M1-04-LOGFUNC-RANGE",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGFUNC-RANGE"
    ],
    "content": "함수 $y = \\log_2(x - 2) + \\log_2(10 - x)$에 대한 설명으로 옳은 것은?",
    "choices": [
      "그래프는 점 $(6, 2)$를 지난다.",
      "치역은 $\\{y \\mid y \\le 4\\}$이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다.",
      "정의역은 $\\{x \\mid 2 \\le x \\le 10\\}$이다.",
      "함수의 최솟값은 $0$이다."
    ],
    "answer": "②",
    "solution": "먼저 진수 조건을 구하면 $x - 2 > 0$이고 $10 - x > 0$이므로 정의역은 $\\{x \\mid 2 < x < 10\\}$이다.\n로그의 합을 하나로 합치면\n$$y = \\log_2\\{(x-2)(10-x)\\} = \\log_2(-x^2 + 12x - 20) = \\log_2\\{16 - (x-6)^2\\}$$\n이다. $2 < x < 10$에서 진수 $16 - (x-6)^2$은 $0$보다 크고 $x = 6$일 때 최댓값 $16$을 갖는다.\n밑이 $2 > 1$이므로 $y$는 $x = 6$일 때 최댓값 $\\log_2 16 = 4$를 갖고 최솟값은 없으며, 치역은 $\\{y \\mid y \\le 4\\}$이다.\n또한 $x = 6$일 때 $(6, 4)$를 지나고, $x < 6$에서 증가하고 $x > 6$에서 감소한다.\n\n\n따라서 옳은 것은 ②이다.",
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
    "difficultyBoundaryFlag": "B23",
    "difficultyReason": "로그 합의 진수 이차식을 완전제곱식으로 정리해 정의역·치역·단조성을 판별하는 문항이다.",
    "level": "상",
    "primaryMethod": "진수 조건 2<x<10과 완전제곱식 16-(x-6)^2으로 진수 치역 (0, 16]을 구해 함수의 치역을 확정한다.",
    "decisiveStep": "진수 최댓값 16으로부터 치역 {y | y <= 4}를 도출하고 오답 선지를 배제하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "high2-math1-algebra.json H2-M1-RPM-021 (DIRECT_BINDING_GAP): 로그함수 그래프의 정의역·치역·단조성 판별 문항으로 PT_FUNCTION_GRAPH_PROPERTIES에 매핑됨 (exact binding MISSING)."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "진수조건",
        "완전제곱식",
        "치역"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP: high2-math1-algebra.json(H2-M1-RPM-021)에서 PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding이 MISSING임 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "conceptClusterKey": "H15-M1-06-TRIGEQ-PARAM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIGEQ-PARAM"
    ],
    "content": "방정식 $\\sin^2 x - \\cos x + 2 - k = 0$이 실근을 갖도록 하는 실수 $k$의 값의 범위가 $a \\le k \\le b$일 때, $b - a$의 값은?",
    "choices": [
      "$\\frac{9}{4}$",
      "$\\frac{7}{4}$",
      "$\\frac{5}{4}$",
      "$\\frac{3}{4}$",
      "$\\frac{1}{4}$"
    ],
    "answer": "①",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$를 대입하고 $t = \\cos x$로 치환하면 $-1 \\le t \\le 1$이고 방정식은\n$$k = (1 - t^2) - t + 2 = -t^2 - t + 3 = -\\left(t + \\frac{1}{2}\\right)^2 + \\frac{13}{4}$$\n이다. 구간 $-1 \\le t \\le 1$에서 우변을 $f(t)$라 하면:\n- 최댓값: $t = -\\frac{1}{2}$일 때 $f\\left(-\\frac{1}{2}\\right) = \\frac{13}{4}$\n- 최솟값: $t = 1$일 때 $f(1) = -1 - 1 + 3 = 1$\n\n\n따라서 $k$가 실근을 갖도록 하는 범위는 $1 \\le k \\le \\frac{13}{4}$이므로 $a = 1$, $b = \\frac{13}{4}$이고\n$$b - a = \\frac{13}{4} - 1 = \\frac{9}{4}$$\n이다. 정답은 ①이다.",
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
    "difficultyReason": "삼각방정식의 실근 존재 조건을 제한 범위 이차함수의 치역으로 환원하는 문항이다.",
    "level": "상",
    "primaryMethod": "sin^2 x=1-cos^2 x로 통일해 k=f(cos x)의 [-1, 1] 치역 [1, 13/4]를 구한다.",
    "decisiveStep": "t=cos x in [-1, 1]에서 이차함수의 최댓값 13/4과 최솟값 1의 차를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-035 (RPM_ONLY): 치환된 이차 삼각방정식의 실근 존재 조건 문항으로 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각방정식"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "치환",
        "완전제곱식",
        "삼각함수의상호관계"
      ],
      "condition": [
        "실수",
        "실근"
      ]
    },
    "hold": "RPM_ONLY: high2-math1-algebra.json(H2-M1-RPM-035)에서 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (NO_ACTIVE_MAPPING)"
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
    "conceptClusterKey": "H15-M1-01-EXP-ROOTS",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-ROOTS"
    ],
    "content": "이차방정식 $x^2 - 4x - 6 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $3^{\\frac{1}{\\alpha^2 - 6}} \\times 3^{\\frac{1}{\\beta^2 - 6}}$의 값은?",
    "choices": [
      "$\\frac{1}{\\sqrt[6]{9}}$",
      "$\\frac{1}{\\sqrt[3]{3}}$",
      "$\\frac{1}{\\sqrt{3}}$",
      "$\\frac{1}{\\sqrt[6]{3}}$",
      "$\\sqrt[6]{3}$"
    ],
    "answer": "④",
    "solution": "$\\alpha, \\beta$가 $x^2 - 4x - 6 = 0$의 두 근이므로 $\\alpha^2 - 6 = 4\\alpha$, $\\beta^2 - 6 = 4\\beta$이고, 근과 계수의 관계에 의해 $\\alpha + \\beta = 4$, $\\alpha\\beta = -6$이다.\n따라서 지수는\n$$\\frac{1}{\\alpha^2 - 6} + \\frac{1}{\\beta^2 - 6} = \\frac{1}{4\\alpha} + \\frac{1}{4\\beta} = \\frac{\\alpha + \\beta}{4\\alpha\\beta} = \\frac{4}{4(-6)} = -\\frac{1}{6}$$\n이므로 구하는 값은\n$$3^{-\\frac{1}{6}} = \\frac{1}{\\sqrt[6]{3}}$$\n이다. 정답은 ④이다.",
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
    "difficultyReason": "이차방정식 근의 대입 성질과 근과 계수의 관계를 지수법칙과 결합한 문항이다.",
    "level": "하",
    "primaryMethod": "근의 대입으로 alpha^2-6=4alpha로 차수를 낮춘 뒤 근과 계수의 관계로 지수의 합을 구한다.",
    "decisiveStep": "이차항 alpha^2-6을 일차항 4alpha로 치환해 통분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "high2-math1-algebra.json H2-M1-RPM-005 (FAMILY_ACTIVE): 근과 계수의 관계와 지수법칙을 결합한 지수식 계산 문항으로 TPL_EXPONENT_LAW_EVALUATION 선택."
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
    "hold": ""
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
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-06-TRIGINEQ-SHIFT",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIGINEQ-SHIFT"
    ],
    "content": "$-\\pi \\le x \\le \\pi$에서 부등식 $2\\sin^2\\left(x - \\frac{\\pi}{6}\\right) - 3\\cos\\left(x + \\frac{\\pi}{3}\\right) + 1 \\le 0$의 해가 $a\\pi \\le x \\le b\\pi$일 때, $b - a$의 값은?",
    "choices": [
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{5}{6}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$\\theta = x - \\frac{\\pi}{6}$이라 치환하면 $x + \\frac{\\pi}{3} = \\theta + \\frac{\\pi}{2}$이므로 $\\cos\\left(\\theta + \\frac{\\pi}{2}\\right) = -\\sin\\theta$이다.\n또한 $-\\pi \\le x \\le \\pi$에서 $-\\frac{7}{6}\\pi \\le \\theta \\le \\frac{5}{6}\\pi$이다. 주어진 부등식에 대입하면\n$$\\begin{aligned}\n2\\sin^2\\theta + 3\\sin\\theta + 1 &\\le 0 \\\\\n(2\\sin\\theta + 1)(\\sin\\theta + 1) &\\le 0 \\\\\n-1 \\le \\sin\\theta &\\le -\\frac{1}{2}\n\\end{aligned}$$\n이다. $-\\frac{7}{6}\\pi \\le \\theta \\le \\frac{5}{6}\\pi$에서 $\\sin\\theta \\le -\\frac{1}{2}$을 만족하는 $\\theta$의 범위는\n$$-\\frac{5}{6}\\pi \\le \\theta \\le -\\frac{\\pi}{6}$$\n이다. $\\theta = x - \\frac{\\pi}{6}$을 대입하여 $x$의 범위를 구하면\n$$-\\frac{2}{3}\\pi \\le x \\le 0$$\n이므로 $a = -\\frac{2}{3}$, $b = 0$이고 $b - a = 0 - \\left(-\\frac{2}{3}\\right) = \\frac{2}{3}$이다. 정답은 ③이다.",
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
    "difficultyReason": "각 치환과 여각 변환 후 치환된 구간에서 삼각부등식을 푸는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "theta=x-pi/6으로 치환해 cos(theta+pi/2)=-sin theta를 적용한 뒤 이차 삼각부등식을 푼다.",
    "decisiveStep": "구간 [-7pi/6, 5pi/6]에서 sin theta <= -1/2의 해를 단일 구간 [-5pi/6, -pi/6]으로 정확히 찾는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-036 (RPM_ONLY): 각 치환 후 제한된 구간에서 이차 삼각부등식의 해를 구하는 문항으로 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각부등식"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "치환",
        "삼각함수의성질",
        "삼각부등식"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "RPM_ONLY: high2-math1-algebra.json(H2-M1-RPM-036)에서 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (NO_ACTIVE_MAPPING)"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGEQ-INTERSECT",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIGEQ-INTERSECT"
    ],
    "content": "[서술형 1] 방정식 $|\\sin(\\pi x)| = \\frac{1}{5}x$의 서로 다른 실근의 개수를 구하시오.",
    "choices": [],
    "answer": "$10$",
    "solution": "좌변 $|\\sin(\\pi x)| \\ge 0$이고 $|\\sin(\\pi x)| \\le 1$이므로 실근이 존재하려면 $0 \\le \\frac{1}{5}x \\le 1$, 즉 $0 \\le x \\le 5$이어야 한다.\n$x = 5$일 때 좌변은 $|\\sin 5\\pi| = 0$, 우변은 $1$이므로 해가 아니어서 $0 \\le x < 5$ 범위에서 교점의 개수를 센다.\n\n\n곡선 $y = |\\sin(\\pi x)|$는 주기가 $1$이고 각 구간 $[k, k+1]$ ($k=0, 1, 2, 3, 4$)에서 위로 볼록한 사인 반주기의 모양을 갖는다.\n- 구간 $[0, 1]$에서: $x = 0$에서 만나고, $x = \\frac{1}{2}$에서 $1 > \\frac{1}{10}$, $x = 1$에서 $0 < \\frac{1}{5}$이며 위로 볼록하므로 $(0, 1)$ 안에 교점이 $1$개 더 있다. (총 $2$개)\n- 구간 $[k, k+1]$ ($k = 1, 2, 3, 4$)에서: 양 끝점 $x=k, k+1$에서는 $0 < \\frac{k}{5} < \\frac{k+1}{5}$이고, 중점 $x = k + \\frac{1}{2}$에서는 $|\\sin((k+\\frac{1}{2})\\pi)| = 1 > \\frac{k + \\frac{1}{2}}{5}$ (최대 $\\frac{4.5}{5} = \\frac{9}{10} < 1$)이다. 곡선이 위로 볼록하므로 각 구간에서 직선 $y = \\frac{1}{5}x$와 정확히 $2$개의 점에서 만난다.\n\n\n따라서 전체 서로 다른 실근의 개수는 $2 + 2 \\times 4 = 10$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 사인곡선과 직선의 교점 개수를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=|sin(πx)| (0<=x<=5, 최댓값 1)",
        "직선 y=x/5 (원점과 (5,1) 통과)",
        "구간별 교점 9개 표시"
      ],
      "reason": "구간 [0, 5]에서 y=|sin(πx)|의 5개 봉우리와 직선 y=x/5의 교점 개수를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 주기 삼각함수와 일차직선의 교점 개수를 치역 제한과 볼록성으로 세는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "|sin(pi*x)|<=1 조건으로 범위를 [0, 5)로 제한한 뒤 단위 구간별 볼록성과 높이 비교로 교점 개수를 센다.",
    "decisiveStep": "구간 [0, 1]과 [k, k+1](k=1,2,3,4)에서 중점 높이가 직선보다 높음을 확인해 교점 수를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json H2-M1-RPM-041 (DIRECT_BINDING_GAP): 절댓값 삼각함수와 일차직선 그래프의 교점 개수 문항으로 PT_FUNCTION_GRAPH_INTERSECTION에 매핑됨 (exact binding MISSING)."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "삼각방정식",
        "절댓값",
        "직선"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "그래프",
        "교점",
        "주기",
        "경우분류"
      ],
      "condition": [
        "실근"
      ]
    },
    "hold": "DIRECT_BINDING_GAP: high2-math1-algebra.json(H2-M1-RPM-041)에서 PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding이 MISSING임 (RPM_PRIMARY_MIGRATION_GAP)"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6.5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-02-EXP-LOG-MIX",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-02-EXP-LOG-MIX"
    ],
    "content": "[서술형 2] 네 양수 $x, y, z, a$에 대하여\n(가) $3^x = 5^y = a^z$\n(나) $\\log 2 + \\log xy - \\log(2x - y) = \\log z$\n가 성립할 때, $a^2$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{25}{3}$",
    "solution": "조건 (나)에서 진수 조건에 의해 $2x - y > 0$이고 로그의 성질로 정리하면\n$$\\log \\frac{2xy}{2x - y} = \\log z \\implies z = \\frac{2xy}{2x - y}$$\n이다. 양변의 역수를 취하면\n$$\\frac{1}{z} = \\frac{2x - y}{2xy} = \\frac{1}{y} - \\frac{1}{2x}$$\n이다. 한편 조건 (가)에서 $3^x = 5^y = a^z = K$라 두면 $x > 0$이므로 $K = 3^x > 1$이다.\n$$3 = K^{\\frac{1}{x}}, \\quad 5 = K^{\\frac{1}{y}}, \\quad a = K^{\\frac{1}{z}}$$\n이므로 역수 지수 관계식을 지수에 적용하면\n$$a = K^{\\frac{1}{z}} = K^{\\frac{1}{y} - \\frac{1}{2x}} = \\frac{K^{\\frac{1}{y}}}{\\left(K^{\\frac{1}{x}}\\right)^{\\frac{1}{2}}} = \\frac{5}{\\sqrt{3}}$$\n이다. 따라서 $a^2 = \\left(\\frac{5}{\\sqrt{3}}\\right)^2 = \\frac{25}{3}$이다.",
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
    "difficultyReason": "로그 방정식의 역수 분리와 지수 등식의 역수 지수 변환을 결합한 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "조건 (나)에서 1/z = 1/y - 1/(2x)를 끌어낸 뒤 조건 (가)를 K로 두어 a=5/sqrt(3)을 구한다.",
    "decisiveStep": "z=2xy/(2x-y)의 역수를 취해 지수의 차 1/y - 1/(2x)로 변환하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
      "why": "high2-math1-algebra.json H2-M1-RPM-006 (FAMILY_ACTIVE): 로그 관계식의 역수 분리와 지수 등식 3^x=5^y=a^z=K의 역수 지수 변환 문항으로 TPL_EXPONENT_LAW_RECIPROCAL_POWER 선택."
    },
    "crossConceptKeys": [],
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
        "로그",
        "지수법칙",
        "역수"
      ],
      "condition": [
        "양수"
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
    "points": 7.5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXPINEQ-INT-SUM",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPINEQ-INT-SUM"
    ],
    "content": "[서술형 3] 두 자연수 $a, b$에 대하여 부등식 $b < 2^n \\times a \\le 16b$를 만족시키는 모든 정수 $n$의 합이 $22$일 때, $a + b$가 최소가 되도록 하는 $a, b$의 값을 구하시오.",
    "choices": [],
    "answer": "$a = 1$, $b = 8$",
    "solution": "주어진 부등식의 양변을 양수 $a$로 나누고 밑이 $2$인 로그를 취하면\n$$\\frac{b}{a} < 2^n \\le \\frac{16b}{a} \\implies \\log_2\\frac{b}{a} < n \\le \\log_2\\frac{b}{a} + 4$$\n이다. 구간의 길이가 $4$이므로 이 부등식을 만족하는 정수 $n$은 항상 연속된 $4$개의 정수이다.\n연속된 네 정수의 합이 $22$이므로 가장 작은 정수를 $m$이라 하면\n$$m + (m+1) + (m+2) + (m+3) = 4m + 6 = 22 \\implies 4m = 16 \\implies m = 4$$\n이다. 따라서 조건을 만족하는 정수 $n$은 $4, 5, 6, 7$이고, 이를 위해\n$$3 \\le \\log_2\\frac{b}{a} < 4 \\implies 8 \\le \\frac{b}{a} < 16$$\n이어야 한다. 그러므로 $b \\ge 8a$이고, $a, b$가 자연수이므로\n$$a + b \\ge a + 8a = 9a \\ge 9$$\n이다. 등호는 $a = 1$, $b = 8$일 때 성립한다. (실제로 $a=1, b=8$이면 $8 < 2^n \\le 128$에서 $n=4, 5, 6, 7$이다.)\n\n\n따라서 $a + b$가 최소가 되도록 하는 값은 $a = 1$, $b = 8$이다.",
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
    "difficultyReason": "지수부등식의 정수해 합 조건으로 비율 b/a의 범위를 역산해 자연수 합의 최솟값을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "부등식을 log_2(b/a) < n <= log_2(b/a)+4로 바꾸어 연속된 네 정수 합 22에서 b/a>=8을 구하고 a+b 최솟값을 찾는다.",
    "decisiveStep": "구간 길이 4의 반개구간에 들어있는 연속 네 정수 4, 5, 6, 7로부터 3 <= log_2(b/a) < 4를 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY",
      "why": "high2-math1-algebra.json H2-M1-RPM-017 (FAMILY_ACTIVE): 지수부등식에 밑 2인 로그를 취해 연속된 정수해 조건을 푸는 문항으로 TPL_VARIABLE_EXPONENT_LOG_INEQUALITY 선택."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수부등식"
      ],
      "goal": [
        "매개변수",
        "최솟값"
      ],
      "method": [
        "로그",
        "부등식"
      ],
      "condition": [
        "자연수",
        "정수"
      ]
    },
    "hold": ""
  }
];
