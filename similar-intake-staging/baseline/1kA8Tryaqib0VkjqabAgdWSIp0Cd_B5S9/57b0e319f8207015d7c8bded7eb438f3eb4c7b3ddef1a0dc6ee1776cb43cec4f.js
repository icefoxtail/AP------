/* 24_강남여고_1학기_중간_고2_수학I_유사 */
window.examTitle = "24_강남여고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "24_강남여고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "24_강남여고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/24_강남여고_1학기_중간_고2_대수.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 25,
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
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-RATIONAL_NEGATIVE_EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RATIONAL_NEGATIVE_EXPONENT"
    ],
    "content": "$27^{\\frac{2}{3}} \\times 3^{-1}$의 값은? [3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$6$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$27^{\\frac{2}{3}} = (3^3)^{\\frac{2}{3}} = 3^2 = 9$\n$3^{-1} = \\dfrac{1}{3}$\n$27^{\\frac{2}{3}} \\times 3^{-1} = 9 \\times \\dfrac{1}{3} = 3$",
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
    "difficultyReason": "밑을 3으로 바꾸어 유리수 지수와 음의 지수를 바로 계산하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "밑을 3으로 통일해 유리수 지수와 음의 지수를 계산한 뒤 곱한다.",
    "decisiveStep": "27^(2/3) = 3² = 9와 3^(-1) = 1/3을 곱하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "high2-math1-algebra.json (H2-M1-RPM-005, FAMILY_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수"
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
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG_TO_EXP_DEF",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG_TO_EXP_DEF"
    ],
    "content": "$\\log_3 a = 4$일 때, 양수 $a$의 값은? [3점]",
    "choices": [
      "$27$",
      "$81$",
      "$162$",
      "$243$",
      "$729$"
    ],
    "answer": "②",
    "solution": "로그의 정의에 의하여 $\\log_3 a = 4$이면\n$a = 3^4 = 81$",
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
    "difficultyReason": "로그의 정의를 한 번 적용해 값을 구하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 정의 log_3 a = 4 ⇔ a = 3⁴을 이용해 양수 a를 구한다.",
    "decisiveStep": "log_3 a = 4를 a = 3⁴으로 변환하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json (H2-M1-RPM-007): RPM_ONLY (현재 ACTIVE에 안전한 대응 machine key 미확정)"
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
      "condition": [
        "부호"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-RADIAN_DEGREE_CONVERSION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN_DEGREE_CONVERSION"
    ],
    "content": "다음 중 옳지 않은 것은? [3점]",
    "choices": [
      "$60^\\circ = \\dfrac{\\pi}{3}$",
      "$\\dfrac{3}{4}\\pi = 135^\\circ$",
      "$\\dfrac{5}{9}\\pi = 100^\\circ$",
      "$-150^\\circ = -\\dfrac{5}{6}\\pi$",
      "$\\dfrac{7}{6}\\pi = 240^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\pi\\text{ 라디안} = 180^\\circ$이므로\n① $60^\\circ = 60^\\circ \\times \\dfrac{\\pi}{180^\\circ} = \\dfrac{\\pi}{3}$ (참)\n② $\\dfrac{3}{4}\\pi = \\dfrac{3}{4} \\times 180^\\circ = 135^\\circ$ (참)\n③ $\\dfrac{5}{9}\\pi = \\dfrac{5}{9} \\times 180^\\circ = 100^\\circ$ (참)\n④ $-150^\\circ = -150^\\circ \\times \\dfrac{\\pi}{180^\\circ} = -\\dfrac{5}{6}\\pi$ (참)\n⑤ $\\dfrac{7}{6}\\pi = \\dfrac{7}{6} \\times 180^\\circ = 210^\\circ \\neq 240^\\circ$ (거짓)\n따라서 옳지 않은 것은 ⑤이다.",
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
    "difficultyReason": "호도법과 육십분법의 변환 공식으로 거짓인 등식을 고르는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "π=180° 관계를 다섯 보기에 각각 적용해 7π/6=210°≠240°임을 판별한다.",
    "decisiveStep": "7π/6 = 210°를 계산해 240°와 다름을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "high2-math1-algebra.json (H2-M1-RPM-030, DIRECT_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "호도법",
        "육십분법"
      ],
      "goal": [
        "판정"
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
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-SECTOR_ARC_TO_AREA",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR_ARC_TO_AREA"
    ],
    "content": "중심각의 크기가 $\\dfrac{\\pi}{4}$이고 호의 길이가 $2\\pi$인 부채꼴의 넓이는? [3.5점]",
    "choices": [
      "$8\\pi$",
      "$10\\pi$",
      "$12\\pi$",
      "$14\\pi$",
      "$16\\pi$"
    ],
    "answer": "①",
    "solution": "부채꼴의 반지름의 길이를 $r$라 하면 호의 길이 $l = r\\theta$이므로\n$r \\cdot \\dfrac{\\pi}{4} = 2\\pi \\implies r = 8$\n따라서 부채꼴의 넓이 $S$는\n$S = \\dfrac{1}{2}rl = \\dfrac{1}{2} \\times 8 \\times 2\\pi = 8\\pi$",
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
    "difficultyReason": "호의 길이 공식과 넓이 공식을 순서대로 적용하는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "호의 길이 l=rθ로 반지름 r=8을 먼저 구한 뒤 넓이 (1/2)rl을 계산한다.",
    "decisiveStep": "r·(π/4)=2π에서 r=8을 구해 넓이 공식에 대입하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "high2-math1-algebra.json (H2-M1-RPM-030, DIRECT_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "중심각",
        "호"
      ],
      "goal": [
        "넓이"
      ],
      "method": [
        "부채꼴"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXP_EQUATION_SAME_BASE",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP_EQUATION_SAME_BASE"
    ],
    "content": "방정식 $9^x = \\left(\\dfrac{1}{3}\\right)^{x - 12}$을 만족시키는 실수 $x$의 값은? [3.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "양변의 밑을 $3$으로 통일하면\n$3^{2x} = 3^{-(x - 12)} = 3^{12 - x}$\n지수가 같아야 하므로\n$2x = 12 - x$\n$3x = 12 \\implies x = 4$",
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
    "difficultyReason": "밑을 3으로 통일해 바로 푸는 기본 지수방정식 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "양변의 밑을 3으로 통일해 지수끼리 비교하는 일차방정식 2x=12-x를 푼다.",
    "decisiveStep": "(1/3)^(x-12) = 3^(12-x)로 변환해 지수를 같다고 놓는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "밑 통일"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json (H2-M1-RPM-015): RPM_ONLY (현재 ACTIVE에 안전한 대응 machine key 미확정)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수방정식"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG_EQUATION_LINEAR",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG_EQUATION_LINEAR"
    ],
    "content": "방정식 $\\log_3(2x - 1) = 2$를 만족시키는 실수 $x$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "진수 조건에 의하여 $2x - 1 > 0$, 즉 $x > \\dfrac{1}{2}$\n로그의 정의에 의하여\n$2x - 1 = 3^2 = 9$\n$2x = 10 \\implies x = 5$ (진수 조건 만족)",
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
    "difficultyReason": "일차식 진수를 갖는 기본 로그방정식을 푸는 1단계 문항이다.",
    "level": "하",
    "primaryMethod": "로그의 정의로 2x-1=3²을 세워 일차방정식을 푼 뒤 진수 조건을 확인한다.",
    "decisiveStep": "2x-1 = 3² = 9로 변환해 x=5를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
      "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER",
      "why": "high2-math1-algebra.json (H2-M1-RPM-023, DIRECT_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그방정식"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "로그"
      ],
      "condition": [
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
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT_LAW_NEGATIVE_BASE_FALLACY",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXPONENT_LAW_NEGATIVE_BASE_FALLACY"
    ],
    "content": "다음 계산 과정에서 처음으로 등호가 성립하지 않는 곳은? [3.5점]\n$$243 = 3^5 \\underset{\\text{①}}{=} \\{(-3)^2\\}^{\\frac{5}{2}} \\underset{\\text{②}}{=} (-3)^5 \\underset{\\text{③}}{=} (-1)^5 \\cdot 3^5 \\underset{\\text{④}}{=} -3^5 \\underset{\\text{⑤}}{=} -243$$",
    "choices": [
      "①",
      "②",
      "③",
      "④",
      "⑤"
    ],
    "answer": "②",
    "solution": "① $3^5 = 9^{\\frac{5}{2}} = \\{(-3)^2\\}^{\\frac{5}{2}}$은 성립한다.\n② 지수가 유리수 $\\dfrac{5}{2}$일 때 지수법칙 $(a^m)^n = a^{mn}$은 밑 $a > 0$일 때만 성립하므로 밑이 $-3 < 0$인 $\\{(-3)^2\\}^{\\frac{5}{2}} = (-3)^{2 \\cdot \\frac{5}{2}} = (-3)^5$은 성립하지 않는다.\n따라서 처음으로 등호가 성립하지 않는 곳은 ②이다.",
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
    "difficultyReason": "유리수 지수법칙의 밑 양수 조건 위반 오류를 계산 과정에서 짚어내는 문항이다.",
    "level": "중",
    "primaryMethod": "유리수 지수에서 지수법칙 (a^m)^n=a^(mn)이 밑 a>0일 때만 성립함을 적용해 오류 단계를 찾는다.",
    "decisiveStep": "음수 밑 -3에 유리수 지수 법칙을 적용한 ② 단계가 오류임을 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
      "why": "high2-math1-algebra.json (H2-M1-RPM-005, FAMILY_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수",
        "거듭제곱"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": [
        "유리수",
        "부호"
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
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIG_ANGLE_REDUCTION_SIGN",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG_ANGLE_REDUCTION_SIGN"
    ],
    "content": "$\\sin(-\\theta) = \\dfrac{\\sqrt{5}}{3}$이고 $\\tan\\theta > 0$일 때, $\\cos(\\pi + \\theta)$의 값은? [3.5점]",
    "choices": [
      "$-\\dfrac{\\sqrt{5}}{3}$",
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "$\\sin(-\\theta) = -\\sin\\theta = \\dfrac{\\sqrt{5}}{3}$이므로 $\\sin\\theta = -\\dfrac{\\sqrt{5}}{3} < 0$\n$\\tan\\theta > 0$이고 $\\sin\\theta < 0$이므로 $\\theta$는 제$3$사분면의 각이고 $\\cos\\theta < 0$이다.\n$\\cos^2\\theta = 1 - \\sin^2\\theta = 1 - \\dfrac{5}{9} = \\dfrac{4}{9}$\n$\\cos\\theta < 0$이므로 $\\cos\\theta = -\\dfrac{2}{3}$\n따라서 $\\cos(\\pi + \\theta) = -\\cos\\theta = \\dfrac{2}{3}$이다.",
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
    "difficultyReason": "각 변환 공식과 사분면 부호 판별을 함께 적용하는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "음각 공식으로 sin θ=-√5/3을 구하고 사분면 부호로 cos θ=-2/3을 구한 뒤 cos(π+θ)=-cos θ를 계산한다.",
    "decisiveStep": "sin θ<0, tan θ>0에서 제3사분면(cos θ<0)을 확정하고 cos(π+θ)=-cos θ를 적용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "high2-math1-algebra.json (H2-M1-RPM-032, DIRECT_ACTIVE) 기준 매핑 확정"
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
        "삼각함수의상호관계"
      ],
      "condition": [
        "부호"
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
    "score": 3.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-04-EXP_LOG_ASYMPTOTE_INTERSECTION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-EXP_LOG_ASYMPTOTE_INTERSECTION"
    ],
    "content": "곡선 $y = 3^{x - 2} + a$의 점근선과 곡선 $y = \\log_2(3x - b)$의 점근선의 교점의 좌표가 $(4, 5)$일 때, 두 상수 $a, b$에 대하여 $a + b$의 값은? [3.5점]",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "①",
    "solution": "곡선 $y = 3^{x - 2} + a$의 점근선은 $y = a$이고, 곡선 $y = \\log_2(3x - b)$의 점근선은 $3x - b = 0$, 즉 $x = \\dfrac{b}{3}$이다.\n두 점근선의 교점의 좌표가 $\\left(\\dfrac{b}{3}, a\\right) = (4, 5)$이므로\n$\\dfrac{b}{3} = 4 \\implies b = 12$, $a = 5$\n따라서 $a + b = 5 + 12 = 17$이다.",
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
    "difficultyReason": "지수함수의 수평 점근선과 로그함수의 수직 점근선을 구해 교점 좌표를 맞추는 문항이다.",
    "level": "중",
    "primaryMethod": "지수함수의 수평 점근선 y=a와 로그함수의 수직 점근선 x=b/3의 교점을 (4,5)와 비교해 a, b를 구한다.",
    "decisiveStep": "로그함수의 점근선 3x-b=0으로부터 x=b/3=4를 세우는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "high2-math1-algebra.json (H2-M1-RPM-022): DIRECT_BINDING_GAP (PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 부재)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "점근선"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "대입"
      ],
      "condition": []
    },
    "hold": "BINDING_GAP"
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
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-06-TRIG_INEQUALITY_REDUCTION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIG_INEQUALITY_REDUCTION"
    ],
    "content": "$0 \\le x < 2\\pi$에서 부등식\n$$\\sin x + \\cos\\left(\\dfrac{\\pi}{2} - x\\right) < \\sqrt{3}$$\n의 해가 $0 \\le x < a$, $b < x < 2\\pi$일 때, $a + b$의 값은? [4점]",
    "choices": [
      "$\\dfrac{\\pi}{2}$",
      "$\\dfrac{2\\pi}{3}$",
      "$\\pi$",
      "$\\dfrac{4\\pi}{3}$",
      "$\\dfrac{3\\pi}{2}$"
    ],
    "answer": "③",
    "solution": "$\\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x$이므로 주어진 부등식은\n$2\\sin x < \\sqrt{3} \\implies \\sin x < \\dfrac{\\sqrt{3}}{2}$\n$0 \\le x < 2\\pi$에서 $\\sin x = \\dfrac{\\sqrt{3}}{2}$인 $x$는 $\\dfrac{\\pi}{3}, \\dfrac{2\\pi}{3}$이므로\n$\\sin x < \\dfrac{\\sqrt{3}}{2}$의 해는 $0 \\le x < \\dfrac{\\pi}{3}$ 또는 $\\dfrac{2\\pi}{3} < x < 2\\pi$\n따라서 $a = \\dfrac{\\pi}{3}$, $b = \\dfrac{2\\pi}{3}$이므로 $a + b = \\dfrac{\\pi}{3} + \\dfrac{2\\pi}{3} = \\pi$이다.",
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
    "difficultyReason": "각 변환 공식과 기본 삼각부등식을 결합해 해 구간의 끝점을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "cos(π/2-x)=sin x로 부등식을 sin x < √3/2로 정리한 뒤 [0, 2π)에서 해의 경계 a, b를 구한다.",
    "decisiveStep": "각 변환 후 2sin x < √3의 해 구간 경계 π/3, 2π/3을 찾는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json (H2-M1-RPM-036): RPM_ONLY (현재 ACTIVE에 안전한 대응 machine key 미확정)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각부등식"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각부등식"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG_ANGLE_REDUCTION_SIMPLIFY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG_ANGLE_REDUCTION_SIMPLIFY"
    ],
    "content": "$$\\dfrac{\\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right)\\tan^2(\\pi - \\theta)}{\\cos\\left(\\dfrac{3}{2}\\pi - \\theta\\right)} + \\dfrac{\\sin^3\\left(\\dfrac{3}{2}\\pi + \\theta\\right)}{\\cos(2\\pi - \\theta)\\cos^2\\theta} - \\dfrac{\\cos\\left(\\dfrac{5}{2}\\pi + \\theta\\right)}{\\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right)}$$\n의 값은? [4점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "④",
    "solution": "각 변환 공식을 적용하면\n- $\\sin\\left(\\dfrac{\\pi}{2} + \\theta\\right) = \\cos\\theta$, $\\tan(\\pi - \\theta) = -\\tan\\theta$, $\\cos\\left(\\dfrac{3}{2}\\pi - \\theta\\right) = -\\sin\\theta$\n  첫째 항: $\\dfrac{\\cos\\theta \\cdot (-\\tan\\theta)^2}{-\\sin\\theta} = \\dfrac{\\cos\\theta \\cdot \\frac{\\sin^2\\theta}{\\cos^2\\theta}}{-\\sin\\theta} = -\\dfrac{\\sin\\theta}{\\cos\\theta} = -\\tan\\theta$\n- $\\sin\\left(\\dfrac{3}{2}\\pi + \\theta\\right) = -\\cos\\theta$, $\\cos(2\\pi - \\theta) = \\cos\\theta$\n  둘째 항: $\\dfrac{(-\\cos\\theta)^3}{\\cos\\theta \\cdot \\cos^2\\theta} = \\dfrac{-\\cos^3\\theta}{\\cos^3\\theta} = -1$\n- $\\cos\\left(\\dfrac{5}{2}\\pi + \\theta\\right) = \\cos\\left(\\dfrac{\\pi}{2} + \\theta\\right) = -\\sin\\theta$\n  셋째 항: $-\\dfrac{-\\sin\\theta}{\\cos\\theta} = \\tan\\theta$\n따라서 전체 식의 값은 $(-\\tan\\theta) + (-1) + \\tan\\theta = -1$이다.",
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
    "difficultyReason": "여러 사분면의 각 변환 공식을 한 번에 정확히 적용해 식을 간단히 하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "세 분수식의 각을 π/2±θ, π±θ, 3π/2±θ, 2π-θ 공식으로 변환한 뒤 tan θ 항을 소거한다.",
    "decisiveStep": "첫째 항 -tan θ와 셋째 항 +tan θ가 소거되고 둘째 항이 -1로 정리되는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json (H2-M1-RPM-033): RPM_ONLY (현재 ACTIVE에 안전한 대응 machine key 미확정)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "유리식"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "삼각함수의상호관계"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-NTH_ROOT_INTEGER_CONDITION",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH_ROOT_INTEGER_CONDITION"
    ],
    "content": "$-27^5$의 $n$제곱근 중에서 정수인 것이 존재하도록 하는 $2$ 이상의 모든 자연수 $n$의 값의 합은? [4점]",
    "choices": [
      "$23$",
      "$20$",
      "$18$",
      "$15$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$-27^5 = -(3^3)^5 = -3^{15}$이다.\n$-3^{15}$의 $n$제곱근 중 실수가 존재하고 그 값이 정수가 되려면\n1) 음수의 짝수 제곱근은 실수가 아니므로 $n$은 홀수여야 한다.\n2) 이때 유일한 실수인 $n$제곱근은 $-3^{\\frac{15}{n}}$이고, 이 값이 정수가 되려면 $\\dfrac{15}{n}$이 자연수여야 하므로 $n$은 $15$의 약수여야 한다.\n$2$ 이상의 홀수인 $15$의 약수는 $n = 3, 5, 15$이다.\n따라서 모든 $n$의 값의 합은 $3 + 5 + 15 = 23$이다.",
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
    "difficultyReason": "음수의 n제곱근이 실수가 될 홀수 조건과 지수의 약수 조건을 함께 챙기는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "-27⁵=-3¹⁵에서 음수의 실수 n제곱근 존재 조건(n 홀수)과 정수 조건(n|15)을 결합해 n을 구한다.",
    "decisiveStep": "음수 -3¹⁵의 제곱근이므로 n이 홀수여야 함과 15의 약수 조건을 함께 적용하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
      "templateKey": "TPL_ROOT_INTEGER_EXPONENT_CASE_COUNT",
      "why": "high2-math1-algebra.json (H2-M1-RPM-002, DIRECT_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "정수",
        "자연수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "거듭제곱근",
        "약수"
      ],
      "condition": [
        "정수",
        "자연수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-NTH_ROOT_COUNT_TRIG_SIGN",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH_ROOT_COUNT_TRIG_SIGN"
    ],
    "content": "실수 $x$와 $2$ 이상의 자연수 $n$에 대하여 $x$의 $n$제곱근 중에서 실수인 것의 개수를 $f_n(x)$라 할 때,\n$$f_3\\left(\\cos\\dfrac{2\\pi}{3}\\right) + f_4\\left(\\sin\\dfrac{7\\pi}{6}\\right) + f_5\\left(\\tan\\dfrac{3\\pi}{4}\\right) + f_6\\left(\\cos\\dfrac{\\pi}{6}\\right)$$\n의 값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$2$"
    ],
    "answer": "②",
    "solution": "각 삼각함수의 값의 부호를 구하면\n- $\\cos\\dfrac{2\\pi}{3} = -\\dfrac{1}{2} < 0$, $n = 3$ (홀수) $\\implies f_3\\left(-\\dfrac{1}{2}\\right) = 1$\n- $\\sin\\dfrac{7\\pi}{6} = -\\dfrac{1}{2} < 0$, $n = 4$ (짝수) $\\implies f_4\\left(-\\dfrac{1}{2}\\right) = 0$\n- $\\tan\\dfrac{3\\pi}{4} = -1 < 0$, $n = 5$ (홀수) $\\implies f_5(-1) = 1$\n- $\\cos\\dfrac{\\pi}{6} = \\dfrac{\\sqrt{3}}{2} > 0$, $n = 6$ (짝수) $\\implies f_6\\left(\\dfrac{\\sqrt{3}}{2}\\right) = 2$\n따라서 구하는 값은 $1 + 0 + 1 + 2 = 4$이다.",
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
    "difficultyReason": "삼각함수 특수각 값의 부호 판별과 실수인 n제곱근 개수 규칙을 결합한 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "네 삼각함수 값의 부호와 지수 n의 홀짝성을 각각 판별해 실수인 n제곱근의 개수를 합산한다.",
    "decisiveStep": "짝수 제곱근에서 음수인 sin(7π/6)은 0개, 양수인 cos(π/6)은 2개로 판별하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json (H2-M1-RPM-001): RPM_ONLY (현재 ACTIVE에 안전한 대응 machine key 미확정)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "삼각함수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "거듭제곱근",
        "삼각비"
      ],
      "condition": [
        "실수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIG_QUADRATIC_VIETA",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-TRIG_QUADRATIC_VIETA"
    ],
    "content": "$x$에 대한 이차방정식 $x^2 - 4x + 5a\\sin\\theta = 0$의 두 근이 $\\cos\\theta, \\tan\\theta$일 때, $\\dfrac{1 + \\sin\\theta - \\sin^2\\theta}{a\\cos\\theta}$의 값은? (단, $0 < \\theta < \\dfrac{\\pi}{2}$) [4점]",
    "choices": [
      "$12$",
      "$14$",
      "$16$",
      "$18$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "이차방정식의 근과 계수의 관계에 의하여\n$\\cos\\theta + \\tan\\theta = 4$, $\\cos\\theta\\tan\\theta = 5a\\sin\\theta$\n$\\cos\\theta\\tan\\theta = \\cos\\theta \\cdot \\dfrac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta$이고 $0 < \\theta < \\dfrac{\\pi}{2}$에서 $\\sin\\theta > 0$이므로\n$\\sin\\theta = 5a\\sin\\theta \\implies a = \\dfrac{1}{5}$\n한편 $1 - \\sin^2\\theta = \\cos^2\\theta$이므로 구하는 식은\n$\\dfrac{1 + \\sin\\theta - \\sin^2\\theta}{a\\cos\\theta} = \\dfrac{\\cos^2\\theta + \\sin\\theta}{\\frac{1}{5}\\cos\\theta} = 5\\left(\\cos\\theta + \\dfrac{\\sin\\theta}{\\cos\\theta}\\right) = 5(\\cos\\theta + \\tan\\theta)$\n$= 5 \\times 4 = 20$",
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
    "difficultyReason": "이차방정식의 근과 계수의 관계와 삼각함수 항등식 변형을 결합한 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "근과 계수의 관계로 cos θ·tan θ=sin θ=5a sin θ에서 a=1/5을 구한 뒤 1-sin²θ=cos²θ로 식을 정리한다.",
    "decisiveStep": "1+sin θ-sin²θ를 cos²θ+sin θ로 바꾸어 cos θ로 약분해 5(cos θ+tan θ)를 만드는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_IDENTITY_ROOT_FEASIBILITY",
      "why": "high2-math1-algebra.json (H2-M1-RPM-034, FAMILY_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "이차방정식",
        "삼각함수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "근과계수의관계",
        "삼각함수의상호관계"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-06-TRIG_INEQUALITY_WORD_PROBLEM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-06-TRIG_INEQUALITY_WORD_PROBLEM"
    ],
    "content": "조류 발전은 빠른 유속을 이용하여 전기를 생산하는 방식으로 어느 조류 발전기는 유속이 $3\\sqrt{3}\\text{ m/s}$ 이상일 때 발전이 가능하다고 한다. 이 조류 발전기가 설치된 어느 지역에서 시각이 $x$시일 때 유속을 $f(x)\\text{ m/s}$라고 하면\n$$f(x) = 6\\sin\\dfrac{\\pi}{12}x \\quad (0 \\le x \\le 12)$$\n라고 한다. $0$시부터 $12$시까지 조류 발전이 가능한 시간은 몇 시간 동안인가? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "조류 발전이 가능하려면 $f(x) \\ge 3\\sqrt{3}$이어야 하므로\n$6\\sin\\dfrac{\\pi}{12}x \\ge 3\\sqrt{3} \\implies \\sin\\dfrac{\\pi}{12}x \\ge \\dfrac{\\sqrt{3}}{2}$\n$0 \\le x \\le 12$에서 $0 \\le \\dfrac{\\pi}{12}x \\le \\pi$이므로\n$\\dfrac{\\pi}{3} \\le \\dfrac{\\pi}{12}x \\le \\dfrac{2\\pi}{3}$\n$4 \\le x \\le 8$\n따라서 발전이 가능한 시간은 $8 - 4 = 4$시간 동안이다.",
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
    "difficultyReason": "실생활 주기 함수 모델에서 삼각부등식을 풀어 구간 길이를 구하는 표준 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "삼각부등식 6sin(πx/12) ≥ 3√3을 구간 [0, 12]에서 풀어 가능한 시간의 길이를 구한다.",
    "decisiveStep": "sin(πx/12) ≥ √3/2로부터 4 ≤ x ≤ 8을 구해 차 4시간을 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json (H2-M1-RPM-036): RPM_ONLY (현재 ACTIVE에 안전한 대응 machine key 미확정)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "삼각부등식"
      ],
      "goal": [
        "길이"
      ],
      "method": [
        "삼각부등식"
      ],
      "condition": [
        "범위"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-04-LOG_ABS_INEQUALITY_QUADRATIC_LINEAR",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG_ABS_INEQUALITY_QUADRATIC_LINEAR"
    ],
    "content": "이차함수 $f(x) = \\dfrac{x^2}{9} - 4$와 일차함수 $g(x) = \\dfrac{2}{3}x + 2$에 대하여 부등식\n$$\\log_{\\frac{1}{3}} |f(x)| > \\log_{\\frac{1}{3}} |g(x)|$$\n를 만족시키는 정수 $x$의 개수는? [4점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$12$"
    ],
    "answer": "④",
    "solution": "밑이 $\\dfrac{1}{3}$ ($0 < \\dfrac{1}{3} < 1$)이고 진수 조건 $|f(x)| > 0, |g(x)| > 0$을 고려하면\n$0 < |f(x)| < |g(x)|$\n$|f(x)| < |g(x)|$는 $\\{f(x) - g(x)\\}\\{f(x) + g(x)\\} < 0$과 같다.\n(1) $f(x) = g(x)$: $\\dfrac{x^2}{9} - 4 = \\dfrac{2}{3}x + 2 \\implies x^2 - 6x - 54 = 0$\n근은 $x = 3 - 3\\sqrt{7} \\approx -4.94$ ($r_2$), $x = 3 + 3\\sqrt{7} \\approx 10.94$ ($r_4$)\n(2) $f(x) = -g(x)$: $\\dfrac{x^2}{9} - 4 = -\\dfrac{2}{3}x - 2 \\implies x^2 + 6x - 18 = 0$\n근은 $x = -3 - 3\\sqrt{3} \\approx -8.20$ ($r_1$), $x = -3 + 3\\sqrt{3} \\approx 2.20$ ($r_3$)\n$r_1 < r_2 < r_3 < r_4$이고 $f - g$, $f + g$ 모두 최고차항 계수가 양수이므로 해는 $(r_1, r_2)$ 또는 $(r_3, r_4)$이다.\n- $(r_1, r_2) \\approx (-8.20, -4.94)$의 정수: $-8, -7, -6, -5$ 중 $f(-6) = 0$이므로 $-6$ 제외 $\\implies -8, -7, -5$ ($3$개)\n- $(r_3, r_4) \\approx (2.20, 10.94)$의 정수: $3, 4, 5, 6, 7, 8, 9, 10$ 중 $f(6) = 0$이므로 $6$ 제외 $\\implies 3, 4, 5, 7, 8, 9, 10$ ($7$개)\n따라서 구하는 정수 $x$의 개수는 $3 + 7 = 10$이다.",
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
    "difficultyReason": "절댓값 로그부등식을 합차 이차부등식으로 바꾸어 무리수 경계 내 정수를 세고 진수 0을 배제해야 하는 고난도 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "0<|f(x)|<|g(x)|를 (f-g)(f+g)<0으로 고쳐 네 교점을 구한 뒤 f(x)=0인 정수를 제외하고 센다.",
    "decisiveStep": "|f(x)|<|g(x)|의 해 구간에서 진수 조건 f(x)≠0인 x=±6을 제외해 10개를 세는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "high2-math1-algebra.json (H2-M1-RPM-025, DIRECT_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그부등식",
        "절댓값",
        "이차함수",
        "일차함수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "합차공식",
        "이차부등식"
      ],
      "condition": [
        "진수조건",
        "정수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXP_ABS_X_INTERCEPT_MAX",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP_ABS_X_INTERCEPT_MAX"
    ],
    "content": "함수 $f(x) = -2^{|x - a|} + a$의 그래프가 $x$축과 두 점 $A, B$에서 만나고 $\\overline{AB} = 8$이다. 함수 $f(x)$가 $x = p$에서 최댓값 $q$를 가질 때, $p + q$의 값은? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$31$",
      "$32$",
      "$33$",
      "$34$",
      "$35$"
    ],
    "answer": "①",
    "solution": "$f(x) = 0$에서 $2^{|x - a|} = a$이므로\n$|x - a| = \\log_2 a \\implies x = a \\pm \\log_2 a$\n두 교점 사이의 거리가 $\\overline{AB} = 2\\log_2 a = 8$이므로\n$\\log_2 a = 4 \\implies a = 2^4 = 16$\n한편 $|x - 16| \\ge 0$이므로 $2^{|x - 16|} \\ge 1$이고, 따라서\n$f(x) = -2^{|x - 16|} + 16 \\le -1 + 16 = 15$\n등호는 $x = 16$일 때 성립하므로 $p = 16$, $q = 15$이다.\n따라서 $p + q = 16 + 15 = 31$이다.",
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
    "difficultyReason": "절댓값 지수함수의 x=a 대칭성과 x절편 거리를 이용해 상수 a와 최댓값을 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "x절편 거리 2log_2 a=8로 a=16을 구한 뒤 x=a에서 최댓값 a-1=15를 얻는다.",
    "decisiveStep": "대칭성으로 두 x절편의 차가 2log_2 a=8임을 이용해 a=16을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_PARAMETER_MODEL",
      "why": "high2-math1-algebra.json (H2-M1-RPM-019): FAMILY_BINDING_GAP (PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 부재)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "절댓값",
        "길이"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "대칭성",
        "최댓값"
      ],
      "condition": []
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H15-M1-04-LOG_ASYMPTOTE_SLOPE_MINUS1",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-LOG_ASYMPTOTE_SLOPE_MINUS1"
    ],
    "content": "상수 $k$에 대하여 함수 $f(x) = \\log_3(x - 2) + k$의 그래프의 점근선이 함수 $g(x) = \\log_3(x + 7) + 4$의 그래프와 만나는 점을 $A$, 점 $A$를 지나고 기울기가 $-1$인 직선이 함수 $y = f(x)$의 그래프와 만나는 점을 $B$라 하자. 선분 $AB$의 길이가 $3\\sqrt{2}$일 때, $k$의 값은? [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "함수 $f(x) = \\log_3(x - 2) + k$의 점근선은 직선 $x = 2$이다.\n$x = 2$를 $g(x) = \\log_3(x + 7) + 4$에 대입하면\n$g(2) = \\log_3 9 + 4 = 2 + 4 = 6 \\implies A(2, 6)$\n점 $B$는 $y = f(x)$ 위의 점이므로 $x$좌표가 $2$보다 크고, 점 $A$를 지나며 기울기가 $-1$인 직선 위에 있으면서 $\\overline{AB} = 3\\sqrt{2}$이므로\n$B = (2 + 3, 6 - 3) = (5, 3)$\n점 $B(5, 3)$이 곡선 $y = \\log_3(x - 2) + k$ 위의 점이므로\n$3 = \\log_3(5 - 2) + k = 1 + k \\implies k = 2$",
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
    "difficultyReason": "점근선 교점, 기울기 -1 직선 위 거리, 곡선 대입을 순서대로 연결하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "f의 점근선 x=2로 점 A(2,6)을 구하고 기울기 -1 직선 위 거리 3√2로 점 B(5,3)을 구해 f(5)=3에서 k를 구한다.",
    "decisiveStep": "기울기 -1 직선에서 거리 3√2 및 x_B>2 조건으로 B(5,3)을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json (H2-M1-RPM-028, DIRECT_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "로그함수",
        "점근선",
        "직선",
        "길이"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "대입",
        "기울기"
      ],
      "condition": []
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "",
    "conceptClusterKey": "H15-M1-03-EXP_ASYMPTOTE_NO_INTERSECTION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP_ASYMPTOTE_NO_INTERSECTION"
    ],
    "content": "두 함수 $f(x) = -a^x - \\log_2 a$, $g(x) = a^x + \\log_2 a$가 다음 <조건>을 만족시킬 때, 양수 $a$의 값은? (단, $a \\neq 1$) [4.5점]\n<조건>\n(가) 두 곡선 $y = f(x)$, $y = g(x)$는 만나지 않는다.\n(나) 두 곡선 $y = f(x)$, $y = g(x)$의 두 점근선 사이의 거리는 $6$이다.",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "두 곡선 $y = f(x)$와 $y = g(x)$의 점근선은 각각 $y = -\\log_2 a$, $y = \\log_2 a$이다.\n조건 (나)에서 두 점근선 사이의 거리가 $6$이므로\n$|\\log_2 a - (-\\log_2 a)| = 2|\\log_2 a| = 6 \\implies |\\log_2 a| = 3$\n$\\log_2 a = 3$ 또는 $\\log_2 a = -3$, 즉 $a = 8$ 또는 $a = \\dfrac{1}{8}$\n한편 조건 (가)에서 방정식 $f(x) = g(x)$는\n$-a^x - \\log_2 a = a^x + \\log_2 a \\iff a^x = -\\log_2 a$\n모든 실수 $x$에 대하여 $a^x > 0$이므로 두 곡선이 만나지 않으려면 $-\\log_2 a \\le 0$, 즉 $\\log_2 a \\ge 0$이어야 한다.\n따라서 $a = 8$이다.",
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
    "difficultyReason": "점근선 거리에서 나온 두 후보 중 지수방정식의 해 비존재 조건으로 하나를 골라내야 하는 3단계 문항이다.",
    "level": "상",
    "primaryMethod": "두 점근선 거리 2|log_2 a|=6에서 후보 a=8, 1/8을 구하고 교점 부재 조건 a^x=-log_2 a 해 없음으로 a=8을 택한다.",
    "decisiveStep": "방정식 a^x = -log_2 a가 실근을 갖지 않는 조건 -log_2 a ≤ 0으로 a=8을 확정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json (H2-M1-RPM-020): DIRECT_BINDING_GAP (PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 부재)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "점근선",
        "거리"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "치역",
        "경우분류"
      ],
      "condition": [
        "부호"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG_INTERCEPT_SEQUENCE_EXTREMA",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG_INTERCEPT_SEQUENCE_EXTREMA"
    ],
    "content": "곡선 $y = \\sin 2x$가 $x$축과 만나는 점과 곡선 $y = \\sin 3x$가 $x$축과 만나는 점의 $x$좌표 중 음이 아닌 수를 작은 것부터 차례대로 나열한 것을 $x_1, x_2, x_3, \\dots$이라 하자. $x_3 \\le x \\le x_7$에서 함수 $y = \\cos \\dfrac{2}{3}x$가 $x = a$에서 최댓값을 갖고 $x = b$에서 최솟값을 가질 때, $a + b$의 값은? [4.5점]",
    "choices": [
      "$2\\pi$",
      "$\\dfrac{13}{6}\\pi$",
      "$\\dfrac{7}{3}\\pi$",
      "$\\dfrac{5}{2}\\pi$",
      "$\\dfrac{8}{3}\\pi$"
    ],
    "answer": "①",
    "solution": "$y = \\sin 2x$의 $x$절편은 $\\dfrac{k\\pi}{2}$ ($k \\ge 0$인 정수), $y = \\sin 3x$의 $x$절편은 $\\dfrac{m\\pi}{3}$ ($m \\ge 0$인 정수)이다.\n이 수들을 작은 것부터 차례로 나열하면\n$x_1 = 0, \\; x_2 = \\dfrac{\\pi}{3}, \\; x_3 = \\dfrac{\\pi}{2}, \\; x_4 = \\dfrac{2\\pi}{3}, \\; x_5 = \\pi, \\; x_6 = \\dfrac{4\\pi}{3}, \\; x_7 = \\dfrac{3\\pi}{2}, \\dots$\n따라서 구간은 $\\dfrac{\\pi}{2} \\le x \\le \\dfrac{3\\pi}{2}$이고, $\\dfrac{2}{3}x$의 범위는 $\\dfrac{\\pi}{3} \\le \\dfrac{2}{3}x \\le \\pi$이다.\n구간 $\\left[\\dfrac{\\pi}{3}, \\pi\\right]$에서 코사인함수는 감소하므로\n- $x = \\dfrac{\\pi}{2}$일 때 최댓값 $\\cos\\dfrac{\\pi}{3} = \\dfrac{1}{2}$ $\\implies a = \\dfrac{\\pi}{2}$\n- $x = \\dfrac{3\\pi}{2}$일 때 최솟값 $\\cos\\pi = -1$ $\\implies b = \\dfrac{3\\pi}{2}$\n따라서 $a + b = \\dfrac{\\pi}{2} + \\dfrac{3\\pi}{2} = 2\\pi$이다.",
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
    "difficultyReason": "두 삼각함수의 x절편 수열에서 구간을 정하고 코사인함수의 단조성으로 극값 위치를 구하는 2단계 문항이다.",
    "level": "중",
    "primaryMethod": "두 사인함수의 x절편을 크기순으로 나열해 x_3=π/2, x_7=3π/2를 찾은 뒤 y=cos(2x/3)의 최대·최소 위치를 구한다.",
    "decisiveStep": "x_3=π/2, x_7=3π/2에서 2x/3 ∈ [π/3, π]가 감소 구간임을 파악해 a, b를 정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "high2-math1-algebra.json (H2-M1-RPM-042): DIRECT_BINDING_GAP (PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 부재)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "최댓값",
        "최솟값"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "증가감소",
        "주기"
      ],
      "condition": [
        "범위"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "객관식",
    "score": 4.5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-TRIG_HORIZONTAL_ROOT_SUM_FUNCTION",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG_HORIZONTAL_ROOT_SUM_FUNCTION"
    ],
    "content": "두 양수 $a, b$에 대하여 $0 \\le x \\le 2\\pi$에서 정의된 함수 $f(x) = a\\sin 2x + b$가 있다. $-a + b \\le t \\le a + b$인 실수 $t$에 대하여 함수 $y = f(x)$의 그래프와 직선 $y = t$가 만나는 서로 다른 모든 점의 $x$좌표의 합을 $g(t)$라 하자. 함수 $g(t)$가 다음 <조건>을 만족시킬 때, $ab$의 값은? [4.5점]\n<조건>\n(가) $g(2) + g(5) = \\dfrac{13}{2}\\pi$\n(나) 함수 $g(t)$는 $t = 12$일 때 최솟값을 갖는다.",
    "choices": [
      "$20$",
      "$24$",
      "$32$",
      "$35$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$0 \\le x \\le 2\\pi$에서 $y = a\\sin 2x + b$는 주기가 $\\pi$이므로 $2$주기가 그려진다.\n$t$의 값에 따른 교점의 $x$좌표의 합 $g(t)$는 다음과 같다.\n- $t = a + b$: 교점은 $\\dfrac{\\pi}{4}, \\dfrac{5\\pi}{4}$이므로 $g(a + b) = \\dfrac{3}{2}\\pi$\n- $b < t < a + b$ 또는 $-a + b < t < b$: 교점이 $4$개이고 $x = \\pi$에 대해 대칭이거나 각 주기의 합이 $2\\pi$이므로 $g(t) = 4\\pi$\n- $t = b$: 교점은 $0, \\dfrac{\\pi}{2}, \\pi, \\dfrac{3\\pi}{2}, 2\\pi$이므로 $g(b) = 5\\pi$\n- $t = -a + b$: 교점은 $\\dfrac{3\\pi}{4}, \\dfrac{7\\pi}{4}$이므로 $g(-a + b) = \\dfrac{5}{2}\\pi$\n조건 (나)에서 $g(t)$의 최솟값은 $\\dfrac{3}{2}\\pi$이고 그때 $t = a + b$이므로 $a + b = 12$\n조건 (가)에서 $g(2) + g(5) = \\dfrac{13}{2}\\pi = \\dfrac{5}{2}\\pi + 4\\pi$이므로 $t = 2$가 최솟값 $-a + b$이고 $t = 5$는 $-a + b < 5 < b$를 만족한다.\n따라서 $-a + b = 2$, $a + b = 12$를 연립하면 $b = 7, a = 5$ (이때 $-a+b=2 < 5 < 7=b$ 성립)\n그러므로 $ab = 5 \\times 7 = 35$이다.",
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
    "difficultyReason": "수평선과의 교점 x좌표 합 함수 g(t)의 치역을 경우별로 분석해 a, b를 역산해야 하는 고난도 4단계 문항이다.",
    "level": "상",
    "primaryMethod": "y=a sin 2x+b와 y=t 교점 합의 함수 g(t)를 t 구간별로 구한 뒤 최솟값 t=12와 합 조건으로 a, b를 구한다.",
    "decisiveStep": "g(t)가 취할 수 있는 값 {3π/2, 5π/2, 4π, 5π} 중 13π/2 = 5π/2 + 4π 조합을 찾아 -a+b=2를 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 활용",
      "l4": "교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json (H2-M1-RPM-041): DIRECT_BINDING_GAP (PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 부재)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "직선",
        "합"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "대칭성",
        "경우분류"
      ],
      "condition": [
        "최솟값",
        "범위"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서술형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIG_DEF_POINT_SUM",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-TRIG_DEF_POINT_SUM"
    ],
    "content": "서술형1. 원점 $O$와 점 $P(-5, 12)$를 지나는 동경 $OP$가 나타내는 각을 $\\theta$라 할 때, $\\sin\\theta + \\cos\\theta + \\tan\\theta = -\\dfrac{q}{p}$이다. 이때 $p + q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [5점]",
    "choices": [],
    "answer": "$186$",
    "solution": "$r = \\overline{OP} = \\sqrt{(-5)^2 + 12^2} = \\sqrt{25 + 144} = 13$\n삼각함수의 정의에 의하여\n$\\sin\\theta = \\dfrac{12}{13}$, $\\cos\\theta = -\\dfrac{5}{13}$, $\\tan\\theta = -\\dfrac{12}{5}$\n$\\sin\\theta + \\cos\\theta + \\tan\\theta = \\dfrac{12}{13} - \\dfrac{5}{13} - \\dfrac{12}{5} = \\dfrac{7}{13} - \\dfrac{12}{5} = \\dfrac{35 - 156}{65} = -\\dfrac{121}{65}$\n$65$와 $121$은 서로소이므로 $p = 65$, $q = 121$이다.\n따라서 $p + q = 65 + 121 = 186$이다.",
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
    "difficultyReason": "동경 위의 점 좌표를 보고 삼각함수의 정의를 바로 적용해 덧셈하는 1단계 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "r=√((-5)²+12²)=13을 구해 삼각함수의 정의로 sin θ, cos θ, tan θ를 각각 구하여 더한다.",
    "decisiveStep": "r=13으로부터 세 삼각함수의 부호와 값을 구해 통분 합산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "high2-math1-algebra.json (H2-M1-RPM-032, DIRECT_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "좌표"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각비"
      ],
      "condition": [
        "서로소"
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
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "H15-M1-03-EXP_INEQUALITY_SYSTEM_INT_COUNT",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP_INEQUALITY_SYSTEM_INT_COUNT"
    ],
    "content": "서술형2. 두 부등식 $\\left(\\dfrac{1}{2}\\right)^{2x} > \\dfrac{1}{64}$, $27^{x^2 + 2x - 4} \\le 9^{x^2 + x}$을 모두 만족시키는 정수 $x$의 개수를 구하시오. [5점]",
    "choices": [],
    "answer": "$9$",
    "solution": "(1) $\\left(\\dfrac{1}{2}\\right)^{2x} > \\left(\\dfrac{1}{2}\\right)^6$에서 밑 $\\dfrac{1}{2} < 1$이므로\n$2x < 6 \\implies x < 3$\n(2) $27^{x^2 + 2x - 4} \\le 9^{x^2 + x}$에서 밑을 $3$으로 통일하면\n$3^{3(x^2 + 2x - 4)} \\le 3^{2(x^2 + x)}$\n밑 $3 > 1$이므로\n$3x^2 + 6x - 12 \\le 2x^2 + 2x$\n$x^2 + 4x - 12 \\le 0 \\implies (x + 6)(x - 2) \\le 0 \\implies -6 \\le x \\le 2$\n(1), (2)의 공통 범위는 $-6 \\le x \\le 2$이므로 정수 $x$는 $-6, -5, \\dots, 2$의 $9$개이다.",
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
    "difficultyReason": "밑의 크기에 따라 부등호 방향이 다른 두 지수부등식을 연립해 정수 해 개수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "두 지수부등식의 밑을 각각 1/2과 3으로 통일해 풀고 공통 범위 -6≤x≤2의 정수 개수를 센다.",
    "decisiveStep": "밑 1/2<1에서는 부등호 반전, 밑 3>1에서는 부등호 유지를 적용해 교집합을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_EXPONENTIAL_DECAY_INVERSE_BOUND",
      "why": "high2-math1-algebra.json (H2-M1-RPM-017, FAMILY_ACTIVE) 기준 매핑 확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식",
        "연립부등식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "지수법칙",
        "이차부등식",
        "교집합"
      ],
      "condition": [
        "정수"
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
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-06",
    "subUnitKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "conceptClusterKey": "H15-M1-06-COS_GRAPH_PARAMS_EVAL",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-COS_GRAPH_PARAMS_EVAL"
    ],
    "content": "서술형3. 함수 $f(x) = a\\cos b(x - \\pi) + c$ ($a > 0, b > 0$)의 최댓값이 $5$, 최솟값이 $-1$이고, 이 함수의 그래프에서 연속한 두 최솟값을 갖는 점의 $x$좌표가 각각 $0$과 $2\\pi$일 때, $f\\left(\\dfrac{4}{3}\\pi\\right)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{7}{2}$",
    "solution": "$a > 0$이고 최댓값이 $5$, 최솟값이 $-1$이므로\n$a = \\dfrac{5 - (-1)}{2} = 3$, $c = \\dfrac{5 + (-1)}{2} = 2$\n연속한 두 최솟값의 $x$좌표가 $0$과 $2\\pi$이므로 주기 $P = 2\\pi - 0 = 2\\pi$\n$b > 0$이므로 $\\dfrac{2\\pi}{b} = 2\\pi \\implies b = 1$\n따라서 $f(x) = 3\\cos(x - \\pi) + 2$이므로\n$f\\left(\\dfrac{4}{3}\\pi\\right) = 3\\cos\\left(\\dfrac{4}{3}\\pi - \\pi\\right) + 2 = 3\\cos\\dfrac{\\pi}{3} + 2 = 3 \\cdot \\dfrac{1}{2} + 2 = \\dfrac{7}{2}$",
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
    "difficultyReason": "코사인함수의 최댓값·최솟값·주기 조건으로부터 식을 완성해 함숫값을 구하는 2단계 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "최댓값·최솟값·주기로 a=3, c=2, b=1을 결정한 뒤 f(4π/3)을 계산한다.",
    "decisiveStep": "연속한 두 최솟값 사이 간격으로 주기 2π를 구해 b=1을 확정하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "high2-math1-algebra.json (H2-M1-RPM-039): DIRECT_BINDING_GAP (PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding 부재)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "최댓값",
        "최솟값"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "주기",
        "대입"
      ],
      "condition": [
        "부호"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "questionType": "서술형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOG_DEF_UNIQUE_INT_EVAL",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG_DEF_UNIQUE_INT_EVAL"
    ],
    "content": "서술형4. $\\log_{x - 1}(4 - x)$의 값이 정의되도록 하는 정수 $x$의 값을 $\\alpha$라 할 때, $\\log_2(\\alpha^3 + 9) - \\log_2 \\alpha^2$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$2$",
    "solution": "$\\log_{x - 1}(4 - x)$가 정의되려면 밑 조건과 진수 조건을 만족해야 한다.\n(1) 밑 조건: $x - 1 > 0$이고 $x - 1 \\neq 1 \\implies x > 1$, $x \\neq 2$\n(2) 진수 조건: $4 - x > 0 \\implies x < 4$\n(1), (2)를 만족하는 정수 $x$는 $\\alpha = 3$이다.\n따라서 구하는 값은\n$\\log_2(3^3 + 9) - \\log_2 3^2 = \\log_2 36 - \\log_2 9 = \\log_2 \\dfrac{36}{9} = \\log_2 4 = 2$",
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
    "difficultyReason": "로그 정의 조건으로 유일한 정수 α를 찾은 뒤 로그의 뺄셈 성질로 계산하는 2단계 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "밑 조건(x>1, x≠2)과 진수 조건(x<4)을 만족하는 유일한 정수 α=3을 구해 로그 식을 계산한다.",
    "decisiveStep": "밑 조건 x≠2를 제외해 유일한 정수 α=3을 결정하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
      "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN",
      "why": "high2-math1-algebra.json (H2-M1-RPM-008, DIRECT_ACTIVE) 기준 매핑 확정"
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
        "값"
      ],
      "method": [
        "로그",
        "대입"
      ],
      "condition": [
        "정의역",
        "정수"
      ]
    },
    "hold": ""
  }
];
