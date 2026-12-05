/* 22_매산고_1학기_중간_고2_수학I_유사 */
window.examTitle = "22_매산고_1학기_중간_고2_수학I_유사";
window.examDisplayTitle = "22_매산고_1학기_중간_고2_수학I_유사";
window.examMeta = {
  "stem": "22_매산고_1학기_중간_고2_수학I_유사",
  "sourceArchiveFile": "original/high/h2/1mid/22_매산고_1학기_중간_고2_수학I.js",
  "examFolder": "1mid",
  "grade": "고2",
  "subject": "수학I",
  "curriculum": "2015",
  "questionCount": 20,
  "totalScore": 100,
  "generatedAt": "2026-11-20",
  "generationMode": "STRICT_VARIANT"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "$\\log_{12} 9 + \\log_{12} 16$의 값은? [3.8점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned}\n\\log_{12} 9 + \\log_{12} 16\n&= \\log_{12}(9 \\times 16) \\\\\n&= \\log_{12} 144 \\\\\n&= \\log_{12} 12^2 = 2\n\\end{aligned}$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "로그의 덧셈 성질을 한 번 적용해 거듭제곱 값을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑이 같은 로그의 덧셈을 진수의 곱으로 합쳐 $\\log_{12} 144=2$를 계산한다.",
    "decisiveStep": "$\\log_{12}(9\\times 16)=\\log_{12}12^2=2$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "high2-math1-algebra.json H2-M1-RPM-009(DIRECT_ACTIVE) 기준: 밑이 같은 로그의 덧셈을 진수의 곱으로 정리해 계산하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "로그함수"
      ],
      "coreConcepts": [
        "로그",
        "거듭제곱"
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
    "displayNo": "2",
    "sourceOrdinal": 2,
    "questionType": "객관식",
    "score": 3.9,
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
    "content": "$\\sqrt[4]{9\\sqrt{3\\sqrt[3]{27}}} = 3^k$일 때, $k$의 값은? [3.9점]",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$\\frac{2}{3}$",
      "$\\frac{3}{4}$",
      "$\\frac{4}{3}$"
    ],
    "answer": "④",
    "solution": "안쪽 근호부터 차례로 간단히 하면\n$$\\begin{aligned}\n\\sqrt[3]{27} &= 3 \\\\\n\\sqrt{3\\sqrt[3]{27}} &= \\sqrt{3 \\cdot 3} = 3 \\\\\n\\sqrt[4]{9\\sqrt{3\\sqrt[3]{27}}} &= \\sqrt[4]{9 \\cdot 3} = \\sqrt[4]{27} = \\left(3^3\\right)^{\\frac{1}{4}} = 3^{\\frac{3}{4}}\n\\end{aligned}$$\n따라서 $k = \\frac{3}{4}$이고 정답은 ④이다.",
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
    "difficultyReason": "다중 거듭제곱근을 안쪽에서 바깥쪽으로 정리해 유리수 지수로 나타내는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "삼중 근호의 가장 안쪽 $\\sqrt[3]{27}=3$부터 차례로 풀어 $\\sqrt[4]{27}=3^{\\frac{3}{4}}$을 구한다.",
    "decisiveStep": "$\\sqrt[4]{9\\cdot 3}=3^{\\frac{3}{4}}$이므로 $k=\\frac{3}{4}$이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수의 확장",
      "l4": "유리수 지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-003(RPM_ONLY) 기준: 다중 거듭제곱근을 유리수 지수로 변환하는 문항으로 ACTIVE 매핑 미확정"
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
    "hold": "RPM_ONLY"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "questionType": "객관식",
    "score": 3.9,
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
    "content": "함수 $f(x) = 2^x$와 $f(x)$의 역함수 $g(x)$에 대하여 $f(3) + g(16)$의 값은? [3.9점]",
    "choices": [
      "$12$",
      "$13$",
      "$14$",
      "$15$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned}\nf(3) &= 2^3 = 8 \\\\\ng(16) &= \\log_2 16 = 4 \\quad (2^4 = 16) \\\\\nf(3) + g(16) &= 8 + 4 = 12\n\\end{aligned}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "지수함수의 함숫값과 역함수 함숫값을 각각 바로 구해 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "지수함수 $f(3)=2^3=8$과 역함수 관계 $f(4)=16\\iff g(16)=4$를 이용해 두 값을 합한다.",
    "decisiveStep": "$f(3)=8, g(16)=4$에서 $8+4=12$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "증가·감소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "high2-math1-algebra.json H2-M1-RPM-013(DIRECT_BINDING_GAP) 기준: 지수함수와 역함수 함숫값을 구하는 문항(L1+L2 바인딩 갭)"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "역함수"
      ],
      "coreConcepts": [
        "지수함수",
        "역함수"
      ],
      "skill": [
        "대입",
        "역함수"
      ],
      "conditions": [
        "실수"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 3.8,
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
    "content": "$\\cos\\left(\\frac{\\pi}{2} - \\theta\\right)\\sin(2\\pi - \\theta) - \\cos\\left(\\frac{\\pi}{2} + \\theta\\right)\\sin(\\pi + \\theta)$를 간단히 하면? [3.8점]",
    "choices": [
      "$-\\cos\\theta$",
      "$2\\sin^2\\theta$",
      "$-2\\sin^2\\theta$",
      "$2\\cos^2\\theta$",
      "$-2\\cos^2\\theta$"
    ],
    "answer": "③",
    "solution": "삼각함수의 각 변환 성질에 의하여\n$$\\begin{aligned}\n\\cos\\left(\\frac{\\pi}{2} - \\theta\\right) &= \\sin\\theta, & \\sin(2\\pi - \\theta) &= -\\sin\\theta \\\\\n\\cos\\left(\\frac{\\pi}{2} + \\theta\\right) &= -\\sin\\theta, & \\sin(\\pi + \\theta) &= -\\sin\\theta\n\\end{aligned}$$\n이므로 주어진 식은\n$$\\sin\\theta(-\\sin\\theta) - (-\\sin\\theta)(-\\sin\\theta) = -\\sin^2\\theta - \\sin^2\\theta = -2\\sin^2\\theta$$\n따라서 정답은 ③이다.",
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
    "difficultyReason": "네 개의 삼각함수 각 변환 부호를 정확히 판정해 동류항을 합산하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{\\pi}{2}\\pm\\theta, 2\\pi-\\theta, \\pi+\\theta$ 각 변환 공식을 차례로 적용해 모두 $\\sin\\theta$로 고쳐 정리한다.",
    "decisiveStep": "$-\\sin^2\\theta - \\sin^2\\theta = -2\\sin^2\\theta$",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "주기·대칭"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-033(RPM_ONLY) 기준: 삼각함수 각 변환 성질로 식을 간단히 하는 문항으로 ACTIVE 매핑 미확정"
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
        "대입",
        "사분면"
      ],
      "conditions": [
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4,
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
    "content": "$\\theta$가 제$3$사분면의 각이고 $\\tan\\theta = \\frac{5}{12}$일 때, $\\cos\\theta$의 값은? [4.0점]",
    "choices": [
      "$\\frac{12}{13}$",
      "$\\frac{5}{13}$",
      "$-\\frac{5}{13}$",
      "$-\\frac{5}{12}$",
      "$-\\frac{12}{13}$"
    ],
    "answer": "⑤",
    "solution": "$\\theta$가 제$3$사분면의 각이므로 $\\cos\\theta < 0$이다.\n직각삼각형의 두 직각변의 길이를 $5, 12$라 하면 빗변의 길이는 $\\sqrt{5^2 + 12^2} = 13$이므로 $|\\cos\\theta| = \\frac{12}{13}$이다.\n제$3$사분면에서 코사인은 음수이므로 $\\cos\\theta = -\\frac{12}{13}$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "탄젠트 값과 사분면 조건에서 코사인 값을 바로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "피타고라스 삼각형 $(5, 12, 13)$으로 $|\\cos\\theta|=\\frac{12}{13}$을 구한 뒤 제3사분면 부호($\\cos\\theta<0$)를 붙인다.",
    "decisiveStep": "제3사분면에서 $\\cos\\theta < 0$이므로 $-\\frac{12}{13}$이다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 뜻",
      "l4": "삼각함수 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_TRIG_QUADRANT_EVALUATION",
      "templateKey": "TPL_TRIG_SIGN_PYTHAGOREAN_RATIO",
      "why": "high2-math1-algebra.json H2-M1-RPM-032(DIRECT_ACTIVE) 기준: 사분면 부호와 직각삼각형 비로 코사인 값을 구하는 문항"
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
        "삼각비",
        "사분면"
      ],
      "skill": [
        "사분면",
        "대입"
      ],
      "conditions": [
        "사분면"
      ]
    },
    "hold": ""
  },
  {
    "id": 6,
    "sourceQid": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "questionType": "객관식",
    "score": 4.2,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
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
    "content": "$n$이 $2$ 이상의 자연수일 때, 다음 <보기> 중 옳은 것만을 있는 대로 고른 것은? [4.2점]\n\n\n<보기>\nㄱ. $n$이 홀수일 때, 양의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\sqrt[n]{a}$이다.\nㄴ. $n$이 홀수일 때, 음의 실수 $a$의 $n$제곱근 중에서 실수인 것은 존재하지 않는다.\nㄷ. $n$이 짝수일 때, 양의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\sqrt[n]{a}, -\\sqrt[n]{a}$이다.\nㄹ. $n$이 짝수일 때, 음의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $-\\sqrt[n]{-a}$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ"
    ],
    "answer": "②",
    "solution": "방정식 $x^n = a$의 실수해는 다음과 같다.\n- ㄱ. $n$이 홀수이고 $a > 0$일 때, 실수해는 $\\sqrt[n]{a}$뿐이다. (참)\n- ㄴ. $n$이 홀수이고 $a < 0$일 때, 실수해는 $\\sqrt[n]{a}$ $1$개 존재한다. (거짓)\n- ㄷ. $n$이 짝수이고 $a > 0$일 때, 실수해는 $\\sqrt[n]{a}, -\\sqrt[n]{a}$의 $2$개이다. (참)\n- ㄹ. $n$이 짝수일 때 $x^n \\ge 0$이므로 $a < 0$이면 실수해가 존재하지 않는다. (거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄷ이며 정답은 ②이다.",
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
    "difficultyReason": "거듭제곱근의 실수해 개수와 기호 정의를 짝수·홀수 경우로 정확히 구분하는 개념 문항이다.",
    "level": "중",
    "primaryMethod": "$n$의 홀짝성과 $a$의 부호에 따라 $x^n=a$의 실수근 개수와 표현을 네 보기별로 판별한다.",
    "decisiveStep": "홀수 제곱근은 항상 실수근 $1$개, 짝수 제곱근은 양수에서 $2$개·음수에서 $0$개이다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-001(RPM_ONLY) 기준: n의 홀짝과 a의 부호에 따른 실수 거듭제곱근 판별 문항으로 ACTIVE 매핑 미확정"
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
        "분류",
        "경우분류"
      ],
      "conditions": [
        "자연수",
        "실수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "questionType": "객관식",
    "score": 4.3,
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
    "content": "세 양수 $a, b, c$ ($a \\ne 1$)가 $\\log_a bc = 4$, $\\log_a b - \\log_a c = 2$, $\\log_a \\frac{b + c}{10} = 1$을 만족시킬 때, $ab + c$의 값은? [4.3점]",
    "choices": [
      "$75$",
      "$78$",
      "$81$",
      "$84$",
      "$87$"
    ],
    "answer": "④",
    "solution": "$u = \\log_a b$, $v = \\log_a c$라 두면\n$$u + v = 4, \\quad u - v = 2$$\n두 식을 연립하면 $u = 3$, $v = 1$이므로 $b = a^3$, $c = a$이다.\n세 번째 조건 $\\log_a \\frac{b + c}{10} = 1$에서 $\\frac{b + c}{10} = a$이므로\n$$\\begin{aligned}\n\\frac{a^3 + a}{10} &= a \\\\\na^3 - 9a &= 0 \\\\\na(a^2 - 9) &= 0\n\\end{aligned}$$\n$a > 0, a \\ne 1$이므로 $a = 3$이다.\n따라서 $b = 3^3 = 27$, $c = 3$이므로\n$$ab + c = 3 \\times 27 + 3 = 84$$\n따라서 정답은 ④이다.",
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
    "difficultyReason": "로그 연립방정식으로 $b, c$를 $a$의 거듭제곱으로 나타낸 뒤 삼차방정식에서 양수 밑을 구해야 한다.",
    "level": "상",
    "primaryMethod": "$\\log_a b, \\log_a c$를 연립해 $b=a^3, c=a$를 구한 뒤 세 번째 로그 식에 대입해 $a=3$을 찾는다.",
    "decisiveStep": "$\\frac{a^3+a}{10}=a$에서 $a=3$을 얻어 $ab+c=84$를 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_INTEGER_DIFFERENCE_PRODUCT",
      "why": "high2-math1-algebra.json H2-M1-RPM-009(DIRECT_ACTIVE) 기준: 로그의 합·차 성질 연립으로 밑과 진수를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그",
        "연립방정식"
      ],
      "coreConcepts": [
        "로그",
        "연립방정식"
      ],
      "skill": [
        "연립방정식",
        "대입"
      ],
      "conditions": [
        "양수",
        "밑"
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
    "score": 4.4,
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
    "content": "방정식 $\\log_2 x - \\log_x 16 = 3$의 두 근의 곱은? [4.4점]",
    "choices": [
      "$8$",
      "$16$",
      "$32$",
      "$64$",
      "$128$"
    ],
    "answer": "①",
    "solution": "로그의 밑과 진수 조건에서 $x > 0$, $x \\ne 1$이다.\n$t = \\log_2 x$라 두면 $t \\ne 0$이고 밑 변환 공식에 의하여 $\\log_x 16 = \\frac{\\log_2 16}{\\log_2 x} = \\frac{4}{t}$이다.\n$$\\begin{aligned}\nt - \\frac{4}{t} &= 3 \\\\\nt^2 - 3t - 4 &= 0 \\\\\n(t - 4)(t + 1) &= 0 \\implies t = 4 \\text{ 또는 } t = -1\n\\end{aligned}$$\n따라서 두 근은 $x = 2^4 = 16$과 $x = 2^{-1} = \\frac{1}{2}$이고 모두 $x > 0, x \\ne 1$을 만족한다.\n두 근의 곱은 $16 \\times \\frac{1}{2} = 8$이므로 정답은 ①이다.",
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
    "difficultyReason": "역수 관계의 로그를 밑변환으로 치환해 이차방정식을 풀고 밑 조건을 확인해야 한다.",
    "level": "중",
    "primaryMethod": "$t=\\log_2 x$로 치환하고 $\\log_x 16=\\frac{4}{t}$로 바꾸어 이차방정식 $t^2-3t-4=0$의 두 근을 구한다.",
    "decisiveStep": "$t=4, -1$에서 $x=16, \\frac{1}{2}$을 구해 곱 $8$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-024(RPM_ONLY) 기준: 밑변환 후 치환하여 로그방정식을 푸는 문항으로 ACTIVE 매핑 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "로그방정식",
        "밑변환"
      ],
      "coreConcepts": [
        "로그방정식",
        "밑변환"
      ],
      "skill": [
        "치환",
        "이차방정식"
      ],
      "conditions": [
        "밑",
        "진수조건"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "questionType": "객관식",
    "score": 4.4,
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
    "content": "두 함수 $f(x) = -x^2 + 8x - 10$과 $g(x) = -x + 4$에 대하여 부등식\n$$\\left(\\frac{1}{2}\\right)^{-f(x)g(x)} \\le 4^{g(x)}$$\n을 만족시키는 모든 자연수 $x$의 값의 합은? [4.4점]",
    "choices": [
      "$15$",
      "$17$",
      "$18$",
      "$20$",
      "$21$"
    ],
    "answer": "③",
    "solution": "밑을 $2$로 통일하면\n$$2^{f(x)g(x)} \\le 2^{2g(x)}$$\n밑 $2 > 1$이므로 지수의 부등호 방향이 유지된다.\n$$\\begin{aligned}\nf(x)g(x) &\\le 2g(x) \\\\\ng(x)\\{f(x) - 2\\} &\\le 0\n\\end{aligned}$$\n$f(x) - 2 = -x^2 + 8x - 12 = -(x - 2)(x - 6)$이고 $g(x) = -(x - 4)$이므로\n$$\\begin{aligned}\n\\{-(x - 4)\\}\\{-(x - 2)(x - 6)\\} &\\le 0 \\\\\n(x - 2)(x - 4)(x - 6) &\\le 0\n\\end{aligned}$$\n따라서 해는 $x \\le 2$ 또는 $4 \\le x \\le 6$이다.\n자연수 $x$는 $1, 2, 4, 5, 6$이므로 그 합은\n$$1 + 2 + 4 + 5 + 6 = 18$$\n따라서 정답은 ③이다.",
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
    "difficultyReason": "지수부등식을 $g(x)$로 인수분해한 뒤 이차식·일차식의 부호 곱이 $0$ 이하인 자연수를 모두 찾아야 한다.",
    "level": "상",
    "primaryMethod": "밑을 $2$로 통일해 $g(x)\\{f(x)-2\\}\\le 0$을 세우고 삼차부등식 $(x-2)(x-4)(x-6)\\le 0$의 자연수 해를 구한다.",
    "decisiveStep": "$g(x)\\{f(x)-2\\}=(x-2)(x-4)(x-6)\\le 0$에서 자연수 $1,2,4,5,6$을 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_INEQUALITY",
      "templateKey": "TPL_VARIABLE_EXPONENT_LOG_INEQUALITY",
      "why": "high2-math1-algebra.json H2-M1-RPM-017(FAMILY_ACTIVE) 기준: 밑 통일 후 지수의 다항부등식을 풀어 자연수 해를 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수부등식",
        "이차함수"
      ],
      "coreConcepts": [
        "지수부등식",
        "부등식"
      ],
      "skill": [
        "인수분해",
        "부등식"
      ],
      "conditions": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 10,
    "sourceQid": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "questionType": "객관식",
    "score": 4.5,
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
    "content": "$a > 0$이고, $a^x + a^{-x} = 4$일 때, $\\frac{a^{2x} + 1}{a^{3x} + a^{-x}} = \\frac{q}{p}$이다. 이때 $p - q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [4.5점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$t = a^x$ ($t > 0$)이라 두면 $t + \\frac{1}{t} = 4$이므로 양변에 $t$를 곱하면 $t^2 + 1 = 4t$이다.\n주어진 분수의 분자·분모에 $t$를 곱하면\n$$\\frac{t^2 + 1}{t^3 + t^{-1}} = \\frac{t(t^2 + 1)}{t^4 + 1}$$\n여기서 $t^4 + 1 = (t^2 + 1)^2 - 2t^2 = (4t)^2 - 2t^2 = 14t^2$이므로\n$$\\frac{t(t^2 + 1)}{t^4 + 1} = \\frac{t \\cdot 4t}{14t^2} = \\frac{4}{14} = \\frac{2}{7}$$\n서로소인 자연수 $p = 7, q = 2$이므로 $p - q = 7 - 2 = 5$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "음의 지수가 포함된 분수식을 $a^x$의 거듭제곱으로 정리하고 곱셈공식 변형으로 약분해야 한다.",
    "level": "중",
    "primaryMethod": "$t=a^x$로 치환해 $t^2+1=4t$를 얻고 $t^4+1=(t^2+1)^2-2t^2=14t^2$을 대입해 기약분수 $\\frac{2}{7}$를 구한다.",
    "decisiveStep": "$\\frac{t(t^2+1)}{t^4+1}=\\frac{4t^2}{14t^2}=\\frac{2}{7}$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_RECIPROCAL_POWER",
      "why": "high2-math1-algebra.json H2-M1-RPM-006(FAMILY_ACTIVE) 기준: 역수 지수 조건식 a^x+a^{-x}=4에서 분수식 값을 구하는 문항"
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
        "곱셈공식"
      ],
      "skill": [
        "치환",
        "대입"
      ],
      "conditions": [
        "양수",
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 11,
    "sourceQid": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "questionType": "객관식",
    "score": 4.6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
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
    "content": "함수 $y = a\\sin bx - c$의 최댓값이 $1$, 최솟값이 $-5$이고 주기가 $\\frac{\\pi}{2}$일 때, 상수 $a + b + c$의 값은? (단, $a > 0, b > 0, c > 0$) [4.6점]",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$a > 0, b > 0, c > 0$이므로\n$$\\begin{aligned}\na &= \\frac{1 - (-5)}{2} = 3 \\\\\n-c &= \\frac{1 + (-5)}{2} = -2 \\implies c = 2 \\\\\n\\frac{2\\pi}{b} &= \\frac{\\pi}{2} \\implies b = 4\n\\end{aligned}$$\n따라서 $a + b + c = 3 + 4 + 2 = 9$이고 정답은 ②이다.",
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
    "difficultyReason": "사인함수의 최댓값·최솟값·주기 조건에서 세 양수 계수를 구하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "최댓값·최솟값에서 진폭 $a=3$, 중심선 $-c=-2$를 구하고 주기 $\\frac{2\\pi}{b}=\\frac{\\pi}{2}$에서 $b=4$를 구한다.",
    "decisiveStep": "$a=3, b=4, c=2$에서 $a+b+c=9$를 계산한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수의 그래프",
      "l3": "그래프 변환",
      "l4": "주기·진폭"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "high2-math1-algebra.json H2-M1-RPM-039(DIRECT_BINDING_GAP) 기준: 삼각함수의 최댓값·최솟값·주기에서 계수를 구하는 문항(L1+L2 바인딩 갭)"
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
        "연립방정식",
        "대입"
      ],
      "conditions": [
        "양수"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "questionType": "객관식",
    "score": 4.7,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "$0 \\le x < 2\\pi$에서 연립부등식 $\\begin{cases} 2\\sin^2 x - 5\\cos x + 1 \\ge 0 \\\\ \\sin x \\ge \\cos x \\end{cases}$의 해를 $\\alpha \\le x \\le \\beta$라 할 때, $\\alpha \\times \\beta$의 값은? [4.7점]",
    "choices": [
      "$\\frac{1}{6}\\pi^2$",
      "$\\frac{1}{4}\\pi^2$",
      "$\\frac{1}{3}\\pi^2$",
      "$\\frac{5}{12}\\pi^2$",
      "$\\frac{5}{6}\\pi^2$"
    ],
    "answer": "④",
    "solution": "첫 번째 부등식에서 $\\sin^2 x = 1 - \\cos^2 x$를 대입하면\n$$\\begin{aligned}\n2(1 - \\cos^2 x) - 5\\cos x + 1 &\\ge 0 \\\\\n2\\cos^2 x + 5\\cos x - 3 &\\le 0 \\\\\n(2\\cos x - 1)(\\cos x + 3) &\\le 0\n\\end{aligned}$$\n$\\cos x + 3 > 0$이므로 $\\cos x \\le \\frac{1}{2}$이다. $0 \\le x < 2\\pi$에서\n$$\\frac{\\pi}{3} \\le x \\le \\frac{5\\pi}{3}$$\n두 번째 부등식 $\\sin x \\ge \\cos x$를 $0 \\le x < 2\\pi$에서 풀면\n$$\\frac{\\pi}{4} \\le x \\le \\frac{5\\pi}{4}$$\n두 범위의 공통 구간은 $\\frac{\\pi}{3} \\le x \\le \\frac{5\\pi}{4}$이므로 $\\alpha = \\frac{\\pi}{3}$, $\\beta = \\frac{5\\pi}{4}$이다.\n$$\\alpha \\times \\beta = \\frac{\\pi}{3} \\cdot \\frac{5\\pi}{4} = \\frac{5}{12}\\pi^2$$\n따라서 정답은 ④이다.",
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
    "difficultyReason": "이차 삼각부등식과 $\\sin x\\ge\\cos x$ 일차 삼각부등식의 해 구간을 각각 구해 교집합을 취해야 한다.",
    "level": "상",
    "primaryMethod": "첫째 부등식을 $\\cos x\\le\\frac{1}{2}$로 정리하고 둘째 부등식 $\\sin x\\ge\\cos x$의 구간과 교집합을 구해 양 끝값을 곱한다.",
    "decisiveStep": "$[\\frac{\\pi}{3}, \\frac{5\\pi}{3}]\\cap[\\frac{\\pi}{4}, \\frac{5\\pi}{4}]=[\\frac{\\pi}{3}, \\frac{5\\pi}{4}]$",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-036(RPM_ONLY) 기준: 주기 구간에서 연립 삼각부등식의 해를 구하는 문항으로 ACTIVE 매핑 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각부등식",
        "삼각함수의상호관계"
      ],
      "coreConcepts": [
        "삼각부등식",
        "삼각함수의상호관계"
      ],
      "skill": [
        "연립부등식",
        "그래프"
      ],
      "conditions": [
        "구간"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "questionType": "객관식",
    "score": 4.8,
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
    "content": "방정식 $4^x + 3^{-2y} = 144 + 3 \\cdot 2^{x+1} + 8 \\cdot 3^{-y}$를 만족시키는 실수 $x, y$에 대하여 $x$의 최댓값을 $\\alpha$, $y$의 최솟값을 $\\beta$라 할 때, $(\\alpha - 1)^{-\\beta}$의 값은? [4.8점]",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "①",
    "solution": "$u = 2^x$ ($u > 0$), $v = 3^{-y}$ ($v > 0$)이라 치환하면 주어진 방정식은\n$$\\begin{aligned}\nu^2 + v^2 &= 144 + 6u + 8v \\\\\n(u - 3)^2 + (v - 4)^2 &= 144 + 9 + 16 = 169 = 13^2\n\\end{aligned}$$\n중심이 $(3, 4)$이고 반지름이 $13$인 원 위의 점 $(u, v)$ ($u > 0, v > 0$)에 대하여\n- $u$의 최댓값은 $3 + 13 = 16$ (이때 $v = 4 > 0$이므로 성립)\n- $v$의 최댓값은 $4 + 13 = 17$ (이때 $u = 3 > 0$이므로 성립)\n\n\n$u = 2^x$는 증가함수이므로 $x$의 최댓값은 $\\alpha = \\log_2 16 = 4$이고, $v = 3^{-y}$는 감소함수이므로 $y$의 최솟값은 $\\beta = -\\log_3 17$이다.\n따라서\n$$(\\alpha - 1)^{-\\beta} = (4 - 1)^{\\log_3 17} = 3^{\\log_3 17} = 17$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "두 지수 변수를 치환해 원의 방정식을 도출하고, $v=3^{-y}$의 단조감소성을 이용해 $y$의 최솟값을 구해야 한다.",
    "level": "상",
    "primaryMethod": "$u=2^x, v=3^{-y}$ 치환으로 원의 방정식 $(u-3)^2+(v-4)^2=13^2$을 얻어 $u, v$의 최댓값에서 $\\alpha, \\beta$를 구한다.",
    "decisiveStep": "$u_{\\max}=16\\implies\\alpha=4$, $v_{\\max}=17\\implies\\beta=-\\log_3 17$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENTIAL_EQUATION_SUBSTITUTION",
      "templateKey": "TPL_NESTED_EXPONENTIAL_ROOT_COUNT",
      "why": "high2-math1-algebra.json H2-M1-RPM-016(DIRECT_ACTIVE) 기준: 지수식을 u, v로 치환해 원의 방정식에서 극값을 구하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수방정식",
        "최댓값"
      ],
      "coreConcepts": [
        "지수방정식",
        "최댓값",
        "원의방정식"
      ],
      "skill": [
        "치환",
        "대입"
      ],
      "conditions": [
        "실수",
        "양수"
      ]
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "questionType": "객관식",
    "score": 4.8,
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
    "content": "두 변 $\\mathrm{AB, CD}$가 서로 평행한 사다리꼴 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 9$, $\\overline{\\mathrm{CD}} = 6$이다. 사다리꼴 $\\mathrm{ABCD}$의 두 대각선이 만나는 점을 $\\mathrm{P}$라 할 때, $\\overline{\\mathrm{AP}} = \\log_a b$, $\\overline{\\mathrm{BP}} = \\log_c b$이고 $\\overline{\\mathrm{BP}} : \\overline{\\mathrm{CP}} = 5 : 2$이다. $\\log_a c + k\\log_c a > 8$이 되도록 하는 정수 $k$의 최솟값은? (단, $a, c$는 $1$이 아닌 양수이다.) [4.8점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$\\mathrm{AB} \\parallel \\mathrm{CD}$이므로 $\\triangle\\mathrm{APB} \\sim \\triangle\\mathrm{CPD}$이다.\n따라서 $\\overline{\\mathrm{AP}} : \\overline{\\mathrm{CP}} = \\overline{\\mathrm{AB}} : \\overline{\\mathrm{CD}} = 9 : 6 = 3 : 2$이므로 $\\overline{\\mathrm{AP}} = \\frac{3}{2}\\overline{\\mathrm{CP}}$이다.\n조건에서 $\\overline{\\mathrm{BP}} : \\overline{\\mathrm{CP}} = 5 : 2$, 즉 $\\overline{\\mathrm{BP}} = \\frac{5}{2}\\overline{\\mathrm{CP}}$이므로\n$$\\frac{\\overline{\\mathrm{BP}}}{\\overline{\\mathrm{AP}}} = \\frac{\\frac{5}{2}\\overline{\\mathrm{CP}}}{\\frac{3}{2}\\overline{\\mathrm{CP}}} = \\frac{5}{3}$$\n밑 변환 공식에 의하여\n$$\\frac{\\overline{\\mathrm{BP}}}{\\overline{\\mathrm{AP}}} = \\frac{\\log_c b}{\\log_a b} = \\log_c a = \\frac{5}{3}$$\n이고 역수 관계에서 $\\log_a c = \\frac{3}{5}$이다.\n부등식 $\\log_a c + k\\log_c a > 8$에 대입하면\n$$\\frac{3}{5} + \\frac{5}{3}k > 8 \\implies 9 + 25k > 120 \\implies k > \\frac{111}{25} = 4.44$$\n따라서 정수 $k$의 최솟값은 $5$이고 정답은 ③이다.",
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
    "difficultyReason": "사다리꼴 대각선 닮음비를 연결해 두 선분 길이의 비를 구하고 로그 밑변환과 부등식을 결합해야 한다.",
    "level": "상",
    "primaryMethod": "사다리꼴 대각선 닮음비로 $\\frac{\\overline{\\mathrm{BP}}}{\\overline{\\mathrm{AP}}}=\\frac{5}{3}$을 구하고 밑변환으로 $\\log_c a=\\frac{5}{3}$을 얻어 일차부등식을 푼다.",
    "decisiveStep": "$\\frac{\\log_c b}{\\log_a b}=\\log_c a=\\frac{5}{3}$에서 $\\frac{3}{5}+\\frac{5}{3}k>8$을 풀어 $k=5$를 구한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LOG_IDENTITY_OPERATIONS",
      "templateKey": "TPL_LOG_BASE_CHANGE_PARAMETER",
      "why": "high2-math1-algebra.json H2-M1-RPM-010(FAMILY_ACTIVE) 기준: 닮음비와 밑변환 공식으로 로그 비 값을 구해 부등식을 푸는 문항"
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
        "비례식"
      ],
      "skill": [
        "밑변환",
        "일차부등식",
        "닮음"
      ],
      "conditions": [
        "정수",
        "최솟값"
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
    "score": 4.9,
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
    "content": "$0 \\le x \\le 4$에서 정의된 함수 $f(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $f(x) = \\begin{cases} 2^x - 1 + n & (0 \\le x \\le 1) \\\\ \\log_2(3 - x) + n & (1 < x \\le 2) \\end{cases}$\n(나) $2 \\le x \\le 4$인 모든 실수 $x$에 대하여 $f(x) = f(x - 2)$\n\n\n함수 $f(x)$의 그래프와 $x$축, $y$축 및 직선 $x = 4$로 둘러싸인 부분의 넓이가 $50$이 되도록 하는 모든 정수 $n$의 값의 곱을 $K$라 할 때, $\\frac{|K|}{12}$의 값은? [4.9점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "$h(x) = f(x) - n$이라 두면 $0 \\le x \\le 1$에서 $h(x) = 2^x - 1$이고, $1 < x \\le 2$에서 $u = 2 - x$라 두면 $h(2 - u) = \\log_2(1 + u)$는 $y = 2^u - 1$의 역함수이다.\n따라서 $[0, 1]$과 $[1, 2]$의 그래프가 $x$축과 이루는 넓이의 합은 단위 정사각형의 넓이 $1$과 같다.\n$0 \\le h(x) \\le 1$이므로\n- $n \\ge 0$이면 $f(x) \\ge 0$이고 한 주기($[0, 2]$)의 넓이는 $2n + 1$, 전체 $[0, 4]$의 넓이는 $2(2n + 1) = 50 \\implies 2n + 1 = 25 \\implies n = 12$.\n- $n \\le -1$이면 $f(x) \\le 0$이고 전체 $[0, 4]$의 넓이는 $-2(2n + 1) = 50 \\implies 2n + 1 = -25 \\implies n = -13$.\n\n\n따라서 $K = 12 \\times (-13) = -156$이고 $\\frac{|K|}{12} = 13$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지수·로그 역함수 조각을 합쳐 단위 정사각형 넓이를 도출하고 $x$축 위아래 부호에 따른 두 정수 $n$을 모두 구해야 하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "역함수 대칭성으로 $h(x)=f(x)-n$의 한 주기 넓이 $1$을 구하고 $n\\ge 0$과 $n\\le -1$ 두 경우로 나누어 넓이 $50$을 만족하는 정수 $n$을 구한다.",
    "decisiveStep": "$\\pm 2(2n+1)=50$에서 $n=12, -13$을 구해 $\\frac{|K|}{12}=13$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "high2-math1-algebra.json H2-M1-RPM-022(DIRECT_BINDING_GAP) 기준: 지수·로그 역함수 조각의 평행이동과 주기성으로 넓이를 구하는 문항(L1+L2 바인딩 갭)"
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
        "역함수",
        "넓이",
        "주기함수"
      ],
      "skill": [
        "대칭성",
        "경우분류"
      ],
      "conditions": [
        "정수",
        "주기"
      ]
    },
    "hold": "BINDING_GAP"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "서답형",
    "score": 4,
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
    "content": "<단답형 1> $(3^{2+\\sqrt{5}} + 3^{2-\\sqrt{5}})^2 - (3^{2+\\sqrt{5}} - 3^{2-\\sqrt{5}})^2$을 간단히 하시오. [4점]",
    "choices": [],
    "answer": "$324$",
    "solution": "$A = 3^{2+\\sqrt{5}}$, $B = 3^{2-\\sqrt{5}}$라 두면 $(A + B)^2 - (A - B)^2 = 4AB$이므로\n$$\\begin{aligned}\n4AB &= 4 \\cdot 3^{2+\\sqrt{5}} \\cdot 3^{2-\\sqrt{5}} \\\\\n&= 4 \\cdot 3^4 \\\\\n&= 4 \\times 81 = 324\n\\end{aligned}$$",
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
    "difficultyReason": "합과 차의 제곱 차 항등식과 실수 지수법칙을 바로 적용하는 기초 단답형이다.",
    "level": "하",
    "primaryMethod": "곱셈공식 $(A+B)^2-(A-B)^2=4AB$로 무리수 지수 부분을 상쇄시켜 $4\\cdot 3^4=324$를 계산한다.",
    "decisiveStep": "$4\\cdot 3^{2+\\sqrt{5}}\\cdot 3^{2-\\sqrt{5}} = 4\\cdot 3^4 = 324$",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
      "templateKey": "TPL_EXPONENT_LAW_EVALUATION",
      "why": "high2-math1-algebra.json H2-M1-RPM-005(FAMILY_ACTIVE) 기준: 곱셈공식과 실수 지수법칙으로 지수식 값을 계산하는 문항"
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
        "곱셈공식"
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
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "<단답형 2> $0 \\le x < 2\\pi$일 때, 방정식 $\\sin^2 x + 6\\cos x + k = 0$이 실근을 갖도록 하는 실수 $k$의 값의 범위를 구하시오. [5점]",
    "choices": [],
    "answer": "$-6 \\le k \\le 6$",
    "solution": "$\\sin^2 x = 1 - \\cos^2 x$를 대입하고 $u = \\cos x$라 치환하면 $0 \\le x < 2\\pi$에서 $-1 \\le u \\le 1$이다.\n$$\\begin{aligned}\n(1 - u^2) + 6u + k &= 0 \\\\\nk &= u^2 - 6u - 1 = (u - 3)^2 - 10\n\\end{aligned}$$\n구간 $-1 \\le u \\le 1$에서 $g(u) = (u - 3)^2 - 10$은 감소함수이므로\n- $u = 1$일 때 최솟값 $g(1) = 1 - 6 - 1 = -6$\n- $u = -1$일 때 최댓값 $g(-1) = 1 + 6 - 1 = 6$\n\n\n따라서 실근이 존재할 실수 $k$의 값의 범위는 $-6 \\le k \\le 6$이다.",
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
    "difficultyReason": "삼각방정식의 실근 존재 여부를 코사인 치환 범위 $[-1, 1]$에서의 이차함수 치역 문제로 전환해야 한다.",
    "level": "중",
    "primaryMethod": "$u=\\cos x\\in[-1,1]$로 치환해 $k=u^2-6u-1$의 치역을 구함으로써 실근 존재 조건을 찾는다.",
    "decisiveStep": "$u\\in[-1,1]$에서 $(u-3)^2-10$의 최솟값 $-6$, 최댓값 $6$을 얻는다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-035(RPM_ONLY) 기준: 코사인 치환 후 이차함수 치역으로 삼각방정식 실근 조건을 구하는 문항으로 ACTIVE 매핑 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각방정식",
        "이차함수"
      ],
      "coreConcepts": [
        "삼각방정식",
        "치역"
      ],
      "skill": [
        "치환",
        "이차함수"
      ],
      "conditions": [
        "닫힌구간",
        "실근"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학I",
    "courseKey": "H15-M1",
    "curriculum": "2015",
    "standardUnitKey": "H15-M1-07",
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_EQUATION",
    "conceptClusterKey": "",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_EQUATION"
    ],
    "content": "<단답형 3> $-1 < t < 1$인 실수 $t$에 대하여 $x$에 대한 방정식 $\\sin\\frac{\\pi}{6}x = t$ ($0 \\le x < 12$)의 두 실근의 차를 $f(t)$라 하고, $x$에 대한 방정식 $\\cos\\frac{\\pi}{6}x = t$ ($0 \\le x < 12$)의 두 실근의 차를 $g(t)$라 하자. $g(t) - f(t)$의 값 중에서 가장 큰 자연수를 $m$이라 할 때, $1 \\le n \\le m$인 자연수 $n$에 대하여 $g(t) - f(t) = n$을 만족시키는 $t$의 값을 $a_n$이라 하자.\n\n\n(1) $m$의 값을 구하시오. [3점]\n(2) $a_1^2 + a_2^2 + \\cdots + a_m^2$의 값을 $S$라 할 때, $6S$의 값을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $11$; (2) $33$",
    "solution": "$\\theta = \\frac{\\pi}{6}x$라 두면 $0 \\le \\theta < 2\\pi$이다. $\\sin a = t$ ($-\\frac{\\pi}{2} < a < \\frac{\\pi}{2}$)로 놓자.\n- $t > 0$ ($0 < a < \\frac{\\pi}{2}$)일 때: $\\sin\\theta = t$의 두 근은 $a, \\pi - a$이므로 $f(t) = \\frac{6}{\\pi}(\\pi - 2a) = 6 - \\frac{12a}{\\pi}$이고, $\\cos\\theta = t$의 두 근은 $\\frac{\\pi}{2} - a, \\frac{3\\pi}{2} + a$이므로 $g(t) = \\frac{6}{\\pi}(\\pi + 2a) = 6 + \\frac{12a}{\\pi}$이다. 따라서 $g(t) - f(t) = \\frac{24a}{\\pi} \\in (0, 12)$이다.\n- $t \\le 0$일 때: $\\sin\\theta = t$의 두 근의 차와 $\\cos\\theta = t$의 두 근의 차가 같아 $g(t) - f(t) = 0$이다.\n\n\n(1) $0 \\le g(t)-f(t)<12$이므로 가장 큰 자연수는 $m = 11$이다.\n(2) $g(t) - f(t) = \\frac{24a}{\\pi} = n$에서 $a = \\frac{n\\pi}{24}$이므로 $a_n = \\sin\\frac{n\\pi}{24}$ ($1 \\le n \\le 11$)이다.\n여각 관계 $\\sin\\frac{(12-n)\\pi}{24} = \\cos\\frac{n\\pi}{24}$를 이용하면\n$$S = \\sum_{n=1}^{11} \\sin^2\\frac{n\\pi}{24} = 5 \\times 1 + \\sin^2\\frac{\\pi}{4} = 5 + \\frac{1}{2} = \\frac{11}{2}$$\n따라서 $6S = 6 \\times \\frac{11}{2} = 33$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사인·코사인 방정식의 두 근의 차를 $t$의 부호별로 구한 뒤, 역삼각 각을 도출해 여각 제곱합까지 연결하는 최고난도 단답형이다.",
    "level": "상",
    "primaryMethod": "$t>0$과 $t\\le 0$으로 나누어 두 실근의 차 $f(t), g(t)$를 구하고 $g(t)-f(t)=\\frac{24a}{\\pi}$에서 $a_n=\\sin\\frac{n\\pi}{24}$의 제곱합을 여각 쌍으로 계산한다.",
    "decisiveStep": "$g(t)-f(t)=\\frac{24a}{\\pi}\\in(0,12)$에서 $m=11$을 얻고, $\\sum_{n=1}^{11}\\sin^2\\frac{n\\pi}{24}=\\frac{11}{2}$을 구한다.",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-035(RPM_ONLY) 기준: 사인·코사인 방정식의 두 근의 차와 여각 제곱합을 구하는 문항으로 ACTIVE 매핑 미확정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "삼각방정식",
        "삼각함수의성질"
      ],
      "coreConcepts": [
        "삼각방정식",
        "삼각함수의상호관계"
      ],
      "skill": [
        "경우분류",
        "대칭성"
      ],
      "conditions": [
        "열린구간",
        "자연수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서답형",
    "score": 10,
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
    "content": "<서술형 1> $12^8$의 자리의 수를 $a$, 최고 자리의 숫자를 $b$라 할 때, 다음 물음에 답하시오. [총 10점]\n(단, $\\log 2 = 0.301, \\log 3 = 0.477$로 계산한다.)\n\n\n(1) $\\log 12^8$의 값을 구하시오. [3점]\n(2) $a$의 값을 구하시오. [3점]\n(3) $b$의 값을 구하시오. [3점]\n(4) $a - b$의 값을 구하시오. [1점]",
    "choices": [],
    "answer": "(1) $8.632$; (2) $9$; (3) $4$; (4) $5$",
    "solution": "(1) $\\log 12 = \\log(2^2 \\times 3) = 2\\log 2 + \\log 3 = 2(0.301) + 0.477 = 1.079$이므로\n$$\\log 12^8 = 8 \\log 12 = 8 \\times 1.079 = 8.632$$\n(2) 정수 부분이 $8$이므로 $10^8 < 12^8 < 10^9$이다. 따라서 $12^8$은 $9$자리 자연수이므로 $a = 9$이다.\n(3) 소수 부분이 $0.632$이고, $\\log 4 = 2\\log 2 = 0.602$, $\\log 5 = 1 - \\log 2 = 0.699$이므로\n$$\\log 4 < 0.632 < \\log 5$$\n따라서 최고 자리의 숫자는 $b = 4$이다.\n(4) $a - b = 9 - 4 = 5$이다.",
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
    "difficultyReason": "상용로그의 정수·소수 부분을 이용해 큰 거듭제곱 자연수의 자릿수와 최고 자리 숫자를 구하는 표준 서술형이다.",
    "level": "중",
    "primaryMethod": "상용로그 $\\log 12^8=8.632$의 정수 부분 $8$로 자릿수 $a=9$를 구하고, 소수 부분 $0.632$를 $\\log 4, \\log 5$와 비교해 최고 자리 숫자 $b=4$를 구한다.",
    "decisiveStep": "$\\log 12^8 = 8.632$에서 $a=9$, $\\log 4 < 0.632 < \\log 5$에서 $b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "high2-math1-algebra.json H2-M1-RPM-011(RPM_ONLY) 기준: 상용로그의 정수·소수 부분으로 자릿수와 최고 자리 숫자를 구하는 문항으로 ACTIVE 매핑 미확정"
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
        "정수부분"
      ],
      "skill": [
        "대소비교",
        "대입"
      ],
      "conditions": [
        "자연수"
      ]
    },
    "hold": "RPM_ONLY"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서답형",
    "score": 10,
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
    "content": "<서술형 2> 좌표평면에서 점 $(t, r^t)$에서만 만나는 두 곡선 $y = r^x, y = \\log_r x$ ($r > 0, r \\ne 1$)에 대하여 함수 $f(x)$를\n$$f(x) = \\begin{cases} r^x & (x < t) \\\\ \\log_r x & (x \\ge t) \\end{cases}$$\n라 하자. 함수 $g(x) = f(x) - 2t$의 그래프와 그 역함수 $y = g^{-1}(x)$의 그래프가 서로 다른 세 점에서 만난다. 만나는 서로 다른 세 점의 $x$좌표가 $\\alpha, \\beta, t$ ($\\alpha < \\beta < t$)일 때, $12 \\times \\left| g\\left(\\frac{1}{\\alpha}\\right) \\times g\\left(\\frac{1}{\\alpha^2}\\right) \\right|$의 값을 구하시오. (단, $\\alpha$는 상수이다.) [10점]",
    "choices": [],
    "answer": "$112$",
    "solution": "$y = r^x$와 역함수 $y = \\log_r x$가 오직 한 점 $(t, r^t)$에서만 만나므로 교점은 $y = x$ 위에 있어 $r^t = t > 0$이다.\n$g(x) = f(x) - 2t$에서 $g(t) = t - 2t = -t$이다.\n$x = t$가 $y = g(x)$와 $y = g^{-1}(x)$의 교점의 $x$좌표이므로 $(t, -t)$의 대칭점 $(-t, t)$도 교점이다. 즉 $g(-t) = t$이다.\n$-t < t$이므로 $g(-t) = r^{-t} - 2t = \\frac{1}{t} - 2t = t$에서 $3t^2 = 1$, 즉 $t = \\frac{1}{\\sqrt{3}}$이다.\n$r^t=t<1$이므로 $0<r<1$이고 $g$는 연속이고 감소한다. $x=-t$에서 $g(x)-x=2t>0$이고 $x=t$에서 $g(x)-x=-2t<0$이므로 그 사이에 $g(x)=x$인 점이 있다. 그 점도 역함수와의 교점이다. 교점이 정확히 세 개이므로 세 $x$좌표는 $-t,\\beta,t$이다. 따라서 $\\alpha = -t = -\\frac{1}{\\sqrt{3}}$이다.\n이제 $\\frac{1}{\\alpha} = -\\sqrt{3} = -3t < t$이고 $\\frac{1}{\\alpha^2} = 3 > t$이므로\n$$\\begin{aligned}\ng\\left(\\frac{1}{\\alpha}\\right) &= g(-3t) = r^{-3t} - 2t = t^{-3} - 2t = 3\\sqrt{3} - \\frac{2}{\\sqrt{3}} = \\frac{7}{\\sqrt{3}} \\\\\ng\\left(\\frac{1}{\\alpha^2}\\right) &= g(3) = \\log_r 3 - 2t = \\log_r(t^{-2}) - 2t = -2\\log_r t - 2t = -2t - 2t = -\\frac{4}{\\sqrt{3}}\n\\end{aligned}$$\n따라서\n$$12 \\times \\left| g\\left(\\frac{1}{\\alpha}\\right) \\times g\\left(\\frac{1}{\\alpha^2}\\right) \\right| = 12 \\times \\left|\\frac{7}{\\sqrt{3}} \\times \\left(-\\frac{4}{\\sqrt{3}}\\right)\\right| = 12 \\times \\frac{28}{3} = 112$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순수 수식·텍스트 문항이므로 그림이 불필요하다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수식 전개만으로 완결되는 풀이이다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각정의 지수·로그함수의 역함수 교점 대칭성을 이용해 $t$를 결정하고 $r^t=t$를 로그 변환에 다시 활용해야 하는 최고난도 서술형이다.",
    "level": "상",
    "primaryMethod": "단일 교점 $(t, t)$와 $g(-t)=t$ 대칭성으로 $t=\\frac{1}{\\sqrt{3}}$, $\\alpha=-\\frac{1}{\\sqrt{3}}$을 구한 뒤 구간별 식에 $\\frac{1}{\\alpha}, \\frac{1}{\\alpha^2}$을 대입해 계산한다.",
    "decisiveStep": "$g(-t)=t$에서 $t=\\frac{1}{\\sqrt{3}}$을 구하고 $\\log_r 3 = \\log_r t^{-2} = -2t$로 $g(3)$을 계산한다.",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그함수의 활용",
      "l4": "그래프 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high2-math1-algebra.json H2-M1-RPM-028(DIRECT_ACTIVE) 기준: 지수·로그 조각함수와 역함수 그래프의 교점 대칭성을 이용하는 문항"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "subject": "수학I",
      "unit": [
        "지수함수",
        "역함수"
      ],
      "coreConcepts": [
        "역함수",
        "대칭성"
      ],
      "skill": [
        "교점",
        "대입"
      ],
      "conditions": [
        "상수",
        "실수"
      ]
    },
    "hold": ""
  }
];
