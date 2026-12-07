window.examTitle = "23_제일고_1학기_중간_고2_수학I_유사2";

window.examDisplayTitle = "23_제일고_1학기_중간_고2_수학I_유사2";

window.examMeta = {
  "stem": "23_제일고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/23_제일고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-25",
  "round": 2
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
    "conceptClusterKey": "H15-M1-01-RADICAL-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "$\\frac{\\sqrt[3]{432}}{\\sqrt[3]{2}} - \\frac{1}{2}\\log 10000$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "거듭제곱근의 나눗셈 성질과 상용로그의 정의를 적용하면\n\n\n$$\\begin{aligned} \\frac{\\sqrt[3]{432}}{\\sqrt[3]{2}} - \\frac{1}{2}\\log 10000 &= \\sqrt[3]{\\frac{432}{2}} - \\frac{1}{2}\\log 10^4 \\\\ &= \\sqrt[3]{216} - \\frac{1}{2} \\times 4 \\\\ &= 6 - 2 = 4 \\end{aligned}$$\n\n\n이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "세제곱근 몫 공식과 10의 거듭제곱 상용로그 값을 바로 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근의 나눗셈 성질로 cbrt(216)=6을 구하고 상용로그 log(10^4)=4를 계산해 뺄셈한다.",
    "decisiveStep": "cbrt(432/2) - (1/2)*4 = 6 - 2 = 4를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-005, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "상용로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "지수법칙",
        "상용로그"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-DEF",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-DEF"
    ],
    "content": "$\\log_{x-4}(-x^2+8x-7)$이 정의되도록 하는 정수 $x$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족해야 한다.\n\n\n$$\\begin{aligned} \\text{밑 조건: } & x - 4 > 0, \\quad x - 4 \\ne 1 \\implies x > 4, \\quad x \\ne 5 \\\\ \\text{진수 조건: } & -x^2 + 8x - 7 > 0 \\implies (x - 1)(x - 7) < 0 \\implies 1 < x < 7 \\end{aligned}$$\n\n\n두 조건을 동시에 만족하는 $x$의 범위는 $4 < x < 5$ 또는 $5 < x < 7$이므로 정수 $x$는 $6$뿐이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "진수 이차부등식과 밑의 양수·1 아님 조건을 모두 적용해 정수를 걸러내는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "로그의 밑 조건(x-4>0, x-4!=1)과 진수 조건(-x^2+8x-7>0)의 교집합에서 유일한 정수 x=6을 찾는다.",
    "decisiveStep": "4<x<7에서 밑이 1이 되는 x=5를 제외해 x=6을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑·진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
      "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-007, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그"
      ],
      "goal": [
        "정수"
      ],
      "method": [
        "진수조건",
        "이차부등식"
      ],
      "condition": [
        "정수"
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
    "points": 3.8,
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
    "content": "호의 길이가 $3\\pi$, 넓이가 $\\frac{15}{2}\\pi$인 부채꼴의 반지름의 길이는?",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$\\frac{5}{2}$",
      "$\\frac{5}{4}$"
    ],
    "answer": "①",
    "solution": "부채꼴의 반지름의 길이를 $r$이라 하면 넓이 공식 $S = \\frac{1}{2}rl$에 의하여\n\n\n$$\\frac{15}{2}\\pi = \\frac{1}{2} \\cdot r \\cdot 3\\pi \\implies r = 5$$\n\n\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호의 길이와 넓이 공식으로 반지름을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=5",
        "호의 길이 l=3π",
        "넓이 S=15π/2 표기"
      ],
      "reason": "부채꼴의 반지름, 호의 길이, 넓이 관계를 시각적으로 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이와 넓이 사이의 부채꼴 공식에 수치를 직접 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴의 넓이 공식 S=(1/2)rl에 S=15pi/2, l=3pi를 대입해 반지름 r=5를 구한다.",
    "decisiveStep": "15pi/2 = (1/2)r(3pi)에서 r=5를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-029, DIRECT_ACTIVE)"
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
        "길이"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-QUADRANT-SIGN",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-QUADRANT-SIGN"
    ],
    "content": "$\\sin\\theta < 0$, $\\cos\\theta = -\\frac{5}{13}$일 때, $13\\sin\\theta + 15\\tan\\theta$의 값은?",
    "choices": [
      "$20$",
      "$24$",
      "$28$",
      "$32$",
      "$36$"
    ],
    "answer": "②",
    "solution": "$\\sin\\theta < 0$, $\\cos\\theta < 0$이므로 $\\theta$는 제$3$사분면의 각이다.\n\n\n$$\\sin^2\\theta = 1 - \\cos^2\\theta = 1 - \\frac{25}{169} = \\frac{144}{169}$$\n\n\n이고 $\\sin\\theta < 0$이므로 $\\sin\\theta = -\\frac{12}{13}$이다. 또한\n\n\n$$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{-\\frac{12}{13}}{-\\frac{5}{13}} = \\frac{12}{5}$$\n\n\n이므로 구하는 값은\n\n\n$$13\\sin\\theta + 15\\tan\\theta = 13\\left(-\\frac{12}{13}\\right) + 15\\left(\\frac{12}{5}\\right) = -12 + 36 = 24$$\n\n\n이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "부호 조건으로 사분면을 정한 뒤 피타고라스 관계식으로 나머지 삼각함수 값을 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "cos(theta)=-5/13과 sin(theta)<0에서 제3사분면 부호를 판별해 sin(theta)=-12/13, tan(theta)=12/5를 구한다.",
    "decisiveStep": "sin(theta)=-12/13, tan(theta)=12/5의 부호를 정확히 정해 일차식에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수의 부호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-030, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_QUADRANT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의상호관계"
      ],
      "condition": [
        "부호"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG-EQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOG-EQ"
    ],
    "content": "방정식 $\\log_2(x^2 - 3x - 6) = 1 + \\log_2(x - 3)$을 만족시키는 실수 $x$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "로그의 진수 조건에 의하여 $x^2 - 3x - 6 > 0$이고 $x - 3 > 0$, 즉 $x > 3$이다.\n\n\n주어진 방정식을 정리하면\n\n\n$$\\log_2(x^2 - 3x - 6) = \\log_2 2(x - 3)$$\n\n\n이므로\n\n\n$$x^2 - 3x - 6 = 2x - 6 \\implies x^2 - 5x = 0 \\implies x(x - 5) = 0$$\n\n\n이다. $x > 3$이고 $x = 5$일 때 $5^2 - 3(5) - 6 = 4 > 0$이므로 만족시키는 실수 $x$의 값은 $5$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "로그방정식을 이차방정식으로 푼 뒤 진수 조건으로 무연근을 걸러내는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 x>3을 먼저 확인하고 로그방정식을 x^2-5x=0으로 정리해 유효한 해 x=5를 선택한다.",
    "decisiveStep": "방정식의 두 근 x=0, 5 중 진수 조건 x>3을 만족하는 x=5만 채택하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건 확인"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
      "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-026, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그방정식"
      ],
      "goal": [
        "실수"
      ],
      "method": [
        "진수조건",
        "이차방정식"
      ],
      "condition": [
        "실수"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-TRIG",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-TRIG"
    ],
    "content": "$\\frac{2^{\\sin\\theta}}{2^{\\cos\\theta}} = 16^{\\cos\\theta}$을 만족시키는 각 $\\theta$에 대하여 $\\tan\\theta$의 값은?",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{5}$"
    ],
    "answer": "①",
    "solution": "지수법칙을 적용하여 양변의 밑을 $2$로 통일하면\n\n\n$$2^{\\sin\\theta - \\cos\\theta} = 2^{4\\cos\\theta}$$\n\n\n이므로 지수를 비교하면\n\n\n$$\\sin\\theta - \\cos\\theta = 4\\cos\\theta \\implies \\sin\\theta = 5\\cos\\theta$$\n\n\n이다. $\\cos\\theta \\ne 0$이므로 $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = 5$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "지수법칙으로 밑을 맞춘 뒤 삼각함수의 비 sin/cos=tan를 적용하는 결합 문항이다.",
    "level": "중",
    "primaryMethod": "밑을 2로 통일해 지수방정식 sin(theta)-cos(theta)=4cos(theta)를 얻고 tan(theta)=5를 구한다.",
    "decisiveStep": "16^cos(theta) = 2^(4cos(theta))로 바꾸어 지수를 비교하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "삼각함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_TRIG_EXPONENT_COMPARE",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-005, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [
      "H15-M1-05"
    ],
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
        "지수법칙",
        "삼각함수의상호관계"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-AUDIT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-AUDIT"
    ],
    "content": "다음 중 바르게 계산한 것의 개수는?\n\n\n&lt;보기&gt;\nㄱ. ${(-5)^6}^{\\frac{1}{2}} = -125$\nㄴ. $\\sqrt[4]{(-2)^4} + \\sqrt[3]{-2^6} = 6$\nㄷ. $\\sqrt[4]{162} - \\sqrt[4]{27} \\times \\sqrt[4]{6} + 3\\sqrt[4]{2} = 5\\sqrt[4]{2}$\nㄹ. $(\\log_3 4 + \\log_{\\sqrt{3}} 4) \\times \\log_2 27 = 12$",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "①",
    "solution": "각 보기를 계산하여 참거짓을 판별하면 다음과 같다.\n\n\n* ㄱ. $(-5)^6 = 5^6$이므로 ${(-5)^6}^{\\frac{1}{2}} = (5^6)^{\\frac{1}{2}} = 5^3 = 125 \\ne -125$이다. (거짓)\n* ㄴ. $\\sqrt[4]{(-2)^4} = 2$, $\\sqrt[3]{-2^6} = -2^2 = -4$이므로 $2 + (-4) = -2 \\ne 6$이다. (거짓)\n* ㄷ. $\\sqrt[4]{162} = 3\\sqrt[4]{2}$, $\\sqrt[4]{27}\\times\\sqrt[4]{6} = \\sqrt[4]{162} = 3\\sqrt[4]{2}$이므로 $3\\sqrt[4]{2} - 3\\sqrt[4]{2} + 3\\sqrt[4]{2} = 3\\sqrt[4]{2} \\ne 5\\sqrt[4]{2}$이다. (거짓)\n* ㄹ. $(\\log_3 4 + 2\\log_3 4) \\times 3\\log_2 3 = 3\\log_3 4 \\times 3\\log_2 3 = 6\\log_3 2 \\times 3\\log_2 3 = 18 \\ne 12$이다. (거짓)\n\n\n따라서 바르게 계산한 것은 $0$개이고, 정답은 ①이다.",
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
    "difficultyReason": "거듭제곱근의 부호 함정, 중첩 근호, 로그 밑 변환을 네 항목 모두 정확히 계산해야 하는 고난도 검증 문항이다.",
    "level": "상",
    "primaryMethod": "거듭제곱근의 부호·성질과 로그 밑 변환을 적용해 네 식 ㄱ, ㄴ, ㄷ, ㄹ의 계산 결과를 각각 검증한다.",
    "decisiveStep": "음수의 짝수 거듭제곱근과 홀수 거듭제곱근의 부호를 정확히 구분해 4개 모두 거짓임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근의 성질",
      "l4": "계산 참거짓"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-004, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "로그"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "지수법칙",
        "밑변환"
      ],
      "condition": []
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
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-CUBIC-SUB",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-CUBIC-SUB"
    ],
    "content": "양수 $a$에 대하여 $x = a^{\\frac{1}{3}} - a^{-\\frac{1}{3}}$가 방정식 $5x^3 + 15x - 24 = 0$의 실근일 때, $a$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$x = a^{\\frac{1}{3}} - a^{-\\frac{1}{3}}$의 양변을 세제곱하면\n\n\n$$x^3 = a - a^{-1} - 3\\left(a^{\\frac{1}{3}} - a^{-\\frac{1}{3}}\\right) = a - \\frac{1}{a} - 3x$$\n\n\n이므로 $x^3 + 3x = a - \\frac{1}{a}$이다. 주어진 방정식 $5x^3 + 15x - 24 = 0$에 대입하면\n\n\n$$5(x^3 + 3x) = 24 \\implies 5\\left(a - \\frac{1}{a}\\right) = 24$$\n\n\n양변에 $a$를 곱하여 정리하면\n\n\n$$5a^2 - 24a - 5 = 0 \\implies (5a + 1)(a - 5) = 0$$\n\n\n$a > 0$이므로 $a = 5$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "세제곱 곱셈 공식을 역이용해 삼차식을 a에 대한 이차방정식으로 환원하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "x=a^(1/3)-a^(-1/3)을 세제곱해 x^3+3x=a-1/a 항등식을 얻은 뒤 삼차방정식에 대입해 a의 이차방정식을 푼다.",
    "decisiveStep": "(p-q)^3 = p^3-q^3-3pq(p-q) 변형으로 x^3+3x를 a-1/a로 바꾸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "곱셈 공식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-006, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "삼차방정식"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "곱셈공식",
        "이차방정식"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-INT-COND",
    "category": "상용로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-INT-COND"
    ],
    "content": "$10 < x < 100$인 실수 $x$에 대하여 $\\log\\frac{1}{x}$과 $\\log\\frac{1}{x^5}$의 차가 정수가 되도록 하는 모든 $x$의 값의 곱은?",
    "choices": [
      "$10^{\\frac{5}{2}}$",
      "$10^3$",
      "$10^{\\frac{7}{2}}$",
      "$10^4$",
      "$10^{\\frac{9}{2}}$"
    ],
    "answer": "⑤",
    "solution": "$10 < x < 100$이므로 $1 < \\log x < 2$이다. 두 로그의 차는\n\n\n$$\\log\\frac{1}{x} - \\log\\frac{1}{x^5} = -\\log x - (-5\\log x) = 4\\log x$$\n\n\n이고 $4 < 4\\log x < 8$이다. $4\\log x$가 정수이므로 가능한 값은 $5, 6, 7$이다.\n\n\n따라서 $\\log x = \\frac{5}{4}, \\frac{6}{4}, \\frac{7}{4}$이므로 모든 $x$의 값의 곱은\n\n\n$$10^{\\frac{5}{4}} \\times 10^{\\frac{6}{4}} \\times 10^{\\frac{7}{4}} = 10^{\\frac{5+6+7}{4}} = 10^{\\frac{18}{4}} = 10^{\\frac{9}{2}}$$\n\n\n이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "x의 범위에서 상용로그의 정수배 범위를 구해 가능한 모든 해의 곱을 지수법칙으로 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 상용로그의 차가 4log(x)임을 구한 뒤 1<log(x)<2 범위에서 4log(x)가 정수가 되는 값들을 합산한다.",
    "decisiveStep": "4 < 4log(x) < 8에서 가능한 정수 5, 6, 7을 구해 log(x)의 합을 지수로 올리는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "상용로그",
      "l3": "상용로그의 성질",
      "l4": "차의 정수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-011, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "상용로그",
        "지수법칙"
      ],
      "condition": [
        "정수",
        "범위"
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
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-BASE-CHANGE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-BASE-CHANGE"
    ],
    "content": "$\\log_2 3 = a$, $\\log_3 5 = b$일 때, $\\log_{15} 18$을 두 실수 $a, b$로 나타내면?",
    "choices": [
      "$\\frac{2a+1}{a+b}$",
      "$\\frac{a+2}{a+ab}$",
      "$\\frac{2a+1}{a+ab}$",
      "$\\frac{2a+b}{a+ab}$",
      "$\\frac{ab+2}{a+1}$"
    ],
    "answer": "③",
    "solution": "밑 변환 공식에 의하여 $\\log_2 5 = \\log_2 3 \\cdot \\log_3 5 = ab$이다.\n\n\n따라서 $\\log_{15} 18$을 밑이 $2$인 로그로 바꾸어 나타내면\n\n\n$$\\log_{15} 18 = \\frac{\\log_2 18}{\\log_2 15} = \\frac{\\log_2 (2 \\times 3^2)}{\\log_2 (3 \\times 5)} = \\frac{1 + 2\\log_2 3}{\\log_2 3 + \\log_2 5} = \\frac{2a + 1}{a + ab}$$\n\n\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "서로 다른 밑의 두 로그를 하나의 공통 밑으로 연결해 유리식으로 표현하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑 변환 공식으로 log_2 5 = ab를 구한 뒤 log_{15} 18을 밑 2로 통일해 소인수분해하여 대입한다.",
    "decisiveStep": "log_2 5 = log_2 3 * log_3 5 = ab를 먼저 만들어 분모·분자를 모두 밑 2로 표현하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑변환 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-010, DIRECT_ACTIVE)"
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
        "밑변환",
        "로그"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
    "content": "$2$ 이상의 자연수 $n$에 대하여 $256$의 $n$제곱근이 정수 $a$가 될 때, 모든 $a$의 값의 개수는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$a$가 $256 = 2^8$의 $n$제곱근이므로 $a^n = 2^8$이다. $n \\ge 2$인 자연수 $n$에 대하여 $8$의 양의 약수 중 $2$ 이상인 것은 $2, 4, 8$뿐이다.\n\n\n* $n = 2$일 때: $a^2 = 2^8 \\implies a = \\pm 16$ ($2$개)\n* $n = 4$일 때: $a^4 = 2^8 \\implies a = \\pm 4$ ($2$개)\n* $n = 8$일 때: $a^8 = 2^8 \\implies a = \\pm 2$ ($2$개)\n\n\n따라서 서로 다른 모든 정수 $a$의 개수는 $6$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "거듭제곱근의 정수 조건을 지수의 약수 분해로 연결하고 짝수 지수의 부호 쌍을 빠짐없이 세는 문항이다.",
    "level": "중",
    "primaryMethod": "a^n = 2^8에서 n이 8의 약수(2, 4, 8)임을 파악하고 각 짝수 n마다 양·음의 정수 근을 모두 센다.",
    "decisiveStep": "n=2, 4, 8이 모두 짝수이므로 각각 +-16, +-4, +-2의 두 개씩 존재함을 챙기는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "정수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
      "templateKey": "TPL_ROOT_INTEGER_EXPONENT_CASE_COUNT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-002, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "경우분류",
        "소인수분해"
      ],
      "condition": [
        "정수",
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-TELESCOPE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-TELESCOPE"
    ],
    "content": "$f(x) = \\log_a{\\log_x(x+1)}$에 대하여 $f(2) + f(3) + \\cdots + f(31) = 1$일 때, 상수 $a$의 값은?",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$\\frac{1}{2}$"
    ],
    "answer": "①",
    "solution": "로그의 덧셈 성질을 이용하면\n\n\n$$\\begin{aligned} f(2) + f(3) + \\cdots + f(31) &= \\log_a{\\log_2 3} + \\log_a{\\log_3 4} + \\cdots + \\log_a{\\log_{31} 32} \\\\ &= \\log_a\\left(\\log_2 3 \\cdot \\log_3 4 \\cdots \\log_{31} 32\\right) \\\\ &= \\log_a\\left(\\frac{\\log 3}{\\log 2} \\cdot \\frac{\\log 4}{\\log 3} \\cdots \\frac{\\log 32}{\\log 31}\\right) \\\\ &= \\log_a\\left(\\frac{\\log 32}{\\log 2}\\right) = \\log_a(\\log_2 32) = \\log_a 5 \\end{aligned}$$\n\n\n이다. $\\log_a 5 = 1$이므로 $a = 5$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "이중 로그의 합을 진수의 곱으로 바꾼 뒤 밑 변환 연쇄 약분까지 이어가는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "바깥 로그의 합을 진수의 곱으로 묶은 뒤 밑 변환 공식으로 망원 약분해 log_a(log_2 32)=1을 푼다.",
    "decisiveStep": "log_2 3 * log_3 4 * ... * log_31 32가 log_2 32 = 5로 약분됨을 파악하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "연쇄 약분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_CHANGE_BASE_TELESCOPING",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-010, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "합"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "밑변환",
        "소거"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG-EXTREMUM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-EXTREMUM"
    ],
    "content": "정의역이 $\\{x \\mid 0 \\le x \\le 28\\}$인 함수 $f(x) = 2\\log_{\\frac{1}{2}}(x+a)$가 최댓값 $-4$, 최솟값 $m$을 갖는다. $a+m$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$-7$",
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "밑이 $\\frac{1}{2}$ ($0 < \\frac{1}{2} < 1$)이므로 함수 $f(x) = 2\\log_{\\frac{1}{2}}(x+a)$는 정의역 $0 \\le x \\le 28$에서 감소한다.\n\n\n따라서 최댓값은 $x = 0$일 때이므로\n\n\n$$f(0) = 2\\log_{\\frac{1}{2}} a = -4 \\implies \\log_{\\frac{1}{2}} a = -2 \\implies a = \\left(\\frac{1}{2}\\right)^{-2} = 4$$\n\n\n이다. 최솟값 $m$은 $x = 28$일 때이므로\n\n\n$$m = f(28) = 2\\log_{\\frac{1}{2}}(28 + 4) = 2\\log_{\\frac{1}{2}} 32 = 2 \\times (-5) = -10$$\n\n\n이다. 그러므로 $a + m = 4 + (-10) = -6$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "감소하는 로그함수의 최댓값으로 미지 상수 a를 먼저 결정한 뒤 최솟값을 구해야 하는 문항이다.",
    "level": "중",
    "primaryMethod": "밑이 1/2인 로그함수의 감소성으로 x=0에서 최댓값 -4를 이용해 a=4를 구하고 x=28에서 최솟값 m=-10을 계산한다.",
    "decisiveStep": "f(0)=-4로부터 a=4를 먼저 확정해 f(28)을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "단조성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-025, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CLOSED_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "정의역"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그함수",
        "대입"
      ],
      "condition": [
        "닫힌구간"
      ]
    },
    "hold": ""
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
    "conceptClusterKey": "H15-M1-05-TRIG-ID",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-ID"
    ],
    "content": "$\\sin\\theta > 0$이고 $\\frac{1+\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{1+\\sin\\theta} = -10$일 때, $\\tan\\theta \\times \\sin\\theta$의 값은?",
    "choices": [
      "$-\\frac{26}{5}$",
      "$-5$",
      "$-\\frac{24}{5}$",
      "$-4$",
      "$\\frac{24}{5}$"
    ],
    "answer": "③",
    "solution": "주어진 식의 좌변을 통분하여 정리하면\n\n\n$$\\begin{aligned} \\frac{(1 + \\sin\\theta)^2 + \\cos^2\\theta}{\\cos\\theta(1 + \\sin\\theta)} &= \\frac{1 + 2\\sin\\theta + \\sin^2\\theta + \\cos^2\\theta}{\\cos\\theta(1 + \\sin\\theta)} \\\\ &= \\frac{2(1 + \\sin\\theta)}{\\cos\\theta(1 + \\sin\\theta)} = \\frac{2}{\\cos\\theta} \\end{aligned}$$\n\n\n이다. $\\frac{2}{\\cos\\theta} = -10$이므로 $\\cos\\theta = -\\frac{1}{5}$이고, $\\sin^2\\theta = 1 - \\cos^2\\theta = 1 - \\frac{1}{25} = \\frac{24}{25}$이다.\n\n\n따라서 구하는 값은\n\n\n$$\\tan\\theta \\times \\sin\\theta = \\frac{\\sin^2\\theta}{\\cos\\theta} = \\frac{\\frac{24}{25}}{-\\frac{1}{5}} = -\\frac{24}{5}$$\n\n\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "유리식 통분과 제곱 항등식 약분을 거쳐 cos(theta)를 도출하고 2차 식을 계산하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "분수식을 통분해 2/cos(theta)=-10에서 cos(theta)=-1/5를 구한 뒤 sin^2(theta)/cos(theta)를 계산한다.",
    "decisiveStep": "(1+sin)^2+cos^2 = 2(1+sin)으로 약분해 cos(theta) 값을 바로 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "통분·식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-031, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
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
        "통분",
        "삼각함수의상호관계"
      ],
      "condition": [
        "부호"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-ANGLE-REL",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-ANGLE-REL"
    ],
    "content": "$\\frac{\\pi}{2} < \\theta < \\pi$이고 각 $\\theta$와 각 $6\\theta$를 나타내는 동경이 일직선 위에 있고 방향이 반대일 때, $\\sin\\left(\\theta - \\frac{4}{15}\\pi\\right)$의 값은?",
    "choices": [
      "$\\frac{1}{2}$",
      "$\\frac{\\sqrt{2}}{2}$",
      "$\\frac{\\sqrt{3}}{2}$",
      "$\\frac{\\sqrt{6}+\\sqrt{2}}{4}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "두 각 $\\theta$와 $6\\theta$를 나타내는 동경이 일직선 위에 있고 방향이 반대이므로 두 각의 차는\n\n\n$$6\\theta - \\theta = 5\\theta = (2n + 1)\\pi \\quad (n\\text{은 정수})$$\n\n\n이다. $\\frac{\\pi}{2} < \\theta < \\pi$이므로 $\\frac{5}{2}\\pi < 5\\theta < 5\\pi$이고, 이 범위에 속하는 $\\pi$의 홀수 배는 $3\\pi$뿐이다.\n\n\n따라서 $5\\theta = 3\\pi \\implies \\theta = \\frac{3}{5}\\pi$이므로\n\n\n$$\\sin\\left(\\theta - \\frac{4}{15}\\pi\\right) = \\sin\\left(\\frac{9}{15}\\pi - \\frac{4}{15}\\pi\\right) = \\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$$\n\n\n이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경의 위치 관계를 일반각으로 풀어 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "제2사분면 각 θ 동경",
        "반대 방향 일직선 위 각 6θ 동경",
        "원점 대칭 표기"
      ],
      "reason": "두 동경이 일직선 위에 있고 방향이 반대인 각의 차가 (2n+1)π임을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경의 위치 관계 일반각 공식에서 범위 조건으로 유일한 각을 정하고 특수각 사인 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "동경의 반대 방향 일직선 조건 6theta-theta=(2n+1)pi를 세워 범위 내 유일한 각 theta=3pi/5를 구한다.",
    "decisiveStep": "5pi/2 < 5theta < 5pi 범위에서 홀수 배수 3pi를 찾아 theta=3pi/5를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "동경의 위치 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
      "templateKey": "TPL_OPPOSITE_RAYS_GENERAL_ANGLE",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-028, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "일반각",
        "각"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "일반각"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG-INTERSECT",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-INTERSECT"
    ],
    "content": "함수 $y=-2^x+8$의 역함수의 그래프와 함수 $y=\\log_3\\left(x+\\frac{k}{2}\\right)-1$의 그래프가 제$1$사분면에서 만나도록 하는 모든 자연수 $k$의 개수는?",
    "choices": [
      "$157$",
      "$158$",
      "$159$",
      "$160$",
      "$161$"
    ],
    "answer": "⑤",
    "solution": "$y = -2^x + 8$을 $x$에 대하여 풀면 $2^x = 8 - y \\implies x = \\log_2(8 - y)$이므로 역함수는 $f(x) = \\log_2(8 - x)$ ($x < 8$)이다.\n\n\n$f(x)$는 $x < 8$에서 감소하고 $f(0) = \\log_2 8 = 3$, $f(7) = \\log_2 1 = 0$이다.\n\n\n한편 $g(x) = \\log_3\\left(x + \\frac{k}{2}\\right) - 1$은 증가함수이므로 두 그래프가 제$1$사분면($0 < x < 7$, $y > 0$)에서 만나려면\n\n\n* $g(0) < f(0) = 3$: $\\log_3\\frac{k}{2} - 1 < 3 \\implies \\log_3\\frac{k}{2} < 4 \\implies \\frac{k}{2} < 81 \\implies k < 162$\n* $g(7) > f(7) = 0$: $\\log_3\\left(7 + \\frac{k}{2}\\right) - 1 > 0 \\implies 7 + \\frac{k}{2} > 3$ (자연수 $k$에 대하여 항상 성립)\n\n\n이어야 한다. 따라서 자연수 $k$는 $1 \\le k \\le 161$로 총 $161$개이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그함수 그래프의 제1사분면 교점 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "감소함수 y=log_2(8-x) (x<8) 및 절편 (0,3), (7,0)",
        "증가함수 y=log_3(x+k/2)-1",
        "제1사분면 교점 조건 y절편 범위"
      ],
      "reason": "두 그래프가 제1사분면에서 만나는 경계 조건을 절편 비교로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 변환과 감소·증가 두 로그함수의 제1사분면 교점 경계 조건을 모두 해석하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "역함수 y=log_2(8-x)의 y절편(0,3)과 x절편(7,0)을 구하고 단조성을 이용해 제1사분면 교점 조건 g(0)<3, g(7)>0을 푼다.",
    "decisiveStep": "감소함수 f와 증가함수 g가 제1사분면에서 만날 필요충분조건을 양 끝점 부등식으로 바꾸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "역함수·교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-023, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_QUADRANT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "역함수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "역함수",
        "대소비교"
      ],
      "condition": [
        "자연수",
        "사분면"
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
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-SYM-INTERSECT",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-SYM-INTERSECT"
    ],
    "content": "$a > 1$인 실수 $a$에 대하여 직선 $y = -x + 6$이 두 곡선 $y = a^{x-1}$, $y = \\log_a(x-1)$과 만나는 점을 각각 $\\mathrm{A}, \\mathrm{B}$라 하고, 곡선 $y = a^{x-1}$이 $y$축과 만나는 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}} = 4\\sqrt{2}$일 때, 점 $\\mathrm{C}$의 $y$좌표는?",
    "choices": [
      "$\\frac{1}{81}$",
      "$\\frac{2}{81}$",
      "$\\frac{1}{27}$",
      "$\\frac{4}{81}$",
      "$\\frac{4}{27}$"
    ],
    "answer": "④",
    "solution": "두 곡선 $y = a^{x-1}$과 $y = \\log_a(x-1)$은 직선 $y = x - 1$에 대하여 서로 대칭이다. (점 $(x, y)$를 $y = x - 1$에 대칭이동한 점은 $(y+1, x-1)$이고, $y = a^{x-1} \\iff x - 1 = \\log_a((y+1)-1)$이다.)\n\n\n직선 $y = -x + 6$과 대칭축 $y = x - 1$은 수직이므로 두 점 $\\mathrm{A}, \\mathrm{B}$의 중점 $\\mathrm{M}$은 두 직선의 교점이다.\n\n\n$$-x + 6 = x - 1 \\implies 2x = 7 \\implies x = \\frac{7}{2}, \\quad y = \\frac{5}{2}$$\n\n\n즉 $\\mathrm{M}\\left(\\frac{7}{2}, \\frac{5}{2}\\right)$이다. $\\overline{\\mathrm{AB}} = 4\\sqrt{2}$이므로 $\\overline{\\mathrm{AM}} = 2\\sqrt{2}$이고 직선 $y = -x + 6$의 기울기가 $-1$이므로\n\n\n$$\\mathrm{A}\\left(\\frac{7}{2} - 2, \\frac{5}{2} + 2\\right) = \\left(\\frac{3}{2}, \\frac{9}{2}\\right)$$\n\n\n이다. 점 $\\mathrm{A}$가 곡선 $y = a^{x-1}$ 위의 점이므로\n\n\n$$a^{\\frac{3}{2} - 1} = a^{\\frac{1}{2}} = \\frac{9}{2} \\implies a = \\frac{81}{4}$$\n\n\n따라서 점 $\\mathrm{C}$의 $y$좌표는 $a^{0-1} = \\frac{1}{a} = \\frac{4}{81}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그함수와 직선의 교점 거리를 대칭성으로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=a^(x-1)",
        "곡선 y=log_a(x-1)",
        "대칭축 y=x-1 점선",
        "수직 직선 y=-x+6과 교점 A, B (직각 표식)",
        "y절편 C 표시"
      ],
      "reason": "대칭축 y=x-1과 수직인 직선 위의 교점 A, B의 대칭성을 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수·로그함수의 대칭축 y=x-1을 찾아 교점 좌표를 역산해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 곡선이 직선 y=x-1 대칭임을 이용해 AB 중점 (7/2, 5/2)과 거리 4sqrt(2)로 점 A 좌표를 구해 밑 a를 결정한다.",
    "decisiveStep": "y=a^(x-1)과 y=log_a(x-1)의 대칭축이 y=x-1임을 파악해 A(3/2, 9/2)를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "대칭성·역함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-023, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "직선",
        "점"
      ],
      "goal": [
        "좌표"
      ],
      "method": [
        "대칭성",
        "직선",
        "역함수"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ"
    ],
    "content": "두 집합 $$A = \\{x \\mid (\\log_2 x)^2 - 2a\\log_2 x + a^2 - 1 \\le 0\\}$$ $$B = \\{x \\mid x^2 - 17x + 16 \\le 0\\}$$ 에 대하여 $A \\cap B \\ne \\varnothing$을 만족시키는 정수 $a$의 개수는?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "집합 $A$의 부등식은 $(\\log_2 x - a)^2 \\le 1$이므로\n\n\n$$a - 1 \\le \\log_2 x \\le a + 1 \\implies 2^{a-1} \\le x \\le 2^{a+1}$$\n\n\n이다. 집합 $B$의 부등식은 $(x - 1)(x - 16) \\le 0$이므로 $1 \\le x \\le 16$, 즉 $2^0 \\le x \\le 2^4$이다.\n\n\n$A \\cap B \\ne \\varnothing$이려면 두 닫힌구간 $[2^{a-1}, 2^{a+1}]$과 $[2^0, 2^4]$이 만나야 하므로\n\n\n$$a + 1 \\ge 0 \\quad \\text{그리고} \\quad a - 1 \\le 4 \\implies -1 \\le a \\le 5$$\n\n\n이다. 따라서 정수 $a$는 $-1, 0, 1, 2, 3, 4, 5$로 총 $7$개이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "매개변수를 포함한 로그 이차부등식과 일반 이차부등식의 해집합 교집합 조건을 다루는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "집합 A를 [2^(a-1), 2^(a+1)], 집합 B를 [2^0, 2^4]로 정리한 뒤 두 구간이 겹칠 조건을 푼다.",
    "decisiveStep": "두 닫힌구간이 공집합이 아니게 만날 필요충분조건 a+1>=0, a-1<=4를 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "이차부등식·집합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-027, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식",
        "이차부등식",
        "집합"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "인수분해",
        "로그부등식"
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
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-ROOT-COUNT",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-ROOT-COUNT"
    ],
    "content": "$5$ 이하의 두 자연수 $m, n$에 대하여 함수 $f(x)$를 $f(x)=|3^x-m|+n$이라 하자. $x$에 대한 방정식 $4^{f(x)} - 9 \\times 2^{f(x)+2} + 128 = 0$이 서로 다른 세 실근을 갖도록 하는 $m, n$의 순서쌍을 $(m, n)$이라 할 때, 다음 중 옳지 않은 것은?",
    "choices": [
      "$(2, 1)$",
      "$(2, 2)$",
      "$(3, 1)$",
      "$(4, 1)$",
      "$(4, 2)$"
    ],
    "answer": "②",
    "solution": "$t = 2^{f(x)}$ ($t > 0$)이라 두면 주어진 방정식은\n\n\n$$t^2 - 36t + 128 = 0 \\implies (t - 4)(t - 32) = 0$$\n\n\n이므로 $f(x) = 2$ 또는 $f(x) = 5$이다.\n\n\n한편 함수 $f(x) = |3^x - m| + n$의 그래프는 최솟값이 $n$이고, $x \\to -\\infty$일 때 점근선이 $y = m + n$이므로 직선 $y = k$와의 교점의 개수는\n\n\n* $k < n$: $0$개, $k = n$: $1$개, $n < k < m + n$: $2$개, $k \\ge m + n$: $1$개\n\n\n이다. $f(x) = 2$와 $f(x) = 5$의 실근의 개수의 합이 $3$이 되려면 다음 두 경우뿐이다.\n\n\n* $n = 2$일 때: $f(x) = 2$에서 $1$개, $f(x) = 5$에서 $2$개여야 하므로 $5 < m + 2 \\implies m > 3$, 즉 $(4, 2), (5, 2)$\n* $n = 1$일 때: $f(x) = 2$에서 $2$개($2 < m + 1$), $f(x) = 5$에서 $1$개($5 \\ge m + 1$)여야 하므로 $2 \\le m \\le 4$, 즉 $(2, 1), (3, 1), (4, 1)$\n\n\n따라서 $(2, 2)$는 조건을 만족하지 않으므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 지수함수의 방정식 실근 개수를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "함수 y=|3^x-m|+n 그래프",
        "점근선 y=m+n 점선",
        "최솟값 y=n 점선",
        "수평선 y=2, y=5 교점 3개 배치"
      ],
      "reason": "y=2와 y=5의 교점 개수 합이 3이 되는 n, m+n 경계를 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수방정식 치환과 절댓값 지수함수의 점근선·최솟값에 따른 교점 개수 분류를 결합한 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "치환으로 f(x)=2, 5를 얻고, |3^x-m|+n의 최솟값 n과 점근선 m+n 기준으로 실근 합이 3이 되는 (m,n)을 분류한다.",
    "decisiveStep": "y=|3^x-m|+n의 점근선 m+n과 최솟값 n에 따른 교점 개수(0,1,2) 분기표를 정확히 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "절댓값 그래프 근의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_EQUATION_SUBSTITUTION",
      "templateKey": "TPL_NESTED_EXPONENTIAL_ROOT_COUNT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-020, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수방정식",
        "절댓값"
      ],
      "goal": [
        "순서쌍"
      ],
      "method": [
        "치환",
        "경우분류",
        "점근선"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-VAR-EXP-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-VAR-EXP-INEQ"
    ],
    "content": "[서술형 1] 부등식 $x^{\\log_2 x} < 32x^4$을 만족시키는 자연수 $x$의 개수를 구하시오.",
    "choices": [],
    "answer": "$31$",
    "solution": "자연수 $x$에 대하여 부등식 양변에 밑이 $2$인 로그를 취하면\n\n\n$$(\\log_2 x)^2 < \\log_2 32 + 4\\log_2 x \\implies (\\log_2 x)^2 - 4\\log_2 x - 5 < 0$$\n\n\n이다. $t = \\log_2 x$라 두면\n\n\n$$(t - 5)(t + 1) < 0 \\implies -1 < \\log_2 x < 5$$\n\n\n이므로 $\\frac{1}{2} < x < 32$이다. 따라서 이를 만족시키는 자연수 $x$는 $1, 2, \\dots, 31$로 총 $31$개이다.",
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
    "difficultyReason": "밑과 지수에 미지수가 모두 포함된 부등식에 로그를 취해 이차부등식으로 푸는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "지수와 밑에 모두 x가 있으므로 양변에 log_2를 취해 이차부등식 (log_2 x)^2 - 4log_2 x - 5 < 0을 푼다.",
    "decisiveStep": "양변에 log_2를 취해 지수 log_2 x를 앞으로 내려 이차부등식으로 바꾸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "지수에 로그가 있는 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-027, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부등식",
        "로그"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "치환",
        "이차부등식"
      ],
      "condition": [
        "자연수"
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
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-INEQ-WORD",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-INEQ-WORD"
    ],
    "content": "[서술형 2] 어느 회사의 정수 필터는 정수 작업을 한 번 할 때마다 불순물의 양을 $x\\%$ 제거할 수 있다고 한다. 정수 작업을 $6$회 반복 실시하면 불순물의 양은 처음의 $10\\%$ 이하로 줄어든다고 할 때, 자연수 $x$의 최솟값을 구하시오. (단, $\\log 6.81 = 0.833$, $\\log 6.82 = 0.834$로 계산한다.)",
    "choices": [],
    "answer": "$32$",
    "solution": "처음 불순물의 양을 $A$라 하면 $6$회 정수 작업 후 남아 있는 불순물의 양은 $A\\left(1 - \\frac{x}{100}\\right)^6$이다. 조건에 의하여\n\n\n$$\\left(1 - \\frac{x}{100}\\right)^6 \\le \\frac{10}{100} = \\frac{1}{10}$$\n\n\n양변에 상용로그를 취하면\n\n\n$$6\\log\\left(1 - \\frac{x}{100}\\right) \\le -1 \\implies \\log\\left(1 - \\frac{x}{100}\\right) \\le -\\frac{1}{6} \\approx -0.1667$$\n\n\n한편 $\\log 0.681 = -1 + 0.833 = -0.167 < -\\frac{1}{6} < -0.166 = -1 + 0.834 = \\log 0.682$이므로\n\n\n$$1 - \\frac{x}{100} \\le 0.681\\dots \\implies x \\ge 31.8\\dots$$\n\n\n이다. 따라서 자연수 $x$의 최솟값은 $32$이다.",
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
    "difficultyReason": "거듭제곱 감소 부등식을 상용로그 근사값으로 역산해 최소 자연수 퍼센트를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "지수부등식 (1-x/100)^6 <= 1/10에 상용로그를 취하고 주어진 로그값으로 1-x/100의 상한을 구한다.",
    "decisiveStep": "log(1-x/100) <= -1/6 = -1 + 0.8333...에서 0.681과 0.682 사이 경계를 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "감소율 문장제"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_EXPONENTIAL_DECAY_INVERSE_BOUND",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-021, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식",
        "상용로그"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-SYM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-SYM"
    ],
    "content": "[서술형 3] $5\\sin\\theta - 12\\tan\\theta = 12$일 때, $\\sin\\theta + \\cos\\theta$의 값을 구하시오.",
    "choices": [],
    "answer": "$-\\frac{1}{5}$",
    "solution": "$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ ($\\cos\\theta \\ne 0$)을 대입하여 양변에 $\\cos\\theta$를 곱하면\n\n\n$$5\\sin\\theta\\cos\\theta - 12\\sin\\theta = 12\\cos\\theta \\implies 5\\sin\\theta\\cos\\theta = 12(\\sin\\theta + \\cos\\theta)$$\n\n\n이다. $t = \\sin\\theta + \\cos\\theta$라 두면 $|t| \\le \\sqrt{2}$이고 $\\sin\\theta\\cos\\theta = \\frac{t^2 - 1}{2}$이므로\n\n\n$$5 \\cdot \\frac{t^2 - 1}{2} = 12t \\implies 5t^2 - 24t - 5 = 0 \\implies (5t + 1)(t - 5) = 0$$\n\n\n이다. $|t| \\le \\sqrt{2}$이므로 $t = \\sin\\theta + \\cos\\theta = -\\frac{1}{5}$이다.",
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
    "difficultyReason": "삼각함수 관계식을 대칭식 t=sin+cos에 대한 이차방정식으로 바꾸고 범위 조건으로 근을 선택하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "tan=sin/cos를 대입해 5sin*cos=12(sin+cos)를 얻고, t=sin+cos 치환으로 이차방정식을 푼다.",
    "decisiveStep": "sin(theta)cos(theta)=(t^2-1)/2를 대입해 얻은 두 근 중 |t|<=sqrt(2) 조건으로 t=-1/5만 남기는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "곱셈 공식 변형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_IDENTITY_ROOT_FEASIBILITY",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-031, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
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
        "치환",
        "삼각함수의상호관계",
        "이차방정식"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG-DIST",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-DIST"
    ],
    "content": "[서술형 4] 자연수 $n$에 대하여 직선 $y = k$ ($k$는 실수)와 두 곡선 $y = \\log_4 x$, $y = \\log_4(x - n)$이 만나는 점을 각각 $\\mathrm{P}, \\mathrm{Q}$라 하고, 점 $\\mathrm{Q}$를 지나고 $x$축에 수직인 직선이 곡선 $y = \\log_4 x$와 만나는 점을 $\\mathrm{R}$라 할 때, 다음 조건을 만족시키는 자연수 $n$의 최솟값을 구하시오.\n\n\n어떤 음이 아닌 실수 $k$에 대하여 $\\overline{\\mathrm{PQ}} + \\overline{\\mathrm{RQ}} \\ge 18$이다.",
    "choices": [],
    "answer": "$16$",
    "solution": "직선 $y = k$와 두 곡선의 교점 좌표는 각각 $\\mathrm{P}(4^k, k)$, $\\mathrm{Q}(4^k + n, k)$이고, 점 $\\mathrm{R}$의 좌표는 $\\mathrm{R}(4^k + n, \\log_4(4^k + n))$이다.\n\n\n따라서 두 선분의 길이는\n\n\n$$\\overline{\\mathrm{PQ}} = (4^k + n) - 4^k = n, \\qquad \\overline{\\mathrm{RQ}} = \\log_4(4^k + n) - k = \\log_4\\left(1 + \\frac{n}{4^k}\\right)$$\n\n\n이다. $k \\ge 0$에서 $4^k \\ge 1$이므로 $\\overline{\\mathrm{PQ}} + \\overline{\\mathrm{RQ}}$는 $k = 0$일 때 최댓값 $n + \\log_4(1 + n)$을 갖는다.\n\n\n어떤 음이 아닌 실수 $k$에 대하여 $\\overline{\\mathrm{PQ}} + \\overline{\\mathrm{RQ}} \\ge 18$이 성립할 필요충분조건은\n\n\n$$n + \\log_4(1 + n) \\ge 18$$\n\n\n이다. $n = 15$일 때 $15 + \\log_4 16 = 17 < 18$이고, $n = 16$일 때 $16 + \\log_4 17 > 18$이므로 구하는 자연수 $n$의 최솟값은 $16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그곡선과 수평선·수직선 교점 선분 길이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_4(x)",
        "곡선 y=log_4(x-n)",
        "수평선 y=k와 교점 P, Q",
        "Q에서 x축 수직선과 교점 R",
        "선분 PQ=n, QR 표시"
      ],
      "reason": "평행이동 간격 PQ=n과 수직 높이 QR의 관계를 그래프에서 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌표 설정, 로그식 단순화, 존재 명제('어떤 k>=0')의 최댓값 전환, 대입 검증까지 요구하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "P, Q, R 좌표를 k와 n으로 나타낸 뒤 PQ+RQ=n+log_4(1+n/4^k)의 k>=0에서의 최댓값이 18 이상이 되는 최소 자연수 n을 구한다.",
    "decisiveStep": "'어떤 k>=0에 대하여 성립' 조건을 최댓값(k=0) >= 18로 해석하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "좌표·선분 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-023, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "점"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "좌표",
        "대소비교"
      ],
      "condition": [
        "자연수",
        "범위"
      ]
    },
    "hold": ""
  }
];
