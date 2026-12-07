window.examTitle = "22_이수중_1학기_기말_중3_유사2";

window.examDisplayTitle = "22_이수중_1학기_기말_중3_유사2";

window.examMeta = {
  "stem": "22_이수중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/22_이수중_1학기_기말_중3_기출c.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 24,
  "totalScore": 100,
  "generatedAt": "2026-12-03"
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
    "conceptClusterKey": "다항식 곱셈 전개와 미정계수",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "다항식의 곱셈",
      "계수 비교"
    ],
    "content": "$(5x - 2y)(3x + ay)$를 전개하였을 때, $xy$의 계수가 $14$이면 $y^2$의 계수는? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$-10$",
      "$-8$",
      "$-4$",
      "$4$",
      "$8$"
    ],
    "answer": "②",
    "solution": "$(5x - 2y)(3x + ay) = 15x^2 + (5a - 6)xy - 2ay^2$\n$xy$의 계수가 $14$이므로 $5a - 6 = 14 \\implies 5a = 20 \\implies a = 4$\n따라서 $y^2$의 계수는 $-2a = -2 \\times 4 = -8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$xy$의 계수 조건으로 상수 $a$를 먼저 구한 뒤 $y^2$의 계수를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "전개식에서 $xy$의 계수 $5a-6=14$를 풀어 $a$를 구하고 $-2a$를 계산한다.",
    "decisiveStep": "$a=4$를 구해 $y^2$의 계수 $-8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "전개 계수 역추적"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(5x-2y)(3x+ay)"
          },
          {
            "term": "xy계수14"
          }
        ],
        "goal": [
          {
            "term": "y^2계수"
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
    "hold": ""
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
    "content": "다음 중 곱셈 공식을 이용한 전개가 <strong>옳지 않은</strong> 것은? [3점]",
    "choices": [
      "$(-x - 2y)^2 = x^2 + 4xy + 4y^2$",
      "$(3x - 2y)(3x + 2y) = 9x^2 - 4y^2$",
      "$(-2x + 3)(-2x - 3) = 4x^2 + 9$",
      "$(x - 5)(x + 2) = x^2 - 3x - 10$",
      "$(3x - 1)(2x + 3) = 6x^2 + 7x - 3$"
    ],
    "answer": "③",
    "solution": "$(-2x + 3)(-2x - 3) = (-2x)^2 - 3^2 = 4x^2 - 9$이므로 $+9$라고 쓴 것은 옳지 않다.\n따라서 옳지 않은 것은 ③이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식과 완전제곱식 전개에서 상수항 부호 오류를 찾아내는 문항이다.",
    "level": "하",
    "primaryMethod": "다섯 개의 전개식을 각각 곱셈 공식으로 확인한다.",
    "decisiveStep": "합차 공식 $(-2x)^2 - 3^2 = 4x^2 - 9$의 부호를 확인하는 단계.",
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
      "questionUid": "PENDING_22_IS_1F_U2_02",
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
    "hold": ""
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
    "conceptClusterKey": "완전제곱식의 덧셈 계산",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "곱셈공식",
      "완전제곱식"
    ],
    "content": "$(3x - 2y)^2 + (3x + 2y)^2$을 바르게 계산한 것은? [4점]",
    "choices": [
      "$24xy$",
      "$-24xy$",
      "$18x^2 + 8y^2$",
      "$9x^2 + 4y^2$",
      "$18x^2 - 8y^2$"
    ],
    "answer": "③",
    "solution": "$(3x - 2y)^2 + (3x + 2y)^2$\n$= (9x^2 - 12xy + 4y^2) + (9x^2 + 12xy + 4y^2)$\n$= 18x^2 + 8y^2$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 완전제곱식을 전개하여 더할 때 일차항이 소거되고 제곱항이 $2$배가 됨을 확인하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 완전제곱식을 전개해 동류항을 더한다.",
    "decisiveStep": "$-12xy$와 $+12xy$가 소거되어 $18x^2+8y^2$이 남는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "완전제곱식 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(3x-2y)^2+(3x+2y)^2"
          }
        ],
        "goal": [
          {
            "term": "전개식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식전개"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "적당한 항끼리 묶어 인수분해하기",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "완전제곱식",
      "합차 공식"
    ],
    "content": "$x^2 - 4x + 4 - y^2$을 바르게 인수분해한 것은? [4점]",
    "choices": [
      "$(x + y - 2)(x - y - 2)$",
      "$(x + y + 2)(x - y - 2)$",
      "$(x + y - 2)(x - y + 2)$",
      "$(x - y - 2)^2$",
      "$(x + y - 4)(x - y + 1)$"
    ],
    "answer": "①",
    "solution": "앞의 세 항을 완전제곱식으로 묶은 뒤 합차 공식을 적용하면\n$x^2 - 4x + 4 - y^2 = (x - 2)^2 - y^2 = (x - 2 + y)(x - 2 - y) = (x + y - 2)(x - y - 2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항이 $4$개인 다항식에서 완전제곱식과 제곱의 차로 묶어 인수분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "세 항을 $(x-2)^2$으로 묶고 합차 공식을 적용한다.",
    "decisiveStep": "$(x-2+y)(x-2-y)$에서 부호 배열을 정확히 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "3+1 묶기 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-4x+4-y^2"
          }
        ],
        "goal": [
          {
            "term": "인수분해식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·합차"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 될 일차항 계수 조건",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$25x^2 + \\square xy + 4y^2$이 완전제곱식이 되도록 하는 $\\square$ 안에 알맞은 수 중 <strong>양수</strong>인 것은? [4점]",
    "choices": [
      "$10$",
      "$\\pm 10$",
      "$\\pm 20$",
      "$40$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "$25x^2 + \\square xy + 4y^2 = (5x)^2 + \\square xy + (\\pm 2y)^2$이 완전제곱식이 되려면\n$\\square = \\pm 2 \\times 5 \\times 2 = \\pm 20$이어야 한다.\n따라서 양수인 것은 $20$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 문자가 포함된 이차식이 완전제곱식이 되도록 하는 양의 중간항 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(5x \\pm 2y)^2$의 전개식과 중간항 계수를 비교한다.",
    "decisiveStep": "$\\pm 20$ 중 양수 조건에 의해 $20$을 고르는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "완전제곱식 양수 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "25x^2+□xy+4y^2"
          }
        ],
        "goal": [
          {
            "term": "양수□"
          }
        ],
        "method": [
          {
            "term": "완전제곱식조건"
          }
        ],
        "condition": [
          {
            "term": "□>0"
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
    "conceptClusterKey": "이차식 인수분해",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "인수분해",
      "대각선 인수분해"
    ],
    "content": "다음 중 $3x^2 - 7x - 6$을 바르게 인수분해한 것은? [3점]",
    "choices": [
      "$(3x - 2)(x + 3)$",
      "$(3x - 1)(x + 6)$",
      "$(3x + 1)(x - 6)$",
      "$(3x - 3)(x + 2)$",
      "$(3x + 2)(x - 3)$"
    ],
    "answer": "⑤",
    "solution": "$3x^2 - 7x - 6 = (3x + 2)(x - 3)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최고차항 계수가 $3$인 이차식을 인수분해하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "대각선 곱의 합이 $-7$이 되도록 계수를 조합한다.",
    "decisiveStep": "$3(-3) + 1(2) = -7$을 확인해 $(3x+2)(x-3)$을 선택하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "기본 이차식 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2-7x-6"
          }
        ],
        "goal": [
          {
            "term": "인수분해식"
          }
        ],
        "method": [
          {
            "term": "대각선인수분해"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "이차방정식 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식",
      "판별"
    ],
    "content": "다음 중 $x$에 대한 <strong>이차방정식</strong>인 것은? [3점]",
    "choices": [
      "$3x^2 - 2x = 3x(x + 1)$",
      "$(x - 1)^2 = x^2 - 2x + 1$",
      "$\\dfrac{1}{x^2} + 2x = 3$",
      "$(2x - 1)(x + 3) = x^2 - 5$",
      "$x^3 + x^2 = x^2 - 4$"
    ],
    "answer": "④",
    "solution": "각 식을 정리하면 다음과 같다.\n- $3x^2 - 2x = 3x(x + 1) \\implies -5x = 0$ (일차방정식)\n- $(x - 1)^2 = x^2 - 2x + 1 \\implies 0 = 0$ (항등식)\n- $\\dfrac{1}{x^2} + 2x = 3$: 분모에 $x^2$이 있으므로 이차방정식이 아니다.\n- $(2x - 1)(x + 3) = x^2 - 5 \\implies x^2 + 5x + 2 = 0$ (이차방정식)\n- $x^3 + x^2 = x^2 - 4 \\implies x^3 + 4 = 0$ (삼차방정식)\n따라서 이차방정식인 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 후 $x^2$항이 남는 이차방정식을 일차식·항등식·분수식·삼차식과 구별하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 전개·이항하여 $x^2$항이 남는 다항방정식을 찾는다.",
    "decisiveStep": "$(2x-1)(x+3)=x^2-5$를 정리해 $x^2+5x+2=0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
          }
        ],
        "method": [
          {
            "term": "전개·이항"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "인수분해를 이용한 두 근의 차",
    "category": "이차방정식",
    "tags": [
      "인수분해",
      "두 근의 차"
    ],
    "content": "이차방정식 $12x^2 + 7x - 10 = 0$의 두 근의 차는? [4점]",
    "choices": [
      "$\\dfrac{7}{12}$",
      "$\\dfrac{11}{12}$",
      "$\\dfrac{17}{12}$",
      "$\\dfrac{19}{12}$",
      "$\\dfrac{23}{12}$"
    ],
    "answer": "⑤",
    "solution": "$12x^2 + 7x - 10 = (3x - 2)(4x + 5) = 0$이므로\n$x = \\dfrac{2}{3}$ 또는 $x = -\\dfrac{5}{4}$이다.\n따라서 두 근의 차는 $\\dfrac{2}{3} - \\left(-\\dfrac{5}{4}\\right) = \\dfrac{8 + 15}{12} = \\dfrac{23}{12}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 큰 이차방정식을 인수분해하여 두 유리수 근의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(3x-2)(4x+5)=0$으로 인수분해해 두 근을 구하고 큰 근에서 작은 근을 뺀다.",
    "decisiveStep": "통분 계산 $\\frac{8}{12} + \\frac{15}{12} = \\frac{23}{12}$를 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "인수분해 두 근의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "12x^2+7x-10=0"
          }
        ],
        "goal": [
          {
            "term": "두근의차"
          }
        ],
        "method": [
          {
            "term": "인수분해·뺄셈"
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "근의 공식 계수 비교",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "계수 비교"
    ],
    "content": "이차방정식 $3x^2 + 6x + 1 = 0$의 해가 $x = \\dfrac{a \\pm \\sqrt{b}}{3}$일 때, 상수 $a, b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$12$",
      "$9$",
      "$3$",
      "$-3$",
      "$-9$"
    ],
    "answer": "②",
    "solution": "이차방정식 $3x^2 + 6x + 1 = 0$에 근의 공식을 적용하면\n$x = \\dfrac{-3 \\pm \\sqrt{3^2 - 3 \\times 1}}{3} = \\dfrac{-3 \\pm \\sqrt{6}}{3}$\n따라서 $a = -3$, $b = 6$이므로 $b - a = 6 - (-3) = 9$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식으로 해를 구해 유리수 부분과 근호 안의 수의 차를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "짝수 근의 공식을 적용해 $a, b$를 구한다.",
    "decisiveStep": "$a=-3$의 부호에 주의하여 $b-a=6-(-3)=9$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FORMULA",
      "templateKey": null,
      "why": "근의 공식 계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2+6x+1=0"
          }
        ],
        "goal": [
          {
            "term": "b-a"
          }
        ],
        "method": [
          {
            "term": "근의공식"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "쏘아 올린 물체의 높이와 시간 간격",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 활용",
      "높이와 시간"
    ],
    "content": "지면에서 초속 $50\\text{ m}$로 똑바로 위로 쏘아 올린 물체의 $x$초 후의 높이는 $(50x - 5x^2)\\text{ m}$라고 한다. 이 물체가 높이 $80\\text{ m}$인 지점을 지나는 두 시각의 차는? [5점]",
    "choices": [
      "$2$초",
      "$4$초",
      "$6$초",
      "$8$초",
      "$10$초"
    ],
    "answer": "③",
    "solution": "높이가 $80\\text{ m}$일 때의 시각을 구하면\n$50x - 5x^2 = 80$\n$5x^2 - 50x + 80 = 0 \\implies x^2 - 10x + 16 = 0$\n$(x - 2)(x - 8) = 0 \\implies x = 2$ 또는 $x = 8$\n따라서 물체가 높이 $80\\text{ m}$인 지점을 지나는 두 시각은 $2$초 후와 $8$초 후이므로, 두 시각의 차는 $8 - 2 = 6$초이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 높이를 지나는 두 시각을 이차방정식으로 구한 뒤 두 시각 사이의 체공 시간 차를 구하는 심화 문항이다.",
    "level": "중",
    "primaryMethod": "$50x-5x^2=80$을 풀어 두 시각을 구하고 큰 값에서 작은 값을 뺀다.",
    "decisiveStep": "두 시각 $2$초, $8$초를 구해 차 $6$초를 답하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_MOTION",
      "templateKey": null,
      "why": "물체 높이 두 시각의 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "높이50x-5x^2"
          },
          {
            "term": "높이80"
          }
        ],
        "goal": [
          {
            "term": "두시각차"
          }
        ],
        "method": [
          {
            "term": "방정식풀이·뺄셈"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "이차함수가 아닌 것 판별",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻"
    ],
    "content": "다음 중 $y$가 $x$에 대한 이차함수가 <strong>아닌</strong> 것은? [3점]",
    "choices": [
      "$y = 2(x - 1)^2 + 3$",
      "$y = -x(x + 4)$",
      "$y = \\dfrac{1}{2}x^2 - 3x$",
      "$y = (x + 2)^2 - x(x - 1)$",
      "$y = 3 - 4x^2$"
    ],
    "answer": "④",
    "solution": "$y = (x + 2)^2 - x(x - 1) = (x^2 + 4x + 4) - (x^2 - x) = 5x + 4$이므로 일차함수이다.\n나머지 식은 모두 $y = ax^2 + bx + c\\ (a \\ne 0)$ 꼴의 이차함수이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개 시 $x^2$항이 소거되어 일차함수가 되는 식을 고르는 문항이다.",
    "level": "하",
    "primaryMethod": "괄호가 있는 식을 전개하여 $x^2$항이 소거되는지 확인한다.",
    "decisiveStep": "$(x+2)^2 - x(x-1)$에서 $x^2 - x^2 = 0$으로 소거됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수 아닌 것 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다섯개함수"
          }
        ],
        "goal": [
          {
            "term": "이차함수아닌것"
          }
        ],
        "method": [
          {
            "term": "전개판별"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "그래프의 위치와 폭 조건에 맞는 식",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "그래프의 폭"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 아래로 볼록하고, $y = 2x^2$의 그래프보다 폭이 <strong>좁을</strong> 때, 다음 중 이 그래프의 식이 될 수 있는 것은? [3점]",
    "choices": [
      "$y = x^2$",
      "$y = \\dfrac{1}{2}x^2$",
      "$y = -3x^2$",
      "$y = -\\dfrac{5}{2}x^2$",
      "$y = 3x^2$"
    ],
    "answer": "⑤",
    "solution": "아래로 볼록하므로 $a > 0$이고,\n$y = 2x^2$의 그래프보다 폭이 좁으려면 $|a| > 2$이어야 한다.\n따라서 $a > 2$를 만족하는 식은 $y = 3x^2$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_two_parabolas",
      "engineNote": "y=2x^2 그래프와 그 안쪽에 그려진 아래로 볼록 포물선 y=ax^2 비교 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -3,
          3
        ],
        "yRange": [
          -1,
          8
        ]
      },
      "curves": [
        {
          "expr": "2*x**2",
          "style": "dashed"
        },
        {
          "expr": "3*x**2",
          "style": "solid"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "아래로 볼록 조건과 폭 비교 조건을 동시에 만족하는 이차함수의 식을 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "$a>0$과 $|a|>2$를 동시에 만족하는 계수를 찾는다.",
    "decisiveStep": "$-3$은 $|a|>2$이지만 음수이므로 제외하고 $3$을 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_WIDTH",
      "templateKey": null,
      "why": "볼록성과 폭 조건 식 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "아래로볼록"
          },
          {
            "term": "y=2x^2보다좁음"
          }
        ],
        "goal": [
          {
            "term": "가능한식"
          }
        ],
        "method": [
          {
            "term": "부호·절댓값비교"
          }
        ],
        "condition": [
          {
            "term": "a>2"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax² 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "이차함수의 그래프",
      "x축 대칭"
    ],
    "content": "이차함수 $y = \\dfrac{1}{4}x^2$의 그래프에 대한 설명으로 <strong>옳지 않은</strong> 것은? [4점]",
    "choices": [
      "꼭짓점의 좌표는 $(0, 0)$이다.",
      "$y$축에 대하여 대칭이다.",
      "아래로 볼록한 포물선이다.",
      "$y = -\\dfrac{1}{4}x^2$의 그래프와 $y$축에 대하여 대칭이다.",
      "$x < 0$일 때, $x$의 값이 증가하면 $y$의 값은 감소한다."
    ],
    "answer": "④",
    "solution": "이차함수 $y = \\dfrac{1}{4}x^2$의 그래프는 원점 $(0, 0)$을 꼭짓점으로 하고, $y$축에 대하여 대칭이며 아래로 볼록하다.\n$x < 0$일 때 $x$의 값이 증가하면 $y$의 값은 감소한다.\n한편 $y = -\\dfrac{1}{4}x^2$의 그래프와는 $y$축이 아니라 <strong>$x$축</strong>에 대하여 대칭이다.\n따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=\\frac{1}{4}x^2$의 성질 중 $x$축 대칭과 $y$축 대칭을 혼동한 선지를 가려내는 문항이다.",
    "level": "하",
    "primaryMethod": "꼭짓점, 축, 볼록성, 증감, 대칭성을 차례로 확인한다.",
    "decisiveStep": "$y=-\\frac{1}{4}x^2$과는 $x$축 대칭임을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": null,
      "why": "기본형 그래프 옳지 않은 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/4x^2"
          }
        ],
        "goal": [
          {
            "term": "옳지않은설명"
          }
        ],
        "method": [
          {
            "term": "성질판별"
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
    "conceptClusterKey": "함숫값의 혼합 계산",
    "category": "이차함수",
    "tags": [
      "함숫값"
    ],
    "content": "이차함수 $f(x) = 2x^2 - 5x + 3$에 대하여 $f(-2) - 2f(1) + f(0)$의 값은? [4점]",
    "choices": [
      "$12$",
      "$15$",
      "$18$",
      "$21$",
      "$24$"
    ],
    "answer": "⑤",
    "solution": "$f(-2) = 2(-2)^2 - 5(-2) + 3 = 8 + 10 + 3 = 21$\n$f(1) = 2(1)^2 - 5(1) + 3 = 2 - 5 + 3 = 0$\n$f(0) = 3$\n따라서 $f(-2) - 2f(1) + f(0) = 21 - 2(0) + 3 = 24$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 점에서의 함숫값을 각각 계산해 일차결합 값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-2, 1, 0$을 대입해 함숫값을 구한 뒤 계산한다.",
    "decisiveStep": "$-5(-2)=+10$의 부호 계산을 정확히 해 $f(-2)=21$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VALUE",
      "templateKey": null,
      "why": "함숫값 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=2x^2-5x+3"
          }
        ],
        "goal": [
          {
            "term": "f(-2)-2f(1)+f(0)"
          }
        ],
        "method": [
          {
            "term": "대입계산"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=ax²에서 지나는 점으로 계수와 좌표 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "지나는 점"
    ],
    "content": "이차함수 $y = ax^2$의 그래프가 두 점 $(-3, 18)$과 $(2, b)$를 지날 때, $a + b$의 값은? (단, $a$는 상수이다.) [3점]",
    "choices": [
      "$12$",
      "$10$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$y = ax^2$이 점 $(-3, 18)$을 지나므로\n$18 = a(-3)^2 = 9a \\implies a = 2$\n따라서 $y = 2x^2$이고, 점 $(2, b)$를 지나므로 $b = 2(2)^2 = 8$이다.\n그러므로 $a + b = 2 + 8 = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 한 점으로 $a$를 결정한 뒤 다른 한 점의 $y$좌표를 구해 합을 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$(-3, 18)$을 대입해 $a=2$를 구하고 $(2, b)$를 대입해 $b=8$을 얻는다.",
    "decisiveStep": "$a+b=2+8=10$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "y=ax^2 두 점 대입"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=ax^2"
          },
          {
            "term": "(-3,18),(2,b)"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "대입"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y축 평행이동과 y절편",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "y절편"
    ],
    "content": "이차함수 $y = \\dfrac{1}{3}x^2$의 그래프를 $y$축의 방향으로 $q$만큼 평행이동한 그래프가 점 $(-6, 7)$을 지날 때, 이 그래프의 $y$절편은? [4점]",
    "choices": [
      "$12$",
      "$5$",
      "$-5$",
      "$-7$",
      "$-12$"
    ],
    "answer": "③",
    "solution": "평행이동한 그래프의 식은 $y = \\dfrac{1}{3}x^2 + q$이다.\n이 그래프가 점 $(-6, 7)$을 지나므로\n$7 = \\dfrac{1}{3}(-6)^2 + q = 12 + q \\implies q = -5$\n따라서 $y = \\dfrac{1}{3}x^2 - 5$이므로 $y$절편은 $-5$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y$축 평행이동 식에 한 점을 대입해 이동량 $q$와 $y$절편을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=\\frac{1}{3}x^2+q$에 $(-6, 7)$을 대입해 $q$를 구한다.",
    "decisiveStep": "$x=0$일 때의 함숫값 즉 $y$절편이 $q=-5$와 같음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "y축 평행이동 y절편"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=1/3x^2"
          },
          {
            "term": "y축이동q"
          },
          {
            "term": "(-6,7)"
          }
        ],
        "goal": [
          {
            "term": "y절편"
          }
        ],
        "method": [
          {
            "term": "평행이동식·대입"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "y=a(x-p)² 그래프의 성질",
    "category": "이차함수",
    "tags": [
      "평행이동",
      "표준형"
    ],
    "content": "다음 중 이차함수 $y = 2(x + 3)^2$의 그래프에 대한 설명으로 <strong>옳은</strong> 것은? [4점]",
    "choices": [
      "위로 볼록한 포물선이다.",
      "꼭짓점의 좌표는 $(-3, 0)$이고, 축의 방정식은 $x = -3$이다.",
      "$y = 2x^2$의 그래프를 $x$축의 방향으로 $3$만큼 평행이동한 것이다.",
      "$y$축과 점 $(0, 6)$에서 만난다.",
      "제$3$, $4$사분면을 지난다."
    ],
    "answer": "②",
    "solution": "② 꼭짓점은 $(-3,0)$이고 축은 $x=-3$이다. ① 그래프는 아래로 볼록하다. ③ $y=2x^2$의 그래프를 $x$축 방향으로 $-3$만큼 평행이동한 것이다. ④ $y$절편은 $18$이다. ⑤ 제$1$, $2$사분면을 지나므로 제$3$, $4$사분면은 지나지 않는다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$y=2(x+3)^2$의 꼭짓점·축·평행이동 방향·절편·사분면을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "$y=a(x-p)^2$ 꼴에서 $p=-3$임을 확인해 각 선지를 판별한다.",
    "decisiveStep": "꼭짓점 $(-3, 0)$과 축 $x=-3$의 부호를 정확히 읽는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "x축 평행이동 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2(x+3)^2"
          }
        ],
        "goal": [
          {
            "term": "옳은설명"
          }
        ],
        "method": [
          {
            "term": "성질판별"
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
    "conceptClusterKey": "꼭짓점과 y절편으로 일반형 식 구하기",
    "category": "이차함수",
    "tags": [
      "이차함수의 식",
      "꼭짓점",
      "일반형"
    ],
    "content": "이차함수의 그래프가 꼭짓점의 좌표가 $(-2, -4)$이고 점 $(0, 4)$를 지날 때, 이 그래프를 나타내는 이차함수의 식은? [4점]",
    "choices": [
      "$y = 2x^2 - 8x + 4$",
      "$y = 2x^2 + 8x + 4$",
      "$y = x^2 + 4x + 4$",
      "$y = 2x^2 + 4x + 4$",
      "$y = -2x^2 + 8x + 4$"
    ],
    "answer": "②",
    "solution": "꼭짓점의 좌표가 $(-2, -4)$이므로 이차함수의 식을 $y = a(x + 2)^2 - 4$로 놓을 수 있다.\n이 그래프가 점 $(0, 4)$를 지나므로\n$4 = a(0 + 2)^2 - 4 = 4a - 4 \\implies 4a = 8 \\implies a = 2$\n따라서 $y = 2(x + 2)^2 - 4 = 2(x^2 + 4x + 4) - 4 = 2x^2 + 8x + 4$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "coordinate_parabola",
      "engineNote": "꼭짓점 (-2, -4), y절편 (0, 4)인 아래로 볼록 포물선 y=2(x+2)^2-4 그래프 렌더링은 엔진 연동 대기",
      "axes": {
        "xRange": [
          -5,
          2
        ],
        "yRange": [
          -5,
          6
        ]
      },
      "curves": [
        {
          "expr": "2*(x+2)**2 - 4",
          "style": "solid"
        }
      ],
      "points": [
        {
          "coord": [
            -2,
            -4
          ],
          "label": "(-2, -4)"
        },
        {
          "coord": [
            0,
            4
          ],
          "label": "4"
        }
      ],
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그래프의 꼭짓점과 $y$절편을 이용해 표준형을 세우고 일반형으로 전개하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x+2)^2-4$에 $(0, 4)$를 대입해 $a=2$를 구하고 전개한다.",
    "decisiveStep": "전개 과정 $2(x^2+4x+4)-4 = 2x^2+8x+4$를 정확히 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "꼭짓점으로 일반형 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "꼭짓점(-2,-4)"
          },
          {
            "term": "(0,4)"
          }
        ],
        "goal": [
          {
            "term": "일반형식"
          }
        ],
        "method": [
          {
            "term": "표준형작성·전개"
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "지나는 점과 y절편",
    "category": "이차함수",
    "tags": [
      "지나는 점",
      "y절편"
    ],
    "content": "이차함수 $y = -x^2 + 4x + a$의 그래프가 점 $(2, 7)$을 지나고, 이 그래프의 $y$절편이 $b$일 때, $a + b$의 값은? (단, $a$는 상수이다.) [4점]",
    "choices": [
      "$-6$",
      "$0$",
      "$3$",
      "$6$",
      "$9$"
    ],
    "answer": "④",
    "solution": "그래프가 점 $(2, 7)$을 지나므로\n$7 = -(2)^2 + 4(2) + a = -4 + 8 + a = 4 + a \\implies a = 3$\n따라서 $y = -x^2 + 4x + 3$이고, $x = 0$일 때 $y = 3$이므로 $y$절편은 $b = 3$이다.\n그러므로 $a + b = 3 + 3 = 6$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지나는 점을 대입해 상수항 $a$를 구하고 $y$절편 $b$와의 합을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(2, 7)$을 대입해 $a$를 구하고, $x=0$일 때의 값 $b$를 찾는다.",
    "decisiveStep": "$-2^2 = -4$의 부호를 정확히 계산하여 $a=3, b=3$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_FIND_EQUATION",
      "templateKey": null,
      "why": "점 대입과 y절편"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=-x^2+4x+a"
          },
          {
            "term": "(2,7)"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "대입·y절편"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "포물선 모양 현수교 케이블의 높이",
    "category": "이차함수",
    "tags": [
      "이차함수의 활용",
      "현수교"
    ],
    "content": "수평인 상판 양쪽에 주탑이 서 있고, 두 주탑의 수평 거리는 $600\\text{ m}$이다. 두 주탑의 꼭대기를 잇는 케이블은 상판의 중점 $\\mathrm{O}$를 꼭짓점으로 하는 포물선 모양이다. $\\mathrm{O}$에서 수평으로 $100\\text{ m}$ 떨어진 지점에서 상판부터 이 케이블까지의 수직 거리는 $5\\text{ m}$이다. 상판부터 주탑 꼭대기까지의 높이는? [5점]",
    "choices": [
      "$35\\text{ m}$",
      "$40\\text{ m}$",
      "$45\\text{ m}$",
      "$50\\text{ m}$",
      "$55\\text{ m}$"
    ],
    "answer": "③",
    "solution": "다리의 한가운데 지점 $\\text{O}$를 원점 $(0, 0)$, 다리 표면을 $x$축으로 잡으면 포물선의 식은 $y = ax^2$이다.\n$x = 100$일 때 $y = 5$이므로\n$5 = a \\times 100^2 = 10000a \\implies a = \\dfrac{5}{10000} = \\dfrac{1}{2000}$\n주탑과 주탑 사이의 거리가 $600\\text{ m}$이므로 한가운데에서 주탑까지의 거리는 $300\\text{ m}$이다.\n$x = 300$을 $y = \\dfrac{1}{2000}x^2$에 대입하면\n$y = \\dfrac{1}{2000} \\times 300^2 = \\dfrac{90000}{2000} = 45$\n따라서 다리 위에서 주탑 꼭대기까지의 높이는 $45\\text{ m}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "bridge_parabola_cables",
      "engineNote": "주탑 간 거리 600 m, 한가운데 꼭짓점 O에서 100 m 지점 케이블 길이 5 m인 포물선 현수교 도식(채움 없음) 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "현수교 케이블의 포물선 모양을 좌표평면에 올려 이차함수 식을 세우고 주탑의 높이를 역으로 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "다리 중심을 원점으로 두고 $(100, 5)$를 대입해 식을 세운 뒤 $x=300$에서의 함숫값을 구한다.",
    "decisiveStep": "주탑까지의 거리가 $600$의 절반인 $300\\text{ m}$임을 확인해 $y=45$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD",
      "templateKey": null,
      "why": "현수교 포물선 주탑 높이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주탑사이600m"
          },
          {
            "term": "100m지점높이5m"
          }
        ],
        "goal": [
          {
            "term": "주탑높이"
          }
        ],
        "method": [
          {
            "term": "좌표설정·대입"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분배법칙을 이용한 전개와 계수 계산",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "서술형",
      "분배법칙",
      "계수 비교"
    ],
    "content": "[서술형 1] $(4x - 3)(2x + 5) = Ax^2 + Bx + C$일 때, $A + B - C$의 값을 구하여라. (단, $A, B, C$는 상수이고, 반드시 분배법칙을 이용한 전개 과정을 자세히 적으시오.) [6점]",
    "choices": [],
    "answer": "$37$",
    "solution": "분배법칙을 이용하여 전개하면\n$(4x - 3)(2x + 5) = 4x(2x + 5) - 3(2x + 5)$\n$= 8x^2 + 20x - 6x - 15$\n$= 8x^2 + 14x - 15$\n따라서 $A = 8$, $B = 14$, $C = -15$이므로\n$A + B - C = 8 + 14 - (-15) = 37$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙을 이용한 전개 과정을 명시하고 계수 $A, B, C$를 구해 계산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "분배법칙으로 각 항을 곱해 동류항을 정리하고 계수를 비교한다.",
    "decisiveStep": "$C=-15$의 부호에 유의하여 $A+B-C=37$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "다항식의 곱셈",
      "l3": "곱셈공식",
      "l4": "다항식의 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_MULTIPLICATION",
      "templateKey": null,
      "why": "분배법칙 전개 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "(4x-3)(2x+5)=Ax^2+Bx+C"
          }
        ],
        "goal": [
          {
            "term": "A+B-C"
          }
        ],
        "method": [
          {
            "term": "분배법칙전개"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "인수분해 공식을 이용한 제곱근 계산",
    "category": "다항식의 곱셈과 인수분해",
    "tags": [
      "서술형",
      "합차 공식",
      "제곱근"
    ],
    "content": "[서술형 2] 인수분해 공식을 이용하여 다음 식의 값을 구하는 풀이 과정과 답을 쓰시오. (반드시 인수분해를 이용한 풀이 과정을 적어야 함.) [6점]\n$$\\sqrt{85^2 - 15^2}$$",
    "choices": [],
    "answer": "$10\\sqrt{70}$",
    "solution": "근호 안의 식에 합차 공식 $a^2 - b^2 = (a + b)(a - b)$를 적용하면\n$\\sqrt{85^2 - 15^2} = \\sqrt{(85 + 15)(85 - 15)}$\n$= \\sqrt{100 \\times 70}$\n$= \\sqrt{10^2 \\times 70} = 10\\sqrt{70}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안의 두 제곱의 차를 합차 공식으로 인수분해해 제곱근을 간단히 하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "합차 공식 $(85+15)(85-15)$로 곱의 꼴을 만들어 제곱수를 꺼낸다.",
    "decisiveStep": "$\\sqrt{100 \\times 70} = 10\\sqrt{70}$으로 근호를 간단히 하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식의 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_POLY_FACTORIZATION",
      "templateKey": null,
      "why": "합차 공식 제곱근 계산"
    },
    "crossConceptKeys": [
      "CC_RADICAL_SIMPLIFICATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "√(85^2-15^2)"
          }
        ],
        "goal": [
          {
            "term": "식의값"
          }
        ],
        "method": [
          {
            "term": "합차공식·제곱근"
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
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "길 만들기 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "이차방정식의 활용",
      "도형"
    ],
    "content": "[서술형 3] 가로 $28\\text{ m}$, 세로 $16\\text{ m}$인 직사각형 모양의 땅에 폭이 모두 $x\\text{ m}$인 길을 만든다. 가로 길 하나는 왼쪽 끝에서 오른쪽 끝까지, 서로 겹치지 않는 세로 길 두 개는 위쪽 끝에서 아래쪽 끝까지 뻗으며 가로 길과 수직으로 만난다. 길을 제외한 땅의 넓이가 $240\\text{ m}^2$일 때, 길의 폭 $x$의 값을 구하는 풀이 과정과 답을 쓰시오. (반드시 이차방정식을 활용하여 풀이 과정을 적어야 함.) [6점]",
    "choices": [],
    "answer": "$4\\text{ m}$",
    "solution": "길을 한쪽으로 모아 직사각형 모양의 땅을 만들면 가로의 길이는 $(28 - 2x)\\text{ m}$, 세로의 길이는 $(16 - x)\\text{ m}$이고,\n길의 폭의 조건에서 $28 - 2x > 0$, $16 - x > 0$이므로 $0 < x < 14$이다.\n길을 제외한 땅의 넓이가 $240\\text{ m}^2$이므로\n$(28 - 2x)(16 - x) = 240$\n양변을 $2$로 나누면\n$(14 - x)(16 - x) = 120$\n$x^2 - 30x + 224 = 120 \\implies x^2 - 30x + 104 = 0$\n$(x - 4)(x - 26) = 0 \\implies x = 4$ 또는 $x = 26$\n$0 < x < 14$이므로 길의 폭은 $4\\text{ m}$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "kind": "geometry_crossroads_rectangle",
      "engineNote": "가로 28m, 세로 16m 직사각형 안에 가로 방향 1개, 세로 방향 2개의 폭 x m인 길이 교차하는 도형(채움 없음) 렌더링은 엔진 연동 대기",
      "fill": "none"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "가로 길 1개와 세로 길 2개를 한쪽으로 모아 남은 땅의 가로·세로를 구하고 이차방정식을 푸는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "세로 방향 길이 $2$개이므로 가로에서 $2x$를, 세로에서 $x$를 빼어 넓이 방정식을 세운다.",
    "decisiveStep": "두 해 $4, 26$ 중 범위 $0 < x < 14$를 만족하는 $4$를 선택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 풀이",
      "l3": "이차방정식과 해",
      "l4": "이차방정식의 풀이"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_GEOMETRY",
      "templateKey": null,
      "why": "길 3개 제외 땅 넓이 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_LENGTH_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "28×16땅"
          },
          {
            "term": "가로1개세로2개길"
          },
          {
            "term": "남은넓이240"
          }
        ],
        "goal": [
          {
            "term": "폭x"
          }
        ],
        "method": [
          {
            "term": "길모으기·이차방정식"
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
    "id": 24,
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "평행이동한 이차함수의 일반형 계수",
    "category": "이차함수",
    "tags": [
      "서술형",
      "평행이동",
      "일반형"
    ],
    "content": "[서술형 4] 이차함수 $y = \\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $-4$만큼, $y$축의 방향으로 $3$만큼 평행이동하였더니 이차함수 $y = ax^2 + bx + c$의 그래프와 일치하였다. 이때 상수 $a, b, c$에 대하여 $2(a + b + c)$의 값을 구하는 풀이 과정과 답을 쓰시오. [6점]",
    "choices": [],
    "answer": "$31$",
    "solution": "이차함수 $y = \\dfrac{1}{2}x^2$의 그래프를 $x$축의 방향으로 $-4$만큼, $y$축의 방향으로 $3$만큼 평행이동한 그래프의 식은\n$y = \\dfrac{1}{2}(x + 4)^2 + 3$\n이를 전개하여 정리하면\n$y = \\dfrac{1}{2}(x^2 + 8x + 16) + 3 = \\dfrac{1}{2}x^2 + 4x + 8 + 3 = \\dfrac{1}{2}x^2 + 4x + 11$\n따라서 $a = \\dfrac{1}{2}$, $b = 4$, $c = 11$이므로\n$2(a + b + c) = 2\\left(\\dfrac{1}{2} + 4 + 11\\right) = 1 + 8 + 22 = 31$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수 이차함수를 평행이동하여 일반형으로 전개한 뒤 계수 합의 $2$배를 구하는 심화 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "평행이동한 식 $y=\\frac{1}{2}(x+4)^2+3$을 전개해 $a, b, c$를 구한다.",
    "decisiveStep": "전개 시 $\\frac{1}{2} \\times 16 + 3 = 11$을 정확히 구하고 $2(a+b+c)=31$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 그래프",
      "l4": "그래프와 식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "평행이동 후 일반형 전개 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_22_IS_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=1/2x^2"
          },
          {
            "term": "이동(-4,3)"
          }
        ],
        "goal": [
          {
            "term": "2(a+b+c)"
          }
        ],
        "method": [
          {
            "term": "평행이동·전개"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
