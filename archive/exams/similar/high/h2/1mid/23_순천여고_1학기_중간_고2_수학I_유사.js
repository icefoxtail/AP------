window.examTitle = "23_순천여고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_순천여고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_순천여고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_순천여고_1학기_중간_고2_수학I.js",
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "반지름의 길이가 $6$이고, 중심각의 크기가 $\\frac{\\pi}{3}$인 부채꼴의 넓이는? [3.6점]",
    "choices": [
      "$\\pi$",
      "$2\\pi$",
      "$3\\pi$",
      "$6\\pi$",
      "$12\\pi$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned}\nr &= 6, \\quad \\theta = \\frac{\\pi}{3} \\\\\nS &= \\frac{1}{2} r^2 \\theta \\\\\n  &= \\frac{1}{2} \\cdot 6^2 \\cdot \\frac{\\pi}{3} \\\\\n  &= 18 \\cdot \\frac{\\pi}{3} \\\\\n  &= 6\\pi\n\\end{aligned}$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "부채꼴의 반지름과 중심각으로 넓이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=6",
        "중심각 θ=π/3",
        "넓이 S=6π 표기"
      ],
      "reason": "부채꼴의 넓이 공식 S=(1/2)r^2θ의 대응 요소를 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호도법 부채꼴 넓이 공식에 두 수치를 직접 대입하는 단일 단계 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴의 넓이 공식 $S=\\frac{1}{2}r^2\\theta$에 반지름 $r=6$과 중심각 $\\theta=\\frac{\\pi}{3}$을 대입해 넓이를 계산한다.",
    "decisiveStep": "$S=\\frac{1}{2}\\cdot 6^2\\cdot \\frac{\\pi}{3}=6\\pi$",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "H2-M1-RPM-030 (DIRECT_ACTIVE): 호도법 부채꼴 넓이 공식 직접 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "호도법",
        "부채꼴"
      ],
      "coreConcepts": [
        "호도법",
        "넓이"
      ],
      "skill": [
        "대입"
      ],
      "conditions": [
        "부채꼴",
        "호도법"
      ]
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
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$\\left(3^{\\sqrt{2}}\\right)^{\\sqrt{2}} + 3^{\\frac{3}{2}} \\times \\frac{1}{\\sqrt{3}}$의 값은? [3.6점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$18$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned}\n\\left(3^{\\sqrt{2}}\\right)^{\\sqrt{2}} + 3^{\\frac{3}{2}} \\times \\frac{1}{\\sqrt{3}}\n&= 3^{\\sqrt{2}\\cdot\\sqrt{2}} + 3^{\\frac{3}{2}} \\cdot 3^{-\\frac{1}{2}} \\\\\n&= 3^2 + 3^{\\frac{3}{2}-\\frac{1}{2}} \\\\\n&= 9 + 3^1 \\\\\n&= 12\n\\end{aligned}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "실수 지수 및 유리수 지수법칙을 바로 적용해 두 항을 합산하는 기본 계산 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱의 거듭제곱과 유리수 지수법칙을 적용해 $\\left(3^{\\sqrt{2}}\\right)^{\\sqrt{2}}$과 $3^{\\frac{3}{2}}\\cdot 3^{-\\frac{1}{2}}$을 각각 간단히 한다.",
    "decisiveStep": "$3^{\\sqrt{2}\\cdot\\sqrt{2}}=3^2=9,\\quad 3^{\\frac{3}{2}-\\frac{1}{2}}=3$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "H2-M1-RPM-005 (FAMILY_ACTIVE): 실수·유리수 지수법칙을 이용한 지수식 계산"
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
        "지수법칙"
      ],
      "skill": [
        "대입"
      ],
      "conditions": [
        "실수"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$1$이 아닌 두 양수 $a, b$에 대하여 $4\\log a = 7\\log b$일 때, $12\\log_a b$의 값은? [3.7점]",
    "choices": [
      "$\\frac{7}{4}$",
      "$\\frac{48}{7}$",
      "$\\frac{28}{3}$",
      "$21$",
      "$48$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\n4\\log a &= 7\\log b \\\\\n\\frac{\\log b}{\\log a} &= \\frac{4}{7} \\\\\n\\log_a b &= \\frac{\\log b}{\\log a} = \\frac{4}{7} \\\\\n12\\log_a b &= 12 \\cdot \\frac{4}{7} = \\frac{48}{7}\n\\end{aligned}$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "상용로그의 비를 로그의 밑 변환 공식에 바로 연결하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 등식 $4\\log a = 7\\log b$에서 $\\frac{\\log b}{\\log a}$의 비를 구한 뒤 로그의 밑 변환 공식을 적용한다.",
    "decisiveStep": "$\\log_a b = \\frac{\\log b}{\\log a} = \\frac{4}{7}$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 상용로그 비례식과 밑 변환 공식 적용"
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
        "밑변환",
        "상용로그"
      ],
      "skill": [
        "대입",
        "비례식"
      ],
      "conditions": [
        "양수"
      ]
    },
    "hold": ""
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
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-01",
    "subUnitKey": "H15-M1-01-EXPONENT",
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "다음 중 옳은 것은? [3.7점]",
    "choices": [
      "$-64$의 세제곱근 중 실수인 것은 $2$개이다.",
      "$81$의 네제곱근 중 실수인 것은 $1$개이다.",
      "$-81$의 네제곱근 중 실수인 것은 $1$개이다.",
      "$125$의 세제곱근 중 실수인 것은 $3$개이다.",
      "$-125$의 세제곱근 중 실수인 것은 $1$개이다."
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned}\n\\text{① } x^3 = -64 &\\implies x = -4 \\quad (1\\text{개}) \\\\\n\\text{② } x^4 = 81 &\\implies x = \\pm 3 \\quad (2\\text{개}) \\\\\n\\text{③ } x^4 = -81 &\\implies \\text{실수해 없음} \\quad (0\\text{개}) \\\\\n\\text{④ } x^3 = 125 &\\implies x = 5 \\quad (1\\text{개}) \\\\\n\\text{⑤ } x^3 = -125 &\\implies x = -5 \\quad (1\\text{개})\n\\end{aligned}$$\n따라서 옳은 것은 ⑤이다.",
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
    "difficultyReason": "거듭제곱근의 실수 개수 판정 기준을 각 선지에 직접 적용하는 개념 확인 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근 방정식 $x^n=a$의 실수해 개수를 $n$의 홀짝성과 $a$의 부호로 판정한다.",
    "decisiveStep": "홀수 제곱근의 실수 개수는 항상 $1$개이고, 짝수 제곱근은 양수에서 $2$개, 음수에서 $0$개이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-001 (RPM_ONLY): 거듭제곱근 실근 개수 판정으로 ACTIVE 대응 키 미확정"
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
        "실근"
      ],
      "skill": [
        "분류"
      ],
      "conditions": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-001 (거듭제곱근 > n제곱근)에 확정된 ACTIVE machine key 없음"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "방정식 $\\log_2 (x+2) + \\log_2 (x-1) = 2$의 해를 $\\alpha$라 할 때, $5^\\alpha$의 값은? [3.8점]",
    "choices": [
      "$\\frac{1}{125}$",
      "$\\frac{1}{25}$",
      "$5$",
      "$25$",
      "$125$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned}\n\\text{진수 조건: } x+2 > 0, \\; x-1 > 0 &\\implies x > 1 \\\\\n\\log_2 (x+2)(x-1) &= 2 \\\\\n(x+2)(x-1) &= 2^2 = 4 \\\\\nx^2 + x - 6 &= 0 \\\\\n(x-2)(x+3) &= 0\n\\end{aligned}$$\n$x > 1$이므로 $\\alpha = 2$이다.\n$$5^\\alpha = 5^2 = 25$$\n따라서 정답은 ④이다.",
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
    "difficultyReason": "로그의 성질로 이차방정식을 세운 뒤 진수 조건으로 무연근을 걸러내는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "진수 조건 $x>1$을 확인한 뒤 로그의 합을 곱으로 묶어 이차방정식 $(x+2)(x-1)=4$를 푼다.",
    "decisiveStep": "$(x-2)(x+3)=0$에서 진수 조건 $x>1$로 $\\alpha=2$를 선택한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
      "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER",
      "why": "H2-M1-RPM-023 (DIRECT_ACTIVE): 진수 조건 확인 후 로그방정식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "로그방정식"
      ],
      "coreConcepts": [
        "로그방정식",
        "로그"
      ],
      "skill": [
        "대입",
        "진수조건"
      ],
      "conditions": [
        "진수조건"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "$\\sin(-120^\\circ) - \\cos\\left(\\frac{5\\pi}{6}\\right) + \\tan\\left(-\\frac{5\\pi}{4}\\right)$의 값은? [3.8점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$-\\sqrt{3}-1$",
      "$\\sqrt{3}-1$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned}\n\\sin(-120^\\circ) &= -\\sin 120^\\circ = -\\frac{\\sqrt{3}}{2} \\\\\n\\cos\\left(\\frac{5\\pi}{6}\\right) &= \\cos\\left(\\pi - \\frac{\\pi}{6}\\right) = -\\cos\\frac{\\pi}{6} = -\\frac{\\sqrt{3}}{2} \\\\\n\\tan\\left(-\\frac{5\\pi}{4}\\right) &= -\\tan\\left(\\pi + \\frac{\\pi}{4}\\right) = -\\tan\\frac{\\pi}{4} = -1 \\\\\n\\text{주어진 식} &= -\\frac{\\sqrt{3}}{2} - \\left(-\\frac{\\sqrt{3}}{2}\\right) + (-1) = -1\n\\end{aligned}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "육십분법과 호도법, 음각이 섞인 특수각 삼각함수 값을 정확히 환산해 계산해야 한다.",
    "level": "중",
    "primaryMethod": "음각 공식과 사분면 부호 판정으로 각 특수각의 삼각함숫값을 구해 대수적으로 합산한다.",
    "decisiveStep": "$-\\frac{\\sqrt{3}}{2} - \\left(-\\frac{\\sqrt{3}}{2}\\right) - 1 = -1$",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-033 (RPM_ONLY): 음각·보각·사분면 성질을 이용한 특수각 삼각함수 계산으로 ACTIVE 대응 키 미확정"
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
        "삼각함수",
        "삼각함수의성질"
      ],
      "skill": [
        "대입",
        "사분면"
      ],
      "conditions": [
        "삼각비",
        "삼각함수"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-033 (삼각함수의 성질 > 주기·대칭)에 확정된 ACTIVE machine key 없음"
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
    "subUnitKey": "",
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03"
    ],
    "content": "정의역이 $\\{x \\mid -2 \\le x \\le 2\\}$인 함수\n$$f(x) = 2 \\times \\left(\\frac{a}{a+3}\\right)^x$$\n의 최댓값이 $32$일 때, 상수 $a$의 값은? (단, $a > 0$) [3.9점]",
    "choices": [
      "$1$",
      "$\\frac{3}{2}$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$a > 0$이므로 밑 $r = \\frac{a}{a+3}$은 $0 < r < 1$을 만족한다.\n따라서 $f(x) = 2r^x$는 감소함수이고, 구간 $[-2, 2]$에서 최댓값은 $x = -2$일 때 갖는다.\n$$\\begin{aligned}\nf(-2) = 2r^{-2} &= 32 \\\\\nr^{-2} &= 16 \\\\\nr^2 &= \\frac{1}{16} \\\\\nr &= \\frac{1}{4} \\quad (r > 0) \\\\\n\\frac{a}{a+3} &= \\frac{1}{4} \\\\\n4a &= a + 3 \\\\\n3a &= 3 \\\\\na &= 1\n\\end{aligned}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "미지수가 포함된 밑의 범위를 $0$과 $1$ 사이로 판정한 뒤 감소함수의 최댓값 조건을 적용해야 한다.",
    "level": "중",
    "primaryMethod": "$a>0$ 조건으로 밑 $\\frac{a}{a+3}\\in(0,1)$임을 파악해 구간의 왼쪽 끝점 $x=-2$에서 최댓값 식을 세운다.",
    "decisiveStep": "$2\\left(\\frac{a}{a+3}\\right)^{-2}=32$에서 $\\frac{a}{a+3}=\\frac{1}{4}$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "H2-M1-RPM-019 (FAMILY_BINDING_GAP): 감소하는 지수함수의 구간 왼쪽 끝점 최댓값 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "최댓값"
      ],
      "coreConcepts": [
        "최댓값",
        "증가감소"
      ],
      "skill": [
        "대입"
      ],
      "conditions": [
        "양수",
        "구간"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-019 (FAMILY_BINDING_GAP) - exact curriculum+L1+L2 binding 누락 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "소리의 세기가 $I\\text{ W/m}^2$일 때, 소리의 크기 $D\\text{ dB}$는\n$$D = k\\log\\frac{I}{10^{-12}}\\ (k\\text{는 상수})$$\n와 같이 정한다고 한다. 조용한 실내의 소리의 세기가 $10^{-10}\\text{ W/m}^2$일 때, 소리의 크기는 $20\\text{ dB}$이다. 지하철 소음의 소리의 세기가 $10^{-4}\\text{ W/m}^2$일 때 지하철 소음의 크기는 조용한 실내의 소리의 크기의 몇 배인가? [3.9점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned}\n20 &= k\\log\\frac{10^{-10}}{10^{-12}} = k\\log 10^2 = 2k \\implies k = 10 \\\\\nD_{\\text{지하철}} &= 10\\log\\frac{10^{-4}}{10^{-12}} = 10\\log 10^8 = 80 \\\\\n\\frac{D_{\\text{지하철}}}{D_{\\text{실내}}} &= \\frac{80}{20} = 4\n\\end{aligned}$$\n따라서 정답은 ③이다.",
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
    "difficultyReason": "실생활 로그 공식에 두 상황을 차례로 대입해 상수를 결정하고 비를 구하는 기본 응용 문항이다.",
    "level": "중",
    "primaryMethod": "첫 번째 조건 $I=10^{-10}, D=20$으로 비례상수 $k=10$을 구한 뒤 $I=10^{-4}$일 때의 값을 계산해 비를 구한다.",
    "decisiveStep": "$k=10$을 구하고 $D_{\\text{지하철}}=80$을 얻어 비 $\\frac{80}{20}=4$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-011 (RPM_ONLY): 상용로그 실생활 활용 문항으로 ACTIVE 대응 키 미확정"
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
        "상용로그"
      ],
      "skill": [
        "대입",
        "비례식"
      ],
      "conditions": [
        "조건"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-011 (상용로그 > 상용로그표·자릿수)에 확정된 ACTIVE machine key 없음"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "두 실수 $a, b$에 대하여 $2^a = 5^b = 1000$이 성립할 때, $\\frac{1}{a} + \\frac{1}{b}$의 값은? (단, $ab \\ne 0$) [3.9점]",
    "choices": [
      "$-\\frac{1}{3}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\n2^a &= 1000 \\implies a = \\log_2 1000 \\implies \\frac{1}{a} = \\log_{1000} 2 \\\\\n5^b &= 1000 \\implies b = \\log_5 1000 \\implies \\frac{1}{b} = \\log_{1000} 5 \\\\\n\\frac{1}{a} + \\frac{1}{b} &= \\log_{1000} 2 + \\log_{1000} 5 \\\\\n&= \\log_{1000} (2 \\cdot 5) = \\log_{10^3} 10 = \\frac{1}{3}\n\\end{aligned}$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "역수 지수 $\\frac{1}{a}, \\frac{1}{b}$의 합을 밑 변환을 통해 하나의 로그로 합치는 전형적 중위 문항이다.",
    "level": "중",
    "primaryMethod": "지수식을 로그로 바꾼 뒤 역수 관계 $\\frac{1}{\\log_c d}=\\log_d c$를 이용해 밑을 $1000$으로 통일한다.",
    "decisiveStep": "$\\frac{1}{a}+\\frac{1}{b}=\\log_{1000}2+\\log_{1000}5=\\log_{10^3}10=\\frac{1}{3}$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "H2-M1-RPM-010 (FAMILY_ACTIVE): 지수 등식을 로그 역수·밑 변환으로 통일해 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그"
      ],
      "coreConcepts": [
        "밑변환",
        "로그"
      ],
      "skill": [
        "역수",
        "대입"
      ],
      "conditions": [
        "실수"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "부등식 $\\log_{\\frac{1}{3}} (x-2) + \\log_{\\frac{1}{3}} (x+4) > \\log_{\\frac{1}{3}} 9 - 1$을 만족시키는 해가 $\\alpha < x < \\beta$일 때, $\\beta - \\alpha$의 값은? [4점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\n\\text{진수 조건: } x-2 > 0, \\; x+4 > 0 &\\implies x > 2 \\\\\n\\log_{\\frac{1}{3}} 9 - 1 &= -2 - 1 = -3 = \\log_{\\frac{1}{3}} 27 \\\\\n\\log_{\\frac{1}{3}} (x-2)(x+4) &> \\log_{\\frac{1}{3}} 27\n\\end{aligned}$$\n밑이 $\\frac{1}{3}$으로 $0 < \\frac{1}{3} < 1$이므로 부등호 방향이 바뀐다.\n$$\\begin{aligned}\n(x-2)(x+4) &< 27 \\\\\nx^2 + 2x - 35 &< 0 \\\\\n(x+7)(x-5) &< 0 \\\\\n-7 < x &< 5\n\\end{aligned}$$\n진수 조건 $x > 2$와의 교집합은 $2 < x < 5$이므로 $\\alpha = 2$, $\\beta = 5$이다.\n$$\\beta - \\alpha = 5 - 2 = 3$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "로그의 밑 조건에 따른 부등호 반전, 상수항의 로그 변환, 진수 조건 교집합을 모두 챙겨야 한다.",
    "level": "중",
    "primaryMethod": "진수 조건 $x>2$를 먼저 구하고 밑이 $\\frac{1}{3}$인 로그부등식의 부등호 방향을 반전시켜 이차부등식을 푼다.",
    "decisiveStep": "$(x+7)(x-5)<0$과 진수 조건 $x>2$를 연립해 $2<x<5$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "H2-M1-RPM-025 (DIRECT_ACTIVE): 진수 조건과 밑의 범위를 반영한 로그부등식 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "로그부등식"
      ],
      "coreConcepts": [
        "로그부등식",
        "밑"
      ],
      "skill": [
        "연립부등식",
        "진수조건"
      ],
      "conditions": [
        "진수조건"
      ]
    },
    "hold": ""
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
    "subUnitKey": "",
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03"
    ],
    "content": "모든 실수 $x$에 대하여 이차부등식\n$$\\frac{x^2 - 2\\times 2^k x + 5\\times 2^k + 24}{10^{-8}} > 0$$\n이 항상 성립하도록 하는 실수 $k$의 값의 범위는? [4점]",
    "choices": [
      "$k < 3$",
      "$0 < k < 3$",
      "$-3 < k < 8$",
      "$k > 3$",
      "$k < 8$"
    ],
    "answer": "①",
    "solution": "분모 $10^{-8} > 0$이므로 모든 실수 $x$에 대하여 분자 $x^2 - 2\\cdot 2^k x + 5\\cdot 2^k + 24 > 0$이 성립해야 한다.\n이차방정식 $x^2 - 2\\cdot 2^k x + 5\\cdot 2^k + 24 = 0$의 판별식 $D$가 $D < 0$이어야 하므로\n$$\\begin{aligned}\n\\frac{D}{4} = (2^k)^2 - (5\\cdot 2^k + 24) &< 0 \\\\\n(2^k)^2 - 5\\cdot 2^k - 24 &< 0 \\\\\n(2^k - 8)(2^k + 3) &< 0\n\\end{aligned}$$\n모든 실수 $k$에 대하여 $2^k + 3 > 0$이므로\n$$2^k < 8 = 2^3 \\implies k < 3$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "이차부등식의 절대부등식 조건(판별식)과 지수부등식을 결합해 치환된 인수의 부호를 판별해야 한다.",
    "level": "중",
    "primaryMethod": "분모의 양수성을 확인한 뒤 분자의 이차식이 항상 양수일 판별식 조건 $\\frac{D}{4}<0$을 $2^k$에 대한 이차부등식으로 푼다.",
    "decisiveStep": "$(2^k-8)(2^k+3)<0$에서 $2^k+3>0$이므로 $2^k<8$, 즉 $k<3$이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-018 (RPM_ONLY): 치환을 이용한 지수부등식 항상 성립 조건으로 ACTIVE 대응 키 미확정"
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
        "판별식"
      ],
      "skill": [
        "치환",
        "연립부등식"
      ],
      "conditions": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-018 (지수부등식 > 치환)에 확정된 ACTIVE machine key 없음"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "$1$부터 $8$까지의 자연수를 원소로 가지는 집합 $A$에 대하여 집합 $X$를\n$$X = \\left\\{x \\;\\middle|\\; x = \\sin\\frac{a\\pi}{9},\\; a \\in A\\right\\}$$\n라 하자. 집합 $X$의 원소의 개수는? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$8$"
    ],
    "answer": "③",
    "solution": "$A = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$의 원소를 대입하면 $\\sin(\\pi - t) = \\sin t$에 의하여\n$$\\begin{aligned}\n\\sin\\frac{8\\pi}{9} &= \\sin\\frac{\\pi}{9} \\\\\n\\sin\\frac{7\\pi}{9} &= \\sin\\frac{2\\pi}{9} \\\\\n\\sin\\frac{6\\pi}{9} &= \\sin\\frac{3\\pi}{9} \\\\\n\\sin\\frac{5\\pi}{9} &= \\sin\\frac{4\\pi}{9}\n\\end{aligned}$$\n$0 < \\frac{\\pi}{9} < \\frac{2\\pi}{9} < \\frac{3\\pi}{9} < \\frac{4\\pi}{9} < \\frac{\\pi}{2}$에서 $\\sin t$는 증가함수이므로 네 값 $\\sin\\frac{\\pi}{9}, \\sin\\frac{2\\pi}{9}, \\sin\\frac{3\\pi}{9}, \\sin\\frac{4\\pi}{9}$는 모두 서로 다르다.\n따라서 집합 $X$의 원소의 개수는 $4$이다. 정답은 ③이다.",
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
    "difficultyReason": "사인함수의 $\\pi$ 대칭성과 제1사분면 단조성을 함께 적용해 중복 원소를 가려내야 한다.",
    "level": "중",
    "primaryMethod": "사인의 대칭성 $\\sin(\\pi-t)=\\sin t$로 같은 값들을 짝지어 묶고, 예각 구간 $(0,\\frac{\\pi}{2})$에서의 단조증가로 서로 다름을 확인한다.",
    "decisiveStep": "$\\sin\\frac{(9-a)\\pi}{9}=\\sin\\frac{a\\pi}{9}$이므로 $a=1,2,3,4$의 $4$개 값만 남는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-033 (RPM_ONLY): 사인함수의 대칭성과 주기를 이용한 원소 개수 판정으로 ACTIVE 대응 키 미확정"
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
        "대칭성",
        "원소의개수"
      ],
      "skill": [
        "대칭성",
        "개수"
      ],
      "conditions": [
        "자연수"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-033 (삼각함수의 성질 > 주기·대칭)에 확정된 ACTIVE machine key 없음"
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
    "subUnitKey": "",
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04"
    ],
    "content": "함수 $f(x) = \\log_3 x$에 대하여 함수 $y = f(x)$의 그래프를 $x$축에 대하여 대칭이동시킨 후 $y$축의 방향으로 $m$만큼 평행이동시키면 함수 $y = g(x)$의 그래프가 된다. 두 함수 $y = f(x)$의 그래프와 $y = g(x)$의 그래프가 직선 $y = 3$에 대하여 대칭일 때, 상수 $m$의 값은? [4.1점]",
    "choices": [
      "$-6$",
      "$-3$",
      "$0$",
      "$3$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned}\ny &= \\log_3 x \\xrightarrow{x\\text{축 대칭}} y = -\\log_3 x \\xrightarrow{y\\text{축 방향으로 } m} g(x) = -\\log_3 x + m\n\\end{aligned}$$\n한편 $y = \\log_3 x$를 직선 $y = 3$에 대하여 대칭이동하면 $y$ 대신 $6 - y$를 대입하므로\n$$\\begin{aligned}\n6 - y &= \\log_3 x \\\\\ny &= -\\log_3 x + 6\n\\end{aligned}$$\n두 식이 일치해야 하므로 $m = 6$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "두 그래프의 직선 $y=c$에 대한 대칭 조건을 도형의 이동 식으로 정확히 변환해 비교해야 한다.",
    "level": "중",
    "primaryMethod": "$x$축 대칭과 $y$축 평행이동으로 $g(x)=-\\log_3 x + m$을 구한 뒤, $y=\\log_3 x$를 직선 $y=3$에 대칭이동한 식과 계수를 비교한다.",
    "decisiveStep": "$6-y=\\log_3 x$에서 $y=-\\log_3 x + 6$을 얻어 $m=6$을 결정한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "H2-M1-RPM-022 (DIRECT_BINDING_GAP): 로그함수 그래프의 대칭이동 및 평행이동"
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
        "대칭이동",
        "평행이동"
      ],
      "skill": [
        "대칭이동",
        "평행이동"
      ],
      "conditions": [
        "대칭이동"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-022 (DIRECT_BINDING_GAP) - exact curriculum+L1+L2 binding 누락 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "$x$에 대한 방정식 $|2^{x+2} - 7| = k$가 한 개의 양의 실근과 한 개의 음의 실근을 갖도록 하는 모든 자연수 $k$의 값의 합은? [4.1점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$15$",
      "$18$"
    ],
    "answer": "④",
    "solution": "$t = 2^{x+2}$라 두면 $t > 0$이고,\n$$\\begin{aligned}\nx > 0 &\\iff 2^{x+2} > 2^2 = 4 \\iff t > 4 \\\\\nx < 0 &\\iff 0 < 2^{x+2} < 4 \\iff 0 < t < 4\n\\end{aligned}$$\n방정식 $|t - 7| = k$의 두 해는 $t = 7 + k$ 또는 $t = 7 - k$이다.\n자연수 $k$에 대하여 $7 + k > 4$는 항상 성립하므로 양의 실근 $1$개를 준다.\n나머지 한 해가 음의 실근이 되려면 $0 < 7 - k < 4$이어야 하므로\n$$3 < k < 7$$\n자연수 $k$는 $4, 5, 6$이고 그 합은 $4 + 5 + 6 = 15$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "지수 치환 시 $x$의 부호 조건을 $t$와 $y$절편 경계값 $4$의 범위로 옮겨 절댓값 방정식을 분류해야 한다.",
    "level": "중",
    "primaryMethod": "$t=2^{x+2}$로 치환해 $x>0$을 $t>4$, $x<0$을 $0<t<4$로 변환한 뒤 $|t-7|=k$의 두 근의 범위를 나눈다.",
    "decisiveStep": "$0 < 7-k < 4$에서 $3 < k < 7$을 얻어 자연수 $k=4, 5, 6$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_EQUATION_SUBSTITUTION",
      "templateKey": "TPL_NESTED_EXPONENTIAL_ROOT_COUNT",
      "why": "H2-M1-RPM-016 (DIRECT_ACTIVE): 치환을 통한 절댓값 지수방정식의 실근 부호 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "지수방정식"
      ],
      "coreConcepts": [
        "지수방정식",
        "절댓값"
      ],
      "skill": [
        "치환",
        "경우분류"
      ],
      "conditions": [
        "실근",
        "자연수"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "$\\log_2 (-x^2 + ax + 4)$의 값이 자연수가 되도록 하는 실수 $x$의 개수가 $5$일 때, 양수 $a$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$\\log_2(-x^2 + ax + 4) = n$ ($n$은 자연수)이라 하면\n$$\\begin{aligned}\n-x^2 + ax + 4 &= 2^n \\\\\nf(x) &= -x^2 + ax + 4 = -\\left(x - \\frac{a}{2}\\right)^2 + \\frac{a^2}{4} + 4\n\\end{aligned}$$\n$2^n$은 $n=1, 2, 3, \\dots$일 때 $2, 4, 8, \\dots$이다.\n위로 볼록한 포물선 $y = f(x)$와 가로선 $y = 2^n$의 교점 개수가 총 $5$개이려면 $y=2$와 $y=4$에서 각각 $2$개씩, $y=8$에서 꼭짓점이 접해 $1$개의 실근이 생겨야 한다.\n$$\\begin{aligned}\n\\frac{a^2}{4} + 4 &= 8 \\\\\n\\frac{a^2}{4} &= 4 \\\\\na^2 &= 16\n\\end{aligned}$$\n$a > 0$이므로 $a = 4$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "자연수 $n$에 따라 변하는 수평선 $y=2^n$과 이차함수의 교점 수 합이 $5$가 되는 접점 높이를 추론해야 한다.",
    "level": "상",
    "primaryMethod": "로그값이 자연수 $n$인 조건을 이차함수 $y=-x^2+ax+4$와 직선 $y=2^n$의 교점 개수로 해석해 꼭짓점의 최댓값을 결정한다.",
    "decisiveStep": "실근 개수가 $2+2+1=5$개이려면 꼭짓점의 $y$좌표 $\\frac{a^2}{4}+4$가 $2^3=8$이어야 한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 이차함수와 상수함수의 교점 개수로 해석한 로그방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "로그방정식"
      ],
      "coreConcepts": [
        "로그",
        "이차함수"
      ],
      "skill": [
        "그래프",
        "이차방정식"
      ],
      "conditions": [
        "자연수",
        "양수"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-04",
    "subUnitKey": "",
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04"
    ],
    "content": "좌표평면 위에 곡선 $y = \\log_{\\frac{1}{3}} x$와 $x$축 위에 서로 다른 세 점 $A(x_1, 0)$, $B(x_2, 0)$, $C(x_3, 0)$이 있다. $\\overline{AB} = \\overline{BC}$일 때, 옳은 것만을 <보기>에서 있는 대로 고른 것은? (단, $1 < x_1 < x_2 < x_3$) [4.2점]\n<보기>\nㄱ. $\\log_{\\frac{1}{3}} (x_2 - x_1) = \\log_{\\frac{1}{3}} (x_3 - x_2)$\nㄴ. $\\log_{\\frac{1}{3}} (x_1 + x_2 + x_3) = \\log_{\\frac{1}{3}} (3x_2)$\nㄷ. $\\log_{\\frac{1}{3}} \\frac{x_2}{x_1} > \\log_{\\frac{1}{3}} \\frac{x_3}{x_2}$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$1 < x_1 < x_2 < x_3$이고 $\\overline{AB} = \\overline{BC}$이므로 $x_2 - x_1 = x_3 - x_2 = d$ ($d > 0$)라 두자.\n$$\\begin{aligned}\n\\text{ㄱ. } x_2 - x_1 = x_3 - x_2 = d > 0 &\\implies \\log_{\\frac{1}{3}}(x_2-x_1)=\\log_{\\frac{1}{3}}(x_3-x_2) \\quad (\\text{참}) \\\\\n\\text{ㄴ. } x_1 + x_2 + x_3 = (x_2-d) + x_2 + (x_2+d) = 3x_2 &\\implies \\log_{\\frac{1}{3}}(x_1+x_2+x_3)=\\log_{\\frac{1}{3}}(3x_2) \\quad (\\text{참}) \\\\\n\\text{ㄷ. } \\frac{x_2}{x_1} = 1 + \\frac{d}{x_1}, \\; \\frac{x_3}{x_2} = 1 + \\frac{d}{x_2}, \\; x_1 < x_2 &\\implies \\frac{x_2}{x_1} > \\frac{x_3}{x_2}\n\\end{aligned}$$\n밑 $\\frac{1}{3}$은 $0 < \\frac{1}{3} < 1$이므로 로그함수는 감소함수이다. 따라서\n$$\\log_{\\frac{1}{3}} \\frac{x_2}{x_1} < \\log_{\\frac{1}{3}} \\frac{x_3}{x_2}$$\n이므로 ㄷ은 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이며 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "로그곡선과 x축 위 세 점의 등간격 조건을 판별하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "감소곡선 y=log_(1/3)(x)",
        "x축 위 세 점 A(x_1,0), B(x_2,0), C(x_3,0) 등간격 d 표시"
      ],
      "reason": "x축 위 세 점의 등간격 조건과 로그함수의 감소 성질을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등차 관계식과 분수식 $1+\\frac{d}{x}$의 대소 비교, 감소 로그함수의 부등호 방향 판정을 결합한 합답형 문항이다.",
    "level": "중",
    "primaryMethod": "등간격 조건 $x_2-x_1=x_3-x_2=d$로 세 진수를 정리한 뒤 감소하는 로그함수 $y=\\log_{\\frac{1}{3}} x$의 대소 성질을 적용한다.",
    "decisiveStep": "$\\frac{x_2}{x_1}=1+\\frac{d}{x_1}>1+\\frac{d}{x_2}=\\frac{x_3}{x_2}$이지만 밑이 $\\frac{1}{3}$이어서 로그값의 부등호가 반전된다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "H2-M1-RPM-021 (DIRECT_BINDING_GAP): 감소하는 로그함수 그래프의 성질 및 대소 판정"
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
        "대소비교"
      ],
      "skill": [
        "부등식의성질",
        "대입"
      ],
      "conditions": [
        "부등식"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-021 (DIRECT_BINDING_GAP) - exact curriculum+L1+L2 binding 누락 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$1$보다 크고 $70$보다 작은 두 자연수 $a, b$에 대하여 $\\frac{\\log\\sqrt{b}}{\\log a} = \\frac{\\log a}{\\log\\sqrt{b}}$를 만족시키는 순서쌍 $(a, b)$의 개수는? [4.3점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$1 < a < 70$, $1 < b < 70$인 자연수이므로 $\\log a > 0$, $\\log\\sqrt{b} > 0$이다.\n$$\\begin{aligned}\n\\frac{\\log\\sqrt{b}}{\\log a} &= \\frac{\\log a}{\\log\\sqrt{b}} \\\\\n(\\log\\sqrt{b})^2 &= (\\log a)^2 \\\\\n\\log\\sqrt{b} &= \\log a \\quad (\\log a > 0, \\; \\log\\sqrt{b} > 0) \\\\\n\\sqrt{b} &= a \\implies b = a^2\n\\end{aligned}$$\n$1 < a < 70$이고 $1 < a^2 < 70$을 만족하는 자연수 $a$는\n$$a = 2, 3, 4, 5, 6, 7, 8$$\n의 $7$개이고, 각 $a$마다 $b = a^2$이 유일하게 정해지므로 순서쌍은 $7$개이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "제곱 등식에서 양수 조건으로 부호를 확정한 뒤 $b=a^2<70$ 범위를 만족하는 순서쌍을 빠짐없이 세어야 한다.",
    "level": "중",
    "primaryMethod": "주어진 분수 등식에서 $a, b > 1$에 따른 로그의 양수성을 이용해 $\\log\\sqrt{b}=\\log a$로 정리한 뒤 $b=a^2<70$인 자연수 $a$를 센다.",
    "decisiveStep": "$\\log\\sqrt{b}=\\log a$에서 $b=a^2$을 얻고 $a^2<70$인 자연수 $a=2,\\dots,8$을 찾는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "H2-M1-RPM-009 (DIRECT_ACTIVE): 로그의 성질을 이용한 등식 정리 및 자연수 순서쌍 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그"
      ],
      "coreConcepts": [
        "로그방정식",
        "순서쌍"
      ],
      "skill": [
        "대입",
        "개수"
      ],
      "conditions": [
        "자연수",
        "조건"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "선분 $AB$를 지름으로 하는 반원이 있다. 선분 $AB$의 중점을 $O$라 하고, 호 $AB$ 위의 점 $P$에 대하여 선분 $AP$의 중점 $Q$에서 선분 $AB$에 내린 수선의 발을 $R$이라 하자. $\\angle PAB = 30^\\circ$이고 $\\log_3 (\\overline{AR} \\times \\overline{OR}) = \\frac{5}{3}$일 때, 삼각형 $PAB$의 넓이는 $k\\sqrt[6]{3}$이다. 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$24$",
      "$32$"
    ],
    "answer": "④",
    "solution": "$AB$가 반원의 지름이므로 $\\angle APB = 90^\\circ$이고, $\\angle PAB = 30^\\circ$이다.\n$\\overline{AB} = L$이라 두면\n$$\\begin{aligned}\n\\overline{AP} &= L\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}L, \\quad \\overline{BP} = L\\sin 30^\\circ = \\frac{1}{2}L \\\\\n\\overline{AQ} &= \\frac{1}{2}\\overline{AP} = \\frac{\\sqrt{3}}{4}L \\\\\n\\overline{AR} &= \\overline{AQ}\\cos 30^\\circ = \\frac{\\sqrt{3}}{4}L \\cdot \\frac{\\sqrt{3}}{2} = \\frac{3}{8}L \\\\\n\\overline{OR} &= \\overline{AO} - \\overline{AR} = \\frac{1}{2}L - \\frac{3}{8}L = \\frac{1}{8}L\n\\end{aligned}$$\n조건에서\n$$\\begin{aligned}\n\\log_3(\\overline{AR} \\times \\overline{OR}) = \\log_3\\left(\\frac{3}{64}L^2\\right) &= \\frac{5}{3} \\\\\n\\frac{3}{64}L^2 &= 3^{\\frac{5}{3}} \\\\\nL^2 &= 64 \\cdot 3^{\\frac{2}{3}}\n\\end{aligned}$$\n따라서 삼각형 $PAB$의 넓이 $S$는\n$$\\begin{aligned}\nS = \\frac{1}{2}\\overline{AP}\\cdot\\overline{BP} &= \\frac{1}{2} \\cdot \\frac{\\sqrt{3}}{2}L \\cdot \\frac{1}{2}L \\\\\n&= \\frac{\\sqrt{3}}{8}L^2 \\\\\n&= \\frac{3^{\\frac{1}{2}}}{8} \\cdot 64 \\cdot 3^{\\frac{2}{3}} \\\\\n&= 8 \\cdot 3^{\\frac{7}{6}} = 24\\sqrt[6]{3}\n\\end{aligned}$$\n그러므로 $k = 24$이고 정답은 ④이다.",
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
        "지름 AB=L 반원",
        "직각삼각형 APB (∠APB=90°, ∠PAB=30°)",
        "중점 Q와 수선의 발 R (직각삼각형 AQR)"
      ],
      "reason": "원주각 ∠APB=90°와 30°-60°-90° 직각삼각형 비로 선분 길이를 구한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 성질, 특수각 직각삼각형의 길이 비, 로그의 정의 및 유리수 지수 계산을 모두 결합해야 한다.",
    "level": "상",
    "primaryMethod": "직각삼각형 $PAB$의 변의 비($30^\\circ$-$60^\\circ$-$90^\\circ$)로 $\\overline{AR}=\\frac{3}{8}L$, $\\overline{OR}=\\frac{1}{8}L$을 나타낸 뒤 로그 식에서 $L^2$을 구해 넓이를 계산한다.",
    "decisiveStep": "$\\frac{3}{64}L^2=3^{\\frac{5}{3}}$에서 $L^2=64\\cdot 3^{\\frac{2}{3}}$을 얻어 $S=\\frac{\\sqrt{3}}{8}L^2=24\\sqrt[6]{3}$으로 정리한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "로그와 지수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "H2-M1-RPM-007 (RPM_ONLY): 도형 선분 길이에 로그와 지수 관계를 결합한 문항으로 ACTIVE 대응 키 미확정"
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
        "지수법칙"
      ],
      "skill": [
        "삼각비",
        "거듭제곱"
      ],
      "conditions": [
        "반원",
        "중점"
      ]
    },
    "hold": "RPM_ONLY: H2-M1-RPM-007 (로그의 뜻 > 로그와 지수 관계)에 확정된 ACTIVE machine key 없음",
    "image": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사/q18-problem.svg",
    "problemPlanRef": "archive/exams/similar/high/h2/1mid/23_순천여고_1학기_중간_고2_수학I_유사_plans/q18-problem.plan.json",
    "solutionImage": "assets/images/23_순천여고_1학기_중간_고2_수학I_유사/q18-solution.svg",
    "solutionImageAlt": "해설 그림. 점 A부터 R까지는 3L/8, 점 R부터 O까지는 L/8이다. 각 구간을 길이 곡선으로 표시했다.",
    "solutionImageSize": "full",
    "solutionPlanRef": "archive/exams/similar/high/h2/1mid/23_순천여고_1학기_중간_고2_수학I_유사_plans/q18-solution.plan.json"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "함수 $f(x) = \\log_2 (x-2) - 1$, $g(x) = \\log_2 |x-2| - 1$에 대하여 곡선 $y = g(x)$와 직선 $y = 2$가 만나는 두 점을 $A(x_1, y_1)$, $B(x_2, y_2)$라 하자. 점 $B$를 지나고 기울기가 $-1$인 직선과 함수 $y = f(x)$의 역함수의 그래프의 교점을 $C$라 할 때, 삼각형 $ABC$의 넓이는? (단, $x_1 < x_2$) [4.4점]",
    "choices": [
      "$32$",
      "$40$",
      "$48$",
      "$56$",
      "$64$"
    ],
    "answer": "⑤",
    "solution": "$g(x) = 2$에서\n$$\\begin{aligned}\n\\log_2|x-2| - 1 &= 2 \\\\\n\\log_2|x-2| &= 3 \\\\\n|x-2| &= 8 \\implies x = -6 \\text{ 또는 } x = 10\n\\end{aligned}$$\n$x_1 < x_2$이므로 $A(-6, 2)$, $B(10, 2)$이고 $\\overline{AB} = 10 - (-6) = 16$이다.\n점 $B(10, 2)$를 지나고 기울기가 $-1$인 직선의 방정식은\n$$y = -(x - 10) + 2 = -x + 12$$\n한편 $y = f(x) = \\log_2(x-2) - 1$의 역함수는 $x$와 $y$를 바꾸어 정리하면\n$$\\begin{aligned}\nx &= \\log_2(y-2) - 1 \\\\\ny &= 2^{x+1} + 2\n\\end{aligned}$$\n교점 $C$의 $x$좌표는\n$$2^{x+1} + 2 = -x + 12 \\iff 2^{x+1} + x - 10 = 0$$\n함수 $h(x) = 2^{x+1} + x - 10$은 실수 전체에서 증가하므로 실근은 유일하며, $x = 2$일 때 $2^3 + 2 - 10 = 0$이므로 $C(2, 10)$이다.\n따라서 삼각형 $ABC$의 넓이는\n$$S = \\frac{1}{2} \\times \\overline{AB} \\times (10 - 2) = \\frac{1}{2} \\times 16 \\times 8 = 64$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 로그곡선과 직선의 교점 조건을 푸는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 g(x)=log_2|x-2|-1",
        "수평선 y=2와 교점 A(-6,2), B(10,2)",
        "B에서 기울기 -1인 직선과 교점"
      ],
      "reason": "대칭선 x=2를 기준으로 두 교점 A, B와 기울기 -1 직선 관계를 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 로그 그래프, 역함수 도출, 초월방정식의 유일해 추론 및 좌표 넓이 계산까지 다단계가 연결된다.",
    "level": "상",
    "primaryMethod": "절댓값 로그함수의 교점 $A, B$와 직선 $y=-x+12$ 및 역함수 $y=2^{x+1}+2$의 유일한 교점 $C(2, 10)$을 찾아 삼각형 넓이를 구한다.",
    "decisiveStep": "$2^{x+1}+x-10=0$의 단조성으로 유일한 교점 $C(2, 10)$을 확정하고 밑변 $16$, 높이 $8$로 넓이 $64$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 절댓값 로그함수·직선·역함수 그래프의 교점과 넓이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "지수함수"
      ],
      "coreConcepts": [
        "역함수",
        "교점"
      ],
      "skill": [
        "연립방정식",
        "넓이"
      ],
      "conditions": [
        "절댓값",
        "기울기"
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
    "conceptClusterKey": "",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH"
    ],
    "content": "정수 $k$에 대하여 함수 $f(x) = 2\\cos\\frac{x}{4} + k$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.5점]\n<보기>\nㄱ. $y = f(x)$의 주기는 $8\\pi$이다.\nㄴ. $y = f(x)$의 치역의 원소 중 정수인 것의 개수는 $5$개이다.\nㄷ. $y = |f(x) - 1|$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m = 3$을 만족시키는 $k$의 값의 곱은 $-2$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned}\n\\text{ㄱ. } &\\text{주기 } T = \\frac{2\\pi}{\\frac{1}{4}} = 8\\pi \\quad (\\text{참}) \\\\\n\\text{ㄴ. } &-2 \\le 2\\cos\\frac{x}{4} \\le 2 \\implies k-2 \\le f(x) \\le k+2\n\\end{aligned}$$\n$k$가 정수이므로 닫힌구간 $[k-2, k+2]$에 속하는 정수는 $k-2, k-1, k, k+1, k+2$의 $5$개이다. (참)\n\n\nㄷ. $u = f(x) - 1$이라 두면 $u$의 범위는 $[k-3, k+1]$이다.\n$k < -1$ 또는 $k > 3$이면 구간이 $0$을 포함하지 않으므로 $M - m = (k+1)-(k-3) = 4$ (또는 그 반대)가 되어 $3$이 될 수 없다.\n$-1 \\le k \\le 3$이면 구간 $[k-3, k+1]$이 $0$을 포함하므로 $m = 0$이고 $M = \\max(|k-3|, |k+1|)$이다.\n$$\\begin{aligned}\nk = -1 &: M = 4 \\\\\nk = 0 &: M = 3 \\quad (M-m=3) \\\\\nk = 1 &: M = 2 \\\\\nk = 2 &: M = 3 \\quad (M-m=3) \\\\\nk = 3 &: M = 4\n\\end{aligned}$$\n따라서 $M - m = 3$을 만족하는 $k$는 $0, 2$이고 그 곱은 $0$이다. (거짓)\n\n\n옳은 것은 ㄱ, ㄴ이므로 정답은 ③이다.",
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
    "difficultyReason": "절댓값이 씌워진 삼각함수의 최댓값과 최솟값 차이를 $k$의 구간별로 나누어 판정해야 하는 고난도 합답형이다.",
    "level": "상",
    "primaryMethod": "주기 공식, 정수 평행이동에서의 치역 정수 개수, 절댓값 치역 $[k-3, k+1]$의 $0$ 포함 여부에 따른 $M-m$ 케이스 분류를 수행한다.",
    "decisiveStep": "$-1\\le k\\le 3$일 때 $m=0$이고 $\\max(|k-3|,|k+1|)=3$인 정수는 $k=0, 2$여서 곱이 $0$이다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "기본 그래프",
      "l4": "sin·cos"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "H2-M1-RPM-037 (DIRECT_BINDING_GAP): 코사인함수 그래프의 주기·치역·절댓값 성질 판정"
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
        "주기",
        "최댓값"
      ],
      "skill": [
        "부등식의성질",
        "경우분류"
      ],
      "conditions": [
        "정수",
        "절댓값"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-037 (DIRECT_BINDING_GAP) - exact curriculum+L1+L2 binding 누락 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "$\\theta$가 제$3$사분면의 각이고 $\\cos\\theta + \\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = \\frac{\\sqrt{7}}{3}$일 때, $\\sqrt{-\\sin\\theta}\\sqrt{-\\cos\\theta}$의 값을 구하시오. (6점)",
    "choices": [],
    "answer": "$\\frac{1}{3}$",
    "solution": "$\\theta$가 제$3$사분면의 각이므로 $\\sin\\theta < 0$, $\\cos\\theta < 0$이다.\n$x = -\\sin\\theta > 0$, $y = -\\cos\\theta > 0$이라 두자.\n$\\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = -\\sin\\theta$이므로 주어진 식은\n$$\\begin{aligned}\n\\cos\\theta - \\sin\\theta &= \\frac{\\sqrt{7}}{3} \\\\\nx - y &= \\frac{\\sqrt{7}}{3}\n\\end{aligned}$$\n또한 $x^2 + y^2 = \\sin^2\\theta + \\cos^2\\theta = 1$이므로\n$$\\begin{aligned}\n(x - y)^2 &= x^2 + y^2 - 2xy \\\\\n\\frac{7}{9} &= 1 - 2xy \\\\\n2xy &= \\frac{2}{9} \\\\\nxy &= \\frac{1}{9}\n\\end{aligned}$$\n$x > 0, y > 0$이므로 구하는 값은\n$$\\sqrt{-\\sin\\theta}\\sqrt{-\\cos\\theta} = \\sqrt{x}\\sqrt{y} = \\sqrt{xy} = \\sqrt{\\frac{1}{9}} = \\frac{1}{3}$$",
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
    "difficultyReason": "제3사분면 부호 판정, 각의 변환, 제곱합 항등식을 차례로 연결하는 서술형 기본 문항이다.",
    "level": "중",
    "primaryMethod": "제3사분면의 부호 조건으로 양수 $x=-\\sin\\theta, y=-\\cos\\theta$를 도입하고 보각 공식 $\\cos(\\frac{\\pi}{2}+\\theta)=-\\sin\\theta$와 $\\sin^2\\theta+\\cos^2\\theta=1$을 연립한다.",
    "decisiveStep": "$x-y=\\frac{\\sqrt{7}}{3}$과 $x^2+y^2=1$에서 $xy=\\frac{1}{9}$을 구해 $\\sqrt{xy}=\\frac{1}{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "H2-M1-RPM-034 (FAMILY_ACTIVE): 제3사분면 부호 조건과 삼각함수 상호관계 활용"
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
        "삼각함수의상호관계",
        "삼각함수의성질"
      ],
      "skill": [
        "사분면",
        "곱셈공식"
      ],
      "conditions": [
        "사분면"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "",
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03"
    ],
    "content": "직선 $y = -2x + k$와 $y$축과의 교점을 $A$라 하고, 직선 $y = -2x + k$가 두 함수 $y = 4^x - 2$, $y = 2^{x+a} + 1$의 그래프와 만나는 점을 각각 $B, C$라 하자. 점 $C$의 $x$좌표가 $3$이고, 점 $A$가 선분 $BC$를 $1:2$로 외분하는 점일 때, 상수 $a, k$의 값을 각각 구하시오. (7점)",
    "choices": [],
    "answer": "$a = -2,\\; k = 9$",
    "solution": "점 $A$는 $y$축 위의 점이므로 $x_A = 0$이고, $x_C = 3$이다.\n점 $A$가 선분 $BC$를 $1:2$로 외분하므로\n$$\\begin{aligned}\nx_A &= \\frac{1 \\cdot x_C - 2 \\cdot x_B}{1 - 2} = 2x_B - x_C \\\\\n0 &= 2x_B - 3 \\implies x_B = \\frac{3}{2}\n\\end{aligned}$$\n점 $B$는 곡선 $y = 4^x - 2$ 위의 점이므로\n$$y_B = 4^{\\frac{3}{2}} - 2 = 8 - 2 = 6$$\n점 $B\\left(\\frac{3}{2}, 6\\right)$이 직선 $y = -2x + k$ 위의 점이므로\n$$6 = -2 \\cdot \\frac{3}{2} + k \\implies k = 9$$\n점 $C$는 직선 $y = -2x + 9$ 위의 점이고 $x_C = 3$이므로\n$$y_C = -2 \\cdot 3 + 9 = 3$$\n점 $C(3, 3)$이 곡선 $y = 2^{x+a} + 1$ 위의 점이므로\n$$\\begin{aligned}\n3 &= 2^{3+a} + 1 \\\\\n2^{3+a} &= 2^1 \\\\\n3 + a &= 1 \\implies a = -2\n\\end{aligned}$$\n따라서 $a = -2$, $k = 9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 두 지수곡선의 교점 외분 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=4^x-2, y=2^(x+a)+1",
        "직선 y=-2x+k와 y절편 A(0,k), 교점 B, C(x=3)",
        "외분비 1:2 표기"
      ],
      "reason": "직선 위의 세 점 A, B, C의 x좌표 비로 B의 좌표를 결정함을 확인한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분의 외분점 좌표 조건과 두 지수함수·일차함수의 교점 좌표를 순차적으로 연결해야 하는 서술형 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "외분점 공식으로 $x_B=\\frac{3}{2}$을 구한 뒤 $B$의 좌표를 $y=4^x-2$와 직선에 대입해 $k=9$를 결정하고 $C(3,3)$으로 $a=-2$를 구한다.",
    "decisiveStep": "$x_A=\\frac{x_C-2x_B}{1-2}=0$에서 $x_B=\\frac{3}{2}$을 얻고 순차 대입으로 $k=9, a=-2$를 확정한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-020 (DIRECT_BINDING_GAP): 직선과 두 지수함수 그래프의 교점 및 외분점 조건"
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
        "그래프",
        "외분"
      ],
      "skill": [
        "연립방정식",
        "대입"
      ],
      "conditions": [
        "외분",
        "교점"
      ]
    },
    "hold": "BINDING_GAP: H2-M1-RPM-020 (DIRECT_BINDING_GAP) - exact curriculum+L1+L2 binding 누락 (RPM_PRIMARY_MIGRATION_GAP)"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "양수 $k$에 대하여 세 함수 $f(x) = \\log_{\\frac{1}{2}} (x+4)$, $g(x) = \\log_4 (x+4)$, $h(x) = \\log_2 (x-k)$가 있다. 두 함수 $y = f(x)$, $y = g(x)$의 그래프의 교점을 $A$, 두 함수 $y = f(x)$, $y = h(x)$의 그래프의 교점을 $B$, 두 함수 $y = g(x)$, $y = h(x)$의 그래프의 교점을 $C$라 하고, 함수 $y = h(x)$의 그래프의 점근선이 두 함수 $y = f(x)$, $y = g(x)$의 그래프와 만나는 점을 각각 $D, E$라 하자. $\\overline{DE} = \\frac{3}{2}\\log_2 6$일 때, 삼각형 $ABC$의 무게중심의 $x$좌표를 구하시오. (7점)",
    "choices": [],
    "answer": "$\\frac{1+\\sqrt{10}}{3}$",
    "solution": "교점 $A$는 $f(x) = g(x)$에서\n$$\\begin{aligned}\n\\log_{\\frac{1}{2}}(x+4) &= \\log_4(x+4) \\\\\n-\\log_2(x+4) &= \\frac{1}{2}\\log_2(x+4) \\\\\n\\log_2(x+4) &= 0 \\implies x+4 = 1 \\implies x_A = -3\n\\end{aligned}$$\n함수 $y = h(x) = \\log_2(x-k)$의 점근선은 직선 $x = k$이므로\n$$\\begin{aligned}\n\\overline{DE} &= |g(k) - f(k)| \\\\\n&= \\left|\\frac{1}{2}\\log_2(k+4) - (-\\log_2(k+4))\\right| \\\\\n&= \\frac{3}{2}\\log_2(k+4)\n\\end{aligned}$$\n($k > 0$이므로 $\\log_2(k+4) > 0$)\n조건 $\\overline{DE} = \\frac{3}{2}\\log_2 6$에서 $k + 4 = 6$, 즉 $k = 2$이다.\n\n\n교점 $B$는 $f(x) = h(x)$에서 ($x > 2$)\n$$\\begin{aligned}\n-\\log_2(x+4) &= \\log_2(x-2) \\\\\n(x+4)(x-2) &= 1 \\\\\nx^2 + 2x - 9 &= 0 \\\\\nx &= -1 \\pm \\sqrt{10}\n\\end{aligned}$$\n$x > 2$이므로 $x_B = -1 + \\sqrt{10}$이다.\n\n\n교점 $C$는 $g(x) = h(x)$에서 ($x > 2$)\n$$\\begin{aligned}\n\\frac{1}{2}\\log_2(x+4) &= \\log_2(x-2) \\\\\nx + 4 &= (x-2)^2 \\\\\nx^2 - 5x &= 0 \\implies x = 0 \\text{ 또는 } x = 5\n\\end{aligned}$$\n$x > 2$이므로 $x_C = 5$이다.\n\n\n따라서 삼각형 $ABC$의 무게중심의 $x$좌표는\n$$\\frac{x_A + x_B + x_C}{3} = \\frac{-3 + (-1 + \\sqrt{10}) + 5}{3} = \\frac{1 + \\sqrt{10}}{3}$$",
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
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 거리 조건으로 미지수 $k$를 정한 뒤, 세 로그방정식을 밑 변환과 정의역 조건($x>2$)으로 모두 해결해야 하는 서술형 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "점근선 $x=k$에서의 세로 선분 길이 $\\overline{DE}$로 $k=2$를 먼저 결정한 뒤, 밑을 $2$로 통일한 로그방정식 세 개를 풀어 $x_A, x_B, x_C$의 평균을 구한다.",
    "decisiveStep": "$\\frac{3}{2}\\log_2(k+4)=\\frac{3}{2}\\log_2 6$에서 $k=2$를 구하고, $x>2$ 조건으로 $x_B=-1+\\sqrt{10}, x_C=5$를 선택한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "H2-M1-RPM-028 (DIRECT_ACTIVE): 세 로그함수 그래프의 교점 및 점근선 거리 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "로그방정식"
      ],
      "coreConcepts": [
        "그래프",
        "점근선",
        "무게중심"
      ],
      "skill": [
        "밑변환",
        "교점"
      ],
      "conditions": [
        "양수",
        "조건"
      ]
    },
    "hold": ""
  }
];
