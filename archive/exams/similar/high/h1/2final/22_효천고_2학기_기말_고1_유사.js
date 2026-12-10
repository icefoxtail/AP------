/* 2022학년도 효천고 고1 2학기 기말고사 유사시험지 */
window.examTitle = "22_효천고_2학기_기말_고1_유사";
window.examDisplayTitle = "22_효천고_2학기_기말_고1_유사";
window.examMeta = {
  "stem": "22_효천고_2학기_기말_고1_유사",
  "sourceArchiveFile": "original/high/h1/2final/22_효천고_2학기_기말_고1_기출.js",
  "examFolder": "2final",
  "grade": "고1",
  "subject": "고1",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-17"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-INVERSE_FUNCTION",
    "conceptClusterKey": null,
    "category": "함수 > 역함수",
    "tags": [
      "함수",
      "역함수",
      "역함수 구하기"
    ],
    "content": "함수 $y = -x + 3$의 역함수는?",
    "choices": [
      "$y = x + 3$",
      "$y = -x + 3$",
      "$y = -x - 3$",
      "$y = \\frac{1}{3}x + 1$",
      "$y = -\\frac{1}{3}x + 1$"
    ],
    "answer": "②",
    "solution": "$y = -x + 3$에서 $x$와 $y$를 서로 바꾸면 $x = -y + 3$입니다. 이를 $y$에 대하여 정리하면 $$y = -x + 3$$ 따라서 역함수는 $y = -x + 3$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역함수 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 구하기 정의를 일차식에 바로 적용하는 1단계 문항",
    "primaryMethod": "y=-x+3에서 x와 y를 교환한 뒤 y에 대해 정리하여 역함수 도출",
    "decisiveStep": "기울기가 -1인 일차함수의 역함수가 자기 자신과 일치함을 확인",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "역함수",
      "l4": "역함수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_INVERSE_VALUE",
      "templateKey": "TPL_INVERSE_FUNCTION_FORM",
      "why": "high1.json H1-RPM-104(DIRECT_ACTIVE): 역함수/역함수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "대칭성",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_INVERSE_VALUE",
    "templateKey": "TPL_INVERSE_FUNCTION_FORM",
    "rpmPrimaryRecordId": "H1-RPM-104"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "평행이동"
    ],
    "content": "함수 $f(x) = \\frac{3x + 2}{2x - 5}$의 역함수가 $f^{-1}(x) = \\frac{ax + b}{2x + c}$일 때, 상수 $a, b, c$의 합 $a + b + c$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$y = \\frac{3x + 2}{2x - 5}$에서 $x$와 $y$를 서로 바꾸면 $$x = \\frac{3y + 2}{2y - 5} \\implies x(2y - 5) = 3y + 2$$ $$(2x - 3)y = 5x + 2 \\implies y = \\frac{5x + 2}{2x - 3}$$ 따라서 $a = 5$, $b = 2$, $c = -3$이므로 $a + b + c = 5 + 2 - 3 = 4$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차분수함수의 역함수 식 변형과 계수 비교를 결합한 기본 문항",
    "primaryMethod": "유리함수 y=(3x+2)/(2x-5)에서 x, y 교환 후 y에 대해 정리해 계수 a, b, c 비교",
    "decisiveStep": "(2x-3)y = 5x+2로 동류항 정리",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "상등",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_TRANSFORM",
    "templateKey": "TPL_FUNCTION_GRAPH_TRANSLATION",
    "rpmPrimaryRecordId": "H1-RPM-109"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "단계별 선택"
    ],
    "content": "다항식 $(a + b + c)(x + y) - (a + b + c + d)(p + q + r)$을 전개하였을 때 항의 개수는?",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "앞의 다항식 $(a + b + c)(x + y)$의 전개식에는 $3 \\times 2 = 6$개의 항이 있고, 뒤의 다항식 $(a + b + c + d)(p + q + r)$의 전개식에는 $4 \\times 3 = 12$개의 항이 있습니다. 두 전개식에는 같은 문자곱으로 이루어진 동류항이 없으므로 전체 항의 개수는 합의 법칙에 의하여 $6 + 12 = 18$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱의 법칙 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합의 법칙과 곱의 법칙을 다항식 항 개수에 직접 적용하는 1단계 문항",
    "primaryMethod": "두 다항식 곱의 항의 개수 3×2와 4×3을 곱의 법칙으로 구하고 동류항 부재 확인 후 합산",
    "decisiveStep": "서로 다른 문자 집합의 곱이므로 동류항 소거가 없음을 확인",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "곱의법칙",
            "src": "stem"
          },
          {
            "term": "합의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
    "rpmPrimaryRecordId": "H1-RPM-123"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_APPLICATION",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 활용",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 활용",
      "유리함수와 그래프의 교점"
    ],
    "content": "유리함수 $y = \\frac{3 - 4x}{x - 2}$의 그래프가 두 직선 $y = -x + a$, $y = x + b$에 대하여 대칭일 때, 상수 $a + b$의 값은?",
    "choices": [
      "$-10$",
      "$-8$",
      "$-6$",
      "$-4$",
      "$-2$"
    ],
    "answer": "②",
    "solution": "$$y = \\frac{-4(x - 2) - 5}{x - 2} = -\\frac{5}{x - 2} - 4$$ 그래프의 대칭의 중심은 두 점근선의 교점 $(2, -4)$입니다. 대칭축은 점 $(2, -4)$를 지나고 기울기가 $\\pm 1$인 두 직선이므로\n\n\n* 기울기가 $-1$인 직선: $y + 4 = -(x - 2) \\implies y = -x - 2$ ($a = -2$)\n* 기울기가 $1$인 직선: $y + 4 = x - 2 \\implies y = x - 6$ ($b = -6$)\n\n\n따라서 $a + b = -2 + (-6) = -8$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 점근선 교점과 선대칭 직선 공식을 순서대로 적용하는 기본 문항",
    "primaryMethod": "표준형 -5/(x-2)-4에서 대칭 중심 (2, -4)를 찾아 기울기 ±1인 두 대칭축 식 도출",
    "decisiveStep": "표준형 변환으로 대칭 중심 (2, -4)를 읽고 직선식에 대입",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "표준형",
            "src": "stem"
          },
          {
            "term": "점근선",
            "src": "stem"
          },
          {
            "term": "대칭성",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_INTERSECTION",
    "templateKey": "TPL_FUNCTION_INTERSECTION_TWO_FUNCTIONS",
    "rpmPrimaryRecordId": "H1-RPM-114"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "함수 $y = \\sqrt{a + x}$의 역함수의 그래프가 점 $(4, 2)$를 지날 때, 상수 $a$의 값은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "역함수의 그래프가 점 $(4, 2)$를 지나므로 원래 함수 $y = \\sqrt{a + x}$의 그래프는 점 $(2, 4)$를 지납니다. $$4 = \\sqrt{a + 2} \\implies 16 = a + 2 \\implies a = 14$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 그래프의 대칭 성질 f(2)=4를 바로 대입하면 풀리는 1단계 문항",
    "primaryMethod": "역함수의 점 (4, 2)를 원함수의 점 (2, 4)로 바꾸어 y=sqrt(a+x)에 대입",
    "decisiveStep": "역함수를 직접 구하지 않고 대칭점 (2, 4)를 원함수에 대입",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "대입",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리함수",
            "src": "stem"
          },
          {
            "term": "점",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-115"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "단계별 선택"
    ],
    "content": "$100$원짜리 동전 $1$개, $50$원짜리 동전 $3$개, $10$원짜리 동전 $4$개가 있다. 이 동전의 일부 또는 전부를 사용하여 지불할 수 있는 방법의 수를 $A$, 지불할 수 있는 금액의 수를 $B$라 할 때, $A + B$의 값은? (단, $0$원을 지불하는 것은 제외한다.)",
    "choices": [
      "$68$",
      "$70$",
      "$72$",
      "$74$",
      "$76$"
    ],
    "answer": "①",
    "solution": "1. 지불 방법의 수 $A$: $100$원($0, 1$개), $50$원($0, 1, 2, 3$개), $10$원($0, 1, 2, 3, 4$개) 중 $0$원 지불($1$가지)을 제외하면 $$A = 2 \\times 4 \\times 5 - 1 = 39$$\n2. 지불 금액의 수 $B$: $50$원짜리 $3$개와 $10$원짜리 $4$개로 $10$원 단위로 $0$원부터 $190$원까지 모두 만들 수 있고, 여기에 $100$원짜리 $1$개를 더하면 $100$원부터 $290$원까지 모두 만들 수 있습니다. 따라서 $0$원을 제외하면 $10$원부터 $290$원까지 모두 가능하므로 $$B = 29$$\n\n\n따라서 $A + B = 39 + 29 = 68$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱의 법칙 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "지불 방법과 중복 금액이 발생하는 지불 금액의 차이를 정확히 구분해 계산해야 함",
    "primaryMethod": "지불 방법 수 A=2×4×5-1=39와 50원·100원 환산으로 10원 단위 금액 수 B=29를 각각 산출",
    "decisiveStep": "큰 단위 동전을 작은 단위로 환전해 중복 금액을 제거하는 지불 금액 계산",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "곱의법칙",
            "src": "stem"
          },
          {
            "term": "환전",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
    "rpmPrimaryRecordId": "H1-RPM-123"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "$1 \\le r < n$일 때, 다음 등식이 성립함을 보인 것이다. 빈칸 (가), (나)에 알맞은 것은? $$(n - r) \\times {}_n\\mathrm{C}r = (n - r) \\times \\frac{\\text{(가)}}{r!(n - r)!} = \\frac{n \\times (n - 1)!}{r!(n - r - 1)!} = n \\times \\frac{(n - 1)!}{r!\\text{(나)}} = n \\times {}{n-1}\\mathrm{C}_r$$",
    "choices": [
      "(가): $(n-1)!$, (나): $(n-r)!$",
      "(가): $(n-1)!$, (나): $(n-r-1)!$",
      "(가): $n!$, (나): $(n-r)!$",
      "(가): $n!$, (나): $(n-r-1)!$",
      "(가): $r!$, (나): $(n-r-1)!$"
    ],
    "answer": "④",
    "solution": "${}_n\\mathrm{C}r = \\frac{n!}{r!(n - r)!}$이므로 (가)에는 $n!$이 들어갑니다. 또한 ${}{n-1}\\mathrm{C}_r = \\frac{(n - 1)!}{r!{(n - 1) - r}!} = \\frac{(n - 1)!}{r!(n - r - 1)!}$이므로 (나)에는 $(n - r - 1)!$이 들어갑니다. 따라서 알맞은 것은 ④입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 뜻과 계산 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합의 팩토리얼 정의식을 빈칸 전후와 대조하면 바로 채워지는 문항",
    "primaryMethod": "조합의 팩토리얼 정의를 (n-r)·{}_nC_r = n·{}_{n-1}C_r 증명식에 대입하여 빈칸 추론",
    "decisiveStep": "{}_{n-1}C_r의 분모 인자가 {(n-1)-r}! = (n-r-1)!임을 확인",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 뜻과 계산",
      "l4": "조합 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-128(DIRECT_ACTIVE): 조합의 뜻과 계산/조합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "팩토리얼",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "상등",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "rpmPrimaryRecordId": "H1-RPM-128"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "일렬 배열"
    ],
    "content": "다음 중 ${}_n\\mathrm{P}_r$이 아닌 것은? (단, $2\\le r<n$)",
    "choices": [
      "$n(n - 1)(n - 2)\\cdots(n - r + 1)$",
      "$\\frac{n!}{(n - r)!}$",
      "$n \\times {}_{n-1}\\mathrm{P}_{r-1}$",
      "${}_{n-1}\\mathrm{P}_{r} + r \\times {}_{n-1}\\mathrm{P}_{r-1}$",
      "${}_{n-1}\\mathrm{P}_{r-1} + {}_{n-1}\\mathrm{P}_r$"
    ],
    "answer": "⑤",
    "solution": "* ①, ②: ${}_n\\mathrm{P}_r$의 정의입니다.\n* ③: $n \\times \\frac{(n - 1)!}{(n - r)!} = \\frac{n!}{(n - r)!} = {}_n\\mathrm{P}_r$\n* ④: $\\frac{(n - 1)!}{(n - 1 - r)!} + r \\cdot \\frac{(n - 1)!}{(n - r)!} = \\frac{(n - r)(n - 1)! + r(n - 1)!}{(n - r)!} = \\frac{n!}{(n - r)!} = {}_n\\mathrm{P}_r$\n* ⑤: $\\frac{(n - 1)!}{(n - r)!} + \\frac{(n - 1)!}{(n - 1 - r)!} = \\frac{(n - r + 1)(n - 1)!}{(n - r)!} \\ne {}_n\\mathrm{P}_r$\n\n\n따라서 ${}_n\\mathrm{P}_r$이 아닌 것은 ⑤입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열 공식 변형을 팩토리얼 통분으로 검증하는 문항",
    "primaryMethod": "5개 선지를 모두 팩토리얼 꼴로 통분·정리하여 n!/(n-r)!와 항등 일치 여부 판별",
    "decisiveStep": "④의 r×{}_{n-1}P_{r-1}과 ⑤의 계수 없는 합을 통분해 차이 구분",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "팩토리얼",
            "src": "stem"
          },
          {
            "term": "통분",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "상등",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-124"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_RESTRICTED",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "특정 조건 배열"
    ],
    "content": "등식 ${}_{2n}\\mathrm{P}2 - {}{n+1}\\mathrm{P}_2 - 90 = 0$을 만족시키는 자연수 $n$의 값은?",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "④",
    "solution": "${}_{2n}\\mathrm{P}2 = 2n(2n - 1)$, ${}{n+1}\\mathrm{P}_2 = (n + 1)n$이므로 대입하면 $$2n(2n - 1) - n(n + 1) - 90 = 0$$ $$4n^2 - 2n - n^2 - n - 90 = 0 \\implies 3n^2 - 3n - 90 = 0$$ $$n^2 - n - 30 = 0 \\implies (n - 6)(n + 5) = 0$$ $n$은 자연수이므로 $n = 6$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "순열 기호를 다항식으로 풀면 바로 이차방정식이 되는 기본 계산 문항",
    "primaryMethod": "{}_mP_2 = m(m-1)을 대입해 n에 대한 이차방정식 n^2-n-30=0 풀이",
    "decisiveStep": "자연수 조건으로 음수 근 -5를 제외하고 n=6 선택",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "경우의 수와 순열",
      "l3": "순열",
      "l4": "특정 조건 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "high1.json H1-RPM-125(DIRECT_ACTIVE): 순열/특정 조건 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "이차방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-125"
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
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_BASIC",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 뜻과 계산",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 뜻과 계산",
      "조합 계산"
    ],
    "content": "가로선 $4$개와 세로선 $5$개가 같은 간격으로 놓여 모든 가로선과 세로선이 서로 수직으로 만난다. 이들로 이루어지는 정사각형이 아닌 직사각형의 개수는?",
    "choices": [
      "$25$",
      "$30$",
      "$35$",
      "$40$",
      "$45$"
    ],
    "answer": "④",
    "solution": "가로선 $4$개 중 $2$개, 세로선 $5$개 중 $2$개를 선택하면 직사각형이 하나 결정되므로 전체 직사각형의 개수는 $${}_4\\mathrm{C}_2 \\times {}_5\\mathrm{C}_2 = 6 \\times 10 = 60$$ 이 중 정사각형의 개수는 한 변의 길이에 따라\n\n\n* $1 \\times 1$: $3 \\times 4 = 12$개\n* $2 \\times 2$: $2 \\times 3 = 6$개\n* $3 \\times 3$: $1 \\times 2 = 2$개 이므로 모두 $12 + 6 + 2 = 20$개입니다. 따라서 정사각형이 아닌 직사각형의 개수는 $60 - 20 = 40$입니다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "가로선 4개, 세로선 5개 등간격 수직 격자 도형",
      "constructionSpec": {
        "qid": "Q10",
        "engine": "UNSUPPORTED",
        "reason": "가로선 4개, 세로선 5개 등간격 수직 격자 도형",
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 조합 계산과 정사각형 크기별 경우 분류를 결합한 표준 문항",
    "primaryMethod": "전체 직사각형 {}_4C_2×{}_5C_2=60에서 변 길이별 정사각형(12+6+2=20) 차감",
    "decisiveStep": "가로 4칸, 세로 3칸 격자에서 크기별 정사각형 개수를 누락 없이 차감",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "직사각형",
            "src": "stem"
          },
          {
            "term": "수직",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_H1_BINOMIAL_PARAMETER_RELATION",
    "rpmPrimaryRecordId": "H1-RPM-277"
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
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-03",
    "subUnitKey": "H15-SB-03-FUNCTION_RELATION",
    "conceptClusterKey": null,
    "category": "함수 > 함수의 뜻",
    "tags": [
      "함수",
      "함수의 뜻",
      "정의역·공역·치역"
    ],
    "content": "집합 $A =\\{1, 2, 3, 4, 5, 6\\}$일 때, $A$에서 $A$로의 함수 중 다음 조건을 모두 만족시키는 함수 $f$의 개수는? (가) 함수 $f$의 역함수가 존재한다. (나) 정의역 $A$의 오직 한 원소 $n$에 대하여 $f(n + 2) - f(n) = 5$이다.",
    "choices": [
      "$4 \\times 4!$",
      "$5!$",
      "$4 \\times 5!$",
      "$5 \\times 4!$",
      "$6!$"
    ],
    "answer": "①",
    "solution": "조건 (가)에 의해 $f$는 일대일대응입니다. 조건 (나)에서 $f(n + 2) - f(n) = 5$가 성립하려면 집합 $A$의 최댓값과 최솟값의 차가 $5$이므로 반드시 $f(n) = 1$, $f(n + 2) = 6$이어야 합니다. $n \\in A$이고 $n + 2 \\in A$이므로 가능한 $n$은 $1, 2, 3, 4$의 $4$가지입니다. 각 $n$에 대하여 $f(n) = 1$, $f(n + 2) = 6$으로 고정하면 나머지 $4$개의 정의역 원소에 $\\{2, 3, 4, 5\\}$를 일대일로 대응시키는 방법은 $4!$가지입니다. (또한 $1, 6$이 한 번씩만 쓰이므로 다른 $n'$에서 차가 $5$가 될 수 없습니다.) 따라서 구하는 함수 $f$의 개수는 $4 \\times 4!$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "함수의 뜻 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 존재(일대일대응)와 함숫값 차이 조건을 결합해 유일한 값 쌍을 추론해야 함",
    "primaryMethod": "일대일대응에서 차가 5인 두 값이 1과 6뿐임을 이용해 f(n)=1, f(n+2)=6 위치 4가지와 나머지 4! 곱셈",
    "decisiveStep": "f(n+2)-f(n)=5를 만족시키는 유일한 공역 순서쌍이 (1, 6)임을 포착",
    "rpm": {
      "majorUnit": "함수",
      "midUnit": "함수",
      "l3": "함수의 뜻",
      "l4": "정의역·공역·치역"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
      "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION",
      "why": "high1.json H1-RPM-101(DIRECT_ACTIVE): 함수의 뜻/정의역·공역·치역"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "일대일대응",
            "src": "stem"
          },
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "함숫값",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_DOMAIN_RANGE_SURJECTIVITY",
    "templateKey": "TPL_DOMAIN_CODOMAIN_RANGE_CONDITION",
    "rpmPrimaryRecordId": "H1-RPM-101"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-07",
    "subUnitKey": "H15-SB-07-PERMUTATION_BASIC",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 순열",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "순열",
      "일렬 배열"
    ],
    "content": "$orange$의 $6$개의 문자를 사전식으로 배열할 때, $300$번째에 있는 단어는?",
    "choices": [
      "$genora$",
      "$gnearo$",
      "$gneroa$",
      "$gnorea$",
      "$gonear$"
    ],
    "answer": "③",
    "solution": "$orange$의 $6$개 문자를 알파벳 순서대로 쓰면 $a < e < g < n < o < r$입니다.\n\n\n1. 첫 글자 묶음의 크기: $5! = 120$개\n   * $a\\dots$: $1 \\sim 120$번째\n   * $e\\dots$: $121 \\sim 240$번째\n   * $g\\dots$: $241 \\sim 360$번째 $\\implies$ 첫 글자는 $g$, $g$ 묶음 내 $300 - 240 = 60$번째\n2. $g$ 다음 둘째 글자 묶음의 크기: $4! = 24$개 (남은 문자 $a, e, n, o, r$)\n   * $ga\\dots$: $1 \\sim 24$번째\n   * $ge\\dots$: $25 \\sim 48$번째\n   * $gn\\dots$: $49 \\sim 72$번째 $\\implies$ 둘째 글자는 $n$, $gn$ 묶음 내 $60 - 48 = 12$번째\n3. $gn$ 다음 셋째 글자 묶음의 크기: $3! = 6$개 (남은 문자 $a, e, o, r$)\n   * $gna\\dots$: $1 \\sim 6$번째\n   * $gne\\dots$: $7 \\sim 12$번째 $\\implies$ 셋째 글자는 $e$, $gne$ 묶음 내 $6$번째(마지막)\n4. 남은 문자 $a, o, r$의 사전식 배열 중 마지막($6$번째)은 역순인 $roa$입니다.\n\n\n따라서 $300$번째 단어는 $gneroa$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "6문자 사전식 배열에서 세 단계 자릿수 분기를 연속으로 추적해야 하는 문항",
    "primaryMethod": "알파벳 순서 a<e<g<n<o<r에서 5!, 4!, 3! 묶음으로 300번째 위치를 단계별 축소",
    "decisiveStep": "gne 묶음의 마지막(6번째) 배열이 남은 문자 a, o, r의 역순 roa임을 판단",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "팩토리얼",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "순서",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-124"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": null,
    "category": "무리함수 > 무리함수의 활용",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 활용",
      "무리함수의 교점"
    ],
    "content": "두 함수 $f(x) = \\frac{1}{6}x^2 + \\frac{1}{6}k$ ($x \\ge 0$), $g(x) = \\sqrt{6x - k}$에 대하여 $y = f(x)$, $y = g(x)$의 그래프가 서로 다른 두 점에서 만나도록 하는 모든 정수 $k$의 개수는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$f(x) = \\frac{x^2 + k}{6}$ ($x \\ge 0$)의 역함수를 구하면 $x = \\sqrt{6y - k}$이므로 $g(x) = f^{-1}(x)$입니다. $f(x)$는 $x \\ge 0$에서 증가함수이므로 $y = f(x)$와 $y = g(x)$의 교점은 모두 직선 $y = x$ 위에 있습니다. 방정식 $\\frac{x^2 + k}{6} = x$에서 $$x^2 - 6x + k = 0 \\iff (x - 3)^2 = 9 - k$$ 서로 다른 두 실근을 가지려면 $9 - k > 0 \\implies k < 9$이어야 합니다. 또한 두 근 $3 \\pm \\sqrt{9 - k}$가 모두 정의역 $x \\ge 0$에 속해야 하므로 작은 근에 대하여 $$3 - \\sqrt{9 - k} \\ge 0 \\implies \\sqrt{9 - k} \\le 3 \\implies 9 - k \\le 9 \\implies k \\ge 0$$ 따라서 $0 \\le k < 9$이므로 정수 $k$는 $0, 1, 2, \\dots, 8$의 $9$개입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "역함수 관계 파악, y=x 교점 전환, 제한된 정의역에서의 이차방정식 실근 경계 판별까지 결합",
    "primaryMethod": "g=f^{-1} 및 증가성으로 교점 방정식 f(x)=x를 세우고 x>=0에서 서로 다른 두 실근 조건 판별",
    "decisiveStep": "판별식 k<9뿐만 아니라 작은 근이 정의역 x>=0에 속하는 조건 k>=0을 동시 적용",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "판별식",
            "src": "stem"
          },
          {
            "term": "이차방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "이차함수",
            "src": "stem"
          },
          {
            "term": "무리함수",
            "src": "stem"
          },
          {
            "term": "교점",
            "src": "stem"
          },
          {
            "term": "정의역",
            "src": "stem"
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 활용",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 활용",
      "선택 조건"
    ],
    "content": "남학생 $5$명과 여학생 $4$명으로 구성된 동아리에서 대표 $3$명을 뽑을 때 남학생과 여학생을 적어도 $1$명씩 포함하는 모든 경우의 수는?",
    "choices": [
      "$66$",
      "$70$",
      "$74$",
      "$78$",
      "$82$"
    ],
    "answer": "②",
    "solution": "전체 $9$명 중에서 대표 $3$명을 뽑는 경우의 수는 ${}_9\\mathrm{C}_3 = \\frac{9 \\times 8 \\times 7}{6} = 84$입니다. 이 중 한 성별로만 뽑는 경우는\n\n\n* 남학생만 $3$명: ${}_5\\mathrm{C}_3 = 10$가지\n* 여학생만 $3$명: ${}_4\\mathrm{C}_3 = 4$가지 이므로 여사건에 의하여 구하는 경우의 수는 $84 - 10 - 4 = 70$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적어도 조건에 여사건 조합을 바로 적용하는 기본 문항",
    "primaryMethod": "전체 조합 {}_9C_3=84에서 남학생만({}_5C_3)과 여학생만({}_4C_3) 뽑는 여사건 차감",
    "decisiveStep": "적어도 1명씩 포함의 여사건을 단일 성별 선발로 처리",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 활용",
      "l4": "선택 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-130(DIRECT_ACTIVE): 조합의 활용/선택 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "적어도",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "rpmPrimaryRecordId": "H1-RPM-130"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "기본 그래프"
    ],
    "content": "함수 $y = \\frac{k - 3}{x + 2} + \\frac{1}{2}$의 그래프는 모든 사분면을 지나고, 함수 $y = \\frac{3x + k}{x + 2}$의 그래프는 제$4$사분면을 지나지 않도록 하는 실수 $k$의 값의 범위는? (단, $k \\ne 3$)",
    "choices": [
      "$0 \\le k < 2$",
      "$0 \\le k < \\frac{1}{2}$",
      "$0 \\le k < 1$",
      "$0 \\le k < \\frac{3}{2}$",
      "$2 \\le k < 3$"
    ],
    "answer": "①",
    "solution": "1. 첫 번째 함수 $y = \\frac{k - 3}{x + 2} + \\frac{1}{2} = \\frac{x + 2k - 4}{2(x + 2)}$의 점근선의 교점은 $\\left(-2, \\frac{1}{2}\\right)$ (제$2$사분면)입니다. 모든 사분면을 지나려면 $k - 3 < 0$이고 $x = 0$일 때의 함숫값($y$절편)이 $0$보다 작아야 합니다. $$y(0) = \\frac{2k - 4}{4} < 0 \\implies k < 2$$ ($k < 2$이면 $k - 3 < 0$도 자동 성립하며, $x > 0$에서 제$1, 4$사분면, $-2 < x < 0$에서 제$3$사분면, $x < -2$에서 제$2$사분면을 모두 지납니다.)\n2. 두 번째 함수 $y = \\frac{3x + k}{x + 2}$에서 $x > 0$일 때 분모 $x + 2 > 0$입니다. 제$4$사분면을 지나지 않으려면 모든 $x > 0$에서 $3x + k \\ge 0$이어야 하므로 $y$절편 $\\frac{k}{2} \\ge 0 \\implies k \\ge 0$입니다.\n\n\n두 조건의 공통범위는 $0 \\le k < 2$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 개의 독립적인 유리함수 그래프 개형과 사분면 통과 조건을 연립해야 함",
    "primaryMethod": "첫 함수의 y절편 < 0(k<2)과 둘째 함수의 x>0 구간 양수 조건(k>=0)의 교집합 산출",
    "decisiveStep": "두 유리함수의 사분면 통과 조건을 각각 y절편 부호 부등식으로 변환",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "절편",
            "src": "stem"
          },
          {
            "term": "부호",
            "src": "stem"
          },
          {
            "term": "부등식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "사분면",
            "src": "stem"
          },
          {
            "term": "통과",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-108"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": null,
    "category": "무리함수 > 무리함수의 활용",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 활용",
      "무리함수의 교점"
    ],
    "content": "무리함수 $f(x) = \\sqrt{-x + k}$에 대하여 좌표평면에 곡선 $y = f(x)$와 세 점 $\\mathrm{A}(1, 2)$, $\\mathrm{B}(3, 1)$, $\\mathrm{C}(4, 5)$를 꼭짓점으로 하는 삼각형 $\\mathrm{ABC}$가 있다. 곡선 $y = f(x)$와 함수 $f(x)$의 역함수의 그래프가 각각 삼각형 $\\mathrm{ABC}$와 만나도록 하는 실수 $k$의 최댓값은?",
    "choices": [
      "$17$",
      "$19$",
      "$21$",
      "$23$",
      "$25$"
    ],
    "answer": "③",
    "solution": "$y = f(x) = \\sqrt{k - x}$ 위의 점 $(x, y)$는 $k = x + y^2$ ($y \\ge 0$)을 만족하고, 역함수 $y = f^{-1}(x) = k - x^2$ ($x \\ge 0$) 위의 점 $(x, y)$는 $k = x^2 + y$를 만족합니다. 삼각형 $\\mathrm{ABC}$ 위(경계 및 내부)의 모든 점 $(x, y)$는 $1 \\le x \\le 4$, $1 \\le y \\le 5$이므로\n\n\n* 역함수가 삼각형과 만나려면 $k = x^2 + y \\le 4^2 + 5 = 21$ (꼭짓점 $\\mathrm{C}(4, 5)$에서 최댓값 $21$)\n* $k = 21$일 때 원함수 $y = \\sqrt{21 - x}$가 삼각형과 만나는지 확인하면, $\\mathrm{A}(1, 2)$에서 $x + y^2 = 1 + 4 = 5 < 21$, $\\mathrm{C}(4, 5)$에서 $x + y^2 = 4 + 25 = 29 > 21$이므로 변 $\\mathrm{AC}$ 위에 $x + y^2 = 21$을 만족하는 점이 존재합니다.\n\n\n따라서 두 곡선이 모두 삼각형 $\\mathrm{ABC}$와 만나도록 하는 실수 $k$의 최댓값은 $21$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원함수와 역함수가 동시에 삼각형 영역과 만나는 최대 매개변수 k를 교차 검증해야 함",
    "primaryMethod": "역함수 k=x^2+y의 최댓값 21(점 C(4,5))을 구한 뒤 k=21에서 원함수 k=x+y^2이 변 AC와 만남을 확인",
    "decisiveStep": "원함수와 역함수의 k 최댓값 중 더 작은 경계가 역함수의 꼭짓점 C(4,5) 통과 시점임을 판별",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "대입",
            "src": "stem"
          },
          {
            "term": "그래프",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리함수",
            "src": "stem"
          },
          {
            "term": "삼각형",
            "src": "stem"
          },
          {
            "term": "교점",
            "src": "stem"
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
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-08",
    "subUnitKey": "H15-SB-08-COMBINATION_APPLICATION",
    "conceptClusterKey": null,
    "category": "조합 > 조합의 활용",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 활용",
      "선택 조건"
    ],
    "content": "정사각형으로 이루어진 $4$열 $2$행의 도로망에서 $\\mathrm{A}$지점(왼쪽 아래)에서 출발하여 도로망의 맨 위 가로변 $\\mathrm{CD}$ 위의 점을 적어도 한 번 지나서 $\\mathrm{B}$지점(오른쪽 아래)까지 가는 경로의 수는? (단, 왼쪽으로 움직일 수 없고 한 번 지난 길은 다시 지나지 않으며, $\\mathrm{A}$에서 선분 $\\mathrm{CD}$ 위의 한 점을 거쳐서 $\\mathrm{B}$로 가는 경로는 최단 경로를 이용한다.)",
    "choices": [
      "$30$",
      "$35$",
      "$40$",
      "$45$",
      "$50$"
    ],
    "answer": "②",
    "solution": "오른쪽으로 한 칸 가는 이동을 $R$, 위로 한 칸 가는 이동을 $U$, 아래로 한 칸 가는 이동을 $D$라 하자.\n최단 경로에서는 $R$을 $4$번, $U$를 $2$번, $D$를 $2$번 사용한다.\n맨 위에 도착한 뒤 내려와야 하므로 수직 이동의 순서는 $U,U,D,D$이다.\n\n같은 세로 길을 다시 지나지 않으려면 두 번째 $U$와 첫 번째 $D$ 사이에 $R$이 적어도 하나 있어야 한다.\n그 사이의 첫 번째 $R$ 하나를 지우면 $R$ 세 개와 수직 순서 $U,U,D,D$를 배열한 길이 $7$의 기록이 남는다.\n반대로 남은 기록에서 두 번째 $U$ 바로 뒤에 $R$ 하나를 넣으면 조건을 만족하는 원래 경로가 하나로 정해진다.\n\n따라서 $7$자리 중 $R$이 들어갈 $3$자리를 고르면 된다.\n남은 네 자리는 순서대로 $U,U,D,D$로 정해지므로\n$ {}_7\\mathrm{C}_3=\\dfrac{7\\cdot6\\cdot5}{3\\cdot2\\cdot1}=35$\n이다.\n따라서 정답은 ②이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "4열 2행 정사각형 도로망 및 윗변 CD 경유 도형",
      "constructionSpec": {
        "qid": "Q17",
        "engine": "UNSUPPORTED",
        "reason": "4열 2행 정사각형 도로망 및 윗변 CD 경유 도형",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경유 조건과 재방문 금지 조건이 결합된 격자 경로를 좌표 부등식으로 모델링해야 함",
    "primaryMethod": "상승 세로선 x1<=x2와 하강 세로선 x3<=x4 사이에 x2<x3 조건을 세워 j별 합산",
    "decisiveStep": "같은 세로선 왕복 금지 조건을 x2 < x3 부등식으로 정식화",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 활용",
      "l4": "선택 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "high1.json H1-RPM-130(DIRECT_ACTIVE): 조합의 활용/선택 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "합의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "선분",
            "src": "stem"
          },
          {
            "term": "순서",
            "src": "stem"
          },
          {
            "term": "부등식",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "rpmPrimaryRecordId": "H1-RPM-130"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "무리함수 > 무리함수의 그래프",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 그래프",
      "기본 그래프"
    ],
    "content": "함수 $y = \\sqrt{12 - 3x} - 2$의 그래프의 정의역과 치역을 각각 구하고 그 과정을 서술하시오.",
    "choices": [],
    "answer": "정의역 ${x \\mid x \\le 4}$, 치역 ${y \\mid y \\ge -2}$",
    "solution": "1. 함수가 실수에서 정의되려면 근호 안의 식이 $0$ 이상이어야 하므로 $$12 - 3x \\ge 0 \\implies x \\le 4$$ 따라서 정의역은 $\\{x \\mid x \\le 4\\}$입니다.\n2. $\\sqrt{12 - 3x} \\ge 0$이므로 $y = \\sqrt{12 - 3x} - 2 \\ge -2$입니다. $x = 4$일 때 최솟값 $-2$를 가지며 $x$가 작아질수록 한없이 커지므로 치역은 $\\{y \\mid y \\ge -2\\}$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "무리함수의 정의역과 치역 정의를 그대로 적용하는 1단계 서술형 문항",
    "primaryMethod": "근호 안 12-3x >= 0으로 정의역을, sqrt(12-3x) >= 0으로 치역을 각각 도출",
    "decisiveStep": "무리함수의 시작점 (4, -2) 기준으로 정의역과 치역 부등호 방향 결정",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부등식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "무리함수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_GRAPH_PROPERTIES",
    "templateKey": "TPL_FUNCTION_GRAPH_PROPERTY_JUDGMENT",
    "rpmPrimaryRecordId": "H1-RPM-115"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-01",
    "subUnitKey": "H15-SB-01-SET_COUNT",
    "conceptClusterKey": null,
    "category": "집합의 뜻과 포함 관계 > 집합과 원소",
    "tags": [
      "집합과 명제",
      "집합의 뜻과 포함 관계",
      "집합과 원소",
      "유한집합 원소 개수"
    ],
    "content": "집합 $X = \\{-4, -3, -2, -1, 0, 1, 2, 3, 4\\}$에 대하여 함수 $f$는 $X$에서 $X$로의 함수이다. 다음 조건을 만족시키는 함수의 개수를 구하고 그 과정을 서술하시오. (단, 답은 거듭제곱의 형태로 나타낼 수 있다.) $X$의 모든 원소 $x$에 대하여 $f(-x) = f(x)$",
    "choices": [],
    "answer": "$9^5$",
    "solution": "조건 $f(-x) = f(x)$에 의하여 $f(1), f(2), f(3), f(4)$의 값이 정해지면 $f(-1), f(-2), f(-3), f(-4)$의 값도 자동으로 정해집니다. 따라서 독립적으로 정해야 하는 함숫값은 $f(0), f(1), f(2), f(3), f(4)$의 $5$개이며, 각각 공역 $X$의 $9$개 원소 중 어느 것이든 선택할 수 있습니다. 곱의 법칙에 의하여 구하는 함수의 개수는 $$9 \\times 9 \\times 9 \\times 9 \\times 9 = 9^5$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "집합과 원소 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 쌍을 묶어 독립 선택 개수만 파악하면 거듭제곱으로 바로 계산됨",
    "primaryMethod": "우함수 조건 f(-x)=f(x)에 의해 0, 1, 2, 3, 4의 5개 대표 원소에만 9가지 함숫값을 독립 배정",
    "decisiveStep": "음수 원소의 함숫값이 양수 원소에 종속됨을 파악해 독립 선택지를 5개로 축소",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "곱의법칙",
            "src": "stem"
          },
          {
            "term": "대칭성",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "함수",
            "src": "stem"
          },
          {
            "term": "집합",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_SET_CARDINALITY",
    "templateKey": "TPL_SET_CARDINALITY_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-081"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-04",
    "subUnitKey": "H15-SB-04-RATIONAL_GRAPH",
    "conceptClusterKey": null,
    "category": "유리함수 > 유리함수의 그래프",
    "tags": [
      "함수",
      "유리함수",
      "유리함수의 그래프",
      "기본 그래프"
    ],
    "content": "분모를 $0$으로 하지 않는 모든 실수 $x$에 대하여 등식 $$\\frac{2}{(x + 3)(x + 5)} + \\frac{2}{(x + 5)(x + 7)} + \\frac{2}{(x + 7)(x + 9)} + \\cdots + \\frac{2}{(x + 13)(x + 15)}$$ 를 간단히 하면 $\\frac{B}{A(x + 3)}$으로 나타낼 수 있다. 이때 $A, B$의 식 또는 값을 각각 구하고 그 과정을 서술하시오. (단, $A$는 $x$의 계수가 $1$인 일차식이고 $B$는 상수이다.)",
    "choices": [],
    "answer": "$A = x + 15$, $B = 12$",
    "solution": "각 항에 $\\dfrac{2}{(x+k)(x+k+2)}=\\dfrac1{x+k}-\\dfrac1{x+k+2}$를 적용한다. $k=3,5,\\dots,13$에 대해 더하면 중간 항이 소거되어 $$\\dfrac1{x+3}-\\dfrac1{x+15}=\\dfrac{12}{(x+3)(x+15)}$$이다. 따라서 $A=x+15$, $B=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "유리함수의 그래프 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부분분수 공식과 망원합을 그대로 적용하는 표준 서술형 문항",
    "primaryMethod": "각 항을 부분분수 1/(x+k)-1/(x+k+2)로 분해한 뒤 망원 소거 후 통분",
    "decisiveStep": "중간 항 소거 후 남은 1/(x+3)-1/(x+15) 통분",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "부분분수",
            "src": "stem"
          },
          {
            "term": "통분",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리식",
            "src": "stem"
          },
          {
            "term": "상등",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_RATIONAL_ASYMPTOTE",
    "templateKey": "TPL_RATIONAL_ASYMPTOTE_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-108"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-06",
    "subUnitKey": "H15-SB-06-COUNTING_PRINCIPLE",
    "conceptClusterKey": null,
    "category": "경우의 수와 순열 > 합·곱의 법칙",
    "tags": [
      "경우의 수",
      "경우의 수와 순열",
      "합·곱의 법칙",
      "경우를 나누어 세기"
    ],
    "content": "남학생 $5$명과 여학생 $4$명이 있다. 이 $9$명을 $2$개의 조로 나누어 서로 다른 $2$곳에 봉사활동을 가려고 한다. 각 조에는 적어도 $3$명을 배정하고, 각 조에는 남학생과 여학생이 각각 적어도 $1$명씩 포함되도록 할 때, 이 학생들을 봉사활동 장소에 배정하는 경우의 수를 구하고 그 과정을 서술하시오. (단, 각 봉사활동 장소는 한 조씩만 간다.)",
    "choices": [],
    "answer": "$380$",
    "solution": "서로 다른 두 장소를 P, Q라 하면 P에 갈 학생을 정하면 Q에 갈 학생은 자동으로 결정됩니다. 각 조에 최소 $3$명을 배정해야 하므로 P에 갈 인원수는 $3, 4, 5, 6$명 중 하나입니다. 또한 두 조 모두 남학생과 여학생이 적어도 $1$명씩 있어야 합니다.\n\n\n1. P에 $3$명(Q에 $6$명)을 배정하는 경우: 전체 ${}_9\\mathrm{C}_3 = 84$가지 중 P가 남학생만 $3$명(${}_5\\mathrm{C}_3 = 10$), 여학생만 $3$명(${}_4\\mathrm{C}_3 = 4$)인 경우를 제외합니다. (Q는 $6$명이므로 남 $5$명·여 $4$명 조건상 한 성별만으로는 구성 불가) $$84 - 10 - 4 = 70\\text{가지}$$\n2. P에 $6$명(Q에 $3$명)을 배정하는 경우: 대칭성에 의하여 $70$가지입니다.\n3. P에 $4$명(Q에 $5$명)을 배정하는 경우: 전체 ${}_9\\mathrm{C}_4 = 126$가지 중 P가 남학생만 $4$명(${}_5\\mathrm{C}_4 = 5$), P가 여학생만 $4$명(${}_4\\mathrm{C}_4 = 1$, 이때 Q가 남학생만 $5$명)인 경우를 제외합니다. $$126 - 5 - 1 = 120\\text{가지}$$\n4. P에 $5$명(Q에 $4$명)을 배정하는 경우: 대칭성에 의하여 $120$가지입니다.\n\n\n합의 법칙에 의하여 구하는 경우의 수는 $70 + 70 + 120 + 120 = 380$입니다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합·곱의 법칙 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 장소로의 분할·분배에서 인원 하한과 양 조의 성별 혼합 조건을 모두 검증해야 함",
    "primaryMethod": "첫 장소 인원수(3,4,5,6명)별로 나누어 전체 조합에서 단일 성별 조를 여사건으로 제외",
    "decisiveStep": "9명이므로 한 조의 크기 조건(>=3)과 양 조 모두 남녀 포함 조건을 동시에 검사",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "분할",
            "src": "stem"
          },
          {
            "term": "분배",
            "src": "stem"
          },
          {
            "term": "적어도",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COUNTING_PRINCIPLE_GENERAL",
    "templateKey": "TPL_H1_COUNTING_DIRECT_CASE",
    "rpmPrimaryRecordId": "H1-RPM-122"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 8,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "수학(하)",
    "courseKey": "H15-SB",
    "curriculum": "2015",
    "standardUnitKey": "H15-SB-05",
    "subUnitKey": "H15-SB-05-IRRATIONAL_BASIC",
    "conceptClusterKey": null,
    "category": "무리함수 > 무리함수의 활용",
    "tags": [
      "함수",
      "무리함수",
      "무리함수의 활용",
      "무리함수의 교점"
    ],
    "content": "함수 $f(x) = \\frac{ax + b}{x - 3}$이 다음 조건을 만족시킨다. (가) $x \\ne 3$인 모든 실수 $x$에 대하여 $f(f(x)) = x$이다. (나) 함수 $y = f(x)$의 그래프와 직선 $y = x$가 만나는 두 점 사이의 거리는 $4\\sqrt{2}$이다. $f(7)$의 값을 구하고 그 과정을 자세히 서술하시오. (단, $a, b$는 상수이다.)",
    "choices": [],
    "answer": "$4$",
    "solution": "1. 조건 (가)에서 $f(f(x)) = x$이므로 $f$는 자기 자신의 역함수입니다. $$f(f(x)) = \\frac{a\\left(\\frac{ax + b}{x - 3}\\right) + b}{\\frac{ax + b}{x - 3} - 3} = \\frac{(a^2 + b)x + b(a - 3)}{(a - 3)x + b + 9} = x$$ 항등식 $(a^2 + b)x + b(a - 3) = (a - 3)x^2 + (b + 9)x$에서 $x^2$의 계수가 $0$이어야 하므로 $a = 3$입니다. 따라서 $f(x) = \\frac{3x + b}{x - 3}$입니다.\n2. 조건 (나)에서 $y = f(x)$와 $y = x$의 교점의 $x$좌표 $\\alpha, \\beta$는 방정식 $\\frac{3x + b}{x - 3} = x$, 즉 $$x^2 - 6x - b = 0$$ 의 두 실근입니다. 두 교점 $(\\alpha, \\alpha), (\\beta, \\beta)$ 사이의 거리가 $4\\sqrt{2}$이므로 $$\\sqrt{2}|\\alpha - \\beta| = 4\\sqrt{2} \\implies |\\alpha - \\beta| = 4 \\implies (\\alpha - \\beta)^2 = 16$$ 근과 계수의 관계에 의하여 $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta = 36 + 4b = 16$이므로 $4b = -20$, 즉 $b = -5$입니다.\n3. 따라서 $f(x) = \\frac{3x - 5}{x - 3}$이므로 $$f(7) = \\frac{3(7) - 5}{7 - 3} = \\frac{16}{4} = 4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리함수의 활용 식·경우의 수 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 변형 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "유리함수의 자기역함수 조건, 직선 y=x와의 교점 거리, 근과 계수의 관계를 모두 결합한 서술형 문항",
    "primaryMethod": "자기역함수 조건 f(f(x))=x로 a=3을 구하고 y=x와의 두 교점 거리로 b=-5 결정 후 f(7) 계산",
    "decisiveStep": "두 교점 거리 sqrt(2)|α-β|=4sqrt(2)와 근과 계수의 관계를 결합해 b=-5 도출",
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
      "questionUid": "22_효천고_2학기_기말_고1_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [],
        "goal": [],
        "method": [
          {
            "term": "반복합성",
            "src": "stem"
          },
          {
            "term": "근과계수의관계",
            "src": "stem"
          },
          {
            "term": "거리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "유리함수",
            "src": "stem"
          },
          {
            "term": "역함수",
            "src": "stem"
          },
          {
            "term": "교점",
            "src": "stem"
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
