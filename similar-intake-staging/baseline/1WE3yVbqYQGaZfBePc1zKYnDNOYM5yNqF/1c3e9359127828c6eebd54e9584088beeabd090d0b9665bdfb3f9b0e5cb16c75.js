/* 25_순천고_1학기_중간_고2_대수_유사 */
window.examTitle = "25_순천고_1학기_중간_고2_대수_유사";
window.examDisplayTitle = "25_순천고_1학기_중간_고2_대수_유사";
window.examMeta = {
  "stem": "25_순천고_1학기_중간_고2_대수_유사",
  "sourceArchiveFile": "original/high/h2/1mid/25_순천고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "대수",
  "curriculum": "2022",
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-11-19",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-RATIONAL_NEGATIVE_EXPONENT",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-RATIONAL_NEGATIVE_EXPONENT"
    ],
    "content": "다음 중 옳은 것은? (3.2점)",
    "choices": [
      "$9^{\\frac{1}{2}} = \\sqrt{3}$",
      "$5^{\\frac{2}{3}} = \\sqrt[3]{25}$",
      "$4^{-\\frac{3}{2}} = 8$",
      "$3^{-1} = -\\dfrac{1}{3}$",
      "$(-2)^{-4} = -\\dfrac{1}{16}$"
    ],
    "answer": "②",
    "solution": "① $9^{\\frac{1}{2}} = (3^2)^{\\frac{1}{2}} = 3 \\neq \\sqrt{3}$\n② $5^{\\frac{2}{3}} = \\sqrt[3]{5^2} = \\sqrt[3]{25}$ (참)\n③ $4^{-\\frac{3}{2}} = (2^2)^{-\\frac{3}{2}} = 2^{-3} = \\dfrac{1}{8} \\neq 8$\n④ $3^{-1} = \\dfrac{1}{3} \\neq -\\dfrac{1}{3}$\n⑤ $(-2)^{-4} = \\dfrac{1}{(-2)^4} = \\dfrac{1}{16} \\neq -\\dfrac{1}{16}$\n따라서 옳은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수와 음의 정수 지수의 정의를 직접 적용해 옳은 식을 고르는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "유리수 지수와 음의 지수의 정의를 다섯 보기에 각각 적용하여 참인 등식을 찾는다.",
    "decisiveStep": "5^(2/3) = ∛(5²) = ∛25임을 확인하고 나머지 네 보기의 부호·역수 오류를 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
      "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
      "why": "[H2-M1-RPM-069 / DIRECT_ACTIVE] 유리수 지수·음의 정수 지수의 정의와 지수법칙을 적용해 참인 등식을 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수",
        "거듭제곱근"
      ],
      "goal": [
        "판정"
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
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-02-LOG_SUM_PRODUCT",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-02-LOG_SUM_PRODUCT"
    ],
    "content": "$\\log_6 12 + \\log_6 18$의 값은? (3.2점)",
    "choices": [
      "$1$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "로그의 성질에 의하여\n$\\log_6 12 + \\log_6 18 = \\log_6 (12 \\times 18) = \\log_6 216 = \\log_6 6^3 = 3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 같은 두 로그의 덧셈 성질을 바로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 같은 로그의 합을 진수의 곱으로 바꾼 뒤 밑 6의 거듭제곱으로 계산한다.",
    "decisiveStep": "log_6(12×18) = log_6(6³) = 3으로 정리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
      "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
      "why": "[H2-M1-RPM-075 / DIRECT_ACTIVE] 밑이 같은 로그의 합을 진수의 곱으로 바꾸는 로그의 성질 계산 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-02-COMMON_LOG_TABLE",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-02-COMMON_LOG_TABLE"
    ],
    "content": "아래 상용로그표에서 $\\log 23$의 값은? (3.3점)\n<div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>수</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead><tbody><tr><td>2.0</td><td>0.3010</td><td>0.3032</td><td>0.3054</td><td>0.3075</td></tr><tr><td>2.1</td><td>0.3222</td><td>0.3243</td><td>0.3263</td><td>0.3284</td></tr><tr><td>2.2</td><td>0.3424</td><td>0.3444</td><td>0.3464</td><td>0.3483</td></tr><tr><td>2.3</td><td>0.3617</td><td>0.3636</td><td>0.3655</td><td>0.3674</td></tr><tr><td>2.4</td><td>0.3802</td><td>0.3820</td><td>0.3838</td><td>0.3856</td></tr></tbody></table></div>",
    "choices": [
      "$1.3617$",
      "$0.3617$",
      "$1.3636$",
      "$2.3617$",
      "$3.6170$"
    ],
    "answer": "①",
    "solution": "상용로그표에서 $2.3$의 행과 $0$의 열이 만나는 값이 $0.3617$이므로\n$\\log 2.3 = 0.3617$\n$\\log 23 = \\log(2.3 \\times 10) = \\log 2.3 + \\log 10 = 0.3617 + 1 = 1.3617$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그표 읽기 및 10의 거듭제곱 분리 계산을 수행하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "상용로그표에서 log 2.3 = 0.3617을 읽고 log 23 = log 2.3 + 1을 계산한다.",
    "decisiveStep": "표에서 log 2.30 = 0.3617을 읽고 정수 부분 1을 더하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_COMMON_LOG",
      "templateKey": "TPL_H22A_01_COMMON_LOG_077",
      "why": "[H2-M1-RPM-077 / DIRECT_ACTIVE] 상용로그표에서 값을 읽고 log(2.3×10)으로 정수 부분을 더해 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "정수부분",
        "소수부분"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-GENERAL_ANGLE_QUADRANT",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-GENERAL_ANGLE_QUADRANT"
    ],
    "content": "다음 각을 나타내는 동경이 속하는 사분면이 나머지 넷과 다른 하나는? (3.3점)",
    "choices": [
      "$150^\\circ$",
      "$-\\dfrac{5}{4}\\pi$",
      "$690^\\circ$",
      "$\\dfrac{17}{6}\\pi$",
      "$-600^\\circ$"
    ],
    "answer": "③",
    "solution": "① $150^\\circ$는 $90^\\circ < 150^\\circ < 180^\\circ$이므로 제2사분면의 각이다.\n② $-\\dfrac{5}{4}\\pi = -2\\pi + \\dfrac{3}{4}\\pi$이므로 제2사분면의 각이다.\n③ $690^\\circ = 360^\\circ \\times 1 + 330^\\circ$이므로 제4사분면의 각이다.\n④ $\\dfrac{17}{6}\\pi = 2\\pi + \\dfrac{5}{6}\\pi$이므로 제2사분면의 각이다.\n⑤ $-600^\\circ = 360^\\circ \\times (-2) + 120^\\circ$이므로 제2사분면의 각이다.\n따라서 동경이 속하는 사분면이 다른 하나는 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반각 표현으로 0°~360°(0~2π) 범위의 동경 위치를 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 각을 360°×n+α 또는 2nπ+θ 꼴로 고쳐 각 동경이 속하는 사분면을 판별한다.",
    "decisiveStep": "690° = 360°×1 + 330°가 제4사분면임을 확인해 나머지 제2사분면 각들과 구분하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
      "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
      "why": "[H2-M1-RPM-095 / DIRECT_ACTIVE] 일반각 360°×n+α 또는 2nπ+θ 표현으로 동경이 속하는 사분면을 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "일반각",
        "호도법"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "일반각"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-03-EXP_GRAPH_ASYMPTOTE_POINT",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-03-EXP_GRAPH_ASYMPTOTE_POINT"
    ],
    "content": "함수 $y = 3^{x-a} + b$의 그래프의 점근선이 직선 $y = -3$이고, 이 그래프가 점 $(0, 6)$을 지날 때, $ab$의 값은? (단, $a, b$는 상수이다.) (3.5점)",
    "choices": [
      "$-6$",
      "$-3$",
      "$2$",
      "$3$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = 3^{x-a} + b$의 그래프의 점근선은 $y = b$이므로\n$b = -3$\n이 그래프가 점 $(0, 6)$을 지나므로 $x = 0, y = 6$을 대입하면\n$6 = 3^{0-a} - 3$\n$3^{-a} = 9 = 3^2$\n$-a = 2$, 즉 $a = -2$\n$ab = (-2) \\times (-3) = 6$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수함수의 평행이동에 따른 점근선과 함숫값 조건을 순서대로 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "지수함수 y=3^(x-a)+b의 점근선 y=b=-3을 먼저 확정하고 지나는 점 (0,6)을 대입해 a를 구한다.",
    "decisiveStep": "점근선으로부터 b=-3을 얻고 3^(-a)=9에서 a=-2를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "[H2-M1-RPM-080 / DIRECT_ACTIVE] 평행이동된 지수함수 y=3^(x-a)+b의 점근선과 지나는 점으로 미정계수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "점근선"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "대입",
        "평행이동"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-02-LOG_DEFINITION_INTEGER_SUM",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-02-LOG_DEFINITION_INTEGER_SUM"
    ],
    "content": "$\\log_{x+2}(-x^2 + 2x + 35)$의 값이 존재하기 위한 모든 정수 $x$의 값의 합은? (3.6점)",
    "choices": [
      "$20$",
      "$21$",
      "$22$",
      "$27$",
      "$28$"
    ],
    "answer": "②",
    "solution": "로그가 정의되기 위한 밑 조건과 진수 조건을 적용한다.\n(1) 밑 조건: $x + 2 > 0$이고 $x + 2 \\neq 1$이므로 $x > -2$, $x \\neq -1$\n(2) 진수 조건: $-x^2 + 2x + 35 > 0$\n$x^2 - 2x - 35 < 0$\n$(x - 7)(x + 5) < 0$\n$-5 < x < 7$\n(1), (2)를 모두 만족시키는 정수 $x$는 $0, 1, 2, 3, 4, 5, 6$이다.\n따라서 모든 정수 $x$의 값의 합은\n$0 + 1 + 2 + 3 + 4 + 5 + 6 = 21$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 조건의 ≠1 제외와 이차부등식 진수 조건의 교집합을 구하는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "밑 조건(x>-2, x≠-1)과 이차부등식 진수 조건(-5<x<7)의 교집합에서 정수를 모두 구해 더한다.",
    "decisiveStep": "밑 조건 x≠-1을 제외하여 정수 0~6의 합 21을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_LOG_DEFINITION",
      "templateKey": "TPL_H22A_01_LOG_DEFINITION_074",
      "why": "[H2-M1-RPM-074 / DIRECT_ACTIVE] 로그의 밑 조건과 이차부등식 진수 조건의 교집합에서 정수 x를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "정수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "이차부등식"
      ],
      "condition": [
        "정수",
        "정의역",
        "진수조건"
      ]
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOG_INEQUALITY_BASE_LT1",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOG_INEQUALITY_BASE_LT1"
    ],
    "content": "부등식 $\\log_{\\frac{1}{2}}(-x + 3) > 1$의 해는? (3.7점)",
    "choices": [
      "$x > \\dfrac{5}{2}$",
      "$x < 3$",
      "$\\dfrac{1}{2} < x < 3$",
      "$\\dfrac{5}{2} < x < 3$",
      "$\\dfrac{7}{2} < x < 4$"
    ],
    "answer": "④",
    "solution": "진수 조건에 의하여 $-x + 3 > 0$, 즉 $x < 3$\n부등식의 우변을 밑이 $\\dfrac{1}{2}$인 로그로 나타내면\n$\\log_{\\frac{1}{2}}(-x + 3) > \\log_{\\frac{1}{2}} \\dfrac{1}{2}$\n밑 $\\dfrac{1}{2}$이 $0 < \\dfrac{1}{2} < 1$이므로 부등호의 방향이 바뀐다.\n$-x + 3 < \\dfrac{1}{2}$\n$x > \\dfrac{5}{2}$\n진수 조건 $x < 3$과의 공통 범위는 $\\dfrac{5}{2} < x < 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0<밑<1인 로그부등식에서 부등호 반전과 진수 조건 교집합을 함께 확인하는 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 x<3을 먼저 구하고 밑이 1/2<1이므로 부등호 방향을 반대로 바꿔 푼다.",
    "decisiveStep": "밑이 1/2이므로 -x+3 < 1/2로 부등호를 반전시키고 진수 조건 x<3과 교집합하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_03_LOG_INEQUALITY",
      "templateKey": "TPL_H22A_03_LOG_INEQUALITY_091",
      "why": "[H2-M1-RPM-091 / DIRECT_ACTIVE] 진수 조건과 0<밑<1인 로그부등식의 부등호 반전을 함께 적용하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "부등식"
      ],
      "condition": [
        "진수조건"
      ]
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIG_DEF_RAY_POINT",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIG_DEF_RAY_POINT"
    ],
    "content": "정의역이 $\\{x \\mid x \\le 0\\}$인 함수 $y = -\\sqrt{3}x$의 그래프 위의 원점이 아닌 한 점 $P$에 대하여 동경 $OP$가 나타내는 각의 크기를 $\\theta$라 할 때, $\\cos\\theta$의 값은? (단, $O$는 원점이고 시초선은 $x$축의 양의 부분이다.) (3.7점)",
    "choices": [
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{\\sqrt{3}}{2}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$\\dfrac{\\sqrt{3}}{2}$"
    ],
    "answer": "①",
    "solution": "$x \\le 0$이고 원점이 아닌 점 $P$에 대하여 $x < 0$이면 $y = -\\sqrt{3}x > 0$이므로 점 $P$는 제2사분면 위의 점이다.\n직선 $y = -\\sqrt{3}x$ 위의 점 $P(-1, \\sqrt{3})$을 잡으면\n$r = \\overline{OP} = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = 2$\n삼각함수의 정의에 의하여\n$\\cos\\theta = \\dfrac{x}{r} = \\dfrac{-1}{2} = -\\dfrac{1}{2}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반직선 위의 점 좌표를 정의역 부호로 결정해 삼각함수의 정의를 적용하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "정의역 x≤0 조건으로 제2사분면 위의 점 P(-1, √3)을 잡아 삼각함수 정의 x/r로 cos θ를 구한다.",
    "decisiveStep": "x<0 조건으로부터 동경이 제2사분면에 있음을 확정하고 P(-1, √3)을 선택하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_04_TRIG_DEFINITION",
      "templateKey": "TPL_H22A_04_TRIG_DEFINITION_098",
      "why": "[H2-M1-RPM-098 / DIRECT_ACTIVE] 정의역 조건으로 동경의 사분면을 정한 뒤 삼각함수의 정의로 cos θ를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각비"
      ],
      "condition": [
        "부호",
        "정의역"
      ]
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOG_FUNCTION_SHIFT_INVERSE",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOG_FUNCTION_SHIFT_INVERSE"
    ],
    "content": "함수 $y = \\log_2(x - 2)$의 그래프의 특징에 대한 설명으로 옳은 것은? (3.8점)",
    "choices": [
      "점 $(2, 0)$을 지난다.",
      "점근선은 $y = 2$이다.",
      "함수 $y = 2^x + 2$의 그래프를 직선 $y = x$에 대하여 대칭이동한 그래프이다.",
      "정의역은 실수 전체의 집합이다.",
      "$x$의 값이 증가할수록 $y$의 값은 감소한다."
    ],
    "answer": "③",
    "solution": "① $x = 3$일 때 $y = \\log_2 1 = 0$이므로 점 $(3, 0)$을 지난다. (거짓)\n② 진수 $x - 2 = 0$에서 점근선은 $x = 2$이다. (거짓)\n③ $y = 2^x + 2$에서 $2^x = y - 2$, 즉 $x = \\log_2(y - 2)$이므로 $x$와 $y$를 바꾸면 $y = \\log_2(x - 2)$가 된다. 따라서 직선 $y = x$에 대하여 대칭이다. (참)\n④ 진수 조건 $x - 2 > 0$에 의해 정의역은 $\\{x \\mid x > 2\\}$이다. (거짓)\n⑤ 밑 $2 > 1$이므로 $x$의 값이 증가할수록 $y$의 값은 증가한다. (거짓)\n따라서 옳은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 로그함수의 그래프 성질과 역함수 관계를 종합 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동된 로그함수 y=log_2(x-2)의 정점, 점근선, 역함수, 정의역, 증감을 선지별로 판별한다.",
    "decisiveStep": "y=2^x+2의 역함수를 구해 y=log_2(x-2)와 일치함을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "[H2-M1-RPM-087 / DIRECT_ACTIVE] 평행이동된 로그함수의 정의역, 점근선, 정점, 역함수, 증감 성질을 종합 판별하는 문항"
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
        "역함수",
        "평행이동"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-RADICAL_EXPONENT_CONVERSION",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-RADICAL_EXPONENT_CONVERSION"
    ],
    "content": "$\\sqrt[3]{4 \\times \\sqrt{2}} \\times \\sqrt[3]{4} \\div \\sqrt{\\sqrt{32}}$를 간단히 한 값을 $a$라 할 때, $a$가 $b$의 $12$제곱근 중 하나이면 $b$의 값은? (4.0점)",
    "choices": [
      "$\\sqrt{2}$",
      "$2$",
      "$2\\sqrt{2}$",
      "$4$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 밑이 $2$인 거듭제곱으로 나타내면\n$\\sqrt[3]{4 \\times \\sqrt{2}} = \\left(2^2 \\times 2^{\\frac{1}{2}}\\right)^{\\frac{1}{3}} = \\left(2^{\\frac{5}{2}}\\right)^{\\frac{1}{3}} = 2^{\\frac{5}{6}}$\n$\\sqrt[3]{4} = \\left(2^2\\right)^{\\frac{1}{3}} = 2^{\\frac{2}{3}}$\n$\\sqrt{\\sqrt{32}} = \\left(2^5\\right)^{\\frac{1}{4}} = 2^{\\frac{5}{4}}$\n$a = 2^{\\frac{5}{6}} \\times 2^{\\frac{2}{3}} \\div 2^{\\frac{5}{4}} = 2^{\\frac{5}{6} + \\frac{4}{6} - \\frac{5}{4}} = 2^{\\frac{3}{2} - \\frac{5}{4}} = 2^{\\frac{1}{4}}$\n$a$가 $b$의 $12$제곱근 중 하나이므로\n$b = a^{12} = \\left(2^{\\frac{1}{4}}\\right)^{12} = 2^3 = 8$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 근호와 서로 다른 지수근을 유리수 지수로 통일해 연산하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "모든 거듭제곱근을 밑이 2인 유리수 지수로 통일해 a = 2^(1/4)를 구한 뒤 12제곱하여 b를 구한다.",
    "decisiveStep": "각 항을 2^(5/6), 2^(2/3), 2^(5/4)로 변환해 지수 법칙으로 a=2^(1/4)를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
      "templateKey": "TPL_H22A_01_EXPONENT_LAWS_071",
      "why": "[H2-M1-RPM-071 / DIRECT_ACTIVE] 서로 다른 거듭제곱근을 밑이 2인 유리수 지수로 변환해 지수법칙으로 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-NTH_ROOT_CONCEPT_TRAP",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-NTH_ROOT_CONCEPT_TRAP"
    ],
    "content": "다음 중 옳지 않은 것은? (4.2점)",
    "choices": [
      "$\\sqrt{64}$의 세제곱근은 $4$이다.",
      "$a < 0$일 때, $(\\sqrt[3]{-a})^3 = -a$이다.",
      "$n$이 짝수이고 $a > 0$일 때, $x^n = a$를 만족시키는 실수 $x$의 값은 $2$개이다.",
      "$(-3)^2$의 제곱근은 $\\pm 3$이다.",
      "$n$이 홀수일 때, $-5$의 $n$제곱근 중 실수인 것은 $-\\sqrt[n]{5}$이다."
    ],
    "answer": "①",
    "solution": "① $\\sqrt{64} = 8$이고, $8$의 세제곱근은 방정식 $x^3 = 8$의 근이므로 복소수 범위에서 $3$개이며 실수인 것은 $2$이다. (거짓)\n② $\\sqrt[3]{-a}$는 $-a$의 세제곱근이므로 세제곱하면 $-a$이다. (참)\n③ $n$이 짝수이고 $a > 0$이면 $x^n = a$의 실근은 $\\pm\\sqrt[n]{a}$로 $2$개이다. (참)\n④ $(-3)^2 = 9$의 제곱근은 $\\pm\\sqrt{9} = \\pm 3$이다. (참)\n⑤ $n$이 홀수일 때 $-5$의 $n$제곱근 중 실수인 것은 $\\sqrt[n]{-5} = -\\sqrt[n]{5}$이다. (참)\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "√A의 n제곱근과 A의 n제곱근의 개념 함정을 포함해 거듭제곱근 성질을 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "제곱근 기호 √64=8을 먼저 계산한 뒤 세제곱근의 개수와 실근 의미를 판별한다.",
    "decisiveStep": "√64 = 8의 세제곱근 중 실수인 것이 2임을 확인해 4와 다름을 잡는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_ROOT_REAL",
      "templateKey": "TPL_H22A_01_ROOT_REAL_067",
      "why": "[H2-M1-RPM-067 / DIRECT_ACTIVE] 거듭제곱근의 정의와 실수인 n제곱근의 개수를 판별하는 문항"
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
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-LOG_ABS_MAX_MIN",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-LOG_ABS_MAX_MIN"
    ],
    "content": "정의역이 $\\left\\{x \\,\\middle|\\, \\dfrac{1}{9} \\le x \\le 27\\right\\}$인 함수 $y = \\left|\\log_{\\frac{1}{3}} x\\right| + 1$의 최댓값과 최솟값의 합은? (4.3점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$t = \\log_{\\frac{1}{3}} x$라 하면 밑이 $\\dfrac{1}{3} < 1$이므로 감소함수이다.\n$\\dfrac{1}{9} \\le x \\le 27$에서\n$\\log_{\\frac{1}{3}} 27 \\le t \\le \\log_{\\frac{1}{3}} \\dfrac{1}{9}$\n$-3 \\le t \\le 2$\n따라서 $0 \\le |t| \\le 3$이므로 $y = |t| + 1$의 최솟값과 최댓값은\n최솟값: $0 + 1 = 1$ ($x = 1$일 때)\n최댓값: $3 + 1 = 4$ ($x = 27$일 때)\n따라서 최댓값과 최솟값의 합은 $4 + 1 = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소 로그함수의 치역을 구하고 절댓값 함수의 최댓값·최솟값을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "t = log_(1/3) x의 치역을 [-3, 2]로 구한 뒤 절댓값 |t|의 범위 [0, 3]으로 최댓값·최솟값을 찾는다.",
    "decisiveStep": "-3≤t≤2에서 |t|의 최솟값이 0(t=0)이고 최댓값이 3(t=-3)임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "[H2-M1-RPM-093 / DIRECT_ACTIVE] 제한된 정의역에서 절댓값을 포함한 로그함수의 최댓값과 최솟값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "절댓값"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "치환",
        "범위"
      ],
      "condition": [
        "정의역"
      ]
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-ANNULAR_SECTOR_ANGLE",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-ANNULAR_SECTOR_ANGLE"
    ],
    "content": "중심각의 크기가 같고 중심이 $O$인 두 부채꼴 $OAB$, $OCD$가 있다. 점 $C$는 선분 $OA$ 위에, 점 $D$는 선분 $OB$ 위에 있고 $\\overset{\\frown}{AB} = 3\\pi$, $\\overset{\\frown}{CD} = \\pi$이며 두 호 $AB, CD$와 두 선분 $AC, BD$로 둘러싸인 부분의 넓이가 $12\\pi$일 때, $\\angle AOB$의 크기는? (4.3점)",
    "choices": [
      "$\\dfrac{\\pi}{4}$",
      "$\\dfrac{\\pi}{3}$",
      "$\\dfrac{5\\pi}{12}$",
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2\\pi}{3}$"
    ],
    "answer": "②",
    "solution": "바깥 부채꼴 $OAB$의 반지름을 $R$, 안쪽 부채꼴 $OCD$의 반지름을 $r$, $\\angle AOB = \\theta$라 하자.\n호의 길이 공식에 의하여\n$R\\theta = 3\\pi$, $r\\theta = \\pi$\n두 식을 빼면 $(R - r)\\theta = 3\\pi - \\pi = 2\\pi$\n두 식을 더하면 $(R + r)\\theta = 3\\pi + \\pi = 4\\pi$\n둘러싸인 부분의 넓이는 두 부채꼴의 넓이의 차와 같으므로\n$\\dfrac{1}{2}(R^2 - r^2)\\theta = \\dfrac{1}{2}(R + r)(R - r)\\theta = 12\\pi$\n여기에 $(R - r)\\theta = 2\\pi$를 대입하면\n$\\dfrac{1}{2}(R + r) \\cdot 2\\pi = 12\\pi$\n$R + r = 12$\n이를 $(R + r)\\theta = 4\\pi$에 대입하면 $12\\theta = 4\\pi$이므로 $\\theta = \\dfrac{\\pi}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식과 두 부채꼴의 호·넓이 공식을 연립해 반지름 합을 소거하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 호의 길이 식 Rθ=3π, rθ=π의 차와 합을 넓이 식 (1/2)(R²-r²)θ=12π에 대입해 R+r과 θ를 구한다.",
    "decisiveStep": "넓이 식 (1/2)(R+r)(R-r)θ=12π에 (R-r)θ=2π를 대입해 R+r=12를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
      "templateKey": "TPL_H22A_04_ANGLE_RADIAN_096",
      "why": "[H2-M1-RPM-096 / DIRECT_ACTIVE] 호도법에서 두 부채꼴의 호의 길이와 넓이 관계식으로 중심각을 구하는 문항"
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
        "중심각"
      ],
      "method": [
        "합차공식",
        "연립방정식"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-TRIG_IDENTITY_AMGM",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-TRIG_IDENTITY_AMGM"
    ],
    "content": "$0 < \\theta < \\dfrac{\\pi}{2}$일 때, $2\\tan\\theta\\cos^2\\theta$의 최댓값은? (4.3점)",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{\\sqrt{2}}{2}$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$이므로\n$2\\tan\\theta\\cos^2\\theta = 2 \\cdot \\dfrac{\\sin\\theta}{\\cos\\theta} \\cdot \\cos^2\\theta = 2\\sin\\theta\\cos\\theta$\n$0 < \\theta < \\dfrac{\\pi}{2}$에서 $\\sin\\theta > 0, \\cos\\theta > 0$이므로 산술평균과 기하평균의 관계에 의하여\n$\\sin^2\\theta + \\cos^2\\theta \\ge 2\\sqrt{\\sin^2\\theta\\cos^2\\theta} = 2\\sin\\theta\\cos\\theta$\n$1 \\ge 2\\sin\\theta\\cos\\theta$ (단, 등호는 $\\sin\\theta = \\cos\\theta$, 즉 $\\theta = \\dfrac{\\pi}{4}$일 때 성립)\n따라서 최댓값은 $1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각함수 사이의 관계식 정리와 산술·기하 평균 부등식을 결합하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "tan θ = sin θ / cos θ로 식을 2sin θ cos θ로 정리한 뒤 산술·기하 평균 부등식으로 최댓값을 구한다.",
    "decisiveStep": "sin²θ+cos²θ=1과 산술·기하 평균 부등식을 연결해 2sin θ cos θ ≤ 1을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_04_TRIG_PROPERTIES",
      "templateKey": "TPL_H22A_04_TRIG_PROPERTIES_100",
      "why": "[H2-M1-RPM-100 / DIRECT_ACTIVE] 삼각함수 사이의 관계로 식을 정리한 뒤 산술·기하 평균 부등식으로 최댓값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "삼각함수의상호관계",
        "산술기하평균"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-03-EXP_COMPOSITE_QUADRATIC_EXTREMA",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-03-EXP_COMPOSITE_QUADRATIC_EXTREMA"
    ],
    "content": "$0 < a < 1$일 때, 함수 $y = a^{x^2 - 4x + 2}$의 최댓값이 $9$이다. 이때 $0 \\le x \\le 3$에서 이 함수의 최솟값을 $m$이라 할 때, $a + m$의 값은? (4.4점)",
    "choices": [
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{10}{9}$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "③",
    "solution": "$g(x) = x^2 - 4x + 2 = (x - 2)^2 - 2$라 하면 $g(x)$는 $x = 2$에서 최솟값 $-2$를 가진다.\n$0 < a < 1$이므로 $y = a^{g(x)}$는 지수 $g(x)$가 최소일 때 최대가 된다.\n$a^{-2} = 9$, $a > 0$이므로 $a = \\dfrac{1}{3}$\n$0 \\le x \\le 3$에서 $g(0) = 2$, $g(2) = -2$, $g(3) = -1$이므로 $g(x)$의 최댓값은 $g(0) = 2$이다.\n$0 < a < 1$이므로 $y = a^{g(x)}$는 $g(x)$가 최대일 때 최소가 된다.\n$m = \\left(\\dfrac{1}{3}\\right)^2 = \\dfrac{1}{9}$\n따라서 $a + m = \\dfrac{1}{3} + \\dfrac{1}{9} = \\dfrac{4}{9}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수를 지수로 갖는 지수함수의 단조성 역전을 이용해 미정계수 a와 구간 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑 0<a<1이므로 지수 x²-4x+2의 최솟값에서 y의 최댓값 9로 a=1/3을 구하고 구간 [0,3]의 지수 최댓값에서 m을 구한다.",
    "decisiveStep": "0<a<1의 감소성을 이용해 지수의 최솟값 -2로부터 a=1/3을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "[H2-M1-RPM-085 / DIRECT_ACTIVE] 이차함수를 지수로 갖는 지수함수의 단조성 역전과 닫힌구간 최대·최소를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "이차함수",
        "최댓값"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "완전제곱식",
        "최솟값"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_LAW_BASE_DOMAIN",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_LAW_BASE_DOMAIN"
    ],
    "content": "모든 정수 $m, n$과 모든 유리수 $p, q$에 대하여 두 집합\n$A = \\{a \\mid a\\text{는 } a^m \\div a^n = a^{m-n},\\; (a^m)^n = a^{mn}\\text{을 만족시키는 실수}\\}$\n$B = \\{a \\mid a\\text{는 } a^p \\div a^q = a^{p-q},\\; (a^p)^q = a^{pq}\\text{을 만족시키는 실수}\\}$\n에 관한 설명으로 옳지 않은 것은? (4.4점)",
    "choices": [
      "$0 \\notin A$",
      "$A \\subset B$",
      "$\\dfrac{1}{9} \\in B$",
      "$-5 \\notin B$",
      "$-\\sqrt{5} \\in A$"
    ],
    "answer": "②",
    "solution": "지수가 정수일 때 지수법칙이 성립하는 밑의 범위는 $a \\neq 0$인 실수이므로\n$A = \\{a \\mid a \\neq 0\\text{인 실수}\\}$\n지수가 유리수일 때 지수법칙이 성립하는 밑의 범위는 $a > 0$인 실수이므로\n$B = \\{a \\mid a > 0\\text{인 실수}\\}$\n따라서 $B \\subset A$이고 $A \\not\\subset B$이다.\n① $0 \\notin A$ (참)\n② $-\\sqrt{5} \\in A$이지만 $-\\sqrt{5} \\notin B$이므로 $A \\subset B$는 거짓이다.\n③ $\\dfrac{1}{9} > 0$이므로 $\\dfrac{1}{9} \\in B$ (참)\n④ $-5 < 0$이므로 $-5 \\notin B$ (참)\n⑤ $-\\sqrt{5} \\neq 0$이므로 $-\\sqrt{5} \\in A$ (참)\n따라서 옳지 않은 것은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수의 확장에 따른 밑의 조건 변화를 집합의 포함 관계로 묻는 개념 문항이다.",
    "level": "중",
    "primaryMethod": "정수 지수법칙의 밑 조건(a≠0)과 유리수 지수법칙의 밑 조건(a>0)을 집합 A, B로 확정해 포함 관계를 판별한다.",
    "decisiveStep": "A={a≠0}과 B={a>0}의 포함 관계가 B⊂A임을 확인해 ② A⊂B가 거짓임을 잡는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_EXPONENT_EXTENSION",
      "templateKey": "TPL_H22A_01_EXPONENT_EXTENSION_069",
      "why": "[H2-M1-RPM-069 / DIRECT_ACTIVE] 정수 지수와 유리수 지수로의 확장에 따른 밑 조건 차이를 집합 포함 관계로 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "집합",
        "지수법칙"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "정수",
        "유리수"
      ]
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-02-COMMON_LOG_GROWTH_RATE",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-02-COMMON_LOG_GROWTH_RATE"
    ],
    "content": "$2010$년부터 $2030$년까지 운영되는 어떤 회사의 매출액은 이 기간 동안 매년 $25\\%$씩 증가한다고 한다. $2010$년에 이 회사의 매출액이 $100$억 원이었을 때, 이 회사의 매출액이 처음으로 $1000$억 원 이상이 되는 해는? (단, $\\log 2 = 0.3$으로 계산한다.) (4.5점)",
    "choices": [
      "$2017$년",
      "$2018$년",
      "$2019$년",
      "$2020$년",
      "$2021$년"
    ],
    "answer": "④",
    "solution": "$2010$년부터 $n$년 후인 $(2010 + n)$년의 매출액은 $100 \\times (1 + 0.25)^n = 100 \\times \\left(\\dfrac{5}{4}\\right)^n$억 원이다.\n매출액이 $1000$억 원 이상이 되려면\n$100 \\times \\left(\\dfrac{5}{4}\\right)^n \\ge 1000$\n$\\left(\\dfrac{5}{4}\\right)^n \\ge 10$\n양변에 상용로그를 취하면\n$n \\log \\dfrac{5}{4} \\ge \\log 10 = 1$\n$\\log \\dfrac{5}{4} = \\log 5 - \\log 4 = (1 - \\log 2) - 2\\log 2 = 1 - 3\\log 2 = 1 - 0.9 = 0.1$\n$0.1n \\ge 1 \\implies n \\ge 10$\n따라서 처음으로 $1000$억 원 이상이 되는 해는 $2010 + 10 = 2020$년이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그를 이용해 지수 부등식의 자연수 경계를 계산하는 표준 실생활 문장제이다.",
    "level": "중",
    "primaryMethod": "매년 25% 증가 식 100×(5/4)^n ≥ 1000에 상용로그를 취해 log(5/4) = 1 - 3log 2로 n의 최솟값을 구한다.",
    "decisiveStep": "log(5/4) = 1 - 3log 2 = 0.1을 구해 0.1n ≥ 1에서 n=10을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_COMMON_LOG",
      "templateKey": "TPL_H22A_01_COMMON_LOG_077",
      "why": "[H2-M1-RPM-077 / DIRECT_ACTIVE] 매년 일정 비율 증가 식에 상용로그를 취해 목표치 도달 시점을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "상용로그",
        "부등식"
      ],
      "condition": [
        "증가감소"
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-03-VARIABLE_BASE_EXP_INEQUALITY",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-03-VARIABLE_BASE_EXP_INEQUALITY"
    ],
    "content": "$x > 0$에서 부등식\n$$x^{x^2 + 4} \\le x^{7x - 6}$$\n을 만족시키는 모든 정수 $x$의 집합을 $A$라 하고, 연립부등식\n$$\\begin{cases} 2^{2x-3} \\ge 2^x \\\\ 5(\\sqrt{5})^x \\ge (\\sqrt{25})^{x-1} \\end{cases}$$\n을 만족시키는 모든 정수 $x$의 집합을 $B$라 하자. 이때 $A \\cap B$의 모든 원소의 합은? (4.7점)",
    "choices": [
      "$7$",
      "$9$",
      "$12$",
      "$14$",
      "$15$"
    ],
    "answer": "①",
    "solution": "(1) 집합 $A$ 구하기 ($x > 0$인 정수):\n- $x = 1$일 때: $1^5 \\le 1^1$이므로 성립한다. ($1 \\in A$)\n- $x > 1$일 때: 밑이 $1$보다 크므로 $x^2 + 4 \\le 7x - 6$\n$x^2 - 7x + 10 \\le 0$, $(x - 2)(x - 5) \\le 0$이므로 $2 \\le x \\le 5$\n따라서 $A = \\{1, 2, 3, 4, 5\\}$\n(2) 집합 $B$ 구하기:\n첫 번째 부등식 $2^{2x-3} \\ge 2^x$에서 $2x - 3 \\ge x$, 즉 $x \\ge 3$\n두 번째 부등식 $5^{1 + \\frac{x}{2}} \\ge 5^{x - 1}$에서 $1 + \\dfrac{x}{2} \\ge x - 1$, 즉 $\\dfrac{x}{2} \\le 2$, $x \\le 4$\n따라서 $3 \\le x \\le 4$이므로 $B = \\{3, 4\\}$\n(3) $A \\cap B = \\{3, 4\\}$이므로 모든 원소의 합은 $3 + 4 = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 변수인 지수부등식의 경우 분류와 연립지수부등식 해집합 교집합을 함께 구하는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "밑이 미지수 x인 부등식을 x=1과 x>1로 나누어 집합 A를 구하고 연립지수부등식 집합 B와 교집합한다.",
    "decisiveStep": "밑 x>0 조건에서 x=1인 경우와 x>1인 경우를 나누어 정수 해집합 A를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_02_EXP_INEQUALITY",
      "templateKey": "TPL_H22A_02_EXP_INEQUALITY_083",
      "why": "[H2-M1-RPM-083 / DIRECT_ACTIVE] 밑이 미지수 x인 지수부등식을 x=1과 x>1로 분류하고 연립지수부등식과 교집합하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식",
        "연립부등식",
        "집합"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "경우분류",
        "교집합"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-02",
    "subUnitKey": "H22-A-02-EXPONENTIAL_FUNCTION",
    "conceptClusterKey": "H22-A-01-SYMMETRIC_EXP_EQ_AND_QUAD_INEQ",
    "category": "지수함수",
    "tags": [
      "H22-A-02",
      "H22-A-02-EXPONENTIAL_FUNCTION",
      "H22-A-01-SYMMETRIC_EXP_EQ_AND_QUAD_INEQ"
    ],
    "content": "방정식 $(4^x + 4^{-x}) - k(2^x + 2^{-x}) + 7 = 0$이 실근을 갖지 않고, 아래 <조건>을 만족시키는 자연수 $k$의 합은? (4.8점)\n<조건> 이차부등식 $x^2 - 2(2^k - 1)x + 2(2^k + 7) \\le 0$을 만족시키는 실수 $x$가 존재한다.",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "(1) 첫 번째 조건: $t = 2^x + 2^{-x}$라 하면 $2^x > 0$이므로 산술·기하 평균의 관계에 의해 $t \\ge 2$이다.\n$4^x + 4^{-x} = t^2 - 2$이므로 주어진 방정식은\n$t^2 - kt + 5 = 0$\n이 방정식이 $t \\ge 2$에서 실근을 갖지 않아야 한다.\n$f(t) = t^2 - kt + 5$라 할 때 축은 $t = \\dfrac{k}{2}$이고 $f(2) = 9 - 2k$이다.\n- $k \\le 4$일 때: 축 $\\dfrac{k}{2} \\le 2$이고 $f(2) = 9 - 2k > 0$이므로 $t \\ge 2$에서 항상 $f(t) > 0$이 되어 실근이 없다.\n- $k \\ge 5$일 때: 축 $\\dfrac{k}{2} > 2$이므로 판별식 $D = k^2 - 20 > 0$이어서 $t \\ge 2$에서 실근을 갖는다.\n따라서 $k \\le 4$, 즉 자연수 $k \\in \\{1, 2, 3, 4\\}$이다.\n(2) 두 번째 조건: 이차부등식 $x^2 - 2(2^k - 1)x + 2(2^k + 7) \\le 0$의 해가 존재하려면 판별식 $D \\ge 0$이어야 한다.\n$\\dfrac{D}{4} = (2^k - 1)^2 - 2(2^k + 7) = (2^k)^2 - 4 \\cdot 2^k - 13 \\ge 0$\n$2^k = u$ ($u > 0$)라 하면 $u^2 - 4u - 13 \\ge 0$, $u \\ge 2 + \\sqrt{17} \\approx 6.12$\n따라서 $2^k \\ge 7$에서 $k \\ge 3$\n(1), (2)를 동시에 만족시키는 자연수 $k$는 $3, 4$이므로 합은 $3 + 4 = 7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환된 범위 t≥2에서의 이차방정식 근의 분리와 이차부등식의 해 존재 조건을 결합한 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "t=2^x+2^-x≥2 치환 후 실근 부재 조건(k≤4)과 이차부등식 해 존재 판별식 조건(k≥3)의 교집합을 구한다.",
    "decisiveStep": "t≥2 범위에서 t²-kt+5=0의 실근 부재 조건을 축과 f(2) 부호로 판별해 k≤4를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_02_EXP_EQUATION",
      "templateKey": "TPL_H22A_02_EXP_EQUATION_082",
      "why": "[H2-M1-RPM-082 / DIRECT_ACTIVE] t=2^x+2^(-x) 치환 후 t≥2 범위에서의 근의 분리와 이차부등식 판별식을 결합한 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수방정식",
        "이차부등식",
        "자연수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "치환",
        "산술기하평균",
        "근의분리",
        "판별식"
      ],
      "condition": [
        "실근"
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-02-COMMON_LOG_MAGNITUDE",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-02-COMMON_LOG_MAGNITUDE"
    ],
    "content": "별의 밝기를 나타낼 때는 절대 등급과 겉보기 등급을 사용한다. 절대 등급은 별의 실제 밝기를 나타내는 기준으로 사용되는 등급이고 겉보기 등급은 지구에서 측정되는 별의 밝기를 등급으로 나타낸 것이다. 지구에서의 거리가 $d$파섹인 별의 절대 등급을 $M$, 겉보기 등급을 $m$이라 하면 다음과 같은 식이 성립한다.\n$$M = m - 5(\\log d - 1)$$\n지구와의 거리가 $\\dfrac{25}{2}$파섹이고 겉보기 등급이 $3$인 별의 절대 등급을 $M_A$, 지구와의 거리가 $\\dfrac{5}{4}$파섹이고 겉보기 등급이 $1$인 별의 절대 등급을 $M_B$라 할 때, $M_B - M_A$의 값은? (단, 파섹은 거리의 단위이고 문제에 언급된 두 별이 존재한다고 가정한다.) (4.8점)",
    "choices": [
      "$-7$",
      "$-3$",
      "$3$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "주어진 관계식에 두 별 $A, B$의 값을 각각 대입하면\n$M_A = 3 - 5\\left(\\log \\dfrac{25}{2} - 1\\right)$\n$M_B = 1 - 5\\left(\\log \\dfrac{5}{4} - 1\\right)$\n두 식을 변변 빼면\n$M_B - M_A = (1 - 3) - 5\\left(\\log \\dfrac{5}{4} - \\log \\dfrac{25}{2}\\right)$\n$= -2 - 5\\log\\left(\\dfrac{5}{4} \\times \\dfrac{2}{25}\\right)$\n$= -2 - 5\\log \\dfrac{1}{10}$\n$= -2 - 5(-1) = 3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 공식에 두 조건을 대입하여 로그의 뺄셈 성질로 값을 구하는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 별의 거리와 겉보기 등급을 M=m-5(log d-1)에 대입해 뺀 뒤 로그 차를 진수의 비로 간단히 한다.",
    "decisiveStep": "log(5/4) - log(25/2) = log(1/10) = -1로 정리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_COMMON_LOG",
      "templateKey": "TPL_H22A_01_COMMON_LOG_077",
      "why": "[H2-M1-RPM-077 / DIRECT_ACTIVE] 상용로그가 포함된 실생활 공식에 두 조건을 대입해 로그 차로 값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "방정식"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "로그",
        "대입"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서술형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-04",
    "subUnitKey": "H22-A-04-TRIGONOMETRIC_BASIC",
    "conceptClusterKey": "H22-A-04-RAY_SYMMETRY_Y_AXIS",
    "category": "삼각함수",
    "tags": [
      "H22-A-04",
      "H22-A-04-TRIGONOMETRIC_BASIC",
      "H22-A-04-RAY_SYMMETRY_Y_AXIS"
    ],
    "content": "각 $\\theta$를 나타내는 동경과 각 $3\\theta$를 나타내는 동경이 $y$축에 대하여 대칭이고 $\\sin\\theta + \\cos\\theta < 0$일 때, $\\tan\\left(\\theta + \\dfrac{5}{12}\\pi\\right)$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오. (단, $0 < \\theta < 2\\pi$) (4점)",
    "choices": [],
    "answer": "$-\\sqrt{3}$",
    "solution": "두 각 $\\theta$와 $3\\theta$의 동경이 $y$축에 대하여 대칭이므로\n$\\theta + 3\\theta = 2n\\pi + \\pi$ ($n$은 정수)\n$4\\theta = (2n + 1)\\pi$, 즉 $\\theta = \\dfrac{2n + 1}{4}\\pi$\n$0 < \\theta < 2\\pi$이므로 $n = 0, 1, 2, 3$을 대입하면\n$\\theta = \\dfrac{\\pi}{4}, \\dfrac{3\\pi}{4}, \\dfrac{5\\pi}{4}, \\dfrac{7\\pi}{4}$\n이 중 $\\sin\\theta + \\cos\\theta < 0$을 만족시키는 각은 제3사분면의 각인 $\\theta = \\dfrac{5\\pi}{4}$뿐이다.\n($\\sin\\dfrac{\\pi}{4}+\\cos\\dfrac{\\pi}{4}=\\sqrt{2}>0$, $\\sin\\dfrac{3\\pi}{4}+\\cos\\dfrac{3\\pi}{4}=0$, $\\sin\\dfrac{7\\pi}{4}+\\cos\\dfrac{7\\pi}{4}=0$)\n따라서 구하는 값은\n$\\tan\\left(\\dfrac{5\\pi}{4} + \\dfrac{5\\pi}{12}\\right) = \\tan \\dfrac{20\\pi}{12} = \\tan \\dfrac{5\\pi}{3} = -\\sqrt{3}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경의 y축 대칭 일반각 식에서 부호 조건으로 유일한 각을 선택해 삼각함수 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "y축 대칭 동경 조건 θ+3θ=(2n+1)π와 sin θ+cos θ<0으로 θ=5π/4를 확정한 뒤 탄젠트 값을 구한다.",
    "decisiveStep": "후보 4개 중 sin θ+cos θ<0을 만족시키는 유일한 각 θ=5π/4를 선별하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_04_ANGLE_RADIAN",
      "templateKey": "TPL_H22A_04_ANGLE_RADIAN_095",
      "why": "[H2-M1-RPM-095 / DIRECT_ACTIVE] 동경의 y축 대칭 일반각 조건과 삼각함수 부호 조건으로 각을 확정하는 문항"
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
        "값"
      ],
      "method": [
        "대칭성",
        "삼각비"
      ],
      "condition": [
        "범위",
        "부호"
      ]
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-02-LOG_SET_CLOSURE_QUOTIENT",
    "category": "로그",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-02-LOG_SET_CLOSURE_QUOTIENT"
    ],
    "content": "$1$이 아닌 서로 다른 $10$개의 자연수들의 집합\n$$S = \\{a_1, a_2, a_3, \\dots, a_{10}\\}$$\n이 다음 조건을 만족시킬 때, $\\log_{a_1} a_2 + \\log_{a_1} a_3 + \\cdots + \\log_{a_1} a_{10}$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오. (6점)\n<조건> 모든 $i = 2, 3, 4, \\dots, 10$에 대하여 $\\dfrac{a_i}{a_1} \\in S$",
    "choices": [],
    "answer": "$54$",
    "solution": "$a_2, a_3, \\dots, a_{10}$은 크기가 큰 순서와 상관없이 일반성을 잃지 않고 $a_2 < a_3 < \\dots < a_{10}$이라 하자.\n모든 $i = 2, 3, \\dots, 10$에 대하여 $\\dfrac{a_i}{a_1} \\in S$이므로 $\\dfrac{a_i}{a_1}$은 자연수이고 $a_1 \\ge 2$이므로\n$1 \\le \\dfrac{a_i}{a_1} < a_i$이다. 특히 $a_i > a_1$이 되므로 $a_1$은 집합 $S$의 가장 작은 원소이다.\n또한 $\\dfrac{a_2}{a_1} < \\dfrac{a_3}{a_1} < \\dots < \\dfrac{a_{10}}{a_1} < a_{10}$이므로 이 $9$개의 서로 다른 원소는 집합 $S$에서 $a_{10}$을 제외한 $9$개의 원소와 일치해야 한다.\n$\\dfrac{a_2}{a_1} = a_1 \\implies a_2 = a_1^2$\n$\\dfrac{a_3}{a_1} = a_2 = a_1^2 \\implies a_3 = a_1^3$\n이와 같이 계속하면 모든 $k = 1, 2, \\dots, 10$에 대하여 $a_k = a_1^k$이다.\n따라서 구하는 값은\n$\\log_{a_1} a_2 + \\log_{a_1} a_3 + \\cdots + \\log_{a_1} a_{10} = 2 + 3 + \\cdots + 10 = \\dfrac{10 \\times 11}{2} - 1 = 54$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합의 나눗셈 닫힘 조건에서 원소 크기 비교를 통해 등비 구조를 추론해야 하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "a_i/a_1 ∈ S 조건과 자연수 크기 비교로 a_k = a_1^k를 귀납적으로 도출해 로그 합 2+3+…+10을 계산한다.",
    "decisiveStep": "서로 다른 9개의 몫 a_i/a_1이 S-{a_10}과 일치함을 보여 a_k = a_1^k를 밝히는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_LOG_PROPERTIES",
      "templateKey": "TPL_H22A_01_LOG_PROPERTIES_075",
      "why": "[H2-M1-RPM-075 / DIRECT_ACTIVE] 집합의 나눗셈 닫힘 조건으로 a_k=a_1^k를 도출한 뒤 로그의 성질로 합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "집합",
        "자연수",
        "로그"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "대소비교",
        "로그"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서술형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-01",
    "subUnitKey": "H22-A-01-EXPONENT_LOG",
    "conceptClusterKey": "H22-A-01-EXPONENT_DIOPHANTINE",
    "category": "지수",
    "tags": [
      "H22-A-01",
      "H22-A-01-EXPONENT_LOG",
      "H22-A-01-EXPONENT_DIOPHANTINE"
    ],
    "content": "$1$이 아닌 양의 실수 $a, b$와 자연수 $m, n$이 아래의 조건을 만족시킬 때, 순서쌍 $(m, n)$의 개수를 구하는 과정을 풀이 과정과 함께 서술하시오. (4점)\n(가) $a^m = b^n$\n(나) $a^8 b = a^m$",
    "choices": [],
    "answer": "$4$",
    "solution": "조건 (나)에서 $b = a^{m - 8}$이다.\n이를 조건 (가)에 대입하면\n$a^m = \\left(a^{m - 8}\\right)^n = a^{(m - 8)n}$\n$a > 0$이고 $a \\neq 1$이므로 지수가 같아야 한다.\n$m = (m - 8)n$\n$mn - 8n - m = 0$\n$(m - 8)(n - 1) = 8$\n$m, n$은 자연수이고 $n - 1 \\ge 0$이므로 $n - 1$은 $8$의 양의 약수여야 한다.\n$n - 1 \\in \\{1, 2, 4, 8\\}$, 즉 $n \\in \\{2, 3, 5, 9\\}$\n각각에 대응하는 $m$은 $m = 16, 12, 10, 9$이며, 이때 $b = a^{m-8} \\neq 1$ 조건도 모두 만족한다.\n따라서 구하는 순서쌍 $(m, n)$의 개수는 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙 소거와 부정방정식 인수분해를 결합해 자연수 순서쌍을 세는 3단계 문항이다.",
    "level": "중",
    "primaryMethod": "b = a^(m-8)을 a^m = b^n에 대입해 지수 등식 (m-8)(n-1)=8을 얻고 8의 약수로 자연수 쌍을 센다.",
    "decisiveStep": "m = (m-8)n을 (m-8)(n-1)=8로 인수분해해 약수의 개수로 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H22A_01_EXPONENT_LAWS",
      "templateKey": "TPL_H22A_01_EXPONENT_LAWS_072",
      "why": "[H2-M1-RPM-072 / DIRECT_ACTIVE] 지수 조건식 a^m=b^n, a^8 b=a^m을 연립해 자연수 부정방정식 순서쌍 개수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수",
        "자연수",
        "실수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "지수법칙",
        "인수분해",
        "약수"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "questionType": "서술형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "대수",
    "courseKey": "H22-A",
    "curriculum": "2022",
    "standardUnitKey": "H22-A-03",
    "subUnitKey": "H22-A-03-LOGARITHMIC_FUNCTION",
    "conceptClusterKey": "H22-A-03-EXP_LOG_SHIFT_SYMMETRY_RATIO",
    "category": "로그함수",
    "tags": [
      "H22-A-03",
      "H22-A-03-LOGARITHMIC_FUNCTION",
      "H22-A-03-EXP_LOG_SHIFT_SYMMETRY_RATIO"
    ],
    "content": "두 함수 $y = a^{x-1}$, $y = \\log_a(x-1)$ ($a > 1$)의 그래프와 직선 $y = -x + 7$의 교점을 각각 $A, B$라 하고, 직선 $y = -x + 7$과 $y$축의 교점을 $C$라 하자. $\\overline{AB} : \\overline{AC} = 2 : 3$일 때, $a$의 값을 구하는 과정을 풀이 과정과 함께 서술하시오. (6점)",
    "choices": [],
    "answer": "$2$",
    "solution": "두 함수 $y = a^{x-1}$과 $y = \\log_a(x-1)$은 직선 $y = x$에 대하여 대칭인 두 함수 $y = a^x$과 $y = \\log_a x$의 그래프를 각각 $x$축의 방향으로 $1$만큼 평행이동한 것이므로, 두 그래프는 직선 $y = x - 1$에 대하여 대칭이다.\n직선 $y = -x + 7$은 기울기가 $-1$이므로 직선 $y = x - 1$과 수직이다.\n따라서 두 직선 $y = -x + 7$과 $y = x - 1$의 교점 $M$은 선분 $AB$의 중점이다.\n$-x + 7 = x - 1 \\implies 2x = 8 \\implies x = 4, y = 3$이므로 $M(4, 3)$\n또한 $C$는 직선 $y = -x + 7$의 $y$절편이므로 $C(0, 7)$이다.\n$\\overline{AB} : \\overline{AC} = 2 : 3$이고 $M$이 $\\overline{AB}$의 중점이므로 $\\overline{AM} = \\dfrac{1}{2}\\overline{AB}$, 즉 $\\overline{AM} : \\overline{AC} = 1 : 3$이다.\n$a > 1$일 때 점 $A$는 직선 $y = x - 1$의 위쪽에 있으므로 선분 $CM$ 위에 있고 $\\overline{CA} : \\overline{AM} = 3 : 1$이다.\n내분점 공식에 의하여\n$A = \\left(\\dfrac{3 \\cdot 4 + 1 \\cdot 0}{3 + 1},\\; \\dfrac{3 \\cdot 3 + 1 \\cdot 7}{3 + 1}\\right) = (3, 4)$\n점 $A(3, 4)$가 곡선 $y = a^{x-1}$ 위의 점이므로\n$4 = a^{3-1} = a^2$\n$a > 1$이므로 $a = 2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수식·대수 조건으로 구성된 문항으로 발문 그림이 불필요함."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형 및 대수 계산으로 완결되는 풀이이므로 해설 그림이 불필요함."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동에 의한 대칭축 이동(y=x-1) 파악과 선분 내분비를 결합해 좌표를 역산하는 4단계 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동된 지수·로그함수의 대칭축 y=x-1과 직선 y=-x+7의 교점 M(4,3)을 구한 뒤 내분비 3:1로 점 A(3,4)를 찾아 a를 구한다.",
    "decisiveStep": "대칭축 y=x-1과의 교점 M(4,3)이 AB의 중점임을 이용해 A가 CM을 3:1로 내분하는 점 (3,4)임을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "[H2-M1-RPM-094 / DIRECT_ACTIVE] 평행이동된 지수·로그함수의 대칭성과 직선과의 교점 내분비로 밑을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "직선",
        "비"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "평행이동",
        "대칭성",
        "내분"
      ],
      "condition": [
        "부호"
      ]
    },
    "hold": ""
  }
];
