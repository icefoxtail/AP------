/* 2021학년도 풍덕중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "21_풍덕중_1학기_중간_중3_유사2";
window.examDisplayTitle = "21_풍덕중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "21_풍덕중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/21_풍덕중_1학기_중간_중3_기출.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 25,
  totalScore: 100,
  generatedAt: "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 2,
    "score": 2,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 뜻과 개수 옳지 않은 것 판별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "오류판별"
    ],
    "content": "다음 중 옳지 않은 것은? [2점]",
    "choices": [
      "$\\sqrt{100}$의 제곱근은 $\\pm 10$이다.",
      "$0$의 제곱근은 $0$ 하나뿐이다.",
      "$\\sqrt{(-7)^2}$은 $7$이다.",
      "제곱근 $11$은 $\\sqrt{11}$이다.",
      "모든 양수의 제곱근은 절댓값이 같고 부호가 다른 두 수이다."
    ],
    "answer": "①",
    "solution": "$0$의 제곱근은 $0$ 하나뿐이다. (옳음)\n$\\sqrt{(-7)^2} = |-7| = 7$이다. (옳음)\n제곱근 $11$은 $\\sqrt{11}$이다. (옳음)\n양수 $t$의 제곱근은 $\\pm\\sqrt{t}$이므로 절댓값이 같고 부호가 다른 두 수이다. (옳음)\n$\\sqrt{100} = 10$이므로 $\\sqrt{100}$의 제곱근은 $10$의 제곱근인 $\\pm\\sqrt{10}$이다. (옳지 않음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근의 기본 정의 5가지 중 $\\sqrt{100}$의 제곱근 오류를 가려내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 명제를 제곱근의 정의와 $\\sqrt{a^2}=|a|$ 성질로 검증한다.",
    "decisiveStep": "$\\sqrt{100}=10$이므로 그 제곱근은 $\\pm\\sqrt{10}$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DEF_FALSE",
      "templateKey": null,
      "why": "제곱근 정의 오류 판별"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "오류명제"
          }
        ],
        "method": [
          {
            "term": "제곱근의뜻"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_SQUARE_ROOT_PROPERTY_AUDIT"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "category": "제곱근과 실수",
    "tags": [
      "유리수",
      "무리수",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt; 중에서 유리수인 것의 개수는? [3점]<div class='box'>ㄱ. $2.236$<br>ㄴ. $\\frac{\\pi}{2}$<br>ㄷ. $5 - \\sqrt{18}$<br>ㄹ. $\\sqrt{54}$<br>ㅁ. $-\\sqrt{0.09}$<br>ㅂ. $0.1\\dot{3}$</div>",
    "choices": [
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개",
      "$6$개"
    ],
    "answer": "②",
    "solution": "ㄱ. $2.236$은 유한소수이므로 유리수이다.\nㄴ. $\\frac{\\pi}{2}$는 무리수이다.\nㄷ. $5 - \\sqrt{18} = 5 - 3\\sqrt{2}$는 무리수이다.\nㄹ. $\\sqrt{54} = 3\\sqrt{6}$은 무리수이다.\nㅁ. $-\\sqrt{0.09} = -0.3$은 유리수이다.\nㅂ. $0.1\\dot{3} = \\frac{12}{90} = \\frac{2}{15}$은 순환소수이므로 유리수이다.\n따라서 유리수는 ㄱ, ㅁ, ㅂ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유한소수 근삿값과 순환소수, 소수 제곱근 중에서 유리수 개수를 세는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "유한소수와 순환소수, 근호가 풀리는 수를 가려낸다.",
    "decisiveStep": "ㄱ($2.236$), ㅁ($-0.3$), ㅂ($\\frac{2}{15}$)의 $3$개가 유리수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COUNT",
      "templateKey": null,
      "why": "유리수 개수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "유리수개수"
          }
        ],
        "method": [
          {
            "term": "유리수판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "subUnit": "근호를 포함한 식의 계산",
    "problemTypeKey": "PT_M3_REAL_NUMBER_CLASSIFICATION",
    "templateKey": "TPL_M3_REAL_NUMBER_CLASSIFICATION_AUDIT"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "세수비교"
    ],
    "content": "다음 세 수 $a, b, c$의 대소 관계를 바르게 나타낸 것은? [3점]<div class='box'>$a = 2 + \\sqrt{7},\\qquad b = 4.6,\\qquad c = 7 - \\sqrt{5}$</div>",
    "choices": [
      "$c > b > a$",
      "$a > c > b$",
      "$b > a > c$",
      "$a > b > c$",
      "$c > a > b$"
    ],
    "answer": "⑤",
    "solution": "$2.6^2 = 6.76 < 7 < 7.29 = 2.7^2$이므로 $2.6 < \\sqrt{7} < 2.7$이고 $4.6 < 2 + \\sqrt{7} < 4.7$, 즉 $a > b$이다.\n또 $2.2^2 = 4.84 < 5 < 5.29 = 2.3^2$이므로 $2.2 < \\sqrt{5} < 2.3$이고 $4.7 < 7 - \\sqrt{5} < 4.8$, 즉 $c > a$이다.\n따라서 $c > a > b$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱값 비교로 $\\sqrt{7}$과 $\\sqrt{5}$의 소수 첫째 자리 범위를 구해 세 수의 순서를 가리는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2.6<\\sqrt{7}<2.7$과 $2.2<\\sqrt{5}<2.3$을 구해 $a, b, c$의 범위를 비교한다.",
    "decisiveStep": "$4.6 = b < a < 4.7 < c < 4.8$을 확정하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_REAL_ORDER",
      "templateKey": null,
      "why": "세 실수 대소 비교"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수"
          }
        ],
        "goal": [
          {
            "term": "대소비교"
          }
        ],
        "method": [
          {
            "term": "제곱값비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "subUnit": "근호를 포함한 식의 계산",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "templateKey": "TPL_M3_REAL_COMPARISON_ORDER"
  },
  {
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "거듭제곱 수의 양·음의 제곱근 차 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "양의제곱근",
      "음의제곱근"
    ],
    "content": "$(-11)^2$의 양의 제곱근을 $a$, $7^2$의 음의 제곱근을 $b$라 할 때, $a - b$의 값은? [3점]",
    "choices": [
      "$-18$",
      "$-4$",
      "$4$",
      "$14$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$(-11)^2 = 121$의 양의 제곱근은 $a = 11$이고,\n$7^2 = 49$의 음의 제곱근은 $b = -7$이다.\n따라서 $a - b = 11 - (-7) = 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱수의 양·음의 제곱근을 구한 뒤 뺄셈 부호를 처리하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$a=11, b=-7$을 구해 $a-b$를 계산한다.",
    "decisiveStep": "$11 - (-7) = 18$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_DIFF_PM",
      "templateKey": null,
      "why": "양·음의 제곱근 차"
    },
    "crossConceptKeys": [
      "CC_PRINCIPAL_SQUARE_ROOT",
      "CC_NEGATIVE_SQUARE_ROOT"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근"
          }
        ],
        "goal": [
          {
            "term": "차"
          }
        ],
        "method": [
          {
            "term": "제곱근의뜻"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_ROOT_PROPERTY_ROOT_VALUE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "일차식 곱셈 전개식 계수 비교",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "계수합"
    ],
    "content": "다항식 $(2x - 3)(x + 6)$을 전개한 식이 $ax^2 + bx + c$일 때, $a + b + c$의 값은? [3점]",
    "choices": [
      "$11$",
      "$-7$",
      "$-9$",
      "$-11$",
      "$-25$"
    ],
    "answer": "②",
    "solution": "$(2x - 3)(x + 6) = 2x^2 + 12x - 3x - 18 = 2x^2 + 9x - 18$이므로\n$a = 2$, $b = 9$, $c = -18$이다.\n따라서 $a + b + c = 2 + 9 + (-18) = -7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 일차식을 전개하여 이차항·일차항·상수항의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "분배법칙으로 전개해 $a, b, c$를 구한 뒤 더한다.",
    "decisiveStep": "$2 + 9 - 18 = -7$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_SUM_ABC",
      "templateKey": null,
      "why": "전개식 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "계수합"
          }
        ],
        "method": [
          {
            "term": "전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_POLY_EXPANSION_COEFFICIENT"
  },
  {
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 공식 정오 개수 판별",
    "category": "인수분해",
    "tags": [
      "인수분해공식",
      "개수판별"
    ],
    "content": "다음 &lt;보기&gt; 중 바르게 인수분해한 것은 모두 몇 개인가? [3점]<div class='box'>ㄱ. $x^2 + 8xy + 16y^2 = (x + 4y)^2$<br>ㄴ. $4x^2 - 12x + 9 = (2x - 3)^2$<br>ㄷ. $x^2 + 10xy + 9y^2 = (x + 3y)^2$<br>ㄹ. $16x^2 - 25y^2 = (4x + 5y)(4x - 5y)$<br>ㅁ. $4a^2 - 12ab + 9b^2 = (2a + 3b)^2$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "③",
    "solution": "ㄱ. $(x + 4y)^2 = x^2 + 8xy + 16y^2$ (옳음)\nㄴ. $(2x - 3)^2 = 4x^2 - 12x + 9$ (옳음)\nㄷ. $(x + 3y)^2 = x^2 + 6xy + 9y^2 \\neq x^2 + 10xy + 9y^2$ (거짓)\nㄹ. $(4x + 5y)(4x - 5y) = 16x^2 - 25y^2$ (옳음)\nㅁ. $(2a + 3b)^2 = 4a^2 + 12ab + 9b^2 \\neq 4a^2 - 12ab + 9b^2$ (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄹ의 $3$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식과 합차공식 5개의 부호·일차항 계수를 모두 검산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "우변을 전개해 좌변과 일치하는지 확인한다.",
    "decisiveStep": "ㄱ, ㄴ, ㄹ의 $3$개가 옳음을 가리는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_COUNT",
      "templateKey": null,
      "why": "인수분해 정오 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "개수"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_IDENTITY_CHECK"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "특정 수의 계산에 가장 편리한 곱셈 공식 매칭",
    "category": "다항식의 곱셈",
    "tags": [
      "곱셈공식",
      "수의계산"
    ],
    "content": "곱셈 공식을 이용하여 $997^2$을 계산할 때, 가장 편리한 곱셈 공식은? [3점]",
    "choices": [
      "$(a + b)^2 = a^2 + 2ab + b^2$",
      "$(a + b)(a - b) = a^2 - b^2$",
      "$(x + a)(x + b) = x^2 + (a + b)x + ab$",
      "$(a - b)^2 = a^2 - 2ab + b^2$",
      "$(ax + b)(cx + d) = acx^2 + (ad + bc)x + bd$"
    ],
    "answer": "④",
    "solution": "$997 = 1000 - 3$으로 나타내어 $997^2 = (1000 - 3)^2$으로 계산할 수 있으므로\n가장 편리한 곱셈 공식은 $(a - b)^2 = a^2 - 2ab + b^2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$997 = 1000 - 3$의 제곱 계산에 적합한 공식을 고르는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$1000$과의 차 $1000 - 3$의 제곱 형태를 파악한다.",
    "decisiveStep": "$(a-b)^2 = a^2 - 2ab + b^2$가 가장 적합함을 선택하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SELECT_MUL_FORMULA",
      "templateKey": null,
      "why": "적합한 곱셈 공식 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수제곱"
          }
        ],
        "goal": [
          {
            "term": "곱셈공식"
          }
        ],
        "method": [
          {
            "term": "수변형"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_NUMERIC"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "부호 조건에서 제곱근과 절댓값 복합식 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "부호판별"
    ],
    "content": "두 실수 $a, b$에 대하여 $a - b < 0$이고 $ab < 0$일 때, 다음 식을 간단히 한 것은? [4점]<div class='box'>$\\sqrt{(-a)^2} - (\\sqrt{b})^2 - \\sqrt{(3a)^2} + \\sqrt{(b - a)^2}$</div>",
    "choices": [
      "$-a$",
      "$a - 2b$",
      "$-3a$",
      "$a$",
      "$5a - 2b$"
    ],
    "answer": "④",
    "solution": "$ab < 0$이고 $a - b < 0$($a < b$)이므로 $a < 0 < b$이다.\n따라서 $-a > 0$, $b > 0$, $3a < 0$, $b - a > 0$이므로\n$\\sqrt{(-a)^2} = |-a| = -a$,\n$(\\sqrt{b})^2 = b$,\n$\\sqrt{(3a)^2} = |3a| = -3a$,\n$\\sqrt{(b - a)^2} = |b - a| = b - a$이다.\n그러므로 주어진 식은 $(-a) - b - (-3a) + (b - a) = -a - b + 3a + b - a = a$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a<0<b$ 조건에서 $(\\sqrt{b})^2$과 $\\sqrt{A^2}=|A|$를 함께 처리해 동류항을 정리하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a<0<b$를 결정한 뒤 각 항의 부호를 판별해 절댓값을 푼다.",
    "decisiveStep": "$-a - b + 3a + b - a = a$로 $b$가 소거됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMPLEX_RADICAL_ABS",
      "templateKey": null,
      "why": "부호 조건 복합 절댓값"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE",
      "CC_SIGN_DETERMINATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "부호조건"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
          }
        ],
        "method": [
          {
            "term": "절댓값"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_RADICAL_VARIABLE_SIMPLIFY"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 직각삼각형 작도로 대응하는 수 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "피타고라스"
    ],
    "content": "수직선 위의 두 점 $B, C$가 나타내는 수는 각각 $-1, 2$이다. 선분 $BC$에 수직이고 수직선 위쪽에 있는 선분 $CA$의 길이는 $2$이다. 점 $B$를 중심으로 하고 $\\overline{BA}$를 반지름으로 하는 원이 수직선과 만나는 두 점 중 $B$의 오른쪽에 있는 점을 $P$라 할 때, 점 $P$가 나타내는 수는? [4점]",
    "choices": [
      "$-1 - \\sqrt{13}$",
      "$-1 + \\sqrt{5}$",
      "$-1 + \\sqrt{13}$",
      "$\\sqrt{13}$",
      "$2 + \\sqrt{13}$"
    ],
    "answer": "③",
    "solution": "수직선 위에서 $\\overline{BC} = 2 - (-1) = 3$이고 $\\overline{CA} = 2$이므로\n직각삼각형 $BCA$에서 $\\overline{BA} = \\sqrt{3^2 + 2^2} = \\sqrt{13}$이다.\n점 $P$는 중심 $B(-1)$에서 오른쪽으로 $\\sqrt{13}$만큼 떨어진 점이므로 점 $P$가 나타내는 수는 $-1 + \\sqrt{13}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "수직선 위 B(-1), C(2)와 수직선분 CA=2로 만든 직각삼각형 BCA의 빗변 BA를 반지름으로 오른쪽 점 P 작도",
      "spec": "수직선 위 B(-1), C(2), P(-1+√13)과 점 A(2, 2), 직각 표시, 점선 원호 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "BC=3, CA=2, BA=√13 피타고라스 길이 표시 도식",
      "spec": "점 P 좌표 -1+√13 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 기준점 $B(-1)$에서 오른쪽으로 빗변 길이 $\\sqrt{13}$만큼 이동한 좌표를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "피타고라스 정리로 $\\overline{BA}=\\sqrt{13}$을 구한 뒤 중심 좌표 $-1$에 더한다.",
    "decisiveStep": "점 $P$가 $B(-1)$의 오른쪽에 있으므로 $-1 + \\sqrt{13}$임을 확정하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RIGHT_TRI_NUM_LINE",
      "templateKey": null,
      "why": "직각삼각형 수직선 작도"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형"
          },
          {
            "term": "수직선"
          }
        ],
        "goal": [
          {
            "term": "좌표"
          }
        ],
        "method": [
          {
            "term": "피타고라스"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_REAL_NUMBER_LINE",
    "templateKey": "TPL_M3_NUMBER_LINE_IRRATIONAL_MAPPING",
    "image": "assets/images/21_풍덕중_1학기_중간_중3_유사2/q9-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_중간_중3_유사2/q9-problem.plan.json"
  },
  {
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근표 읽기 및 역추적 식 계산",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근표",
      "표해석"
    ],
    "content": "다음 제곱근표에서 $5.32$에 대응하는 제곱근의 근삿값을 $a$, 제곱근의 근삿값 $2.332$에 대응하는 수를 $10b$라 할 때, $a + b$의 값은? [4점]<div class='question-table-wrap'><table class='question-table'><tr><th>수</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>5.2</td><td>2.280</td><td>2.283</td><td>2.285</td><td>2.287</td><td>2.289</td></tr><tr><td>5.3</td><td>2.302</td><td>2.304</td><td>2.307</td><td>2.309</td><td>2.311</td></tr><tr><td>5.4</td><td>2.324</td><td>2.326</td><td>2.328</td><td>2.330</td><td>2.332</td></tr><tr><td>5.5</td><td>2.345</td><td>2.347</td><td>2.349</td><td>2.352</td><td>2.354</td></tr></table></div>",
    "choices": [
      "$2.3614$",
      "$2.847$",
      "$2.851$",
      "$2.853$",
      "$7.747$"
    ],
    "answer": "③",
    "solution": "제곱근표에서 $5.3$의 행과 $2$의 열이 만나는 곳의 값은 $2.307$이므로 $a = 2.307$이다.\n또 근삿값 $2.332$은 $5.4$의 행과 $4$의 열이 만나는 곳의 값이므로 $10b = 5.44 \\implies b = 0.544$이다.\n따라서 $a + b = 2.307 + 0.544 = 2.851$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근표에서 정방향 값과 역방향 수($10b$)를 읽어 소수를 합산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "행·열 교차로 $a$와 $10b$를 찾은 뒤 $b$를 $10$으로 나누어 더한다.",
    "decisiveStep": "$2.307 + 0.544 = 2.851$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_TABLE_INV",
      "templateKey": null,
      "why": "제곱근표 정역방향"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제곱근표"
          }
        ],
        "goal": [
          {
            "term": "합"
          }
        ],
        "method": [
          {
            "term": "표해석"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_APPROXIMATION"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근 혼합 계산 옳지 않은 것 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근사칙연산",
      "오류판별"
    ],
    "content": "다음 중에서 계산이 옳지 않은 것은? [4점]",
    "choices": [
      "$3\\sqrt{6} \\times 2\\sqrt{3} \\div \\sqrt{2} = 18$",
      "$\\sqrt{45} \\div \\frac{\\sqrt{5}}{\\sqrt{2}} \\times \\frac{\\sqrt{2}}{3} = 3$",
      "$6\\sqrt{3} \\div \\frac{1}{\\sqrt{12}} = 36$",
      "$2\\sqrt{2} \\times \\sqrt{15} \\div \\sqrt{3} = 2\\sqrt{10}$",
      "$\\sqrt{50} \\div \\sqrt{2} \\times \\sqrt{3} = 5\\sqrt{3}$"
    ],
    "answer": "②",
    "solution": "$3\\sqrt{6} \\times 2\\sqrt{3} \\div \\sqrt{2} = 6\\sqrt{18} \\div \\sqrt{2} = 6 \\times 3 = 18$ (옳음)\n$\\sqrt{45} \\div \\frac{\\sqrt{5}}{\\sqrt{2}} \\times \\frac{\\sqrt{2}}{3} = 3\\sqrt{5} \\times \\frac{\\sqrt{2}}{\\sqrt{5}} \\times \\frac{\\sqrt{2}}{3} = 2 \\neq 3$ (옳지 않음)\n$6\\sqrt{3} \\div \\frac{1}{\\sqrt{12}} = 6\\sqrt{3} \\times 2\\sqrt{3} = 36$ (옳음)\n$2\\sqrt{2} \\times \\sqrt{15} \\div \\sqrt{3} = 2\\sqrt{10}$ (옳음)\n$\\sqrt{50} \\div \\sqrt{2} \\times \\sqrt{3} = 5\\sqrt{3}$ (옳음)",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 제곱근의 나눗셈을 역수 곱셈으로 고쳐 약분하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "나눗셈을 역수 곱셈으로 바꾼 뒤 앞에서부터 차례로 계산한다.",
    "decisiveStep": "$3\\sqrt{5} \\times \\frac{\\sqrt{2}}{\\sqrt{5}} \\times \\frac{\\sqrt{2}}{3} = 2$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_OP_FALSE",
      "templateKey": null,
      "why": "제곱근 혼합연산 오류"
    },
    "crossConceptKeys": [
      "CC_RADICAL_MULTIPLICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "오류식"
          }
        ],
        "method": [
          {
            "term": "사칙연산"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_MIXED_OPERATION"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "차 꼴 제곱근이 정수가 될 모든 자연수의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "자연수합"
    ],
    "content": "$\\sqrt{28 - a}$가 정수가 되도록 하는 모든 자연수 $a$의 값의 합을 구하면? [4점]",
    "choices": [
      "$84$",
      "$85$",
      "$109$",
      "$112$",
      "$113$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{28 - a} = k$ ($k$는 $0$ 이상의 정수)라 하면 $28 - a = k^2$이다.\n$a$가 자연수이므로 $0 \\le k^2 < 28$이고, 가능한 $k$는 $0, 1, 2, 3, 4, 5$이다.\n각 경우의 $a = 28 - k^2$는 $28, 27, 24, 19, 12, 3$이므로\n모든 자연수 $a$의 값의 합은 $28 + 27 + 24 + 19 + 12 + 3 = 113$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$\\sqrt{28-a}=0$이 되는 $a=28$까지 포함해 모든 자연수 $a$의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$0$ 이상의 정수 조건에서 $k=0$부터 $5$까지 빠짐없이 대입해 합산한다.",
    "decisiveStep": "$a=28$을 포함하여 $28+27+24+19+12+3=113$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIFF_SQRT_INT_SUM",
      "templateKey": null,
      "why": "정수 조건 자연수 합"
    },
    "crossConceptKeys": [
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "자연수합"
          }
        ],
        "method": [
          {
            "term": "제곱수"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_ROOT_PROPERTY_SQUARE_CONDITION"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "역수 차 표현이 원래 무리수의 몇 배인지 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "비율"
    ],
    "content": "$a = \\sqrt{11}$일 때, $a - \\frac{1}{a}$은 $a$의 몇 배인가? [4점]",
    "choices": [
      "$\\frac{10}{121}$",
      "$\\frac{9}{11}$",
      "$\\frac{10}{11}$",
      "$\\frac{12}{11}$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$a = \\sqrt{11}$이므로 $\\frac{1}{a} = \\frac{1}{\\sqrt{11}} = \\frac{\\sqrt{11}}{11} = \\frac{1}{11}a$이다.\n따라서 $a - \\frac{1}{a} = a - \\frac{1}{11}a = \\frac{10}{11}a$이므로 $a$의 $\\frac{10}{11}$배이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화해 $\\frac{1}{a} = \\frac{a}{11}$로 표현함으로써 비율을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\frac{1}{\\sqrt{11}} = \\frac{\\sqrt{11}}{11}$로 유리화한 뒤 $a$로 묶는다.",
    "decisiveStep": "$\\left(1 - \\frac{1}{11}\\right)a = \\frac{10}{11}a$를 얻는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SURD_RATIO_MULT",
      "templateKey": null,
      "why": "무리수 역수 배수"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "비율"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "정사각형과 넓이가 같은 사다리꼴의 아랫변 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "사다리꼴",
      "정사각형넓이"
    ],
    "content": "윗변의 길이와 아랫변의 길이의 비가 $1 : 3$인 사다리꼴이 있다. 이 사다리꼴의 높이를 한 변의 길이로 하는 정사각형의 넓이가 $147\\,\\mathrm{cm}^2$이고 사다리꼴의 넓이도 이와 같을 때, 사다리꼴의 아랫변의 길이는? [5점]",
    "choices": [
      "$\\frac{7\\sqrt{3}}{2}\\,\\mathrm{cm}$",
      "$7\\sqrt{3}\\,\\mathrm{cm}$",
      "$\\frac{21\\sqrt{3}}{2}\\,\\mathrm{cm}$",
      "$14\\sqrt{3}\\,\\mathrm{cm}$",
      "$21\\sqrt{3}\\,\\mathrm{cm}$"
    ],
    "answer": "③",
    "solution": "사다리꼴의 높이는 정사각형의 한 변의 길이와 같으므로 $h = \\sqrt{147} = 7\\sqrt{3}\\,\\mathrm{cm}$이다.\n윗변과 아랫변의 길이를 각각 $k, 3k$ ($k > 0$)라 하면 사다리꼴의 넓이는\n$\\frac{1}{2}(k + 3k) \\times 7\\sqrt{3} = 14\\sqrt{3}k$이다.\n이 넓이가 $147$이므로 $14\\sqrt{3}k = 147 \\implies k = \\frac{147}{14\\sqrt{3}} = \\frac{21}{2\\sqrt{3}} = \\frac{7\\sqrt{3}}{2}\\,\\mathrm{cm}$이다.\n따라서 아랫변의 길이는 $3k = \\frac{21\\sqrt{3}}{2}\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이가 $147$인 정사각형에서 높이를 구해 사다리꼴 넓이 방정식으로 아랫변을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "높이 $7\\sqrt{3}$과 윗변·아랫변 비 $k : 3k$를 넓이 공식에 대입해 $k$를 구한다.",
    "decisiveStep": "$k = \\frac{7\\sqrt{3}}{2}$에서 아랫변 $3k = \\frac{21\\sqrt{3}}{2}\\,\\mathrm{cm}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_TRAP_AREA_SIDE",
      "templateKey": null,
      "why": "사다리꼴 넓이 변 구하기"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사다리꼴"
          },
          {
            "term": "정사각형"
          }
        ],
        "goal": [
          {
            "term": "아랫변"
          }
        ],
        "method": [
          {
            "term": "넓이방정식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_APPLICATION",
    "templateKey": "TPL_M3_SQUARE_ROOT_APPLICATION_LENGTH"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "분수 제곱근이 자연수가 되는 모든 자연수의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "소인수분해",
      "자연수합"
    ],
    "content": "$\\sqrt{\\frac{252}{a}}$이 자연수가 되도록 하는 모든 자연수 $a$의 값의 합을 구하면? [4점]",
    "choices": [
      "$126$",
      "$252$",
      "$343$",
      "$350$",
      "$378$"
    ],
    "answer": "④",
    "solution": "$252 = 2^2 \\times 3^2 \\times 7 = 6^2 \\times 7$이다.\n$\\sqrt{\\frac{252}{a}}$이 자연수가 되려면 $a = 7 \\times d^2$ ($d^2$은 $6^2$의 약수) 꼴이어야 한다.\n$d$는 $6$의 약수 $1, 2, 3, 6$이므로 가능한 $a$는 $7, 28, 63, 252$이다.\n따라서 모든 자연수 $a$의 값의 합은 $7 + 28 + 63 + 252 = 350$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$252=6^2 \\times 7$을 소인수분해하여 분수 제곱근을 자연수로 만드는 모든 $a$의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a = 7d^2$ ($d$는 $6$의 약수) 꼴에서 가능한 모든 $a$를 나열해 더한다.",
    "decisiveStep": "$7 + 28 + 63 + 252 = 350$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIV_SQRT_NAT_SUM",
      "templateKey": null,
      "why": "분수 제곱근 자연수 합"
    },
    "crossConceptKeys": [
      "CC_PRIME_FACTORIZATION_SQUARE",
      "CC_RADICAL_NATURAL_CONDITION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "자연수합"
          }
        ],
        "method": [
          {
            "term": "소인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_RADICAL_NATURAL_NUMBER_CONDITION"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "구간 조건에서 완전제곱식 제곱근 간단히 하기",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "절댓값"
    ],
    "content": "$-3 < a < 5$일 때, $\\sqrt{a^2 + 6a + 9} - \\sqrt{a^2 - 10a + 25}$를 간단히 하면? [4점]",
    "choices": [
      "$2a - 2$",
      "$2 - 2a$",
      "$8$",
      "$-8$",
      "$2a + 8$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{a^2 + 6a + 9} - \\sqrt{a^2 - 10a + 25} = \\sqrt{(a + 3)^2} - \\sqrt{(a - 5)^2} = |a + 3| - |a - 5|$이다.\n$-3 < a < 5$이므로 $a + 3 > 0$, $a - 5 < 0$이다.\n따라서 $(a + 3) - (5 - a) = 2a - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안 두 이차식을 완전제곱식으로 고친 뒤 구간 조건으로 절댓값을 푸는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(a+3)^2, (a-5)^2$으로 인수분해하고 부호를 판별한다.",
    "decisiveStep": "$(a+3) - (5-a) = 2a - 2$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_RADICAL_ABS",
      "templateKey": null,
      "why": "완전제곱식 절댓값"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SQUARE_ABSOLUTE_VALUE"
    ],
    "conditionKeys": [
      "COND_INTERVAL"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "범위"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          },
          {
            "term": "절댓값"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_SQUARE_ROOT_PROPERTY",
    "templateKey": "TPL_M3_RADICAL_VARIABLE_SIMPLIFY"
  },
  {
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "전개식에서 세 미정계수 합 구하기",
    "category": "다항식의 곱셈",
    "tags": [
      "다항식의전개",
      "미정계수"
    ],
    "content": "$(3x - a)(bx + 5)$를 전개한 식이 $9x^2 + 9x + c$일 때, 세 상수 $a, b, c$의 합 $a + b + c$의 값은? [4점]",
    "choices": [
      "$-15$",
      "$-5$",
      "$2$",
      "$5$",
      "$15$"
    ],
    "answer": "②",
    "solution": "$(3x - a)(bx + 5) = 3bx^2 + (15 - ab)x - 5a = 9x^2 + 9x + c$이다.\n$3b = 9$에서 $b = 3$, $15 - 3a = 9$에서 $a = 2$, $c = -5a = -10$이다.\n따라서 $a + b + c = 2 + 3 + (-10) = -5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식의 이차항, 일차항, 상수항 계수를 차례로 비교하여 $a+b+c$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "좌변을 전개해 계수를 비교한다.",
    "decisiveStep": "$a=2, b=3, c=-10$을 합산해 $-5$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_EXPAND_THREE_COEFF",
      "templateKey": null,
      "why": "전개식 세 계수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식"
          }
        ],
        "goal": [
          {
            "term": "계수합"
          }
        ],
        "method": [
          {
            "term": "전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_POLY_EXPANSION_COEFFICIENT_DETERMINATION"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "완전제곱식 공식을 이용한 소수의 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "완전제곱식",
      "수의계산"
    ],
    "content": "곱셈 공식을 이용하여 $2.37^2 + 5.26 \\times 2.37 + 2.63^2$을 계산하면? [4점]",
    "choices": [
      "$20.25$",
      "$25$",
      "$36$",
      "$37.4662$",
      "$49$"
    ],
    "answer": "②",
    "solution": "$5.26 = 2 \\times 2.63$이므로 주어진 식은 $2.37^2 + 2 \\times 2.37 \\times 2.63 + 2.63^2 = (2.37 + 2.63)^2$이다.\n따라서 $5^2 = 25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$5.26 = 2 \\times 2.63$을 파악해 완전제곱식으로 묶어 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a^2 + 2ab + b^2 = (a+b)^2$ 꼴임을 확인한다.",
    "decisiveStep": "$(2.37 + 2.63)^2 = 5^2 = 25$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DEC_PERFECT_SQ",
      "templateKey": null,
      "why": "완전제곱식 소수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "소수식"
          }
        ],
        "goal": [
          {
            "term": "계산"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_NUMERIC"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "켤레 무리수의 합·차 역수 계산 및 유리화",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "무리수계산"
    ],
    "content": "$a = 4 - 2\\sqrt{5}$, $b = 4 + 2\\sqrt{5}$일 때, $\\frac{1}{a + b} - \\frac{1}{a - b} = \\frac{m + \\sqrt{n}}{40}$이다. 이때 두 자연수 $m, n$에 대하여 $m + n$의 값은? [5점]",
    "choices": [
      "$7$",
      "$10$",
      "$15$",
      "$25$",
      "$45$"
    ],
    "answer": "④",
    "solution": "$a + b = 8$, $a - b = -4\\sqrt{5}$이므로\n$\\frac{1}{a + b} - \\frac{1}{a - b} = \\frac{1}{8} - \\frac{1}{-4\\sqrt{5}} = \\frac{1}{8} + \\frac{\\sqrt{5}}{20} = \\frac{5 + 2\\sqrt{5}}{40} = \\frac{5 + \\sqrt{20}}{40}$이다.\n따라서 $m = 5$, $n = 20$이므로 $m + n = 5 + 20 = 25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a+b, a-b$를 대입해 유리화·통분하고 $2\\sqrt{5}=\\sqrt{20}$으로 고쳐 $m, n$을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a+b$와 $a-b$를 각각 계산한 뒤 분모를 유리화하고 통분한다.",
    "decisiveStep": "$\\frac{5 + 2\\sqrt{5}}{40} = \\frac{5 + \\sqrt{20}}{40}$에서 $m=5, n=20$을 읽는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONJ_INV_SUM_DIFF",
      "templateKey": null,
      "why": "합·차 역수 유리화"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "자연수합"
          }
        ],
        "method": [
          {
            "term": "분모의유리화"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_RATIONALIZATION"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "연속 합차공식을 이용한 거듭제곱 식 변형",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "거듭제곱"
    ],
    "content": "$(7 + 1)(7^2 + 1)(7^4 + 1) = \\frac{1}{a}(7^b - 1)$이 성립할 때, 두 자연수 $a, b$에 대하여 $ab$의 값은? (단, $b \\le 8$이다.) [5점]",
    "choices": [
      "$24$",
      "$36$",
      "$48$",
      "$56$",
      "$64$"
    ],
    "answer": "③",
    "solution": "주어진 식의 앞에 $(7 - 1)$을 곱하고 나누면\n$(7 + 1)(7^2 + 1)(7^4 + 1) = \\frac{1}{7 - 1}(7 - 1)(7 + 1)(7^2 + 1)(7^4 + 1)$\n$= \\frac{1}{6}(7^2 - 1)(7^2 + 1)(7^4 + 1) = \\frac{1}{6}(7^4 - 1)(7^4 + 1) = \\frac{1}{6}(7^8 - 1)$이다.\n만약 $b\\le7$이면 $\\frac{7^b-1}{a}\\le7^7-1<\\frac{7^8-1}{6}$이므로 성립하지 않는다. 따라서 $a = 6$, $b = 8$이므로 $ab = 6 \\times 8 = 48$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(7-1)$을 보정해 연속 합차공식을 적용하고 계수 $a, b$를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$\\frac{1}{7-1}(7-1)$을 곱해 연쇄적으로 합차공식을 적용한다.",
    "decisiveStep": "$\\frac{1}{6}(7^8 - 1)$에서 $a=6, b=8$을 구해 $ab=48$을 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CHAIN_POW_DIFF_SQ",
      "templateKey": null,
      "why": "연속 합차공식 보정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "거듭제곱식"
          }
        ],
        "goal": [
          {
            "term": "곱"
          }
        ],
        "method": [
          {
            "term": "합차공식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
    "templateKey": "TPL_M3_MULTIPLICATION_CHAIN"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근개수함수",
      "규칙찾기"
    ],
    "content": "자연수 $x$에 대하여 $\\sqrt{x}$ 이하의 자연수의 개수를 $N(x)$라 할 때, $N(1) + N(2) + N(3) + \\cdots + N(40)$의 값은? [5점]",
    "choices": [
      "$125$",
      "$149$",
      "$151$",
      "$155$",
      "$161$"
    ],
    "answer": "④",
    "solution": "$N(x)$의 값은 제곱수를 경계로 일정하다.\n$1 \\le x \\le 3$: $N(x) = 1$ ($3$개) $\\to 1 \\times 3 = 3$\n$4 \\le x \\le 8$: $N(x) = 2$ ($5$개) $\\to 2 \\times 5 = 10$\n$9 \\le x \\le 15$: $N(x) = 3$ ($7$개) $\\to 3 \\times 7 = 21$\n$16 \\le x \\le 24$: $N(x) = 4$ ($9$개) $\\to 4 \\times 9 = 36$\n$25 \\le x \\le 35$: $N(x) = 5$ ($11$개) $\\to 5 \\times 11 = 55$\n$36 \\le x \\le 40$: $N(x) = 6$ ($5$개) $\\to 6 \\times 5 = 30$\n따라서 전체 합은 $3 + 10 + 21 + 36 + 55 + 30 = 155$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱수 경계 $1, 4, 9, 16, 25, 36$을 기준으로 구간별 개수를 묶어 합산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$k^2 \\le x < (k+1)^2$ 구간에서 $N(x)=k$임을 이용해 구간별로 개수를 곱해 더한다.",
    "decisiveStep": "$3 + 10 + 21 + 36 + 55 + 30 = 155$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_COUNT_FUNC_SUM",
      "templateKey": null,
      "why": "제곱근 개수 함수 합"
    },
    "crossConceptKeys": [
      "CC_REAL_NUMBER_INEQUALITY"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수"
          }
        ],
        "goal": [
          {
            "term": "함숫값합"
          }
        ],
        "method": [
          {
            "term": "구간분류"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "subUnit": "근호를 포함한 식의 계산",
    "problemTypeKey": "PT_M3_REAL_NUMBER_COMPARISON",
    "templateKey": "TPL_M3_REAL_COMPARISON_STEP_FUNCTION"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "켤레 무리수 분수식의 통분과 유리화 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "통분"
    ],
    "content": "[서술형 1] $\\frac{\\sqrt{11} - \\sqrt{7}}{\\sqrt{11} + \\sqrt{7}} + \\frac{\\sqrt{11} + \\sqrt{7}}{\\sqrt{11} - \\sqrt{7}}$을 간단히 하시오. [4점]",
    "choices": [],
    "answer": "$9$",
    "solution": "두 분수를 통분하면\n$\\frac{\\sqrt{11} - \\sqrt{7}}{\\sqrt{11} + \\sqrt{7}} + \\frac{\\sqrt{11} + \\sqrt{7}}{\\sqrt{11} - \\sqrt{7}} = \\frac{(\\sqrt{11} - \\sqrt{7})^2 + (\\sqrt{11} + \\sqrt{7})^2}{(\\sqrt{11} + \\sqrt{7})(\\sqrt{11} - \\sqrt{7})}$\n$= \\frac{(18 - 2\\sqrt{77}) + (18 + 2\\sqrt{77})}{11 - 7} = \\frac{36}{4} = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수 분모 두 항을 통분해 무리수 항이 소거되도록 정리하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "분모의 합차공식과 분자의 완전제곱식을 이용해 한 번에 통분한다.",
    "decisiveStep": "$\\frac{36}{4} = 9$로 약분하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONJ_FRAC_SUM",
      "templateKey": null,
      "why": "켤레 분수식 통분"
    },
    "crossConceptKeys": [
      "CC_DENOMINATOR_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수분수"
          }
        ],
        "goal": [
          {
            "term": "식간단히"
          }
        ],
        "method": [
          {
            "term": "통분"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_RADICAL_CALCULATION",
    "templateKey": "TPL_M3_RADICAL_RATIONALIZATION"
  },
  {
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 공식을 이용한 켤레 무리수 식의 값 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해활용",
      "식의값"
    ],
    "content": "[서술형 2] $x = 5 + \\sqrt{6}$, $y = 5 - \\sqrt{6}$일 때, 인수분해 공식을 이용하여 다음 값을 구하시오. (각 3점) [총 6점]<br>(1) $x^2 - 2xy + y^2$<br>(2) $x^2 - y^2$",
    "choices": [],
    "answer": "(1) $24$, (2) $20\\sqrt{6}$",
    "solution": "$x + y = (5 + \\sqrt{6}) + (5 - \\sqrt{6}) = 10$, $x - y = (5 + \\sqrt{6}) - (5 - \\sqrt{6}) = 2\\sqrt{6}$이다.\n(1) $x^2 - 2xy + y^2 = (x - y)^2 = (2\\sqrt{6})^2 = 24$이다.\n(2) $x^2 - y^2 = (x + y)(x - y) = 10 \\times 2\\sqrt{6} = 20\\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합과 차를 먼저 구한 뒤 완전제곱식과 합차공식으로 식의 값을 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$x+y=10, x-y=2\\sqrt{6}$을 구해 인수분해된 식에 대입한다.",
    "decisiveStep": "$(2\\sqrt{6})^2 = 24$와 $10 \\times 2\\sqrt{6} = 20\\sqrt{6}$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTOR_EVAL_CONJ",
      "templateKey": null,
      "why": "인수분해 식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "무리수"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_VALUE"
  },
  {
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차항 계수가 제곱수인 완전제곱식의 상수 합 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "[서술형 3] $49x^2 + (3k - 4)x + 4$가 완전제곱식이 되기 위한 모든 상수 $k$의 값의 합을 구하시오. [5점]",
    "choices": [],
    "answer": "$\\frac{8}{3}$",
    "solution": "$49x^2 = (7x)^2$, $4 = 2^2$이므로 완전제곱식은 $(7x + 2)^2$ 또는 $(7x - 2)^2$이다.\n$(7x \\pm 2)^2 = 49x^2 \\pm 28x + 4$이므로 $3k - 4 = 28$ 또는 $3k - 4 = -28$이다.\n따라서 $k = \\frac{32}{3}$ 또는 $k = -8$이므로\n모든 상수 $k$의 값의 합은 $\\frac{32}{3} + (-8) = \\frac{8}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 부호 $\\pm 28$ 두 경우를 모두 구해 합산하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "$(7x \\pm 2)^2$의 일차항 계수 $\\pm 28$과 $3k-4$를 같다고 놓는다.",
    "decisiveStep": "$k = \\frac{32}{3}, -8$의 합 $\\frac{8}{3}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_K_SUM",
      "templateKey": null,
      "why": "완전제곱식 상수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "상수합"
          }
        ],
        "method": [
          {
            "term": "완전제곱식"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_SQUARE_CONDITION"
  },
  {
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "직사각형 넓이 이차식 인수분해와 둘레 구하기",
    "category": "인수분해",
    "tags": [
      "인수분해활용",
      "도형둘레"
    ],
    "content": "[서술형 4] 넓이가 $(6x^2 + xy - 12y^2)\\,\\mathrm{cm}^2$이고 가로의 길이가 $(3x - 4y)\\,\\mathrm{cm}$인 직사각형이 있다. 이 직사각형의 둘레의 길이를 구하시오. (단, $3x > 4y > 0$이다.) [5점]",
    "choices": [],
    "answer": "$(10x - 2y)\\,\\mathrm{cm}$",
    "solution": "넓이를 나타내는 이차식을 인수분해하면\n$6x^2 + xy - 12y^2 = (3x - 4y)(2x + 3y)$이다.\n직사각형의 가로의 길이가 $(3x - 4y)\\,\\mathrm{cm}$이므로 세로의 길이는 $(2x + 3y)\\,\\mathrm{cm}$이다.\n따라서 이 직사각형의 둘레의 길이는\n$2\\{(3x - 4y) + (2x + 3y)\\} = 2(5x - y) = (10x - 2y)\\,\\mathrm{cm}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 (3x-4y)cm, 넓이 (6x^2+xy-12y^2)cm^2 직사각형 도형 작도",
      "spec": "직사각형 내부에 넓이 (6x²+xy-12y²) cm², 아래쪽에 가로 (3x-4y) cm 치수 표기. 면 채움 없음."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "가로 3x-4y, 세로 2x+3y 표시 및 둘레 10x-2y 도식",
      "spec": "세로 길이 (2x+3y) cm 추가 표기."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식의 대각선 인수분해로 세로 길이를 찾고 둘레를 정리하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$(3x-4y)$를 한 인수로 삼아 $6x^2+xy-12y^2$을 인수분해한 뒤 둘레 공식에 대입한다.",
    "decisiveStep": "$2(5x - y) = (10x - 2y)\\,\\mathrm{cm}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RECT_AREA_PERIM",
      "templateKey": null,
      "why": "직사각형 넓이 둘레"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_GEOMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직사각형"
          }
        ],
        "goal": [
          {
            "term": "둘레"
          }
        ],
        "method": [
          {
            "term": "인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY"
  }
];
