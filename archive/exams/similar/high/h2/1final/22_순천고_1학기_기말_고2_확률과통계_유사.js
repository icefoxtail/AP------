/* 2022학년도 순천고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "22_순천고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "22_순천고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_순천고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/22_순천고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100.0,
  "generatedAt": "2026-11-22"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_EVENT_DISJOINT_SUBSET_COUNT",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반사건"
    ],
    "content": "표본공간 $S=\\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$에 대하여 두 사건 $A$, $B$가 $A=\\{2, 4, 6, 8\\}$, $B=\\{1, 2, 3, 6, 9\\}$이다. $A$와 $C$는 배반사건이고 $B^c$과 $C$도 배반사건일 때, 사건 $C$의 개수는? [3.8점]",
    "choices": [
      "$4$",
      "$8$",
      "$16$",
      "$32$",
      "$64$"
    ],
    "answer": "②",
    "solution": "$A$와 $C$가 배반사건이므로 $A\\cap C=\\varnothing$이다. $B^c$과 $C$가 배반사건이므로 $B^c\\cap C=\\varnothing$, 즉 $C\\subset B$이다. 따라서 $C\\subset B\\setminus A=\\{1, 3, 9\\}$이고 원소의 개수가 $3$이므로 사건 $C$의 개수는 $2^3=8$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "배반사건 두 조건을 집합 차집합의 부분집합 관계로 바꾸어 2의 거듭제곱으로 개수를 구하는 기본 문항이다",
    "primaryMethod": "배반사건 조건 A∩C=∅과 B^c∩C=∅을 C⊆B\\A=\\{1,3,9\\}로 변환해 부분집합 개수 2^3=8을 구한다",
    "decisiveStep": "B^c∩C=∅을 C⊆B로 해석하여 C⊆B\\A 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "배반사건과 여사건의 집합 포함관계로 사건 개수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q01",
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
          },
          {
            "term": "배반사건",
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
            "term": "차집합",
            "src": "stem"
          },
          {
            "term": "부분집합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "여사건",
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
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-013"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_COMBINATION_PROB_RATIO",
    "category": "순열과 조합 > 조합",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "조합",
      "조합을 이용한 확률"
    ],
    "content": "형광펜 $4$종류와 지우개 $5$종류 중에서 임의로 $3$종류의 문구류를 선택하려고 한다. 형광펜 $2$종류와 지우개 $1$종류를 선택할 확률을 $p$라 할 때, $42p$의 값은? [3.8점]",
    "choices": [
      "$10$",
      "$12$",
      "$15$",
      "$18$",
      "$20$"
    ],
    "answer": "③",
    "solution": "전체 경우의 수는 ${}_9\\mathrm{C}_3=84$이다. 형광펜 $2$종류, 지우개 $1$종류를 선택하는 경우의 수는 ${}_4\\mathrm{C}_2\\times {}_5\\mathrm{C}_1=6\\times 5=30$이다. 따라서 $p=\\dfrac{30}{84}=\\dfrac{5}{14}$이므로 $42p=42\\times\\dfrac{5}{14}=15$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단순 조합 비율 계산 한 단계로 확률 p와 상수배를 구하는 기초 문항이다",
    "primaryMethod": "전체 선택 수 9C3=84에 대한 4C2×5C1=30의 비율 p=5/14를 구해 42p=15를 계산한다",
    "decisiveStep": "조합 곱 4C2×5C1과 전체 9C3의 비 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "조합을 이용한 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "서로 다른 두 집단에서 지정 개수 조합 선택 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q02",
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
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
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
    "hold": ""
  },
  {
    "id": 3,
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "rpmPrimaryRecordId": "H2-PS-RPM-066",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_PROB_SWAP",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 계산"
    ],
    "content": "두 사건 $A$, $B$에 대하여 $P(A)=\\dfrac{3}{8}$, $P(B)=\\dfrac{1}{2}$, $P(A|B)=\\dfrac{1}{3}$일 때, $P(B|A)$의 값은? [3.8점]",
    "choices": [
      "$\\dfrac{4}{9}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{7}{9}$"
    ],
    "answer": "①",
    "solution": "$P(A\\cap B)=P(B)P(A|B)=\\dfrac{1}{2}\\times\\dfrac{1}{3}=\\dfrac{1}{6}$이다. 따라서 $P(B|A)=\\dfrac{P(A\\cap B)}{P(A)}=\\dfrac{\\frac{1}{6}}{\\frac{3}{8}}=\\dfrac{4}{9}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건부확률 정의 공식 두 번을 직접 적용해 값을 구하는 기초 문항이다",
    "primaryMethod": "P(A∩B)=P(B)P(A|B)=1/6을 구한 뒤 P(A)=3/8로 나누어 P(B|A)=4/9를 구한다",
    "decisiveStep": "곱셈정리 P(A∩B)=P(B)P(A|B) 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "조건부확률 정의식으로 교집합 확률을 거쳐 역방향 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q03",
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
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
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
    "hold": ""
  },
  {
    "id": 4,
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_STAGE_DRAW_SAME_GROUP",
    "category": "조건부확률 > 확률의 곱셈정리",
    "tags": [
      "확률",
      "조건부확률",
      "확률의 곱셈정리",
      "비복원 연속 추출"
    ],
    "content": "어느 동아리 캠프에 A조 학생 $3$명, B조 학생 $5$명이 참가하였다. 이 학생들 중에서 임의로 $2$명을 동시에 뽑았을 때, 다른 조 학생이면 그 $2$명에게만 기념품을 주고, 같은 조 학생이면 뽑히지 않은 학생들 중 $2$명을 더 뽑아 추가로 기념품을 주기로 하였다. 이 시행에서 B조 학생만 뽑힐 확률은? [3.8점]",
    "choices": [
      "$\\dfrac{1}{28}$",
      "$\\dfrac{1}{14}$",
      "$\\dfrac{3}{28}$",
      "$\\dfrac{1}{7}$",
      "$\\dfrac{5}{28}$"
    ],
    "answer": "②",
    "solution": "처음 $2$명에서 모두 B조 학생이 뽑힐 확률은 $\\dfrac{{}_5\\mathrm{C}_2}{{}_8\\mathrm{C}_2}=\\dfrac{10}{28}=\\dfrac{5}{14}$이다. 그때 남은 학생은 A조 $3$명, B조 $3$명으로 총 $6$명이고, 추가로 $2$명을 더 뽑아 모두 B조 학생일 확률은 $\\dfrac{{}_3\\mathrm{C}_2}{{}_6\\mathrm{C}_2}=\\dfrac{3}{15}=\\dfrac{1}{5}$이다. 따라서 구하는 확률은 $\\dfrac{5}{14}\\times\\dfrac{1}{5}=\\dfrac{1}{14}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 곱셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1차 추출 결과에 따라 2차 추출 여부가 갈리는 시행 규칙을 해석해 두 단계 확률을 곱해야 하는 중위권 문항이다",
    "primaryMethod": "1차 2명이 모두 B조인 확률 5C2/8C2=5/14와 잔여 6명 중 2차 2명이 B조인 확률 3C2/6C2=1/5을 곱해 1/14를 구한다",
    "decisiveStep": "1차 같은 조 추출 시 추가 2명 추출 규칙의 조건부 곱셈 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "확률의 곱셈정리",
      "l4": "비복원 연속 추출"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "단계별 규칙에 따른 비복원 조건부 곱셈확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q04",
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
    "hold": ""
  },
  {
    "id": 5,
    "problemTypeKey": "PT_EVENT_INDEPENDENCE",
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-017",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENT_EVENT_PROB_SOLVE",
    "category": "조건부확률 > 사건의 독립과 종속",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립과 종속",
      "독립사건의 확률 계산"
    ],
    "content": "한 개의 주사위를 한 번 던지는 시행에서 $6$의 약수의 눈이 나오는 사건을 $A$라 하자. 같은 시행에서 두 사건 $A$, $B$가 서로 독립이고 $P(A\\cap B)=\\dfrac{1}{3}$일 때, $P(B)$의 값은? [4점]",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{8}$"
    ],
    "answer": "④",
    "solution": "$6$의 약수는 $1, 2, 3, 6$의 $4$개이므로 $P(A)=\\dfrac{4}{6}=\\dfrac{2}{3}$이다. 두 사건 $A$, $B$가 서로 독립이므로 $P(A\\cap B)=P(A)P(B)$이다. 따라서 $\\dfrac{1}{3}=\\dfrac{2}{3}P(B)$에서 $P(B)=\\dfrac{1}{2}$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "약수의 개수로부터 P(A)를 구하고 독립사건 정의식에 바로 대입해 P(B)를 구하는 기본 문항이다",
    "primaryMethod": "6의 약수 사건 확률 P(A)=2/3와 독립 조건 P(A∩B)=P(A)P(B)=1/4로 P(B)=3/8을 구한다",
    "decisiveStep": "독립사건 등식 P(A∩B)=P(A)P(B) 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립과 종속",
      "l4": "독립사건의 확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립사건의 곱셈 성질로 미지 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q05",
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
            "term": "독립사건",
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
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "약수",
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
    "id": 6,
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-014",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_DEMORGAN_ADDITION_LAW",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건과 드모르간 법칙"
    ],
    "content": "두 사건 $A$, $B$에 대하여 $P(A)=\\dfrac{1}{2}$, $P(B)=\\dfrac{1}{3}$, $P(A^c\\cup B^c)=\\dfrac{5}{6}$일 때, $P(A\\cup B)$의 값은? [4점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{7}{12}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{5}{6}$"
    ],
    "answer": "④",
    "solution": "드모르간의 법칙에 의해 $A^c\\cup B^c=(A\\cap B)^c$이므로 $P(A\\cap B)=1-P(A^c\\cup B^c)=1-\\dfrac{5}{6}=\\dfrac{1}{6}$이다. 따라서 $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)=\\dfrac{1}{2}+\\dfrac{1}{3}-\\dfrac{1}{6}=\\dfrac{2}{3}$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "드모르간 법칙으로 교집합 확률을 먼저 구하고 덧셈정리에 대입하는 표준 2단계 문항이다",
    "primaryMethod": "드모르간의 법칙으로 P(A∩B)=1-5/6=1/6을 구한 뒤 덧셈정리로 P(A∪B)=2/3을 계산한다",
    "decisiveStep": "P(A^c∪B^c)=1-P(A∩B) 변환",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건과 드모르간 법칙"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "드모르간 법칙과 확률의 덧셈정리 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q06",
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
            "term": "드모르간법칙",
            "src": "stem"
          },
          {
            "term": "확률의덧셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "여사건",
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
    "id": 7,
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "CC_GRID_SEGMENT_IRRATIONAL_PROB",
    "category": "확률의 뜻과 활용 > 확률의 뜻",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 뜻",
      "도형에서의 확률"
    ],
    "content": "한 변의 길이가 $1$인 정사각형 $6$개를 가로 $3$칸, 세로 $2$칸으로 붙여놓은 직사각형 모양의 도형이 있다. 작은 정사각형들의 꼭짓점인 $12$개의 격자점 중에서 임의로 두 점을 연결한 선분의 길이가 무리수일 확률은? [4.2점]",
    "choices": [
      "$\\dfrac{4}{11}$",
      "$\\dfrac{5}{11}$",
      "$\\dfrac{6}{11}$",
      "$\\dfrac{7}{11}$",
      "$\\dfrac{8}{11}$"
    ],
    "answer": "③",
    "solution": "$12$개의 꼭짓점은 $(x, y)$ ($x\\in\\{0,1,2,3\\}, y\\in\\{0,1,2\\}$)의 격자점이고, 두 점을 선택하는 전체 경우의 수는 ${}_{12}\\mathrm{C}_2=66$이다. 두 점의 가로·세로 좌표 차를 $a, b$ ($a\\in\\{0,1,2,3\\}, b\\in\\{0,1,2\\}$)라 하면 선분의 길이는 $\\sqrt{a^2+b^2}$이다. $a\\ge 1, b\\ge 1$이면 $a^2+b^2\\in\\{2, 5, 8, 10, 13\\}$으로 모두 제곱수가 아니므로 길이가 무리수이다. 따라서 길이가 유리수가 되려면 같은 가로줄 또는 같은 세로줄 위의 두 점이어야 하므로 그 경우의 수는 $$3\\times {}_4\\mathrm{C}_2 + 4\\times {}_3\\mathrm{C}_2 = 3\\times 6 + 4\\times 3 = 30$$ 이다. 따라서 길이가 무리수일 확률은 $\\dfrac{66-30}{66}=\\dfrac{36}{66}=\\dfrac{6}{11}$이다. 따라서 정답은 ③이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3×2 격자의 모든 대각선 길이가 무리수임을 확인한 뒤 여사건으로 가로·세로 선분 개수를 세어 확률을 구하는 중위권 문항이다",
    "primaryMethod": "3×2 격자 12개 꼭짓점 중 전체 12C2=66쌍에서 대각선 쌍이 모두 무리수임을 확인하고 가로·세로 쌍 30개를 여사건으로 빼 36/66=6/11을 구한다",
    "decisiveStep": "가로줄 3×4C2 + 세로줄 4×3C2 = 30이 유일한 유리수 길이 쌍임을 판별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 뜻",
      "l4": "도형에서의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "격자점 쌍의 선분 길이 유리수·무리수 판별 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정사각형",
            "src": "stem"
          },
          {
            "term": "꼭짓점",
            "src": "stem"
          },
          {
            "term": "선분",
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
        "condition": [
          {
            "term": "무리수",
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
    "id": 8,
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-019",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_BEST_OF_FIVE_SERIES_WIN_PROB",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "승부 결정전 확률"
    ],
    "content": "$5$번의 경기 중에서 $3$번을 먼저 이기는 팀이 최종 우승을 하는 경기에서 A, B 두 팀이 한 경기에서 이길 확률은 각각 $\\dfrac{3}{4}$, $\\dfrac{1}{4}$이다. 첫 번째 경기에서 B팀이 A팀을 이겼을 때, A팀이 최종 우승할 확률은? (단, 두 팀이 비기는 경우는 없고 각 경기의 결과는 서로 독립이다.) [4.2점]",
    "choices": [
      "$\\dfrac{81}{256}$",
      "$\\dfrac{135}{256}$",
      "$\\dfrac{169}{256}$",
      "$\\dfrac{180}{256}$",
      "$\\dfrac{189}{256}$"
    ],
    "answer": "⑤",
    "solution": "$1$차전에서 B팀이 이겼으므로 A팀이 최종 우승하려면 남은 경기에서 B팀이 $2$승을 거두기 전에 A팀이 $3$승을 거두어야 한다. (i) $4$차전에서 A팀이 우승(2, 3, 4차전 모두 A팀 승): $\\left(\\dfrac{3}{4}\\right)^3=\\dfrac{27}{64}=\\dfrac{108}{256}$ (ii) $5$차전에서 A팀이 우승(2, 3, 4차전 중 A팀 2승 1패 후 5차전 A팀 승): ${}_3\\mathrm{C}_2\\left(\\dfrac{3}{4}\\right)^2\\left(\\dfrac{1}{4}\\right)\\times\\dfrac{3}{4}=\\dfrac{81}{256}$ 따라서 구하는 확률은 $\\dfrac{108}{256}+\\dfrac{81}{256}=\\dfrac{189}{256}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1차전 B 승 이후 A팀의 우승 시나리오를 4차전 종료와 5차전 종료로 나누어 독립시행 확률을 계산하는 중위권 문항이다",
    "primaryMethod": "1차전 B 승 이후 A팀이 4차전(AAA) 또는 5차전(2승1패+A)에 우승할 독립시행 확률 27/64 + 81/256 = 189/256을 합산한다",
    "decisiveStep": "우승 결정전 마지막 경기를 A승으로 고정한 뒤 앞 3경기의 독립시행 조합 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "승부 결정전 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "선승제 경기에서 특정 결과 이후 최종 우승 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q08",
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
    "hold": ""
  },
  {
    "id": 9,
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_PROPERTIES_APPLICATION_DEFINITION",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_PROBABILITY_AXIOM_TRUE_FALSE",
    "category": "확률의 뜻과 활용 > 확률의 기본 성질",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본 성질",
      "확률의 성질 참거짓 판정"
    ],
    "content": "표본공간 $S$의 임의의 두 사건 $A$, $B$에 대하여 항상 옳은 것은? [4.2점]",
    "choices": [
      "$0\\le P(A)+P(B)\\le 1$",
      "$A\\cap B=\\varnothing$이면 $P(A)+P(B)=1$이다.",
      "$P(A\\cup B)=P(A)+P(B)$이다.",
      "$A\\subset B$이면 $P(A)\\le P(B)$이다.",
      "$P(A)+P(B)=1$이면 $A$와 $B$는 서로 여사건이다."
    ],
    "answer": "④",
    "solution": "① $0\\le P(A)\\le 1$, $0\\le P(B)\\le 1$이므로 $0\\le P(A)+P(B)\\le 2$이다. (거짓) ② $A\\cap B=\\varnothing$이어도 $A\\cup B\\ne S$이면 $P(A)+P(B)<1$일 수 있다. (거짓) ③ $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$이므로 제시된 등식은 $P(A\\cap B)=0$일 때 성립한다.\n예를 들어 $A=B=S$이면 $P(A\\cup B)=1$이지만 $P(A)+P(B)=2$이므로 항상 성립하지 않는다. (거짓) ④ $A\\subset B$이면 $B=A\\cup(B\\setminus A)$이고 $A\\cap(B\\setminus A)=\\varnothing$이므로 $P(B)=P(A)+P(B\\setminus A)\\ge P(A)$이다. (참) ⑤ $P(A)+P(B)=1$이어도 $A\\cap B\\ne\\varnothing$일 수 있다. (거짓) 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 성질 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률의 기본 성질, 배반사건, 여사건의 정확한 정의를 반례와 함께 구분하는 기본 개념 판정 문항이다",
    "primaryMethod": "확률의 기본 성질과 포함관계 A⊂B ⇒ P(A)≤P(B)를 확인하고 나머지 4개 선지의 반례를 판정한다",
    "decisiveStep": "사건 포함관계에서의 단조성 P(A)<=P(B) 판별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본 성질",
      "l4": "확률의 성질 참거짓 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 공리와 성질에 관한 명제 진위 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q09",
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
          },
          {
            "term": "확률",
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
    "hold": ""
  },
  {
    "id": 10,
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_TWO_LINES_PERP_DICE_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "방정식·도형 조건을 만족할 확률"
    ],
    "content": "한 개의 주사위를 $2$번 던질 때, 나오는 두 눈의 수를 차례로 $a$, $b$라 하자. 두 직선 $ax+by=3$, $2x-3y=1$이 서로 수직일 확률은? [4.2점]",
    "choices": [
      "$\\dfrac{1}{36}$",
      "$\\dfrac{1}{18}$",
      "$\\dfrac{1}{12}$",
      "$\\dfrac{1}{9}$",
      "$\\dfrac{5}{36}$"
    ],
    "answer": "②",
    "solution": "전체 경우의 수는 $6\\times 6=36$이다. 두 직선 $ax+by=3$, $2x-3y=1$이 서로 수직일 조건은 $2a-3b=0$, 즉 $2a=3b$이다. $1\\le a, b\\le 6$인 자연수 순서쌍 $(a, b)$는 $(3, 2)$, $(6, 4)$의 $2$가지이다. 따라서 구하는 확률은 $\\dfrac{2}{36}=\\dfrac{1}{18}$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "직선의 수직 조건을 계수 방정식 2a=3b로 바꾼 뒤 만족하는 주사위 순서쌍을 세는 기본 문항이다",
    "primaryMethod": "두 직선의 수직 조건 2a-3b=0을 만족하는 주사위 순서쌍 (3,2), (6,4) 2개를 전체 36으로 나누어 1/18을 구한다",
    "decisiveStep": "직선 수직 조건 2a=3b의 자연수 순서쌍 나열",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "방정식·도형 조건을 만족할 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "주사위 두 눈의 수와 두 직선의 수직 조건 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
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
            "term": "방정식",
            "src": "stem"
          },
          {
            "term": "기울기",
            "src": "stem"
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
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-019",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_BIASED_CUBE_THREE_ROLLS",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "독립인 시행의 곱셈"
    ],
    "content": "각 면에 $1, 1, 2, 2, 2, 3$의 숫자가 하나씩 적혀 있는 정육면체 모양의 상자를 던져 윗면에 적힌 수를 읽기로 한다. 이 상자를 $3$번 던질 때, 첫 번째와 두 번째에 나온 수의 합이 $4$이고 세 번째에 나온 수가 짝수일 확률은? [4.4점]",
    "choices": [
      "$\\dfrac{13}{72}$",
      "$\\dfrac{14}{72}$",
      "$\\dfrac{15}{72}$",
      "$\\dfrac{16}{72}$",
      "$\\dfrac{17}{72}$"
    ],
    "answer": "①",
    "solution": "한 번 던질 때 각 수가 나올 확률은 $P(1)=\\dfrac{2}{6}=\\dfrac{1}{3}$, $P(2)=\\dfrac{3}{6}=\\dfrac{1}{2}$, $P(3)=\\dfrac{1}{6}$이다. 첫 번째와 두 번째에 나온 수의 합이 $4$인 경우는 $(1, 3)$, $(3, 1)$, $(2, 2)$이므로 그 확률은 $$2\\times\\dfrac{1}{3}\\times\\dfrac{1}{6}+\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{9}+\\dfrac{1}{4}=\\dfrac{13}{36}$$ 이다. 세 번째에 짝수($2$)가 나올 확률은 $\\dfrac{1}{2}$이므로 구하는 확률은 $\\dfrac{13}{36}\\times\\dfrac{1}{2}=\\dfrac{13}{72}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "각 숫자의 면 개수가 다른 정육면체에서 앞 2회 합 조건과 3회 홀짝 조건을 독립 시행으로 곱해 구하는 중위권 문항이다",
    "primaryMethod": "비대칭 정육면체의 각 눈 확률 P(1)=1/3, P(2)=1/2, P(3)=1/6으로 합 4인 (1,3),(3,1),(2,2) 확률 13/36과 3회 짝수 확률 1/2을 곱한다",
    "decisiveStep": "동일 확률이 아닌 면들의 확률을 구분하여 순서쌍 (1,3), (3,1), (2,2) 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "독립인 시행의 곱셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "불균일 정육면체 3회 독립 시행에서 합과 홀짝 조건 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정육면체",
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
            "term": "짝수",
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
    "id": 12,
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-004",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_DISJOINT_EVENT_PAIR_ORDER_COUNT",
    "category": "순열과 조합 > 조합",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "조합",
      "배반사건 순서쌍 개수"
    ],
    "content": "표본공간 $S=\\{1, 2, 3, 4, 5\\}$의 각 근원사건이 일어날 확률이 모두 같을 때, 표본공간 $S$의 두 사건 $A$, $B$가 서로 배반사건이고 $0<P(A)\\le P(B)$가 되도록 순서쌍 $(A,B)$의 개수는? [4.4점]",
    "choices": [
      "$105$",
      "$110$",
      "$115$",
      "$120$",
      "$125$"
    ],
    "answer": "③",
    "solution": "$A\\cap B=\\varnothing$이고 $1\\le n(A)\\le n(B)$이어야 하므로 $n(A)=1$ 또는 $n(A)=2$이다. (i) $n(A)=1$일 때: $A$를 택하는 경우의 수는 ${}_5\\mathrm{C}_1=5$이고, $B$는 나머지 $4$개 원소 중 $1$개 이상을 택하므로 $2^4-1=15$가지이다. 따라서 $5\\times 15=75$가지이다. (ii) $n(A)=2$일 때: $A$를 택하는 경우의 수는 ${}_5\\mathrm{C}_2=10$이고, $B$는 나머지 $3$개 원소 중 $2$개 이상을 택하므로 ${}_3\\mathrm{C}_2+{}_3\\mathrm{C}_3=4$가지이다. 따라서 $10\\times 4=40$가지이다. 합하면 $75+40=115$가지이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률 대소 조건을 원소 개수 조건으로 환산해 n(A)=1, 2 두 경우의 부분집합 쌍을 빠짐없이 세어야 하는 중상 난도 문항이다",
    "primaryMethod": "n(A)<=n(B)와 배반 조건으로 n(A)=1, 2인 경우를 나누어 5(2^4-1) + 10(3C2+3C3) = 115를 구한다",
    "decisiveStep": "0<P(A)<=P(B) 및 배반 조건을 n(A)∈{1,2} 케이스로 분류",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "조합",
      "l4": "배반사건 순서쌍 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "표본공간의 두 배반사건 크기 순서쌍 개수 세기"
    },
    "crossConceptKeys": [
      "CC_DISJOINT_EVENTS"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q12",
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
          },
          {
            "term": "배반사건",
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
            "term": "조합",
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
    "hold": ""
  },
  {
    "id": 13,
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "rpmPrimaryRecordId": "H2-PS-RPM-066",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_SURVEY_TWO_WAY_CONDITIONAL",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "표·비율의 조건부확률"
    ],
    "content": "어느 고등학교 전체 학생을 대상으로 교내 체육대회 종목 변경에 대한 찬반투표를 한 결과 전체 학생의 $80\\%$가 찬성하고 $20\\%$는 반대하였다. 이 고등학교 전체 학생의 $40\\%$가 여학생이었고, 찬성한 학생의 $65\\%$가 남학생이었다. 이 고등학교 전체 학생 중 임의로 선택한 한 학생이 남학생이었을 때, 이 학생이 종목 변경에 찬성하였을 확률은? [5점]",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{11}{15}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{13}{15}$",
      "$\\dfrac{14}{15}$"
    ],
    "answer": "④",
    "solution": "찬성한 사건을 $A$, 남학생인 사건을 $M$이라 하자. 여학생 비율이 $0.40$이므로 $P(M)=1-0.40=0.60$이다. 찬성 비율이 $0.80$이고 찬성한 학생 중 남학생 비율이 $0.65$이므로 $P(A\\cap M)=0.80\\times 0.65=0.52$이다. 따라서 구하는 조건부확률은 $P(A|M)=\\dfrac{P(A\\cap M)}{P(M)}=\\dfrac{0.52}{0.60}=\\dfrac{13}{15}$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "찬성률, 여학생 비율, 찬성자 중 남학생 비율을 정리해 조건부확률 P(찬성|남학생)을 구하는 표준 문장제 문항이다",
    "primaryMethod": "남학생 비율 P(M)=0.60과 찬성∩남학생 비율 0.80×0.65=0.52를 구해 P(A|M)=13/15를 계산한다",
    "decisiveStep": "주어진 조건 P(M|A)=0.65로부터 교집합 확률 P(A∩M) 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "표·비율의 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "집단 비율 정보에서 역방향 조건부확률 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q13",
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
    "hold": ""
  },
  {
    "id": 14,
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-018",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_GRID_WALK_DISTANCE_REPEATED",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "좌표평면 이동과 독립시행"
    ],
    "content": "좌표평면 위의 원점 $O$에 놓인 점 $P$에 대하여 한 개의 주사위를 던져 $5$ 이상의 눈이 나오면 점 $P$를 $x$축의 방향으로 $2$만큼, $4$ 이하의 눈이 나오면 $y$축의 방향으로 $1$만큼 이동시킨다. 주사위를 던져 점 $P$를 이동시키는 시행을 $5$번 할 때, 선분 $OP$의 길이가 $5$일 확률은? [5점]",
    "choices": [
      "$\\dfrac{32}{243}$",
      "$\\dfrac{80}{243}$",
      "$\\dfrac{96}{243}$",
      "$\\dfrac{104}{243}$",
      "$\\dfrac{112}{243}$"
    ],
    "answer": "⑤",
    "solution": "$5$ 이상의 눈이 나오는 횟수를 $a$라 하면 $4$ 이하의 눈이 나오는 횟수는 $5-a$이고, 점 $P$의 좌표는 $(2a, 5-a)$이다. 선분 $OP$의 길이가 $5$이므로 $(2a)^2+(5-a)^2=25$에서 $5a^2-10a=0$, 즉 $a=0$ 또는 $a=2$이다. $5$ 이상의 눈이 나올 확률은 $\\dfrac{1}{3}$, $4$ 이하의 눈이 나올 확률은 $\\dfrac{2}{3}$이므로 구하는 확률은 $${}_5\\mathrm{C}_0\\left(\\dfrac{2}{3}\\right)^5 + {}_5\\mathrm{C}_2\\left(\\dfrac{1}{3}\\right)^2\\left(\\dfrac{2}{3}\\right)^3 = \\dfrac{32}{243}+\\dfrac{80}{243}=\\dfrac{112}{243}$$ 이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "시행 횟수 변수 a로 점의 좌표를 나타내고 거리 방정식의 두 정수근에 대한 독립시행 확률을 합해야 하는 중상 난도 문항이다",
    "primaryMethod": "5회 시행 후 좌표 (2a, 5-a)에서 (2a)^2+(5-a)^2=25를 풀어 a=0, 2를 얻고 독립시행 확률 합 112/243을 구한다",
    "decisiveStep": "거리 방정식 5a(a-2)=0으로 유효 횟수 a=0, 2 결정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "좌표평면 이동과 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "좌표평면 점 이동 후 원점까지 거리가 주어진 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "좌표",
            "src": "stem"
          },
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "선분",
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
            "term": "방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "길이",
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
    "id": 15,
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_SUM_PARITY_AND_MULT3_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "배수·홀짝 조건 확률"
    ],
    "content": "$1$부터 $9$까지의 자연수가 하나씩 적혀 있는 $9$개의 공이 주머니에 들어 있다. 이 주머니에서 임의로 $3$개의 공을 동시에 꺼낼 때, 꺼낸 공에 적혀 있는 세 수 $a$, $b$, $c$ ($a<b<c$)가 다음 두 조건을 만족시킬 확률이 $\\dfrac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [5.3점]\n(1) $a+b+c$는 짝수이다.\n(2) $a\\times b\\times c$는 $3$의 배수이다.",
    "choices": [
      "$55$",
      "$59$",
      "$61$",
      "$63$",
      "$65$"
    ],
    "answer": "②",
    "solution": "전체 경우의 수는 ${}_9\\mathrm{C}_3=84$이다. $1$부터 $9$까지의 수 중 홀수는 $\\{1,3,5,7,9\\}$($3$의 배수 $2$개, 그 외 $3$개), 짝수는 $\\{2,4,6,8\\}$($3$의 배수 $1$개, 그 외 $3$개)이다. $a+b+c$가 짝수이면서 $abc$가 $3$의 배수인 경우는 다음과 같다. (i) 짝수 $3$개: 전체 ${}_4\\mathrm{C}_3=4$개 중 $3$의 배수 없는 ${}_3\\mathrm{C}_3=1$개를 빼면 $4-1=3$가지이다. (ii) 홀수 $2$개와 짝수 $1$개: 전체 ${}_5\\mathrm{C}_2\\times {}_4\\mathrm{C}_1=40$개 중 $3$의 배수 없는 ${}_3\\mathrm{C}_2\\times {}_3\\mathrm{C}_1=9$개를 빼면 $40-9=31$가지이다. 따라서 구하는 확률은 $\\dfrac{3+31}{84}=\\dfrac{34}{84}=\\dfrac{17}{42}$이므로 $p+q=42+17=59$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "합의 짝수 조건과 곱의 3의 배수 조건을 홀짝·3의 배수 집합으로 분할하고 여사건으로 정확히 차감해야 하는 중상 난도 문항이다",
    "primaryMethod": "합이 짝수인 (짝3)과 (홀2·짝1) 각각에서 3의 배수를 포함하지 않는 경우를 빼 34/84=17/42를 구한다",
    "decisiveStep": "홀짝 분류와 3의 배수 미포함 여사건의 교차 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "배수·홀짝 조건 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "세 수의 합의 홀짝과 곱의 배수 조건 동시 만족 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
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
            "term": "값",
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
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "짝수",
            "src": "stem"
          },
          {
            "term": "배수",
            "src": "stem"
          },
          {
            "term": "서로소",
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
    "id": 16,
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_GRID_BOUNDARY_STALL_COND_PROB",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "격자 경로와 정체 규칙 조건부확률"
    ],
    "content": "가로 $3$칸, 세로 $2$칸인 격자의 왼쪽 아래 꼭짓점을 원점으로 하고, 한 칸의 길이를 $1$로 한다. 점 $A=(0,0)$에서 시작하여 주사위를 던져 다음 규칙에 따라 점 $B=(3,2)$까지 이동하면 끝나는 게임이 있다.\n(규칙 1) 짝수가 나오면 오른쪽으로 한 칸 이동한다.\n(규칙 2) 홀수가 나오면 위쪽으로 한 칸 이동한다.\n(규칙 3) 이동할 수 없으면 제자리에 머문 뒤 다시 주사위를 던진다.\n(규칙 4) 점 $B$에 도착하면 게임은 끝난다.\n\n\n주사위를 던진 횟수가 $6$회 이하로 게임이 끝났을 때, 점 $P=(2,2)$을 통과했을 확률은 $\\dfrac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [5.3점]",
    "choices": [
      "$57$",
      "$59$",
      "$61$",
      "$63$",
      "$65$"
    ],
    "answer": "①",
    "solution": "$A=(0,0)$, $B=(3,2)$, $P=(2,2)$라 하자. 짝수(오른쪽 $R$)와 홀수(위쪽 $U$)가 나올 확률은 각각 $\\dfrac{1}{2}$이다. (i) $5$회 만에 끝나는 경우: $R$ $3$번, $U$ $2$번 배열이므로 확률은 ${}_5\\mathrm{C}_2\\left(\\dfrac{1}{2}\\right)^5=\\dfrac{10}{32}=\\dfrac{20}{64}$이다. 이 중 $P(2,2)$를 지나는 경우는 처음 $4$회에서 $R$ $2$번, $U$ $2$번으로 $P$에 도달한 뒤 $5$번째에 $R$이 나오는 ${}_4\\mathrm{C}_2=6$가지이므로 확률은 $\\dfrac{6}{32}=\\dfrac{12}{64}$이다. (ii) $6$회 만에 끝나는 경우(경계에서 $1$회 정체):\n\n\n* 위쪽 경계 $y=2$에서 정체 후 $6$회 $B$ 도착: 처음 $5$회에서 $U$ $3$번, $R$ $2$번이 나오고(따라서 $5$회 후 반드시 $P(2,2)$에 위치) $6$번째에 $R$이 나오는 경우로 ${}_5\\mathrm{C}_2=10$가지, 확률 $\\dfrac{10}{64}$이며 모두 $P$를 통과한다.\n* 오른쪽 경계 $x=3$에서 정체 후 $6$회 $B$ 도착: 처음 $5$회에서 $R$ $4$번, $U$ $1$번이 나오고 $6$번째에 $U$가 나오는 ${}_5\\mathrm{C}_1=5$가지, 확률 $\\dfrac{5}{64}$이며 $P$를 통과하지 않는다. 따라서 구하는 조건부확률은 $\\dfrac{\\frac{12}{64}+\\frac{10}{64}}{\\frac{20}{64}+\\frac{10}{64}+\\frac{5}{64}}=\\dfrac{22}{35}$이므로 $p+q=35+22=57$이다. 따라서 정답은 ①이다.",
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q16"
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경계에서 1회 정체가 발생하는 6회 종료 경로를 위쪽·오른쪽 경계 정체로 빠짐없이 분류하고 P 통과 여부를 판정해야 하는 고난도 문항이다",
    "primaryMethod": "5회 종료(10/32 중 P통과 6/32)와 6회 종료(y=2 정체 10/64 전부 P통과, x=3 정체 5/64 비통과)를 분류해 조건부확률 22/35를 구한다",
    "decisiveStep": "6회 종료 시 처음 5회의 (U3·R2)와 (R4·U1)로 경계 정체 경로 완벽 분리",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "격자 경로와 정체 규칙 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "경계 정체 규칙이 포함된 격자 이동의 조건부확률"
    },
    "crossConceptKeys": [
      "CC_SHORTEST_PATH"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "점",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem"
          },
          {
            "term": "값",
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
        "condition": [
          {
            "term": "서로소",
            "src": "stem"
          },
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
    "hold": ""
  },
  {
    "id": 17,
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "rpmPrimaryRecordId": "H2-PS-RPM-066",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_THREE_STAGE_URN_EXCHANGE_PARITY",
    "category": "조건부확률 > 확률의 곱셈정리",
    "tags": [
      "확률",
      "조건부확률",
      "확률의 곱셈정리",
      "3단계 공 이동과 홀짝"
    ],
    "content": "상자 A에는 흰 공 $8$개, 상자 B에는 검은 공 $8$개가 들어 있다. 다음과 같이 [단계 1]부터 [단계 3]까지 실행할 때, 상자 B에 들어 있는 흰 공의 개수가 홀수일 확률이 $\\dfrac{q}{p}$이다. $p-q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [5.3점]\n[단계 1] 상자 A에서 임의로 $2$개의 공을 동시에 꺼내어 상자 B에 넣는다.\n[단계 2] 상자 B에서 임의로 $2$개의 공을 동시에 꺼내어 상자 A에 넣는다.\n[단계 3] 상자 A에서 임의로 $2$개의 공을 동시에 꺼내어 상자 B에 넣는다.",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "①",
    "solution": "[단계 1] 후 상자 A에는 흰 공 $6$개, 상자 B에는 흰 공 $2$개, 검은 공 $8$개가 들어 있다. [단계 2]에서 상자 B에서 꺼낸 흰 공의 개수를 $k$ ($k\\in\\{0,1,2\\}$)라 하자. (i) $k=0$일 때: 확률 $\\dfrac{\\binom{8}{2}}{\\binom{10}{2}}=\\dfrac{28}{45}$. A에는 흰 공 $6$, 검은 공 $2$개가 있고 B에 남은 흰 공이 $2$개이므로 [단계 3]에서 흰 공 $1$개, 검은 공 $1$개를 뽑아야 하며 그 확률은 $\\dfrac{\\binom{6}{1}\\cdot\\binom{2}{1}}{\\binom{8}{2}}=\\dfrac{12}{28}=\\dfrac{3}{7}$. 곱은 $\\dfrac{28}{45}\\times\\dfrac{3}{7}=\\dfrac{4}{15}$이다. (ii) $k=1$일 때: 확률 $\\dfrac{\\binom{2}{1}\\cdot\\binom{8}{1}}{\\binom{10}{2}}=\\dfrac{16}{45}$. A에는 흰 공 $7$, 검은 공 $1$개가 있고 B에 남은 흰 공이 $1$개이므로 [단계 3]에서 흰 공 $2$개(또는 $0$개이나 검은 공 $1$개뿐이라 불가)를 뽑아야 하며 그 확률은 $\\dfrac{\\binom{7}{2}}{\\binom{8}{2}}=\\dfrac{21}{28}=\\dfrac{3}{4}$. 곱은 $\\dfrac{16}{45}\\times\\dfrac{3}{4}=\\dfrac{4}{15}$이다. (iii) $k=2$일 때: A에는 흰 공 $8$개뿐이고 B에 흰 공이 $0$개이므로 [단계 3] 후 B의 흰 공은 $2$개(짝수)가 되어 확률 $0$이다. 따라서 구하는 확률은 $\\dfrac{4}{15}+\\dfrac{4}{15}=\\dfrac{8}{15}$이므로 $p-q=15-8=7$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 곱셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3단계에 걸친 상자 간 비복원 공 이동에서 중간 상태 k∈{0,1,2}별 최종 홀수 조건을 추적해 곱셈정리로 합산하는 고난도 문항이다",
    "primaryMethod": "2단계에서 B->A로 이동한 흰 공 수 k=0,1,2에 따라 3단계 후 B의 흰 공이 홀수일 확률을 분기 계산해 합산 8/15를 구한다",
    "decisiveStep": "k=1일 때 A의 검은 공이 1개뿐이어서 m=0이 불가능함을 판별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "확률의 곱셈정리",
      "l4": "3단계 공 이동과 홀짝"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "3단계 상자 간 공 이동 후 특정 색 공 개수의 홀짝 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q17",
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
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "홀수",
            "src": "stem"
          },
          {
            "term": "서로소",
            "src": "stem"
          },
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
    "hold": ""
  },
  {
    "id": 18,
    "problemTypeKey": "PT_EVENT_INDEPENDENCE",
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-016",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INTEGER_RANGE_INDEPENDENCE_SEQ_SUM",
    "category": "조건부확률 > 사건의 독립과 종속",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립과 종속",
      "독립이 되도록 하는 자연수 n"
    ],
    "content": "$6$ 이상의 자연수 $n$에 대하여 $1$부터 $n$까지의 자연수 중에서 임의로 한 개를 택할 때, $6$의 약수를 택하는 사건을 $A$, 짝수를 택하는 사건을 $B$라 하자. 두 사건 $A$와 $B$가 서로 독립이 되도록 하는 자연수 $n$의 값을 작은 것부터 차례로 $a_1, a_2, a_3, \\dots$이라 할 때, $\\displaystyle\\sum_{k=1}^{15} a_k$의 값은? [5.3점]",
    "choices": [
      "$255$",
      "$270$",
      "$285$",
      "$295$",
      "$300$"
    ],
    "answer": "⑤",
    "solution": "$n\\ge 6$이므로 $6$의 약수 집합은 $A=\\{1, 2, 3, 6\\}$ ($4$개), $A\\cap B=\\{2, 6\\}$ ($2$개)이다. 따라서 $P(A)=\\dfrac{4}{n}$, $P(A\\cap B)=\\dfrac{2}{n}$이다. (i) $n=2m$ (짝수)이면 $P(B)=\\dfrac{m}{2m}=\\dfrac{1}{2}$이고 $P(A)P(B)=\\dfrac{4}{n}\\cdot\\dfrac{1}{2}=\\dfrac{2}{n}=P(A\\cap B)$이므로 항상 독립이다. (ii) $n=2m+1$ (홀수)이면 $P(B)=\\dfrac{m}{2m+1}$이고 $P(A)P(B)=\\dfrac{4m}{(2m+1)^2}\\ne\\dfrac{2}{2m+1}$이므로 독립이 아니다. 따라서 $a_k=6+2(k-1)=2k+4$이고 $$\\sum_{k=1}^{15} a_k = \\dfrac{15(6+34)}{2}=300$$ 이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립과 종속 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 n의 홀짝에 따라 짝수 사건의 확률이 달라짐을 판별해 독립이 되는 수열의 합을 구하는 중상 난도 문항이다",
    "primaryMethod": "P(A∩B)=2/n과 P(A)P(B)=4/n·⌊n/2⌋/n의 일치 조건으로 n이 6 이상의 모든 짝수임을 도출해 첫 15항의 합 300을 구한다",
    "decisiveStep": "n의 홀짝에 따라 P(B)=⌊n/2⌋/n이 달라짐을 이용해 독립 조건 2⌊n/2⌋=n 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립과 종속",
      "l4": "독립이 되도록 하는 자연수 n"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "표본공간 크기 n에 따른 두 사건의 독립 조건 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "독립사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "약수",
            "src": "stem"
          },
          {
            "term": "짝수",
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
    "id": 19,
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-018",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "CC_INDEPENDENT_TRIAL_FORMULA_STEP",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "독립시행의 확률 공식"
    ],
    "content": "[서술형 1] 한 개의 주사위를 던지는 시행에서 소수의 눈이 나오는 사건을 $A$라 할 때, 다음 물음에 답하시오. [총 6점]\n(1) $P(A)$를 구하시오. [2점]\n(2) 주사위를 $6$번 던지는 시행에서 사건 $A$가 $2$번 일어날 확률을 구하시오. [2점]\n\n\n(3) 주사위를 $50$번 던지는 시행에서 사건 $A$가 $r$번 일어날 확률을 구하시오. [2점]",
    "choices": [],
    "answer": "(1) $\\dfrac{1}{2}$, (2) $\\dfrac{15}{64}$, (3) $\\binom{50}{r}\\left(\\dfrac{1}{2}\\right)^{50}$",
    "solution": "(1) 소수의 눈은 $2, 3, 5$의 $3$개이므로 $P(A)=\\dfrac{3}{6}=\\dfrac{1}{2}$이다. (2) 독립시행의 확률에 의해 $\\binom{6}{2}\\left(\\dfrac{1}{2}\\right)^2\\left(\\dfrac{1}{2}\\right)^4=15\\times\\dfrac{1}{64}=\\dfrac{15}{64}$이다. (3) 독립시행의 확률에 의해 $\\binom{50}{r}\\left(\\dfrac{1}{2}\\right)^r\\left(\\dfrac{1}{2}\\right)^{50-r}=\\binom{50}{r}\\left(\\dfrac{1}{2}\\right)^{50}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단일 사건의 확률에서 출발해 독립시행의 확률 공식을 구체적 횟수와 일반항 r에 차례로 적용하는 기본 서술형 문항이다",
    "primaryMethod": "소수 눈 확률 P(A)=1/2을 구한 뒤 6회 중 2회, 50회 중 r회 독립시행 확률 공식을 단계별로 적용한다",
    "decisiveStep": "독립시행 확률 공식 nCr p^r (1-p)^(n-r) 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "독립시행의 확률 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "주사위 소수 눈 사건의 독립시행 확률 단계별 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "서답형",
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
        "condition": [
          {
            "term": "소수",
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
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_INTERSECTION_PROB_MAX_MIN",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "교사건 확률의 최댓값과 최솟값"
    ],
    "content": "[서술형 2] 두 사건 $A$, $B$에 대하여 $P(A)=\\dfrac{3}{4}$, $P(B)=\\dfrac{2}{5}$일 때, $P(A\\cap B)$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M$과 $m$을 구하는 풀이 과정을 쓰고, $M-m$의 값을 구하시오. [7점]",
    "choices": [],
    "answer": "$M=\\dfrac{2}{5}$, $m=\\dfrac{3}{20}$, $M-m=\\dfrac{1}{4}$",
    "solution": "$P(A\\cap B)\\le P(A)$이고 $P(A\\cap B)\\le P(B)$이므로 $P(A\\cap B)\\le\\min\\left(\\dfrac{3}{4}, \\dfrac{2}{5}\\right)=\\dfrac{2}{5}$이다. ($B\\subset A$일 때 등호 성립) 따라서 최댓값은 $M=\\dfrac{2}{5}$이다. 또한 $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\le 1$이므로 $$P(A\\cap B)\\ge P(A)+P(B)-1=\\dfrac{3}{4}+\\dfrac{2}{5}-1=\\dfrac{3}{20}$$ 이다. ($A\\cup B=S$일 때 등호 성립) 따라서 최솟값은 $m=\\dfrac{3}{20}$이다. 그러므로 $M-m=\\dfrac{2}{5}-\\dfrac{3}{20}=\\dfrac{5}{20}=\\dfrac{1}{4}$이다.",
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
    "difficultyReason": "교사건 확률의 상한과 하한을 포함관계와 P(A∪B)≤1로 정당화하여 최댓값과 최솟값의 차를 구하는 표준 서술형 문항이다",
    "primaryMethod": "포함관계 P(A∩B)<=min(P(A),P(B))로 M=2/5, 합사건 상한 P(A∪B)<=1로 m=3/20을 구해 M-m=1/4를 계산한다",
    "decisiveStep": "P(A∪B)<=1 부등식에서 P(A∩B)>=P(A)+P(B)-1 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "교사건 확률의 최댓값과 최솟값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리와 부등식을 이용한 교집합 확률 범위"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "서답형",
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
            "term": "최댓값",
            "src": "stem"
          },
          {
            "term": "최솟값",
            "src": "stem"
          },
          {
            "term": "값",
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
    "hold": ""
  },
  {
    "id": 21,
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_COMPOSITE_FUNC_BIJECTION_COND_PROB",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "함수의 개수와 조건부확률"
    ],
    "content": "[서술형 3] 집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 $X$에서 $X$로의 모든 함수 $f$ 중에서 임의로 하나를 선택하였다. 이 함수가 $(f\\circ f)(1)\\ge 3$을 만족시킬 때, 함수 $f$의 치역이 $X$일 확률은 $\\dfrac{q}{p}$이다. $p+q$의 값을 구하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [7점]",
    "choices": [],
    "answer": "$259$",
    "solution": "사건 $E$를 $(f\\circ f)(1)\\ge 3$, 사건 $F$를 치역이 $X$(즉, 일대일대응)라 하자. (i) $n(E)$: $f(1)=1$이면 $f(f(1))=1<3$이므로 불가능하다. $f(1)\\in\\{2,3,4,5\\}$ ($4$가지)일 때 $f(f(1))\\in\\{3,4,5\\}$ ($3$가지)이고, 나머지 $3$개 원소의 함숫값은 각 $5$가지씩이므로 $$n(E)=4\\times 3\\times 5^3=1500$$ 이다. (ii) $n(E\\cap F)$: $f(1)=1$이면 $f(f(1))=1<3$이므로 사건 $E$의 조건에 어긋난다.\n따라서 $f(1)\\ne1$이다.\n\n\n* $f(1)=2$일 때: $f(2)\\in\\{3,4,5\\}$ ($3$가지), 나머지 $3$개 배열 $3!=6$가지이므로 $3\\times 6=18$가지이다.\n* $f(1)\\in\\{3,4,5\\}$ ($3$가지)일 때: 일대일대응이므로 $f(f(1))\\in\\{3,4,5\\}\\setminus\\{f(1)\\}$ ($2$가지), 나머지 $3$개 배열 $3!=6$가지이므로 $3\\times 2\\times 6=36$가지이다. 따라서 $n(E\\cap F)=18+36=54$이다. 구하는 조건부확률은 $P(F|E)=\\dfrac{54}{1500}=\\dfrac{9}{250}$이므로 $p+q=250+9=259$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "합성함수 조건 (f∘f)(1)>=3을 만족하는 전체 함수 수와 일대일대응 수를 f(1)의 값에 따라 나누어 세어야 하는 최고난도 서술형 문항이다",
    "primaryMethod": "f(1)=1 불가와 f(1)!=1 경우로 n(E)=1500을 구하고 일대일대응 중 f(1)=2와 f(1)>=3으로 나누어 n(E∩F)=54를 구해 9/250을 계산한다",
    "decisiveStep": "일대일대응에서 f(1)∈{3,4,5}이면 f(f(1))≠f(1)로 선택지가 2가지로 줄어듦을 구분",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "함수의 개수와 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "합성함수 조건이 주어진 함수의 일대일대응 조건부확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_순천고_1학기_기말_고2_확률과통계_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "집합",
            "src": "stem"
          },
          {
            "term": "함수",
            "src": "stem"
          },
          {
            "term": "합성함수",
            "src": "stem"
          },
          {
            "term": "치역",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "순열",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "일대일대응",
            "src": "stem"
          },
          {
            "term": "서로소",
            "src": "stem"
          },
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
    "hold": ""
  }
];
