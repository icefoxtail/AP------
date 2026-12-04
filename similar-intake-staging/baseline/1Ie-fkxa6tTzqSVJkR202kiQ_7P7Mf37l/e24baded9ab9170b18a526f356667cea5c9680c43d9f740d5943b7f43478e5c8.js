/* 23_매산여고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_매산여고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_매산여고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_매산여고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_매산여고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 23,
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
    "conceptClusterKey": "H15-M1-01-RADICAL-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "$\\sqrt[3]{81} \\times 3^{-\\frac{1}{3}}$의 값은?",
    "choices": [
      "$3$",
      "$\\sqrt[3]{3}$",
      "$\\sqrt[3]{9}$",
      "$3\\sqrt[3]{3}$",
      "$9$"
    ],
    "answer": "①",
    "solution": "세제곱근을 유리수 지수로 나타내면 $\\sqrt[3]{81} = (3^4)^{\\frac{1}{3}} = 3^{\\frac{4}{3}}$이다.\n$$\\sqrt[3]{81} \\times 3^{-\\frac{1}{3}} = 3^{\\frac{4}{3}} \\times 3^{-\\frac{1}{3}} = 3^{\\frac{4}{3} - \\frac{1}{3}} = 3^1 = 3$$\n따라서 정답은 ①이다.",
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
    "level": "하",
    "primaryMethod": "세제곱근 81^(1/3)을 3^(4/3)으로 고친 뒤 지수법칙으로 3^(-1/3)과 곱한다.",
    "decisiveStep": "81=3^4에서 지수의 합 4/3 - 1/3 = 1을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "H2-M1-RPM-005 (FAMILY_ACTIVE): 거듭제곱근을 유리수 지수로 고쳐 지수법칙으로 식의 값을 계산하는 문항"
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
    "hold": ""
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
    "conceptClusterKey": "H15-M1-02-LOG-SUB",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-SUB"
    ],
    "content": "$\\log_3 54 - \\log_3 2$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "④",
    "solution": "밑이 같은 로그의 차는 진수의 나눗셈으로 합칠 수 있다.\n$$\\log_3 54 - \\log_3 2 = \\log_3 \\frac{54}{2} = \\log_3 27 = \\log_3 3^3 = 3$$\n따라서 정답은 ④이다.",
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
    "difficultyReason": "로그의 기본 뺄셈 성질만 적용하면 즉시 답이 나오는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 3으로 같은 두 로그의 차를 진수의 몫 54/2=27의 로그로 정리한다.",
    "decisiveStep": "log_3 27 = 3을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "H2-M1-RPM-009 (DIRECT_ACTIVE): 밑이 같은 로그의 차를 진수의 몫으로 정리해 계산하는 문항"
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
    "hold": ""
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
    "conceptClusterKey": "H15-M1-03-EXPINEQ-BASIC",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPINEQ-BASIC"
    ],
    "content": "$4^{2x-5} < 4^{11}$을 만족시키는 정수 $x$의 최댓값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "밑이 $4 > 1$이므로 지수의 부등호 방향이 그대로 유지된다.\n$$2x - 5 < 11 \\implies 2x < 16 \\implies x < 8$$\n따라서 $x < 8$을 만족하는 정수 $x$의 최댓값은 $7$이다. 정답은 ②이다.",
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
    "level": "하",
    "primaryMethod": "밑 4>1의 증가성을 이용해 지수 부등식 2x-5<11을 풀어 정수 최댓값을 구한다.",
    "decisiveStep": "x<8에서 최대 정수 7을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-017은 로그 환원 지수부등식(PT_EXPONENTIAL_INEQUALITY)으로, 단순 밑 통일 일차부등식 풀이에 대응하는 ACTIVE 템플릿이 없어 보류(억지 매핑 금지)"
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
    "hold": "RPM_ONLY"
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
    "conceptClusterKey": "H15-M1-05-RADIAN-DEG",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN-DEG"
    ],
    "content": "호도법으로 나타낸 각 $\\frac{5}{6}\\pi$를 육십분법으로 바르게 나타낸 것은?",
    "choices": [
      "$30^\\circ$",
      "$60^\\circ$",
      "$90^\\circ$",
      "$120^\\circ$",
      "$150^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\pi$ 라디안이 $180^\\circ$이므로\n$$\\frac{5}{6}\\pi = \\frac{5}{6} \\times 180^\\circ = 150^\\circ$$\n이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "호도법을 육십분법으로 단위 변환하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "pi = 180도 환산 관계를 이용해 5pi/6을 육십분법 각도로 바꾼다.",
    "decisiveStep": "5/6 * 180 = 150도를 직접 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-030의 ACTIVE 템플릿(TPL_SECTOR_RADIUS_FROM_AREA_ARC)은 부채꼴 기하 문항으로 단순 호도법-육십분법 단위 변환과 불일치(억지 매핑 금지)"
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
        "호도법"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY"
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIANGLE-ANGLE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIANGLE-ANGLE"
    ],
    "content": "예각삼각형 $\\mathrm{ABC}$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기>\nㄱ. $\\cos\\frac{B+C}{2} = \\sin\\frac{A}{2}$\nㄴ. $\\cos A + \\cos(B+C) = 0$\nㄷ. $\\cos(A+B) - \\cos C = 0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "삼각형 $\\mathrm{ABC}$의 세 내각의 합은 $A + B + C = \\pi$이다.\n\n\nㄱ. $B + C = \\pi - A$이므로\n$$\\cos\\frac{B+C}{2} = \\cos\\left(\\frac{\\pi}{2} - \\frac{A}{2}\\right) = \\sin\\frac{A}{2}$$\n따라서 참이다.\n\n\nㄴ. $B + C = \\pi - A$이므로 $\\cos(B+C) = \\cos(\\pi - A) = -\\cos A$이다.\n$$\\cos A + \\cos(B+C) = \\cos A - \\cos A = 0$$\n따라서 참이다.\n\n\nㄷ. $A + B = \\pi - C$이므로 $\\cos(A+B) = \\cos(\\pi - C) = -\\cos C$이다. 예각삼각형이므로 $0 < C < \\frac{\\pi}{2}$에서 $\\cos C > 0$이다.\n$$\\cos(A+B) - \\cos C = -2\\cos C \\ne 0$$\n따라서 거짓이다.\n\n\n그러므로 옳은 것은 ㄱ, ㄴ이므로 정답은 ③이다.",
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
    "difficultyReason": "삼각형 내각의 합 조건과 삼각함수 각 변환 성질을 보기형으로 점검하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "삼각형 내각의 합 A+B+C=pi를 이용해 B+C=pi-A, A+B=pi-C로 치환한 뒤 각 변환 공식을 적용한다.",
    "decisiveStep": "예각삼각형에서 cos C > 0이므로 -2cos C != 0임을 판정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-033 (RPM_ONLY): 삼각형 내각의 합과 삼각함수 각 변환 성질을 판정하는 문항으로 NO_ACTIVE_MAPPING"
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
    "hold": "RPM_ONLY"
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
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-VIETA",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-VIETA"
    ],
    "content": "이차방정식 $2x^2 - x\\log_2 81 + 4 = 0$의 두 근을 $\\alpha, \\beta$라 할 때, $2^{\\alpha^2\\beta + \\alpha\\beta^2}$의 값은?",
    "choices": [
      "$27$",
      "$81$",
      "$243$",
      "$729$",
      "$9$"
    ],
    "answer": "②",
    "solution": "이차방정식 $2x^2 - x\\log_2 81 + 4 = 0$에서 근과 계수의 관계에 의해\n$$\\alpha + \\beta = \\frac{\\log_2 81}{2} = \\frac{4\\log_2 3}{2} = 2\\log_2 3 = \\log_2 9, \\quad \\alpha\\beta = \\frac{4}{2} = 2$$\n이다. 따라서 지수는\n$$\\alpha^2\\beta + \\alpha\\beta^2 = \\alpha\\beta(\\alpha + \\beta) = 2\\log_2 9 = \\log_2 81$$\n이므로 구하는 값은\n$$2^{\\alpha^2\\beta + \\alpha\\beta^2} = 2^{\\log_2 81} = 81$$\n이다. 정답은 ②이다.",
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
    "difficultyReason": "근과 계수의 관계, 곱셈 공식 변형, 로그의 정의를 순차 연결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "이차방정식의 근과 계수의 관계로 alpha+beta=log_2 9, alpha*beta=2를 구해 대입한다.",
    "decisiveStep": "alpha*beta(alpha+beta) = 2*log_2 9 = log_2 81로 지수를 정리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-007 (RPM_ONLY): 근과 계수의 관계와 로그-지수 항등식(2^(log_2 81))을 결합한 문항으로 NO_ACTIVE_MAPPING"
    },
    "crossConceptKeys": [],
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
        "로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY"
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
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXPFUNC-TRANS",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-TRANS"
    ],
    "content": "함수 $y = 3^{x+1}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 후 $y$축에 대하여 대칭이동하였더니 함수 $y = 9 \\times \\left(\\frac{1}{3}\\right)^{x-1} + 2$의 그래프와 겹쳐졌다. 상수 $m, n$에 대하여 $m+n$의 값은?",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$-1$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "함수 $y = 3^{x+1}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동하면\n$$y = 3^{x - m + 1} + n$$\n이고, 이를 $y$축에 대하여 대칭이동하면 $x$ 대신 $-x$를 대입하므로\n$$y = 3^{-x - m + 1} + n = 3^{1-m} \\left(\\frac{1}{3}\\right)^x + n$$\n이다. 한편 목표 함수의 식을 정리하면\n$$y = 9 \\times \\left(\\frac{1}{3}\\right)^{x-1} + 2 = 9 \\times 3 \\times \\left(\\frac{1}{3}\\right)^x + 2 = 27\\left(\\frac{1}{3}\\right)^x + 2$$\n이다. 두 식이 같으므로 $3^{1-m} = 27 = 3^3$, $n = 2$에서 $1 - m = 3$, 즉 $m = -2$이다.\n\n\n따라서 $m + n = -2 + 2 = 0$이다. 정답은 ①이다.",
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
    "difficultyReason": "평행이동과 대칭이동의 순서 적용 및 지수식 계수 비교를 묻는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동과 y축 대칭이동을 순서대로 적용한 식 y=3^(1-m)(1/3)^x+n과 목표 식의 계수를 비교한다.",
    "decisiveStep": "평행이동 후 y축 대칭이동 순서를 정확히 적용해 3^(1-m)=27을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "H2-M1-RPM-014 (DIRECT_BINDING_GAP): 지수함수 그래프의 평행이동과 대칭이동 변환 문항"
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
        "대칭이동",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "BINDING_GAP"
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
    "conceptClusterKey": "H15-M1-02-COMMONLOG-DIFF",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMONLOG-DIFF"
    ],
    "content": "$10 < x < 1000$이고, $\\log\\sqrt[3]{x}$와 $\\log x^3$의 차가 정수일 때, 모든 실수 $x$의 곱이 $10^{\\frac{q}{p}}$이다. 이때 $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$79$",
      "$81$",
      "$82$",
      "$83$",
      "$85$"
    ],
    "answer": "④",
    "solution": "$10 < x < 1000$의 각 변에 상용로그를 취하면 $1 < \\log x < 3$이다.\n두 로그의 차는 $\\log x > 0$이므로\n$$\\log x^3 - \\log\\sqrt[3]{x} = 3\\log x - \\frac{1}{3}\\log x = \\frac{8}{3}\\log x$$\n이다. $1 < \\log x < 3$에서 $\\frac{8}{3} < \\frac{8}{3}\\log x < 8$이므로 $\\frac{8}{3}\\log x$가 정수가 되는 값은 $3, 4, 5, 6, 7$이다.\n따라서 가능한 $\\log x$의 값은\n$$\\log x = \\frac{9}{8}, \\; \\frac{12}{8}, \\; \\frac{15}{8}, \\; \\frac{18}{8}, \\; \\frac{21}{8}$$\n이고, 모든 실수 $x$의 곱은\n$$10^{\\frac{9}{8}} \\times 10^{\\frac{12}{8}} \\times 10^{\\frac{15}{8}} \\times 10^{\\frac{18}{8}} \\times 10^{\\frac{21}{8}} = 10^{\\frac{9+12+15+18+21}{8}} = 10^{\\frac{75}{8}}$$\n이다. $p = 8$, $q = 75$는 서로소인 자연수이므로 $p + q = 8 + 75 = 83$이다. 정답은 ④이다.",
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
    "difficultyReason": "상용로그의 차가 정수인 조건을 부등식 범위 내 정수 찾기로 해결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "1<log x<3 범위에서 (8/3)log x가 정수가 되는 값들을 모두 구해 모든 x의 곱을 계산한다.",
    "decisiveStep": "8/3 < (8/3)log x < 8 사이의 정수 3,4,5,6,7로부터 log x 값을 역산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 상용로그의 차가 정수인 조건을 부등식 범위에서 푸는 문항으로 NO_ACTIVE_MAPPING"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "합",
        "곱"
      ],
      "method": [
        "상용로그",
        "지수법칙"
      ],
      "condition": [
        "실수",
        "자연수",
        "서로소",
        "범위"
      ]
    },
    "hold": "RPM_ONLY"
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
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXPFUNC-ABS",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-ABS"
    ],
    "content": "함수 $y = 3^{|x-2|} + 5$의 그래프와 직선 $y = k$가 서로 다른 두 점에서 만나도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$k < 5$",
      "$k > 5$",
      "$k > 6$",
      "$5 < k < 6$",
      "$k \\ge 6$"
    ],
    "answer": "③",
    "solution": "$|x-2| \\ge 0$이고 밑이 $3 > 1$이므로 $3^{|x-2|} \\ge 3^0 = 1$이다.\n따라서 함수 $y = 3^{|x-2|} + 5$는 $x = 2$일 때 최솟값 $3^0 + 5 = 6$을 갖고, $x = 2$에 대하여 대칭이며 $x > 2$에서 증가하고 $x < 2$에서 감소한다.\n\n\n- $k < 6$이면 교점이 없다.\n- $k = 6$이면 $x = 2$에서 오직 한 점 $(2, 6)$에서 만난다.\n- $k > 6$이면 $|x-2| = \\log_3(k-5) > 0$이므로 $x = 2 \\pm \\log_3(k-5)$의 서로 다른 두 점에서 만난다.\n\n\n따라서 구하는 범위는 $k > 6$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 지수함수와 수평선의 교점 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_GRAPH",
      "elements": [
        "곡선 y=3^(|x-2|)+5 (x=2 대칭)",
        "최솟값 점 (2, 6)",
        "수평선 y=k (k>6) 두 교점 표시"
      ],
      "reason": "x=2에서 최솟값 6을 갖는 대칭 그래프와 직선 y=k의 교점 조건을 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 포함된 지수함수의 최솟값과 대칭성으로 교점 개수를 판정하는 문항이다.",
    "level": "중",
    "primaryMethod": "y=3^|x-2|+5의 최솟값 6과 x=2 대칭성을 이용해 직선 y=k와 두 점에서 만나는 범위 k>6을 구한다.",
    "decisiveStep": "꼭짓점 x=2에서 최솟값 6을 가지므로 k=6은 1점, k>6은 2점임을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-020 (DIRECT_BINDING_GAP): 절댓값 지수함수와 직선의 그래프 교점 개수 판정 문항"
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
        "지수함수",
        "대칭성",
        "교점"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "BINDING_GAP"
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
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-06-TRIG-QUADINEQ",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIG-QUADINEQ"
    ],
    "content": "모든 실수 $x$에 대하여 부등식\n$$x^2 - 2x\\cos\\left(\\frac{\\pi}{2}-\\theta\\right) - \\frac{\\sqrt{2}}{2}\\cos\\left(\\frac{\\pi}{2}+\\theta\\right) > 0$$\n이 성립하도록 하는 $\\theta$의 값의 범위가 $\\alpha < \\theta < \\beta$이다. $\\alpha + \\beta$의 값은? (단, $\\frac{\\pi}{2} < \\theta < \\pi$)",
    "choices": [
      "$\\frac{5}{4}\\pi$",
      "$\\frac{4}{3}\\pi$",
      "$\\frac{3}{2}\\pi$",
      "$\\frac{5}{3}\\pi$",
      "$\\frac{7}{4}\\pi$"
    ],
    "answer": "⑤",
    "solution": "삼각함수의 각 변환 공식에 의해 $\\cos\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta$, $\\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = -\\sin\\theta$이므로 주어진 부등식은\n$$x^2 - 2x\\sin\\theta + \\frac{\\sqrt{2}}{2}\\sin\\theta > 0$$\n이다. 모든 실수 $x$에 대하여 이 이차부등식이 성립하려면 판별식 $D < 0$이어야 한다.\n$$\\frac{D}{4} = \\sin^2\\theta - \\frac{\\sqrt{2}}{2}\\sin\\theta = \\sin\\theta\\left(\\sin\\theta - \\frac{\\sqrt{2}}{2}\\right) < 0$$\n따라서 $0 < \\sin\\theta < \\frac{\\sqrt{2}}{2}$이다. 주어진 범위 $\\frac{\\pi}{2} < \\theta < \\pi$에서 이를 풀면\n$$\\frac{3}{4}\\pi < \\theta < \\pi$$\n이므로 $\\alpha = \\frac{3}{4}\\pi$, $\\beta = \\pi$이다. 그러므로 $\\alpha + \\beta = \\frac{7}{4}\\pi$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "절대이차부등식 판별식 조건과 삼각부등식을 순차 결합하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "각 변환 후 모든 실수 x에 대한 이차부등식 판별식 D<0을 세워 삼각부등식 0<sin theta<sqrt(2)/2를 푼다.",
    "decisiveStep": "판별식 D/4 < 0에서 얻은 sin theta 범위를 pi/2 < theta < pi 조건과 교집합하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-035 (RPM_ONLY): 이차부등식 판별식과 삼각부등식을 결합한 문항으로 NO_ACTIVE_MAPPING"
    },
    "crossConceptKeys": [],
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
        "실수",
        "범위"
      ]
    },
    "hold": "RPM_ONLY"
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
    "conceptClusterKey": "H15-M1-05-RAY-OPP",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RAY-OPP"
    ],
    "content": "각 $2\\theta$를 나타내는 동경과 각 $6\\theta$를 나타내는 동경이 일직선 위에 있고 방향이 반대일 때, $\\tan\\left(\\theta - \\frac{7}{12}\\pi\\right)$의 값은? (단, $\\frac{\\pi}{2} < \\theta < \\pi$)",
    "choices": [
      "$\\frac{1}{3}$",
      "$\\frac{\\sqrt{3}}{3}$",
      "$1$",
      "$\\sqrt{3}$",
      "$-\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "두 동경이 일직선 위에 있고 방향이 반대이므로 두 각의 차는 $(2k+1)\\pi$ ($k$는 정수) 꼴이다.\n$$6\\theta - 2\\theta = 4\\theta = (2k+1)\\pi$$\n$\\frac{\\pi}{2} < \\theta < \\pi$에서 $2\\pi < 4\\theta < 4\\pi$이므로 홀수 $(2k+1)$은 $3$뿐이다.\n$$4\\theta = 3\\pi \\implies \\theta = \\frac{3}{4}\\pi$$\n따라서 구하는 값은\n$$\\tan\\left(\\frac{3}{4}\\pi - \\frac{7}{12}\\pi\\right) = \\tan\\frac{2\\pi}{12} = \\tan\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{3}$$\n이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경이 일직선 위에 있고 반대 방향일 때 각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "동경 2θ",
        "반대 방향 일직선 위 동경 6θ",
        "원점 대칭 표기"
      ],
      "reason": "두 동경의 차 6θ-2θ=(2k+1)π 관계를 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 동경의 반대 방향 일직선 조건과 특수각 탄젠트 계산을 연결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "방향이 반대인 두 동경의 차 4theta=(2k+1)pi에서 범위 내 theta=3pi/4를 구해 tan 값을 계산한다.",
    "decisiveStep": "2pi < 4theta < 4pi 조건으로 4theta=3pi를 유일 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
      "templateKey": "TPL_OPPOSITE_RAYS_GENERAL_ANGLE",
      "why": "H2-M1-RPM-029 (DIRECT_ACTIVE): 일직선 위 반대 방향 두 동경의 일반각 조건 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "일반각"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "일반각",
        "삼각함수"
      ],
      "condition": [
        "범위"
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
    "conceptClusterKey": "H15-M1-02-LOG-RECIP",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-RECIP"
    ],
    "content": "$1$이 아닌 양수 $x, y$에 대하여\n$$\\frac{1}{\\log_x 5} + \\frac{1}{\\log_{y^2} 25} - \\frac{1}{\\log_3 5} = \\log_5 12$$\n를 만족시키는 $xy$의 값은?",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "③",
    "solution": "밑변환 공식의 역수 성질을 각 항에 적용하면 다음과 같다.\n$$\\begin{aligned}\n\\frac{1}{\\log_x 5} &= \\log_5 x \\\\\n\\frac{1}{\\log_{y^2} 25} &= \\log_{25} y^2 = \\log_{5^2} y^2 = \\log_5 y \\\\\n\\frac{1}{\\log_3 5} &= \\log_5 3\n\\end{aligned}$$\n이를 주어진 식에 대입하면\n$$\\log_5 x + \\log_5 y - \\log_5 3 = \\log_5 12 \\implies \\log_5 \\frac{xy}{3} = \\log_5 12$$\n이므로 $\\frac{xy}{3} = 12$, 즉 $xy = 36$이다. 정답은 ③이다.",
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
    "difficultyReason": "밑과 진수 위치가 바뀐 로그의 역수 성질을 적용해 식을 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "밑변환 역수 성질로 모든 로그의 밑을 5로 통일한 뒤 합차를 하나로 묶어 xy를 구한다.",
    "decisiveStep": "log_(y^2) 25의 역수가 log_25(y^2)=log_5 y임을 정리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 밑변환 역수 성질로 밑을 5로 통일해 관계식을 푸는 문항"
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
    "hold": ""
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
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-06-TRIG-SET-ABS",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIG-SET-ABS"
    ],
    "content": "전체집합 $U = \\{\\theta \\mid 0 \\le \\theta < 2\\pi\\}$의 두 부분집합\n$$A = \\{\\theta \\mid |\\sin\\theta| - |\\cos\\theta| = \\sin\\theta - \\cos\\theta\\}$$\n$$B = \\left\\{\\theta \\;\\middle|\\; \\cos\\left(\\frac{\\pi}{2}-\\theta\\right) \\ge \\frac{\\sqrt{2}}{2}\\right\\}$$\n에 대하여 집합 $A \\cup B = \\{\\theta \\mid \\alpha \\le \\theta \\le \\beta \\text{ 또는 } \\theta = \\gamma\\}$이다. 이때 $\\alpha + \\beta + \\gamma$의 값은?",
    "choices": [
      "$2\\pi$",
      "$\\frac{23}{12}\\pi$",
      "$\\frac{9}{4}\\pi$",
      "$\\frac{25}{12}\\pi$",
      "$\\frac{13}{4}\\pi$"
    ],
    "answer": "①",
    "solution": "집합 $A$의 조건식을 정리하면 $|\\sin\\theta| - \\sin\\theta = |\\cos\\theta| - \\cos\\theta$이다. 사분면과 경계각에 따라 양변을 비교하면:\n- $0 \\le \\theta \\le \\frac{\\pi}{2}$: $\\sin\\theta \\ge 0, \\cos\\theta \\ge 0$이므로 $0 = 0$ (성립)\n- $\\frac{\\pi}{2} < \\theta < \\pi$: 좌변은 $0$, 우변은 $-2\\cos\\theta > 0$ (불성립)\n- $\\pi \\le \\theta \\le \\frac{3\\pi}{2}$: $\\sin\\theta \\le 0, \\cos\\theta \\le 0$이므로 $-2\\sin\\theta = -2\\cos\\theta \\implies \\sin\\theta = \\cos\\theta$, 즉 $\\theta = \\frac{5\\pi}{4}$만 성립\n- $\\frac{3\\pi}{2} < \\theta < 2\\pi$: 좌변은 $-2\\sin\\theta > 0$, 우변은 $0$ (불성립)\n\n\n따라서 $A = \\left[0, \\frac{\\pi}{2}\\right] \\cup \\left\\{\\frac{5\\pi}{4}\\right\\}$이다.\n한편 집합 $B$는 $\\cos\\left(\\frac{\\pi}{2}-\\theta\\right) = \\sin\\theta \\ge \\frac{\\sqrt{2}}{2}$이므로\n$$B = \\left[\\frac{\\pi}{4}, \\frac{3\\pi}{4}\\right]$$\n이다. 그러므로\n$$A \\cup B = \\left[0, \\frac{3\\pi}{4}\\right] \\cup \\left\\{\\frac{5\\pi}{4}\\right\\}$$\n이고 $\\alpha = 0$, $\\beta = \\frac{3\\pi}{4}$, $\\gamma = \\frac{5\\pi}{4}$이므로 $\\alpha + \\beta + \\gamma = 0 + \\frac{3\\pi}{4} + \\frac{5\\pi}{4} = 2\\pi$이다. 정답은 ①이다.",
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
    "difficultyReason": "절댓값 삼각방정식의 사분면별 분류와 삼각부등식 해집합의 합집합을 구하는 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "|sin theta|-sin theta = |cos theta|-cos theta를 사분면별 부호로 풀어 A를 구하고 B와 합집합한다.",
    "decisiveStep": "제3사분면에서 -2sin theta=-2cos theta로부터 고립점 5pi/4를 찾아내는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-035 (RPM_ONLY): 절댓값 삼각방정식과 삼각부등식의 해집합을 구하는 문항으로 NO_ACTIVE_MAPPING"
    },
    "crossConceptKeys": [],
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
        "삼각부등식",
        "합집합"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "RPM_ONLY"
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
    "conceptClusterKey": "H15-M1-05-CIRCLE-TRIG-DIFF",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-CIRCLE-TRIG-DIFF"
    ],
    "content": "원 $x^2 + y^2 = 10$ 위의 점 $\\mathrm{P}(x, y)$에 대하여 원점 $\\mathrm{O}$와 점 $\\mathrm{P}$를 지나는 동경 $\\mathrm{OP}$가 나타내는 각의 크기를 $\\theta$라 하자. $\\frac{y}{x} + \\frac{x}{y} = -\\frac{5}{2}$일 때, $\\sin\\theta - \\cos\\theta$의 값은? (단, 점 $\\mathrm{P}$는 제$4$사분면 위의 점이다.)",
    "choices": [
      "$\\frac{3\\sqrt{5}}{5}$",
      "$-\\frac{\\sqrt{5}}{5}$",
      "$-\\frac{2\\sqrt{5}}{5}$",
      "$-\\frac{\\sqrt{10}}{5}$",
      "$-\\frac{3\\sqrt{5}}{5}$"
    ],
    "answer": "⑤",
    "solution": "주어진 식을 통분하고 $x^2 + y^2 = 10$을 대입하면\n$$\\frac{y}{x} + \\frac{x}{y} = \\frac{x^2 + y^2}{xy} = \\frac{10}{xy} = -\\frac{5}{2} \\implies xy = -4$$\n이다. 원의 반지름의 길이가 $\\sqrt{10}$이므로 $\\cos\\theta = \\frac{x}{\\sqrt{10}}$, $\\sin\\theta = \\frac{y}{\\sqrt{10}}$이다. 따라서\n$$(\\sin\\theta - \\cos\\theta)^2 = \\frac{(y-x)^2}{10} = \\frac{x^2 + y^2 - 2xy}{10} = \\frac{10 - 2(-4)}{10} = \\frac{18}{10} = \\frac{9}{5}$$\n이다. 점 $\\mathrm{P}$가 제$4$사분면 위에 있으므로 $\\sin\\theta < 0$, $\\cos\\theta > 0$이어서 $\\sin\\theta - \\cos\\theta < 0$이다.\n$$\\sin\\theta - \\cos\\theta = -\\sqrt{\\frac{9}{5}} = -\\frac{3\\sqrt{5}}{5}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원 위의 점과 동경 각의 삼각함수 식 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "원 x^2+y^2=10 (반지름 sqrt(10))",
        "점 P(x, y)와 동경 OP (각 θ)"
      ],
      "reason": "원 위의 점 P(x, y)와 tanθ=y/x의 관계를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원 위 점의 삼각함수 정의와 곱셈 공식 변형, 사분면 부호 판정을 결합한 문항이다.",
    "level": "상",
    "primaryMethod": "y/x+x/y=-5/2와 x^2+y^2=10에서 xy=-4를 구한 뒤 제4사분면 부호로 sin theta - cos theta를 구한다.",
    "decisiveStep": "제4사분면에서 sin theta < 0, cos theta > 0이므로 sin theta - cos theta < 0임을 결정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): 원 위 점의 삼각함수 유리식 관계에서 xy와 사분면 부호로 sin-cos를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "원",
        "점",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "통분",
        "곱셈공식",
        "삼각함수"
      ],
      "condition": []
    },
    "hold": ""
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
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXPINEQ-PARAM",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPINEQ-PARAM"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $9^x + 4 \\times 3^x - 4 \\ge k(3^x - 1)$이 성립하도록 하는 상수 $k$의 값의 범위는?",
    "choices": [
      "$4 < k < 8$",
      "$4 \\le k \\le 8$",
      "$4 \\le k < 8$",
      "$k \\ge 4$",
      "$k \\le 8$"
    ],
    "answer": "②",
    "solution": "$t = 3^x$이라 하면 $t > 0$이고 주어진 부등식은\n$$t^2 + 4t - 4 - k(t - 1) \\ge 0$$\n이다. $u = t - 1$이라 두면 $u > -1$이고 $t = u + 1$을 대입해 정리하면\n$$(u+1)^2 + 4(u+1) - 4 - ku = u^2 + (6-k)u + 1 \\ge 0$$\n이다. $u$의 부호에 따라 경우를 나누면:\n\n\n- $u = 0$ ($t = 1$)일 때: $1 \\ge 0$이므로 모든 $k$에 대해 항상 성립한다.\n- $u > 0$ ($t > 1$)일 때: 양변을 $u$로 나누면 $k - 6 \\le u + \\frac{1}{u}$이다. 산술평균과 기하평균의 관계에 의해 $u + \\frac{1}{u} \\ge 2$ (등호는 $u=1$)이므로 $k - 6 \\le 2$, 즉 $k \\le 8$이어야 한다.\n- $-1 < u < 0$ ($0 < t < 1$)일 때: 양변을 $u$로 나누면 부등호 방향이 바뀌어 $k - 6 \\ge u + \\frac{1}{u}$이다. $-1 < u < 0$에서 $u + \\frac{1}{u} = -\\left(|u| + \\frac{1}{|u|}\\right) < -2$ (단, $u \\to -1^+$일 때 $-2$에 한없이 가까워짐)이므로 $k - 6 \\ge -2$, 즉 $k \\ge 4$이어야 한다.\n\n\n따라서 모든 실수 $x$에 대하여 부등식이 성립하기 위한 $k$의 범위는 $4 \\le k \\le 8$이다. 정답은 ②이다.",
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
    "difficultyReason": "치환 범위 제한(t>0) 아래 매개변수 부등식의 상하한을 산술기하평균으로 엄밀히 도출하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "u=3^x-1 (u>-1)로 치환해 u^2+(6-k)u+1>=0을 u>0과 -1<u<0으로 나누어 산술기하평균으로 k 범위를 구한다.",
    "decisiveStep": "u>0과 -1<u<0에서 부등호 방향이 반대로 바뀌어 k-6<=2와 k-6>=-2를 동시에 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-018 (RPM_ONLY): 치환을 이용한 지수부등식 절대부등식 조건 문항으로 NO_ACTIVE_MAPPING"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "지수부등식"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "치환",
        "경우분류",
        "산술기하평균"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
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
    "conceptClusterKey": "H15-M1-04-LOGINEQ-COMP",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOGINEQ-COMP"
    ],
    "content": "두 함수 $f(x) = \\log_{\\sqrt{2}} \\frac{x}{3}$, $g(x) = x^2 - 3x$에 대하여 연립부등식\n$$\\begin{cases} g(f(x)) < 0 \\\\ f(g(x) + 3) < c \\end{cases}$$\n를 만족시키는 정수 $x$의 개수가 $4$가 되도록 하는 자연수 $c$의 값은?",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "먼저 첫째 부등식 $g(f(x)) < 0$을 풀면 $f(x)(f(x)-3) < 0$이므로\n$$0 < \\log_{\\sqrt{2}} \\frac{x}{3} < 3$$\n이다. 밑이 $\\sqrt{2} > 1$이므로\n$$1 < \\frac{x}{3} < (\\sqrt{2})^3 = 2\\sqrt{2} \\implies 3 < x < 6\\sqrt{2}$$\n이다. $6\\sqrt{2} = \\sqrt{72} \\approx 8.485$이므로 첫째 부등식을 만족하는 정수 $x$의 후보는 $4, 5, 6, 7, 8$이다.\n\n\n한편 이 후보들에 대해 $g(x) + 3 = x^2 - 3x + 3 > 0$이므로 둘째 부등식의 로그는 항상 정의되며,\n$$\\log_{\\sqrt{2}} \\frac{x^2 - 3x + 3}{3} < c \\iff x^2 - 3x + 3 < 3 \\cdot (\\sqrt{2})^c$$\n이다. 각 정수 $x$에서의 좌변 $x^2 - 3x + 3$의 값은\n- $x = 4$: $16 - 12 + 3 = 7$\n- $x = 5$: $25 - 15 + 3 = 13$\n- $x = 6$: $36 - 18 + 3 = 21$\n- $x = 7$: $49 - 21 + 3 = 31$\n- $x = 8$: $64 - 24 + 3 = 43$\n\n\n정수해가 $4$개($x = 4, 5, 6, 7$)가 되려면 $31 < 3 \\cdot (\\sqrt{2})^c \\le 43$이어야 한다.\n- $c = 6$일 때: $3 \\cdot 8 = 24 < 31$ (해 $3$개)\n- $c = 7$일 때: $3 \\cdot 8\\sqrt{2} = 24\\sqrt{2} = \\sqrt{1152}$이고 $31^2 = 961 < 1152 < 1849 = 43^2$이므로 $31 < 24\\sqrt{2} < 43$ (해 $4$개)\n- $c = 8$일 때: $3 \\cdot 16 = 48 > 43$ (해 $5$개)\n\n\n따라서 구하는 자연수 $c$는 $7$이다. 정답은 ①이다.",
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
    "difficultyReason": "합성함수 연립부등식에서 정수 후보를 좁힌 뒤 무리수 근사 비교로 자연수 c를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "첫째 합성부등식에서 정수 후보 4,5,6,7,8을 구한 뒤 둘째 부등식을 만족하는 정수가 4개가 되도록 c를 결정한다.",
    "decisiveStep": "31 < 3*(sqrt(2))^c <= 43 조건을 제곱 비교로 판별해 c=7을 찾는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): 로그부등식과 이차함수의 연립·진수 조건 교집합 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "이차함수",
        "연립부등식"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "합성함수",
        "로그부등식",
        "대소비교"
      ],
      "condition": [
        "정수",
        "자연수"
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXPFUNC-TRI-AREA",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPFUNC-TRI-AREA"
    ],
    "content": "함수 $y = \\left(\\frac{1}{4}\\right)^x$의 그래프 위의 점 $\\mathrm{A}$를 지나는 직선이 함수 $y = \\left(\\frac{1}{2}\\right)^x$의 그래프와 만나는 점을 $\\mathrm{B}$, $x$축과 만나는 점을 $\\mathrm{C}$라 하고, 점 $\\mathrm{B}$를 지나고 $x$축에 평행한 직선이 곡선 $y = \\left(\\frac{1}{4}\\right)^x$과 만나는 점을 $\\mathrm{D}$라 하자. $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 3 : 1$이고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}}$일 때, 삼각형 $\\mathrm{ABD}$의 넓이는? (단, 점 $\\mathrm{B}$의 $y$좌표는 $1$보다 크다.)",
    "choices": [
      "$12$",
      "$24$",
      "$36$",
      "$48$",
      "$64$"
    ],
    "answer": "④",
    "solution": "점 $\\mathrm{B}$의 $x$좌표를 $t$라 하면 $\\mathrm{B}(t, 2^{-t})$이고 $y_B = 2^{-t} > 1$이므로 $t < 0$이다.\n점 $\\mathrm{D}$는 $\\mathrm{B}$와 $y$좌표가 같고 곡선 $y = 4^{-x}$ 위에 있으므로\n$$4^{-x_D} = 2^{-t} \\implies 2^{-2x_D} = 2^{-t} \\implies x_D = \\frac{t}{2}$$\n이다. 한편 세 점 $\\mathrm{A, B, C}$가 한 직선 위에 있고 $\\mathrm{C}$는 $x$축 위의 점이므로 $y$좌표의 차의 비도 $\\overline{\\mathrm{AB}} : \\overline{\\mathrm{BC}} = 3 : 1$이다. 즉 $(y_A - y_B) : y_B = 3 : 1$이므로 $y_A = 4y_B = 2^{2-t}$이다.\n점 $\\mathrm{A}$가 곡선 $y = 4^{-x}$ 위에 있으므로\n$$4^{-x_A} = 2^{2-t} \\implies 2^{-2x_A} = 2^{2-t} \\implies x_A = \\frac{t - 2}{2}$$\n이다. 이제 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{AD}}$에서 $\\overline{\\mathrm{AB}}^2 = \\overline{\\mathrm{AD}}^2$을 이용하면 ($y_B = y_D$)\n\n\n$$\\begin{aligned}\n\\overline{\\mathrm{AB}}^2 &= \\left(\\frac{t-2}{2} - t\\right)^2 + (y_A - y_B)^2 = \\frac{(t+2)^2}{4} + (y_A - y_B)^2 \\\\\n\\overline{\\mathrm{AD}}^2 &= \\left(\\frac{t}{2} - \\frac{t-2}{2}\\right)^2 + (y_A - y_B)^2 = 1 + (y_A - y_B)^2\n\\end{aligned}$$\n\n\n이므로 $\\frac{(t+2)^2}{4} = 1 \\implies (t+2)^2 = 4$에서 $t = 0$ 또는 $t = -4$이다. $t < 0$이므로 $t = -4$이다.\n\n\n따라서 $\\mathrm{A}(-3, 64)$, $\\mathrm{B}(-4, 16)$, $\\mathrm{D}(-2, 16)$이므로 $\\overline{\\mathrm{BD}} = 2$이고 높이는 $64 - 16 = 48$이다.\n$$\\triangle\\mathrm{ABD} = \\frac{1}{2} \\times 2 \\times 48 = 48$$\n정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 지수곡선과 직선의 내분점·평행선 조건으로 x좌표 차이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=(1/4)^x, y=(1/2)^x",
        "직선과 교점 A, B 및 x축 교점 C",
        "점 B 지나고 x축에 평행한 직선과 교점 D"
      ],
      "reason": "점 A, B의 y좌표 비와 평행선 교점 D의 좌표를 그래프에서 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 지수곡선 위 점의 좌표 설정, 선분 내분비, 거리 등식 AB=AD를 결합한 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "B(t, 2^(-t))로 두고 AB:BC=3:1에서 y_A=4y_B를 얻어 A, D 좌표를 표현한 뒤 AB=AD로 t=-4를 구한다.",
    "decisiveStep": "y_A-y_B가 양변에서 소거되어 (t+2)^2/4 = 1로 단순화되는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-020 (DIRECT_BINDING_GAP): 두 지수함수 그래프와 직선의 교점·좌표 기반 도형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "given": [
        "지수함수",
        "직선",
        "삼각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "내분",
        "거리",
        "지수법칙"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "BINDING_GAP"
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
    "conceptClusterKey": "H15-M1-04-LOGFUNC-LINE",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOGFUNC-LINE"
    ],
    "content": "기울기가 $-1$인 직선 $l$이 곡선 $y = \\log_3 x$와 만나는 점을 $\\mathrm{A}(a, b)$, 곡선 $y = \\log_9(x+3)$과 만나는 점을 $\\mathrm{B}(c, d)$라 하자. $\\overline{\\mathrm{AB}} = \\sqrt{2}$일 때, $a+c$의 값은? (단, $1 < a < c$)",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "③",
    "solution": "직선 $l$의 기울기가 $-1$이고 $a < c$이며 $\\overline{\\mathrm{AB}} = \\sqrt{2}$이므로\n$$c - a = 1, \\quad d = b - 1$$\n이다. 점 $\\mathrm{A}$, $\\mathrm{B}$가 각각 두 로그곡선 위에 있으므로\n$$b = \\log_3 a, \\quad d = \\log_9(c+3) = \\frac{1}{2}\\log_3(c+3)$$\n이다. $d = b - 1$에 대입하면\n$$\\begin{aligned}\n\\frac{1}{2}\\log_3(c+3) &= \\log_3 a - 1 \\\\\n\\log_3(c+3) &= 2\\log_3 a - 2 = \\log_3 \\frac{a^2}{9} \\\\\nc + 3 &= \\frac{a^2}{9}\n\\end{aligned}$$\n여기에 $c = a + 1$을 대입하면\n$$a + 4 = \\frac{a^2}{9} \\implies a^2 - 9a - 36 = 0 \\implies (a - 12)(a + 3) = 0$$\n이다. $a > 1$이므로 $a = 12$, $c = 13$이다. 따라서 $a + c = 12 + 13 = 25$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 -1인 직선과 두 로그곡선 교점 거리로 좌표를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_3(x), y=log_9(x+3)",
        "기울기 -1 직선 l과 교점 A(a,b), B(c,d)",
        "직각이등변삼각형 (밑변 1, 높이 1, 빗변 sqrt(2))"
      ],
      "reason": "기울기 -1과 거리 sqrt(2)로부터 c-a=1, d=b-1임을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "기울기 -1인 직선 위 두 점의 좌표 차와 밑변환 로그방정식을 결합한 중상위 문항이다.",
    "level": "상",
    "primaryMethod": "기울기 -1과 거리 sqrt(2)로부터 c=a+1, d=b-1을 얻어 로그 방정식을 이차방정식으로 푼다.",
    "decisiveStep": "log_9(c+3)=(1/2)log_3(c+3)을 이용해 c+3=a^2/9 관계식을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 두 로그함수 그래프와 직선의 교점 좌표 관계 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "교점"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "밑변환",
        "이차방정식"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-02-LOGEQ-QUAD",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-02-LOGEQ-QUAD"
    ],
    "content": "방정식 $(\\log_2 2x)(\\log_4 8x) = 4$를 만족시키는 모든 실수 $x$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{1}{32}, 2$",
    "solution": "진수 조건에 의해 $x > 0$이다. $u = \\log_2 x$라 두면\n$$\\begin{aligned}\n\\log_2 2x &= 1 + \\log_2 x = u + 1 \\\\\n\\log_4 8x &= \\frac{\\log_2 8x}{\\log_2 4} = \\frac{3 + \\log_2 x}{2} = \\frac{u + 3}{2}\n\\end{aligned}$$\n이다. 주어진 방정식에 대입하면\n$$\\begin{aligned}\n(u + 1) \\cdot \\frac{u + 3}{2} &= 4 \\\\\n(u + 1)(u + 3) &= 8 \\\\\nu^2 + 4u - 5 &= 0 \\\\\n(u + 5)(u - 1) &= 0\n\\end{aligned}$$\n이므로 $u = -5$ 또는 $u = 1$이다. 따라서 $\\log_2 x = -5$ 또는 $\\log_2 x = 1$에서\n$$x = 2^{-5} = \\frac{1}{32} \\text{ 또는 } x = 2^1 = 2$$\n이다.",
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
    "difficultyReason": "밑이 다른 로그의 곱을 치환해 이차방정식으로 푸는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "u=log_2 x로 치환하고 log_4 8x를 밑 2로 변환해 이차방정식 (u+1)(u+3)=8을 푼다.",
    "decisiveStep": "밑변환으로 (u+1)(u+3)/2=4를 얻어 u=-5, 1을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-024 (RPM_ONLY): 치환을 이용한 로그방정식 풀이 문항으로 NO_ACTIVE_MAPPING"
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
        "밑변환",
        "치환",
        "이차방정식"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG-QUAD-MAXMIN",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-QUAD-MAXMIN"
    ],
    "content": "실수 $k$에 대하여 함수\n$$f(x) = \\cos^2\\left(x - \\frac{5}{6}\\pi\\right) - \\cos\\left(x - \\frac{\\pi}{3}\\right) + k$$\n의 최댓값이 $5$, 최솟값이 $m$일 때, $m$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{11}{4}$",
    "solution": "$t = x - \\frac{\\pi}{3}$이라 치환하면 $x - \\frac{5}{6}\\pi = t - \\frac{\\pi}{2}$이므로\n$$\\cos\\left(t - \\frac{\\pi}{2}\\right) = \\sin t \\implies \\cos^2\\left(x - \\frac{5}{6}\\pi\\right) = \\sin^2 t = 1 - \\cos^2 t$$\n이다. 다시 $u = \\cos t$라 두면 $-1 \\le u \\le 1$이고 함수는\n$$f(x) = 1 - u^2 - u + k = -\\left(u + \\frac{1}{2}\\right)^2 + k + \\frac{5}{4}$$\n이다. $-1 \\le u \\le 1$에서 꼭짓점 $u = -\\frac{1}{2}$이 구간에 포함되므로 최댓값은 $k + \\frac{5}{4}$이고, 최솟값은 $u = 1$일 때 $k + \\frac{5}{4} - \\frac{9}{4} = k - 1$이다.\n\n\n최댓값이 $5$이므로 $k + \\frac{5}{4} = 5 \\implies k = \\frac{15}{4}$이고, 따라서 최솟값은\n$$m = \\frac{15}{4} - 1 = \\frac{11}{4}$$\n이다.",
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
    "difficultyReason": "평행이동된 두 삼각함수의 위상 차 pi/2를 이용해 이차함수 최대·최소로 푸는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "t=x-pi/3으로 치환해 cos(t-pi/2)=sin t를 적용한 뒤 u=cos t의 제한 범위 이차함수 최대·최소를 구한다.",
    "decisiveStep": "각도 차가 pi/2임을 파악해 sin^2 t = 1 - cos^2 t로 단일 삼각함수로 통일하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "H2-M1-RPM-042 (DIRECT_BINDING_GAP): 치환된 삼각함수의 제한 범위 이차함수 최대·최소 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "치환",
        "삼각함수의성질",
        "완전제곱식"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-EXPLOG-TRAPEZOID",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-EXPLOG-TRAPEZOID"
    ],
    "content": "$1$보다 큰 상수 $a$에 대하여 직선 $y = -x + 7$이 두 곡선 $y = a^x$, $y = \\log_a x$와 제$1$사분면에서 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 함수 $y = a^x$의 그래프와 $y$축의 교점을 $\\mathrm{C}$, 함수 $y = \\log_a x$의 그래프와 $x$축의 교점을 $\\mathrm{D}$라 하고 사각형 $\\mathrm{ACDB}$의 넓이가 $18$일 때, 다음 물음에 답하시오.\n\n\n(1) 선분 $\\mathrm{AB}$의 길이를 구하시오. [3점]\n\n\n(2) 점 $\\mathrm{A}$의 좌표와 상수 $a$의 값을 각각 구하시오. [4점]",
    "choices": [],
    "answer": "(1) $5\\sqrt{2}$, (2) $\\mathrm{A}(1, 6)$, $a = 6$",
    "solution": "(1) 두 함수 $y = a^x$와 $y = \\log_a x$는 서로 역함수이므로 그래프는 직선 $y = x$에 대하여 대칭이다. 직선 $y = -x + 7$ 또한 직선 $y = x$에 대하여 대칭이므로 두 교점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $y = x$에 대하여 대칭이다.\n점 $\\mathrm{A}$의 좌표를 $(p, 7-p)$라 하면 $\\mathrm{B}(7-p, p)$이고, $a > 1$이므로 제$1$사분면 교점에서 $p < 7-p$ (즉 $0 < p < \\frac{7}{2}$)이다.\n또한 $\\mathrm{C}(0, 1)$, $\\mathrm{D}(1, 0)$이므로 직선 $\\mathrm{CD}$의 방정식은 $x + y = 1$이고 $\\overline{\\mathrm{CD}} = \\sqrt{2}$이며, 직선 $\\mathrm{AB}$의 방정식은 $x + y = 7$이므로 사각형 $\\mathrm{ACDB}$는 두 밑변 $\\mathrm{CD}$, $\\mathrm{AB}$가 평행한 사다리꼴이다.\n두 평행선 $x + y = 1$과 $x + y = 7$ 사이의 거리(사다리꼴의 높이)는\n$$h = \\frac{|7 - 1|}{\\sqrt{1^2 + 1^2}} = \\frac{6}{\\sqrt{2}} = 3\\sqrt{2}$$\n이다. 사각형 $\\mathrm{ACDB}$의 넓이가 $18$이므로\n$$\\frac{1}{2}\\left(\\overline{\\mathrm{AB}} + \\sqrt{2}\\right) \\times 3\\sqrt{2} = 18 \\implies \\overline{\\mathrm{AB}} + \\sqrt{2} = 6\\sqrt{2} \\implies \\overline{\\mathrm{AB}} = 5\\sqrt{2}$$\n이다.\n\n\n(2) $\\mathrm{A}(p, 7-p)$, $\\mathrm{B}(7-p, p)$에서 $\\overline{\\mathrm{AB}} = (7 - 2p)\\sqrt{2} = 5\\sqrt{2}$이므로\n$$7 - 2p = 5 \\implies p = 1$$\n이다. 따라서 $\\mathrm{A}(1, 6)$이고 점 $\\mathrm{A}$가 곡선 $y = a^x$ 위의 점이므로\n$$a^1 = 6 \\implies a = 6$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그 역함수 곡선과 직선의 교점 및 선분 길이 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=a^x, y=log_a(x) (y=x 대칭)",
        "직선 y=-x+7과 교점 A, B",
        "절편 C(0,1), D(1,0) 및 사다리꼴 ACDB 표시"
      ],
      "reason": "직선 y=-x+7과 대칭축 y=x의 수직 관계 및 사다리꼴 구조를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 대칭성, 평행선 사이 거리, 사다리꼴 넓이를 결합해 단계별로 푸는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "역함수 대칭성과 평행선 거리 h=3sqrt(2)를 이용해 사다리꼴 ACDB 넓이 식에서 선분 AB의 길이와 A 좌표, a를 구한다.",
    "decisiveStep": "직선 AB와 직선 CD가 기울기 -1로 평행한 사다리꼴임을 파악해 높이 3sqrt(2)로 AB 길이를 바로 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 역함수 관계 지수·로그함수 그래프와 직선의 교점·넓이 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "직선",
        "사각형"
      ],
      "goal": [
        "길이",
        "좌표",
        "매개변수"
      ],
      "method": [
        "역함수",
        "대칭성",
        "사다리꼴",
        "거리"
      ],
      "condition": [
        "범위"
      ]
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
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-COS-SHIFT-VAL",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-COS-SHIFT-VAL"
    ],
    "content": "함수 $y = a\\cos bx$의 그래프를 $x$축의 방향으로 $\\frac{\\pi}{4}$만큼, $y$축의 방향으로 $3$만큼 평행이동한 그래프를 나타내는 함수를 $y = f(x)$라 하자. 함수 $f(x)$의 주기가 $6\\pi$이고 최댓값이 $5$일 때, $f\\left(\\frac{5}{4}\\pi\\right)$의 값을 구하시오. (단, $a, b$는 양의 상수이다.)",
    "choices": [],
    "answer": "$4$",
    "solution": "함수 $y = a\\cos bx$의 그래프를 $x$축의 방향으로 $\\frac{\\pi}{4}$만큼, $y$축의 방향으로 $3$만큼 평행이동한 함수의 식은\n$$f(x) = a\\cos b\\left(x - \\frac{\\pi}{4}\\right) + 3$$\n이다. $a > 0$, $b > 0$이고 주기가 $6\\pi$, 최댓값이 $5$이므로\n$$\\begin{aligned}\n\\frac{2\\pi}{b} = 6\\pi &\\implies b = \\frac{1}{3} \\\\\na + 3 = 5 &\\implies a = 2\n\\end{aligned}$$\n이다. 따라서 $f(x) = 2\\cos\\left\\{\\frac{1}{3}\\left(x - \\frac{\\pi}{4}\\right)\\right\\} + 3$이므로\n$$f\\left(\\frac{5}{4}\\pi\\right) = 2\\cos\\left\\{\\frac{1}{3}\\left(\\frac{5}{4}\\pi - \\frac{\\pi}{4}\\right)\\right\\} + 3 = 2\\cos\\frac{\\pi}{3} + 3 = 2 \\times \\frac{1}{2} + 3 = 4$$\n이다.",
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
    "difficultyReason": "삼각함수 평행이동과 주기·최댓값 조건에서 식을 확정해 함숫값을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동 식 f(x)=a*cos b(x-pi/4)+3에서 주기와 최댓값으로 a, b를 구한 뒤 f(5pi/4)를 계산한다.",
    "decisiveStep": "주기 2pi/b=6pi와 최댓값 a+3=5에서 a=2, b=1/3을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "H2-M1-RPM-040 (DIRECT_BINDING_GAP): 삼각함수의 평행이동과 주기·최댓값 조건으로 식을 결정하는 문항"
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
    "hold": "BINDING_GAP"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-RATIONAL-SET",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-RATIONAL-SET"
    ],
    "content": "$2 \\le a \\le 100$인 자연수 $a$와 유리수 $b$에 대하여 집합\n$$\\left\\{\\log_a b \\;\\middle|\\; \\frac{1}{a^2} \\le b \\le a^2\\right\\}$$\n의 원소 중 유리수의 개수를 $f(a)$라 하자. $f(a) \\ge 9$를 만족시키는 자연수 $a$의 개수를 구하시오.",
    "choices": [],
    "answer": "$12$",
    "solution": "$a$를 소인수분해하여 $a = p_1^{e_1} p_2^{e_2} \\cdots p_m^{e_m}$이라 하고, 지수들의 최대공약수를 $g = \\gcd(e_1, e_2, \\ldots, e_m)$이라 하자. 그러면 $a = c^g$ ($c$는 더 이상 거듭제곱으로 묶이지 않는 $2$ 이상의 자연수)로 나타낼 수 있다.\n\n\n유리수 $b$에 대하여 $\\log_a b = r$가 유리수이면 $b = a^r = c^{gr}$이 유리수이어야 하고, $c$가 거듭제곱수가 아니므로 $gr = k$ ($k$는 정수), 즉 $r = \\frac{k}{g}$ 꼴이어야 한다. (반대로 $r = \\frac{k}{g}$이면 $b = c^k$는 유리수이다.)\n\n\n조건 $\\frac{1}{a^2} \\le b \\le a^2$ ($a > 1$)에 로그를 취하면\n$$-2 \\le \\log_a b \\le 2 \\implies -2 \\le \\frac{k}{g} \\le 2 \\implies -2g \\le k \\le 2g$$\n이므로 가능한 정수 $k$의 개수, 즉 유리수 원소의 개수는\n$$f(a) = 2g - (-2g) + 1 = 4g + 1$$\n이다. $f(a) \\ge 9$이려면 $4g + 1 \\ge 9 \\implies g \\ge 2$이어야 하므로 $a$는 $2$ 이상인 거듭제곱으로 표현되는 완전거듭제곱수이어야 한다.\n\n\n$2 \\le a \\le 100$인 완전거듭제곱수를 모두 나열하면:\n- 제곱수($g$가 $2$의 배수): $2^2=4, 3^2=9, 4^2=16, 5^2=25, 6^2=36, 7^2=49, 8^2=64, 9^2=81, 10^2=100$ ($9$개)\n- 제곱수가 아닌 세제곱수·다섯제곱수: $2^3=8, 3^3=27, 2^5=32$ ($3$개)\n\n\n따라서 구하는 자연수 $a$의 개수는 $9 + 3 = 12$개이다.",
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
    "difficultyReason": "소인수 지수의 최대공약수와 유리수 조건을 결합해 완전거듭제곱수를 분류해야 하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "a=c^g (g=gcd)로 표현해 log_a b가 유리수일 조건 r=k/g를 도출하고 f(a)=4g+1>=9에서 완전거듭제곱수를 센다.",
    "decisiveStep": "a=c^g일 때 b=c^(gr)이 유리수일 필요충분조건이 gr in Z임을 파악해 f(a)=4g+1을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-007 (RPM_ONLY): 로그와 지수 관계를 이용해 log_a b가 유리수인 원소 개수를 세는 문항으로 NO_ACTIVE_MAPPING"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "given": [
        "집합",
        "로그"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "소인수분해",
        "최대공약수",
        "로그"
      ],
      "condition": [
        "자연수",
        "유리수",
        "범위"
      ]
    },
    "hold": "RPM_ONLY"
  }
];
