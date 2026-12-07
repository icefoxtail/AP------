window.examTitle = "22_매산고_1학기_중간_고2_수학I_유사2";
window.examDisplayTitle = "22_매산고_1학기_중간_고2_수학I_유사2";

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
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-PROP"
    ],
    "content": "$\\log_6 18 + \\log_6 12$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "밑이 같은 두 로그의 합은 진수의 곱의 로그와 같으므로\n\n\n$$\\begin{aligned} \\log_6 18 + \\log_6 12 &= \\log_6 (18 \\times 12) \\\\ &= \\log_6 216 \\\\ &= \\log_6 6^3 = 3 \\end{aligned}$$\n\n\n이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "로그의 덧셈 성질을 한 번 적용해 6의 거듭제곱 값을 구하는 기초 문항이다.",
    "primaryMethod": "밑이 6으로 같은 로그의 덧셈을 진수의 곱 log_6(18*12)=log_6 216으로 합쳐 3을 구한다.",
    "decisiveStep": "log_6(18*12) = log_6 6^3 = 3을 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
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
        "로그"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-009",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RADICAL-EXP"
    ],
    "content": "$\\sqrt[5]{25\\sqrt{5\\sqrt[3]{125}}} = 5^k$일 때, $k$의 값은? [3.9점]",
    "choices": [
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{3}{5}$",
      "$\\frac{4}{5}$",
      "$\\frac{6}{5}$"
    ],
    "answer": "③",
    "solution": "안쪽 근호부터 차례로 간단히 하면\n\n\n$$\\begin{aligned} \\sqrt[3]{125} &= 5 \\\\ \\sqrt{5\\sqrt[3]{125}} &= \\sqrt{5 \\cdot 5} = 5 \\\\ \\sqrt[5]{25\\sqrt{5\\sqrt[3]{125}}} &= \\sqrt[5]{25 \\cdot 5} = \\sqrt[5]{5^3} = 5^{\\frac{3}{5}} \\end{aligned}$$\n\n\n이므로 $k = \\frac{3}{5}$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "삼중 근호를 안쪽부터 정리해 유리수 지수로 나타내는 기본 문항이다.",
    "primaryMethod": "삼중 근호의 가장 안쪽 cbrt(125)=5부터 차례로 풀어 (5^3)^(1/5)=5^(3/5)을 구한다.",
    "decisiveStep": "안쪽 근호를 차례로 벗겨 5^(3/5)로 정리하는 단계",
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
        "거듭제곱근"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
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
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_GRAPH",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_GRAPH",
      "H15-M1-03-INV-VAL"
    ],
    "content": "함수 $f(x) = 4^x$와 $f(x)$의 역함수 $g(x)$에 대하여 $f(2) + g(64)$의 값은? [3.9점]",
    "choices": [
      "$18$",
      "$19$",
      "$20$",
      "$21$",
      "$22$"
    ],
    "answer": "②",
    "solution": "$f(x) = 4^x$이므로 $f(2) = 4^2 = 16$이다.\n\n\n또 $g(x)$는 $f(x)$의 역함수이고 $4^3 = 64$, 즉 $f(3) = 64$이므로 $g(64) = 3$이다.\n\n\n따라서 $f(2) + g(64) = 16 + 3 = 19$이고 정답은 ②이다.",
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
    "difficultyReason": "지수함수의 함숫값과 역함수 함숫값을 바로 구해 합산하는 기초 문항이다.",
    "primaryMethod": "지수함수 f(2)=4^2=16과 역함수 성질 f(3)=64 <=> g(64)=3을 이용해 두 값의 합을 구한다.",
    "decisiveStep": "역함수의 정의로부터 g(64)=3을 구해 16+3=19를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "역함수"
    },
    "crossConceptKeys": [
      "CC_INVERSE_FUNCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수함수",
        "역함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대입",
        "역함수"
      ],
      "condition": []
    },
    "hold": "BINDING_GAP",
    "rpmPrimaryRecordId": "H2-M1-RPM-013",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 그래프"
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
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_RELATION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_RELATION",
      "H15-M1-05-ANGLE-CONV"
    ],
    "content": "$\\cos\\left(\\frac{3\\pi}{2} + \\theta\\right)\\sin(\\pi - \\theta) + \\cos\\left(\\frac{\\pi}{2} + \\theta\\right)\\sin(2\\pi - \\theta)$를 간단히 하면? [3.8점]",
    "choices": [
      "$-2\\cos^2\\theta$",
      "$-2\\sin^2\\theta$",
      "$2\\cos^2\\theta$",
      "$2\\sin^2\\theta$",
      "$1$"
    ],
    "answer": "④",
    "solution": "삼각함수의 각 변환 성질에 의하여\n\n\n$$\\begin{aligned} \\cos\\left(\\frac{3\\pi}{2} + \\theta\\right) &= \\sin\\theta, & \\sin(\\pi - \\theta) &= \\sin\\theta \\\\ \\cos\\left(\\frac{\\pi}{2} + \\theta\\right) &= -\\sin\\theta, & \\sin(2\\pi - \\theta) &= -\\sin\\theta \\end{aligned}$$\n\n\n이므로 주어진 식은\n\n\n$$\\sin\\theta \\cdot \\sin\\theta + (-\\sin\\theta)(-\\sin\\theta) = \\sin^2\\theta + \\sin^2\\theta = 2\\sin^2\\theta$$\n\n\n이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "네 개의 삼각함수 각 변환과 부호를 정확히 판정해 동류항을 정리하는 기본 문항이다.",
    "primaryMethod": "3pi/2+theta, pi-theta, pi/2+theta, 2pi-theta 각 변환 공식을 차례로 적용해 모두 sin theta로 정리한다.",
    "decisiveStep": "네 삼각함수의 부호와 함수를 변환하여 sin^2(theta)+sin^2(theta)=2sin^2(theta)를 얻는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각함수의 성질",
      "l4": "각 변환"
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
        "삼각함수의성질"
      ],
      "condition": []
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-034",
    "problemTypeKey": "PT_TRIGONOMETRIC_RELATION",
    "templateKey": "TPL_TRIGONOMETRIC_SYMMETRIC_EXPRESSION_EVALUATION",
    "standardUnit": "삼각함수의 뜻과 값",
    "standardUnitOrder": 5,
    "subUnit": "삼각함수의 관계"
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
    "conceptClusterKey": "H15-M1-05-TRIGONOMETRIC_DEFINITION",
    "category": "삼각함수",
    "tags": [
      "H15-M1-05",
      "H15-M1-05-TRIGONOMETRIC_DEFINITION",
      "H15-M1-05-QUAD-SIGN"
    ],
    "content": "$\\theta$가 제$2$사분면의 각이고 $\\tan\\theta = -\\frac{8}{15}$일 때, $\\sin\\theta$의 값은? [4.0점]",
    "choices": [
      "$-\\frac{15}{17}$",
      "$-\\frac{8}{17}$",
      "$0$",
      "$\\frac{5}{17}$",
      "$\\frac{8}{17}$"
    ],
    "answer": "⑤",
    "solution": "$\\theta$가 제$2$사분면의 각이므로 $\\sin\\theta > 0$이다.\n\n\n세 변의 길이의 비가 $8 : 15 : 17$인 직각삼각형에서 $|\\sin\\theta| = \\frac{8}{17}$이고, 제$2$사분면에서 사인은 양수이므로\n\n\n$$\\sin\\theta = \\frac{8}{17}$$\n\n\n이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "탄젠트 값과 사분면 조건에서 사인 값을 바로 구하는 기초 문항이다.",
    "primaryMethod": "피타고라스 삼각형 (8, 15, 17)으로 |sin theta|=8/17을 구한 뒤 제2사분면 부호(sin theta>0)를 적용한다.",
    "decisiveStep": "제2사분면에서 sin theta > 0임을 판정하여 8/17을 구하는 단계",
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
      "given": [
        "삼각함수",
        "각"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "삼각비",
        "사분면"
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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-NTH-ROOT"
    ],
    "content": "$n$이 $2$ 이상의 자연수일 때, 다음 <보기> 중 옳은 것만을 있는 대로 고른 것은? [4.2점]\n\n\n<보기> ㄱ. $n$이 짝수일 때, 음의 실수 $a$의 $n$제곱근 중에서 실수인 것은 존재하지 않는다. ㄴ. $n$이 홀수일 때, 음의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\sqrt[n]{a}$뿐이다. ㄷ. $n$이 짝수일 때, 양의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\sqrt[n]{a}$뿐이다. ㄹ. $n$이 홀수일 때, 양의 실수 $a$의 $n$제곱근 중에서 실수인 것은 $\\sqrt[n]{a}, -\\sqrt[n]{a}$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "방정식 $x^n = a$의 실수해는 $n$의 홀짝성과 $a$의 부호에 따라 다음과 같다.\n\n\n* ㄱ. $n$이 짝수일 때 $x^n \\ge 0$이므로 $a < 0$이면 실수해가 존재하지 않는다. (참)\n* ㄴ. $n$이 홀수이고 $a < 0$일 때, 실수해는 $\\sqrt[n]{a}$ $1$개뿐이다. (참)\n* ㄷ. $n$이 짝수이고 $a > 0$일 때, 실수해는 $\\sqrt[n]{a}, -\\sqrt[n]{a}$의 $2$개이다. (거짓)\n* ㄹ. $n$이 홀수이고 $a > 0$일 때, 실수해는 $\\sqrt[n]{a}$ $1$개뿐이다. (거짓)\n\n\n따라서 옳은 것은 ㄱ, ㄴ이고 정답은 ①이다.",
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
    "primaryMethod": "n의 홀짝성과 a의 부호에 따라 x^n=a의 실수근 개수와 기호 표현을 네 보기별로 판별한다.",
    "decisiveStep": "짝수 제곱근(양수 2개, 음수 0개)과 홀수 제곱근(항상 1개)의 실근 개수를 구분하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "거듭제곱근",
      "l4": "n제곱근"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "거듭제곱근",
        "자연수"
      ],
      "goal": [
        "실근"
      ],
      "method": [
        "경우분류"
      ],
      "condition": [
        "자연수",
        "실수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-001",
    "problemTypeKey": "PT_EXPONENT_LAW_APPLICATION",
    "templateKey": "TPL_EXPONENT_LAW_STATEMENT_AUDIT",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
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
    "subUnitKey": "H15-M1-02-EXPONENT_LOG_APPLICATION",
    "conceptClusterKey": "H15_M1_02_EXPONENT_LOG_APPLICATION",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-LOG-SYS"
    ],
    "content": "세 양수 $a, b, c$ ($a \\ne 1$)가 $\\log_a bc = 5$, $\\log_a b - \\log_a c = 1$, $\\log_a \\frac{b + c}{20} = 1$을 만족시킬 때, $ab + c$의 값은? [4.3점]",
    "choices": [
      "$272$",
      "$276$",
      "$280$",
      "$284$",
      "$288$"
    ],
    "answer": "①",
    "solution": "$u = \\log_a b$, $v = \\log_a c$라 두면 로그의 성질에 의하여\n\n\n$$u + v = 5, \\qquad u - v = 1$$\n\n\n이다. 두 식을 연립하면 $u = 3$, $v = 2$이므로 $b = a^3$, $c = a^2$이다.\n\n\n세 번째 조건 $\\log_a \\frac{b + c}{20} = 1$에서 $\\frac{b + c}{20} = a$이므로\n\n\n$$\\begin{aligned} \\frac{a^3 + a^2}{20} &= a \\\\ a^3 + a^2 - 20a &= 0 \\\\ a(a + 5)(a - 4) &= 0 \\end{aligned}$$\n\n\n$a > 0$, $a \\ne 1$이므로 $a = 4$이다. 따라서 $b = 4^3 = 64$, $c = 4^2 = 16$이므로\n\n\n$$ab + c = 4 \\times 64 + 16 = 272$$\n\n\n이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "로그 연립방정식으로 b, c를 a의 거듭제곱으로 나타낸 뒤 삼차방정식에서 양수 밑을 구해야 한다.",
    "primaryMethod": "log_a b, log_a c를 연립해 b=a^3, c=a^2을 구한 뒤 세 번째 로그 식에 대입해 a=4를 찾는다.",
    "decisiveStep": "(a^3+a^2)/20 = a에서 양수 밑 a=4를 구해 ab+c=272를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "곱·몫·거듭제곱"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그",
        "양수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "연립방정식",
        "로그"
      ],
      "condition": [
        "양수",
        "밑"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-010",
    "problemTypeKey": "PT_LOG_APPLICATION",
    "templateKey": "TPL_LOG_EXPONENTIAL_EQUATION_SYSTEM_SOLVE",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "지수와 로그의 활용"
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
    "subUnitKey": "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "LOGARITHMIC_FUNCTION_APPLICATION",
    "category": "로그함수",
    "tags": [
      "H15-M1-04",
      "H15-M1-04-LOGARITHMIC_FUNCTION_APPLICATION",
      "H15-M1-04-LOG-EQ-SUB"
    ],
    "content": "방정식 $\\log_5 x - \\log_x 125 = 2$의 두 근의 곱은? [4.4점]",
    "choices": [
      "$5$",
      "$25$",
      "$125$",
      "$625$",
      "$3125$"
    ],
    "answer": "②",
    "solution": "로그의 밑과 진수 조건에서 $x > 0$, $x \\ne 1$이다.\n\n\n$t = \\log_5 x$라 두면 $t \\ne 0$이고, 밑 변환 공식에 의하여 $\\log_x 125 = \\frac{\\log_5 125}{\\log_5 x} = \\frac{3}{t}$이다.\n\n\n$$\\begin{aligned} t - \\frac{3}{t} &= 2 \\\\ t^2 - 2t - 3 &= 0 \\\\ (t - 3)(t + 1) &= 0 \\end{aligned}$$\n\n\n이므로 $t = 3$ 또는 $t = -1$이다. 따라서 두 근은 $x = 5^3 = 125$와 $x = 5^{-1} = \\frac{1}{5}$이며, 모두 $x > 0, x \\ne 1$을 만족한다.\n\n\n두 근의 곱은 $125 \\times \\frac{1}{5} = 25$이므로 정답은 ②이다.",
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
    "primaryMethod": "t=log_5 x로 치환하고 log_x 125=3/t로 바꾸어 이차방정식 t^2-2t-3=0의 두 근을 구한다.",
    "decisiveStep": "t=3, -1에서 x=125, 1/5을 구해 곱 25를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그함수",
      "l3": "로그방정식",
      "l4": "치환"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "로그방정식"
      ],
      "goal": [
        "곱"
      ],
      "method": [
        "치환",
        "밑변환"
      ],
      "condition": [
        "밑",
        "진수조건"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-024",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그함수",
    "standardUnitOrder": 4,
    "subUnit": "로그함수의 활용"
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
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-INEQ-PROD"
    ],
    "content": "두 함수 $f(x) = -x^2 + 10x - 13$과 $g(x) = -x + 5$에 대하여 부등식 $$\\left(\\frac{1}{3}\\right)^{-f(x)g(x)} \\le 9^{4g(x)}$$ 을 만족시키는 모든 자연수 $x$의 값의 합은? [4.4점]",
    "choices": [
      "$21$",
      "$22$",
      "$23$",
      "$24$",
      "$25$"
    ],
    "answer": "④",
    "solution": "밑을 $3$으로 통일하면\n\n\n$$3^{f(x)g(x)} \\le 3^{8g(x)}$$\n\n\n이다. 밑 $3 > 1$이므로 지수의 부등호 방향이 유지되어\n\n\n$$\\begin{aligned} f(x)g(x) &\\le 8g(x) \\\\ g(x){f(x) - 8} &\\le 0 \\end{aligned}$$\n\n\n이다. 여기서 $f(x) - 8 = -x^2 + 10x - 21 = -(x - 3)(x - 7)$이고 $g(x) = -(x - 5)$이므로\n\n\n$${-(x - 5)}{-(x - 3)(x - 7)} = (x - 3)(x - 5)(x - 7) \\le 0$$\n\n\n이다. 따라서 실수 해는 $x \\le 3$ 또는 $5 \\le x \\le 7$이고, 이를 만족시키는 자연수 $x$는 $1, 2, 3, 5, 6, 7$이다.\n\n\n모든 자연수 $x$의 합은 $1 + 2 + 3 + 5 + 6 + 7 = 24$이므로 정답은 ④이다.",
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
    "difficultyReason": "지수부등식을 g(x)로 인수분해한 뒤 이차식·일차식의 부호 곱이 0 이하인 자연수를 모두 찾아야 한다.",
    "primaryMethod": "밑을 3으로 통일해 g(x){f(x)-8}<=0을 세우고 삼차부등식 (x-3)(x-5)(x-7)<=0의 자연수 해를 구한다.",
    "decisiveStep": "g(x){f(x)-8}=(x-3)(x-5)(x-7)<=0에서 자연수 1,2,3,5,6,7을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수부등식",
      "l4": "밑의 범위에 따른 부등호"
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "지수부등식",
        "이차함수",
        "일차함수"
      ],
      "goal": [
        "합"
      ],
      "method": [
        "인수분해",
        "부등식"
      ],
      "condition": [
        "자연수"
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
    "conceptClusterKey": "H15-M1-01-EXPONENT",
    "category": "지수",
    "tags": [
      "H15-M1-01",
      "H15-M1-01-EXPONENT",
      "H15-M1-01-RECIP-EXP"
    ],
    "content": "$a > 0$이고 $a^x + a^{-x} = 5$일 때, $\\frac{a^{2x} + 1}{a^{3x} + a^{-x}} = \\frac{q}{p}$이다. 이때 $p - q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [4.5점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$t = a^x$ ($t > 0$)이라 두면 $t + \\frac{1}{t} = 5$이므로 양변에 $t$를 곱하면 $t^2 + 1 = 5t$이다.\n\n\n주어진 분수의 분자·분모에 $t$를 곱하면\n\n\n$$\\frac{t^2 + 1}{t^3 + t^{-1}} = \\frac{t(t^2 + 1)}{t^4 + 1}$$\n\n\n이고, 여기서 $t^4 + 1 = (t^2 + 1)^2 - 2t^2 = (5t)^2 - 2t^2 = 23t^2$이므로\n\n\n$$\\frac{t(t^2 + 1)}{t^4 + 1} = \\frac{t \\cdot 5t}{23t^2} = \\frac{5}{23}$$\n\n\n이다. 서로소인 자연수 $p = 23$, $q = 5$이므로 $p - q = 23 - 5 = 18$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "음의 지수가 포함된 분수식을 a^x의 거듭제곱으로 정리하고 곱셈공식 변형으로 약분해야 한다.",
    "primaryMethod": "t=a^x로 치환해 t^2+1=5t를 얻고 t^4+1=(t^2+1)^2-2t^2=23t^2을 대입해 기약분수 5/23를 구한다.",
    "decisiveStep": "t(t^2+1)/(t^4+1) = 5t^2/(23t^2) = 5/23을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "조건식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "치환",
        "곱셈공식"
      ],
      "condition": [
        "양수",
        "자연수"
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
    "conceptClusterKey": "H15-M1-06-TRIGONOMETRIC_GRAPH",
    "category": "삼각함수의 그래프",
    "tags": [
      "H15-M1-06",
      "H15-M1-06-TRIGONOMETRIC_GRAPH",
      "H15-M1-06-TRIG-PARAM"
    ],
    "content": "함수 $y = a\\cos bx - c$의 최댓값이 $2$, 최솟값이 $-6$이고 주기가 $\\frac{2\\pi}{5}$일 때, 상수 $a + b + c$의 값은? (단, $a > 0, b > 0, c > 0$) [4.6점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$a > 0, b > 0, c > 0$이므로 최댓값과 최솟값, 주기 조건에서\n\n\n$$\\begin{aligned} a &= \\frac{2 - (-6)}{2} = 4 \\\\ -c &= \\frac{2 + (-6)}{2} = -2 \\implies c = 2 \\\\ \\frac{2\\pi}{b} &= \\frac{2\\pi}{5} \\implies b = 5 \\end{aligned}$$\n\n\n이다. 따라서 $a + b + c = 4 + 5 + 2 = 11$이고 정답은 ③이다.",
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
    "difficultyReason": "코사인함수의 최댓값·최솟값·주기 조건에서 세 양수 계수를 구하는 기본 문항이다.",
    "primaryMethod": "최댓값·최솟값에서 진폭 a=4, 중심선 -c=-2를 구하고 주기 2pi/b=2pi/5에서 b=5를 구한다.",
    "decisiveStep": "a=4, b=5, c=2를 구해 a+b+c=11을 계산하는 단계",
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
        "연립방정식"
      ],
      "condition": [
        "양수"
      ]
    },
    "hold": "BINDING_GAP",
    "rpmPrimaryRecordId": "H2-M1-RPM-039",
    "problemTypeKey": "PT_FUNCTION_RECOVERY",
    "templateKey": "TPL_FUNCTION_FORM_FROM_GRAPH",
    "standardUnit": "삼각함수의 그래프",
    "standardUnitOrder": 6,
    "subUnit": "삼각함수의 그래프"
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
    "subUnitKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "conceptClusterKey": "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
    "category": "삼각함수",
    "tags": [
      "H15-M1-07",
      "H15-M1-07-TRIGONOMETRIC_INEQUALITY",
      "H15-M1-07-SYS-TRIG-INEQ"
    ],
    "content": "$0 \\le x < 2\\pi$에서 연립부등식 $\\begin{cases} 2\\cos^2 x + 3\\sin x - 3 \\ge 0 \\\\ \\sin x \\ge \\cos x \\end{cases}$의 해를 $\\alpha \\le x \\le \\beta$라 할 때, $\\alpha \\times \\beta$의 값은? [4.7점]",
    "choices": [
      "$\\frac{5}{24}\\pi^2$",
      "$\\frac{5}{12}\\pi^2$",
      "$\\frac{1}{4}\\pi^2$",
      "$\\frac{5}{8}\\pi^2$",
      "$\\frac{25}{24}\\pi^2$"
    ],
    "answer": "①",
    "solution": "첫 번째 부등식에 $\\cos^2 x = 1 - \\sin^2 x$를 대입하면\n\n\n$$\\begin{aligned} 2(1 - \\sin^2 x) + 3\\sin x - 3 &\\ge 0 \\\\ 2\\sin^2 x - 3\\sin x + 1 &\\le 0 \\\\ (2\\sin x - 1)(\\sin x - 1) &\\le 0 \\end{aligned}$$\n\n\n이므로 $\\frac{1}{2} \\le \\sin x \\le 1$이다. $0 \\le x < 2\\pi$에서 이 범위는\n\n\n$$\\frac{\\pi}{6} \\le x \\le \\frac{5\\pi}{6}$$\n\n\n이다. 두 번째 부등식 $\\sin x \\ge \\cos x$를 $0 \\le x < 2\\pi$에서 풀면\n\n\n$$\\frac{\\pi}{4} \\le x \\le \\frac{5\\pi}{4}$$\n\n\n이다. 두 범위의 공통 구간은 $\\frac{\\pi}{4} \\le x \\le \\frac{5\\pi}{6}$이므로 $\\alpha = \\frac{\\pi}{4}$, $\\beta = \\frac{5\\pi}{6}$이다.\n\n\n$$\\alpha \\times \\beta = \\frac{\\pi}{4} \\cdot \\frac{5\\pi}{6} = \\frac{5}{24}\\pi^2$$\n\n\n따라서 정답은 ①이다.",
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
    "difficultyReason": "이차 삼각부등식과 일차 삼각부등식의 해 구간을 각각 구해 교집합을 취해야 한다.",
    "primaryMethod": "첫째 부등식을 1/2<=sin x<=1로 정리하고 둘째 부등식 sin x>=cos x의 구간과 교집합을 구해 양 끝값을 곱한다.",
    "decisiveStep": "[pi/6, 5pi/6]과 [pi/4, 5pi/4]의 교집합 [pi/4, 5pi/6]을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "주기 구간의 해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "given": [
        "삼각부등식",
        "구간"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "연립부등식",
        "인수분해"
      ],
      "condition": [
        "구간"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_INEQUALITY",
    "templateKey": "TPL_TRIGONOMETRIC_INEQUALITY_INTERVAL_SOLVE",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각부등식"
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
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-EXP-CIRCLE"
    ],
    "content": "방정식 $4^x + 3^{-2y} = 175 + 3 \\cdot 2^{x+3} + 2 \\cdot 3^{2-y}$을 만족시키는 실수 $x, y$에 대하여 $x$의 최댓값을 $\\alpha$, $y$의 최솟값을 $\\beta$라 할 때, $(\\alpha - 2)^{-\\beta}$의 값은? [4.8점]",
    "choices": [
      "$21$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "⑤",
    "solution": "$u = 2^x$ ($u > 0$), $v = 3^{-y}$ ($v > 0$)이라 치환하면 주어진 방정식은\n\n\n$$\\begin{aligned} u^2 + v^2 &= 175 + 24u + 18v \\\\ (u - 12)^2 + (v - 9)^2 &= 175 + 144 + 81 = 400 = 20^2 \\end{aligned}$$\n\n\n이다. 중심이 $(12, 9)$이고 반지름이 $20$인 원 위의 점 $(u, v)$ ($u > 0, v > 0$)에 대하여\n\n\n* $u$의 최댓값은 $12 + 20 = 32$ (이때 $v = 9 > 0$이므로 성립)\n* $v$의 최댓값은 $9 + 20 = 29$ (이때 $u = 12 > 0$이므로 성립)\n\n\n$u = 2^x$는 증가함수이므로 $x$의 최댓값은 $\\alpha = \\log_2 32 = 5$이고, $v = 3^{-y}$는 감소함수이므로 $y$의 최솟값은 $\\beta = -\\log_3 29$이다.\n\n\n따라서\n\n\n$$(\\alpha - 2)^{-\\beta} = (5 - 2)^{\\log_3 29} = 3^{\\log_3 29} = 29$$\n\n\n이므로 정답은 ⑤이다.",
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
    "difficultyReason": "두 지수 변수를 치환해 원의 방정식을 도출하고, v=3^(-y)의 단조감소성을 이용해 y의 최솟값을 구해야 한다.",
    "primaryMethod": "u=2^x, v=3^-y 치환으로 원의 방정식 (u-12)^2+(v-9)^2=20^2을 얻어 u, v의 최댓값에서 alpha, beta를 구한다.",
    "decisiveStep": "u_max=32 => alpha=5, v_max=29 => beta=-log_3 29를 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수방정식",
      "l4": "치환"
    },
    "crossConceptKeys": [
      "CC_CIRCLE_EQUATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "지수방정식",
        "원의방정식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "치환",
        "완전제곱식"
      ],
      "condition": [
        "실수",
        "양수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-019",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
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
    "conceptClusterKey": "H15-M1-02-LOGARITHM",
    "category": "로그",
    "tags": [
      "H15-M1-02",
      "H15-M1-02-LOGARITHM",
      "H15-M1-02-BASE-CHANGE-GEOM"
    ],
    "content": "두 변 $\\mathrm{AB, CD}$가 서로 평행한 사다리꼴 $\\mathrm{ABCD}$에서 $\\overline{\\mathrm{AB}} = 8$, $\\overline{\\mathrm{CD}} = 5$이다. 사다리꼴 $\\mathrm{ABCD}$의 두 대각선이 만나는 점을 $\\mathrm{P}$라 할 때, $\\overline{\\mathrm{AP}} = \\log_a b$, $\\overline{\\mathrm{BP}} = \\log_c b$이고 $\\overline{\\mathrm{BP}} : \\overline{\\mathrm{CP}} = 12 : 5$이다. $\\log_a c + k\\log_c a > 10$이 되도록 하는 정수 $k$의 최솟값은? (단, $a, c$는 $1$이 아닌 양수이다.) [4.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$\\mathrm{AB} \\parallel \\mathrm{CD}$이므로 $\\triangle\\mathrm{APB} \\sim \\triangle\\mathrm{CPD}$이다.\n\n\n따라서 $\\overline{\\mathrm{AP}} : \\overline{\\mathrm{CP}} = \\overline{\\mathrm{AB}} : \\overline{\\mathrm{CD}} = 8 : 5$이므로 $\\overline{\\mathrm{AP}} = \\frac{8}{5}\\overline{\\mathrm{CP}}$이다.\n\n\n조건에서 $\\overline{\\mathrm{BP}} : \\overline{\\mathrm{CP}} = 12 : 5$, 즉 $\\overline{\\mathrm{BP}} = \\frac{12}{5}\\overline{\\mathrm{CP}}$이므로\n\n\n$$\\frac{\\overline{\\mathrm{BP}}}{\\overline{\\mathrm{AP}}} = \\frac{\\frac{12}{5}\\overline{\\mathrm{CP}}}{\\frac{8}{5}\\overline{\\mathrm{CP}}} = \\frac{3}{2}$$\n\n\n이다. 밑 변환 공식에 의하여\n\n\n$$\\frac{\\overline{\\mathrm{BP}}}{\\overline{\\mathrm{AP}}} = \\frac{\\log_c b}{\\log_a b} = \\log_c a = \\frac{3}{2}$$\n\n\n이고 역수 관계에서 $\\log_a c = \\frac{2}{3}$이다. 부등식 $\\log_a c + k\\log_c a > 10$에 대입하면\n\n\n$$\\frac{2}{3} + \\frac{3}{2}k > 10 \\implies 4 + 9k > 60 \\implies k > \\frac{56}{9} = 6.22\\cdots$$\n\n\n이므로 정수 $k$의 최솟값은 $7$이다. 따라서 정답은 ③이다.",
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
    "primaryMethod": "사다리꼴 대각선 닮음비로 BP/AP=3/2을 구하고 밑변환으로 log_c a=3/2을 얻어 일차부등식을 푼다.",
    "decisiveStep": "(log_c b)/(log_a b) = log_c a = 3/2에서 2/3 + 3k/2 > 10을 풀어 k=7을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "로그의 성질",
      "l4": "밑의 변환"
    },
    "crossConceptKeys": [
      "CC_SIMILARITY"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "사다리꼴",
        "로그"
      ],
      "goal": [
        "최솟값"
      ],
      "method": [
        "닮음",
        "밑변환",
        "일차부등식"
      ],
      "condition": [
        "정수"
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
    "standardUnitKey": "H15-M1-03",
    "subUnitKey": "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
    "conceptClusterKey": "EXPONENTIAL_FUNCTION_APPLICATION",
    "category": "지수함수",
    "tags": [
      "H15-M1-03",
      "H15-M1-03-EXPONENTIAL_FUNCTION_APPLICATION",
      "H15-M1-03-PERIODIC-AREA"
    ],
    "content": "$0 \\le x \\le 6$에서 정의된 함수 $f(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $f(x) = \\begin{cases} 2^x - 1 + n & (0 \\le x \\le 1) \\\\ \\log_2(3 - x) + n & (1 < x \\le 2) \\end{cases}$ (나) $2 \\le x \\le 6$인 모든 실수 $x$에 대하여 $f(x) = f(x - 2)$\n\n\n함수 $f(x)$의 그래프와 $x$축, $y$축 및 직선 $x = 6$으로 둘러싸인 부분의 넓이가 $81$이 되도록 하는 모든 정수 $n$의 값의 곱을 $K$라 할 때, $\\frac{|K|}{13}$의 값은? [4.9점]",
    "choices": [
      "$11$",
      "$12$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "④",
    "solution": "$h(x) = f(x) - n$이라 두면 $0 \\le x \\le 1$에서 $h(x) = 2^x - 1$이고, $1 < x \\le 2$에서 $u = 2 - x$라 두면 $h(2 - u) = \\log_2(1 + u)$는 $y = 2^u - 1$의 역함수이다.\n\n\n따라서 $[0, 1]$과 $[1, 2]$의 그래프가 $x$축과 이루는 넓이의 합은 한 변의 길이가 $1$인 정사각형의 넓이 $1$과 같다.\n\n\n$0 \\le h(x) \\le 1$이고 길이 $2$인 주기가 $[0, 6]$에서 $3$번 반복되므로\n\n\n* $n \\ge 0$이면 $f(x) \\ge 0$이고 한 주기의 넓이는 $2n + 1$, 전체 $[0, 6]$의 넓이는 $3(2n + 1) = 81 \\implies 2n + 1 = 27 \\implies n = 13$.\n* $n \\le -1$이면 $f(x) \\le 0$이고 전체 $[0, 6]$의 넓이는 $-3(2n + 1) = 81 \\implies 2n + 1 = -27 \\implies n = -14$.\n\n\n따라서 $K = 13 \\times (-14) = -182$이고 $\\frac{|K|}{13} = 14$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "지수·로그 역함수 조각을 합쳐 단위 정사각형 넓이를 도출하고 x축 위아래 부호에 따른 두 정수 n을 모두 구해야 하는 최고난도 문항이다.",
    "primaryMethod": "역함수 대칭성으로 h(x)=f(x)-n의 한 주기 넓이 1을 구하고 n>=0과 n<=-1 두 경우로 나누어 넓이 81을 만족하는 정수 n을 구한다.",
    "decisiveStep": "±3(2n+1)=81에서 n=13, -14를 구해 |K|/13=14를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 그래프",
      "l4": "평행이동"
    },
    "crossConceptKeys": [
      "CC_INVERSE_FUNCTION",
      "CC_PERIODIC_FUNCTION"
    ],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_PIECEWISE_DOMAIN_PARTITION"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "주기함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "대칭성",
        "경우분류",
        "넓이"
      ],
      "condition": [
        "정수",
        "주기"
      ]
    },
    "hold": "BINDING_GAP",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "questionType": "단답형",
    "score": 4,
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
      "H15-M1-01-IRR-EXP"
    ],
    "content": "<단답형 1> $(5^{1+\\sqrt{7}} + 5^{1-\\sqrt{7}})^2 - (5^{1+\\sqrt{7}} - 5^{1-\\sqrt{7}})^2$을 간단히 하시오. [4점]",
    "choices": [],
    "answer": "$100$",
    "solution": "$A = 5^{1+\\sqrt{7}}$, $B = 5^{1-\\sqrt{7}}$이라 두면 $(A + B)^2 - (A - B)^2 = 4AB$이므로\n\n\n$$\\begin{aligned} 4AB &= 4 \\cdot 5^{1+\\sqrt{7}} \\cdot 5^{1-\\sqrt{7}} \\\\ &= 4 \\cdot 5^2 \\\\ &= 4 \\times 25 = 100 \\end{aligned}$$",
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
    "primaryMethod": "곱셈공식 (A+B)^2-(A-B)^2=4AB로 무리수 지수 부분을 상쇄시켜 4*5^2=100을 계산한다.",
    "decisiveStep": "4 * 5^(1+sqrt(7)) * 5^(1-sqrt(7)) = 4 * 5^2 = 100을 구하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수",
      "l3": "지수법칙",
      "l4": "지수식 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "지수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "곱셈공식",
        "지수법칙"
      ],
      "condition": []
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-003",
    "problemTypeKey": "PT_EXPONENT_CALCULATION",
    "templateKey": "TPL_EXPONENT_RATIONAL_POWER_OPERATION",
    "standardUnit": "지수의 뜻과 성질",
    "standardUnitOrder": 1,
    "subUnit": "지수의 뜻과 성질"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "questionType": "단답형",
    "score": 5,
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
      "H15-M1-07-TRIG-QUAD-RANGE"
    ],
    "content": "<단답형 2> $0 \\le x < 2\\pi$일 때, 방정식 $\\cos^2 x + 8\\sin x + k = 0$이 실근을 갖도록 하는 실수 $k$의 값의 범위를 구하시오. [5점]",
    "choices": [],
    "answer": "$-8 \\le k \\le 8$",
    "solution": "$\\cos^2 x = 1 - \\sin^2 x$를 대입하고 $u = \\sin x$라 치환하면 $0 \\le x < 2\\pi$에서 $-1 \\le u \\le 1$이다.\n\n\n$$\\begin{aligned} (1 - u^2) + 8u + k &= 0 \\\\ k &= u^2 - 8u - 1 = (u - 4)^2 - 17 \\end{aligned}$$\n\n\n구간 $-1 \\le u \\le 1$에서 $g(u) = (u - 4)^2 - 17$은 감소함수이므로\n\n\n* $u = 1$일 때 최솟값 $g(1) = 1 - 8 - 1 = -8$\n* $u = -1$일 때 최댓값 $g(-1) = 1 + 8 - 1 = 8$\n\n\n따라서 실근이 존재할 실수 $k$의 값의 범위는 $-8 \\le k \\le 8$이다.",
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
    "difficultyReason": "삼각방정식의 실근 존재 여부를 사인 치환 범위 [-1, 1]에서의 이차함수 치역 문제로 전환해야 한다.",
    "primaryMethod": "u=sin x in [-1, 1]로 치환해 k=u^2-8u-1의 치역을 구함으로써 실근 존재 조건을 찾는다.",
    "decisiveStep": "u in [-1, 1]에서 (u-4)^2-17의 최솟값 -8, 최댓값 8을 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "삼각방정식",
        "구간"
      ],
      "goal": [
        "범위"
      ],
      "method": [
        "치환",
        "이차함수"
      ],
      "condition": [
        "닫힌구간",
        "실근"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각방정식"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "단답형",
    "score": 6,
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
      "H15-M1-07-TRIG-DIFF-SUM"
    ],
    "content": "<단답형 3> $-1 < t < 1$인 실수 $t$에 대하여 $x$에 대한 방정식 $\\sin\\frac{\\pi}{10}x = t$ ($0 \\le x < 20$)의 두 실근의 차를 $f(t)$라 하고, $x$에 대한 방정식 $\\cos\\frac{\\pi}{10}x = t$ ($0 \\le x < 20$)의 두 실근의 차를 $g(t)$라 하자. $g(t) - f(t)$의 값 중에서 가장 큰 자연수를 $m$이라 할 때, $1 \\le n \\le m$인 자연수 $n$에 대하여 $g(t) - f(t) = n$을 만족시키는 $t$의 값을 $a_n$이라 하자.\n\n\n(1) $m$의 값을 구하시오. [3점] (2) $a_1^2 + a_2^2 + \\cdots + a_m^2$의 값을 $S$라 할 때, $10S$의 값을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $19$; (2) $95$",
    "solution": "$\\theta = \\frac{\\pi}{10}x$라 두면 $0 \\le \\theta < 2\\pi$이다. $\\sin a = t$ ($-\\frac{\\pi}{2} < a < \\frac{\\pi}{2}$)로 놓자.\n\n\n* $t > 0$ ($0 < a < \\frac{\\pi}{2}$)일 때: $\\sin\\theta = t$의 두 근은 $a, \\pi - a$이므로 $f(t) = \\frac{10}{\\pi}(\\pi - 2a) = 10 - \\frac{20a}{\\pi}$이고, $\\cos\\theta = t$의 두 근은 $\\frac{\\pi}{2} - a, \\frac{3\\pi}{2} + a$이므로 $g(t) = \\frac{10}{\\pi}(\\pi + 2a) = 10 + \\frac{20a}{\\pi}$이다. 따라서 $g(t) - f(t) = \\frac{40a}{\\pi} \\in (0, 20)$이다.\n* $t \\le 0$일 때: $\\sin\\theta = t$의 두 근의 차와 $\\cos\\theta = t$의 두 근의 차가 같아 $g(t) - f(t) = 0$이다.\n\n\n(1) $0\\le g(t)-f(t)<20$이므로 가장 큰 자연수는 $m = 19$이다.\n\n\n(2) $g(t) - f(t) = \\frac{40a}{\\pi} = n$에서 $a = \\frac{n\\pi}{40}$이므로 $a_n = \\sin\\frac{n\\pi}{40}$ ($1 \\le n \\le 19$)이다.\n\n\n여각 관계 $\\sin\\frac{(20 - n)\\pi}{40} = \\cos\\frac{n\\pi}{40}$을 이용하면\n\n\n$$S = \\sum_{n=1}^{19} \\sin^2\\frac{n\\pi}{40} = 9 \\times 1 + \\sin^2\\frac{\\pi}{4} = 9 + \\frac{1}{2} = \\frac{19}{2}$$\n\n\n이므로 $10S = 10 \\times \\frac{19}{2} = 95$이다.",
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
    "difficultyReason": "사인·코사인 방정식의 두 근의 차를 t의 부호별로 구한 뒤, 역삼각 각을 도출해 여각 제곱합까지 연결하는 최고난도 단답형이다.",
    "primaryMethod": "t>0과 t<=0으로 나누어 두 실근의 차 f(t), g(t)를 구하고 g(t)-f(t)=40a/pi에서 a_n=sin(n*pi/40)의 제곱합을 여각 쌍으로 계산한다.",
    "decisiveStep": "g(t)-f(t)=40a/pi in (0,20)에서 m=19를 얻고, sum_{n=1}^{19} sin^2(n*pi/40)=19/2를 구하는 단계",
    "rpm": {
      "majorUnit": "삼각함수",
      "midUnit": "삼각함수",
      "l3": "삼각방정식·부등식",
      "l4": "그래프를 이용한 해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_RANGE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "삼각방정식",
        "구간"
      ],
      "goal": [
        "최댓값",
        "식의값"
      ],
      "method": [
        "경우분류",
        "대칭성"
      ],
      "condition": [
        "열린구간",
        "자연수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-035",
    "problemTypeKey": "PT_TRIGONOMETRIC_EQUATION",
    "templateKey": "TPL_TRIGONOMETRIC_EQUATION_BASIC_ROOTS",
    "standardUnit": "삼각방정식과 삼각부등식",
    "standardUnitOrder": 7,
    "subUnit": "삼각방정식"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "서술형",
    "score": 10,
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
      "H15-M1-02-COMMON-LOG"
    ],
    "content": "<서술형 1> $18^6$의 자리의 수를 $a$, 최고 자리의 숫자를 $b$라 할 때, 다음 물음에 답하시오. [총 10점] (단, $\\log 2 = 0.301, \\log 3 = 0.477$로 계산한다.)\n\n\n(1) $\\log 18^6$의 값을 구하시오. [3점] (2) $a$의 값을 구하시오. [3점] (3) $b$의 값을 구하시오. [3점] (4) $a - b$의 값을 구하시오. [1점]",
    "choices": [],
    "answer": "(1) $7.530$; (2) $8$; (3) $3$; (4) $5$",
    "solution": "(1) $\\log 18 = \\log(2 \\times 3^2) = \\log 2 + 2\\log 3 = 0.301 + 2(0.477) = 1.255$이므로\n\n\n$$\\log 18^6 = 6\\log 18 = 6 \\times 1.255 = 7.530$$\n\n\n(2) 정수 부분이 $7$이므로 $10^7 < 18^6 < 10^8$이다. 따라서 $18^6$은 $8$자리 자연수이므로 $a = 8$이다.\n\n\n(3) 소수 부분이 $0.530$이고, $\\log 3 = 0.477$, $\\log 4 = 2\\log 2 = 0.602$이므로\n\n\n$$\\log 3 < 0.530 < \\log 4$$\n\n\n이다. 따라서 최고 자리의 숫자는 $b = 3$이다.\n\n\n(4) $a - b = 8 - 3 = 5$이다.",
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
    "primaryMethod": "상용로그 log 18^6=7.530의 정수 부분 7로 자릿수 a=8을 구하고, 소수 부분 0.530을 log 3, log 4와 비교해 최고 자리 숫자 b=3을 구한다.",
    "decisiveStep": "log 18^6=7.530에서 a=8, log 3 < 0.530 < log 4에서 b=3을 얻는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "로그",
      "l3": "상용로그",
      "l4": "상용로그표·자릿수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "상용로그"
      ],
      "goal": [
        "자릿수",
        "식의값"
      ],
      "method": [
        "대소비교",
        "로그"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": "RPM_ONLY",
    "rpmPrimaryRecordId": "H2-M1-RPM-011",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "로그의 뜻과 성질",
    "standardUnitOrder": 2,
    "subUnit": "로그의 뜻과 성질"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "서술형",
    "score": 10,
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
      "H15-M1-03-PIECEWISE-INV"
    ],
    "content": "<서술형 2> 좌표평면에서 점 $(t, r^t)$에서만 만나는 두 곡선 $y = r^x, y = \\log_r x$ ($r > 0, r \\ne 1$)에 대하여 함수 $f(x)$를 $$f(x) = \\begin{cases} r^x & (x < t) \\\\ \\log_r x & (x \\ge t) \\end{cases}$$ 라 하자. 함수 $g(x) = f(x) - 2t$의 그래프와 그 역함수 $y = g^{-1}(x)$의 그래프가 서로 다른 세 점에서 만난다. 만나는 서로 다른 세 점의 $x$좌표가 $\\alpha, \\beta, t$ ($\\alpha < \\beta < t$)일 때, $3 \\times \\left| g\\left(\\frac{1}{\\alpha}\\right) \\times g\\left(\\frac{1}{\\alpha^4}\\right) \\right|$의 값을 구하시오. (단, $\\alpha$는 상수이다.) [10점]",
    "choices": [],
    "answer": "$42$",
    "solution": "$y = r^x$와 역함수 $y = \\log_r x$가 오직 한 점 $(t, r^t)$에서만 만나므로 교점은 $y = x$ 위에 있어 $r^t = t > 0$이다.\n\n\n$g(x) = f(x) - 2t$에서 $g(t) = t - 2t = -t$이다. $x = t$가 $y = g(x)$와 $y = g^{-1}(x)$의 교점의 $x$좌표이므로 $(t, -t)$의 직선 $y = x$에 대한 대칭점 $(-t, t)$도 교점이다. 즉 $g(-t) = t$이다.\n\n\n$-t < t$이므로 $g(-t) = r^{-t} - 2t = \\frac{1}{t} - 2t = t$에서 $3t^2 = 1$, 즉 $t = \\frac{1}{\\sqrt{3}}$이다.\n\n\n$0 < t < 1$이므로 $0 < r < 1$이고 $g$는 연속인 감소함수이다. $g(-t) = t, g(t) = -t$이므로 세 교점의 $x$좌표는 $-t, \\beta, t$ ($-t < \\beta < t$)이다. 따라서 $\\alpha = -t = -\\frac{1}{\\sqrt{3}}$이다.\n\n\n이제 $\\frac{1}{\\alpha} = -\\sqrt{3} = -3t < t$이고 $\\frac{1}{\\alpha^4} = 9 = t^{-4} > t$이므로\n\n\n$$\\begin{aligned} g\\left(\\frac{1}{\\alpha}\\right) &= g(-3t) = r^{-3t} - 2t = t^{-3} - 2t = 3\\sqrt{3} - \\frac{2}{\\sqrt{3}} = \\frac{7}{\\sqrt{3}} \\\\ g\\left(\\frac{1}{\\alpha^4}\\right) &= g(9) = \\log_r 9 - 2t = \\log_r(t^{-4}) - 2t = -4\\log_r t - 2t = -4t - 2t = -\\frac{6}{\\sqrt{3}} \\end{aligned}$$\n\n\n이다. 따라서\n\n\n$$3 \\times \\left| g\\left(\\frac{1}{\\alpha}\\right) \\times g\\left(\\frac{1}{\\alpha^4}\\right) \\right| = 3 \\times \\left| \\frac{7}{\\sqrt{3}} \\times \\left(-\\frac{6}{\\sqrt{3}}\\right) \\right| = 3 \\times 14 = 42$$\n\n\n이다.",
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
    "difficultyReason": "조각정의 지수·로그함수의 역함수 교점 대칭성을 이용해 t를 결정하고 r^t=t를 로그 변환에 다시 활용해야 하는 최고난도 서술형이다.",
    "primaryMethod": "단일 교점 (t, t)와 g(-t)=t 대칭성으로 t=1/sqrt(3), alpha=-1/sqrt(3)을 구한 뒤 구간별 식에 1/alpha, 1/alpha^4을 대입해 계산한다.",
    "decisiveStep": "g(-t)=t에서 t=1/sqrt(3)을 구하고 log_r 9 = log_r(t^-4) = -4t로 g(9)를 계산하는 단계",
    "rpm": {
      "majorUnit": "지수함수와 로그함수",
      "midUnit": "지수함수",
      "l3": "지수함수의 활용",
      "l4": "그래프 교점"
    },
    "crossConceptKeys": [
      "CC_INVERSE_FUNCTION",
      "CC_FUNCTION_SYMMETRY"
    ],
    "conditionKeys": [
      "COND_EXACT_INTERSECTION_COUNT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "given": [
        "지수함수",
        "로그함수",
        "역함수"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "역함수",
        "대칭성",
        "대입"
      ],
      "condition": [
        "상수",
        "실수"
      ]
    },
    "hold": "",
    "rpmPrimaryRecordId": "H2-M1-RPM-020",
    "problemTypeKey": "",
    "templateKey": "",
    "standardUnit": "지수함수",
    "standardUnitOrder": 3,
    "subUnit": "지수함수의 활용"
  }
];
