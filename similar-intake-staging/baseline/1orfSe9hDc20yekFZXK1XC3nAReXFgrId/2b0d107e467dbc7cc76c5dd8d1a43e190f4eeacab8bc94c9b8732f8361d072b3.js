/* 25_삼산중_1학기_중간_중2_유사 */
window.examTitle = "25_삼산중_1학기_중간_중2_유사";
window.examDisplayTitle = "25_삼산중_1학기_중간_중2_유사";
window.examMeta = {
  "stem": "25_삼산중_1학기_중간_중2_유사",
  "sourceArchiveFile": "original/middle/m2/1mid/25_삼산중_1학기_중간_중2_수학.js",
  "examFolder": "1mid",
  "grade": "중2",
  "curriculum": "2015",
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-11-12",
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
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "conceptClusterKey": "INEQUALITY_SOLUTION_TEST",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY",
      "INEQUALITY_SOLUTION_TEST"
    ],
    "content": "다음 중 $x = -3$일 때, 참인 부등식을 모두 고른 것은? [3점]\n\n\nㄱ. $x < 4$ ㄴ. $-2x + 1 > 5$ ㄷ. $2 + x \\ge 2$ ㄹ. $3x \\ge x + 1$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "주어진 부등식의 각 $x$ 자리에 $-3$을 대입하여 참과 거짓을 판정한다. $$ \\begin{aligned} \\text{ㄱ: } & -3 < 4 \\text{ (참)} \\ \\text{ㄴ: } & -2(-3) + 1 = 6 + 1 = 7 > 5 \\text{ (참)} \\ \\text{ㄷ: } & 2 + (-3) = -1 \\ge 2 \\text{ (거짓)} \\ \\text{ㄹ: } & 3(-3) = -9, \\quad -3 + 1 = -2 \\implies -9 \\ge -2 \\text{ (거짓)} \\end{aligned} $$ 따라서 참인 부등식은 ㄱ, ㄴ이므로 정답은 ①이다.",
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
    "difficultyReason": "음수 값을 직접 대입해 단순 대소관계를 점검하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "x=-3을 각 부등식에 대입하여 좌변과 우변의 대소관계를 직접 판별한다.",
    "decisiveStep": "ㄷ(-1>=2)과 ㄹ(-9>=-2)의 거짓 여부를 가려내어 ㄱ, ㄴ 선별",
    "rpm": {
      "majorUnit": "일차부등식과 연립일차방정식",
      "midUnit": "일차부등식",
      "l3": "부등식의 해",
      "l4": "부등식의 참·거짓 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_INEQUALITY_SOLUTION_CHECK",
      "templateKey": "TPL_INEQUALITY_VALUE_SUBSTITUTION",
      "why": "주어진 미지수 값을 대입하여 부등식의 참·거짓을 판정하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_ORDER_COMPARISON"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "부등식",
        "정수"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "대입",
        "연산"
      ],
      "condition": [
        "대소비교"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "POLYNOMIAL_BLANK_REDUCTION",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "POLYNOMIAL_BLANK_REDUCTION"
    ],
    "content": "다음 $\\square$ 안에 알맞은 식을 구하면? [4점]\n\n\n$$4a + 7b + \\square = 2a + 9b$$",
    "choices": [
      "$2a + 2b$",
      "$-2a - 2b$",
      "$a + 2b$",
      "$-2a + 2b$",
      "$-a + 3b$"
    ],
    "answer": "④",
    "solution": "등식의 성질을 이용하여 $\\square$에 대하여 식을 정리한다. $$ \\begin{aligned} \\square &= (2a + 9b) - (4a + 7b) \\ &= 2a + 9b - 4a - 7b \\ &= (2 - 4)a + (9 - 7)b \\ &= -2a + 2b \\end{aligned} $$ 따라서 알맞은 식은 $-2a + 2b$이므로 정답은 ④이다.",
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
    "difficultyReason": "단순 이항과 동류항 덧셈/뺄셈을 적용하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "우변에서 좌변의 다항식을 이항하여 뺀 후 동류항끼리 모아 정리한다.",
    "decisiveStep": "2a-4a=-2a, 9b-7b=2b 동류항 계수 계산",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "어떤 다항식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_POLYNOMIAL_FIND_UNKNOWN",
      "templateKey": "TPL_POLYNOMIAL_ADD_SUBTRACT_BLANK",
      "why": "다항식 덧셈식에서 특정 미지 항을 이항하여 분리하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_POLYNOMIAL_ADDITION"
    ],
    "conditionKeys": [
      "COND_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "다항식"
      ],
      "method": [
        "이항",
        "연산"
      ],
      "condition": [
        "동류항"
      ]
    },
    "hold": ""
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
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "POLYNOMIAL_COEFFICIENT_EXTRACTION",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "POLYNOMIAL_COEFFICIENT_EXTRACTION"
    ],
    "content": "$4x(2x + 3y + z) + 2y(y + 2z)$를 간단히 한 식에서 $x^2$의 계수는? [3점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "분배법칙을 이용하여 괄호를 전개하고 $x^2$ 항의 계수를 확인한다. $$ \\begin{aligned} &4x(2x + 3y + z) + 2y(y + 2z) \\ &= 8x^2 + 12xy + 4xz + 2y^2 + 4yz \\end{aligned} $$ 이 전개식에서 $x^2$을 포함하는 항은 $8x^2$이므로 $x^2$의 계수는 $8$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "분배법칙을 적용하여 지정된 항의 계수를 즉시 확인하는 1단계 문항",
    "level": "하",
    "primaryMethod": "분배법칙으로 전개하여 x^2 항인 8x^2의 계수 8을 식별한다.",
    "decisiveStep": "4x * 2x = 8x^2에서 계수 8 추출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "단항식과 다항식의 곱셈",
      "l4": "전개식의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_MONO_POLY_MULTIPLICATION",
      "templateKey": "TPL_POLYNOMIAL_EXPANSION_COEFFICIENT",
      "why": "단항식과 다항식의 곱을 전개하여 특정 차수의 계수를 구하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_DISTRIBUTIVE_LAW"
    ],
    "conditionKeys": [
      "COND_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "given": [
        "다항식",
        "계수"
      ],
      "goal": [
        "계수"
      ],
      "method": [
        "전개",
        "분배법칙"
      ],
      "condition": [
        "차수"
      ]
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQid": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "REPEATING_DECIMAL_NOTATION",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "REPEATING_DECIMAL_NOTATION"
    ],
    "content": "다음 중 순환소수의 표현이 옳은 것은? [4점]",
    "choices": [
      "$0.2777\\cdots = 0.\\dot{2}\\dot{7}$",
      "$1.3525252\\cdots = 1.\\dot{3}5\\dot{2}$",
      "$-2.146146\\cdots = -2.1\\dot{4}\\dot{6}$",
      "$5.4222\\cdots = 5.\\dot{4}\\dot{2}$",
      "$0.6272727\\cdots = 0.6\\dot{2}\\dot{7}$"
    ],
    "answer": "⑤",
    "solution": "순환마디의 양 끝 숫자 위에 점을 찍어 표기하는 규칙을 각 선지별로 검토한다. $$ \\begin{aligned} \\text{① } & 0.2777\\cdots \\text{는 } 7\\text{만 반복되므로 } 0.2\\dot{7} \\text{ (거짓)} \\ \\text{② } & 1.3525252\\cdots \\text{는 순환마디가 } 52\\text{이므로 } 1.3\\dot{5}\\dot{2} \\text{ (거짓)} \\ \\text{③ } & -2.146146\\cdots \\text{는 순환마디가 } 146\\text{이므로 } -2.\\dot{1}4\\dot{6} \\text{ (거짓)} \\ \\text{④ } & 5.4222\\cdots \\text{는 소수점 아래 } 2\\text{만 반복되므로 } 5.4\\dot{2} \\text{ (거짓)} \\ \\text{⑤ } & 0.6272727\\cdots \\text{는 } 6\\text{ 뒤에 } 27\\text{이 반복되므로 } 0.6\\dot{2}\\dot{7} \\text{ (참)} \\end{aligned} $$ 따라서 옳은 것은 ⑤이다.",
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
    "difficultyReason": "순환마디의 점 표기 원칙을 직관적으로 확인하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "순환마디의 시작과 끝 숫자 위에만 점을 찍는 원칙으로 각 선지의 오류를 검토한다.",
    "decisiveStep": "0.6272727...에서 순환마디가 27이므로 0.6(2)(7)의 참 판정",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "순환소수",
      "l4": "순환마디와 표현"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_REPEATING_DECIMAL_NOTATION",
      "templateKey": "TPL_REPEATING_DOT_NOTATION",
      "why": "순환마디의 점 표기 규칙 오류를 검출하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_REPEATING_NOTATION"
    ],
    "conditionKeys": [
      "COND_DECIMAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "순환소수"
      ],
      "goal": [
        "소수"
      ],
      "method": [
        "자릿수"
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
    "displayNo": "5",
    "sourceOrdinal": 5,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "FINITE_DECIMAL_DISCRIMINATION",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "FINITE_DECIMAL_DISCRIMINATION"
    ],
    "content": "다음 분수 중에서 유한소수로 나타낼 수 없는 것은? [4점]",
    "choices": [
      "$\\dfrac{7}{35}$",
      "$\\dfrac{9}{72}$",
      "$\\dfrac{15}{84}$",
      "$\\dfrac{27}{150}$",
      "$\\dfrac{33}{60}$"
    ],
    "answer": "③",
    "solution": "분수를 기약분수로 나타낸 후, 분모의 소인수가 $2$ 또는 $5$뿐인지를 확인한다. $$ \\begin{aligned} \\text{① } & \\frac{7}{35} = \\frac{1}{5} \\implies \\text{분모 소인수 } 5 \\text{ (유한소수)} \\ \\text{② } & \\frac{9}{72} = \\frac{1}{8} = \\frac{1}{2^3} \\implies \\text{분모 소인수 } 2 \\text{ (유한소수)} \\ \\text{③ } & \\frac{15}{84} = \\frac{5}{28} = \\frac{5}{2^2 \\times 7} \\implies \\text{분모에 } 7\\text{이 남아 유한소수 불가(순환소수)} \\ \\text{④ } & \\frac{27}{150} = \\frac{9}{50} = \\frac{9}{2 \\times 5^2} \\implies \\text{분모 소인수 } 2, 5 \\text{ (유한소수)} \\ \\text{⑤ } & \\frac{33}{60} = \\frac{11}{20} = \\frac{11}{2^2 \\times 5} \\implies \\text{분모 소인수 } 2, 5 \\text{ (유한소수)} \\end{aligned} $$ 따라서 유한소수로 나타낼 수 없는 것은 ③이다.",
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
    "difficultyReason": "기약분수 변환 후 분모 소인수 2, 5 여부를 대조하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "기약분수로 약분 후 분모를 소인수분해하여 2, 5 이외의 소인수 존재 여부를 판정한다.",
    "decisiveStep": "15/84 = 5/28 = 5/(2^2*7)에서 소인수 7 식별",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "유한소수와 무한소수",
      "l4": "유한소수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_FINITE_DECIMAL_TEST",
      "templateKey": "TPL_FINITE_DECIMAL_FACTOR_AUDIT",
      "why": "기약분수의 분모 소인수를 분석하여 유한소수 가능 여부를 선별하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_REDUCING_FRACTION"
    ],
    "conditionKeys": [
      "COND_IRREDUCIBLE"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "기약분수",
        "분수"
      ],
      "goal": [
        "유한소수"
      ],
      "method": [
        "소인수분해",
        "약수"
      ],
      "condition": [
        "소인수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "REPEATING_DECIMAL_TO_FRACTION",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "REPEATING_DECIMAL_TO_FRACTION"
    ],
    "content": "다음은 순환소수 $0.\\dot{4}\\dot{7}$을 분수로 나타내는 과정이다. 세 자연수 $A, B, C$에 대하여 $A - B + C$의 값을 구하면? [4점]\n\n\n순환소수 $0.\\dot{4}\\dot{7}$을 $x$라고 하면 ㉠ $x = 0.474747\\cdots$ ㉠의 양변에 $A$를 곱하면 ㉡ $Ax = 47.474747\\cdots$ ㉡에서 ㉠을 변끼리 빼면 $Bx = C$ 따라서 $x = \\dfrac{C}{B}$",
    "choices": [
      "$47$",
      "$48$",
      "$49$",
      "$50$",
      "$51$"
    ],
    "answer": "②",
    "solution": "순환소수를 $10$의 거듭제곱을 이용하여 분수로 나타내는 식을 전개한다. $$ \\begin{aligned} x &= 0.474747\\cdots \\quad \\cdots\\text{ ㉠} \\end{aligned} $$ 순환마디의 길이가 $2$이므로 ㉠의 양변에 $100$을 곱한다. $$ \\begin{aligned} 100x &= 47.474747\\cdots \\quad \\cdots\\text{ ㉡} \\ \\implies A &= 100 \\end{aligned} $$ ㉡에서 ㉠을 변끼리 빼면 소수점 아래 순환마디 부분이 소거된다. $$ \\begin{aligned} 100x - x &= 47 \\ 99x &= 47 \\ \\implies B &= 99, \\quad C = 47 \\end{aligned} $$ 따라서 구하는 식의 값은 다음과 같다. $$ \\begin{aligned} A - B + C &= 100 - 99 + 47 \\ &= 1 + 47 \\ &= 48 \\end{aligned} $$ 그러므로 정답은 ②이다.",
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
    "difficultyReason": "순환소수의 표준 분수 변환 단계를 그대로 따라 계산하는 1단계 문항",
    "level": "하",
    "primaryMethod": "100x - x = 47을 유도하여 A=100, B=99, C=47을 구하고 A-B+C=48을 계산한다.",
    "decisiveStep": "100-99+47=48 연산 도출",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "순환소수",
      "l4": "순환소수를 분수로"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_REPEATING_TO_FRACTION_EQ",
      "templateKey": "TPL_POWERS_OF_TEN_SUBTRACTION",
      "why": "10의 거듭제곱 곱셈과 변변 뺄셈으로 순환마디를 소거하는 대수 템플릿"
    },
    "crossConceptKeys": [
      "CC_ALGEBRAIC_ELIMINATION"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "순환소수"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "방정식",
        "연산"
      ],
      "condition": [
        "자연수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "EXPONENT_LAW_BASIC",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "EXPONENT_LAW_BASIC"
    ],
    "content": "다음 자연수 $x, y$에 대하여 $x + y$의 값을 구하면? [4점]\n\n\n(가) $(a^3)^6 = a^x$ (나) $b^7 \\div b^3 = b^y$",
    "choices": [
      "$22$",
      "$23$",
      "$24$",
      "$25$",
      "$26$"
    ],
    "answer": "①",
    "solution": "지수법칙을 적용하여 $x$와 $y$의 값을 각각 구한다. (가) 거듭제곱의 거듭제곱에서는 지수끼리 곱한다. $$ (a^3)^6 = a^{3 \\times 6} = a^{18} \\implies x = 18 $$ (나) 밑이 같은 거듭제곱의 나눗셈에서는 지수끼리 뺀다. $$ b^7 \\div b^3 = b^{7 - 3} = b^4 \\implies y = 4 $$ 따라서 $x + y$의 값은 다음과 같다. $$ x + y = 18 + 4 = 22 $$ 그러므로 정답은 ①이다.",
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
    "difficultyReason": "지수법칙 공식 2가지를 독립적으로 적용하여 합하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "거듭제곱의 곱 (3*6=18)과 나눗셈의 차 (7-3=4)를 적용하여 x+y=22를 계산한다.",
    "decisiveStep": "x=18, y=4 도출 후 18+4=22 계산",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "지수법칙",
      "l4": "지수의 곱과 나눗셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_EXPONENT_LAWS_BASIC",
      "templateKey": "TPL_EXPONENT_PRODUCT_QUOTIENT",
      "why": "기본 지수법칙을 적용하여 미지 지수를 구하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "거듭제곱"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "사칙연산",
        "연산"
      ],
      "condition": [
        "자연수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "conceptClusterKey": "INEQUALITY_PROPERTIES_AUDIT",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY",
      "INEQUALITY_PROPERTIES_AUDIT"
    ],
    "content": "다음 두 수 $a, b$의 대소관계가 나머지 넷과 다른 하나는? [4점]",
    "choices": [
      "$a > b$",
      "$2 - 3a < 2 - 3b$",
      "$\\dfrac{a}{4} + 2 > \\dfrac{b}{4} + 2$",
      "$3a > 2a + b$",
      "$-2a + 1 > -2b + 1$"
    ],
    "answer": "⑤",
    "solution": "부등식의 성질을 이용하여 각 선지의 식을 $a$와 $b$의 대소관계로 정리한다. $$ \\begin{aligned} \\text{① } & a > b \\ \\text{② } & 2 - 3a < 2 - 3b \\implies -3a < -3b \\implies a > b \\ \\text{③ } & \\frac{a}{4} + 2 > \\frac{b}{4} + 2 \\implies \\frac{a}{4} > \\frac{b}{4} \\implies a > b \\ \\text{④ } & 3a > 2a + b \\implies 3a - 2a > b \\implies a > b \\ \\text{⑤ } & -2a + 1 > -2b + 1 \\implies -2a > -2b \\implies a < b \\end{aligned} $$ ①~④는 모두 $a > b$이지만, ⑤는 음수 $-2$로 나눌 때 부등호의 방향이 바뀌어 $a < b$가 된다. 따라서 나머지 넷과 다른 하나는 ⑤이다.",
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
    "difficultyReason": "음수 곱셈/나눗셈 시 부등호 역전 성질을 확인하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "부등식의 양변에 음수를 곱하거나 나눌 때 부등호 방향이 바뀜을 이용하여 a, b의 대소를 판정한다.",
    "decisiveStep": "-2a+1 > -2b+1에서 음수 -2로 나눌 때 a < b로 부등호가 바뀜을 식별",
    "rpm": {
      "majorUnit": "일차부등식과 연립일차방정식",
      "midUnit": "일차부등식",
      "l3": "부등식의 성질",
      "l4": "부등식의 성질 종합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_INEQUALITY_PROPERTIES",
      "templateKey": "TPL_INEQUALITY_PROPERTY_DEDUCTION",
      "why": "사칙연산에 따른 부등호 방향 유지 및 반전 규칙을 대조하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_ORDER_COMPARISON"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_SIGN"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "부등식"
      ],
      "goal": [
        "대소비교"
      ],
      "method": [
        "이항",
        "부호"
      ],
      "condition": [
        "음수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "FINITE_DECIMAL_MULTIPLIER",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "FINITE_DECIMAL_MULTIPLIER"
    ],
    "content": "두 분수 $\\dfrac{11}{65}$과 $\\dfrac{7}{44}$에 자연수 $A$를 각각 곱하면 모두 유한소수로 나타낼 수 있을 때, $A$의 값이 될 수 있는 가장 작은 자연수를 구하면? [4점]",
    "choices": [
      "$141$",
      "$142$",
      "$143$",
      "$144$",
      "$145$"
    ],
    "answer": "③",
    "solution": "두 분수를 소인수분해하여 분모에 남는 $2, 5$ 이외의 소인수를 확인한다. $$ \\begin{aligned} \\frac{11}{65} &= \\frac{11}{5 \\times 13} \\ \\frac{7}{44} &= \\frac{7}{2^2 \\times 11} \\end{aligned} $$ 두 분수가 모두 기약분수이므로: 1단계: $\\dfrac{11}{65} \\times A = \\dfrac{11A}{5 \\times 13}$가 유한소수가 되려면 분모의 소인수 $13$이 약분되어 없어져야 하므로 $A$는 $13$의 배수이어야 한다. 2단계: $\\dfrac{7}{44} \\times A = \\dfrac{7A}{2^2 \\times 11}$가 유한소수가 되려면 분모의 소인수 $11$이 약분되어 없어져야 하므로 $A$는 $11$의 배수이어야 한다. 3단계: 따라서 $A$는 $13$과 $11$의 공배수이어야 하며, 가장 작은 자연수 $A$는 $13$과 $11$의 최소공배수이다. $13$과 $11$은 서로소이므로 $$ A = 13 \\times 11 = 143 $$ 따라서 정답은 ③이다.",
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
    "difficultyReason": "두 분수의 분모 소인수를 분석하고 공배수 조건을 결합하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "분모 65=5*13, 44=2^2*11에서 13과 11의 최소공배수인 143을 구한다.",
    "decisiveStep": "13과 11의 공배수 조건으로부터 13*11=143 도출",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "유한소수와 무한소수",
      "l4": "유한소수가 되도록 하는 미지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_FINITE_DECIMAL_MULTIPLIER",
      "templateKey": "TPL_LCM_FACTOR_ELIMINATION",
      "why": "두 분모의 불필요한 소인수를 동시에 약분하는 최소공배수를 구하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_LCM"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "기약분수",
        "분수"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "소인수분해",
        "배수"
      ],
      "condition": [
        "소인수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "FINITE_DECIMAL_REVERSE_ENGINEERING",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "FINITE_DECIMAL_REVERSE_ENGINEERING"
    ],
    "content": "두 자연수 $x$와 $y$가 다음 조건을 모두 만족시킬 때, $x - y$의 값을 구하면? [4점]\n\n\n(가) $x < 100$ (나) 분수 $\\dfrac{x}{90}$를 소수로 나타내면 유한소수이다. (다) 분수 $\\dfrac{x}{90}$를 기약분수로 나타내면 $\\dfrac{7}{y}$이다.",
    "choices": [
      "$50$",
      "$51$",
      "$52$",
      "$53$",
      "$54$"
    ],
    "answer": "④",
    "solution": "조건 (나), (다)를 분석하여 $x$와 $y$를 결정한다. 분모 $90$을 소인수분해하면 $90 = 2 \\times 3^2 \\times 5$이다. 1단계: $\\dfrac{x}{90}$가 유한소수가 되려면 분모의 소인수 $3^2 = 9$가 약분되어야 하므로 $x$는 $9$의 배수이어야 한다. 2단계: 기약분수의 분자가 $7$이므로 $x$와 $90$의 최대공약수를 $g$라 하면 $$ x = 7g, \\quad y = \\frac{90}{g} $$ $x$가 $9$의 배수이어야 하므로 최대공약수 $g$는 $9$의 배수이어야 한다. 3단계: $90$의 약수 중 $9$의 배수는 $9, 18, 45, 90$이다. 조건 (가)에서 $x = 7g < 100$이므로 $$ g < \\frac{100}{7} \\approx 14.28 $$ 따라서 $g$가 될 수 있는 수는 $g = 9$뿐이다. 4단계: $g = 9$일 때 $$ \\begin{aligned} x &= 7 \\times 9 = 63 \\ y &= \\frac{90}{9} = 10 \\end{aligned} $$ 이때 $\\dfrac{63}{90} = \\dfrac{7}{10}$이고 $10 = 2 \\times 5$이므로 기약분수 및 유한소수 조건을 모두 만족한다. 따라서 $x - y$의 값은 다음과 같다. $$ x - y = 63 - 10 = 53 $$ 그러므로 정답은 ④이다.",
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
    "difficultyReason": "소인수 조건과 약수 범위 한정을 결합해 유일한 미지수 쌍을 결정하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "90=2*3^2*5에서 x가 9의 배수이고 x=7g임을 결합하여 g=9, x=63, y=10을 구한다.",
    "decisiveStep": "x=7g<100 및 g가 9의 배수인 조건에서 g=9 유일 결정",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "유한소수와 무한소수",
      "l4": "유한소수가 되도록 하는 미지수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_FINITE_DECIMAL_REVERSE_REDUCTION",
      "templateKey": "TPL_IRREDUCIBLE_FACTOR_BOUND_ENUM",
      "why": "유한소수 조건과 기약분수 형태를 만족하는 정수쌍을 범위 내에서 결정하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_GCD",
      "CC_IRREDUCIBLE_FRACTION"
    ],
    "conditionKeys": [
      "COND_NATURAL",
      "COND_RANGE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "기약분수",
        "분수"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "소인수분해",
        "약수"
      ],
      "condition": [
        "소인수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "MONOMIAL_OPERATIONS_CHECK",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "MONOMIAL_OPERATIONS_CHECK"
    ],
    "content": "다음 식을 계산한 것 중 옳은 것은? [4점]",
    "choices": [
      "$24x^3y \\div 6x = 4x^2y$",
      "$2a^4 \\times 5a^3 = 10a^{12}$",
      "$\\dfrac{3}{4}xy^2 \\times (2x^2y)^2 = 3x^4y^4$",
      "$(-3x^3y^2)^2 \\div x^4y^2 = -9x^2y^2$",
      "$18a^4b^2 \\div 3ab^3 \\times 2a^2b = 12a^4$"
    ],
    "answer": "①",
    "solution": "각 선지의 단항식 계산 결과를 검토한다. $$ \\begin{aligned} \\text{① } & 24x^3y \\div 6x = \\frac{24x^3y}{6x} = 4x^2y \\text{ (옳음)} \\ \\text{② } & 2a^4 \\times 5a^3 = (2 \\times 5)a^{4+3} = 10a^7 \\ne 10a^{12} \\ \\text{③ } & \\frac{3}{4}xy^2 \\times (2x^2y)^2 = \\frac{3}{4}xy^2 \\times 4x^4y^2 = 3x^{1+4}y^{2+2} = 3x^5y^4 \\ne 3x^4y^4 \\ \\text{④ } & (-3x^3y^2)^2 \\div x^4y^2 = 9x^6y^4 \\div x^4y^2 = 9x^2y^2 \\ne -9x^2y^2 \\ \\text{⑤ } & 18a^4b^2 \\div 3ab^3 \\times 2a^2b = \\frac{18a^4b^2 \\times 2a^2b}{3ab^3} = \\frac{36a^6b^3}{3ab^3} = 12a^5 \\ne 12a^4 \\end{aligned} $$ 따라서 옳은 것은 ①이다.",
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
    "difficultyReason": "단항식 곱셈과 나눗셈의 기본 규칙을 대조하는 1단계 문항",
    "level": "하",
    "primaryMethod": "계수와 각 문자의 지수법칙(곱은 합, 나눗셈은 차)을 바르게 적용한 선지를 고른다.",
    "decisiveStep": "24x^3y / 6x = 4x^2y의 정확한 일치 식별",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "단항식의 곱셈과 나눗셈",
      "l4": "단항식의 계산 종합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_MONOMIAL_OPERATION_AUDIT",
      "templateKey": "TPL_MONOMIAL_ARITHMETIC_EVAL",
      "why": "단항식 곱셈·나눗셈 혼합 계산의 정확성을 판정하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "단항식"
      ],
      "goal": [
        "단항식"
      ],
      "method": [
        "사칙연산",
        "연산"
      ],
      "condition": [
        "계수"
      ]
    },
    "hold": ""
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
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "COMPOSITE_MONOMIAL_EVALUATION",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "COMPOSITE_MONOMIAL_EVALUATION"
    ],
    "content": "다음 등식을 만족시키는 세 자연수 $a, b, c$에 대하여 $a - b + c$의 값을 구하면? [4점]\n\n\n$$\\dfrac{(-2xy^3)^3 \\times (-3x^3 y^2)}{4x^2 y^5} = ax^b y^c$$",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "좌변의 분자를 먼저 전개한 후 분모로 나눈다. 1단계: 분자의 거듭제곱을 전개한다. $$ (-2xy^3)^3 = (-2)^3 x^3 (y^3)^3 = -8x^3 y^9 $$ 2단계: 분자의 곱을 계산한다. $$ (-8x^3 y^9) \\times (-3x^3 y^2) = 24 x^{3+3} y^{9+2} = 24x^6 y^{11} $$ 3단계: 분모 $4x^2 y^5$로 나눈다. $$ \\frac{24x^6 y^{11}}{4x^2 y^5} = \\left(\\frac{24}{4}\\right) x^{6-2} y^{11-5} = 6x^4 y^6 $$ 4단계: 우변 $ax^b y^c$와 계수 및 지수를 비교한다. $$ a = 6, \\quad b = 4, \\quad c = 6 $$ 따라서 $a - b + c$의 값은 다음과 같다. $$ a - b + c = 6 - 4 + 6 = 8 $$ 그러므로 정답은 ③이다.",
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
    "difficultyReason": "부호, 계수, 두 문자의 지수를 단계적으로 정리해 연계 계산하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "거듭제곱을 전개해 분자 24x^6y^11을 구하고 분모로 나누어 6x^4y^6을 얻은 뒤 6-4+6=8을 계산한다.",
    "decisiveStep": "a=6, b=4, c=6 도출 후 6-4+6=8 계산",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "단항식의 곱셈과 나눗셈",
      "l4": "단항식의 계산 종합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_MONOMIAL_COMPLEX_EXPONENTS",
      "templateKey": "TPL_MONOMIAL_COEFFICIENT_EXPONENT_MATCH",
      "why": "복합 단항식의 연산 결과를 표준형과 계수 비교하여 미지수를 구하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "단항식",
        "거듭제곱"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "사칙연산",
        "연산"
      ],
      "condition": [
        "계수"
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
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "POWER_PRIME_FACTORIZATION_SUM",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "POWER_PRIME_FACTORIZATION_SUM"
    ],
    "content": "$$\\dfrac{24^6}{36^3} = 2^a, \\quad \\dfrac{27^3 + 27^3 + 27^3}{3^5 + 3^5 + 3^5} = 3^b$$일 때, $a - b$의 값을 구하면? [5점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "②",
    "solution": "두 분수를 소인수의 밑으로 통일하여 정리한다. 1단계: $\\dfrac{24^6}{36^3}$을 밑 $2, 3$의 거듭제곱으로 나타낸다. $24 = 2^3 \\times 3$이므로 $$ 24^6 = (2^3 \\times 3)^6 = (2^3)^6 \\times 3^6 = 2^{18} \\times 3^6 $$ $36 = 2^2 \\times 3^2$이므로 $$ 36^3 = (2^2 \\times 3^2)^3 = (2^2)^3 \\times (3^2)^3 = 2^6 \\times 3^6 $$ 따라서 첫 번째 분수는 다음과 같다. $$ \\frac{24^6}{36^3} = \\frac{2^{18} \\times 3^6}{2^6 \\times 3^6} = \\frac{2^{18}}{2^6} = 2^{18-6} = 2^{12} \\implies a = 12 $$ 2단계: 두 번째 분수의 같은 항의 덧셈을 곱셈으로 바꾼다. 분자는 $27^3$이 $3$개 더해져 있으므로 $$ 27^3 + 27^3 + 27^3 = 3 \\times 27^3 = 3 \\times (3^3)^3 = 3 \\times 3^9 = 3^{10} $$ 분모는 $3^5$이 $3$개 더해져 있으므로 $$ 3^5 + 3^5 + 3^5 = 3 \\times 3^5 = 3^6 $$ 따라서 두 번째 분수는 다음과 같다. $$ \\frac{3^{10}}{3^6} = 3^{10-6} = 3^4 \\implies b = 4 $$ 3단계: $a - b$의 값을 구한다. $$ a - b = 12 - 4 = 8 $$ 그러므로 정답은 ②이다.",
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
    "difficultyReason": "소인수분해와 거듭제곱 덧셈의 곱셈 변환이라는 2가지 이질적 발상을 결합하는 3단계 문항",
    "level": "중",
    "primaryMethod": "밑 24와 36을 소인수분해해 2^12를 구하고, 거듭제곱의 덧셈을 3*27^3/3*3^5=3^4로 변환하여 12-4=8을 계산한다.",
    "decisiveStep": "24^6/36^3=2^12와 덧셈 묶음으로 3^4 도출 후 12-4=8 계산",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "지수법칙",
      "l4": "지수법칙의 응용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_EXPONENT_SUM_FACTORIZATION",
      "templateKey": "TPL_EXPONENT_REPEATED_SUM_PRIME_BASE",
      "why": "거듭제곱 덧셈을 곱셈으로 묶고 소인수분해를 통해 밑을 통일하는 응용 템플릿"
    },
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION",
      "CC_EXPONENT_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "거듭제곱"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "소인수분해",
        "연산"
      ],
      "condition": [
        "소인수"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "NESTED_BRACKETS_SIMPLIFICATION",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "NESTED_BRACKETS_SIMPLIFICATION"
    ],
    "content": "$5a - [3b - 2a - {5b - (a + 2b)}]$를 간단히 계산하면? [4점]",
    "choices": [
      "$4a + b$",
      "$4a - b$",
      "$5a + 2b$",
      "$6a - b$",
      "$6a$"
    ],
    "answer": "⑤",
    "solution": "가장 안쪽 소괄호부터 차례대로 풀고 동류항끼리 계산한다. 1단계: 소괄호를 푼다. $$ 5b - (a + 2b) = 5b - a - 2b = -a + 3b $$ 2단계: 중괄호/대괄호 내부를 정리한다. $$ \\begin{aligned} 3b - 2a - (-a + 3b) &= 3b - 2a + a - 3b \\ &= (-2 + 1)a + (3 - 3)b \\ &= -a \\end{aligned} $$ 3단계: 전체 식의 대괄호를 풀고 계산한다. $$ \\begin{aligned} 5a - [-a] &= 5a + a \\ &= 6a \\end{aligned} $$ 따라서 간단히 한 식은 $6a$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "부호 분배 3단계를 순차적으로 누락 없이 전개해야 하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "안쪽 괄호부터 전개하여 중괄호 내부를 -a로 단순화한 후 5a-(-a)=6a를 도출한다.",
    "decisiveStep": "대괄호 내부 식 3b-2a-(-a+3b) = -a 축약",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "여러 가지 괄호가 있는 식의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_NESTED_BRACKETS_ADD_SUB",
      "templateKey": "TPL_NESTED_PARENTHESES_REDUCTION",
      "why": "다중 괄호 부호 분배 및 동류항 결합 표준 템플릿"
    },
    "crossConceptKeys": [
      "CC_DISTRIBUTIVE_LAW"
    ],
    "conditionKeys": [
      "COND_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "다항식"
      ],
      "method": [
        "전개",
        "연산"
      ],
      "condition": [
        "동류항"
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
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "MONOMIAL_DIVISION_AUDIT",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "MONOMIAL_DIVISION_AUDIT"
    ],
    "content": "다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "$2x \\times 4x \\div x^2 = 8$",
      "$x \\div \\left(\\dfrac{x}{3} - \\dfrac{x}{4}\\right) = 12$",
      "$(5x - x) \\div \\dfrac{x}{3} = 12$",
      "$\\left(\\dfrac{x}{3} - \\dfrac{x}{6}\\right) \\div x = 3$",
      "$(9x - x) \\div 2x = 4$"
    ],
    "answer": "④",
    "solution": "각 선지의 식을 계산하여 좌변과 우변의 일치 여부를 확인한다. $$ \\begin{aligned} \\text{① } & 2x \\times 4x \\div x^2 = \\frac{8x^2}{x^2} = 8 \\text{ (참)} \\ \\text{② } & \\frac{x}{3} - \\frac{x}{4} = \\frac{4x - 3x}{12} = \\frac{x}{12} \\implies x \\div \\left(\\frac{x}{12}\\right) = x \\times \\frac{12}{x} = 12 \\text{ (참)} \\ \\text{③ } & (5x - x) \\div \\frac{x}{3} = 4x \\times \\frac{3}{x} = 12 \\text{ (참)} \\ \\text{④ } & \\frac{x}{3} - \\frac{x}{6} = \\frac{2x - x}{6} = \\frac{x}{6} \\implies \\left(\\frac{x}{6}\\right) \\div x = \\frac{x}{6} \\times \\frac{1}{x} = \\frac{1}{6} \\ne 3 \\text{ (거짓)} \\ \\text{⑤ } & (9x - x) \\div 2x = 8x \\div 2x = \\frac{8x}{2x} = 4 \\text{ (참)} \\end{aligned} $$ ④의 올바른 계산값은 $\\dfrac{1}{6}$이므로 옳지 않은 것은 ④이다.",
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
    "difficultyReason": "분수 뺄셈 통분과 역수 곱셈을 정확히 처리해야 하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "괄호 안의 동류항/분수 뺄셈을 먼저 통분해 계산한 뒤 역수 곱셈으로 나눗셈을 수행한다.",
    "decisiveStep": "(x/3 - x/6) / x = (x/6) / x = 1/6 != 3 식별",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "단항식의 곱셈과 나눗셈",
      "l4": "단항식의 계산 종합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_MONO_POLY_QUOTIENT_AUDIT",
      "templateKey": "TPL_FRACTIONAL_TERM_DIVISION",
      "why": "분수 계수가 포함된 단항식 나눗셈의 오류를 판별하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_FRACTION_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NONZERO"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "단항식",
        "분수"
      ],
      "goal": [
        "값"
      ],
      "method": [
        "사칙연산",
        "연산"
      ],
      "condition": [
        "유리수"
      ]
    },
    "hold": ""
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
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY_WORD",
    "conceptClusterKey": "INEQUALITY_APPLICATION_PURCHASE",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY_WORD",
      "INEQUALITY_APPLICATION_PURCHASE"
    ],
    "content": "한 개에 $7{,}000$원인 케이크 조각 $b$개와 포장 상자 값 $3{,}000$원을 합한 금액이 $25{,}000$원보다 작아야 한다. 이때 최대 $A$개를 살 수 있고, 그때 잔돈은 $B$원 남는다. $A, B$의 값으로 바르게 짝지은 것은? [4점]",
    "choices": [
      "$2$개, $8{,}000$원",
      "$3$개, $500$원",
      "$3$개, $1{,}000$원",
      "$3$개, $1{,}500$원",
      "$4$개, $1{,}000$원"
    ],
    "answer": "③",
    "solution": "문제의 상황을 일차부등식으로 세워 해결한다. 1단계: 케이크 $b$개와 포장 상자 값의 총금액은 $7{,}000b + 3{,}000$원이다. 총금액이 $25{,}000$원보다 작아야 하므로 $$ \\begin{aligned} 7000b + 3000 &< 25000 \\ 7000b &< 22000 \\ b &< \\frac{22000}{7000} = \\frac{22}{7} = 3.1428\\cdots \\end{aligned} $$ $b$는 자연수이므로 살 수 있는 케이크의 최대 개수는 $A = 3$개이다. 2단계: 케이크 $3$개를 살 때 지불해야 하는 총금액은 다음과 같다. $$ 7000 \\times 3 + 3000 = 21000 + 3000 = 24000\\text{ (원)} $$ $25{,}000$원을 내었을 때 남는 잔돈 $B$는 다음과 같다. $$ B = 25000 - 24000 = 1000\\text{ (원)} $$ 따라서 $A = 3$개, $B = 1{,}000$원이므로 정답은 ③이다.",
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
    "difficultyReason": "일차부등식을 세워 자연수 해의 최댓값을 구하고 잔돈을 계산하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "7000b + 3000 < 25000에서 b <= 3을 구하고, 25000 - 24000 = 1000원을 계산한다.",
    "decisiveStep": "b < 22/7에서 자연수 최댓값 3 식별 및 잔돈 1000원 계산",
    "rpm": {
      "majorUnit": "일차부등식과 연립일차방정식",
      "midUnit": "일차부등식",
      "l3": "일차부등식의 활용",
      "l4": "물건의 구매에 대한 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_INEQUALITY_APPLICATION_COST",
      "templateKey": "TPL_BUDGET_PURCHASE_COUNT_CHANGE",
      "why": "예산 한도 부등식을 풀어 최대 수량과 잔돈을 구하는 실생활 템플릿"
    },
    "crossConceptKeys": [
      "CC_INTEGER_OPTIMIZATION"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "부등식",
        "자연수"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "부등식",
        "연산"
      ],
      "condition": [
        "자연수"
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
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "conceptClusterKey": "INEQUALITY_NUMBER_LINE_REVERSE",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY",
      "INEQUALITY_NUMBER_LINE_REVERSE"
    ],
    "content": "일차부등식 $-4x - 3a > 1 + (a - x)$의 해를 수직선 위에 나타내었을 때, 경계값 $-1$을 포함하지 않고 왼쪽 영역($x < -1$)을 가리키는 화살표와 같을 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$1$"
    ],
    "answer": "②",
    "solution": "부등식을 정리하여 $x$에 대한 해를 구한 후 수직선의 조건과 비교한다. 1단계: 부등식을 푼다. $$ \\begin{aligned} -4x - 3a &> 1 + a - x \\ -4x + x &> 1 + a + 3a \\ -3x &> 1 + 4a \\end{aligned} $$ 양변을 음수 $-3$으로 나누면 부등호의 방향이 바뀐다. $$ x < -\\frac{1 + 4a}{3} $$ 2단계: 수직선에 나타난 해가 $x < -1$이므로 경계값을 비교한다. $$ \\begin{aligned} -\\frac{1 + 4a}{3} &= -1 \\ 1 + 4a &= 3 \\ 4a &= 2 \\ a &= \\frac{2}{4} = \\frac{1}{2} \\end{aligned} $$ 따라서 상수 $a$의 값은 $\\dfrac{1}{2}$이므로 정답은 ②이다.",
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
    "difficultyReason": "부등식 풀이에서 음수 나눗셈 부등호 변경 후 일차방정식을 연계 해결하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "부등식을 풀어 x < -(1+4a)/3을 얻고 경계값 -(1+4a)/3 = -1에서 a = 1/2을 도출한다.",
    "decisiveStep": "-(1+4a)/3 = -1 일차방정식 해결",
    "rpm": {
      "majorUnit": "일차부등식과 연립일차방정식",
      "midUnit": "일차부등식",
      "l3": "일차부등식의 풀이",
      "l4": "해가 주어진 일차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_INEQUALITY_SOL_TO_COEFF",
      "templateKey": "TPL_NUMBER_LINE_BOUNDARY_EQUATE",
      "why": "수직선 상의 경계값과 부등식 해의 경계식을 일치시켜 계수를 구하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_ORDER_COMPARISON"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "부등식",
        "해"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "방정식",
        "이항"
      ],
      "condition": [
        "유리수"
      ]
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQid": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "EXPONENT_UNIT_CHAIN",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "EXPONENT_UNIT_CHAIN"
    ],
    "content": "컴퓨터의 정보 저장 용량 단위에서 $1\\text{ KB}$는 $1\\text{ B}$의 $10^3$배, 즉 $10^3\\text{ B}$라고 하자. 또한 $1\\text{ MB}$는 $1\\text{ KB}$의 $10^3$배이고, $1\\text{ GB}$는 $1\\text{ MB}$의 $10^3$배이다. 그렇다면 $1\\text{ GB}$는 몇 $\\text{B}$인가? [4점]",
    "choices": [
      "$10^5$",
      "$10^6$",
      "$10^7$",
      "$10^8$",
      "$10^9$"
    ],
    "answer": "⑤",
    "solution": "단위 간의 배수 관계를 거듭제곱의 곱셈으로 나타낸다. $$ \\begin{aligned} 1\\text{ KB} &= 10^3\\text{ B} \\ 1\\text{ MB} &= 10^3\\text{ KB} = 10^3 \\times 10^3\\text{ B} = 10^{3+3}\\text{ B} = 10^6\\text{ B} \\ 1\\text{ GB} &= 10^3\\text{ MB} = 10^3 \\times 10^6\\text{ B} = 10^{3+6}\\text{ B} = 10^9\\text{ B} \\end{aligned} $$ 따라서 $1\\text{ GB}$는 $10^9\\text{ B}$이므로 정답은 ⑤이다.",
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
    "difficultyReason": "동일한 밑 10의 거듭제곱을 연쇄 곱하여 지수를 더하는 1단계 문항",
    "level": "하",
    "primaryMethod": "10^3 * 10^3 * 10^3 = 10^(3+3+3) = 10^9 지수 덧셈 법칙을 적용한다.",
    "decisiveStep": "10^3 * 10^3 * 10^3 = 10^9 도출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "지수법칙",
      "l4": "지수의 합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_EXPONENT_UNIT_CHAIN",
      "templateKey": "TPL_UNIT_CONVERSION_EXPONENT_SUM",
      "why": "단위 변환의 연쇄 곱을 거듭제곱의 밑과 지수 합으로 표현하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "거듭제곱"
      ],
      "goal": [
        "거듭제곱"
      ],
      "method": [
        "사칙연산",
        "연산"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQid": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "questionType": "객관식",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "POLYNOMIAL_SUBSTITUTION_EVALUATION",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "POLYNOMIAL_SUBSTITUTION_EVALUATION"
    ],
    "content": "$A = x + 2y, B = 2x - y, C = -3x, D = 2y$에 대하여 ${(A + 2B) \\times C} - {(2A - B) \\times D}$를 계산하면? [4점]",
    "choices": [
      "$-15x^2 - 10y^2$",
      "$-15x^2 + 10y^2$",
      "$-10x^2 - 15y^2$",
      "$15x^2 - 10y^2$",
      "$-15x^2 - 6xy - 10y^2$"
    ],
    "answer": "①",
    "solution": "$A$와 $B$의 식을 먼저 대입하여 각 괄호 안의 식을 간단히 정리한 후 $C, D$를 곱한다. 1단계: $A + 2B$를 계산한다. $$ \\begin{aligned} A + 2B &= (x + 2y) + 2(2x - y) \\ &= x + 2y + 4x - 2y \\ &= 5x \\end{aligned} $$ 여기에 $C = -3x$를 곱하면 $$ (A + 2B) \\times C = 5x \\times (-3x) = -15x^2 $$ 2단계: $2A - B$를 계산한다. $$ \\begin{aligned} 2A - B &= 2(x + 2y) - (2x - y) \\ &= 2x + 4y - 2x + y \\ &= 5y \\end{aligned} $$ 여기에 $D = 2y$를 곱하면 $$ (2A - B) \\times D = 5y \\times 2y = 10y^2 $$ 3단계: 두 결과의 차를 구한다. $$ {(A + 2B) \\times C} - {(2A - B) \\times D} = -15x^2 - 10y^2 $$ 따라서 계산한 결과는 $-15x^2 - 10y^2$이므로 정답은 ①이다.",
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
    "difficultyReason": "2개의 다항식 대입 정리와 단항식 곱셈을 결합해 차를 구하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "A+2B=5x, 2A-B=5y로 정리하여 5x(-3x) - 5y(2y) = -15x^2 - 10y^2을 산출한다.",
    "decisiveStep": "A+2B=5x와 2A-B=5y의 간결한 정리 및 최종 뺄셈",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "식의 대입"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_POLYNOMIAL_SUBSTITUTION",
      "templateKey": "TPL_COMPOUND_POLYNOMIAL_SUBSTITUTION",
      "why": "문자 다항식을 대입하여 전개 및 뺄셈을 수행하는 복합 대수 템플릿"
    },
    "crossConceptKeys": [
      "CC_DISTRIBUTIVE_LAW"
    ],
    "conditionKeys": [
      "COND_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "다항식",
        "단항식"
      ],
      "goal": [
        "다항식"
      ],
      "method": [
        "대입",
        "전개",
        "연산"
      ],
      "condition": [
        "동류항"
      ]
    },
    "hold": ""
  },
  {
    "id": 20,
    "sourceQid": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "questionType": "객관식",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "POLYNOMIAL_SUBTRACTION_ORDER_CASES",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "POLYNOMIAL_SUBTRACTION_ORDER_CASES"
    ],
    "content": "다음과 같이 $6$개의 다항식 ⓐ~ⓕ가 적혀 있는 판이 있다.\n\n\n[다항식 판] ⓐ $3x - 2y$\\quad ⓑ $-2x + 5y$\\quad ⓒ $-4x + y$\\quad ⓓ $-4x + 5y$\\quad ⓔ $2x + y$\\quad ⓕ $4x - 3y$\n\n\n민수와 지유가 각각 판에서 다항식을 하나씩 골랐는데, 민수가 고른 다항식은 $-x + 3y$이다. 두 사람이 고른 다항식의 뺄셈의 결과가 $3x - 2y$일 때, 지유가 고른 다항식이 될 수 있는 것을 모두 고른 것은? [5점]",
    "choices": [
      "ⓐ, ⓒ",
      "ⓑ, ⓓ",
      "ⓒ, ⓔ",
      "ⓓ, ⓔ",
      "ⓔ, ⓕ"
    ],
    "answer": "④",
    "solution": "민수가 고른 다항식을 $M = -x + 3y$, 지유가 고른 다항식을 $J$라 하자. 두 식의 뺄셈의 결과가 $3x - 2y$라는 것은 뺄셈의 순서에 따라 두 가지 경우가 성립함을 의미한다.\n\n\n[경우 1] 민수의 식에서 지유의 식을 뺀 결과가 $3x - 2y$인 경우: $$ \\begin{aligned} (-x + 3y) - J &= 3x - 2y \\ J &= (-x + 3y) - (3x - 2y) \\ &= -x + 3y - 3x + 2y \\ &= -4x + 5y \\end{aligned} $$ 이 식은 판의 ⓓ에 해당한다.\n\n\n[경우 2] 지유의 식에서 민수의 식을 뺀 결과가 $3x - 2y$인 경우: $$ \\begin{aligned} J - (-x + 3y) &= 3x - 2y \\ J &= (-x + 3y) + (3x - 2y) \\ &= -x + 3x + 3y - 2y \\ &= 2x + y \\end{aligned} $$ 이 식은 판의 ⓔ에 해당한다.\n\n\n따라서 지유가 고른 다항식이 될 수 있는 것은 ⓓ, ⓔ이므로 정답은 ④이다.",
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
    "difficultyReason": "뺄셈 순서의 비가역성을 인식하고 두 방향의 역산을 모두 전개해야 하는 3단계 문항",
    "level": "중",
    "primaryMethod": "(M - J = 결과)와 (J - M = 결과)의 두 가지 뺄셈 방향으로 J를 각각 구한다.",
    "decisiveStep": "J = M - 결과 = -4x+5y(ⓓ)와 J = M + 결과 = 2x+y(ⓔ)의 두 식 모두 도출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "어떤 다항식 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_POLYNOMIAL_TWO_WAY_SUBTRACTION",
      "templateKey": "TPL_SUBTRACTION_ORDER_CASE_BRANCH",
      "why": "뺄셈 순서 미지정 상황에서 두 가지 이항 결과를 도출하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_CASE_BRANCH"
    ],
    "conditionKeys": [
      "COND_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "다항식"
      ],
      "method": [
        "사칙연산",
        "이항",
        "연산"
      ],
      "condition": [
        "동류항"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "REPEATING_DECIMAL_DIGIT_PERIODICITY",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "REPEATING_DECIMAL_DIGIT_PERIODICITY"
    ],
    "content": "〈서답형 1〉 분수 $\\dfrac{35}{111}$를 순환소수로 나타내고, 소수점 아래 100번째 자리의 숫자를 구하시오. [5점]",
    "choices": [],
    "answer": "$0.\\dot{3}1\\dot{5}$, 100번째 자리의 숫자는 $3$",
    "solution": "1단계: 분수 $\\dfrac{35}{111}$를 나눗셈을 통해 소수로 나타낸다. 분모와 분자에 $9$를 곱하면 $$ \\frac{35}{111} = \\frac{35 \\times 9}{111 \\times 9} = \\frac{315}{999} = 0.\\dot{3}1\\dot{5} = 0.315315315\\cdots $$ 따라서 순환마디는 $315$이고, 순환마디의 길이는 $3$이다.\n\n\n2단계: 소수점 아래 자릿수의 규칙성을 적용한다. 소수점 아래 100번째 자리를 구하기 위해 $100$을 순환마디의 길이 $3$으로 나눈다. $$ 100 = 3 \\times 33 + 1 $$ 나머지가 $1$이므로, 소수점 아래 100번째 자리의 숫자는 순환마디 $315$의 첫 번째 숫자인 $3$이다.\n\n\n따라서 순환소수 표현은 $0.\\dot{3}1\\dot{5}$이고, 100번째 자리의 숫자는 $3$이다.",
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
    "difficultyReason": "분수의 순환소수 변환 후 주기성(나머지)을 추론하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "35/111=315/999=0.(3)1(5)에서 마디 길이 3, 100 = 3*33 + 1의 나머지 1로부터 첫째 숫자 3을 구한다.",
    "decisiveStep": "100 = 3*33 + 1에서 순환마디 315의 첫 번째 숫자 3 판별",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "순환소수",
      "l4": "소수점 아래 n번째 자리의 숫자"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_REPEATING_NTH_DIGIT",
      "templateKey": "TPL_DECIMAL_PERIODIC_MODULO",
      "why": "순환마디의 주기를 정수 나눗셈의 나머지 연산으로 매핑하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_PERIODICITY_MODULO"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "기약분수",
        "분수"
      ],
      "goal": [
        "순환소수",
        "자릿수"
      ],
      "method": [
        "사칙연산",
        "자릿수"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 22,
    "sourceQid": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "questionType": "서답형",
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "GEOMETRIC_AREA_ALGEBRAIC_DIVISION",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "GEOMETRIC_AREA_ALGEBRAIC_DIVISION"
    ],
    "content": "〈서답형 2〉 가로의 길이가 $4a^2b$, 세로의 길이가 $3ab$인 직사각형과, 윗변의 길이가 $2a$, 아랫변의 길이가 $6a$인 사다리꼴이 있다. 직사각형의 넓이와 사다리꼴의 넓이가 서로 같을 때, 사다리꼴의 높이를 구하시오. (단, $a > 0, b > 0$) [5점]",
    "choices": [],
    "answer": "$3a^2b^2$",
    "solution": "직사각형의 넓이와 사다리꼴의 넓이를 각각 대수식으로 표현하여 등식을 세운다. 1단계: 직사각형의 넓이를 계산한다. $$ (\\text{직사각형의 넓이}) = 4a^2b \\times 3ab = 12a^3b^2 $$ 2단계: 사다리꼴의 높이를 $h$라 하고 사다리꼴의 넓이를 계산한다. $$ (\\text{사다리꼴의 넓이}) = \\frac{(2a + 6a) \\times h}{2} = \\frac{8a \\times h}{2} = 4ah $$ 3단계: 두 넓이가 같으므로 등식을 세워 $h$를 구한다. $$ \\begin{aligned} 12a^3b^2 &= 4ah \\ h &= \\frac{12a^3b^2}{4a} \\ &= 3a^{3-1}b^2 \\ &= 3a^2b^2 \\end{aligned} $$ 따라서 사다리꼴의 높이는 $3a^2b^2$이다.",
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
    "difficultyReason": "기하 공식(직사각형, 사다리꼴)으로 식을 세우고 단항식 나눗셈을 수행하는 2단계 문항",
    "level": "중하",
    "primaryMethod": "직사각형 넓이 12a^3b^2와 사다리꼴 넓이 4ah를 같다고 놓고 h = 12a^3b^2 / 4a = 3a^2b^2를 구한다.",
    "decisiveStep": "12a^3b^2 = 4ah에서 4a로 나누어 h = 3a^2b^2 도출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "단항식의 곱셈과 나눗셈",
      "l4": "도형에서의 단항식의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_AREA_EQUATION_UNKNOWN_DIMENSION",
      "templateKey": "TPL_RECTANGLE_TRAPEZOID_AREA_EQUATION",
      "why": "도형의 넓이 등식을 세우고 단항식 나눗셈으로 미지 길이를 구하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_AREA_CALCULATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "직사각형",
        "사다리꼴",
        "단항식"
      ],
      "goal": [
        "높이"
      ],
      "method": [
        "방정식",
        "사칙연산",
        "연산"
      ],
      "condition": [
        "넓이"
      ]
    },
    "hold": ""
  },
  {
    "id": 23,
    "sourceQid": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "questionType": "서답형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY_WORD",
    "conceptClusterKey": "INEQUALITY_PLAN_COMPARISON_STEPWISE",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY_WORD",
      "INEQUALITY_PLAN_COMPARISON_STEPWISE"
    ],
    "content": "〈서답형 3〉 민우는 새로운 스마트폰을 구매하려고 한다. 자급제 알뜰 요금제와 통신사 일반 요금제의 비용을 비교하면 다음과 같다.\n\n\n[요금제 비교]\n\n\n* 자급제 알뜰 요금제: 스마트폰 기기 구매비용 $120$만원, 매월 요금 $3{,}000$원\n* 통신사 일반 요금제: 스마트폰 기기 구매비용 $0$원, 매월 요금 $53{,}000$원\n\n\n자급제 알뜰 요금제를 이용하는 것이 통신사 일반 요금제를 이용하는 것보다 총비용이 더 저렴해지려면 최소 몇 개월 이상 사용해야 하는지 구하려고 한다. 다음 물음에 대해 서술하여라. (단, 주어진 조건 외에 다른 비용은 고려하지 않는다.) [6점]\n\n\n(1) 미지수 정하기 (1점) (2) 식 세우기 (1점) (3) 부등식 풀기 (2점) (4) 답을 문장으로 서술하고 주어진 상황에 맞는지 확인하기 (2점)",
    "choices": [],
    "answer": "최소 25개월",
    "solution": "단계별 서술 채점 기준에 맞추어 풀이를 서술한다.\n\n\n(1) [미지수 정하기] (1점) 스마트폰 사용 기간을 $x$개월이라 하자. (단, $x$는 자연수)\n\n\n(2) [식 세우기] (1점) $x$개월 동안 사용하는 총비용은 다음과 같다.\n\n\n* 자급제 알뜰 요금제 총비용: $1{,}200{,}000 + 3{,}000x$ (원)\n* 통신사 일반 요금제 총비용: $53{,}000x$ (원) 자급제 알뜰 요금제가 더 저렴해야 하므로 $$ 1{,}200{,}000 + 3{,}000x < 53{,}000x $$\n\n\n(3) [부등식 풀기] (2점) 양변에서 $3{,}000x$를 이항하여 정리한다. $$ \\begin{aligned} 1{,}200{,}000 &< 53{,}000x - 3{,}000x \\ 1{,}200{,}000 &< 50{,}000x \\end{aligned} $$ 양변을 양수 $50{,}000$으로 나눈다. $$ \\begin{aligned} x &> \\frac{1{,}200{,}000}{50{,}000} \\ x &> 24 \\end{aligned} $$\n\n\n(4) [답 서술 및 상황 확인] (2점) 부등식의 해 $x > 24$에서 $x$는 자연수이므로, 조건을 만족하는 가장 작은 $x$의 값은 $25$이다. $24$개월 사용 시 두 요금제의 총비용은 모두 $1{,}272{,}000$원으로 동일하고, $25$개월 사용 시 자급제 알뜰 요금제는 $1{,}275{,}000$원, 일반 요금제는 $1{,}325{,}000$원으로 자급제 알뜰 요금제가 더 저렴해진다. 따라서 최소 $25$개월 이상 사용해야 한다.",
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
    "difficultyReason": "실생활 비교 부등식 모델링, 이항 정리, 엄격한 부등호(초과) 해석의 4단계를 완결하는 3단계 서술형 문항",
    "level": "중",
    "primaryMethod": "1200000 + 3000x < 53000x를 세워 50000x > 1200000에서 x > 24를 풀고 최소 25개월을 산출한다.",
    "decisiveStep": "x > 24에서 최소 자연수 25개월 확정",
    "rpm": {
      "majorUnit": "일차부등식과 연립일차방정식",
      "midUnit": "일차부등식",
      "l3": "일차부등식의 활용",
      "l4": "요금 선택에 대한 문제"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_INEQUALITY_APPLICATION_PLAN_CHOICE",
      "templateKey": "TPL_COST_COMPARISON_FOUR_STEPS",
      "why": "초기 비용과 월간 유지비가 상충하는 두 옵션의 부등식 서술형 모델링 템플릿"
    },
    "crossConceptKeys": [
      "CC_LINEAR_MODELING"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "부등식",
        "자연수"
      ],
      "goal": [
        "자연수"
      ],
      "method": [
        "부등식",
        "이항",
        "연산"
      ],
      "condition": [
        "자연수"
      ]
    },
    "hold": ""
  },
  {
    "id": 24,
    "sourceQid": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "questionType": "서답형",
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "ALGEBRAIC_MISCONCEPTION_AUDIT",
    "category": "단항식과 다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "ALGEBRAIC_MISCONCEPTION_AUDIT"
    ],
    "content": "〈서답형 4〉 다음 네 명의 학생이 주어진 문제를 해결한 과정이다. 잘못 계산한 학생들을 모두 찾아 그 이유를 간단히 서술하고, 바른 풀이를 완성하여라. [4점]\n\n\n* 민재: $(8a^3 + 4a) \\div 4a = \\dfrac{8a^3 + 4a}{4a} = 2a^2 + 4a$\n* 서준: $(3x^2 + 6x) \\div \\dfrac{1}{2}x = (3x^2 + 6x) \\times 2x = 6x^3 + 12x^2$\n* 지민: \\dfrac{x}{3} - 1 < \\dfrac{x}{2} \\implies 2x - 6 < 3x \\implies -x < 6 \\implies x < -6$\n* 하은: \\dfrac{x}{3} - \\dfrac{x}{4} > 1 \\implies 4x - 3x > 1 \\implies x > 1$",
    "choices": [],
    "answer": "민재, 서준, 지민, 하은",
    "solution": "각 학생의 풀이 오류를 분석하고 바른 풀이를 작성한다.\n\n\n1. 민재의 오류 및 바른 풀이: 다항식을 단항식으로 나눌 때 분모 $4a$는 분자의 모든 항을 나누어야 한다. $4a \\div 4a = 1$인데 이를 $4a$로 잘못 적었다.\n* 바른 풀이: $(8a^3 + 4a) \\div 4a = \\frac{8a^3}{4a} + \\frac{4a}{4a} = 2a^2 + 1$\n2. 서준의 오류 및 바른 풀이: $\\dfrac{1}{2}x = \\dfrac{x}{2}$이므로 나눗셈을 역수의 곱셈으로 바꿀 때 $\\times \\dfrac{2}{x}$를 곱해야 하는데, $x$를 분자로 올려 $2x$를 곱하는 오류를 범했다.\n* 바른 풀이: $(3x^2 + 6x) \\div \\frac{x}{2} = (3x^2 + 6x) \\times \\frac{2}{x} = \\frac{6x^2}{x} + \\frac{12x}{x} = 6x + 12$\n3. 지민의 오류 및 바른 풀이: $-x < 6$에서 양변을 음수 $-1$로 나눌 때 부등호의 방향이 바뀌어야 하는데 부등호를 그대로 유지하였다.\n* 바른 풀이: $-x < 6 \\implies x > -6$\n4. 하은의 오류 및 바른 풀이: 부등식의 양변에 분모의 최소공배수 $12$를 곱할 때 우변의 상수항 $1$에도 $12$를 곱해야 하는데 곱하지 않았다.\n* 바른 풀이: $\\frac{x}{3} - \\frac{x}{4} > 1 \\implies 12\\left(\\frac{x}{3} - \\frac{x}{4}\\right) > 12 \\times 1 \\implies 4x - 3x > 12 \\implies x > 12$\n\n\n따라서 잘못 계산한 학생은 민재, 서준, 지민, 하은으로 네 명 모두이다.",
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
    "difficultyReason": "다항식 나눗셈, 역수, 부등호 방향, 부등식 상수항 배수 등 4가지 서로 다른 영역의 오류를 분석·서술하는 3단계 문항",
    "level": "중",
    "primaryMethod": "다항식 나눗셈의 항별 약분 누락, 분수 단항식 역수 오류, 음수 나눗셈 부등호 불변, 상수항 공배수 미곱 오류를 각각 밝히고 정정한다.",
    "decisiveStep": "네 학생의 오개념 4가지 모두 식별 및 정정",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식과 다항식의 계산",
      "l3": "다항식의 계산",
      "l4": "다항식의 계산 오류 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_ALGEBRA_ERROR_ANALYSIS",
      "templateKey": "TPL_ERROR_CORRECTION_COMPENDIUM",
      "why": "대표적인 대수 연산 및 부등식 풀이 오류를 종합 분석하고 교정하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_ERROR_ANALYSIS",
      "CC_INEQUALITY_SIGN"
    ],
    "conditionKeys": [
      "COND_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "다항식",
        "부등식"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "사칙연산",
        "연산",
        "이항"
      ],
      "condition": [
        "동류항"
      ]
    },
    "hold": ""
  }
];
