/* 2022학년도 팔마고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "22_팔마고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "22_팔마고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_팔마고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/22_팔마고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-24"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_TWO_COINS_REPEATED_TRIALS",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "동전 독립시행"
    ],
    "content": "$100$원짜리 동전 $1$개와 $500$원짜리 동전 $1$개를 동시에 던지는 시행을 $6$번 반복할 때, 두 동전이 서로 같은 면이 나오는 사건이 $4$번 일어날 확률은? [3.5점]",
    "choices": [
      "$\\dfrac{3}{16}$",
      "$\\dfrac{15}{64}$",
      "$\\dfrac{9}{32}$",
      "$\\dfrac{5}{16}$",
      "$\\dfrac{21}{64}$"
    ],
    "answer": "②",
    "solution": "한 번 던질 때 두 동전이 서로 같은 면이 나올 확률은 $\\dfrac{2}{4}=\\dfrac{1}{2}$이다. $6$번의 독립시행 중 $4$번 일어날 확률은 $${}_6\\mathrm{C}_4\\left(\\dfrac{1}{2}\\right)^4\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{15}{64}$$ 이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "1회 시행의 성공 확률을 구해 독립시행의 확률 공식에 바로 대입하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "두 동전이 같은 면이 나올 확률 1/2을 6회 중 4회 독립시행 공식 6C4(1/2)^6=15/64에 대입한다",
    "decisiveStep": "1회 시행 확률 1/2 산출 후 독립시행 공식 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "동전 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "동전 두 개 반복 시행에서 같은 면이 k번 나올 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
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
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_INDEPENDENT_UNION_PROB",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "독립사건과 합사건의 확률"
    ],
    "content": "어느 미술 대회에 참가한 지훈과 수빈이 예선을 통과할 확률이 각각 $0.6$, $0.8$이다. 지훈과 수빈이 각각 예선을 통과하는 사건이 서로 독립일 때, 지훈 또는 수빈이 예선을 통과할 확률은? [3.7점]",
    "choices": [
      "$0.48$",
      "$0.64$",
      "$0.76$",
      "$0.88$",
      "$0.92$"
    ],
    "answer": "⑤",
    "solution": "두 사건을 각각 $A, B$라 하면 서로 독립이므로 $$P(A\\cup B)=P(A)+P(B)-P(A)P(B)=0.6+0.8-0.6\\times 0.8=0.92$$ 이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "독립사건의 교집합 확률을 곱해 합사건의 확률 공식에 바로 대입하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "독립사건의 곱 P(A)P(B)=0.48을 합사건 덧셈정리에 대입해 0.6+0.8-0.48=0.92를 구한다",
    "decisiveStep": "독립 조건으로 P(A∩B)=P(A)P(B) 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "독립사건과 합사건의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "서로 독립인 두 사건의 합사건 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q02",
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
            "term": "확률의덧셈정리",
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
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_DISCRETE_VS_CONTINUOUS_RV",
    "category": "확률분포 > 이산확률변수와 연속확률변수",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수와 연속확률변수",
      "확률변수의 구분"
    ],
    "content": "다음 확률변수 중 연속확률변수가 아닌 것은? [3.4점]",
    "choices": [
      "지리산에 자라는 소나무의 키",
      "지난 일주일 동안의 순천의 평균 습도",
      "광주발 서울행 고속버스의 소요 시간",
      "팔마고등학교 $2$학년 학생들이 신청한 방과후 강좌의 수",
      "어느 전기자동차가 $1,\\mathrm{kWh}$로 주행한 거리"
    ],
    "answer": "④",
    "solution": "키, 습도, 시간, 거리는 연속적인 실수 값을 가지므로 연속확률변수이지만, 신청한 강좌의 수는 $0, 1, 2, \\dots$와 같이 셀 수 있으므로 이산확률변수이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수와 연속확률변수 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 소재 중 셀 수 있는 이산확률변수를 고르는 기초 개념 문항이다",
    "level": "하",
    "primaryMethod": "연속량(키·습도·시간·거리)과 가산량(강좌의 수)을 구별해 이산확률변수 ④를 찾는다",
    "decisiveStep": "강좌의 수가 셀 수 있는 정수값임을 판별",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수와 연속확률변수",
      "l4": "확률변수의 구분"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
      "why": "실생활 사례에서 이산확률변수와 연속확률변수 구별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "연속확률변수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [],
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
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_LINEAR_TRANSFORM_EV_SOLVE",
    "category": "확률분포 > 이산확률변수의 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 기댓값과 분산",
      "aX+b의 평균과 분산"
    ],
    "content": "이산확률변수 $X$에 대하여 $E(X)=8$, $V(X)=9$일 때, $E(aX+2)=26$, $V(bX+a)=36$을 만족시키는 두 양수 $a, b$에 대하여 $ab$의 값은? [3.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$8$",
      "$12$"
    ],
    "answer": "③",
    "solution": "$E(aX+2)=aE(X)+2=8a+2=26 \\implies 8a=24 \\implies a=3$이다. $V(bX+a)=b^2V(X)=9b^2=36 \\implies b^2=4$이고 $b>0$이므로 $b=2$이다. 따라서 $ab=3\\times 2=6$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 기댓값과 분산 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "E(aX+b)와 V(aX+b) 공식에 대입해 두 양수 계수를 각각 구하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "선형변환 성질 E(aX+2)=8a+2=26과 V(bX+a)=9b^2=36으로 a=3, b=2를 구해 ab=6을 계산한다",
    "decisiveStep": "분산의 상수항 소거 및 제곱배 성질 V(bX+a)=b^2V(X) 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 기댓값과 분산",
      "l4": "aX+b의 평균과 분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_EXPECTATION_TRANSFORM",
      "why": "일차변환의 기댓값·분산 공식으로 계수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이산확률변수",
            "src": "stem"
          },
          {
            "term": "평균",
            "src": "stem"
          },
          {
            "term": "분산",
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
        "condition": [
          {
            "term": "양수",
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_MEAN_VAR_SUM",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포의 평균과 분산"
    ],
    "content": "이항분포 $B\\left(100, \\dfrac{1}{5}\\right)$을 따르는 확률변수 $X$의 평균과 분산의 합은? [3.8점]",
    "choices": [
      "$28$",
      "$32$",
      "$34$",
      "$36$",
      "$40$"
    ],
    "answer": "④",
    "solution": "$E(X)=100\\times\\dfrac{1}{5}=20$, $V(X)=100\\times\\dfrac{1}{5}\\times\\dfrac{4}{5}=16$이다. 따라서 $E(X)+V(X)=20+16=36$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포 B(n,p)의 평균과 분산 공식에 바로 대입하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "이항분포 공식으로 E(X)=np=20과 V(X)=npq=16을 구해 합 36을 계산한다",
    "decisiveStep": "np와 np(1-p) 공식 직접 대입",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "이항분포의 평균과 분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포의 평균과 분산의 합 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "확률변수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "평균",
            "src": "stem"
          },
          {
            "term": "분산",
            "src": "stem"
          },
          {
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [],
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
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "CC_SAMPLE_MEAN_VARIANCE_CALC",
    "category": "통계적 추정 > 표본평균의 분포",
    "tags": [
      "통계",
      "통계적 추정",
      "표본평균의 분포",
      "표본평균의 평균과 분산"
    ],
    "content": "모평균이 $65$이고 모표준편차가 $12$인 모집단에서 크기가 $36$인 표본을 임의추출할 때, 표본평균 $\\overline{X}$의 분산은? [3.9점]",
    "choices": [
      "$4$",
      "$2$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$V(\\overline{X})=\\dfrac{\\sigma^2}{n}=\\dfrac{12^2}{36}=\\dfrac{144}{36}=4$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "표본평균의 분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본평균의 분산 공식 σ^2/n에 숫자를 대입해 바로 구하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "표본평균의 분산 공식 σ^2/n에 σ=12, n=36을 대입해 4를 구한다",
    "decisiveStep": "표본평균 분산 공식 V(Xbar)=σ^2/n 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "표본평균의 분포",
      "l4": "표본평균의 평균과 분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "표본 크기와 모표준편차로 표본평균의 분산 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "모집단",
            "src": "stem"
          },
          {
            "term": "모평균",
            "src": "stem"
          },
          {
            "term": "모표준편차",
            "src": "stem"
          },
          {
            "term": "표본평균",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem"
          }
        ],
        "method": [],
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_NORMAL_STD_BOUND_SOLVE",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포표를 이용한 미지수 구하기"
    ],
    "content": "확률변수 $X$가 정규분포 $N(3, 9)$를 따르고 $P(3\\le X\\le a)=0.4332$일 때, 다음 표준정규분포표를 이용하여 구한 $a$의 값은? [4점]\n$P(0\\le Z\\le 0.5)=0.1915$, $P(0\\le Z\\le 1.0)=0.3413$, $P(0\\le Z\\le 1.5)=0.4332$, $P(0\\le Z\\le 2.0)=0.4772$",
    "choices": [
      "$4.5$",
      "$6.0$",
      "$7.0$",
      "$7.5$",
      "$9.0$"
    ],
    "answer": "④",
    "solution": "$X\\sim N(3, 3^2)$이므로 표준화하면 $$P(3\\le X\\le a)=P\\left(0\\le Z\\le \\dfrac{a-3}{3}\\right)=0.4332$$ 이다. 표에서 $\\dfrac{a-3}{3}=1.5$이므로 $a=3+4.5=7.5$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분산 9에서 표준편차 3을 구하고 표준정규분포표의 z=1.5에 대응시켜 일차방정식을 푸는 기본 문항이다",
    "level": "중",
    "primaryMethod": "표준화 (a-3)/3=1.5를 표준정규분포표 확률 0.4332와 대응시켜 a=7.5를 구한다",
    "decisiveStep": "표준편차가 √9=3임을 파악해 (a-3)/3=1.5 방정식 풀이",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "표준정규분포표를 이용한 미지수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_STANDARDIZATION",
      "why": "정규분포 표준화로 구간 끝점 a 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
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
            "term": "표준화",
            "src": "stem"
          },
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
    "hold": ""
  },
  {
    "id": 8,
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_LINEAR_PDF_AREA_PROB",
    "category": "확률분포 > 연속확률변수와 확률밀도함수",
    "tags": [
      "통계",
      "확률분포",
      "연속확률변수와 확률밀도함수",
      "일차함수 확률밀도함수의 확률"
    ],
    "content": "확률변수 $X$의 확률밀도함수가 $f(x)=a(x+2)$ ($0\\le x\\le 4$)일 때, $P(0\\le X\\le 2)$의 값은? (단, $a$는 상수이다.) [4.2점]",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{16}$",
      "$\\dfrac{7}{16}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "전체 확률의 합이 $1$이므로 사다리꼴 넓이로 계산하면 $$\\int_{0}^{4} a(x+2),dx = \\dfrac{1}{2}(2a+6a)\\times 4 = 16a = 1 \\implies a=\\dfrac{1}{16}$$ 이다. 따라서 $$P(0\\le X\\le 2)=\\dfrac{1}{2}(2a+4a)\\times 2 = 6a = \\dfrac{6}{16}=\\dfrac{3}{8}$$ 이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속확률변수와 확률밀도함수 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선형 확률밀도함수에서 전체 넓이 1로 상수 a를 정하고 부분 구간 사다리꼴 넓이를 구하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "전체 구간 [0,4] 넓이 16a=1에서 a=1/16을 구하고 [0,2] 사다리꼴 넓이 6a=3/8을 계산한다",
    "decisiveStep": "전체 넓이 1 조건으로 비례상수 a 결정",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "연속확률변수와 확률밀도함수",
      "l4": "일차함수 확률밀도함수의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_CONTINUOUS_RANDOM_VARIABLE_DENSITY",
      "why": "일차식 확률밀도함수의 상수 결정 및 구간 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "확률밀도함수",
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
            "term": "적분",
            "src": "stem"
          },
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
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENCE_PROPERTIES_ALL_CHECK",
    "category": "조건부확률 > 사건의 독립과 종속",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립과 종속",
      "독립사건의 성질과 판별"
    ],
    "content": "표본공간 $S$의 서로 다른 두 사건 $A$, $B$에 대하여 <보기>에서 항상 옳은 것만을 있는 대로 고른 것은? (단, $0<P(A)<1$, $0<P(B)<1$) [4.2점]\n< 보 기 >\nㄱ. $A$, $B$가 서로 독립이면 $P(A\\cup B)=P(A)+P(B)$이다.\nㄴ. $A$, $B$가 서로 독립이면 $A$, $B^c$도 서로 독립이다.\nㄷ. $A$, $B$가 서로 독립이면 $P(A|B^c)=1-P(A^c|B)$이다.\nㄹ. 한 개의 주사위를 던져 $4$ 이하의 눈이 나오는 사건을 $A$, 짝수의 눈이 나오는 사건을 $B$라 할 때, $A$, $B$는 서로 독립이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄴ, ㄷ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $A, B$가 독립이면 $P(A\\cap B)=P(A)P(B)>0$이므로 배반이 아니며 $P(A\\cup B)<P(A)+P(B)$이다. (거짓) ㄴ. $P(A\\cap B^c)=P(A)-P(A\\cap B)=P(A)(1-P(B))=P(A)P(B^c)$이므로 독립이다. (참) ㄷ. $A, B$가 독립이면 $P(A|B^c)=P(A)$이고 $1-P(A^c|B)=1-P(A^c)=P(A)$이므로 같다. (참) ㄹ. $P(A)=\\dfrac{4}{6}=\\dfrac{2}{3}$, $P(B)=\\dfrac{3}{6}=\\dfrac{1}{2}$, $P(A\\cap B)=\\dfrac{2}{6}=\\dfrac{1}{3}=P(A)P(B)$이므로 독립이다. (참) 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "독립사건의 여사건 성질과 조건부확률 항등식 및 주사위 사건의 독립성 계산을 함께 판별하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "독립의 배반 불가(ㄱ 거짓), 여사건 독립성(ㄴ,ㄷ 참), 주사위 두 사건의 P(A∩B)=P(A)P(B) 성립(ㄹ 참)을 판정한다",
    "decisiveStep": "주사위 사건 {1,2,3,4}와 {2,4,6}의 교집합 확률 1/3과 곱 2/3·1/2 일치 확인",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립과 종속",
      "l4": "독립사건의 성질과 판별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립사건의 성질 및 구체적 주사위 사건 독립 여부 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q09",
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
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "주사위",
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
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_PROB_TABLE_QUAD_SOLVE_VARIANCE",
    "category": "확률분포 > 이산확률변수의 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 기댓값과 분산",
      "확률분포표와 분산"
    ],
    "content": "이산확률변수 $X$의 가능한 값은 $0,2,4$이고, 각 값의 확률이 순서대로 $\\dfrac14,a,a^2$이다. 상수 $a$와 분산 $V(X)$에 대하여 $\\dfrac{V(X)}a$의 값은? [4.3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$\\dfrac{11}{2}$",
      "$\\dfrac{13}{2}$"
    ],
    "answer": "①",
    "solution": "확률의 총합이 $1$이므로 $\\dfrac{1}{4}+a+a^2=1 \\implies \\left(a+\\dfrac{1}{2}\\right)^2=1 \\implies a=\\dfrac{1}{2}$ ($a>0$)이다. 따라서 $P(X=0)=\\dfrac{1}{4}$, $P(X=2)=\\dfrac{1}{2}$, $P(X=4)=\\dfrac{1}{4}$이다. 대칭성에 의해 $E(X)=2$이고, $$V(X)=(0-2)^2\\cdot\\dfrac{1}{4}+(2-2)^2\\cdot\\dfrac{1}{2}+(4-2)^2\\cdot\\dfrac{1}{4}=1+0+1=2$$ 이다. 따라서 $\\dfrac{V(X)}{a}=\\dfrac{2}{\\frac{1}{2}}=4$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 기댓값과 분산 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률의 총합이 1인 이차방정식으로 미지수 a를 구한 뒤 분산과 비율을 계산하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "확률 합 1/4+a+a^2=1에서 a=1/2을 구하고 대칭 분포의 평균 2와 분산 2를 계산해 V(X)/a=4를 구한다",
    "decisiveStep": "확률 이차방정식에서 양수 a=1/2 결정 후 분산 계산",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 기댓값과 분산",
      "l4": "확률분포표와 분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
      "why": "확률분포표의 미지 확률 결정 후 분산 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이산확률변수",
            "src": "stem"
          },
          {
            "term": "확률분포표",
            "src": "stem"
          },
          {
            "term": "분산",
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
          },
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
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_T_SCORE_TRANSFORM_SUM",
    "category": "확률분포 > 이산확률변수의 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 기댓값과 분산",
      "표준점수와 선형변환"
    ],
    "content": "어느 시험에서 전체 응시자의 시험 점수를 확률변수 $X$라 하자. $X$의 평균이 $m$점, 표준편차가 $\\sigma$점일 때 $T=50+10\\left(\\dfrac{X-m}{\\sigma}\\right)$를 표준점수라 한다. 전체 응시자 시험 점수의 평균이 $70$점, 표준편차가 $12$점일 때, 시험 점수가 $88$점인 응시자의 표준점수를 $a$라 하면 $E(T)+\\sigma(T)+a$의 값은? [4.3점]",
    "choices": [
      "$115$",
      "$120$",
      "$130$",
      "$125$",
      "$135$"
    ],
    "answer": "④",
    "solution": "$Z=\\dfrac{X-m}{\\sigma}$에 대하여 $E(Z)=0$, $\\sigma(Z)=1$이므로 $E(T)=50$, $\\sigma(T)=10$이다. $X=88$일 때 $a=50+10\\left(\\dfrac{88-70}{12}\\right)=50+15=65$이다. 따라서 $E(T)+\\sigma(T)+a=50+10+65=125$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 기댓값과 분산 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준화 식의 평균과 표준편차 성질을 이용해 E(T), σ(T)를 읽고 특정 원점수의 표준점수를 함께 합산하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "표준화 변수의 평균 0, 표준편차 1로 E(T)=50, σ(T)=10을 구하고 X=88의 표준점수 a=65를 더해 125를 구한다",
    "decisiveStep": "표준점수 선형식에서 E(T), σ(T) 즉시 판독 및 X=88 대입",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 기댓값과 분산",
      "l4": "표준점수와 선형변환"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_EXPECTATION_TRANSFORM",
      "why": "표준점수 변환 변수의 평균·표준편차와 특정 점수의 표준점수 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "평균",
            "src": "stem"
          },
          {
            "term": "표준편차",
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
            "term": "표준화",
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_VARIANCE_MAX_SUM",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포 분산의 최댓값"
    ],
    "content": "이항분포 $B(n, p)$를 따르는 확률변수 $X$에 대하여 $n$의 값이 일정할 때, $V(X)$가 최대가 되도록 하는 $p$의 값과 그때의 $V(X)$의 최댓값의 합은? (단, $0<p<1$) [4.4점]",
    "choices": [
      "$\\dfrac{n+1}{4}$",
      "$\\dfrac{n+2}{4}$",
      "$\\dfrac{n+2}{2}$",
      "$\\dfrac{n+4}{4}$",
      "$\\dfrac{2n+1}{4}$"
    ],
    "answer": "②",
    "solution": "$V(X)=np(1-p)=-n\\left(p-\\dfrac{1}{2}\\right)^2+\\dfrac{n}{4}$이다. 따라서 $p=\\dfrac{1}{2}$일 때 $V(X)$는 최댓값 $\\dfrac{n}{4}$을 갖는다. 구하는 합은 $\\dfrac{1}{2}+\\dfrac{n}{4}=\\dfrac{n+2}{4}$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포의 분산 np(1-p)가 p=1/2에서 최대 n/4임을 이차함수로 구해 합산하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "분산 V(X)=np(1-p)를 p에 대한 이차함수로 완전제곱식 정리해 p=1/2과 최댓값 n/4의 합 (n+2)/4를 구한다",
    "decisiveStep": "이차함수 -n(p-1/2)^2+n/4의 꼭짓점 판별",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "이항분포 분산의 최댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포 분산이 최대가 되는 확률 p와 최댓값의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "분산",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem"
          },
          {
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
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
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_NORMAL_SYMMETRY_ALGEBRA_PROB",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 곡선의 대칭성"
    ],
    "content": "정규분포 $N(m, \\sigma^2)$을 따르는 확률변수 $X$와 두 실수 $a, b$가 다음 조건을 만족시킬 때, $P(6\\le X\\le 8)$을 $a, b$로 나타낸 것은? [4.5점]\n(가) $P(X\\ge 6)=P(X\\le 14)$\n(나) $P(X\\ge 12)=a$, $P(8\\le X\\le 14)=b$",
    "choices": [
      "$2a+b$",
      "$a+2b$",
      "$2a+b-1$",
      "$a+2b-1$",
      "$a+b-1$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 정규분포의 대칭축은 $m=\\dfrac{6+14}{2}=10$이다. 대칭성에 의해 $P(X\\le 8)=P(X\\ge 12)=a$이고 $P(X\\le 6)=P(X\\ge 14)$이다. 한편 $P(X\\le 14)=1-P(X\\ge 14)=1-P(X\\le 6)$이고, $P(X\\le 14)=P(X\\le 8)+P(8\\le X\\le 14)=a+b$이므로 $P(X\\le 6)=1-a-b$이다. 따라서 $P(6\\le X\\le 8)=P(X\\le 8)-P(X\\le 6)=a-(1-a-b)=2a+b-1$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축 10을 기준으로 세 구간 확률을 대칭 변환과 여사건으로 연결해 식을 정리해야 하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "조건 (가)로 대칭축 m=10을 구한 뒤 P(X<=8)=a, P(X<=6)=1-a-b를 이용해 P(6<=X<=8)=2a+b-1을 도출한다",
    "decisiveStep": "정규분포 대칭축 m=10으로부터 P(X<=6)=P(X>=14) 변환",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 곡선의 대칭성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "정규분포 대칭성을 이용해 구간 확률을 문자로 표현"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "확률변수",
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
    "hold": ""
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_NORMAL_TOP_PERCENT_CUTOFF",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포와 등급 컷"
    ],
    "content": "어느 고등학교 $2$학년 학생들의 확률과 통계 점수는 평균이 $65$점, 표준편차가 $8$점인 정규분포를 따른다. 상위 $5\\%$ 이내에 속하는 학생들이 $1$등급을 받는다고 할 때, $1$등급을 받기 위한 최저 점수는? (단, 동점자는 없고 $P(0\\le Z\\le 1.65)=0.45$로 계산한다.) [4.5점]",
    "choices": [
      "$76.2$",
      "$77.4$",
      "$78.2$",
      "$79.0$",
      "$80.2$"
    ],
    "answer": "③",
    "solution": "점수를 $X\\sim N(65, 8^2)$, 최저 점수를 $k$라 하면 $P(X\\ge k)=0.05$이다. 표준화하면 $P\\left(Z\\ge\\dfrac{k-65}{8}\\right)=0.05 \\implies P\\left(0\\le Z\\le\\dfrac{k-65}{8}\\right)=0.45$이다. 주어진 값에서 $\\dfrac{k-65}{8}=1.65$이므로 $k=65+13.2=78.2$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상위 5% 확률을 표준정규분포표 값 0.45와 연결해 표준화 방정식으로 원점수를 구하는 표준 문장제 문항이다",
    "level": "중",
    "primaryMethod": "상위 5% 조건 P(0<=Z<=(k-65)/8)=0.45에서 z=1.65를 대입해 최저 점수 78.2를 구한다",
    "decisiveStep": "상위 5%를 중심으로부터 0.45 구간 z=1.65로 대응",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포와 등급 컷"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "상위 백분율 기준에 해당하는 정규분포 커트라인 점수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "평균",
            "src": "stem"
          },
          {
            "term": "표준편차",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "표준화",
            "src": "stem"
          },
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
    "hold": ""
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_HEXAGON_ONE_WAY_MOD6_PROB",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "정육각형 변 이동 독립시행"
    ],
    "content": "한 변의 길이가 $1$이고 꼭짓점들이 시계 반대 방향으로 $\\mathrm{A,B,C,D,E,F}$ 순서인 정육각형의 꼭짓점 $\\mathrm{A}$에서 출발하여 변을 따라 시계 반대 방향으로 움직이는 점 $\\mathrm{P}$가 있다. 점 $\\mathrm{P}$는 한 개의 주사위를 던져서 $3$의 배수의 눈이 나오면 $2$만큼, $3$의 배수가 아닌 눈이 나오면 $1$만큼 움직인다. 주사위 $1$개를 $6$번 던질 때, 점 $\\mathrm{P}$가 꼭짓점 $\\mathrm{E}$에 도착할 확률은? [4.6점]",
    "choices": [
      "$\\dfrac{20}{243}$",
      "$\\dfrac{16}{243}$",
      "$\\dfrac{22}{243}$",
      "$\\dfrac{25}{243}$",
      "$\\dfrac{32}{243}$"
    ],
    "answer": "①",
    "solution": "$3$의 배수 눈($3, 6$)이 나올 확률은 $\\dfrac{1}{3}$, 아닐 확률은 $\\dfrac{2}{3}$이다. $6$번 중 $2$칸 이동 횟수를 $k$ ($0\\le k\\le 6$)라 하면 총 이동 거리는 $6+k$이다. $\\mathrm{A}$에서 시계 반대 방향으로 $\\mathrm{E}$까지는 $4$칸이므로 $6+k\\equiv 4\\pmod 6$, 즉 $k=4$이다. 따라서 구하는 확률은 $${}_6\\mathrm{C}_4\\left(\\dfrac{1}{3}\\right)^4\\left(\\dfrac{2}{3}\\right)^2=15\\times\\dfrac{4}{729}=\\dfrac{20}{243}$$ 이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 변의 길이가 1인 정육각형 ABCDEF와 꼭짓점 A에서 시계 반대 방향으로 움직이는 점 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q15"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q15"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이동 거리 6+k가 6으로 나눈 나머지 4와 같아지는 횟수 k=4를 찾고 비대칭 확률의 독립시행을 계산하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "총 이동 거리 6+k ≡ 4 (mod 6)에서 k=4를 확정하고 독립시행 확률 6C4(1/3)^4(2/3)^2=20/243을 구한다",
    "decisiveStep": "정육각형 6주기 합동식 6+k≡4(mod 6)으로 k=4 유일 결정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "정육각형 변 이동 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "정육각형 변을 한 방향으로 이동해 특정 꼭짓점에 도달할 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q15",
      "format": "객관식",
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
    "hold": ""
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_STD_TO_N",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포의 표준편차로 시행횟수 구하기"
    ],
    "content": "어느 경기에 남학생 $4$명, 여학생 $2$명으로 한 팀을 구성하여 $n$개의 팀이 참가하였다. 각 팀에서 서로 독립적으로 임의의 $2$명씩 선택할 때, 남학생만 선택된 팀의 수를 확률변수 $X$라 하자. $\\sigma(X)=2\\sqrt{3}$일 때, 자연수 $n$의 값은? [4.7점]",
    "choices": [
      "$25$",
      "$35$",
      "$40$",
      "$45$",
      "$50$"
    ],
    "answer": "⑤",
    "solution": "한 팀에서 $2$명을 선택할 때 모두 남학생일 확률은 $p=\\dfrac{{}_4\\mathrm{C}_2}{{}_6\\mathrm{C}_2}=\\dfrac{6}{15}=\\dfrac{2}{5}$이다. $X\\sim B\\left(n, \\dfrac{2}{5}\\right)$이므로 $V(X)=n\\cdot\\dfrac{2}{5}\\cdot\\dfrac{3}{5}=\\dfrac{6}{25}n=(2\\sqrt{3})^2=12$이다. 따라서 $n=50$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합으로 성공 확률을 구한 뒤 이항분포 표준편차 조건을 분산 방정식으로 바꾸어 n을 구하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "한 팀 확률 p=4C2/6C2=2/5를 구해 이항분포 분산 (6/25)n=12에서 n=50을 계산한다",
    "decisiveStep": "조합 확률 p=2/5와 분산 식 np(1-p)=12 연립",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "이항분포의 표준편차로 시행횟수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "조합 확률을 갖는 이항분포의 표준편차로부터 시행횟수 n 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "표준편차",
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
          },
          {
            "term": "방정식",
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
    "hold": ""
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_CONSECUTIVE_RUN_SCORE_EXPECTATION",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "연속 출현 규칙과 기댓값"
    ],
    "content": "한 개의 주사위를 $3$번 던질 때, 다음 규칙에 따라 얻은 점수를 확률변수 $X$라 하자. $E(X)$의 값은? [4.8점]\n(가) $3$의 배수의 눈이 연속하여 나오지 않으면 $1$점으로 한다.\n(나) $3$의 배수의 눈이 연속하여 두 번만 나오면 $2$점으로 한다.\n(다) $3$의 배수의 눈이 연속하여 세 번 나오면 $3$점으로 한다.",
    "choices": [
      "$\\dfrac{10}{9}$",
      "$\\dfrac{11}{9}$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{13}{9}$",
      "$\\dfrac{14}{9}$"
    ],
    "answer": "②",
    "solution": "$3$의 배수의 눈($3, 6$)이 나올 확률은 $p=\\dfrac{1}{3}$, 나오지 않을 확률은 $q=\\dfrac{2}{3}$이다.\n\n\n* $X=3$ (연속 3번): $p^3=\\dfrac{1}{27}$\n* $X=2$ (연속 2번만): $2p^2q=2\\cdot\\dfrac{1}{9}\\cdot\\dfrac{2}{3}=\\dfrac{4}{27}$\n* $X=1$ (그 외): $1-\\dfrac{1}{27}-\\dfrac{4}{27}=\\dfrac{22}{27}$ 따라서 $E(X)=1\\cdot\\dfrac{22}{27}+2\\cdot\\dfrac{4}{27}+3\\cdot\\dfrac{1}{27}=\\dfrac{33}{27}=\\dfrac{11}{9}$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "3회 시행에서 3연속, 2연속만, 비연속 사건을 배반으로 분할해 각 확률을 구한 뒤 기댓값을 계산하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "3의 배수 확률 p=1/3에서 3연속(1/27), 2연속(4/27), 비연속(22/27) 분포를 구해 기댓값 11/9를 계산한다",
    "decisiveStep": "연속 두 번만 나오는 패턴 OOX, XOO의 확률 2p^2q 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "연속 출현 규칙과 기댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "3회 독립시행의 연속 성공 길이에 따른 점수 기댓값"
    },
    "crossConceptKeys": [
      "CC_EXPECTATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "평균",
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
            "term": "독립시행",
            "src": "stem"
          },
          {
            "term": "여사건",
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
    "hold": ""
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "CC_BINOMIAL_SCORE_NORMAL_APPROX",
    "category": "확률분포 > 이항분포와 정규분포의 관계",
    "tags": [
      "통계",
      "확률분포",
      "이항분포와 정규분포의 관계",
      "점수 변환과 정규근사"
    ],
    "content": "$1$부터 $6$까지의 자연수가 하나씩 적혀 있는 $6$개의 공이 들어 있는 주머니에서 임의로 $1$개의 공을 꺼내어 수를 확인한 후 다시 넣는 시행을 한다. 매회 시행마다 $3$의 배수가 적힌 공을 꺼내면 $5$점을 얻고, $3$의 배수가 아닌 공을 꺼내면 $1$점을 잃는다. $0$점에서 시작하여 $162$회의 시행 후 얻은 점수가 $180$점 이상 $234$점 이하일 확률을 연속성 보정 없이 정규근사하여 다음 표준정규분포표를 이용하여 구한 것은? [4.8점]\n$P(0\\le Z\\le 0.5)=0.1915$, $P(0\\le Z\\le 1.0)=0.3413$, $P(0\\le Z\\le 1.5)=0.4332$, $P(0\\le Z\\le 2.0)=0.4772$",
    "choices": [
      "$0.1587$",
      "$0.2857$",
      "$0.3413$",
      "$0.4772$",
      "$0.6687$"
    ],
    "answer": "②",
    "solution": "$3$의 배수 공을 꺼낼 확률은 $\\dfrac{2}{6}=\\dfrac{1}{3}$이다. $162$회 중 $3$의 배수 공이 나온 횟수를 $Y$라 하면 $Y\\sim B\\left(162, \\dfrac{1}{3}\\right)$이고, $E(Y)=54$, $V(Y)=162\\cdot\\dfrac{1}{3}\\cdot\\dfrac{2}{3}=36$이다. 얻은 점수 $S=5Y-(162-Y)=6Y-162$이므로 $E(S)=6(54)-162=162$, $\\sigma(S)=6\\times 6=36$이다. 정규근사 $S\\approx N(162, 36^2)$로 표준화하면 $$P(180\\le S\\le 234)\\approx P\\left(\\dfrac{180-162}{36}\\le Z\\le\\dfrac{234-162}{36}\\right)=P(0.5\\le Z\\le 2.0)=0.4772-0.1915=0.2857$$ 이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포와 정규분포의 관계 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포 횟수를 점수 변수 S=6Y-162로 변환해 평균과 표준편차를 구한 뒤 정규분포 근사로 표준화 확률을 계산하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "성공 횟수 Y~B(162,1/3)의 점수 변환 S=6Y-162에서 평균 162, 표준편차 36을 구해 정규근사로 P(0.5<=Z<=2.0)=0.2857을 계산한다",
    "decisiveStep": "점수 식 S=6Y-162의 평균과 표준편차 변환 후 정규근사 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포와 정규분포의 관계",
      "l4": "점수 변환과 정규근사"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "이항분포의 일차변환 점수를 정규분포로 근사해 확률 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "정규분포",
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
            "term": "표준화",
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
    "hold": ""
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "CC_SAMPLE_MEAN_PROB_BOUND_MIN_N",
    "category": "통계적 추정 > 표본평균의 분포",
    "tags": [
      "통계",
      "통계적 추정",
      "표본평균의 분포",
      "표본평균의 확률과 표본의 크기"
    ],
    "content": "대중교통을 이용하여 등교하는 어느 학교 학생의 월 교통비는 평균이 $6$만 원이고 표준편차가 $1.5$만 원인 정규분포를 따른다. 임의추출한 $n$명의 월 교통비의 표본평균을 $\\overline{X}$라 할 때, $P(5.7\\le \\overline{X}\\le 6.3)\\ge 0.6826$이 되기 위한 자연수 $n$의 최솟값은? (단, $P(0\\le Z\\le 1.0)=0.3413$으로 계산한다.) [4.8점]",
    "choices": [
      "$9$",
      "$16$",
      "$25$",
      "$36$",
      "$49$"
    ],
    "answer": "③",
    "solution": "$\\overline{X}\\sim N\\left(6, \\left(\\dfrac{1.5}{\\sqrt{n}}\\right)^2\\right)$이므로 표준화하면 $$P(5.7\\le \\overline{X}\\le 6.3)=P\\left(-\\dfrac{0.3\\sqrt{n}}{1.5}\\le Z\\le \\dfrac{0.3\\sqrt{n}}{1.5}\\right)=2P\\left(0\\le Z\\le 0.2\\sqrt{n}\\right)\\ge 0.6826$$ 이다. 따라서 $P(0\\le Z\\le 0.2\\sqrt{n})\\ge 0.3413=P(0\\le Z\\le 1.0)$에서 $$0.2\\sqrt{n}\\ge 1 \\implies \\sqrt{n}\\ge 5 \\implies n\\ge 25$$ 이므로 자연수 $n$의 최솟값은 $25$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "표본평균의 분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본평균의 표준편차 σ/√n을 이용해 대칭 구간 확률 부등식을 표본 크기 n의 부등식으로 풀어내는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "표본평균 표준편차 1.5/√n으로 표준화한 0.2√n>=1 부등식에서 표본 크기 최솟값 n=25를 구한다",
    "decisiveStep": "표본평균 구간 확률 0.6826을 z>=1.0 조건 0.2√n>=1로 변환",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "표본평균의 분포",
      "l4": "표본평균의 확률과 표본의 크기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "표본평균의 확률 하한 조건을 만족하는 최소 표본 크기 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "표본평균",
            "src": "stem"
          },
          {
            "term": "평균",
            "src": "stem"
          },
          {
            "term": "표준편차",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "표준화",
            "src": "stem"
          },
          {
            "term": "부등식",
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
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_HYPERGEOMETRIC_PMF_AT_LEAST_ONE",
    "category": "확률분포 > 이산확률변수의 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 확률분포",
      "초기하분포형 확률질량함수"
    ],
    "content": "[서술형 1] $4$개의 불량품을 포함한 $10$개의 제품 중에서 임의로 $2$개를 동시에 꺼낼 때, 꺼낸 제품 중 불량품의 개수를 확률변수 $X$라 하자. 다음 물음에 답하시오. [총 6점]\n(1) $X$의 확률질량함수를 구하시오. [3점]\n\n\n(2) 불량품이 $1$개 이상일 확률을 구하시오. [3점]",
    "choices": [],
    "answer": "(1) $P(X=x)=\\dfrac{\\binom{4}{x}\\binom{6}{2-x}}{\\binom{10}{2}}$ ($x=0, 1, 2$), 즉 $P(X=0)=\\dfrac{1}{3}$, $P(X=1)=\\dfrac{8}{15}$, $P(X=2)=\\dfrac{2}{15}$, (2) $\\dfrac{2}{3}$",
    "solution": "(1) 전체 경우의 수는 ${}_{10}\\mathrm{C}_2=45$이므로 $X$가 가질 수 있는 값 $x=0, 1, 2$에 대하여 확률질량함수는 $$P(X=x)=\\dfrac{\\binom{4}{x}\\binom{6}{2-x}}{\\binom{10}{2}}\\quad(x=0, 1, 2)$$ 이다. 각각 계산하면 $P(X=0)=\\dfrac{15}{45}=\\dfrac{1}{3}$, $P(X=1)=\\dfrac{24}{45}=\\dfrac{8}{15}$, $P(X=2)=\\dfrac{6}{45}=\\dfrac{2}{15}$이다. (2) 여사건에 의해 $P(X\\ge 1)=1-P(X=0)=1-\\dfrac{1}{3}=\\dfrac{2}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 확률분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비복원 추출에서 조합을 이용해 확률질량함수를 정의역과 함께 작성하고 여사건으로 확률을 구하는 표준 서술형 문항이다",
    "level": "중",
    "primaryMethod": "조합 비율로 불량품 수 X의 확률질량함수 P(X=0)=1/3, P(X=1)=8/15, P(X=2)=2/15를 구하고 여사건으로 P(X>=1)=2/3을 계산한다",
    "decisiveStep": "조합 곱 4Cx·6C(2-x)/10C2로 확률질량함수 작성",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 확률분포",
      "l4": "초기하분포형 확률질량함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "불량품 포함 표본에서 불량품 개수의 확률질량함수와 1개 이상 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "확률질량함수",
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
    "hold": ""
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_PACIOLI_PRIZE_DIVISION_5WINS",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "중단된 게임 상금 분배"
    ],
    "content": "[서술형 2] 매 경기에서 이길 확률이 각각 $\\dfrac{1}{2}$로 같은 두 사람 A, B가 게임을 하여 $5$번 먼저 이기는 사람이 상금을 모두 갖기로 하였다. 그런데 $5$번의 게임에서 A가 $3$번, B가 $2$번 이겼을 때 게임을 중단하였다면 상금을 어떻게 분배해야 하는지 다음 단계에 따라 구하시오. (단, 각 경기의 승패는 서로 독립이며 비기는 경우는 없다.) [총 7점]\n(1) 게임을 중단하지 않고 계속할 때, A가 상금을 모두 가질 확률을 구하고 그 풀이 과정을 서술하시오. [5점]\n\n\n(2) (1)을 근거로 하여 A와 B가 상금을 어떻게 분배해야 공정한지 서술하시오. [2점]",
    "choices": [],
    "answer": "(1) $\\dfrac{11}{16}$, (2) $A:B=11:5$",
    "solution": "(1) 남은 경기에서 A는 $2$승, B는 $3$승을 먼저 거두면 우승한다. 여사건으로 B가 먼저 $3$승을 거두어 우승할 확률을 구하자.\n\n\n* 추가 $3$경기 만에 B 우승(3연승): $\\left(\\dfrac{1}{2}\\right)^3=\\dfrac{1}{8}=\\dfrac{2}{16}$\n* 추가 $4$경기 만에 B 우승(앞 3경기 중 B 2승 1패 후 4번째 B 승): ${}_3\\mathrm{C}_2\\left(\\dfrac{1}{2}\\right)^3\\cdot\\dfrac{1}{2}=\\dfrac{3}{16}$ 따라서 B가 우승할 확률은 $\\dfrac{2}{16}+\\dfrac{3}{16}=\\dfrac{5}{16}$이므로 A가 상금을 모두 가질 확률은 $1-\\dfrac{5}{16}=\\dfrac{11}{16}$이다. (2) A와 B의 우승 확률이 각각 $\\dfrac{11}{16}$, $\\dfrac{5}{16}$이므로 상금은 $11:5$의 비율로 분배해야 공정하다.",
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
    "difficultyReason": "게임 중단 시점 이후 필요한 남은 승수를 파악하고 종료 경기 수별 독립시행 확률을 합해 공정 분배비를 도출하는 중상 난도 서술형 문항이다",
    "level": "상",
    "primaryMethod": "남은 목표 A 2승, B 3승에서 B 우승(3경기, 4경기) 확률 5/16을 여사건으로 빼 A 우승 확률 11/16과 분배비 11:5를 구한다",
    "decisiveStep": "중단 후 B가 3승을 먼저 거두는 추가 3·4경기 종료 확률 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "중단된 게임 상금 분배"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "선승제 게임 중단 시 남은 시행 기준 우승 확률과 상금 분배비"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q21",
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
          },
          {
            "term": "비율",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "독립시행",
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
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 7,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "CC_SUBJECT_CHOICE_BINOMIAL_NORMAL",
    "category": "확률분포 > 이항분포와 정규분포의 관계",
    "tags": [
      "통계",
      "확률분포",
      "이항분포와 정규분포의 관계",
      "이항분포의 정규근사 서술형"
    ],
    "content": "[서술형 3] $400$명의 학생이 각자 다섯 과목 확률과 통계, 미적분, 기하, 경제수학, 인공지능수학 중에서 서로 다른 $2$개의 과목을 서로 독립적으로 모든 조합에서 같은 확률로 선택할 때, 확률과 통계와 미적분을 모두 선택한 학생이 $31$명 이상 $52$명 이하일 확률을 연속성 보정 없이 정규근사하여 다음 표준정규분포표를 이용하여 구하고, 그 풀이 과정을 서술하시오. [7점]\n$P(0\\le Z\\le 0.5)=0.1915$, $P(0\\le Z\\le 1.0)=0.3413$, $P(0\\le Z\\le 1.5)=0.4332$, $P(0\\le Z\\le 2.0)=0.4772$",
    "choices": [],
    "answer": "$0.9104$",
    "solution": "한 학생이 $5$개 과목 중 $2$개를 선택하는 경우의 수는 ${}_5\\mathrm{C}_2=10$가지이고, 확률과 통계와 미적분을 모두 선택하는 경우는 $1$가지이므로 확률은 $p=\\dfrac{1}{10}$이다. 조건을 만족하는 학생 수를 $X$라 하면 $X\\sim B\\left(400, \\dfrac{1}{10}\\right)$이므로 $$E(X)=400\\cdot\\dfrac{1}{10}=40, \\quad V(X)=400\\cdot\\dfrac{1}{10}\\cdot\\dfrac{9}{10}=36=6^2$$ 이다. $n$이 충분히 크므로 $X$는 근사적으로 정규분포 $N(40, 6^2)$을 따른다. 표준화하면 $$P(31\\le X\\le 52)\\approx P\\left(\\dfrac{31-40}{6}\\le Z\\le\\dfrac{52-40}{6}\\right)=P(-1.5\\le Z\\le 2.0)=0.4332+0.4772=0.9104$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포와 정규분포의 관계 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합으로 성공 확률을 먼저 구하고 이항분포의 평균과 분산을 계산해 정규분포 근사 표준화를 수행해야 하는 중상 난도 서술형 문항이다",
    "level": "상",
    "primaryMethod": "5개 중 2과목 선택 확률 p=1/10으로 X~B(400,1/10)의 평균 40, 표준편차 6을 구해 정규근사 P(-1.5<=Z<=2.0)=0.9104를 계산한다",
    "decisiveStep": "조합 확률 p=1/5C2=1/10 산출 후 정규근사 N(40, 6^2) 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포와 정규분포의 관계",
      "l4": "이항분포의 정규근사 서술형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "조합 확률의 이항분포를 정규근사하여 인원수 구간 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_팔마고_1학기_기말_고2_확률과통계_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "정규분포",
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
            "term": "표준화",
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
  }
];
