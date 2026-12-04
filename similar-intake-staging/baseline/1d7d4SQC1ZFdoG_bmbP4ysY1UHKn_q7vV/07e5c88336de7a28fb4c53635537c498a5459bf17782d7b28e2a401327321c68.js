/* 23_제일고_1학기_중간_고2_수학I_유사 */
window.examTitle = "23_제일고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "23_제일고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "23_제일고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/23_제일고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100,
  "generatedAt": "2026-11-20",
  "round": 1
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$\\frac{\\sqrt[3]{375}}{\\sqrt[3]{3}} - \\frac{1}{2}\\log 10000$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned}\n\\frac{\\sqrt[3]{375}}{\\sqrt[3]{3}} - \\frac{1}{2}\\log 10000\n&= \\sqrt[3]{\\frac{375}{3}} - \\frac{1}{2}\\log 10^4 \\\\\n&= \\sqrt[3]{125} - \\frac{1}{2} \\cdot 4 \\\\\n&= 5 - 2 \\\\\n&= 3\n\\end{aligned}$$\n따라서 정답은 ③이다.",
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
    "difficultyReason": "세제곱근 몫 공식과 $10$의 거듭제곱 상용로그 값을 바로 계산하는 기본 연산 문항이다.",
    "level": "하",
    "primaryMethod": "거듭제곱근의 나눗셈 성질로 $\\sqrt[3]{125}=5$를 구하고 상용로그 $\\log 10^4=4$를 계산해 뺄셈한다.",
    "decisiveStep": "$\\sqrt[3]{125} - \\frac{1}{2}\\cdot 4 = 5 - 2 = 3$",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "로그"
      ],
      "coreConcepts": [
        "거듭제곱근",
        "상용로그"
      ],
      "skill": [
        "대입",
        "지수법칙"
      ],
      "conditions": [
        "실수"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$\\log_{x-3}(-x^2+6x)$가 정의되도록 하는 정수 $x$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "로그가 정의되려면 밑과 진수 조건을 모두 만족해야 한다.\n$$\\begin{aligned}\n\\text{밑 조건: } & x - 3 > 0, \\quad x - 3 \\ne 1 \\implies x > 3, \\quad x \\ne 4 \\\\\n\\text{진수 조건: } & -x^2 + 6x > 0 \\implies x(x - 6) < 0 \\implies 0 < x < 6\n\\end{aligned}$$\n두 조건을 동시에 만족하는 $x$의 범위는 $3 < x < 4$ 또는 $4 < x < 6$이므로 정수 $x$는 $5$뿐이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "진수 이차부등식과 밑의 양수·$1$ 아님 조건을 모두 적용해 정수를 걸러내야 한다.",
    "level": "중",
    "primaryMethod": "로그의 밑 조건($x-3>0, x-3\\ne 1$)과 진수 조건($-x^2+6x>0$)의 교집합에서 유일한 정수 $x=5$를 찾는다.",
    "decisiveStep": "$3<x<6$에서 밑이 $1$이 되는 $x=4$를 제외해 $x=5$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 뜻",
      "l4": "밑과 진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_DOMAIN_ELIGIBILITY",
      "templateKey": "TPL_LOG_BASE_ARGUMENT_INTEGER_DOMAIN",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-008, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "부등식"
      ],
      "coreConcepts": [
        "로그",
        "진수조건"
      ],
      "skill": [
        "연립부등식",
        "분류"
      ],
      "conditions": [
        "정수",
        "밑"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "호의 길이가 $2\\pi$, 넓이가 $6\\pi$인 부채꼴의 반지름의 길이는? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned}\nS &= \\frac{1}{2}rl \\\\\n6\\pi &= \\frac{1}{2} \\cdot r \\cdot 2\\pi \\\\\n6\\pi &= r\\pi \\\\\nr &= 6\n\\end{aligned}$$\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "호의 길이와 넓이 공식으로 반지름을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "SECTOR",
      "elements": [
        "반지름 r=6",
        "호의 길이 l=2π",
        "넓이 S=6π 표기"
      ],
      "reason": "부채꼴의 반지름, 호의 길이, 넓이 관계를 시각적으로 확인한다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "호의 길이와 넓이 사이의 부채꼴 공식에 수치를 직접 대입하는 단일 단계 문항이다.",
    "level": "하",
    "primaryMethod": "부채꼴의 넓이 공식 $S=\\frac{1}{2}rl$에 $S=6\\pi$, $l=2\\pi$를 대입해 반지름 $r=6$을 구한다.",
    "decisiveStep": "$6\\pi = \\frac{1}{2}r(2\\pi)$에서 $r=6$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "호도법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RADIAN_SECTOR_GEOMETRY",
      "templateKey": "TPL_SECTOR_RADIUS_FROM_AREA_ARC",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-030, DIRECT_ACTIVE)"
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
        "부채꼴",
        "넓이"
      ],
      "skill": [
        "대입",
        "방정식"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "$\\cos\\theta < 0$, $\\sin\\theta = -\\frac{5}{13}$일 때, $13\\cos\\theta + 24\\tan\\theta$의 값은? [3.8점]",
    "choices": [
      "$-2$",
      "$2$",
      "$10$",
      "$12$",
      "$22$"
    ],
    "answer": "①",
    "solution": "$\\sin\\theta < 0$, $\\cos\\theta < 0$이므로 $\\theta$는 제$3$사분면의 각이다.\n$$\\begin{aligned}\n\\cos\\theta &= -\\sqrt{1 - \\sin^2\\theta} = -\\sqrt{1 - \\frac{25}{169}} = -\\frac{12}{13} \\\\\n\\tan\\theta &= \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{-\\frac{5}{13}}{-\\frac{12}{13}} = \\frac{5}{12} \\\\\n13\\cos\\theta + 24\\tan\\theta &= 13\\left(-\\frac{12}{13}\\right) + 24\\left(\\frac{5}{12}\\right) = -12 + 10 = -2\n\\end{aligned}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "사분면 조건에 따른 삼각함수의 부호와 상호관계를 정확히 적용해야 하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "제3사분면 부호 판정으로 $\\cos\\theta=-\\frac{12}{13}$을 구한 뒤 $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$를 이용해 식의 값을 계산한다.",
    "decisiveStep": "$\\cos\\theta=-\\frac{12}{13}, \\tan\\theta=\\frac{5}{12}$를 대입해 $-12+10=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-032, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "삼각함수의상호관계"
      ],
      "coreConcepts": [
        "삼각함수의상호관계",
        "사분면"
      ],
      "skill": [
        "대입",
        "사분면"
      ],
      "conditions": [
        "부호",
        "사분면"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "방정식 $\\log_3 (x^2 - x - 11) = 1 + \\log_3 (x - 2)$를 만족시키는 실수 $x$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "④",
    "solution": "진수 조건에서 $x - 2 > 0$, $x^2 - x - 11 > 0$이므로 $x > 2$가 필요하다.\n우변을 하나의 로그로 정리하면\n$$\\begin{aligned}\n\\log_3 (x^2 - x - 11) &= \\log_3 3 + \\log_3 (x - 2) = \\log_3 3(x - 2) \\\\\nx^2 - x - 11 &= 3x - 6 \\\\\nx^2 - 4x - 5 &= 0 \\\\\n(x - 5)(x + 1) &= 0\n\\end{aligned}$$\n$x > 2$이므로 $x = 5$이다. ($x=5$일 때 $x^2-x-11=9>0$도 성립한다.)\n따라서 정답은 ④이다.",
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
    "difficultyReason": "상수 $1$을 $\\log_3 3$으로 변환해 방정식을 풀고 진수 조건으로 무연근을 제외해야 한다.",
    "level": "중",
    "primaryMethod": "우변을 $\\log_3 3(x-2)$로 합쳐 진수끼리 같다고 놓은 이차방정식을 푼 뒤 진수 조건 $x>2$로 해를 선택한다.",
    "decisiveStep": "$(x-5)(x+1)=0$에서 진수 조건 $x>2$를 만족하는 $x=5$만 취한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "진수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_EQUATION_DOMAIN",
      "templateKey": "TPL_LOG_EQUATION_ARGUMENT_FILTER",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-023, DIRECT_ACTIVE)"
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
        "진수조건"
      ],
      "skill": [
        "이차방정식",
        "대입"
      ],
      "conditions": [
        "진수조건",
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$\\frac{3^{\\sin\\theta}}{3^{\\cos\\theta}} = 9^{\\cos\\theta}$을 만족시키는 각 $\\theta$에 대하여 $\\tan\\theta$의 값은? [4.1점]",
    "choices": [
      "$\\frac{1}{9}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{2}$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned}\n\\frac{3^{\\sin\\theta}}{3^{\\cos\\theta}} &= 9^{\\cos\\theta} \\\\\n3^{\\sin\\theta - \\cos\\theta} &= 3^{2\\cos\\theta} \\\\\n\\sin\\theta - \\cos\\theta &= 2\\cos\\theta \\\\\n\\sin\\theta &= 3\\cos\\theta\n\\end{aligned}$$\n만약 $\\cos\\theta = 0$이면 $\\sin\\theta = 0$이 되어 $\\sin^2\\theta + \\cos^2\\theta = 1$에 모순이므로 $\\cos\\theta \\ne 0$이다.\n양변을 $\\cos\\theta$로 나누면 $\\tan\\theta = 3$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "지수법칙과 삼각함수의 상호관계를 단순 결합한 기본 문항이다.",
    "level": "중",
    "primaryMethod": "지수법칙으로 양변의 밑을 $3$으로 통일해 지수를 비교한 뒤 $\\frac{\\sin\\theta}{\\cos\\theta}=\\tan\\theta$를 구한다.",
    "decisiveStep": "$\\sin\\theta - \\cos\\theta = 2\\cos\\theta$에서 $\\tan\\theta = 3$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_TRIG_EXPONENT_COMPARE",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-006, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "삼각함수"
      ],
      "coreConcepts": [
        "지수법칙",
        "삼각함수의상호관계"
      ],
      "skill": [
        "지수법칙",
        "대입"
      ],
      "conditions": [
        "실수"
      ]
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "다음 중 바르게 계산한 것의 개수는? [4.3점]\n\n\n<보기>\nㄱ. $\\{(-2)^6\\}^{\\frac{1}{2}} = -8$\nㄴ. $\\sqrt[4]{(-2)^4} + \\sqrt[3]{-2^6} = -2$\nㄷ. $\\sqrt[3]{16} - \\sqrt[3]{27} \\times \\sqrt[3]{2} + 4\\sqrt[3]{2} = 3\\sqrt[3]{2}$\nㄹ. $(\\log_3 4 + \\log_{\\sqrt{3}} 4) \\times \\log_4 27 = 9$",
    "choices": [
      "$0$개",
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned}\n\\text{ㄱ. } &\\{(-2)^6\\}^{\\frac{1}{2}} = 64^{\\frac{1}{2}} = 8 \\ne -8 \\quad (\\text{거짓}) \\\\\n\\text{ㄴ. } &\\sqrt[4]{(-2)^4} + \\sqrt[3]{-2^6} = 2 + (-4) = -2 \\quad (\\text{참}) \\\\\n\\text{ㄷ. } &\\sqrt[3]{16} - \\sqrt[3]{27}\\times\\sqrt[3]{2} + 4\\sqrt[3]{2} = 2\\sqrt[3]{2} - 3\\sqrt[3]{2} + 4\\sqrt[3]{2} = 3\\sqrt[3]{2} \\quad (\\text{참}) \\\\\n\\text{ㄹ. } &(\\log_3 4 + \\log_{\\sqrt{3}} 4)\\times\\log_4 27 = (\\log_3 4 + 2\\log_3 4)\\cdot\\frac{3}{\\log_3 4} = 3\\log_3 4 \\cdot \\frac{3}{\\log_3 4} = 9 \\quad (\\text{참})\n\\end{aligned}$$\n따라서 바르게 계산한 것은 ㄴ, ㄷ, ㄹ의 $3$개이며 정답은 ④이다.",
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
    "difficultyReason": "음수 거듭제곱의 짝수 지수 계산 함정과 세제곱근, 로그 밑변환을 모두 오류 없이 판별해야 한다.",
    "level": "상",
    "primaryMethod": "음수 밑에 대한 유리수 지수 적용 주의점과 짝수·홀수 거듭제곱근 성질, 로그 밑변환을 각 보기별로 검산한다.",
    "decisiveStep": "ㄱ은 $64^{\\frac{1}{2}}=8$로 거짓이고, ㄴ($2-4=-2$), ㄷ($3\\sqrt[3]{2}$), ㄹ($9$)은 참이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-005, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "로그"
      ],
      "coreConcepts": [
        "거듭제곱근",
        "밑변환"
      ],
      "skill": [
        "지수법칙",
        "분류"
      ],
      "conditions": [
        "실수"
      ]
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "양수 $a$에 대하여 $x = a^{\\frac{1}{3}} - a^{-\\frac{1}{3}}$가 방정식 $2x^3 + 6x - 3 = 0$의 실근일 때, $a$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$t = a^{\\frac{1}{3}}$이라 두면 $t > 0$이고 $x = t - t^{-1}$이다.\n$$\\begin{aligned}\nx^3 &= (t - t^{-1})^3 = t^3 - t^{-3} - 3(t - t^{-1}) = a - a^{-1} - 3x \\\\\nx^3 + 3x &= a - a^{-1}\n\\end{aligned}$$\n방정식 $2x^3 + 6x - 3 = 0$에서 $2(x^3 + 3x) = 3$이므로\n$$\\begin{aligned}\n2(a - a^{-1}) &= 3 \\\\\n2a^2 - 3a - 2 &= 0 \\\\\n(2a + 1)(a - 2) &= 0\n\\end{aligned}$$\n$a > 0$이므로 $a = 2$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "유리수 지수의 역수 차를 세제곱 항등식으로 소거해 분수방정식을 이차방정식으로 전환해야 한다.",
    "level": "상",
    "primaryMethod": "$(t-t^{-1})^3+3(t-t^{-1})=t^3-t^{-3}$ 곱셈공식 변형으로 $x^3+3x=a-a^{-1}$을 얻어 $a$의 이차방정식을 푼다.",
    "decisiveStep": "$2(a-a^{-1})=3$을 정리한 $(2a+1)(a-2)=0$에서 양수 $a=2$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-006, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수",
        "다항식"
      ],
      "coreConcepts": [
        "곱셈공식",
        "지수법칙"
      ],
      "skill": [
        "치환",
        "이차방정식"
      ],
      "conditions": [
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$10 < x < 100$인 실수 $x$에 대하여 $\\log\\frac{1}{x}$과 $\\log\\frac{1}{x^4}$의 차가 정수가 되도록 하는 모든 $x$의 값의 곱은? [4.1점]",
    "choices": [
      "$10^{\\frac{7}{3}}$",
      "$10^{\\frac{8}{3}}$",
      "$10^3$",
      "$10^{\\frac{10}{3}}$",
      "$10^4$"
    ],
    "answer": "③",
    "solution": "$t = \\log x$라 두면 $10 < x < 100$에서 $1 < t < 2$이다.\n$$\\log\\frac{1}{x} - \\log\\frac{1}{x^4} = -t - (-4t) = 3t$$\n$1 < t < 2$이므로 $3 < 3t < 6$이다.\n$3t$가 정수이므로 가능한 값은 $3t = 4$ 또는 $3t = 5$, 즉 $t = \\frac{4}{3}, \\frac{5}{3}$이다.\n따라서 모든 $x$의 값의 곱은\n$$10^{\\frac{4}{3}} \\times 10^{\\frac{5}{3}} = 10^{\\frac{4}{3}+\\frac{5}{3}} = 10^3$$\n따라서 정답은 ③이다.",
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
    "difficultyReason": "열린구간 경계 포함 여부를 확인해 정수 조건에 맞는 $t$를 모두 구하고 지수 합으로 곱을 처리해야 한다.",
    "level": "중",
    "primaryMethod": "$t=\\log x$로 치환해 두 로그의 차 $3t$가 열린구간 $(3, 6)$ 안의 정수가 되는 $t$값들을 구한 뒤 $10^t$의 곱을 계산한다.",
    "decisiveStep": "$3<3\\log x<6$에서 $3\\log x=4, 5$를 얻어 $\\sum\\log x=\\frac{4+5}{3}=3$을 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-009, DIRECT_ACTIVE)"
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
        "치환",
        "부등식"
      ],
      "conditions": [
        "열린구간",
        "정수"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$\\log_2 3 = a$, $\\log_3 7 = b$일 때, $\\log_{12} 63$을 두 실수 $a, b$로 나타내면? [4.1점]",
    "choices": [
      "$\\frac{2a+b}{a+2}$",
      "$\\frac{ab+2a}{a+2}$",
      "$\\frac{ab+a}{a+2}$",
      "$\\frac{2ab+a}{a+2}$",
      "$\\frac{ab+2a}{2a+1}$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\n\\log_2 7 &= \\log_2 3 \\cdot \\log_3 7 = ab \\\\\n\\log_{12} 63 &= \\frac{\\log_2 (3^2 \\times 7)}{\\log_2 (2^2 \\times 3)} \\\\\n&= \\frac{2\\log_2 3 + \\log_2 7}{2 + \\log_2 3} \\\\\n&= \\frac{ab + 2a}{a + 2}\n\\end{aligned}$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "서로 다른 밑의 로그를 공통 밑 $2$로 통일하고 진수를 소인수분해해 문자로 표현해야 한다.",
    "level": "중",
    "primaryMethod": "밑 변환 공식으로 $\\log_2 7=ab$를 먼저 구한 뒤 $\\log_{12} 63$의 밑을 $2$로 변환해 소인수분해한다.",
    "decisiveStep": "$\\frac{\\log_2(3^2\\cdot 7)}{\\log_2(2^2\\cdot 3)}=\\frac{2a+ab}{2+a}$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-010, FAMILY_ACTIVE)"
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
        "로그"
      ],
      "skill": [
        "대입",
        "밑변환"
      ],
      "conditions": [
        "실수"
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
    "conceptClusterKey": "",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT"
    ],
    "content": "$2$ 이상의 자연수 $n$에 대하여 $81$의 $n$제곱근이 정수 $a$가 될 때, 모든 $a$의 값의 개수는? [4.3점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$a$가 $81$의 $n$제곱근이므로 $a^n = 81 = 3^4$이다.\n$n \\ge 2$인 자연수이고 $a$는 정수이므로 $|a| = 3^k$ ($k$는 자연수)꼴이어야 하며, $kn = 4$가 성립한다.\n$n \\ge 2$인 $4$의 약수는 $n = 2, 4$뿐이다.\n$$\\begin{aligned}\nn = 2 &: a^2 = 81 \\implies a = \\pm 9 \\\\\nn = 4 &: a^4 = 81 \\implies a = \\pm 3\n\\end{aligned}$$\n따라서 가능한 정수 $a$는 $-9, -3, 3, 9$의 $4$개이고 정답은 ③이다.",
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
    "difficultyReason": "거듭제곱근의 정의를 부정방정식 $a^n=3^4$으로 바꾸고 짝수 지수의 부호 두 가지를 빠뜨리지 않아야 한다.",
    "level": "중",
    "primaryMethod": "$a^n=3^4$에서 $n\\ge 2$인 $4$의 약수 $n=2, 4$로 경우를 나누어 정수해 $a$를 모두 구한다.",
    "decisiveStep": "$n=2$일 때 $a=\\pm 9$, $n=4$일 때 $a=\\pm 3$으로 총 $4$개의 정수를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "실수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_ROOT_INTEGER_FEASIBILITY",
      "templateKey": "TPL_ROOT_INTEGER_EXPONENT_CASE_COUNT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-002, DIRECT_ACTIVE)"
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
        "정수"
      ],
      "skill": [
        "경우분류",
        "개수"
      ],
      "conditions": [
        "자연수",
        "정수"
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
    "conceptClusterKey": "",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM"
    ],
    "content": "$f(x) = \\log_a \\{\\log_x (x+1)\\}$에 대하여 $f(2)+f(3)+\\cdots+f(511)=2$일 때, 상수 $a$의 값은? [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\nf(2)+f(3)+\\cdots+f(511)\n&= \\log_a \\left(\\log_2 3 \\cdot \\log_3 4 \\cdots \\log_{511} 512\\right) \\\\\n&= \\log_a \\left(\\frac{\\log 3}{\\log 2} \\cdot \\frac{\\log 4}{\\log 3} \\cdots \\frac{\\log 512}{\\log 511}\\right) \\\\\n&= \\log_a \\left(\\frac{\\log 512}{\\log 2}\\right) \\\\\n&= \\log_a (\\log_2 512) = \\log_a 9\n\\end{aligned}$$\n조건에서 $\\log_a 9 = 2$이므로 $a^2 = 9$이고, 로그의 밑 조건($a>0, a\\ne 1$)에 의하여 $a = 3$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "로그의 합을 곱으로 전환한 뒤 밑변환 연쇄 약분(망원곱)을 적용해 밑 $a$를 역산해야 한다.",
    "level": "상",
    "primaryMethod": "로그의 합을 진수의 곱으로 바꾼 뒤 밑변환 공식으로 연쇄 약분해 $\\log_a(\\log_2 512)=2$를 푼다.",
    "decisiveStep": "$\\prod_{x=2}^{511}\\log_x(x+1)=\\log_2 512=9$이므로 $a^2=9$에서 $a=3$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_CHANGE_BASE_TELESCOPING",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-010, FAMILY_ACTIVE)"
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
        "로그",
        "밑변환"
      ],
      "skill": [
        "밑변환",
        "방정식"
      ],
      "conditions": [
        "밑"
      ]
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "정의역이 $\\{x \\mid 0 \\le x \\le 24\\}$인 함수 $f(x) = 2\\log_{\\frac{1}{3}}(x+a)$가 최댓값 $-2$, 최솟값 $m$을 갖는다. $a+m$의 값은? (단, $a$는 상수이다.) [4.2점]",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "③",
    "solution": "밑이 $\\frac{1}{3}$으로 $0 < \\frac{1}{3} < 1$이므로 $f(x)$는 정의역에서 감소함수이다.\n따라서 $x = 0$일 때 최댓값 $-2$를 가지므로\n$$\\begin{aligned}\nf(0) = 2\\log_{\\frac{1}{3}} a &= -2 \\\\\n\\log_{\\frac{1}{3}} a &= -1 \\implies a = \\left(\\frac{1}{3}\\right)^{-1} = 3\n\\end{aligned}$$\n최솟값 $m$은 $x = 24$일 때이므로\n$$m = f(24) = 2\\log_{\\frac{1}{3}}(24 + 3) = 2\\log_{\\frac{1}{3}} 27 = 2 \\cdot (-3) = -6$$\n따라서 $a + m = 3 + (-6) = -3$이고 정답은 ③이다.",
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
    "difficultyReason": "감소 로그함수의 닫힌구간 끝점에서 최댓값·최솟값이 결정됨을 이용해 미지수 $a$와 $m$을 차례로 구해야 한다.",
    "level": "중",
    "primaryMethod": "밑 $\\frac{1}{3}$에 따른 감소성을 이용해 왼쪽 끝점 $x=0$에서 $a=3$을 구하고 오른쪽 끝점 $x=24$에서 최솟값 $m=-6$을 구한다.",
    "decisiveStep": "$2\\log_{\\frac{1}{3}}a=-2$에서 $a=3$을 얻고 $f(24)=-6$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_EXTREMUM",
      "templateKey": "TPL_FUNCTION_EXTREMUM_INTERVAL_ENDPOINT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-027, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "최댓값"
      ],
      "coreConcepts": [
        "로그함수",
        "증가감소"
      ],
      "skill": [
        "대입",
        "최댓값"
      ],
      "conditions": [
        "닫힌구간",
        "밑"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "$\\sin\\theta > 0$이고 $\\frac{1+\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{1+\\sin\\theta} = -8$일 때, $\\tan\\theta \\times \\sin\\theta$의 값은? [4.1점]",
    "choices": [
      "$-\\frac{15}{4}$",
      "$-\\frac{\\sqrt{15}}{4}$",
      "$-\\frac{1}{4}$",
      "$\\frac{\\sqrt{15}}{4}$",
      "$\\frac{15}{4}$"
    ],
    "answer": "①",
    "solution": "$s = \\sin\\theta$, $c = \\cos\\theta$라 두면 $s^2 + c^2 = 1$이므로\n$$\\begin{aligned}\n\\frac{1+s}{c} + \\frac{c}{1+s} &= \\frac{(1+s)^2 + c^2}{c(1+s)} \\\\\n&= \\frac{1 + 2s + s^2 + c^2}{c(1+s)} \\\\\n&= \\frac{2 + 2s}{c(1+s)} = \\frac{2}{c}\n\\end{aligned}$$\n조건에서 $\\frac{2}{c} = -8$이므로 $\\cos\\theta = -\\frac{1}{4}$이다.\n$\\sin\\theta > 0$이므로 $\\sin^2\\theta = 1 - \\cos^2\\theta = 1 - \\frac{1}{16} = \\frac{15}{16}$이다.\n따라서\n$$\\tan\\theta \\times \\sin\\theta = \\frac{\\sin\\theta}{\\cos\\theta} \\cdot \\sin\\theta = \\frac{\\sin^2\\theta}{\\cos\\theta} = \\frac{\\frac{15}{16}}{-\\frac{1}{4}} = -\\frac{15}{4}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "분수 삼각식을 통분·약분해 $\\cos\\theta$를 직접 추출한 뒤 구하는 식을 $\\sin^2\\theta/\\cos\\theta$로 정리해야 한다.",
    "level": "상",
    "primaryMethod": "주어진 유리식을 통분하고 $\\sin^2\\theta+\\cos^2\\theta=1$로 분자를 약분해 $\\frac{2}{\\cos\\theta}=-8$을 얻은 뒤 $\\frac{\\sin^2\\theta}{\\cos\\theta}$를 계산한다.",
    "decisiveStep": "$\\frac{2}{\\cos\\theta}=-8$에서 $\\cos\\theta=-\\frac{1}{4}$을 구해 $\\frac{1-\\cos^2\\theta}{\\cos\\theta}=-\\frac{15}{4}$를 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_RATIONAL_IDENTITY_RECOVERY",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-034, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "삼각함수의상호관계"
      ],
      "coreConcepts": [
        "삼각함수의상호관계",
        "삼각함수의성질"
      ],
      "skill": [
        "대입",
        "방정식"
      ],
      "conditions": [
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION"
    ],
    "content": "$\\frac{\\pi}{2} < \\theta < \\pi$이고 각 $\\theta$와 각 $7\\theta$를 나타내는 동경이 일직선 위에 있고 방향이 반대일 때, $\\sin\\left(\\theta - \\frac{7}{12}\\pi\\right)$의 값은? [4.3점]",
    "choices": [
      "$\\frac{1}{2}$",
      "$\\frac{\\sqrt{2}}{2}$",
      "$\\frac{\\sqrt{3}}{2}$",
      "$\\frac{\\sqrt{2}}{3}$",
      "$\\frac{\\sqrt{3}}{3}$"
    ],
    "answer": "②",
    "solution": "두 동경이 일직선 위에 있고 방향이 반대이므로 두 각의 차는 $2n\\pi + \\pi$ ($n$은 정수)꼴이다.\n$$\\begin{aligned}\n7\\theta - \\theta &= 2n\\pi + \\pi \\\\\n6\\theta &= (2n + 1)\\pi \\\\\n\\theta &= \\frac{2n + 1}{6}\\pi\n\\end{aligned}$$\n$\\frac{\\pi}{2} < \\theta < \\pi$에서\n$$\\frac{1}{2} < \\frac{2n+1}{6} < 1 \\implies 3 < 2n+1 < 6$$\n정수 $n$은 $n = 2$뿐이므로 $\\theta = \\frac{5}{6}\\pi$이다.\n따라서\n$$\\sin\\left(\\theta - \\frac{7}{12}\\pi\\right) = \\sin\\left(\\frac{10}{12}\\pi - \\frac{7}{12}\\pi\\right) = \\sin\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}$$\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 동경의 위치 관계를 일반각으로 풀어 계산하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "UNIT_CIRCLE",
      "elements": [
        "제2사분면 각 θ 동경",
        "반대 방향 일직선 위 각 7θ 동경",
        "원점 대칭 표기"
      ],
      "reason": "두 동경이 일직선 위에 있고 방향이 반대인 각의 차가 (2n+1)π임을 확인한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동경의 위치 관계 일반각 식을 세우고 주어진 사분면 범위로 정수 $n$을 유일하게 결정해야 한다.",
    "level": "중",
    "primaryMethod": "반대 방향 동경 조건 $7\\theta-\\theta=(2n+1)\\pi$에서 범위 $\\frac{\\pi}{2}<\\theta<\\pi$에 맞는 $\\theta=\\frac{5}{6}\\pi$를 구해 사인값을 계산한다.",
    "decisiveStep": "$\\theta=\\frac{2n+1}{6}\\pi$ 중 제2사분면 각은 $\\theta=\\frac{5}{6}\\pi$뿐이다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "일반각과 호도법",
      "l4": "일반각"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_GENERAL_ANGLE_DIRECTION",
      "templateKey": "TPL_OPPOSITE_RAYS_GENERAL_ANGLE",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-029, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "호도법"
      ],
      "coreConcepts": [
        "삼각함수의성질",
        "일반각"
      ],
      "skill": [
        "부등식",
        "대입"
      ],
      "conditions": [
        "열린구간",
        "정수"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "함수 $y = -2^x + 8$의 역함수의 그래프와 함수 $y = \\log_2 \\left(x + \\frac{k}{3}\\right) - 4$의 그래프가 제$1$사분면에서 만나도록 하는 모든 자연수 $k$의 개수는? [4.6점]",
    "choices": [
      "$355$",
      "$356$",
      "$357$",
      "$358$",
      "$359$"
    ],
    "answer": "②",
    "solution": "$y = -2^x + 8$을 $x$에 대하여 풀면 $2^x = 8 - y$, $x = \\log_2(8 - y)$이므로 역함수는\n$$f(x) = \\log_2(8 - x)$$\n이다. 제$1$사분면에서는 $x > 0$이고 $f(x) > 0$이어야 하므로 $8 - x > 1$, 즉 $0 < x < 7$이다.\n$f(x)$는 $[0, 7]$에서 연속이고 감소하며, $g(x) = \\log_2\\left(x + \\frac{k}{3}\\right) - 4$는 자연수 $k$에 대하여 $[0, 7]$에서 연속이고 증가한다.\n따라서 두 그래프가 열린구간 $(0, 7)$에서 교점을 가지려면 $f(0) > g(0)$이고 $f(7) < g(7)$이어야 한다.\n$$\\begin{aligned}\nf(0) > g(0) &: \\log_2 8 > \\log_2\\left(\\frac{k}{3}\\right) - 4 \\implies 7 > \\log_2\\left(\\frac{k}{3}\\right) \\implies \\frac{k}{3} < 128 \\implies k < 384 \\\\\nf(7) < g(7) &: 0 < \\log_2\\left(7 + \\frac{k}{3}\\right) - 4 \\implies 7 + \\frac{k}{3} > 16 \\implies \\frac{k}{3} > 9 \\implies k > 27\n\\end{aligned}$$\n따라서 $27 < k < 384$인 자연수 $k$는 $28, 29, \\dots, 383$이므로 개수는 $383 - 28 + 1 = 356$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그함수 그래프의 제1사분면 교점 조건을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "감소함수 y=log_2(8-x)",
        "증가함수 y=log_2(x+k/3)-4",
        "제1사분면 교점 조건 y절편 범위"
      ],
      "reason": "두 그래프가 제1사분면에서 만나는 경계 조건을 절편 비교로 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 도출, 제1사분면 교점 구간 설정, 단조성 기반 끝점 부등식과 열린 경계 처리를 모두 요구하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "역함수 $f(x)=\\log_2(8-x)$의 제1사분면 구간 $(0,7)$에서 감소함수 $f$와 증가함수 $g$의 끝점 대소 조건 $f(0)>g(0), f(7)<g(7)$을 연립한다.",
    "decisiveStep": "$f(0)>g(0)$에서 $k<384$, $f(7)<g(7)$에서 $k>27$을 얻어 자연수 $356$개를 센다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-028, DIRECT_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그함수",
        "역함수"
      ],
      "coreConcepts": [
        "역함수",
        "교점"
      ],
      "skill": [
        "그래프",
        "연립부등식"
      ],
      "conditions": [
        "사분면",
        "자연수"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "$a > 1$인 실수 $a$에 대하여 직선 $y = -x + 6$이 두 곡선 $y = a^{x-1}$, $y = \\log_a (x-1)$과 만나는 점을 각각 $A, B$라 하고, 곡선 $y = a^{x-1}$이 $y$축과 만나는 점을 $C$라 하자. $\\overline{AB} = 4\\sqrt{2}$일 때, 점 $C$의 $y$좌표는? [4.6점]",
    "choices": [
      "$\\frac{1}{81}$",
      "$\\frac{2}{81}$",
      "$\\frac{1}{27}$",
      "$\\frac{1}{21}$",
      "$\\frac{4}{81}$"
    ],
    "answer": "⑤",
    "solution": "두 곡선 $y = a^{x-1}$과 $y = \\log_a(x-1)$은 직선 $y = x$에 대하여 서로 대칭이고, 직선 $y = -x + 6$은 직선 $y = x$와 수직이다.\n점 $A$의 좌표를 $(t, 6 - t)$라 두면 $a^{t-1} = 6 - t$이므로 $\\log_a(6 - t) = t - 1$이다.\n따라서 직선 $y = x$에 대칭인 점 $(6 - t, t)$... 즉 $B$는 $(6 - t, t)$가 아니라, $y = a^{x-1}$의 역함수는 $y = \\log_a x + 1$이고, $y = \\log_a(x-1)$은 이를 $x$축 방향으로 $1$, $y$축 방향으로 $-1$만큼 평행이동한 것이므로, $B$의 좌표는 $(7 - t, t - 1)$이다.\n실제로 $x = 7 - t$를 대입하면 $\\log_a((7 - t) - 1) = \\log_a(6 - t) = t - 1$이고 $-(7 - t) + 6 = t - 1$이므로 성립한다.\n두 점 $A(t, 6-t), B(7-t, t-1)$ 사이의 거리가 $4\\sqrt{2}$이므로\n$$\\begin{aligned}\n\\sqrt{2}|(7 - t) - t| &= 4\\sqrt{2} \\\\\n|7 - 2t| &= 4 \\implies t = \\frac{3}{2} \\text{ 또는 } t = \\frac{11}{2}\n\\end{aligned}$$\n$a > 1$일 때 곡선 $y = a^{x-1}$은 $x > 1$에서 $y > 1$이므로 $t > 1$이면 $6 - t > 1$, 즉 $t < 5$이어야 한다. ($t=\\frac{11}{2}$이면 $y_A = 6 - \\frac{11}{2} = \\frac{1}{2} < 1$이 되어 $a^{\\frac{9}{2}} > 1$에 모순이다.)\n따라서 $t = \\frac{3}{2}$이고\n$$a^{\\frac{3}{2}-1} = 6 - \\frac{3}{2} \\implies a^{\\frac{1}{2}} = \\frac{9}{2} \\implies a = \\frac{81}{4}$$\n점 $C$는 $x = 0$일 때의 점이므로 $y_C = a^{-1} = \\frac{4}{81}$이다.\n따라서 정답은 ⑤이다.",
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
        "대칭축 y=x 점선",
        "수직 직선 y=-x+6과 교점 A, B (직각 표식)",
        "y절편 C 표시"
      ],
      "reason": "대칭축과 수직인 직선 위의 교점 A, B의 대칭성을 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행이동된 지수·로그함수의 대칭 교점 좌표를 매개변수 $t$로 설정하고 두 근 중 $a>1$ 조건에 맞는 근을 가려내야 한다.",
    "level": "상",
    "primaryMethod": "$A(t, 6-t)$에서 대칭·평행이동 관계로 $B(7-t, t-1)$을 잡고 $\\overline{AB}=4\\sqrt{2}$와 $a>1$ 범위로 $t=\\frac{3}{2}, a=\\frac{81}{4}$을 구한다.",
    "decisiveStep": "$|7-2t|=4$에서 $a>1$ 모순을 피해 $t=\\frac{3}{2}$을 택하고 $a^{\\frac{1}{2}}=\\frac{9}{2}$로 $a^{-1}=\\frac{4}{81}$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-028, DIRECT_ACTIVE)"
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
        "대칭이동",
        "교점"
      ],
      "skill": [
        "평행이동",
        "방정식"
      ],
      "conditions": [
        "기울기",
        "밑"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION"
    ],
    "content": "두 집합\n$$A = \\{x \\mid (\\log_3 x)^2 - 2a\\log_3 x + a^2 - 1 \\le 0\\}$$\n$$B = \\{x \\mid x^2 - 10x + 9 \\le 0\\}$$\n에 대하여 $A \\cap B \\ne \\varnothing$을 만족시키는 정수 $a$의 개수는? [4.9점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "집합 $A$에서 $t = \\log_3 x$라 두면\n$$\\begin{aligned}\nt^2 - 2at + a^2 - 1 \\le 0 &\\iff (t - a)^2 \\le 1 \\\\\n&\\iff a - 1 \\le \\log_3 x \\le a + 1 \\\\\n&\\iff 3^{a-1} \\le x \\le 3^{a+1}\n\\end{aligned}$$\n집합 $B$에서\n$$(x - 1)(x - 9) \\le 0 \\iff 1 \\le x \\le 9$$\n$A \\cap B \\ne \\varnothing$이려면 두 닫힌구간 $[3^{a-1}, 3^{a+1}]$과 $[1, 9]$가 겹쳐야 하므로\n$$\\begin{aligned}\n3^{a-1} \\le 9 = 3^2 &\\text{ 이고 } 3^{a+1} \\ge 1 = 3^0 \\\\\na - 1 \\le 2 &\\text{ 이고 } a + 1 \\ge 0 \\\\\n-1 \\le a &\\le 3\n\\end{aligned}$$\n정수 $a$는 $-1, 0, 1, 2, 3$의 $5$개이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "로그 이차부등식의 해 구간과 다항 이차부등식 해 구간의 교집합 비공집합 조건을 정확히 연립해야 한다.",
    "level": "상",
    "primaryMethod": "로그 이차부등식을 풀어 $A=[3^{a-1}, 3^{a+1}]$을 구하고 $B=[1, 9]$와의 교집합 존재 조건을 $a$의 부등식으로 변환한다.",
    "decisiveStep": "$3^{a-1}\\le 9$이고 $3^{a+1}\\ge 1$에서 $-1\\le a\\le 3$을 얻어 정수 $5$개를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그부등식",
      "l4": "정의역·밑 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_INEQUALITY_DOMAIN",
      "templateKey": "TPL_LOG_QUADRATIC_INTERVAL_INTERSECTION",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-025, DIRECT_ACTIVE)"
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
        "이차부등식"
      ],
      "skill": [
        "치환",
        "연립부등식"
      ],
      "conditions": [
        "정수",
        "닫힌구간"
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
    "content": "$5$ 이하의 두 자연수 $m, n$에 대하여 함수 $f(x)$를 $f(x) = |2^x - m| + n$이라 하자. $x$에 대한 방정식 $9^{f(x)} - 30 \\times 3^{f(x)+1} + 729 = 0$이 서로 다른 세 실근을 갖도록 하는 $m, n$의 순서쌍을 $(m, n)$이라 할 때, 다음 중 옳지 않은 것은? [5점]",
    "choices": [
      "$(2, 1)$",
      "$(3, 1)$",
      "$(3, 2)$",
      "$(4, 2)$",
      "$(5, 3)$"
    ],
    "answer": "⑤",
    "solution": "$t = 3^{f(x)}$ ($t > 0$)이라 두면 주어진 방정식은\n$$\\begin{aligned}\nt^2 - 90t + 729 &= 0 \\\\\n(t - 9)(t - 81) &= 0 \\\\\nt = 9 \\text{ 또는 } t &= 81\n\\end{aligned}$$\n따라서 $f(x) = 2$ 또는 $f(x) = 4$, 즉 $|2^x - m| = 2 - n$ 또는 $|2^x - m| = 4 - n$이다.\n$2^x > 0$이므로 방정식 $|2^x - m| = c$의 실근 개수는 $c < 0$이면 $0$개, $c = 0$이면 $1$개, $0 < c < m$이면 $2$개, $c \\ge m$이면 $1$개이다. ($2-n \\ne 4-n$이므로 두 식은 공통근을 갖지 않는다.)\n각 선지를 확인하면 다음과 같다.\n$$\\begin{aligned}\n\\text{① } (2, 1) &: c = 1, 3 \\implies 2 + 1 = 3\\text{개} \\\\\n\\text{② } (3, 1) &: c = 1, 3 \\implies 2 + 1 = 3\\text{개} \\\\\n\\text{③ } (3, 2) &: c = 0, 2 \\implies 1 + 2 = 3\\text{개} \\\\\n\\text{④ } (4, 2) &: c = 0, 2 \\implies 1 + 2 = 3\\text{개} \\\\\n\\text{⑤ } (5, 3) &: c = -1, 1 \\implies 0 + 2 = 2\\text{개}\n\\end{aligned}$$\n따라서 서로 다른 세 실근을 갖지 않는 것은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "도형이나 그래프 없이 수식 전개로 해결되는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식 변형 및 대수적 계산으로 완결되는 해설이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이중 합성 지수방정식을 치환한 뒤 절댓값 지수함수의 치역과 점근선($y>0$)을 고려해 근 개수를 모두 판정해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$t=3^{f(x)}$ 치환으로 $f(x)=2, 4$를 얻은 뒤, 절댓값 지수방정식 $|2^x-m|=c$의 실근 개수 분기($c<0, c=0, 0<c<m, c\\ge m$)로 각 선지를 판별한다.",
    "decisiveStep": "$(5, 3)$은 $c=-1, 1$이 되어 실근이 $0+2=2$개뿐이므로 조건에 맞지 않는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_EQUATION_SUBSTITUTION",
      "templateKey": "TPL_NESTED_EXPONENTIAL_ROOT_COUNT",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-016, DIRECT_ACTIVE)"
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
        "자연수",
        "실근"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "[서술형 1] 부등식 $x^{\\log_3 x} < 27x^2$을 만족시키는 자연수 $x$의 개수를 구하시오. [4점]",
    "choices": [],
    "answer": "$26$",
    "solution": "$x$는 자연수이므로 $x \\ge 1$이다. 양변에 밑이 $3$인 로그를 취하고 $t = \\log_3 x$ ($t \\ge 0$)이라 두면\n$$\\begin{aligned}\n\\log_3 \\left(x^{\\log_3 x}\\right) &< \\log_3 (27x^2) \\\\\n(\\log_3 x)^2 &< 3 + 2\\log_3 x \\\\\nt^2 - 2t - 3 &< 0 \\\\\n(t - 3)(t + 1) &< 0 \\\\\n-1 < t &< 3\n\\end{aligned}$$\n$t \\ge 0$이므로 $0 \\le \\log_3 x < 3$, 즉 $1 \\le x < 27$이다.\n따라서 자연수 $x$는 $1, 2, \\dots, 26$의 $26$개이다.",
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
    "difficultyReason": "밑과 지수에 모두 변수가 있는 부등식에 로그를 취해 이차부등식으로 바꾸고 자연수 하한 $x\\ge 1$을 적용해야 한다.",
    "level": "상",
    "primaryMethod": "밑이 $3$인 로그를 양변에 취해 $t=\\log_3 x$에 대한 이차부등식 $t^2-2t-3<0$을 푼 뒤 자연수 조건 $t\\ge 0$과 결합한다.",
    "decisiveStep": "$0\\le\\log_3 x<3$에서 $1\\le x<27$을 얻어 자연수 $26$개를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-017, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그부등식",
        "지수부등식"
      ],
      "coreConcepts": [
        "로그부등식",
        "이차부등식"
      ],
      "skill": [
        "치환",
        "개수"
      ],
      "conditions": [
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
    "conceptClusterKey": "",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION"
    ],
    "content": "[서술형 2] 어느 회사의 공기청정기 필터는 가동을 한 번 할 때마다 미세먼지의 양을 $x\\%$ 제거할 수 있다고 한다. 가동을 $5$회 반복 실시하면 미세먼지의 양은 처음의 $10\\%$ 이하로 줄어든다고 할 때, 자연수 $x$의 최솟값을 구하시오.\n(단, $\\log 6.31 = 0.8$로 계산한다.) [5점]",
    "choices": [],
    "answer": "$37$",
    "solution": "처음 미세먼지의 양을 $A$ ($A > 0$)라 하면 $1$회 가동 후 남는 비율은 $1 - \\frac{x}{100}$이다.\n$0 < x < 100$일 때 $5$회 가동 후 조건은\n$$\\begin{aligned}\nA\\left(1 - \\frac{x}{100}\\right)^5 &\\le \\frac{10}{100}A \\\\\n\\left(1 - \\frac{x}{100}\\right)^5 &\\le 10^{-1}\n\\end{aligned}$$\n양변에 상용로그를 취하면\n$$\\begin{aligned}\n5\\log\\left(1 - \\frac{x}{100}\\right) &\\le -1 \\\\\n\\log\\left(1 - \\frac{x}{100}\\right) &\\le -0.2 = -1 + 0.8 = \\log 0.631\n\\end{aligned}$$\n상용로그는 증가함수이므로\n$$\\begin{aligned}\n1 - \\frac{x}{100} &\\le 0.631 \\\\\n\\frac{x}{100} &\\ge 0.369 \\\\\nx &\\ge 36.9\n\\end{aligned}$$\n따라서 자연수 $x$의 최솟값은 $37$이다.",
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
    "difficultyReason": "실생활 감소 비율을 지수부등식으로 모델링하고 상용로그의 소수 부분을 역변환해야 하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "반복 감소 모형 $(1-\\frac{x}{100})^5\\le 0.1$을 세우고 양변에 상용로그를 취해 $\\log 0.631=-0.2$와 비교한다.",
    "decisiveStep": "$\\log(1-\\frac{x}{100})\\le -0.2=\\log 0.631$에서 $x\\ge 36.9$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_EXPONENTIAL_DECAY_INVERSE_BOUND",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-017, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수부등식",
        "상용로그"
      ],
      "coreConcepts": [
        "상용로그",
        "지수감쇠"
      ],
      "skill": [
        "부등식",
        "대입"
      ],
      "conditions": [
        "자연수",
        "비율"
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
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION"
    ],
    "content": "[서술형 3] $4\\sin\\theta - 3\\tan\\theta = 3$일 때, $\\sin\\theta + \\cos\\theta$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$-\\frac{1}{2}$",
    "solution": "$s = \\sin\\theta$, $c = \\cos\\theta$라 두면 $\\tan\\theta = \\frac{s}{c}$이므로 $c \\ne 0$이다.\n주어진 식의 양변에 $c$를 곱하면\n$$\\begin{aligned}\n4sc - 3s &= 3c \\\\\n4sc &= 3(s + c)\n\\end{aligned}$$\n$u = s + c$라 두면 $u^2 = s^2 + c^2 + 2sc = 1 + 2sc$이므로 $sc = \\frac{u^2 - 1}{2}$이다.\n이를 대입하면\n$$\\begin{aligned}\n4 \\cdot \\frac{u^2 - 1}{2} &= 3u \\\\\n2u^2 - 3u - 2 &= 0 \\\\\n(2u + 1)(u - 2) &= 0\n\\end{aligned}$$\n따라서 $u = -\\frac{1}{2}$ 또는 $u = 2$이다.\n그런데 $(\\sin\\theta + \\cos\\theta)^2 \\le 2(\\sin^2\\theta + \\cos^2\\theta) = 2$이므로 $|u| \\le \\sqrt{2}$이다.\n따라서 $u = 2$는 불가능하므로 $\\sin\\theta + \\cos\\theta = -\\frac{1}{2}$이다.",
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
    "difficultyReason": "삼각함수의 합과 곱 관계로 이차방정식을 유도한 뒤 삼각함수의 치역 한계($|\\sin\\theta+\\cos\\theta|\\le\\sqrt{2}$)를 근거로 무연근을 배제해야 한다.",
    "level": "상",
    "primaryMethod": "$\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$로 분모를 없앤 뒤 $u=\\sin\\theta+\\cos\\theta$로 치환해 $2u^2-3u-2=0$을 풀고 $|u|\\le\\sqrt{2}$ 범위로 해를 확정한다.",
    "decisiveStep": "$(2u+1)(u-2)=0$에서 $|\\sin\\theta+\\cos\\theta|\\le\\sqrt{2}$ 조건으로 $u=-\\frac{1}{2}$만 선택한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "삼각함수 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_IDENTITY_RELATIONS",
      "templateKey": "TPL_TRIG_IDENTITY_ROOT_FEASIBILITY",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-034, FAMILY_ACTIVE)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각함수",
        "삼각함수의상호관계"
      ],
      "coreConcepts": [
        "삼각함수의상호관계",
        "대칭식"
      ],
      "skill": [
        "치환",
        "이차방정식"
      ],
      "conditions": [
        "실수",
        "치역"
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
    "conceptClusterKey": "",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_GRAPH"
    ],
    "content": "[서술형 4] 자연수 $n$에 대하여 직선 $y = k$($k$는 실수)와 두 곡선 $y = \\log_2 x$, $y = \\log_2 (x - n)$이 만나는 점을 각각 $P, Q$라 하고, 점 $Q$를 지나고 $x$축에 수직인 직선이 곡선 $y = \\log_2 x$와 만나는 점을 $R$이라 할 때, 다음 조건을 만족시키는 자연수 $n$의 최솟값을 구하시오. [6점]\n\n\n어떤 음이 아닌 실수 $k$에 대하여 $\\overline{PQ} + \\overline{RQ} \\ge 14$이다.",
    "choices": [],
    "answer": "$11$",
    "solution": "$k \\ge 0$일 때 세 점의 좌표는 다음과 같다.\n$$\\begin{aligned}\nP &= (2^k, k) \\\\\nQ &= (n + 2^k, k) \\\\\nR &= (n + 2^k, \\log_2(n + 2^k))\n\\end{aligned}$$\n따라서 선분의 길이는\n$$\\begin{aligned}\n\\overline{PQ} &= (n + 2^k) - 2^k = n \\\\\n\\overline{RQ} &= \\log_2(n + 2^k) - k = \\log_2\\left(\\frac{n + 2^k}{2^k}\\right) = \\log_2\\left(1 + \\frac{n}{2^k}\\right)\n\\end{aligned}$$\n$n > 0$이고 $k \\ge 0$에서 $2^k \\ge 1$이므로 $\\overline{RQ}$는 $k = 0$일 때 최댓값 $\\log_2(n + 1)$을 갖는다.\n그러므로 어떤 음이 아닌 실수 $k$에 대하여 $\\overline{PQ} + \\overline{RQ} \\ge 14$가 성립할 필요충분조건은 최댓값이 $14$ 이상인 것이다.\n$$n + \\log_2(n + 1) \\ge 14$$\n좌변은 $n$에 대하여 증가하는 식이고\n$$\\begin{aligned}\nn = 10 &: 10 + \\log_2 11 < 10 + \\log_2 16 = 14 \\\\\nn = 11 &: 11 + \\log_2 12 > 11 + \\log_2 8 = 14\n\\end{aligned}$$\n이므로 구하는 자연수 $n$의 최솟값은 $11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 로그곡선과 수평선·수직선 교점 선분 길이를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "ADD",
      "kind": "COORD_GRAPH",
      "elements": [
        "곡선 y=log_2(x)",
        "곡선 y=log_2(x-n)",
        "수평선 y=k와 교점 P, Q",
        "Q에서 x축 수직선과 교점 R",
        "선분 PQ=n, QR 표시"
      ],
      "reason": "평행이동 간격 PQ=n과 수직 높이 QR의 관계를 그래프에서 확인한다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "임의의 $k\\ge 0$ 존재 조건을 단조성 기반 최댓값 조건으로 전환한 뒤 초월부등식의 최소 자연수를 추론해야 하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "세 점 $P, Q, R$의 좌표를 $k$로 나타내어 $\\overline{PQ}+\\overline{RQ}=n+\\log_2(1+\\frac{n}{2^k})$를 구하고 $k\\ge 0$에서의 최댓값($k=0$)이 $14$ 이상일 자연수 $n$을 판별한다.",
    "decisiveStep": "존재 조건을 $k=0$일 때의 최댓값 부등식 $n+\\log_2(n+1)\\ge 14$로 바꾸어 $n=10, 11$을 비교한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json 정본 매핑 (H2-M1-RPM-028, DIRECT_ACTIVE)"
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
        "증가감소"
      ],
      "skill": [
        "교점",
        "부등식"
      ],
      "conditions": [
        "자연수",
        "최솟값"
      ]
    },
    "hold": ""
  }
];
