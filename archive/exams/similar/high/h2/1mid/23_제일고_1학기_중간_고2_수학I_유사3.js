/* 23_제일고_1학기_중간_고2_수학I_유사3 */
window.examTitle = "23_제일고_1학기_중간_고2_수학I_유사3";
window.examDisplayTitle = "23_제일고_1학기_중간_고2_수학I_유사3";
window.examMeta = {
  "stem": "23_제일고_1학기_중간_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1mid/23_제일고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 23,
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
    "conceptClusterKey": "H15-M1-01-RADICAL-EXP",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "$\\frac{\\sqrt[3]{1029}}{\\sqrt[3]{3}} - \\frac{3}{4}\\log 10000$의 값은?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "거듭제곱근의 나눗셈 성질과 상용로그의 정의를 적용하면\n$$\n\\begin{aligned}\n\\frac{\\sqrt[3]{1029}}{\\sqrt[3]{3}} - \\frac{3}{4}\\log 10000 &= \\sqrt[3]{\\frac{1029}{3}} - \\frac{3}{4}\\log 10^4 \\\\\n&= \\sqrt[3]{343} - \\frac{3}{4} \\times 4 \\\\\n&= 7 - 3 = 4\n\\end{aligned}\n$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱근 나눗셈과 상용로그의 단순 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱근 몫 정리와 10^4 상용로그 계산으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱근 몫 공식과 10의 거듭제곱 상용로그 값만 대입하면 바로 풀리는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근의 나눗셈 성질로 cbrt(343)=7을 구하고 log 10^4=4를 대입해 뺄셈한다.",
    "decisiveStep": "cbrt(1029/3) = 7과 (3/4)×4 = 3을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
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
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-005",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_EVALUATION"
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
    "content": "$\\log_{x-5}(-x^2 + 10x - 16)$이 정의되도록 하는 정수 $x$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "로그가 정의되려면 밑 조건과 진수 조건을 모두 만족시켜야 한다.\n$$\n\\begin{aligned}\n\\text{밑 조건: } & x - 5 > 0,\\quad x - 5 \\ne 1 \\implies x > 5,\\quad x \\ne 6 \\\\\n\\text{진수 조건: } & -x^2 + 10x - 16 > 0 \\implies (x - 2)(x - 8) < 0 \\implies 2 < x < 8\n\\end{aligned}\n$$\n두 조건을 동시에 만족시키는 $x$의 범위는 $5 < x < 6$ 또는 $6 < x < 8$이므로 정수 $x$는 $7$뿐이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 밑 조건과 진수 조건으로 정수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일차부등식과 이차부등식 연립으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 이차부등식 해와 밑 조건 x≠6을 모두 적용해 정수를 구해야 한다.",
    "level": "중",
    "primaryMethod": "밑 조건(x-5>0, x-5≠1)과 진수 조건(-x^2+10x-16>0)을 연립해 유일한 정수 x=7을 구한다.",
    "decisiveStep": "5 < x < 8에서 밑이 1이 되는 x=6을 제외해 x=7을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑·진수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "DOMAIN_CONSTRAINT"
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
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-008",
    "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
    "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN"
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
    "content": "호의 길이가 $4\\pi$, 넓이가 $12\\pi$인 부채꼴의 반지름의 길이는?",
    "choices": [
      "$6$",
      "$5$",
      "$4$",
      "$3$",
      "$2$"
    ],
    "answer": "①",
    "solution": "부채꼴의 반지름의 길이를 $r$이라 하면 넓이 공식 $S = \\frac{1}{2}rl$에 의하여\n$$12\\pi = \\frac{1}{2} \\cdot r \\cdot 4\\pi \\implies 2\\pi r = 12\\pi \\implies r = 6$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이로 반지름을 구하는 기초 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 공식 S = (1/2)rl 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공식 S=(1/2)rl에 수치를 대입하면 한 단계로 답이 구해진다.",
    "level": "하",
    "primaryMethod": "부채꼴 넓이 공식 S = (1/2)rl에 S=12π, l=4π를 대입해 반지름 r=6을 구한다.",
    "decisiveStep": "12π = 2πr에서 r = 6을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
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
        "길이"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC"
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
    "conceptClusterKey": "H15-M1-05-TRIG-QUAD-VAL",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-QUAD-VAL"
    ],
    "content": "$\\sin\\theta < 0$, $\\cos\\theta = -\\frac{8}{17}$일 때, $17\\sin\\theta + 16\\tan\\theta$의 값은?",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$\\sin\\theta < 0$, $\\cos\\theta < 0$이므로 $\\theta$는 제$3$사분면의 각이다.\n$$\\sin^2\\theta = 1 - \\cos^2\\theta = 1 - \\frac{64}{289} = \\frac{225}{289}$$\n$\\sin\\theta < 0$이므로 $\\sin\\theta = -\\frac{15}{17}$이고,\n$$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{-\\frac{15}{17}}{-\\frac{8}{17}} = \\frac{15}{8}$$\n따라서 구하는 값은 다음과 같다.\n$$17\\sin\\theta + 16\\tan\\theta = 17 \\times \\left(-\\frac{15}{17}\\right) + 16 \\times \\frac{15}{8} = -15 + 30 = 15$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 부호와 코사인 값으로 사인·탄젠트 식을 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "sin^2θ + cos^2θ = 1과 제3사분면 부호 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "8-15-17 피타고라스 수와 제3사분면 부호 판정을 함께 적용해야 한다.",
    "level": "중",
    "primaryMethod": "sinθ < 0과 cosθ = -8/17로 sinθ = -15/17, tanθ = 15/8을 구해 대입한다.",
    "decisiveStep": "제3사분면이므로 sinθ < 0, tanθ > 0임을 적용해 -15 + 30 = 15를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "부등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO"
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
    "conceptClusterKey": "H15-M1-02-LOG-EQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-02-LOG-EQ"
    ],
    "content": "방정식 $\\log_4(x^2 + x - 18) = 1 + \\log_4(x - 2)$를 만족시키는 실수 $x$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "로그의 진수 조건에 의하여 $x^2 + x - 18 > 0$이고 $x - 2 > 0$ ($x > 2$)이다.\n주어진 방정식의 우변을 정리하면 $1 + \\log_4(x - 2) = \\log_4 4(x - 2)$이므로\n$$\n\\begin{aligned}\nx^2 + x - 18 &= 4(x - 2) \\\\\nx^2 - 3x - 10 &= 0 \\\\\n(x - 5)(x + 2) &= 0\n\\end{aligned}\n$$\n$x > 2$이므로 $x = 5$이며, 이때 $5^2 + 5 - 18 = 12 > 0$으로 진수 조건을 만족시킨다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건을 확인해 로그방정식의 해를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 검산과 이차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 풀이 후 진수 조건으로 무연근 -2를 제외해야 한다.",
    "level": "중",
    "primaryMethod": "1 = log_4 4로 합쳐 x^2 + x - 18 = 4(x-2)를 풀고 진수 조건 x > 2로 x = 5를 고른다.",
    "decisiveStep": "이차방정식 근 5, -2 중 진수 조건 x > 2를 만족시키는 x = 5만 택하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건과 로그방정식"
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
        "로그방정식"
      ],
      "goal": [
        "실근"
      ],
      "method": [
        "진수조건",
        "이차방정식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-023",
    "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
    "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER"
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
    "category": "삼각함수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-TRIG"
    ],
    "content": "$\\frac{5^{\\sin\\theta}}{5^{\\cos\\theta}} = 25^{\\cos\\theta}$을 만족시키는 각 $\\theta$에 대하여 $\\tan\\theta$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$25^{\\cos\\theta} = 5^{2\\cos\\theta}$이므로 지수법칙에 의하여\n$$5^{\\sin\\theta - \\cos\\theta} = 5^{2\\cos\\theta}$$\n밑이 $5$로 같으므로 지수끼리 같아야 한다.\n$$\\sin\\theta - \\cos\\theta = 2\\cos\\theta \\implies \\sin\\theta = 3\\cos\\theta$$\n만약 $\\cos\\theta = 0$이면 $\\sin\\theta = 0$이 되어 $\\sin^2\\theta + \\cos^2\\theta = 1$에 모순이므로 $\\cos\\theta \\ne 0$이다.\n따라서 $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = 3$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수방정식에서 삼각함수의 비 tanθ를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑 5 통일 후 지수 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙으로 지수의 등식을 끌어낸 뒤 tanθ = sinθ/cosθ로 연결하면 바로 풀린다.",
    "level": "중",
    "primaryMethod": "양변의 밑을 5로 통일해 sinθ - cosθ = 2cosθ를 얻은 뒤 tanθ = sinθ/cosθ를 구한다.",
    "decisiveStep": "sinθ = 3cosθ에서 cosθ ≠ 0을 확인하고 tanθ = 3을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "지수와 삼각함수"
    },
    "crossConceptKeys": [
      "H15-M1-05"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수방정식",
        "삼각함수"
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
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-006",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_TRIG_EXPONENT_COMPARE"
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
    "conceptClusterKey": "H15-M1-01-RADICAL-LOG-MIX",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-LOG-MIX"
    ],
    "content": "<보기>에서 바르게 계산한 것의 개수는?\n\n\n<보기>\nㄱ. $\\{(-4)^6\\}^{\\frac{1}{2}} = -64$\nㄴ. $\\sqrt[4]{(-5)^4} + \\sqrt[3]{-2^6} = 1$\nㄷ. $\\sqrt[4]{48} - \\sqrt[4]{81} \\times \\sqrt[4]{3} + 5\\sqrt[4]{3} = 4\\sqrt[4]{3}$\nㄹ. $(\\log_5 4 + \\log_{\\sqrt{5}} 4) \\times \\log_4 25 = 9$",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "각 보기의 계산이 옳은지 확인한다.\n$$\n\\begin{aligned}\n\\text{ㄱ. } & (-4)^6 = 4^6 > 0\\text{이므로 } (4^6)^{\\frac{1}{2}} = 4^3 = 64 \\ne -64 \\quad (\\text{거짓}) \\\\\n\\text{ㄴ. } & \\sqrt[4]{(-5)^4} = |-5| = 5,\\quad \\sqrt[3]{-2^6} = \\sqrt[3]{(-4)^3} = -4\\text{이므로 } 5 + (-4) = 1 \\quad (\\text{참}) \\\\\n\\text{ㄷ. } & \\sqrt[4]{48} - \\sqrt[4]{81}\\sqrt[4]{3} + 5\\sqrt[4]{3} = 2\\sqrt[4]{3} - 3\\sqrt[4]{3} + 5\\sqrt[4]{3} = 4\\sqrt[4]{3} \\quad (\\text{참}) \\\\\n\\text{ㄹ. } & (\\log_5 4 + 2\\log_5 4) \\times \\log_4 25 = 3\\log_5 4 \\times \\frac{2}{\\log_5 4} = 6 \\ne 9 \\quad (\\text{거짓})\n\\end{aligned}\n$$\n따라서 바르게 계산한 것은 ㄴ, ㄷ의 $2$개이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근과 로그 계산의 참·거짓 개수를 세는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 항의 부호 규칙과 밑변환 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 밑 거듭제곱 부호 함정(ㄱ), 홀수·짝수 제곱근(ㄴ), 무리수 동류항(ㄷ), 밑변환(ㄹ)을 모두 실수 없이 검산해야 한다.",
    "level": "상",
    "primaryMethod": "음수의 짝수 제곱 부호, 거듭제곱근 동류항 정리, 밑변환 공식을 각각 검증해 옳은 개수를 센다.",
    "decisiveStep": "ㄱ의 (-4)^6 = 4^6 부호 함정과 ㄹ의 log_4 25 = 2log_4 5를 정확히 계산해 2개를 고르는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "거듭제곱근과 로그의 복합 계산"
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
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-005",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT"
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
    "conceptClusterKey": "H15-M1-01-EXP-CUBIC",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-CUBIC"
    ],
    "content": "양수 $a$에 대하여 $x = a^{\\frac{1}{3}} - a^{-\\frac{1}{3}}$가 방정식 $4x^3 + 12x - 15 = 0$의 실근일 때, $a$의 값은?",
    "choices": [
      "$2$",
      "$\\frac{5}{2}$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$x = a^{\\frac{1}{3}} - a^{-\\frac{1}{3}}$의 양변을 세제곱하면\n$$\n\\begin{aligned}\nx^3 &= \\left(a^{\\frac{1}{3}} - a^{-\\frac{1}{3}}\\right)^3 \\\\\n&= a - a^{-1} - 3a^{\\frac{1}{3}}a^{-\\frac{1}{3}}\\left(a^{\\frac{1}{3}} - a^{-\\frac{1}{3}}\\right) \\\\\n&= a - \\frac{1}{a} - 3x\n\\end{aligned}\n$$\n즉 $x^3 + 3x = a - \\frac{1}{a}$이다.\n한편 $4x^3 + 12x - 15 = 0$에서 $x^3 + 3x = \\frac{15}{4}$이므로\n$$a - \\frac{1}{a} = \\frac{15}{4} \\implies 4a^2 - 15a - 4 = 0 \\implies (4a + 1)(a - 4) = 0$$\n$a > 0$이므로 $a = 4$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 곱셈공식을 이용해 지수 식이 만족하는 삼차방정식의 미지수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 전개와 x^3 + 3x 치환으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱 공식으로 x^3 + 3x = a - 1/a 항등식을 만든 뒤 다시 a에 관한 이차방정식을 풀어야 한다.",
    "level": "상",
    "primaryMethod": "x = a^(1/3) - a^(-1/3)을 세제곱해 x^3 + 3x = a - 1/a를 얻고 15/4와 같다고 놓아 이차방정식을 푼다.",
    "decisiveStep": "x^3 + 3x = a - 1/a = 15/4로부터 4a^2 - 15a - 4 = 0의 양근 a=4를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "곱셈공식과 지수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "삼차방정식"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "곱셈공식",
        "이차방정식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-006",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER"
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
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-INT",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-INT"
    ],
    "content": "$10 < x < 1000$인 실수 $x$에 대하여 $\\log\\frac{1}{x}$과 $\\log\\frac{1}{x^4}$의 차가 정수가 되도록 하는 모든 $x$의 값의 곱은?",
    "choices": [
      "$10^8$",
      "$10^9$",
      "$10^{10}$",
      "$10^{11}$",
      "$10^{12}$"
    ],
    "answer": "③",
    "solution": "$10 < x < 1000$이므로 $1 < \\log x < 3$이다.\n두 상용로그의 차는 다음과 같다.\n$$\\log\\frac{1}{x} - \\log\\frac{1}{x^4} = -\\log x - (-4\\log x) = 3\\log x$$\n$1 < \\log x < 3$에서 각 변에 $3$을 곱하면 $3 < 3\\log x < 9$이다.\n$3\\log x$가 정수이므로 가능한 정수는 $4, 5, 6, 7, 8$이다.\n각 경우에 해당하는 $\\log x$의 값들의 합은\n$$\\sum \\log x = \\frac{4 + 5 + 6 + 7 + 8}{3} = \\frac{30}{3} = 10$$\n따라서 모든 $x$의 값의 곱은 $10^{10}$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 상용로그의 차가 정수일 조건을 이용해 x의 곱을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부등식 범위 내 정수 나열과 지수 합산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "로그의 차를 3log x로 정리하고 범위 (3, 9) 안의 정수를 빠짐없이 합산해야 한다.",
    "level": "중",
    "primaryMethod": "두 로그의 차 3log x가 (3, 9) 범위 내 정수가 되는 값들의 합으로 log x의 합 10을 구한다.",
    "decisiveStep": "3 < 3log x < 9에서 정수 4, 5, 6, 7, 8의 합을 3으로 나누어 log x의 합 10을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 차가 정수인 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTEGER_CONDITION",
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
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT"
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
    "conceptClusterKey": "H15-M1-02-BASE-CHANGE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-BASE-CHANGE"
    ],
    "content": "$\\log_2 3 = a$, $\\log_3 5 = b$일 때, $\\log_{18} 75$를 두 실수 $a, b$로 나타내면?",
    "choices": [
      "$\\frac{a + 2ab}{2a + 1}$",
      "$\\frac{a + ab}{2a + 1}$",
      "$\\frac{2a + ab}{a + 2}$",
      "$\\frac{a + 2b}{2a + 1}$",
      "$\\frac{2a + 2ab}{a + 1}$"
    ],
    "answer": "①",
    "solution": "$\\log_2 5 = \\log_2 3 \\times \\log_3 5 = ab$이다.\n밑의 변환 공식을 적용하여 밑이 $2$인 로그로 나타내면 다음과 같다.\n$$\n\\begin{aligned}\n\\log_{18} 75 &= \\frac{\\log_2 75}{\\log_2 18} \\\\\n&= \\frac{\\log_2(3 \\times 5^2)}{\\log_2(2 \\times 3^2)} \\\\\n&= \\frac{\\log_2 3 + 2\\log_2 5}{\\log_2 2 + 2\\log_2 3} \\\\\n&= \\frac{a + 2ab}{2a + 1}\n\\end{aligned}\n$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 변환 공식으로 로그를 두 문자 a, b로 표현하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "소인수분해와 밑 2 변환 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑을 2로 통일하기 위해 log_2 5 = ab를 먼저 구하고 소인수분해로 분자·분모를 전개해야 한다.",
    "level": "중",
    "primaryMethod": "log_2 5 = ab를 먼저 구하고 밑을 2로 변환해 75=3×5^2, 18=2×3^2을 대입한다.",
    "decisiveStep": "log_2 5 = log_2 3 * log_3 5 = ab로 치환해 (a+2ab)/(2a+1)을 얻는 단계",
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
        "로그"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "밑변환",
        "소인수분해"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER"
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
    "content": "$2$ 이상의 자연수 $n$에 대하여 $4096$의 $n$제곱근 중 정수 $a$가 되는 모든 $a$의 값의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$12$"
    ],
    "answer": "④",
    "solution": "$4096 = 2^{12}$이므로 $a$가 $2^{12}$의 $n$제곱근인 정수이려면 $a^n = 2^{12}$이어야 하고, $n$은 $12$의 양의 약수 중 $2$ 이상인 수여야 한다.\n즉 $n \\in \\{2, 3, 4, 6, 12\\}$이다.\n각 $n$에 대하여 $a^n = 2^{12}$을 만족시키는 정수 $a$를 구하면 다음과 같다.\n$$\n\\begin{aligned}\n&n = 2:\\\\ a = \\pm 2^6 = \\pm 64 \\quad (2\\text{개}) \\\\\n&n = 3:\\\\ a = 2^4 = 16 \\quad (1\\text{개}) \\\\\n&n = 4:\\\\ a = \\pm 2^3 = \\pm 8 \\quad (2\\text{개}) \\\\\n&n = 6:\\\\ a = \\pm 2^2 = \\pm 4 \\quad (2\\text{개}) \\\\\n&n = 12:\\\\ a = \\pm 2^1 = \\pm 2 \\quad (2\\text{개})\n\\end{aligned}\n$$\n서로 다른 정수 $a$는 $\\pm 64, 16, \\pm 8, \\pm 4, \\pm 2$로 총 $9$개이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 중 정수인 것의 개수를 약수 분류로 세는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "12의 약수 n별 ± 부호 확인과 개수 합산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "12의 약수마다 n의 홀짝에 따른 음수 근 유무와 중복 여부를 확인해야 한다.",
    "level": "중",
    "primaryMethod": "4096 = 2^12이므로 n은 12의 2 이상인 약수 {2, 3, 4, 6, 12}임을 이용해 짝수·홀수별 정수 a를 센다.",
    "decisiveStep": "n이 짝수일 때 ±2개, n=3일 때 +1개(16)가 나와 총 9개임을 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "거듭제곱근이 정수가 될 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTEGER_CONDITION",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "약수",
        "경우분류"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-002",
    "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
    "templateKey": "TPL_ROOT_INTEGER_EXPONENT_CASE_COUNT"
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
    "content": "$f(x) = \\log_a\\{\\log_x(x + 1)\\}$에 대하여 $f(2) + f(3) + \\cdots + f(63) = \\frac{1}{2}$일 때, 상수 $a$의 값은? (단, $a > 0$, $a \\ne 1$)",
    "choices": [
      "$36$",
      "$18$",
      "$12$",
      "$6$",
      "$4$"
    ],
    "answer": "①",
    "solution": "로그의 합을 진수의 곱으로 정리한다.\n$$\n\\begin{aligned}\nf(2) + f(3) + \\cdots + f(63) &= \\log_a\\left(\\{\\log_2 3\\}\\{\\log_3 4\\}\\cdots\\{\\log_{63} 64\\}\\right) \\\\\n&= \\log_a\\left(\\frac{\\log 3}{\\log 2} \\cdot \\frac{\\log 4}{\\log 3} \\cdots \\frac{\\log 64}{\\log 63}\\right) \\\\\n&= \\log_a\\frac{\\log 64}{\\log 2} \\\\\n&= \\log_a(\\log_2 64) = \\log_a 6\n\\end{aligned}\n$$\n주어진 조건에 의해 $\\log_a 6 = \\frac{1}{2}$이므로 $a^{\\frac{1}{2}} = 6$, 즉 $a = 36$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이중 로그 수열의 합을 밑변환 연쇄 약분으로 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑변환 약분과 log_a 6 = 1/2 풀이로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부 로그의 합이 내부 로그의 곱이 되고, 내부 로그의 곱이 밑변환으로 연쇄 약분되는 이중 구조를 파악해야 한다.",
    "level": "상",
    "primaryMethod": "로그의 합을 진수 곱으로 묶은 뒤 밑변환 연쇄 약분으로 log_a(log_2 64) = log_a 6을 얻어 a를 구한다.",
    "decisiveStep": "log_2 3 × log_3 4 × ... × log_{63} 64 = log_2 64 = 6으로 약분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환과 로그의 합"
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
        "상수"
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
    "templateKey": "TPL_LOG_CHANGE_BASE_TELESCOPING"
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
    "conceptClusterKey": "H15-M1-04-LOG-MAXMIN",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-MAXMIN"
    ],
    "content": "정의역이 $\\{x \\mid 0 \\le x \\le 18\\}$인 함수 $f(x) = 2\\log_{\\frac{1}{3}}(x + a)$가 최댓값 $-4$, 최솟값 $m$을 갖는다. $a + m$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "밑이 $0 < \\frac{1}{3} < 1$이므로 함수 $f(x) = 2\\log_{\\frac{1}{3}}(x + a)$는 정의역에서 감소함수이다.\n따라서 $x = 0$일 때 최댓값 $-4$를 가지므로\n$$2\\log_{\\frac{1}{3}} a = -4 \\implies \\log_{\\frac{1}{3}} a = -2 \\implies a = \\left(\\frac{1}{3}\\right)^{-2} = 9$$\n또한 $x = 18$일 때 최솟값 $m$을 가지므로\n$$m = f(18) = 2\\log_{\\frac{1}{3}}(18 + 9) = 2\\log_{\\frac{1}{3}} 27 = 2 \\times (-3) = -6$$\n따라서 $a + m = 9 + (-6) = 3$이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "감소 로그함수의 닫힌구간 최대·최소로 상수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양 끝점 x=0, x=18 대입 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "감소함수의 최대·최소 위치를 정확히 판별해 두 번 대입하면 된다.",
    "level": "중",
    "primaryMethod": "밑 1/3인 감소 로그함수에서 x=0 최댓값 -4로 a=9를 구한 뒤 x=18 최솟값 m=-6을 구한다.",
    "decisiveStep": "0 < 1/3 < 1이므로 x=0에서 최대(-4 -> a=9), x=18에서 최소(-6)임을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 최대·최소",
      "l4": "제한된 범위의 최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "정의역",
        "최댓값"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "증가감소",
        "대입"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-027",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT"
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
    "conceptClusterKey": "H15-M1-05-TRIG-IDENTITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-IDENTITY"
    ],
    "content": "$\\sin\\theta > 0$이고 $\\frac{1 + \\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{1 + \\sin\\theta} = -4$일 때, $\\tan\\theta \\times \\sin\\theta$의 값은?",
    "choices": [
      "$\\frac{3}{2}$",
      "$\\frac{\\sqrt{3}}{2}$",
      "$-\\frac{\\sqrt{3}}{2}$",
      "$-1$",
      "$-\\frac{3}{2}$"
    ],
    "answer": "⑤",
    "solution": "주어진 식의 좌변을 통분하고 $\\sin^2\\theta + \\cos^2\\theta = 1$을 적용한다.\n$$\n\\begin{aligned}\n\\frac{(1 + \\sin\\theta)^2 + \\cos^2\\theta}{\\cos\\theta(1 + \\sin\\theta)} &= \\frac{1 + 2\\sin\\theta + \\sin^2\\theta + \\cos^2\\theta}{\\cos\\theta(1 + \\sin\\theta)} \\\\\n&= \\frac{2 + 2\\sin\\theta}{\\cos\\theta(1 + \\sin\\theta)} = \\frac{2}{\\cos\\theta}\n\\end{aligned}\n$$\n(분모에서 $1 + \\sin\\theta > 1 > 0$이므로 약분 가능하다.)\n따라서 $\\frac{2}{\\cos\\theta} = -4$에서 $\\cos\\theta = -\\frac{1}{2}$이다.\n$\\sin\\theta > 0$이므로 $\\sin\\theta = \\sqrt{1 - \\left(-\\frac{1}{2}\\right)^2} = \\frac{\\sqrt{3}}{2}$이고, $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = -\\sqrt{3}$이다.\n그러므로 구하는 값은 다음과 같다.\n$$\\tan\\theta \\times \\sin\\theta = (-\\sqrt{3}) \\times \\frac{\\sqrt{3}}{2} = -\\frac{3}{2}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 분수식을 통분해 코사인 값을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 약분과 sinθ > 0 부호 판정으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "통분 후 1+sinθ 약분으로 cosθ=-1/2를 찾고 제2사분면 부호로 sinθ, tanθ를 구해야 한다.",
    "level": "상",
    "primaryMethod": "좌변을 통분하고 sin^2+cos^2=1로 2/cosθ = -4를 얻은 뒤 cosθ=-1/2, sinθ=√3/2를 대입한다.",
    "decisiveStep": "분자 2(1+sinθ)가 분모의 (1+sinθ)와 약분되어 2/cosθ = -4가 되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 식의 변형"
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
        "통분",
        "삼각함수의상호관계"
      ],
      "condition": [
        "부등식"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
    "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY"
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
    "conceptClusterKey": "H15-M1-05-TERMINAL-RAY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TERMINAL-RAY"
    ],
    "content": "$\\frac{\\pi}{2} < \\theta < \\pi$이고 각 $\\theta$와 각 $8\\theta$를 나타내는 동경이 일직선 위에 있고 방향이 반대일 때, $\\sin\\left(\\theta - \\frac{13}{28}\\pi\\right)$의 값은?",
    "choices": [
      "$-\\frac{\\sqrt{2}}{2}$",
      "$\\frac{1}{2}$",
      "$\\frac{\\sqrt{2}}{2}$",
      "$\\frac{\\sqrt{3}}{2}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "두 동경이 일직선 위에 있고 방향이 반대이므로\n$$8\\theta - \\theta = (2n + 1)\\pi \\implies 7\\theta = (2n + 1)\\pi \\implies \\theta = \\frac{2n + 1}{7}\\pi \\quad (n\\text{은 정수})$$\n$\\frac{\\pi}{2} < \\theta < \\pi$이므로 $\\frac{1}{2} < \\frac{2n + 1}{7} < 1$, 즉 $\\frac{7}{2} < 2n + 1 < 7$이다.\n이를 만족시키는 홀수 $2n + 1$은 $5$뿐이므로 $\\theta = \\frac{5}{7}\\pi$이다.\n따라서 구하는 값은 다음과 같다.\n$$\\sin\\left(\\frac{5}{7}\\pi - \\frac{13}{28}\\pi\\right) = \\sin\\left(\\frac{20 - 13}{28}\\pi\\right) = \\sin\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경의 일직선 반대 방향 조건으로 각을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "일반각 차 방정식과 특수각 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반각 차 조건에서 범위 내 정수 n을 확정하고 분수 통분으로 특수각을 만들어야 한다.",
    "level": "중",
    "primaryMethod": "8θ - θ = (2n+1)π와 π/2 < θ < π에서 θ = 5π/7을 구한 뒤 sin(θ - 13π/28)에 대입한다.",
    "decisiveStep": "7θ = (2n+1)π에서 범위 내 유일한 θ = 5π/7을 구해 π/4를 만드는 단계",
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
        "삼각비"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-029",
    "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
    "templateKey": "TPL_OPPOSITE_RAYS_GENERAL_ANGLE"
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
    "conceptClusterKey": "H15-M1-04-LOG-INTERSECT-Q1",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-INTERSECT-Q1"
    ],
    "content": "함수 $y = -3^x + 9$의 역함수의 그래프와 함수 $y = \\log_2\\left(x + \\frac{k}{3}\\right) - 3$의 그래프가 제$1$사분면에서 만나도록 하는 모든 자연수 $k$의 개수는?",
    "choices": [
      "$92$",
      "$93$",
      "$94$",
      "$95$",
      "$96$"
    ],
    "answer": "④",
    "solution": "$y = -3^x + 9$를 $x$에 대하여 풀면 $3^x = 9 - y \\implies x = \\log_3(9 - y)$이므로 역함수는\n$$f(x) = \\log_3(9 - x)$$\n제$1$사분면($x > 0, y > 0$)에서 $f(x) > 0$인 범위는 $9 - x > 1$, 즉 $0 < x < 8$이다.\n구간 $[0, 8]$에서 $f(x)$는 연속이고 감소하며 $f(0) = \\log_3 9 = 2$, $f(8) = \\log_3 1 = 0$이다.\n한편 $g(x) = \\log_2\\left(x + \\frac{k}{3}\\right) - 3$은 $k$가 자연수일 때 $[0, 8]$에서 연속이고 증가하므로, 두 그래프가 열린구간 $(0, 8)$에서 교점을 가지려면 양 끝점의 함숫값 조건 $f(0) > g(0)$과 $f(8) < g(8)$을 모두 만족시켜야 한다.\n$$\n\\begin{aligned}\nf(0) > g(0) &\\implies 2 > \\log_2\\frac{k}{3} - 3 \\implies \\log_2\\frac{k}{3} < 5 \\implies \\frac{k}{3} < 32 \\implies k < 96 \\\\\nf(8) < g(8) &\\implies 0 < \\log_2\\left(8 + \\frac{k}{3}\\right) - 3 \\implies \\log_2\\left(8 + \\frac{k}{3}\\right) > 3 \\implies 8 + \\frac{k}{3} > 8 \\implies k > 0\n\\end{aligned}\n$$\n따라서 자연수 $k$의 범위는 $1 \\le k \\le 95$이므로 그 개수는 $95$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수와 다른 밑의 로그함수가 제1사분면에서 만날 자연수 k 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그함수의 단조성과 두 끝점 부등식의 정확한 해설이 시각자료 없이 완결된다. 매개변수 k를 임의로 정하지 않는다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 서로 다른 감소·증가 로그함수의 교점 조건을 사잇값 정리(양 끝점 대소)로 번역해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "역함수 f(x)=log_3(9-x)와 증가함수 g(x)의 제1사분면 교점 조건을 양 끝점 x=0, x=8의 대소 비교로 푼다.",
    "decisiveStep": "f(0) > g(0)에서 k < 96, f(8) < g(8)에서 k > 0을 얻어 자연수 95개를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "제1사분면에서의 교점 조건"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [],
    "integrationPattern": "INVERSE_SYMMETRY",
    "item4slot": {
      "given": [
        "지수함수",
        "역함수",
        "로그함수",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "역함수",
        "사잇값정리",
        "부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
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
    "conceptClusterKey": "H15-M1-03-EXP-LOG-INV",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-03-EXP-LOG-INV"
    ],
    "content": "$a > 1$인 실수 $a$에 대하여 직선 $y = -x + 5$가 두 곡선 $y = a^{x-1}$, $y = \\log_a(x - 1)$과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하고, 곡선 $y = a^{x-1}$이 $y$축과 만나는 점을 $\\mathrm{C}$라 하자. $\\overline{\\mathrm{AB}} = 2\\sqrt{2}$일 때, 점 $\\mathrm{C}$의 $y$좌표는?<br>※ 위치 관계만 나타낸 개형이며 눈금과 길이의 실제 비율을 나타내지 않는다.",
    "choices": [
      "$\\frac{1}{3}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{4}$"
    ],
    "answer": "①",
    "solution": "두 곡선 $y = a^{x-1}$과 $y = \\log_a(x - 1)$은 각각 $y = a^x$과 $y = \\log_a x$를 $x$축의 방향으로 $1$만큼 평행이동한 것이므로 직선 $y = x - 1$에 대하여 대칭이다.\n직선 $y = -x + 5$와 $y = a^{x-1}$의 교점 $\\mathrm{A}$의 좌표를 $(t, 5 - t)$라 하면 $a^{t-1} = 5 - t$이므로 $\\log_a(5 - t) = t - 1$이다.\n즉 점 $\\mathrm{B}(6 - t, t - 1)$은 $y = \\log_a(x - 1)$과 직선 $y = -x + 5$를 동시에 만족시킨다.\n두 점 $\\mathrm{A}$, $\\mathrm{B}$가 기울기 $-1$인 직선 위에 있으므로\n$$\\overline{\\mathrm{AB}} = \\sqrt{2}|(6 - t) - t| = \\sqrt{2}|6 - 2t| = 2\\sqrt{2}$$\n따라서 $|6 - 2t| = 2$에서 $t = 2$ 또는 $t = 4$이다.\n만약 $t = 4$이면 $a^{4-1} = 5 - 4 = 1$에서 $a = 1$이 되어 $a > 1$에 모순이다.\n따라서 $t = 2$이고 $a^{2-1} = 5 - 2 = 3$이므로 $a = 3$이다.\n그러므로 점 $\\mathrm{C}$의 $y$좌표는 $x = 0$일 때 $a^{0-1} = 3^{-1} = \\frac{1}{3}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_제일고_1학기_중간_고2_수학I_유사3/q17-problem.plan.json"
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_제일고_1학기_중간_고2_수학I_유사3/q17-solution.plan.json"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 대칭축 y=x-1을 파악하고 거리 조건의 두 후보 t=2, 4 중 a>1 조건으로 t=2를 걸러야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "두 곡선이 직선 y=x-1에 대칭임을 이용해 A(t, 5-t)와 B(6-t, t-1)의 거리 2√2에서 a=3을 구한다.",
    "decisiveStep": "t=4일 때 a=1 모순을 배제하고 t=2에서 a=3, y절편 1/3을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "지수함수와 로그함수의 관계",
      "l4": "평행이동된 역함수와 교점 거리"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [],
    "integrationPattern": "INVERSE_SYMMETRY",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "직선",
        "길이"
      ],
      "goal": [
        "좌표"
      ],
      "method": [
        "대칭성",
        "평행이동"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "image": "assets/images/23_제일고_1학기_중간_고2_수학I_유사3/q17-problem.svg",
    "imageAlt": "수치나 눈금이 없는 개형이다. 직선과 지수곡선의 교점 A, 직선과 로그곡선의 교점 B, 지수곡선과 세로축의 교점 C가 표시되어 있다.",
    "imageSize": "full",
    "solutionImage": "assets/images/23_제일고_1학기_중간_고2_수학I_유사3/q17-solution.svg",
    "solutionImageAlt": "파란 지수곡선과 주황 로그곡선은 대칭선 y=x−1을 사이에 두고 대응한다. 내림 직선 위에서 A(2, 3)과 B(4, 1)이 서로 대응하며 C의 높이는 3분의 1이다.",
    "solutionImageSize": "full"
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
    "conceptClusterKey": "H15-M1-04-LOG-INEQ-SET",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ-SET"
    ],
    "content": "두 집합\n$$A = \\{x \\mid (\\log_2 x)^2 - 2a\\log_2 x + a^2 - 1 \\le 0\\}$$\n$$B = \\{x \\mid x^2 - 33x + 32 \\le 0\\}$$\n에 대하여 $A \\cap B \\ne \\varnothing$을 만족시키는 정수 $a$의 개수는?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "집합 $A$에서 $t = \\log_2 x$라 놓으면\n$$(t - a)^2 \\le 1 \\implies a - 1 \\le \\log_2 x \\le a + 1 \\implies 2^{a-1} \\le x \\le 2^{a+1}$$\n즉 $A = [2^{a-1}, 2^{a+1}]$이다.\n집합 $B$는 $(x - 1)(x - 32) \\le 0$이므로 $B = [1, 32] = [2^0, 2^5]$이다.\n두 닫힌구간 $A$와 $B$의 교집합이 공집합이 아니려면\n$$2^{a-1} \\le 2^5 \\quad\\text{이고}\\quad 2^{a+1} \\ge 2^0$$\n이어야 하므로 $a - 1 \\le 5$이고 $a + 1 \\ge 0$, 즉 $-1 \\le a \\le 6$이다.\n따라서 이를 만족시키는 정수 $a$는 $-1, 0, 1, 2, 3, 4, 5, 6$의 $8$개이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그부등식 해집합과 이차부등식 해집합의 교집합 존재 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_제일고_1학기_중간_고2_수학I_유사3/q18-solution.plan.json"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 닫힌구간의 교집합 비공집합 조건(왼쪽 끝 ≤ 오른쪽 끝)을 정확히 세워야 한다.",
    "level": "상",
    "primaryMethod": "A = [2^(a-1), 2^(a+1)]과 B = [1, 32]가 겹칠 조건 2^(a-1) <= 32, 2^(a+1) >= 1을 풀어 정수 a를 센다.",
    "decisiveStep": "A ∩ B ≠ ∅ 조건을 a-1 <= 5와 a+1 >= 0으로 환원해 -1 <= a <= 6의 8개를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "이차 로그부등식과 집합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DOMAIN_INTERSECTION",
    "item4slot": {
      "given": [
        "집합",
        "로그부등식",
        "이차부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "이차부등식",
        "부등식"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-025",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
    "solutionImage": "assets/images/23_제일고_1학기_중간_고2_수학I_유사3/q18-solution.svg",
    "solutionImageAlt": "로그 좌표 t=log₂ x에서 B는 0부터 5이다. a가 마이너스 1일 때 구간은 0에서 B와 만나고, a가 6일 때는 5에서 만난다. 모두 닫힌 끝점이다.",
    "solutionImageSize": "full"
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-ABS-ROOT",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-ABS-ROOT"
    ],
    "content": "$5$ 이하의 두 자연수 $m, n$에 대하여 함수 $f(x) = |3^x - m| + n$이라 하자. $x$에 대한 방정식 $4^{f(x)} - 3 \\times 2^{f(x)+2} + 32 = 0$이 서로 다른 세 실근을 갖도록 하는 순서쌍 $(m, n)$으로 옳지 않은 것은?",
    "choices": [
      "$(2, 1)$",
      "$(2, 2)$",
      "$(3, 2)$",
      "$(3, 1)$",
      "$(4, 2)$"
    ],
    "answer": "④",
    "solution": "$t = 2^{f(x)} > 0$이라 치환하면 주어진 방정식은\n$$t^2 - 12t + 32 = 0 \\implies (t - 4)(t - 8) = 0$$\n따라서 $t = 4$ 또는 $t = 8$, 즉 $f(x) = 2$ 또는 $f(x) = 3$이다.\n$f(x) = |3^x - m| + n$을 대입하면 다음 두 방정식의 서로 다른 실근의 개수의 합이 $3$이어야 한다. (우변이 다르므로 공통해는 없다.)\n$$|3^x - m| = 2 - n \\quad\\text{또는}\\quad |3^x - m| = 3 - n$$\n$3^x > 0$이므로 함수 $y = |3^x - m|$은 점근선 $y = m$ ($x \\to -\\infty$)과 최솟값 $0$ ($3^x = m$)을 갖는다. 따라서 $|3^x - m| = c$의 실근의 개수는:\n- $c < 0$이면 $0$개, $c = 0$이면 $1$개, $0 < c < m$이면 $2$개, $c \\ge m$이면 $1$개이다.\n각 선지를 확인하면 다음과 같다.\n$$\n\\begin{aligned}\n&\\text{① } (2, 1): |3^x-2|=1\\\\ (2\\text{개}),\\\\ |3^x-2|=2\\\\ (1\\text{개}) \\implies 3\\text{개} \\\\\n&\\text{② } (2, 2): |3^x-2|=0\\\\ (1\\text{개}),\\\\ |3^x-2|=1\\\\ (2\\text{개}) \\implies 3\\text{개} \\\\\n&\\text{③ } (3, 2): |3^x-3|=0\\\\ (1\\text{개}),\\\\ |3^x-3|=1\\\\ (2\\text{개}) \\implies 3\\text{개} \\\\\n&\\text{④ } (3, 1): |3^x-3|=1\\\\ (2\\text{개}),\\\\ |3^x-3|=2\\\\ (2\\text{개}) \\implies 4\\text{개} \\ne 3\\text{개} \\\\\n&\\text{⑤ } (4, 2): |3^x-4|=0\\\\ (1\\text{개}),\\\\ |3^x-4|=1\\\\ (2\\text{개}) \\implies 3\\text{개}\n\\end{aligned}\n$$\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 지수방정식과 절댓값 지수함수의 실근 개수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "해설은 c의 모든 범위와 다섯 보기를 빠짐없이 대조한다. 하나의 예시 곡선으로 전 범위를 일반화하지 않는다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 지수방정식의 두 근 f(x)=2, 3 각각에 대해 점근선 y=m과의 위치 관계로 실근 개수를 정밀하게 합산해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "2^f(x)=t 치환으로 f(x)=2, 3을 얻은 뒤 y=|3^x-m|의 점근선 m을 기준으로 실근 합이 3개인 (m, n)을 판별한다.",
    "decisiveStep": "0 < c < m이면 2개, c >= m이면 1개의 교점이 생김을 이용해 (3, 1)이 4개임을 가려내는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "절댓값 지수함수의 실근 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "GRAPH_INTERSECT_CNT",
    "item4slot": {
      "given": [
        "지수방정식",
        "절댓값",
        "자연수"
      ],
      "goal": [
        "순서쌍"
      ],
      "method": [
        "치환",
        "그래프",
        "점근선"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-016",
    "problemTypeKey": "PT_EXPONENTIAL_EQUATION_SUBSTITUTION",
    "templateKey": "TPL_NESTED_EXPONENTIAL_ROOT_COUNT"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-02-LOG-POWER-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-02-LOG-POWER-INEQ"
    ],
    "content": "[서술형 1] 부등식 $x^{\\log_3 x} < 81x^3$을 만족시키는 자연수 $x$의 개수를 구하시오.",
    "choices": [],
    "answer": "$80$",
    "solution": "$x$는 자연수이므로 $x \\ge 1$이다. 양변에 밑이 $3$인 로그를 취하면 밑 $3 > 1$이므로 부등호 방향이 유지된다.\n$$(\\log_3 x)^2 < \\log_3 81 + 3\\log_3 x = 4 + 3\\log_3 x$$\n$t = \\log_3 x$라 치환하면\n$$t^2 - 3t - 4 < 0 \\implies (t - 4)(t + 1) < 0 \\implies -1 < t < 4$$\n따라서 $-1 < \\log_3 x < 4$에서 $\\frac{1}{3} < x < 81$이다.\n$x$는 자연수이므로 $1 \\le x \\le 80$이고, 따라서 구하는 자연수 $x$의 개수는 $80$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수에 로그가 포함된 부등식의 자연수 해 개수를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 밑 3 로그 취하기와 이차부등식 풀이로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양변에 로그를 취하는 아이디어와 치환 후 이차부등식 풀이를 모두 서술해야 한다.",
    "level": "상",
    "primaryMethod": "양변에 밑 3인 로그를 취해 (log_3 x)^2 < 4 + 3log_3 x를 풀어 1/3 < x < 81의 자연수를 센다.",
    "decisiveStep": "-1 < log_3 x < 4에서 1/3 < x < 81을 구해 자연수 1~80의 80개를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "양변에 로그를 취하는 부등식"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "SUBSTITUTION_INEQ",
    "item4slot": {
      "given": [
        "지수부등식",
        "로그"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "로그",
        "치환",
        "이차부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
    "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-WORD-DECAY",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-WORD-DECAY"
    ],
    "content": "[서술형 2] 어느 회사의 정수 필터는 정수 작업을 한 번 할 때마다 불순물의 양을 $x\\%$ 제거할 수 있다고 한다. 정수 작업을 $4$회 반복 실시하면 불순물의 양은 처음의 $20\\%$ 이하로 줄어든다고 할 때, 자연수 $x$의 최솟값을 구하시오. (단, $\\log 2 = 0.30$, $\\log 6.68 = 0.825$로 계산한다.)",
    "choices": [],
    "answer": "$34$",
    "solution": "정수 작업을 한 번 할 때마다 남는 불순물의 비율은 $1 - \\frac{x}{100}$이다. ($0 < x < 100$)\n$4$회 반복 후 남는 불순물의 양은 처음의 $\\left(1 - \\frac{x}{100}\\right)^4$이므로\n$$\\left(1 - \\frac{x}{100}\\right)^4 \\le 0.2 = \\frac{1}{5}$$\n양변에 상용로그를 취하면 $\\log\\frac{1}{5} = \\log 2 - 1 = 0.30 - 1 = -0.70$이므로\n$$4\\log\\left(1 - \\frac{x}{100}\\right) \\le -0.70 \\implies \\log\\left(1 - \\frac{x}{100}\\right) \\le -0.175$$\n$\\log 6.68 = 0.825$에서 $-0.175 = 0.825 - 1 = \\log 0.668$이므로\n$$1 - \\frac{x}{100} \\le 0.668 \\implies \\frac{x}{100} \\ge 0.332 \\implies x \\ge 33.2$$\n따라서 자연수 $x$의 최솟값은 $34$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 작업 반복 감쇠 부등식에 상용로그를 적용하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 변환과 지표 -1 변환으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 상용로그 -0.175를 -1 + 0.825로 분해해 0.668에 대응시키는 과정을 정확히 서술해야 한다.",
    "level": "중",
    "primaryMethod": "(1 - x/100)^4 <= 0.2에 상용로그를 취해 log(1 - x/100) <= -0.175 = log 0.668을 풀어 x >= 33.2를 얻는다.",
    "decisiveStep": "-0.175 = 0.825 - 1 = log 0.668로 바꾸어 1 - x/100 <= 0.668을 푸는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "상용로그와 지수부등식 활용"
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
        "최솟값"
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
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
    "templateKey": "TPL_EXPONENTIAL_DECAY_INVERSE_BOUND"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG-SYM-EQ",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-SYM-EQ"
    ],
    "content": "[서술형 3] $8\\sin\\theta - 15\\tan\\theta = 15$일 때, $\\sin\\theta + \\cos\\theta$의 값을 구하시오.",
    "choices": [],
    "answer": "$-\\frac{1}{4}$",
    "solution": "$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ ($\\cos\\theta \\ne 0$)을 대입하고 양변에 $\\cos\\theta$를 곱하면\n$$8\\sin\\theta\\cos\\theta - 15\\sin\\theta = 15\\cos\\theta \\implies 8\\sin\\theta\\cos\\theta = 15(\\sin\\theta + \\cos\\theta)$$\n$u = \\sin\\theta + \\cos\\theta$라 놓으면 $u^2 = 1 + 2\\sin\\theta\\cos\\theta$에서 $\\sin\\theta\\cos\\theta = \\frac{u^2 - 1}{2}$이므로\n$$\n\\begin{aligned}\n8 \\cdot \\frac{u^2 - 1}{2} &= 15u \\\\\n4u^2 - 15u - 4 &= 0 \\\\\n(4u + 1)(u - 4) &= 0\n\\end{aligned}\n$$\n따라서 $u = -\\frac{1}{4}$ 또는 $u = 4$이다.\n그런데 $(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta \\le 2$이므로 $-\\sqrt{2} \\le u \\le \\sqrt{2}$이어야 한다.\n따라서 $u = 4$는 불가능하므로 $\\sin\\theta + \\cos\\theta = -\\frac{1}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 등식에서 sinθ+cosθ를 치환하여 이차방정식으로 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "u = sinθ+cosθ 치환과 |u| <= √2 범위 판별로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 중 sinθ+cosθ의 최댓값 √2를 근거로 4를 제외해야 한다.",
    "level": "상",
    "primaryMethod": "양변에 cosθ를 곱해 8sinθcosθ = 15(sinθ+cosθ)를 만들고 u=sinθ+cosθ로 치환해 |u|<=√2 조건으로 -1/4을 택한다.",
    "decisiveStep": "4u^2 - 15u - 4 = 0의 두 근 -1/4, 4 중 |sinθ+cosθ| <= √2로 4를 배제하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "sinθ+cosθ 치환 방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SUBSTITUTION_EQ",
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
        "이차방정식",
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
    "templateKey": "TPL_TRIG_IDENTITY_ROOT_FEASIBILITY"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG-EXIST-MIN",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-EXIST-MIN"
    ],
    "content": "[서술형 4] 자연수 $n$에 대하여 직선 $y = k$ ($k$는 실수)와 두 곡선 $y = \\log_3 x$, $y = \\log_3(x - n)$이 만나는 점을 각각 $\\mathrm{P}$, $\\mathrm{Q}$라 하고, 점 $\\mathrm{Q}$를 지나고 $x$축에 수직인 직선이 곡선 $y = \\log_3 x$와 만나는 점을 $\\mathrm{R}$라 할 때, 다음 조건을 만족시키는 자연수 $n$의 최솟값을 구하시오.\n\n\n어떤 음이 아닌 실수 $k$에 대하여 $\\overline{\\mathrm{PQ}} + \\overline{\\mathrm{RQ}} \\ge 20$이다.",
    "choices": [],
    "answer": "$18$",
    "solution": "$k \\ge 0$일 때 각 점의 좌표는 다음과 같다.\n$$\\mathrm{P}(3^k, k), \\quad \\mathrm{Q}(n + 3^k, k), \\quad \\mathrm{R}(n + 3^k, \\log_3(n + 3^k))$$\n따라서 선분 $\\mathrm{PQ}$와 $\\mathrm{RQ}$의 길이는 각각 다음과 같다.\n$$\\overline{\\mathrm{PQ}} = n, \\quad \\overline{\\mathrm{RQ}} = \\log_3(n + 3^k) - k = \\log_3\\left(1 + \\frac{n}{3^k}\\right)$$\n그러므로\n$$\\overline{\\mathrm{PQ}} + \\overline{\\mathrm{RQ}} = n + \\log_3\\left(1 + \\frac{n}{3^k}\\right)$$\n$n > 0$이고 $3^k$은 $k \\ge 0$에서 증가하므로 $\\log_3\\left(1 + \\frac{n}{3^k}\\right)$은 $k = 0$일 때 최댓값 $\\log_3(n + 1)$을 갖는다.\n어떤 음이 아닌 실수 $k$에 대하여 $\\overline{\\mathrm{PQ}} + \\overline{\\mathrm{RQ}} \\ge 20$이 성립하려면 최댓값이 $20$ 이상이어야 하므로\n$$n + \\log_3(n + 1) \\ge 20$$\n$f(n) = n + \\log_3(n + 1)$은 자연수 $n$에 대하여 증가하므로 값을 대입해 확인한다.\n- $n = 17$일 때: $9 < 18 < 27$이므로 $2 < \\log_3 18 < 3$, 따라서 $17 + \\log_3 18 < 20$\n- $n = 18$일 때: $\\log_3 19 > \\log_3 9 = 2$이므로 $18 + \\log_3 19 > 20$\n따라서 구하는 자연수 $n$의 최솟값은 $18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행이동된 두 로그곡선 위 선분 길이 합의 존재 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ARCHIVE_BOUND",
      "planPath": "archive/tools/geometry-equation/production/plans/23_제일고_1학기_중간_고2_수학I_유사3/q23-solution.plan.json"
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직·수평 선분 길이를 식으로 표현한 뒤 '어떤 k>=0' 존재 조건을 k=0 최댓값 부등식으로 전환해 정수 부등식을 풀어야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "PQ=n, RQ=log_3(1+n/3^k)에서 k>=0일 때 최댓값이 k=0임을 이용해 n+log_3(n+1)>=20인 최소 자연수 n을 찾는다.",
    "decisiveStep": "존재 명제('어떤 k>=0')를 최댓값 부등식 n + log_3(n+1) >= 20으로 바꾸고 n=17, 18 대소 비교로 18을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동된 로그함수와 선분의 길이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "EXISTENCE_TO_MAX",
    "item4slot": {
      "given": [
        "로그함수",
        "직선",
        "자연수"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "좌표",
        "최댓값",
        "부등식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "solutionImage": "assets/images/23_제일고_1학기_중간_고2_수학I_유사3/q23-solution.svg",
    "solutionImageAlt": "두 로그곡선을 예시 n=8, k=0으로 그렸다. P에서 Q까지는 가로 선분, Q에서 R까지는 세로 선분이다. 이 예시의 n은 문제의 답이 아니다.",
    "solutionImageSize": "full",
    "solutionImageCaption": "수평·수직 선분을 보기 위한 예시: n=8, k=0"
  }
];
