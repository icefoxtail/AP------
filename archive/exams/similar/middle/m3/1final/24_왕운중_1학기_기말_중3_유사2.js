window.examTitle = "24_왕운중_1학기_기말_중3_유사2";
window.examDisplayTitle = "24_왕운중_1학기_기말_중3_유사2";
window.examMeta = {
  "stem": "24_왕운중_1학기_기말_중3_유사2",
  "sourceArchiveFile": "original/middle/m3/1final/24_왕운중_1학기_기말_중3_기출c.js",
  "examFolder": "1final",
  "grade": "중3",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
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
    "conceptClusterKey": "공통인수로 묶기와 인수 판별",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공통인수"
    ],
    "content": "다음 다항식의 인수가 **아닌** 것은? [3점]<br>$$a^3b^2 + 2a^2b^3$$",
    "choices": [
      "$ab$",
      "$a^2b$",
      "$a^3$",
      "$a + 2b$",
      "$ab^2(a + 2b)$"
    ],
    "answer": "③",
    "solution": "$a^3b^2 + 2a^2b^3 = a^2b^2(a + 2b)$이므로 $a$의 최고 차수는 $2$이다.\n따라서 $a^3$은 이 다항식의 인수가 아니다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $a^2b^2$로 묶어 인수 여부를 판별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$a^2b^2(a+2b)$로 인수분해해 차수를 비교한다.",
    "decisiveStep": "$a$가 최대 $a^2$까지 포함되므로 $a^3$이 인수가 아님을 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_DEFINITION",
      "templateKey": null,
      "why": "인수 아닌 것"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "a^3b^2+2a^2b^3"
          }
        ],
        "goal": [
          {
            "term": "인수아닌것"
          }
        ],
        "method": [
          {
            "term": "공통인수묶기"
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
    "conceptClusterKey": "올바른 인수분해 찾기",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "공통인수"
    ],
    "content": "다음 중 인수분해를 **옳게** 한 것은? [4점]",
    "choices": [
      "$4ax + 8a = a(4x - 8)$",
      "$9a^2 - 4b^2 = 9(a + 2b)(a - 2b)$",
      "$x^2 - 3x + 2 = x(x - 3) + 2$",
      "$6x^2y - 3xy^2 = 3xy(2x - y)$",
      "$3a^2x + a^2 = 3a^2(x + 1)$"
    ],
    "answer": "④",
    "solution": "• $6x^2y - 3xy^2 = 3xy(2x - y)$ (옳다.)\n• $4ax + 8a = 4a(x + 2)$\n• $9a^2 - 4b^2 = (3a + 2b)(3a - 2b)$\n• $x^2 - 3x + 2 = (x - 1)(x - 2)$ (항의 곱 꼴이 아님)\n• $3a^2x + a^2 = a^2(3x + 1)$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 묶기와 합차 공식 오류를 피해 옳게 인수분해한 식을 고르는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "각 식의 우변을 전개해 좌변과 같고 완전한 곱 꼴인지 확인한다.",
    "decisiveStep": "공통인수 $3xy$를 빠짐없이 묶은 ①을 고르는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_COMMON_FACTOR",
      "templateKey": null,
      "why": "옳은 인수분해"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개인수분해식"
          }
        ],
        "goal": [
          {
            "term": "옳은것"
          }
        ],
        "method": [
          {
            "term": "공통인수·전개확인"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식 인수분해",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "공통인수"
    ],
    "content": "다항식 $5x^2 + 40xy + 80y^2$을 인수분해하면 $5(x + \\square)^2$일 때, $\\square$ 안에 알맞은 식은? [4점]",
    "choices": [
      "$4y$",
      "$4$",
      "$-4y$",
      "$8y$",
      "$16y$"
    ],
    "answer": "①",
    "solution": "$5x^2 + 40xy + 80y^2 = 5(x^2 + 8xy + 16y^2) = 5(x + 4y)^2$\n따라서 $\\square$ 안에 알맞은 식은 $4y$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $5$로 묶은 뒤 완전제곱식으로 인수분해하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$5$로 묶어 $x^2+8xy+16y^2=(x+4y)^2$을 만든다.",
    "decisiveStep": "문자 $y$를 빠뜨리지 않고 $4y$를 고르는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_PERFECT_SQUARE",
      "templateKey": null,
      "why": "완전제곱식 빈칸"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5x^2+40xy+80y^2"
          }
        ],
        "goal": [
          {
            "term": "빈칸□"
          }
        ],
        "method": [
          {
            "term": "공통인수·완전제곱식"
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
    "conceptClusterKey": "세 이차식이 완전제곱식이 될 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "다음 세 이차식이 모두 완전제곱식일 때, 양의 상수 $a, b, c$에 대하여 $a + b + c$의 값은? [3점]<br>$$9x^2 + 30x + a \\qquad x^2 - 10x + b \\qquad cx^2 - 24x + 16$$",
    "choices": [
      "$50$",
      "$53$",
      "$56$",
      "$59$",
      "$62$"
    ],
    "answer": "④",
    "solution": "• $9x^2 + 30x + a = (3x + 5)^2 = 9x^2 + 30x + 25 \\implies a = 25$\n• $x^2 - 10x + b = (x - 5)^2 = x^2 - 10x + 25 \\implies b = 25$\n• $cx^2 - 24x + 16 = (3x - 4)^2 = 9x^2 - 24x + 16 \\implies c = 9$\n따라서 $a + b + c = 25 + 25 + 9 = 59$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항과 이차항 계수의 완전제곱식 조건을 각각 풀어 합하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(3x+5)^2$, $(x-5)^2$, $(3x-4)^2$ 꼴로 계수를 맞춘다.",
    "decisiveStep": "$c=9$를 구해 $25+25+9=59$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_PERFECT_SQUARE",
      "templateKey": null,
      "why": "완전제곱식 상수 합"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "세완전제곱식"
          }
        ],
        "goal": [
          {
            "term": "a+b+c"
          }
        ],
        "method": [
          {
            "term": "완전제곱식계수"
          }
        ],
        "condition": [
          {
            "term": "a,b,c>0"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식을 이용한 무리수 식의 값",
    "category": "인수분해",
    "tags": [
      "식의 값",
      "완전제곱식"
    ],
    "content": "$a = 4 + \\sqrt{7}$일 때, $a^2 - 8a + 11$의 값은? [5점]",
    "choices": [
      "$0$",
      "$2$",
      "$5$",
      "$7$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$a^2 - 8a + 11 = (a^2 - 8a + 16) - 5 = (a - 4)^2 - 5$\n$a = 4 + \\sqrt{7}$이므로 $a - 4 = \\sqrt{7}$이다.\n따라서 $(a - 4)^2 - 5 = (\\sqrt{7})^2 - 5 = 7 - 5 = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 꼴로 변형해 근호 부분을 소거한 뒤 상수항을 보정하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a^2-8a+11=(a-4)^2-5$로 변형해 $a-4=\\sqrt{7}$을 대입한다.",
    "decisiveStep": "$16-5=11$로 상수를 맞춰 $7-5=2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_EVALUATION",
      "templateKey": null,
      "why": "무리수 대입 식의 값"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "a=4+√7"
          }
        ],
        "goal": [
          {
            "term": "a^2-8a+11"
          }
        ],
        "method": [
          {
            "term": "완전제곱식변형"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "합차 공식을 이용한 인수분해",
    "category": "인수분해",
    "tags": [
      "합차 공식",
      "인수분해"
    ],
    "content": "다음 중에서 $16x^2 - 25y^2$을 인수분해한 것으로 옳은 것은? [4점]",
    "choices": [
      "$(4x - 5y)^2$",
      "$(8x + 5y)(8x - 5y)$",
      "$(4x + 5y)(4x - 5y)$",
      "$(2x + 5y)(2x - 5y)$",
      "$(4x + 25y)(4x - 25y)$"
    ],
    "answer": "③",
    "solution": "$16x^2 - 25y^2 = (4x)^2 - (5y)^2 = (4x + 5y)(4x - 5y)$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱의 차 $A^2-B^2=(A+B)(A-B)$ 공식을 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(4x)^2-(5y)^2$ 꼴로 고쳐 합차 공식을 적용한다.",
    "decisiveStep": "$16x^2=(4x)^2, 25y^2=(5y)^2$을 정확히 쓰는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_DIFFERENCE_OF_SQUARES",
      "templateKey": null,
      "why": "합차 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "16x^2-25y^2"
          }
        ],
        "goal": [
          {
            "term": "인수분해결과"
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
    "hold": ""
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
    "conceptClusterKey": "합차 공식 계수 관계와 부등식",
    "category": "인수분해",
    "tags": [
      "합차 공식",
      "부호 판별"
    ],
    "content": "다항식 $16x^2 + a$를 인수분해하면 $(4x + b)(4x - b)$ (단, $b < 0$이고 $a, b$는 $0$이 아닌 유리수)일 때, 다음 중 항상 **옳은** 것은? [4점]",
    "choices": [
      "$a > 0$",
      "$a = b^2$",
      "항상 $a < b$이다.",
      "항상 $a > b$이다.",
      "$a + b^2 = 0$"
    ],
    "answer": "⑤",
    "solution": "$(4x + b)(4x - b) = 16x^2 - b^2$이므로 $a = -b^2$, 즉 $a + b^2 = 0$이다.\n$b = -1$이면 $a = -1 = b$, $b = -2$이면 $a = -4 < b$, $b = -\\dfrac{1}{2}$이면 $a = -\\dfrac{1}{4} > b$이므로 $a$와 $b$의 대소는 항상 일정하지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차 공식 전개로 $a=-b^2$ 관계를 얻고 반례를 통해 대소 관계 함정을 피하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(4x+b)(4x-b)=16x^2-b^2$에서 $a=-b^2$을 얻는다.",
    "decisiveStep": "$b=-1, -2, -\\frac{1}{2}$에 따라 $a$와 $b$의 대소가 달라짐을 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_DIFFERENCE_OF_SQUARES",
      "templateKey": null,
      "why": "합차 계수 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NEGATIVE",
      "COND_NONZERO"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "16x^2+a=(4x+b)(4x-b)"
          }
        ],
        "goal": [
          {
            "term": "항상옳은것"
          }
        ],
        "method": [
          {
            "term": "전개·반례확인"
          }
        ],
        "condition": [
          {
            "term": "b<0"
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
    "conceptClusterKey": "이차식 인수분해와 두 상수의 제곱 합",
    "category": "인수분해",
    "tags": [
      "인수분해",
      "제곱의 합"
    ],
    "content": "다항식 $x^2 + 3x - 28$을 인수분해하면 $(x + a)(x + b)$일 때, $a^2 + b^2$의 값은? [4점]",
    "choices": [
      "$3$",
      "$11$",
      "$33$",
      "$56$",
      "$65$"
    ],
    "answer": "⑤",
    "solution": "$x^2 + 3x - 28 = (x + 7)(x - 4)$이므로 $a, b$는 $7$과 $-4$이다.\n따라서 $a^2 + b^2 = 7^2 + (-4)^2 = 49 + 16 = 65$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 상수를 구해 제곱의 합을 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "곱이 $-28$, 합이 $3$인 두 수 $7, -4$를 찾아 제곱의 합을 구한다.",
    "decisiveStep": "$49+16=65$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "인수분해 제곱 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+3x-28"
          }
        ],
        "goal": [
          {
            "term": "a^2+b^2"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "정수 조건 크로스 인수분해의 성질",
    "category": "인수분해",
    "tags": [
      "크로스 인수분해",
      "정수 조건"
    ],
    "content": "다항식 $5x^2 + ax - 3$을 인수분해하면 $(bx + c)(dx + e)$ (단, $b, d > 0$이고 $a, b, c, d, e$는 정수)일 때, 다음 중에서 **옳지 않은** 것은? [4점]",
    "choices": [
      "$a$가 될 수 있는 정수는 $4$개이다.",
      "$bd = 5$",
      "$be + cd = a$",
      "$bcde > 0$",
      "$a = 14$일 때, 다항식 $5x^2 + ax - 3$은 $(x + 3)$을 인수로 갖는다."
    ],
    "answer": "④",
    "solution": "$(bx + c)(dx + e) = bdx^2 + (be + cd)x + ce = 5x^2 + ax - 3$이므로\n$bd = 5$, $ce = -3$, $be + cd = a$이다.\n• $bcde = (bd)(ce) = 5 \\times (-3) = -15 < 0$이므로 $bcde > 0$은 옳지 않다.\n• $(b, d) = (5, 1)$일 때 $(c, e) \\in \\{(1, -3), (-1, 3), (3, -1), (-3, 1)\\}$이므로 $a$는 $-14, 14, -2, 2$의 $4$개이다.\n• $a = 14$이면 $5x^2 + 14x - 3 = (5x - 1)(x + 3)$이므로 $(x + 3)$을 인수로 갖는다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 계수 크로스 인수분해의 모든 경우의 수와 계수 곱의 부호를 종합 판별하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$bd=5, ce=-3, a=be+cd$ 관계를 이용해 5개 선지의 참·거짓을 판별한다.",
    "decisiveStep": "$bcde=(bd)(ce)=5\\times(-3)=-15<0$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "정수 인수분해 성질"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION",
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5x^2+ax-3"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "크로스계수분석"
          }
        ],
        "condition": [
          {
            "term": "b,d>0정수"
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
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "전개 후 재인수분해와 일차인수의 합",
    "category": "인수분해",
    "tags": [
      "전개 후 인수분해",
      "인수의 합"
    ],
    "content": "다항식 $(2x - 1)(3x + 5) - 15$를 정수 계수이고 최고차항의 계수가 각각 양수인 두 일차식의 곱으로 인수분해하였을 때, 그 두 인수의 합은? [4점]",
    "choices": [
      "$5x + 1$",
      "$5x - 1$",
      "$5x + 9$",
      "$6x + 1$",
      "$x + 9$"
    ],
    "answer": "①",
    "solution": "$(2x - 1)(3x + 5) - 15 = 6x^2 + 7x - 5 - 15 = 6x^2 + 7x - 20 = (2x + 5)(3x - 4)$\n따라서 두 일차인수의 합은 $(2x + 5) + (3x - 4) = 5x + 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "식을 전개해 상수항을 결합한 뒤 다시 크로스 인수분해하여 두 인수의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$6x^2+7x-20$으로 정리해 $(2x+5)(3x-4)$로 인수분해한다.",
    "decisiveStep": "두 인수 $2x+5$와 $3x-4$를 더해 $5x+1$을 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "재인수분해 인수의 합"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2x-1)(3x+5)-15"
          }
        ],
        "goal": [
          {
            "term": "두인수의합"
          }
        ],
        "method": [
          {
            "term": "전개·재인수분해"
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
    "points": 5,
    "score": 5,
    "questionType": "객관식",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "음수 조건을 포함한 이차식 인수분해의 상수 순서",
    "category": "인수분해",
    "tags": [
      "정수 인수분해",
      "순서 조건"
    ],
    "content": "세 정수 $a, b, k$ (단, $b < 0$)에 대하여 다항식 $x^2 + 14x + k$를 인수분해하면 $(x + a)(x + b)$일 때, $k$가 될 수 있는 수 중에서 $3$번째로 큰 값은? [5점]",
    "choices": [
      "$-95$",
      "$-72$",
      "$-51$",
      "$-32$",
      "$-15$"
    ],
    "answer": "③",
    "solution": "$a + b = 14$, $k = ab$이고 $b < 0$인 정수이므로 $b = -1, -2, -3, \\dots$에 대해 순서대로 구하면\n• $b = -1, a = 15 \\implies k = -15$ (1번째)\n• $b = -2, a = 16 \\implies k = -32$ (2번째)\n• $b = -3, a = 17 \\implies k = -51$ (3번째)\n• $b = -4, a = 18 \\implies k = -72$ (4번째)\n따라서 $3$번째로 큰 $k$의 값은 $-51$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음의 정수 $b$를 $-1$부터 차례로 대입해 음수 $k$의 크기 순서를 정확히 매기는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a+b=14$에서 $b=-1,-2,-3$일 때의 $k=ab$를 구해 3번째로 큰 값을 찾는다.",
    "decisiveStep": "음수이므로 절댓값이 작을수록 큰 값임을 확인해 $-51$을 고르는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "3번째로 큰 상수 k"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2+14x+k"
          },
          {
            "term": "b<0"
          }
        ],
        "goal": [
          {
            "term": "3번째큰k"
          }
        ],
        "method": [
          {
            "term": "정수순서쌍나열"
          }
        ],
        "condition": [
          {
            "term": "b<0정수"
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
    "conceptClusterKey": "이차방정식의 뜻과 판별",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "이항 정리"
    ],
    "content": "다음 중에서 $x$에 대한 이차방정식인 것은? [4점]",
    "choices": [
      "$x^2 - 4x + 7$",
      "$2x + 5 = 0$",
      "$(x + 3)(x - 1) = 2x + 5$",
      "$3x(x - 2) = 3x^2 + 1$",
      "$\\dfrac{1}{x^2} - 3x = 2$"
    ],
    "answer": "③",
    "solution": "• $(x + 3)(x - 1) = 2x + 5 \\implies x^2 + 2x - 3 = 2x + 5 \\implies x^2 - 8 = 0$ (이차방정식)\n• $x^2 - 4x + 7$은 등호가 없고, $2x+5=0$과 $3x(x-2)=3x^2+1$은 일차방정식이며, $\\dfrac{1}{x^2}-3x=2$는 분모에 $x^2$이 있다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호 유무, $x^2$ 소거, 분수식을 구분해 이차방정식을 고르는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌변으로 이항해 $ax^2+bx+c=0\\;(a\\ne 0)$ 꼴이 되는 다항등식을 찾는다.",
    "decisiveStep": "$(x+3)(x-1)=2x+5$에서 $x^2-8=0$이 됨을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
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
      "questionUid": "PENDING_24_WW_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식"
          }
        ],
        "method": [
          {
            "term": "이항정리"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "대입표를 이용한 이차방정식의 해",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 해",
      "대입표"
    ],
    "content": "$x$의 값이 $-2, -1, 0, 1, 2$일 때, 이차방정식 $ax^2 + bx + c = 0$ (단, $a \\ne 0$, $a, b, c$는 상수)을 참이 되게 하는 $x$의 값을 찾기 위해 대입한 결과가 다음 표와 같을 때, 이 이차방정식의 해는? [3점]<br><div class='question-table-wrap'><table class='question-table'><thead><tr><th>$x$의 값</th><th>좌변</th><th>우변</th><th>참, 거짓</th></tr></thead><tbody><tr><td>$-2$</td><td>$4a - 2b + c$</td><td>$0$</td><td>참</td></tr><tr><td>$-1$</td><td>$a - b + c$</td><td>$0$</td><td>거짓</td></tr><tr><td>$0$</td><td>$c$</td><td>$0$</td><td>거짓</td></tr><tr><td>$1$</td><td>$a + b + c$</td><td>$0$</td><td>거짓</td></tr><tr><td>$2$</td><td>$4a + 2b + c$</td><td>$0$</td><td>참</td></tr></tbody></table></div>",
    "choices": [
      "$x = -2$",
      "$x = 2$",
      "$x = -1$ 또는 $x = 1$",
      "$x = 0$",
      "$x = -2$ 또는 $x = 2$"
    ],
    "answer": "⑤",
    "solution": "표에서 등식이 참이 되게 하는 $x$의 값은 $-2$와 $2$이므로 이차방정식의 해는 $x = -2$ 또는 $x = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대입표에서 참이 되는 $x$의 값을 모두 읽어 해를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "표에서 '참'으로 표시된 $x$의 값을 모두 고른다.",
    "decisiveStep": "$-2$와 $2$ 두 값이 모두 참임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "대입표 해 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대입표"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "표판독"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "한 근이 주어질 때 상수 구하기",
    "category": "이차방정식",
    "tags": [
      "한 근 대입",
      "미정계수"
    ],
    "content": "$x$에 대한 이차방정식 $x^2 + ax - 12 = 0$의 한 근이 $x = -4$일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$-7$",
      "$-1$",
      "$1$",
      "$4$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$x = -4$를 $x^2 + ax - 12 = 0$에 대입하면 $(-4)^2 - 4a - 12 = 0 \\implies 4 - 4a = 0 \\implies a = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 근을 방정식에 대입해 미정계수 $a$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-4$를 대입해 일차방정식을 푼다.",
    "decisiveStep": "$16-4a-12=0$에서 $a=1$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "한 근 대입 상수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "한근-4"
          }
        ],
        "goal": [
          {
            "term": "상수a"
          }
        ],
        "method": [
          {
            "term": "근대입"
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
    "conceptClusterKey": "두 이차방정식의 모든 해의 합",
    "category": "이차방정식",
    "tags": [
      "이차방정식 풀이",
      "해의 합"
    ],
    "content": "다음 두 이차방정식의 해를 모두 더한 값은? [4점]<br>$$(2x + 6)(x - 3) = 0 \\qquad (x + 2)^2 = 4$$",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$4$"
    ],
    "answer": "②",
    "solution": "• $(2x + 6)(x - 3) = 0 \\implies x = -3$ 또는 $x = 3$\n• $(x + 2)^2 = 4 \\implies x + 2 = \\pm 2 \\implies x = 0$ 또는 $x = -4$\n따라서 모든 해의 합은 $-3 + 3 + 0 + (-4) = -4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차방정식을 각각 풀어 네 개의 해를 모두 더하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "인수분해와 제곱근 풀이로 네 해를 구해 더한다.",
    "decisiveStep": "$(x+2)^2=4$에서 $x=0$과 $x=-4$ 두 근을 모두 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "두 방정식 해의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두이차방정식"
          }
        ],
        "goal": [
          {
            "term": "모든해의합"
          }
        ],
        "method": [
          {
            "term": "인수분해·제곱근"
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
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "주사위 확률과 중근 조건",
    "category": "이차방정식",
    "tags": [
      "중근 조건",
      "확률"
    ],
    "content": "정육면체 주사위를 두 번 던져서 처음 나온 눈의 수를 $a$, 두 번째 나온 눈의 수를 $b$라 할 때, 이차방정식 $x^2 + 2ax + 4b = 0$의 해가 중근일 확률은? [4점]",
    "choices": [
      "$\\dfrac{1}{36}$",
      "$\\dfrac{1}{18}$",
      "$\\dfrac{1}{12}$",
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{6}$"
    ],
    "answer": "②",
    "solution": "$x^2 + 2ax + 4b = 0$이 중근을 가지려면 $a^2 - 4b = 0$, 즉 $a^2 = 4b$이어야 한다.\n$a, b$는 $1$ 이상 $6$ 이하의 자연수이므로 $a$는 짝수이어야 한다.\n• $a = 2$일 때: $4 = 4b \\implies b = 1$\n• $a = 4$일 때: $16 = 4b \\implies b = 4$\n• $a = 6$일 때: $36 = 4b \\implies b = 9$ (주사위 눈 범위 초과)\n따라서 만족하는 순서쌍은 $(2, 1), (4, 4)$의 $2$가지이므로 확률은 $\\dfrac{2}{36} = \\dfrac{1}{18}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건 $a^2=4b$를 세우고 주사위 눈 $1\\sim 6$ 범위로 순서쌍을 가려 확률을 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a^2=4b$에 짝수 $a$를 대입해 $1\\le b\\le 6$인 순서쌍만 센다.",
    "decisiveStep": "$a=6, b=9$를 범위 초과로 제외해 $2$가지만 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_DOUBLE_ROOT",
      "templateKey": null,
      "why": "주사위 중근 확률"
    },
    "crossConceptKeys": [
      "CC_PROBABILITY_DICE"
    ],
    "conditionKeys": [
      "COND_INTEGER_SOLUTION"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위눈a,b"
          },
          {
            "term": "중근"
          }
        ],
        "goal": [
          {
            "term": "확률"
          }
        ],
        "method": [
          {
            "term": "중근조건·경우의수"
          }
        ],
        "condition": [
          {
            "term": "1<=a,b<=6"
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
    "conceptClusterKey": "제곱근을 이용한 이차방정식 풀이와 유리화",
    "category": "이차방정식",
    "tags": [
      "제곱근 풀이",
      "분모의 유리화"
    ],
    "content": "이차방정식 $7x^2 - 5 = 0$을 풀면? [4점]",
    "choices": [
      "$x = \\pm\\sqrt{7}$",
      "$x = \\pm\\dfrac{5}{7}$",
      "$x = \\pm\\dfrac{\\sqrt{35}}{5}$",
      "$x = \\pm\\dfrac{\\sqrt{5}}{7}$",
      "$x = \\pm\\dfrac{\\sqrt{35}}{7}$"
    ],
    "answer": "⑤",
    "solution": "$7x^2 = 5 \\implies x^2 = \\dfrac{5}{7} \\implies x = \\pm\\sqrt{\\dfrac{5}{7}} = \\pm\\dfrac{\\sqrt{35}}{7}$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근을 구한 뒤 분모의 유리화까지 정확히 수행하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2=\\frac{5}{7}$에서 제곱근을 취하고 분모를 유리화한다.",
    "decisiveStep": "$\\sqrt{\\frac{5}{7}}=\\frac{\\sqrt{35}}{7}$로 유리화하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "제곱근 유리화 풀이"
    },
    "crossConceptKeys": [
      "CC_RADICAL_RATIONALIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "7x^2-5=0"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "제곱근·유리화"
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "완전제곱식 풀이 과정 빈칸 채우기",
    "category": "이차방정식",
    "tags": [
      "완전제곱식 풀이",
      "빈칸 추론"
    ],
    "content": "다음은 완전제곱식을 이용하여 이차방정식 $x^2 - 3x + 1 = 0$을 푸는 과정이다. ①~⑤에 들어갈 수로 **옳은** 것은? [4점]<br><div class='note-box'>$x^2 - 3x + 1 = 0$<br>$x^2 - 3x + \\text{①} = -1 + \\text{①}$<br>$(x - \\text{②})^2 = \\text{③}$<br>$x - \\text{②} = \\pm\\text{④}$<br>$x = \\text{⑤}$</div>",
    "choices": [
      "빈칸 ⑤ $\\dfrac{3 \\pm \\sqrt{5}}{2}$",
      "빈칸 ② $\\dfrac{9}{4}$",
      "빈칸 ① $\\dfrac{3}{4}$",
      "빈칸 ③ $\\dfrac{13}{4}$",
      "빈칸 ④ $\\dfrac{\\sqrt{5}}{4}$"
    ],
    "answer": "①",
    "solution": "일차항 계수 $-3$의 절반의 제곱인 $\\left(-\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4}$을 양변에 더한다.\n$x^2 - 3x + \\dfrac{9}{4} = -1 + \\dfrac{9}{4} \\implies \\left(x - \\dfrac{3}{2}\\right)^2 = \\dfrac{5}{4}$\n$x - \\dfrac{3}{2} = \\pm\\dfrac{\\sqrt{5}}{2} \\implies x = \\dfrac{3 \\pm \\sqrt{5}}{2}$\n따라서 ① $\\dfrac{9}{4}$, ② $\\dfrac{3}{2}$, ③ $\\dfrac{5}{4}$, ④ $\\dfrac{\\sqrt{5}}{2}$, ⑤ $\\dfrac{3 \\pm \\sqrt{5}}{2}$이므로 옳게 채운 것은 ⑤번 빈칸이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홀수 일차항 계수의 완전제곱식 풀이 과정을 분수 연산으로 정확히 추적하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "일차항 계수 $-3$의 절반 제곱 $\\frac{9}{4}$을 더해 단계별로 정리한다.",
    "decisiveStep": "$-1+\\frac{9}{4}=\\frac{5}{4}$와 최종 근 $\\frac{3\\pm\\sqrt{5}}{2}$를 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_SQUARE_ROOT_METHOD",
      "templateKey": null,
      "why": "완전제곱식 과정"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-3x+1=0"
          }
        ],
        "goal": [
          {
            "term": "옳은빈칸"
          }
        ],
        "method": [
          {
            "term": "완전제곱식풀이"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "분수·소수 혼합 계수 이차방정식 풀이",
    "category": "이차방정식",
    "tags": [
      "분수·소수 계수",
      "인수분해"
    ],
    "content": "이차방정식 $\\dfrac{1}{6}x^2 + 0.5x - \\dfrac{2}{3} = 0$을 풀면? [4점]",
    "choices": [
      "$x = -4$",
      "$x = 1$",
      "$x = -1$ 또는 $x = 4$",
      "$x = -4$ 또는 $x = 1$",
      "$x = -2$ 또는 $x = 2$"
    ],
    "answer": "④",
    "solution": "$0.5 = \\dfrac{1}{2}$이므로 양변에 $6$을 곱하면\n$x^2 + 3x - 4 = 0 \\implies (x + 4)(x - 1) = 0$\n따라서 $x = -4$ 또는 $x = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수와 분수가 섞인 이차방정식의 양변에 $6$을 곱해 정수 계수로 만들어 푸는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$0.5=\\frac{1}{2}$로 고친 뒤 양변에 $6$을 곱해 $x^2+3x-4=0$을 푼다.",
    "decisiveStep": "$(x+4)(x-1)=0$에서 두 근의 부호를 정확히 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "분수 소수 계수 풀이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "분수소수방정식"
          }
        ],
        "goal": [
          {
            "term": "해"
          }
        ],
        "method": [
          {
            "term": "최소공배수곱하기"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "근의 공식과 계수 합",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $4x^2 - 5x + A = 0$의 해가 $x = \\dfrac{B \\pm \\sqrt{57}}{8}$일 때, $A + B$의 값은? [5점]",
    "choices": [
      "$-3$",
      "$1$",
      "$3$",
      "$5$",
      "$7$"
    ],
    "answer": "③",
    "solution": "근의 공식에 대입하면 $x = \\dfrac{5 \\pm \\sqrt{(-5)^2 - 4 \\cdot 4 \\cdot A}}{8} = \\dfrac{5 \\pm \\sqrt{25 - 16A}}{8}$이다.\n주어진 해와 비교하면 $B = 5$, $25 - 16A = 57 \\implies -16A = 32 \\implies A = -2$이다.\n따라서 $A + B = -2 + 5 = 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식과 주어진 해를 비교해 $A, B$를 구하고 합하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$B=5$와 $25-16A=57$을 비교해 $A=-2$를 구한다.",
    "decisiveStep": "$A+B=-2+5=3$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "근의 공식 A+B"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x^2-5x+A=0"
          }
        ],
        "goal": [
          {
            "term": "A+B"
          }
        ],
        "method": [
          {
            "term": "근의공식비교"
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
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "직사각형 넓이 인수분해와 둘레의 길이",
    "category": "인수분해",
    "tags": [
      "서술형",
      "크로스 인수분해",
      "둘레"
    ],
    "content": "다음 그림과 같이 넓이가 $8x^2 + 22xy + 15y^2$인 직사각형 모양의 액자가 있다. 이 액자의 가로의 길이가 $4x + 5y$일 때, 둘레의 길이를 구하는 과정을 서술하시오. [6점]<br>(다항식 인수분해: 3점, 세로의 길이: 1점, 둘레의 길이: 2점)",
    "choices": [],
    "answer": "$12x + 16y$",
    "solution": "$8x^2 + 22xy + 15y^2 = (4x + 5y)(2x + 3y)$이다.\n가로의 길이가 $4x + 5y$이므로 세로의 길이는 $2x + 3y$이다.\n따라서 직사각형의 둘레의 길이는 $2\\{(4x + 5y) + (2x + 3y)\\} = 2(6x + 8y) = 12x + 16y$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "rectangle_area_polynomial_perimeter",
      "description": "넓이 8x^2+22xy+15y^2, 가로 4x+5y가 표시된 직사각형 액자 도형",
      "labels": [
        "4x+5y",
        "8x^2+22xy+15y^2"
      ],
      "reason": "넓이 다항식이 표기된 직사각형 액자 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식을 인수분해해 세로 길이를 구하고 둘레의 길이를 계산하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$8x^2+22xy+15y^2=(4x+5y)(2x+3y)$로 세로를 구한 뒤 $2(\\text{가로}+\\text{세로})$를 계산한다.",
    "decisiveStep": "둘레 공식에서 $2$배를 빠뜨리지 않고 $12x+16y$를 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "직사각형 둘레 서술형"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "넓이8x^2+22xy+15y^2"
          },
          {
            "term": "가로4x+5y"
          }
        ],
        "goal": [
          {
            "term": "둘레길이"
          }
        ],
        "method": [
          {
            "term": "인수분해·둘레"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/24_왕운중_1학기_기말_중3_유사2/q21-problem.svg",
    "problemPlanRef": "archive/exams/similar/middle/m3/1final/24_왕운중_1학기_기말_중3_유사2_plans/q21-problem.plan.json"
  },
  {
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "연쇄 이차방정식에서 두 상수 구하기",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "근 대입",
      "연쇄 풀이"
    ],
    "content": "이차방정식 $x^2 - 2px - 9 = 0$의 한 근이 $x = -1$이고 다른 한 근은 이차방정식 $x^2 + (q - 3)x + 3q = 0$의 근일 때, 상수 $p, q$의 값을 구하는 과정을 서술하시오. [7점]<br>($p$ 구하는 과정: 2점, 다른 한 근 구하는 과정: 3점, $q$ 구하는 과정: 2점)",
    "choices": [],
    "answer": "$p = 4$, $q = -\\dfrac{9}{2}$",
    "solution": "$x = -1$을 $x^2 - 2px - 9 = 0$에 대입하면 $1 + 2p - 9 = 0 \\implies 2p = 8 \\implies p = 4$이다.\n$x^2 - 8x - 9 = (x + 1)(x - 9) = 0$이므로 다른 한 근은 $x = 9$이다.\n$x = 9$를 $x^2 + (q - 3)x + 3q = 0$에 대입하면\n$81 + 9(q - 3) + 3q = 0 \\implies 81 + 9q - 27 + 3q = 0 \\implies 12q = -54 \\implies q = -\\dfrac{9}{2}$\n따라서 $p = 4$, $q = -\\dfrac{9}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 방정식의 다른 근을 구해 두 번째 방정식에 대입하여 분수 계수 $q$까지 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$x=-1$ 대입으로 $p=4$, 인수분해로 $x=9$를 구해 두 번째 방정식에 대입한다.",
    "decisiveStep": "$12q=-54$를 약분해 $q=-\\frac{9}{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "연쇄 근 대입 서술형"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "한근-1"
          }
        ],
        "goal": [
          {
            "term": "p,q"
          }
        ],
        "method": [
          {
            "term": "근대입·인수분해"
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
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "나이의 제곱의 합 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "나이 활용"
    ],
    "content": "민지는 동생 지민이보다 $5$살이 더 많다. 두 사람의 나이를 각각 제곱하여 더한 값이 $157$일 때, 민지의 나이를 구하는 과정을 서술하시오. [7점]<br>(미지수 정하기: 1점, 식 세우기: 2점, 방정식 풀기: 3점, 문제에 맞는 답 쓰기: 1점)",
    "choices": [],
    "answer": "$11$살",
    "solution": "지민이의 나이를 $x$살 $(x > 0)$이라 하면 민지의 나이는 $(x + 5)$살이다.\n두 사람의 나이의 제곱의 합이 $157$이므로\n$x^2 + (x + 5)^2 = 157 \\implies 2x^2 + 10x + 25 = 157$\n$2x^2 + 10x - 132 = 0 \\implies x^2 + 5x - 66 = 0 \\implies (x - 6)(x + 11) = 0$\n$x > 0$이므로 지민이의 나이는 $x = 6$살이다.\n따라서 민지의 나이는 $6 + 5 = 11$살이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나이 제곱의 합 방정식을 세워 동생 나이를 구한 뒤 민지 나이까지 구하는 서술형 활용 문항이다.",
    "level": "중",
    "primaryMethod": "지민이 나이를 $x$로 놓고 $x^2+(x+5)^2=157$을 풀어 $x=6$을 구한 뒤 $x+5$를 계산한다.",
    "decisiveStep": "동생 나이 $6$살이 아니라 민지 나이 $11$살을 최종 답으로 쓰는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "나이 제곱 합 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_24_WW_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "5살차이"
          },
          {
            "term": "제곱합157"
          }
        ],
        "goal": [
          {
            "term": "민지나이"
          }
        ],
        "method": [
          {
            "term": "이차방정식활용"
          }
        ],
        "condition": [
          {
            "term": "x>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
