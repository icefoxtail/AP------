/* 25_매산중_1학기_중간_중2_유사 */
window.examTitle = "25_매산중_1학기_중간_중2_유사";
window.examDisplayTitle = "25_매산중_1학기_중간_중2_유사";
window.examMeta = {
  "stem": "25_매산중_1학기_중간_중2_유사",
  "sourceArchiveFile": "original/middle/m2/1mid/25_매산중_1학기_중간_중2_기출.js",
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "RATIONAL_AND_DECIMAL_CONCEPTS_AUDIT",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "RATIONAL_AND_DECIMAL_CONCEPTS_AUDIT"
    ],
    "content": "유리수와 순환소수에 대한 설명으로 옳은 것은? [4점]",
    "choices": [
      "$0.\\dot{5}$는 $0.5$보다 작다.",
      "$\\dfrac{1}{12}$은 순환소수로만 나타낼 수 있다.",
      "순환소수 중에는 분수로 나타낼 수 없는 수도 있다.",
      "기약분수는 모두 유한소수로 나타낼 수 있다.",
      "$0.\\dot{7}$은 유한소수이다."
    ],
    "answer": "②",
    "solution": "유한소수와 순환소수의 성질을 각 선지별로 검토한다. ① $0.\\dot{5} = 0.555\\cdots$이므로 $0.5$보다 크다. (거짓) ② $\\frac{1}{12}$의 분모 $12$를 소인수분해하면 $12 = 2^2 \\times 3$이다. 기약분수의 분모에 $2$와 $5$ 이외의 소인수 $3$이 있으므로 유한소수가 될 수 없고 순환소수로만 나타낼 수 있다. (참) ③ 모든 순환소수는 분수 꼴로 나타낼 수 있으므로 유리수이다. (거짓) ④ 기약분수의 분모에 $2$ 또는 $5$ 이외의 소인수가 있으면 유한소수가 아니라 순환소수가 된다. (거짓) ⑤ $0.\\dot{7} = 0.777\\cdots$은 소수점 아래 숫자가 끝없이 계속되는 무한소수(순환소수)이다. (거짓) 따라서 옳은 것은 ②이다.",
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
    "difficultyReason": "유한소수와 순환소수의 정의를 직접 대조하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "1/12 = 1/(2^2·3)에서 분모 소인수 3의 존재로 순환소수임을 확인하여 참인 선지를 고른다.",
    "decisiveStep": "1/12의 분모 소인수 3 식별로 순환소수 판정",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "유한소수와 무한소수",
      "l4": "유한소수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_RATIONAL_DECIMAL_TRUE_FALSE",
      "templateKey": "TPL_RATIONAL_DECIMAL_PROPERTIES",
      "why": "소수의 분류 및 유리수 개념 진위 판별 템플릿"
    },
    "crossConceptKeys": [
      "CC_CLASSIFICATION"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "유리수",
        "순환소수"
      ],
      "goal": [
        "유한소수"
      ],
      "method": [
        "소인수분해"
      ],
      "condition": [
        "소인수"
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
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "DECIMAL_FRACTION_CONVERSION_BLANK",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "DECIMAL_FRACTION_CONVERSION_BLANK"
    ],
    "content": "분수 $\\dfrac{7}{500}$을 유한소수로 나타내는 과정이다. 빈칸에 알맞은 수로 옳지 않은 것은? [3점]\n\n\n$\\dfrac{7}{500} = \\dfrac{7}{2^2 \\times 5^3} = \\dfrac{7 \\times \\text{(가)}}{2^2 \\times 5^3 \\times \\text{(나)}} = \\dfrac{\\text{(다)}}{\\text{(라)}} = \\text{(마)}$",
    "choices": [
      "(가) $2$",
      "(나) $2$",
      "(다) $14$",
      "(라) $10^3$",
      "(마) $0.14$"
    ],
    "answer": "⑤",
    "solution": "분모를 $10$의 거듭제곱으로 변형하는 과정을 확인한다. 분모 $500$을 소인수분해하면 $500 = 2^2 \\times 5^3$이다. $2$와 $5$의 지수를 $3$으로 맞춰 $10^3$으로 만들기 위해 분모와 분자에 $2$를 곱한다. $$ \\frac{7}{500} = \\frac{7}{2^2 \\times 5^3} = \\frac{7 \\times 2}{2^2 \\times 5^3 \\times 2} = \\frac{7 \\times 2}{2^3 \\times 5^3} = \\frac{14}{10^3} = \\frac{14}{1000} = 0.014 $$ 따라서 각 빈칸에 들어갈 수는\n\n\n* (가) $= 2$\n* (나) $= 2$\n* (다) $= 14$\n* (라) $= 10^3$\n* (마) $= 0.014$ 선지 ⑤에서 (마)를 $0.14$라 한 것은 옳지 않다. 그러므로 정답은 ⑤이다.",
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
    "difficultyReason": "2와 5의 지수를 맞추어 10의 거듭제곱 분모를 만드는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "분모 2^2·5^3에 2를 곱해 14/10^3 = 0.014를 도출하고 0.14로 표기된 ⑤의 오류를 찾는다.",
    "decisiveStep": "14/1000 = 0.014 != 0.14 식별",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "유한소수와 무한소수",
      "l4": "유한소수로 나타내기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_FINITE_DECIMAL_CONVERSION_BLANK",
      "templateKey": "TPL_DECIMAL_POWERS_OF_TEN_MATCH",
      "why": "10의 거듭제곱 분모 변환 과정의 빈칸을 완성하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_FRACTION_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "분수"
      ],
      "goal": [
        "유한소수"
      ],
      "method": [
        "소인수분해",
        "사칙연산"
      ],
      "condition": [
        "거듭제곱"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "FINITE_DECIMAL_CONDITIONS",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "FINITE_DECIMAL_CONDITIONS"
    ],
    "content": "다음 분수 중 소수로 나타내었을 때 유한소수로 나타낼 수 있는 것은? [4점]",
    "choices": [
      "$\\dfrac{5}{24}$",
      "$\\dfrac{7}{42}$",
      "$\\dfrac{11}{2^2 \\times 3 \\times 5}$",
      "$\\dfrac{21}{2^3 \\times 3 \\times 5^2}$",
      "$\\dfrac{35}{2 \\times 5 \\times 7^2}$"
    ],
    "answer": "④",
    "solution": "분수를 기약분수로 나타내었을 때 분모의 소인수가 $2$ 또는 $5$뿐이면 유한소수이다. 각 선지를 기약분수로 나타내어 분모의 소인수를 확인한다. ① $\\frac{5}{24} = \\frac{5}{2^3 \\times 3}$ (분모에 $2, 5$ 이외의 소인수 $3$이 있으므로 순환소수) ② $\\frac{7}{42} = \\frac{1}{6} = \\frac{1}{2 \\times 3}$ (분모에 소인수 $3$이 있으므로 순환소수) ③ $\\frac{11}{2^2 \\times 3 \\times 5}$ (분모에 소인수 $3$이 있으므로 순환소수) ④ $\\frac{21}{2^3 \\times 3 \\times 5^2} = \\frac{7}{2^3 \\times 5^2}$ (분자와 분모의 $3$이 약분되어 기약분수의 분모 소인수가 $2$와 $5$뿐이므로 유한소수) ⑤ $\\frac{35}{2 \\times 5 \\times 7^2} = \\frac{5 \\times 7}{2 \\times 5 \\times 7^2} = \\frac{1}{2 \\times 7}$ (분모에 소인수 $7$이 남으므로 순환소수) 따라서 유한소수로 나타낼 수 있는 것은 ④이다.",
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
    "difficultyReason": "약분과 소인수분해를 통해 분모 소인수를 확인하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "21/(2^3·3·5^2) = 7/(2^3·5^2)로 약분하여 분모 소인수가 2와 5뿐임을 확인한다.",
    "decisiveStep": "분자 21과 분모 3 약분 후 소인수 2, 5만 남음 식별",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "유한소수와 무한소수",
      "l4": "유한소수 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_FINITE_DECIMAL_IDENTIFICATION",
      "templateKey": "TPL_FINITE_DECIMAL_PRIME_FACTORS",
      "why": "기약분수 분모의 소인수 조건으로 유한소수를 판정하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_FRACTION_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "PARALLEL",
    "item4slot": {
      "given": [
        "분수",
        "기약분수"
      ],
      "goal": [
        "유한소수"
      ],
      "method": [
        "소인수분해",
        "약분"
      ],
      "condition": [
        "소수"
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
    "score": 3,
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
    "content": "다음 보기 중 순환소수의 표현이 옳은 것은? [3점]",
    "choices": [
      "$0.02727\\cdots = 0.\\dot{0}2\\dot{7}$",
      "$15.482482\\cdots = 15.4\\dot{8}2\\dot{4}$",
      "$6.3939\\cdots = 6.3\\dot{9}\\dot{3}$",
      "$5.0707\\cdots = 5.0\\dot{7}$",
      "$4.258258\\cdots = 4.\\dot{2}5\\dot{8}$"
    ],
    "answer": "⑤",
    "solution": "순환소수를 점을 찍어 간단히 나타낼 때에는 소수점 아래의 반복되는 최소 순환마디의 첫 번째 숫자와 마지막 숫자 위에만 점을 찍는다. ① $0.02727\\cdots$의 순환마디는 $27$이므로 $0.0\\dot{2}\\dot{7}$로 나타내어야 한다. (옳지 않음) ② $15.482482\\cdots$의 순환마디는 소수점 아래 $482$이므로 $15.\\dot{4}8\\dot{2}$로 나타내어야 한다. (옳지 않음) ③ $6.3939\\cdots$의 순환마디는 소수점 아래 $39$이므로 $6.\\dot{3}\\dot{9}$로 나타내어야 한다. (옳지 않음) ④ $5.0707\\cdots$의 순환마디는 소수점 아래 $07$이므로 $5.\\dot{0}\\dot{7}$로 나타내어야 한다. (옳지 않음) ⑤ $4.258258\\cdots$은 소수점 아래에서 세 숫자 $258$이 반복되므로 양 끝 숫자인 $2$와 $8$ 위에 점을 찍어 $4.\\dot{2}5\\dot{8}$로 나타낸 것이 옳다. (옳음) 따라서 옳은 것은 ⑤이다.",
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
    "difficultyReason": "순환마디의 양 끝 점 표기 원칙을 직관적으로 확인하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "순환마디의 시작과 끝을 소수점 아래 반복 패턴과 대조하여 4.(2)5(8)을 선택한다.",
    "decisiveStep": "순환마디 258에 대해 4.(2)5(8)로 바르게 표기된 ⑤ 식별",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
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
    "conceptClusterKey": "REPEATING_DECIMAL_FRACTION_DERIVATION_BLANK",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "REPEATING_DECIMAL_FRACTION_DERIVATION_BLANK"
    ],
    "content": "순환소수 $1.4\\dot{3}\\dot{5}$를 분수로 나타내는 과정이다. 빈칸에 들어갈 수로 옳지 않은 것은? [4점]\n\n\n$x = 1.4353535\\cdots$의 양변에 (가)를 곱하면 $\\text{(가)}x = 14.353535\\cdots$\n양변에 $1000$을 곱하면 $\\text{(나)} = 1435.353535\\cdots$\n\n\n두 식을 변끼리 빼면 $\\text{(다)}x = \\text{(라)}$이고, 따라서 $x = \\text{(마)}$이다.",
    "choices": [
      "(가) $10$",
      "(나) $1000x$",
      "(다) $900$",
      "(라) $1421$",
      "(마) $\\dfrac{1421}{990}$"
    ],
    "answer": "③",
    "solution": "순환 부분이 소수점 아래에서 일치하도록 $10$의 거듭제곱을 곱하여 두 식을 만든다. $x = 1.4353535\\cdots$라 두면 1단계: 소수점 아래 순환마디 바로 앞까지 옮기기 위해 양변에 $10$을 곱하면 $$ 10x = 14.353535\\cdots \\implies \\text{(가)} = 10 $$ 2단계: 소수점 아래 첫 번째 순환마디 끝자리까지 옮기기 위해 양변에 $1000$을 곱하면 $$ 1000x = 1435.353535\\cdots \\implies \\text{(나)} = 1000x $$ 3단계: 두 식을 변끼리 빼면 $$ 1000x - 10x = 1435.353535\\cdots - 14.353535\\cdots $$ $$ 990x = 1421 \\implies \\text{(다)} = 990, \\quad \\text{(라)} = 1421 $$ 따라서 $$ x = \\frac{1421}{990} \\implies \\text{(마)} = \\frac{1421}{990} $$ 선지 ③에서 (다)를 $900$이라 한 것은 $990$이어야 하므로 옳지 않다. 그러므로 정답은 ③이다.",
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
    "difficultyReason": "자릿수 이동과 뺄셈 식의 계수를 확인하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "1000x - 10x = 990x = 1421에서 (다)가 900이 아니라 990임을 확인한다.",
    "decisiveStep": "1000x - 10x = 990x 식별로 (다) = 900 오류 판별",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "순환소수",
      "l4": "순환소수를 분수로"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_REPEATING_DECIMAL_CONVERSION_PROOF",
      "templateKey": "TPL_POWERS_OF_TEN_MULTIPLIER_MATCH",
      "why": "순환소수의 분수 변환 과정에서 곱해야 할 10의 거듭제곱을 찾는 템플릿"
    },
    "crossConceptKeys": [
      "CC_FRACTION_ARITHMETIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "순환소수"
      ],
      "goal": [
        "분수"
      ],
      "method": [
        "사칙연산"
      ],
      "condition": [
        "자연수"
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
    "conceptClusterKey": "FINITE_DECIMAL_CONDITIONS",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "FINITE_DECIMAL_CONDITIONS"
    ],
    "content": "분수 $\\dfrac{35}{2 \\times 7 \\times x}$를 순환소수로만 나타낼 수 있을 때, 한 자리의 자연수 $x$가 될 수 있는 모든 수들의 합은? [4점]",
    "choices": [
      "25",
      "23",
      "20",
      "18",
      "16"
    ],
    "answer": "①",
    "solution": "분자를 분모와 약분하여 기약분수 꼴로 정리한다. $$ \\frac{35}{2 \\times 7 \\times x} = \\frac{5 \\times 7}{2 \\times 7 \\times x} = \\frac{5}{2x} $$ 이 분수가 순환소수로만 나타내어지려면 기약분수의 분모에 $2$와 $5$ 이외의 소인수가 존재해야 한다. 한 자리 자연수는 $x \\in {1, 2, 3, 4, 5, 6, 7, 8, 9}$이다.\n\n\n* $x = 1, 2, 4, 8$: 소인수가 $2$뿐이므로 분모 $2x$의 소인수도 $2$뿐이어서 유한소수이다.\n* $x = 5$: 분자 $5$와 약분되어 $\\frac{5}{2 \\times 5} = \\frac{1}{2}$이 되므로 유한소수이다.\n* $x = 3$: 분모에 소인수 $3$이 남아 순환소수이다.\n* $x = 6 = 2 \\times 3$: 분모에 소인수 $3$이 남아 순환소수이다.\n* $x = 7$: 분모에 소인수 $7$이 남아 순환소수이다.\n* $x = 9 = 3^2$: 분모에 소인수 $3$이 남아 순환소수이다. 따라서 순환소수로만 나타낼 수 있는 한 자리 자연수 $x$는 $3, 6, 7, 9$이다. 이 수들의 합을 구하면 $$ 3 + 6 + 7 + 9 = 25 $$ 그러므로 정답은 ①이다.",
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
    "difficultyReason": "약분 후 분모의 2, 5 이외 소인수를 남기는 수들을 골라 합하는 문항",
    "level": "중하",
    "primaryMethod": "35/(14x) = 5/(2x)에서 순환소수가 되는 한 자리 자연수 x=3,6,7,9를 찾아 합 25를 계산한다.",
    "decisiveStep": "x=3,6,7,9 판별 후 3+6+7+9=25 합산",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "유한소수와 무한소수",
      "l4": "분모의 소인수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_REPEATING_DECIMAL_CONDITIONS",
      "templateKey": "TPL_REPEATING_DECIMAL_UNKNOWN_DENOMINATOR",
      "why": "분모의 미지수 조건에 따른 순환소수 후보의 합을 구하는 유형"
    },
    "crossConceptKeys": [
      "CC_FRACTION_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "분수",
        "자연수"
      ],
      "goal": [
        "순환소수"
      ],
      "method": [
        "소인수분해",
        "약분"
      ],
      "condition": [
        "소인수"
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
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "RECONSTRUCT_ORIGINAL_FRACTION",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "RECONSTRUCT_ORIGINAL_FRACTION"
    ],
    "content": "어떤 기약분수를 순환소수로 나타내는데, 지우는 분자를 잘못 보아서 $0.5\\dot{8}$이라 하였고, 서진이는 분모를 잘못 보아서 $0.3\\dot{7}$이라 하였다. 처음의 기약분수는? [5점]",
    "choices": [
      "$\\dfrac{13}{90}$",
      "$\\dfrac{17}{90}$",
      "$\\dfrac{19}{90}$",
      "$\\dfrac{17}{45}$",
      "$\\dfrac{53}{90}$"
    ],
    "answer": "②",
    "solution": "두 학생이 각각 잘못 보지 않은 분모와 분자를 구하여 원래 기약분수를 복원한다. 1단계: 지우는 분자를 잘못 보았으므로 분모는 올바르게 보았다. $$ 0.5\\dot{8} = \\frac{58 - 5}{90} = \\frac{53}{90} $$ $53$과 $90$은 서로소이므로 기약분수이다. 따라서 처음 기약분수의 분모는 $90$이다. 2단계: 서진이는 분모를 잘못 보았으므로 분자는 올바르게 보았다. $$ 0.3\\dot{7} = \\frac{37 - 3}{90} = \\frac{34}{90} = \\frac{17}{45} $$ $17$과 $45$는 서로소이므로 기약분수이다. 따라서 처음 기약분수의 분자는 $17$이다. 3단계: 처음 기약분수를 구한다. 분모는 $90$이고 분자는 $17$이므로 처음의 기약분수는 $$ \\frac{17}{90} $$ $17$과 $90$은 서로소이므로 이미 기약분수이다. 그러므로 정답은 ②이다.",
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
    "difficultyReason": "기약분수로 약분한 후 분모와 분자를 각각 채택해야 함을 적용하는 전형 문항",
    "level": "중",
    "primaryMethod": "지우의 53/90에서 분모 90, 서진이의 34/90=17/45에서 분자 17을 취해 원래 기약분수 17/90을 도출한다.",
    "decisiveStep": "기약분수화 후 분모 90과 분자 17을 조합하여 17/90 결정",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "순환소수",
      "l4": "순환소수를 분수로"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_REPEATING_DECIMAL_ERROR_RECOVERY",
      "templateKey": "TPL_MISTAKEN_FRACTION_RECOVERY",
      "why": "잘못 본 두 학생의 결과로부터 원래 기약분수를 복원하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_ERROR_CORRECTION",
      "CC_FRACTION_ARITHMETIC"
    ],
    "conditionKeys": [
      "COND_RATIONAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "순환소수"
      ],
      "goal": [
        "기약분수"
      ],
      "method": [
        "약분",
        "사칙연산"
      ],
      "condition": [
        "소수"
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
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "EXPONENT_LAWS_BASIC_OPERATIONS",
    "category": "단항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "EXPONENT_LAWS_BASIC_OPERATIONS"
    ],
    "content": "지수법칙을 이용한 계산 결과가 옳은 것은? [3점]",
    "choices": [
      "$x^5 \\times x^3 = x^{15}$",
      "$x^8 \\div x^2 = x^4$",
      "$(a^3)^5 = a^8$",
      "$(3a^3b)^2 = 6a^6b^2$",
      "$\\left(-\\dfrac{x^3}{y^2}\\right)^2 = \\dfrac{x^6}{y^4}$"
    ],
    "answer": "⑤",
    "solution": "지수법칙을 각 선지에 적용하여 계산 결과를 검토한다. ① $x^5 \\times x^3 = x^{5+3} = x^8 \\ne x^{15}$ (거짓) ② $x^8 \\div x^2 = x^{8-2} = x^6 \\ne x^4$ (거짓) ③ $(a^3)^5 = a^{3 \\times 5} = a^{15} \\ne a^8$ (거짓) ④ $(3a^3b)^2 = 3^2 \\times (a^3)^2 \\times b^2 = 9a^6b^2 \\ne 6a^6b^2$ (거짓) ⑤ $\\left(-\\frac{x^3}{y^2}\\right)^2 = (-1)^2 \\times \\frac{(x^3)^2}{(y^2)^2} = 1 \\times \\frac{x^6}{y^4} = \\frac{x^6}{y^4}$ (참) 따라서 옳은 것은 ⑤이다.",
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
    "difficultyReason": "지수 연산의 기본 법칙을 5개 보기에 대조하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "(-x^3/y^2)^2 = x^6/y^4임을 확인하고 나머지 지수 덧셈, 뺄셈, 거듭제곱 곱 오류를 판별한다.",
    "decisiveStep": "음수 부호 제곱과 분수 거듭제곱 법칙의 바른 적용 식별",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식의 계산",
      "l3": "지수법칙",
      "l4": "거듭제곱의 곱·몫"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_EXPONENT_LAWS_BASIC",
      "templateKey": "TPL_EXPONENT_LAWS_VERIFICATION",
      "why": "기본 지수법칙 적용의 정확성을 판별하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_ALGEBRAIC_SIMPLIFICATION"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "거듭제곱"
      ],
      "goal": [
        "단항식"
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
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "POWER_OF_QUOTIENT_EXPONENT_EQUATION",
    "category": "단항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "POWER_OF_QUOTIENT_EXPONENT_EQUATION"
    ],
    "content": "$\\left(\\dfrac{x^{3a}}{3y^4}\\right)^2 = \\dfrac{x^{18}}{9y^{2b}}$일 때, 두 자연수 $a, b$의 합 $a + b$의 값은? [4점]",
    "choices": [
      "7",
      "8",
      "9",
      "10",
      "11"
    ],
    "answer": "①",
    "solution": "지수법칙을 이용하여 좌변을 전개한다. $$ \\left(\\frac{x^{3a}}{3y^4}\\right)^2 = \\frac{(x^{3a})^2}{3^2 \\times (y^4)^2} = \\frac{x^{3a \\times 2}}{9 \\times y^{4 \\times 2}} = \\frac{x^{6a}}{9y^8} $$ 이 식이 우변의 $\\frac{x^{18}}{9y^{2b}}$와 같으므로 지수를 비교한다.\n\n\n* $x$의 지수 비교: $$ 6a = 18 \\implies a = 3 $$\n* $y$의 지수 비교: $$ 2b = 8 \\implies b = 4 $$ $a = 3, b = 4$는 모두 자연수이다. 따라서 $a + b$의 값은 $$ a + b = 3 + 4 = 7 $$ 그러므로 정답은 ①이다.",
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
    "difficultyReason": "분수 꼴 단항식의 거듭제곱 법칙을 전개하고 미지 지수를 연립하는 문항",
    "level": "중하",
    "primaryMethod": "좌변을 x^(6a)/(9y^8)로 전개하고 6a=18, 2b=8에서 a=3, b=4를 구하여 합 7을 계산한다.",
    "decisiveStep": "6a = 18 및 2b = 8로부터 a = 3, b = 4 도출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식의 계산",
      "l3": "지수법칙",
      "l4": "거듭제곱의 거듭제곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_EXPONENT_EQUATION_UNKNOWN",
      "templateKey": "TPL_MONOMIAL_POWER_EXPONENT_MATCH",
      "why": "단항식 분수 거듭제곱 식에서 미지 지수를 비교 해결하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_CALCULATION"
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
        "식의값"
      ],
      "method": [
        "지수법칙",
        "등식"
      ],
      "condition": [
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
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "POWER_OF_TEN_DIGIT_COUNTING",
    "category": "단항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "POWER_OF_TEN_DIGIT_COUNTING"
    ],
    "content": "$2^9 \\times 5^6$은 $n$자리 자연수이고, 각 자리의 숫자의 합은 $a$이다. 이때 $a + n$의 값은? [5점]",
    "choices": [
      "13",
      "14",
      "15",
      "16",
      "17"
    ],
    "answer": "③",
    "solution": "$2^k \\times 5^k = 10^k$임을 이용하여 주어진 수를 $10$의 거듭제곱 꼴로 변형한다. 지수법칙에 의해 $2^9 = 2^3 \\times 2^6$이므로 $$ 2^9 \\times 5^6 = 2^3 \\times (2^6 \\times 5^6) = 2^3 \\times (2 \\times 5)^6 = 8 \\times 10^6 $$ $8 \\times 10^6 = 8000000$이다. 1단계: 자릿수 $n$을 구한다. $8$ 뒤에 $0$이 $6$개 붙은 수이므로 $$ n = 1 + 6 = 7 $$ 2단계: 각 자리 숫자의 합 $a$를 구한다. 최고자리 숫자가 $8$이고 나머지 $6$자리의 숫자는 모두 $0$이므로 $$ a = 8 + 0 \\times 6 = 8 $$ 3단계: $a + n$의 값을 계산한다. $$ a + n = 8 + 7 = 15 $$ 그러므로 정답은 ③이다.",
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
    "difficultyReason": "2와 5의 거듭제곱을 분해하여 10의 거듭제곱으로 자릿수를 추적하는 전형 문항",
    "level": "중",
    "primaryMethod": "2^9·5^6 = 8·10^6에서 7자리 수 n=7, 각 자리 숫자 합 a=8을 얻어 a+n=15를 계산한다.",
    "decisiveStep": "8·10^6으로부터 자릿수 n=7 및 숫자합 a=8 도출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식의 계산",
      "l3": "지수법칙",
      "l4": "자릿수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_EXPONENT_NUMBER_OF_DIGITS",
      "templateKey": "TPL_EXPONENT_DIGITS_AND_SUM",
      "why": "10의 거듭제곱 묶음으로 자연수의 자릿수와 숫자 합을 구하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_EXPONENT_CALCULATION",
      "CC_PLACE_VALUE"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "거듭제곱",
        "자연수"
      ],
      "goal": [
        "자릿수",
        "식의값"
      ],
      "method": [
        "지수법칙",
        "사칙연산"
      ],
      "condition": [
        "상수"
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
    "category": "단항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "MONOMIAL_OPERATIONS_CHECK"
    ],
    "content": "다음 중 계산 결과가 옳은 것은? [4점]",
    "choices": [
      "$(-3a^2) \\times 2a^4 = -6a^8$",
      "$(-8xy) \\div \\dfrac{1}{2}x = -4y$",
      "$(-3x^2y)^3 \\times (2xy^2)^2 = -72x^7y^7$",
      "$15a^4 \\div (-5a^5) = -\\dfrac{3}{a}$",
      "$(-a^3b^2)^2 \\div \\dfrac{a^4b^2}{3} = -3a^2b^2$"
    ],
    "answer": "④",
    "solution": "단항식의 곱셈과 나눗셈 법칙을 각 선지별로 계산한다. ① $(-3a^2) \\times 2a^4 = (-3 \\times 2) \\times a^{2+4} = -6a^6 \\ne -6a^8$ (거짓) ② $(-8xy) \\div \\frac{1}{2}x = (-8xy) \\times \\frac{2}{x} = -16y \\ne -4y$ (거짓) ③ $(-3x^2y)^3 \\times (2xy^2)^2 = (-27x^6y^3) \\times (4x^2y^4) = -108x^{6+2}y^{3+4} = -108x^8y^7 \\ne -72x^7y^7$ (거짓) ④ $15a^4 \\div (-5a^5) = \\frac{15a^4}{-5a^5} = -\\frac{3}{a^{5-4}} = -\\frac{3}{a}$ (참) ⑤ $(-a^3b^2)^2 \\div \\frac{a^4b^2}{3} = a^6b^4 \\times \\frac{3}{a^4b^2} = 3a^{6-4}b^{4-2} = 3a^2b^2 \\ne -3a^2b^2$ (부호 오류, 거짓) 따라서 옳은 것은 ④이다.",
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
    "difficultyReason": "음수 부호 처리와 분모 지수 약분을 정밀하게 점검하는 문항",
    "level": "중하",
    "primaryMethod": "15a^4 / (-5a^5) = -3/a임을 계산하여 옳은 선지 ④를 고른다.",
    "decisiveStep": "15a^4 / (-5a^5) = -3/a 산출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식의 계산",
      "l3": "단항식의 곱셈과 나눗셈",
      "l4": "혼합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_MONOMIAL_OPERATIONS_AUDIT",
      "templateKey": "TPL_MONOMIAL_ARITHMETIC_AUDIT",
      "why": "단항식 곱셈·나눗셈 연산 결과의 정확성을 평가하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_MONOMIAL_DIVISION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "단항식"
      ],
      "goal": [
        "단항식"
      ],
      "method": [
        "지수법칙",
        "다항식의나눗셈"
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
    "score": 3,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "POLYNOMIAL_SUBTRACTION_COEFFICIENT_SUM",
    "category": "다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "POLYNOMIAL_SUBTRACTION_COEFFICIENT_SUM"
    ],
    "content": "다항식 $(3x^2 - 2x + 5) - (4x^2 - 7x + 9)$를 계산하였을 때, $x$의 계수와 상수항의 합은? [3점]",
    "choices": [
      "-3",
      "-1",
      "1",
      "3",
      "5"
    ],
    "answer": "③",
    "solution": "괄호 앞의 뺄셈 부호를 분배하여 괄호를 풀고 동류항끼리 모아 계산한다. $$ (3x^2 - 2x + 5) - (4x^2 - 7x + 9) = 3x^2 - 2x + 5 - 4x^2 + 7x - 9 $$ 동류항끼리 묶으면 $$ (3 - 4)x^2 + (-2 + 7)x + (5 - 9) = -x^2 + 5x - 4 $$ 이 식에서\n\n\n* $x$의 계수는 $5$이다.\n* 상수항은 $-4$이다. 따라서 $x$의 계수와 상수항의 합은 $$ 5 + (-4) = 1 $$ 그러므로 정답은 ③이다.",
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
    "difficultyReason": "다항식 뺄셈의 부호 분배와 동류항 정리를 수행하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "-x^2 + 5x - 4를 계산하여 x의 계수 5와 상수항 -4의 합 1을 산출한다.",
    "decisiveStep": "5 + (-4) = 1 계산",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 계산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "동류항 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_POLYNOMIAL_SUBTRACTION_SIMPLIFY",
      "templateKey": "TPL_POLYNOMIAL_SUBTRACTION_COEFFICIENT_SUM",
      "why": "다항식 뺄셈 정리 후 특정 계수와 상수항의 합을 구하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_POLYNOMIAL_SUBTRACTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "식의값"
      ],
      "method": [
        "동류항",
        "분배법칙"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "POLYNOMIAL_DIVISION_ERROR_CHECK",
    "category": "다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "POLYNOMIAL_DIVISION_ERROR_CHECK"
    ],
    "content": "다음 중 계산 과정이 틀린 식을 고르면? [4점]\n\n\n(가) $(15x^2 - 10x) \\div (-5x) = -3x - 2$\n\n\n(나) $(12x^2y - 9xy^2) \\div \\dfrac{3}{4}xy = 16x - 12y$",
    "choices": [
      "(가)",
      "(나)",
      "(가), (나) 모두",
      "모두 옳음",
      "판단 불가"
    ],
    "answer": "①",
    "solution": "다항식을 단항식으로 나누는 계산 과정을 각각 검토한다. (가) $(15x^2 - 10x) \\div (-5x)$ 다항식의 각 항을 $-5x$로 나누면 $$ \\frac{15x^2}{-5x} - \\frac{10x}{-5x} = -3x - (-2) = -3x + 2 $$ 제시된 식은 $-3x - 2$로 상수항의 부호가 잘못되었으므로 (가)는 틀린 식이다. (나) $(12x^2y - 9xy^2) \\div \\frac{3}{4}xy$ 나눗셈을 역수의 곱셈으로 바꾸어 전개하면 $$ (12x^2y - 9xy^2) \\times \\frac{4}{3xy} = 12x^2y \\times \\frac{4}{3xy} - 9xy^2 \\times \\frac{4}{3xy} = 16x - 12y $$ 제시된 식 $16x - 12y$와 일치하므로 (나)는 옳은 식이다. 따라서 계산 과정이 틀린 식은 (가)뿐이다. 그러므로 정답은 ①이다.",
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
    "difficultyReason": "음수 단항식 나눗셈 시 부호 분배 오류를 가려내는 문항",
    "level": "중하",
    "primaryMethod": "(가)는 -3x + 2이어야 하므로 틀렸고, (나)는 16x - 12y로 맞음을 판별한다.",
    "decisiveStep": "(15x^2 - 10x)/(-5x) = -3x + 2 부호 오류 식별",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 계산",
      "l3": "다항식의 곱셈과 나눗셈",
      "l4": "다항식÷단항식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_POLYNOMIAL_DIVISION_AUDIT",
      "templateKey": "TPL_POLYNOMIAL_DIVISION_PROCESS_AUDIT",
      "why": "다항식 나눗셈 계산 과정의 정확성을 평가하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_POLYNOMIAL_DIVISION_BY_MONOMIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "다항식",
        "단항식"
      ],
      "goal": [
        "다항식"
      ],
      "method": [
        "다항식의나눗셈",
        "분배법칙"
      ],
      "condition": [
        "계수"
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
    "conceptClusterKey": "POLYNOMIAL_DIVISION_UNKNOWN_EXPRESSION",
    "category": "다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "POLYNOMIAL_DIVISION_UNKNOWN_EXPRESSION"
    ],
    "content": "$(x^2y - \\square + 3y^2) \\div \\dfrac{1}{6}y = 6x^2 - 12x + 6y$일 때, $\\square$ 안에 알맞은 식은? [4점]",
    "choices": [
      "$-2xy + 2y^2$",
      "$-2x^2y + 2xy$",
      "$2xy - 2y^2$",
      "$2xy + 2y^2$",
      "$x^2y + 2xy$"
    ],
    "answer": "④",
    "solution": "나눗셈의 역연산인 곱셈을 이용하여 괄호 안의 식을 구한다. $$ (x^2y - \\square + 3y^2) \\div \\frac{1}{6}y = 6x^2 - 12x + 6y $$ 양변에 $\\frac{1}{6}y$를 곱하면 $$ x^2y - \\square + 3y^2 = (6x^2 - 12x + 6y) \\times \\frac{1}{6}y $$ 우변을 분배법칙으로 전개하면 $$ = 6x^2 \\times \\frac{1}{6}y - 12x \\times \\frac{1}{6}y + 6y \\times \\frac{1}{6}y = x^2y - 2xy + y^2 $$ 따라서 $$ x^2y - \\square + 3y^2 = x^2y - 2xy + y^2 $$ $\\square$에 관하여 식을 풀면 $$ \\square = (x^2y + 3y^2) - (x^2y - 2xy + y^2) $$ $$ = x^2y + 3y^2 - x^2y + 2xy - y^2 $$ $$ = 2xy + (3 - 1)y^2 = 2xy + 2y^2 $$ 그러므로 정답은 ④이다.",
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
    "difficultyReason": "나눗셈의 곱셈 환원과 다항식 뺄셈을 결합하여 미지식을 구하는 문항",
    "level": "중하",
    "primaryMethod": "(6x^2 - 12x + 6y)(y/6) = x^2y - 2xy + y^2에서 네모 = 2xy + 2y^2을 계산한다.",
    "decisiveStep": "x^2y + 3y^2 - (x^2y - 2xy + y^2) = 2xy + 2y^2 산출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 계산",
      "l3": "다항식의 곱셈과 나눗셈",
      "l4": "혼합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_POLYNOMIAL_UNKNOWN_BOX",
      "templateKey": "TPL_POLYNOMIAL_EQUATION_UNKNOWN_SOLVE",
      "why": "나눗셈 관계식에서 미지의 다항식 네모를 역산하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_POLYNOMIAL_SUBTRACTION"
    ],
    "conditionKeys": [],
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
        "다항식의나눗셈",
        "동류항"
      ],
      "condition": [
        "등식"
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
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY_WORD",
    "conceptClusterKey": "INEQUALITY_TRANSLATION_BASIC",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY_WORD",
      "INEQUALITY_TRANSLATION_BASIC"
    ],
    "content": "다음 중 문장을 부등식으로 옳게 나타낸 것은? [4점]",
    "choices": [
      "어떤 수 $x$의 $2$배에서 $3$을 뺀 값은 $7$보다 작지 않다. $\\rightarrow 2x - 3 > 7$",
      "동생과 나의 나이의 합은 $25$세 이상이다. $\\rightarrow a + 3 \\ge 25$",
      "전체 $150$쪽인 책을 하루에 $x$쪽씩 읽었을 때 남은 쪽수는 $30$쪽보다 많다. $\\rightarrow 150 - x < 30$",
      "밑변의 길이가 $6\\text{ cm}$이고 높이가 $h\\text{ cm}$인 삼각형의 넓이는 $18\\text{ cm}^2$ 미만이다. $\\rightarrow 6h \\le 18$",
      "현재 나이가 $a$세일 때, $12$년 후의 나이는 현재 나이의 $2$배보다 적다. $\\rightarrow a + 12 < 2a$"
    ],
    "answer": "⑤",
    "solution": "문장의 수량 관계를 부등호 기호와 정확히 대조한다. ① '작지 않다'는 '크거나 같다($\\ge$)'를 의미하므로 $2x - 3 \\ge 7$이어야 한다. (거짓) ② 동생의 나이와 나의 나이를 각각 문자로 두어 합한 식이 되어야 하므로 $a + 3 \\ge 25$는 옳지 않다. (거짓) ③ '남은 쪽수는 $30$쪽보다 많다'는 $150 - x > 30$이어야 한다. (거짓) ④ 삼각형의 넓이는 $\\frac{1}{2} \\times 6 \\times h = 3h$이고 '미만이다'는 $<$이므로 $3h < 18$이어야 한다. (거짓) ⑤ 현재 나이가 $a$세일 때 $12$년 후 나이는 $a + 12$세이고, 현재 나이의 $2$배는 $2a$세이며 '적다'는 $<$이므로 $a + 12 < 2a$로 옳게 나타내었다. (참) 따라서 옳은 것은 ⑤이다.",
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
    "difficultyReason": "부등호의 일상 언어 표현(이상, 이하, 미만, 작지 않다)을 수식으로 바꾸는 1단계 문항",
    "level": "하",
    "primaryMethod": "'12년 후 나이 a+12가 2배 2a보다 적다'의 부등호 < 번역 타당성을 식별한다.",
    "decisiveStep": "a + 12 < 2a의 문장-부등식 정확성 확인",
    "rpm": {
      "majorUnit": "일차부등식",
      "midUnit": "일차부등식",
      "l3": "부등식의 성질",
      "l4": "부등식의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_INEQUALITY_EXPRESSION_MODELING",
      "templateKey": "TPL_STATEMENT_TO_INEQUALITY",
      "why": "문장제를 부등식으로 변환하는 기본 템플릿"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "DIRECT",
    "item4slot": {
      "given": [
        "미지수"
      ],
      "goal": [
        "부등식"
      ],
      "method": [
        "부등식의성질"
      ],
      "condition": [
        "대소비교"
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
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "conceptClusterKey": "INEQUALITY_PROPERTIES_AUDIT",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY",
      "INEQUALITY_PROPERTIES_AUDIT"
    ],
    "content": "$a > b$일 때, 다음 중 옳지 않은 것은? [4점]",
    "choices": [
      "$a - 5 > b - 5$",
      "$-3a + 2 < -3b + 2$",
      "$4 - a > 4 - b$",
      "$\\dfrac{a}{2} - 1 > \\dfrac{b}{2} - 1$",
      "$-\\dfrac{a}{4} + 1 < -\\dfrac{b}{4} + 1$"
    ],
    "answer": "③",
    "solution": "$a > b$일 때 부등식의 기본 성질을 적용한다. ① $a > b$의 양변에서 $5$를 빼도 부등호 방향은 변하지 않으므로 $a - 5 > b - 5$이다. (참) ② $a > b$의 양변에 음수 $-3$을 곱하면 부등호 방향이 반대로 바뀌어 $-3a < -3b$가 되고, $2$를 더하면 $-3a + 2 < -3b + 2$이다. (참) ③ $a > b$의 양변에 음수 $-1$을 곱하면 부등호의 방향이 반대로 바뀌어 $-a < -b$이다. 양변에 $4$를 더하면 $$ 4 - a < 4 - b $$ 이어야 한다. 선지의 $4 - a > 4 - b$는 옳지 않다. (거짓) ④ $a > b$의 양변을 양수 $2$로 나누고 $1$을 빼도 부등호 방향은 변하지 않으므로 $\\frac{a}{2} - 1 > \\frac{b}{2} - 1$이다. (참) ⑤ $a > b$의 양변에 음수 $-\\frac{1}{4}$을 곱하면 부등호 방향이 바뀌어 $-\\frac{a}{4} < -\\frac{b}{4}$가 되고, $1$을 더하면 $-\\frac{a}{4} + 1 < -\\frac{b}{4} + 1$이다. (참) 따라서 옳지 않은 것은 ③이다.",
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
    "difficultyReason": "음수 곱셈에 따른 부등호 반전 원리를 점검하는 1단계 기본 문항",
    "level": "하",
    "primaryMethod": "a > b에서 -a < -b이므로 4 - a < 4 - b가 되어야 함을 확인하여 ③의 오류를 판별한다.",
    "decisiveStep": "음수 곱셈 시 부등호 역전 원리 적용",
    "rpm": {
      "majorUnit": "일차부등식",
      "midUnit": "일차부등식",
      "l3": "부등식의 성질",
      "l4": "부등식의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_INEQUALITY_PROPERTIES_TRUE_FALSE",
      "templateKey": "TPL_INEQUALITY_PROPERTIES_CHECK",
      "why": "부등식의 사칙연산에 따른 부등호 방향 진위 판별 템플릿"
    },
    "crossConceptKeys": [
      "CC_DIRECTION_OF_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "given": [
        "부등식"
      ],
      "goal": [
        "대소비교"
      ],
      "method": [
        "부등식의성질"
      ],
      "condition": [
        "음수"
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
    "conceptClusterKey": "LINEAR_INEQUALITY_BRACKETS_SOLUTION",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY",
      "LINEAR_INEQUALITY_BRACKETS_SOLUTION"
    ],
    "content": "일차부등식 $3(x - 2) \\le 5x + 4$의 해로 옳은 것은? [4점]",
    "choices": [
      "$x \\le -5$",
      "$x \\ge -5$",
      "$x \\le 5$",
      "$x \\ge 5$",
      "$x \\ge -1$"
    ],
    "answer": "②",
    "solution": "괄호를 풀고 $x$항을 좌변으로, 상수항을 우변으로 모아 정리한다. $$ 3(x - 2) \\le 5x + 4 $$ 분배법칙으로 전개하면 $$ 3x - 6 \\le 5x + 4 $$ 이항하면 $$ 3x - 5x \\le 4 + 6 $$ $$ -2x \\le 10 $$ 양변을 음수 $-2$로 나누면 부등호의 방향이 반대로 바뀌므로 $$ x \\ge \\frac{10}{-2} $$ $$ x \\ge -5 $$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "괄호 전개 후 음수 나눗셈 시 부등호 역전을 적용하는 1단계 문항",
    "level": "하",
    "primaryMethod": "3x - 6 <= 5x + 4에서 -2x <= 10을 풀고 음수 나눗셈으로 x >= -5를 도출한다.",
    "decisiveStep": "-2x <= 10 양변을 -2로 나누어 부등호 반전 x >= -5 산출",
    "rpm": {
      "majorUnit": "일차부등식",
      "midUnit": "일차부등식",
      "l3": "일차부등식의 풀이",
      "l4": "괄호 포함형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_LINEAR_INEQUALITY_SOLVING",
      "templateKey": "TPL_LINEAR_INEQUALITY_BRACKET_SOLVE",
      "why": "괄호가 포함된 일차부등식 풀이 템플릿"
    },
    "crossConceptKeys": [
      "CC_LINEAR_INEQUALITIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "일차부등식"
      ],
      "goal": [
        "해"
      ],
      "method": [
        "이항",
        "부등식의성질"
      ],
      "condition": [
        "부등식"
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
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "conceptClusterKey": "DECIMAL_FRACTION_INEQUALITY_NATURAL_SUM",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY",
      "DECIMAL_FRACTION_INEQUALITY_NATURAL_SUM"
    ],
    "content": "일차부등식 $0.3x + 1 > 0.5x - \\dfrac{1}{5}$을 만족시키는 모든 자연수 $x$의 합은? [4점]",
    "choices": [
      "6",
      "9",
      "12",
      "15",
      "18"
    ],
    "answer": "④",
    "solution": "소수와 분수를 포함한 일차부등식을 풀기 위해 양변에 $10$을 곱한다. $$ 10 \\times (0.3x + 1) > 10 \\times \\left(0.5x - \\frac{1}{5}\\right) $$ $$ 3x + 10 > 5x - 2 $$ $x$항을 좌변으로, 상수항을 우변으로 이항하면 $$ 3x - 5x > -2 - 10 $$ $$ -2x > -12 $$ 양변을 음수 $-2$로 나누면 부등호의 방향이 반대로 바뀌므로 $$ x < 6 $$ 이를 만족시키는 자연수 $x$는 $1, 2, 3, 4, 5$이다. 따라서 모든 자연수 $x$의 합은 $$ 1 + 2 + 3 + 4 + 5 = 15 $$ 그러므로 정답은 ④이다.",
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
    "difficultyReason": "계수를 정수로 고쳐 풀고 자연수 해의 집합을 구해 합하는 문항",
    "level": "중하",
    "primaryMethod": "양변에 10을 곱해 -2x > -12, 즉 x < 6을 풀고 자연수 1+2+3+4+5=15를 계산한다.",
    "decisiveStep": "x < 6으로부터 자연수 해 1, 2, 3, 4, 5의 합 15 산출",
    "rpm": {
      "majorUnit": "일차부등식",
      "midUnit": "일차부등식",
      "l3": "일차부등식의 풀이",
      "l4": "소수·분수 포함형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_LINEAR_INEQUALITY_INTEGER_BOUND",
      "templateKey": "TPL_INEQUALITY_NATURAL_SOLUTION_SUM",
      "why": "소수·분수 계수 부등식 풀이 및 자연수해의 합 도출 템플릿"
    },
    "crossConceptKeys": [
      "CC_LINEAR_INEQUALITIES"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "일차부등식",
        "소수"
      ],
      "goal": [
        "자연수",
        "식의값"
      ],
      "method": [
        "이항",
        "부등식의성질"
      ],
      "condition": [
        "대소비교"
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
    "score": 5,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY",
    "conceptClusterKey": "INEQUALITY_COEFFICIENT_DETERMINATION",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY",
      "INEQUALITY_COEFFICIENT_DETERMINATION"
    ],
    "content": "일차부등식 $4x - 5 \\ge a - 2x$의 해가 $x \\ge 1$일 때, 상수 $a$의 값은? [5점]",
    "choices": [
      "1",
      "2",
      "3",
      "-1",
      "-5"
    ],
    "answer": "①",
    "solution": "부등식을 풀어 $x$의 범위를 $a$에 대한 식으로 구한다. $$ 4x - 5 \\ge a - 2x $$ $x$항을 좌변으로, 상수항을 우변으로 이항하면 $$ 4x + 2x \\ge a + 5 $$ $$ 6x \\ge a + 5 $$ 양변을 양수 $6$으로 나누면 부등호의 방향은 바뀌지 않으므로 $$ x \\ge \\frac{a + 5}{6} $$ 이 해가 주어진 해 $x \\ge 1$과 일치해야 하므로 경계값이 같아야 한다. $$ \\frac{a + 5}{6} = 1 $$ 양변에 $6$을 곱하면 $$ a + 5 = 6 $$ $$ a = 1 $$ 따라서 상수 $a$의 값은 $1$이다. 그러므로 정답은 ①이다.",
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
    "difficultyReason": "부등식을 문자로 풀고 경계값 상등 방정식을 세워 해결하는 문항",
    "level": "중하",
    "primaryMethod": "x >= (a+5)/6가 x >= 1과 일치하므로 (a+5)/6 = 1에서 a = 1을 구한다.",
    "decisiveStep": "(a+5)/6 = 1로부터 a = 1 산출",
    "rpm": {
      "majorUnit": "일차부등식",
      "midUnit": "일차부등식",
      "l3": "해의 조건",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_INEQUALITY_COEFFICIENT_DETERMINATION",
      "templateKey": "TPL_INEQUALITY_SOLUTION_MATCH_COEFFICIENT",
      "why": "주어진 해 조건으로부터 미정계수를 일차방정식으로 구하는 템플릿"
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_DETERMINATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "일차부등식",
        "해"
      ],
      "goal": [
        "상수"
      ],
      "method": [
        "이항",
        "등식"
      ],
      "condition": [
        "부등식"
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
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY_WORD",
    "conceptClusterKey": "SPEED_DISTANCE_TIME_WORD_PROBLEM",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY_WORD",
      "SPEED_DISTANCE_TIME_WORD_PROBLEM"
    ],
    "content": "집에서 도서관까지 갈 때는 분속 $60\\text{ m}$로 걷고, 올 때는 분속 $40\\text{ m}$로 걸으며, 도서관에서 책을 대출하는 시간 $15$분을 포함하여 총 $1$시간 이내에 다녀오려고 한다. 이때 집에서 도서관까지의 거리는 최대 몇 $\\text{m}$ 이하인가? [5점]",
    "choices": [
      "$1000\\text{ m}$",
      "$1080\\text{ m}$",
      "$1120\\text{ m}$",
      "$1200\\text{ m}$",
      "$1260\\text{ m}$"
    ],
    "answer": "②",
    "solution": "집에서 도서관까지의 거리를 $x\\text{ m}$ ($x > 0$)라 하자. 1단계: 각 구간별 시간을 분 단위로 나타낸다.\n\n\n* 갈 때 걸리는 시간: $\\frac{x}{60}\\text{ (분)}$\n* 책 대출 시간: $15\\text{분}$\n* 올 때 걸리는 시간: $\\frac{x}{40}\\text{ (분)}$\n* 총 소요 시간 한도: $1\\text{시간} = 60\\text{분}$ 2단계: 일차부등식을 세운다. (갈 때 시간) + (대출 시간) + (올 때 시간) $\\le 60$이므로 $$ \\frac{x}{60} + 15 + \\frac{x}{40} \\le 60 $$ 상수항을 이항하면 $$ \\frac{x}{60} + \\frac{x}{40} \\le 45 $$ 3단계: 부등식을 푼다. 양변에 분모의 최소공배수인 $120$을 곱하면 $$ 120 \\times \\left(\\frac{x}{60} + \\frac{x}{40}\\right) \\le 120 \\times 45 $$ $$ 2x + 3x \\le 5400 $$ $$ 5x \\le 5400 \\implies x \\le 1080 $$ 따라서 집에서 도서관까지의 거리는 최대 $1080\\text{ m}$ 이하이다. 그러므로 정답은 ②이다.",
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
    "difficultyReason": "분속과 시간 단위를 통일하고 왕복 시간과 머문 시간의 합을 부등식으로 모델링하는 문항",
    "level": "중",
    "primaryMethod": "x/60 + 15 + x/40 <= 60에서 5x <= 5400, 즉 x <= 1080m를 도출한다.",
    "decisiveStep": "x/60 + x/40 <= 45로부터 x <= 1080 산출",
    "rpm": {
      "majorUnit": "일차부등식",
      "midUnit": "일차부등식",
      "l3": "일차부등식의 활용",
      "l4": "거리·속력·시간"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_SPEED_DISTANCE_TIME_WORD_PROBLEM",
      "templateKey": "TPL_ROUND_TRIP_WITH_STAY_TIME_INEQUALITY",
      "why": "왕복 속력과 체류 시간의 합으로 거리 범위를 구하는 일차부등식 활용 템플릿"
    },
    "crossConceptKeys": [
      "CC_SPEED_DISTANCE_TIME"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "일차부등식"
      ],
      "goal": [
        "거리"
      ],
      "method": [
        "이항",
        "부등식의성질"
      ],
      "condition": [
        "미지수"
      ]
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQid": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "questionType": "서술형",
    "score": 6,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-REPEATING_DECIMAL",
    "conceptClusterKey": "REPEATING_DECIMAL_DIGIT_FREQUENCY_ESSAY",
    "category": "유리수와 순환소수",
    "tags": [
      "M2-01",
      "M2-01-REPEATING_DECIMAL",
      "REPEATING_DECIMAL_DIGIT_FREQUENCY_ESSAY"
    ],
    "content": "[서답형 1]\n\n\n분수 $\\dfrac{4}{7}$를 소수로 나타낼 때, 소수점 아래 $100$번째 자리까지의 숫자 중 $5$가 나오는 횟수를 풀이과정과 함께 구하시오. [6점]",
    "choices": [],
    "answer": "17회",
    "solution": "1단계: 분수 $\\frac{4}{7}$를 순환소수로 나타내고 순환마디를 구한다. 분자 $4$를 분모 $7$로 직접 나누면 $$ 4 \\div 7 = 0.571428571428\\cdots = 0.\\overline{571428} $$ 순환마디는 $5, 7, 1, 4, 2, 8$로 순환마디의 길이는 $6$이다. 한 순환마디 $6$개 숫자 중 숫자 $5$는 첫 번째 자리에 $1$번 나타난다. [2점]\n\n\n2단계: 소수점 아래 $100$번째 자리까지 순환마디가 반복되는 묶음의 수와 남은 자릿수를 구한다. $$ 100 = 6 \\times 16 + 4 $$ 즉, 완전한 순환마디 $6$개 숫자의 묶음이 $16$번 반복되고, 그 뒤로 $4$개의 숫자가 더 나타난다. [2점]\n\n\n3단계: 숫자 $5$가 나오는 총 횟수를 계산한다.\n\n\n* $16$번의 완전한 묶음에서 숫자 $5$가 각각 $1$번씩 나오므로 $$ 16 \\times 1 = 16\\text{ (회)} $$\n* 남은 $4$개의 자릿수는 순환마디의 처음 $4$개 숫자인 $5, 7, 1, 4$이므로, 여기에 숫자 $5$가 $1$회 더 포함된다. 따라서 소수점 아래 $100$번째 자리까지 숫자 $5$가 나오는 총 횟수는 $$ 16 + 1 = 17\\text{ (회)} \\quad [2점] $$ 따라서 구하는 횟수는 $17$회이다.",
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
    "difficultyReason": "순환마디를 나눗셈으로 직접 구하고 주기 몫과 나머지 위치를 정밀하게 결합해 카운트하는 문항",
    "level": "중",
    "primaryMethod": "4/7 = 0.(571428)에서 주기 6으로 100 = 6*16 + 4를 계산하여 16 + 1 = 17회를 산출한다.",
    "decisiveStep": "100 = 6*16 + 4에서 나머지 4개 수에 5가 포함되어 16 + 1 = 17 도출",
    "rpm": {
      "majorUnit": "유리수와 순환소수",
      "midUnit": "유리수와 순환소수",
      "l3": "순환소수",
      "l4": "순환마디와 표현"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_REPEATING_DECIMAL_DIGIT_FREQUENCY",
      "templateKey": "TPL_REPEATING_PERIODIC_COUNTING_ESSAY",
      "why": "순환마디 주기성을 바탕으로 자릿수 구간 내 특정 숫자 개수를 세는 서술형 템플릿"
    },
    "crossConceptKeys": [
      "CC_PLACE_VALUE",
      "CC_NUMBER_OF_ELEMENTS"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "분수",
        "자연수"
      ],
      "goal": [
        "순환소수"
      ],
      "method": [
        "사칙연산"
      ],
      "condition": [
        "자릿수"
      ]
    },
    "hold": ""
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
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-EXPONENT_LAW",
    "conceptClusterKey": "PYRAMID_VOLUME_DIMENSION_SOLVE_ESSAY",
    "category": "단항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-EXPONENT_LAW",
      "PYRAMID_VOLUME_DIMENSION_SOLVE_ESSAY"
    ],
    "content": "[서답형 2]\n\n\n밑면의 가로의 길이가 $18$, 세로의 길이가 $24$인 직사각형이고 부피가 $216x^3y^4$인 사각뿔의 높이를 풀이과정과 함께 구하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{3x^3y^4}{2}$",
    "solution": "1단계: 사각뿔의 밑넓이를 구한다. 밑면은 가로 $18$, 세로 $24$인 직사각형이므로 밑넓이는 $$ (\\text{밑넓이}) = 18 \\times 24 = 432 \\quad [1점] $$\n\n\n2단계: 사각뿔의 부피 공식을 이용하여 식을 세운다. 사각뿔의 높이를 $h$라 하면 사각뿔의 부피 $V$는 $$ V = \\frac{1}{3} \\times (\\text{밑넓이}) \\times h = \\frac{1}{3} \\times 432 \\times h = 144h \\quad [2점] $$\n\n\n3단계: 주어진 부피와 같다고 놓고 높이 $h$를 구한다. 사각뿔의 부피가 $216x^3y^4$이므로 $$ 144h = 216x^3y^4 $$ $$ h = \\frac{216x^3y^4}{144} $$ 분모와 분자의 최대공약수인 $72$로 약분하면 $$ h = \\frac{216 \\div 72}{144 \\div 72}x^3y^4 = \\frac{3x^3y^4}{2} \\quad [2점] $$ 따라서 사각뿔의 높이는 $\\dfrac{3x^3y^4}{2}$이다.",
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
    "difficultyReason": "사각뿔 밑넓이 계산과 부피 공식 역연산을 단항식 약분으로 기술하는 문항",
    "level": "중하",
    "primaryMethod": "사각뿔 부피 144h = 216x^3 y^4에서 h = 216x^3 y^4 / 144 = 3x^3 y^4 / 2를 계산한다.",
    "decisiveStep": "144h = 216x^3 y^4로부터 h = (3/2)x^3 y^4 도출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "단항식의 계산",
      "l3": "단항식의 곱셈과 나눗셈",
      "l4": "도형에의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_MONOMIAL_GEOMETRIC_APPLICATION",
      "templateKey": "TPL_PYRAMID_VOLUME_DIMENSION_SOLVE",
      "why": "입체도형 부피 공식으로부터 미지 높이를 단항식 나눗셈으로 구하는 서술형 템플릿"
    },
    "crossConceptKeys": [
      "CC_MONOMIAL_DIVISION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "단항식",
        "직사각형"
      ],
      "goal": [
        "단항식"
      ],
      "method": [
        "다항식의나눗셈",
        "약분"
      ],
      "condition": [
        "부피"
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
    "score": 4,
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-01",
    "subUnitKey": "M2-01-POLYNOMIAL_OPERATIONS",
    "conceptClusterKey": "POLYNOMIAL_ERROR_CORRECTION_ESSAY",
    "category": "다항식의 계산",
    "tags": [
      "M2-01",
      "M2-01-POLYNOMIAL_OPERATIONS",
      "POLYNOMIAL_ERROR_CORRECTION_ESSAY"
    ],
    "content": "[서답형 3]\n\n\n어떤 식에서 $2x^2 + 4x - 5$를 빼야 할 것을 잘못하여 더했더니 $5x^2 + 7x - 2$가 되었다. 바르게 계산한 식을 풀이과정과 함께 구하시오. [4점]",
    "choices": [],
    "answer": "$x^2 - x + 8$",
    "solution": "1단계: 어떤 식을 $A$라 하고 잘못 계산한 식으로부터 $A$를 구한다. $$ A + (2x^2 + 4x - 5) = 5x^2 + 7x - 2 $$ 이항하여 정리하면 $$ A = (5x^2 + 7x - 2) - (2x^2 + 4x - 5) $$ $$ A = 5x^2 + 7x - 2 - 2x^2 - 4x + 5 $$ 동류항끼리 계산하면 $$ A = 3x^2 + 3x + 3 \\quad [2점] $$\n\n\n2단계: 바르게 계산한 식을 구한다. 어떤 식 $A$에서 $2x^2 + 4x - 5$를 빼야 하므로 $$ \\text{(바른 식)} = A - (2x^2 + 4x - 5) $$ $$ = (3x^2 + 3x + 3) - (2x^2 + 4x - 5) $$ 괄호를 풀면 $$ = 3x^2 + 3x + 3 - 2x^2 - 4x + 5 $$ 동류항끼리 계산하면 $$ = (3 - 2)x^2 + (3 - 4)x + (3 + 5) = x^2 - x + 8 \\quad [2점] $$ 따라서 바르게 계산한 식은 $x^2 - x + 8$이다.",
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
    "difficultyReason": "다항식 덧셈의 역연산과 뺄셈 분배를 단계별 배점에 맞춰 기술하는 서술형 문항",
    "level": "중하",
    "primaryMethod": "A = (5x^2 + 7x - 2) - (2x^2 + 4x - 5) = 3x^2 + 3x + 3을 구한 뒤 다시 (2x^2 + 4x - 5)를 빼서 x^2 - x + 8을 구한다.",
    "decisiveStep": "A 도출 후 바른 뺄셈 x^2 - x + 8 산출",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 계산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "동류항 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_POLYNOMIAL_ADDITION_SUBTRACTION_CORRECTION",
      "templateKey": "TPL_POLYNOMIAL_CORRECTION_TWO_STEP",
      "why": "잘못 더한 다항식을 역산하여 바르게 빼는 서술형 템플릿"
    },
    "crossConceptKeys": [
      "CC_ERROR_CORRECTION",
      "CC_POLYNOMIAL_SUBTRACTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "다항식"
      ],
      "goal": [
        "다항식"
      ],
      "method": [
        "동류항",
        "이항"
      ],
      "condition": [
        "등식"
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
    "standardCourse": "중2",
    "courseKey": "M2",
    "curriculum": "2015",
    "standardUnitKey": "M2-02",
    "subUnitKey": "M2-02-LINEAR_INEQUALITY_WORD",
    "conceptClusterKey": "COST_BUDGET_INEQUALITY_INTEGER_MAX",
    "category": "일차부등식",
    "tags": [
      "M2-02",
      "M2-02-LINEAR_INEQUALITY_WORD",
      "COST_BUDGET_INEQUALITY_INTEGER_MAX"
    ],
    "content": "[서답형 4]\n\n\n선물용 과일 바구니를 만드는데 바구니 포장비 $5000$원을 제외하고 한 개에 $1800$원인 사과를 사려고 한다. 총금액 $45000$원 이하로 사과를 살 때, 사과를 최대 몇 개까지 살 수 있는지 풀이과정과 함께 구하시오. [5점]",
    "choices": [],
    "answer": "22개",
    "solution": "1단계: 미지수를 정하고 일차부등식을 세운다. 사는 사과의 개수를 $x$개 ($x$는 자연수)라 하자. 사과의 총가격은 $1800x$원이고, 바구니 포장비는 $5000$원이므로 총비용은 $(1800x + 5000)$원이다. 총금액 $45000$원 이하로 사야 하므로 $$ 1800x + 5000 \\le 45000 \\quad [2점] $$\n\n\n2단계: 일차부등식을 푼다. 상수항 $5000$을 이항하면 $$ 1800x \\le 45000 - 5000 $$ $$ 1800x \\le 40000 $$ 양변을 $1800$으로 나누면 $$ x \\le \\frac{40000}{1800} = \\frac{400}{18} = \\frac{200}{9} = 22.222\\cdots \\quad [2점] $$\n\n\n3단계: 사과의 최대 개수를 결정한다. 사과의 개수 $x$는 자연수이어야 하므로 $x \\le 22.222\\cdots$를 만족하는 가장 큰 자연수는 $22$이다. [1점] 따라서 사과는 최대 $22$개까지 살 수 있다.",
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
    "difficultyReason": "실생활 고정비와 변동비 예산 부등식을 세우고 정수해의 상한을 구하는 문항",
    "level": "중하",
    "primaryMethod": "1800x + 5000 <= 45000에서 x <= 200/9 = 22.2...를 풀어 최대 자연수 22를 구한다.",
    "decisiveStep": "x <= 200/9로부터 최대 자연수 22 산출",
    "rpm": {
      "majorUnit": "일차부등식",
      "midUnit": "일차부등식",
      "l3": "일차부등식의 활용",
      "l4": "유리한 방법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M2_BUDGET_INEQUALITY_WORD_PROBLEM",
      "templateKey": "TPL_COST_BUDGET_MAX_COUNT_SOLVE",
      "why": "예산 제약 일차부등식을 세워 최대 구매 개수를 구하는 서술형 템플릿"
    },
    "crossConceptKeys": [
      "CC_LINEAR_INEQUALITIES"
    ],
    "conditionKeys": [
      "COND_NATURAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "given": [
        "일차부등식",
        "자연수"
      ],
      "goal": [
        "개수"
      ],
      "method": [
        "이항",
        "부등식의성질"
      ],
      "condition": [
        "미지수"
      ]
    },
    "hold": ""
  }
];
