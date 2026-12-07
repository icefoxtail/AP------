window.examTitle = "23_한영고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_한영고_1학기_중간_고2_수학I_유사";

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
      "H15-M1-01-EXPONENT"
    ],
    "content": "$\\sqrt[3]{64} \\times \\sqrt[5]{32}$의 값은? [4.0점]",
    "choices": [
      "$32$",
      "$16$",
      "$12$",
      "$8$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned}\n\\sqrt[3]{64} \\times \\sqrt[5]{32}\n&= \\left(4^3\\right)^{\\frac{1}{3}} \\times \\left(2^5\\right)^{\\frac{1}{5}} \\\\\n&= 4 \\times 2 = 8\n\\end{aligned}$$\n따라서 정답은 ④이다.",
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
    "difficultyReason": "세제곱근과 다섯제곱근을 정수 거듭제곱으로 바로 간단히 계산하는 기초 문항이다.",
    "primaryMethod": "각 거듭제곱근 안의 수를 소인수분해해 $\\sqrt[3]{4^3}=4$, $\\sqrt[5]{2^5}=2$를 구하고 곱한다.",
    "decisiveStep": "$4 \\times 2 = 8$",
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
      "subject": "수학I",
      "unit": [
        "지수",
        "거듭제곱근"
      ],
      "coreConcepts": [
        "거듭제곱근",
        "지수법칙"
      ],
      "skill": [
        "지수법칙",
        "대입"
      ],
      "conditions": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (H2-M1-RPM-001)",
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
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$\\log_a 9 = 2$, $\\log_4 b = -1$일 때, $\\frac{a}{b}$의 값은? [4.2점]",
    "choices": [
      "$\\frac{3}{4}$",
      "$4$",
      "$6$",
      "$9$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "로그의 정의에 의하여\n$$\\begin{aligned}\n\\log_a 9 = 2 &\\implies a^2 = 9 \\implies a = 3 \\quad (a > 0, \\; a \\ne 1) \\\\\n\\log_4 b = -1 &\\implies b = 4^{-1} = \\frac{1}{4} \\\\\n\\frac{a}{b} &= \\frac{3}{\\frac{1}{4}} = 3 \\times 4 = 12\n\\end{aligned}$$\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "로그의 정의를 지수 형태로 전환해 두 미지수를 직접 구하는 기본 문항이다.",
    "primaryMethod": "로그의 정의 $\\log_a N=k\\iff a^k=N$으로 밑 조건 $a>0$을 적용해 $a=3, b=\\frac{1}{4}$을 구한다.",
    "decisiveStep": "$a=3, b=\\frac{1}{4}$에서 $\\frac{a}{b}=12$를 계산한다.",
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
      "subject": "수학I",
      "unit": [
        "로그",
        "지수"
      ],
      "coreConcepts": [
        "로그",
        "밑"
      ],
      "skill": [
        "대입",
        "지수법칙"
      ],
      "conditions": [
        "밑"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (H2-M1-RPM-007)",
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_GRAPH",
    "category": "로그함수",
    "tags": [
      "H15-M1-04"
    ],
    "content": "함수 $y = \\log_{\\frac{1}{2}}(x - 3) - 2$에 대한 설명으로 옳지 않은 것은? [4.2점]",
    "choices": [
      "$y = \\log_2 x$의 그래프를 평행이동하면 겹쳐진다.",
      "정의역은 $\\{x \\mid x > 3\\}$이다.",
      "그래프의 점근선은 $x = 3$이다.",
      "그래프는 점 $(4, -2)$를 지난다.",
      "$x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned}\n\\text{① } & y = \\log_{\\frac{1}{2}}(x - 3) - 2 = -\\log_2(x - 3) - 2\n\\end{aligned}$$\n이므로 $y = \\log_2 x$의 그래프를 $x$축에 대하여 대칭이동한 뒤 평행이동해야 겹쳐진다. (거짓)\n② 진수 조건 $x - 3 > 0 \\implies x > 3$ (참)\n③ 점근선은 $x - 3 = 0$, 즉 $x = 3$이다. (참)\n④ $x = 4$일 때 $y = \\log_{\\frac{1}{2}} 1 - 2 = -2$이므로 $(4, -2)$를 지난다. (참)\n⑤ 밑이 $\\frac{1}{2} \\in (0, 1)$이므로 감소함수이다. (참)\n따라서 옳지 않은 것은 ①이다.",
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
    "difficultyReason": "밑이 역수인 로그함수의 정의역·점근선·증감과 대칭이동 필요 여부를 확인하는 기본 성질 문항이다.",
    "primaryMethod": "로그함수 $y=\\log_{\\frac{1}{2}}(x-3)-2$의 밑이 $\\frac{1}{2}$임을 파악해 $y=\\log_2 x$와의 관계에 $x$축 대칭이동이 필요함을 판별한다.",
    "decisiveStep": "$\\log_{\\frac{1}{2}}(x-3)-2=-\\log_2(x-3)-2$이므로 평행이동만으로 겹쳐지지 않는다.",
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
      "subject": "수학I",
      "unit": [
        "로그함수",
        "그래프"
      ],
      "coreConcepts": [
        "로그함수",
        "점근선"
      ],
      "skill": [
        "평행이동",
        "대칭이동"
      ],
      "conditions": [
        "진수조건"
      ]
    },
    "hold": "DIRECT_BINDING_GAP: PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding이 없음 (H2-M1-RPM-022, RPM_PRIMARY_MIGRATION_GAP)",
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
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "다음 중 옳지 않은 것은? [4.2점]",
    "choices": [
      "$\\frac{7}{5}\\pi = 250^\\circ$",
      "$-150^\\circ = -\\frac{5}{6}\\pi$",
      "$60^\\circ = \\frac{\\pi}{3}$",
      "$-\\frac{3}{4}\\pi = -135^\\circ$",
      "$\\frac{11}{6}\\pi = 330^\\circ$"
    ],
    "answer": "①",
    "solution": "$\\pi\\text{ rad} = 180^\\circ$이므로\n$$\\begin{aligned}\n\\text{③ } & 60^\\circ = 60 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{3} \\quad (\\text{참}) \\\\\n\\text{② } & -150^\\circ = -150 \\cdot \\frac{\\pi}{180} = -\\frac{5}{6}\\pi \\quad (\\text{참}) \\\\\n\\text{① } & \\frac{7}{5}\\pi = \\frac{7}{5} \\times 180^\\circ = 252^\\circ \\ne 250^\\circ \\quad (\\text{거짓}) \\\\\n\\text{④ } & -\\frac{3}{4}\\pi = -\\frac{3}{4} \\times 180^\\circ = -135^\\circ \\quad (\\text{참}) \\\\\n\\text{⑤ } & \\frac{11}{6}\\pi = \\frac{11}{6} \\times 180^\\circ = 330^\\circ \\quad (\\text{참})\n\\end{aligned}$$\n따라서 옳지 않은 것은 ①이다.",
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
    "difficultyReason": "육십분법과 호도법 사이의 단위 환산을 직접 검산하는 기초 문항이다.",
    "primaryMethod": "호도법과 육십분법의 환산 관계 $\\pi=180^\\circ$를 각 선지에 적용해 일치하지 않는 ①을 찾는다.",
    "decisiveStep": "$\\frac{7}{5}\\pi = 252^\\circ \\ne 250^\\circ$",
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
      "subject": "수학I",
      "unit": [
        "호도법",
        "삼각함수"
      ],
      "coreConcepts": [
        "호도법",
        "일반각"
      ],
      "skill": [
        "비례식",
        "대입"
      ],
      "conditions": [
        "실수"
      ]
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
      "H15-M1-01-EXPONENT"
    ],
    "content": "실수 $x$에 대하여 $\\frac{a^x - a^{-x}}{a^x + a^{-x}} = \\frac{4}{5}$일 때, $a^{4x}$의 값은? (단, $a > 0$) [4.2점]",
    "choices": [
      "$9$",
      "$27$",
      "$81$",
      "$243$",
      "$729$"
    ],
    "answer": "③",
    "solution": "분자·분모에 각각 $a^x$을 곱하면\n$$\\begin{aligned}\n\\frac{a^x(a^x - a^{-x})}{a^x(a^x + a^{-x})} &= \\frac{4}{5} \\\\\n\\frac{a^{2x} - 1}{a^{2x} + 1} &= \\frac{4}{5} \\\\\n5(a^{2x} - 1) &= 4(a^{2x} + 1) \\\\\n5a^{2x} - 5 &= 4a^{2x} + 4 \\implies a^{2x} = 9\n\\end{aligned}$$\n따라서 $a^{4x} = (a^{2x})^2 = 9^2 = 81$이고 정답은 ③이다.",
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
    "difficultyReason": "음의 지수 분수식에서 $a^x$을 곱해 $a^{2x}$에 대한 일차방정식을 세우는 기본 문항이다.",
    "primaryMethod": "분자·분모에 $a^x$을 곱해 $a^{2x}=9$를 구한 뒤 제곱해 $a^{4x}=81$을 계산한다.",
    "decisiveStep": "$\\frac{a^{2x}-1}{a^{2x}+1}=\\frac{4}{5}$에서 $a^{2x}=9$를 얻어 $a^{4x}=81$을 구한다.",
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
      "subject": "수학I",
      "unit": [
        "지수",
        "지수법칙"
      ],
      "coreConcepts": [
        "지수법칙",
        "일차방정식"
      ],
      "skill": [
        "지수법칙",
        "대입"
      ],
      "conditions": [
        "실수",
        "양수"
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
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$\\log 2 = a$, $\\log 3 = b$일 때, $\\log_{12} 50$을 $a, b$에 대한 식으로 나타내면? [4.2점]",
    "choices": [
      "$\\frac{1-a}{2a+b}$",
      "$\\frac{2-a}{2a+b}$",
      "$\\frac{2+a}{2a+b}$",
      "$\\frac{2-a}{a+2b}$",
      "$\\frac{2-a}{2a-b}$"
    ],
    "answer": "②",
    "solution": "밑 변환 공식을 적용해 상용로그로 바꾸면\n$$\\begin{aligned}\n\\log_{12} 50 &= \\frac{\\log 50}{\\log 12} \\\\\n&= \\frac{\\log \\frac{100}{2}}{\\log (2^2 \\times 3)} \\\\\n&= \\frac{\\log 100 - \\log 2}{2\\log 2 + \\log 3} \\\\\n&= \\frac{2 - a}{2a + b}\n\\end{aligned}$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "상용로그 밑 변환과 $\\log 50 = 2 - \\log 2$ 변형을 결합하는 기본 문항이다.",
    "primaryMethod": "밑 변환 공식으로 밑을 $10$으로 바꾼 뒤 $\\log 50=\\log\\frac{100}{2}=2-\\log 2$와 $\\log 12=2\\log 2+\\log 3$으로 분해한다.",
    "decisiveStep": "$\\frac{\\log(100/2)}{\\log(2^2\\cdot 3)}=\\frac{2-a}{2a+b}$",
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
      "subject": "수학I",
      "unit": [
        "로그",
        "밑변환"
      ],
      "coreConcepts": [
        "밑변환",
        "상용로그"
      ],
      "skill": [
        "밑변환",
        "대입"
      ],
      "conditions": [
        "실수"
      ]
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
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "다음 중 옳지 않은 것은? [4.3점]",
    "choices": [
      "$\\sin 300^\\circ = -\\frac{\\sqrt{3}}{2}$",
      "$\\cos\\left(-\\frac{\\pi}{3}\\right) = \\frac{1}{2}$",
      "$\\tan\\frac{5}{4}\\pi = 1$",
      "$\\cos 180^\\circ = -1$",
      "$\\sin 120^\\circ = \\frac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned}\n\\text{① } & \\sin 300^\\circ = \\sin(360^\\circ - 60^\\circ) = -\\sin 60^\\circ = -\\frac{\\sqrt{3}}{2} \\quad (\\text{참}) \\\\\n\\text{② } & \\cos\\left(-\\frac{\\pi}{3}\\right) = \\cos\\frac{\\pi}{3} = \\frac{1}{2} \\quad (\\text{참}) \\\\\n\\text{③ } & \\tan\\frac{5}{4}\\pi = \\tan\\left(\\pi + \\frac{\\pi}{4}\\right) = \\tan\\frac{\\pi}{4} = 1 \\quad (\\text{참}) \\\\\n\\text{④ } & \\cos 180^\\circ = -1 \\quad (\\text{참}) \\\\\n\\text{⑤ } & \\sin 120^\\circ = \\sin(180^\\circ - 60^\\circ) = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2} \\ne \\frac{1}{2} \\quad (\\text{거짓})\n\\end{aligned}$$\n따라서 옳지 않은 것은 ⑤이다.",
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
    "difficultyReason": "육십분법·호도법 특수각의 삼각함숫값을 각 변환으로 확인하는 기본 문항이다.",
    "primaryMethod": "각 변환 공식과 사분면 부호 판정으로 다섯 개 특수각 삼각함숫값의 참·거짓을 검산한다.",
    "decisiveStep": "$\\sin 120^\\circ = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$이므로 ⑤가 거짓이다.",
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
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "삼각함수의성질"
      ],
      "coreConcepts": [
        "삼각함수의성질",
        "삼각비"
      ],
      "skill": [
        "사분면",
        "대입"
      ],
      "conditions": [
        "삼각비"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (H2-M1-RPM-033)",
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
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "$\\frac{\\pi}{2} < \\theta < \\pi$이고 $\\sin\\theta = \\frac{5}{13}$일 때, $\\sin\\left(\\frac{\\pi}{2} + \\theta\\right) + \\tan(\\pi - \\theta) - \\cos\\theta$의 값은? [4.3점]",
    "choices": [
      "$\\frac{5}{12}$",
      "$\\frac{5}{13}$",
      "$0$",
      "$-\\frac{5}{13}$",
      "$-\\frac{5}{12}$"
    ],
    "answer": "①",
    "solution": "$\\frac{\\pi}{2} < \\theta < \\pi$이므로 $\\theta$는 제$2$사분면의 각이고, $\\cos\\theta < 0$, $\\tan\\theta < 0$이다.\n$$\\begin{aligned}\n\\cos\\theta &= -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\frac{25}{169}} = -\\frac{12}{13} \\\\\n\\tan\\theta &= \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\frac{5}{13}}{-\\frac{12}{13}} = -\\frac{5}{12}\n\\end{aligned}$$\n각 변환 공식을 적용하면 $\\sin\\left(\\frac{\\pi}{2} + \\theta\\right) = \\cos\\theta$, $\\tan(\\pi - \\theta) = -\\tan\\theta$이므로\n$$\\begin{aligned}\n\\sin\\left(\\frac{\\pi}{2} + \\theta\\right) + \\tan(\\pi - \\theta) - \\cos\\theta\n&= \\cos\\theta - \\tan\\theta - \\cos\\theta \\\\\n&= -\\tan\\theta = -\\left(-\\frac{5}{12}\\right) = \\frac{5}{12}\n\\end{aligned}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "제2사분면 삼각비 부호 판정과 $\\frac{\\pi}{2}+\\theta, \\pi-\\theta$ 각 변환을 결합한 기본 문항이다.",
    "primaryMethod": "각 변환으로 식을 $-\\tan\\theta$로 단순화한 뒤 제2사분면 부호를 반영해 $\\tan\\theta=-\\frac{5}{12}$를 구한다.",
    "decisiveStep": "주어진 식이 $-\\tan\\theta$로 소거되고 제2사분면에서 $\\tan\\theta=-\\frac{5}{12}$이므로 답은 $\\frac{5}{12}$이다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "삼각함수의성질"
      ],
      "coreConcepts": [
        "삼각함수의성질",
        "삼각함수의상호관계"
      ],
      "skill": [
        "사분면",
        "대입"
      ],
      "conditions": [
        "사분면",
        "열린구간"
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "두 함수 $y = f(x)$와 $y = g(x)$의 그래프의 교점의 $x$좌표가 $-4, 1, 3$이고, $f(x) > g(x)$인 $x$의 값의 범위가 $-4 < x < 1$ 또는 $x > 3$일 때, 부등식 $3^{-f(x)} < \\left(\\frac{1}{3}\\right)^{g(x)}$의 해는? [4.3점]",
    "choices": [
      "$x < -4$ 또는 $x > 3$",
      "$-4 < x < 1$",
      "$-4 < x < 1$ 또는 $x > 3$",
      "$1 < x < 3$",
      "$x < -4$ 또는 $1 < x < 3$"
    ],
    "answer": "③",
    "solution": "밑을 $3$으로 통일하면 $\\left(\\frac{1}{3}\\right)^{g(x)} = 3^{-g(x)}$이므로\n$$3^{-f(x)} < 3^{-g(x)}$$\n밑 $3 > 1$이므로 지수의 부등호 방향이 그대로 유지된다.\n$$\\begin{aligned}\n-f(x) &< -g(x) \\\\\nf(x) &> g(x)\n\\end{aligned}$$\n조건에서 $f(x) > g(x)$인 범위는 $-4 < x < 1$ 또는 $x > 3$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "밑 통일과 음의 부호 반전을 거쳐 주어진 함수 대소 구간을 그대로 읽어내는 기본 문항이다.",
    "primaryMethod": "양변의 밑을 $3$으로 통일해 $-f(x) < -g(x)$, 즉 $f(x) > g(x)$를 이끌어내고 주어진 구간 조건을 적용한다.",
    "decisiveStep": "$3^{-f(x)} < 3^{-g(x)} \\iff f(x) > g(x)$",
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
      "subject": "수학I",
      "unit": [
        "지수함수",
        "지수부등식"
      ],
      "coreConcepts": [
        "지수부등식",
        "부등식의성질"
      ],
      "skill": [
        "지수법칙",
        "부등식"
      ],
      "conditions": [
        "부등식"
      ]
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
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "반지름의 길이가 $6$, 넓이 $S$가 $21\\pi < S < 27\\pi$인 부채꼴의 중심각 $\\theta$에 대하여 다음 중 옳지 않은 것은? [4.3점]",
    "choices": [
      "$\\cos\\theta < 0$",
      "$\\sin\\theta\\cos\\theta > 0$",
      "$\\cos\\theta - \\sin\\theta > 0$",
      "$\\sin\\theta\\tan\\theta < 0$",
      "$\\cos\\theta\\tan\\theta < 0$"
    ],
    "answer": "③",
    "solution": "부채꼴의 넓이 $S = \\frac{1}{2}r^2\\theta = \\frac{1}{2}(6^2)\\theta = 18\\theta$이므로\n$$21\\pi < 18\\theta < 27\\pi \\implies \\frac{7}{6}\\pi < \\theta < \\frac{3}{2}\\pi$$\n따라서 $\\theta$는 제$3$사분면의 각이고 $\\sin\\theta < 0$, $\\cos\\theta < 0$, $\\tan\\theta > 0$이다.\n$$\\begin{aligned}\n\\text{① } & \\cos\\theta < 0 \\quad (\\text{참}) \\\\\n\\text{② } & \\sin\\theta\\cos\\theta = (-)(-) > 0 \\quad (\\text{참}) \\\\\n\\text{④ } & \\sin\\theta\\tan\\theta = (-)(+) < 0 \\quad (\\text{참}) \\\\\n\\text{③ } & \\theta = \\frac{5}{4}\\pi\\text{일 때 } \\cos\\theta - \\sin\\theta = 0\\text{이고, } \\frac{7}{6}\\pi < \\theta < \\frac{5}{4}\\pi\\text{이면 } \\cos\\theta - \\sin\\theta < 0\\text{이므로 항상 } >0\\text{이라 할 수 없다.} \\quad (\\text{거짓}) \\\\\n\\text{⑤ } & \\cos\\theta\\tan\\theta = (-)(+) < 0 \\quad (\\text{참})\n\\end{aligned}$$\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 넓이 부등식으로 중심각 범위를 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=6",
        "중심각 범위 7π/6 < θ < 3π/2 표기"
      ],
      "reason": "부채꼴의 넓이 공식과 중심각 범위를 시각적으로 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부채꼴 넓이 조건에서 사분면을 추론하고 두 음수 삼각함수의 차의 부호가 일정하지 않음을 가려내야 한다.",
    "primaryMethod": "넓이 부등식 $21\\pi<18\\theta<27\\pi$로 $\\theta$가 제3사분면임($\\frac{7}{6}\\pi<\\theta<\\frac{3}{2}\\pi$)을 밝힌 뒤 항상 성립하지 않는 부호 식을 판별한다.",
    "decisiveStep": "$\\theta\\in(\\frac{7}{6}\\pi, \\frac{3}{2}\\pi)$에서 $\\cos\\theta-\\sin\\theta$의 부호는 $\\frac{5}{4}\\pi$를 경계로 바뀐다.",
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
      "subject": "수학I",
      "unit": [
        "부채꼴",
        "삼각함수"
      ],
      "coreConcepts": [
        "부채꼴",
        "사분면"
      ],
      "skill": [
        "부등식",
        "사분면"
      ],
      "conditions": [
        "부등식",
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
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "지수방정식 $4^x - 2^{x+3} + k = 3$이 서로 다른 두 실근을 갖도록 하는 모든 자연수 $k$의 개수는? [4.3점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$t = 2^x$ ($t > 0$)이라 치환하면 주어진 방정식은\n$$t^2 - 8t + (k - 3) = 0$$\n원래 방정식이 서로 다른 두 실근 $x$를 가지려면 이 이차방정식이 서로 다른 두 **양의** 실근 $t$를 가져야 한다.\n1. 판별식: $\\frac{D}{4} = (-4)^2 - (k - 3) > 0 \\implies 19 - k > 0 \\implies k < 19$\n2. 두 근의 합: $8 > 0$ (항상 성립)\n3. 두 근의 곱: $k - 3 > 0 \\implies k > 3$\n\n\n따라서 $3 < k < 19$이고 자연수 $k$는 $4, 5, \\dots, 18$의 $15$개이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "지수 치환 시 $t>0$ 조건을 반영해 이차방정식의 두 양근 조건을 모두 적용해야 한다.",
    "primaryMethod": "$t=2^x>0$으로 치환해 이차방정식 $t^2-8t+(k-3)=0$이 서로 다른 두 양근을 가질 조건(판별식, 합, 곱)을 연립한다.",
    "decisiveStep": "$D/4=19-k>0$과 곱 $k-3>0$에서 $3<k<19$를 얻어 자연수 $15$개를 센다.",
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
      "subject": "수학I",
      "unit": [
        "지수방정식",
        "이차방정식"
      ],
      "coreConcepts": [
        "지수방정식",
        "근과계수의관계"
      ],
      "skill": [
        "치환",
        "판별식"
      ],
      "conditions": [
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
      "H15-M1-03"
    ],
    "content": "$x < 0$에서 함수 $y = a^x$의 그래프가 함수 $y = b^x$의 그래프보다 항상 위쪽에 있을 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은? (단, $a > 0, b > 0, a \\ne 1, b \\ne 1$) [4.5점]\n\n\n<보기>\nㄱ. $a > 1$이면 $b > 1$이다.\nㄴ. $0 < a < 1$이면 $b > 1$이다.\nㄷ. $0 < b < 1$이면 $a^2 < b^2$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$x < 0$에서 $a^x > b^x$가 성립하므로 $x = -1$을 대입하면 $a^{-1} > b^{-1}$, 즉 $\\frac{1}{a} > \\frac{1}{b}$이고 $a > 0, b > 0$이므로\n$$0 < a < b$$\n이다.\n- ㄱ. $a > 1$이면 $1 < a < b$이므로 $b > 1$이다. (참)\n- ㄴ. $0 < a < 1$일 때 $a < b < 1$인 경우도 조건을 만족하므로 반드시 $b > 1$인 것은 아니다. (거짓)\n- ㄷ. $0 < a < b$이므로 양변을 제곱하면 $a^2 < b^2$이다. (참)\n\n\n따라서 옳은 것은 ㄱ, ㄷ이며 정답은 ③이다.",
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
    "difficultyReason": "음수 영역에서의 지수함수 그래프 상하 관계가 밑의 역순 대소 $0<a<b$와 동치임을 판별해야 한다.",
    "primaryMethod": "$x=-1$ 대입으로 $a^{-1}>b^{-1}$, 즉 $0<a<b$를 얻어 각 보기의 대소 관계를 판별한다.",
    "decisiveStep": "$x<0$에서 $a^x>b^x\\iff 0<a<b$",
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
      "subject": "수학I",
      "unit": [
        "지수함수",
        "그래프"
      ],
      "coreConcepts": [
        "지수함수",
        "대소비교"
      ],
      "skill": [
        "대소비교",
        "부등식의성질"
      ],
      "conditions": [
        "밑",
        "양수"
      ]
    },
    "hold": "DIRECT_BINDING_GAP: PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding이 없음 (H2-M1-RPM-013, RPM_PRIMARY_MIGRATION_GAP)",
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
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "함수 $y = a\\cos b(x - c\\pi) + d$의 최댓값이 $5$, 최솟값이 $-1$, 주기가 $\\frac{3}{2}\\pi$이고 $x = \\frac{\\pi}{4}$에서 최댓값을 가질 때, $3ab + 4cd$의 값은? (단, $a > 0$, $b > 0$, $0 < c < 1$) [4.5점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "①",
    "solution": "$a > 0$이므로\n$$\\begin{aligned}\na &= \\frac{5 - (-1)}{2} = 3, \\quad d = \\frac{5 + (-1)}{2} = 2\n\\end{aligned}$$\n$b > 0$이고 주기가 $\\frac{3}{2}\\pi$이므로\n$$\\frac{2\\pi}{b} = \\frac{3}{2}\\pi \\implies b = \\frac{4}{3}$$\n$x = \\frac{\\pi}{4}$에서 최댓값을 가지므로 $\\cos b\\left(\\frac{\\pi}{4} - c\\pi\\right) = 1$, 즉 $\\frac{4}{3}\\left(\\frac{1}{4} - c\\right)\\pi = 2n\\pi$ ($n$은 정수)이다.\n$$\\frac{1}{4} - c = \\frac{3}{2}n \\implies c = \\frac{1}{4} - \\frac{3}{2}n$$\n$0 < c < 1$을 만족하는 정수는 $n = 0$뿐이므로 $c = \\frac{1}{4}$이다.\n따라서\n$$3ab + 4cd = 3(3)\\left(\\frac{4}{3}\\right) + 4\\left(\\frac{1}{4}\\right)(2) = 12 + 2 = 14$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "코사인 함수의 진폭·중심선·주기·평행이동 네 파라미터를 주어진 조건에서 순서대로 결정해야 한다.",
    "primaryMethod": "최댓값·최솟값으로 $a=3, d=2$, 주기로 $b=\\frac{4}{3}$을 구한 뒤 최댓값 지점 $x=\\frac{\\pi}{4}$와 $0<c<1$로 $c=\\frac{1}{4}$을 확정한다.",
    "decisiveStep": "$a=3, b=\\frac{4}{3}, c=\\frac{1}{4}, d=2$를 구해 $3ab+4cd=14$를 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "그래프"
      ],
      "coreConcepts": [
        "최댓값",
        "주기"
      ],
      "skill": [
        "평행이동",
        "대입"
      ],
      "conditions": [
        "양수",
        "열린구간"
      ]
    },
    "hold": "DIRECT_BINDING_GAP: PT/TPL은 ACTIVE이나 exact curriculum+L1+L2 binding이 없음 (H2-M1-RPM-039, RPM_PRIMARY_MIGRATION_GAP)",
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
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "$1 \\le x \\le 27$에서 함수 $y = 2^{\\log_3 x} x^{\\log_3 2} - 2 \\cdot 2^{\\log_3 9x}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $\\sqrt{M - m}$의 값은? [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "④",
    "solution": "로그의 성질 $x^{\\log_3 2} = 2^{\\log_3 x}$와 $\\log_3 9x = 2 + \\log_3 x$를 이용하면\n$$\\begin{aligned}\ny &= \\left(2^{\\log_3 x}\\right)^2 - 2 \\cdot 2^{2 + \\log_3 x} \\\\\n&= \\left(2^{\\log_3 x}\\right)^2 - 8 \\cdot 2^{\\log_3 x}\n\\end{aligned}$$\n$t = 2^{\\log_3 x}$라 두면 $1 \\le x \\le 27$에서 $0 \\le \\log_3 x \\le 3$이므로 $1 \\le t \\le 8$이다.\n$$y = t^2 - 8t = (t - 4)^2 - 16$$\n구간 $1 \\le t \\le 8$에서\n- $t = 4$일 때 최솟값 $m = -16$\n- $y(1) = -7$, $y(8) = 0$이므로 최댓값 $M = 0$\n\n\n따라서 $M - m = 0 - (-16) = 16$이므로 $\\sqrt{M - m} = \\sqrt{16} = 4$이고 정답은 ④이다.",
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
    "difficultyReason": "밑과 진수의 로그 교환 성질($a^{\\log_b c}=c^{\\log_b a}$)과 치환 범위 산출 후 이차함수 최대·최소를 결합해야 한다.",
    "primaryMethod": "$x^{\\log_3 2}=2^{\\log_3 x}$로 항을 통일하고 $t=2^{\\log_3 x}\\in[1,8]$ 치환 후 이차함수 $t^2-8t$의 최댓값과 최솟값을 구한다.",
    "decisiveStep": "$t\\in[1,8]$에서 $m=-16, M=0$을 얻어 $\\sqrt{M-m}=4$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "이차함수"
      ],
      "coreConcepts": [
        "로그",
        "최댓값"
      ],
      "skill": [
        "치환",
        "이차함수"
      ],
      "conditions": [
        "닫힌구간"
      ]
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
      "H15-M1-01-EXPONENT"
    ],
    "content": "[단답형 1] $3^{\\frac{5}{4}} \\div 9^{\\frac{1}{4}}$의 값을 $\\sqrt[n]{a}$ 기호를 사용하여 나타내시오. [4점]",
    "choices": [],
    "answer": "$\\sqrt[4]{27}$",
    "solution": "$$\\begin{aligned}\n3^{\\frac{5}{4}} \\div 9^{\\frac{1}{4}}\n&= 3^{\\frac{5}{4}} \\div \\left(3^2\\right)^{\\frac{1}{4}} \\\\\n&= 3^{\\frac{5}{4}} \\div 3^{\\frac{2}{4}} \\\\\n&= 3^{\\frac{5}{4} - \\frac{2}{4}} = 3^{\\frac{3}{4}} = \\sqrt[4]{3^3} = \\sqrt[4]{27}\n\\end{aligned}$$",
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
    "difficultyReason": "유리수 지수의 나눗셈과 거듭제곱근 기호 변환을 직접 적용하는 기초 단답형이다.",
    "primaryMethod": "밑을 $3$으로 통일해 지수법칙으로 $3^{\\frac{3}{4}}$을 구한 뒤 거듭제곱근 기호 $\\sqrt[4]{27}$로 바꾼다.",
    "decisiveStep": "$3^{\\frac{3}{4}} = \\sqrt[4]{3^3} = \\sqrt[4]{27}$",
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
      "subject": "수학I",
      "unit": [
        "지수",
        "거듭제곱근"
      ],
      "coreConcepts": [
        "지수법칙",
        "거듭제곱근"
      ],
      "skill": [
        "지수법칙",
        "대입"
      ],
      "conditions": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (H2-M1-RPM-003)",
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
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "[단답형 2] $0 < x \\le 2\\pi$일 때, 방정식 $\\tan x - \\sqrt{2}\\sin x = 0$의 모든 해의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$5\\pi$",
    "solution": "$\\tan x = \\frac{\\sin x}{\\cos x}$ ($\\cos x \\ne 0$)이므로\n$$\\begin{aligned}\n\\frac{\\sin x}{\\cos x} - \\sqrt{2}\\sin x &= 0 \\\\\n\\sin x\\left(\\frac{1}{\\cos x} - \\sqrt{2}\\right) &= 0\n\\end{aligned}$$\n1. $\\sin x = 0$: $0 < x \\le 2\\pi$에서 $x = \\pi, 2\\pi$\n2. $\\cos x = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$: $0 < x \\le 2\\pi$에서 $x = \\frac{\\pi}{4}, \\frac{7}{4}\\pi$\n\n\n따라서 모든 해의 합은\n$$\\pi + 2\\pi + \\frac{\\pi}{4} + \\frac{7}{4}\\pi = 3\\pi + 2\\pi = 5\\pi$$",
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
    "difficultyReason": "$\\sin x$를 약분하지 않고 공통인수로 묶어 두 경우의 해를 빠짐없이 구해야 하는 단답형이다.",
    "primaryMethod": "$\\tan x=\\frac{\\sin x}{\\cos x}$로 고쳐 $\\sin x$로 인수분해한 뒤 $\\sin x=0$과 $\\cos x=\\frac{\\sqrt{2}}{2}$의 해를 모두 합한다.",
    "decisiveStep": "$x=\\pi, 2\\pi, \\frac{\\pi}{4}, \\frac{7}{4}\\pi$의 합 $5\\pi$를 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각방정식",
        "삼각함수의상호관계"
      ],
      "coreConcepts": [
        "삼각방정식",
        "인수분해"
      ],
      "skill": [
        "인수분해",
        "대칭성"
      ],
      "conditions": [
        "구간"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (H2-M1-RPM-036)",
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
      "H15-M1-02-LOGARITHM"
    ],
    "content": "[단답형 3] 다음 조건을 만족시키는 양수 $x$에 대하여 $12\\log x$의 값을 구하시오. [5점]\n\n\n(가) $1 < \\log x < 2$\n(나) $\\log 50x^2 - \\log \\frac{\\sqrt[3]{x^2}}{2}$의 값이 정수이다.",
    "choices": [],
    "answer": "$18$",
    "solution": "조건 (나)의 식을 간단히 정리하면\n$$\\begin{aligned}\n\\log 50x^2 - \\log \\frac{x^{\\frac{2}{3}}}{2}\n&= (\\log 50 + 2\\log x) - \\left(\\frac{2}{3}\\log x - \\log 2\\right) \\\\\n&= \\log(50 \\times 2) + \\left(2 - \\frac{2}{3}\\right)\\log x \\\\\n&= 2 + \\frac{4}{3}\\log x\n\\end{aligned}$$\n조건 (가) $1 < \\log x < 2$에서\n$$\\frac{4}{3} < \\frac{4}{3}\\log x < \\frac{8}{3} \\implies \\frac{10}{3} < 2 + \\frac{4}{3}\\log x < \\frac{14}{3}$$\n즉 $3.33\\dots < 2 + \\frac{4}{3}\\log x < 4.66\\dots$이므로 이 식의 값이 정수이려면 $4$뿐이다.\n$$2 + \\frac{4}{3}\\log x = 4 \\implies \\frac{4}{3}\\log x = 2 \\implies \\log x = \\frac{3}{2}$$\n따라서 $12\\log x = 12 \\times \\frac{3}{2} = 18$이다.",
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
    "difficultyReason": "상용로그 식을 하나의 $\\log x$ 일차식으로 정리하고 열린구간에서 유일한 정수를 특정해야 한다.",
    "primaryMethod": "로그의 성질로 식을 $2+\\frac{4}{3}\\log x$로 정리한 뒤 $1<\\log x<2$ 범위 안의 유일한 정수값 $4$를 대입해 $\\log x$를 구한다.",
    "decisiveStep": "$\\frac{10}{3} < 2+\\frac{4}{3}\\log x < \\frac{14}{3}$에서 정수값이 $4$뿐이므로 $\\log x = \\frac{3}{2}$이다.",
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
      "subject": "수학I",
      "unit": [
        "로그",
        "상용로그"
      ],
      "coreConcepts": [
        "상용로그",
        "정수"
      ],
      "skill": [
        "부등식",
        "일차방정식"
      ],
      "conditions": [
        "열린구간",
        "정수"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (H2-M1-RPM-011)",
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
      "H15-M1-02-LOGARITHM"
    ],
    "content": "[단답형 4] 다음 조건을 만족시키는 $1$이 아닌 양수 $k$에 대하여 $k^4$의 값을 구하시오. (단, $a, b, c$는 $0$이 아닌 실수이다.) [6점]\n\n\n(가) $3^a = k^b = 5^c$\n(나) $\\log b = \\log(4ac) - \\log(a + 3c)$",
    "choices": [],
    "answer": "$135$",
    "solution": "조건 (나)에서 진수가 양수이므로\n$$b = \\frac{4ac}{a + 3c} \\implies \\frac{1}{b} = \\frac{a + 3c}{4ac} = \\frac{1}{4c} + \\frac{3}{4a}$$\n조건 (가)에서 $3^a = k^b = 5^c = T$ ($T > 0, T \\ne 1$)이라 두면\n$$\\frac{1}{a} = \\log_T 3, \\quad \\frac{1}{b} = \\log_T k, \\quad \\frac{1}{c} = \\log_T 5$$\n이를 역수 관계식에 대입하면\n$$\\begin{aligned}\n\\log_T k &= \\frac{1}{4}\\log_T 5 + \\frac{3}{4}\\log_T 3 \\\\\n&= \\log_T\\left(5 \\cdot 3^3\\right)^{\\frac{1}{4}} \\\\\n&= \\log_T 135^{\\frac{1}{4}}\n\\end{aligned}$$\n따라서 $k = 135^{\\frac{1}{4}}$이므로 $k^4 = 135$이다.",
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
    "difficultyReason": "로그 방정식을 지수 역수 관계식으로 변형한 뒤 지수 연립식에 로그 밑변환을 적용해야 한다.",
    "primaryMethod": "조건 (나)에서 역수 관계 $\\frac{1}{b}=\\frac{1}{4c}+\\frac{3}{4a}$를 만들고 조건 (가)를 공통값 $T$의 로그로 바꾸어 대입한다.",
    "decisiveStep": "$\\log_T k = \\frac{1}{4}\\log_T 5 + \\frac{3}{4}\\log_T 3$에서 $k^4 = 5\\cdot 27 = 135$를 얻는다.",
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
      "subject": "수학I",
      "unit": [
        "로그",
        "지수"
      ],
      "coreConcepts": [
        "밑변환",
        "역수"
      ],
      "skill": [
        "역수",
        "밑변환"
      ],
      "conditions": [
        "실수",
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
    "variationType": "CONDITION",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "[서술형 1] $0 \\le x \\le 2\\pi$일 때, 부등식 $\\tan x \\le 1$의 해를 그래프를 활용하여 구하시오. [5점]",
    "choices": [],
    "answer": "$0 \\le x \\le \\frac{\\pi}{4}$ 또는 $\\frac{\\pi}{2} < x \\le \\frac{5}{4}\\pi$ 또는 $\\frac{3}{2}\\pi < x \\le 2\\pi$",
    "solution": "$0 \\le x \\le 2\\pi$에서 방정식 $\\tan x = 1$의 해는 제$1$사분면과 제$3$사분면에서\n$$x = \\frac{\\pi}{4}, \\quad x = \\pi + \\frac{\\pi}{4} = \\frac{5}{4}\\pi$$\n이다. 또한 함수 $y = \\tan x$의 점근선은 $x = \\frac{\\pi}{2}$, $x = \\frac{3}{2}\\pi$이다.\n그래프에서 $y = \\tan x$가 직선 $y = 1$보다 아래쪽에 있거나 만나는 구간을 찾으면\n$$0 \\le x \\le \\frac{\\pi}{4} \\text{ 또는 } \\frac{\\pi}{2} < x \\le \\frac{5}{4}\\pi \\text{ 또는 } \\frac{3}{2}\\pi < x \\le 2\\pi$$",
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
        "수평선 y=1 교점 x=π/4, 5π/4 표기"
      ],
      "reason": "점근선 경계와 y=1 아래쪽 구간을 그래프로 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "탄젠트 그래프의 점근선 불연속점을 열린 경계로 처리하고 세 구간을 모두 누락 없이 써야 하는 서술형이다.",
    "primaryMethod": "$\\tan x=1$의 두 해 $\\frac{\\pi}{4}, \\frac{5}{4}\\pi$와 점근선 $x=\\frac{\\pi}{2}, \\frac{3}{2}\\pi$를 기준으로 세 구간을 나누어 부등식 해를 구한다.",
    "decisiveStep": "점근선 제외($x\\ne\\frac{\\pi}{2}, \\frac{3}{2}\\pi$)와 경계 등호 포함을 구분해 세 구간을 적는다.",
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
      "subject": "수학I",
      "unit": [
        "삼각부등식",
        "그래프"
      ],
      "coreConcepts": [
        "삼각부등식",
        "점근선"
      ],
      "skill": [
        "그래프",
        "경우분류"
      ],
      "conditions": [
        "닫힌구간"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (H2-M1-RPM-035)",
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
      "H15-M1-02-LOGARITHM"
    ],
    "content": "[서술형 2] 특수 필름을 한 장 통과할 때마다 빛의 밝기가 $4\\%$씩 감소한다고 한다. (1) 처음 밝기가 $A\\,\\mathrm{lx}$일 때 $n$장을 통과한 후의 밝기 $I_n$을 구하는 식을 세우고, (2) 처음 밝기가 $400\\,\\mathrm{lx}$인 빛이 $10$장을 통과했을 때의 밝기를 구하시오. (단, $\\log 2 = 0.3010$, $\\log 9.6 = 0.9823$, $\\log 2.66 = 0.425$로 계산하고, 밝기는 $1\\,\\mathrm{lx}$ 단위로 반올림하여 나타내시오.) [5점]",
    "choices": [],
    "answer": "(1) $I_n = A(0.96)^n$, (2) $266\\,\\mathrm{lx}$",
    "solution": "(1) 한 장을 통과할 때마다 직전 밝기의 $96\\%$, 즉 $0.96$배가 되므로 $n$장 통과 후 밝기는\n$$I_n = A(0.96)^n\\,\\mathrm{lx}$$\n(2) $A = 400$, $n = 10$을 대입하면 $I_{10} = 400(0.96)^{10}$이다. 양변에 상용로그를 취하면\n$$\\begin{aligned}\n\\log I_{10} &= \\log 400 + 10\\log 0.96 \\\\\n&= (2 + 2\\log 2) + 10(\\log 9.6 - 1) \\\\\n&= (2 + 0.6020) + 10(0.9823 - 1) \\\\\n&= 2.6020 - 0.1770 = 2.4250\n\\end{aligned}$$\n한편 $\\log 266 = 2 + \\log 2.66 = 2 + 0.425 = 2.425$이므로 $I_{10} \\approx 266\\,\\mathrm{lx}$이다.",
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
    "difficultyReason": "지수감쇠 식 수립과 상용로그 정수·소수 부분 계산을 통해 근삿값을 복원해야 하는 서술형 문항이다.",
    "primaryMethod": "매회 $4\\%$ 감소 식 $I_n=A(0.96)^n$을 세운 뒤 상용로그 $\\log I_{10}=2.4250$을 $\\log 2.66+2$와 비교한다.",
    "decisiveStep": "$\\log I_{10}=2.6020-0.1770=2.4250=\\log 266$에서 $266\\,\\mathrm{lx}$를 얻는다.",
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
      "subject": "수학I",
      "unit": [
        "로그",
        "상용로그"
      ],
      "coreConcepts": [
        "상용로그",
        "지수감쇠"
      ],
      "skill": [
        "대입",
        "지수법칙"
      ],
      "conditions": [
        "비율"
      ]
    },
    "hold": "RPM_ONLY: 현재 ACTIVE에 안전한 대응 machine key가 확정되지 않음 (H2-M1-RPM-011)",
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
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "[서술형 3] $a > 1$일 때, 두 곡선 $y = a^{x-1}$과 $y = \\log_a(x-1)$이 직선 $y = -x + 4$와 만나는 점을 각각 $A, B$라 하자. 원점 $O(0, 0)$을 꼭짓점으로 하는 삼각형 $OAB$에서 $\\overline{AB} = 2\\sqrt{2}$일 때, 상수 $a$와 삼각형 $OAB$의 넓이 $S$에 대하여 $25S$의 값을 구하시오. [8점]",
    "choices": [],
    "answer": "$a = \\frac{25}{4},\\; 25S = 100$",
    "solution": "직선 $y=x-1$에 대한 대칭은 $(x,y)\\mapsto(y+1,x-1)$이다. $y=a^{x-1}$ 위의 점을 이렇게 옮기면 $y=\\log_a(x-1)$ 위의 점이 되므로 두 곡선은 이 직선에 대하여 대칭이다.\n직선 $y = -x + 4$는 대칭축 $y = x - 1$과 수직이므로 두 직선의 교점 $M$이 선분 $AB$의 중점이다.\n$$-x + 4 = x - 1 \\implies 2x = 5 \\implies x = \\frac{5}{2}, \\; y = \\frac{3}{2}$$\n따라서 $M\\left(\\frac{5}{2}, \\frac{3}{2}\\right)$이다. $\\overline{AB} = 2\\sqrt{2}$이고 직선 $AB$의 기울기가 $-1$이므로 두 점 $A, B$의 $x$좌표는 $\\frac{5}{2} \\pm 1$, 즉 $\\frac{3}{2}$과 $\\frac{7}{2}$이다.\n$a > 1$일 때 $y = a^{x-1}$은 $x > 1$에서 $y > 1$이므로 $A\\left(\\frac{3}{2}, \\frac{5}{2}\\right)$, $B\\left(\\frac{7}{2}, \\frac{1}{2}\\right)$이다.\n점 $A$가 $y = a^{x-1}$ 위의 점이므로\n$$\\frac{5}{2} = a^{\\frac{3}{2} - 1} = a^{\\frac{1}{2}} \\implies a = \\frac{25}{4}$$\n삼각형 $OAB$의 넓이 $S$는\n$$S = \\frac{1}{2}\\left|\\frac{3}{2}\\cdot\\frac{1}{2} - \\frac{5}{2}\\cdot\\frac{7}{2}\\right| = \\frac{1}{2}\\left|\\frac{3 - 35}{4}\\right| = 4$$\n따라서 $a = \\frac{25}{4}$, $25S = 100$이다.",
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
        "수직 직선 y=-x+4와 교점 A, B (직각 표식)",
        "삼각형 OAB 표시"
      ],
      "reason": "대칭축 y=x-1과 직선 y=-x+4의 수직 관계 및 삼각형 OAB 구조를 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수·로그함수의 대칭축 $y=x-1$을 찾아 중점과 기울기 $-1$ 거리로 두 교점을 확정하고 넓이까지 구해야 하는 최고난도 서술형이다.",
    "primaryMethod": "두 곡선의 대칭축 $y=x-1$과 직선 $y=-x+4$의 교점 $M(\\frac{5}{2},\\frac{3}{2})$을 중점으로 하여 $A, B$ 좌표를 구하고 $a$와 넓이 $S$를 계산한다.",
    "decisiveStep": "$A(\\frac{3}{2},\\frac{5}{2}), B(\\frac{7}{2},\\frac{1}{2})$에서 $a=\\frac{25}{4}$와 $S=4$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "로그함수"
      ],
      "coreConcepts": [
        "대칭이동",
        "넓이"
      ],
      "skill": [
        "교점",
        "중점"
      ],
      "conditions": [
        "기울기",
        "밑"
      ]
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
