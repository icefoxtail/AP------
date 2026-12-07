/* 2025학년도 풍덕중 중3 1학기 기말 발전형 유사시험지 (유사2) */
window.examTitle = "25_풍덕중_1학기_기말_중3_유사2";
window.examDisplayTitle = "25_풍덕중_1학기_기말_중3_유사2";
window.examMeta = {
  stem: "25_풍덕중_1학기_기말_중3_유사2",
  sourceArchiveFile: "original/middle/m3/1final/25_풍덕중_1학기_기말_중3_기출c.js",
  examFolder: "1final",
  grade: "중3",
  curriculum: "2015",
  generationMode: "EXAM_FOLLOWUP",
  difficultyProfile: "SOURCE_BALANCED",
  round: 2,
  questionCount: 25,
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
    "conceptClusterKey": "인수의 뜻과 판별",
    "category": "인수분해",
    "tags": [
      "인수의 뜻",
      "다항식"
    ],
    "content": "다음 중 다항식 $4x(x - 3)(2x + 1)$의 인수가 **아닌** 것은? [3점]",
    "choices": [
      "$x$",
      "$x - 3$",
      "$2x - 1$",
      "$2x^2 - 5x - 3$",
      "$2x(2x + 1)$"
    ],
    "answer": "③",
    "solution": "$4x(x - 3)(2x + 1)$의 인수는 각 일차인수의 곱으로 만들 수 있는 식이다.\n• $(x - 3)(2x + 1) = 2x^2 - 5x - 3$이므로 $2x^2 - 5x - 3$도 인수이다.\n• $2x(2x + 1)$ 역시 $4x(2x + 1)$의 약수이므로 인수이다.\n• $2x - 1$은 인수로 포함되어 있지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱해진 두 인수의 전개식까지 인수로 판별해 인수가 아닌 식을 가려내는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "다항식의 각 인수와 그 곱으로 이루어진 식을 확인한다.",
    "decisiveStep": "$(x-3)(2x+1)=2x^2-5x-3$이 인수임을 알고 $2x-1$을 고르는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_DEFINITION",
      "templateKey": null,
      "why": "인수 아닌 것 찾기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "4x(x-3)(2x+1)"
          }
        ],
        "goal": [
          {
            "term": "인수아닌것"
          }
        ],
        "method": [
          {
            "term": "인수분해구조"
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
    "conceptClusterKey": "인수분해 공식을 이용한 식의 값",
    "category": "인수분해",
    "tags": [
      "인수분해 공식",
      "식의 값"
    ],
    "content": "$x = \\sqrt{6} + 3$, $y = \\sqrt{6} - 3$일 때, 인수분해 공식을 이용하여 $x^2 + 2xy + y^2 - 4$의 값을 구한 것은? [4점]",
    "choices": [
      "$16$",
      "$18$",
      "$24$",
      "$20$",
      "$32$"
    ],
    "answer": "④",
    "solution": "$x^2 + 2xy + y^2 - 4 = (x + y)^2 - 4$이다.\n$x + y = (\\sqrt{6} + 3) + (\\sqrt{6} - 3) = 2\\sqrt{6}$이므로\n$(x + y)^2 - 4 = (2\\sqrt{6})^2 - 4 = 24 - 4 = 20$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식으로 인수분해한 뒤 $x+y$를 대입해 식의 값을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+2xy+y^2-4=(x+y)^2-4$로 변형해 $x+y=2\\sqrt{6}$을 대입한다.",
    "decisiveStep": "$(2\\sqrt{6})^2=24$에서 $4$를 빼 $20$을 얻는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_EVALUATION",
      "templateKey": null,
      "why": "인수분해 식의 값"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x,y무리수"
          }
        ],
        "goal": [
          {
            "term": "식의값"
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
    "conceptClusterKey": "완전제곱식이 될 조건",
    "category": "인수분해",
    "tags": [
      "완전제곱식",
      "미정계수"
    ],
    "content": "다음 중 $16x^2 + 4(k - 2)x + 9$가 완전제곱식이 되기 위한 두 수 $k$의 값 중 가장 큰 값은? [4점]",
    "choices": [
      "$-4$",
      "$4$",
      "$8$",
      "$6$",
      "$10$"
    ],
    "answer": "③",
    "solution": "$16x^2 + 4(k - 2)x + 9 = (4x)^2 + 4(k - 2)x + 3^2$이 완전제곱식이 되려면\n$4(k - 2) = \\pm 2 \\cdot 4 \\cdot 3 = \\pm 24$\n즉 $k - 2 = \\pm 6$이므로 $k = 8$ 또는 $k = -4$이다.\n따라서 가장 큰 값은 $8$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 조건에서 일차항 계수의 $\\pm$ 두 경우를 구해 최댓값을 고르는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$4(k-2)=\\pm 24$에서 두 $k$ 값을 모두 구해 큰 값을 택한다.",
    "decisiveStep": "$k-2=6$에서 최댓값 $k=8$을 고르는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_PERFECT_SQUARE",
      "templateKey": null,
      "why": "완전제곱식 최댓값"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "16x^2+4(k-2)x+9"
          }
        ],
        "goal": [
          {
            "term": "가장큰k"
          }
        ],
        "method": [
          {
            "term": "완전제곱식조건"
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
    "conceptClusterKey": "두 이차식의 공통인수와 계수 구하기",
    "category": "인수분해",
    "tags": [
      "공통인수",
      "크로스 인수분해"
    ],
    "content": "두 이차식 $2x^2 - 7x + p$, $4x^2 + qx - 15$의 공통인 인수가 $x - 3$일 때, 두 수 $p, q$에 대하여 $p - q$의 값은? [4점]",
    "choices": [
      "$-10$",
      "$10$",
      "$-4$",
      "$4$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$2x^2 - 7x + p$가 $x - 3$을 인수로 가지므로 $x = 3$을 대입하면\n$2(9) - 7(3) + p = 0 \\implies 18 - 21 + p = 0 \\implies p = 3$\n$4x^2 + qx - 15$도 $x - 3$을 인수로 가지므로 $x = 3$을 대입하면\n$4(9) + 3q - 15 = 0 \\implies 21 + 3q = 0 \\implies q = -7$\n따라서 $p - q = 3 - (-7) = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통인수 $x-3$으로부터 두 식의 계수를 각각 구해 차 $p-q$를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "두 식을 $(x-3)(2x+a)$, $(x-3)(4x+b)$ 꼴로 비교하거나 $x=3$을 대입해 $p, q$를 구한다.",
    "decisiveStep": "$p=3, q=-7$의 부호에 주의해 $p-q=10$을 구하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_COMMON_FACTOR",
      "templateKey": null,
      "why": "공통인수 계수 차"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "공통인수x-3"
          }
        ],
        "goal": [
          {
            "term": "p-q"
          }
        ],
        "method": [
          {
            "term": "인수계수비교"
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
    "conceptClusterKey": "자연수 조건을 만족하는 크로스 인수분해",
    "category": "인수분해",
    "tags": [
      "크로스 인수분해",
      "자연수 조건"
    ],
    "content": "두 자연수 $a, b$에 대하여 다항식 $3x^2 + 13x + k$가 $(3x + a)(x + b)$로 인수분해되도록 하는 상수 $k$의 값 중 가장 큰 수와 가장 작은 수의 차는? [5점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$14$",
      "$18$"
    ],
    "answer": "③",
    "solution": "$(3x + a)(x + b) = 3x^2 + (a + 3b)x + ab$이므로 $a + 3b = 13$, $k = ab$이다.\n$a, b$는 자연수이므로 가능한 순서쌍 $(b, a)$와 $k = ab$의 값은 다음과 같다.\n• $b = 1, a = 10 \\implies k = 10$\n• $b = 2, a = 7 \\implies k = 14$\n• $b = 3, a = 4 \\implies k = 12$\n• $b = 4, a = 1 \\implies k = 4$\n따라서 가장 큰 수 $14$와 가장 작은 수 $4$의 차는 $14 - 4 = 10$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부정방정식 $a+3b=13$의 자연수 해를 모두 나열해 곱 $ab$의 최댓값과 최솟값의 차를 구하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$a+3b=13$을 만족하는 자연수 순서쌍 $(a, b)$를 모두 구해 $ab$를 비교한다.",
    "decisiveStep": "$k$의 최댓값 $14$와 최솟값 $4$를 정확히 찾아 차 $10$을 계산하는 단계.",
    "rpm": {
      "majorUnit": "다항식의 곱셈과 인수분해",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_FACTORIZATION_CROSS_METHOD",
      "templateKey": null,
      "why": "자연수 조건 인수분해"
    },
    "crossConceptKeys": [
      "CC_CROSS_MULTIPLICATION_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_INTEGER_SOLUTION"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "3x^2+13x+k"
          },
          {
            "term": "자연수a,b"
          }
        ],
        "goal": [
          {
            "term": "최대k-최소k"
          }
        ],
        "method": [
          {
            "term": "자연수순서쌍나열"
          }
        ],
        "condition": [
          {
            "term": "a,b자연수"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "이차방정식의 뜻과 개수",
    "category": "이차방정식",
    "tags": [
      "이차방정식의 뜻",
      "개수 판별"
    ],
    "content": "다음 &lt;보기&gt;에서 $x$에 대한 이차방정식의 개수는? [3점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>ㄱ. $4x^2 - 3x + 2$ &emsp; ㄴ. $(x + 1)(x - 3) = 5$<br>ㄷ. $2x^2 + 3x = 2x^2 - 7$ &emsp; ㄹ. $x(3x - 2) = x^2 + 4$<br>ㅁ. $(x - 2)^2 = x^2 - 4x + 4$</div>",
    "choices": [
      "$1$개",
      "$2$개",
      "$3$개",
      "$4$개",
      "$5$개"
    ],
    "answer": "②",
    "solution": "• ㄱ. 등호가 없으므로 방정식이 아니다.\n• ㄴ. $x^2 - 2x - 8 = 0$ (이차방정식)\n• ㄷ. $3x + 7 = 0$ (일차방정식)\n• ㄹ. $2x^2 - 2x - 4 = 0$ (이차방정식)\n• ㅁ. $0 = 0$ (항등식)\n따라서 이차방정식은 ㄴ, ㄹ의 $2$개이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식·일차방정식·항등식을 제외하고 이차방정식 개수를 세는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "각 식을 좌변으로 이항해 $ax^2+bx+c=0\\;(a\\ne 0)$ 꼴인지 확인한다.",
    "decisiveStep": "ㄴ과 ㄹ만 이차방정식임을 확인해 $2$개를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "이차방정식 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기5개식"
          }
        ],
        "goal": [
          {
            "term": "이차방정식개수"
          }
        ],
        "method": [
          {
            "term": "이항판별"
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
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION",
    "conceptClusterKey": "두 해의 비가 주어질 때 미정계수",
    "category": "이차방정식",
    "tags": [
      "두 해의 비",
      "인수분해"
    ],
    "content": "이차방정식 $x^2 - (a + 6)x + 6a = 0$의 두 해의 비가 $2 : 3$일 때, 모든 수 $a$의 값의 합은? [4점]",
    "choices": [
      "$5$",
      "$13$",
      "$10$",
      "$15$",
      "$36$"
    ],
    "answer": "②",
    "solution": "$x^2 - (a + 6)x + 6a = (x - a)(x - 6) = 0$이므로 두 해는 $x = a$ 또는 $x = 6$이다.\n두 해의 비가 $2 : 3$이므로\n• $a : 6 = 2 : 3 \\implies 3a = 12 \\implies a = 4$\n• $6 : a = 2 : 3 \\implies 2a = 18 \\implies a = 9$\n따라서 모든 $a$의 값의 합은 $4 + 9 = 13$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해로 두 해 $a, 6$을 구한 뒤 비 $2:3$의 두 가지 순서를 모두 따져 $a$의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-a)(x-6)=0$에서 $a:6=2:3$과 $6:a=2:3$ 두 경우를 모두 푼다.",
    "decisiveStep": "두 해의 크기 순서가 정해지지 않았으므로 $a=4, 9$를 모두 구해 합 $13$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "두 해의 비 상수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두해의비2:3"
          }
        ],
        "goal": [
          {
            "term": "모든a의합"
          }
        ],
        "method": [
          {
            "term": "인수분해·비례식"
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
    "conceptClusterKey": "근의 공식과 계수 비교",
    "category": "이차방정식",
    "tags": [
      "근의 공식",
      "미정계수"
    ],
    "content": "이차방정식 $ax^2 + 9x + 3 = 0$의 해가 $x = \\dfrac{-9 \\pm \\sqrt{b}}{10}$일 때, 두 수 $a, b$에 대하여 $b - a$의 값은? [4점]",
    "choices": [
      "$16$",
      "$11$",
      "$14$",
      "$18$",
      "$26$"
    ],
    "answer": "①",
    "solution": "$ax^2 + 9x + 3 = 0$에 근의 공식을 적용하면 $x = \\dfrac{-9 \\pm \\sqrt{81 - 12a}}{2a}$이다.\n주어진 해 $x = \\dfrac{-9 \\pm \\sqrt{b}}{10}$과 비교하면 $2a = 10 \\implies a = 5$이고\n$b = 81 - 12(5) = 81 - 60 = 21$이다.\n따라서 $b - a = 21 - 5 = 16$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식의 분모와 근호 안을 비교해 $a, b$를 구하고 차를 계산하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$2a=10$으로 $a=5$를 구한 뒤 $b=81-12a$를 계산한다.",
    "decisiveStep": "$b=21, a=5$에서 $b-a=16$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_QUADRATIC_FORMULA",
      "templateKey": null,
      "why": "근의 공식 계수 차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "ax^2+9x+3=0"
          }
        ],
        "goal": [
          {
            "term": "b-a"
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
    "conceptClusterKey": "공통근을 갖도록 하는 상수의 합",
    "category": "이차방정식",
    "tags": [
      "공통근",
      "근 대입"
    ],
    "content": "두 이차방정식 $x^2 - 5x + 4 = 0$, $2x^2 + kx + 12 = 0$이 공통인 해를 갖도록 하는 모든 수 $k$의 값의 합은? [4점]",
    "choices": [
      "$-28$",
      "$-22$",
      "$-14$",
      "$-25$",
      "$-11$"
    ],
    "answer": "④",
    "solution": "$x^2 - 5x + 4 = (x - 1)(x - 4) = 0$이므로 해는 $x = 1$ 또는 $x = 4$이다.\n• $x = 1$이 공통해일 때: $2(1)^2 + k(1) + 12 = 0 \\implies k = -14$\n• $x = 4$가 공통해일 때: $2(4)^2 + 4k + 12 = 0 \\implies 4k = -44 \\implies k = -11$\n따라서 모든 $k$의 값의 합은 $-14 + (-11) = -25$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫째 방정식의 두 해를 둘째 방정식에 각각 대입해 가능한 모든 $k$의 합을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$과 $x=4$를 각각 $2x^2+kx+12=0$에 대입해 두 $k$ 값을 구한다.",
    "decisiveStep": "$k=-14$와 $k=-11$을 더해 $-25$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_ROOT_IDENTIFICATION",
      "templateKey": null,
      "why": "공통근 k의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "두이차방정식공통해"
          }
        ],
        "goal": [
          {
            "term": "모든k의합"
          }
        ],
        "method": [
          {
            "term": "인수분해·대입"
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
    "conceptClusterKey": "이차방정식의 한 근과 분수식의 값",
    "category": "이차방정식",
    "tags": [
      "이차방정식 변형",
      "곱셈공식 변형"
    ],
    "content": "이차방정식 $x^2 - 4x - 1 = 0$의 한 해를 $x = p$라 할 때, $p^2 + \\dfrac{1}{p^2}$의 값은? [4점]",
    "choices": [
      "$14$",
      "$16$",
      "$20$",
      "$22$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "$x = p$가 해이므로 $p^2 - 4p - 1 = 0$이다. ($p = 0$은 성립하지 않으므로 $p \\ne 0$)\n양변을 $p$로 나누면 $p - 4 - \\dfrac{1}{p} = 0 \\implies p - \\dfrac{1}{p} = 4$\n따라서 $p^2 + \\dfrac{1}{p^2} = \\left(p - \\dfrac{1}{p}\\right)^2 + 2 = 4^2 + 2 = 18$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "방정식을 $p$로 나눈 뒤 곱셈공식 변형을 한 번 더 적용해 $p^2+\\frac{1}{p^2}$을 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "양변을 $p$로 나눠 $p-\\frac{1}{p}=4$를 구한 뒤 제곱 변형 공식을 적용한다.",
    "decisiveStep": "$(p-\\frac{1}{p})^2+2$에서 $+2$ 부호를 정확히 계산해 $18$을 얻는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_EVALUATION",
      "templateKey": null,
      "why": "분수식 변형 값"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x^2-4x-1=0"
          }
        ],
        "goal": [
          {
            "term": "p^2+1/p^2"
          }
        ],
        "method": [
          {
            "term": "p로나누기·곱셈변형"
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
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-03",
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "직각삼각형 세 변의 길이 활용",
    "category": "이차방정식",
    "tags": [
      "피타고라스 정리",
      "이차방정식 활용"
    ],
    "content": "세 변의 길이가 각각 $x$, $x + 2$, $x + 3$인 삼각형이 직각삼각형일 때, $x$의 값은? (단, $x > 1$) [5점]",
    "choices": [
      "$\\sqrt{6}$",
      "$2\\sqrt{6}$",
      "$1 + \\sqrt{5}$",
      "$2 + \\sqrt{6}$",
      "$1 + \\sqrt{6}$"
    ],
    "answer": "⑤",
    "solution": "가장 긴 변의 길이가 $x + 3$이므로 피타고라스 정리에 의해\n$x^2 + (x + 2)^2 = (x + 3)^2$\n$x^2 + x^2 + 4x + 4 = x^2 + 6x + 9 \\implies x^2 - 2x - 5 = 0$\n근의 공식을 이용하면 $x = 1 \\pm \\sqrt{1 + 5} = 1 \\pm \\sqrt{6}$이다.\n$x > 1$이므로 $x = 1 + \\sqrt{6}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 변의 길이에 피타고라스 정리를 적용해 이차방정식을 세우고 범위 조건에 맞는 무리근을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+(x+2)^2=(x+3)^2$을 정리해 근의 공식으로 푼다.",
    "decisiveStep": "조건 $x>1$에 의해 $1+\\sqrt{6}$만 택하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "직각삼각형 이차방정식"
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "세변x,x+2,x+3"
          }
        ],
        "goal": [
          {
            "term": "x"
          }
        ],
        "method": [
          {
            "term": "피타고라스·근의공식"
          }
        ],
        "condition": [
          {
            "term": "x>1"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_풍덕중_1학기_기말_중3_유사2/q11-solution.svg",
    "solutionImageCaption": "두 직각변 x와 x+2, 빗변 x+3의 위치를 구별한다."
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
    "conceptClusterKey": "이차함수가 되기 위한 계수 조건",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻",
      "계수 조건"
    ],
    "content": "다음 중 함수 $y = (2a + 5)x^2 - 4x + 3$이 $x$에 대한 이차함수가 되기 위한 상수 $a$의 조건은? [3점]",
    "choices": [
      "$a \\ne -\\dfrac{5}{2}$",
      "$a \\ne \\dfrac{5}{2}$",
      "$a \\ne -5$",
      "$a \\ne -\\dfrac{2}{5}$",
      "$a \\ne 0$"
    ],
    "answer": "①",
    "solution": "이차함수가 되려면 $x^2$의 계수가 $0$이 아니어야 하므로 $2a + 5 \\ne 0$, 즉 $a \\ne -\\dfrac{5}{2}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수 $2a+5 \\ne 0$을 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2$의 계수 $2a+5\\ne 0$을 푼다.",
    "decisiveStep": "이항과 나눗셈으로 $a\\ne -\\frac{5}{2}$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "이차함수 계수 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "(2a+5)x^2-4x+3"
          }
        ],
        "goal": [
          {
            "term": "a조건"
          }
        ],
        "method": [
          {
            "term": "이차항계수!=0"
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "문장제 관계식에서 이차함수 판별",
    "category": "이차함수",
    "tags": [
      "이차함수의 뜻",
      "문장제"
    ],
    "content": "다음 &lt;보기&gt; 중 $y$가 $x$에 대한 이차함수인 것만을 있는 대로 고른 것은? [4점]<br><div class='note-box'><div style='text-align:center;font-weight:600;margin-bottom:4px;'>&lt;보기&gt;</div>ㄱ. 한 변의 길이가 $(x + 3)\\text{ cm}$인 정삼각형의 둘레의 길이 $y\\text{ cm}$<br>ㄴ. 윗변이 $x\\text{ cm}$, 아랫변이 $(x + 4)\\text{ cm}$, 높이가 $x\\text{ cm}$인 사다리꼴의 넓이 $y\\text{ cm}^2$<br>ㄷ. 반지름의 길이가 $(x + 1)\\text{ cm}$인 구의 겉넓이 $y\\text{ cm}^2$<br>ㄹ. 시속 $60\\text{ km}$로 $x$시간 동안 달린 거리 $y\\text{ km}$<br>ㅁ. 넓이가 $24\\text{ cm}^2$이고 밑변이 $x\\text{ cm}$인 삼각형의 높이 $y\\text{ cm}$</div>",
    "choices": [
      "ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㅁ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㅁ"
    ],
    "answer": "①",
    "solution": "각 문장을 $x, y$의 관계식으로 나타낸다.\n• ㄱ. $y = 3(x + 3) = 3x + 9$ (일차함수)\n• ㄴ. $y = \\dfrac{1}{2}\\{x + (x + 4)\\} \\cdot x = x^2 + 2x$ (이차함수)\n• ㄷ. $y = 4\\pi(x + 1)^2 = 4\\pi x^2 + 8\\pi x + 4\\pi$ (이차함수)\n• ㄹ. $y = 60x$ (일차함수)\n• ㅁ. $y = \\dfrac{48}{x}$ (반비례 관계)\n따라서 이차함수인 것은 ㄴ, ㄷ이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형·속력 문장제에서 관계식을 세워 이차함수만을 골라내는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "ㄱ~ㅁ의 $y$를 $x$에 대한 식으로 세워 $x^2$항이 있는 다항식을 고른다.",
    "decisiveStep": "구의 겉넓이 $4\\pi(x+1)^2$도 $x$에 대한 이차함수임을 확인하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_DEFINITION",
      "templateKey": null,
      "why": "문장제 이차함수 판별"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "보기5개문장"
          }
        ],
        "goal": [
          {
            "term": "이차함수인것"
          }
        ],
        "method": [
          {
            "term": "관계식작성"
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
    "conceptClusterKey": "이차함수 함숫값 계산",
    "category": "이차함수",
    "tags": [
      "함숫값",
      "일차결합"
    ],
    "content": "이차함수 $f(x) = -2x^2 + 5x + 1$에 대하여 $f(2) - 3f(-1)$의 값은? [4점]",
    "choices": [
      "$-15$",
      "$15$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "④",
    "solution": "$f(2) = -2(2)^2 + 5(2) + 1 = -8 + 10 + 1 = 3$\n$f(-1) = -2(-1)^2 + 5(-1) + 1 = -2 - 5 + 1 = -6$\n따라서 $f(2) - 3f(-1) = 3 - 3(-6) = 3 + 18 = 21$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 함숫값을 구해 선형결합을 계산하는 기본 문항이다.",
    "level": "중",
    "primaryMethod": "$f(2)$와 $f(-1)$을 구해 $f(2)-3f(-1)$을 계산한다.",
    "decisiveStep": "$-3(-6)=+18$ 부호 처리에 주의해 $21$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VALUE",
      "templateKey": null,
      "why": "함숫값 선형결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "f(x)=-2x^2+5x+1"
          }
        ],
        "goal": [
          {
            "term": "f(2)-3f(-1)"
          }
        ],
        "method": [
          {
            "term": "함숫값대입"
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
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "x축 평행이동과 계수 구하기",
    "category": "이차함수",
    "tags": [
      "x축 평행이동",
      "점 대입"
    ],
    "content": "이차함수 $y = ax^2$의 그래프를 $x$축의 방향으로 $4$만큼 평행이동한 그래프가 점 $(1, 18)$을 지날 때, 수 $a$의 값은? [4점]",
    "choices": [
      "$2$",
      "$-2$",
      "$\\dfrac{1}{2}$",
      "$3$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$y = ax^2$을 $x$축의 방향으로 $4$만큼 평행이동한 그래프의 식은 $y = a(x - 4)^2$이다.\n이 그래프가 점 $(1, 18)$을 지나므로 $18 = a(1 - 4)^2 = 9a \\implies a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 평행이동 식을 세우고 지나는 점을 대입해 $a$를 구하는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "$y=a(x-4)^2$에 $(1, 18)$을 대입해 $a$를 구한다.",
    "decisiveStep": "$18=9a$에서 $a=2$를 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_TRANSLATION",
      "templateKey": null,
      "why": "x축 이동 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "x축이동4"
          },
          {
            "term": "점(1,18)"
          }
        ],
        "goal": [
          {
            "term": "수a"
          }
        ],
        "method": [
          {
            "term": "표준형대입"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_풍덕중_1학기_기말_중3_유사2/q15-solution.svg",
    "solutionImageCaption": "이동 전후의 포물선은 모양이 같고, 꼭짓점만 오른쪽으로 4만큼 옮겨진다."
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
    "conceptClusterKey": "그래프 개형에서 표준형 계수 부호 판별",
    "category": "이차함수",
    "tags": [
      "부호 판별",
      "꼭짓점"
    ],
    "content": "이차함수 $y = a(x - p)^2 + q$의 그래프가 오른쪽 그림과 같이 위로 볼록하고 꼭짓점이 제$2$사분면 위에 있을 때, 세 수 $a, p, q$의 부호를 바르게 나타낸 것은? [4점]",
    "choices": [
      "$a < 0,\\; p > 0,\\; q > 0$",
      "$a < 0,\\; p < 0,\\; q < 0$",
      "$a > 0,\\; p < 0,\\; q > 0$",
      "$a < 0,\\; p < 0,\\; q > 0$",
      "$a > 0,\\; p > 0,\\; q < 0$"
    ],
    "answer": "④",
    "solution": "포물선이 위로 볼록하므로 $a < 0$이다.\n꼭짓점 $(p, q)$가 제$2$사분면 위에 있으므로 $p < 0$, $q > 0$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_vertex_q2_downward",
      "description": "꼭짓점이 제2사분면에 있고 위로 볼록한 포물선 y=a(x-p)^2+q",
      "labels": [
        "O",
        "x",
        "y"
      ],
      "reason": "사분면 위 꼭짓점과 볼록 방향 판별용 포물선 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "볼록 방향과 꼭짓점의 사분면 위치로부터 $a, p, q$의 부호를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "위로 볼록($a<0$)과 제2사분면 꼭짓점($p<0, q>0$)을 읽는다.",
    "decisiveStep": "제2사분면 점의 부호 $(-, +)$를 $(p, q)$에 대응시키는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_VERTEX_FORM",
      "templateKey": null,
      "why": "표준형 부호 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "위로볼록·제2사분면꼭짓점"
          }
        ],
        "goal": [
          {
            "term": "a,p,q부호"
          }
        ],
        "method": [
          {
            "term": "개형부호판독"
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
    "conceptClusterKey": "일반형 그래프의 성질 종합 판별",
    "category": "이차함수",
    "tags": [
      "이차함수 성질",
      "사분면"
    ],
    "content": "다음 중 이차함수 $y = 2x^2 + 4x - 6$의 그래프에 대한 설명으로 **옳지 않은** 것은? [4점]",
    "choices": [
      "아래로 볼록한 포물선이다.",
      "꼭짓점의 좌표는 $(-1, -8)$이다.",
      "제$4$사분면을 지나지 않는다.",
      "이차함수 $y = -\\dfrac{5}{2}x^2$의 그래프보다 폭이 넓다.",
      "$x > -1$일 때, $x$의 값이 증가하면 $y$의 값도 증가한다."
    ],
    "answer": "③",
    "solution": "$y = 2x^2 + 4x - 6 = 2(x + 1)^2 - 8$이다.\n• 아래로 볼록하고 꼭짓점은 $(-1, -8)$이다. (참)\n• $|2| < \\left|-\\dfrac{5}{2}\\right|$이므로 $y = -\\dfrac{5}{2}x^2$보다 폭이 넓다. (참)\n• 축 $x = -1$의 오른쪽($x > -1$)에서 $x$가 증가하면 $y$도 증가한다. (참)\n• $y$절편이 $(0, -6)$이고 $x$절편이 $(3?\\text{ 아님 }1, 0)$이므로 제$1, 2, 3, 4$사분면을 모두 지난다. 따라서 제$4$사분면을 지나지 않는다는 설명은 옳지 않다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일반형을 표준형으로 고쳐 꼭짓점, 폭, 증감, 지나는 사분면을 종합 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=2(x+1)^2-8$로 변형하고 $y$절편과 $x$절편을 통해 지나는 사분면을 확인한다.",
    "decisiveStep": "제4사분면 점 예로 $(0.5, -3.5)$ 등을 확인해 제4사분면을 지남을 판별하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_PROPERTIES",
      "templateKey": null,
      "why": "일반형 성질 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "y=2x^2+4x-6"
          }
        ],
        "goal": [
          {
            "term": "옳지않은것"
          }
        ],
        "method": [
          {
            "term": "표준형·사분면판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_풍덕중_1학기_기말_중3_유사2/q17-solution.svg",
    "solutionImageCaption": "포물선은 세로축 오른쪽에서도 가로축 아래를 지나므로 제4사분면을 지난다."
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
    "conceptClusterKey": "그래프 폭의 순서 나열",
    "category": "이차함수",
    "tags": [
      "그래프의 폭",
      "계수 절댓값"
    ],
    "content": "다음 중 이차함수의 그래프의 폭이 **넓은** 것부터 차례대로 나열할 때, **두 번째**로 넓은 것은? [4점]",
    "choices": [
      "$y = \\dfrac{1}{3}x^2 + 2x$",
      "$y = \\dfrac{5}{6}x^2 - 1$",
      "$y = -(x + 2)^2 + 5$",
      "$y = \\dfrac{4}{3}x^2 - x + 2$",
      "$y = -\\dfrac{2}{5}(x - 1)^2 + 3$"
    ],
    "answer": "⑤",
    "solution": "이차함수 그래프의 폭은 $x^2$의 계수 $a$의 절댓값 $|a|$가 작을수록 넓다.\n각 식의 $|a|$를 비교하면 $\\dfrac{1}{3} < \\dfrac{2}{5} < \\dfrac{5}{6} < 1 < \\dfrac{4}{3}$이다.\n따라서 두 번째로 폭이 넓은 것은 $y = -\\dfrac{2}{5}(x - 1)^2 + 3$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 계수의 절댓값 크기를 비교해 두 번째로 폭이 넓은 그래프를 고르는 중급 문항이다.",
    "level": "중",
    "primaryMethod": "각 이차함수의 $|a|$ 값을 구해 작은 순서대로 나열한다.",
    "decisiveStep": "$\\frac{1}{3} < \\frac{2}{5} < \\frac{5}{6}$의 대소 비교로 두 번째를 고르는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수와 그 그래프",
      "l3": "이차함수의 뜻과 그래프",
      "l4": "이차함수의 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_BASIC_FORM",
      "templateKey": null,
      "why": "폭 넓은 순서 두 번째"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "5개이차함수"
          }
        ],
        "goal": [
          {
            "term": "두번째로넓은것"
          }
        ],
        "method": [
          {
            "term": "절댓값대소비교"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_풍덕중_1학기_기말_중3_유사2/q18-solution.svg",
    "solutionImageCaption": "같은 높이에서 더 멀리 벌어지는 포물선의 이차항 계수 절댓값이 더 작다."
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "두 포물선 위의 점으로 만든 사다리꼴 넓이",
    "category": "이차함수",
    "tags": [
      "사다리꼴 넓이",
      "포물선 대칭"
    ],
    "content": "다음 그림과 같이 이차함수 $y = ax^2$ $(a > 0)$의 그래프 위에 선분 $\\mathrm{AB}$가 $x$축과 평행하도록 두 점 $\\mathrm{A, B}$를 잡고, 이차함수 $y = -2x^2$의 그래프 위에 사각형 $\\mathrm{ABCD}$에서 $\\mathrm{AB}\\parallel\\mathrm{CD}$인 사다리꼴이 되도록 두 점 $\\mathrm{C, D}$를 잡았다. 점 $\\mathrm{C}$의 좌표가 $(2, -8)$이고 $\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{CD}}$이며 사다리꼴 $\\mathrm{ABCD}$의 넓이가 $108$일 때, 상수 $a$의 값은? [4점]",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{5}{8}$"
    ],
    "answer": "⑤",
    "solution": "$\\mathrm{AB}\\parallel\\mathrm{CD}$이므로 $\\mathrm{CD}$는 $x$축과 평행하다. 점 $\\mathrm{C}$의 좌표가 $(2, -8)$이고 $y = -2x^2$은 $y$축에 대하여 대칭이므로 $\\mathrm{D}(-2, -8)$, 따라서 $\\overline{\\mathrm{CD}} = 4$이다.\n$\\overline{\\mathrm{AB}} = 2\\overline{\\mathrm{CD}} = 8$이고 $y = ax^2$도 $y$축 대칭이므로 $\\mathrm{A}(-4, 16a)$, $\\mathrm{B}(4, 16a)$이다.\n사다리꼴의 높이는 $16a - (-8) = 16a + 8$이고 넓이가 $108$이므로\n$\\dfrac{8 + 4}{2}(16a + 8) = 108 \\implies 6(16a + 8) = 108 \\implies 16a + 8 = 18 \\implies 16a = 10 \\implies a = \\dfrac{5}{8}$",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "two_parabolas_trapezoid_abcd",
      "description": "y=ax^2 위의 수평선분 AB와 y=-2x^2 위의 수평선분 CD로 이루어진 사다리꼴 ABCD",
      "labels": [
        "A",
        "B",
        "C(2,-8)",
        "D",
        "O"
      ],
      "reason": "두 포물선 위 점들로 만든 사다리꼴 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선의 $y$축 대칭성을 이용해 사다리꼴의 윗변·아랫변·높이를 $a$로 표현하고 넓이 방정식을 푸는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "$\\mathrm{D}(-2,-8)$로 $\\overline{\\mathrm{CD}}=4$, $\\overline{\\mathrm{AB}}=8$을 구하고 높이를 $16a+8$로 세운다.",
    "decisiveStep": "높이 계산에서 $-(-8)$을 더해 $16a+8$로 정확히 세우는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "포물선 사다리꼴 넓이"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "C(2,-8)"
          },
          {
            "term": "AB=2CD"
          },
          {
            "term": "넓이108"
          }
        ],
        "goal": [
          {
            "term": "상수a"
          }
        ],
        "method": [
          {
            "term": "대칭좌표·사다리꼴넓이"
          }
        ],
        "condition": [
          {
            "term": "a>0"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/25_풍덕중_1학기_기말_중3_유사2/q19-problem.svg",
    "imageAlt": "아래 포물선에 있는 C의 좌표가 (2, -8)이다. 위의 두 점과 아래의 두 점을 이은 사다리꼴이 보인다. 다른 좌표와 미정 계수는 표시하지 않았다.",
    "solutionImage": "assets/images/25_풍덕중_1학기_기말_중3_유사2/q19-solution.svg",
    "solutionImageCaption": "두 포물선의 좌우 대칭으로 두 밑변을 정하고 두 높이의 차를 잰다."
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
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "사분면 통과 조건과 직선 위 꼭짓점",
    "category": "이차함수",
    "tags": [
      "사분면 조건",
      "꼭짓점 직선"
    ],
    "content": "이차함수 $y = 2x^2 - 8ax + 3$의 그래프가 제$4$사분면을 지나고, 꼭짓점이 일차함수 $y = -8x + 3$의 그래프 위의 점일 때, 상수 $a$의 값은? [5점]",
    "choices": [
      "$-2$",
      "$2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "②",
    "solution": "$y = 2x^2 - 8ax + 3 = 2(x - 2a)^2 - 8a^2 + 3$이므로 꼭짓점의 좌표는 $(2a, -8a^2 + 3)$이다.\n이 점이 직선 $y = -8x + 3$ 위에 있으므로\n$-8a^2 + 3 = -8(2a) + 3 = -16a + 3 \\implies 8a^2 - 16a = 0 \\implies 8a(a - 2) = 0$\n따라서 $a = 0$ 또는 $a = 2$이다.\n• $a = 0$이면 $y = 2x^2 + 3$으로 제$1, 2$사분면만 지나므로 제$4$사분면을 지나지 않는다.\n• $a = 2$이면 꼭짓점이 $(4, -29)$로 제$4$사분면 위에 있으므로 제$4$사분면을 지난다.\n따라서 $a = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꼭짓점을 직선에 대입해 두 개의 $a$를 구한 뒤 제4사분면 통과 여부로 유일한 해를 선택하는 발전 문항이다.",
    "level": "상",
    "primaryMethod": "꼭짓점 $(2a, -8a^2+3)$을 직선에 대입해 $a=0, 2$를 구하고 사분면 조건으로 $a=2$를 택한다.",
    "decisiveStep": "$a=0$일 때 꼭짓점이 $(0,3)$이고 아래로 볼록해 제4사분면을 지나지 않음을 제외하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_QUADRANT_CONDITION",
      "templateKey": null,
      "why": "사분면과 직선 위 꼭짓점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "제4사분면통과"
          },
          {
            "term": "직선y=-8x+3"
          }
        ],
        "goal": [
          {
            "term": "상수a"
          }
        ],
        "method": [
          {
            "term": "표준형·사분면판별"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "solutionImage": "assets/images/25_풍덕중_1학기_기말_중3_유사2/q20-solution.svg",
    "solutionImageCaption": "꼭짓점은 두 후보 모두 직선 위에 있지만 제4사분면을 지나는 것은 한 후보뿐이다."
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "score": 4,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-01",
    "subUnitKey": "M3-01-SQUARE_ROOT_REAL_NUMBER",
    "conceptClusterKey": "제곱근의 성질과 부호 판별",
    "category": "제곱근과 실수",
    "tags": [
      "서술형",
      "제곱근 성질",
      "절댓값"
    ],
    "content": "$-4 < x < -2$일 때, $\\sqrt{x^2 + 8x + 16} - \\sqrt{x^2 + 4x + 4}$를 간단히 하는 과정을 서술하시오. [4점, 부분점수 있음]",
    "choices": [],
    "answer": "$2x + 6$",
    "solution": "$\\sqrt{x^2 + 8x + 16} - \\sqrt{x^2 + 4x + 4} = \\sqrt{(x + 4)^2} - \\sqrt{(x + 2)^2} = |x + 4| - |x + 2|$\n$-4 < x < -2$이므로 $x + 4 > 0$, $x + 2 < 0$이다.\n따라서 $|x + 4| = x + 4$, $|x + 2| = -(x + 2)$이므로\n$(x + 4) - \\{-(x + 2)\\} = x + 4 + x + 2 = 2x + 6$",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근호 안을 완전제곱식으로 고쳐 부호 범위에 맞게 절댓값을 푸는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$(x+4)^2, (x+2)^2$의 부호를 판별해 절댓값을 벗긴다.",
    "decisiveStep": "$-|x+2| = -\\{-(x+2)\\} = x+2$ 부호 변환을 정확히 처리하는 단계.",
    "rpm": {
      "majorUnit": "실수와 그 연산",
      "midUnit": "제곱근과 실수",
      "l3": "제곱근의 성질",
      "l4": "근호 식 간단히 하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_RADICAL_ABSOLUTE_VALUE",
      "templateKey": null,
      "why": "제곱근 부호 간단히"
    },
    "crossConceptKeys": [
      "CC_BINOMIAL_SQUARE_EXPANSION"
    ],
    "conditionKeys": [
      "COND_INEQUALITY_CONSTRAINT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "-4<x<-2"
          }
        ],
        "goal": [
          {
            "term": "간단히한식"
          }
        ],
        "method": [
          {
            "term": "완전제곱식·절댓값"
          }
        ],
        "condition": [
          {
            "term": "-4<x<-2"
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
    "conceptClusterKey": "계수를 잘못 보고 푼 이차방정식",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "잘못 보고 푼 문제"
    ],
    "content": "이차방정식 $x^2 + kx + k + 5 = 0$의 일차항의 계수와 상수항을 서로 바꾸어 풀었더니 한 해가 $x = -3$이었다. 이때 처음 이차방정식의 해를 모두 구하는 과정을 서술하시오. (단, $k$는 상수이다.) [4점, 부분점수 있음]",
    "choices": [],
    "answer": "$x = 1$ 또는 $x = 2$",
    "solution": "일차항의 계수와 상수항을 서로 바꾼 이차방정식은 $x^2 + (k + 5)x + k = 0$이다.\n이 방정식의 한 해가 $x = -3$이므로 대입하면\n$(-3)^2 + (k + 5)(-3) + k = 0 \\implies 9 - 3k - 15 + k = 0 \\implies -2k = 6 \\implies k = -3$\n$k = -3$을 처음 이차방정식에 대입하면 $x^2 - 3x + 2 = 0$이다.\n$(x - 1)(x - 2) = 0$이므로 구하는 처음 이차방정식의 해는 $x = 1$ 또는 $x = 2$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "바뀐 방정식에 근을 대입해 $k$를 구한 뒤 처음 방정식을 다시 푸는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+(k+5)x+k=0$에 $x=-3$을 대입해 $k=-3$을 구한다.",
    "decisiveStep": "처음 식 $x^2-3x+2=0$을 인수분해해 두 근 $1, 2$를 모두 구하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 뜻과 풀이",
      "l4": "이차방정식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_FACTORIZATION",
      "templateKey": null,
      "why": "계수 바꾼 이차방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "계수교환한해-3"
          }
        ],
        "goal": [
          {
            "term": "처음방정식해"
          }
        ],
        "method": [
          {
            "term": "대입·인수분해"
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
    "subUnitKey": "M3-03-QUADRATIC_EQUATION_WORD",
    "conceptClusterKey": "똑같이 나누어 주는 이차방정식 활용",
    "category": "이차방정식",
    "tags": [
      "서술형",
      "이차방정식 활용"
    ],
    "content": "어느 선생님이 초콜릿 $144$개를 반 전체 학생에게 남김없이 똑같이 나누어 주려고 한다. 한 학생에게 나누어 준 초콜릿의 개수가 전체 학생 수보다 $10$만큼 작다고 할 때, 전체 학생 수를 구하는 과정을 서술하시오. [4점, 부분점수 있음]",
    "choices": [],
    "answer": "$18$명",
    "solution": "전체 학생 수를 $x$명 $(x > 10)$이라 하면 한 학생에게 나누어 준 초콜릿의 개수는 $(x - 10)$개이다.\n초콜릿이 모두 $144$개이므로\n$x(x - 10) = 144 \\implies x^2 - 10x - 144 = 0 \\implies (x - 18)(x + 8) = 0$\n$x > 10$이므로 $x = 18$이다. 따라서 전체 학생 수는 $18$명이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "학생 수와 1인당 개수의 곱으로 이차방정식을 세워 푸는 서술형 활용 문항이다.",
    "level": "중",
    "primaryMethod": "$x(x-10)=144$를 세우고 인수분해로 양수 해를 구한다.",
    "decisiveStep": "$(x-18)(x+8)=0$에서 $x>10$ 조건에 맞는 $18$명을 답하는 단계.",
    "rpm": {
      "majorUnit": "이차방정식",
      "midUnit": "이차방정식의 활용",
      "l3": "이차방정식의 활용",
      "l4": "활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_EQUATION_WORD_PROBLEM",
      "templateKey": null,
      "why": "나누어 주기 활용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "초콜릿144개"
          }
        ],
        "goal": [
          {
            "term": "전체학생수"
          }
        ],
        "method": [
          {
            "term": "이차방정식활용"
          }
        ],
        "condition": [
          {
            "term": "x>10"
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
    "points": 3,
    "score": 3,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "던진 물체의 높이 이차함수 활용",
    "category": "이차함수",
    "tags": [
      "서술형",
      "이차함수 활용",
      "함숫값"
    ],
    "content": "지면으로부터 높이 $1.5\\text{ m}$인 위치에서 똑바로 위로 던져 올린 공의 $t$초 후의 높이를 $h\\text{ m}$라 하면 $h = -5t^2 + 18t + 1.5$인 관계가 성립한다고 한다. 공을 던져 올린 지 $2$초 후의 공의 높이를 구하는 과정을 서술하시오. [3점, 부분점수 있음]",
    "choices": [],
    "answer": "$17.5\\text{ m}$",
    "solution": "주어진 식 $h = -5t^2 + 18t + 1.5$에 $t = 2$를 대입하면\n$h = -5(2)^2 + 18(2) + 1.5 = -20 + 36 + 1.5 = 17.5$\n따라서 $2$초 후의 공의 높이는 $17.5\\text{ m}$이다.",
    "questionPlan": {
      "mode": "NONE"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 이차함수 관계식에 $t=2$를 대입해 높이를 구하는 기본 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$h=-5t^2+18t+1.5$에 $t=2$를 대입해 계산한다.",
    "decisiveStep": "$-20+36+1.5=17.5$를 정확히 계산해 단위를 붙여 답하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_WORD_PROBLEM",
      "templateKey": null,
      "why": "던진 공 높이"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "h=-5t^2+18t+1.5"
          },
          {
            "term": "t=2"
          }
        ],
        "goal": [
          {
            "term": "공의높이"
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
    "id": 25,
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "score": 5,
    "questionType": "서술형",
    "layoutTag": "normal",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "중3",
    "courseKey": "M3",
    "curriculum": "2015",
    "standardUnitKey": "M3-04",
    "subUnitKey": "M3-04-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "포물선 위의 점과 y절편 삼각형의 넓이",
    "category": "이차함수",
    "tags": [
      "서술형",
      "삼각형 넓이",
      "제1사분면 점"
    ],
    "content": "그림과 같이 제$1$사분면 위의 점 $\\mathrm{A}(a, b)$는 이차함수 $y = x^2 - 5x + 6$의 그래프 위에 있다. 이 이차함수의 그래프가 $y$축과 만나는 점을 $\\mathrm{B}$라 할 때, 삼각형 $\\mathrm{OAB}$의 넓이가 $15$이다. 이때 $a + b$의 값을 구하는 과정을 서술하시오. (단, $\\mathrm{O}$는 원점이다.) [5점, 부분점수 있음]",
    "choices": [],
    "answer": "$11$",
    "solution": "이차함수 $y = x^2 - 5x + 6$에 $x = 0$을 대입하면 $y = 6$이므로 $\\mathrm{B}(0, 6)$, 즉 $\\overline{\\mathrm{OB}} = 6$이다.\n$\\triangle\\mathrm{OAB}$에서 선분 $\\mathrm{OB}$를 밑변으로 보면 높이는 점 $\\mathrm{A}(a, b)$의 $x$좌표 $a$ ($a > 0$)이다.\n넓이가 $15$이므로 $\\dfrac{1}{2} \\times 6 \\times a = 15 \\implies 3a = 15 \\implies a = 5$이다.\n점 $\\mathrm{A}(5, b)$가 $y = x^2 - 5x + 6$ 위의 점이므로 $b = 5^2 - 5(5) + 6 = 6$이다.\n따라서 $a + b = 5 + 6 = 11$이다.",
    "questionPlan": {
      "mode": "ENGINE_CAPABILITY_PENDING",
      "diagramType": "parabola_triangle_oab_q1",
      "description": "y=x^2-5x+6 그래프의 y절편 B(0,6)과 제1사분면 위 점 A(a,b), 원점 O로 이루어진 삼각형 OAB",
      "labels": [
        "A(a,b)",
        "B",
        "O"
      ],
      "reason": "포물선 y절편과 제1사분면 점 삼각형 OAB 도형 엔진 미지원"
    },
    "solutionPlan": {
      "mode": "NONE"
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 넓이로 점 $\\mathrm{A}$의 $x$좌표 $a$를 먼저 구한 뒤 함수식에 대입해 $b$를 구하는 심화 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$y$절편 $\\overline{\\mathrm{OB}}=6$을 구하고 넓이 식 $\\frac{1}{2}\\cdot 6\\cdot a=15$로 $a=5$를 구한 뒤 $b$를 계산한다.",
    "decisiveStep": "$a=5$를 이차함수 식에 대입해 $b=6$을 얻고 $a+b=11$을 구하는 단계.",
    "rpm": {
      "majorUnit": "이차함수",
      "midUnit": "이차함수 y=ax^2+bx+c의 그래프",
      "l3": "이차함수의 식과 성질",
      "l4": "그래프의 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_M3_QUADRATIC_FUNCTION_GRAPH_GEOMETRY",
      "templateKey": null,
      "why": "삼각형 OAB 넓이와 좌표"
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE"
    ],
    "integrationPattern": "INTEGRATED_CONCEPT",
    "item4slot": {
      "questionUid": "PENDING_25_PD_1F_U2_25",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "y=x^2-5x+6"
          },
          {
            "term": "넓이15"
          }
        ],
        "goal": [
          {
            "term": "a+b"
          }
        ],
        "method": [
          {
            "term": "y절편·삼각형넓이"
          }
        ],
        "condition": [
          {
            "term": "제1사분면"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "image": "assets/images/25_풍덕중_1학기_기말_중3_유사2/q25-problem.svg",
    "imageAlt": "원점 O와 세로축 위의 B, 포물선 위 제1사분면에 있는 A를 잇는다. 숫자 좌표나 눈금은 표시하지 않는다.",
    "solutionImage": "assets/images/25_풍덕중_1학기_기말_중3_유사2/q25-solution.svg",
    "solutionImageCaption": "세로 방향인 OB를 밑변으로 쓰면 A에서 세로축에 내린 수선의 길이가 높이가 된다."
  }
];
