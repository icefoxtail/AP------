/* 23_순천여고_1학기_중간_고2_수학I_유사4 */
window.examTitle = "23_순천여고_1학기_중간_고2_수학I_유사4";
window.examDisplayTitle = "23_순천여고_1학기_중간_고2_수학I_유사4";
window.examMeta = {
  "stem": "23_순천여고_1학기_중간_고2_수학I_유사4",
  "sourceArchiveFile": "original/high/h2/1mid/23_순천여고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-12-02",
  "round": 4
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
    "conceptClusterKey": "H15-M1-05-SECTOR-AREA",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR-AREA"
    ],
    "content": "반지름의 길이가 $12$이고, 중심각의 크기가 $\\frac{\\pi}{6}$인 부채꼴의 넓이는?",
    "choices": [
      "$6\\pi$",
      "$12\\pi$",
      "$18\\pi$",
      "$24\\pi$",
      "$36\\pi$"
    ],
    "answer": "②",
    "solution": "반지름의 길이가 $r = 12$, 중심각의 크기가 $\\theta = \\frac{\\pi}{6}$인 부채꼴의 넓이 $S$는 다음과 같다.\n$$\n\\begin{aligned}\nS &= \\frac{1}{2}r^2\\theta \\\\\n&= \\frac{1}{2} \\times 12^2 \\times \\frac{\\pi}{6} \\\\\n&= 72 \\times \\frac{\\pi}{6} = 12\\pi\n\\end{aligned}\n$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 중심각으로 넓이를 구하는 기초 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 공식 S = (1/2)r^2 θ 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공식 S=(1/2)r^2θ에 주어진 두 값을 대입하면 바로 답이 나오는 기초 문항이다.",
    "level": "중",
    "primaryMethod": "부채꼴 넓이 공식 S = (1/2)r^2 θ에 r = 12, θ = π/6을 대입해 넓이를 구한다.",
    "decisiveStep": "(1/2) × 144 × (π/6) = 12π를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "호도법에서 부채꼴의 넓이 공식을 직접 적용하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "반지름",
        "각"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_FORMULA"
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
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXP-CALC",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-CALC"
    ],
    "content": "$\\left(7^{\\sqrt{2}}\\right)^{\\sqrt{2}} + 7^{\\frac{3}{2}} \\times \\frac{1}{\\sqrt{7}}$의 값은?",
    "choices": [
      "$42$",
      "$49$",
      "$52$",
      "$56$",
      "$63$"
    ],
    "answer": "④",
    "solution": "실수 지수법칙을 적용하면 다음과 같다.\n$$\n\\begin{aligned}\n\\left(7^{\\sqrt{2}}\\right)^{\\sqrt{2}} + 7^{\\frac{3}{2}} \\times \\frac{1}{\\sqrt{7}} &= 7^{\\sqrt{2} \\cdot \\sqrt{2}} + 7^{\\frac{3}{2}} \\times 7^{-\\frac{1}{2}} \\\\\n&= 7^2 + 7^{\\frac{3}{2} - \\frac{1}{2}} \\\\\n&= 49 + 7 = 56\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 및 유리수 지수법칙을 적용하는 단순 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "지수법칙 적용 및 덧셈으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수법칙을 두 항에 각각 적용해 합산하는 기초 연산 문항이다.",
    "level": "중",
    "primaryMethod": "(7^sqrt(2))^sqrt(2) = 7^2과 7^(3/2) * 7^(-1/2) = 7을 각각 계산해 더한다.",
    "decisiveStep": "7^2 = 49와 7^1 = 7을 구해 56을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "실수 지수와 유리수 지수의 기본 법칙을 적용하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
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
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "H15-M1-02-BASE-CHANGE",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-BASE-CHANGE"
    ],
    "content": "$1$이 아닌 두 양수 $a, b$에 대하여 $8\\log a = 5\\log b$일 때, $20\\log_a b$의 값은?",
    "choices": [
      "$16$",
      "$25$",
      "$32$",
      "$40$",
      "$50$"
    ],
    "answer": "③",
    "solution": "$a, b$가 $1$이 아닌 양수이므로 $\\log a \\ne 0$이다.\n$8\\log a = 5\\log b$에서 $\\frac{\\log b}{\\log a} = \\frac{8}{5}$이고, 밑의 변환 공식에 의해 $\\log_a b = \\frac{\\log b}{\\log a} = \\frac{8}{5}$이다.\n따라서 구하는 값은 다음과 같다.\n$$20\\log_a b = 20 \\times \\frac{8}{5} = 32$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 비례식과 밑의 변환 공식을 적용하는 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "비례식 정리와 밑 변환 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상용로그의 비를 구해 밑의 변환 공식에 바로 대입하는 기초 문항이다.",
    "level": "중",
    "primaryMethod": "8log a = 5log b에서 log_a b = log b / log a = 8/5를 구해 20log_a b를 계산한다.",
    "decisiveStep": "log b / log a = 8/5임을 밑변환 공식에 연결해 32를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "상용로그 비례식에서 밑의 변환 공식으로 로그값을 구하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "등식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "밑변환"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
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
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$625$의 네제곱근 중 실수인 것은 $1$개이다.",
      "$-625$의 네제곱근 중 실수인 것은 $1$개이다.",
      "$216$의 세제곱근 중 실수인 것은 $3$개이다.",
      "$-64$의 세제곱근 중 실수인 것은 $1$개이다.",
      "$-125$의 세제곱근 중 실수인 것은 $2$개이다."
    ],
    "answer": "④",
    "solution": "실수 $a$의 $n$제곱근 중 실수인 것의 개수를 판별한다.\n$$\n\\begin{aligned}\n&\\text{① } 625 > 0\\text{이고 짝수 제곱근이므로 실수인 것은 } \\pm 5\\text{의 } 2\\text{개이다. (거짓)} \\\\\n&\\text{② } -625 < 0\\text{이고 짝수 제곱근이므로 실수인 것은 } 0\\text{개이다. (거짓)} \\\\\n&\\text{③ } n = 3\\text{(홀수)이므로 실수인 것은 } 6\\text{의 } 1\\text{개이다. (거짓)} \\\\\n&\\text{④ } n = 3\\text{(홀수)이므로 } -64\\text{의 세제곱근 중 실수인 것은 } -4\\text{의 } 1\\text{개이다. (참)} \\\\\n&\\text{⑤ } n = 3\\text{(홀수)이므로 실수인 것은 } -5\\text{의 } 1\\text{개이다. (거짓)}\n\\end{aligned}\n$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱근 중 실수인 것의 개수를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "n의 홀짝과 부호별 실근 개수 판정으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "짝수·홀수 제곱근의 실근 개수 기본 개념을 확인하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "n의 홀짝성과 수의 부호에 따라 실수인 n제곱근의 개수를 판별한다.",
    "decisiveStep": "홀수 제곱근은 부호와 무관하게 실수인 것이 1개임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수인 거듭제곱근의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "거듭제곱근 중 실수인 것의 개수를 판별하는 기초 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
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
    "hold": "",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT"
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
    "content": "방정식 $\\log_3(x + 4) + \\log_3(x - 2) = 3$의 해를 $\\alpha$라 할 때, $2^\\alpha$의 값은?",
    "choices": [
      "$8$",
      "$16$",
      "$32$",
      "$64$",
      "$128$"
    ],
    "answer": "③",
    "solution": "로그의 진수 조건에 의하여 $x + 4 > 0$이고 $x - 2 > 0$이므로 $x > 2$이다.\n주어진 방정식을 정리하면\n$$\n\\begin{aligned}\n\\log_3\\{(x + 4)(x - 2)\\} &= 3 \\\\\n(x + 4)(x - 2) &= 3^3 = 27 \\\\\nx^2 + 2x - 8 &= 27 \\\\\nx^2 + 2x - 35 &= 0 \\\\\n(x + 7)(x - 5) &= 0\n\\end{aligned}\n$$\n$x > 2$이므로 $\\alpha = 5$이다. 따라서 $2^\\alpha = 2^5 = 32$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그방정식의 해를 구해 지수 값을 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 이차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건 x > 2를 확인해 음수 근을 걸러내야 하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 x > 2 아래 로그방정식을 (x+4)(x-2)=27로 풀어 근 α=5를 구한다.",
    "decisiveStep": "진수 조건 x > 2로 무연근 -7을 제외해 α=5를 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건과 로그방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "두 로그의 합 방정식에서 진수 조건으로 해를 구하는 기본 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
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
        "식의값"
      ],
      "method": [
        "진수조건",
        "이차방정식"
      ],
      "condition": []
    },
    "hold": "",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용",
    "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
    "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "H15-M1-05-TRIG-REDUCTION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG-REDUCTION"
    ],
    "content": "$\\sin(-135^\\circ) - \\cos\\left(\\frac{5\\pi}{4}\\right) + \\tan\\left(-\\frac{5\\pi}{6}\\right)$의 값은?",
    "choices": [
      "$-\\sqrt{2}$",
      "$\\frac{\\sqrt{3}}{3}$",
      "$\\frac{2\\sqrt{3}}{3}$",
      "$\\sqrt{3}$",
      "$\\sqrt{2} + \\frac{\\sqrt{3}}{3}$"
    ],
    "answer": "②",
    "solution": "각 항의 삼각함숫값을 각변환을 통해 구한다.\n$$\n\\begin{aligned}\n\\sin(-135^\\circ) &= -\\sin 135^\\circ = -\\sin 45^\\circ = -\\frac{\\sqrt{2}}{2} \\\\\n\\cos\\left(\\frac{5\\pi}{4}\\right) &= \\cos\\left(\\pi + \\frac{\\pi}{4}\\right) = -\\cos\\frac{\\pi}{4} = -\\frac{\\sqrt{2}}{2} \\\\\n\\tan\\left(-\\frac{5\\pi}{6}\\right) &= -\\tan\\left(\\pi - \\frac{\\pi}{6}\\right) = \\tan\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{3}\n\\end{aligned}\n$$\n따라서 구하는 값은 다음과 같다.\n$$-\\frac{\\sqrt{2}}{2} - \\left(-\\frac{\\sqrt{2}}{2}\\right) + \\frac{\\sqrt{3}}{3} = \\frac{\\sqrt{3}}{3}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음각과 일반각의 삼각함숫값을 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각변환과 특수각 대입 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "육십분법과 호도법이 섞인 각을 특수각으로 변환할 때 부호 실수를 주의해야 한다.",
    "level": "중",
    "primaryMethod": "음각·보각 공식을 적용해 세 삼각함수의 값을 구한 뒤 사칙연산한다.",
    "decisiveStep": "tan(-5π/6) = tan(π/6) = √3/3의 부호를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "음각과 둔각의 사인·코사인·탄젠트 값을 계산해 합산하는 문항"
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
        "삼각함수의성질",
        "삼각비"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_RADIAN_DEGREE_QUADRANT_JUDGMENT"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "content": "정의역이 $\\{x \\mid -2 \\le x \\le 2\\}$인 함수\n$$f(x) = 5 \\times \\left(\\frac{a}{a + 3}\\right)^x$$\n의 최댓값이 $80$일 때, 상수 $a$의 값은? (단, $a > 0$)",
    "choices": [
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$a > 0$이므로 $0 < \\frac{a}{a + 3} < 1$이다.\n따라서 함수 $f(x)$는 감소함수이므로 $-2 \\le x \\le 2$에서 $x = -2$일 때 최댓값을 갖는다.\n$$\n\\begin{aligned}\nf(-2) = 5 \\times \\left(\\frac{a}{a + 3}\\right)^{-2} &= 80 \\\\\n\\left(\\frac{a + 3}{a}\\right)^2 &= 16\n\\end{aligned}\n$$\n$a > 0$이므로 $\\frac{a + 3}{a} > 0$이고, 따라서\n$$\\frac{a + 3}{a} = 4 \\implies a + 3 = 4a \\implies 3a = 3 \\implies a = 1$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑의 범위를 판단해 지수함수의 최댓값 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "0 < a/(a+3) < 1 판정과 x=-2 대입 방정식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑 a/(a+3)이 1보다 작음을 먼저 판별해 x=-2를 대입해야 한다.",
    "level": "중",
    "primaryMethod": "a > 0에서 밑 a/(a+3)이 (0, 1)에 속함을 파악하고 x = -2에서 최댓값 80을 대입한다.",
    "decisiveStep": "0 < a/(a+3) < 1이므로 x=-2에서 최댓값을 가짐을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 최대·최소",
      "l4": "밑이 문자인 지수함수의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "밑이 a/(a+3)인 감소 지수함수의 닫힌구간 최댓값으로 상수 a를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "정의역",
        "최댓값"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "증가감소",
        "방정식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT"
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
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-WORD",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-EXPONENT_LOG_APPLICATION",
      "H15-M1-02-COMMON-LOG-WORD"
    ],
    "content": "소리의 세기가 $I\\,\\mathrm{W/m^2}$일 때, 소리의 크기 $D\\,\\mathrm{dB}$는\n$$D = k\\log\\frac{I}{10^{-12}} \\quad (k\\text{는 상수})$$\n와 같이 정한다고 한다. 조용한 실내의 소리의 세기가 $10^{-9}\\,\\mathrm{W/m^2}$일 때, 소리의 크기는 $30\\,\\mathrm{dB}$이다. 공사 현장의 소리의 세기가 $10^{-3}\\,\\mathrm{W/m^2}$일 때 공사 현장의 소리의 크기는 조용한 실내의 소리의 크기의 몇 배인가?",
    "choices": [
      "$2$배",
      "$3$배",
      "$4$배",
      "$5$배",
      "$6$배"
    ],
    "answer": "②",
    "solution": "$I = 10^{-9}$일 때 $D = 30$이므로 관계식에 대입하면\n$$30 = k\\log\\frac{10^{-9}}{10^{-12}} = k\\log 10^3 = 3k \\implies k = 10$$\n따라서 $I = 10^{-3}$일 때 소리의 크기 $D_2$는 다음과 같다.\n$$D_2 = 10\\log\\frac{10^{-3}}{10^{-12}} = 10\\log 10^9 = 90\\,(\\mathrm{dB})$$\n그러므로 공사 현장의 소리의 크기는 조용한 실내의 소리의 크기의 $\\frac{90}{30} = 3$배이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상용로그 실생활 식에서 상수 k를 구하고 비를 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "관계식 대입과 상용로그 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 값을 식에 두 번 대입하여 비율을 구하는 표준 활용 문항이다.",
    "level": "중",
    "primaryMethod": "I=10^(-9), D=30으로 k=10을 구한 뒤 I=10^(-3)일 때 D=90을 계산해 배수를 구한다.",
    "decisiveStep": "log(10^(-3)/10^(-12)) = 9를 계산해 90/30 = 3배를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그의 실생활 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "소리의 세기와 데시벨의 상용로그 관계식에서 배수를 구하는 실생활 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "등식"
      ],
      "goal": [
        "비"
      ],
      "method": [
        "대입",
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_APPLICATION_SCALE"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "H15-M1-01-EXP-RECIP",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-01-EXP-RECIP"
    ],
    "content": "두 실수 $a, b$에 대하여 $3^a = 5^b = 225$가 성립할 때, $\\frac{1}{a} + \\frac{1}{b}$의 값은? (단, $ab \\ne 0$)",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": "③",
    "solution": "$3^a = 225$, $5^b = 225$이므로 로그의 정의에 의하여\n$$a = \\log_3 225, \\quad b = \\log_5 225$$\n역수를 취하면\n$$\\frac{1}{a} = \\log_{225} 3, \\quad \\frac{1}{b} = \\log_{225} 5$$\n따라서 구하는 값은 다음과 같다.\n$$\\frac{1}{a} + \\frac{1}{b} = \\log_{225} 3 + \\log_{225} 5 = \\log_{225} 15 = \\log_{15^2} 15 = \\frac{1}{2}$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수 등식을 로그 역수로 바꾸어 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 225인 로그의 덧셈으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수식을 로그로 변환해 역수를 합치면 225 = 15^2 관계가 바로 보인다.",
    "level": "중",
    "primaryMethod": "a = log_3 225, b = log_5 225의 역수를 취해 밑이 225인 로그의 합을 계산한다.",
    "decisiveStep": "log_225 15 = log_{15^2} 15 = 1/2임을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "지수와 로그의 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "a^x=b^y=c 조건에서 1/x + 1/y의 값을 구하는 기본 문항"
    },
    "crossConceptKeys": [
      "H15-M1-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱",
        "실수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그",
        "밑변환"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_EXPONENT_RECIPROCAL_CANCEL"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-02-LOG-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-02-LOG-INEQ"
    ],
    "content": "부등식 $\\log_{\\frac{1}{2}}(x - 5) + \\log_{\\frac{1}{2}}(x + 2) > \\log_{\\frac{1}{2}} 9 - 1$을 만족시키는 해가 $\\alpha < x < \\beta$일 때, $\\beta - \\alpha$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "먼저 진수 조건에 의하여 $x - 5 > 0$이고 $x + 2 > 0$이므로 $x > 5$이다.\n우변을 밑이 $\\frac{1}{2}$인 로그로 정리하면 $-1 = \\log_{\\frac{1}{2}} 2$이므로\n$$\\log_{\\frac{1}{2}}\\{(x - 5)(x + 2)\\} > \\log_{\\frac{1}{2}} 18$$\n밑이 $0 < \\frac{1}{2} < 1$이므로 부등호 방향이 바뀌어\n$$\n\\begin{aligned}\n(x - 5)(x + 2) &< 18 \\\\\nx^2 - 3x - 10 &< 18 \\\\\nx^2 - 3x - 28 &< 0 \\\\\n(x - 7)(x + 4) &< 0 \\\\\n-4 < x &< 7\n\\end{aligned}\n$$\n진수 조건 $x > 5$와 연립하면 해는 $5 < x < 7$이다.\n따라서 $\\alpha = 5$, $\\beta = 7$이므로 $\\beta - \\alpha = 7 - 5 = 2$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 1보다 작은 로그부등식의 해 구간의 길이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건과 부등호 반전 이차부등식 연립으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "밑이 1/2이므로 부등호 반전과 진수 조건 x>5 교집합을 모두 챙겨야 한다.",
    "level": "중",
    "primaryMethod": "진수 조건 x > 5를 세우고 밑 1/2에 의해 부등호 방향을 바꾼 이차부등식 (x-5)(x+2) < 18을 푼다.",
    "decisiveStep": "-4 < x < 7과 진수 조건 x > 5를 연립해 5 < x < 7을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "밑이 1보다 작은 로그부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "밑이 1/2인 로그부등식을 진수 조건과 함께 풀어 해 구간의 길이를 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-04"
    ],
    "conditionKeys": [
      "DOMAIN_CONSTRAINT"
    ],
    "integrationPattern": "DOMAIN_INTERSECTION",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "진수조건",
        "이차부등식"
      ],
      "condition": []
    },
    "hold": "",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용",
    "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
    "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-INEQ-DISC",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-INEQ-DISC"
    ],
    "content": "모든 실수 $x$에 대하여 이차부등식\n$$\\frac{x^2 - 2 \\times 5^k x + 4 \\times 5^k + 45}{10^{-10}} > 0$$\n이 항상 성립하도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$k < \\log_5 3$",
      "$k \\le \\log_5 9$",
      "$k > \\log_5 9$",
      "$0 < k < \\log_5 9$",
      "$k < \\log_5 9$"
    ],
    "answer": "⑤",
    "solution": "분모 $10^{-10} > 0$이므로 주어진 부등식이 모든 실수 $x$에 대하여 성립할 조건은 분자의 이차식이 항상 양수인 것이다.\n$$x^2 - 2 \\cdot 5^k x + 4 \\cdot 5^k + 45 > 0$$\n이차방정식의 판별식 $D < 0$이어야 하므로\n$$\n\\begin{aligned}\n\\frac{D}{4} = (-5^k)^2 - (4 \\cdot 5^k + 45) &< 0 \\\\\n(5^k)^2 - 4 \\cdot 5^k - 45 &< 0 \\\\\n(5^k - 9)(5^k + 5) &< 0\n\\end{aligned}\n$$\n$5^k + 5 > 0$이므로 $5^k < 9$, 즉 $k < \\log_5 9$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절대부등식 판별식을 지수부등식으로 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D/4 < 0 정리와 지수부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식을 5^k에 대한 이차부등식으로 풀어 지수의 부호 조건을 적용해야 한다.",
    "level": "중",
    "primaryMethod": "분모 10^(-10) > 0을 없애고 이차부등식의 판별식 D/4 = 5^(2k) - 4*5^k - 45 < 0을 푼다.",
    "decisiveStep": "(5^k - 9)(5^k + 5) < 0에서 5^k + 5 > 0이므로 5^k < 9, 즉 k < log_5 9를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "판별식과 지수부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차 절대부등식의 판별식 조건을 이차 지수부등식으로 푸는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "DISCRIMINANT_EXP_INEQ",
    "item4slot": {
      "given": [
        "이차부등식",
        "지수부등식"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "판별식",
        "인수분해"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-06-TRIG-SYM",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-06-TRIG-SYM"
    ],
    "content": "$1$부터 $12$까지의 자연수를 원소로 가지는 집합 $A$에 대하여 집합 $X$를\n$$X = \\left\\{x \\;\\middle|\\; x = \\sin\\frac{a\\pi}{13},\\ a \\in A\\right\\}$$\n라 하자. 집합 $X$의 원소의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$a \\in \\{1, 2, \\dots, 12\\}$에 대하여 $\\sin\\left(\\pi - \\frac{a\\pi}{13}\\right) = \\sin\\frac{a\\pi}{13}$이므로\n$$\\sin\\frac{(13 - a)\\pi}{13} = \\sin\\frac{a\\pi}{13}$$\n즉 $a = 1$과 $12$, $a = 2$와 $11$, $\\dots$, $a = 6$과 $7$이 서로 같은 값을 갖는다.\n또한 $0 < \\frac{a\\pi}{13} < \\frac{\\pi}{2}$ ($a = 1, 2, 3, 4, 5, 6$)에서 함수 $y = \\sin x$는 순증가하므로\n$$\\sin\\frac{\\pi}{13} < \\sin\\frac{2\\pi}{13} < \\sin\\frac{3\\pi}{13} < \\sin\\frac{4\\pi}{13} < \\sin\\frac{5\\pi}{13} < \\sin\\frac{6\\pi}{13}$$\n의 $6$개 값은 모두 서로 다르다.\n따라서 집합 $X$의 원소의 개수는 $6$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인함수의 대칭성을 이용해 집합의 서로 다른 원소 개수를 세는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "domain": "[0, pi]",
      "elements": [
        "y = sin x 곡선",
        "대칭축 x = pi/2 점선",
        "x = a*pi/13 (a=1..12) 12개 점과 6개의 서로 다른 높이 점선"
      ],
      "reason": "x=π/2 대칭에 의해 12개의 각이 6쌍의 동일한 함숫값을 가짐을 사인 곡선 위에서 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭성으로 중복 쌍을 묶고 (0, π/2) 내 순증가로 서로 다름을 확인해야 한다.",
    "level": "중",
    "primaryMethod": "sin(π-θ) = sinθ 대칭성과 (0, π/2)에서의 단조증가성을 이용해 서로 다른 사인값 6개를 센다.",
    "decisiveStep": "a와 13-a가 같은 값을 갖고 1~6에서는 순증가해 모두 다름을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 성질",
      "l4": "사인함수의 대칭성과 원소의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "sin(aπ/13) 집합의 서로 다른 원소 개수를 대칭성으로 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-06"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "집합",
        "삼각함수",
        "자연수"
      ],
      "goal": [
        "원소의개수"
      ],
      "method": [
        "대칭성",
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q12-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q12-solution.svg",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG-SYM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-SYM"
    ],
    "content": "함수 $f(x) = \\log_4 x$에 대하여 함수 $y = f(x)$의 그래프를 $x$축에 대하여 대칭이동시킨 후 $y$축의 방향으로 $m$만큼 평행이동시키면 함수 $y = g(x)$의 그래프가 된다. 두 함수 $y = f(x)$의 그래프와 $y = g(x)$의 그래프가 직선 $y = 4$에 대하여 대칭일 때, 상수 $m$의 값은?",
    "choices": [
      "$4$",
      "$6$",
      "$7$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$y = \\log_4 x$의 그래프를 $x$축에 대하여 대칭이동하면 $y = -\\log_4 x$이고, 이를 $y$축의 방향으로 $m$만큼 평행이동하면\n$$g(x) = -\\log_4 x + m$$\n두 함수 $y = f(x)$와 $y = g(x)$의 그래프가 직선 $y = 4$에 대하여 대칭이므로 모든 $x > 0$에 대하여\n$$\\frac{f(x) + g(x)}{2} = 4 \\implies f(x) + g(x) = 8$$\n즉 $\\log_4 x + (-\\log_4 x + m) = m = 8$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그함수의 대칭·평행이동 후 수평선 대칭 조건으로 상수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_SYMMETRY",
      "domain": "(0, 10]",
      "elements": [
        "y = log_4 x 곡선",
        "y = -log_4 x + 8 곡선",
        "대칭축 y = 4 점선",
        "교점 (256, 4) 방향 개형"
      ],
      "reason": "y=4를 축으로 대칭인 두 로그곡선의 중점 관계 (f(x)+g(x))/2 = 4를 시각화한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선 y=k에 대한 두 함수 그래프의 대칭 조건을 식으로 세우면 바로 풀린다.",
    "level": "중",
    "primaryMethod": "g(x) = -log_4 x + m을 구한 뒤 직선 y = 4 대칭 조건 (f(x)+g(x))/2 = 4로부터 m을 구한다.",
    "decisiveStep": "y = 4 대칭이 곧 f(x) + g(x) = 8임을 적용해 m = 8을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동과 대칭이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "x축 대칭 후 평행이동한 로그함수가 직선 y=4에 대해 원래 함수와 대칭일 때 이동량을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "직선"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "대칭이동",
        "평행이동"
      ],
      "condition": []
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q13-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q13-solution.svg",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION_REFLECTION"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-ABS-ROOT",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-ABS-ROOT"
    ],
    "content": "$x$에 대한 방정식 $|2^{x+3} - 9| = k$가 한 개의 양의 실근과 한 개의 음의 실근을 갖도록 하는 모든 자연수 $k$의 값의 합은?",
    "choices": [
      "$28$",
      "$30$",
      "$35$",
      "$36$",
      "$42$"
    ],
    "answer": "③",
    "solution": "함수 $y = |2^{x+3} - 9|$의 그래프와 직선 $y = k$의 교점 중 $x > 0$인 교점과 $x < 0$인 교점이 각각 $1$개씩 존재해야 한다.\n먼저 $y = 2^{x+3} - 9$는 증가함수이고 점근선은 $y = -9$, $y$절편은 $x = 0$일 때 $2^3 - 9 = -1$, $x$절편은 $2^{x+3} = 9$, 즉 $x = \\log_2 9 - 3 > 0$이다.\n따라서 절댓값을 씌운 함수 $y = |2^{x+3} - 9|$의 그래프는:\n- $x < \\log_2 9 - 3$에서 $y = 9 - 2^{x+3}$ (감소함수)이며, $x \\to -\\infty$일 때 점근선 $y = 9$에 한없이 가까워지고 $x = 0$에서 $y = 1$을 지난다.\n- $x \\ge \\log_2 9 - 3$에서 $y = 2^{x+3} - 9$ (증가함수)이다.\n그러므로 직선 $y = k$가 $x < 0$에서 $1$개, $x > 0$에서 $1$개의 교점을 가지려면\n$$1 < k < 9$$\n이를 만족시키는 자연수 $k$는 $2, 3, 4, 5, 6, 7, 8$이고 그 합은 다음과 같다.\n$$2 + 3 + 4 + 5 + 6 + 7 + 8 = 35$$\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 지수함수의 그래프와 직선 y=k의 양근·음근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_ABS_GRAPH",
      "domain": "[-4, 2]",
      "elements": [
        "y = |2^(x+3) - 9| 그래프",
        "점근선 y = 9 점선",
        "y절편 (0, 1) 표시",
        "수평선 y = k (1 < k < 9)"
      ],
      "reason": "y절편 (0, 1)과 점근선 y=9 사이에 직선 y=k가 놓일 때 양근 1개와 음근 1개가 생김을 시각화한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 y=9와 y절편 y=1을 경계로 근의 부호가 갈림을 그래프 개형으로 정확히 짚어야 한다.",
    "level": "중",
    "primaryMethod": "y = |2^(x+3)-9|의 점근선 y=9와 y절편 y=1을 구해 양근 1개·음근 1개 조건 1 < k < 9를 찾는다.",
    "decisiveStep": "y절편 y=1보다 크고 점근선 y=9보다 작아야 음수 쪽과 양수 쪽에서 각각 1개씩 만남을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "절댓값이 포함된 지수방정식의 실근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "절댓값 지수함수가 양의 실근 1개와 음의 실근 1개를 갖도록 하는 자연수 k의 합을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수방정식",
        "절댓값",
        "자연수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "그래프",
        "점근선"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q14-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q14-solution.svg",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용",
    "problemTypeKey": "PT_EXPONENTIAL_EQUATION_SUBSTITUTION",
    "templateKey": "TPL_EXPONENTIAL_EQUATION_SUBSTITUTION_ABS_ROOTCOUNT"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-02-LOG-INT-GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-02-LOG-INT-GRAPH"
    ],
    "content": "$\\log_3(-x^2 + ax + 18)$의 값이 자연수가 되도록 하는 실수 $x$의 개수가 $5$일 때, 양수 $a$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$g(x) = -x^2 + ax + 18$이라 하면 $\\log_3 g(x) = k$ ($k$는 자연수), 즉 $g(x) = 3^k$ ($k = 1, 2, 3, \\dots$)을 만족시키는 실수 $x$의 개수가 총 $5$개여야 한다.\n이차방정식 $g(x) = 3^k$의 실근의 개수는 직선 $y = 3^k$과 포물선 $y = g(x)$의 교점의 개수이므로 $0, 1, 2$ 중 하나이다.\n총 교점의 개수가 $5$개(홀수)이려면 포물선의 꼭짓점이 어떤 수평선 $y = 3^m$에 접하여 교점이 $1$개 생기고, 그보다 작은 모든 자연수 $k$에 대하여 $2$개씩 교점이 생겨야 한다.\n따라서 $k = 1, 2$에서 각 $2$개씩, $k = 3$에서 $1$개의 교점이 생겨 총 $2 + 2 + 1 = 5$개가 되려면 $g(x)$의 최댓값이 $3^3 = 27$이어야 한다.\n$$g(x) = -\\left(x - \\frac{a}{2}\\right)^2 + \\frac{a^2}{4} + 18$$\n이므로 최댓값 $\\frac{a^2}{4} + 18 = 27$에서 $\\frac{a^2}{4} = 9$, 즉 $a^2 = 36$이다.\n$a > 0$이므로 $a = 6$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식을 진수로 갖는 로그값이 자연수가 되는 실근 개수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "QUADRATIC_LEVEL_SETS",
      "domain": "[-3, 9]",
      "elements": [
        "g(x) = -x^2 + 6x + 18 포물선",
        "y = 3 (교점 2개)",
        "y = 9 (교점 2개)",
        "y = 27 (꼭짓점 (3, 27) 접점 1개)"
      ],
      "reason": "포물선의 꼭짓점이 y=27에 접하고 y=3, y=9와 각각 2번 만나 총 5개의 실근이 됨을 시각화한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실근 개수가 홀수 5개이므로 최댓값이 반드시 3^3=27과 일치해야 함을 추론해야 한다.",
    "level": "상",
    "primaryMethod": "g(x)=3^k의 교점 수가 홀수(5개)이려면 꼭짓점이 3^3=27에 접해야 함을 이용해 a^2/4 + 18 = 27을 푼다.",
    "decisiveStep": "실근 5개 = 2 + 2 + 1이므로 이차함수 최댓값이 3^3 = 27이어야 함을 파악하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그의 성질",
      "l4": "로그가 자연수가 될 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "이차함수 진수의 로그값이 자연수가 되는 실수 x의 개수가 홀수(5개)일 때 계수를 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "GRAPH_INTERSECT_CNT",
    "item4slot": {
      "given": [
        "로그",
        "자연수"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "그래프",
        "이차함수"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q15-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q15-solution.svg",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_GRAPH_INTERSECTION_COUNT"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "conceptClusterKey": "H15-M1-04-LOG-INEQ-SYM",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ-SYM"
    ],
    "content": "좌표평면 위에 곡선 $y = \\log_{\\frac{1}{4}} x$와 $x$축 위에 서로 다른 세 점 $\\mathrm{A}(x_1, 0)$, $\\mathrm{B}(x_2, 0)$, $\\mathrm{C}(x_3, 0)$이 있다. $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$일 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은? (단, $1 < x_1 < x_2 < x_3$)\n\n\n<보기>\nㄱ. $\\log_{\\frac{1}{4}}(x_2 - x_1) = \\log_{\\frac{1}{4}}(x_3 - x_2)$\nㄴ. $\\log_{\\frac{1}{4}}(x_1 + x_2 + x_3) = \\log_{\\frac{1}{4}}(3x_2)$\nㄷ. $\\log_{\\frac{1}{4}}\\frac{x_2}{x_1} > \\log_{\\frac{1}{4}}\\frac{x_3}{x_2}$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ",
      "ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$1 < x_1 < x_2 < x_3$이고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$이므로 $x_2 - x_1 = x_3 - x_2 = d$ ($d > 0$)라 하자.\n\nㄱ. 두 차는 모두 $d>0$이므로 로그값도 같다.\n$$\\log_{\\frac14}(x_2-x_1)=\\log_{\\frac14}(x_3-x_2)$$\n따라서 ㄱ은 참이다.\n\nㄴ. $x_1=x_2-d$, $x_3=x_2+d$이므로 $x_1+x_2+x_3=3x_2$이다.\n$$\\log_{\\frac14}(x_1+x_2+x_3)=\\log_{\\frac14}(3x_2)$$\n따라서 ㄴ은 참이다.\n\nㄷ. 두 진수의 차를 정리한다.\n$$\n\\begin{aligned}\n\\frac{x_2}{x_1}-\\frac{x_3}{x_2}\n&=\\frac{x_2^2-x_1x_3}{x_1x_2}\\\\\n&=\\frac{x_2^2-(x_2-d)(x_2+d)}{x_1x_2}\\\\\n&=\\frac{d^2}{x_1x_2}>0\n\\end{aligned}\n$$\n따라서 $\\frac{x_2}{x_1}>\\frac{x_3}{x_2}$이다. 밑이 $\\frac14$이므로 로그함수는 감소한다.\n$$\\log_{\\frac14}\\frac{x_2}{x_1}<\\log_{\\frac14}\\frac{x_3}{x_2}$$\n따라서 ㄷ은 거짓이다.\n\n따라서 옳은 것은 ㄱ, ㄴ이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "LOG_THREE_POINTS_XAXIS",
      "domain": "[0, 8]",
      "elements": [
        "y = log_(1/4) x 곡선",
        "x축 위 등간격 세 점 A(x1,0), B(x2,0), C(x3,0)",
        "AB = BC 등호 표식"
      ],
      "reason": "원본에 그림이 포함된 문항으로 감소 로그곡선과 x축 위 등간격 세 점 A, B, C를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_THREE_POINTS_XAXIS",
      "domain": "[0, 8]",
      "elements": [
        "y = log_(1/4) x 곡선",
        "A(x2-d, 0), B(x2, 0), C(x2+d, 0)",
        "간격 d 표시"
      ],
      "reason": "x2 - x1 = x3 - x2 = d로 놓은 등차수열 구조와 밑 1/4에서의 부등호 반전을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 진수의 대소 비교 후 밑이 1/4(<1)일 때 부등호 방향이 바뀜을 정확히 판단해야 한다.",
    "level": "중",
    "primaryMethod": "x1, x2, x3가 등차수열임을 이용해 ㄱ, ㄴ을 확인하고 x2/x1 > x3/x2와 감소 로그함수로 ㄷ을 판별한다.",
    "decisiveStep": "x2^2 - x1*x3 = d^2 > 0에서 진수 x2/x1 > x3/x2를 얻고 밑 1/4이므로 부등호가 뒤집힘을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "로그함수의 대소 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "등간격 세 점에 대한 감소 로그함수 값의 등식·부등식을 판별하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "좌표"
      ],
      "goal": [
        "부등식"
      ],
      "method": [
        "증가감소",
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q16-problem.plan.json",
    "image": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q16-problem.svg",
    "imageSizeOverride": "tall",
    "imageScale": 100,
    "layoutForce": "subjective-2up",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q16-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q16-solution.svg",
    "problemTypeKey": "PT_LOG_FUNCTION_INEQUALITY",
    "templateKey": "TPL_LOG_VALUE_ORDER_COMPARISON"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-EQ-PAIR",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-EQ-PAIR"
    ],
    "content": "$1$보다 크고 $60$보다 작은 두 자연수 $a, b$에 대하여 $\\frac{\\log\\sqrt{b}}{\\log a} = \\frac{\\log a}{\\log\\sqrt{b}}$를 만족시키는 순서쌍 $(a, b)$의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$a > 1$, $b > 1$이므로 $\\log a > 0$, $\\log\\sqrt{b} > 0$이다.\n주어진 비례식에서 $(\\log\\sqrt{b})^2 = (\\log a)^2$이고 양수 조건에 의해\n$$\\log\\sqrt{b} = \\log a \\implies \\sqrt{b} = a \\implies b = a^2$$\n$1 < a < 60$이고 $1 < b < 60$인 자연수이므로 $1 < a^2 < 60$이어야 한다.\n$2^2 = 4, 3^2 = 9, \\dots, 7^2 = 49 < 60$이고 $8^2 = 64 > 60$이므로 가능한 자연수 $a$는 $2, 3, 4, 5, 6, 7$의 $6$개이며 각 $a$마다 $b = a^2$이 유일하게 정해진다.\n따라서 순서쌍 $(a, b)$의 개수는 $6$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그 등식을 만족시키는 자연수 순서쌍의 개수를 세는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양수 조건에 의한 b = a^2 도출과 제곱수 카운팅으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "a>1, b>1 조건으로 음수 로그 경우를 배제하고 60 미만의 제곱수 개수를 정확히 세어야 한다.",
    "level": "중",
    "primaryMethod": "a>1, b>1 조건에서 (log sqrt(b))^2 = (log a)^2을 풀어 b = a^2 < 60인 자연수 a를 센다.",
    "decisiveStep": "log a > 0, log sqrt(b) > 0이므로 b = a^2만 가능함을 확인하고 2 <= a <= 7의 6개를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그방정식",
      "l4": "로그 등식을 만족시키는 순서쌍"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "역수 관계 로그 등식을 만족시키는 범위 내 자연수 순서쌍 개수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "자연수",
        "등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "로그방정식"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_POWER"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG-GEOM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-GEOM"
    ],
    "content": "선분 $\\mathrm{AB}$를 지름으로 하는 반원이 있다. 선분 $\\mathrm{AB}$의 중점을 $\\mathrm{O}$라 하고, 호 $\\mathrm{AB}$ 위의 점 $\\mathrm{P}$에 대하여 선분 $\\mathrm{AP}$의 중점 $\\mathrm{Q}$에서 선분 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{R}$이라 하자. $\\angle \\mathrm{PAB} = 30^\\circ$이고 $\\log_3(\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{OR}}) = \\frac{2}{3}$일 때, 삼각형 $\\mathrm{PAB}$의 넓이는 $k\\sqrt[6]{3}$이다. 상수 $k$의 값은?",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$12$",
      "$16$"
    ],
    "answer": "③",
    "solution": "반원의 반지름의 길이를 $r$이라 하면 $\\overline{\\mathrm{AB}} = 2r$이고, $\\mathrm{AB}$가 지름이므로 $\\angle \\mathrm{APB} = 90^\\circ$이다.\n직각삼각형 $\\mathrm{PAB}$에서 $\\angle \\mathrm{PAB} = 30^\\circ$이므로\n$$\\overline{\\mathrm{AP}} = 2r\\cos 30^\\circ = \\sqrt{3}r, \\quad \\overline{\\mathrm{PB}} = 2r\\sin 30^\\circ = r$$\n점 $\\mathrm{Q}$는 $\\overline{\\mathrm{AP}}$의 중점이므로 $\\overline{\\mathrm{AQ}} = \\frac{\\sqrt{3}}{2}r$이고, 직각삼각형 $\\mathrm{AQR}$에서\n$$\\overline{\\mathrm{AR}} = \\overline{\\mathrm{AQ}}\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}r \\times \\frac{\\sqrt{3}}{2} = \\frac{3}{4}r$$\n따라서 $\\overline{\\mathrm{OR}} = \\overline{\\mathrm{OA}} - \\overline{\\mathrm{AR}} = r - \\frac{3}{4}r = \\frac{1}{4}r$이다.\n조건 $\\log_3(\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{OR}}) = \\frac{2}{3}$에 대입하면\n$$\n\\begin{aligned}\n\\frac{3}{4}r \\times \\frac{1}{4}r &= 3^{\\frac{2}{3}} \\\\\n\\frac{3}{16}r^2 &= 3^{\\frac{2}{3}} \\\\\nr^2 &= 16 \\cdot 3^{-\\frac{1}{3}}\n\\end{aligned}\n$$\n그러므로 삼각형 $\\mathrm{PAB}$의 넓이는 다음과 같다.\n$$\n\\begin{aligned}\n\\triangle \\mathrm{PAB} &= \\frac{1}{2} \\times \\overline{\\mathrm{AP}} \\times \\overline{\\mathrm{PB}} \\\\\n&= \\frac{1}{2} \\times \\sqrt{3}r \\times r = \\frac{\\sqrt{3}}{2}r^2 \\\\\n&= \\frac{3^{\\frac{1}{2}}}{2} \\times 16 \\cdot 3^{-\\frac{1}{3}} = 8 \\cdot 3^{\\frac{1}{6}} = 8\\sqrt[6]{3}\n\\end{aligned}\n$$\n따라서 $k = 8$이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "SEMICIRCLE_CHORD_PROJ",
      "domain": "[-3, 3]",
      "elements": [
        "지름 AB와 중점 O인 반원",
        "호 위 점 P",
        "AP의 중점 Q",
        "수선의 발 R (직각표식)",
        "각 PAB = 30도 표시"
      ],
      "reason": "원본에 그림이 포함된 문항으로 반원 내 현 AP, 중점 Q, 수선의 발 R 기하 구조를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SEMICIRCLE_CHORD_PROJ",
      "domain": "[-3, 3]",
      "elements": [
        "반원 및 직각삼각형 PAB (각 APB=90도)",
        "AR = 3r/4, OR = r/4 길이 표식",
        "AP = sqrt(3)r, PB = r 표식"
      ],
      "reason": "지름에 대한 원주각 90°와 30° 직각삼각형 비로 AR, OR을 r로 표현함을 도형으로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중등 기하(지름 원주각 90°, 30° 특수비)와 유리수 지수 연산을 결합해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "지름 AB의 원주각 90°와 30° 삼각비로 AR=3r/4, OR=r/4를 구한 뒤 로그식으로 r^2을 구해 넓이를 계산한다.",
    "decisiveStep": "(3/16)r^2 = 3^(2/3)에서 r^2 = 16 * 3^(-1/3)을 구해 (sqrt(3)/2)r^2 = 8 * 3^(1/6)을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻과 성질",
      "l4": "도형과 로그의 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "반원 위의 30도 직각삼각형 선분 곱이 로그로 주어졌을 때 삼각형 넓이를 유리수 지수로 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-01"
    ],
    "conditionKeys": [],
    "integrationPattern": "GEOM_LOG_BRIDGE",
    "item4slot": {
      "given": [
        "원",
        "각",
        "로그"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "삼각비",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q18-problem.plan.json",
    "image": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q18-problem.svg",
    "imageSizeOverride": "tall",
    "imageScale": 100,
    "layoutForce": "subjective-2up",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q18-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q18-solution.svg"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG-INV-AREA",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-INV-AREA"
    ],
    "content": "두 함수 $f(x) = \\log_2(x - 4) - 2$, $g(x) = \\log_2|x - 4| - 2$에 대하여 곡선 $y = g(x)$와 직선 $y = 2$가 만나는 두 점을 $\\mathrm{A}(x_1, y_1)$, $\\mathrm{B}(x_2, y_2)$라 하자. 점 $\\mathrm{B}$를 지나고 기울기가 $-1$인 직선과 함수 $y = f(x)$의 역함수의 그래프의 교점을 $\\mathrm{C}$라 할 때, 삼각형 $\\mathrm{ABC}$의 넓이는? (단, $x_1 < x_2$)",
    "choices": [
      "$144$",
      "$216$",
      "$256$",
      "$288$",
      "$320$"
    ],
    "answer": "④",
    "solution": "$g(x) = 2$에서 $\\log_2|x - 4| - 2 = 2$, 즉 $\\log_2|x - 4| = 4$이므로 $|x - 4| = 16$이다.\n따라서 $x - 4 = -16$ 또는 $x - 4 = 16$에서 $x_1 = -12$, $x_2 = 20$이므로\n$$\\mathrm{A}(-12, 2), \\quad \\mathrm{B}(20, 2)$$\n이때 $\\mathrm{B}(20, 2)$는 $x > 4$ 영역의 점이므로 곡선 $y = f(x)$ 위의 점이기도 하다.\n점 $\\mathrm{B}(20, 2)$를 지나고 기울기가 $-1$인 직선은 직선 $y = x$와 수직이므로, 이 직선과 $y = f(x)$의 역함수 $y = f^{-1}(x)$의 교점 $\\mathrm{C}$는 점 $\\mathrm{B}$를 직선 $y = x$에 대하여 대칭이동한 점이다.\n$$\\mathrm{C}(2, 20)$$\n(검산: $f^{-1}(x) = 2^{x+2} + 4$에서 $f^{-1}(2) = 2^4 + 4 = 20$이고, 기울기 $-1$ 직선 $y = -x + 22$ 위의 점이다.)\n선분 $\\mathrm{AB}$는 직선 $y = 2$ 위에 있으므로 $\\overline{\\mathrm{AB}} = 20 - (-12) = 32$이고, 점 $\\mathrm{C}(2, 20)$에서 직선 $y = 2$까지의 높이는 $20 - 2 = 18$이다.\n따라서 삼각형 $\\mathrm{ABC}$의 넓이는 다음과 같다.\n$$\\triangle \\mathrm{ABC} = \\frac{1}{2} \\times 32 \\times 18 = 288$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 로그함수와 역함수 대칭으로 이루어진 삼각형 넓이 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "LOG_INV_TRIANGLE",
      "domain": "[-14, 24]",
      "elements": [
        "y = g(x) 두 갈래 곡선 (x=4 대칭)",
        "수평선 y=2 및 교점 A(-12,2), B(20,2)",
        "y=f^(-1)(x) 곡선과 대칭선 y=x",
        "교점 C(2, 20) 및 삼각형 ABC"
      ],
      "reason": "기울기 -1 직선에 의한 교점 C가 B의 y=x 대칭점 (2, 20)임을 그래프로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 방정식으로 A, B를 구한 뒤 기울기 -1 직선과 역함수의 교점이 y=x 대칭점임을 연결해야 한다.",
    "level": "상",
    "primaryMethod": "g(x)=2에서 A(-12,2), B(20,2)를 구하고 B를 y=x 대칭한 C(2,20)을 찾아 삼각형 ABC의 넓이를 구한다.",
    "decisiveStep": "점 B가 y=f(x) 위의 점이고 기울기 -1 직선이 y=x에 수직이므로 C가 B의 y=x 대칭점 (2, 20)임을 파악하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 역함수",
      "l4": "역함수 그래프와 도형의 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "절댓값 로그함수의 교점과 역함수 대칭 교점으로 이루어진 삼각형의 넓이를 구하는 고난도 문항"
    },
    "crossConceptKeys": [
      "H15-M1-03"
    ],
    "conditionKeys": [],
    "integrationPattern": "INVERSE_SYMMETRY",
    "item4slot": {
      "given": [
        "로그함수",
        "절댓값",
        "역함수",
        "직선"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "대칭성",
        "로그방정식"
      ],
      "condition": []
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q19-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q19-solution.svg",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_GEOMETRY"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG-ABS-OPT",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-ABS-OPT"
    ],
    "content": "정수 $k$에 대하여 함수 $f(x) = 2\\cos\\frac{x}{6} + k$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기>\nㄱ. $y = f(x)$의 주기는 $12\\pi$이다.\nㄴ. $y = f(x)$의 치역의 원소 중 정수인 것의 개수는 $5$개이다.\nㄷ. $y = |f(x) - 2|$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m = 3$을 만족시키는 $k$의 값의 곱은 $3$이다.",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ"
    ],
    "answer": "①",
    "solution": "각 보기의 참·거짓을 판별한다.\n$$\n\\begin{aligned}\n\\text{ㄱ. } & \\text{주기 } T = \\frac{2\\pi}{\\frac{1}{6}} = 12\\pi \\quad (\\text{참}) \\\\\n\\text{ㄴ. } & -1 \\le \\cos\\frac{x}{6} \\le 1\\text{이므로 } f(x)\\text{의 치역은 } \\{y \\mid k - 2 \\le y \\le k + 2\\}\\text{이다.} \\\\\n& k\\text{가 정수이므로 치역에 속하는 정수는 } k-2, k-1, k, k+1, k+2\\text{의 } 5\\text{개이다. (참)} \\\\\n\\text{ㄷ. } & f(x) - 2 = 2\\cos\\frac{x}{6} + (k - 2)\\text{의 치역은 } [k - 4, k]\\text{이다.} \\\\\n& \\text{만약 } k - 4 \\ge 0\\text{ 또는 } k \\le 0\\text{이면 } |f(x) - 2|\\text{의 최댓값과 최솟값의 차는 구간의 길이 } 4\\text{가 되어 } M - m = 4 \\ne 3\\text{이다.} \\\\\n& \\text{따라서 } k - 4 < 0 < k\\text{, 즉 } 0 < k < 4\\text{이어야 하며, 이때 최솟값 } m = 0\\text{이고 최댓값 } M = \\max(|k-4|, |k|)\\text{이다.} \\\\\n& M - m = 3\\text{이 되려면 } \\max(4 - k, k) = 3\\text{이어야 하므로 } k = 1\\text{ 또는 } k = 3\\text{이다.} \\\\\n& \\text{두 값의 곱은 } 1 \\times 3 = 3\\text{이다. (참)}\n\\end{aligned}\n$$\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "코사인함수의 주기, 정수 치역, 절댓값 평행이동 함수의 최대·최소 차를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_ABS_RANGE",
      "domain": "[-4, 4]",
      "elements": [
        "치역 구간 [k-4, k]와 원점 0 위치",
        "k=1일 때 [-3, 1] -> |y| in [0, 3]",
        "k=3일 때 [-1, 3] -> |y| in [0, 3]"
      ],
      "reason": "구간 [k-4, k]가 0을 포함할 때 절댓값의 최솟값이 0이 되고 최댓값이 3이 되는 두 정수 k=1, 3을 수직선으로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "|f(x)-2|의 최댓값과 최솟값의 차가 3이 되려면 치역 구간이 0을 비대칭으로 포함해야 함을 정확히 분석해야 한다.",
    "level": "상",
    "primaryMethod": "주기 12π와 정수 치역 5개를 확인한 뒤 [k-4, k]가 0을 포함할 때 M-m=3이 되는 k=1, 3을 구한다.",
    "decisiveStep": "0 ∈ (k-4, k)일 때 m=0이고 M = max(4-k, k) = 3이 되어 k=1, 3이 도출되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "삼각함수의 그래프",
      "l4": "절댓값이 포함된 삼각함수의 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "코사인함수의 주기·정수 치역과 절댓값 변환 함수의 진폭 조건을 종합 판별하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "절댓값",
        "정수"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "주기",
        "경우분류"
      ],
      "condition": [
        "정수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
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
    "content": "$\\theta$가 제$3$사분면의 각이고 $\\cos\\theta + \\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = \\frac{\\sqrt{7}}{5}$일 때, $\\sqrt{-\\sin\\theta}\\sqrt{-\\cos\\theta}$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{3}{5}$",
    "solution": "$\\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = -\\sin\\theta$이므로 주어진 조건은 다음과 같다.\n$$\\cos\\theta - \\sin\\theta = \\frac{\\sqrt{7}}{5}$$\n양변을 제곱하고 $\\sin^2\\theta + \\cos^2\\theta = 1$을 적용하면\n$$\n\\begin{aligned}\n(\\cos\\theta - \\sin\\theta)^2 &= \\frac{7}{25} \\\\\n1 - 2\\sin\\theta\\cos\\theta &= \\frac{7}{25} \\\\\n2\\sin\\theta\\cos\\theta &= \\frac{18}{25} \\\\\n\\sin\\theta\\cos\\theta &= \\frac{9}{25}\n\\end{aligned}\n$$\n$\\theta$가 제$3$사분면의 각이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$이고, 따라서 $-\\sin\\theta > 0$, $-\\cos\\theta > 0$이다.\n그러므로 구하는 식의 값은 다음과 같다.\n$$\\sqrt{-\\sin\\theta}\\sqrt{-\\cos\\theta} = \\sqrt{(-\\sin\\theta)(-\\cos\\theta)} = \\sqrt{\\sin\\theta\\cos\\theta} = \\sqrt{\\frac{9}{25}} = \\frac{3}{5}$$\n따라서 구하는 값은 $\\frac{3}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "각변환과 제곱근의 부호 성질을 이용해 삼각함수의 곱을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양수 확인 후 근호 합치기 및 곱셈공식 전개로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제3사분면에서 -sinθ, -cosθ가 모두 양수임을 근거로 제곱근 곱셈을 정당화해야 한다.",
    "level": "중",
    "primaryMethod": "cos(π/2+θ) = -sinθ를 제곱해 sinθcosθ = 9/25를 구하고 -sinθ>0, -cosθ>0임을 밝혀 근호를 합친다.",
    "decisiveStep": "제3사분면이므로 -sinθ > 0, -cosθ > 0이어서 sqrt(-sinθ)sqrt(-cosθ) = sqrt(sinθcosθ)가 성립함을 서술하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수 사이의 관계",
      "l4": "삼각함수의 합·차와 곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "제3사분면 각의 부호 조건으로 두 양수 제곱근을 합쳐 값을 구하는 서술형 문항"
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
        "삼각함수의성질",
        "곱셈공식"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP-LINE-DIV",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-LINE-DIV"
    ],
    "content": "직선 $y = -x + k$와 $y$축의 교점을 $\\mathrm{A}$라 하고, 직선 $y = -x + k$가 두 함수 $y = 9^x - 4$, $y = 3^{x+a} + 2$의 그래프와 만나는 점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 하자. 점 $\\mathrm{C}$의 $x$좌표가 $3$이고, 점 $\\mathrm{A}$가 선분 $\\mathrm{BC}$를 $1 : 3$으로 외분하는 점일 때, 상수 $a, k$의 값을 각각 구하시오.",
    "choices": [],
    "answer": "$a = -3,\\ k = 6$",
    "solution": "세 점 $\\mathrm{A}$, $\\mathrm{B}$, $\\mathrm{C}$가 모두 직선 $y = -x + k$ 위의 점이고, 점 $\\mathrm{A}$는 $y$축 위의 점이므로 $x_{\\mathrm{A}} = 0$이다.\n점 $\\mathrm{C}$의 $x$좌표가 $3$이고 점 $\\mathrm{B}$의 $x$좌표를 $b$라 할 때, 점 $\\mathrm{A}(0, k)$가 선분 $\\mathrm{BC}$를 $1 : 3$으로 외분하는 점이므로\n$$0 = \\frac{1 \\cdot 3 - 3 \\cdot b}{1 - 3} \\implies 3 - 3b = 0 \\implies b = 1$$\n따라서 점 $\\mathrm{B}$의 $x$좌표는 $1$이고, $\\mathrm{B}$는 곡선 $y = 9^x - 4$ 위의 점이므로\n$$y_{\\mathrm{B}} = 9^1 - 4 = 5 \\implies \\mathrm{B}(1, 5)$$\n점 $\\mathrm{B}(1, 5)$가 직선 $y = -x + k$ 위의 점이므로\n$$5 = -1 + k \\implies k = 6$$\n따라서 직선의 방정식은 $y = -x + 6$이고, 점 $\\mathrm{C}$의 $x$좌표가 $3$이므로 $y_{\\mathrm{C}} = -3 + 6 = 3$, 즉 $\\mathrm{C}(3, 3)$이다.\n점 $\\mathrm{C}(3, 3)$이 곡선 $y = 3^{x+a} + 2$ 위의 점이므로\n$$3 = 3^{3+a} + 2 \\implies 3^{3+a} = 1 = 3^0 \\implies a = -3$$\n따라서 $a = -3$, $k = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 두 지수곡선의 교점 및 외분점 조건으로 상수를 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "EXP_LINE_EXT_DIV",
      "domain": "[-1, 4]",
      "elements": [
        "직선 y=-x+6",
        "y=9^x-4 곡선과 교점 B(1,5)",
        "y=3^(x-3)+2 곡선과 교점 C(3,3)",
        "y절편 A(0, 6)",
        "외분비 AB:AC = 1:3 표시"
      ],
      "reason": "직선 위의 세 점 A(0,6), B(1,5), C(3,3)의 x좌표 비 1:3 외분 구조를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분점 공식으로 교점 B의 x좌표를 먼저 구한 뒤 직선과 지수곡선에 순차 대입해야 한다.",
    "level": "상",
    "primaryMethod": "외분점 공식으로 B의 x좌표 1을 먼저 구해 B(1, 5)에서 k=6을 확정하고 C(3, 3)에서 a=-3을 구한다.",
    "decisiveStep": "y절편 A의 x좌표 0이 B(b)와 C(3)의 1:3 외분점임을 이용해 b=1을 도출하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "지수함수와 직선의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "일차함수와 두 지수함수의 교점 및 외분점 조건으로 평행이동 상수를 구하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "GEOM_FUNC_BRIDGE",
    "item4slot": {
      "given": [
        "지수함수",
        "직선",
        "외분"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "외분",
        "대입"
      ],
      "condition": []
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사4/q22-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사4/q22-solution.svg",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG-INTERSECT-CENTROID",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG-INTERSECT-CENTROID"
    ],
    "content": "양수 $k$에 대하여 세 함수 $f(x) = \\log_{\\frac{1}{4}}(x + 4)$, $g(x) = \\log_{16}(x + 4)$, $h(x) = \\log_4(x - k)$가 있다. 두 함수 $y = f(x)$, $y = g(x)$의 그래프의 교점을 $\\mathrm{A}$, 두 함수 $y = f(x)$, $y = h(x)$의 그래프의 교점을 $\\mathrm{B}$, 두 함수 $y = g(x)$, $y = h(x)$의 그래프의 교점을 $\\mathrm{C}$라 하고, 함수 $y = h(x)$의 그래프의 점근선이 두 함수 $y = f(x)$, $y = g(x)$의 그래프와 만나는 점을 각각 $\\mathrm{D}$, $\\mathrm{E}$라 하자. $\\overline{\\mathrm{DE}} = \\frac{3}{2}\\log_4 6$일 때, 삼각형 $\\mathrm{ABC}$의 무게중심의 $x$좌표를 구하시오.",
    "choices": [],
    "answer": "$\\frac{1 + \\sqrt{10}}{3}$",
    "solution": "$h(x) = \\log_4(x - k)$의 점근선은 직선 $x = k$이다. ($k > 0$)\n따라서 $\\mathrm{D}(k, \\log_{\\frac{1}{4}}(k+4)) = (k, -\\log_4(k+4))$, $\\mathrm{E}(k, \\log_{16}(k+4)) = \\left(k, \\frac{1}{2}\\log_4(k+4)\\right)$이다.\n선분 $\\mathrm{DE}$의 길이는 다음과 같다.\n$$\\overline{\\mathrm{DE}} = \\frac{1}{2}\\log_4(k+4) - \\{-\\log_4(k+4)\\} = \\frac{3}{2}\\log_4(k+4) = \\frac{3}{2}\\log_4 6$$\n따라서 $k + 4 = 6$에서 $k = 2$이므로 $h(x) = \\log_4(x - 2)$ ($x > 2$)이다.\n\n\n이제 세 교점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$의 $x$좌표를 각각 구한다.\n1) 점 $\\mathrm{A}$: $-\\log_4(x + 4) = \\frac{1}{2}\\log_4(x + 4) \\implies \\log_4(x + 4) = 0 \\implies x_{\\mathrm{A}} = -3$\n2) 점 $\\mathrm{B}$ ($x > 2$): $-\\log_4(x + 4) = \\log_4(x - 2) \\implies (x + 4)(x - 2) = 1$\n$$x^2 + 2x - 9 = 0 \\implies x_{\\mathrm{B}} = -1 + \\sqrt{10} \\quad (x_{\\mathrm{B}} > 2)$$\n3) 점 $\\mathrm{C}$ ($x > 2$): $\\frac{1}{2}\\log_4(x + 4) = \\log_4(x - 2) \\implies x + 4 = (x - 2)^2$\n$$x^2 - 5x = 0 \\implies x_{\\mathrm{C}} = 5 \\quad (x_{\\mathrm{C}} > 2)$$\n\n\n따라서 삼각형 $\\mathrm{ABC}$의 무게중심의 $x$좌표는 다음과 같다.\n$$\\frac{x_{\\mathrm{A}} + x_{\\mathrm{B}} + x_{\\mathrm{C}}}{3} = \\frac{-3 + (-1 + \\sqrt{10}) + 5}{3} = \\frac{1 + \\sqrt{10}}{3}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 로그함수의 교점과 점근선 거리 조건으로 무게중심을 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "THREE_LOG_INTERSECTIONS",
      "domain": "[-4, 7]",
      "elements": [
        "f(x)=-log_4(x+4), g(x)=1/2 log_4(x+4), h(x)=log_4(x-2)",
        "점근선 x=2 및 점 D, E",
        "교점 A(-3,0), B(-1+sqrt(10), y_B), C(5, y_C)",
        "삼각형 ABC"
      ],
      "reason": "세 로그곡선의 교점 A, B, C와 점근선 x=2 위의 선분 DE 관계를 그래프로 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 거리에서 k를 구한 뒤 서로 다른 세 로그방정식을 모두 x>2 조건 아래 정확히 풀어야 한다.",
    "level": "상",
    "primaryMethod": "점근선 x=k 위의 길이 DE = 3/2 log_4(k+4)로 k=2를 구한 뒤 세 로그방정식을 풀어 교점 x좌표 평균을 구한다.",
    "decisiveStep": "세 로그함수 밑을 4로 통일해 k=2와 세 교점 x=-3, -1+√10, 5를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "로그함수의 교점과 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "세 로그함수의 교점으로 이루어진 삼각형의 무게중심 x좌표를 구하는 서술형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [
      "DOMAIN_CONSTRAINT"
    ],
    "integrationPattern": "GEOM_FUNC_BRIDGE",
    "item4slot": {
      "given": [
        "로그함수",
        "점근선",
        "삼각형"
      ],
      "goal": [
        "좌표"
      ],
      "method": [
        "교점",
        "로그방정식",
        "무게중심"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO"
  }
];
