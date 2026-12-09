/* 2023학년도 제일고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "23_제일고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "23_제일고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_제일고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/23_제일고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 23,
  "totalScore": 100.0,
  "generatedAt": "2026-11-22"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_DISJOINT_SUBSET_EVENT_COUNT",
    "category": "확률의 뜻과 활용 > 사건과 배반사건",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "사건과 배반사건",
      "모두 배반인 사건의 개수"
    ],
    "content": "$S=\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$에 대하여 $A=\\{2, 4, 6\\}$, $B=\\{1, 2, 5, 9\\}$일 때, 두 사건 $A, B$와 모두 배반인 사건 $C$의 개수는? (단, $C\\ne\\varnothing$이다.) [3.7점]",
    "choices": [
      "$3$",
      "$7$",
      "$11$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$A\\cup B=\\{1, 2, 4, 5, 6, 9\\}$이므로 $S-(A\\cup B)=\\{3, 7, 8, 10\\}$이다. 사건 $C$가 $A, B$와 모두 배반이려면 $C\\subset\\{3, 7, 8, 10\\}$이어야 하고 $C\\ne\\varnothing$이므로 가능한 사건 $C$의 개수는 $2^4-1=15$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건과 배반사건 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합 A∪B의 여집합 원소 개수를 센 뒤 공집합을 제외한 부분집합 수 2^4-1을 구하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "A∪B의 여집합 {3,7,8,10}의 공집합이 아닌 부분집합 개수 2^4-1=15를 구한다",
    "decisiveStep": "(A∪B)^c 원소 4개 파악 및 2^4-1 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "사건과 배반사건",
      "l4": "모두 배반인 사건의 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "여집합의 부분집합 개수로 배반사건 수 세기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "원소나열법",
            "src": "stem"
          },
          {
            "term": "공식",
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
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_RPS_FOUR_PLAYERS_SINGLE_WIN",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "가위바위보 승부 확률"
    ],
    "content": "$A, B, C, D$ $4$명의 학생이 가위, 바위, 보 중 하나를 각각 같은 확률로 서로 독립적으로 내어 가위바위보를 할 때, $A$ 학생만 이길 확률은? [3.7점]",
    "choices": [
      "$\\dfrac{8}{81}$",
      "$\\dfrac{5}{81}$",
      "$\\dfrac{4}{81}$",
      "$\\dfrac{1}{27}$",
      "$\\dfrac{2}{81}$"
    ],
    "answer": "④",
    "solution": "전체 경우의 수는 $3^4=81$가지이다. $A$가 가위, 바위, 보 중 하나를 낼 때 나머지 세 학생 $B, C, D$는 모두 $A$에게 지는 것을 내야 하므로 $A$만 이기는 경우는 $3$가지이다. 따라서 구하는 확률은 $\\dfrac{3}{81}=\\dfrac{1}{27}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 경우 3^4과 단독 승리 경우 3가지를 바로 비교해 약분하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "전체 경우 3^4=81 중 A가 가위·바위·보를 낼 때 나머지 3명이 모두 지는 3가지의 비 1/27을 구한다",
    "decisiveStep": "A의 3가지 선택마다 B, C, D가 유일하게 결정됨",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "가위바위보 승부 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "4인 가위바위보에서 단독 승리 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q02",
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
            "term": "중복순열",
            "src": "stem"
          },
          {
            "term": "공식",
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
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEP_PRODUCT_DIRECT",
    "category": "사건의 독립과 종속 > 사건의 독립",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "사건의 독립",
      "독립사건의 곱셈 공식"
    ],
    "content": "두 사건 $A, B$가 서로 독립이고, $P(A)=\\dfrac{3}{4}$, $P(A\\cap B)=\\dfrac{3}{20}$일 때, $P(B)$의 값은? [3.7점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{7}$"
    ],
    "answer": "③",
    "solution": "두 사건 $A, B$가 서로 독립이므로 $P(A\\cap B)=P(A)P(B)$이다. $$\\dfrac{3}{20}=\\dfrac{3}{4}P(B) \\implies P(B)=\\dfrac{3}{20}\\cdot\\dfrac{4}{3}=\\dfrac{1}{5}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립의 정의식 P(A∩B)=P(A)P(B)에 주어진 두 수를 대입하면 바로 답이 나오는 기초 문항이다",
    "level": "하",
    "primaryMethod": "독립사건 공식 P(A∩B)=P(A)P(B)에 3/20과 3/4을 대입해 P(B)=1/5을 구한다",
    "decisiveStep": "P(B)=P(A∩B)/P(A) 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "사건의 독립",
      "l4": "독립사건의 곱셈 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립사건 정의식을 이용한 사건 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q03",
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
          }
        ],
        "goal": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "공식",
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
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TABLE_CELL_CONDITIONAL",
    "category": "조건부확률 > 조건부확률의 계산",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 계산",
      "도수분포표에서의 조건부확률"
    ],
    "content": "다음 표는 어느 고등학교 $1$학년, $2$학년 학생 $300$명의 체험활동 선호 장소를 조사하여 나타낸 것이다. 이 중에서 임의로 뽑은 한 학생이 박물관을 선호하는 학생이었을 때, 그 학생이 $1$학년일 확률은? [3.7점]\n\n|  | $1$학년 | $2$학년 | 합계 |\n| --- | --- | --- | --- |\n| 과학관 | $40$ | $50$ | $90$ |\n| 미술관 | $65$ | $75$ | $140$ |\n| 박물관 | $45$ | $25$ | $70$ |\n| 합계 | $150$ | $150$ | $300$ |",
    "choices": [
      "$\\dfrac{5}{14}$",
      "$\\dfrac{3}{7}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{9}{14}$",
      "$\\dfrac{5}{7}$"
    ],
    "answer": "④",
    "solution": "박물관을 선호하는 학생은 모두 $70$명이고, 그중 $1$학년은 $45$명이다. 따라서 구하는 조건부확률은 $\\dfrac{45}{70}=\\dfrac{9}{14}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 계산 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 분할표에서 조건에 맞는 행 합계와 교차 셀 값을 그대로 읽어 약분하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "분할표에서 박물관 선호 합계 70명 중 1학년 45명의 비 45/70=9/14를 구한다",
    "decisiveStep": "표본공간을 박물관 선호 70명으로 축소",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 계산",
      "l4": "도수분포표에서의 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "분할표에서 조건에 해당하는 행 합계 대비 셀 비율 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q04",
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
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "공식",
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
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_RELATIVE_ORDER_SYMMETRY",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "순서가 정해진 배열의 확률"
    ],
    "content": "도서관에 $A, B, C, D, E, F, G$ $7$명이 입장 순서를 모든 순서가 같은 가능성을 갖도록 임의로 정하여 일렬로 입장할 때, $A$가 $B, C, D$보다 먼저 입장할 확률은? [3.7점]",
    "choices": [
      "$\\dfrac{1}{7}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{2}{7}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "②",
    "solution": "$A, B, C, D$ 네 사람의 상대적 입장 순서에서 누가 가장 먼저 입장하는지의 가능성은 모두 같으므로, $A$가 $B, C, D$보다 먼저 입장할 확률은 $\\dfrac{1}{4}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7명 전체 순열을 세지 않고 A, B, C, D 4명 간의 대칭성만 파악하면 1/4로 즉시 해결된다",
    "level": "하",
    "primaryMethod": "A, B, C, D 4명의 상대적 순서 대칭성을 이용해 A가 맨 앞에 올 확률 1/4을 구한다",
    "decisiveStep": "관련 4명(A,B,C,D)의 순서 대칭성 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "순서가 정해진 배열의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "특정 원소들의 상대적 순서 대칭성을 이용한 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "순열",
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
            "term": "대칭성",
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
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_RATIO_DECIMAL",
    "category": "조건부확률 > 조건부확률의 계산",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 계산",
      "정의식 직접 계산"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A)=0.4$, $P(B)=0.6$, $P(A\\cap B)=0.3$일 때, $P(B\\mid A)$의 값은? [3.7점]",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "⑤",
    "solution": "$P(B\\mid A)=\\dfrac{P(A\\cap B)}{P(A)}=\\dfrac{0.3}{0.4}=\\dfrac{3}{4}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 계산 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 세 확률 중 P(A)와 P(A∩B)를 골라 조건부확률 정의식에 그대로 대입하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "조건부확률 정의 P(B|A)=P(A∩B)/P(A)에 0.3과 0.4를 대입해 3/4을 구한다",
    "decisiveStep": "P(B)를 제외하고 P(A∩B)/P(A) 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 계산",
      "l4": "정의식 직접 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "소수로 주어진 확률 값의 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q06",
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
          }
        ],
        "goal": [
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "공식",
            "src": "stem"
          },
          {
            "term": "대입",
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
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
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
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_THREE_INDEP_EXACTLY_TWO",
    "category": "사건의 독립과 종속 > 독립인 사건의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립인 사건의 확률",
      "3명 중 2명 명중 확률"
    ],
    "content": "세 선수 $A, B, C$가 화살을 쏘아 표적을 맞힐 확률이 각각 $\\dfrac{3}{4}$, $\\dfrac{2}{3}$, $\\dfrac{1}{2}$라고 한다. 세 선수가 각각 같은 표적을 향해 화살을 한 번씩 쏠 때, 두 선수만 표적을 맞힐 확률은? (단, 세 선수의 명중 여부는 서로 독립이다.) [3.9점]",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{11}{24}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{13}{24}$"
    ],
    "answer": "③",
    "solution": "정확히 두 선수만 표적을 맞히는 경우는 다음 세 가지이다. (i) $A, B$만 맞힐 확률: $\\dfrac{3}{4}\\cdot\\dfrac{2}{3}\\cdot\\dfrac{1}{2}=\\dfrac{6}{24}$ (ii) $A, C$만 맞힐 확률: $\\dfrac{3}{4}\\cdot\\dfrac{1}{3}\\cdot\\dfrac{1}{2}=\\dfrac{3}{24}$ (iii) $B, C$만 맞힐 확률: $\\dfrac{1}{4}\\cdot\\dfrac{2}{3}\\cdot\\dfrac{1}{2}=\\dfrac{2}{24}$ 따라서 구하는 확률은 $\\dfrac{6+3+2}{24}=\\dfrac{11}{24}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립인 사건의 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "명중 확률이 서로 다른 세 사람의 독립 사건에서 정확히 두 명이 성공하는 세 경우를 빠짐없이 더해 구한다",
    "level": "하",
    "primaryMethod": "정확히 두 명만 명중하는 세 배반사건 (A,B), (A,C), (B,C)의 확률을 독립 곱으로 구해 합산한다",
    "decisiveStep": "실패 확률을 포함한 세 경우 분리 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립인 사건의 확률",
      "l4": "3명 중 2명 명중 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "서로 다른 명중률을 가진 세 독립 시행 중 2회 성공 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q07",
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
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "독립사건",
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
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_STOP_AT_LAST_BLACK_BALL",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "비복원 추출 종료 시점 확률"
    ],
    "content": "검은 공 $4$개, 흰 공 $4$개가 들어 있는 주머니에서 공을 한 번에 한 개씩 임의로 꺼내어 검은 공이 모두 나오면 꺼내는 것을 멈춘다. 꺼낸 공의 개수가 $6$일 확률은? (단, 한 번 꺼낸 공은 다시 주머니 안에 넣지 않는다.) [3.9점]",
    "choices": [
      "$\\dfrac{1}{14}$",
      "$\\dfrac{3}{35}$",
      "$\\dfrac{1}{7}$",
      "$\\dfrac{6}{35}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "③",
    "solution": "$8$개의 자리 중 검은 공 $4$개의 위치를 정하는 전체 경우의 수는 $\\binom{8}{4}=70$이다. 꺼낸 공의 개수가 $6$이려면 $6$번째 공이 마지막 검은 공이어야 하므로 앞의 $5$자리 중 $3$자리에 검은 공이 놓여야 한다. 그 경우의 수는 $\\binom{5}{3}=10$이므로 구하는 확률은 $\\dfrac{10}{70}=\\dfrac{1}{7}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꺼낸 공의 개수가 6이라는 조건을 6번째 공이 네 번째 검은 공이라는 위치 조합 조건으로 번역해야 한다",
    "level": "중",
    "primaryMethod": "전체 자리 배치 C(8,4)=70 중 6번째를 검은 공으로 고정하고 앞 5자리 중 3개를 고르는 C(5,3)=10의 비 1/7을 구한다",
    "decisiveStep": "6번째 검은 공 고정 및 1~5번째 중 3개 선택 모델링",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "비복원 추출 종료 시점 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "마지막 검은 공이 특정 횟수에 나올 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "조합",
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
            "term": "공식",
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
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_PROB_RANGE_BOUND_BY_ONE",
    "category": "확률의 뜻과 활용 > 확률의 기본 성질",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본 성질",
      "확률의 범위와 최대·최소"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A)+P(B)=\\dfrac{4}{3}$, $\\dfrac{1}{6}\\le P(A)\\le\\dfrac{2}{3}$일 때, $P(B)$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M+m$의 값은? [4.1점]",
    "choices": [
      "$\\dfrac{11}{6}$",
      "$\\dfrac{5}{3}$",
      "$\\dfrac{3}{2}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{7}{6}$"
    ],
    "answer": "②",
    "solution": "$P(B)=\\dfrac{4}{3}-P(A)$이고 확률의 기본 성질에 의해 $0\\le P(B)\\le 1$이어야 하므로 $$0\\le \\dfrac{4}{3}-P(A)\\le 1 \\implies \\dfrac{1}{3}\\le P(A)\\le\\dfrac{4}{3}$$ 주어진 범위 $\\dfrac{1}{6}\\le P(A)\\le\\dfrac{2}{3}$와 공통으로 만족하는 범위는 $\\dfrac{1}{3}\\le P(A)\\le\\dfrac{2}{3}$이다. 따라서 $P(B)$의 최댓값은 $M=1$ ($P(A)=\\dfrac{1}{3}$일 때), 최솟값은 $m=\\dfrac{4}{3}-\\dfrac{2}{3}=\\dfrac{2}{3}$ ($P(A)=\\dfrac{2}{3}$일 때)이므로 $M+m=\\dfrac{5}{3}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 성질 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 P(A) 범위 외에 P(B)<=1이라는 확률의 기본 성질을 빠뜨리지 않고 적용해 범위를 좁혀야 한다",
    "level": "중",
    "primaryMethod": "P(B)<=1 조건에서 P(A)>=1/3을 추가로 도출해 1/3<=P(A)<=2/3 범위에서 M=1, m=2/3을 구한다",
    "decisiveStep": "숨겨진 조건 0<=P(B)<=1로 P(A) 하한을 1/3으로 조정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본 성질",
      "l4": "확률의 범위와 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 범위 조건 0<=P<=1을 이용한 최댓값·최솟값 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q09",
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
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem"
          },
          {
            "term": "최댓값",
            "src": "stem"
          },
          {
            "term": "최솟값",
            "src": "stem"
          }
        ],
        "method": [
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
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_DICE_EVENTS_INDEP_CHECK",
    "category": "사건의 독립과 종속 > 사건의 독립 판정",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "사건의 독립 판정",
      "주사위 눈 사건의 독립 여부"
    ],
    "content": "주사위 한 개를 던져서 $6$의 약수의 눈이 나오는 사건을 $A$, 홀수의 눈이 나오는 사건을 $B$, $3$ 이하의 눈이 나오는 사건을 $C$라 할 때, 다음 보기 중 서로 독립인 사건만을 있는 대로 고른 것은? [4.1점]\nㄱ. $A$와 $B$\nㄴ. $B$와 $C$\nㄷ. $A$와 $C$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "①",
    "solution": "$A=\\{1, 2, 3, 6\\}$, $B=\\{1, 3, 5\\}$, $C=\\{1, 2, 3\\}$이므로 $P(A)=\\dfrac{2}{3}$, $P(B)=\\dfrac{1}{2}$, $P(C)=\\dfrac{1}{2}$이다. ㄱ. $A\\cap B=\\{1, 3\\}$이므로 $P(A\\cap B)=\\dfrac{1}{3}$이고 $P(A)P(B)=\\dfrac{2}{3}\\cdot\\dfrac{1}{2}=\\dfrac{1}{3}$이므로 독립이다. ㄴ. $B\\cap C=\\{1, 3\\}$이므로 $P(B\\cap C)=\\dfrac{1}{3}\\ne P(B)P(C)=\\dfrac{1}{4}$이므로 종속이다. ㄷ. $A\\cap C=\\{1, 2, 3\\}$이므로 $P(A\\cap C)=\\dfrac{1}{2}\\ne P(A)P(C)=\\dfrac{1}{3}$이므로 종속이다. 따라서 옳은 것은 ㄱ뿐이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 판정 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 사건의 원소를 나열한 뒤 교사건 확률과 곱을 비교해 독립 여부를 정확히 가려내는 기본 문항이다",
    "level": "하",
    "primaryMethod": "세 사건의 원소를 나열해 각 쌍의 교사건 확률과 두 확률의 곱이 같은 쌍(A와 B)을 판별한다",
    "decisiveStep": "P(X∩Y)=P(X)P(Y) 등식 일일이 검증",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "사건의 독립 판정",
      "l4": "주사위 눈 사건의 독립 여부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "구체적 사건 쌍의 독립·종속 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q10",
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
            "term": "원소나열법",
            "src": "stem"
          },
          {
            "term": "독립사건",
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
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE"
  },
  {
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_GRID_SEATS_NON_ADJACENT",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "좌석 배치와 이웃하지 않을 확률"
    ],
    "content": "$2$행 $5$열로 놓인 $10$개의 좌석에 여학생 $5$명과 남학생 $5$명을 $1$명씩 임의로 배정할 때, 남학생이 서로 이웃하지 않게 배정될 확률은? (단, 바로 옆이나 바로 앞뒤에 있을 때 이웃한 것으로 본다.) [4.1점]",
    "choices": [
      "$\\dfrac{1}{252}$",
      "$\\dfrac{1}{126}$",
      "$\\dfrac{1}{63}$",
      "$\\dfrac{1}{42}$",
      "$\\dfrac{1}{21}$"
    ],
    "answer": "②",
    "solution": "남학생이 앉을 $5$개의 좌석을 고르는 전체 경우의 수는 $\\binom{10}{5}=252$가지이다. 한 열의 위아래 두 좌석은 이웃하므로 각 열에는 남학생이 최대 $1$명 앉을 수 있다.\n$5$명의 남학생을 $5$열에 배정해야 하므로 각 열에 정확히 $1$명씩 앉는다.\n이웃한 두 열에서 같은 행을 고르면 바로 옆이 되므로 행은 반드시 위아래로 번갈아야 한다.\n첫 열에서 윗행 또는 아랫행을 정하면 나머지 열의 선택이 모두 정해진다.\n따라서 가능한 좌석 집합은 정확히 $2$가지이다. 따라서 구하는 확률은 $\\dfrac{2}{252}=\\dfrac{1}{126}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "2행 5열로 배열된 10개의 좌석표(상하좌우 인접 좌석 배치) 도식이 필요하다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q11"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 경우의 수·기하 배치 설명은 발문 도식/도형과 연동된다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q11"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "2행 5열 좌석 구조에서 절반의 학생이 서로 이웃하지 않으려면 체스판처럼 번갈아 앉는 2가지뿐임을 파악해야 한다",
    "level": "중",
    "primaryMethod": "전체 자리 선택 C(10,5)=252 중 2행 5열 격자에서 상하좌우로 이웃하지 않게 5석 고르는 2가지의 비 1/126을 구한다",
    "decisiveStep": "2행 5열 이분 그래프 구조에서 번갈아 앉는 2가지 파악",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "좌석 배치와 이웃하지 않을 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "격자형 좌석표에서 인접 금지 배치 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "좌표",
            "src": "stem"
          },
          {
            "term": "조합",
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
            "term": "공식",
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
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_POLYGON_TABLE_PAIR_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "다각형 탁자 자리 배치 확률"
    ],
    "content": "변마다 다른 변과 겹치지 않게 좌석이 $2$개씩 놓인 정삼각형 모양의 탁자에 남자 $3$명과 여자 $3$명이 가능한 모든 좌석 배치가 같은 가능성을 갖도록 임의로 둘러앉으려고 한다. 이때 탁자의 각 변에서 남자와 여자가 한 명씩 앉을 확률은? (단, 회전하여 일치하는 경우는 모두 같은 것으로 본다.) [4.1점]",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "①",
    "solution": "남자가 앉을 $3$개의 자리를 정하는 전체 경우의 수는 $\\binom{6}{3}=20$가지이다. 각 변에 놓인 $2$개의 자리에 남자와 여자가 $1$명씩 앉으려면 각 변마다 남자의 자리를 $2$가지 중 하나로 정해야 하므로 가능한 경우는 $2^3=8$가지이다. 따라서 구하는 확률은 $\\dfrac{8}{20}=\\dfrac{2}{5}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "정삼각형 모양의 탁자 각 변에 2개씩 총 6개의 의자가 놓인 원순열 좌석 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q12"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 경우의 수·기하 배치 설명은 발문 도식/도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "개인별 원순열을 모두 곱하지 않고 성별 자리 배치(C(6,3)과 2^3)의 비로 단순화해 확률을 구해야 한다",
    "level": "중",
    "primaryMethod": "남자 3명의 자리 선택 C(6,3)=20 중 정삼각형 세 변마다 1명씩 배치하는 2^3=8가지의 비 2/5를 구한다",
    "decisiveStep": "각 변(2석)마다 남자 1명·여자 1명 선택 2^3=8가지 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "다각형 탁자 자리 배치 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "다각형 탁자에서 각 변 남녀 짝짓기 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정삼각형",
            "src": "stem"
          },
          {
            "term": "조합",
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
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_FACTORY_DEFECT_BAYES",
    "category": "조건부확률 > 조건부확률의 활용",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 활용",
      "공장 불량품 역확률"
    ],
    "content": "어떤 회사의 제품은 $A$공장과 $B$공장에서 각각 전체 제품의 $60\\%$, $40\\%$가 생산되고, 두 공장에서 생산된 제품의 불량률은 각각 $4\\%$, $3\\%$라고 한다. 이 회사의 제품 중에서 임의로 $1$개를 택하였더니 불량품이었을 때, 그 제품이 $A$공장에서 생산된 제품일 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "④",
    "solution": "$A$공장의 불량품 비율은 $0.6\\times 0.04=0.024$, $B$공장의 불량품 비율은 $0.4\\times 0.03=0.012$이다. 전체 불량품 비율은 $0.024+0.012=0.036$이므로 구하는 조건부확률은 $$\\dfrac{0.024}{0.036}=\\dfrac{2}{3}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 활용 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 공장의 생산 비율과 불량률을 곱해 전체 불량률을 구한 뒤 A공장 불량률의 비율을 구하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "A공장 불량 비율 0.024와 B공장 불량 비율 0.012의 합 0.036을 분모로 두어 베이즈 조건부확률 2/3을 구한다",
    "decisiveStep": "전확률 0.6×0.04 + 0.4×0.03 = 0.036 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 활용",
      "l4": "공장 불량품 역확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "생산 비율과 불량률에서 불량품의 생산 공장 역추적 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "비율",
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
            "term": "공식",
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
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_URNS_TRANSFER_TWO_BALLS",
    "category": "조건부확률 > 확률의 곱셈정리",
    "tags": [
      "확률",
      "조건부확률",
      "확률의 곱셈정리",
      "두 상자 공 이동 후 추출 확률"
    ],
    "content": "$A$상자에는 흰 공 $4$개와 검은 공 $2$개가 들어 있고, $B$상자에는 흰 공 $3$개와 검은 공 $3$개가 들어 있다. $A$상자에서 임의로 $2$개의 공을 동시에 꺼내어 $B$상자에 넣은 다음 $B$상자에서 임의로 $2$개의 공을 꺼낼 때, 그 공이 모두 흰 공일 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{29}{140}$",
      "$\\dfrac{31}{140}$",
      "$\\dfrac{33}{140}$",
      "$\\dfrac{35}{140}$",
      "$\\dfrac{37}{140}$"
    ],
    "answer": "⑤",
    "solution": "$A$상자에서 $B$상자로 옮긴 흰 공의 개수를 $k,(k=0, 1, 2)$라 하자. (i) $k=0$일 확률: $\\dfrac{\\binom{2}{2}}{\\binom{6}{2}}=\\dfrac{1}{15}$, 이때 $B$에서 흰 공 $2$개: $\\dfrac{\\binom{3}{2}}{\\binom{8}{2}}=\\dfrac{3}{28}$ (ii) $k=1$일 확률: $\\dfrac{\\binom{4}{1}\\binom{2}{1}}{\\binom{6}{2}}=\\dfrac{8}{15}$, 이때 $B$에서 흰 공 $2$개: $\\dfrac{\\binom{4}{2}}{\\binom{8}{2}}=\\dfrac{6}{28}$ (iii) $k=2$일 확률: $\\dfrac{\\binom{4}{2}}{\\binom{6}{2}}=\\dfrac{6}{15}$, 이때 $B$에서 흰 공 $2$개: $\\dfrac{\\binom{5}{2}}{\\binom{8}{2}}=\\dfrac{10}{28}$ 따라서 구하는 확률은 $$\\dfrac{1\\cdot 3 + 8\\cdot 6 + 6\\cdot 10}{15\\cdot 28}=\\dfrac{111}{420}=\\dfrac{37}{140}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 곱셈정리 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 상자에서 옮겨지는 흰 공의 개수 k=0,1,2에 따라 두 번째 상자의 흰 공 개수가 달라지는 세 경로를 합산해야 한다",
    "level": "중",
    "primaryMethod": "A에서 옮긴 흰 공 수 k=0, 1, 2별 전이확률과 B에서 흰 공 2개 뽑는 확률을 곱해 전확률 37/140을 구한다",
    "decisiveStep": "이동한 흰 공 개수 k=0,1,2에 따른 B상자 구성 변화 반영",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "확률의 곱셈정리",
      "l4": "두 상자 공 이동 후 추출 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "상자 간 공 이동 후 두 번째 상자에서의 추출 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q14",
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
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "전확률",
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
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_PENTAGON_WALK_RETURN_A",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "도형 둘레 이동과 독립시행"
    ],
    "content": "아래 그림과 같이 한 변의 길이가 $1$인 정오각형 $ABCDE$의 꼭짓점 $A$에서 출발하여 변을 따라 시계 반대 방향으로 움직이는 점 $P$가 있다. 점 $P$는 주사위를 한 번 던져서 $6$의 약수의 눈이 나오면 $2$만큼, 그 외의 눈이 나오면 $1$만큼 움직인다. 주사위를 $4$번 던질 때, 점 $P$가 처음 출발점인 꼭짓점 $A$로 다시 돌아올 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{4}{81}$",
      "$\\dfrac{8}{81}$",
      "$\\dfrac{10}{81}$",
      "$\\dfrac{16}{81}$",
      "$\\dfrac{32}{81}$"
    ],
    "answer": "②",
    "solution": "$6$의 약수의 눈($1, 2, 3, 6$)이 나올 확률은 $\\dfrac{4}{6}=\\dfrac{2}{3}$, 그 외의 눈이 나올 확률은 $\\dfrac{1}{3}$이다. $4$번 중 $2$만큼 움직인 횟수를 $k,(0\\le k\\le 4)$라 하면 총 이동 거리는 $2k+(4-k)=4+k$이다. 꼭짓점 $A$로 돌아오려면 $4+k$가 정오각형 둘레 길이 $5$의 배수여야 하므로 $k=1$뿐이다. 따라서 구하는 확률은 $$\\binom{4}{1}\\left(\\dfrac{2}{3}\\right)^1\\left(\\dfrac{1}{3}\\right)^3=4\\cdot\\dfrac{2}{81}=\\dfrac{8}{81}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 변의 길이가 1인 정오각형 ABCDE와 꼭짓점 A에서 시계 반대 방향으로 움직이는 점 P 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 경우의 수·기하 배치 설명은 발문 도식/도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "도형 둘레 길이 5의 배수 조건으로 이동 횟수 k=1을 먼저 구한 뒤 독립시행 확률 공식에 대입해야 한다",
    "level": "중",
    "primaryMethod": "총 이동 거리 4+k가 정오각형 둘레 5의 배수가 되는 k=1을 찾고 독립시행 확률 C(4,1)(2/3)(1/3)^3=8/81을 계산한다",
    "decisiveStep": "4+k ≡ 0 (mod 5)에서 횟수 k=1 결정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "도형 둘레 이동과 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "정다각형 둘레 이동 후 원점 복귀의 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정다각형",
            "src": "stem"
          },
          {
            "term": "주사위",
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
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_제일고_1학기_기말_고2_확률과통계_유사/q15-problem.plan.json",
    "imageSizeOverride": "full",
    "image": "assets/images/23_제일고_1학기_기말_고2_확률과통계_유사/q15-problem.svg",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS"
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_COUNSEL_GRADE_REVERSE",
    "category": "조건부확률 > 조건부확률의 활용",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 활용",
      "집단 비율과 인원수 역산"
    ],
    "content": "어느 고등학교 상담실에서 지난 한 달 동안 $1$학년, $2$학년 학생 총 $100$명이 상담을 받았고, 이 중에서 $1$학년은 남학생의 비율이 $50\\%$, $2$학년은 남학생의 비율이 $30\\%$이었다. 상담을 받은 학생 중에서 임의로 뽑은 $1$명이 남학생일 때, 그 학생이 $1$학년일 확률이 $\\dfrac{5}{8}$이다. 상담을 받은 $1$학년 학생은 몇 명인가? [4.1점]",
    "choices": [
      "$40$명",
      "$45$명",
      "$50$명",
      "$55$명",
      "$60$명"
    ],
    "answer": "③",
    "solution": "$1$학년 학생 수를 $x$명이라 하면 $2$학년 학생 수는 $(100-x)$명이다. $1$학년 남학생은 $0.5x$명, $2$학년 남학생은 $0.3(100-x)$명이므로 $$\\dfrac{0.5x}{0.5x+0.3(100-x)}=\\dfrac{5}{8} \\implies \\dfrac{0.5x}{0.2x+30}=\\dfrac{5}{8}$$ $4x=x+150$에서 $3x=150$, 즉 $x=50$이다. 따라서 상담을 받은 $1$학년 학생은 $50$명이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 활용 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1학년과 2학년 각각의 인원이 미지수이므로 x명과 (100-x)명으로 두고 조건부확률 방정식을 세워 풀어야 한다",
    "level": "중",
    "primaryMethod": "1학년 인원 x를 두고 조건부확률 방정식 0.5x/(0.2x+30)=5/8을 풀어 x=50을 구한다",
    "decisiveStep": "분모 전체 남학생 수를 0.2x+30으로 정리해 일차방정식 풀이",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 활용",
      "l4": "집단 비율과 인원수 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "사후 조건부확률로부터 집단 인원수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "비율",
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
            "term": "일차방정식",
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
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_REPEATED_COMB_MIN_ONE_PROB",
    "category": "중복조합 > 중복조합과 확률",
    "tags": [
      "경우의 수",
      "중복조합",
      "중복조합과 확률",
      "적어도 1개 포함 확률"
    ],
    "content": "빨간색, 파란색, 노란색 세 가지 색의 풍선을 파는 가게에서 $9$개의 풍선을 고르되, 세 색의 개수 조합을 모두 같은 가능성으로 선택할 때, 빨간색, 파란색, 노란색 풍선이 모두 적어도 한 개씩 포함될 확률은? (단, 같은 색 풍선은 서로 구별하지 않는다.) [4.3점]",
    "choices": [
      "$\\dfrac{28}{55}$",
      "$\\dfrac{27}{55}$",
      "$\\dfrac{26}{55}$",
      "$\\dfrac{5}{11}$",
      "$\\dfrac{24}{55}$"
    ],
    "answer": "①",
    "solution": "세 색의 풍선 개수를 각각 $r, b, y$라 하면 $r+b+y=9$를 만족하는 음이 아닌 정수해의 개수는 ${}_3\\mathrm{H}_9=\\binom{11}{2}=55$이다. 세 색이 모두 적어도 $1$개씩 포함되는 경우의 수는 $r, b, y\\ge 1$인 정수해의 개수이므로 ${}_3\\mathrm{H}_6=\\binom{8}{2}=28$이다. 따라서 구하는 확률은 $\\dfrac{28}{55}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중복조합과 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 색 풍선을 구별하지 않는다는 조건을 중복조합으로 해석해 전체와 사건의 경우의 수를 모두 세어야 한다",
    "level": "중",
    "primaryMethod": "r+b+y=9의 음이 아닌 정수해 3H9=55 중 양의 정수해 3H6=28의 비 28/55를 구한다",
    "decisiveStep": "구별되지 않는 공 선택을 중복조합 3H9와 3H6으로 모델링",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "중복조합",
      "l3": "중복조합과 확률",
      "l4": "적어도 1개 포함 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 해의 개수를 표본공간으로 하는 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "중복조합",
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
            "term": "중복조합",
            "src": "stem"
          },
          {
            "term": "공식",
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
    "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_PROB_AXIOMS_TF_FIVE",
    "category": "확률의 덧셈정리 > 확률의 성질과 덧셈정리",
    "tags": [
      "확률",
      "확률의 덧셈정리",
      "확률의 성질과 덧셈정리",
      "명제 진위 판정"
    ],
    "content": "표본공간 $S$의 임의의 두 사건 $A, B$에 대하여 옳은 것만을 보기에서 있는 대로 고른 것은? [4.3점]\nㄱ. $0\\le P(A)+P(B)\\le 2$\nㄴ. $A\\cup B=S$이면 $P(A)+P(B)=1$\nㄷ. $0\\le P(A)+P(B)-P(A\\cap B)\\le 1$\nㄹ. $P(A\\cup B)=1$이면 $A$와 $B$는 서로 여사건이다.\nㅁ. $P(A)+P(B)=1$이면 $A\\cup B=S$이다.",
    "choices": [
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄷ, ㅁ",
      "ㄱ, ㄷ, ㄹ, ㅁ"
    ],
    "answer": "①",
    "solution": "ㄱ. $0\\le P(A)\\le 1$, $0\\le P(B)\\le 1$이므로 $0\\le P(A)+P(B)\\le 2$는 항상 참이다. ㄴ. $A\\cup B=S$이면 $P(A)+P(B)=1+P(A\\cap B)$이므로 항상 $1$은 아니다. (거짓) ㄷ. $P(A)+P(B)-P(A\\cap B)=P(A\\cup B)$이므로 항상 $0$ 이상 $1$ 이하이다. (참) ㄹ. $P(A\\cup B)=1$이더라도 $A\\cap B\\ne\\varnothing$일 수 있으므로 여사건이 아니다. (거짓) ㅁ. $P(A)=P(B)=\\dfrac{1}{2}$이고 $A=B$이면 $P(A)+P(B)=1$이지만 $P(A\\cup B)=\\dfrac{1}{2}$이므로 $A\\cup B\\ne S$이다. (거짓) 따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 성질과 덧셈정리 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합집합과 배반·여사건 조건을 혼동하기 쉬운 5개 명제 중 반례를 정확히 찾아 ㄱ, ㄷ만 가려내야 한다",
    "level": "중",
    "primaryMethod": "확률의 범위(0<=P<=1)와 덧셈정리 P(A∪B)=P(A)+P(B)-P(A∩B)로 다섯 명제의 반례와 참·거짓을 판별한다",
    "decisiveStep": "합사건 공식과 교사건 유무에 따른 반례 구성",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 덧셈정리",
      "l3": "확률의 성질과 덧셈정리",
      "l4": "명제 진위 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "사건의 연산과 확률 덧셈정리의 진위 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "사건",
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
            "term": "확률의덧셈정리",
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
    "templateKey": "TPL_PROBABILITY_PROPERTIES_APPLICATION_DEFINITION",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_GAME_TWO_STREAK_OR_THREE_WIN",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "연승·선승 게임 종료 확률"
    ],
    "content": "$A, B$ 두 사람이 오목 게임을 할 때, 한 사람이 먼저 세 게임을 이기거나 연속하여 두 게임을 이기면 승리하기로 한다. 각 게임의 결과는 서로 독립이며, 각 게임에서 $A$가 이길 확률은 $\\dfrac{1}{4}$이고, $B$가 이길 확률은 $\\dfrac{3}{4}$이다. 첫 게임에서 $B$가 이겼을 때, 이 시합에서 $A$가 승리할 확률은? [4.3점]",
    "choices": [
      "$\\dfrac{25}{256}$",
      "$\\dfrac{23}{256}$",
      "$\\dfrac{21}{256}$",
      "$\\dfrac{19}{256}$",
      "$\\dfrac{17}{256}$"
    ],
    "answer": "④",
    "solution": "첫 게임을 $B$가 이겼으므로 $A$가 승리하려면 둘째 게임은 반드시 $A$가 이겨야 한다. (그렇지 않으면 $B$가 $2$연승으로 승리) 둘째 게임까지 $B, A$ 순서로 이긴 뒤 $A$가 승리하는 경우는 다음과 같다. (i) 셋째 게임을 $A$가 이기는 경우($A$ $2$연승): $\\dfrac{1}{4}$ (ii) 셋째 게임을 $B$가 이기고 넷째·다섯째 게임을 $A$가 연달아 이기는 경우($A$ $3$승): $\\dfrac{3}{4}\\cdot\\dfrac{1}{4}\\cdot\\dfrac{1}{4}=\\dfrac{3}{64}$ 따라서 구하는 확률은 둘째 게임 확률 $\\dfrac{1}{4}$을 곱하여 $$\\dfrac{1}{4}\\left(\\dfrac{1}{4}+\\dfrac{3}{64}\\right)=\\dfrac{1}{4}\\cdot\\dfrac{19}{64}=\\dfrac{19}{256}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3승 선승과 2연승 두 가지 종료 규칙이 동시에 작동하므로 B 첫 승 이후 가능한 승리 수열을 빠짐없이 분기해야 한다",
    "level": "상",
    "primaryMethod": "첫 패배 후 A가 승리하는 두 가지 경기 경로(BAA, BABAA)를 수형도로 분리해 확률 19/256을 구한다",
    "decisiveStep": "연속 2승 종료 조건 반영한 BAA, BABAA 두 경로만 추출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "연승·선승 게임 종료 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "조기 종료 규칙(2연승 또는 3승)이 있는 게임의 조건부 승리 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q19",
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
            "term": "경우분류",
            "src": "stem"
          },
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
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_ROOT_PRODUCT_ZERO_COMPLEMENT",
    "category": "확률의 덧셈정리 > 여사건의 확률",
    "tags": [
      "확률",
      "확률의 덧셈정리",
      "여사건의 확률",
      "방정식 근과 주사위 확률"
    ],
    "content": "한 개의 주사위를 두 번 던질 때 나오는 눈의 수를 차례로 $a, b$라 하자. 이차함수 $f(x)=x^2-6x+8$에 대하여 $f(a)f(b)=0$이 성립할 확률은? [4.3점]",
    "choices": [
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{9}$"
    ],
    "answer": "⑤",
    "solution": "$f(x)=(x-2)(x-4)=0$의 근은 $x=2, 4$이다. $f(a)f(b)=0$이 성립하지 않는 여사건은 $a, b$가 모두 $2, 4$가 아닌 수($1, 3, 5, 6$)인 경우이므로 여사건의 확률은 $\\left(\\dfrac{4}{6}\\right)^2=\\dfrac{4}{9}$이다. 따라서 구하는 확률은 $1-\\dfrac{4}{9}=\\dfrac{5}{9}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여사건의 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 2, 4를 구한 뒤 두 눈 모두 근이 아닐 여사건을 1에서 빼면 간단히 구해진다",
    "level": "하",
    "primaryMethod": "f(x)=0의 근 2, 4가 한 번도 나오지 않는 여사건 확률 (4/6)^2=4/9를 1에서 빼서 5/9를 구한다",
    "decisiveStep": "f(a)f(b)=0의 여사건(a,b 모두 2,4가 아님) 전환",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 덧셈정리",
      "l3": "여사건의 확률",
      "l4": "방정식 근과 주사위 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "곱이 0이 될 조건을 여사건으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "이차함수",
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
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_DEMORGAN_PARTITION_P_A",
    "category": "확률의 덧셈정리 > 여사건과 드모르간 법칙",
    "tags": [
      "확률",
      "확률의 덧셈정리",
      "여사건과 드모르간 법칙",
      "사건 분할을 이용한 확률 계산"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A^c\\cup B^c)=\\dfrac{3}{4}$, $P(A\\cap B^c)=\\dfrac{1}{3}$일 때, $P(A)$를 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{7}{12}$",
    "solution": "드모르간의 법칙에 의해 $A^c\\cup B^c=(A\\cap B)^c$이므로 $$P(A\\cap B)=1-P(A^c\\cup B^c)=1-\\dfrac{3}{4}=\\dfrac{1}{4}$$ 또 사건 $A$는 서로 배반인 두 사건 $A\\cap B$와 $A\\cap B^c$의 합사건이므로 $$P(A)=P(A\\cap B)+P(A\\cap B^c)=\\dfrac{1}{4}+\\dfrac{1}{3}=\\dfrac{7}{12}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여사건과 드모르간 법칙 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "드모르간 법칙과 배반사건 분할 두 단계를 정확히 연결해 서술하는 기본 서술형 문항이다",
    "level": "하",
    "primaryMethod": "드모르간 법칙으로 P(A∩B)=1/4을 구한 뒤 배반 분할 P(A)=P(A∩B)+P(A∩B^c)=7/12를 구한다",
    "decisiveStep": "A=(A∩B)∪(A∩B^c) 배반 분할 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 덧셈정리",
      "l3": "여사건과 드모르간 법칙",
      "l4": "사건 분할을 이용한 확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "드모르간 법칙과 배반 분할을 이용한 사건 확률 서술"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "사건",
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
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "확률의덧셈정리",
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
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_ORDERED_TRIPLE_DIFF_COND",
    "category": "조건부확률 > 조건부확률의 계산",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 계산",
      "크기 순서 세 수의 차 조건부확률"
    ],
    "content": "상자에 $1$부터 $9$까지의 자연수가 각각 하나씩 적혀 있는 $9$개의 공이 들어 있다. 이 상자에서 임의로 $3$개의 공을 동시에 꺼내어 공에 적혀 있는 수를 작은 수부터 크기 순서대로 $a, b, c$라 하자. $b-a\\ge 4$일 때, $c-a\\ge 7$일 확률을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{1}{2}$",
    "solution": "$1\\le a<b<c\\le 9$에서 $b-a\\ge 4$를 만족하는 순서쌍 $(a, b, c)$의 개수를 $a$의 값에 따라 세면\n\n\n* $a=1$: $b\\in\\{5, 6, 7, 8\\}$에 대해 $c$는 각각 $4, 3, 2, 1$가지 $\\implies 10$가지\n* $a=2$: $b\\in\\{6, 7, 8\\}$에 대해 $3+2+1=6$가지\n* $a=3$: $b\\in\\{7, 8\\}$에 대해 $2+1=3$가지\n* $a=4$: $b=8, c=9$로 $1$가지 따라서 $b-a\\ge 4$인 경우의 수는 $10+6+3+1=20$가지이다. 이 중에서 $c-a\\ge 7$을 만족하는 경우는\n* $a=1$: $c=8$일 때 $b\\in\\{5, 6, 7\\}$($3$가지), $c=9$일 때 $b\\in\\{5, 6, 7, 8\\}$($4$가지)\n* $a=2$: $c=9$일 때 $b\\in\\{6, 7, 8\\}$($3$가지) 모두 $3+4+3=10$가지이다. 따라서 구하는 조건부확률은 $\\dfrac{10}{20}=\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 계산 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 부등식 조건 b-a>=4와 c-a>=7을 만족하는 순서쌍 (a, b, c)의 개수를 빠짐없이 세어 비율을 구하는 서술형 문항이다",
    "level": "중",
    "primaryMethod": "최솟값 a=1,2,3,4별로 b-a>=4인 순서쌍 20가지와 그중 c-a>=7인 10가지를 세어 조건부확률 1/2을 구한다",
    "decisiveStep": "a 기준 경우분류로 조건 사건 20가지와 교사건 10가지 계수",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 계산",
      "l4": "크기 순서 세 수의 차 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "부등식 조건을 만족하는 순서쌍 개수의 비로 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "순서쌍",
            "src": "stem"
          },
          {
            "term": "부등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "원소나열법",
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
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY"
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_GAME_RULE_FAIRNESS_COMPARE",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "게임 규칙 해석과 유불리 판정"
    ],
    "content": "다음은 ‘인간 제로’ 게임의 규칙이다.\n규칙 1] $4$명으로 한 모둠을 만들고 그중 $3$명을 $A$조, 나머지 $1$명을 $B$조라고 한다.\n규칙 2] $A$조는 준비된 의자에 각각 앉고, $B$조는 그 앞에 선다.\n규칙 3] $B$조가 $0, 1, 2, 3$ 중에서 같은 확률로 하나를 외치고, 동시에 $A$조 세 사람은 각자 같은 확률로 일어나거나 그대로 앉아 있는다. 네 사람의 선택은 서로 독립이며, 여러 번 하는 게임의 결과도 서로 독립이다.\n규칙 4] $B$조가 외친 수와 의자에서 일어난 사람의 수가 같으면 $B$조가 이기고, 다르면 $A$조가 이긴다.\n(1) 게임을 $1$번 할 때, $A$조가 이길 확률을 구하는 과정을 서술하시오. [5점]\n\n\n(2) 게임을 $3$번 해서 $A$조가 $3$번 모두 이겨야 $A$조의 승리이고 $A$조가 $1$번이라도 지면 $B$조의 승리라고 할 때, 어느 조가 유리한지 수학적 근거를 들어 설명하시오. [3점]",
    "choices": [],
    "answer": "(1) $\\dfrac{3}{4}$, (2) $B$조",
    "solution": "(1) $A$조 $3$명의 상태는 $2^3=8$가지이고 $B$조가 외칠 수 있는 수는 $4$가지이므로 전체 경우는 $8\\times 4=32$가지이다. $B$조가 외친 수 $k,(0\\le k\\le 3)$와 일어난 사람 수가 같아지는 경우는 각각 $\\binom{3}{k}$가지이므로 $B$조가 이기는 경우는 $\\binom{3}{0}+\\binom{3}{1}+\\binom{3}{2}+\\binom{3}{3}=8$가지이다. 따라서 $B$조가 $1$번 이길 확률은 $\\dfrac{8}{32}=\\dfrac{1}{4}$이고, $A$조가 이길 확률은 $1-\\dfrac{1}{4}=\\dfrac{3}{4}$이다. (2) $A$조가 $3$번 모두 이길 확률은 $\\left(\\dfrac{3}{4}\\right)^3=\\dfrac{27}{64}$이고, $B$조가 이길 확률은 $1-\\dfrac{27}{64}=\\dfrac{37}{64}$이다. $\\dfrac{37}{64}>\\dfrac{27}{64}$이므로 $B$조가 유리하다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장으로 주어진 게임 규칙에서 1회 승리 확률을 이항계수 합으로 구한 뒤 3회 독립시행 유불리를 비교해 서술해야 한다",
    "level": "중",
    "primaryMethod": "1회 게임에서 B조 승리 확률 (1+3+3+1)/32=1/4의 여사건 3/4을 구하고 3연승 확률 27/64와 37/64를 비교해 B조 유리를 판정한다",
    "decisiveStep": "1회 A조 승률 3/4 도출 후 3회 연속 승리 확률 (3/4)^3과 1-(3/4)^3 비교",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "게임 규칙 해석과 유불리 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "게임의 1회 승률 도출 후 독립시행 승부 유불리 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_제일고_1학기_기말_고2_확률과통계_유사_Q23",
      "format": "서술형",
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
          },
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
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS"
  }
];
