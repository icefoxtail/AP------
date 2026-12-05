/* 2022학년도 금당고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "22_금당고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "22_금당고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_금당고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/22_금당고_1학기_기말_고2_확률과통계.js",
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEP_DEF_DIRECT",
    "category": "사건의 독립과 종속 > 사건의 독립",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "사건의 독립",
      "독립사건 확률 계산"
    ],
    "content": "두 사건 $A, B$가 서로 독립이고 $P(A)=\\dfrac{1}{4}$, $P(A\\cap B)=\\dfrac{1}{12}$일 때, $P(B)$의 값은? [3점]",
    "choices": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "두 사건 $A, B$가 서로 독립이므로 $P(A\\cap B)=P(A)P(B)$이다. $$\\dfrac{1}{12}=\\dfrac{1}{4}P(B) \\implies P(B)=\\dfrac{1}{3}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립의 정의식에 주어진 두 확률을 그대로 대입해 역산하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "독립사건 정의 P(A∩B)=P(A)P(B)에 1/12과 1/4을 대입해 P(B)=1/3을 구한다",
    "decisiveStep": "P(B)=P(A∩B)/P(A) 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "사건의 독립",
      "l4": "독립사건 확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립사건 정의식을 이용한 사건 확률 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q01",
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
    "hold": ""
  },
  {
    "id": 2,
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_MEAN_DIRECT",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포의 평균"
    ],
    "content": "이항분포 $B\\left(24, \\dfrac{1}{4}\\right)$을 따르는 확률변수 $X$에 대하여 평균 $E(X)$의 값은? [3점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$X\\sim B\\left(24, \\dfrac{1}{4}\\right)$이므로 평균은 $E(X)=24\\times\\dfrac{1}{4}=6$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "이항분포의 시행 횟수 24와 확률 1/4을 바로 곱하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "이항분포 B(24, 1/4)의 평균 공식 E(X)=np=6을 계산한다",
    "decisiveStep": "E(X)=np 공식 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "이항분포의 평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포의 평균 직접 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q02",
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
          }
        ],
        "goal": [
          {
            "term": "평균",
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
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_DISCRETE_INEQ_SUM_ONE",
    "category": "확률분포 > 이산확률변수의 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 확률분포",
      "확률의 총합과 이차부등식"
    ],
    "content": "$P(X^2-5X+6\\le 0)$의 값은? (단, $a, b$는 상수이다.) [3.2점]\n\n확률변수 $X$가 가질 수 있는 값은 $0,1,2,3$이고, 각 값의 확률은 순서대로 $0.15,0.25,a,b$이다.",
    "choices": [
      "$0.2$",
      "$0.4$",
      "$0.6$",
      "$0.8$",
      "$0.9$"
    ],
    "answer": "③",
    "solution": "$X^2-5X+6=(X-2)(X-3)\\le 0$에서 $2\\le X\\le 3$이므로 구하는 확률은 $P(X=2)+P(X=3)=a+b$이다. 확률의 총합이 $1$이므로 $0.15+0.25+a+b=1$, 즉 $a+b=0.6$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 확률분포 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식을 풀어 X=2, 3에 해당하는 확률의 합 a+b를 총합 1 조건으로 바로 구하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "부등식 (X-2)(X-3)<=0을 만족하는 a+b를 전체 확률 합 0.15+0.25+a+b=1에서 구한다",
    "decisiveStep": "a, b를 각각 구하지 않고 합 a+b=1-0.4 계산",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 확률분포",
      "l4": "확률의 총합과 이차부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
      "why": "확률분포표에서 확률 총합=1 성질과 부등식 사건 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률분포",
            "src": "stem"
          },
          {
            "term": "이차부등식",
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
            "term": "인수분해",
            "src": "stem"
          },
          {
            "term": "이차부등식",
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
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_LINEAR_MEAN_CONSTANT",
    "category": "확률분포 > 이산확률변수의 기댓값",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 기댓값",
      "aX+b의 평균"
    ],
    "content": "평균이 $40$, 분산이 $8$인 확률변수 $X$에 대하여 확률변수 $Y=4X-a$의 평균이 $153$일 때, $a$의 값은? (단, $a$는 상수이다.) [3.2점]",
    "choices": [
      "$5$",
      "$7$",
      "$3$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$E(Y)=E(4X-a)=4E(X)-a=4\\cdot 40-a=160-a$이다. $160-a=153$이므로 $a=7$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 기댓값 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차변환의 평균 공식에 주어진 평균만 대입하면 바로 상수 a가 구해지는 기초 문항이다",
    "level": "하",
    "primaryMethod": "일차변환 평균 공식 E(4X-a)=4E(X)-a에 E(X)=40, E(Y)=153을 대입해 a=7을 구한다",
    "decisiveStep": "160-a=153 일차방정식 풀이",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 기댓값",
      "l4": "aX+b의 평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_EXPECTATION_TRANSFORM",
      "why": "선형변환된 확률변수의 평균 조건으로 상수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q04",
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
            "term": "분산",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "상수",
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
    "hold": ""
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_CONTINUOUS_VS_DISCRETE_RV",
    "category": "확률분포 > 연속확률변수",
    "tags": [
      "통계",
      "확률분포",
      "연속확률변수",
      "이산·연속확률변수 구별"
    ],
    "content": "다음 중 연속확률변수인 것을 모두 고르면? [3.4점]\nㄱ. 어느 공장에서 생산된 건전지의 수명\nㄴ. 어느 서점에 하루 동안 방문한 손님의 수\nㄷ. 어느 수영 선수의 $50\\,\\mathrm{m}$ 자유형 기록\nㄹ. 어느 물탱크에 $10$분 동안 채워진 물의 양\nㅁ. 동전을 $20$번 던져서 앞면이 나온 횟수",
    "choices": [
      "ㄱ, ㄴ, ㅁ",
      "ㄱ, ㄷ, ㄹ",
      "ㄴ, ㄷ, ㄹ",
      "ㄴ, ㄹ, ㅁ",
      "ㄱ, ㄷ, ㄹ, ㅁ"
    ],
    "answer": "②",
    "solution": "ㄱ(수명), ㄷ(경기 기록), ㄹ(물의 양)은 연속적인 구간 안의 실수값을 취하므로 연속확률변수이다. ㄴ(손님 수), ㅁ(앞면 횟수)은 셀 수 있는 정수값을 취하므로 이산확률변수이다. 따라서 연속확률변수인 것은 ㄱ, ㄷ, ㄹ이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속확률변수 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 구간의 측정량과 자연수 개수를 개념적으로 구별하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "연속 측정값(수명·시간·양)과 이산 계수값(손님 수·횟수)을 구별해 연속확률변수 ㄱ, ㄷ, ㄹ을 고른다",
    "decisiveStep": "실수 구간 측정값과 정수 카운팅 값 구분",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "연속확률변수",
      "l4": "이산·연속확률변수 구별"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_CONTINUOUS_RANDOM_VARIABLE_DENSITY",
      "why": "실생활 사례에서 연속확률변수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연속확률변수",
            "src": "stem"
          },
          {
            "term": "이산확률변수",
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_REPEATED_TRIAL_DICE_DIRECT",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "주사위 독립시행"
    ],
    "content": "한 개의 주사위를 $4$번 던질 때, $2$ 이하의 눈이 $3$번 나올 확률은? [3.4점]",
    "choices": [
      "$\\dfrac{8}{81}$",
      "$\\dfrac{4}{81}$",
      "$\\dfrac{16}{81}$",
      "$\\dfrac{32}{81}$",
      "$\\dfrac{4}{27}$"
    ],
    "answer": "①",
    "solution": "한 번 던져 $2$ 이하의 눈이 나올 확률은 $\\dfrac{2}{6}=\\dfrac{1}{3}$이다. $4$번 중 $3$번 나올 확률은 독립시행의 확률에 의해 $$\\binom{4}{3}\\left(\\dfrac{1}{3}\\right)^3\\left(\\dfrac{2}{3}\\right)=4\\cdot\\dfrac{1}{27}\\cdot\\dfrac{2}{3}=\\dfrac{8}{81}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1회 확률 1/3을 구해 독립시행 공식에 그대로 대입하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "1회 성공 확률 1/3을 독립시행 공식 C(4,3)(1/3)^3(2/3)에 대입해 8/81을 구한다",
    "decisiveStep": "독립시행 확률 C(4,3)p^3(1-p) 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "주사위 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "주사위 4회 반복 시행에서의 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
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
    "hold": ""
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_GENDER_PREFERENCE_BAYES",
    "category": "조건부확률 > 조건부확률의 활용",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 활용",
      "비율 조건부확률"
    ],
    "content": "어느 반의 전체 학생 중 $40\\%$가 남학생이었다. 남학생 중에서 $15\\%$는 매운 음식을 좋아하고, 여학생 중에서 $5\\%$는 매운 음식을 좋아했다. 이 반에서 임의로 $1$명을 택하였더니 매운 음식을 좋아했을 때, 그 학생이 여학생일 확률은? [3.6점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "①",
    "solution": "매운 음식을 좋아하는 사건을 $T$, 여학생인 사건을 $F$라 하면 남학생 비율은 $0.4$, 여학생 비율은 $0.6$이다. $$P(F\\cap T)=0.6\\times 0.05=0.03, \\qquad P(T)=0.4\\times 0.15+0.6\\times 0.05=0.06+0.03=0.09$$ 따라서 구하는 조건부확률은 $P(F\\mid T)=\\dfrac{0.03}{0.09}=\\dfrac{1}{3}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 활용 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남학생과 여학생 각각의 선호 비율을 곱해 더한 뒤 여학생 비율을 나누는 기본 베이즈 문항이다",
    "level": "하",
    "primaryMethod": "남학생 선호율 0.06과 여학생 선호율 0.03의 합 0.09를 분모로 두고 베이즈 조건부확률 1/3을 구한다",
    "decisiveStep": "전확률 0.4×0.15 + 0.6×0.05 = 0.09 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 활용",
      "l4": "비율 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "남녀 비율과 선호율로 사후 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q07",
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
    "hold": ""
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONTINGENCY_TABLE_DIRECT",
    "category": "조건부확률 > 조건부확률의 계산",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 계산",
      "표에서의 조건부확률"
    ],
    "content": "어느 고등학교 학생 $120$명을 대상으로 동아리 활동 참여 여부를 조사했다. 조사에 참여한 학생 중에서 임의로 택한 한 명이 동아리 활동에 참여하는 학생일 때, 그 학생이 남학생일 확률은? [3.6점]\n\n동아리에 참여한 남학생은 $42$명, 여학생은 $38$명이고, 참여하지 않은 남학생은 $18$명, 여학생은 $22$명이다.",
    "choices": [
      "$\\dfrac{19}{40}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{23}{40}$",
      "$\\dfrac{21}{40}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "④",
    "solution": "동아리 활동에 참여하는 학생은 모두 $80$명이고, 그중 남학생은 $42$명이므로 구하는 확률은 $\\dfrac{42}{80}=\\dfrac{21}{40}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 계산 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분할표의 참여 행 합계와 남학생 셀 값을 그대로 읽어 약분하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "분할표에서 참여 학생 합계 80명 중 남학생 42명의 비 42/80=21/40을 구한다",
    "decisiveStep": "표본공간을 참여 학생 80명으로 축소",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 계산",
      "l4": "표에서의 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "2×2 분할표에서 조건부확률 직접 읽기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q08",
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
    "hold": ""
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_FIRST_TO_5_WIN_AT_7",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "5선승제 특정 회차 우승 확률"
    ],
    "content": "$A, B$ 두 팀이 축구 경기를 하고 있다. 각 경기에서 $A$팀이 $B$팀을 이길 확률은 $\\dfrac{1}{4}$이고, 비기는 경우는 없고, 각 경기의 결과는 서로 독립이다. $5$번의 경기를 먼저 이기는 팀이 우승한다고 할 때, $A$팀이 $7$번째 경기에서 우승할 확률을 기약분수로 나타내면 $\\dfrac{a}{4^k}$이다. $a+k$의 값은? (단, $a, k$는 자연수이다.) [3.8점]",
    "choices": [
      "$140$",
      "$141$",
      "$142$",
      "$143$",
      "$144$"
    ],
    "answer": "③",
    "solution": "$A$팀이 $7$번째 경기에서 우승하려면 $1\\sim 6$번째 경기에서 $4$승 $2$패를 기록한 뒤 $7$번째 경기를 이겨야 한다. $$\\binom{6}{4}\\left(\\dfrac{1}{4}\\right)^4\\left(\\dfrac{3}{4}\\right)^2\\cdot\\dfrac{1}{4}=15\\cdot\\dfrac{9}{4^7}=\\dfrac{135}{4^7}$$ $135$와 $4^7$은 서로소이므로 $a=135, k=7$이고 $a+k=142$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "7번째 경기에 5승째를 달성하려면 앞선 6경기에서 정확히 4승 2패여야 함을 파악하고 독립시행을 적용한다",
    "level": "중",
    "primaryMethod": "앞 6경기 4승 2패 독립시행 확률 C(6,4)(1/4)^4(3/4)^2에 7번째 승리 1/4을 곱해 135/4^7을 구한다",
    "decisiveStep": "마지막 7번째 경기 승리 고정 및 앞 6경기 4승 2패 조합",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "5선승제 특정 회차 우승 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "9전 5선승제 경기에서 7번째 경기 우승 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q09",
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
            "term": "독립시행",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "기약분수",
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
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "CC_TRIANGULAR_PDF_DOMAIN_PARAM",
    "category": "확률분포 > 연속확률변수",
    "tags": [
      "통계",
      "확률분포",
      "연속확률변수",
      "확률밀도함수의 정의역 상수 결정"
    ],
    "content": "연속확률변수 $X$의 확률밀도함수가 $f(x)=\\dfrac{1}{8}x,(0\\le x\\le a)$일 때, $P(X\\ge 2)$를 $b$라 하면 $a+b$의 값은? (단, $a, b$는 상수이고 $a>2$이다.) [3.8점]",
    "choices": [
      "$\\dfrac{15}{4}$",
      "$\\dfrac{17}{4}$",
      "$\\dfrac{21}{4}$",
      "$\\dfrac{19}{4}$",
      "$\\dfrac{23}{4}$"
    ],
    "answer": "④",
    "solution": "확률밀도함수 그래프 아래 전체 삼각형의 넓이가 $1$이므로 $\\dfrac{1}{2}\\cdot a\\cdot\\dfrac{a}{8}=1$에서 $a^2=16$, 즉 $a=4$이다. $P(0\\le X<2)=\\dfrac{1}{2}\\cdot 2\\cdot\\dfrac{2}{8}=\\dfrac{1}{4}$이므로 $b=P(X\\ge 2)=1-\\dfrac{1}{4}=\\dfrac{3}{4}$이다. 따라서 $a+b=4+\\dfrac{3}{4}=\\dfrac{19}{4}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속확률변수 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 넓이 1 조건으로 정의역 끝점 a를 정한 뒤 구간 확률 b를 구해 더하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "전체 삼각형 넓이 1/2·a·(a/8)=1에서 a=4를 구하고 여사건으로 P(X>=2)=3/4을 구한다",
    "decisiveStep": "삼각형 넓이 공식으로 상한 a=4 결정",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "연속확률변수",
      "l4": "확률밀도함수의 정의역 상수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_CONTINUOUS_RANDOM_VARIABLE_DENSITY",
      "why": "직선 확률밀도함수의 전체 넓이=1 조건으로 정의역 상한 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "연속확률변수",
            "src": "stem"
          },
          {
            "term": "확률밀도함수",
            "src": "stem"
          },
          {
            "term": "상수",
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
            "term": "삼각형넓이공식",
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "CC_NORMAL_RANK_SCORE_LOW",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "석차와 정규분포 점수"
    ],
    "content": "어느 자격증 시험에서 전체 응시자 $10000$명의 시험 점수는 평균이 $500$점, 표준편차가 $20$점인 정규분포를 따른다고 한다. 점수가 낮은 순서대로 나열할 때 $668$번째 학생의 점수를 주어진 표준정규분포 값을 이용하여 구한 것은? [4점]\n\n표준정규분포에서 $P(0\\le Z\\le1.0)=0.3413$, $P(0\\le Z\\le1.5)=0.4332$, $P(0\\le Z\\le2.0)=0.4772$, $P(0\\le Z\\le2.5)=0.4938$이다.",
    "choices": [
      "$450$",
      "$470$",
      "$460$",
      "$480$",
      "$490$"
    ],
    "answer": "②",
    "solution": "점수가 낮은 순서로 $668$번째 학생까지의 누적 비율은 $\\dfrac{668}{10000}=0.0668$이다. 표에서 $P(0\\le Z\\le 1.5)=0.4332$이므로 $P(Z\\le -1.5)=0.5-0.4332=0.0668$이다. 따라서 해당 점수를 $x$라 하면 $\\dfrac{x-500}{20}=-1.5$에서 $x=470$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "하위 석차를 전체 인원으로 나눈 왼쪽 꼬리 확률에서 표준화 값 -1.5를 찾아 점수를 역산하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "누적비율 668/10000=0.0668에 대응하는 z=-1.5를 찾아 (x-500)/20=-1.5로 x=470을 구한다",
    "decisiveStep": "등수 비율 0.0668 = 0.5 - 0.4332에서 z=-1.5 매칭",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "석차와 정규분포 점수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_STANDARDIZATION",
      "why": "하위 등수 비율을 표준정규분포로 변환해 점수 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "비율",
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_TWO_NORMAL_CURVES_SHAPE",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 곡선의 성질"
    ],
    "content": "두 곡선 $f(x), g(x)$는 각각 정규분포를 따르는 두 확률변수 $X_1, X_2$의 확률밀도함수의 그래프이다. 곡선 $f(x), g(x)$의 대칭축은 $x=m$으로 동일하고 $f(m)<g(m)$일 때, 다음 보기에서 옳은 것만을 있는 대로 고른 것은? [4점]\nㄱ. $E(X_2)=m$\nㄴ. $\\sigma(X_1)>\\sigma(X_2)$\nㄷ. $f(x), g(x)$ 모두 곡선과 $x$축 사이의 넓이는 $1$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. 두 곡선의 대칭축이 $x=m$이므로 $E(X_1)=E(X_2)=m$이다. (참) ㄴ. $f(m)=1/(\\sqrt{2\\pi}\\,\\sigma(X_1))$이고 $g(m)=1/(\\sqrt{2\\pi}\\,\\sigma(X_2))$이다. $f(m)<g(m)$이므로 $\\sigma(X_1)>\\sigma(X_2)$이다. (참) ㄷ. 모든 확률밀도함수와 $x$축 사이의 넓이는 $1$이다. (참) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ 모두이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "대칭축 x=m을 공유하며 g(x)의 최댓값이 f(x)보다 높고 폭이 좁은 두 정규분포 확률밀도함수 곡선 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q12"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정규분포 곡선 그래프의 대칭축 위치와 뾰족한 정도만으로 평균과 표준편차의 대소를 비교하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "정규분포 곡선의 대칭축(평균)과 폭·높이(표준편차), 전체 넓이 1 성질을 그래프에서 판정한다",
    "decisiveStep": "더 뾰족하고 좁은 곡선 g(x)의 표준편차가 더 작음을 판별",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 곡선의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "두 정규분포 곡선 그래프의 평균·표준편차·넓이 비교"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "그래프",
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_REPEATED_GAME_EXPECTED_PAYOFF",
    "category": "확률분포 > 이산확률변수의 기댓값",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 기댓값",
      "반복 시행 상금 기댓값"
    ],
    "content": "주머니에 빨간 공 $3$개, 파란 공 $7$개가 들어 있다. 주머니에서 임의로 $1$개의 공을 꺼내어 색을 확인한 후 다시 넣는 시행에서 빨간 공이 나오면 $300$원을 받고, 파란 공이 나오면 $100$원을 잃는다고 한다. $500$회의 시행에서 받는 금액의 기댓값은? [4.2점]",
    "choices": [
      "$6000$",
      "$8000$",
      "$10000$",
      "$12000$",
      "$14000$"
    ],
    "answer": "③",
    "solution": "$1$회 시행에서 받는 금액의 기댓값은 $300\\times\\dfrac{3}{10}+(-100)\\times\\dfrac{7}{10}=90-70=20$원이다. 따라서 $500$회 시행에서 받는 총액의 기댓값은 $500\\times 20=10000$원이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 기댓값 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1회 시행의 기댓값을 구한 뒤 기댓값의 선형성으로 시행 횟수 500을 곱하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "1회 기댓값 300×(3/10)-100×(7/10)=20원에 시행 횟수 500을 곱해 10000원을 구한다",
    "decisiveStep": "1회 기댓값 20원 계산 후 선형성 500배 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 기댓값",
      "l4": "반복 시행 상금 기댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_EXPECTATION_TRANSFORM",
      "why": "반복 복원 추출 시행의 누적 금액 기댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "기댓값",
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
    "conceptClusterKey": "CC_MEDICAL_TEST_FALSE_NEG_BAYES",
    "category": "조건부확률 > 조건부확률의 활용",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 활용",
      "진단검사 위음성·위양성 역확률"
    ],
    "content": "어느 병원에서 신속항원검사자 중 $\\dfrac{3}{4}$은 정상인 사람이고 $\\dfrac{1}{4}$은 확진된 사람이라고 한다. 이 병원에서 정상인 사람을 양성으로 잘못 판정할 확률이 $\\dfrac{1}{20}$, 확진된 사람을 음성으로 잘못 판정할 확률이 $\\dfrac{1}{50}$이라고 할 때, 음성으로 판정된 사람이 실제 확진자일 확률은 $\\dfrac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [4.2점]",
    "choices": [
      "$287$",
      "$289$",
      "$285$",
      "$291$",
      "$293$"
    ],
    "answer": "②",
    "solution": "정상인 사건을 $N$, 확진된 사건을 $D$, 음성 판정을 $T^c$라 하면 $$P(D\\cap T^c)=\\dfrac{1}{4}\\cdot\\dfrac{1}{50}=\\dfrac{1}{200}=\\dfrac{2}{400}, \\qquad P(N\\cap T^c)=\\dfrac{3}{4}\\cdot\\dfrac{19}{20}=\\dfrac{57}{80}=\\dfrac{285}{400}$$ 따라서 $P(T^c)=\\dfrac{287}{400}$이고 $$P(D\\mid T^c)=\\dfrac{2/400}{287/400}=\\dfrac{2}{287}$$ $p=287, q=2$이므로 $p+q=289$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 활용 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정상인의 음성 판정 확률(여사건 19/20)과 확진자의 음성 판정 확률(1/50)을 모두 반영해 베이즈 확률을 계산해야 한다",
    "level": "중",
    "primaryMethod": "확진·음성 확률 2/400과 정상·음성 확률 285/400의 합 287/400을 분모로 두어 조건부확률 2/287을 구한다",
    "decisiveStep": "정상의 음성 판정 확률 1-1/20=19/20 반영한 전확률 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 활용",
      "l4": "진단검사 위음성·위양성 역확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "검사 결과 음성이 나왔을 때 실제 확진자일 베이즈 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q14",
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
            "term": "합",
            "src": "stem"
          },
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "CC_TWO_NORMALS_LINKED_STD",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "두 정규분포 확률 연계"
    ],
    "content": "확률변수 $X$는 평균이 $20$, 표준편차가 $4$인 정규분포를 따르고, 확률변수 $Y$는 평균이 $m$, 표준편차가 $\\sigma$인 정규분포를 따른다. 두 확률변수 $X, Y$가 $P(Y\\le 20)+P(20\\le X\\le 24)=\\dfrac{1}{2}$을 만족시킬 때, $P(Y\\ge 20-\\sigma)$의 값을 주어진 표준정규분포 값을 이용하여 구한 것은? [4.5점]\n\n표준정규분포에서 $P(0\\le Z\\le1.0)=0.3413$, $P(0\\le Z\\le1.5)=0.4332$, $P(0\\le Z\\le2.0)=0.4772$, $P(0\\le Z\\le2.5)=0.4938$이다.",
    "choices": [
      "$0.0228$",
      "$0.1587$",
      "$0.8413$",
      "$0.9332$",
      "$0.9772$"
    ],
    "answer": "⑤",
    "solution": "$P(20\\le X\\le 24)=P(0\\le Z\\le 1.0)=0.3413$이므로 $P(Y\\le 20)=0.5-0.3413=0.1587$이다. 따라서 $\\dfrac{20-m}{\\sigma}=-1.0$이고, $20-\\sigma$를 표준화하면 $$\\dfrac{20-\\sigma-m}{\\sigma}=\\dfrac{20-m}{\\sigma}-1=-1.0-1.0=-2.0$$ 그러므로 $P(Y\\ge 20-\\sigma)=P(Z\\ge -2.0)=0.5+0.4772=0.9772$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "m과 σ를 개별적으로 구할 수 없으나 (20-m)/σ=-1의 비를 이용해 20-σ의 표준화 값을 구해야 하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "P(20<=X<=24)=0.3413으로 P(Y<=20)=0.1587을 얻어 (20-m)/σ=-1을 구하고 20-σ를 표준화해 z=-2를 구한다",
    "decisiveStep": "(20-m)/σ = -1.0으로부터 (20-σ-m)/σ = -2.0 도출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "두 정규분포 확률 연계"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_STANDARDIZATION",
      "why": "한 정규분포 확률에서 다른 정규분포의 표준화 값 연계 도출"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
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
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "CC_NORMAL_DEFECT_TO_BINOMIAL_APPROX",
    "category": "확률분포 > 이항분포와 정규분포의 관계",
    "tags": [
      "통계",
      "확률분포",
      "이항분포와 정규분포의 관계",
      "불량률 산출 후 이항분포 정규근사"
    ],
    "content": "어느 공장에서 생산되는 제품의 무게가 평균이 $100,\\mathrm{g}$, 표준편차가 $5,\\mathrm{g}$인 정규분포를 따르고, 무게가 $90,\\mathrm{g}$ 이하인 제품은 불량품으로 판정한다고 한다. 제품별 무게는 서로 독립이다. 이 공장에서 제품을 $10000$개 생산하였을 때, 주어진 표준정규분포 값으로 불량품 비율을 구하고 불량품 개수를 연속성 보정 없이 정규분포로 근사한다. 이때 불량품이 $n$개 이상일 확률의 근삿값이 $0.02$가 되는 자연수 $n$은? [4.7점]\n\n표준정규분포에서 $P(0\\le Z\\le0.5)=0.19$, $P(0\\le Z\\le1.0)=0.34$, $P(0\\le Z\\le1.5)=0.43$, $P(0\\le Z\\le2.0)=0.48$로 계산한다.",
    "choices": [
      "$214$",
      "$221$",
      "$235$",
      "$228$",
      "$242$"
    ],
    "answer": "④",
    "solution": "제품 $1$개가 불량품일 확률은 $P(X\\le 90)=P\\left(Z\\le\\dfrac{90-100}{5}\\right)=P(Z\\le -2.0)=0.5-0.48=0.02$이다. $10000$개 중 불량품 개수를 $Y$라 하면 $Y\\sim B(10000, 0.02)$이므로 $E(Y)=200$, $V(Y)=10000\\cdot 0.02\\cdot 0.98=196=14^2$이다. 정규근사에서 $P(Y\\ge n)\\approx P\\left(Z\\ge\\dfrac{n-200}{14}\\right)=0.02$이므로 $\\dfrac{n-200}{14}=2.0$, 즉 $n=228$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "정규분포에서 불량률을 먼저 구하고 이를 성공 확률로 하는 이항분포를 다시 정규근사해 표준화하는 2단계 문항이다",
    "level": "상",
    "primaryMethod": "정규분포에서 불량률 0.02를 먼저 구한 뒤 Y~B(10000, 0.02)를 N(200, 14^2)로 근사해 n=228을 구한다",
    "decisiveStep": "1단계 정규화(불량률 0.02) 후 2단계 이항분포 정규근사",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포와 정규분포의 관계",
      "l4": "불량률 산출 후 이항분포 정규근사"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "정규분포로 구한 불량률을 이항분포의 정규근사에 연계 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "이항분포",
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
            "term": "정규분포",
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
    "conceptClusterKey": "CC_COINS_SELECT_URN_BAYES",
    "category": "조건부확률 > 조건부확률의 활용",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 활용",
      "시행 선택 후 추출 역확률"
    ],
    "content": "주머니 $A$에는 흰 공 $3$개, 검은 공 $3$개가 들어 있고, 주머니 $B$에는 흰 공 $4$개, 검은 공 $2$개가 들어 있다. 두 주머니 $A, B$와 두 개의 동전을 사용하여 다음 시행을 한다.\n서로 다른 두 개의 동전을 동시에 던져 두 개 모두 앞면이면 주머니 $A$에서 임의로 $2$개의 공을 동시에 꺼내고, 그 밖의 경우에는 주머니 $B$에서 임의로 $2$개의 공을 동시에 꺼낸다.\n\n\n이 시행을 한 번 하여 주머니에서 꺼낸 $2$개의 공이 모두 검은색일 때, 동전이 두 개 모두 앞면일 확률은? [4.9점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "①",
    "solution": "두 동전이 모두 앞면인 사건을 $H$, 꺼낸 $2$개의 공이 모두 검은색인 사건을 $K$라 하자. $P(H)=\\dfrac{1}{4}$, $P(H^c)=\\dfrac{3}{4}$이고 $P(K\\mid H)=\\dfrac{\\binom{3}{2}}{\\binom{6}{2}}=\\dfrac{3}{15}=\\dfrac{1}{5}$, $P(K\\mid H^c)=\\dfrac{\\binom{2}{2}}{\\binom{6}{2}}=\\dfrac{1}{15}$이다. 따라서 $P(H\\cap K)=\\dfrac{1}{4}\\cdot\\dfrac{1}{5}=\\dfrac{1}{20}=\\dfrac{3}{60}$, $P(H^c\\cap K)=\\dfrac{3}{4}\\cdot\\dfrac{1}{15}=\\dfrac{3}{60}$이므로 $$P(H\\mid K)=\\dfrac{3/60}{3/60+3/60}=\\dfrac{1}{2}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 활용 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동전 두 개 모두 앞면일 확률 1/4과 각 주머니에서 검은 공 2개를 뽑는 조합 확률을 결합해 베이즈 정리를 적용해야 한다",
    "level": "중",
    "primaryMethod": "동전 결과(모두 앞 1/4, 그 외 3/4)와 각 주머니의 검은 공 2개 확률(1/5, 1/15)로 베이즈 확률 1/2을 구한다",
    "decisiveStep": "동전 사건 H, H^c 기준 전확률 P(K)=1/10 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 활용",
      "l4": "시행 선택 후 추출 역확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "동전 결과에 따른 주머니 선택 후 추출 결과의 역확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q17",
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
    "hold": ""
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "CC_COMPLEX_POWER_BINOMIAL_NORMAL",
    "category": "확률분포 > 이항분포와 정규분포의 관계",
    "tags": [
      "통계",
      "확률분포",
      "이항분포와 정규분포의 관계",
      "타 단원 결합 확률과 정규근사"
    ],
    "content": "$1$부터 $12$까지의 자연수가 각각 하나씩 적힌 $12$장의 카드가 들어 있는 주머니가 있다. 이 주머니에서 한 장의 카드를 뽑아서 카드에 적힌 수를 $n$이라 할 때, 등식 $(1-i)^{2n}-(1+i)^{2n}=-2^{n+1}i$를 만족시키는 사건을 $A$라 하고, 카드를 뽑아 확인하고 다시 넣는 시행을 $1200$회 반복할 때 사건 $A$가 일어나는 횟수를 확률변수 $X$라 하자. $10000P(285\\le X\\le 330)$의 근삿값을 구하시오. $X$를 연속성 보정 없이 정규분포로 근사하며, 주어진 표준정규분포 값을 이용하여 구한 것은? (단, $i$는 허수단위이다.) [4.9점]\n\n표준정규분포에서 $P(0\\le Z\\le1.0)=0.3413$, $P(0\\le Z\\le1.5)=0.4332$, $P(0\\le Z\\le2.0)=0.4772$, $P(0\\le Z\\le2.5)=0.4938$이다.",
    "choices": [
      "$1359$",
      "$4772$",
      "$6826$",
      "$8185$",
      "$9544$"
    ],
    "answer": "④",
    "solution": "$(1-i)^2=-2i$, $(1+i)^2=2i$이므로 $(-2i)^n-(2i)^n=-2^{n+1}i$가 성립하는 자연수 $n$은 $n\\equiv 1\\pmod{4}$, 즉 $1\\le n\\le 12$에서 $n=1, 5, 9$의 $3$개이다. 따라서 $P(A)=\\dfrac{3}{12}=\\dfrac{1}{4}$이고 $X\\sim B\\left(1200, \\dfrac{1}{4}\\right)$이므로 $E(X)=300$, $V(X)=225=15^2$이다. 정규근사에서 $$P(285\\le X\\le 330)\\approx P(-1.0\\le Z\\le 2.0)=0.3413+0.4772=0.8185$$ 따라서 $10000P(285\\le X\\le 330)\\approx8185$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "복소수 (1±i)^2n의 4주기 성질로 사건 A의 확률 1/4을 먼저 구한 뒤 1200회 이항분포를 정규근사해 표준화해야 한다",
    "level": "상",
    "primaryMethod": "복소수 거듭제곱 주기성으로 P(A)=3/12=1/4을 구하고 X~B(1200, 1/4)을 N(300, 15^2)로 근사해 8185를 구한다",
    "decisiveStep": "i^n 주기성 판별(n≡1 mod 4)로 P(A)=1/4 도출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포와 정규분포의 관계",
      "l4": "타 단원 결합 확률과 정규근사"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "복소수 등식을 만족하는 사건 확률을 구해 이항분포 정규근사 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q18",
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
            "term": "표준화",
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "CC_WAITLIST_ADMISSION_NORM_APPROX",
    "category": "확률분포 > 이항분포와 정규분포의 관계",
    "tags": [
      "통계",
      "확률분포",
      "이항분포와 정규분포의 관계",
      "추가합격 인원 추정"
    ],
    "content": "어느 대학에서 수시전형을 통해 신입생 $k$명을 선발한다. 올해 $500$명이 접수하였고 응시자의 학교생활기록부 평가 총점은 평균 $70$점, 표준편차 $8$인 정규분포를 따른다고 한다. 최초 합격자 각각의 입학 포기 확률은 $0.2$이고 포기 여부는 서로 독립이며, 포기한 수만큼 성적순으로 추가 합격자를 선정한다. 이 대학에 접수한 $A$학생의 평가 총점은 $80$점이다. 아래 조건으로 구한 $80$점 초과 추정 인원을 실제 인원으로 간주하고 동점자는 없다고 하자. $A$학생이 추가합격자가 될 확률이 $0.98$ 이상이 되도록 하는 자연수 $k$의 최솟값은? (단, $k>25$, 추가합격자는 모두 등록하며, $P(0\\le Z\\le 1.25)=0.40$로 계산한다.) [5.2점]",
    "choices": [
      "$45$",
      "$46$",
      "$48$",
      "$49$",
      "$47$"
    ],
    "answer": "⑤",
    "solution": "$80$점을 표준화하면 $z=(80-70)/8=1.25$이므로 $80$점을 초과하는 비율은 $0.5-0.40=0.10$이다. 조건에 따라 실제로 $50$명이 앞서므로 $A$학생은 $51$번째이다.\n최초 합격자 $k$명 중 포기자 수 $X_k$는 $B(k,0.2)$를 따른다. $k<51$일 때 $A$가 추가합격하려면 $X_k\\ge51-k$여야 한다. $k$가 커지면 포기자 수는 줄지 않고 필요한 포기자 수는 감소하므로 추가합격 확률은 감소하지 않는다.\n$k=46$일 때 $P(X_{46}\\ge5)=1-\\sum_{j=0}^{4}\\binom{46}{j}(0.2)^j(0.8)^{46-j}\\approx0.9668<0.98$이다.\n$k=47$일 때 $P(X_{47}\\ge4)=1-\\sum_{j=0}^{3}\\binom{47}{j}(0.2)^j(0.8)^{47-j}\\approx0.9907>0.98$이다. 따라서 최솟값은 $47$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포와 정규분포의 관계 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점수 정규분포로 석차 50등을 구한 뒤 미지수 k를 포함한 이항분포 B(k, 0.2)의 정규근사 경계 z=-2를 직접 검산해 최소 자연수 k를 찾아야 하는 최고난도 문항이다",
    "level": "상",
    "primaryMethod": "80점의 석차 50등을 정규분포로 구한 뒤 포기자 수 X~B(k, 0.2)가 50-k명 이상일 확률>=0.98이 되는 최소 k=47을 찾는다",
    "decisiveStep": "등수 50에서 필요 포기자 수 50-k 도출 및 k=46, 47 경계 판별",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포와 정규분포의 관계",
      "l4": "추가합격 인원 추정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "정규분포 석차 산출과 이항분포 정규근사를 결합한 합격 경계 탐색"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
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
    "points": 5.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_CIRCLE_SEGMENT_ONE_INTERSECT_INDEP",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "좌표 이동과 원 교점 조건"
    ],
    "content": "한 개의 주사위를 던져서 나온 눈의 수를 $k$라 할 때, 좌표평면의 원점 $O$에 위치한 두 점 $P, Q$를 다음 규칙에 따라 동시에 이동시킨다.\n(가) 점 $P$는 $k$가 $2$ 이하이면 $x$축의 방향으로 $1$만큼 평행이동시키고, $k$가 $3$ 이상이면 $y$축의 방향으로 $1$만큼 평행이동시킨다.\n(나) 점 $Q$는 $k$가 홀수이면 $x$축의 방향으로 $-1$만큼 평행이동시키고, $k$가 짝수이면 $y$축의 방향으로 $-1$만큼 평행이동시킨다.\n\n\n한 개의 주사위를 $4$번 던져서 두 점 $P, Q$를 동시에 이동시켰을 때, 선분 $PQ$가 원 $x^2+y^2=13$과 한 점에서 만날 확률을 $p$라 하자. $216p$의 값은? [5.4점]",
    "choices": [
      "$57$",
      "$59$",
      "$63$",
      "$65$",
      "$61$"
    ],
    "answer": "⑤",
    "solution": "$4$번의 주사위 던지기 중 $k\\le 2$가 나온 횟수를 $a$, 홀수가 나온 횟수를 $o$라 하면 $P(a, 4-a)$, $Q(-o, -(4-o))$이다. $OP^2=a^2+(4-a)^2$은 $a\\in\\{0, 4\\}$일 때 $16$, $a\\in\\{1, 2, 3\\}$일 때 $10$ 또는 $8$이고, $OQ^2$도 $o\\in\\{0, 4\\}$일 때 $16$, 그 외에는 $10$ 또는 $8$이다. 선분 $PQ$의 중점 $M\\left(\\dfrac{a-o}{2}, \\dfrac{o-a}{2}\\right)$는 $|a-o|\\le 4$이므로 $OM^2=\\dfrac{(a-o)^2}{2}\\le 8<13$으로 항상 원의 내부에 있다. 따라서 선분 $PQ$가 원 $x^2+y^2=13$과 한 점에서 만나려면 두 끝점 $P, Q$ 중 정확히 하나만 원 밖에 있어야 한다. $P(a\\in\\{0, 4\\})=\\left(\\dfrac{1}{3}\\right)^4+\\left(\\dfrac{2}{3}\\right)^4=\\dfrac{17}{81}$, $P(o\\in\\{0, 4\\})=\\left(\\dfrac{1}{2}\\right)^4+\\left(\\dfrac{1}{2}\\right)^4=\\dfrac{1}{8}$이고, 매 시행에서 $k\\le 2$인 사건과 홀수인 사건은 $P({1})=\\dfrac{1}{6}=\\dfrac{1}{3}\\cdot\\dfrac{1}{2}$로 서로 독립이므로 $$p=\\dfrac{17}{81}\\cdot\\dfrac{7}{8}+\\dfrac{64}{81}\\cdot\\dfrac{1}{8}=\\dfrac{183}{648}=\\dfrac{61}{216}$$ 따라서 $216p=61$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 PQ의 중점이 항상 원 내부에 있음을 보여 교점 1개 조건을 끝점의 원 내외 판정으로 전환하고 두 확률변수의 독립성을 확인해야 하는 최고난도 문항이다",
    "level": "상",
    "primaryMethod": "중점 M이 항상 원 내부(OM^2<=8<13)임을 보여 한 점 교차 조건을 P, Q 중 하나만 원 밖(a 또는 o가 0,4)인 독립사건 확률 61/216으로 구한다",
    "decisiveStep": "중점 M의 원 내부 판정 및 사건 a, o의 독립성 증명",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "좌표 이동과 원 교점 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "원과의 교점 조건을 독립 사건들의 독립시행 확률로 해결"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "좌표",
            "src": "stem"
          },
          {
            "term": "원",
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_QUAD_PMF_VARIANCE_LINEAR",
    "category": "확률분포 > 이산확률변수의 분산",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 분산",
      "미정계수와 일차변환 분산"
    ],
    "content": "확률변수 $X$가 가질 수 있는 값은 $-1,0,1,2$이고, 각 값의 확률은 순서대로 $\\dfrac{a}{2},\\dfrac{1}{4},a^2,\\dfrac{1}{4}$이다. 다음 물음에 답하시오. [총 10점]\n\n(1) 상수 $a$의 값을 구하는 과정을 서술하시오. [4점]\n(2) $V(X)$를 구하는 과정을 서술하시오. [3점]\n\n\n(3) $V(4X-1)$을 구하는 과정을 서술하시오. [3점]",
    "choices": [],
    "answer": "(1) $a=\\dfrac{1}{2}$, (2) $V(X)=\\dfrac{5}{4}$, (3) $V(4X-1)=20$",
    "solution": "(1) 확률의 총합이 $1$이므로 $$\\dfrac{a}{2}+\\dfrac{1}{4}+a^2+\\dfrac{1}{4}=1 \\implies 2a^2+a-1=(2a-1)(a+1)=0$$ 확률은 음이 아니므로 $a=\\dfrac{1}{2}$이다. (2) $P(X=-1)=P(X=0)=P(X=1)=P(X=2)=\\dfrac{1}{4}$이므로 $$E(X)=\\dfrac{-1+0+1+2}{4}=\\dfrac{1}{2}, \\qquad E(X^2)=\\dfrac{1+0+1+4}{4}=\\dfrac{3}{2}$$ 따라서 $V(X)=\\dfrac{3}{2}-\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{5}{4}$이다. (3) $V(4X-1)=4^2 V(X)=16\\cdot\\dfrac{5}{4}=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 분산 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 중 확률의 비음수 조건으로 a를 선택하고 분산과 일차변환 분산을 순서대로 구하는 서술형 문항이다",
    "level": "중",
    "primaryMethod": "확률 총합 이차방정식에서 양수해 a=1/2을 구한 뒤 E(X)=1/2, V(X)=5/4, V(4X-1)=20을 순차 계산한다",
    "decisiveStep": "음의 확률 배제로 a=1/2 확정 후 분산 선형변환 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 분산",
      "l4": "미정계수와 일차변환 분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
      "why": "확률분포표 미정계수 결정 및 분산·일차변환 분산 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "확률분포",
            "src": "stem"
          },
          {
            "term": "이산확률변수",
            "src": "stem"
          },
          {
            "term": "상수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem"
          },
          {
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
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
    "hold": ""
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_REPEATED_PROCESS_EQUAL_COUNT_COND",
    "category": "조건부확률 > 독립시행과 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행과 조건부확률",
      "시행 과정 중 일치 시점 존재 조건부확률"
    ],
    "content": "각각 $10$개 이상의 공과 카드가 들어 있는 상자 $A, B$와 비어 있는 주머니가 있다. 한 개의 주사위를 한 번 던져 나온 눈의 수가 $4$의 약수이면 $A$상자에서 공 $1$개를 가져와 주머니에 담고, $4$의 약수가 아니면 $B$상자에서 카드 $2$장을 가져와 주머니에 담는다. 이와 같은 시행을 $5$번 반복할 때, $n$번째 시행을 한 후 주머니에 들어 있는 공과 카드의 개수를 각각 $a_n, b_n$이라 하자. $a_5+b_5\\ge 7$일 때, $a_k=b_k$인 자연수 $k,(1\\le k\\le 5)$가 존재할 확률을 구하는 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{9}{26}$",
    "solution": "$4$의 약수($1, 2, 4$)가 나올 확률은 $\\dfrac{1}{2}$, 그 외의 눈이 나올 확률은 $\\dfrac{1}{2}$이다. $5$번 중 $4$의 약수가 나온 횟수를 $U$라 하면 $a_5=U$, $b_5=2(5-U)$이므로 조건 $C: a_5+b_5\\ge 7$은 $10-U\\ge 7$, 즉 $U\\le 3$이다. $$P(C)=1-P(U=4)-P(U=5)=1-\\dfrac{5+1}{32}=\\dfrac{26}{32}=\\dfrac{13}{16}$$ 한편 $a_k=b_k$이려면 $k$번째까지 $4$의 약수가 나온 횟수 $U_k$에 대해 $U_k=2(k-U_k) \\iff 3U_k=2k$이어야 하므로 $1\\le k\\le 5$에서 가능한 경우는 $k=3, U_3=2$뿐이다. 사건 $E\\cap C$는 앞 $3$회에서 $2$회 나오고 뒤 $2$회에서 $1$회 이하 나오는 사건이므로 $$P(E\\cap C)=\\binom{3}{2}\\left(\\dfrac{1}{2}\\right)^3\\cdot\\left(1-\\dfrac{1}{4}\\right)=\\dfrac{3}{8}\\cdot\\dfrac{3}{4}=\\dfrac{9}{32}$$ 따라서 구하는 조건부확률은 $P(E\\mid C)=\\dfrac{9/32}{26/32}=\\dfrac{9}{26}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행과 조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최종 합 부등식 조건 C와 중간 일치 부정방정식 3U_k=2k의 유일해 k=3을 결합하고 앞뒤 독립시행으로 교사건 확률을 구해야 하는 최고난도 서술형 문항이다",
    "level": "상",
    "primaryMethod": "조건 a5+b5>=7을 U<=3으로 정리해 P(C)=26/32를 구하고 3U_k=2k에서 유일 시점 k=3(U_3=2)을 잡아 P(E∩C)=9/32와의 비 9/26을 구한다",
    "decisiveStep": "부정방정식 3U_k=2k에서 유일 시점 k=3, U_3=2 확정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행과 조건부확률",
      "l4": "시행 과정 중 일치 시점 존재 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "반복 시행의 최종 개수 조건 아래 중간 상태 일치 조건부확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_금당고_1학기_기말_고2_확률과통계_유사_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "조건부확률",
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
