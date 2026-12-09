/* 2022학년도 제일고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "22_제일고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "22_제일고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_제일고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/22_제일고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_DISJOINT_EVENTS_DICE_CHECK",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반사건 판별"
    ],
    "content": "한 개의 주사위를 던지는 시행에서 $4$ 이하의 눈이 나오는 사건을 $A$, $5$ 이상의 눈이 나오는 사건을 $B$, $2$의 배수의 눈이 나오는 사건을 $C$라 할 때, 서로 배반사건인 것끼리 짝지은 것만을 <보기>에서 있는 대로 고른 것은? [4점]\n< 보 기 >\nㄱ. $A$와 $B$\nㄴ. $B$와 $C$\nㄷ. $A$와 $C$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "①",
    "solution": "$A=\\{1, 2, 3, 4\\}$, $B=\\{5, 6\\}$, $C=\\{2, 4, 6\\}$이다. ㄱ. $A\\cap B=\\varnothing$이므로 서로 배반사건이다. ㄴ. $B\\cap C=\\{6\\}\\ne\\varnothing$이므로 배반사건이 아니다. ㄷ. $A\\cap C=\\{2, 4\\}\\ne\\varnothing$이므로 배반사건이 아니다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 사건의 원소를 직접 나열해 교집합이 공집합인 쌍을 찾는 기초 문항이다",
    "level": "하",
    "primaryMethod": "주사위 세 사건 A=\\{1,2,3,4\\}, B=\\{5,6\\}, C=\\{2,4,6\\}의 교집합을 확인해 A∩B=∅만 배반사건임을 판정한다",
    "decisiveStep": "각 사건의 원소 집합 나열 후 교집합 공집합 여부 판정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "주사위 시행의 세 사건 중 배반사건 쌍 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "배반사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_EXACTLY_ONE_INDEPENDENT_HIT",
    "category": "조건부확률 > 사건의 독립과 종속",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립과 종속",
      "독립사건의 확률 계산"
    ],
    "content": "민준과 서연이 표적을 향해 활을 쏘는데 민준의 명중률은 $\\dfrac{3}{4}$, 서연의 명중률은 $\\dfrac{2}{5}$이다. 두 사람이 각각 활을 쏴서 명중하는 사건이 서로 독립일 때, 두 사람 중 한 명만 명중시킬 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{9}{20}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{11}{20}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{13}{20}$"
    ],
    "answer": "③",
    "solution": "민준이 명중하는 사건을 $A$, 서연이 명중하는 사건을 $B$라 하면 $P(A)=\\dfrac{3}{4}$, $P(B)=\\dfrac{2}{5}$이다. 두 사건 $A, B$가 서로 독립이므로 한 명만 명중시킬 확률은 $$P(A)P(B^c)+P(A^c)P(B)=\\dfrac{3}{4}\\cdot\\dfrac{3}{5}+\\dfrac{1}{4}\\cdot\\dfrac{2}{5}=\\dfrac{9}{20}+\\dfrac{2}{20}=\\dfrac{11}{20}$$ 이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립과 종속 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립사건의 여사건도 독립임을 이용해 두 배반 경우의 확률을 곱하고 더하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "독립사건의 여사건 독립성을 이용해 P(A)P(B^c)+P(A^c)P(B)=9/20+2/20=11/20을 구한다",
    "decisiveStep": "한 명만 명중하는 사건을 A∩B^c와 A^c∩B의 배반합으로 분리",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립과 종속",
      "l4": "독립사건의 확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "서로 독립인 두 시행에서 정확히 한 쪽만 성공할 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE",
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_EVENT_PROP_CONCEPT_CHECK",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반·독립·조건부확률 성질"
    ],
    "content": "서로 다른 두 사건 $A$, $B$에 대하여 <보기>에서 항상 옳은 것만을 있는 대로 고른 것은? (단, $P(A)>0$, $P(B)>0$) [4.3점]\n< 보 기 >\nㄱ. $A$, $B$가 서로 독립이면 $A$, $B$는 서로 배반사건이다.\nㄴ. $P(A\\cap B)\\le P(A\\cup B)$\nㄷ. $P(A^c|B)=1-P(A|B)$",
    "choices": [
      "ㄴ, ㄷ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $P(A)>0$, $P(B)>0$일 때 독립이면 $P(A\\cap B)=P(A)P(B)>0$이므로 배반사건이 아니다. (거짓) ㄴ. $A\\cap B\\subset A\\cup B$이므로 $P(A\\cap B)\\le P(A\\cup B)$이다. (참) ㄷ. $P(A^c|B)=\\dfrac{P(A^c\\cap B)}{P(B)}=\\dfrac{P(B)-P(A\\cap B)}{P(B)}=1-P(A|B)$이다. (참) 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립과 배반의 차이 및 조건부확률의 여사건 성질을 정확히 판정하는 기본 개념 문항이다",
    "level": "중",
    "primaryMethod": "양의 확률 사건의 독립과 배반의 양립 불가성, 포함관계 단조성, 조건부확률 여사건 성질을 판정한다",
    "decisiveStep": "독립사건이면 P(A∩B)=P(A)P(B)>0이므로 배반이 아님을 판별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반·독립·조건부확률 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률, 배반, 독립, 조건부확률의 기본 성질 진위 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "배반사건",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "포함관계",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_COIN_GRID_WALK_TARGET",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "좌표평면 격자 이동"
    ],
    "content": "좌표평면 위의 점 $P$는 동전을 한 번 던져서 앞면이 나오면 $x$축의 양의 방향으로 $1$만큼, 뒷면이 나오면 $y$축의 양의 방향으로 $1$만큼 이동한다. 동전을 $6$번 던질 때, 원점 $O$를 출발한 점 $P$가 그림의 점 $A(4, 2)$에 도착할 확률은? [4.5점]",
    "choices": [
      "$\\dfrac{3}{32}$",
      "$\\dfrac{5}{32}$",
      "$\\dfrac{7}{32}$",
      "$\\dfrac{15}{64}$",
      "$\\dfrac{17}{64}$"
    ],
    "answer": "④",
    "solution": "원점 $O$에서 점 $A(4, 2)$에 도착하려면 $6$번 중 앞면이 $4$번, 뒷면이 $2$번 나와야 한다. 따라서 구하는 확률은 $${}_6\\mathrm{C}_4\\left(\\dfrac{1}{2}\\right)^4\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{15}{64}$$ 이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원점 O(0,0)에서 가로 4칸, 세로 2칸 격자의 오른쪽 위 꼭짓점 A(4,2) 좌표평면 격자 그림이 필요하다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q04"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q04"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림의 도착점 좌표를 앞면과 뒷면 횟수로 바꾸어 독립시행 공식을 바로 적용하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "A(4,2) 도달을 앞면 4회·뒷면 2회 독립시행으로 해석해 6C4·(1/2)^6=15/64를 구한다",
    "decisiveStep": "목표 좌표 (4,2)를 앞면·뒷면 횟수로 변환",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "좌표평면 격자 이동"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "동전 독립시행으로 목표 격자점에 도달할 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "좌표",
            "src": "stem"
          },
          {
            "term": "원점",
            "src": "stem"
          },
          {
            "term": "점",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "독립시행",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_1학기_기말_고2_확률과통계_유사/q04-problem.plan.json",
    "image": "assets/images/22_제일고_1학기_기말_고2_확률과통계_유사/q04-problem.svg"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_BAYES_MARKET_SHARE_COND_PROB",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "전확률과 베이즈 정리"
    ],
    "content": "어느 음료 시장의 점유율은 A사가 $40\\%$, B사가 $35\\%$, C사가 $25\\%$이고, 각 회사의 제품 중에서 제로 음료가 차지하는 비율은 A사가 $30\\%$, B사가 $20\\%$, C사가 $24\\%$이다. 어떤 사람이 제로 음료 한 병을 구입했을 때, 그 제품이 B사의 제품일 확률은? [4.9점]",
    "choices": [
      "$\\dfrac{6}{25}$",
      "$\\dfrac{7}{25}$",
      "$\\dfrac{8}{25}$",
      "$\\dfrac{12}{25}$",
      "$\\dfrac{13}{25}$"
    ],
    "answer": "②",
    "solution": "구입한 제품이 제로 음료인 사건을 $Z$, B사 제품인 사건을 $B$라 하자. $P(Z)=0.40\\times 0.30 + 0.35\\times 0.20 + 0.25\\times 0.24 = 0.12+0.07+0.06=0.25$이다. $P(B\\cap Z)=0.35\\times 0.20=0.07$이므로 $$P(B|Z)=\\dfrac{0.07}{0.25}=\\dfrac{7}{25}$$ 이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 회사의 점유율과 제로 음료 비율을 곱해 전확률을 구하고 조건부확률로 B사 비율을 구하는 표준 문항이다",
    "level": "중",
    "primaryMethod": "전체 제로 음료 비율 P(Z)=0.12+0.07+0.06=0.25를 구한 뒤 B사 제로 비율 0.07로 나누어 7/25를 구한다",
    "decisiveStep": "전확률 P(Z) 계산 후 베이즈 조건부확률 P(B|Z) 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "전확률과 베이즈 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "시장 점유율과 품목 비율로 역조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEP_DISJOINT_COND_TRUE_FALSE",
    "category": "조건부확률 > 사건의 독립과 종속",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립과 종속",
      "독립·배반·조건부확률 참거짓"
    ],
    "content": "두 사건 $A$, $B$에 대하여 <보기>에서 항상 옳은 것만을 있는 대로 고른 것은? (단, $P(A)>0$, $P(B)>0$) [4.8점]\n< 보 기 >\nㄱ. $P(A|B)=P(B|A)$이면 $P(A)=P(B)$이다.\nㄴ. 두 사건 $A$, $B$가 서로 배반사건이면 $P(A|B)=0$이다.\nㄷ. $P(A\\cap B)=0$이면 두 사건 $A$, $B$는 서로 독립이다.",
    "choices": [
      "ㄴ",
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $A\\cap B=\\varnothing$이면 $P(A|B)=P(B|A)=0$이지만 $P(A)\\ne P(B)$일 수 있다. (거짓) ㄴ. $A, B$가 배반사건이면 $P(A\\cap B)=0$이므로 $P(A|B)=\\dfrac{P(A\\cap B)}{P(B)}=0$이다. (참) ㄷ. $P(A)>0$, $P(B)>0$이므로 $P(A)P(B)>0\\ne 0=P(A\\cap B)$이다. 따라서 종속이다. (거짓) 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립과 종속 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교집합이 0인 반례를 들어 P(A|B)=P(B|A)의 거짓과 배반사건의 종속성을 구분해야 하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "P(A∩B)=0일 때 P(A|B)=P(B|A)=0인 반례와 P(A)P(B)>0의 성질로 ㄴ만 참임을 판별한다",
    "decisiveStep": "P(A∩B)=0일 때의 조건부확률 0과 독립 조건 P(A)P(B)>0 구분",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립과 종속",
      "l4": "독립·배반·조건부확률 참거짓"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립, 배반, 조건부확률 관계의 명제 진위 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "배반사건",
            "src": "stem"
          },
          {
            "term": "독립사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "교집합",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE",
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_REPEATED_PERM_ODD_NUMBER_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "중복순열을 이용한 확률"
    ],
    "content": "중복을 허용하여 $5$개의 숫자 $1, 2, 3, 4, 5$로 세 자리의 자연수를 만들 때, 그 수가 홀수일 확률은? [4점]",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "②",
    "solution": "전체 세 자리 자연수의 개수는 $5^3=125$이다. 일의 자리 숫자가 $1, 3, 5$ 중 하나여야 홀수가 되므로 홀수의 개수는 $5\\times 5\\times 3=75$이다. 따라서 구하는 확률은 $\\dfrac{75}{125}=\\dfrac{3}{5}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일의 자리만 홀수 3가지 중 하나면 되므로 한 단계 비율 계산으로 답이 나오는 기초 문항이다",
    "level": "하",
    "primaryMethod": "중복순열 전체 5^3 중 일의 자리가 홀수 {1,3,5}인 5^2×3의 비율 3/5을 구한다",
    "decisiveStep": "일의 자리만 홀수 집합 {1,3,5}로 제한",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "중복순열을 이용한 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "중복허용 자리수 배열에서 홀수가 될 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복순열",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "홀수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_AT_LEAST_TWO_COLORS_COMPLEMENT",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건의 확률"
    ],
    "content": "파란 공 $2$개, 노란 공 $3$개, 빨간 공 $4$개가 들어 있는 주머니에서 임의로 공 $3$개를 동시에 꺼낼 때, 적어도 $2$가지 색의 공이 나올 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{41}{42}$",
      "$\\dfrac{79}{84}$",
      "$\\dfrac{19}{21}$",
      "$\\dfrac{37}{42}$",
      "$\\dfrac{5}{84}$"
    ],
    "answer": "②",
    "solution": "전체 경우의 수는 ${}_9\\mathrm{C}_3=84$이다. $3$개의 공이 모두 같은 색인 경우의 수는 노란 공 $3$개(${}_3\\mathrm{C}_3=1$)와 빨간 공 $3$개(${}_4\\mathrm{C}_3=4$)이므로 $1+4=5$가지이다. 따라서 적어도 $2$가지 색의 공이 나올 확률은 여사건에 의해 $1-\\dfrac{5}{84}=\\dfrac{79}{84}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적어도 2가지 색의 여사건이 모두 같은 색임을 파악해 조합으로 빼는 기본 여사건 문항이다",
    "level": "중",
    "primaryMethod": "전체 9C3=84에서 모두 같은 색인 3C3+4C3=5가지를 여사건으로 빼 79/84를 구한다",
    "decisiveStep": "파란 공 2개뿐이므로 1가지 색은 노란·빨간 공에서만 가능함을 확인",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "여사건을 이용한 적어도 2가지 색 추출 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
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
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_WAY_TABLE_CONDITIONAL_SOLVE",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "표로 주어진 조건부확률"
    ],
    "content": "어느 고등학교 $2$학년 $1$반 남학생 중 스페인어를 선택한 학생은 $x$명, 프랑스어를 선택한 학생은 $12$명이다. 여학생 중 스페인어를 선택한 학생은 $9$명, 프랑스어를 선택한 학생은 $7$명이다. 임의로 택한 학생이 남학생일 때 스페인어를 선택했을 확률이 $\\dfrac25$이다. $x$의 값은? (단, 모든 학생은 두 과목 중 하나만 선택하였다.) [4.2점]",
    "choices": [
      "$4$",
      "$6$",
      "$7$",
      "$8$",
      "$12$"
    ],
    "answer": "④",
    "solution": "남학생 전체 수는 $(x+12)$명이고 그중 스페인어 선택 학생이 $x$명이므로 $$\\dfrac{x}{x+12}=\\dfrac{2}{5} \\implies 5x=2x+24 \\implies 3x=24 \\implies x=8$$ 이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분할표의 해당 행만 읽어 일차방정식 x/(x+12)=2/5를 푸는 기본 문항이다",
    "level": "하",
    "primaryMethod": "분할표의 남학생 행에서 조건부확률 x/(x+12)=2/5 방정식을 풀어 x=8을 구한다",
    "decisiveStep": "분할표의 남학생 행 비율식 x/(x+12)=2/5 입식",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "표로 주어진 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "교차표에서 주어진 조건부확률로 미지 빈도 x 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "방정식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_MEDICAL_TEST_FALSE_POSITIVE_BAYES",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "진단 검사 조건부확률"
    ],
    "content": "어느 병원에 독감 증상으로 찾아오는 $100$명의 환자 중에서 $5$명이 실제 독감 환자이고, 이 병원에서 독감 감염 여부를 판정하는 검사는 독감 환자를 양성으로, 비독감 환자를 음성으로 올바르게 판정할 확률이 각각 $80\\%$이다. 독감 증상으로 이 병원을 찾아온 $100$명 중 한 명을 임의로 골라 검사했을 때, 검사 결과가 양성인 환자가 실제로는 독감에 걸리지 않았을 확률은? [4.8점]",
    "choices": [
      "$\\dfrac{4}{23}$",
      "$\\dfrac{17}{23}$",
      "$\\dfrac{18}{23}$",
      "$\\dfrac{19}{23}$",
      "$\\dfrac{21}{23}$"
    ],
    "answer": "④",
    "solution": "임의로 고른 환자가 독감에 걸렸고 양성일 확률은 $0.05\\cdot0.8=0.04$이다. 독감이 아닌데 양성일 확률은 $0.95\\cdot0.2=0.19$이다. 따라서 양성이라는 조건에서 독감이 아닐 확률은 $\\dfrac{0.19}{0.04+0.19}=\\dfrac{19}{23}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실제 환자와 비환자의 검사 정확도·오진율을 각각 곱해 양성 전체를 구성한 뒤 베이즈 비율을 구해야 하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "진양성 5×0.8=4명과 위양성 95×0.2=19명을 구해 양성 중 비독감 확률 19/23을 계산한다",
    "decisiveStep": "비독감 95명의 오진율 20%를 곱해 위양성 19명 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "진단 검사 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "유병률과 검사 정확도로 위양성 조건부확률 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_TWO_ATTRIBUTES_AT_LEAST_ONE_BOTH",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "두 조건 동시 여사건 확률"
    ],
    "content": "금 반지 $2$개, 은 반지 $3$개, 금 귀걸이 $3$개, 은 귀걸이 $2$개가 들어 있는 상자에서 임의로 $2$개를 동시에 고를 때, 적어도 $1$개는 귀걸이이고 적어도 $1$개는 은일 확률은? [4.6점]",
    "choices": [
      "$\\dfrac{22}{45}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{26}{45}$",
      "$\\dfrac{28}{45}$",
      "$\\dfrac{31}{45}$"
    ],
    "answer": "③",
    "solution": "전체 $10$개에서 $2$개를 고르는 경우의 수는 ${}_{10}\\mathrm{C}_2=45$이다. 여사건은 '모두 반지이거나 모두 금인 경우'이므로 포함배제의 원리에 의해\n\n\n* 모두 반지($5$개 중 $2$개): ${}_5\\mathrm{C}_2=10$가지\n* 모두 금($5$개 중 $2$개): ${}_5\\mathrm{C}_2=10$가지\n* 모두 금 반지($2$개 중 $2$개): ${}_2\\mathrm{C}_2=1$가지 따라서 여사건의 경우의 수는 $10+10-1=19$가지이고, 구하는 확률은 $1-\\dfrac{19}{45}=\\dfrac{26}{45}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 가지 '적어도 1개' 조건의 여사건이 합사건임을 파악해 중복되는 금 반지 쌍을 빼야 하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "여사건 '모두 반지∪모두 금'에 포함배제의 원리를 적용해 10+10-1=19가지를 45에서 빼 26/45를 구한다",
    "decisiveStep": "드모르간 법칙으로 여사건을 합사건으로 바꾸고 중복 금반지 1가지 차감",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "두 조건 동시 여사건 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "두 속성의 적어도 1개 조건을 포함배제 여사건으로 풀기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "포함배제의원리",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_FUNCTION_PRODUCT_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "함수의 개수와 확률"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4\\}$에 대하여 함수 $f:X\\to X$ 중에서 임의로 하나를 택할 때, 이 함수가 $f(1)f(4)=4$를 만족시킬 확률은? [4.2점]",
    "choices": [
      "$\\dfrac{1}{16}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{16}$"
    ],
    "answer": "③",
    "solution": "전체 함수 $f:X\\to X$의 개수는 $4^4=256$이다. $f(1)f(4)=4$를 만족시키는 순서쌍 $(f(1), f(4))$는 $(1, 4)$, $(2, 2)$, $(4, 1)$의 $3$가지이고, $f(2)$와 $f(3)$은 각각 $4$가지씩 선택할 수 있으므로 경우의 수는 $3\\times 4^2=48$이다. 따라서 구하는 확률은 $\\dfrac{48}{256}=\\dfrac{3}{16}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건이 붙은 두 원소의 함숫값 순서쌍 3가지를 나열하고 전체 4^2쌍으로 나누어 바로 구하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "f(1)f(4)=4를 만족하는 순서쌍 (1,4),(2,2),(4,1) 3가지와 나머지 함숫값 자유 선택으로 3/16을 구한다",
    "decisiveStep": "곱 조건이 걸린 두 함숫값 순서쌍 나열",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "함수의 개수와 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "유한집합 함수 중 함숫값 곱 조건을 만족할 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "src": "stem"
          },
          {
            "term": "함수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복순열",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_PARABOLA_LINE_INTERSECT_DICE_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "이차방정식 판별식과 확률"
    ],
    "content": "서로 다른 두 주사위를 던져 나온 눈의 수를 각각 $a$, $b$라 할 때, 곡선 $y=x^2+ax+b$와 직선 $y=2x+1$이 서로 다른 두 점에서 만날 확률은? [4.7점]",
    "choices": [
      "$\\dfrac{2}{9}$",
      "$\\dfrac{5}{18}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{7}{18}$",
      "$\\dfrac{4}{9}$"
    ],
    "answer": "②",
    "solution": "이차방정식 $x^2+(a-2)x+(b-1)=0$이 서로 다른 두 실근을 가져야 하므로 판별식 $D=(a-2)^2-4(b-1)>0$, 즉 $(a-2)^2>4(b-1)$이다.\n\n\n* $a=1, 3$일 때: $1>4(b-1)\\implies b=1$ ($2$가지)\n* $a=2$일 때: $0>4(b-1)\\implies$ 없음 ($0$가지)\n* $a=4$일 때: $4>4(b-1)\\implies b=1$ ($1$가지)\n* $a=5$일 때: $9>4(b-1)\\implies b=1, 2, 3$ ($3$가지)\n* $a=6$일 때: $16>4(b-1)\\implies b=1, 2, 3, 4$ ($4$가지) 합계 $10$가지이므로 구하는 확률은 $\\dfrac{10}{36}=\\dfrac{5}{18}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "판별식 부등식을 세운 뒤 a 값 6가지에 따라 가능한 b의 개수를 누락 없이 세어야 하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "교점 방정식 판별식 (a-2)^2>4(b-1)을 만족하는 주사위 순서쌍 10개를 세어 10/36=5/18을 구한다",
    "decisiveStep": "판별식 부등식 (a-2)^2>4(b-1)을 a=1..6별로 빠짐없이 계수",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "이차방정식 판별식과 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "포물선과 직선의 두 교점 조건을 만족하는 주사위 눈 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "곡선",
            "src": "stem"
          },
          {
            "term": "직선",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "stem"
          },
          {
            "term": "부등식",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_GEOMETRIC_PROB_DISC_INTERVAL",
    "category": "확률의 뜻과 활용 > 기하적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "기하적 확률",
      "수직선 길이의 비"
    ],
    "content": "구간 $[-2,2]$에서 실수 $a$를 균등하게 택할 때, 이차방정식 $x^2+2ax-a=0$이 실근을 가질 확률은? [4.8점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{7}{8}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "이차방정식 $x^2+2ax-a=0$이 실근을 가질 조건은 판별식 $\\dfrac{D}{4}=a^2+a=a(a+1)\\ge 0$, 즉 $a\\le -1$ 또는 $a\\ge 0$이다. 구간 $[-2, 2]$의 길이는 $4$이고, 조건을 만족하는 구간 $[-2, -1]\\cup[0, 2]$의 길이 합은 $1+2=3$이다. 따라서 기하적 확률은 $\\dfrac{3}{4}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기하적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 실근 조건을 이차부등식으로 푼 뒤 연속 구간 길이의 비로 확률을 구하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "실근 조건 a(a+1)>=0을 [-2,2] 구간에 교집합해 얻은 [-2,-1]∪[0,2]의 길이 비 3/4을 구한다",
    "decisiveStep": "실수 연속 구간의 기하적 확률(길이 비) 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "기하적 확률",
      "l4": "수직선 길이의 비"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "연속 실수 구간에서 이차방정식이 실근을 가질 기하적 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "실수",
            "src": "stem"
          },
          {
            "term": "이차방정식",
            "src": "stem"
          },
          {
            "term": "실근",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "stem"
          },
          {
            "term": "부등식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_QUADRATIC_INTEGER_ROOT_MULT_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "배수의 개수와 확률"
    ],
    "content": "$30$ 이하의 자연수 중 하나를 임의로 택하여 $n$이라 할 때, 이차방정식 $15x^2-8nx+n^2=0$이 정수해를 가질 확률은? [4.3점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{7}{15}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "③",
    "solution": "$15x^2-8nx+n^2=(3x-n)(5x-n)=0$이므로 두 근은 $x=\\dfrac{n}{3}$, $x=\\dfrac{n}{5}$이다. 정수해를 가지려면 $n$이 $3$의 배수이거나 $5$의 배수여야 한다. $30$ 이하의 자연수 중 $3$의 배수는 $10$개, $5$의 배수는 $6$개, $15$의 배수는 $2$개이므로 조건을 만족하는 $n$의 개수는 $10+6-2=14$개이다. 따라서 구하는 확률은 $\\dfrac{14}{30}=\\dfrac{7}{15}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문자가 포함된 이차방정식을 인수분해해 두 근이 정수가 되는 배수 합집합 개수를 구하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "(3x-n)(5x-n)=0의 근 n/3, n/5 중 하나 이상이 정수인 3 또는 5의 배수 14개를 세어 7/15를 구한다",
    "decisiveStep": "인수분해 후 '3의 배수 또는 5의 배수' 포함배제 계수",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "배수의 개수와 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "이차방정식이 정수해를 가질 자연수 n의 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "이차방정식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem"
          },
          {
            "term": "포함배제의원리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem"
          },
          {
            "term": "배수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_PROB_MAX_MIN_SUM",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 최댓값과 최솟값"
    ],
    "content": "두 사건 $A$, $B$에 대하여 $P(A)=\\dfrac{3}{4}$, $P(B)=\\dfrac{2}{3}$일 때, $P(A|B)$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값은? [4.4점]",
    "choices": [
      "$\\dfrac{5}{4}$",
      "$\\dfrac{11}{8}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{13}{8}$",
      "$\\dfrac{7}{4}$"
    ],
    "answer": "④",
    "solution": "$P(A\\cap B)\\le \\min\\left(\\dfrac{3}{4}, \\dfrac{2}{3}\\right)=\\dfrac{2}{3}$이고, $P(A\\cup B)\\le 1$에서 $P(A\\cap B)\\ge \\dfrac{3}{4}+\\dfrac{2}{3}-1=\\dfrac{5}{12}$이다. 양변을 $P(B)=\\dfrac{2}{3}$로 나누면 $\\dfrac{5}{8}\\le P(A|B)\\le 1$이다.\n두 끝값이 실제로 가능한지 확인하자.\n확률이 모두 $1/12$인 $12$개 결과 $1,2,\\dots,12$를 생각하고 $A=\\{1,2,\\dots,9\\}$로 둔다.\n$B=\\{1,2,\\dots,8\\}$이면 $P(B)=8/12=2/3$이고 $P(A\\mid B)=1$이다.\n$B=\\{1,2,3,4,5,10,11,12\\}$이면 $P(B)=2/3$이고 $P(A\\mid B)=\\dfrac{5/12}{8/12}=5/8$이다.\n따라서 두 경계가 모두 달성되므로 $M=1$, $m=\\dfrac58$이다. 따라서 $M+m=1+\\dfrac{5}{8}=\\dfrac{13}{8}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "덧셈정리 부등식으로 교집합 확률의 상한·하한을 구한 뒤 P(B)로 나누어 조건부확률의 최대·최소를 구하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "교사건 범위 5/12<=P(A∩B)<=2/3을 P(B)=2/3로 나누어 M=1, m=5/8을 구해 합 13/8을 계산한다",
    "decisiveStep": "P(A∩B)의 상한과 하한을 P(B)로 나누어 조건부확률 범위 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률의 최댓값과 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "두 사건의 확률이 주어졌을 때 조건부확률의 최대·최소 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem"
          },
          {
            "term": "최솟값",
            "src": "stem"
          },
          {
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의덧셈정리",
            "src": "stem"
          },
          {
            "term": "부등식",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_BY_TWO_FRACTION_COND_PROB",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "2×2 분할 조건부확률"
    ],
    "content": "민지가 사과파이와 호두파이를 만드는데, 모든 파이 위에 슈가파우더와 시나몬 중 한 가지만 뿌렸다. 사과파이는 전체의 $\\dfrac{2}{3}$이고, 슈가파우더를 뿌린 파이는 전체의 $\\dfrac{3}{4}$이며, 시나몬을 뿌린 사과파이는 전체의 $\\dfrac{1}{6}$이다. 만든 파이 중에서 임의로 택한 한 개가 호두파이일 때, 그 위에 슈가파우더가 뿌려져 있을 확률은? [4.4점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{5}{6}$"
    ],
    "answer": "④",
    "solution": "호두파이 사건을 $W$, 사과파이 사건을 $A$, 슈가파우더 사건을 $G$라 하자. $P(W)=1-P(A)=1-\\dfrac{2}{3}=\\dfrac{1}{3}$이다. $P(A\\cap G)=P(A)-P(A\\cap G^c)=\\dfrac{2}{3}-\\dfrac{1}{6}=\\dfrac{1}{2}$이므로 $$P(W\\cap G)=P(G)-P(A\\cap G)=\\dfrac{3}{4}-\\dfrac{1}{2}=\\dfrac{1}{4}$$ 이다. 따라서 $P(G|W)=\\dfrac{P(W\\cap G)}{P(W)}=\\dfrac{\\frac{1}{4}}{\\frac{1}{3}}=\\dfrac{3}{4}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 비율 조건들을 2×2 분할 관계로 정리해 원하는 교집합과 주변확률을 차례로 계산하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "사과∩슈가=2/3-1/6=1/2에서 호두∩슈가=3/4-1/2=1/4을 구해 P(슈가|호두)=3/4을 계산한다",
    "decisiveStep": "주어진 비율 차분으로 교집합 P(호두∩슈가)=1/4 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "2×2 분할 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "두 이분 속성의 주변·교집합 비율로부터 조건부확률 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_SPORTS_HOME_AWAY_WIN_BAYES",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "전확률과 조건부확률"
    ],
    "content": "어느 농구팀이 치르는 경기의 $30\\%$가 홈 경기이고 $70\\%$가 원정 경기이다. 이 팀의 홈 경기에서의 승률은 $60\\%$이고, 원정 경기에서의 승률은 $40\\%$이다. 어떤 경기에서 이 팀이 승리하였을 때, 그 경기가 원정 경기였을 확률은? [4.9점]",
    "choices": [
      "$\\dfrac{9}{23}$",
      "$\\dfrac{11}{23}$",
      "$\\dfrac{12}{23}$",
      "$\\dfrac{13}{23}$",
      "$\\dfrac{14}{23}$"
    ],
    "answer": "⑤",
    "solution": "홈 경기 사건을 $H$, 원정 경기 사건을 $A$, 승리 사건을 $W$라 하자. $P(W)=0.30\\times 0.60 + 0.70\\times 0.40 = 0.18 + 0.28 = 0.46$이다. 따라서 구하는 조건부확률은 $P(A|W)=\\dfrac{0.28}{0.46}=\\dfrac{14}{23}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "홈과 원정의 경기 비율 및 승률을 곱해 전체 승리 확률을 구한 뒤 조건부확률을 계산하는 표준 문장제 문항이다",
    "level": "중",
    "primaryMethod": "전체 승률 0.3×0.6+0.7×0.4=0.46 중 원정 승률 0.28의 비율 14/23을 구한다",
    "decisiveStep": "전확률 P(승리)=0.46 산출 후 베이즈 비율 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "전확률과 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "홈·원정 경기 비율과 각 승률로 승리 시 원정일 확률 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_COMPLEMENT_CONDITIONAL_PROB_CALC",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "여사건이 포함된 조건부확률"
    ],
    "content": "[서술형 1] 표본공간 $S$의 두 사건 $A$, $B$에 대하여 $P(A)=\\dfrac{1}{3}$, $P(B)=\\dfrac{1}{2}$, $P(A|B)=\\dfrac{1}{3}$일 때, $P(B|A^c)$를 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{1}{2}$",
    "solution": "$P(A\\cap B)=P(B)P(A|B)=\\dfrac{1}{2}\\times\\dfrac{1}{3}=\\dfrac{1}{6}$이다. $P(A^c\\cap B)=P(B)-P(A\\cap B)=\\dfrac{1}{2}-\\dfrac{1}{6}=\\dfrac{1}{3}$이고, $P(A^c)=1-\\dfrac{1}{3}=\\dfrac{2}{3}$이다. 따라서 $P(B|A^c)=\\dfrac{P(A^c\\cap B)}{P(A^c)}=\\dfrac{\\frac{1}{3}}{\\frac{2}{3}}=\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈정리로 교집합 확률을 구한 뒤 여집합과의 교집합을 빼서 조건부확률을 계산하는 기본 서술형 문항이다",
    "level": "중",
    "primaryMethod": "P(A∩B)=1/6을 구해 P(A^c∩B)=P(B)-P(A∩B)=1/3을 얻고 P(A^c)=2/3으로 나누어 1/2을 구한다",
    "decisiveStep": "차사건 확률 P(A^c∩B)=P(B)-P(A∩B) 활용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "여사건이 포함된 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "곱셈정리와 여사건 차분으로 P(B|A^c) 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_HEXAGON_MOD6_REPEATED_TRIAL",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "다각형 위 점의 이동과 독립시행"
    ],
    "content": "[서술형 2] 한 변의 길이가 $1$이고 꼭짓점들이 시계 반대 방향으로 $\\mathrm{A,B,C,D,E,F}$ 순서인 정육각형의 꼭짓점 $\\mathrm{A}$에서 출발하여 변을 따라 움직이는 점 $\\mathrm{P}$가 있다. 점 $\\mathrm{P}$는 한 개의 주사위를 던져서 $3$의 배수의 눈이 나오면 시계 반대 방향으로 $2$만큼, $3$의 배수가 아닌 눈이 나오면 시계 방향으로 $1$만큼 움직인다. 주사위 $1$개를 $5$번 던질 때, 점 $\\mathrm{P}$가 꼭짓점 $\\mathrm{B}$에 도착할 확률을 구하는 풀이 과정과 답을 쓰시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{122}{243}$",
    "solution": "$3$의 배수의 눈이 나올 확률은 $\\dfrac{2}{6}=\\dfrac{1}{3}$, 나오지 않을 확률은 $\\dfrac{2}{3}$이다. $5$번 중 $3$의 배수가 나오는 횟수를 $k$ ($0\\le k\\le 5$)라 하면 시계 반대 방향을 양의 방향으로 잡은 순이동 거리는 $2k-(5-k)=3k-5$이다. 꼭짓점 $\\mathrm{A}$에서 $\\mathrm{B}$는 시계 반대 방향으로 $1$칸이므로 $3k-5\\equiv 1\\pmod 6$, 즉 $3k\\equiv 0\\pmod 6$이어야 하므로 $k$는 짝수($k=0, 2, 4$)이다. 따라서 구하는 확률은 $${}_5\\mathrm{C}_0\\left(\\dfrac{2}{3}\\right)^5 + {}_5\\mathrm{C}_2\\left(\\dfrac{1}{3}\\right)^2\\left(\\dfrac{2}{3}\\right)^3 + {}_5\\mathrm{C}_4\\left(\\dfrac{1}{3}\\right)^4\\left(\\dfrac{2}{3}\\right) = \\dfrac{32+80+10}{243}=\\dfrac{122}{243}$$ 이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 변의 길이가 1인 정육각형 ABCDEF와 꼭짓점 A에서 변을 따라 움직이는 점 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q20"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "반대 방향 두 이동을 횟수 k의 순이동식으로 세우고 6으로 나눈 나머지 합동식을 풀어 짝수 k의 독립시행 확률을 합산해야 하는 중상 난도 서술형 문항이다",
    "level": "상",
    "primaryMethod": "순이동 3k-5 ≡ 1 (mod 6)에서 k가 짝수(0,2,4)임을 구해 독립시행 확률 합 122/243을 계산한다",
    "decisiveStep": "정육각형 6주기 합동식 3k-5≡1(mod 6)에서 짝수 k 선별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "다각형 위 점의 이동과 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "정육각형 둘레 이동에서 특정 꼭짓점에 도달하는 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "정육각형",
            "src": "stem"
          },
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "꼭짓점",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "독립시행",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "배수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_WEAK_STRICT_INEQ_REPEATED_COMB_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "부등식을 만족하는 함수·순서쌍 확률"
    ],
    "content": "[서술형 3] 한 개의 주사위를 $4$번 던져서 나오는 눈의 수를 차례로 $x_1, x_2, x_3, x_4$라 할 때, $x_1\\le x_2<x_3\\le x_4$일 확률은 $\\dfrac{k}{6^4}$이다. 자연수 $k$의 값을 구하는 풀이 과정과 답을 쓰시오. [4점]",
    "choices": [],
    "answer": "$70$",
    "solution": "$1\\le x_1\\le x_2<x_3\\le x_4\\le 6$에서 $y_1=x_1$, $y_2=x_2$, $y_3=x_3-1$, $y_4=x_4-1$이라 두면 $$1\\le y_1\\le y_2\\le y_3\\le y_4\\le 5$$ 이다. 이는 $1$부터 $5$까지의 $5$개의 자연수에서 중복을 허락하여 $4$개를 택하는 중복조합의 수와 같으므로 $$k={}_5\\mathrm{H}_4={}_8\\mathrm{C}_4=70$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "등호와 부등호가 섞인 부등식을 변수 치환으로 순수 중복조합으로 변환해 개수를 세어야 하는 중상 난도 서술형 문항이다",
    "level": "상",
    "primaryMethod": "x1<=x2<x3<=x4를 y3=x3-1, y4=x4-1 치환으로 1<=y1<=y2<=y3<=y4<=5로 바꾸어 5H4=70을 구한다",
    "decisiveStep": "엄격 부등호 1개를 평행이동 치환해 중복조합 5H4로 환원",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "부등식을 만족하는 함수·순서쌍 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "주사위 4회 눈의 대소 부등식 조건을 만족하는 경우의 수와 확률"
    },
    "crossConceptKeys": [
      "CC_REPEATED_COMBINATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "부등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복조합",
            "src": "stem"
          },
          {
            "term": "치환",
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
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_INTERRUPTED_SERIES_PRIZE_DIVISION",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "중단된 게임의 승률 분배"
    ],
    "content": "[서술형 4] 매 경기에서 이길 확률이 각각 $\\dfrac{1}{2}$로 같은 두 사람 A, B가 게임을 하여 $5$번 먼저 이기는 사람이 상금을 전부 갖기로 하였다. 그런데 $4$번의 게임에서 A가 $3$번, B가 $1$번 이겼을 때 사정이 생겨 게임을 중지하였다. 게임을 중단하지 않고 계속하였다고 할 때, A가 상금을 모두 가질 확률을 구하는 풀이 과정과 답을 쓰시오. (단, 각 경기의 승패는 서로 독립이며 비기는 경우는 없다.) [6점]",
    "choices": [],
    "answer": "$\\dfrac{13}{16}$",
    "solution": "남은 경기에서 A는 $2$승, B는 $4$승을 먼저 거두면 우승한다. 여사건으로 B가 먼저 $4$승을 거두어 우승할 확률을 구하자. (i) 추가 $4$경기 만에 B가 우승(4연승): $\\left(\\dfrac{1}{2}\\right)^4=\\dfrac{1}{16}$ (ii) 추가 $5$경기 만에 B가 우승(앞 4경기 중 B 3승 1패 후 5번째 B 승): ${}_4\\mathrm{C}_3\\left(\\dfrac{1}{2}\\right)^4\\cdot\\dfrac{1}{2}=\\dfrac{4}{32}=\\dfrac{2}{16}$ 따라서 B가 우승할 확률은 $\\dfrac{1}{16}+\\dfrac{2}{16}=\\dfrac{3}{16}$이므로 A가 상금을 모두 가질 확률은 $1-\\dfrac{3}{16}=\\dfrac{13}{16}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "게임 중단 이후 남은 승수를 파악하고 B 우승 여사건을 추가 4·5경기로 나누어 독립시행 확률을 계산해야 하는 중상 난도 서술형 문항이다",
    "level": "상",
    "primaryMethod": "남은 목표 A 2승, B 4승에서 여사건인 B의 4승 우승(4경기, 5경기 종료) 확률 3/16을 1에서 빼 13/16을 구한다",
    "decisiveStep": "중단 시점 이후 B 우승 여사건의 4경기·5경기 종료 분리",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "중단된 게임의 승률 분배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "중단된 선승제 게임에서 남은 시행 기준 최종 우승 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_제일고_1학기_기말_고2_확률과통계_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "독립시행",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY"
  }
];
