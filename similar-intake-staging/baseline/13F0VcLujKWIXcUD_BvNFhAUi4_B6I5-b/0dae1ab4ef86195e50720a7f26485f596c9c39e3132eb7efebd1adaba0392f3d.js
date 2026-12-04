/* 2022학년도 복성고 고1 2학기 기말고사 유사시험지 */
window.examTitle = "22_복성고_2학기_기말_고1_유사";
window.examDisplayTitle = "22_복성고_2학기_기말_고1_유사";
window.examMeta = {
  "stem": "22_복성고_2학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/2final/22_복성고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "subject": "고1",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-16"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "",
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "단계별 선택"
    ],
    "content": "어느 카페에 커피가 $4$종류, 차가 $5$종류 있다. 전체 음료 중 $1$가지 음료를 고르는 경우의 수는? [3.8점]",
    "choices": [
      "$1$",
      "$4$",
      "$5$",
      "$9$",
      "$20$"
    ],
    "answer": "④",
    "solution": "커피를 고르는 경우는 $4$가지이고, 차를 고르는 경우는 $5$가지이다. 두 경우는 동시에 일어나지 않으므로 합의 법칙에 의하여 $\\therefore 4 + 5 = 9$ (④)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "서로 배반인 두 선택지에 합의 법칙을 직접 적용하는 기본 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 법칙을 한 번 직접 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "커피 $4$종류와 차 $5$종류 중 하나만 고르므로 합의 법칙으로 $4+5$를 계산한다.",
    "decisiveStep": "동시에 고르지 않는 선택이므로 곱이 아닌 합 $4+5=9$를 택한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "단계별 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-123(DIRECT_ACTIVE): 합·곱의 법칙/단계별 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          "자연수"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "합의법칙"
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
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": "",
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "일렬 배열"
    ],
    "content": "${}_6P_2 + 3!$의 값은? [3.8점]",
    "choices": [
      "$18$",
      "$21$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "③",
    "solution": "${}_6P_2 = 6 \\times 5 = 30$ $3! = 3 \\times 2 \\times 1 = 6$ $\\therefore {}_6P_2 + 3! = 30 + 6 = 36$ (③)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 계승의 기본 계산값을 더하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열과 팩토리얼 기호의 정의를 바로 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "순열 ${}_6P_2=6\\times 5$와 계승 $3!=3\\times 2\\times 1$을 각각 계산해 더한다.",
    "decisiveStep": "$30+6=36$을 정확히 산출한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-124(DIRECT_ACTIVE): 순열/일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          "순열",
          "팩토리얼"
        ],
        "goal": [
          "값"
        ],
        "method": [
          "순열"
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
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "다음 무리식을 간단히 한 것은? (단, $x > 2$) [3.9점]\n\n\n$$\\dfrac{1}{\\sqrt{x + 2} - \\sqrt{x - 2}} + \\dfrac{1}{\\sqrt{x + 2} + \\sqrt{x - 2}}$$",
    "choices": [
      "$\\dfrac{\\sqrt{x - 2}}{2}$",
      "$\\sqrt{x - 2}$",
      "$\\sqrt{x + 2}$",
      "$2\\sqrt{x + 2}$",
      "$\\dfrac{\\sqrt{x + 2}}{2}$"
    ],
    "answer": "⑤",
    "solution": "두 분수를 통분하면 $\\dfrac{(\\sqrt{x + 2} + \\sqrt{x - 2}) + (\\sqrt{x + 2} - \\sqrt{x - 2})}{(\\sqrt{x + 2} - \\sqrt{x - 2})(\\sqrt{x + 2} + \\sqrt{x - 2})} = \\dfrac{2\\sqrt{x + 2}}{(x + 2) - (x - 2)} = \\dfrac{2\\sqrt{x + 2}}{4} = \\dfrac{\\sqrt{x + 2}}{2}$ $\\therefore$ ⑤",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레 무리식 분모를 통분하여 식을 정리하는 기본 대수 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리식의 통분과 유리화를 바로 적용하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "서로 켤레인 두 분모를 통분하여 합차공식 $(x+2)-(x-2)=4$로 분모를 유리화하고 분자를 약분한다.",
    "decisiveStep": "분모가 $4$, 분자가 $2\\sqrt{x+2}$가 됨을 확인해 $\\dfrac{\\sqrt{x+2}}{2}$로 약분한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "high1.json H1-RPM-115(DIRECT_ACTIVE): 무리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          "무리식"
        ],
        "goal": [
          "식의값"
        ],
        "method": [
          "통분",
          "유리화",
          "약분"
        ],
        "condition": [
          "범위"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": "",
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "등식 ${}_nP_2 - {}_5C_2 = 10$을 만족시키는 자연수 $n$의 값은? [3.9점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "${}_nP_2 = n(n - 1)$, ${}_5C_2 = \\dfrac{5 \\times 4}{2 \\times 1} = 10$이므로 $n(n - 1) - 10 = 10 \\implies n^2 - n - 20 = 0$ $(n - 5)(n + 4) = 0$ $n$은 자연수이므로 $\\therefore n = 5$ (①)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열과 조합의 기본 공식으로 이차방정식을 세워 푸는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열·조합 공식을 대입하여 이차방정식을 바로 푸는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "${}_5C_2=10$과 ${}_nP_2=n(n-1)$을 등식에 대입해 이차방정식 $n^2-n-20=0$의 자연수 해를 구한다.",
    "decisiveStep": "$(n-5)(n+4)=0$에서 자연수 $n=5$를 선택한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
      "why": "high1.json H1-RPM-277(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          "순열",
          "조합",
          "자연수"
        ],
        "goal": [
          "값"
        ],
        "method": [
          "순열",
          "조합",
          "인수분해"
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
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "무리함수 > 정의역과 치역",
    "tags": [
      "함수",
      "무리함수",
      "정의역과 치역",
      "정의역 조건"
    ],
    "content": "함수 $f(x) = \\sqrt{x + 3} + 2$의 역함수가 $f^{-1}(x) = x^2 + ax + b$ $(x \\ge c)$일 때, 상수 $a, b, c$에 대하여 $a + b + c$의 값은? [4.0점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "②",
    "solution": "$y = \\sqrt{x + 3} + 2$에서 $\\sqrt{x + 3} \\ge 0$이므로 치역은 ${y \\mid y \\ge 2}$이다. $y - 2 = \\sqrt{x + 3}$의 양변을 제곱하면 $(y - 2)^2 = x + 3 \\implies x = y^2 - 4y + 1$ $x$와 $y$를 서로 바꾸면 $f^{-1}(x) = x^2 - 4x + 1$이고, 역함수의 정의역은 원래 함수의 치역이므로 $x \\ge 2$이다. 따라서 $a = -4$, $b = 1$, $c = 2$이므로 $\\therefore a + b + c = -4 + 1 + 2 = -1$ (②)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 무리함수 역함수 계수 구하기 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "y=√(x+3)+2의 치역 y≥2가 역함수의 정의역 x≥2가 된다.",
      "constructionSpec": {
        "capability": "sqrt-affine-spike-v1",
        "graphPlan": {
          "family": "sqrt-affine",
          "radicand": [
            "3",
            "1"
          ],
          "amplitude": "1",
          "sign": 1,
          "offset": "2",
          "sourceDomain": {
            "kind": "NATURAL_SQRT_AFFINE"
          },
          "domain": [
            -3,
            5
          ],
          "viewport": [
            -4,
            6,
            -4,
            6
          ]
        },
        "caption": "y=√(x+3)+2의 치역 y≥2가 역함수의 정의역 x≥2가 된다.",
        "sourceQid": "Q05"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 역함수 식과 치역-정의역 전환을 함께 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "$y-2=\\sqrt{x+3}$을 제곱해 역함수 식 $x^2-4x+1$을 구하고 원래 치역 $y\\ge 2$를 역함수의 정의역 $x\\ge 2$로 옮긴다.",
    "decisiveStep": "계수 $a=-4, b=1$과 정의역 하한 $c=2$를 모두 확정해 $-4+1+2=-1$을 구한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "정의역과 치역",
      "l4": "정의역 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
      "templateKey": "TPL_FUNCTION_DOMAIN_RANGE_DIRECT",
      "why": "high1.json H1-RPM-117(DIRECT_ACTIVE): 정의역과 치역/정의역 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          "무리함수"
        ],
        "goal": [
          "합",
          "역함수"
        ],
        "method": [
          "역함수"
        ],
        "condition": [
          "치역",
          "정의역"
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
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "",
    "category": "집합의 뜻과 포함 관계 > 집합의 포함 관계",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합의 포함 관계",
      "두 집합의 포함"
    ],
    "content": "전체집합 $U$에 대하여 두 조건 $p, q$의 진리집합을 각각 $P, Q$라 하자. 명제 $p \\to \\sim q$가 참일 때, 다음 보기 중 항상 옳은 것을 있는 대로 고른 것은? (단, $\\varnothing$은 공집합이고 $Q^C$는 $Q$의 여집합이다.) [4.0점]\n\n\n<보기> ㄱ. $P \\subset Q^C$ ㄴ. $P \\cup Q = U$ ㄷ. $P \\cap Q^C = P$ ㄹ. $Q - P = \\varnothing$",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ, ㄹ"
    ],
    "answer": "①",
    "solution": "명제 $p \\to \\sim q$가 참이므로 진리집합 사이에 $P \\subset Q^C$가 성립한다. ㄱ. $P \\subset Q^C$ (참) ㄴ. $P \\cap Q = \\varnothing$일 뿐 $P \\cup Q = U$일 필요는 없다. (거짓, 반례: $U=\\{1,2,3\\}, P=\\{1\\}, Q=\\{2\\}$) ㄷ. $P \\subset Q^C$이므로 $P \\cap Q^C = P$ (참) ㄹ. $P \\cap Q = \\varnothing$이므로 $Q - P = Q$이며, $Q \\ne \\varnothing$이면 거짓이다. (거짓) $\\therefore$ 항상 옳은 것은 ㄱ, ㄷ (①)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "명제 참 조건을 진리집합 포함관계 $P\\subset Q^C$로 바꾸어 집합 등식을 판별하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명제의 참 조건을 진리집합의 서로소 및 여집합 포함관계로 변환해 판정하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "명제 $p\\to\\sim q$의 참에서 $P\\subset Q^C$ 및 $P\\cap Q=\\varnothing$을 도출해 보기 ㄱ~ㄹ의 항진 여부를 판별한다.",
    "decisiveStep": "$P\\subset Q^C$로부터 $P\\cap Q^C=P$는 항상 성립하지만 $P\\cup Q=U$와 $Q-P=\\varnothing$은 반례가 있음을 확인한다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합의 포함 관계",
      "l4": "두 집합의 포함"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_INCLUSION",
      "templateKey": "TPL_INCLUSION_DIRECT",
      "why": "high1.json H1-RPM-084(DIRECT_ACTIVE): 집합의 포함 관계/두 집합의 포함"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          "명제",
          "진리집합",
          "전체집합"
        ],
        "goal": [
          "판정"
        ],
        "method": [
          "포함관계",
          "반례"
        ],
        "condition": [
          "서로소"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "함수 $y = -\\sqrt{2x - 4} + 3$에 대한 설명으로 옳은 것은? [4.1점]",
    "choices": [
      "정의역은 ${x \\mid x \\ge -2}$이다.",
      "치역은 ${y \\mid y \\ge 3}$이다.",
      "그래프는 제$4$사분면을 지나지 않는다.",
      "그래프는 점 $(10, -1)$을 지난다.",
      "그래프는 함수 $y = -\\sqrt{2x}$의 그래프를 $x$축의 방향으로 $-2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다."
    ],
    "answer": "④",
    "solution": "① $2x - 4 \\ge 0 \\implies x \\ge 2$이므로 정의역은 ${x \\mid x \\ge 2}$이다. (거짓) ② $-\\sqrt{2x - 4} \\le 0 \\implies y \\le 3$이므로 치역은 ${y \\mid y \\le 3}$이다. (거짓) ④ $x = 10$을 대입하면 $y = -\\sqrt{2(10) - 4} + 3 = -\\sqrt{16} + 3 = -4 + 3 = -1$이므로 점 $(10, -1)$을 지난다. (참) ③ 점 $(10, -1)$이 제$4$사분면 위의 점이므로 제$4$사분면을 지난다. (거짓) ⑤ $y = -\\sqrt{2(x - 2)} + 3$이므로 $y = -\\sqrt{2x}$의 그래프를 $x$축의 방향으로 $2$만큼, $y$축의 방향으로 $3$만큼 평행이동한 것이다. (거짓) $\\therefore$ ④",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 무리함수 그래프 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "y=-√(2x-4)+3은 시작점 (2,3)에서 오른쪽 아래로 내려가며 점 (10,-1)을 지난다.",
      "constructionSpec": {
        "capability": "sqrt-affine-spike-v1",
        "graphPlan": {
          "family": "sqrt-affine",
          "radicand": [
            "-4",
            "2"
          ],
          "amplitude": "1",
          "sign": -1,
          "offset": "3",
          "sourceDomain": {
            "kind": "NATURAL_SQRT_AFFINE"
          },
          "domain": [
            2,
            12
          ],
          "viewport": [
            0,
            12,
            -3,
            4
          ]
        },
        "caption": "y=-√(2x-4)+3은 시작점 (2,3)에서 오른쪽 아래로 내려가며 점 (10,-1)을 지난다.",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 정의역, 치역, 평행이동, 사분면 통과 여부를 종합 점검하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "무리함수의 정의역, 치역, 점 대입, 평행이동량을 각각 계산하여 5개 선지의 참·거짓을 판별한다.",
    "decisiveStep": "$x=10$ 대입으로 $(10,-1)$을 지남을 확인하고 $y=-\\sqrt{2(x-2)}+3$에서 $x$축 평행이동이 $+2$임을 구별한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "high1.json H1-RPM-115(DIRECT_ACTIVE): 무리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          "무리함수"
        ],
        "goal": [
          "판정"
        ],
        "method": [
          "대입",
          "평행이동"
        ],
        "condition": [
          "정의역",
          "치역",
          "사분면"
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
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": "",
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "일렬 배열"
    ],
    "content": "어느 전시 기획자가 서로 다른 조각 작품 $5$개를 전시실에 일렬로 나열하려고 한다. 작품 $5$개 중에서 $2$개만 동일한 작가의 작품일 때, 동일한 작가의 작품 $2$개를 서로 이웃하지 않게 나열하는 모든 경우의 수는? [4.1점]",
    "choices": [
      "$48$",
      "$72$",
      "$96$",
      "$108$",
      "$120$"
    ],
    "answer": "②",
    "solution": "서로 다른 $5$개의 작품을 일렬로 나열하는 전체 경우의 수: $5! = 120$ 동일한 작가의 작품 $2$개가 서로 이웃하도록 나열하는 경우의 수: $4! \\times 2! = 24 \\times 2 = 48$ $\\therefore 120 - 48 = 72$ (②)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "전체 순열에서 두 작품이 이웃하는 경우를 여사건으로 빼는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃하지 않는 조건을 전체 순열에서 이웃 묶음 순열을 빼는 여사건으로 해결하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "전체 배열 $5!$에서 동일 작가 $2$작품이 이웃하는 묶음 배열 $4!\\times 2!$를 뺀다.",
    "decisiveStep": "동일 작가의 $2$작품도 서로 구별되므로 묶음 내부 배열 $2!$를 곱해 $120-48=72$를 얻는다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-124(DIRECT_ACTIVE): 순열/일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          "구별가능",
          "순열"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "여사건",
          "묶음",
          "순열"
        ],
        "condition": [
          "이웃하지않음"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": "",
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "일렬 배열"
    ],
    "content": "남학생 $4$명과 여학생 $5$명이 일렬로 줄을 설 때, 남학생과 여학생이 교대로 서는 모든 경우의 수는? [4.2점]",
    "choices": [
      "$576$",
      "$720$",
      "$1440$",
      "$2160$",
      "$2880$"
    ],
    "answer": "⑤",
    "solution": "여학생이 남학생보다 $1$명 많으므로 교대로 서려면 반드시 여-남-여-남-여-남-여-남-여의 순서로 서야 한다. 여학생 $5$명이 여학생 자리에 서는 경우의 수: $5! = 120$ 남학생 $4$명이 남학생 자리에 서는 경우의 수: $4! = 24$ $\\therefore 120 \\times 24 = 2880$ (⑤)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교대 배열 조건에 따라 성별 자리를 고정한 뒤 각 순열을 곱하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교대 배열에서 인원수 차이에 의해 자리 틀이 고정되고 각 그룹 순열을 곱하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "인원수 차이($5$명 vs $4$명)로 성별 자리 배치가 유일하게 정해짐을 확인하고 $5!\\times 4!$를 곱한다.",
    "decisiveStep": "양 끝이 모두 여학생인 `여-남-여-남-여-남-여-남-여` 한 가지 틀만 가능함을 확인한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-124(DIRECT_ACTIVE): 순열/일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          "구별가능",
          "순열"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "순열",
          "곱의법칙"
        ],
        "condition": [
          "교대"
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
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_BASIC",
    "conceptClusterKey": "",
    "category": "집합의 뜻과 포함 관계 > 집합의 포함 관계",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합의 포함 관계",
      "두 집합의 포함"
    ],
    "content": "다음 식을 전개하였을 때 서로 다른 모든 항의 개수는? [4.2점]\n\n\n$$(x + y)(a + b + c + d)(x + y + z)$$",
    "choices": [
      "$12$",
      "$15$",
      "$20$",
      "$24$",
      "$30$"
    ],
    "answer": "③",
    "solution": "$(x + y)(x + y + z) = x^2 + 2xy + xz + y^2 + yz$이므로 서로 다른 문자 부분의 개수는 $5$개($x^2, xy, xz, y^2, yz$)이다. 이 $5$개의 항 각각에 가운데 인수 $(a + b + c + d)$의 $4$개 항 중 하나가 곱해지면 모두 서로 다른 항이 된다. $\\therefore 5 \\times 4 = 20$ (③)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동류항이 합쳐지는 두 인수를 먼저 전개한 뒤 독립 문자의 항 개수를 곱하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전개식에서 동류항 중복을 먼저 정리한 뒤 곱의 법칙을 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "공통 문자를 포함한 $(x+y)(x+y+z)$를 먼저 전개해 동류항을 합친 $5$개 항에 $a,b,c,d$의 $4$가지를 곱한다.",
    "decisiveStep": "$xy$와 $yx$가 동류항으로 합쳐져 $6$개가 아닌 $5$개가 됨을 확인한 뒤 $5\\times 4=20$을 구한다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합의 포함 관계",
      "l4": "두 집합의 포함"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_INCLUSION",
      "templateKey": "TPL_INCLUSION_DIRECT",
      "why": "high1.json H1-RPM-084(DIRECT_ACTIVE): 집합의 포함 관계/두 집합의 포함"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          "다항식"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "전개",
          "곱의법칙"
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
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-02",
    "subUnitKey": "H15-SB-02-NECESSARY_SUFFICIENT",
    "conceptClusterKey": "",
    "category": "명제 > 필요조건·충분조건",
    "tags": [
      "집합과 명제",
      "명제",
      "필요조건·충분조건",
      "조건 관계"
    ],
    "content": "두 실수 $a, b$에 대하여 네 조건 $p, q, r, s$가 $p: a^2 = b^2$, $q: a^2 + b^2 = 0$, $r: a^2 - 4 = 0$, $s: a^3 - 8 = 0$일 때, 다음 보기 중 옳은 것의 개수는? [4.3점]\n\n\n<보기> ㄱ. $p$는 $q$이기 위한 필요조건이다. ㄴ. $s$는 $r$이기 위한 충분조건이다. ㄷ. $p \\to q$는 참이다. ㄹ. $r \\to s$는 참이다.",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "실수 $a, b$에 대하여 각 조건의 진리집합을 구하면\n\n\n* $p: |a| = |b|$ (즉 $a = b$ 또는 $a = -b$)\n* $q: a = 0$이고 $b = 0$\n* $r: a = 2$ 또는 $a = -2$\n* $s: a = 2$ ㄱ. $q$가 참이면 $a = b = 0$이므로 $p$가 참이다 ($q \\implies p$). 따라서 $p$는 $q$이기 위한 필요조건이다. (참) ㄴ. $s$가 참이면 $a = 2$이므로 $r$이 참이다 ($s \\implies r$). 따라서 $s$는 $r$이기 위한 충분조건이다. (참) ㄷ. $a = b = 1$이면 $p$는 참이지만 $q$는 거짓이다. (거짓) ㄹ. $a = -2$이면 $r$은 참이지만 $s$는 거짓이다. (거짓) $\\therefore$ 옳은 것은 ㄱ, ㄴ의 $2$개 (③)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 조건의 필요·충분조건 및 명제 참·거짓을 진리집합과 반례로 판별하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 조건의 동치 방정식을 풀고 필요조건·충분조건 방향과 반례를 구별하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "실수 조건에서 $q(a=b=0), r(a=\\pm 2), s(a=2)$의 해집합을 구해 포함관계와 반례로 ㄱ~ㄹ을 판별한다.",
    "decisiveStep": "실수에서 $a^2+b^2=0\\iff a=b=0$이고 $a^3-8=0\\iff a=2$임을 이용해 포함 방향을 확정한다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "명제",
      "l3": "필요조건·충분조건",
      "l4": "조건 관계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NEC_SUFF_RELATION",
      "templateKey": "TPL_NEC_SUFF_DIRECT_JUDGMENT",
      "why": "high1.json H1-RPM-096(DIRECT_ACTIVE): 필요조건·충분조건/조건 관계"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          "명제",
          "필요조건",
          "충분조건",
          "실수"
        ],
        "goal": [
          "개수",
          "판정"
        ],
        "method": [
          "포함관계",
          "반례"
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
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "기본 그래프"
    ],
    "content": "함수 $f(x) = \\dfrac{3x + k}{x + 2}$의 그래프를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동한 곡선을 $y = g(x)$라 하자. 곡선 $y = g(x)$의 두 점근선의 교점이 곡선 $y = f(x)$ 위의 점일 때, 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$f(x) = \\dfrac{3x + k}{x + 2} = 3 + \\dfrac{k - 6}{x + 2}$이므로 $y = f(x)$의 두 점근선은 $x = -2$, $y = 3$이고 교점은 $(-2, 3)$이다. 이를 $x$축의 방향으로 $1$만큼, $y$축의 방향으로 $-2$만큼 평행이동하면 곡선 $y = g(x)$의 두 점근선의 교점은 $(-2 + 1, 3 - 2) = (-1, 1)$ 이 점이 곡선 $y = f(x)$ 위의 점이므로 $f(-1) = \\dfrac{3(-1) + k}{-1 + 2} = k - 3 = 1$ $\\therefore k = 4$ (①)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 유리함수의 평행이동과 점근선 교점 대입 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "k=4일 때 f(x)=(3x+4)/(x+2)는 g(x)의 점근선 교점 (-1,1)을 지난다.",
      "constructionSpec": {
        "capability": "rational-basic-v1",
        "graphPlan": {
          "family": "rational-basic",
          "numerator": [
            "4",
            "3"
          ],
          "denominator": [
            "2",
            "1"
          ],
          "domain": [
            "-8",
            "4"
          ],
          "viewport": [
            -8,
            4,
            -3,
            9
          ],
          "asymptotes": {
            "x": [
              "-2"
            ],
            "y": [
              "3"
            ]
          },
          "points": [
            {
              "id": "G",
              "x": "-1",
              "y": "1",
              "label": "(-1,1)"
            }
          ]
        },
        "caption": "k=4일 때 f(x)=(3x+4)/(x+2)는 g(x)의 점근선 교점 (-1,1)을 지난다.",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수 점근선 교점의 평행이동과 함수 대입을 연결해 미정계수를 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)$의 점근선 교점 $(-2,3)$을 $(1, -2)$만큼 평행이동해 $(-1,1)$을 구한 뒤 $f(-1)=1$에 대입한다.",
    "decisiveStep": "평행이동된 점근선 교점 $(-1,1)$이 원래 곡선 $y=f(x)$ 위에 있음을 이용해 $k-3=1$을 푼다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
      "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
      "why": "high1.json H1-RPM-108(DIRECT_ACTIVE): 유리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          "유리함수",
          "점근선"
        ],
        "goal": [
          "매개변수"
        ],
        "method": [
          "평행이동",
          "대입"
        ],
        "condition": [
          "통과"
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
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "함수 $y = a\\sqrt{bx + 3} + c$의 그래프가 오른쪽 그림과 같다. $-1 \\le x \\le 1$에서 함수 $y = \\dfrac{ax + 1}{bx + c}$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M + m$의 값은? [4.4점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "⑤",
    "solution": "그림에서 무리함수 그래프의 시작점은 $(-3, 3)$이고 $x$축과 만나는 점은 $(-2, 0)$이다. 시작점의 $x$좌표가 $-3$이므로 $-3b + 3 = 0 \\implies b = 1$ 시작점의 $y$좌표가 $3$이므로 $c = 3$ 점 $(-2, 0)$을 지나므로 $0 = a\\sqrt{-2 + 3} + 3 = a + 3 \\implies a = -3$ 따라서 유리함수는 $h(x) = \\dfrac{-3x + 1}{x + 3} = -3 + \\dfrac{10}{x + 3}$이다. $-1 \\le x \\le 1$에서 $2 \\le x + 3 \\le 4$이므로 $h(x)$는 감소한다. $M = h(-1) = \\dfrac{3 + 1}{-1 + 3} = 2$, $m = h(1) = \\dfrac{-3 + 1}{1 + 3} = -\\dfrac{1}{2}$ $\\therefore M + m = 2 + \\left(-\\dfrac{1}{2}\\right) = \\dfrac{3}{2}$ (⑤)",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "시작점 (-3,3)에서 출발해 (-2,0)을 지나며 오른쪽 아래로 내려가는 무리함수 그래프",
      "constructionSpec": {
        "capability": "sqrt-affine-spike-v1",
        "graphPlan": {
          "family": "sqrt-affine",
          "radicand": [
            "3",
            "1"
          ],
          "amplitude": "3",
          "sign": -1,
          "offset": "3",
          "sourceDomain": {
            "kind": "NATURAL_SQRT_AFFINE"
          },
          "domain": [
            -3,
            3
          ],
          "viewport": [
            -4,
            3,
            -3,
            4
          ]
        },
        "caption": "시작점 (-3,3)에서 출발해 (-2,0)을 지나며 오른쪽 아래로 내려가는 무리함수 그래프",
        "sourceQid": "Q13"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "h(x)=(-3x+1)/(x+3)은 [-1,1]에서 감소하므로 최댓값 2, 최솟값 -1/2을 갖는다.",
      "constructionSpec": {
        "capability": "rational-basic-v1",
        "graphPlan": {
          "family": "rational-basic",
          "numerator": [
            "1",
            "-3"
          ],
          "denominator": [
            "3",
            "1"
          ],
          "domain": [
            "-2",
            "3"
          ],
          "viewport": [
            -2,
            3,
            -2,
            4
          ],
          "asymptotes": {
            "x": [
              "-3"
            ],
            "y": [
              "-3"
            ]
          },
          "points": [
            {
              "id": "P",
              "x": "-1",
              "y": "2",
              "label": "(-1,2)"
            },
            {
              "id": "Q",
              "x": "1",
              "y": "-0.5",
              "label": "(1,-1/2)"
            }
          ]
        },
        "caption": "h(x)=(-3x+1)/(x+3)은 [-1,1]에서 감소하므로 최댓값 2, 최솟값 -1/2을 갖는다.",
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수 그래프 계수 결정과 유리함수의 제한 구간 최대·최소를 순차 결합한 중상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "무리함수 그래프의 시작점 $(-3,3)$과 절편 $(-2,0)$으로 $a,b,c$를 구한 뒤 $[-1,1]$에서 유리함수 $h(x)$의 최대·최소를 구한다.",
    "decisiveStep": "유리함수 $h(x)=-3+\\dfrac{10}{x+3}$이 $[-1,1]$에서 감소하므로 양 끝점 $h(-1), h(1)$이 최대·최소임을 확인한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
      "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
      "why": "high1.json H1-RPM-115(DIRECT_ACTIVE): 무리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          "무리함수",
          "그래프",
          "유리함수"
        ],
        "goal": [
          "합",
          "최댓값",
          "최솟값"
        ],
        "method": [
          "대입",
          "표준형",
          "증가감소"
        ],
        "condition": [
          "구간"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": "",
    "category": "유리함수 > 유리함수의 활용",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 활용",
      "유리함수와 그래프의 교점"
    ],
    "content": "수직선 위의 두 점 $A(3)$, $B(-2)$를 잇는 선분 $AB$를 $1 : t$ $(t > 0)$로 내분하는 점 $P$의 좌표를 $f(t)$라 할 때, 함수 $y = f(t)$의 그래프의 개형으로 옳은 것은? (단, 점선은 그래프의 점근선이다.) [4.4점]",
    "choices": [
      "(개형 1)",
      "(개형 2)",
      "(개형 3: 시작점 $(0, -2)$가 열린 점이고 $t > 0$에서 증가하며 수평점근선 $y = 3$에 가까워지는 그래프)",
      "(개형 4)",
      "(개형 5)"
    ],
    "answer": "③",
    "solution": "선분 $AB$를 $1 : t$ ($t > 0$)로 내분하는 점 $P$의 좌표는 $f(t) = \\dfrac{1 \\cdot (-2) + t \\cdot 3}{1 + t} = \\dfrac{3t - 2}{t + 1} = 3 - \\dfrac{5}{t + 1}$ $t > 0$이므로 $t + 1 > 1 \\implies 0 < \\dfrac{5}{t + 1} < 5 \\implies -2 < f(t) < 3$이다. 또한 $t$가 증가할수록 $\\dfrac{5}{t + 1}$은 감소하므로 $f(t)$는 증가하고, $t = 0$은 정의역에 포함되지 않으므로 $(0, -2)$는 빈 점(열린 점)이며 수평점근선은 $y = 3$이다. $\\therefore$ ③",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "5개 유리함수 개형 보기를 한 화면에 나열한 그림 선택지 도식은 SVG 엔진 지원 대상이 아니다.",
      "constructionSpec": {
        "reason": "5개 유리함수 개형 보기를 한 화면에 나열한 그림 선택지 도식은 SVG 엔진 지원 대상이 아니다.",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "t>0에서 f(t)=3-5/(t+1)은 열린 점 (0,-2)에서 증가하며 점근선 y=3에 가까워진다.",
      "constructionSpec": {
        "capability": "rational-basic-v1",
        "graphPlan": {
          "family": "rational-basic",
          "numerator": [
            "-2",
            "3"
          ],
          "denominator": [
            "1",
            "1"
          ],
          "domain": [
            "0",
            "8"
          ],
          "viewport": [
            -1,
            8,
            -3,
            4
          ],
          "asymptotes": {
            "x": [
              "-1"
            ],
            "y": [
              "3"
            ]
          },
          "points": [
            {
              "id": "S",
              "x": "0",
              "y": "-2",
              "label": "(0,-2)"
            }
          ]
        },
        "caption": "t>0에서 f(t)=3-5/(t+1)은 열린 점 (0,-2)에서 증가하며 점근선 y=3에 가까워진다.",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 내분점 공식을 유리함수로 표현한 뒤 양수 정의역 제한에 따른 점근선과 열린 끝점을 판별하는 중상 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "내분점 공식으로 $f(t)=\\dfrac{3t-2}{t+1}=3-\\dfrac{5}{t+1}$을 세운 뒤 $t>0$에서의 증가성, 열린 끝점 $(0,-2)$, 점근선 $y=3$을 확인한다.",
    "decisiveStep": "$t>0$ 제한에 의해 $-2<f(t)<3$이고 끝점 $(0,-2)$가 제외됨을 가려낸다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 활용",
      "l4": "유리함수와 그래프의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high1.json H1-RPM-114(DIRECT_ACTIVE): 유리함수의 활용/유리함수와 그래프의 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          "선분",
          "내분",
          "유리함수"
        ],
        "goal": [
          "그래프"
        ],
        "method": [
          "표준형",
          "점근선"
        ],
        "condition": [
          "양수",
          "증가감소"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "기본 그래프"
    ],
    "content": "함수 $y = \\dfrac{3x + k - 4}{x - 1}$의 그래프가 모든 사분면을 지나도록 하는 실수 $k$의 값의 범위는? [4.4점]",
    "choices": [
      "$k < 1$",
      "$k > 1$",
      "$1 < k < 4$",
      "$k > 4$",
      "$k < 4$"
    ],
    "answer": "④",
    "solution": "$y = \\dfrac{3x + k - 4}{x - 1} = 3 + \\dfrac{k - 1}{x - 1}$이므로 두 점근선은 $x = 1$, $y = 3$이다. (1) $k - 1 < 0$ ($k < 1$)이면 $x > 1$인 가지는 제$1, 4$사분면을, $x < 1$인 가지는 $y > 3$이므로 제$1, 2$사분면만 지나 제$3$사분면을 지나지 않는다. (2) $k - 1 > 0$ ($k > 1$)이면 $x > 1$인 가지는 제$1$사분면을 지나고, $x < 1$인 가지가 제$2, 3, 4$사분면을 모두 지나려면 $y$절편이 음수여야 한다. $x = 0$일 때 $y = \\dfrac{k - 4}{-1} = 4 - k < 0 \\implies k > 4$ ($k > 4$이면 $k > 1$도 함께 만족한다.) $\\therefore k > 4$ (④)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 유리함수의 모든 사분면 통과 조건 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "k=6(k>4)일 때 점근선 (1,3)에서 y절편 (0,-2)<0이므로 네 사분면을 모두 지난다.",
      "constructionSpec": {
        "capability": "rational-basic-v1",
        "graphPlan": {
          "family": "rational-basic",
          "numerator": [
            "2",
            "3"
          ],
          "denominator": [
            "-1",
            "1"
          ],
          "domain": [
            "-5",
            "7"
          ],
          "viewport": [
            -5,
            7,
            -4,
            8
          ],
          "asymptotes": {
            "x": [
              "1"
            ],
            "y": [
              "3"
            ]
          },
          "points": [
            {
              "id": "Y",
              "x": "0",
              "y": "-2",
              "label": "(0,-2)"
            }
          ]
        },
        "caption": "k=6(k>4)일 때 점근선 (1,3)에서 y절편 (0,-2)<0이므로 네 사분면을 모두 지난다.",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점근선 교점이 제1사분면에 있을 때 네 사분면을 모두 지나는 부호와 절편 부등식을 함께 판정하는 중상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "유리함수 $3+\\dfrac{k-1}{x-1}$의 점근선 $(1,3)$을 기준으로 $k-1>0$과 $y$절편 $4-k<0$ 조건을 연립한다.",
    "decisiveStep": "왼쪽 가지가 제$3$사분면을 지나려면 $y$절편이 음수($4-k<0$)여야 함을 포착한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 그래프",
      "l4": "기본 그래프"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
      "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
      "why": "high1.json H1-RPM-108(DIRECT_ACTIVE): 유리함수의 그래프/기본 그래프"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          "유리함수",
          "매개변수"
        ],
        "goal": [
          "범위"
        ],
        "method": [
          "표준형",
          "절편",
          "부등식"
        ],
        "condition": [
          "사분면"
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
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "",
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "단계별 선택"
    ],
    "content": "어느 학교에 댄스 동아리 $5$팀, 합창 동아리 $3$팀이 있다. 이 중 댄스 동아리 $3$팀, 합창 동아리 $2$팀을 뽑아 축제에 참가할 때, 첫 번째 공연과 세 번째 공연은 댄스 동아리가 되도록 공연 순서를 정하는 경우의 수는? [4.5점]",
    "choices": [
      "$720$",
      "$1080$",
      "$1440$",
      "$1800$",
      "$2160$"
    ],
    "answer": "②",
    "solution": "댄스 $5$팀 중 $3$팀, 합창 $3$팀 중 $2$팀을 뽑는 경우의 수: ${}_5C_3 \\times {}_3C_2 = 10 \\times 3 = 30$ 뽑힌 댄스 $3$팀 중 첫 번째와 세 번째 공연을 맡을 $2$팀을 순서대로 정하는 경우의 수: ${}_3P_2 = 6$ 남은 댄스 $1$팀과 합창 $2$팀(총 $3$팀)을 두 번째, 네 번째, 다섯 번째 자리에 배열하는 경우의 수: $3! = 6$ $\\therefore 30 \\times 6 \\times 6 = 1080$ (②)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "팀 선택 조합 후 지정 위치 순열과 나머지 순열을 곱하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선발 조합과 특정 자리 순열을 곱의 법칙으로 순차 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "참가 팀을 ${}_5C_3\\times {}_3C_2$로 뽑은 뒤 $1, 3$번째 댄스 배열 ${}_3P_2$와 나머지 $3!$을 곱한다.",
    "decisiveStep": "조합(선발)과 자리 제한 순열(${}_3P_2$), 잔여 순열($3!$)의 3단계를 정확히 곱한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "단계별 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-123(DIRECT_ACTIVE): 합·곱의 법칙/단계별 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          "구별가능"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "조합",
          "순열",
          "곱의법칙"
        ],
        "condition": [
          "자리제한"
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
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": "",
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "경우를 나누어 세기"
    ],
    "content": "다음 조건을 만족시키는 음이 아닌 정수 $a, b, c$의 모든 순서쌍 $(a, b, c)$의 개수는? [4.5점]\n\n\n(가) $a + b < c$ (나) $0 \\le a + b + c \\le 6$",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$26$",
      "$28$"
    ],
    "answer": "①",
    "solution": "$s = a + b$ ($s$는 음이 아닌 정수)라 하면, 주어진 $s$에 대하여 음이 아닌 정수쌍 $(a, b)$의 개수는 $s + 1$개이다. 조건 (가), (나)에서 $s < c$이고 $s + c \\le 6$이므로 $s + 1 \\le c \\le 6 - s$이다. 따라서 가능한 정수 $c$의 개수는 $(6 - s) - (s + 1) + 1 = 6 - 2s$개이고, $6 - 2s > 0$이므로 $s = 0, 1, 2$만 가능하다.\n\n\n* $s = 0$: $1 \\times 6 = 6$개\n* $s = 1$: $2 \\times 4 = 8$개\n* $s = 2$: $3 \\times 2 = 6$개 $\\therefore 6 + 8 + 6 = 20$ (①)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합 $s=a+b$를 기준으로 가능한 $c$의 개수와 $(a,b)$ 순서쌍 개수를 곱해 합산하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 부등식을 매개 합 $s=a+b$로 정리해 이중 순서쌍 개수를 세는 중상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "$s=a+b$로 치환하여 $(a,b)$ 쌍 수 $s+1$과 $c$의 범위 $s+1\\le c\\le 6-s$의 개수 $6-2s$를 곱해 합한다.",
    "decisiveStep": "$6-2s>0$에서 $s=0,1,2$만 가능함을 확인하고 $1\\cdot 6+2\\cdot 4+3\\cdot 2=20$을 계산한다.",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "합·곱의 법칙",
      "l4": "경우를 나누어 세기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
      "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
      "why": "high1.json H1-RPM-122(DIRECT_ACTIVE): 합·곱의 법칙/경우를 나누어 세기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          "부등식",
          "순서쌍"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "치환",
          "경우분류",
          "합의법칙"
        ],
        "condition": [
          "정수"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": "",
    "category": "집합의 뜻과 포함 관계 > 집합과 원소",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합과 원소",
      "유한집합 원소 개수"
    ],
    "content": "두 집합 $X =\\{1, 2, 3, 4\\}$, $Y =\\{a, b, c\\}$에 대하여 치역과 공역이 일치하는 $X$에서 $Y$로의 함수의 개수는? [4.6점]",
    "choices": [
      "$24$",
      "$30$",
      "$36$",
      "$42$",
      "$48$"
    ],
    "answer": "③",
    "solution": "$X$에서 $Y$로의 전체 함수의 개수: $3^4 = 81$ 치역의 원소가 $2$개 이하인 함수(공역 $a, b, c$ 중 적어도 하나를 선택하지 않는 함수)의 개수를 포함·배제의 원리로 빼면\n\n\n* 특정 $1$개 원소를 제외하는 함수의 수: ${}_3C_1 \\times 2^4 = 3 \\times 16 = 48$\n* 특정 $2$개 원소를 제외하는(상수) 함수의 수: ${}_3C_2 \\times 1^4 = 3 \\times 1 = 3$ $\\therefore 81 - 48 + 3 = 36$ (③)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유한집합 사이의 전사함수 개수를 포함·배제의 원리로 계산하는 문항이므로 그림이 필요하지 않다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치역과 공역 일치 조건을 포함·배제 원리로 정확히 계산해야 하는 중상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "전체 함수 $3^4$에서 공역 원소를 빠뜨리는 경우를 포함·배제의 원리 $3^4-{}_3C_1 2^4+{}_3C_2 1^4$로 계산한다.",
    "decisiveStep": "상수함수 $3$개가 두 번 빠졌음을 보정해 $81-48+3=36$을 얻는다.",
    "rpm": {
      "majorUnit": "집합과 명제",
      "midUnit": "집합의 뜻과 포함 관계",
      "l3": "집합과 원소",
      "l4": "유한집합 원소 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SET_CARDINALITY",
      "templateKey": "TPL_SET_CARDINALITY_DIRECT",
      "why": "high1.json H1-RPM-081(DIRECT_ACTIVE): 집합과 원소/유한집합 원소 개수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          "집합",
          "함수"
        ],
        "goal": [
          "개수"
        ],
        "method": [
          "포함배제의원리",
          "여사건"
        ],
        "condition": [
          "치역",
          "공역"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": "",
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "대응과 함수"
    ],
    "content": "아래 그림과 같이 $\\overline{AB} = 8$, $\\overline{AC} = 6$인 직각삼각형 $ABC$ ($\\angle A = 90^\\circ$) 내부에 한 변이 선분 $BC$ 위에 있고 두 꼭짓점이 각각 선분 $AB, AC$ 위에 있는 직사각형의 넓이의 최댓값은? [4.6점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$16$"
    ],
    "answer": "④",
    "solution": "$\\triangle ABC$에서 $\\overline{BC} = \\sqrt{8^2 + 6^2} = 10$이고, 꼭짓점 $A$에서 빗변 $BC$에 내린 높이는 $h = \\dfrac{8 \\times 6}{10} = \\dfrac{24}{5}$이다. 직사각형의 높이를 $h$의 $t$배($0 < t < 1$), 즉 $\\dfrac{24}{5}t$라 하면 닮음에 의하여 직사각형의 가로 길이는 $10(1 - t)$이다. 직사각형의 넓이 $S$는 $S = 10(1 - t) \\cdot \\dfrac{24}{5}t = 48t(1 - t) = 12 - 48\\left(t - \\dfrac{1}{2}\\right)^2$ $\\therefore t = \\dfrac{1}{2}$일 때 최댓값은 $12$ (④)",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직각삼각형 내부의 빗변 위 내접 직사각형 도식은 SVG 엔진 지원 대상이 아니다.",
      "constructionSpec": {
        "reason": "직각삼각형 내부의 빗변 위 내접 직사각형 도식은 SVG 엔진 지원 대상이 아니다.",
        "sourceQid": "Q19"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "닮음비를 변수 $t$로 설정해 직사각형 넓이의 이차함수 최댓값을 구한다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직각삼각형의 닮음비를 변수화하여 넓이 이차함수의 최댓값을 구하는 중상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "직사각형 높이 비를 $t$로 두어 닮음으로 가로 길이 $10(1-t)$를 구하고 넓이 이차식 $48t(1-t)$의 최댓값을 찾는다.",
    "decisiveStep": "$S=48t(1-t)$를 완전제곱식으로 변형해 $t=\\dfrac{1}{2}$에서 최댓값 $12$를 구한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 뜻",
      "l4": "대응과 함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_DEFINITION_JUDGMENT",
      "templateKey": "TPL_FUNCTION_JUDGMENT_MAPPING",
      "why": "high1.json H1-RPM-100(DIRECT_ACTIVE): 함수의 뜻/대응과 함수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          "직각삼각형",
          "직사각형"
        ],
        "goal": [
          "최댓값",
          "넓이"
        ],
        "method": [
          "닮음",
          "완전제곱식"
        ],
        "condition": [
          "직각"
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
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": "",
    "category": "무리함수 > 무리함수의 활용",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 활용",
      "무리함수의 교점"
    ],
    "content": "[서술형 1] 두 집합 $A = {(x, y) \\mid y = \\sqrt{-2x + 6}}$, $B = {(x, y) \\mid y = -x + k}$에 대하여 다음을 만족하는 실수 $k$의 값 또는 범위를 구하는 과정을 서술하시오. [5점]\n\n\n(1) $n(A \\cap B) = 2$ (2) $n(A \\cap B) = 1$ (3) $n(A \\cap B) = 0$",
    "choices": [],
    "answer": "(1) $3 \\le k < \\dfrac{7}{2}$  (2) $k < 3$ 또는 $k = \\dfrac{7}{2}$  (3) $k > \\dfrac{7}{2}$",
    "solution": "$y = \\sqrt{-2x + 6}$에서 $y \\ge 0$이고 $y^2 = -2x + 6 \\implies x = \\dfrac{6 - y^2}{2}$이다. 이를 $y = -x + k$에 대입하면 $y = -\\dfrac{6 - y^2}{2} + k \\implies y^2 - 2y + 2k - 6 = 0 \\implies (y - 1)^2 = 7 - 2k$ $d = \\sqrt{7 - 2k}$ ($7 - 2k \\ge 0$)라 하면 가능한 $y$는 $1 \\pm d$이고, 교점이 되려면 $y \\ge 0$이어야 한다. (1) $n(A \\cap B) = 2$: 서로 다른 두 근 $1 - d, 1 + d$가 모두 $0$ 이상이어야 하므로 $0 < d \\le 1 \\implies 0 < 7 - 2k \\le 1 \\implies 3 \\le k < \\dfrac{7}{2}$ (2) $n(A \\cap B) = 1$: $d > 1$ ($1 - d < 0 < 1 + d$)이거나 $d = 0$ (중근 $y = 1$)이어야 하므로 $k < 3$ 또는 $k = \\dfrac{7}{2}$ (3) $n(A \\cap B) = 0$: 실수해 자체가 없어야 하므로 $7 - 2k < 0 \\implies k > \\dfrac{7}{2}$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 무리함수와 직선의 교점 개수 조건 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "y=√(-2x+6)과 직선 y=-x+k는 k=3에서 시작점을 지나고 k=7/2에서 접한다.",
      "constructionSpec": {
        "capability": "multi-curve-figure-v1",
        "graphPlan": {
          "family": "multi-curve",
          "curves": [
            {
              "id": "sq",
              "kind": "SQRT",
              "radicand": [
                "6",
                "-2"
              ],
              "amplitude": "1",
              "sign": 1,
              "offset": "0",
              "domain": [
                "-3",
                "3"
              ]
            }
          ],
          "overlays": {
            "lines": [
              {
                "id": "l1",
                "slope": "-1",
                "intercept": "3"
              },
              {
                "id": "l2",
                "slope": "-1",
                "intercept": "3.5"
              }
            ]
          },
          "axisTickValues": {
            "x": [
              "3"
            ],
            "y": [
              "0"
            ]
          }
        },
        "caption": "y=√(-2x+6)과 직선 y=-x+k는 k=3에서 시작점을 지나고 k=7/2에서 접한다.",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수 치역 조건 $y\\ge 0$을 반영해 이차방정식 근의 부호와 판별식으로 교점 개수를 분류하는 중상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$x=\\dfrac{6-y^2}{2}$를 직선에 대입해 얻은 $(y-1)^2=7-2k$의 해 $1\\pm\\sqrt{7-2k}$ 중 $y\\ge 0$인 해의 개수로 $k$ 범위를 나눈다.",
    "decisiveStep": "시작점 $(3,0)$을 지나는 $k=3$과 접선 $k=\\dfrac{7}{2}$를 경계로 교점 $2, 1, 0$개 범위를 정확히 분할한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "무리함수",
      "l3": "무리함수의 활용",
      "l4": "무리함수의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
      "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
      "why": "high1.json H1-RPM-121(DIRECT_ACTIVE): 무리함수의 활용/무리함수의 교점"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          "무리함수",
          "직선",
          "집합"
        ],
        "goal": [
          "범위"
        ],
        "method": [
          "치환",
          "판별식",
          "경우분류"
        ],
        "condition": [
          "교점",
          "접함"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": "",
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "평행이동"
    ],
    "content": "[서술형 2] 좌표평면 위에 함수 $$f(x) = \\begin{cases} \\\\ dfrac{9}{x} & (x > 0) \\ \\\\ dfrac{4}{x} & (x < 0) \\end{cases}$$ 의 그래프와 직선 $y = -x$가 있다. 함수 $y = f(x)$의 그래프 위의 점 $P$를 지나고 $x$축에 수직인 직선이 직선 $y = -x$와 만나는 점을 $Q$, 점 $Q$를 지나고 $y$축에 수직인 직선이 $y = f(x)$와 만나는 점을 $R$이라 할 때, $\\triangle PQR$의 넓이의 최솟값을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$\\dfrac{25}{2}$",
    "solution": "점 $P$의 $x$좌표를 $t$ ($t \\ne 0$)라 하자. (1) $t > 0$일 때: $P\\left(t, \\dfrac{9}{t}\\right)$, $Q(t, -t)$. $R$의 $y$좌표가 $-t < 0$이므로 $\\dfrac{4}{x} = -t \\implies R\\left(-\\dfrac{4}{t}, -t\\right)$. $\\overline{PQ} = t + \\dfrac{9}{t}$, $\\overline{QR} = t + \\dfrac{4}{t}$ (2) $t < 0$일 때: $u = -t > 0$이라 하면 $P\\left(-u, -\\dfrac{4}{u}\\right)$, $Q(-u, u)$, $R\\left(\\dfrac{9}{u}, u\\right)$이므로 $\\overline{PQ} = u + \\dfrac{4}{u}$, $\\overline{QR} = u + \\dfrac{9}{u}$ 따라서 두 경우 모두 $u = |t| > 0$에 대하여 $\\triangle PQR$의 넓이 $S$는 $S = \\dfrac{1}{2}\\left(u + \\dfrac{9}{u}\\right)\\left(u + \\dfrac{4}{u}\\right) = \\dfrac{1}{2}\\left(u^2 + 13 + \\dfrac{36}{u^2}\\right) = \\dfrac{u^2}{2} + \\dfrac{18}{u^2} + \\dfrac{13}{2}$ 산술평균과 기하평균의 관계에 의하여 $\\dfrac{u^2}{2} + \\dfrac{18}{u^2} \\ge 2\\sqrt{\\dfrac{u^2}{2} \\cdot \\dfrac{18}{u^2}} = 2 \\times 3 = 6$ (등호는 $u = \\sqrt{6}$일 때 성립) $\\therefore S \\ge 6 + \\dfrac{13}{2} = \\dfrac{25}{2}$ (최솟값: $\\dfrac{25}{2}$)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문에 그림이 없는 조각 유리함수 위 직각삼각형 넓이 최솟값 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "t>0과 t<0 모두 넓이 식이 ½(u+9/u)(u+4/u)로 같아 u=√6일 때 최솟값 25/2를 갖는다.",
      "constructionSpec": {
        "capability": "multi-curve-figure-v1",
        "graphPlan": {
          "family": "multi-curve",
          "curves": [
            {
              "id": "f1",
              "kind": "RATIONAL",
              "numerator": [
                "9",
                "0"
              ],
              "denominator": [
                "0",
                "1"
              ],
              "domain": [
                "0.8",
                "7"
              ]
            },
            {
              "id": "f2",
              "kind": "RATIONAL",
              "numerator": [
                "4",
                "0"
              ],
              "denominator": [
                "0",
                "1"
              ],
              "domain": [
                "-7",
                "-0.5"
              ]
            }
          ],
          "overlays": {
            "lines": [
              {
                "id": "l",
                "slope": "-1",
                "intercept": "0"
              }
            ]
          },
          "axisTickValues": {
            "x": [
              "0"
            ],
            "y": [
              "0"
            ]
          }
        },
        "caption": "t>0과 t<0 모두 넓이 식이 ½(u+9/u)(u+4/u)로 같아 u=√6일 때 최솟값 25/2를 갖는다.",
        "sourceQid": "Q21"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조각 유리함수와 직선 위의 좌표를 부호별로 구해 공통 넓이 식을 도출하고 산술·기하평균으로 최솟값을 구하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$P$의 $x$좌표 $t>0$과 $t<0$ 모두에서 $\\triangle PQR$ 넓이가 $\\dfrac{1}{2}(u+\\dfrac{9}{u})(u+\\dfrac{4}{u})$로 같음을 확인한 뒤 산술·기하평균 부등식을 적용한다.",
    "decisiveStep": "전개식 $\\dfrac{u^2}{2}+\\dfrac{18}{u^2}+\\dfrac{13}{2}$에 산술·기하평균을 적용해 최솟값 $\\dfrac{25}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "유리함수",
      "l3": "유리함수의 그래프",
      "l4": "평행이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
      "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
      "why": "high1.json H1-RPM-109(DIRECT_ACTIVE): 유리함수의 그래프/평행이동"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          "조각함수",
          "유리함수",
          "삼각형"
        ],
        "goal": [
          "최솟값",
          "넓이"
        ],
        "method": [
          "좌표",
          "산술기하평균"
        ],
        "condition": [
          "수선",
          "등호조건"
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
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8.0,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-COMPOSITE_FUNCTION",
    "conceptClusterKey": "",
    "category": "함수 > 합성함수",
    "tags": [
      "함수",
      "합성함수",
      "정의역 조건"
    ],
    "content": "[서술형 3] 아래 그림과 같이 길이가 $4$인 선분 $AB$를 지름으로 하는 반원 위를 움직이는 점 $P$에 대하여 선분 $PA$와 선분 $PB$의 중점을 각각 $M, N$이라 할 때, $\\overline{AN} \\times \\overline{BM}$의 최댓값을 구하고 그 과정을 서술하시오. [8점]",
    "choices": [],
    "answer": "$10$",
    "solution": "선분 $AB$가 반원의 지름이므로 $\\angle APB = 90^\\circ$이다. $\\overline{AP} = x$, $\\overline{BP} = y$ ($x > 0, y > 0$)라 하면 피타고라스 정리에 의하여 $x^2 + y^2 = 4^2 = 16$이다. 직각삼각형 $APN$과 $BPM$에서 중점 $M, N$까지의 거리는 $\\overline{AN}^2 = x^2 + \\left(\\dfrac{y}{2}\\right)^2 = x^2 + \\dfrac{y^2}{4}$, $\\overline{BM}^2 = y^2 + \\left(\\dfrac{x}{2}\\right)^2 = y^2 + \\dfrac{x^2}{4}$ $u = x^2$ ($0 < u < 16$)이라 두면 $y^2 = 16 - u$이므로 $\\overline{AN}^2 = u + \\dfrac{16 - u}{4} = \\dfrac{16 + 3u}{4}$, $\\overline{BM}^2 = 16 - u + \\dfrac{u}{4} = \\dfrac{64 - 3u}{4}$ 따라서 $(\\overline{AN} \\times \\overline{BM})^2 = \\dfrac{(16 + 3u)(64 - 3u)}{16} = \\dfrac{-9u^2 + 144u + 1024}{16} = \\dfrac{1600 - 9(u - 8)^2}{16} \\le \\dfrac{1600}{16} = 100$ 등호는 $u = 8$, 즉 $x = y = 2\\sqrt{2}$일 때 성립하고 $\\overline{AN} \\times \\overline{BM} > 0$이므로 $\\therefore \\overline{AN} \\times \\overline{BM}$의 최댓값은 $10$",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "지름 AB인 반원 위 점 P와 두 변의 중점 M, N 도식은 SVG 엔진 지원 대상이 아니다.",
      "constructionSpec": {
        "reason": "지름 AB인 반원 위 점 P와 두 변의 중점 M, N 도식은 SVG 엔진 지원 대상이 아니다.",
        "sourceQid": "Q22"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "원주각 직각 조건과 피타고라스 정리를 이용해 길이 곱의 제곱을 이차식으로 환원하여 최댓값을 구한다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반원의 직각 조건에서 중선 길이의 곱을 일변수 이차함수의 최댓값 문제로 환원하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "지름 원주각 $\\angle APB=90^\\circ$에서 $x^2+y^2=16$을 얻고, $\\overline{AN}^2\\cdot\\overline{BM}^2$을 $u=x^2$의 이차식으로 나타내 최댓값을 구한다.",
    "decisiveStep": "$(16+3u)(64-3u)$의 최댓값이 $u=8$에서 $1600$임을 확인해 길이 곱 최댓값 $\\sqrt{100}=10$을 구한다.",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "합성함수",
      "l4": "정의역 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COMPOSITION_PROPERTIES",
      "templateKey": "TPL_COMPOSITION_RELATION_CONDITION",
      "why": "high1.json H1-RPM-103(DIRECT_ACTIVE): 합성함수/정의역 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_2학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          "반원",
          "직각삼각형",
          "중점"
        ],
        "goal": [
          "최댓값",
          "곱"
        ],
        "method": [
          "피타고라스정리",
          "치환",
          "완전제곱식"
        ],
        "condition": [
          "직각"
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": ""
  }
];
