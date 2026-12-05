/* 22_순천고_1학기_중간_고2_수학I_유사2 */
window.examTitle = "22_순천고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "22_순천고_1학기_중간_고2_수학I_유사2";
window.examMeta = {
  "stem": "22_순천고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/22_순천고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-25",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RATIONAL-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RATIONAL-EXP"
    ],
    "content": "$(5^{-\\frac{2}{3}})^3 \\times \\sqrt[3]{5} \\div 5^{\\frac{1}{6}}$의 값은? [3.3점]",
    "choices": [
      "$5^{-\\frac{11}{6}}$",
      "$5^{-\\frac{3}{2}}$",
      "$5^{-\\frac{5}{6}}$",
      "$5^{\\frac{1}{6}}$",
      "$5^{\\frac{11}{6}}$"
    ],
    "answer": "①",
    "solution": "모든 항을 밑 $5$의 유리수 지수로 고쳐 지수법칙을 적용하면\n\n\n$$\\begin{aligned} (5^{-\\frac{2}{3}})^3 \\times \\sqrt[3]{5} \\div 5^{\\frac{1}{6}} &= 5^{-2} \\times 5^{\\frac{1}{3}} \\div 5^{\\frac{1}{6}} \\ &= 5^{-2 + \\frac{1}{3} - \\frac{1}{6}} \\ &= 5^{-\\frac{11}{6}} \\end{aligned}$$\n\n\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 지수법칙을 직접 적용해 밑이 같은 거듭제곱을 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "모든 항을 밑 5의 유리수 지수로 고쳐 지수법칙으로 지수를 덧셈·뺄셈한다.",
    "decisiveStep": "5^(-2 + 1/3 - 1/6) = 5^(-11/6)을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "유리수 지수로 통일해 지수법칙으로 식의 값을 계산하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "지수"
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
    "id": 2,
    "sourceQid": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-CALC",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-CALC"
    ],
    "content": "$\\log_7 \\sqrt{3} + 4\\log_7 \\frac{1}{7} - \\log_7 \\sqrt{21}$의 값은? [3.7점]",
    "choices": [
      "$-\\frac{11}{2}$",
      "$-5$",
      "$-\\frac{9}{2}$",
      "$-4$",
      "$-\\frac{7}{2}$"
    ],
    "answer": "③",
    "solution": "로그의 성질을 적용하면\n\n\n$$\\begin{aligned} \\log_7 \\sqrt{3} + 4\\log_7 \\frac{1}{7} - \\log_7 \\sqrt{21} &= \\frac{1}{2}\\log_7 3 + 4(-1) - \\frac{1}{2}\\log_7 21 \\ &= \\frac{1}{2}\\log_7 \\frac{3}{21} - 4 \\ &= \\frac{1}{2}\\log_7 \\frac{1}{7} - 4 \\ &= -\\frac{1}{2} - 4 = -\\frac{9}{2} \\end{aligned}$$\n\n\n이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 거듭제곱과 뺄셈 성질을 적용해 값을 구하는 기초 연산 문항이다.",
    "level": "하",
    "primaryMethod": "무리수 진수 로그항을 1/2 log_7(3/21) = -1/2로 묶고 상수항 4 log_7(1/7) = -4와 합산한다.",
    "decisiveStep": "1/2 log_7(1/7) - 4 = -1/2 - 4 = -9/2를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "로그의 거듭제곱과 합·차 성질을 적용해 값을 계산하는 문항이다."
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
        "로그",
        "대입"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-COMP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-COMP"
    ],
    "content": "세 수 $\\sqrt[3]{\\sqrt{90}}$, $\\sqrt[3]{9}$, $\\sqrt{5}$의 대소 관계를 바르게 나타낸 것은? [3.4점]",
    "choices": [
      "$\\sqrt[3]{9} < \\sqrt[3]{\\sqrt{90}} < \\sqrt{5}$",
      "$\\sqrt[3]{9} < \\sqrt{5} < \\sqrt[3]{\\sqrt{90}}$",
      "$\\sqrt[3]{\\sqrt{90}} < \\sqrt[3]{9} < \\sqrt{5}$",
      "$\\sqrt{5} < \\sqrt[3]{9} < \\sqrt[3]{\\sqrt{90}}$",
      "$\\sqrt{5} < \\sqrt[3]{\\sqrt{90}} < \\sqrt[3]{9}$"
    ],
    "answer": "①",
    "solution": "세 수를 모두 지수의 분모가 $6$인 거듭제곱으로 통일하면\n\n\n$$\\begin{aligned} \\sqrt[3]{\\sqrt{90}} &= 90^{\\frac{1}{6}} \\ \\sqrt[3]{9} &= (9^2)^{\\frac{1}{6}} = 81^{\\frac{1}{6}} \\ \\sqrt{5} &= (5^3)^{\\frac{1}{6}} = 125^{\\frac{1}{6}} \\end{aligned}$$\n\n\n이다. $81 < 90 < 125$이므로 $\\sqrt[3]{9} < \\sqrt[3]{\\sqrt{90}} < \\sqrt{5}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 거듭제곱근을 같은 지수로 통일해 밑의 크기를 비교하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "세 거듭제곱근의 지수를 분모 6으로 통일해 81^(1/6), 90^(1/6), 125^(1/6)의 밑을 비교한다.",
    "decisiveStep": "81 < 90 < 125에서 cbrt(9) < cbrt(sqrt(90)) < sqrt(5)를 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근의 지수를 통분해 대소를 비교하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "대소비교"
      ],
      "method": [
        "지수법칙",
        "대소비교"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-03-EXP-PROP",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-EXP-PROP"
    ],
    "content": "다음 중 함수 $y = 2^{x-3} + 6$의 그래프에 대한 설명으로 옳지 않은 것은? [3.5점]",
    "choices": [
      "정의역은 실수 전체의 집합이다.",
      "그래프의 점근선은 직선 $x = 6$이다.",
      "치역은 ${y \\mid y > 6}$이다.",
      "$x$의 값이 증가하면 $y$의 값도 증가한다.",
      "그래프는 함수 $y = 2^x$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $6$만큼 평행이동한 것이다."
    ],
    "answer": "②",
    "solution": "함수 $y = 2^{x-3} + 6$의 그래프는 $y = 2^x$의 그래프를 $x$축의 방향으로 $3$만큼, $y$축의 방향으로 $6$만큼 평행이동한 것이다.\n\n\n따라서 정의역은 실수 전체의 집합, 치역은 ${y \\mid y > 6}$이고 밑 $2 > 1$이므로 증가함수이며, 점근선은 직선 $y = 6$이다.\n\n\n그러므로 점근선이 $x = 6$이라는 ②가 옳지 않다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수함수의 기본 성질과 점근선 방정식을 확인하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "y=2^(x-3)+6의 평행이동 정보로 정의역, 치역, 증가성, 점근선 y=6을 판별한다.",
    "decisiveStep": "점근선이 x=6이 아니라 y=6임을 찾아내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동·점근선"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "지수함수의 정의역·치역·점근선·평행이동 성질을 판별하는 기초 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수"
      ],
      "goal": [
        "점근선"
      ],
      "method": [
        "평행이동"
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
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 3.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG-INEQ-BASE",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ-BASE"
    ],
    "content": "부등식 $\\log_{\\frac{1}{5}} x > 2$를 풀면? [3.8점]",
    "choices": [
      "$0 < x < \\frac{1}{25}$",
      "$x < \\frac{1}{25}$",
      "$x > \\frac{1}{25}$",
      "$0 < x < \\frac{1}{10}$",
      "$x < \\frac{1}{10}$"
    ],
    "answer": "①",
    "solution": "진수 조건에서 $x > 0$이다.\n\n\n밑 $\\frac{1}{5}$이 $0 < \\frac{1}{5} < 1$이므로 부등호 방향이 바뀌어\n\n\n$$x < \\left(\\frac{1}{5}\\right)^2 = \\frac{1}{25}$$\n\n\n이다. 진수 조건과 합치면 $0 < x < \\frac{1}{25}$이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건과 1보다 작은 밑의 부등호 반전을 동시에 확인하는 기초 로그부등식 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 x>0과 밑 1/5<1에 따른 부등호 반전을 함께 적용해 0<x<1/25를 구한다.",
    "decisiveStep": "진수 조건 x>0을 빠뜨리지 않고 x<(1/5)^2과 교집합을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "기본 로그부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "밑이 0과 1 사이인 로그부등식의 해를 구하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "로그부등식"
      ],
      "condition": [
        "진수조건"
      ]
    },
    "hold": "RPM_ONLY"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-QUAD-SIGN",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-QUAD-SIGN"
    ],
    "content": "부등식 $\\sin\\theta < 0$, $\\cos\\theta < 0$을 모두 만족시키는 크기가 $\\theta$인 각은 제몇 사분면의 각인가? [3.6점]",
    "choices": [
      "제$1$사분면",
      "제$2$사분면",
      "제$3$사분면",
      "제$4$사분면",
      "존재하지 않음"
    ],
    "answer": "③",
    "solution": "$\\sin\\theta < 0$인 각은 제$3$사분면 또는 제$4$사분면의 각이고,\n\n\n$\\cos\\theta < 0$인 각은 제$2$사분면 또는 제$3$사분면의 각이다.\n\n\n두 조건을 모두 만족시키는 사분면은 제$3$사분면이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인과 코사인의 사분면별 부호를 바로 판정하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "sin theta < 0과 cos theta < 0이 동시에 성립하는 사분면이 제3사분면임을 판별한다.",
    "decisiveStep": "사인과 코사인이 모두 음수인 사분면을 제3사분면으로 특정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "삼각함수 부호 조건으로 사분면을 판정하는 기초 문항이다."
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
        "사분면"
      ],
      "method": [
        "사분면"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "다음 <보기> 중 옳은 것의 개수는? [4.0점]\n\n\n<보기> ㄱ. $125$의 세제곱근 중 실수인 것은 $\\sqrt[3]{125}$뿐이다. ㄴ. $n$이 짝수일 때, $x^n = 7$을 만족시키는 실수 $x$는 $2$개이다. ㄷ. $-8$의 세제곱근 중 실수인 것은 $-2$이다. ㄹ. $n$이 짝수일 때, $\\sqrt[n]{(-7)^n} = 7$이다. ㅁ. $81$의 네제곱근 중 실수인 것은 $\\pm\\sqrt[4]{81}$이다.",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "⑤",
    "solution": "각 보기의 참·거짓을 판별하면 다음과 같다.\n\n\n* ㄱ. $125$의 세제곱근 중 실수인 것은 $\\sqrt[3]{125} = 5$ $1$개뿐이다. (참)\n* ㄴ. $n$이 짝수이고 $7 > 0$이므로 $x^n = 7$의 실수해는 $\\pm\\sqrt[n]{7}$로 $2$개이다. (참)\n* ㄷ. $(-2)^3 = -8$이므로 $-8$의 세제곱근 중 실수인 것은 $-2$이다. (참)\n* ㄹ. $n$이 짝수이면 $\\sqrt[n]{(-7)^n} = |-7| = 7$이다. (참)\n* ㅁ. $81$의 네제곱근 중 실수인 것은 $\\pm\\sqrt[4]{81} = \\pm 3$이다. (참)\n\n\n따라서 옳은 것은 모두 $5$개이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수인 거듭제곱근의 개수와 짝수 제곱근 기호의 부호를 5개 보기에 걸쳐 점검해야 한다.",
    "level": "중",
    "primaryMethod": "거듭제곱근의 실수근 개수와 짝수 제곱근의 절댓값 성질을 다섯 보기별로 판별한다.",
    "decisiveStep": "실수인 거듭제곱근의 개수와 sqrt[n]((-7)^n)=|-7|=7을 정확히 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근의 정의와 성질의 참·거짓 개수를 세는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "경우분류"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-VAL",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-VAL"
    ],
    "content": "다음 <보기> 중 실수 범위에서 정의되고 그 값이 $-3$인 것의 개수는? [4.5점]\n\n\n<보기> ㄱ. $\\sqrt[3]{-27}$ ㄴ. $\\sqrt{-9}$ ㄷ. $-\\sqrt[4]{81}$ ㄹ. $\\sqrt[4]{-81}$ ㅁ. $\\sqrt{(-3)^2}$",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "②",
    "solution": "각 보기의 값을 계산하면 다음과 같다.\n\n\n* ㄱ. $\\sqrt[3]{-27} = \\sqrt[3]{(-3)^3} = -3$\n* ㄴ. $\\sqrt{-9}$는 실수 범위에서 정의되지 않는다.\n* ㄷ. $-\\sqrt[4]{81} = -\\sqrt[4]{3^4} = -3$\n* ㄹ. $\\sqrt[4]{-81}$은 실수 범위에서 정의되지 않는다.\n* ㅁ. $\\sqrt{(-3)^2} = |-3| = 3$\n\n\n따라서 값이 $-3$인 것은 ㄱ, ㄷ의 $2$개이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 홀수·짝수 제곱근과 짝수 제곱근의 절댓값 처리를 정확히 구별해야 한다.",
    "level": "중",
    "primaryMethod": "홀수 제곱근, 짝수 제곱근의 부호, 음수의 짝수 제곱근(허수) 여부를 구분해 -3인 것을 센다.",
    "decisiveStep": "sqrt[3]{-27}=-3, -sqrt[4]{81}=-3이고 sqrt{(-3)^2}=3임을 구분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "거듭제곱근의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 식의 값을 계산하고 실수·허수를 구별하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "경우분류"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-03-MIDPOINT-EXP",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-MIDPOINT-EXP"
    ],
    "content": "두 함수 $f(x) = 2^x - 2$, $g(x) = 2^{x-1}$의 그래프가 점 $\\mathrm{P}$에서 만난다. 서로 다른 두 실수 $a, b$에 대하여 두 점 $\\mathrm{A}(a, f(a))$, $\\mathrm{B}(b, g(b))$의 중점이 $\\mathrm{P}$일 때, 선분 $\\mathrm{AB}$의 길이는? [4.6점]",
    "choices": [
      "$\\sqrt{13}$",
      "$\\sqrt{17}$",
      "$2\\sqrt{5}$",
      "$\\sqrt{29}$",
      "$\\sqrt{34}$"
    ],
    "answer": "③",
    "solution": "두 함수의 교점 $\\mathrm{P}$의 $x$좌표를 구하면\n\n\n$$2^x - 2 = 2^{x-1} \\implies 2^{x-1}(2 - 1) = 2 \\implies x - 1 = 1 \\implies x = 2$$\n\n\n이므로 $\\mathrm{P}(2, 2)$이다. 두 점 $\\mathrm{A}(a, 2^a - 2)$, $\\mathrm{B}(b, 2^{b-1})$의 중점이 $\\mathrm{P}(2, 2)$이므로\n\n\n$$\\frac{a + b}{2} = 2 \\implies b = 4 - a$$\n\n\n이고 $y$좌표의 중점 조건에서\n\n\n$$\\frac{(2^a - 2) + 2^{3-a}}{2} = 2 \\implies 2^a + \\frac{8}{2^a} = 6$$\n\n\n이다. $t = 2^a$ ($t > 0$)이라 두면 $t^2 - 6t + 8 = 0 \\implies (t - 2)(t - 4) = 0$이므로 $t = 2$ 또는 $t = 4$, 즉 $a = 1$ 또는 $a = 2$이다.\n\n\n$a, b$는 서로 다른 실수이므로 $a = 1, b = 3$이고 $\\mathrm{A}(1, 0)$, $\\mathrm{B}(3, 4)$이다.\n\n\n따라서 $\\overline{\\mathrm{AB}} = \\sqrt{(3 - 1)^2 + (4 - 0)^2} = \\sqrt{20} = 2\\sqrt{5}$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교점 좌표를 먼저 구하고 중점 방정식과 지수방정식 치환을 연달아 풀어야 하는 중상 난도 문항이다.",
    "level": "중",
    "primaryMethod": "교점 P(2,2)를 구한 뒤 중점 조건으로 b=4-a를 대입해 지수방정식 2^a + 8/2^a = 6을 풀어 두 점을 구한다.",
    "decisiveStep": "중점 조건으로 b=4-a를 소거하고 t=2^a에 대한 이차방정식으로 A(1,0), B(3,4)를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "좌표·교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수함수 그래프 위 두 점의 중점이 교점일 때 선분 길이를 구하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "교점",
        "중점"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "중점",
        "치환"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 3.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-GRAPH-TRANSFORM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-GRAPH-TRANSFORM"
    ],
    "content": "함수 $y = \\log_3 x$의 그래프를 평행이동과 $x$축·$y$축 또는 직선 $y=x$에 대한 대칭이동을 필요한 만큼 적용하여 그 그래프를 얻을 수 있는 것만을 <보기>에서 있는 대로 고른 것은? [3.9점]\n\n\n<보기> ㄱ. $y = 2\\log_3 x$ ㄴ. $y = \\log_3 \\frac{4}{x}$ ㄷ. $y = \\log_3 (5 - 2x)$ ㄹ. $y = -3^x$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "$y = \\log_3 x$의 그래프를 평행이동 또는 대칭이동하여 얻을 수 있는지 확인하면\n\n\n* ㄱ. $y = 2\\log_3 x = \\log_{\\sqrt{3}} x$는 밑의 절댓값이 달라지므로 평행이동이나 대칭이동으로 얻을 수 없다.\n* ㄴ. $y = \\log_3 \\frac{4}{x} = -\\log_3 x + \\log_3 4$이므로 $x$축 대칭이동 후 $y$축 방향으로 $\\log_3 4$만큼 평행이동한 것이다.\n* ㄷ. $y = \\log_3(5 - 2x) = \\log_3\\left(-\\left(x - \\frac{5}{2}\\right)\\right) + \\log_3 2$이므로 $y$축 대칭이동 후 $x$축 방향으로 $\\frac{5}{2}$만큼, $y$축 방향으로 $\\log_3 2$만큼 평행이동한 것이다.\n* ㄹ. $y = -3^x$은 $y = \\log_3 x$를 직선 $y = x$에 대하여 대칭이동($y = 3^x$)한 뒤 $x$축에 대하여 대칭이동한 것이다.\n\n\n따라서 옳은 것은 ㄴ, ㄷ, ㄹ이고 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수의 상수배가 y축 평행이동으로 바뀐다는 점과 앞의 계수 차이를 구분해야 하는 개념 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 진수 곱을 y축 평행이동으로, 역함수를 y=x 대칭이동으로 변환해 평행·대칭이동 가능 여부를 판별한다.",
    "decisiveStep": "log_3(5-2x)의 계수 2는 y축 평행이동(+log_3 2)으로 흡수되고, 2log_3 x의 계수 2는 흡수되지 않음을 구분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동·대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "로그함수 그래프의 평행이동과 대칭이동 가능 여부를 판별하는 문항이다."
    },
    "crossConceptKeys": [
      "CC_INVERSE_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "로그함수"
      ],
      "goal": [
        "지수함수",
        "로그함수"
      ],
      "method": [
        "평행이동",
        "대칭이동"
      ],
      "condition": []
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-TRAPEZOID-AREA",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-TRAPEZOID-AREA"
    ],
    "content": "두 곡선 $y = \\log_8 x$, $y = \\log_2 x$가 두 직선 $x = 2$, $x = 5$와 만나는 네 점을 꼭짓점으로 하는 사각형의 넓이는? [4.3점]",
    "choices": [
      "$1 + \\log_2 5$",
      "$1 + \\log_8 5$",
      "$\\frac{1}{2}(1 + \\log_2 5)$",
      "$\\log_2 5$",
      "$2 + \\log_2 5$"
    ],
    "answer": "①",
    "solution": "$x > 1$에서 $\\log_2 x > \\log_8 x$이다. 두 직선 $x = 2$, $x = 5$ 위에서 두 곡선 사이의 세로 길이를 구하면\n\n\n* $x = 2$일 때: $\\log_2 2 - \\log_8 2 = 1 - \\frac{1}{3} = \\frac{2}{3}$\n* $x = 5$일 때: $\\log_2 5 - \\log_8 5 = \\log_2 5 - \\frac{1}{3}\\log_2 5 = \\frac{2}{3}\\log_2 5$\n\n\n네 점이 이루는 사다리꼴의 높이는 $5 - 2 = 3$이므로 넓이는\n\n\n$$\\frac{1}{2} \\left(\\frac{2}{3} + \\frac{2}{3}\\log_2 5\\right) \\times 3 = 1 + \\log_2 5$$\n\n\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 다른 두 로그함수의 함숫값 차이를 밑변환으로 정리해 사다리꼴 넓이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 수직선 x=2, x=5에서의 두 로그함수 함숫값 차이를 밑변으로 하는 사다리꼴 넓이를 구한다.",
    "decisiveStep": "log_8 x = (1/3)log_2 x로 통일해 두 밑변 2/3, (2/3)log_2 5를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 로그함수와 두 수직선으로 둘러싸인 사다리꼴의 넓이를 구하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "사다리꼴"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "밑변환",
        "넓이"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-ALWAYS-POS-INEQ",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-ALWAYS-POS-INEQ"
    ],
    "content": "모든 실수 $x$에 대하여 부등식 $25^x + 5^{x+1} + k > 9$가 성립하도록 하는 정수 $k$의 최솟값은? [4.7점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$t = 5^x$라 두면 모든 실수 $x$에 대하여 $t > 0$이다. 주어진 부등식은\n\n\n$$t^2 + 5t + k - 9 > 0 \\quad (t > 0)$$\n\n\n이다. $h(t) = t^2 + 5t + k - 9$는 대칭축이 $t = -\\frac{5}{2} < 0$이므로 $t > 0$에서 증가함수이다.\n\n\n$t \\to 0^+$일 때 $h(t)$는 $k - 9$에 한없이 가까워지므로 모든 $t > 0$에서 $h(t) > 0$이 되려면\n\n\n$$k - 9 \\ge 0 \\implies k \\ge 9$$\n\n\n이어야 한다. 따라서 정수 $k$의 최솟값은 $9$이고 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "t>0 범위에서 대칭축이 음수일 때 최솟값이 존재하지 않으므로 경계값에 등호가 들어감을 판단해야 한다.",
    "level": "중",
    "primaryMethod": "t=5^x>0으로 치환해 대칭축이 음수인 이차식이 t>0에서 항상 양수가 될 경계 조건 h(0)>=0을 세운다.",
    "decisiveStep": "t>0에서 증가하는 이차함수의 경계값 k-9>=0(등호 포함)을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "항상 성립하는 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY",
      "why": "치환 후 양수 범위에서 항상 성립하는 이차부등식 조건을 구하는 문항이다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수부등식"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "치환",
        "이차함수"
      ],
      "condition": [
        "실수",
        "정수"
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
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-GENERAL-ANGLE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-GENERAL-ANGLE"
    ],
    "content": "$100$ 이하의 자연수 $n$에 대하여 $\\frac{n}{4}\\pi$가 제$4$사분면의 각이 되도록 하는 $n$의 최솟값을 $m$, $\\frac{n}{6}\\pi$가 제$3$사분면의 각이 되도록 하는 $n$의 최댓값을 $M$이라 할 때, $M - m$의 값은? [4.2점]",
    "choices": [
      "$84$",
      "$85$",
      "$86$",
      "$87$",
      "$88$"
    ],
    "answer": "②",
    "solution": "$\\frac{n}{4}\\pi$가 제$4$사분면의 각이 되려면 음이 아닌 정수 $k$에 대하여\n\n\n$$2k\\pi + \\frac{3\\pi}{2} < \\frac{n}{4}\\pi < 2k\\pi + 2\\pi \\implies 8k + 6 < n < 8k + 8$$\n\n\n이므로 $k = 0$일 때 $n = 7$이 최솟값 $m = 7$이다.\n\n\n또 $\\frac{n}{6}\\pi$가 제$3$사분면의 각이 되려면 음이 아닌 정수 $l$에 대하여\n\n\n$$2l\\pi + \\pi < \\frac{n}{6}\\pi < 2l\\pi + \\frac{3\\pi}{2} \\implies 12l + 6 < n < 12l + 9$$\n\n\n이다. $100$ 이하의 자연수 중 가장 큰 값은 $l = 7$일 때 $90 < n < 93$에서 $M = 92$이다.\n\n\n따라서 $M - m = 92 - 7 = 85$이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 일반각 부등식을 정수 매개변수 k, l로 풀고 100 이하 자연수 조건을 적용해야 한다.",
    "level": "중",
    "primaryMethod": "일반각 부등식 2k*pi+3pi/2 < n*pi/4 < 2k*pi+2pi와 2l*pi+pi < n*pi/6 < 2l*pi+3pi/2에서 최소·최대 자연수 n을 찾는다.",
    "decisiveStep": "12l+6 < n < 12l+9에서 100 이하 최댓값 M=92를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각",
      "l4": "사분면의 각"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일반각의 사분면 조건을 만족하는 자연수의 최솟값과 최댓값을 구하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각",
        "자연수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "부등식",
        "사분면"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-ABS-TRIG",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-ABS-TRIG"
    ],
    "content": "$\\frac{3}{2}\\pi < \\theta < 2\\pi$일 때, $|1 - \\cos\\theta| + \\sqrt{\\sin^2\\theta} - \\sqrt{(\\sin\\theta - \\cos\\theta)^2}$을 간단히 하면? [4.4점]",
    "choices": [
      "$1$",
      "$1 + 2\\sin\\theta$",
      "$1 - 2\\sin\\theta$",
      "$1 + 2\\cos\\theta$",
      "$1 - 2\\cos\\theta$"
    ],
    "answer": "⑤",
    "solution": "$\\frac{3}{2}\\pi < \\theta < 2\\pi$이므로 $\\cos\\theta > 0$, $\\sin\\theta < 0$이고 $-1 < \\cos\\theta < 1$이다.\n\n\n따라서 $1 - \\cos\\theta > 0$, $\\sin\\theta < 0$, $\\sin\\theta - \\cos\\theta < 0$이므로\n\n\n$$\\begin{aligned} |1 - \\cos\\theta| + \\sqrt{\\sin^2\\theta} - \\sqrt{(\\sin\\theta - \\cos\\theta)^2} &= (1 - \\cos\\theta) + (-\\sin\\theta) - (\\cos\\theta - \\sin\\theta) \\ &= 1 - 2\\cos\\theta \\end{aligned}$$\n\n\n이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제4사분면에서 사인과 코사인의 부호를 판별해 세 절댓값 항을 모두 정확히 풀어야 한다.",
    "level": "중",
    "primaryMethod": "제4사분면에서 cos theta>0, sin theta<0임을 이용해 절댓값과 제곱근을 부호에 맞게 벗긴다.",
    "decisiveStep": "sin theta - cos theta < 0이므로 sqrt((sin theta-cos theta)^2)=cos theta-sin theta로 정리하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "부호와 절댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "사분면 조건에 따른 삼각함수의 부호로 절댓값·제곱근 식을 간단히 하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "구간"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "사분면"
      ],
      "condition": [
        "구간"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "questionType": "객관식",
    "score": 4.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-VIETA-TRIG",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-VIETA-TRIG"
    ],
    "content": "$x$에 대한 이차방정식 $4x^2 + 3x - p = 0$의 두 근이 $\\sin\\theta$, $\\cos\\theta$일 때, 실수 $p$의 값은? [4.1점]",
    "choices": [
      "$\\frac{3}{8}$",
      "$\\frac{1}{2}$",
      "$\\frac{5}{8}$",
      "$\\frac{7}{8}$",
      "$\\frac{9}{8}$"
    ],
    "answer": "④",
    "solution": "이차방정식의 근과 계수의 관계에 의하여\n\n\n$$\\sin\\theta + \\cos\\theta = -\\frac{3}{4}, \\qquad \\sin\\theta\\cos\\theta = -\\frac{p}{4}$$\n\n\n이다. $\\sin^2\\theta + \\cos^2\\theta = 1$을 이용하면\n\n\n$$\\begin{aligned} (\\sin\\theta + \\cos\\theta)^2 &= 1 + 2\\sin\\theta\\cos\\theta \\ \\left(-\\frac{3}{4}\\right)^2 &= 1 + 2\\left(-\\frac{p}{4}\\right) \\ \\frac{9}{16} &= 1 - \\frac{p}{2} \\ \\frac{p}{2} &= \\frac{7}{16} \\implies p = \\frac{7}{8} \\end{aligned}$$\n\n\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계와 삼각함수의 제곱 합 항등식을 결합하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 sin+cos=-3/4, sin*cos=-p/4를 구한 뒤 (sin+cos)^2=1+2sin*cos에 대입한다.",
    "decisiveStep": "9/16 = 1 - p/2에서 p=7/8을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 관계",
      "l4": "근과 계수의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차방정식의 두 근이 sin, cos일 때 항등식으로 계수를 구하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "이차방정식",
        "삼각함수"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "근과계수의관계",
        "삼각함수의상호관계"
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
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "객관식",
    "score": 4.8,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-BASE-CHANGE-SYS",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-BASE-CHANGE-SYS"
    ],
    "content": "세 양수 $a, b, c$가 다음 조건을 만족시킨다. [4.8점]\n\n\n(가) $\\sqrt{a} = \\sqrt[4]{b} = \\sqrt[5]{c}$ (나) $\\log_5 \\frac{bc}{a} = 7$\n\n\n$1$보다 큰 두 실수 $m, n$이 $\\log_5 a \\times \\log_m b \\times \\log_n c = 2$를 만족시킬 때, $\\log_5 m \\times \\log_5 n$의 값은?",
    "choices": [
      "$5$",
      "$10$",
      "$15$",
      "$20$",
      "$25$"
    ],
    "answer": "④",
    "solution": "조건 (가)에서 $\\sqrt{a} = \\sqrt[4]{b} = \\sqrt[5]{c} = 5^k$라 두면 $a = 5^{2k}, b = 5^{4k}, c = 5^{5k}$이다.\n\n\n조건 (나)에 대입하면\n\n\n$$\\log_5 \\frac{5^{4k} \\cdot 5^{5k}}{5^{2k}} = \\log_5 5^{7k} = 7k = 7 \\implies k = 1$$\n\n\n이므로 $\\log_5 a = 2$, $\\log_5 b = 4$, $\\log_5 c = 5$이다.\n\n\n주어진 식에 밑 변환 공식을 적용하면\n\n\n$$\\log_5 a \\cdot \\frac{\\log_5 b}{\\log_5 m} \\cdot \\frac{\\log_5 c}{\\log_5 n} = 2 \\implies \\frac{2 \\times 4 \\times 5}{\\log_5 m \\cdot \\log_5 n} = 2$$\n\n\n이므로 $\\log_5 m \\times \\log_5 n = 20$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 양수의 거듭제곱근 등식을 지수로 매개변수화하고 밑변환 공식을 연립해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "비례상수 5^k로 a, b, c를 나타낸 뒤 조건 (나)에서 k=1을 구하고 밑변환으로 log_5 m * log_5 n을 구한다.",
    "decisiveStep": "a=5^2, b=5^4, c=5^5를 밑변환 식에 대입해 (2*4*5)/2=20을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "거듭제곱근 비례식과 밑변환 공식을 연립해 로그 곱을 구하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "비례식",
        "밑변환"
      ],
      "condition": [
        "양수"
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
    "score": 4.9,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-RATIO-ALG",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-RATIO-ALG"
    ],
    "content": "서로 다른 두 실수 $a, b$에 대하여 $\\log x^a = \\log y^b = \\log \\frac{y}{x}$를 만족시키는 $1$이 아닌 서로 다른 두 양수 $x, y$가 존재한다. $\\frac{a^2 + b^2}{a - b} = 9$일 때, $a - b$의 값은? [4.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$\\log x^a = \\log y^b = \\log \\frac{y}{x} = k$라 두자. $x, y$는 $1$이 아닌 서로 다른 양수이고 $a \\ne b$이므로 $k \\ne 0$이다.\n\n\n$$a\\log x = k, \\quad b\\log y = k, \\quad \\log y - \\log x = k$$\n\n\n이므로 $\\log x = \\frac{k}{a}$, $\\log y = \\frac{k}{b}$ ($a \\ne 0, b \\ne 0$)를 마지막 식에 대입해 $k$로 나누면\n\n\n$$\\frac{1}{b} - \\frac{1}{a} = 1 \\implies a - b = ab$$\n\n\n이다. 이를 주어진 조건식에 대입하면\n\n\n$$\\frac{a^2 + b^2}{a - b} = \\frac{(a - b)^2 + 2ab}{a - b} = (a - b) + 2 = 9 \\implies a - b = 7$$\n\n\n이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 등식을 비례상수 k로 놓아 k!=0을 확인하고 대칭식 변형으로 연결해야 하는 상 난도 문항이다.",
    "level": "상",
    "primaryMethod": "등식을 상수 k로 두어 1/b - 1/a = 1, 즉 a-b=ab를 유도한 뒤 곱셈공식 변형에 대입한다.",
    "decisiveStep": "a-b=ab를 (a^2+b^2)/(a-b)=(a-b)+2에 대입하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "조건식과 대수 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "로그 연립 등식에서 관계식 a-b=ab를 끌어내 곱셈공식을 적용하는 문항이다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그",
        "실수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "곱셈공식",
        "연립방정식"
      ],
      "condition": [
        "양수"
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
    "score": 5.1,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-MIN-PRODUCT",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-MIN-PRODUCT"
    ],
    "content": "함수 $f(x) = \\log_2 x$에 대하여 두 양수 $a, b$가 다음 조건을 만족시킨다. [5.1점]\n\n\n(가) $|f(a) - f(b)| \\le 4$ (나) $f(a + b) = 4$\n\n\n$ab$의 최솟값을 $m$이라 할 때, $f(m) = 12 - \\log_2 k$이다. 자연수 $k$의 값은?",
    "choices": [
      "$225$",
      "$256$",
      "$289$",
      "$324$",
      "$361$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $\\left|\\log_2 \\frac{a}{b}\\right| \\le 4$이므로 $\\frac{1}{16} \\le \\frac{a}{b} \\le 16$이다.\n\n\n조건 (나)에서 $\\log_2(a + b) = 4$이므로 $a + b = 16$이다.\n\n\n대칭성에 의하여 $a \\le b$라 두면 $\\frac{1}{16}b \\le a \\le b$이고 $b = 16 - a$이다. 이때 $ab = a(16 - a)$는 $a$가 가장 작을 때 최소이므로 등호 조건 $a = \\frac{1}{16}b$에서\n\n\n$$a + 16a = 16 \\implies a = \\frac{16}{17}, \\quad b = \\frac{256}{17}$$\n\n\n이다. 따라서 최솟값 $m = ab = \\frac{16 \\times 256}{17^2} = \\frac{2^{12}}{289}$이므로\n\n\n$$f(m) = \\log_2 \\frac{2^{12}}{289} = 12 - \\log_2 289$$\n\n\n이다. 그러므로 $k = 289$이고 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 절댓값 부등식을 비의 범위로 전환하고 합이 일정할 때 곱의 최솟값이 경계에 있음을 이용해야 한다.",
    "level": "상",
    "primaryMethod": "로그부등식 |log_2(a/b)|<=4에서 비율 범위 1/16<=a/b<=16을 구하고 합 a+b=16일 때 곱 ab의 최솟값을 경계에서 구한다.",
    "decisiveStep": "a+b=16에서 이차식 a(16-a)의 최솟값이 비율 경계 a/b=1/16에서 나옴을 판정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 조건으로 비율과 합이 제한된 두 양수 곱의 최솟값을 구하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "로그부등식"
      ],
      "goal": [
        "최솟값",
        "자연수"
      ],
      "method": [
        "이차함수",
        "대입"
      ],
      "condition": [
        "양수",
        "자연수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 5.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-REAL-LIFE-COOLING",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-REAL-LIFE-COOLING"
    ],
    "content": "공기의 온도가 $30,{}^\\circ\\mathrm{C}$로 항상 일정한 실험실에서 처음 온도가 $130,{}^\\circ\\mathrm{C}$인 어떤 물체를 공기 중에서 냉각시켰을 때, 이 물체의 $t$분 후의 온도를 $T({}^\\circ\\mathrm{C})$라 하면 다음 관계식이 성립한다고 한다. $$T = 30 + ka^t \\quad (\\text{단, } t \\ge 0\\text{이고, } a, k\\text{는 상수이다.})$$ 이 물체의 온도가 $130,{}^\\circ\\mathrm{C}$에서 $110,{}^\\circ\\mathrm{C}$가 될 때까지 $1$분 $30$초가 걸렸을 때, 이 물체의 온도가 $130,{}^\\circ\\mathrm{C}$에서 $94,{}^\\circ\\mathrm{C}$가 될 때까지 걸리는 시간은? [5.2점]",
    "choices": [
      "$2$분 $30$초",
      "$3$분",
      "$3$분 $30$초",
      "$4$분",
      "$4$분 $30$초"
    ],
    "answer": "②",
    "solution": "$t = 0$일 때 $T = 130$이므로 $130 = 30 + k \\implies k = 100$이다.\n\n\n$1$분 $30$초, 즉 $t = \\frac{3}{2}$일 때 $T = 110$이므로\n\n\n$$110 = 30 + 100a^{\\frac{3}{2}} \\implies a^{\\frac{3}{2}} = \\frac{80}{100} = \\frac{4}{5}$$\n\n\n이다. 온도가 $T = 94$가 되는 시각을 $t$라 하면\n\n\n$$94 = 30 + 100a^t \\implies a^t = \\frac{64}{100} = \\left(\\frac{4}{5}\\right)^2 = \\left(a^{\\frac{3}{2}}\\right)^2 = a^3$$\n\n\n이므로 $t = 3$이다. 따라서 걸리는 시간은 $3$분이고 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분·초 단위를 분으로 환산해 지수방정식의 밑을 직접 구하지 않고 거듭제곱으로 비교해야 하는 실생활 문항이다.",
    "level": "상",
    "primaryMethod": "초기 조건으로 k=100을 구하고 t=3/2에서 a^(3/2)=4/5를 얻은 뒤 a^t=(4/5)^2=a^3으로 시각 t=3을 구한다.",
    "decisiveStep": "a^(3/2)=4/5로부터 a^t=16/25=(4/5)^2=a^3을 세워 t=3을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "지수함수 냉각 모형의 상수를 구해 목표 온도에 도달하는 시간을 구하는 문항으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "지수방정식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대입",
        "지수법칙"
      ],
      "condition": [
        "상수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-VIETA-LOG",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-VIETA-LOG"
    ],
    "content": "<서술형 1> 이차방정식 $x^2 - 12x + 32 = 0$의 두 근이 $\\alpha, \\beta$일 때, $\\log_2 \\alpha + \\log_2 \\beta$의 값을 구하는 풀이 과정과 답을 서술하시오. [6점, 부분점수 있음.]",
    "choices": [],
    "answer": "$5$",
    "solution": "이차방정식 $x^2 - 12x + 32 = 0$의 판별식 $D = (-12)^2 - 4 \\cdot 32 = 16 > 0$이고, 근과 계수의 관계에 의하여 $\\alpha + \\beta = 12 > 0$, $\\alpha\\beta = 32 > 0$이므로 두 근 $\\alpha, \\beta$는 모두 양수이다.\n\n\n따라서 로그의 성질에 의하여\n\n\n$$\\log_2 \\alpha + \\log_2 \\beta = \\log_2 (\\alpha\\beta) = \\log_2 32 = \\log_2 2^5 = 5$$\n\n\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계로 두 근이 양수임을 확인한 뒤 로그의 덧셈 성질을 적용하는 기본 서술형이다.",
    "level": "하",
    "primaryMethod": "근과 계수의 관계로 두 양수 근의 곱 alpha*beta=32를 구해 log_2(alpha*beta)=5를 계산한다.",
    "decisiveStep": "두 근이 양수임을 확인하고 log_2(32)=5를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "근과 계수의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "이차방정식의 두 근의 곱과 로그의 합 성질을 결합한 서술형 문항이다."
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
      "condition": [
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-FLOOR-SUM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-FLOOR-SUM"
    ],
    "content": "<서술형 2> 함수 $f(x) = \\log_2(x^2 - 6x + 10)$에 대하여 $[f(1)] + [f(2)] + [f(3)] + \\cdots + [f(15)] + [f(16)]$의 값을 구하는 풀이 과정과 답을 서술하시오. (단, $[x]$는 $x$보다 크지 않은 최대의 정수이다.) [7점, 부분점수 있음.]",
    "choices": [],
    "answer": "$65$",
    "solution": "$g(x) = x^2 - 6x + 10 = (x - 3)^2 + 1$이라 두면 $f(x) = \\log_2 g(x)$이고 $[f(n)]$은 $2^k \\le g(n) < 2^{k+1}$을 만족시키는 정수 $k$이다.\n\n\n* $n = 3$: $g(3) = 1 = 2^0 \\implies [f(3)] = 0$\n* $n = 2, 4$: $g(n) = 2 = 2^1 \\implies [f(n)] = 1$ ($2$개)\n* $n = 1, 5$: $g(n) = 5 \\in [4, 8) \\implies [f(n)] = 2$ ($2$개)\n* $n = 6$: $g(6) = 10 \\in [8, 16) \\implies [f(6)] = 3$\n* $n = 7, 8$: $g(7) = 17, g(8) = 26 \\in [16, 32) \\implies [f(n)] = 4$ ($2$개)\n* $n = 9, 10$: $g(9) = 37, g(10) = 50 \\in [32, 64) \\implies [f(n)] = 5$ ($2$개)\n* $n = 11, 12, 13, 14$: $g(11) = 65, g(12) = 82, g(13) = 101, g(14) = 122 \\in [64, 128) \\implies [f(n)] = 6$ ($4$개)\n* $n = 15, 16$: $g(15) = 145, g(16) = 170 \\in [128, 256) \\implies [f(n)] = 7$ ($2$개)\n\n\n따라서 구하는 합은\n\n\n$$0 + 1 \\times 2 + 2 \\times 2 + 3 \\times 1 + 4 \\times 2 + 5 \\times 2 + 6 \\times 4 + 7 \\times 2 = 0 + 2 + 4 + 3 + 8 + 10 + 24 + 14 = 65$$\n\n\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "16개 항의 진수값을 2의 거듭제곱 경계로 정확히 분류하고 대칭항(n=1..5)을 처리해야 하는 상 난도 서술형이다.",
    "level": "상",
    "primaryMethod": "진수 g(n)=(n-3)^2+1이 속하는 2의 거듭제곱 구간 [2^k, 2^(k+1))을 분류하여 [f(n)]을 합산한다.",
    "decisiveStep": "n=1..16을 2^k <= (n-3)^2+1 < 2^(k+1) 구간별로 빠짐없이 분류해 더하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "가우스 기호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차식을 진수로 갖는 로그함수의 가우스 함숫값의 합을 구하는 서술형으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "로그함수",
        "이차함수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "경우분류",
        "대소비교"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-LOG-EQ",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-LOG-EQ"
    ],
    "content": "<서술형 3> $\\log_2\\sin\\theta + \\log_2\\cos\\theta = -4$일 때, $\\log_2(\\sin\\theta + \\cos\\theta) = \\frac{1}{2}(\\log_2 x - 5)$를 만족하는 $x$의 값을 구하는 풀이 과정과 답을 서술하시오. [7점, 부분점수 있음.]",
    "choices": [],
    "answer": "$36$",
    "solution": "로그의 진수 조건에 의하여 $\\sin\\theta > 0$, $\\cos\\theta > 0$이다.\n\n\n첫 번째 식에서\n\n\n$$\\log_2(\\sin\\theta\\cos\\theta) = -4 \\implies \\sin\\theta\\cos\\theta = 2^{-4} = \\frac{1}{16}$$\n\n\n이다. 따라서\n\n\n$$(\\sin\\theta + \\cos\\theta)^2 = \\sin^2\\theta + \\cos^2\\theta + 2\\sin\\theta\\cos\\theta = 1 + 2 \\cdot \\frac{1}{16} = \\frac{9}{8}$$\n\n\n이고 $\\sin\\theta + \\cos\\theta > 0$이므로\n\n\n$$\\begin{aligned} \\log_2(\\sin\\theta + \\cos\\theta) &= \\frac{1}{2}\\log_2(\\sin\\theta + \\cos\\theta)^2 \\ &= \\frac{1}{2}\\log_2 \\frac{9}{8} = \\frac{1}{2}\\log_2 \\frac{36}{32} \\ &= \\frac{1}{2}(\\log_2 36 - 5) \\end{aligned}$$\n\n\n이다. 따라서 $x = 36$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그 진수 조건과 삼각함수 제곱 합 항등식, 로그 지수 변형을 결합해야 하는 상 난도 서술형이다.",
    "level": "상",
    "primaryMethod": "로그 조건에서 sin*cos=1/16을 구하고 (sin+cos)^2=9/8=36/2^5으로 변형해 x=36을 찾는다.",
    "decisiveStep": "log_2(9/8) = log_2(36/32) = log_2 36 - 5로 맞추어 x=36을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 관계",
      "l4": "삼각함수와 로그"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "로그 조건으로 주어진 삼각함수 곱에서 합의 로그식을 정리하는 서술형으로 RPM_ONLY에 해당한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그",
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "곱셈공식",
        "삼각함수의상호관계"
      ],
      "condition": [
        "진수조건"
      ]
    },
    "hold": "RPM_ONLY"
  }
];
