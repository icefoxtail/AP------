window.examTitle = "21_강남여고_1학기_기말_고2_수학I_유사3";
window.examDisplayTitle = "21_강남여고 1학기 기말 고2 수학I (유사3)";
window.examMeta = {
  "stem": "21_강남여고_1학기_기말_고2_수학I_유사3",
  "sourceArchiveFile": "original/high/h2/1final/21_강남여고_1학기_기말_고2_수학I.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 30,
  "totalScore": 100,
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 3,
  "generatedAt": "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": 1,
    "displayNo": 1,
    "sourceOrdinal": 1,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수함수와 로그함수",
    "tags": [
      "객관식",
      "지수함수와 로그함수"
    ],
    "content": "$5^0 \\times 27^{\\frac{2}{3}}$의 값은?",
    "choices": [
      "$3$",
      "$9$",
      "$15$",
      "$27$",
      "$81$"
    ],
    "answer": "②",
    "solution": "$5^0 = 1$이고 $27^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 3^2 = 9$이므로 $5^0 \\times 27^{\\frac{2}{3}} = 1 \\times 9 = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리수 지수 계산 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a^0=1$과 거듭제곱 지수법칙을 적용한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(3^3)^{\\frac{2}{3}} = 9$를 계산하는 단계",
    "level": "하",
    "primaryMethod": "$27=3^3$으로 소인수분해해 유리수 지수를 계산한다.",
    "decisiveStep": "$(3^3)^{\\frac{2}{3}} = 9$를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱"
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": 2,
    "displayNo": 2,
    "sourceOrdinal": 2,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "지수함수와 로그함수",
    "tags": [
      "객관식",
      "지수함수와 로그함수"
    ],
    "content": "$\\log_3 54 + \\log_3 \\dfrac{3}{2}$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "$\\log_3 54 + \\log_3 \\dfrac{3}{2} = \\log_3 \\left(54 \\times \\dfrac{3}{2}\\right) = \\log_3 81 = \\log_3 3^4 = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 합 공식 직접 적용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑이 같은 두 로그의 합을 진수의 곱으로 바꾼다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$54 \\times \\frac{3}{2} = 81 = 3^4$임을 정리하는 단계",
    "level": "하",
    "primaryMethod": "로그의 덧셈 성질 $\\log_a x + \\log_a y = \\log_a(xy)$를 적용한다.",
    "decisiveStep": "$54 \\times \\frac{3}{2} = 81 = 3^4$임을 정리하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "로그의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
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
    "sourceQuestionNo": 3,
    "displayNo": 3,
    "sourceOrdinal": 3,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "지수함수와 로그함수",
    "tags": [
      "객관식",
      "지수함수와 로그함수"
    ],
    "content": "방정식 $\\log_2(x - 3) = 4$를 만족시키는 실수 $x$의 값은?",
    "choices": [
      "$19$",
      "$17$",
      "$15$",
      "$13$",
      "$11$"
    ],
    "answer": "①",
    "solution": "진수 조건에서 $x - 3 > 0 \\iff x > 3$이다.\n로그의 정의에 의해 $x - 3 = 2^4 = 16$이므로 $x = 19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기본 로그방정식 풀이 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "로그의 정의로 지수 꼴 $x-3=2^4$로 바꾼다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x - 3 = 2^4 = 16$에서 $x = 19$를 구하는 단계",
    "level": "하",
    "primaryMethod": "로그의 정의를 이용해 일차방정식으로 변환한다.",
    "decisiveStep": "$x - 3 = 2^4 = 16$에서 $x = 19$를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "기본 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "방정식",
        "로그"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": 4,
    "displayNo": 4,
    "sourceOrdinal": 4,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수와 로그함수",
    "tags": [
      "객관식",
      "지수함수와 로그함수"
    ],
    "content": "부등식 $\\left(\\dfrac{1}{3}\\right)^{x - 4} \\ge 9$를 만족시키는 모든 자연수 $x$의 값의 합은?",
    "choices": [
      "$1$",
      "$2$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$6$"
    ],
    "answer": "④",
    "solution": "$\\left(\\dfrac{1}{3}\\right)^{x-4} \\ge \\left(\\dfrac{1}{3}\\right)^{-2}$에서 밑이 $0 < \\dfrac{1}{3} < 1$이므로 부등호 방향이 바뀌어\n$x - 4 \\le -2 \\implies x \\le 2$이다.\n만족시키는 자연수 $x$는 $1, 2$이므로 그 합은 $1 + 2 = 3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수부등식 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "밑을 $\\frac{1}{3}$으로 통일해 지수 부등식을 푼다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x - 4 \\le -2$에서 자연수 해 $1, 2$를 찾는 단계",
    "level": "하",
    "primaryMethod": "밑이 $1$보다 작은 지수함수의 감소 성질을 이용해 지수의 부등호 방향을 바꾼다.",
    "decisiveStep": "$x - 4 \\le -2$에서 자연수 해 $1, 2$를 찾는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "자연수 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": 5,
    "displayNo": 5,
    "sourceOrdinal": 5,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "지수함수와 로그함수",
    "tags": [
      "객관식",
      "지수함수와 로그함수"
    ],
    "content": "부등식 $\\log_2(x - 3) < 3$의 해가 $\\alpha < x < \\beta$일 때, $\\alpha + \\beta$의 값은?",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "진수 조건에서 $x - 3 > 0 \\implies x > 3$이다.\n$\\log_2(x - 3) < \\log_2 8$에서 밑이 $2 > 1$이므로 $x - 3 < 8 \\implies x < 11$이다.\n따라서 $3 < x < 11$이므로 $\\alpha = 3$, $\\beta = 11$이고 $\\alpha + \\beta = 14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그부등식 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "진수 조건 $x>3$과 부등식 해 $x<11$의 공통범위를 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "진수 조건 $x > 3$과 $x < 11$을 결합해 $\\alpha=3, \\beta=11$을 구하는 단계",
    "level": "하",
    "primaryMethod": "진수 조건 $x > 3$을 반드시 먼저 확인한 뒤 부등식을 푼다.",
    "decisiveStep": "진수 조건 $x > 3$과 $x < 11$을 결합해 $\\alpha=3, \\beta=11$을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부등식",
        "로그"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "로그"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": 6,
    "displayNo": 6,
    "sourceOrdinal": 6,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "두 수열 $\\{a_n\\}, \\{b_n\\}$에 대하여 $\\displaystyle\\sum_{k=1}^{15} a_k = 4$, $\\displaystyle\\sum_{k=1}^{15} b_k = 3$일 때, $\\displaystyle\\sum_{k=1}^{15} (2a_k - b_k + 1)$의 값은?",
    "choices": [
      "$20$",
      "$18$",
      "$16$",
      "$12$",
      "$6$"
    ],
    "answer": "①",
    "solution": "시그마의 성질을 이용하면\n$$\\sum_{k=1}^{15} (2a_k - b_k + 1) = 2\\sum_{k=1}^{15} a_k - \\sum_{k=1}^{15} b_k + \\sum_{k=1}^{15} 1 = 2(4) - 3 + 15 = 20$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마의 기본 성질 계산 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "선형성과 상수항 $\\sum_{k=1}^{15} 1 = 15$를 적용한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sum_{k=1}^{15} 1 = 15$를 정확히 합산해 $20$을 구하는 단계",
    "level": "하",
    "primaryMethod": "시그마의 선형성을 적용하되 상수 $1$을 $15$번 더함을 빠뜨리지 않는다.",
    "decisiveStep": "$\\sum_{k=1}^{15} 1 = 15$를 정확히 합산해 $20$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "시그마의 뜻과 성질",
      "l4": "선형성"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "시그마"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": 7,
    "displayNo": 7,
    "sourceOrdinal": 7,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "세 수 $\\dfrac{16}{9},\\; a,\\; 9$가 이 순서대로 등비수열을 이룰 때, 양수 $a$의 값은?",
    "choices": [
      "$2$",
      "$\\dfrac{8}{3}$",
      "$3$",
      "$\\dfrac{10}{3}$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "등비중항의 성질에 의해 $a^2 = \\dfrac{16}{9} \\times 9 = 16$이다.\n$a > 0$이므로 $a = 4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 계산 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등비중항 $a^2 = \\frac{16}{9} \\times 9$에서 양수 $a$를 구한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a^2 = 16$에서 $a > 0$이므로 $a = 4$를 구하는 단계",
    "level": "하",
    "primaryMethod": "등비중항 공식 $b^2 = ac$에 대입해 양수 $a$를 구한다.",
    "decisiveStep": "$a^2 = 16$에서 $a > 0$이므로 $a = 4$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열",
      "l4": "등비중항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등비중항"
      ],
      "condition": [
        "부호"
      ]
    },
    "hold": ""
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": 8,
    "displayNo": 8,
    "sourceOrdinal": 8,
    "points": 2.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "그림과 같이 $b = 4$, $c = 3\\sqrt{2}$, $C$가 아니라 $\\angle\\mathrm{C} = 45^\\circ$이고 $\\overline{\\mathrm{AC}} = 4$, $\\overline{\\mathrm{BC}} = 3\\sqrt{2}$인 삼각형 $\\mathrm{ABC}$에서 $\\overline{\\mathrm{AB}}^2$의 값은?\n<svg viewBox=\"0 0 250 165\" width=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><polygon points=\"95,35 45,130 205,130\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><path d=\"M 181,130 A 24,24 0 0,0 186,114\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"91\" y=\"26\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"31\" y=\"137\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"210\" y=\"137\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"163\" y=\"80\" font-size=\"12\" font-family=\"sans-serif\">4</text><text x=\"115\" y=\"148\" font-size=\"12\" font-family=\"sans-serif\">3√2</text><text x=\"163\" y=\"122\" font-size=\"11\" font-family=\"sans-serif\" fill=\"#dc2626\">45°</text></svg>",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "②",
    "solution": "삼각형 $\\mathrm{ABC}$에서 코사인법칙을 적용하면\n$$\\overline{\\mathrm{AB}}^2 = 4^2 + (3\\sqrt{2})^2 - 2 \\cdot 4 \\cdot 3\\sqrt{2} \\cdot \\cos 45^\\circ = 16 + 18 - 24\\sqrt{2} \\cdot \\dfrac{\\sqrt{2}}{2} = 34 - 24 = 10$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "삼각형 ABC의 두 변 4, 3√2와 끼인각 45°의 배치를 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "코사인법칙에 두 변과 끼인각 $45^\\circ$를 대입한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$16 + 18 - 24 = 10$을 계산하는 단계",
    "level": "하",
    "primaryMethod": "두 변과 끼인각이 주어졌을 때 코사인법칙으로 대변의 제곱을 구한다.",
    "decisiveStep": "$16 + 18 - 24 = 10$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "코사인법칙",
      "l4": "변의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각형"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": 9,
    "displayNo": 9,
    "sourceOrdinal": 9,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "제$4$항이 $11$, 제$9$항이 $31$인 등차수열 $\\{a_n\\}$의 제$15$항의 값은?",
    "choices": [
      "$47$",
      "$51$",
      "$53$",
      "$55$",
      "$59$"
    ],
    "answer": "④",
    "solution": "공차를 $d$라 하면 $a_9 - a_4 = 5d = 31 - 11 = 20$이므로 $d = 4$이다.\n따라서 $a_{15} = a_9 + 6d = 31 + 6 \\times 4 = 55$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차수열의 항 구하기 기초 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 항의 차로 공차를 구해 $a_{15}$를 계산한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5d = 20$에서 $d = 4$를 구해 $a_{15} = 55$를 도출하는 단계",
    "level": "하",
    "primaryMethod": "$a_9 - a_4 = 5d$로 공차를 구한 뒤 $a_{15} = a_9 + 6d$를 계산한다.",
    "decisiveStep": "$5d = 20$에서 $d = 4$를 구해 $a_{15} = 55$를 도출하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "일반항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차수열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": 10,
    "displayNo": 10,
    "sourceOrdinal": 10,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$은 $a_1 = 2$이고 모든 자연수 $n$에 대하여 $a_{n+1} + 2a_n = (-1)^n \\cdot n$을 만족시킨다. $a_4$의 값은?",
    "choices": [
      "$-31$",
      "$-29$",
      "$-27$",
      "$-25$",
      "$-23$"
    ],
    "answer": "③",
    "solution": "주어진 식 $a_{n+1} = -2a_n + (-1)^n \\cdot n$에 $n = 1, 2, 3$을 차례로 대입하면\n· $n = 1$: $a_2 = -2(2) - 1 = -5$\n· $n = 2$: $a_3 = -2(-5) + 2 = 12$\n· $n = 3$: $a_4 = -2(12) - 3 = -27$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "점화식 축차 대입 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=1, 2, 3$을 차례로 대입해 $a_4$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 $(-1)^n$에 주의해 $a_2, a_3, a_4$를 계산하는 단계",
    "level": "중하",
    "primaryMethod": "$a_{n+1} = -2a_n + (-1)^n n$에 $n=1, 2, 3$을 순차 대입한다.",
    "decisiveStep": "부호 $(-1)^n$에 주의해 $a_2, a_3, a_4$를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수열의 귀납적 정의",
      "l4": "항의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "수학적귀납법"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": 11,
    "displayNo": 11,
    "sourceOrdinal": 11,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "$\\displaystyle\\sum_{k=1}^{8} \\dfrac{1}{(k + 2)(k + 3)}$의 값은?",
    "choices": [
      "$\\dfrac{5}{22}$",
      "$\\dfrac{6}{22}$",
      "$\\dfrac{7}{33}$",
      "$\\dfrac{7}{22}$",
      "$\\dfrac{8}{33}$"
    ],
    "answer": "⑤",
    "solution": "부분분수 분해 $\\dfrac{1}{(k+2)(k+3)} = \\dfrac{1}{k+2} - \\dfrac{1}{k+3}$을 적용하면\n$$\\sum_{k=1}^{8} \\left(\\dfrac{1}{k+2} - \\dfrac{1}{k+3}\\right) = \\left(\\dfrac{1}{3} - \\dfrac{1}{4}\\right) + \\left(\\dfrac{1}{4} - \\dfrac{1}{5}\\right) + \\cdots + \\left(\\dfrac{1}{10} - \\dfrac{1}{11}\\right) = \\dfrac{1}{3} - \\dfrac{1}{11} = \\dfrac{8}{33}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부분분수 소거합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연속 항 소거 후 $\\frac{1}{3} - \\frac{1}{11}$을 통분한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\frac{1}{3} - \\frac{1}{11} = \\frac{8}{33}$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "부분분수 공식으로 변형한 뒤 망원급수 소거를 적용한다.",
    "decisiveStep": "$\\frac{1}{3} - \\frac{1}{11} = \\frac{8}{33}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "부분분수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "부분분수"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": 12,
    "displayNo": 12,
    "sourceOrdinal": 12,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "첫째항부터 제$3$항까지의 합이 $26$, 첫째항부터 제$6$항까지의 합이 $728$인 등비수열의 첫째항과 공비를 각각 $a, r$이라 할 때, $a + r$의 값은? (단, $r$은 실수이다.)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$S_3 = \\dfrac{a(r^3 - 1)}{r - 1} = 26$, $S_6 = \\dfrac{a(r^6 - 1)}{r - 1} = \\dfrac{a(r^3 - 1)(r^3 + 1)}{r - 1} = 728$이다.\n$26(r^3 + 1) = 728 \\implies r^3 + 1 = 28 \\implies r^3 = 27$이므로 $r = 3$이다.\n$a(1 + 3 + 9) = 13a = 26$에서 $a = 2$이므로 $a + r = 2 + 3 = 5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등비수열 합 연립 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$S_6 / S_3 = r^3 + 1$을 이용해 $r=3, a=2$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$26(r^3 + 1) = 728$에서 $r = 3$을 구하는 단계",
    "level": "중하",
    "primaryMethod": "$r^6 - 1 = (r^3 - 1)(r^3 + 1)$ 인수분해로 공비 $r$을 구한다.",
    "decisiveStep": "$26(r^3 + 1) = 728$에서 $r = 3$을 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 합",
      "l4": "연립 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등비수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "등비수열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": 13,
    "displayNo": 13,
    "sourceOrdinal": 13,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$이 $a_n = \\sqrt{n + 1} - \\sqrt{n}$ ($n = 1, 2, 3, \\dots$)일 때, $\\displaystyle\\sum_{k=1}^{15} (a_k + 1)^2 - \\sum_{k=1}^{15} (a_k - 1)^2$의 값은?",
    "choices": [
      "$8$",
      "$12$",
      "$15$",
      "$16$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$(a_k + 1)^2 - (a_k - 1)^2 = 4a_k$이므로\n$$\\sum_{k=1}^{15} 4a_k = 4\\sum_{k=1}^{15} (\\sqrt{k+1} - \\sqrt{k}) = 4(\\sqrt{16} - \\sqrt{1}) = 4(4 - 1) = 12$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "시그마 결합 및 무리식 소거합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 시그마를 결합해 $4a_k$로 단순화한 뒤 소거한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4\\sum_{k=1}^{15}(\\sqrt{k+1} - \\sqrt{k}) = 4(4 - 1) = 12$를 구하는 단계",
    "level": "중",
    "primaryMethod": "$(a_k+1)^2 - (a_k-1)^2 = 4a_k$로 정리한 뒤 무리식 소거합을 계산한다.",
    "decisiveStep": "$4\\sum_{k=1}^{15}(\\sqrt{k+1} - \\sqrt{k}) = 4(4 - 1) = 12$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "무리식의 소거합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "시그마",
        "수열의합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": 14,
    "displayNo": 14,
    "sourceOrdinal": 14,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "세 실수 $a, b, c$가 이 순서대로 등차수열을 이루고 다음 조건을 만족시킬 때, $abc$의 값은?\n(가) $\\dfrac{3^a \\times 3^c}{3^b} = 81$  (나) $a + c + ac = 23$",
    "choices": [
      "$36$",
      "$45$",
      "$48$",
      "$60$",
      "$72$"
    ],
    "answer": "④",
    "solution": "$a, b, c$가 등차수열을 이루므로 $a + c = 2b$이다.\n조건 (가)에서 $3^{a+c-b} = 3^{2b-b} = 3^b = 81 = 3^4$이므로 $b = 4$이고 $a + c = 8$이다.\n조건 (나)에서 $8 + ac = 23$이므로 $ac = 15$이다.\n따라서 $abc = (ac)b = 15 \\times 4 = 60$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항과 지수법칙 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "등차중항 $a+c=2b$로 $b=4$를 구한 뒤 $ac=15$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$3^b = 81$에서 $b = 4$, $a+c = 8$, $ac = 15$를 구하는 단계",
    "level": "중",
    "primaryMethod": "등차중항 $a+c=2b$를 지수 조건 (가)에 대입해 $b$를 먼저 구한다.",
    "decisiveStep": "$3^b = 81$에서 $b = 4$, $a+c = 8$, $ac = 15$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차중항"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-01-EXPONENT"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "등차수열"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "등차중항",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": 15,
    "displayNo": 15,
    "sourceOrdinal": 15,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "반지름의 길이가 $6$이고 넓이가 $3\\pi$인 부채꼴의 중심각의 크기와 호의 길이를 각각 $\\theta$와 $l$이라 할 때, $\\dfrac{\\pi^2}{\\theta \\cdot l}$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "부채꼴의 반지름 $r = 6$, 넓이 $S = 3\\pi$이므로\n$S = \\dfrac{1}{2}rl = \\dfrac{1}{2}(6)l = 3l = 3\\pi \\implies l = \\pi$\n$l = r\\theta = 6\\theta = \\pi \\implies \\theta = \\dfrac{\\pi}{6}$\n따라서 $\\dfrac{\\pi^2}{\\theta \\cdot l} = \\dfrac{\\pi^2}{\\frac{\\pi}{6} \\cdot \\pi} = 6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 호의 길이와 넓이 공식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "넓이 공식으로 $l=\\pi$를 구한 뒤 $\\theta=\\frac{\\pi}{6}$을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$l = \\pi$와 $\\theta = \\frac{\\pi}{6}$을 구해 $\\frac{\\pi^2}{\\theta l}$을 계산하는 단계",
    "level": "중하",
    "primaryMethod": "부채꼴 넓이 공식 $S=\\frac{1}{2}rl$과 $l=r\\theta$를 차례로 적용한다.",
    "decisiveStep": "$l = \\pi$와 $\\theta = \\frac{\\pi}{6}$을 구해 $\\frac{\\pi^2}{\\theta l}$을 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "부채꼴의 호의 길이와 넓이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "부채꼴"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": 16,
    "displayNo": 16,
    "sourceOrdinal": 16,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$0 \\le x < \\dfrac{5}{2}\\pi$에서 방정식 $4\\sin x = 1$을 만족시키는 $x$의 값을 작은 것부터 차례로 $a, b, c$라 할 때, $\\cos\\left(a + \\dfrac{b - c}{2}\\right)$의 값은?",
    "choices": [
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{1}{4}$",
      "$\\dfrac{1}{4}$",
      "$0$"
    ],
    "answer": "⑤",
    "solution": "$\\sin x = \\dfrac{1}{4}$의 $0 \\le x < \\dfrac{5}{2}\\pi$에서의 세 실근 $a, b, c$ ($a < b < c$)에 대하여\n$0 < a < \\dfrac{\\pi}{2}$라 하면 대칭성과 주기성에 의해 $b = \\pi - a$, $c = 2\\pi + a$이다.\n이를 대입하면\n$$a + \\dfrac{b - c}{2} = a + \\dfrac{(\\pi - a) - (2\\pi + a)}{2} = a - \\dfrac{\\pi}{2} - a = -\\dfrac{\\pi}{2}$$\n따라서 $\\cos\\left(-\\dfrac{\\pi}{2}\\right) = 0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사인 방정식의 대칭성과 주기성 이용 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 근을 $a, \\pi-a, 2\\pi+a$로 나타내어 $a$를 소거한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a + \\frac{b-c}{2} = -\\frac{\\pi}{2}$로 미지수 $a$가 소거되는 단계",
    "level": "중",
    "primaryMethod": "사인함수의 대칭성과 주기성으로 $b=\\pi-a$, $c=2\\pi+a$로 표현한다.",
    "decisiveStep": "$a + \\frac{b-c}{2} = -\\frac{\\pi}{2}$로 미지수 $a$가 소거되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "대칭성과 주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "방정식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각방정식",
        "대칭성"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": ""
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": 17,
    "displayNo": 17,
    "sourceOrdinal": 17,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$\\tan\\theta = 3$일 때, $\\dfrac{\\left\\{\\cos(3\\pi + \\theta) + \\sin\\left(\\dfrac{3}{2}\\pi - \\theta\\right)\\right\\}^2}{\\tan(\\pi - \\theta)}$의 값은?",
    "choices": [
      "$-\\dfrac{2}{15}$",
      "$-\\dfrac{1}{15}$",
      "$\\dfrac{1}{15}$",
      "$\\dfrac{2}{15}$",
      "$\\dfrac{4}{15}$"
    ],
    "answer": "①",
    "solution": "$\\cos(3\\pi + \\theta) = -\\cos\\theta$, $\\sin\\left(\\dfrac{3}{2}\\pi - \\theta\\right) = -\\cos\\theta$, $\\tan(\\pi - \\theta) = -\\tan\\theta$이다.\n따라서 주어진 식은\n$$\\dfrac{(-2\\cos\\theta)^2}{-\\tan\\theta} = -\\dfrac{4\\cos^2\\theta}{\\tan\\theta}$$\n$\\tan\\theta = 3$이므로 $1 + \\tan^2\\theta = \\dfrac{1}{\\cos^2\\theta}$에서 $\\cos^2\\theta = \\dfrac{1}{1 + 9} = \\dfrac{1}{10}$이다.\n대입하면 $-\\dfrac{4 \\cdot \\frac{1}{10}}{3} = -\\dfrac{2}{15}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각함수 각 변환과 상호관계 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "각 변환 후 $1+\\tan^2\\theta = \\frac{1}{\\cos^2\\theta}$로 $\\cos^2\\theta$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$1 + \\tan^2\\theta = \\frac{1}{\\cos^2\\theta}$에서 $\\cos^2\\theta = \\frac{1}{10}$을 구하는 단계",
    "level": "중",
    "primaryMethod": "각 변환으로 식을 $-\\frac{4\\cos^2\\theta}{\\tan\\theta}$로 정리하고 $\\cos^2\\theta = \\frac{1}{1+\\tan^2\\theta}$를 대입한다.",
    "decisiveStep": "$1 + \\tan^2\\theta = \\frac{1}{\\cos^2\\theta}$에서 $\\cos^2\\theta = \\frac{1}{10}$을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "각 변환과 상호관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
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
        "삼각함수의성질",
        "삼각함수의상호관계"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": 18,
    "displayNo": 18,
    "sourceOrdinal": 18,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "등차수열 $\\{a_n\\}$과 등비수열 $\\{b_n\\}$이 다음 조건을 만족시킬 때, $a_5 + b_5$의 값은? (단, 수열 $\\{b_n\\}$의 공비는 $1$이 아니다.)\n(가) $a_1 = 3$, $b_1 = 3$\n(나) $a_2 = b_2$, $a_4 = b_4$",
    "choices": [
      "$9$",
      "$12$",
      "$15$",
      "$18$",
      "$21$"
    ],
    "answer": "③",
    "solution": "등차수열 $\\{a_n\\}$의 공차를 $d$, 등비수열 $\\{b_n\\}$의 공비를 $r$ ($r \\neq 1$)이라 하자.\n$a_2 = b_2$에서 $3 + d = 3r \\implies d = 3(r - 1)$이다.\n$a_4 = b_4$에서 $3 + 3d = 3r^3$이므로 $3 + 9(r - 1) = 3r^3 \\implies r^3 - 3r + 2 = 0$이다.\n$(r - 1)^2(r + 2) = 0$이고 $r \\neq 1$이므로 $r = -2$이다.\n따라서 $d = 3(-2 - 1) = -9$이고, $a_5 = 3 + 4(-9) = -33$, $b_5 = 3(-2)^4 = 48$이므로 $a_5 + b_5 = -33 + 48 = 15$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차·등비수열 연립 방정식 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$d = 3(r-1)$을 $a_4=b_4$에 대입해 삼차방정식 $(r-1)^2(r+2)=0$을 푼다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(r - 1)^2(r + 2) = 0$에서 $r = -2$를 확정하는 단계",
    "level": "중",
    "primaryMethod": "$a_2 = b_2$로 $d$를 $r$로 표현한 뒤 $a_4 = b_4$에 대입해 $r \\neq 1$인 해를 찾는다.",
    "decisiveStep": "$(r - 1)^2(r + 2) = 0$에서 $r = -2$를 확정하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열과 등비수열",
      "l4": "연립 방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-09-GEOMETRIC_SEQUENCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "등차수열",
        "등비수열"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "등차수열",
        "등비수열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": 19,
    "displayNo": 19,
    "sourceOrdinal": 19,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-08-ARITHMETIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "등차수열을 이루는 네 수가 다음 조건을 모두 만족시킬 때, 이 네 수 중 가장 큰 수는?\n(가) 네 수의 합이 $40$이다.\n(나) 처음 수와 마지막 수의 곱은 가운데 두 수의 곱보다 $72$가 작다.",
    "choices": [
      "$16$",
      "$19$",
      "$22$",
      "$25$",
      "$28$"
    ],
    "answer": "②",
    "solution": "등차수열을 이루는 네 수를 $a - 3d, a - d, a + d, a + 3d$ ($d > 0$)라 하자.\n조건 (가)에서 $(a - 3d) + (a - d) + (a + d) + (a + 3d) = 4a = 40 \\implies a = 10$이다.\n조건 (나)에서 $(10 - 3d)(10 + 3d) = (10 - d)(10 + d) - 72$이므로\n$100 - 9d^2 = 100 - d^2 - 72 \\implies 8d^2 = 72 \\implies d^2 = 9$이다.\n$d > 0$이므로 $d = 3$이고, 네 수 중 가장 큰 수는 $10 + 3(3) = 19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 미지수 설정 등차수열 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "네 수를 $a\\pm d, a\\pm 3d$로 설정해 합과 곱 조건을 연립한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8d^2 = 72$에서 $d = 3$을 구해 최댓값 $10 + 3d = 19$를 구하는 단계",
    "level": "중",
    "primaryMethod": "네 수를 $a-3d, a-d, a+d, a+3d$로 대칭 설정해 계산을 단순화한다.",
    "decisiveStep": "$8d^2 = 72$에서 $d = 3$을 구해 최댓값 $10 + 3d = 19$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열",
      "l4": "등차수열을 이루는 네 수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "등차수열"
      ],
      "goal": [
        "최댓값"
      ],
      "method": [
        "등차수열"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": 20,
    "displayNo": 20,
    "sourceOrdinal": 20,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-09",
    "subUnitKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "conceptClusterKey": "H15-M1-09-GEOMETRIC_SEQUENCE",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "그림과 같이 한 선분을 삼등분한 후 가운데 선분을 한 변으로 하는 정삼각형을 바깥쪽으로 그리고 가운데 선분은 지우는 과정을 각 변에 반복하여 코흐의 눈송이 모양의 도형을 만든다. 처음 정삼각형의 한 변의 길이를 $2$라 할 때, $4$번째 만들어지는 도형의 둘레의 길이는?\n<svg viewBox=\"0 0 320 130\" width=\"300\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><line x1=\"25\" y1=\"85\" x2=\"115\" y2=\"85\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><text x=\"64\" y=\"105\" font-size=\"11\" font-family=\"sans-serif\">1단계</text><path d=\"M 135,70 L 155,70\" stroke=\"#64748b\" stroke-width=\"1.5\"/><polygon points=\"155,66 163,70 155,74\" fill=\"#64748b\"/><polyline points=\"180,85 215,85 232.5,55 250,85 285,85\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"215\" y1=\"85\" x2=\"250\" y2=\"85\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><text x=\"223\" y=\"105\" font-size=\"11\" font-family=\"sans-serif\">2단계</text></svg>",
    "choices": [
      "$\\dfrac{64}{9}$",
      "$\\dfrac{80}{9}$",
      "$\\dfrac{96}{9}$",
      "$\\dfrac{112}{9}$",
      "$\\dfrac{128}{9}$"
    ],
    "answer": "⑤",
    "solution": "$1$번째 도형(처음 정삼각형)의 둘레의 길이는 $l_1 = 2 \\times 3 = 6$이다.\n한 단계가 진행될 때마다 각 선분은 길이가 $\\frac{1}{3}$인 선분 $4$개로 바뀌므로 둘레의 길이는 $\\frac{4}{3}$배가 된다.\n따라서 $4$번째 만들어지는 도형의 둘레의 길이는\n$$l_4 = 6 \\times \\left(\\dfrac{4}{3}\\right)^3 = 6 \\times \\dfrac{64}{27} = \\dfrac{128}{9}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "선분 삼등분 후 정삼각형을 덧붙이는 코흐 곡선의 1단계에서 2단계 변환을 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "첫째항 $6$, 공비 $\\frac{4}{3}$인 등비수열의 제$4$항을 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$1$번째 도형이 $l_1=6$일 때 $4$번째 도형은 공비를 $3$번 곱함($l_4 = l_1 r^3$)을 정확히 적용하는 단계",
    "level": "중",
    "primaryMethod": "각 변이 $\\frac{4}{3}$배로 늘어남을 파악해 등비수열의 제$4$항 $6(\\frac{4}{3})^3$을 구한다.",
    "decisiveStep": "$1$번째 도형이 $l_1=6$일 때 $4$번째 도형은 공비를 $3$번 곱함($l_4 = l_1 r^3$)을 정확히 적용하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등비수열의 활용",
      "l4": "프랙탈 둘레"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "정삼각형"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "등비수열",
        "규칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": 21,
    "displayNo": 21,
    "sourceOrdinal": 21,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "그림과 같이 반지름의 길이가 $3$인 원에 내접하는 두 정삼각형 $\\mathrm{ABC}$와 $\\mathrm{DEF}$가 $\\overline{\\mathrm{EF}} \\parallel \\overline{\\mathrm{BC}}$이고 서로 반대 방향을 향하도록 놓여 있다. 원 내부에서 두 정삼각형의 내부를 제외한 색칠된 부분의 넓이가 $a\\pi + b\\sqrt{3}$일 때, $a^2 + b^2$의 값은? (단, $a, b$는 유리수이다.)\n<svg viewBox=\"0 0 220 200\" width=\"200\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"110\" cy=\"100\" r=\"76\" fill=\"rgba(59,130,246,0.16)\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><polygon points=\"110,24 44,138 176,138\" fill=\"#fff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><polygon points=\"110,176 44,62 176,62\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><polygon points=\"110,24 44,138 176,138\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"106\" y=\"17\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"30\" y=\"148\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"181\" y=\"148\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"106\" y=\"191\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"31\" y=\"60\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">E</text><text x=\"181\" y=\"60\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">F</text></svg>",
    "choices": [
      "$126$",
      "$144$",
      "$153$",
      "$162$",
      "$180$"
    ],
    "answer": "④",
    "solution": "반지름이 $R = 3$인 원의 넓이는 $\\pi \\cdot 3^2 = 9\\pi$이다.\n원 중심에서 정삼각형 $\\mathrm{ABC}$의 한 변에 내린 수선의 길이는 $3\\sin 30^\\circ = \\dfrac{3}{2}$이고, 한 변의 길이는 $2 \\cdot 3\\cos 30^\\circ = 3\\sqrt{3}$이다.\n정삼각형 $\\mathrm{ABC}$의 넓이는 $\\dfrac{\\sqrt{3}}{4}(3\\sqrt{3})^2 = \\dfrac{27\\sqrt{3}}{4}$이다.\n두 정삼각형이 겹쳐 만드는 내부 정육각형은 내접원 반지름이 $\\dfrac{3}{2}$이므로 한 변의 길이가 $\\dfrac{3/2}{\\cos 30^\\circ} = \\sqrt{3}$이고, 넓이는 $6 \\cdot \\dfrac{\\sqrt{3}}{4}(\\sqrt{3})^2 = \\dfrac{9\\sqrt{3}}{2}$이다.\n따라서 두 정삼각형의 합집합 넓이는 $2 \\cdot \\dfrac{27\\sqrt{3}}{4} - \\dfrac{9\\sqrt{3}}{2} = 9\\sqrt{3}$이므로,\n색칠된 부분의 넓이는 $9\\pi - 9\\sqrt{3}$이다. 즉 $a = 9$, $b = -9$이므로 $a^2 + b^2 = 81 + 81 = 162$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "원에 내접한 두 정삼각형과 그 외부의 색칠된 영역을 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원의 넓이에서 두 정삼각형의 합집합 넓이를 뺀다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합 넓이 $2 \\cdot \\frac{27\\sqrt{3}}{4} - \\frac{9\\sqrt{3}}{2} = 9\\sqrt{3}$을 구해 원의 넓이에서 빼는 단계",
    "level": "중상",
    "primaryMethod": "두 정삼각형의 교집합이 한 변 $\\sqrt{3}$인 정육각형임을 이용해 합집합 넓이를 구한다.",
    "decisiveStep": "합집합 넓이 $2 \\cdot \\frac{27\\sqrt{3}}{4} - \\frac{9\\sqrt{3}}{2} = 9\\sqrt{3}$을 구해 원의 넓이에서 빼는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "삼각형의 넓이",
      "l4": "원과 내접 정다각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "정삼각형"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "삼각형넓이공식"
      ],
      "condition": [
        "유리수"
      ]
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": 22,
    "displayNo": 22,
    "sourceOrdinal": 22,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "실수 $a$에 대하여 $0 < x < 2$일 때, $x$에 대한 방정식\n$$4\\sin\\left(3\\pi x - \\dfrac{\\pi}{6}\\right) = a$$\n의 서로 다른 실근의 개수를 $f(a)$라 하자. 집합 $\\{f(a) \\mid a\\text{는 실수}\\}$의 원소의 개수를 $m$, 모든 원소의 합을 $n$이라 할 때, $m + n$의 값은?",
    "choices": [
      "$18$",
      "$16$",
      "$15$",
      "$14$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$u = 3\\pi x - \\dfrac{\\pi}{6}$이라 하면 $0 < x < 2$에서 $-\\dfrac{\\pi}{6} < u < \\dfrac{35\\pi}{6}$이다.\n구간 길이가 $6\\pi$로 $y = 4\\sin u$의 주기 $2\\pi$의 정확히 $3$배이며, 양 끝점 $u = -\\frac{\\pi}{6}, \\frac{35\\pi}{6}$는 열린구간이고 그때의 함숫값은 $4\\sin(-\\frac{\\pi}{6}) = -2$이다.\n· $|a| > 4$일 때: $f(a) = 0$\n· $a = \\pm 4$일 때: 최댓값·최솟값을 각각 $3$번씩 가지므로 $f(4) = f(-4) = 3$\n· $a = -2$일 때: 양 끝점이 제외되므로 한 주기마다 $2$개씩 총 $6$개에서 $1$개가 줄어 $f(-2) = 5$\n· $-4 < a < 4$ ($a \\neq -2$)일 때: $3$주기 동안 $f(a) = 6$\n따라서 집합 $\\{f(a)\\} = \\{0, 3, 5, 6\\}$이므로 $m = 4$, $n = 0 + 3 + 5 + 6 = 14$이고 $m + n = 18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "열린구간 내 삼각방정식 실근 개수 함수 분석 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 구간의 양 끝점 함숫값 $-2$에서 교점 개수가 달라짐을 분류한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a = -2$일 때 $f(-2) = 5$임을 놓치지 않고 치역 $\\{0, 3, 5, 6\\}$을 완성하는 단계",
    "level": "상",
    "primaryMethod": "열린구간 $(-\\frac{\\pi}{6}, \\frac{35\\pi}{6})$의 경계 함숫값 $a = -2$에서 실근 개수가 $5$개로 줄어듦을 파악한다.",
    "decisiveStep": "$a = -2$일 때 $f(-2) = 5$임을 놓치지 않고 치역 $\\{0, 3, 5, 6\\}$을 완성하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 그래프",
      "l4": "경계 조건과 실근 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "방정식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각함수",
        "경우분류"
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
    "sourceQuestionNo": 23,
    "displayNo": 23,
    "sourceOrdinal": 23,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "그림과 같이 $\\overline{\\mathrm{AB}} = \\overline{\\mathrm{BC}} = 4$, $\\angle\\mathrm{ABC} = \\dfrac{2}{3}\\pi$인 삼각형 $\\mathrm{ABC}$의 외접원을 $C$라 하자. 점 $\\mathrm{B}$를 포함하지 않는 호 $\\mathrm{AC}$ 위의 점 $\\mathrm{P}$에 대하여 $3\\overline{\\mathrm{AP}} = 4\\overline{\\mathrm{CP}}$이다. 삼각형 $\\mathrm{APC}$의 넓이를 $S$, 원 $C$의 반지름의 길이를 $R$이라 할 때, $\\dfrac{13S}{R}$의 값은?\n<svg viewBox=\"0 0 230 200\" width=\"210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"115\" cy=\"100\" r=\"74\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/><polygon points=\"51,63 115,26 179,63\" fill=\"rgba(59,130,246,0.06)\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><polygon points=\"51,63 179,63 142,169\" fill=\"rgba(220,38,38,0.06)\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"38\" y=\"62\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"112\" y=\"19\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"184\" y=\"62\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"145\" y=\"183\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\" fill=\"#dc2626\">P</text></svg>",
    "choices": [
      "$24\\sqrt{3}$",
      "$27\\sqrt{3}$",
      "$30\\sqrt{3}$",
      "$32\\sqrt{3}$",
      "$36\\sqrt{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\triangle\\mathrm{ABC}$에서 코사인법칙에 의해 $\\overline{\\mathrm{AC}}^2 = 4^2 + 4^2 - 2 \\cdot 4 \\cdot 4\\cos\\dfrac{2\\pi}{3} = 48$이므로 $\\overline{\\mathrm{AC}} = 4\\sqrt{3}$이다.\n사인법칙에 의해 $2R = \\dfrac{4\\sqrt{3}}{\\sin\\frac{2\\pi}{3}} = 8$이므로 $R = 4$이다.\n사각형 $\\mathrm{ABCP}$가 원에 내접하므로 $\\angle\\mathrm{APC} = \\pi - \\dfrac{2\\pi}{3} = \\dfrac{\\pi}{3}$이다.\n$\\overline{\\mathrm{AP}} = 4k$, $\\overline{\\mathrm{CP}} = 3k$ ($k > 0$)라 두고 $\\triangle\\mathrm{APC}$에 코사인법칙을 적용하면\n$(4k)^2 + (3k)^2 - 2(4k)(3k)\\cos\\dfrac{\\pi}{3} = 13k^2 = 48 \\implies k^2 = \\dfrac{48}{13}$이다.\n따라서 $S = \\dfrac{1}{2}(4k)(3k)\\sin\\dfrac{\\pi}{3} = 3\\sqrt{3} \\cdot \\dfrac{48}{13} = \\dfrac{144\\sqrt{3}}{13}$이므로 $\\dfrac{13S}{R} = \\dfrac{144\\sqrt{3}}{4} = 36\\sqrt{3}$이다.",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "외접원 C에 내접하는 사각형 ABCP와 점 P의 위치를 시각적으로 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인·코사인법칙으로 $R$과 $k^2$을 구한 뒤 넓이 $S$를 계산한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$13k^2 = 48$에서 $S = \\frac{144\\sqrt{3}}{13}$과 $R=4$를 결합하는 단계",
    "level": "상",
    "primaryMethod": "원 내접 사각형 대각 성질로 $\\angle\\mathrm{APC} = \\frac{\\pi}{3}$을 구하고 $\\triangle\\mathrm{APC}$에 코사인법칙을 적용한다.",
    "decisiveStep": "$13k^2 = 48$에서 $S = \\frac{144\\sqrt{3}}{13}$과 $R=4$를 결합하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙과 코사인법칙",
      "l4": "원에 내접하는 사각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "삼각형"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "사인법칙",
        "코사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": 24,
    "displayNo": 24,
    "sourceOrdinal": 24,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "함수 $f(x) = \\dfrac{1}{2}x^2$이 있다. 자연수 $n$에 대하여 곡선 $y = f(x)$ 위의 점 $\\mathrm{P}(n, f(n))$에서 $y$축에 내린 수선의 발을 $\\mathrm{Q}$라 할 때, 다음 조건을 만족시키는 모든 점 $\\mathrm{R}$의 $y$좌표의 합을 $a_n$이라 하자.\n<조건>\n점 $\\mathrm{R}$는 $y$좌표가 자연수인 $y$축 위의 점이고, 선분 $\\mathrm{QR}$의 길이는 $\\dfrac{3}{2}$ 이하이다.\n예를 들어, $a_1 = 1 + 2 = 3$, $a_2 = 1 + 2 + 3 = 6$이다. $\\displaystyle\\sum_{n=1}^{8} a_n$의 값은?",
    "choices": [
      "$331$",
      "$340$",
      "$349$",
      "$358$",
      "$367$"
    ],
    "answer": "③",
    "solution": "점 $\\mathrm{Q}$의 $y$좌표는 $\\dfrac{n^2}{2}$이다.\n· $n = 1$일 때: $\\frac{1}{2} \\pm \\frac{3}{2}$ 범위의 자연수는 $1, 2$이므로 $a_1 = 3$\n· $n$이 짝수($n = 2m$)일 때: $\\frac{n^2}{2} = 2m^2$이 자연수이므로 조건을 만족하는 자연수는 $2m^2 - 1, 2m^2, 2m^2 + 1$이고 $a_{2m} = 6m^2$\n  ($a_2 = 6, a_4 = 24, a_6 = 54, a_8 = 96$)\n· $n$이 홀수($n = 2m + 1 \\ge 3$)일 때: $\\frac{n^2}{2} = k + \\frac{1}{2}$ 꼴이므로 조건을 만족하는 자연수는 $k - 1, k, k + 1, k + 2$ ($4$개)이고 합은 $4k + 2 = 2n^2$\n  ($a_3 = 18, a_5 = 50, a_7 = 98$)\n따라서 $\\displaystyle\\sum_{n=1}^{8} a_n = 3 + (6 + 24 + 54 + 96) + (18 + 50 + 98) = 3 + 180 + 166 = 349$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 격자 조건과 수열의 합 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n$의 홀짝에 따라 거리 $\\frac{3}{2}$ 이내 자연수 개수가 $3$개·$4$개로 나뉨을 분류한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n=1$일 때만 $0$이 제외되어 $a_1=3$이고 $n\\ge 3$ 홀수는 $a_n=2n^2$임을 확인하는 단계",
    "level": "상",
    "primaryMethod": "$n=1$ 예외와 $n$의 홀수·짝수별 $y$좌표 범위 내 자연수의 합 공식을 구분한다.",
    "decisiveStep": "$n=1$일 때만 $0$이 제외되어 $a_1=3$이고 $n\\ge 3$ 홀수는 $a_n=2n^2$임을 확인하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "홀짝 분류와 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "함수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "경우분류",
        "수열의합"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": 25,
    "displayNo": 25,
    "sourceOrdinal": 25,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수열",
    "tags": [
      "객관식",
      "수열"
    ],
    "content": "자연수 $n$에 대하여 두 수열 $\\{a_n\\}, \\{b_n\\}$을 다음과 같이 정의하자.\n(가) $a_1 = 20$, $a_3 = 16$, $2a_{n+1} = a_n + a_{n+2}$\n(나) $b_1 = b$, $b_{n+1} = r b_n$\n$a_m = b_k$를 만족시키는 $2$ 이상의 두 자연수 $m$과 $k$가 존재하도록 하는 두 자연수 $b, r$ ($r \\ge 2$)의 순서쌍 $(b, r)$의 개수는?",
    "choices": [
      "$27$",
      "$29$",
      "$31$",
      "$33$",
      "$35$"
    ],
    "answer": "②",
    "solution": "(가)에서 $\\{a_n\\}$은 첫째항 $20$, 공차 $-2$인 등차수열이므로 $a_n = 22 - 2n$이다.\n$m \\ge 2$이고 $b_k = b r^{k-1}$이 자연수이므로 가능한 $a_m$의 값은 $\\{2, 4, 6, 8, 10, 12, 14, 16, 18\\}$이다.\n$k \\ge 2, r \\ge 2$일 때 각 $r$에 대하여 $b r^{k-1} \\in \\{2, 4, \\dots, 18\\}$인 자연수 $b$의 개수를 세면 다음과 같다.\n· $r = 2$: $2b \\in \\{2, \\dots, 18\\}$ (단 $b \\in \\{1, 2, \\dots, 9\\}$, $9$개) — $k \\ge 3$인 경우는 이미 $r=2$의 $b$에 포함되거나 새로운 $b$? (확인: $b=1$이면 $2^1=2, 2^2=4,\\dots$, $b=3$이면 $6, 12$, $b=5$이면 $10$, $b=7$이면 $14$, $b=9$이면 $18$이므로 $b=1,\\dots,9$ 모두 $k=2$에서 성립해 $9$개)\n· $r = 3$: $3b \\in \\{6, 12, 18\\} \\implies b = 2, 4, 6$ ($3$개); $9b \\in \\{18\\}$는 $b=2$에 이미 포함.\n· $r = 4$: $4b \\in \\{4, 8, 12, 16\\} \\implies b = 1, 2, 3, 4$ ($4$개)\n· $r = 5$: $5b = 10 \\implies b = 2$ ($1$개)\n· $r = 6$: $6b \\in \\{6, 12, 18\\} \\implies b = 1, 2, 3$ ($3$개)\n· $r = 7$: $b = 2$ ($1$개), $r = 8$: $b = 1, 2$ ($2$개), $r = 9$: $b = 2$ ($1$개), $r \\in \\{10, 12, 14, 16, 18\\}$: 각각 $b = 1$ ($5$개)\n모두 합하면 $9 + 3 + 4 + 1 + 3 + 1 + 2 + 1 + 5 = 29$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등차·등비수열 공통항 순서쌍 개수 세기 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공통항 후보 $\\{2,4,\\dots,18\\}$의 약수 구조를 $r \\ge 2$별로 분류해 센다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k \\ge 2$일 때 $r=2, 3, \\dots, 18$별 가능한 $b$의 개수를 합산해 $29$를 구하는 단계",
    "level": "상",
    "primaryMethod": "공비 $r \\ge 2$의 값에 따라 $b r^{k-1}$이 $\\{2, 4, \\dots, 18\\}$에 속하는 $b$를 중복 없이 센다.",
    "decisiveStep": "$k \\ge 2$일 때 $r=2, 3, \\dots, 18$별 가능한 $b$의 개수를 합산해 $29$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "등차수열과 등비수열",
      "l3": "등차수열과 등비수열",
      "l4": "순서쌍의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-09-GEOMETRIC_SEQUENCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "등차수열",
        "등비수열"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "경우분류"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 26,
    "sourceQid": "26",
    "sourceQuestionNo": 26,
    "displayNo": 26,
    "sourceOrdinal": 26,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "객관식",
      "삼각함수"
    ],
    "content": "$2$ 이상의 자연수 $n$에 대하여 $0 \\le x \\le 2\\pi$에서 두 방정식 $\\sin x = \\sin nx$, $\\sin x = \\cos nx$의 서로 다른 실근의 개수를 각각 $a_n, b_n$이라 하자. $\\displaystyle\\sum_{k=2}^{m} (a_k - b_k) = 19$를 만족시키는 자연수 $m$의 값은?",
    "choices": [
      "$17$",
      "$18$",
      "$20$",
      "$19$",
      "$21$"
    ],
    "answer": "④",
    "solution": "$0 \\le x \\le 2\\pi$에서 $a_n$과 $b_n$을 구하면 다음과 같다.\n· $\\sin x = \\sin nx$: $(n-1)x = 2j\\pi$ ($n$개) 또는 $(n+1)x = (2j+1)\\pi$ ($n+1$개)에서 중복 근의 개수를 빼면 $n$을 $4$로 나눈 나머지에 따라 주기를 이룬다.\n  실제로 $a_2 = 5, a_3 = 7, a_4 = 9, a_5 = 9, a_6 = 13, a_7 = 15, \\dots$이다.\n· $\\sin x = \\cos nx$: $\\cos(\\frac{\\pi}{2} - x) = \\cos nx$에서 $b_2 = 3, b_3 = 6, b_4 = 7, b_5 = 10, b_6 = 11, b_7 = 14, \\dots$이다.\n따라서 $a_k - b_k$는 $k = 2, 3, 4, 5$에 대하여 $2, 1, 2, -1$이 주기 $4$로 반복된다. ($4$개 합 $= 4$)\n$k = 2$부터 $4$개씩 묶어 $4$묶음($k = 2 \\sim 17$)의 합이 $16$이고, $k = 18$에서 $+2$, $k = 19$에서 $+1$을 더하면 합이 $19$가 된다.\n이후 $k=20$에서 $21$, $k=21$에서 $20$이므로 $19$가 되는 자연수 $m$은 유일하게 $19$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각방정식 실근 개수 수열의 주기성 탐구 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_k - b_k$의 $4$주기 $(2, 1, 2, -1)$를 파악해 누적합이 $19$가 되는 $m$을 찾는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$4$묶음 합 $16$에 $k=18, 19$항을 더해 $m=19$를 확정하는 단계",
    "level": "상",
    "primaryMethod": "두 삼각방정식의 실근 개수 차 $a_k - b_k$가 주기 $4$의 수열 $(2, 1, 2, -1)$임을 구한다.",
    "decisiveStep": "$4$묶음 합 $16$에 $k=18, 19$항을 더해 $m=19$를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식",
      "l4": "실근의 개수와 주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [
      "H15-M1-10-SEQUENCE_SUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CROSS_UNIT",
    "item4slot": {
      "given": [
        "방정식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각방정식",
        "규칙"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 27,
    "sourceQid": "27",
    "sourceQuestionNo": 27,
    "displayNo": 27,
    "sourceOrdinal": 27,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-08",
    "subUnitKey": "H15-M1-08-SEQUENCE_TERM",
    "conceptClusterKey": "H15-M1-08-SEQUENCE_TERM",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "수열 $\\{a_n\\}$의 첫째항부터 제$n$항까지의 합을 $S_n$이라 하자. $S_n = 2n^2 + 3n - 2$일 때, 다음을 각각 구하시오. [총 5점]\n(1) 일반항 $a_n$을 구하시오. [3점]\n(2) $a_1 + a_4 + a_6$의 값을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $a_1 = 3$, $a_n = 4n + 1$ ($n \\ge 2$); (2) $45$",
    "solution": "(1) $a_1 = S_1 = 2(1)^2 + 3(1) - 2 = 3$이다.\n$n \\ge 2$일 때 $a_n = S_n - S_{n-1} = (2n^2 + 3n - 2) - \\{2(n-1)^2 + 3(n-1) - 2\\} = 4n + 1$이다.\n$n = 1$일 때 $4(1) + 1 = 5 \\neq a_1$이므로 $a_1 = 3$, $a_n = 4n + 1$ ($n \\ge 2$)이다.\n(2) $a_4 = 4(4) + 1 = 17$, $a_6 = 4(6) + 1 = 25$이므로 $a_1 + a_4 + a_6 = 3 + 17 + 25 = 45$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$S_n$과 일반항 $a_n$의 관계 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a_1=S_1$과 $n\\ge 2$에서의 $a_n=S_n-S_{n-1}$을 구분해 서술한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$n=1$일 때와 $n\\ge 2$일 때를 분리하여 $a_1 + a_4 + a_6 = 45$를 구하는 단계",
    "level": "중하",
    "primaryMethod": "상수항이 $0$이 아닌 $S_n$에서 $a_1 = 3$과 $a_n = 4n + 1$ ($n \\ge 2$)을 구분한다.",
    "decisiveStep": "$n=1$일 때와 $n\\ge 2$일 때를 분리하여 $a_1 + a_4 + a_6 = 45$를 구하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "수열의 합과 일반항",
      "l4": "제2항부터 등차수열"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열의합"
      ],
      "goal": [
        "일반항",
        "합"
      ],
      "method": [
        "수열의합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 28,
    "sourceQid": "28",
    "sourceQuestionNo": 28,
    "displayNo": 28,
    "sourceOrdinal": 28,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "서술형",
      "삼각함수"
    ],
    "content": "그림과 같이 중심이 $\\mathrm{O}$인 원 위에 삼각형 $\\mathrm{ABC}$의 세 꼭짓점이 놓여 있고, 점 $\\mathrm{O}$와 변 $\\mathrm{AB}$ 사이의 거리와 점 $\\mathrm{O}$와 변 $\\mathrm{AC}$ 사이의 거리의 비는 $2 : 1$이다. $\\overline{\\mathrm{AB}} = 12$, $\\sin C = \\dfrac{3}{5}$일 때, 다음을 각각 구하시오. (단, 점 $\\mathrm{O}$는 삼각형 $\\mathrm{ABC}$의 내부에 존재한다.) [총 5점]\n(1) 삼각형 $\\mathrm{ABC}$의 외접원의 반지름의 길이 $R$을 구하시오. [2점]\n(2) $\\sin B$의 값을 구하시오. [3점]\n<svg viewBox=\"0 0 230 200\" width=\"210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"display:block;margin:10px auto;background:#fff;\"><circle cx=\"115\" cy=\"100\" r=\"74\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><polygon points=\"105,27 48,132 178,138\" fill=\"rgba(59,130,246,0.05)\" stroke=\"#1e293b\" stroke-width=\"1.6\"/><circle cx=\"115\" cy=\"100\" r=\"2.5\" fill=\"#1e293b\"/><line x1=\"115\" y1=\"100\" x2=\"76\" y2=\"80\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><line x1=\"115\" y1=\"100\" x2=\"142\" y2=\"82\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><text x=\"102\" y=\"20\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"35\" y=\"142\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"183\" y=\"146\" font-size=\"12\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"113\" y=\"114\" font-size=\"11\" font-family=\"serif\" font-style=\"italic\">O</text></svg>",
    "choices": [],
    "answer": "(1) $R = 10$; (2) $\\sin B = \\dfrac{\\sqrt{21}}{5}$",
    "solution": "(1) 사인법칙에 의해 $2R = \\dfrac{\\overline{\\mathrm{AB}}}{\\sin C} = \\dfrac{12}{\\frac{3}{5}} = 20$이므로 $R = 10$이다.\n(2) 점 $\\mathrm{O}$에서 변 $\\mathrm{AB}$에 내린 수선의 발을 $\\mathrm{M}$이라 하면 $\\overline{\\mathrm{AM}} = 6$이므로\n$\\overline{\\mathrm{OM}} = \\sqrt{R^2 - \\overline{\\mathrm{AM}}^2} = \\sqrt{10^2 - 6^2} = 8$이다.\n거리 비가 $2 : 1$이므로 점 $\\mathrm{O}$와 변 $\\mathrm{AC}$ 사이의 거리는 $4$이다.\n따라서 $\\overline{\\mathrm{AC}} = 2\\sqrt{10^2 - 4^2} = 2\\sqrt{84} = 4\\sqrt{21}$이므로\n$$\\sin B = \\dfrac{\\overline{\\mathrm{AC}}}{2R} = \\dfrac{4\\sqrt{21}}{20} = \\dfrac{\\sqrt{21}}{5}$$",
    "questionPlan": {
      "capability": "svg-inline-v1",
      "status": "ATTACHED",
      "reason": "외접원 중심 O가 삼각형 ABC 내부에 있고 두 현까지의 거리가 표시된 도형을 제시한다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "사인법칙으로 $R=10$을 구한 뒤 현의 수직이등분선 성질로 $\\overline{\\mathrm{AC}}$를 구한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\overline{\\mathrm{OM}}=8$에서 변 $\\mathrm{AC}$까지의 거리 $4$를 구해 $\\sin B$를 계산하는 단계",
    "level": "중",
    "primaryMethod": "사인법칙으로 $R=10$을 구하고 중심에서 두 현까지의 거리 비 $2:1$로 $\\overline{\\mathrm{AC}}$를 구한다.",
    "decisiveStep": "$\\overline{\\mathrm{OM}}=8$에서 변 $\\mathrm{AC}$까지의 거리 $4$를 구해 $\\sin B$를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 활용",
      "l3": "사인법칙",
      "l4": "외접원과 현의 길이"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "원",
        "삼각형"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "사인법칙"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 29,
    "sourceQid": "29",
    "sourceQuestionNo": 29,
    "displayNo": 29,
    "sourceOrdinal": 29,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-10",
    "subUnitKey": "H15-M1-10-SEQUENCE_SUM",
    "conceptClusterKey": "H15-M1-10-SEQUENCE_SUM",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "이차방정식 $x^2 - 12x + 35 = 0$의 두 근을 $m, n$이라 할 때, $\\displaystyle\\sum_{k=1}^{n}\\left\\{\\sum_{i=1}^{m} (k + i)\\right\\}$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$245$",
    "solution": "$x^2 - 12x + 35 = (x - 5)(x - 7) = 0$의 두 근은 $5, 7$이다.\n이중 시그마를 계산하면 ($m, n$의 순서에 무관하게 같은 값이 나온다)\n$$\\sum_{k=1}^{7} \\left\\{\\sum_{i=1}^{5} (k + i)\\right\\} = \\sum_{k=1}^{7} (5k + 15) = 5 \\cdot \\dfrac{7 \\cdot 8}{2} + 15 \\cdot 7 = 140 + 105 = 245$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 두 근과 이중 시그마 결합 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 근 $5, 7$을 구한 뒤 안쪽 시그마부터 차례로 계산한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sum_{i=1}^5 (k+i) = 5k + 15$로 정리해 바깥쪽 시그마를 계산하는 단계",
    "level": "중하",
    "primaryMethod": "이차방정식을 풀어 $m, n$을 구하고 이중 시그마를 안쪽부터 전개한다.",
    "decisiveStep": "$\\sum_{i=1}^5 (k+i) = 5k + 15$로 정리해 바깥쪽 시그마를 계산하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수열의 합",
      "l3": "여러 가지 수열의 합",
      "l4": "이중 시그마"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "방정식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "시그마",
        "거듭제곱합"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 30,
    "sourceQid": "30",
    "sourceQuestionNo": 30,
    "displayNo": 30,
    "sourceOrdinal": 30,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-11",
    "subUnitKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "conceptClusterKey": "H15-M1-11-MATHEMATICAL_INDUCTION",
    "category": "수열",
    "tags": [
      "서술형",
      "수열"
    ],
    "content": "모든 자연수 $n$에 대하여 등식\n$$(1 \\cdot 2) + (2 \\cdot 5) + (3 \\cdot 8) + \\cdots + n(3n - 1) = n^2(n + 1)$$\n이 성립함을 수학적 귀납법을 이용하여 증명하시오. [5점]",
    "choices": [],
    "answer": "수학적 귀납법으로 성립함",
    "solution": "(i) $n = 1$일 때, (좌변) $= 1 \\cdot 2 = 2$, (우변) $= 1^2(1 + 1) = 2$이므로 등식이 성립한다.\n(ii) $n = k$ ($k \\ge 1$)일 때 등식이 성립한다고 가정하면\n$$1 \\cdot 2 + 2 \\cdot 5 + \\cdots + k(3k - 1) = k^2(k + 1)$$\n$n = k + 1$일 때, 양변에 $(k + 1)(3k + 2)$를 더하면\n$\\text{(좌변)} = k^2(k + 1) + (k + 1)(3k + 2) = (k + 1)(k^2 + 3k + 2) = (k + 1)(k + 1)(k + 2) = (k + 1)^2(k + 2)$\n이므로 $n = k + 1$일 때도 등식이 성립한다.\n따라서 (i), (ii)에 의하여 모든 자연수 $n$에 대하여 주어진 등식이 성립한다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "등식의 수학적 귀납법 증명 서술형 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$n=1$ 성립 확인 후 $n=k$ 가정에 $(k+1)(3k+2)$를 더해 인수분해한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k^2(k+1) + (k+1)(3k+2) = (k+1)^2(k+2)$로 정리하는 단계",
    "level": "중",
    "primaryMethod": "귀납적 가정에서 $(k+1)$을 공통인수로 묶어 $(k+1)^2(k+2)$로 인수분해한다.",
    "decisiveStep": "$k^2(k+1) + (k+1)(3k+2) = (k+1)^2(k+2)$로 정리하는 단계",
    "rpm": {
      "majorUnit": "수열",
      "midUnit": "수학적 귀납법",
      "l3": "수학적 귀납법",
      "l4": "등식의 증명"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json 기반 변형 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "수열"
      ],
      "goal": [
        "성질"
      ],
      "method": [
        "수학적귀납법"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  }
];
