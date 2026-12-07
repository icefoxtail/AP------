window.examTitle = "23_한영고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "23_한영고_1학기_중간_고2_수학I_유사2";

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-CALC"
    ],
    "content": "$\\sqrt[3]{125} \\times \\sqrt[4]{81}$의 값은?",
    "choices": [
      "$8$",
      "$12$",
      "$15$",
      "$18$",
      "$25$"
    ],
    "answer": "③",
    "solution": "거듭제곱근의 성질에 의하여 $$\\begin{aligned} \\sqrt[3]{125} \\times \\sqrt[4]{81} &= \\left(5^3\\right)^{\\frac{1}{3}} \\times \\left(3^4\\right)^{\\frac{1}{4}} \\\\ &= 5 \\times 3 = 15 \\end{aligned}$$ 이다. 정답은 ③이다.",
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
    "difficultyReason": "자연수의 거듭제곱을 근호 밖으로 꺼내 곱하는 기초 연산 문항이다.",
    "primaryMethod": "125=5^3, 81=3^4으로 소인수분해해 세제곱근과 네제곱근을 정수로 바꾼 뒤 곱한다.",
    "decisiveStep": "5 * 3 = 15를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "거듭제곱근"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "거듭제곱근"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-001: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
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
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-BASIC"
    ],
    "content": "$\\log_a 25 = 2$, $\\log_6 b = -1$일 때, $\\frac{a}{b}$의 값은?",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "②",
    "solution": "로그의 정의에 의하여 $$\\begin{aligned} \\log_a 25 = 2 &\\implies a^2 = 25 \\implies a = 5 \\quad (a > 0, ; a \\neq 1) \\\\ \\log_6 b = -1 &\\implies b = 6^{-1} = \\frac{1}{6} \\end{aligned}$$ 이다. 따라서 $\\frac{a}{b} = \\frac{5}{\\frac{1}{6}} = 30$이다. 정답은 ②이다.",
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
    "difficultyReason": "로그의 정의를 지수로 바꾸어 두 값을 구하면 바로 답이 나오는 기초 문항이다.",
    "primaryMethod": "로그의 정의를 지수 형태로 고쳐 밑 조건 a>0으로 a=5, b=1/6을 구한 뒤 a/b를 계산한다.",
    "decisiveStep": "a = 5, b = 1/6을 구해 5 ÷ (1/6) = 30을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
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
        "식의값"
      ],
      "method": [
        "로그"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-007: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-007",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGFUNC-PROP"
    ],
    "content": "함수 $y = \\log_{\\frac{1}{5}}(x - 4) + 3$에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "정의역은 ${x \\mid x > 4}$이다.",
      "그래프의 점근선은 직선 $x = 4$이다.",
      "그래프는 $y = \\log_5 x$의 그래프를 평행이동하면 겹쳐진다.",
      "그래프는 점 $(5, 3)$을 지난다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "③",
    "solution": "함수 $y = \\log_{\\frac{1}{5}}(x - 4) + 3 = -\\log_5(x - 4) + 3$의 성질을 확인한다. ① 진수 조건 $x - 4 > 0$이므로 정의역은 ${x \\mid x > 4}$이다. (참) ② 점근선의 방정식은 $x = 4$이다. (참) ③ $y = \\log_5 x$의 그래프를 $x$축에 대하여 대칭이동한 후 평행이동해야 겹쳐지므로, 평행이동만으로는 겹쳐지지 않는다. (거짓) ④ $x = 5$일 때 $y = \\log_{\\frac{1}{5}} 1 + 3 = 3$이므로 점 $(5, 3)$을 지난다. (참) ⑤ 밑이 $\\frac{1}{5} \\in (0, 1)$이므로 $x$의 값이 증가하면 $y$의 값은 감소한다. (참) 따라서 옳지 않은 것은 ③이다.",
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
    "difficultyReason": "로그함수의 정의역·점근선·증감과 대칭이동 필요 여부를 판별하는 기초 문항이다.",
    "primaryMethod": "y = log_(1/5)(x-4)+3 = -log_5(x-4)+3으로 변형해 y=log_5 x와 대칭이동 없이 평행이동만으로 겹치지 않음을 판별한다.",
    "decisiveStep": "밑 1/5은 x축 대칭이 필요하므로 평행이동만으로 겹쳐진다는 진술이 거짓임을 가리는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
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
        "평행이동",
        "점근선",
        "증가감소"
      ],
      "condition": []
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-022)",
    "rpmPrimaryRecordId": "H2-M1-RPM-022",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION_REFLECTION",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-RADIAN-DEG"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$60^\\circ = \\frac{\\pi}{3}$",
      "$-150^\\circ = -\\frac{5}{6}\\pi$",
      "$-\\frac{3}{4}\\pi = -135^\\circ$",
      "$\\frac{7}{6}\\pi = 210^\\circ$",
      "$\\frac{8}{5}\\pi = 280^\\circ$"
    ],
    "answer": "⑤",
    "solution": "$\\pi = 180^\\circ$를 이용하여 각 선지를 확인한다. ① $60^\\circ = 60 \\times \\frac{\\pi}{180} = \\frac{\\pi}{3}$ (참) ② $-150^\\circ = -150 \\times \\frac{\\pi}{180} = -\\frac{5}{6}\\pi$ (참) ③ $-\\frac{3}{4}\\pi = -\\frac{3}{4} \\times 180^\\circ = -135^\\circ$ (참) ④ $\\frac{7}{6}\\pi = \\frac{7}{6} \\times 180^\\circ = 210^\\circ$ (참) ⑤ $\\frac{8}{5}\\pi = \\frac{8}{5} \\times 180^\\circ = 288^\\circ \\neq 280^\\circ$ (거짓) 따라서 옳지 않은 것은 ⑤이다.",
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
    "difficultyReason": "호도법과 육십분법의 기본 환산을 5개 선지에 적용해 오류를 찾는 기초 문항이다.",
    "primaryMethod": "pi 라디안 = 180도 환산식을 5개 선지에 각각 적용해 옳지 않은 등식을 찾는다.",
    "decisiveStep": "(8/5)pi = 288도임을 계산해 280도와 다름을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "각"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "호도법"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_TRIGONOMETRIC_DEFINITION",
    "templateKey": "TPL_RADIAN_DEGREE_QUADRANT_JUDGMENT",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-EXP-RATIO"
    ],
    "content": "실수 $x$에 대하여 $\\frac{a^x - a^{-x}}{a^x + a^{-x}} = \\frac{5}{7}$일 때, $a^{4x}$의 값은? (단, $a > 0$)",
    "choices": [
      "$16$",
      "$25$",
      "$36$",
      "$49$",
      "$64$"
    ],
    "answer": "③",
    "solution": "주어진 분수식의 분모와 분자에 $a^x$을 곱하면 $$\\frac{a^{2x} - 1}{a^{2x} + 1} = \\frac{5}{7}$$ 이다. 양변을 정리하면 $$7(a^{2x} - 1) = 5(a^{2x} + 1) \\implies 7a^{2x} - 7 = 5a^{2x} + 5 \\implies 2a^{2x} = 12 \\implies a^{2x} = 6$$ 이다. 따라서 $$a^{4x} = (a^{2x})^2 = 6^2 = 36$$ 이다. 정답은 ③이다.",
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
    "difficultyReason": "분자·분모에 a^x을 곱해 a^(2x)에 대한 일차방정식을 풀면 바로 답이 구해진다.",
    "primaryMethod": "분수식의 분모·분자에 a^x을 곱해 a^(2x)=6을 구하고 제곱하여 a^(4x)=36을 얻는다.",
    "decisiveStep": "2a^(2x) = 12에서 a^(2x) = 6을 구해 (a^(2x))^2 = 36을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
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
        "양수",
        "실수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-006",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-BASE-CHANGE"
    ],
    "content": "$\\log 2 = a$, $\\log 3 = b$일 때, $\\log_{18} 20$을 $a, b$에 대한 식으로 나타내면?",
    "choices": [
      "$\\frac{1 - a}{a + 2b}$",
      "$\\frac{1 + a}{2a + b}$",
      "$\\frac{2 - a}{a + 2b}$",
      "$\\frac{1 + a}{a - 2b}$",
      "$\\frac{1 + a}{a + 2b}$"
    ],
    "answer": "⑤",
    "solution": "밑의 변환 공식과 상용로그의 성질을 이용하면 $$\\begin{aligned} \\log_{18} 20 &= \\frac{\\log 20}{\\log 18} \\\\ &= \\frac{\\log(2 \\times 10)}{\\log(2 \\times 3^2)} \\\\ &= \\frac{\\log 2 + 1}{\\log 2 + 2\\log 3} \\\\ &= \\frac{1 + a}{a + 2b} \\end{aligned}$$ 이다. 정답은 ⑤이다.",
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
    "difficultyReason": "밑 변환 공식과 소인수분해를 결합해 문자로 나타내는 표준 문항이다.",
    "primaryMethod": "밑 변환 공식으로 log_18 20을 상용로그 분수로 바꾼 뒤 20=2*10, 18=2*3^2으로 분해해 a, b로 나타낸다.",
    "decisiveStep": "log 20 = 1 + log 2와 log 18 = log 2 + 2 log 3으로 분해하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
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
    "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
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
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-SPECIAL-ANGLE"
    ],
    "content": "다음 중 옳지 않은 것은?",
    "choices": [
      "$\\sin 300^\\circ = -\\frac{\\sqrt{3}}{2}$",
      "$\\cos\\left(-\\frac{\\pi}{6}\\right) = -\\frac{\\sqrt{3}}{2}$",
      "$\\tan\\frac{5}{4}\\pi = 1$",
      "$\\sin 120^\\circ = \\frac{\\sqrt{3}}{2}$",
      "$\\cos 180^\\circ = -1$"
    ],
    "answer": "②",
    "solution": "일반각과 삼각함수의 성질로 각 선지를 확인한다. ① $\\sin 300^\\circ = \\sin(360^\\circ - 60^\\circ) = -\\sin 60^\\circ = -\\frac{\\sqrt{3}}{2}$ (참) ② $\\cos\\left(-\\frac{\\pi}{6}\\right) = \\cos\\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2} \\neq -\\frac{\\sqrt{3}}{2}$ (거짓) ③ $\\tan\\frac{5}{4}\\pi = \\tan\\left(\\pi + \\frac{\\pi}{4}\\right) = \\tan\\frac{\\pi}{4} = 1$ (참) ④ $\\sin 120^\\circ = \\sin(180^\\circ - 60^\\circ) = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ (참) ⑤ $\\cos 180^\\circ = -1$ (참) 따라서 옳지 않은 것은 ②이다.",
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
    "difficultyReason": "특수각의 삼각함수 값과 음각 공식을 확인하는 기초 판별 문항이다.",
    "primaryMethod": "음각·주기·보각 변환을 5개 선지에 각각 적용해 특수각 삼각함수 값의 부호 오류를 찾는다.",
    "decisiveStep": "cos(-pi/6) = cos(pi/6) = +sqrt(3)/2임을 확인하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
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
        "판정"
      ],
      "method": [
        "삼각함수의성질",
        "일반각"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-033: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-ANGLE-REDUCTION"
    ],
    "content": "$\\frac{\\pi}{2} < \\theta < \\pi$이고 $\\sin\\theta = \\frac{8}{17}$일 때, $\\sin\\left(\\frac{\\pi}{2} + \\theta\\right) + \\tan(\\pi - \\theta) - \\cos\\theta$의 값은?",
    "choices": [
      "$-\\frac{15}{17}$",
      "$-\\frac{8}{15}$",
      "$\\frac{8}{17}$",
      "$\\frac{8}{15}$",
      "$\\frac{15}{8}$"
    ],
    "answer": "④",
    "solution": "삼각함수의 성질에 의해 $$\\sin\\left(\\frac{\\pi}{2} + \\theta\\right) = \\cos\\theta, \\qquad \\tan(\\pi - \\theta) = -\\tan\\theta$$ 이므로 구하는 식은 $$\\cos\\theta + (-\\tan\\theta) - \\cos\\theta = -\\tan\\theta$$ 이다. $\\frac{\\pi}{2} < \\theta < \\pi$이므로 $\\cos\\theta < 0$이고 $$\\cos\\theta = -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\left(\\frac{8}{17}\\right)^2} = -\\frac{15}{17}$$ 이다. 따라서 $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = -\\frac{8}{15}$이므로 $$-\\tan\\theta = \\frac{8}{15}$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "각 변환 후 제2사분면 코사인 부호를 확인해 탄젠트 값을 구하는 표준 문항이다.",
    "primaryMethod": "각 변환으로 식을 -tan theta로 간단히 한 뒤 제2사분면 조건에서 cos theta=-15/17을 구해 대입한다.",
    "decisiveStep": "cos theta 소거 후 -tan theta = 8/15를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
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
        "삼각함수의상호관계",
        "부호"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-032",
    "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
    "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-INEQ-GRAPH"
    ],
    "content": "두 함수 $y = f(x)$와 $y = g(x)$의 그래프의 교점의 $x$좌표가 $-5, -1, 4$이고, $f(x) > g(x)$인 $x$의 값의 범위가 $-5 < x < -1$ 또는 $x > 4$일 때, 부등식 $5^{-f(x)} < (0.2)^{g(x)}$의 해는?",
    "choices": [
      "$x < -5$ 또는 $x > 4$",
      "$-5 < x < -1$",
      "$-1 < x < 4$",
      "$-5 < x < -1$ 또는 $x > 4$",
      "$x < -5$ 또는 $-1 < x < 4$"
    ],
    "answer": "④",
    "solution": "$0.2 = \\frac{1}{5} = 5^{-1}$이므로 주어진 부등식은 $$5^{-f(x)} < 5^{-g(x)}$$ 이다. 밑이 $5 > 1$이므로 지수의 부등호 방향이 그대로 유지되어 $$-f(x) < -g(x) \\implies f(x) > g(x)$$ 이다. 따라서 구하는 해는 $-5 < x < -1$ 또는 $x > 4$이다. 정답은 ④이다.",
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
    "difficultyReason": "0.2 = 5^(-1) 변환과 부등호 방향 반전을 실수 없이 처리하면 바로 해가 구해진다.",
    "primaryMethod": "0.2=5^(-1)로 밑을 5로 통일해 부등식을 f(x) > g(x)로 바꾸고 주어진 해 구간을 선택한다.",
    "decisiveStep": "-f(x) < -g(x)에서 부호를 반전시켜 f(x) > g(x)임을 확인하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수부등식",
        "교점"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "지수부등식",
        "부등식"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-017",
    "problemTypeKey": "PT_EXPONENTIAL_MONOTONIC_INEQUALITY",
    "templateKey": "TPL_EXP_BASE_BELOW_ONE_COMPARISON",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-05",
    "subUnitKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-SECTOR-SIGN"
    ],
    "content": "반지름의 길이가 $8$, 넓이 $S$가 $40\\pi < S < 48\\pi$인 부채꼴의 중심각 $\\theta$에 대하여 다음 중 옳지 않은 것은?",
    "choices": [
      "$\\cos\\theta < 0$",
      "$\\sin\\theta\\cos\\theta > 0$",
      "$\\sin\\theta\\tan\\theta < 0$",
      "$\\cos\\theta - \\sin\\theta > 0$",
      "$\\cos\\theta\\tan\\theta > 0$"
    ],
    "answer": "⑤",
    "solution": "반지름의 길이가 $8$이고 중심각이 $\\theta$인 부채꼴의 넓이 $S$는 $S = \\frac{1}{2} \\cdot 8^2 \\cdot \\theta = 32\\theta$이다. $40\\pi < 32\\theta < 48\\pi$이므로 $$\\frac{5}{4}\\pi < \\theta < \\frac{3}{2}\\pi$$ 이다. 따라서 $\\theta$는 제$3$사분면의 각이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$, $\\tan\\theta > 0$이고, $\\frac{5}{4}\\pi < \\theta < \\frac{3}{2}\\pi$에서는 $\\sin\\theta < -\\frac{\\sqrt{2}}{2} < \\cos\\theta < 0$이다. 각 선지를 확인하면 ① $\\cos\\theta < 0$ (참) ② $\\sin\\theta\\cos\\theta > 0$ (참) ③ $\\sin\\theta < 0$, $\\tan\\theta > 0$이므로 $\\sin\\theta\\tan\\theta < 0$ (참) ④ $\\cos\\theta > \\sin\\theta$이므로 $\\cos\\theta - \\sin\\theta > 0$ (참) ⑤ $\\cos\\theta\\tan\\theta = \\sin\\theta < 0$ (거짓) 따라서 옳지 않은 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 넓이 부등식으로 중심각 범위를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=8",
        "중심각 범위 5π/4 < θ < 3π/2 표기"
      ],
      "reason": "부채꼴의 넓이 공식과 중심각 범위를 시각적으로 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 넓이에서 각도 범위를 구한 뒤 5pi/4 < theta < 3pi/2에서의 sin과 cos의 대소까지 비교해야 한다.",
    "primaryMethod": "부채꼴 넓이 S=32theta로 5pi/4 < theta < 3pi/2를 구한 뒤 제3사분면 내 삼각함수 부호와 대소를 판별한다.",
    "decisiveStep": "cos theta * tan theta = sin theta < 0임을 확인해 ⑤를 거짓으로 가리는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "부채꼴",
        "반지름",
        "넓이",
        "삼각함수"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "호도법",
        "부호"
      ],
      "condition": [
        "사분면"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-030",
    "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
    "templateKey": "TPL_RADIAN_SECTOR_GEOMETRY_FORMULA",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 뜻과 값"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXPEQ-SUB"
    ],
    "content": "지수방정식 $25^x - 2 \\times 5^{x+1} + k = 6$이 서로 다른 두 실근을 갖도록 하는 모든 자연수 $k$의 개수는?",
    "choices": [
      "$24$",
      "$25$",
      "$26$",
      "$27$",
      "$28$"
    ],
    "answer": "①",
    "solution": "$t = 5^x$ ($t > 0$)이라 치환하면 주어진 방정식은 $$t^2 - 10t + k - 6 = 0$$ 이다. 원래의 지수방정식이 서로 다른 두 실근을 가지려면 $t$에 대한 이차방정식이 서로 다른 두 양의 실근을 가져야 한다. 두 근의 합은 $10 > 0$이므로\n\n\n1. 판별식: $\\frac{D}{4} = (-5)^2 - (k - 6) > 0 \\implies 31 - k > 0 \\implies k < 31$\n2. 두 근의 곱: $k - 6 > 0 \\implies k > 6$ 따라서 $6 < k < 31$이므로 자연수 $k$는 $7, 8, \\dots, 30$의 $24$개이다. 정답은 ①이다.",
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
    "difficultyReason": "지수방정식의 서로 다른 두 실근 조건을 치환 이차방정식의 두 양근 조건으로 정확히 번역해야 한다.",
    "primaryMethod": "t=5^x > 0 치환 후 이차방정식 t^2-10t+k-6=0이 서로 다른 두 양근을 가질 조건 D>0, 곱>0을 연립한다.",
    "decisiveStep": "양근 조건 k - 6 > 0과 판별식 조건 k < 31을 연립해 24개를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수방정식"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "치환",
        "판별식",
        "근과계수의관계"
      ],
      "condition": [
        "자연수",
        "실근"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-016",
    "problemTypeKey": "PT_EXPONENTIAL_EQUATION",
    "templateKey": "TPL_EXPONENTIAL_EQUATION_QUADRATIC_FORM_ROOTS",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXP-GRAPH-COMPARE"
    ],
    "content": "$x < 0$에서 함수 $y = a^x$의 그래프가 함수 $y = b^x$의 그래프보다 항상 위쪽에 있을 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $a > 0$, $b > 0$, $a \\neq 1$, $b \\neq 1$)\n\n\n<보기> ㄱ. $a > 1$이면 $b > 1$이다. ㄴ. $0 < a < 1$이면 $b > 1$이다. ㄷ. $0 < b < 1$이면 $ab > 1$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "$x < 0$에서 항상 $a^x > b^x$이므로 $x = -1$을 대입하면 $$a^{-1} > b^{-1} \\implies \\frac{1}{a} > \\frac{1}{b} \\implies 0 < a < b$$ 이다. (역으로 $0 < a < b$이면 $x < 0$에서 $\\left(\\frac{a}{b}\\right)^x > 1$이므로 항상 $a^x > b^x$가 성립한다.) 각 보기를 확인하면 ㄱ. $a > 1$이고 $a < b$이므로 $b > 1$이다. (참) ㄴ. 예를 들어 $a = \\frac{1}{4}$, $b = \\frac{1}{2}$이면 $0 < a < b < 1$을 만족하지만 $b < 1$이다. (거짓) ㄷ. $0 < b < 1$이고 $0 < a < b$이므로 $0 < ab < 1$이다. (거짓) 따라서 옳은 것은 ㄱ뿐이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "x<0에서 두 지수함수 그래프의 대소 관계로 밑의 범위를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "x<0 구간",
        "위쪽 곡선 y=a^x",
        "아래쪽 곡선 y=b^x",
        "x=-1에서의 함숫값 비교"
      ],
      "reason": "x<0에서 y=a^x > y=b^x일 때 밑의 대소 관계 0<a<b를 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x<0에서의 그래프 상하 위치가 0<a<b와 동치임을 파악해 반례를 걸러내야 하는 개념 문항이다.",
    "primaryMethod": "x<0에서 a^x > b^x 조건을 x=-1 대입으로 0 < a < b로 환원해 ㄱ, ㄴ, ㄷ의 참거짓을 판별한다.",
    "decisiveStep": "x < 0에서 a^x > b^x가 0 < a < b와 동치임을 이끌어내 ㄴ, ㄷ의 반례와 부호를 가리는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "그래프"
      ],
      "goal": [
        "판정"
      ],
      "method": [
        "증가감소",
        "부등식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-013)",
    "rpmPrimaryRecordId": "H2-M1-RPM-013",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-GRAPH-PARAM"
    ],
    "content": "함수 $y = a\\cos b(x - c\\pi) + d$의 최댓값이 $7$, 최솟값이 $-1$, 주기가 $\\frac{4}{3}\\pi$이고 $x = \\frac{\\pi}{3}$에서 최댓값을 가질 때, $2ab + 3cd$의 값은? (단, $a > 0$, $b > 0$, $0 < c < 1$)",
    "choices": [
      "$9$",
      "$11$",
      "$13$",
      "$15$",
      "$17$"
    ],
    "answer": "④",
    "solution": "$a > 0$이므로 최댓값과 최솟값 조건에 의해 $$a + d = 7, \\qquad -a + d = -1$$ 이다. 연립하면 $2d = 6 \\implies d = 3$, $a = 4$이다. 또 $b > 0$이고 주기가 $\\frac{4}{3}\\pi$이므로 $$\\frac{2\\pi}{b} = \\frac{4}{3}\\pi \\implies b = \\frac{3}{2}$$ 이다. $x = \\frac{\\pi}{3}$에서 최댓값을 가지므로 $\\cos\\left\\{\\frac{3}{2}\\left(\\frac{\\pi}{3} - c\\pi\\right)\\right\\} = 1$이고, 즉 $$\\frac{\\pi}{3} - c\\pi = \\frac{4}{3}n\\pi \\quad (n\\text{은 정수}) \\implies c = \\frac{1}{3} - \\frac{4}{3}n$$ 이다. $0 < c < 1$이므로 $n = 0$일 때 $c = \\frac{1}{3}$이다. 따라서 $$2ab + 3cd = 2(4)\\left(\\frac{3}{2}\\right) + 3\\left(\\frac{1}{3}\\right)(3) = 12 + 3 = 15$$ 이다. 정답은 ④이다.",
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
    "difficultyReason": "네 개의 상수 a, b, c, d를 조건에서 차례로 결정하고 c의 범위로 유일해를 확정해야 한다.",
    "primaryMethod": "최대·최소 연립으로 a=4, d=3을, 주기 4pi/3에서 b=3/2를 구하고 x=pi/3 최댓값 조건으로 c=1/3을 구한다.",
    "decisiveStep": "0 < c < 1 범위에서 c = 1/3을 확정해 2ab + 3cd = 15를 계산하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각함수",
        "최댓값",
        "최솟값",
        "주기"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "주기",
        "평행이동"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP (H2-M1-RPM-040)",
    "rpmPrimaryRecordId": "H2-M1-RPM-039",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_GRAPH",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-EXP-LOG-MAXMIN"
    ],
    "content": "$1 \\le x \\le 81$에서 함수 $y = 2^{\\log_3 x} x^{\\log_3 2} - 2 \\cdot 2^{\\log_3(9x)}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $\\sqrt{M - m}$의 값은?",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$24$",
      "$36$"
    ],
    "answer": "①",
    "solution": "로그의 성질에 의해 $x^{\\log_3 2} = 2^{\\log_3 x}$이고, $2^{\\log_3 9x} = 2^{2 + \\log_3 x} = 4 \\cdot 2^{\\log_3 x}$이다. $t = 2^{\\log_3 x}$라 치환하면 $1 \\le x \\le 81$에서 $0 \\le \\log_3 x \\le 4$이므로 $1 \\le t \\le 2^4 = 16$이다. 주어진 함수를 $t$로 나타내면 $$y = t^2 - 8t = (t - 4)^2 - 16$$ 이다. $1 \\le t \\le 16$에서\n\n\n* $t = 4$일 때 최솟값 $m = -16$,\n* $t = 16$일 때 최댓값 $M = (16 - 4)^2 - 16 = 144 - 16 = 128$ 이다. 따라서 $M - m = 128 - (-16) = 144$이므로 $$\\sqrt{M - m} = \\sqrt{144} = 12$$ 이다. 정답은 ①이다.",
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
    "difficultyReason": "밑과 지수의 자리 바꿈 공식 x^(log_3 2) = 2^(log_3 x)를 적용하고 치환 범위 [1, 16]에서 극값을 구해야 한다.",
    "primaryMethod": "x^(log_3 2)=2^(log_3 x) 성질로 t=2^(log_3 x) (1<=t<=16) 치환 후 이차함수 (t-4)^2-16의 최대·최소 차를 구한다.",
    "decisiveStep": "1<=t<=16에서 M=128, m=-16을 구해 sqrt(144) = 12를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "crossConceptKeys": [
      "CC_LOG_RULES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그함수",
        "지수함수",
        "범위"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그",
        "치환",
        "최댓값",
        "최솟값"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-027",
    "problemTypeKey": "PT_FUNCTION_EXTREMUM",
    "templateKey": "TPL_FUNCTION_EXTREMUM_QUADRATIC",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "[단답형 1] $5^{\\frac{9}{4}} \\div 25^{\\frac{3}{4}}$의 값을 $\\sqrt[n]{a}$ 기호를 사용하여 나타내시오.",
    "choices": [],
    "answer": "$\\sqrt[4]{125}$",
    "solution": "밑을 $5$로 통일하여 지수법칙을 적용하면 $$\\begin{aligned} 5^{\\frac{9}{4}} \\div 25^{\\frac{3}{4}} &= 5^{\\frac{9}{4}} \\div (5^2)^{\\frac{3}{4}} \\\\ &= 5^{\\frac{9}{4} - \\frac{6}{4}} \\\\ &= 5^{\\frac{3}{4}} = \\sqrt[4]{5^3} = \\sqrt[4]{125} \\end{aligned}$$ 이다.",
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
    "difficultyReason": "밑을 통일해 유리수 지수의 뺄셈 후 거듭제곱근으로 바꾸는 기초 단답형이다.",
    "primaryMethod": "25=5^2으로 밑을 통일해 지수의 차 9/4 - 6/4 = 3/4을 구하고 4제곱근 기호로 고친다.",
    "decisiveStep": "5^(3/4) = sqrt[4](125)로 변환하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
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
        "지수법칙",
        "거듭제곱근"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-003: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TRIG-EQ-SYM"
    ],
    "content": "[단답형 2] $0 \\le x < 2\\pi$일 때, 방정식 $\\tan x + \\sqrt{3}\\sin x = 0$의 모든 해의 합을 구하시오.",
    "choices": [],
    "answer": "$3\\pi$",
    "solution": "$\\tan x$가 정의되므로 $\\cos x \\neq 0$이다. $\\tan x = \\frac{\\sin x}{\\cos x}$를 대입하면 $$\\frac{\\sin x}{\\cos x} + \\sqrt{3}\\sin x = 0 \\implies \\sin x\\left(\\frac{1}{\\cos x} + \\sqrt{3}\\right) = 0$$ 이므로 $\\sin x = 0$ 또는 $\\cos x = -\\frac{1}{\\sqrt{3}}$이다. $0 \\le x < 2\\pi$에서 (i) $\\sin x = 0$인 해: $x = 0, \\pi$ (합: $\\pi$) (ii) $\\cos x = -\\frac{1}{\\sqrt{3}}$인 두 해 $\\alpha, \\beta$는 $x = \\pi$에 대하여 대칭이므로 $\\alpha + \\beta = 2\\pi$이다. (단, $\\cos x \\neq 0$을 모두 만족한다.) 따라서 모든 해의 합은 $\\pi + 2\\pi = 3\\pi$이다.",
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
    "difficultyReason": "특수각이 아닌 cos x = -1/sqrt(3)의 두 해를 대칭성으로 합산해야 하는 문항이다.",
    "primaryMethod": "tan x = sin x / cos x로 고쳐 sin x = 0과 cos x = -1/sqrt(3)으로 분해한 뒤 대칭성으로 해의 합을 구한다.",
    "decisiveStep": "cos x = -1/sqrt(3)의 두 근의 합이 x=pi 대칭에 의해 2pi임을 이용하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각방정식",
        "범위"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "삼각함수의상호관계",
        "대칭성",
        "인수분해"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-035: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_SUBSTITUTION_ROOTS",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각방정식"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-INT"
    ],
    "content": "[단답형 3] 다음 조건을 만족시키는 양수 $x$에 대하여 $16\\log x$의 값을 구하시오.\n\n\n(가) $1 < \\log x < 2$ (나) $\\log(20x^2) - \\log \\frac{\\sqrt[3]{x^2}}{5}$의 값이 정수이다.",
    "choices": [],
    "answer": "$24$",
    "solution": "조건 (나)의 식을 상용로그의 성질로 정리하면 $$\\log 20x^2 - \\log \\frac{\\sqrt[3]{x^2}}{5} = \\log\\left(20x^2 \\cdot \\frac{5}{x^{\\frac{2}{3}}}\\right) = \\log\\left(100x^{\\frac{4}{3}}\\right) = 2 + \\frac{4}{3}\\log x$$ 이다. 조건 (가)에서 $1 < \\log x < 2$이므로 $$2 + \\frac{4}{3} < 2 + \\frac{4}{3}\\log x < 2 + \\frac{8}{3} \\implies \\frac{10}{3} < 2 + \\frac{4}{3}\\log x < \\frac{14}{3}$$ 이다. 이 범위 안의 정수는 $4$뿐이므로 $$2 + \\frac{4}{3}\\log x = 4 \\implies \\frac{4}{3}\\log x = 2 \\implies \\log x = \\frac{3}{2}$$ 이다. 따라서 $16\\log x = 16 \\times \\frac{3}{2} = 24$이다.",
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
    "difficultyReason": "로그 식을 간단히 해 정수 범위 안에 유일한 정수 4가 존재함을 밝히고 역산해야 한다.",
    "primaryMethod": "로그의 차를 2 + (4/3)log x로 정리한 뒤 1 < log x < 2 범위에서 유일한 정수 4를 특정해 log x = 3/2를 구한다.",
    "decisiveStep": "10/3 < 2 + (4/3)log x < 14/3에서 유일한 정수 4를 구해 16 log x = 24를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "범위"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "로그",
        "부등식"
      ],
      "condition": [
        "정수",
        "양수"
      ]
    },
    "hold": "RPM_ONLY (H2-M1-RPM-011: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_IDENTITY_OPERATIONS_INTEGER_DIFF",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "단답형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-LOGARITHM",
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-EXP-LOG-COMB"
    ],
    "content": "[단답형 4] 다음 조건을 만족시키는 $1$이 아닌 양수 $k$에 대하여 $k^5$의 값을 구하시오. (단, $a, b, c$는 $0$이 아닌 실수이다.)\n\n\n(가) $2^a = k^b = 7^c$ (나) $\\log b = \\log(5ac) - \\log(2a + 3c)$",
    "choices": [],
    "answer": "$392$",
    "solution": "조건 (나)에서 로그의 성질에 의해 $$\\log b = \\log \\frac{5ac}{2a + 3c} \\implies b = \\frac{5ac}{2a + 3c}$$ 이다. 양변의 역수에 $5$를 곱하면 $$\\frac{5}{b} = \\frac{2a + 3c}{ac} = \\frac{2}{c} + \\frac{3}{a}$$ 이다. 한편 조건 (가)에서 $2^a = k^b = 7^c = t$ ($t > 0$)라 두면 $$2 = t^{\\frac{1}{a}}, \\qquad k = t^{\\frac{1}{b}}, \\qquad 7 = t^{\\frac{1}{c}}$$ 이다. 따라서 $$k^5 = t^{\\frac{5}{b}} = t^{\\frac{3}{a} + \\frac{2}{c}} = \\left(t^{\\frac{1}{a}}\\right)^3 \\cdot \\left(t^{\\frac{1}{c}}\\right)^2 = 2^3 \\times 7^2 = 8 \\times 49 = 392$$ 이다.",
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
    "difficultyReason": "로그 방정식을 역수 합으로 변환해 지수 매개변수 t에 대입해야 하는 고난도 단답형이다.",
    "primaryMethod": "조건 (나)에서 5/b = 2/c + 3/a를 도출하고, 조건 (가)를 t로 두어 k^5 = 2^3 * 7^2 = 392를 구한다.",
    "decisiveStep": "b = 5ac/(2a+3c)의 역수를 취해 5/b = 3/a + 2/c를 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_RULES"
    ],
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
        "지수법칙",
        "로그"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
    "templateKey": "TPL_LOG_EXPONENT_RECIPROCAL_CANCEL",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION",
      "H15-M1-07-TAN-INEQ"
    ],
    "content": "[서술형 1] $0 \\le x \\le 2\\pi$일 때, 부등식 $\\tan x \\ge \\sqrt{3}$의 해를 그래프를 활용하여 구하시오.",
    "choices": [],
    "answer": "$\\frac{\\pi}{3} \\le x < \\frac{\\pi}{2}$ 또는 $\\frac{4}{3}\\pi \\le x < \\frac{3}{2}\\pi$",
    "solution": "$0 \\le x \\le 2\\pi$에서 함수 $y = \\tan x$의 주기는 $\\pi$이고 점근선은 직선 $x = \\frac{\\pi}{2}$, $x = \\frac{3}{2}\\pi$이다. 직선 $y = \\sqrt{3}$과 곡선 $y = \\tan x$의 교점의 $x$좌표는 $\\tan x = \\sqrt{3}$에서 $$x = \\frac{\\pi}{3}, \\qquad x = \\pi + \\frac{\\pi}{3} = \\frac{4}{3}\\pi$$ 이다. $y = \\tan x$의 그래프가 직선 $y = \\sqrt{3}$보다 위쪽에 있거나 만나는 범위(점근선 제외)는 $$\\frac{\\pi}{3} \\le x < \\frac{\\pi}{2} \\quad \\text{또는} \\quad \\frac{4}{3}\\pi \\le x < \\frac{3}{2}\\pi$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "탄젠트 부등식의 해를 그래프를 활용해 구하는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "TRIG_GRAPH",
      "elements": [
        "곡선 y=tan(x) (0<=x<=2π)",
        "점근선 x=π/2, x=3π/2 점선",
        "수평선 y=sqrt(3) 교점 x=π/3, 4π/3 표기"
      ],
      "reason": "점근선 경계와 y=sqrt(3) 위쪽 구간을 그래프로 확인한다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 그래프의 점근선 경계에서 등호 제외를 정확히 표기해야 하는 표준 서술형 문항이다.",
    "primaryMethod": "y=tan x의 점근선 x=pi/2, 3pi/2와 교점 x=pi/3, 4pi/3을 기준으로 tan x >= sqrt(3)인 구간을 구한다.",
    "decisiveStep": "점근선 x=pi/2, 3pi/2에서 등호를 제외하고 pi/3 <= x < pi/2, 4pi/3 <= x < 3pi/2를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "삼각부등식",
        "범위"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "삼각부등식",
        "점근선"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-035: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각부등식"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-02",
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15_M1_02_EXPONENT_LOG_APPLICATION",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-COMMON-LOG-WORD"
    ],
    "content": "[서술형 2] 특수 유리판을 한 장 통과할 때마다 빛의 밝기가 $5\\%$씩 감소한다고 한다. (1) 처음 밝기가 $A\\,\\mathrm{lx}$일 때 $n$장을 통과한 후의 밝기 $I_n$을 구하는 식을 세우고, (2) 처음 밝기가 $600\\,\\mathrm{lx}$인 빛이 $10$장을 통과했을 때의 밝기를 구하시오. (단, $\\log 2 = 0.3010$, $\\log 3 = 0.4771$, $\\log 9.5 = 0.9777$, $\\log 3.59 = 0.5551$로 계산하고, 밝기는 $1\\,\\mathrm{lx}$ 단위로 반올림하여 나타내시오.)",
    "choices": [],
    "answer": "(1) $I_n = A(0.95)^n$, (2) $359\\,\\mathrm{lx}$",
    "solution": "(1) 한 장을 통과할 때마다 밝기가 $5\\%$씩 감소하므로 $1 - 0.05 = 0.95$배가 된다. 따라서 $n$장을 통과한 후의 밝기 $I_n$은 $$I_n = A(0.95)^n$$ 이다.\n\n\n(2) $A = 600$, $n = 10$을 대입하면 $I_{10} = 600 \\times (0.95)^{10}$이다. 양변에 상용로그를 취하면 $$\\begin{aligned} \\log I_{10} &= \\log 600 + 10\\log(0.95) \\\\ &= (2 + \\log 2 + \\log 3) + 10(\\log 9.5 - 1) \\\\ &= (2 + 0.3010 + 0.4771) + 10(0.9777 - 1) \\\\ &= 2.7781 - 0.2230 \\\\ &= 2.5551 \\\\ &= 2 + \\log 3.59 = \\log 359 \\end{aligned}$$ 이므로 $I_{10} = 359\\,\\mathrm{lx}$이다.",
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
    "difficultyReason": "실생활 감소 모델을 세우고 주어진 상용로그 근삿값 4개를 조합해 진수를 복원해야 한다.",
    "primaryMethod": "매번 5% 감소 관계식 I_n=A(0.95)^n을 세우고 상용로그 계산으로 I_10=359를 구한다.",
    "decisiveStep": "log I_10 = 2.5551 = log 359로 환산해 359 lx를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "상용로그",
        "비율"
      ],
      "goal": [
        "함수식",
        "값"
      ],
      "method": [
        "로그"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY (H2-M1-RPM-011: NO_ACTIVE_MAPPING)",
    "rpmPrimaryRecordId": "H2-M1-RPM-011",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_APPLICATION_GROWTH",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
      "H15-M1-04-INV-TRIANGLE"
    ],
    "content": "[서술형 3] $a > 1$일 때, 두 곡선 $y = a^{x-1}$과 $y = \\log_a(x - 1)$이 직선 $y = -x + 8$과 만나는 점을 각각 $\\mathrm{A}$, $\\mathrm{B}$라 하자. 원점 $\\mathrm{O}(0, 0)$을 꼭짓점으로 하는 삼각형 $\\mathrm{OAB}$에서 $\\overline{\\mathrm{AB}} = 6\\sqrt{2}$일 때, 상수 $a$의 값과 삼각형 $\\mathrm{OAB}$의 넓이 $S$에 대하여 $169S$의 값을 구하시오.",
    "choices": [],
    "answer": "$a = \\frac{169}{4}$, $169S = 4056$",
    "solution": "두 곡선 $y = a^{x-1}$과 $y = \\log_a(x - 1)$은 각각 $y = a^x$과 $y = \\log_a x$를 $x$축의 방향으로 $1$만큼 평행이동한 것이므로, 두 곡선은 직선 $y = x - 1$에 대하여 대칭이다. 직선 $y = -x + 8$은 직선 $y = x - 1$과 수직이므로 두 교점 $\\mathrm{A}$, $\\mathrm{B}$는 직선 $y = x - 1$에 대하여 대칭이고, 선분 $\\mathrm{AB}$의 중점 $\\mathrm{M}$은 두 직선 $y = -x + 8$과 $y = x - 1$의 교점이다. $$-x + 8 = x - 1 \\implies 2x = 9 \\implies x = \\frac{9}{2}, \\quad y = \\frac{7}{2}$$ 이므로 $\\mathrm{M}\\left(\\frac{9}{2}, \\frac{7}{2}\\right)$이다. 직선 $y = -x + 8$의 기울기가 $-1$이고 $\\overline{\\mathrm{AB}} = 6\\sqrt{2}$이며, $a > 1$에서 $x_A < x_B$이므로 $$x_A = \\frac{9}{2} - 3 = \\frac{3}{2}, \\qquad y_A = -\\frac{3}{2} + 8 = \\frac{13}{2}$$ 이다. 점 $\\mathrm{A}\\left(\\frac{3}{2}, \\frac{13}{2}\\right)$이 곡선 $y = a^{x-1}$ 위의 점이므로 $$a^{\\frac{3}{2} - 1} = \\frac{13}{2} \\implies a^{\\frac{1}{2}} = \\frac{13}{2} \\implies a = \\frac{169}{4}$$ 이다. 한편 원점 $\\mathrm{O}(0, 0)$과 직선 $x + y - 8 = 0$ 사이의 거리 $h$는 $$h = \\frac{|0 + 0 - 8|}{\\sqrt{1^2 + 1^2}} = \\frac{8}{\\sqrt{2}} = 4\\sqrt{2}$$ 이므로 삼각형 $\\mathrm{OAB}$의 넓이 $S$는 $$S = \\frac{1}{2} \\times 6\\sqrt{2} \\times 4\\sqrt{2} = 24$$ 이다. 따라서 $a = \\frac{169}{4}$, $169S = 169 \\times 24 = 4056$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "지수·로그 곡선과 직선의 교점 및 삼각형 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=a^(x-1)",
        "곡선 y=log_a(x-1)",
        "대칭축 y=x-1 점선",
        "수직 직선 y=-x+8과 교점 A, B (직각 표식)",
        "삼각형 OAB 표시"
      ],
      "reason": "대칭축 y=x-1과 직선 y=-x+8의 수직 관계 및 삼각형 OAB 구조를 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 두 곡선의 대칭축이 y=x가 아니라 y=x-1임을 발견해 교점 좌표와 삼각형 넓이를 모두 구해야 하는 최고난도 서술형이다.",
    "primaryMethod": "y=a^(x-1)과 y=log_a(x-1)이 직선 y=x-1 대칭임을 이용해 중점 M(9/2, 7/2)과 A(3/2, 13/2)를 구해 a와 넓이 S를 구한다.",
    "decisiveStep": "대칭축 y=x-1을 찾아 A(3/2, 13/2)를 확정하고 a=169/4, S=24를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [
      "CC_EXPONENTIAL_FUNCTION_GRAPH"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "직선",
        "삼각형",
        "길이"
      ],
      "goal": [
        "매개변수",
        "식의값"
      ],
      "method": [
        "대칭성",
        "역함수",
        "점과직선사이의거리"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-028",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_DISTANCE_RATIO",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 그래프"
  }
];
