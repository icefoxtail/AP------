/* 2017학년도 대구교동중 중3 1학기 중간 발전형 유사시험지 (유사2) */
window.examTitle = "17_대구교동중_1학기_중간_중3_유사2";
window.examDisplayTitle = "17_대구교동중_1학기_중간_중3_유사2";
window.examMeta = {
  stem: "17_대구교동중_1학기_중간_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1mid/17_대구교동중_1학기_중간_중3_수학.js",
  examFolder: "1mid",
  grade: "중3",
  curriculum: "2009",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 21,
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 11과 11의 제곱근의 차이 구별",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의뜻",
      "개념구별"
    ],
    "content": "다음 중 그 값이 나머지 넷과 다른 하나는? [3점]",
    "choices": [
      "$11$의 제곱근",
      "제곱근 $11$",
      "$\\sqrt{11}$ 또는 $-\\sqrt{11}$",
      "제곱하여 $11$이 되는 수",
      "$x^2 = 11$을 만족시키는 $x$"
    ],
    "answer": "②",
    "solution": "$11$의 제곱근, $\\sqrt{11}$ 또는 $-\\sqrt{11}$, 제곱하여 $11$이 되는 수, $x^2 = 11$을 만족시키는 $x$는 모두 $\\pm\\sqrt{11}$이다.\n반면 제곱근 $11$은 양의 제곱근인 $\\sqrt{11}$ 하나뿐이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "'제곱근 $11$'과 '$11$의 제곱근'의 의미 차이를 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 표현이 나타내는 수의 개수($1$개 vs $2$개)를 비교한다.",
    "decisiveStep": "제곱근 $11$만 $\\sqrt{11}$ 하나임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_PHRASE_DIFF",
      "templateKey": null,
      "why": "제곱근 표현 구별"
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
            "term": "제곱근표현"
          }
        ],
        "goal": [
          {
            "term": "다른값"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "무리수·제곱근·대소 관계 참인 명제 고르기",
    "category": "제곱근과 실수",
    "tags": [
      "실수의성질",
      "모두고르기"
    ],
    "content": "다음 &lt;보기&gt;의 설명 중 옳은 것만을 있는 대로 고른 것은? [3점]<div class='box'>ㄱ. $\\sqrt{12}$는 무리수이다.<br>ㄴ. $0$의 제곱근은 없다.<br>ㄷ. 무한소수는 모두 무리수이다.<br>ㄹ. $-\\sqrt{5}$는 $-3$보다 크다.<br>ㅁ. 양수의 제곱근은 모두 무리수이다.</div>",
    "choices": [
      "ㄱ",
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄹ, ㅁ",
      "ㄱ, ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\sqrt{12} = 2\\sqrt{3}$이므로 무리수이다. (참)\nㄴ. $0$의 제곱근은 $0$이다. (거짓)\nㄷ. 순환소수는 무한소수이지만 유리수이다. (거짓)\nㄹ. $-\\sqrt{5} > -\\sqrt{9} = -3$이다. (참)\nㅁ. $4$의 제곱근은 $\\pm 2$로 유리수이다. (거짓)\n따라서 옳은 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱근과 무리수의 기본 개념과 반례를 확인하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "반례가 있는 명제 ㄴ, ㄷ, ㅁ을 제외한다.",
    "decisiveStep": "ㄱ, ㄹ이 참임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_PROP_SELECT",
      "templateKey": null,
      "why": "실수 성질 명제 판별"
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
            "term": "실수명제"
          }
        ],
        "goal": [
          {
            "term": "옳은명제"
          }
        ],
        "method": [
          {
            "term": "실수의성질"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 제곱 성질 바른 계산 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "제곱근의성질",
      "정오판별"
    ],
    "content": "다음 근호의 계산 중 옳은 것은? [3점]",
    "choices": [
      "$\\sqrt{15^2} = -15$",
      "$(\\sqrt{0.7})^2 = 0.7$",
      "$-\\sqrt{(-6)^2} = 6$",
      "$-\\sqrt{0.5^2} = -0.25$",
      "$\\sqrt{(-4)^2} = -4$"
    ],
    "answer": "②",
    "solution": "$\\sqrt{15^2} = 15$, $-\\sqrt{(-6)^2} = -6$, $-\\sqrt{0.5^2} = -0.5$, $\\sqrt{(-4)^2} = 4$이므로 모두 옳지 않다.\n$(\\sqrt{0.7})^2 = 0.7$은 옳다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(\\sqrt{a})^2 = a$와 $\\sqrt{a^2} = |a|$의 부호 처리를 구별하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "근호 안 제곱의 부호와 근호 밖 부호를 정확히 적용한다.",
    "decisiveStep": "$(\\sqrt{0.7})^2 = 0.7$이 옳음을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_PROP_TRUE",
      "templateKey": null,
      "why": "제곱근 성질 참 판별"
    },
    "crossConceptKeys": [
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
            "term": "옳은계산"
          }
        ],
        "method": [
          {
            "term": "제곱근의성질"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "일차식 형태 제곱근이 자연수가 되는 모든 자연수의 합",
    "category": "제곱근과 실수",
    "tags": [
      "제곱수만들기",
      "소인수분해",
      "자연수합"
    ],
    "content": "$\\sqrt{432 - 12n}$이 자연수가 되도록 하는 모든 자연수 $n$의 값의 합은? [4점]",
    "choices": [
      "$33$",
      "$57$",
      "$66$",
      "$69$",
      "$72$"
    ],
    "answer": "③",
    "solution": "$432 - 12n = 12(36 - n) = 2^2 \\times 3(36 - n)$이 자연수의 제곱이 되려면 $36 - n = 3k^2$ ($k$는 자연수) 꼴이어야 한다.\n$n \\ge 1$이므로 $3k^2 < 36 \\implies k^2 < 12$이고, 가능한 $k$는 $1, 2, 3$이다.\n• $k = 1 \\implies 36 - n = 3 \\implies n = 33$\n• $k = 2 \\implies 36 - n = 12 \\implies n = 24$\n• $k = 3 \\implies 36 - n = 27 \\implies n = 9$\n따라서 모든 자연수 $n$의 값의 합은 $33 + 24 + 9 = 66$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$12(36-n)$으로 묶어 소인수분해한 뒤 $36-n=3k^2$ 조건을 만족하는 모든 자연수 $n$을 합산하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$12 = 2^2 \\times 3$으로 묶어 $36 - n = 3k^2$ 꼴을 세운다.",
    "decisiveStep": "$33 + 24 + 9 = 66$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_LIN_SQRT_NAT_SUM",
      "templateKey": null,
      "why": "일차식 제곱근 자연수 합"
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
            "term": "일차식제곱근"
          }
        ],
        "goal": [
          {
            "term": "자연수합"
          }
        ],
        "method": [
          {
            "term": "공통인수소인수분해"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_COMPARISON",
    "conceptClusterKey": "두 실수의 대소 비교 오류 판별",
    "category": "제곱근과 실수",
    "tags": [
      "실수의대소",
      "오류판별"
    ],
    "content": "다음 중 두 실수의 대소를 비교한 것으로 옳지 않은 것은? [3점]",
    "choices": [
      "$\\sqrt{50} > \\sqrt{42}$",
      "$-\\sqrt{11} < -\\sqrt{8}$",
      "$\\sqrt{\\frac{1}{2}} > \\frac{1}{2}$",
      "$\\sqrt{3} + 2 < \\sqrt{3} + 3$",
      "$\\sqrt{17} < 4$"
    ],
    "answer": "⑤",
    "solution": "$4 = \\sqrt{16} < \\sqrt{17}$이므로 $\\sqrt{17} < 4$는 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수와 제곱근의 크기를 근호 안의 수로 비교하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$4 = \\sqrt{16}$과 $\\sqrt{17}$을 비교한다.",
    "decisiveStep": "$\\sqrt{17} > \\sqrt{16} = 4$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_REAL_INEQ_FALSE",
      "templateKey": null,
      "why": "실수 대소 오류 판별"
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
            "term": "실수쌍"
          }
        ],
        "goal": [
          {
            "term": "오류부등식"
          }
        ],
        "method": [
          {
            "term": "대소비교"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "제곱근의 곱셈·나눗셈 계산 결과 오류 판별",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "제곱근곱셈",
      "제곱근나눗셈",
      "오류판별"
    ],
    "content": "다음 중 계산 결과가 옳지 않은 것은? [3점]",
    "choices": [
      "$\\sqrt{48} \\div \\sqrt{12} = 4$",
      "$\\sqrt{6} \\times 3\\sqrt{6} = 18$",
      "$\\sqrt{\\frac{15}{7}} \\times \\sqrt{\\frac{21}{5}} = 3$",
      "$4\\sqrt{3} \\times \\sqrt{12} = 24$",
      "$\\frac{\\sqrt{54}}{\\sqrt{6}} = 3$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{48} \\div \\sqrt{12} = \\sqrt{\\frac{48}{12}} = \\sqrt{4} = 2 \\ne 4$이므로 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안끼리 나눈 값 $\\sqrt{4}$에 다시 근호를 씌우는 것을 빠뜨린 오류를 찾는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$\\sqrt{48} \\div \\sqrt{12} = \\sqrt{4}$로 계산한다.",
    "decisiveStep": "$\\sqrt{4} = 2 \\ne 4$임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_OP_FALSE",
      "templateKey": null,
      "why": "제곱근 연산 오류"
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
            "term": "곱셈나눗셈"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "켤레 무리수 분수의 유리화 및 차 계산",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "분모의유리화",
      "뺄셈"
    ],
    "content": "$\\frac{1}{\\sqrt{5} - 2} - \\frac{1}{\\sqrt{5} + 2}$를 계산하면? [3점]",
    "choices": [
      "$-4$",
      "$0$",
      "$2\\sqrt{5}$",
      "$4$",
      "$2\\sqrt{5} - 4$"
    ],
    "answer": "④",
    "solution": "$\\frac{1}{\\sqrt{5} - 2} = \\sqrt{5} + 2$, $\\frac{1}{\\sqrt{5} + 2} = \\sqrt{5} - 2$이므로\n$(\\sqrt{5} + 2) - (\\sqrt{5} - 2) = 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모가 $5-4=1$이 되는 두 켤레 분수를 유리화하여 빼는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 분수를 유리화하거나 통분하여 뺀다.",
    "decisiveStep": "$(\\sqrt{5} + 2) - (\\sqrt{5} - 2) = 4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CONJ_FRAC_DIFF",
      "templateKey": null,
      "why": "켤레 분수 차 계산"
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
            "term": "켤레분수"
          }
        ],
        "goal": [
          {
            "term": "차"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "무리수 식이 유리수가 되기 위한 상수 조건",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "유리수될조건",
      "분배법칙"
    ],
    "content": "$\\frac{a}{\\sqrt{3}}(\\sqrt{27} - 3) + \\sqrt{72}\\left(\\frac{1}{\\sqrt{6}} - \\frac{1}{\\sqrt{2}}\\right)$이 유리수가 되도록 하는 유리수 $a$의 값은? [3점]",
    "choices": [
      "$2$",
      "$1$",
      "$-1$",
      "$-2$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "주어진 식을 전개하여 정리하면\n$\\frac{a}{\\sqrt{3}}(3\\sqrt{3} - 3) + 6\\sqrt{2}\\left(\\frac{1}{\\sqrt{6}} - \\frac{1}{\\sqrt{2}}\\right) = (3a - a\\sqrt{3}) + (2\\sqrt{3} - 6) = (3a - 6) + (2 - a)\\sqrt{3}$이다.\n이 식이 유리수가 되려면 $\\sqrt{3}$의 계수가 $0$이어야 하므로 $2 - a = 0 \\implies a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분배법칙과 약분·유리화를 거쳐 $(3a-6)+(2-a)\\sqrt{3}$ 꼴로 정리해 $a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "식을 전개해 유리수 부분과 $\\sqrt{3}$ 부분으로 묶고 무리수 계수를 $0$으로 놓는다.",
    "decisiveStep": "$2 - a = 0 \\implies a = 2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RATIONAL_COND_COEFF",
      "templateKey": null,
      "why": "유리수 될 조건 계수"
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
            "term": "무리수식"
          }
        ],
        "goal": [
          {
            "term": "유리수계수"
          }
        ],
        "method": [
          {
            "term": "무리수계수0"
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
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "합차공식을 이용한 기본 이차식 인수분해",
    "category": "인수분해",
    "tags": [
      "합차공식",
      "인수분해"
    ],
    "content": "$9x^2 - 16$을 인수분해하면? [3점]",
    "choices": [
      "$(3x - 4)^2$",
      "$(3x + 4)(3x - 4)$",
      "$(3x + 4)^2$",
      "$(9x + 16)(9x - 16)$",
      "$(4x + 3)(4x - 3)$"
    ],
    "answer": "②",
    "solution": "$9x^2 - 16 = (3x)^2 - 4^2 = (3x + 4)(3x - 4)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합차공식 $A^2 - B^2 = (A+B)(A-B)$을 바로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(3x)^2 - 4^2$ 꼴에 합차공식을 적용한다.",
    "decisiveStep": "$(3x + 4)(3x - 4)$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_DIFF_SQ_BASIC",
      "templateKey": null,
      "why": "합차공식 기본"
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
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "인수분해"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3,
    "score": 3,
    "questionType": "객관식",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "완전제곱식이 되도록 하는 상수항 구하기",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "$9x^2 - 30x + a$가 완전제곱식이 될 때, 상수 $a$의 값은? [3점]",
    "choices": [
      "$5$",
      "$15$",
      "$20$",
      "$25$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$9x^2 - 30x + a = (3x - 5)^2 = 9x^2 - 30x + 25$이므로 $a = 25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수 $-30 = -2 \\times 3 \\times 5$로부터 상수항 $5^2 = 25$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(3x - k)^2$의 일차항 계수 $-6k = -30$에서 $k = 5$를 구한다.",
    "decisiveStep": "$a = 5^2 = 25$를 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_PERFECT_SQ_CONST_A",
      "templateKey": null,
      "why": "완전제곱식 상수항"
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
            "term": "이차식"
          }
        ],
        "goal": [
          {
            "term": "상수항"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "대수 타일 합으로 만든 직사각형의 둘레 구하기",
    "category": "인수분해",
    "tags": [
      "대수타일",
      "도형둘레"
    ],
    "content": "윗줄에 한 변이 $x$인 정사각형 두 개와 가로 $1$, 세로 $x$인 직사각형 세 개를 나란히 놓는다. 아랫줄에 가로 $x$, 세로 $1$인 직사각형 두 개와 단위 정사각형 세 개를 나란히 놓는다. 이 두 줄을 위아래로 붙인 직사각형의 둘레의 길이는? [3점]",
    "choices": [
      "$3x + 4$",
      "$6x + 4$",
      "$4x + 8$",
      "$6x + 8$",
      "$2x^2 + 5x + 3$"
    ],
    "answer": "④",
    "solution": "두 줄의 가로 길이는 각각 $2x+3$이고 세로 길이의 합은 $x+1$이다. 따라서 둘레의 길이는 $2(2x+3+x+1)=6x+8$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "x² 타일 2개, x 타일 5개, 1 타일 3개 도형 제시 작도",
      "spec": "x², x, 1 타일 구성 표기."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "neededCapability": "직사각형 가로 2x+3, 세로 x+1 표시 도식",
      "spec": "가로 2x+3, 세로 x+1 표기."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "타일 넓이의 합 $2x^2+5x+3$을 인수분해해 변의 길이를 찾고 둘레를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2x^2 + 5x + 3 = (2x + 3)(x + 1)$로 인수분해한다.",
    "decisiveStep": "$2(3x + 4) = 6x + 8$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_ALGEBRA_TILE_PERIM",
      "templateKey": null,
      "why": "대수 타일 직사각형 둘레"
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
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대수타일"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "분모 유리화 후 근호 소거 변형을 이용한 이차식의 값",
    "category": "다항식의 곱셈",
    "tags": [
      "분모의유리화",
      "식의값"
    ],
    "content": "$a = \\frac{4}{\\sqrt{3} + 1}$일 때, $a^2 + 4a - 7$의 값은? [4점]",
    "choices": [
      "$-7$",
      "$-4$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "$a = \\frac{4(\\sqrt{3} - 1)}{(\\sqrt{3} + 1)(\\sqrt{3} - 1)} = \\frac{4(\\sqrt{3} - 1)}{2} = 2\\sqrt{3} - 2$이다.\n$a + 2 = 2\\sqrt{3}$의 양변을 제곱하면 $a^2 + 4a + 4 = 12 \\implies a^2 + 4a = 8$이다.\n따라서 $a^2 + 4a - 7 = 8 - 7 = 1$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분모를 유리화한 뒤 유리수 $2$를 이항·제곱하여 $a^2+4a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$a + 2 = 2\\sqrt{3}$을 제곱하여 $a^2 + 4a = 8$을 구한다.",
    "decisiveStep": "$8 - 7 = 1$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RAT_QUAD_EVAL",
      "templateKey": null,
      "why": "유리화 후 이차식 값"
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
            "term": "무리수분수"
          }
        ],
        "goal": [
          {
            "term": "이차식의값"
          }
        ],
        "method": [
          {
            "term": "이항후제곱"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "구간 조건에서 계수 있는 완전제곱식 제곱근 정리",
    "category": "제곱근과 실수",
    "tags": [
      "완전제곱식",
      "절댓값"
    ],
    "content": "$-2 < x \\le 4$일 때, $\\sqrt{x^2 - 8x + 16} - \\sqrt{9x^2 + 36x + 36}$을 간단히 하면? [4점]",
    "choices": [
      "$-4x - 2$",
      "$-2x - 10$",
      "$4x + 2$",
      "$2x + 10$",
      "$-4x + 10$"
    ],
    "answer": "①",
    "solution": "$\\sqrt{x^2 - 8x + 16} - \\sqrt{9x^2 + 36x + 36} = \\sqrt{(x - 4)^2} - \\sqrt{(3x + 6)^2} = |x - 4| - |3x + 6|$이다.\n$-2 < x \\le 4$이므로 $x - 4 \\le 0$, $3x + 6 > 0$이다.\n따라서 $(4 - x) - (3x + 6) = -4x - 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x=4$를 포함하는 구간 $-2 < x \\le 4$에서 $|x-4| = 4-x$와 $|3x+6| = 3x+6$을 정리하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-4)^2$, $(3x+6)^2$으로 인수분해하고 부호를 판별한다.",
    "decisiveStep": "$(4 - x) - (3x + 6) = -4x - 2$를 얻는 단계.",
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
            "term": "절댓값"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "이차식 인수분해 항등식에서 두 미정계수 곱",
    "category": "인수분해",
    "tags": [
      "이차식인수분해",
      "미정계수"
    ],
    "content": "$3x^2 + ax - 20$이 $(3x + 4)(x - b)$로 인수분해될 때, 상수 $a, b$에 대하여 $ab$의 값은? [3점]",
    "choices": [
      "$55$",
      "$35$",
      "$-35$",
      "$-45$",
      "$-55$"
    ],
    "answer": "⑤",
    "solution": "$(3x + 4)(x - b) = 3x^2 + (4 - 3b)x - 4b = 3x^2 + ax - 20$이므로\n$-4b = -20 \\implies b = 5$이고 $a = 4 - 3 \\times 5 = -11$이다.\n따라서 $ab = -11 \\times 5 = -55$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상수항 비교로 $b$를 구한 뒤 일차항 계수 $a$를 찾아 곱하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(3x + 4)(x - b)$를 전개해 상수항과 일차항 계수를 비교한다.",
    "decisiveStep": "$b = 5, a = -11$에서 $ab = -55$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUAD_FACTOR_AB_PROD",
      "templateKey": null,
      "why": "인수분해 미정계수 곱"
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
            "term": "인수분해등식"
          }
        ],
        "goal": [
          {
            "term": "계수곱"
          }
        ],
        "method": [
          {
            "term": "전개비교"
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
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-POLYNOMIAL_MULTIPLICATION",
    "conceptClusterKey": "연속 합차공식을 이용한 3의 거듭제곱 식 계산",
    "category": "다항식의 곱셈",
    "tags": [
      "합차공식",
      "거듭제곱"
    ],
    "content": "$1 + 8(3^2 + 1)(3^4 + 1)(3^8 + 1)(3^{16} + 1) = a$일 때, $a$의 값은? [5점]",
    "choices": [
      "$3^{16}$",
      "$3^{32} - 1$",
      "$3^{32}$",
      "$3^{32} + 1$",
      "$3^{16} + 1$"
    ],
    "answer": "③",
    "solution": "$8 = 3^2 - 1$임을 이용하여 합차 공식을 연쇄적으로 적용하면\n$a = 1 + (3^2 - 1)(3^2 + 1)(3^4 + 1)(3^8 + 1)(3^{16} + 1)$\n$= 1 + (3^4 - 1)(3^4 + 1)(3^8 + 1)(3^{16} + 1)$\n$= 1 + (3^8 - 1)(3^8 + 1)(3^{16} + 1) = 1 + (3^{16} - 1)(3^{16} + 1) = 1 + (3^{32} - 1) = 3^{32}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$8 = 3^2 - 1$임을 포착해 연속 합차공식을 적용하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$8$을 $3^2 - 1$로 바꾸어 연쇄적으로 합차공식을 적용한다.",
    "decisiveStep": "$1 + (3^{32} - 1) = 3^{32}$를 얻는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "다항식의 곱셈",
      "l4": "곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_CHAIN_POW_DIFF_SQ",
      "templateKey": null,
      "why": "연속 합차공식 거듭제곱"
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
            "term": "거듭제곱식"
          }
        ],
        "goal": [
          {
            "term": "식의값"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 6,
    "score": 6,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근 근삿값 문자를 이용한 소수점 이동 표현",
    "category": "제곱근과 실수",
    "tags": [
      "소수점이동",
      "문자표현"
    ],
    "content": "[서술형 1] $\\sqrt{5.2} = a$, $\\sqrt{52} = b$일 때, $\\sqrt{520}$과 $\\sqrt{0.052}$를 각각 $a$ 또는 $b$를 사용하여 나타내시오. (각 3점) [총 6점]",
    "choices": [],
    "answer": "$\\sqrt{520} = 10a$, $\\sqrt{0.052} = \\frac{a}{10}$ (또는 $0.1a$)",
    "solution": "$\\sqrt{520} = \\sqrt{5.2 \\times 100} = 10\\sqrt{5.2} = 10a$이다.\n$\\sqrt{0.052} = \\sqrt{\\frac{5.2}{100}} = \\frac{\\sqrt{5.2}}{10} = \\frac{a}{10}$ (또는 $0.1a$)이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "소수점을 $2$칸씩 이동시켜 $a=\\sqrt{5.2}$를 이용해 표현하는 기본 서술형이다.",
    "level": "하",
    "primaryMethod": "$100$을 곱하거나 나누어 $\\sqrt{5.2}$로 변형한다.",
    "decisiveStep": "$10a$와 $\\frac{a}{10}$을 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근",
      "l4": "제곱근의 뜻과 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SQRT_SHIFT_EXPR_AB",
      "templateKey": null,
      "why": "제곱근 소수점 이동 문자 표현"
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
            "term": "두제곱근"
          }
        ],
        "goal": [
          {
            "term": "문자표현"
          }
        ],
        "method": [
          {
            "term": "소수점이동"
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
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "두 무리수 사이의 무리수 여러 개 찾기",
    "category": "제곱근과 실수",
    "tags": [
      "무리수찾기",
      "실수의조밀성"
    ],
    "content": "[서술형 2] 두 수 $\\sqrt{13}$과 $\\sqrt{15}$ 사이에 있는 무리수를 $5$개 쓰시오. [5점]",
    "choices": [],
    "answer": "$\\sqrt{13.1},\\; \\sqrt{13.2},\\; \\sqrt{13.3},\\; \\sqrt{13.4},\\; \\sqrt{13.5}$ (예시, 답은 여러 가지)",
    "solution": "$13 < x < 15$인 유리수 $x$ 중 제곱수가 아닌 수를 택해 근호를 씌우면 모두 $\\sqrt{13}$과 $\\sqrt{15}$ 사이의 무리수가 된다.\n따라서 $\\sqrt{13.1},\\; \\sqrt{13.2},\\; \\sqrt{13.3},\\; \\sqrt{13.4},\\; \\sqrt{13.5}$ 등이 조건을 만족한다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 무리수 사이에 무수히 많은 무리수가 존재함을 구체적 예시로 확인하는 기본 서술형이다.",
    "level": "하",
    "primaryMethod": "$13$과 $15$ 사이의 제곱수가 아닌 수에 근호를 씌운다.",
    "decisiveStep": "$5$개의 무리수를 제시하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_IRRATIONAL_BETWEEN_TWO",
      "templateKey": null,
      "why": "두 수 사이 무리수 찾기"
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
            "term": "두무리수"
          }
        ],
        "goal": [
          {
            "term": "사이무리수"
          }
        ],
        "method": [
          {
            "term": "근호표현"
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
    "solutionImage": "assets/images/17_대구교동중_1학기_중간_중3_유사2/q18-solution.svg",
    "solutionImageAlt": "기준값 -2에서 두 점까지의 거리가 각각 제곱근 5로 같다.",
    "solutionImageScale": 100,
    "solutionImageCaption": "기준값 -2에서 두 점까지의 거리가 각각 제곱근 5로 같다.",
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 10,
    "score": 10,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "수직선 위 대칭인 두 무리수 점의 위치 설명과 거리 구하기",
    "category": "제곱근과 실수",
    "tags": [
      "수직선",
      "두점거리"
    ],
    "content": "[서술형 3] 수직선 위에 $-2 + \\sqrt{5}$, $-2 - \\sqrt{5}$에 대응하는 점을 각각 $P, Q$라 할 때, 점 $P, Q$의 수직선 위 위치를 설명하고 선분 $PQ$의 길이를 구하시오. [10점]",
    "choices": [],
    "answer": "점 $P$는 $-2$에서 오른쪽으로 $\\sqrt{5}$만큼, 점 $Q$는 $-2$에서 왼쪽으로 $\\sqrt{5}$만큼 떨어진 점이며, $\\overline{PQ} = 2\\sqrt{5}$",
    "solution": "가로 $2$, 세로 $1$인 직사각형의 대각선의 길이는 $\\sqrt{2^2 + 1^2} = \\sqrt{5}$이다.\n따라서 점 $P(-2 + \\sqrt{5})$는 기준점 $-2$에서 오른쪽으로 $\\sqrt{5}$만큼 떨어진 점이고,\n점 $Q(-2 - \\sqrt{5})$는 기준점 $-2$에서 왼쪽으로 $\\sqrt{5}$만큼 떨어진 점이다.\n선분 $PQ$의 길이는 $(-2 + \\sqrt{5}) - (-2 - \\sqrt{5}) = 2\\sqrt{5}$이다.",
    "questionPlan": {
      "mode": "NONE",
      "reason": "문제 그림을 생략하여 학생이 P, Q의 위치를 직접 설명하도록 한다."
    },
    "solutionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/17_대구교동중_1학기_중간_중3_유사2/q18-solution.plan.json"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 기준점 $-2$에서 양방향으로 $\\sqrt{5}$만큼 떨어진 두 점의 위치와 거리를 구하는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "기준점 $-2$와 대각선 반지름 $\\sqrt{5}$를 밝혀 위치를 설명하고 두 좌표의 차를 구한다.",
    "decisiveStep": "$\\overline{PQ} = 2\\sqrt{5}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "무리수와 실수",
      "l4": "실수의 대소 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_SYM_SURD_POINTS_DIST",
      "templateKey": null,
      "why": "대칭 무리수 점 위치와 거리"
    },
    "crossConceptKeys": [],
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
            "term": "두무리수점"
          }
        ],
        "goal": [
          {
            "term": "위치와거리"
          }
        ],
        "method": [
          {
            "term": "수직선작도"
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
    "solutionImage": "assets/images/17_대구교동중_1학기_중간_중3_유사2/q19-solution.svg",
    "solutionImageAlt": "세 정사각형의 변 길이를 각각 구한 뒤 계단의 바깥 테두리만 더한다.",
    "solutionImageScale": 100,
    "solutionImageCaption": "세 정사각형의 변 길이를 각각 구한 뒤 계단의 바깥 테두리만 더한다.",
    "image": "assets/images/17_대구교동중_1학기_중간_중3_유사2/q19-problem.svg",
    "imageAlt": "세 정사각형이 큰 것부터 A, B, C 순서로 밑변을 맞대어 붙어 있다.",
    "imageScale": 100,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 10,
    "score": 10,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-REAL_NUMBER_OPERATIONS",
    "conceptClusterKey": "넓이가 2배씩 커지는 세 정사각형 계단 도형의 둘레 구하기",
    "category": "근호를 포함한 식의 계산",
    "tags": [
      "정사각형",
      "도형둘레"
    ],
    "content": "[서술형 4] 사각형 $A, B, C$는 모두 정사각형이고, 각 정사각형의 넓이 사이에는 $B$는 $C$의 $2$배, $A$는 $B$의 $2$배인 관계가 있다. $C$의 넓이가 $7$일 때, 세 정사각형을 왼쪽부터 $A,B,C$ 순서로 밑변을 같은 직선에 맞춰 빈틈없이 붙여 만든 계단 모양 도형의 둘레의 길이를 풀이 과정을 상세히 써서 구하시오. [10점]",
    "choices": [],
    "answer": "$10\\sqrt{7} + 2\\sqrt{14}$",
    "solution": "$C$의 넓이가 $7$이므로 $B$의 넓이는 $14$, $A$의 넓이는 $28$이다.\n따라서 세 정사각형의 한 변의 길이는 각각 $A$: $\\sqrt{28} = 2\\sqrt{7}$, $B$: $\\sqrt{14}$, $C$: $\\sqrt{7}$이다.\n이어 붙인 도형의 가로 방향 변들의 길이의 합은 $2(2\\sqrt{7} + \\sqrt{14} + \\sqrt{7}) = 6\\sqrt{7} + 2\\sqrt{14}$이고,\n세로 방향 변들의 길이의 합은 가장 큰 정사각형 $A$의 세로 길이의 $2$배인 $2 \\times 2\\sqrt{7} = 4\\sqrt{7}$이다.\n따라서 전체 둘레의 길이는 $(6\\sqrt{7} + 2\\sqrt{14}) + 4\\sqrt{7} = 10\\sqrt{7} + 2\\sqrt{14}$이다.",
    "questionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/17_대구교동중_1학기_중간_중3_유사2/q19-problem.plan.json"
    },
    "solutionPlan": {
      "status": "RENDERED",
      "plan": "archive/tools/geometry-equation/production/plans/17_대구교동중_1학기_중간_중3_유사2/q19-solution.plan.json"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "넓이 비로부터 세 정사각형의 한 변을 구하고 가로·세로 투영합으로 계단 도형의 둘레를 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "세 정사각형의 한 변을 각각 구한 뒤 가로 변들의 합과 세로 변들의 합으로 나누어 더한다.",
    "decisiveStep": "$(6\\sqrt{7} + 2\\sqrt{14}) + 4\\sqrt{7} = 10\\sqrt{7} + 2\\sqrt{14}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "근호를 포함한 식의 계산",
      "l3": "근호를 포함한 식의 계산",
      "l4": "제곱근의 사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_THREE_SQ_STAIR_PERIM",
      "templateKey": null,
      "why": "세 정사각형 계단 둘레"
    },
    "crossConceptKeys": [],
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
            "term": "세정사각형"
          }
        ],
        "goal": [
          {
            "term": "둘레"
          }
        ],
        "method": [
          {
            "term": "가로세로투영"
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
    "points": 7,
    "score": 7,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "두 이차식의 공통인수 구하기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "이차식인수분해"
    ],
    "content": "[서술형 5] 다음 두 식의 공통인수 중 차수가 양수이고 최고차항의 계수가 $1$인 것을 구하시오. [7점]<br>$x^2 - 5x + 4$, $\\qquad 2x^2 - 5x - 12$",
    "choices": [],
    "answer": "$x - 4$",
    "solution": "$x^2 - 5x + 4 = (x - 4)(x - 1)$이고,\n$2x^2 - 5x - 12 = (2x + 3)(x - 4)$이다.\n따라서 두 식의 공통인수는 $x - 4$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차식을 각각 인수분해해 공통으로 들어 있는 일차 인수를 찾는 중급 서술형이다.",
    "level": "중",
    "primaryMethod": "두 이차식을 각각 두 일차식의 곱으로 인수분해한다.",
    "decisiveStep": "공통인수 $x - 4$를 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_COMMON_FACTOR_TWO",
      "templateKey": null,
      "why": "두 다항식 공통인수"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "두이차식"
          }
        ],
        "goal": [
          {
            "term": "공통인수"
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
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 12,
    "score": 12,
    "questionType": "서술형",
    "layoutTag": "inline",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2009",
    "standardUnitKey": "M3-02",
    "subUnitKey": "M3-02-FACTORIZATION",
    "conceptClusterKey": "항이 4개인 식의 인수분해를 이용한 정수 부정방정식 풀이",
    "category": "인수분해",
    "tags": [
      "부정방정식",
      "항이4개인식"
    ],
    "content": "[서술형 6] 다음 등식의 좌변을 인수분해하고, 정수 $a, b$에 대하여 주어진 등식을 만족하는 순서쌍 $(a, b)$를 모두 구하시오. [12점]<br>$ab - 3a + 2b - 6 = 7$",
    "choices": [],
    "answer": "좌변: $(a + 2)(b - 3)$, 순서쌍: $(-1, 10),\\; (5, 4),\\; (-3, -4),\\; (-9, 2)$",
    "solution": "좌변을 두 항씩 묶어 인수분해하면\n$ab - 3a + 2b - 6 = a(b - 3) + 2(b - 3) = (a + 2)(b - 3)$이다.\n따라서 $(a + 2)(b - 3) = 7$이고 $a, b$가 정수이므로 $(a + 2, b - 3)$은 $(1, 7), (7, 1), (-1, -7), (-7, -1)$이다.\n각각 $a, b$를 구하면\n• $(1, 7) \\implies (-1, 10)$\n• $(7, 1) \\implies (5, 4)$\n• $(-1, -7) \\implies (-3, -4)$\n• $(-7, -1) \\implies (-9, 2)$\n이므로 구하는 순서쌍 $(a, b)$는 $(-1, 10),\\; (5, 4),\\; (-3, -4),\\; (-9, 2)$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항이 $4$개인 좌변을 두 항씩 묶어 인수분해한 뒤 소수 $7$의 정수 약수 쌍을 모두 구하는 발전 서술형이다.",
    "level": "상",
    "primaryMethod": "$(a + 2)(b - 3) = 7$로 인수분해하고 양·음의 약수 쌍 $4$가지를 모두 조사한다.",
    "decisiveStep": "$4$개의 정수 순서쌍 $(-1, 10), (5, 4), (-3, -4), (-9, 2)$를 모두 구하는 단계.",
    "rpm": {
      "majorUnit": "식의 계산",
      "midUnit": "다항식의 곱셈과 인수분해",
      "l3": "인수분해",
      "l4": "인수분해 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FOUR_TERM_INT_PAIRS",
      "templateKey": null,
      "why": "항4개 인수분해 정수 순서쌍"
    },
    "crossConceptKeys": [
      "CC_GROUPING_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "등식"
          },
          {
            "term": "정수조건"
          }
        ],
        "goal": [
          {
            "term": "순서쌍"
          }
        ],
        "method": [
          {
            "term": "두항씩묶기"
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
