/* 23_순천여고_1학기_중간_고2_수학I_유사2 */
window.examTitle = "23_순천여고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "23_순천여고_1학기_중간_고2_수학I_유사2";
window.examMeta = {
  "stem": "23_순천여고_1학기_중간_고2_수학I_유사2",
  "sourceArchiveFile": "original/high/h2/1mid/23_순천여고_1학기_중간_고2_수학I.js",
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
    "content": "반지름의 길이가 $10$이고, 중심각의 크기가 $\\frac{\\pi}{5}$인 부채꼴의 넓이는?",
    "choices": [
      "$5\\pi$",
      "$10\\pi$",
      "$15\\pi$",
      "$20\\pi$",
      "$25\\pi$"
    ],
    "answer": "②",
    "solution": "반지름의 길이가 $r = 10$, 중심각의 크기가 $\\theta = \\frac{\\pi}{5}$인 부채꼴의 넓이 $S$는 $$\\begin{aligned} S &= \\frac{1}{2} r^2 \\theta \\\\ &= \\frac{1}{2} \\times 10^2 \\times \\frac{\\pi}{5} \\\\ &= 50 \\times \\frac{\\pi}{5} = 10\\pi \\end{aligned}$$ 이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 중심각으로 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=10",
        "중심각 θ=π/5",
        "넓이 S=10π 표기"
      ],
      "reason": "부채꼴의 넓이 공식 S=(1/2)r^2θ의 대응 요소를 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴의 넓이 공식에 반지름과 중심각을 직접 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴 넓이 공식 S = (1/2)r^2 theta에 r=10, theta=pi/5를 대입해 넓이를 구한다.",
    "decisiveStep": "(1/2) * 10^2 * (pi/5) = 10pi를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-030 (DIRECT_ACTIVE): 호도법에서 부채꼴의 넓이 공식을 적용하는 기초 문항"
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
    "content": "$\\left(5^{\\sqrt{2}}\\right)^{\\sqrt{2}} + 5^{\\frac{3}{2}} \\times \\frac{1}{\\sqrt{5}}$의 값은?",
    "choices": [
      "$35$",
      "$30$",
      "$25$",
      "$20$",
      "$15$"
    ],
    "answer": "②",
    "solution": "실수 지수법칙을 적용하면 $$\\begin{aligned} \\left(5^{\\sqrt{2}}\\right)^{\\sqrt{2}} + 5^{\\frac{3}{2}} \\times \\frac{1}{\\sqrt{5}} &= 5^{\\sqrt{2}\\cdot\\sqrt{2}} + 5^{\\frac{3}{2}} \\times 5^{-\\frac{1}{2}} \\\\ &= 5^2 + 5^{\\frac{3}{2} - \\frac{1}{2}} \\\\ &= 25 + 5 = 30 \\end{aligned}$$ 이다. 정답은 ②이다.",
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
    "difficultyReason": "지수법칙을 두 항에 각각 한 번씩 적용하면 바로 값이 나오는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "실수 지수법칙 (5^sqrt(2))^sqrt(2)=5^2와 유리수 지수 덧셈 5^(3/2)*5^(-1/2)=5를 계산해 합한다.",
    "decisiveStep": "5^2 = 25와 5^1 = 5를 각각 구해 더하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-005 (FAMILY_ACTIVE): 실수·유리수 지수법칙을 적용하는 계산 문항"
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
    "content": "$1$이 아닌 두 양수 $a, b$에 대하여 $6\\log a = 5\\log b$일 때, $15\\log_a b$의 값은?",
    "choices": [
      "$\\frac{5}{6}$",
      "$12$",
      "$\\frac{25}{2}$",
      "$15$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$a, b$가 $1$이 아닌 양수이므로 $\\log a \\neq 0$이다. 주어진 등식 $6\\log a = 5\\log b$에서 $$\\frac{\\log b}{\\log a} = \\frac{6}{5}$$ 이고, 밑의 변환 공식에 의해 $\\log_a b = \\frac{\\log b}{\\log a} = \\frac{6}{5}$이다. 따라서 $$15\\log_a b = 15 \\times \\frac{6}{5} = 18$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "상용로그 비를 밑 변환 공식에 바로 대입하면 풀리는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "6log a = 5log b에서 log b / log a = 6/5를 구하고 밑 변환 공식 log_a b = log b / log a를 적용한다.",
    "decisiveStep": "log_a b = 6/5임을 구해 15 * (6/5) = 18을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 상용로그 비례식과 밑의 변환 공식을 결합한 문항"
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
    "content": "다음 중 옳은 것은?",
    "choices": [
      "$-27$의 세제곱근 중 실수인 것은 $1$개이다.",
      "$81$의 네제곱근 중 실수인 것은 $1$개이다.",
      "$-81$의 네제곱근 중 실수인 것은 $1$개이다.",
      "$125$의 세제곱근 중 실수인 것은 $3$개이다.",
      "$-64$의 세제곱근 중 실수인 것은 $2$개이다."
    ],
    "answer": "①",
    "solution": "실수 $a$의 $n$제곱근 중 실수인 것의 개수를 판별한다. ① $n = 3$ (홀수)이므로 $-27$의 세제곱근 중 실수인 것은 $-3$의 $1$개이다. (참) ② $n = 4$ (짝수), $81 > 0$이므로 실수인 것은 $\\pm 3$의 $2$개이다. (거짓) ③ $n = 4$ (짝수), $-81 < 0$이므로 실수인 것은 $0$개이다. (거짓) ④ $n = 3$ (홀수)이므로 $125$의 세제곱근 중 실수인 것은 $5$의 $1$개이다. (거짓) ⑤ $n = 3$ (홀수)이므로 $-64$의 세제곱근 중 실수인 것은 $-4$의 $1$개이다. (거짓) 따라서 정답은 ①이다.",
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
    "difficultyReason": "실수인 거듭제곱근의 개수 규칙을 바로 확인하는 기초 개념 문항이다.",
    "level": "하",
    "primaryMethod": "n의 홀짝과 피제곱수의 부호에 따른 실수인 n제곱근의 개수를 5개 선지에 적용해 판별한다.",
    "decisiveStep": "홀수 제곱근은 부호와 무관하게 실근 1개, 짝수 제곱근은 양수 2개·음수 0개임을 적용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-002 (DIRECT_ACTIVE): 실수인 n제곱근의 개수를 판별하는 기초 개념 문항"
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
      "condition": []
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
    "conceptClusterKey": "H15-M1-04-LOG-EQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-EQ"
    ],
    "content": "방정식 $\\log_2(x + 3) + \\log_2(x - 1) = 5$의 해를 $\\alpha$라 할 때, $2^\\alpha$의 값은?",
    "choices": [
      "$8$",
      "$16$",
      "$24$",
      "$32$",
      "$64$"
    ],
    "answer": "④",
    "solution": "로그의 진수 조건에 의해 $x + 3 > 0$이고 $x - 1 > 0$이므로 $x > 1$이다. 주어진 방정식을 정리하면 $$\\begin{aligned} \\log_2{(x + 3)(x - 1)} &= 5 \\\\ (x + 3)(x - 1) &= 2^5 = 32 \\\\ x^2 + 2x - 35 &= 0 \\\\ (x + 7)(x - 5) &= 0 \\end{aligned}$$ 이다. $x > 1$이므로 해는 $\\alpha = 5$이고, 따라서 $$2^\\alpha = 2^5 = 32$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "로그방정식을 이차방정식으로 전환한 뒤 진수 조건으로 무연근을 걸러내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "진수 조건 x>1을 확인한 뒤 두 로그의 합을 곱으로 묶어 이차방정식 (x+3)(x-1)=32를 푼다.",
    "decisiveStep": "진수 조건 x>1로 근 -7을 제외하고 alpha=5를 확정해 2^5=32를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-023 (DIRECT_ACTIVE): 진수 조건을 확인하며 로그방정식을 푸는 표준 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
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
        "로그방정식"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
    "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER",
    "rpmPrimaryRecordId": "H2-M1-RPM-023"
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
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-SPECIAL-ANGLE",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-SPECIAL-ANGLE"
    ],
    "content": "$\\sin(-240^\\circ) - \\cos\\left(\\frac{7\\pi}{6}\\right) + \\tan\\left(-\\frac{7\\pi}{4}\\right)$의 값은?",
    "choices": [
      "$-1$",
      "$1$",
      "$\\sqrt{3} - 1$",
      "$\\sqrt{3} + 1$",
      "$-\\sqrt{3} + 1$"
    ],
    "answer": "④",
    "solution": "일반각과 삼각함수의 성질을 이용하여 각 항의 값을 구한다. $$\\begin{aligned} \\sin(-240^\\circ) &= \\sin(360^\\circ - 240^\\circ) = \\sin 120^\\circ = \\frac{\\sqrt{3}}{2} \\\\ \\cos\\left(\\frac{7\\pi}{6}\\right) &= \\cos\\left(\\pi + \\frac{\\pi}{6}\\right) = -\\cos\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{2} \\\\ \\tan\\left(-\\frac{7\\pi}{4}\\right) &= \\tan\\left(2\\pi - \\frac{7\\pi}{4}\\right) = \\tan\\frac{\\pi}{4} = 1 \\end{aligned}$$ 따라서 구하는 값은 $$\\frac{\\sqrt{3}}{2} - \\left(-\\frac{\\sqrt{3}}{2}\\right) + 1 = \\sqrt{3} + 1$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "육십분법 음각과 호도법 특수각의 부호를 모두 정확히 계산해야 하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "음각·보각 변환을 적용해 세 특수각의 삼각함수 값을 각각 구한 뒤 대수적으로 합산한다.",
    "decisiveStep": "sin(-240°)=sqrt(3)/2, cos(7pi/6)=-sqrt(3)/2의 이중 부호를 정확히 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-033 (RPM_ONLY): 여러 사분면 특수각의 삼각함수 값을 구해 사칙연산하는 문항"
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
        "식의값"
      ],
      "method": [
        "삼각함수의성질",
        "일반각"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-033: NO_ACTIVE_MAPPING)",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_RELATION_ANGLE_FORMULA"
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
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-MAXMIN"
    ],
    "content": "정의역이 $\\{x \\mid -2 \\le x \\le 2\\}$인 함수 $$f(x) = 4 \\times \\left(\\frac{a}{a+4}\\right)^x$$ 의 최댓값이 $36$일 때, 상수 $a$의 값은? (단, $a > 0$)",
    "choices": [
      "$\\frac{1}{2}$",
      "$1$",
      "$\\frac{4}{3}$",
      "$\\frac{3}{2}$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$a > 0$이므로 밑 $\\frac{a}{a+4}$는 $0 < \\frac{a}{a+4} < 1$을 만족시킨다. 따라서 함수 $f(x)$는 감소함수이므로 $x = -2$일 때 최댓값 $36$을 갖는다. $$\\begin{aligned} f(-2) = 4 \\times \\left(\\frac{a}{a+4}\\right)^{-2} &= 36 \\\\ \\left(\\frac{a+4}{a}\\right)^2 &= 9 \\end{aligned}$$ $\\frac{a+4}{a} > 0$이므로 $\\frac{a+4}{a} = 3$이고, $a + 4 = 3a$에서 $2a = 4$, 즉 $a = 2$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "밑이 1보다 작음을 먼저 판정해 최댓값 위치를 결정한 뒤 방정식을 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "a>0이므로 밑 a/(a+4)가 0과 1 사이임을 판정해 x=-2에서의 최댓값 방정식을 푼다.",
    "decisiveStep": "4*((a+4)/a)^2 = 36으로부터 (a+4)/a = 3을 얻어 a=2를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-019 (FAMILY_BINDING_GAP): 미지수가 포함된 밑의 범위를 판정해 최댓값으로부터 상수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "범위",
        "최댓값"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "증가감소",
        "최댓값"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "FAMILY_BINDING_GAP (H2-M1-RPM-019)",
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
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-COMMON-LOG-WORD",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-WORD"
    ],
    "content": "소리의 세기가 $I,\\mathrm{W/m^2}$일 때, 소리의 크기 $D,\\mathrm{dB}$는 $$D = k\\log\\frac{I}{10^{-12}} \\quad (k\\text{는 상수})$$ 와 같이 정한다고 한다. 조용한 실내의 소리의 세기가 $10^{-10},\\mathrm{W/m^2}$일 때, 소리의 크기는 $20,\\mathrm{dB}$이다. 소리의 세기가 $10^{-2},\\mathrm{W/m^2}$일 때의 소리의 크기는 조용한 실내의 소리의 크기의 몇 배인가?",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$I = 10^{-10}$일 때 $D = 20$이므로 $$20 = k\\log\\frac{10^{-10}}{10^{-12}} = k\\log 10^2 = 2k \\implies k = 10$$ 이다. 이제 $I = 10^{-2}$일 때의 소리의 크기 $D'$는 $$D' = 10\\log\\frac{10^{-2}}{10^{-12}} = 10\\log 10^{10} = 10 \\times 10 = 100,(\\mathrm{dB})$$ 이다. 따라서 $\\frac{100}{20} = 5$배이므로 정답은 ④이다.",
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
    "difficultyReason": "실생활 로그 공식에 두 조건을 순서대로 대입해 비율을 구하는 표준 문장제이다.",
    "level": "하",
    "primaryMethod": "주어진 조건 I=10^(-10), D=20으로 상수 k=10을 먼저 구한 뒤 I=10^(-2)일 때의 D'를 계산해 비를 구한다.",
    "decisiveStep": "k=10을 구한 뒤 D'=100 dB를 계산해 100/20 = 5배를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 데시벨 상용로그 공식에서 상수 결정 후 비율을 구하는 문장제"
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
        "비율"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-011: NO_ACTIVE_MAPPING)",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_SOUND_DISTANCE_DECIBEL"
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
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RECIP"
    ],
    "content": "두 실수 $a, b$에 대하여 $2^a = 3^b = 1296$이 성립할 때, $\\frac{1}{a} + \\frac{1}{b}$의 값은? (단, $ab \\neq 0$)",
    "choices": [
      "$-\\frac{1}{4}$",
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{3}{4}$",
      "$1$"
    ],
    "answer": "②",
    "solution": "$2^a = 1296$, $3^b = 1296$ ($ab \\neq 0$)에서 $$2 = 1296^{\\frac{1}{a}}, \\qquad 3 = 1296^{\\frac{1}{b}}$$ 이다. 두 식을 변끼리 곱하면 $$2 \\times 3 = 1296^{\\frac{1}{a} + \\frac{1}{b}} \\implies 6 = (6^4)^{\\frac{1}{a} + \\frac{1}{b}} = 6^{4\\left(\\frac{1}{a} + \\frac{1}{b}\\right)}$$ 이므로 지수 비교에 의해 $$4\\left(\\frac{1}{a} + \\frac{1}{b}\\right) = 1 \\implies \\frac{1}{a} + \\frac{1}{b} = \\frac{1}{4}$$ 이다. 정답은 ②이다.",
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
    "difficultyReason": "1/a과 1/b를 지수로 넘겨 곱하는 전형적인 지수 조건식 문항이다.",
    "level": "하",
    "primaryMethod": "2=1296^(1/a), 3=1296^(1/b)을 곱해 6=6^(4(1/a+1/b))로부터 역수의 합 1/4을 구한다.",
    "decisiveStep": "1296 = 6^4임을 이용해 4(1/a + 1/b) = 1을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-006 (FAMILY_ACTIVE): 지수 연립등식에서 역수 지수의 합을 구하는 표준 문항"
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
        "합"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_SYMMETRIC"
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
    "conceptClusterKey": "H15-M1-04-LOG-INEQ",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-INEQ"
    ],
    "content": "부등식 $\\log_{\\frac{1}{2}}(x - 3) + \\log_{\\frac{1}{2}}(x + 2) > \\log_{\\frac{1}{2}} 7 - 1$을 만족시키는 해가 $\\alpha < x < \\beta$일 때, $\\beta - \\alpha$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "먼저 로그의 진수 조건에 의해 $x - 3 > 0$, $x + 2 > 0$이므로 $x > 3$이다. 주어진 부등식의 우변을 밑이 $\\frac{1}{2}$인 로그로 정리하면 $$\\log_{\\frac{1}{2}} 7 - 1 = \\log_{\\frac{1}{2}} 7 + \\log_{\\frac{1}{2}} 2 = \\log_{\\frac{1}{2}} 14$$ 이므로 $$\\log_{\\frac{1}{2}}{(x - 3)(x + 2)} > \\log_{\\frac{1}{2}} 14$$ 이다. 밑 $\\frac{1}{2}$이 $0 < \\frac{1}{2} < 1$이므로 부등호 방향이 반대로 바뀌어 $$(x - 3)(x + 2) < 14 \\implies x^2 - x - 20 < 0 \\implies (x - 5)(x + 4) < 0$$ 즉 $-4 < x < 5$이다. 진수 조건 $x > 3$과 연립하면 $3 < x < 5$이므로 $\\alpha = 3$, $\\beta = 5$이다. 따라서 $\\beta - \\alpha = 5 - 3 = 2$이므로 정답은 ②이다.",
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
    "difficultyReason": "밑 1/2에 따른 부등호 반전과 진수 조건 x>3의 교집합을 모두 챙겨야 하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 x>3과 밑 1/2의 부등호 반전을 적용해 이차부등식 (x-3)(x+2)<14를 푼다.",
    "decisiveStep": "-4 < x < 5와 진수 조건 x > 3을 연립해 3 < x < 5를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): 밑이 1보다 작은 로그부등식에서 진수 조건을 연립해 해 구간 길이를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식"
      ],
      "goal": [
        "차"
      ],
      "method": [
        "진수조건",
        "로그부등식"
      ],
      "condition": []
    },
    "hold": "",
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
    "conceptClusterKey": "H15-M1-03-EXP-INEQ-QUAD",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-INEQ-QUAD"
    ],
    "content": "모든 실수 $x$에 대하여 이차부등식 $$\\frac{x^2 - 2 \\times 4^k x + 3 \\times 4^k + 40}{10^{-10}} > 0$$ 이 항상 성립하도록 하는 실수 $k$의 값의 범위는?",
    "choices": [
      "$-5 < k < \\frac{3}{2}$",
      "$0 < k < \\frac{3}{2}$",
      "$k < \\frac{3}{2}$",
      "$k > \\frac{3}{2}$",
      "$k < 3$"
    ],
    "answer": "③",
    "solution": "분모 $10^{-10} > 0$이므로 모든 실수 $x$에 대하여 분자인 이차식 $$x^2 - 2 \\times 4^k x + 3 \\times 4^k + 40 > 0$$ 이 성립해야 한다. 이차방정식의 판별식 $D < 0$이어야 하므로 $$\\frac{D}{4} = (4^k)^2 - (3 \\times 4^k + 40) < 0 \\implies (4^k - 8)(4^k + 5) < 0$$ 이다. $4^k > 0$이므로 $4^k + 5 > 0$이고, 따라서 $4^k < 8$이어야 한다. $$2^{2k} < 2^3 \\implies 2k < 3 \\implies k < \\frac{3}{2}$$ 이다. 정답은 ③이다.",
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
    "difficultyReason": "판별식을 4^k에 대한 이차부등식으로 정리하고 양수 조건과 밑 통일을 적용해야 한다.",
    "level": "중",
    "primaryMethod": "모든 실수 x에 대한 이차부등식 조건 D/4 < 0을 (4^k-8)(4^k+5)<0으로 풀어 k < 3/2를 구한다.",
    "decisiveStep": "4^k > 0이므로 4^k < 8, 즉 2^(2k) < 2^3에서 k < 3/2를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-017 (FAMILY_ACTIVE): 절대이차부등식의 판별식을 지수부등식으로 푸는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "이차부등식",
        "거듭제곱"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "판별식",
        "지수부등식"
      ],
      "condition": [
        "실수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_SUB_QUADRATIC"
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
    "conceptClusterKey": "H15-M1-05-TRIG-SET",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG-SET"
    ],
    "content": "$1$부터 $10$까지의 자연수를 원소로 가지는 집합 $A$에 대하여 집합 $X$를 $$X = \\left\\{x \\,\\middle|\\, x = \\sin\\frac{a\\pi}{11},\\; a \\in A\\right\\}$$ 라 하자. 집합 $X$의 원소의 개수는?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$a \\in \\{1, 2, \\dots, 10\\}$에 대하여 $\\sin(\\pi - \\theta) = \\sin\\theta$이므로 $$\\sin\\frac{(11 - a)\\pi}{11} = \\sin\\left(\\pi - \\frac{a\\pi}{11}\\right) = \\sin\\frac{a\\pi}{11}$$ 이다. 따라서 $$\\begin{aligned} \\sin\\frac{\\pi}{11} &= \\sin\\frac{10\\pi}{11}, \\quad \\sin\\frac{2\\pi}{11} = \\sin\\frac{9\\pi}{11}, \\quad \\sin\\frac{3\\pi}{11} = \\sin\\frac{8\\pi}{11}, \\\\ \\sin\\frac{4\\pi}{11} &= \\sin\\frac{7\\pi}{11}, \\quad \\sin\\frac{5\\pi}{11} = \\sin\\frac{6\\pi}{11} \\end{aligned}$$ 이고, 구간 $\\left(0, \\frac{\\pi}{2}\\right)$에서 $y = \\sin x$는 순증가하므로 위의 $5$개 값은 모두 서로 다르다. 그러므로 집합 $X$의 원소의 개수는 $5$이다. 정답은 ⑤이다.",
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
    "difficultyReason": "보각 성질 sin(pi-x)=sin x와 제1사분면에서의 순증가성으로 중복 원소를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "sin(pi - theta) = sin theta 대칭성을 이용해 10개의 sin(a*pi/11) 값 중 서로 다른 값의 개수를 센다.",
    "decisiveStep": "(0, pi/2)에서 sin x의 순증가성과 pi-theta 대칭으로 정확히 5개임을 밝히는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-033 (RPM_ONLY): 사인함수의 대칭성을 이용해 집합의 원소 개수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "집합",
        "삼각함수",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "대칭성",
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-033: NO_ACTIVE_MAPPING)"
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
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-GRAPH-SYM"
    ],
    "content": "함수 $f(x) = \\log_5 x$에 대하여 함수 $y = f(x)$의 그래프를 $x$축에 대하여 대칭이동시킨 후 $y$축의 방향으로 $m$만큼 평행이동시키면 함수 $y = g(x)$의 그래프가 된다. 두 함수 $y = f(x)$의 그래프와 $y = g(x)$의 그래프가 직선 $y = 4$에 대하여 대칭일 때, 상수 $m$의 값은?",
    "choices": [
      "$-8$",
      "$-4$",
      "$0$",
      "$4$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "함수 $y = \\log_5 x$의 그래프를 $x$축에 대하여 대칭이동하면 $y = -\\log_5 x$이고, 이를 $y$축의 방향으로 $m$만큼 평행이동하면 $$g(x) = -\\log_5 x + m$$ 이다. 두 함수 $y = f(x)$와 $y = g(x)$의 그래프가 직선 $y = 4$에 대하여 대칭이므로 모든 $x > 0$에 대하여 두 함숫값의 평균이 $4$이다. $$\\frac{f(x) + g(x)}{2} = 4 \\implies \\frac{\\log_5 x + (-\\log_5 x + m)}{2} = 4 \\implies \\frac{m}{2} = 4 \\implies m = 8$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "대칭이동과 평행이동 식을 세우고 직선 y=4 대칭 조건 (f+g)/2=4를 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "g(x)=-log_5 x + m을 구한 뒤 f(x)와 g(x)가 직선 y=4 대칭이므로 (f(x)+g(x))/2 = 4를 적용한다.",
    "decisiveStep": "(log_5 x - log_5 x + m)/2 = 4로부터 m = 8을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-022 (DIRECT_BINDING_GAP): 로그함수의 대칭·평행이동과 직선 y=k 대칭 조건을 결합한 문항"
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
        "매개변수"
      ],
      "method": [
        "축대칭",
        "평행이동",
        "대칭성"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-022)",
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
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-ABS-ROOT"
    ],
    "content": "$x$에 대한 방정식 $|2^{x+3} - 11| = k$가 한 개의 양의 실근과 한 개의 음의 실근을 갖도록 하는 모든 자연수 $k$의 값의 합은?",
    "choices": [
      "$39$",
      "$42$",
      "$49$",
      "$52$",
      "$55$"
    ],
    "answer": "③",
    "solution": "함수 $y = |2^{x+3} - 11|$의 그래프를 생각한다.\n\n\n* $x \\to -\\infty$일 때 $2^{x+3} \\to 0$이므로 그래프의 점근선은 직선 $y = 11$이고, $x < \\log_2 \\frac{11}{8}$에서 $y = 11 - 2^{x+3}$으로 감소한다.\n* $y$절편은 $x = 0$일 때 $|2^3 - 11| = 3$이다.\n* $x > \\log_2 \\frac{11}{8}$ ($> 0$)에서 $y = 2^{x+3} - 11$으로 증가한다. 따라서 직선 $y = k$와 곡선 $y = |2^{x+3} - 11|$이 $x < 0$에서 한 점, $x > 0$에서 한 점 만나려면 $k$가 $y$절편 $3$보다 크고 점근선 $11$보다 작아야 한다. $$3 < k < 11$$ 이를 만족시키는 자연수 $k$는 $4, 5, 6, 7, 8, 9, 10$이므로 그 합은 $$4 + 5 + 6 + 7 + 8 + 9 + 10 = 49$$ 이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 지수방정식이 양근과 음근을 하나씩 가질 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "함수 y=|2^(x+3)-11| 그래프",
        "점근선 y=11 점선",
        "y절편 (0, 3) 표시",
        "수평선 y=k가 y축 좌우에서 한 번씩 만나는 범위 3<k<11"
      ],
      "reason": "y절편 3과 점근선 11 사이에서 양근 1개, 음근 1개가 생김을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 지수함수의 꺾이는 점과 y절편, 점근선의 상대 위치를 그려 부호별 실근 개수를 파악해야 한다.",
    "level": "중",
    "primaryMethod": "y=|2^(x+3)-11|의 y절편 3과 점근선 y=11 사이에서 직선 y=k가 양근·음근을 하나씩 가질 범위 3<k<11을 구한다.",
    "decisiveStep": "0에서 함숫값 3과 음의 무한대 점근선 11 사이의 정수 k=4..10을 합산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-020 (DIRECT_BINDING_GAP): 절댓값 지수방정식의 양근·음근 부호 조건을 그래프로 판정하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "방정식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "교점",
        "점근선"
      ],
      "condition": [
        "자연수",
        "실근"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-020)",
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
    "conceptClusterKey": "H15-M1-04-QUAD-COUNT",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-QUAD-COUNT"
    ],
    "content": "$\\log_3(-x^2 + ax + 11)$의 값이 자연수가 되도록 하는 실수 $x$의 개수가 $5$일 때, 양수 $a$의 값은?",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "④",
    "solution": "이차함수 $f(x) = -x^2 + ax + 11 = -\\left(x - \\frac{a}{2}\\right)^2 + \\frac{a^2}{4} + 11$이라 하자. $\\log_3 f(x) = k$ ($k$는 자연수)가 되려면 $f(x) = 3^k$ ($k = 1, 2, 3, \\dots$), 즉 $f(x) \\in {3, 9, 27, 81, \\dots}$이어야 한다. 이차함수 $y = f(x)$는 위로 볼록하므로 직선 $y = 3^k$과의 교점의 개수는 최댓값 $M = \\frac{a^2}{4} + 11$보다 작으면 $2$개, 같으면 $1$개, 크면 $0$개이다. 실수 $x$의 개수가 홀수인 $5$개가 되려면 $y = 3$과 $y = 9$에서 각각 $2$개씩 만나고, $y = 27$에서 꼭짓점과 접하여 $1$개 만나야 한다. 따라서 $$\\frac{a^2}{4} + 11 = 27 \\implies \\frac{a^2}{4} = 16 \\implies a^2 = 64$$ 이고 $a > 0$이므로 $a = 8$이다. 정답은 ④이다.",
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
    "difficultyReason": "실수해 개수가 홀수(5개)인 조건으로부터 이차함수의 최댓값이 3^3=27에 정확히 접함을 추론해야 한다.",
    "level": "중",
    "primaryMethod": "위로 볼록한 이차함수 f(x)=-x^2+ax+11과 수평선 y=3^k의 교점이 총 5개이려면 최댓값이 27과 같아야 함을 이용한다.",
    "decisiveStep": "y=3, y=9에서 각 2개, y=27에서 접해 1개가 되도록 a^2/4 + 11 = 27을 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-023 (DIRECT_ACTIVE): 이차식 진수의 로그 값이 자연수가 되는 실수해 개수 5개 조건으로 계수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그",
        "이차함수",
        "자연수"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "교점",
        "최댓값"
      ],
      "condition": [
        "양수",
        "실근"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_FUNCTION_INEQUALITY",
    "templateKey": "TPL_LOG_FUNCTION_INEQUALITY_RANGE"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOG-COMPARE"
    ],
    "content": "좌표평면 위에 곡선 $y = \\log_{\\frac{1}{5}} x$와 $x$축 위의 서로 다른 세 점 $\\mathrm{A}(x_1, 0)$, $\\mathrm{B}(x_2, 0)$, $\\mathrm{C}(x_3, 0)$이 있다. $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $1 < x_1 < x_2 < x_3$)\n\n\n<보기> ㄱ. $\\log_{\\frac{1}{5}}(x_2 - x_1) = \\log_{\\frac{1}{5}}(x_3 - x_2)$ ㄴ. $\\log_{\\frac{1}{5}}(x_1 + x_2 + x_3) = \\log_{\\frac{1}{5}}(2x_2)$ ㄷ. $\\log_{\\frac{1}{5}} \\frac{x_2}{x_1} < \\log_{\\frac{1}{5}} \\frac{x_3}{x_2}$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$1 < x_1 < x_2 < x_3$이고 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}}$이므로 $x_2 - x_1 = x_3 - x_2 = d$ ($d > 0$)라 두자. ㄱ. $x_2 - x_1 = x_3 - x_2 > 0$이므로 $\\log_{\\frac{1}{5}}(x_2 - x_1) = \\log_{\\frac{1}{5}}(x_3 - x_2)$이다. (참) ㄴ. $x_1 + x_3 = 2x_2$이므로 $x_1 + x_2 + x_3 = 3x_2 \\neq 2x_2$이다. (거짓) ㄷ. $\\frac{x_2}{x_1} = \\frac{x_1 + d}{x_1} = 1 + \\frac{d}{x_1}$, $\\frac{x_3}{x_2} = \\frac{x_2 + d}{x_2} = 1 + \\frac{d}{x_2}$이다. $0 < x_1 < x_2$이고 $d > 0$이므로 $\\frac{d}{x_1} > \\frac{d}{x_2}$, 즉 $\\frac{x_2}{x_1} > \\frac{x_3}{x_2}$이다. 밑 $\\frac{1}{5}$이 $0 < \\frac{1}{5} < 1$이므로 부등호 방향이 바뀌어 $$\\log_{\\frac{1}{5}} \\frac{x_2}{x_1} < \\log_{\\frac{1}{5}} \\frac{x_3}{x_2}$$ 이다. (참) 따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그곡선과 x축 위 세 점의 등간격 조건을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "감소곡선 y=log_(1/5)(x)",
        "x축 위 세 점 A(x_1,0), B(x_2,0), C(x_3,0) 등간격 d 표시"
      ],
      "reason": "x축 위 세 점의 등간격 조건과 로그함수의 감소 성질을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비율 x_2/x_1과 x_3/x_2의 대소를 1+d/x 꼴로 비교한 뒤 감소 로그의 부등호 반전까지 적용해야 한다.",
    "level": "중",
    "primaryMethod": "등차관계 x_2-x_1 = x_3-x_2 = d와 밑 1/5 < 1의 감소성을 이용해 진수의 대소와 로그 대소를 판별한다.",
    "decisiveStep": "1 + d/x_1 > 1 + d/x_2에 감소 로그 log_(1/5)를 취해 부등호 방향이 바뀜을 보이는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-021 (DIRECT_BINDING_GAP): 등간격 세 점의 비율 대소와 감소 로그함수의 대소 비교 합답형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "길이"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "증가감소",
        "부등식"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-021)",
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
    "conceptClusterKey": "H15-M1-02-LOG-PAIR",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-PAIR"
    ],
    "content": "$1$보다 크고 $90$보다 작은 두 자연수 $a, b$에 대하여 $\\frac{\\log\\sqrt{b}}{\\log a} = \\frac{\\log a}{\\log\\sqrt{b}}$를 만족시키는 순서쌍 $(a, b)$의 개수는?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$a > 1$, $b > 1$이므로 $\\log a > 0$, $\\log\\sqrt{b} > 0$이다. 주어진 등식의 양변에 $\\log a \\cdot \\log\\sqrt{b}$를 곱하면 $$(\\log\\sqrt{b})^2 = (\\log a)^2$$ 이고 두 로그 값이 모두 양수이므로 $$\\log\\sqrt{b} = \\log a \\implies \\sqrt{b} = a \\implies b = a^2$$ 이다. $1 < a < 90$이고 $1 < b = a^2 < 90$이어야 하므로 가능한 자연수 $a$는 $$a = 2, 3, 4, 5, 6, 7, 8, 9$$ 의 $8$개이다. (각 $a$마다 $b = a^2$이 유일하게 정해진다.) 따라서 순서쌍 $(a, b)$의 개수는 $8$이므로 정답은 ③이다.",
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
    "difficultyReason": "제곱식에서 부호가 모두 양수임을 확인해 b=a^2을 얻고 범위 내 자연수 개수를 세는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "log sqrt(b) > 0, log a > 0에서 b = a^2을 도출하고 1 < a^2 < 90을 만족하는 자연수 a의 개수를 센다.",
    "decisiveStep": "a>1, b>1 조건으로 음근을 제외하고 b = a^2을 얻어 a=2..9의 8개를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 로그 비례식에서 b=a^2 관계를 구해 자연수 순서쌍을 세는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "등식",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_SYMMETRIC"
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
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RADICAL-GEOM",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-GEOM"
    ],
    "content": "선분 $\\mathrm{AB}$를 지름으로 하는 반원이 있다. 선분 $\\mathrm{AB}$의 중점을 $\\mathrm{O}$라 하고, 호 $\\mathrm{AB}$ 위의 점 $\\mathrm{P}$에 대하여 선분 $\\mathrm{AP}$의 중점 $\\mathrm{Q}$에서 선분 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{R}$이라 하자. $\\angle \\mathrm{PAB} = 30^\\circ$이고 $\\log_3(\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{OR}}) = \\frac{11}{3}$일 때, 삼각형 $\\mathrm{PAB}$의 넓이는 $k\\sqrt[6]{3}$이다. 상수 $k$의 값은?",
    "choices": [
      "$108$",
      "$144$",
      "$192$",
      "$216$",
      "$240$"
    ],
    "answer": "④",
    "solution": "반원의 반지름의 길이를 $r$이라 하면 $\\overline{\\mathrm{AB}} = 2r$이고 $\\angle \\mathrm{APB} = 90^\\circ$이다. 직각삼각형 $\\mathrm{APB}$에서 $\\angle \\mathrm{PAB} = 30^\\circ$이므로 $$\\overline{\\mathrm{AP}} = 2r\\cos 30^\\circ = \\sqrt{3}r, \\qquad \\overline{\\mathrm{BP}} = 2r\\sin 30^\\circ = r$$ 이다. 점 $\\mathrm{Q}$가 $\\overline{\\mathrm{AP}}$의 중점이므로 $\\overline{\\mathrm{AQ}} = \\frac{\\sqrt{3}}{2}r$이고, 직각삼각형 $\\mathrm{AQR}$에서 $$\\overline{\\mathrm{AR}} = \\overline{\\mathrm{AQ}}\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}r \\cdot \\frac{\\sqrt{3}}{2} = \\frac{3}{4}r$$ 이다. 따라서 $\\overline{\\mathrm{OR}} = r - \\frac{3}{4}r = \\frac{1}{4}r$이다. 주어진 로그 조건에 대입하면 $$\\overline{\\mathrm{AR}} \\times \\overline{\\mathrm{OR}} = \\frac{3}{16}r^2 = 3^{\\frac{11}{3}} \\implies r^2 = 16 \\times 3^{\\frac{8}{3}}$$ 이다. 그러므로 삼각형 $\\mathrm{PAB}$의 넓이는 $$\\frac{1}{2} \\overline{\\mathrm{AP}} \\cdot \\overline{\\mathrm{BP}} = \\frac{1}{2}(\\sqrt{3}r)(r) = \\frac{\\sqrt{3}}{2}r^2 = \\frac{\\sqrt{3}}{2} \\times 16 \\times 3^{\\frac{8}{3}} = 8 \\times 3^{\\frac{1}{2} + \\frac{8}{3}} = 8 \\times 3^{\\frac{19}{6}} = 8 \\times 27 \\times \\sqrt[6]{3} = 216\\sqrt[6]{3}$$ 이다. 따라서 $k = 216$이므로 정답은 ④이다.",
    "questionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_TRIANGLE",
      "elements": [
        "지름 AB와 중점 O인 반원",
        "호 AB 위 점 P (∠PAB=30°)",
        "AP 중점 Q에서 AB에 내린 수선의 발 R (직각 표식)"
      ],
      "reason": "반원 위의 점 P와 중점 Q, 수선의 발 R의 기하학적 배치를 제시한다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "CIRCLE_TRIANGLE",
      "elements": [
        "지름 AB=2r 반원",
        "직각삼각형 APB (∠APB=90°, ∠PAB=30°)",
        "중점 Q와 수선의 발 R (직각삼각형 AQR)"
      ],
      "reason": "원주각 ∠APB=90°와 30°-60°-90° 직각삼각형 비로 선분 길이를 구한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형에서 AR, OR을 반지름으로 나타내고 로그 방정식과 분수 지수 정리를 연쇄 적용해야 하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "반지름 r로 AR=3r/4, OR=r/4를 표현한 뒤 log_3(3r^2/16)=11/3에서 r^2을 구해 삼각형 PAB 넓이를 지수 계산한다.",
    "decisiveStep": "r^2 = 16 * 3^(8/3)을 삼각형 넓이 (sqrt(3)/2)r^2에 대입해 216 * 3^(1/6)을 정리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-003 (RPM_ONLY): 반원 내 선분 길이 비와 로그 조건을 결합해 유리수 지수로 넓이를 구하는 문항"
    },
    "crossConceptKeys": [
      "H15-M1-02"
    ],
    "conditionKeys": [],
    "integrationPattern": "CONCEPT_BLEND",
    "item4slot": {
      "given": [
        "원",
        "삼각형",
        "로그",
        "중점"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "삼각비",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-003: NO_ACTIVE_MAPPING)",
    "image": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사2/q18-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사2/q18-problem.plan.json",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사2/q18-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사2/q18-solution.svg",
    "solutionImageSize": "full"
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
    "conceptClusterKey": "H15-M1-04-INV-TRIANGLE",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-INV-TRIANGLE"
    ],
    "content": "함수 $f(x) = \\log_2(x - 1) - 1$, $g(x) = \\log_2|x - 1| - 1$에 대하여 곡선 $y = g(x)$와 직선 $y = 2$가 만나는 두 점을 $\\mathrm{A}(x_1, y_1)$, $\\mathrm{B}(x_2, y_2)$라 하자. 점 $\\mathrm{B}$를 지나고 기울기가 $-1$인 직선과 함수 $y = f(x)$의 역함수의 그래프의 교점을 $\\mathrm{C}$라 할 때, 삼각형 $\\mathrm{ABC}$의 넓이는? (단, $x_1 < x_2$)",
    "choices": [
      "$48$",
      "$56$",
      "$64$",
      "$72$",
      "$80$"
    ],
    "answer": "②",
    "solution": "곡선 $y = g(x) = \\log_2|x - 1| - 1$과 직선 $y = 2$의 교점은 $$\\log_2|x - 1| - 1 = 2 \\implies \\log_2|x - 1| = 3 \\implies |x - 1| = 8$$ 이므로 $x = -7$ 또는 $x = 9$이다. $x_1 < x_2$이므로 $\\mathrm{A}(-7, 2)$, $\\mathrm{B}(9, 2)$이다. 점 $\\mathrm{B}(9, 2)$는 $x > 1$인 영역에 있으므로 곡선 $y = f(x)$ 위의 점이다. 따라서 점 $\\mathrm{B}(9, 2)$를 지나고 기울기가 $-1$인 직선 $y - 2 = -(x - 9)$와 $y = f(x)$의 역함수 $y = f^{-1}(x)$의 그래프의 교점 $\\mathrm{C}$는 점 $\\mathrm{B}(9, 2)$를 직선 $y = x$에 대하여 대칭이동한 점 $\\mathrm{C}(2, 9)$이다. 그러므로 삼각형 $\\mathrm{ABC}$에서 밑변 $\\overline{\\mathrm{AB}} = 9 - (-7) = 16$, 높이는 $9 - 2 = 7$이므로 넓이는 $$\\frac{1}{2} \\times 16 \\times 7 = 56$$ 이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그·지수 곡선의 교점과 직선 기울기 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 g(x)=log_2|x-1|-1",
        "수평선 y=2와 교점 A(-7,2), B(9,2)",
        "B에서 기울기 -1인 직선과 교점"
      ],
      "reason": "대칭선 x=1을 기준으로 두 교점 A, B와 기울기 -1 직선 관계를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점 B가 f(x) 위의 점임을 확인하고 기울기 -1인 직선과의 교점 C를 y=x 대칭으로 바로 찾는 기하적 통찰이 필요하다.",
    "level": "상",
    "primaryMethod": "g(x)=2에서 A(-7,2), B(9,2)를 구하고 B를 y=x 대칭이동한 점이 C(2,9)임을 이용해 삼각형 ABC의 넓이를 구한다.",
    "decisiveStep": "기울기 -1인 직선과 역함수의 교점 C가 B(9,2)의 y=x 대칭점 (2,9)임을 파악하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 절댓값 로그함수 교점과 역함수 대칭점을 꼭짓점으로 하는 삼각형 넓이 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "역함수",
        "직선",
        "교점"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "역함수",
        "대칭성"
      ],
      "condition": []
    },
    "hold": "",
    "problemTypeKey": "PT_INVERSE_GRAPH",
    "templateKey": "TPL_INVERSE_GRAPH_INTERSECTION"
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-GRAPH-ABS",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-GRAPH-ABS"
    ],
    "content": "정수 $k$에 대하여 함수 $f(x) = 2\\cos\\frac{x}{5} + k$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은?\n\n\n<보기> ㄱ. $y = f(x)$의 주기는 $5\\pi$이다. ㄴ. $y = f(x)$의 치역의 원소 중 정수인 것의 개수는 $5$개이다. ㄷ. $y = |f(x) - 2|$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m = 3$을 만족시키는 $k$의 값의 곱은 $2$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "ㄱ. 함수 $f(x) = 2\\cos\\frac{x}{5} + k$의 주기는 $\\frac{2\\pi}{\\frac{1}{5}} = 10\\pi \\neq 5\\pi$이다. (거짓) ㄴ. $-2 \\le 2\\cos\\frac{x}{5} \\le 2$이므로 $f(x)$의 치역은 ${y \\mid k - 2 \\le y \\le k + 2}$이다. $k$가 정수이므로 이 범위의 정수는 $k-2, k-1, k, k+1, k+2$의 $5$개이다. (참) ㄷ. $t = 2\\cos\\frac{x}{5}$ ($-2 \\le t \\le 2$)라 두면 $y = |t + k - 2|$이다.\n\n\n* $|k - 2| \\ge 2$이면 $m = |k - 2| - 2$, $M = |k - 2| + 2$이므로 $M - m = 4$이다.\n* $|k - 2| < 2$이면 $m = 0$이고 $M = |k - 2| + 2$이므로 $M - m = |k - 2| + 2 = 3 \\implies |k - 2| = 1$, 즉 $k = 1$ 또는 $k = 3$이다. 따라서 만족시키는 $k$의 값의 곱은 $1 \\times 3 = 3 \\neq 2$이다. (거짓) 그러므로 옳은 것은 ㄴ뿐이므로 정답은 ②이다.",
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
    "difficultyReason": "절댓값 함수 |t+k-2|의 최솟값이 0이 되는 조건 |k-2|<=2와 M-m=3을 정확히 연결해야 한다.",
    "level": "상",
    "primaryMethod": "주기 10pi, 치역 [k-2, k+2], 그리고 t=2cos(x/5) 치환 후 |t+k-2|의 M-m=3 조건을 케이스 분류해 판별한다.",
    "decisiveStep": "|k-2|<2일 때 최솟값 m=0, 최댓값 |k-2|+2=3에서 k=1, 3이 나옴을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-042 (DIRECT_BINDING_GAP): 코사인 함수와 절댓값 평행이동 함수의 치역·최대최소 차를 판별하는 합답형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "정수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "주기",
        "치역",
        "분류"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-042)",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_TRIG_ABSOLUTE_PERIOD_COMBINATION"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-IDENTITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-IDENTITY"
    ],
    "content": "$\\theta$가 제$3$사분면의 각이고 $\\cos\\theta + \\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = \\frac{\\sqrt{13}}{5}$일 때, $\\sqrt{-\\sin\\theta}\\sqrt{-\\cos\\theta}$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\frac{\\sqrt{6}}{5}$",
    "solution": "$\\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = -\\sin\\theta$이므로 주어진 등식은 $$\\cos\\theta - \\sin\\theta = \\frac{\\sqrt{13}}{5}$$ 이다. 양변을 제곱하면 $$\\begin{aligned} \\cos^2\\theta - 2\\sin\\theta\\cos\\theta + \\sin^2\\theta &= \\frac{13}{25} \\\\ 1 - 2\\sin\\theta\\cos\\theta &= \\frac{13}{25} \\\\ 2\\sin\\theta\\cos\\theta &= \\frac{12}{25} \\\\ \\sin\\theta\\cos\\theta &= \\frac{6}{25} \\end{aligned}$$ 이다. $\\theta$가 제$3$사분면의 각이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$, 즉 $-\\sin\\theta > 0$, $-\\cos\\theta > 0$이다. 따라서 $$\\sqrt{-\\sin\\theta}\\sqrt{-\\cos\\theta} = \\sqrt{(-\\sin\\theta)(-\\cos\\theta)} = \\sqrt{\\sin\\theta\\cos\\theta} = \\sqrt{\\frac{6}{25}} = \\frac{\\sqrt{6}}{5}$$ 이다.",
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
    "difficultyReason": "음수의 제곱근 성질에서 -sin theta, -cos theta가 모두 양수임을 확인하고 식을 합쳐야 한다.",
    "level": "중",
    "primaryMethod": "cos(pi/2+theta)=-sin theta로 식을 고쳐 제곱해 sin*cos=6/25를 구하고 제3사분면 양수 부호로 곱의 제곱근을 계산한다.",
    "decisiveStep": "-sin theta > 0, -cos theta > 0이므로 sqrt(-sin)*sqrt(-cos) = sqrt(sin*cos)임을 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): 각 변환, 항등식 제곱, 제곱근 부호 성질을 결합한 서술형 문항"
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
        "삼각함수의상호관계"
      ],
      "condition": [
        "사분면"
      ]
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
    "questionType": "서답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-EXT-DIV"
    ],
    "content": "직선 $y = -2x + k$와 $y$축의 교점을 $\\mathrm{A}$라 하고, 직선 $y = -2x + k$가 두 함수 $y = 4^x + 5$, $y = 2^{x+a} + 4$의 그래프와 만나는 점을 각각 $\\mathrm{B}$, $\\mathrm{C}$라 하자. 점 $\\mathrm{C}$의 $x$좌표가 $3$이고, 점 $\\mathrm{A}$가 선분 $\\mathrm{BC}$를 $1 : 3$으로 외분하는 점일 때, 상수 $a, k$의 값을 각각 구하시오.",
    "choices": [],
    "answer": "$a = -3$, $k = 11$",
    "solution": "점 $\\mathrm{A}$는 직선 $y = -2x + k$의 $y$절편이므로 $\\mathrm{A}(0, k)$이다. 점 $\\mathrm{B}$의 $x$좌표를 $b$라 하면 점 $\\mathrm{A}(0, k)$가 선분 $\\mathrm{BC}$를 $1 : 3$으로 외분하므로 $$\\frac{1 \\cdot 3 - 3 \\cdot b}{1 - 3} = 0 \\implies 3 - 3b = 0 \\implies b = 1$$ 이다. 점 $\\mathrm{B}$가 곡선 $y = 4^x + 5$ 위의 점이므로 $$y_B = 4^1 + 5 = 9 \\implies \\mathrm{B}(1, 9)$$ 이다. 점 $\\mathrm{B}(1, 9)$가 직선 $y = -2x + k$ 위의 점이므로 $$9 = -2(1) + k \\implies k = 11$$ 이다. 이제 직선 $y = -2x + 11$ 위의 점 $\\mathrm{C}$의 $x$좌표가 $3$이므로 $$y_C = -2(3) + 11 = 5 \\implies \\mathrm{C}(3, 5)$$ 이다. 점 $\\mathrm{C}(3, 5)$가 곡선 $y = 2^{x+a} + 4$ 위의 점이므로 $$2^{3+a} + 4 = 5 \\implies 2^{3+a} = 1 = 2^0 \\implies 3 + a = 0 \\implies a = -3$$ 이다. 따라서 $a = -3$, $k = 11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 두 지수곡선의 교점 외분 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=4^x+5, y=2^(x+a)+4",
        "직선 y=-2x+k와 y절편 A(0,k), 교점 B, C(x=3)",
        "외분비 1:3 표기"
      ],
      "reason": "직선 위의 세 점 A, B, C의 x좌표 비로 B의 좌표를 결정함을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외분점의 x좌표 식에서 B의 x좌표를 먼저 구한 뒤 직선과 지수함수를 오가며 좌표를 결정해야 한다.",
    "level": "상",
    "primaryMethod": "외분점 공식으로 B의 x좌표 b=1을 먼저 구해 B(1, 9)와 k=11을 찾고, C(3, 5)를 지수함수에 대입해 a=-3을 구한다.",
    "decisiveStep": "(3 - 3b)/(-2) = 0에서 x_B = 1을 확정해 연쇄적으로 k=11, a=-3을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-020 (DIRECT_BINDING_GAP): 직선과 두 지수함수의 교점 외분 조건으로 미정계수를 구하는 서술형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "직선",
        "지수함수",
        "교점",
        "외분"
      ],
      "goal": [
        "매개변수"
      ],
      "method": [
        "교점",
        "지수방정식"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-020)",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_순천여고_1학기_중간_고2_수학I_유사2/q22-solution.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사2/q22-solution.svg",
    "solutionImageSize": "full"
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
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-CENTROID",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-CENTROID"
    ],
    "content": "양수 $k$에 대하여 세 함수 $f(x) = \\log_{\\frac{1}{5}}(x + 6)$, $g(x) = \\log_{25}(x + 6)$, $h(x) = \\log_5(x - k)$가 있다. 두 함수 $y = f(x)$, $y = g(x)$의 그래프의 교점을 $\\mathrm{A}$, 두 함수 $y = f(x)$, $y = h(x)$의 그래프의 교점을 $\\mathrm{B}$, 두 함수 $y = g(x)$, $y = h(x)$의 그래프의 교점을 $\\mathrm{C}$라 하고, 함수 $y = h(x)$의 그래프의 점근선이 두 함수 $y = f(x)$, $y = g(x)$의 그래프와 만나는 점을 각각 $\\mathrm{D}$, $\\mathrm{E}$라 하자. $\\overline{\\mathrm{DE}} = \\frac{3}{2}\\log_5 12$일 때, 삼각형 $\\mathrm{ABC}$의 무게중심의 $x$좌표를 구하시오.",
    "choices": [],
    "answer": "$\\frac{5 + \\sqrt{37}}{3}$",
    "solution": "함수 $y = h(x) = \\log_5(x - k)$의 점근선은 직선 $x = k$이다. $f(x) = -\\log_5(x + 6)$, $g(x) = \\frac{1}{2}\\log_5(x + 6)$이므로 $$\\mathrm{D}(k, -\\log_5(k + 6)), \\qquad \\mathrm{E}\\left(k, \\frac{1}{2}\\log_5(k + 6)\\right)$$ 이다. $k > 0$이므로 $\\log_5(k + 6) > 0$이고 $$\\overline{\\mathrm{DE}} = \\frac{1}{2}\\log_5(k + 6) - {-\\log_5(k + 6)} = \\frac{3}{2}\\log_5(k + 6)$$ 이다. $\\overline{\\mathrm{DE}} = \\frac{3}{2}\\log_5 12$이므로 $k + 6 = 12$, 즉 $k = 6$이다. 이제 세 교점 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$의 $x$좌표를 구한다.\n\n\n1. 교점 $\\mathrm{A}$: $-\\log_5(x + 6) = \\frac{1}{2}\\log_5(x + 6) \\implies \\log_5(x + 6) = 0 \\implies x + 6 = 1 \\implies x_A = -5$\n2. 교점 $\\mathrm{B}$ ($x > 6$): $-\\log_5(x + 6) = \\log_5(x - 6) \\implies \\log_5{(x + 6)(x - 6)} = 0 \\implies x^2 - 36 = 1 \\implies x^2 = 37$ $x > 6$이므로 $x_B = \\sqrt{37}$이다.\n3. 교점 $\\mathrm{C}$ ($x > 6$): $\\frac{1}{2}\\log_5(x + 6) = \\log_5(x - 6) \\implies x + 6 = (x - 6)^2 \\implies x^2 - 13x + 30 = 0 \\implies (x - 10)(x - 3) = 0$ $x > 6$이므로 $x_C = 10$이다. 따라서 삼각형 $\\mathrm{ABC}$의 무게중심의 $x$좌표는 $$\\frac{x_A + x_B + x_C}{3} = \\frac{-5 + \\sqrt{37} + 10}{3} = \\frac{5 + \\sqrt{37}}{3}$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세 로그곡선과 점근선 교점의 길이 비율 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "세 로그곡선 f(x), g(x), h(x)",
        "점근선 x=k 점선",
        "교점 A, B, C, D, E 표시"
      ],
      "reason": "점근선 x=k 위의 두 점 D, E와 곡선 교점들의 위치 관계를 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점 거리로 k를 결정하고 세 쌍의 로그방정식을 풀어 정의역 x>6 조건까지 검증하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "점근선 x=k에서 선분 DE 길이로 k=6을 구한 뒤 세 로그함수의 교점 x좌표 -5, sqrt(37), 10의 평균을 구한다.",
    "decisiveStep": "3/2 log_5(k+6) = 3/2 log_5 12에서 k=6을 얻고 x>6 정의역으로 무연근 3을 제거하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 세 로그함수의 점근선 거리와 교점 좌표를 연립해 무게중심을 구하는 서술형 심화 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "교점",
        "점근선",
        "길이"
      ],
      "goal": [
        "좌표"
      ],
      "method": [
        "로그방정식",
        "무게중심",
        "진수조건"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS"
  }
];
