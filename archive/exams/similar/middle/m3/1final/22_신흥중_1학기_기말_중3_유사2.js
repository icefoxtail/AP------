/* 2022학년도 신흥중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "22_신흥중_1학기_기말_중3_유사2";
window.examDisplayTitle = "22_신흥중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "22_신흥중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/22_신흥중_1학기_기말_중3_기출c.js",
  examFolder: "1final",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 23,
  totalScore: 100,
  generatedAt: "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "다항식 곱셈과 계수 비교",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "다항식의 곱셈",
      "계수 비교"
    ],
    "content": "$(4x + ay)(2x - 3y) = 8x^2 + bxy - 15y^2$일 때, 상수 $a, b$에 대하여 $a - b$의 값은? [4점]",
    "choices": [
      "$-7$",
      "$-3$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$(4x + ay)(2x - 3y) = 8x^2 + (2a - 12)xy - 3ay^2$이므로\n$-3a = -15 \\implies a = 5$\n$b = 2a - 12 = 10 - 12 = -2$\n따라서 $a - b = 5 - (-2) = 7$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미지수가 포함된 두 일차식의 곱을 전개하여 $y^2$항과 $xy$항의 계수를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "좌변을 전개해 $-3a=-15$로 $a$를 구하고 $b=2a-12$를 계산한다.",
    "decisiveStep": "$a=5, b=-2$를 구해 $a-b=7$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "곱셈 전개 계수 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(4x+ay)(2x-3y)=8x^2+bxy-15y^2"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "전개·계수비교"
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈 공식 전개 판별",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "곱셈공식",
      "전개"
    ],
    "content": "다음 중 곱셈 공식을 이용한 전개가 **옳지 않은** 것은? [4점]",
    "choices": [
      "$(-x + 3y)(x + 3y) = -x^2 + 6xy + 9y^2$",
      "$(x - 4)^2 = x^2 - 8x + 16$",
      "$(-3a + 2)^2 = 9a^2 - 12a + 4$",
      "$(-2x - 5y)^2 = 4x^2 + 20xy + 25y^2$",
      "$(4a - 3b)(4a + 3b) = 16a^2 - 9b^2$"
    ],
    "answer": "①",
    "solution": "$(-x + 3y)(x + 3y) = (3y - x)(3y + x) = 9y^2 - x^2$이므로 $xy$항이 남지 않는다.\n따라서 옳지 않은 것은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식과 완전제곱식 공식에서 부호가 바뀐 식의 전개를 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 선지를 곱셈 공식으로 전개해 우변과 대조한다.",
    "decisiveStep": "$(-x+3y)(x+3y)$가 합차 공식 $9y^2 - x^2$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "곱셈공식 옳지 않은 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개전개식"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "곱셈공식적용"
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
    "templateKey": "TPL_M3_MULTIPLICATION_EXPANSION"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "곱셈 공식 혼합 계산",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "곱셈공식",
      "다항식의 혼합 계산"
    ],
    "content": "다항식 $2(x - 3)^2 - (2x + 1)(x - 4)$를 전개하여 간단히 한 식에서 $x$의 계수와 상수항의 합은? [4점]",
    "choices": [
      "$27$",
      "$17$",
      "$7$",
      "$-7$",
      "$-17$"
    ],
    "answer": "②",
    "solution": "$2(x - 3)^2 - (2x + 1)(x - 4)$\n$= 2(x^2 - 6x + 9) - (2x^2 - 7x - 4)$\n$= 2x^2 - 12x + 18 - 2x^2 + 7x + 4$\n$= -5x + 22$\n따라서 $x$의 계수는 $-5$, 상수항은 $22$이므로 그 합은 $-5 + 22 = 17$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 식의 곱을 각각 전개해 뺄셈으로 정리한 뒤 계수와 상수항의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "괄호를 각각 전개하고 뺄셈 부호를 분배하여 동류항을 정리한다.",
    "decisiveStep": "$x^2$항이 소거되고 $-5x+22$가 남음을 확인하여 $-5+22=17$을 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "혼합 전개 계수합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2(x-3)^2-(2x+1)(x-4)"
          }
        ],
        "goal": [
          {
            "term": "x계수+상수항"
          }
        ],
        "method": [
          {
            "term": "전개·동류항정리"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분모의 유리화와 곱셈 공식 변형",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "분모의 유리화",
      "식의 값"
    ],
    "content": "$x = \\dfrac{1}{\\sqrt{5} - 2}$, $y = \\dfrac{1}{\\sqrt{5} + 2}$일 때, $x^2 + 2xy + y^2$의 값은? [4점]",
    "choices": [
      "$4\\sqrt{5}$",
      "$10$",
      "$16$",
      "$20$",
      "$24$"
    ],
    "answer": "④",
    "solution": "분모를 유리화하면\n$x = \\dfrac{\\sqrt{5} + 2}{(\\sqrt{5} - 2)(\\sqrt{5} + 2)} = \\sqrt{5} + 2$,\n$y = \\dfrac{\\sqrt{5} - 2}{(\\sqrt{5} + 2)(\\sqrt{5} - 2)} = \\sqrt{5} - 2$\n따라서 $x + y = (\\sqrt{5} + 2) + (\\sqrt{5} - 2) = 2\\sqrt{5}$이므로\n$x^2 + 2xy + y^2 = (x + y)^2 = (2\\sqrt{5})^2 = 20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화한 뒤 완전제곱식 $(x+y)^2$을 이용해 식의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x, y$의 분모를 유리화하고 $x^2+2xy+y^2 = (x+y)^2$으로 변형해 대입한다.",
    "decisiveStep": "$x+y = 2\\sqrt{5}$를 제곱해 $20$을 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_SUBSTITUTION",
      "templateKey": null,
      "why": "유리화와 완전제곱식 값"
    },
    "crossConceptKeys": [
      "CC_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x=1/(√5-2),y=1/(√5+2)"
          }
        ],
        "goal": [
          {
            "term": "x^2+2xy+y^2"
          }
        ],
        "method": [
          {
            "term": "유리화·인수분해"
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
    "templateKey": "TPL_M3_MULTIPLICATION_VALUE"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "연속 합차 공식의 적용",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "합차 공식",
      "지수 계산"
    ],
    "content": "$(3 - 1)(3 + 1)(3^2 + 1)(3^4 + 1)(3^8 + 1) = 3^a - b$일 때, 두 자연수 $a, b$에 대하여 $a + b$의 값은? (단, $b < 3$이다.) [4점]",
    "choices": [
      "$14$",
      "$15$",
      "$16$",
      "$17$",
      "$18$"
    ],
    "answer": "④",
    "solution": "합차 공식을 차례대로 적용하면\n$(3 - 1)(3 + 1)(3^2 + 1)(3^4 + 1)(3^8 + 1)$\n$= (3^2 - 1)(3^2 + 1)(3^4 + 1)(3^8 + 1)$\n$= (3^4 - 1)(3^4 + 1)(3^8 + 1)$\n$= (3^8 - 1)(3^8 + 1) = 3^{16} - 1$\n따라서 $a = 16$, $b = 1$이므로 $a + b = 16 + 1 = 17$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식을 연속으로 적용해 거듭제곱 꼴로 간단히 하는 문항이다.",
    "level": "중",
    "primaryMethod": "앞의 두 항부터 차례로 $(a-b)(a+b)=a^2-b^2$을 적용한다.",
    "decisiveStep": "마지막 단계 $(3^8-1)(3^8+1)=3^{16}-1$에서 지수 $16$을 정확히 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "연속 합차 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연속합차곱"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "연속합차공식"
          }
        ],
        "condition": [
          {
            "term": "b<3,자연수"
          }
        ]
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "공통인수 묶기",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "공통인수",
      "인수분해"
    ],
    "content": "다음 중 각 항의 최대공통인수를 한 번에 묶어 바르게 인수분해한 것은? [3점]",
    "choices": [
      "$4x^2y - 6xy^2 = 2xy(2x - 3y)$",
      "$a^2b + ab = ab(a)$",
      "$3x^2 - 9x + 6x^3 = 3(x^2 - 3x + 2x^3)$",
      "$-2x^2 + 4xy = -2x(x + 2y)$",
      "$5a^2b - 10ab^2 + 15ab = 5ab(a - 2b + 15)$"
    ],
    "answer": "①",
    "solution": "①에서는 최대공통인수 $2xy$를 묶었고 괄호 안에 더 묶을 공통인수가 남지 않는다. ③은 등식이 맞지만 $3$만 묶어 괄호 안에 공통인수 $x$가 남는다. ②, ④, ⑤는 우변을 전개하면 좌변과 같지 않다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수로 묶을 때 빠뜨리기 쉬운 상수항 $1$, 남은 문자 인수, 부호 오류를 가려내는 문항이다.",
    "level": "하",
    "primaryMethod": "각 식의 우변을 전개해 좌변과 같고 더 이상 공통인수가 남지 않는 것을 고른다.",
    "decisiveStep": "$4x^2y - 6xy^2 = 2xy(2x - 3y)$만 완전하고 정확함을 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "공통인수 묶기 바른 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개인수분해식"
          }
        ],
        "goal": [
          {
            "term": "바른인수분해"
          }
        ],
        "method": [
          {
            "term": "공통인수확인"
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
    "templateKey": "TPL_M3_COMMON_FACTOR_IDENTIFICATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "일차 인수가 주어진 이차식의 계수",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "계수 비교"
    ],
    "content": "다항식 $x^2 + ax - 18$을 인수분해하였더니 인수가 $x - 6$, $x + b$일 때, $a - b$의 값은? (단, $a, b$는 상수이다.) [4점]",
    "choices": [
      "$6$",
      "$3$",
      "$0$",
      "$-3$",
      "$-6$"
    ],
    "answer": "⑤",
    "solution": "$x^2 + ax - 18 = (x - 6)(x + b) = x^2 + (b - 6)x - 6b$이므로\n$-6b = -18 \\implies b = 3$\n$a = b - 6 = 3 - 6 = -3$\n따라서 $a - b = -3 - 3 = -6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해된 두 일차식을 전개해 상수항과 일차항 계수를 차례로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-6)(x+b)$를 전개해 $-6b=-18$에서 $b$를 구하고 $a$를 찾는다.",
    "decisiveStep": "$a=-3, b=3$을 구해 $a-b=-6$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "주어진 인수로 계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+ax-18=(x-6)(x+b)"
          }
        ],
        "goal": [
          {
            "term": "a-b"
          }
        ],
        "method": [
          {
            "term": "전개·계수비교"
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
    "templateKey": "TPL_M3_FACTORIZATION_COEFFICIENT"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해 판별",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "보기형"
    ],
    "content": "다음 〈보기〉 중 다항식을 바르게 인수분해한 것만을 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. $x^2 - 7x + 12 = (x - 3)(x - 4)$\nㄴ. $x^2 - 16 = (x - 4)^2$\nㄷ. $3x^2 + 5x - 2 = (3x - 1)(x + 2)$\nㄹ. $4x^2 + 12x + 9 = (2x + 9)^2$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄹ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "④",
    "solution": "- ㄱ. $(x - 3)(x - 4) = x^2 - 7x + 12$ (참)\n- ㄴ. $x^2 - 16 = (x + 4)(x - 4)$ (거짓)\n- ㄷ. $(3x - 1)(x + 2) = 3x^2 + 5x - 2$ (참)\n- ㄹ. $4x^2 + 12x + 9 = (2x + 3)^2$ (거짓)\n따라서 바르게 인수분해한 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식, 완전제곱식, 대각선 인수분해의 옳고 그름을 판별하는 보기형 문항이다.",
    "level": "중",
    "primaryMethod": "각 보기의 우변을 전개해 좌변과 일치하는지 확인한다.",
    "decisiveStep": "ㄴ의 합차 공식 오류와 ㄹ의 상수항 오류를 가려내는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "바른 인수분해 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네개인수분해식"
          }
        ],
        "goal": [
          {
            "term": "바른것"
          }
        ],
        "method": [
          {
            "term": "전개검산"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근이 주어진 이차방정식 세우기",
    "category": "이차방정식",
    "tags": [
      "이차방정식 작성",
      "이차방정식의 해"
    ],
    "content": "두 수 $-\\dfrac{2}{3}$와 $4$를 해로 갖고 $x^2$의 계수가 $3$인 이차방정식은? [3점]",
    "choices": [
      "$3x^2 - 10x - 8 = 0$",
      "$3x^2 + 10x - 8 = 0$",
      "$3x^2 - 14x + 8 = 0$",
      "$3x^2 + 14x - 8 = 0$",
      "$x^2 - 10x - 8 = 0$"
    ],
    "answer": "①",
    "solution": "두 근이 $-\\dfrac{2}{3}$과 $4$이고 $x^2$의 계수가 $3$인 이차방정식은\n$3\\left(x + \\dfrac{2}{3}\\right)(x - 4) = 0$\n$(3x + 2)(x - 4) = 0$\n$3x^2 - 10x - 8 = 0$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 근과 이차항 계수가 주어졌을 때 이차방정식을 전개해 세우는 문항이다.",
    "level": "하",
    "primaryMethod": "$3(x + \\frac{2}{3})(x - 4) = 0$을 전개한다.",
    "decisiveStep": "$(3x + 2)(x - 4) = 3x^2 - 10x - 8$로 일차항 부호를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_CONSTRUCT_FROM_ROOTS",
      "templateKey": null,
      "why": "두 근으로 이차방정식 세우기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두근-2/3,4"
          },
          {
            "term": "계수3"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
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
    "hold": ""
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 근의 합이 같은 이차방정식 고르기",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "두 근의 합",
      "보기형"
    ],
    "content": "다음 〈보기〉의 이차방정식 중 두 근의 합이 $4$인 것만을 있는 대로 고른 것은? [4점]\n\n〈보기〉\nㄱ. $x^2 - 4x + 3 = 0$\nㄴ. $x^2 + 4x - 5 = 0$\nㄷ. $2x^2 - 8x + 6 = 0$\nㄹ. $x^2 - 4x = 0$",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "각 이차방정식을 풀어 두 근의 합을 구하면 다음과 같다.\n- ㄱ. $(x - 1)(x - 3) = 0 \\implies x = 1$ 또는 $x = 3$, 두 근의 합은 $1 + 3 = 4$ (참)\n- ㄴ. $(x + 5)(x - 1) = 0 \\implies x = -5$ 또는 $x = 1$, 두 근의 합은 $-5 + 1 = -4$ (거짓)\n- ㄷ. $2(x - 1)(x - 3) = 0 \\implies x = 1$ 또는 $x = 3$, 두 근의 합은 $1 + 3 = 4$ (참)\n- ㄹ. $x(x - 4) = 0 \\implies x = 0$ 또는 $x = 4$, 두 근의 합은 $0 + 4 = 4$ (참)\n따라서 두 근의 합이 $4$인 것은 ㄱ, ㄷ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 각 방정식의 두 근을 직접 구해 합이 $4$인 것을 모두 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "네 방정식을 각각 인수분해해 두 근을 구하고 더한다.",
    "decisiveStep": "ㄷ의 양변을 $2$로 나누면 ㄱ과 같은 근을 가짐을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "두 근의 합 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "네개방정식"
          }
        ],
        "goal": [
          {
            "term": "두근합4"
          }
        ],
        "method": [
          {
            "term": "인수분해·합"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "정리 후 이차방정식의 두 근과 식의 값",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "식의 값"
    ],
    "content": "이차방정식 $(3x - 2)(x - 1) = x^2 + 2x + 6$의 두 근을 $a, b$ ($a > b$)라 할 때, $2a + b$의 값은? [4점]",
    "choices": [
      "$\\dfrac{13}{2}$",
      "$7$",
      "$\\dfrac{15}{2}$",
      "$8$",
      "$\\dfrac{17}{2}$"
    ],
    "answer": "③",
    "solution": "좌변을 전개하여 모든 항을 좌변으로 이항하면\n$3x^2 - 5x + 2 = x^2 + 2x + 6$\n$2x^2 - 7x - 4 = 0$\n$(2x + 1)(x - 4) = 0 \\implies x = -\\dfrac{1}{2}$ 또는 $x = 4$\n$a > b$이므로 $a = 4$, $b = -\\dfrac{1}{2}$이다.\n따라서 $2a + b = 2(4) + \\left(-\\dfrac{1}{2}\\right) = \\dfrac{15}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "좌변을 전개·이항해 인수분해한 뒤 큰 근과 작은 근의 일차결합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "식을 $2x^2-7x-4=0$으로 정리해 두 근을 구한다.",
    "decisiveStep": "$a=4, b=-\\frac{1}{2}$에서 $2a+b = 8 - \\frac{1}{2} = \\frac{15}{2}$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "정리 후 인수분해 식의 값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(3x-2)(x-1)=x^2+2x+6"
          }
        ],
        "goal": [
          {
            "term": "2a+b"
          }
        ],
        "method": [
          {
            "term": "전개·이항·인수분해"
          }
        ],
        "condition": [
          {
            "term": "a>b"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "중근 조건으로 구한 상수를 근으로 하는 방정식",
    "category": "이차방정식",
    "tags": [
      "중근",
      "이차방정식 작성"
    ],
    "content": "$x$에 대한 이차방정식 $x^2 - (2k - 1)x + 9 = 0$이 중근을 갖도록 하는 두 상수 $k$의 값을 두 근으로 하고 $x^2$의 계수가 $4$인 이차방정식이 $4x^2 + ax + b = 0$일 때, $a + b$의 값은? [5점]",
    "choices": [
      "$-43$",
      "$-39$",
      "$-31$",
      "$31$",
      "$39$"
    ],
    "answer": "②",
    "solution": "$x^2 - (2k - 1)x + 9 = 0$이 중근을 가지려면\n$\\left(\\dfrac{2k - 1}{2}\\right)^2 = 9 \\implies 2k - 1 = \\pm 6$\n따라서 $k = \\dfrac{7}{2}$ 또는 $k = -\\dfrac{5}{2}$이다.\n이 두 수를 근으로 하고 $x^2$의 계수가 $4$인 이차방정식은\n$4\\left(x - \\dfrac{7}{2}\\right)\\left(x + \\dfrac{5}{2}\\right) = (2x - 7)(2x + 5) = 4x^2 - 4x - 35 = 0$\n따라서 $a = -4$, $b = -35$이므로 $a + b = -4 + (-35) = -39$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건을 만족하는 두 $k$ 값을 구해 다시 새로운 이차방정식의 두 근으로 연결하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "완전제곱식 조건으로 두 $k$ 값을 구하고 $4(x-k_1)(x-k_2)=0$을 전개한다.",
    "decisiveStep": "두 분수 근 $\\frac{7}{2}, -\\frac{5}{2}$에서 계수 $4$를 분배해 $(2x-7)(2x+5)$로 정리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "중근 k값을 새 근으로 연결"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-(2k-1)x+9=0중근"
          },
          {
            "term": "4x^2+ax+b=0"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "중근조건·방정식작성"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 풀이 과정 추론",
    "category": "이차방정식",
    "tags": [
      "완전제곱식",
      "빈칸 추론"
    ],
    "content": "다음은 완전제곱식을 이용하여 이차방정식 $2x^2 - 8x - 6 = 0$의 해를 구하는 과정이다. 유리수 $A, B, C$에 대하여 $AB + C$의 값은? [4점]\n\n$$\\begin{aligned} 2x^2 - 8x - 6 &= 0 \\\\ x^2 - 4x &= 3 \\\\ x^2 - 4x + A &= 3 + A \\\\ (x - B)^2 &= C \\\\ x &= B \\pm \\sqrt{C} \\end{aligned}$$",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "③",
    "solution": "양변을 $2$로 나누어 정리한 $x^2 - 4x = 3$에서 좌변을 완전제곱식으로 만들기 위해\n양변에 $\\left(\\dfrac{-4}{2}\\right)^2 = 4$를 더하면 $A = 4$이다.\n그러면 $(x - 2)^2 = 7$이므로 $B = 2$, $C = 7$이다.\n따라서 $AB + C = 4 \\times 2 + 7 = 15$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $2$인 방정식의 완전제곱식 풀이 단계에서 미지 상수 $A, B, C$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변을 $2$로 나눈 상태에서 일차항 계수 $-4$의 반의 제곱을 더해 $A, B, C$를 찾는다.",
    "decisiveStep": "$A=4, B=2, C=7$을 구해 $AB+C=15$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_COMPLETING_SQUARE",
      "templateKey": null,
      "why": "완전제곱식 과정 빈칸"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "2x^2-8x-6=0풀이과정"
          }
        ],
        "goal": [
          {
            "term": "AB+C"
          }
        ],
        "method": [
          {
            "term": "완전제곱식유도"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "근의 공식을 이용한 풀이",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "제곱근 간단히"
    ],
    "content": "이차방정식 $4x^2 - 4x - 5 = 0$을 풀면? [3점]",
    "choices": [
      "$x = \\dfrac{1 \\pm \\sqrt{24}}{4}$",
      "$x = \\dfrac{-1 \\pm \\sqrt{6}}{2}$",
      "$x = \\dfrac{2 \\pm \\sqrt{6}}{2}$",
      "$x = \\dfrac{1 \\pm \\sqrt{6}}{2}$",
      "$x = \\dfrac{1 \\pm \\sqrt{14}}{2}$"
    ],
    "answer": "④",
    "solution": "이차방정식 $4x^2 - 4x - 5 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-(-2) \\pm \\sqrt{(-2)^2 - 4 \\times (-5)}}{4} = \\dfrac{2 \\pm \\sqrt{24}}{4} = \\dfrac{2 \\pm 2\\sqrt{6}}{4} = \\dfrac{1 \\pm \\sqrt{6}}{2}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식 적용 후 근호 밖으로 수를 꺼내 약분까지 마무리하는 문항이다.",
    "level": "하",
    "primaryMethod": "근의 공식에 대입해 $\\sqrt{24}=2\\sqrt{6}$으로 정리한 뒤 분자·분모를 $2$로 약분한다.",
    "decisiveStep": "약분을 잊지 않고 $\\frac{1\\pm\\sqrt{6}}{2}$로 기약분수 꼴을 만드는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "근의 공식 약분"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2-4x-5=0"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "근의공식·약분"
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
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "유리수 근 조건과 자연수 계수 구하기",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "유리수 근"
    ],
    "content": "이차방정식 $x^2 - 5x + a + 1 = 0$의 두 근이 모두 **유리수**가 되도록 하는 모든 자연수 $a$의 값의 합은? [5점]",
    "choices": [
      "$3$",
      "$5$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "④",
    "solution": "이차방정식 $x^2 - 5x + a + 1 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{5 \\pm \\sqrt{(-5)^2 - 4(a + 1)}}{2} = \\dfrac{5 \\pm \\sqrt{21 - 4a}}{2}$\n두 근이 모두 유리수가 되려면 근호 안의 식 $21 - 4a$가 $0$ 이상의 제곱수여야 한다.\n$a$가 자연수이므로 $21 - 4a$는 $21$보다 작은 제곱수인 $0, 1, 4, 9, 16$ 중 하나이다.\n- $21 - 4a = 1 \\implies 4a = 20 \\implies a = 5$ (자연수)\n- $21 - 4a = 9 \\implies 4a = 12 \\implies a = 3$ (자연수)\n($21 - 4a = 0, 4, 16$인 경우는 $a$가 자연수가 아니다.)\n따라서 가능한 자연수 $a$는 $3$과 $5$이므로 그 합은 $3 + 5 = 8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리수 근 조건을 만족하기 위해 근호 안이 제곱수가 되는 자연수 $a$를 모두 찾아 합을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "근의 공식을 적용해 $21-4a$가 $0$ 이상의 제곱수가 되는 자연수 $a$를 찾는다.",
    "decisiveStep": "가능한 제곱수 $0, 1, 4, 9, 16$ 중 $a$가 자연수가 되는 $1, 9$만 골라 $3+5=8$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "유리수 근 자연수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE_INT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-5x+a+1=0유리수근"
          }
        ],
        "goal": [
          {
            "term": "자연수a합"
          }
        ],
        "method": [
          {
            "term": "근의공식·제곱수"
          }
        ],
        "condition": [
          {
            "term": "a자연수"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_FORMULA",
    "conceptClusterKey": "분수 계수 이차방정식의 근의 공식",
    "category": "이차방정식",
    "tags": [
      "분수 계수",
      "근의 공식"
    ],
    "content": "이차방정식 $\\dfrac{1}{3}x^2 - \\dfrac{1}{6}x - \\dfrac{2}{3} = 0$의 해가 $x = \\dfrac{a \\pm \\sqrt{b}}{4}$일 때, 상수 $a, b$에 대하여 $a + b$의 값은? [4점]",
    "choices": [
      "$35$",
      "$34$",
      "$33$",
      "$32$",
      "$31$"
    ],
    "answer": "②",
    "solution": "양변에 $6$을 곱하여 계수를 정수로 고치면\n$2x^2 - x - 4 = 0$\n근의 공식을 적용하면\n$x = \\dfrac{-(-1) \\pm \\sqrt{(-1)^2 - 4 \\times 2 \\times (-4)}}{2 \\times 2} = \\dfrac{1 \\pm \\sqrt{33}}{4}$\n따라서 $a = 1$, $b = 33$이므로 $a + b = 1 + 33 = 34$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수를 정수 계수로 바꾼 뒤 근의 공식으로 계수를 비교하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $6$을 곱해 $2x^2-x-4=0$으로 고치고 근의 공식을 적용한다.",
    "decisiveStep": "근호 안 $1 - 4(2)(-4) = 33$을 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "분수 계수 근의 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "1/3x^2-1/6x-2/3=0"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "정수화·근의공식"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "소수 계수 이차방정식의 두 근의 합",
    "category": "이차방정식",
    "tags": [
      "소수 계수",
      "인수분해",
      "두 근의 합"
    ],
    "content": "이차방정식 $0.3x^2 - 0.1x = 0.2$의 두 근의 합은? [4점]",
    "choices": [
      "$-\\dfrac{2}{3}$",
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{3}$",
      "$1$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "③",
    "solution": "양변에 $10$을 곱하고 좌변으로 이항하면\n$3x^2 - x - 2 = 0$\n$(3x + 2)(x - 1) = 0 \\implies x = -\\dfrac{2}{3}$ 또는 $x = 1$\n따라서 두 근의 합은 $-\\dfrac{2}{3} + 1 = \\dfrac{1}{3}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수 계수를 정수로 바꾸어 인수분해한 뒤 두 근의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "양변에 $10$을 곱해 $3x^2-x-2=0$을 풀고 두 근을 더한다.",
    "decisiveStep": "두 근 $-\\frac{2}{3}$과 $1$의 합을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "소수 계수 두 근의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "0.3x^2-0.1x=0.2"
          }
        ],
        "goal": [
          {
            "term": "두근합"
          }
        ],
        "method": [
          {
            "term": "정수화·인수분해"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_APPLICATION",
    "conceptClusterKey": "물받이 단면의 넓이 활용",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "도형",
      "보기형"
    ],
    "content": "폭이 $44\\text{ cm}$인 철판의 양쪽을 같은 길이 $x\\text{ cm}$만큼 직각으로 접어 올려 물받이를 만들었더니, 직사각형 모양의 단면의 넓이가 $240\\text{ cm}^2$이 되었다. 다음 〈보기〉에서 옳은 것만을 있는 대로 고른 것은? [5점]\n\n〈보기〉\nㄱ. 단면의 가로의 길이는 $(44 - 2x)\\text{ cm}$이다.\nㄴ. 넓이에 대한 이차방정식은 $x^2 - 22x + 120 = 0$이다.\nㄷ. 접어 올린 길이 $x$의 값은 $10$ 또는 $12$이다.\nㄹ. 단면의 둘레의 길이는 $(44 - x)\\text{ cm}$이다.",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "- ㄱ. 양쪽을 $x\\text{ cm}$씩 접어 올렸으므로 단면의 가로의 길이는 $(44 - 2x)\\text{ cm}$이다. (참)\n- ㄴ. 넓이가 $240\\text{ cm}^2$이므로 $x(44 - 2x) = 240 \\implies 2x^2 - 44x + 240 = 0 \\implies x^2 - 22x + 120 = 0$이다. (참)\n- ㄷ. $(x - 10)(x - 12) = 0$이므로 $x = 10$ 또는 $x = 12$이다. (둘 다 $0 < x < 22$를 만족) (참)\n- ㄹ. 단면의 둘레의 길이는 $2\\{x + (44 - 2x)\\} = (88 - 2x)\\text{ cm}$이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_gutter_cross_section",
      "engineNote": "양쪽을 높이 x cm로 접어 올린 폭 44 cm 철판 물받이 단면(ㄷ자 모양, 채움 없음) 도형 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "물받이 단면의 가로 길이, 이차방정식, 해, 둘레를 종합적으로 판별하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "양쪽에서 $2x$를 뺀 가로 길이로 방정식을 세워 해를 구하고 둘레 식과 비교한다.",
    "decisiveStep": "단면의 둘레를 $2(x + 44 - 2x) = 88 - 2x$로 구해 ㄹ이 거짓임을 가려내는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "물받이 단면 보기형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "폭44cm물받이"
          },
          {
            "term": "넓이240"
          }
        ],
        "goal": [
          {
            "term": "옳은보기"
          }
        ],
        "method": [
          {
            "term": "도형식세우기"
          }
        ],
        "condition": [
          {
            "term": "0<x<22"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/22_신흥중_1학기_기말_중3_유사2/q18-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_신흥중_1학기_기말_중3_유사2/q18-problem.plan.json"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION",
    "conceptClusterKey": "직사각형 꽃밭 넓이의 이차함수식",
    "category": "이차함수",
    "tags": [
      "이차함수의 활용",
      "관계식 세우기"
    ],
    "content": "한쪽 벽면을 이용하여 나머지 세 변에 전체 길이가 $14\\text{ m}$인 울타리를 쳐서 직사각형 모양의 꽃밭을 만들려고 한다. 벽면에 평행한 가로의 길이를 $x\\text{ m}$, 꽃밭의 넓이를 $y\\text{ m}^2$이라 할 때, $y$를 $x$에 대한 식으로 바르게 나타낸 것은? (단, $0 < x < 14$이다.) [4점]",
    "choices": [
      "$y = -x^2 + 14x$",
      "$y = -\\dfrac{1}{2}x^2 + 7x$",
      "$y = -\\dfrac{1}{2}x^2 + 14x$",
      "$y = -x^2 + 7x$",
      "$y = \\dfrac{1}{2}x^2 - 7x$"
    ],
    "answer": "②",
    "solution": "가로의 길이가 $x\\text{ m}$이고 세 변의 울타리 길이의 합이 $14\\text{ m}$이므로 세로의 길이는 $\\dfrac{14 - x}{2}\\text{ m}$이다.\n따라서 넓이 $y$는\n$y = x \\cdot \\dfrac{14 - x}{2} = -\\dfrac{1}{2}x^2 + 7x$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벽면을 제외한 세 변의 울타리 길이로 세로의 길이를 표현해 넓이 함수를 세우는 문항이다.",
    "level": "중",
    "primaryMethod": "세로의 길이를 $\\frac{14-x}{2}$로 나타낸 뒤 가로 $x$와 곱한다.",
    "decisiveStep": "세 변의 합이 $14$이므로 세로가 $2$개임을 반영해 $2$로 나누는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD",
      "templateKey": null,
      "why": "울타리 넓이 이차함수식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "세변울타리14m"
          },
          {
            "term": "가로x"
          }
        ],
        "goal": [
          {
            "term": "넓이y식"
          }
        ],
        "method": [
          {
            "term": "관계식작성"
          }
        ],
        "condition": [
          {
            "term": "0<x<14"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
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
    "score": 4,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x절편을 이용해 꼭짓점 구하기",
    "category": "이차함수",
    "tags": [
      "x절편",
      "꼭짓점"
    ],
    "content": "이차함수 $y = -2x^2 + 12x$의 그래프의 $x$절편을 이용하여 꼭짓점의 좌표를 구하면? [4점]",
    "choices": [
      "$(3, -18)$",
      "$(3, 18)$",
      "$(6, 0)$",
      "$(-3, 18)$",
      "$(3, 9)$"
    ],
    "answer": "②",
    "solution": "$y = 0$을 대입하면 $-2x^2 + 12x = -2x(x - 6) = 0$이므로 $x$절편은 $0$과 $6$이다.\n포물선의 대칭축은 두 $x$절편의 중점을 지나므로 축의 방정식은 $x = \\dfrac{0 + 6}{2} = 3$이다.\n$x = 3$을 대입하면 $y = -2(3)^2 + 12(3) = -18 + 36 = 18$이므로 꼭짓점의 좌표는 $(3, 18)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 $x$절편의 중점으로 축을 구해 꼭짓점 좌표를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "$-2x(x-6)=0$으로 $x$절편 $0, 6$을 구하고 그 평균 $x=3$을 식에 대입한다.",
    "decisiveStep": "$x=3$일 때 $y=-18+36=18$을 계산해 $(3, 18)$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "x절편 이용 꼭짓점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-2x^2+12x"
          }
        ],
        "goal": [
          {
            "term": "꼭짓점좌표"
          }
        ],
        "method": [
          {
            "term": "x절편대칭축"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_신흥중_1학기_기말_중3_유사2/q20-solution.plan.json",
    "solutionImage": "assets/images/22_신흥중_1학기_기말_중3_유사2/q20-solution.svg",
    "solutionImageSize": "full",
    "solutionImageScale": 90
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "대수막대를 이용한 인수분해",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "서술형",
      "대수막대",
      "인수분해"
    ],
    "content": "[서술형 1] 대수막대로 인수분해 [5점]\n(1) $x>0$일 때 크기가 각각 $x\\times x$, $x\\times1$, $1\\times1$인 타일이 $x^2$은 $2$개, $x$는 $7$개, $1$은 $3$개 주어졌을 때, 이 타일들을 모두 겹치지 않게 이어 붙여 하나의 큰 직사각형을 만들려고 한다. 만들어지는 큰 직사각형의 가로와 세로의 길이를 각각 $x$에 대한 일차식으로 나타내는 풀이 과정을 쓰시오. (3점)\n(2) (1)에서 구한 직사각형을 이용하여 다항식의 인수분해 결과를 식으로 나타내시오. (2점)",
    "choices": [],
    "answer": "(1) 가로 $2x + 1$, 세로 $x + 3$ (또는 가로 $x + 3$, 세로 $2x + 1$) / (2) $2x^2 + 7x + 3 = (2x + 1)(x + 3)$",
    "solution": "(1) 가로를 $x,x,1$, 세로를 $x,1,1,1$로 나누어 배치한다. 윗줄에는 $x^2$ 타일 $2$개와 $x$ 타일 $1$개가, 아래 세 줄에는 $x$ 타일 $6$개와 단위 타일 $3$개가 놓인다. 주어진 타일의 넓이의 합은 $2x^2 + 7x + 3$이다.\n이를 인수분해하면 $2x^2 + 7x + 3 = (2x + 1)(x + 3)$이므로,\n만들어지는 큰 직사각형의 가로의 길이는 $2x + 1$, 세로의 길이는 $x + 3$ (또는 가로 $x + 3$, 세로 $2x + 1$)이다.\n(2) $2x^2 + 7x + 3 = (2x + 1)(x + 3)$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "algebra_tiles_factorization",
      "engineNote": "x^2 타일 2개, x 타일 7개, 1 타일 3개로 구성된 대수막대 도식(채움 없음) 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대수막대의 넓이 합을 인수분해하여 직사각형의 두 변의 길이와 인수분해 식을 서술하는 문항이다.",
    "level": "중",
    "primaryMethod": "타일 넓이의 합 $2x^2+7x+3$을 $(2x+1)(x+3)$으로 인수분해한다.",
    "decisiveStep": "두 일차식이 직사각형의 가로와 세로의 길이가 됨을 연결해 서술하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "대수막대 인수분해 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "x^2 2개,x 7개,1 3개"
          }
        ],
        "goal": [
          {
            "term": "가로세로·인수분해식"
          }
        ],
        "method": [
          {
            "term": "넓이합인수분해"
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
    "templateKey": "TPL_M3_FACTORIZATION_GEOMETRY",
    "image": "assets/images/22_신흥중_1학기_기말_중3_유사2/q21-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_신흥중_1학기_기말_중3_유사2/q21-problem.plan.json"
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
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식 잘못된 풀이 오류 분석 및 정정",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "오류 분석",
      "인수분해"
    ],
    "content": "[서술형 2] 다음은 이차방정식 $(x - 2)(x + 4) = 7$에 대한 지호의 풀이이다. 이 풀이가 옳지 않은 근거를 설명하고, 올바른 풀이 과정과 답을 쓰시오. [4점]\n\n> 지호: 좌변이 인수분해되어 있으므로 $x - 2 = 7$ 또는 $x + 4 = 7$이야. 따라서 해는 $x = 9$ 또는 $x = 3$이야.",
    "choices": [],
    "answer": "근거: $AB = 0$일 때만 $A = 0$ 또는 $B = 0$이 성립하며 우변이 $7$일 때는 성립하지 않음 / 올바른 해: $x = -5$ 또는 $x = 3$",
    "solution": "- **옳지 않은 근거**: 두 수 또는 두 식 $A, B$에 대하여 $AB = 0$일 때만 $A = 0$ 또는 $B = 0$이 성립한다. 주어진 식은 우변이 $0$이 아니라 $7$이므로 $x - 2 = 7$ 또는 $x + 4 = 7$이라고 할 수 없다.\n- **올바른 풀이**: 좌변을 전개하고 우변의 $7$을 이항하면\n$x^2 + 2x - 8 = 7 \\implies x^2 + 2x - 15 = 0$\n$(x + 5)(x - 3) = 0$\n따라서 올바른 해는 $x = -5$ 또는 $x = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우변이 $0$이 아닌 상태에서 인수분해된 식을 바로 푸는 흔한 오류의 근거를 설명하고 올바르게 푸는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "영인자 성질이 우변 $0$일 때만 성립함을 밝히고, 식을 전개·이항해 다시 인수분해한다.",
    "decisiveStep": "$x^2+2x-15=0$을 $(x+5)(x-3)=0$으로 풀어 $x=-5$ 또는 $x=3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "잘못된 풀이 오류 분석 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "(x-2)(x+4)=7지호풀이"
          }
        ],
        "goal": [
          {
            "term": "오류근거·올바른해"
          }
        ],
        "method": [
          {
            "term": "전개·이항·인수분해"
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
    "id": 23,
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 11,
    "score": 11,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수 표 완성과 그래프 그리기 및 성질",
    "category": "이차함수",
    "tags": [
      "서술형",
      "함숫값 표",
      "그래프 그리기",
      "성질"
    ],
    "content": "[서술형 3] 이차함수 $y = x^2 - 4x - 5$에 대하여 다음 물음에 답하시오. [11점]\n(1) 다음 표를 완성하시오. (3점)\n<table class=\"question-table\"><thead><tr><th>$x$</th><th>$-1$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>$4$</th><th>$5$</th></tr></thead><tbody><tr><th>$y$</th><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>\n(2) (1)의 표를 이용하여 좌표평면 위에 이차함수의 그래프를 그리시오. (3점)\n(3) 다음 ①~⑤에 알맞은 답을 각각 쓰시오. (5점, 각 1점)\n① 꼭짓점의 좌표\n② 축의 방정식\n③ $x$절편\n④ $y$절편\n⑤ 그래프의 볼록한 방향 (아래로 볼록 / 위로 볼록)",
    "choices": [],
    "answer": "(1) $0, -5, -8, -9, -8, -5, 0$ / (2) $(-1,0),(0,-5),(1,-8),(2,-9),(3,-8),(4,-5),(5,0)$을 지나고 $x=2$에 대칭인 아래로 볼록한 포물선 / (3) ① $(2, -9)$ ② $x = 2$ ③ $-1, 5$ ④ $-5$ ⑤ 아래로 볼록",
    "solution": "(1) 각 $x$의 값을 $y = x^2 - 4x - 5$에 대입하면 $y$의 값은 순서대로\n- $x = -1 \\implies 1 + 4 - 5 = 0$\n- $x = 0 \\implies -5$\n- $x = 1 \\implies 1 - 4 - 5 = -8$\n- $x = 2 \\implies 4 - 8 - 5 = -9$\n- $x = 3 \\implies 9 - 12 - 5 = -8$\n- $x = 4 \\implies 16 - 16 - 5 = -5$\n- $x = 5 \\implies 25 - 20 - 5 = 0$\n이므로 표의 빈칸은 순서대로 $0, -5, -8, -9, -8, -5, 0$이다.\n<table class=\"question-table\"><thead><tr><th>$x$</th><th>$-1$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>$4$</th><th>$5$</th></tr></thead><tbody><tr><th>$y$</th><td>$0$</td><td>$-5$</td><td>$-8$</td><td>$-9$</td><td>$-8$</td><td>$-5$</td><td>$0$</td></tr></tbody></table>\n(2) 표의 일곱 점을 좌표평면 위에 찍고 매끄러운 곡선으로 연결하여 아래로 볼록한 포물선을 그린다.\n(3) $y = x^2 - 4x - 5 = (x - 2)^2 - 9 = (x + 1)(x - 5)$이므로\n① 꼭짓점의 좌표: $(2, -9)$\n② 축의 방정식: $x = 2$\n③ $x$절편: $-1, 5$\n④ $y$절편: $-5$\n⑤ 아래로 볼록",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "꼭짓점 (2, -9), x절편 (-1, 0), (5, 0), y절편 (0, -5)을 지나는 아래로 볼록 포물선 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          7
        ],
        "yRange": [
          -10,
          4
        ]
      },
      "curves": [
        {
          "expr": "x**2 - 4*x - 5",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            2,
            -9
          ],
          "label": "(2, -9)"
        },
        {
          "coord": [
            -1,
            0
          ],
          "label": "-1"
        },
        {
          "coord": [
            5,
            0
          ],
          "label": "5"
        },
        {
          "coord": [
            0,
            -5
          ],
          "label": "-5"
        }
      ],
      "fill": "none"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표 완성과 그래프 작도, 꼭짓점·축·절편·볼록성까지 이차함수 그래프의 핵심 요소를 종합적으로 묻는 대문항 서술형이다.",
    "level": "중",
    "primaryMethod": "주어진 $x$ 값을 대입해 표를 채우고 표준형·인수분해형으로 변형해 그래프의 요소를 정리한다.",
    "decisiveStep": "표의 대칭성을 확인하여 꼭짓점 $(2, -9)$와 두 $x$절편 $-1, 5$를 정확히 연결하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GENERAL_FORM",
      "templateKey": null,
      "why": "표 완성 및 그래프 작도 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_SH_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=x^2-4x-5"
          }
        ],
        "goal": [
          {
            "term": "표·그래프·5가지요소"
          }
        ],
        "method": [
          {
            "term": "대입·표준형·인수분해"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_신흥중_1학기_기말_중3_유사2/q23-solution.plan.json",
    "solutionImage": "assets/images/22_신흥중_1학기_기말_중3_유사2/q23-solution.svg",
    "solutionImageSize": "full"
  }
];
