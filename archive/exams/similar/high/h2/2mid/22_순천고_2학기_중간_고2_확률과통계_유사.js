/* 2022학년도 순천고 고2 2학기 중간고사 확률과 통계 유사시험지 */
window.examTitle = "22_순천고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "22_순천고_2학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_순천고_2학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_순천고_2학기_중간_고2_확률과통계.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 21,
  "totalScore": 100.0,
  "generatedAt": "2026-11-25"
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
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "기댓값"
    ],
    "content": "확률변수 $X$에 대하여 $E(X)=6$일 때, $E(3X-2)$의 값은?",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "②",
    "solution": "$E(3X-2)=3E(X)-2=3\\times 6-2=16$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기댓값과 분산 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차변환된 확률변수의 기댓값 공식에 평균을 바로 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "기댓값의 선형성 E(3X-2)=3E(X)-2에 E(X)=6을 대입해 16 계산",
    "decisiveStep": "E(3X-2)=3E(X)-2 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "기댓값과 분산",
      "l4": "기댓값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_EXPECTATION_TRANSFORM",
      "why": "기댓값과 분산 > 기댓값"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "평균",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "평균",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "기댓값",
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "RANDOM_VARIABLE",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "이산확률변수"
    ],
    "content": "확률변수 $X$의 확률분포가 아래 표와 같을 때, $P(1<X\\le 3)$의 값은?\n\n\n| $X$ | $1$ | $2$ | $3$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $\\dfrac{1}{4}$ | $\\dfrac{2}{5}$ | $\\dfrac{7}{20}$ | $1$ |",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{13}{20}$",
      "$\\dfrac{7}{10}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "④",
    "solution": "$1<X\\le 3$을 만족하는 $X$의 값은 $2, 3$이므로\n$$P(1<X\\le 3)=P(X=2)+P(X=3)=\\frac{2}{5}+\\frac{7}{20}=\\frac{8+7}{20}=\\frac{15}{20}=\\frac{3}{4}$$\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률변수와 확률분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률분포표에서 부등식 범위에 해당하는 두 확률을 읽어 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "표에서 X=2와 X=3의 확률 2/5와 7/20을 읽어 합산 3/4 산출",
    "decisiveStep": "P(X=2)+P(X=3) 배반사건 합산",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "확률변수와 확률분포",
      "l4": "이산확률변수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
      "why": "확률변수와 확률분포 > 이산확률변수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률분포표",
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "확률변수 $X$가 이항분포 $\\mathrm{B}(n,p)$를 따르고 $E(X)=18$, $E(X^2)=336$일 때, $n$의 값은?",
    "choices": [
      "$36$",
      "$45$",
      "$54$",
      "$63$",
      "$72$"
    ],
    "answer": "③",
    "solution": "$V(X)=E(X^2)-\\{E(X)\\}^2=336-18^2=336-324=12$이다.\n$np=18$, $np(1-p)=12$이므로 $1-p=\\dfrac{12}{18}=\\dfrac{2}{3}$, 즉 $p=\\dfrac{1}{3}$이다.\n따라서 $n\\times\\dfrac{1}{3}=18$에서 $n=54$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차모멘트에서 분산을 구한 뒤 이항분포의 평균·분산 비로 시행 횟수 n을 역산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "V(X)=336-18^2=12를 구해 1-p=12/18=2/3에서 p=1/3, n=54 역산",
    "decisiveStep": "V(X)=12 산출 후 V(X)/E(X)=1-p 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "평균·분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포 > 평균·분산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "평균",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "분산",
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
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "확률변수 $X$에 대하여 $E(X)=3$, $\\sigma(X)=2$이고, 확률변수 $Y=aX+b$에 대하여 $E(Y)=1$, $\\sigma(Y)=4$이다. 상수 $a,b$에 대하여 $a+b$의 값은? (단, $a<0$)",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "①",
    "solution": "$\\sigma(Y)=|a|\\sigma(X)=2|a|=4$에서 $|a|=2$이고 $a<0$이므로 $a=-2$이다.\n또 $E(Y)=aE(X)+b=-2(3)+b=1$에서 $b=7$이다.\n따라서 $a+b=-2+7=5$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기댓값과 분산 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준편차의 일차변환 공식에서 음수 계수를 결정하고 평균 식으로 상수항을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "sigma(Y)=2|a|=4(a<0)에서 a=-2를 구하고 -6+b=1에서 b=7을 구해 a+b=5 계산",
    "decisiveStep": "절댓값 표준편차 공식 |a|sigma(X)=4에서 음수 a=-2 선택",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "기댓값과 분산",
      "l4": "분산·표준편차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
      "why": "기댓값과 분산 > 분산·표준편차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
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
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "음수",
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "SAMPLE_MEAN",
    "category": "통계적 추정 > 모집단과 표본",
    "tags": [
      "통계",
      "통계적 추정",
      "모집단과 표본",
      "표본평균"
    ],
    "content": "모평균이 $60$이고 모분산이 $225$인 모집단에서 크기가 $25$인 표본을 임의추출할 때, 표본평균 $\\overline{X}$의 평균과 표준편차의 합은?",
    "choices": [
      "$75$",
      "$67$",
      "$65$",
      "$64$",
      "$63$"
    ],
    "answer": "⑤",
    "solution": "$E(\\overline{X})=60$이고 $V(\\overline{X})=\\dfrac{225}{25}=9$이므로 $\\sigma(\\overline{X})=3$이다.\n따라서 $E(\\overline{X})+\\sigma(\\overline{X})=60+3=63$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본평균의 평균과 표준편차 공식을 바로 적용해 합산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "표본평균의 평균 60과 분산 225/25=9(표준편차 3)를 더해 63 산출",
    "decisiveStep": "V(Xbar)=sigma^2/n=225/25=9 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모집단과 표본",
      "l4": "표본평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "모집단과 표본 > 표본평균"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "모평균",
            "src": "stem"
          },
          {
            "term": "모분산",
            "src": "stem"
          },
          {
            "term": "표본평균",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "평균",
            "src": "stem"
          },
          {
            "term": "표준편차",
            "src": "stem"
          },
          {
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "표본평균",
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "확률변수 $X$가 정규분포 $\\mathrm{N}(m, \\sigma^2)$을 따를 때, 아래 표준정규분포표를 이용하여 $P(|X-m|\\le 2\\sigma)$를 구하면?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.0$ | $0.3413$ |\n| $2.0$ | $0.4772$ |\n| $3.0$ | $0.4987$ |",
    "choices": [
      "$0.9974$",
      "$0.9544$",
      "$0.6826$",
      "$0.4772$",
      "$0.3413$"
    ],
    "answer": "②",
    "solution": "$Z=\\dfrac{X-m}{\\sigma}$로 표준화하면 $|X-m|\\le 2\\sigma$는 $|Z|\\le 2.0$과 같다.\n따라서 $P(-2.0\\le Z\\le 2.0)=2P(0\\le Z\\le 2.0)=2\\times 0.4772=0.9544$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평균 중심 2시그마 대칭 구간의 확률을 표준정규분포표에서 두 배로 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "|X-m|<=2sigma를 |Z|<=2.0으로 표준화해 2*0.4772=0.9544 계산",
    "decisiveStep": "표준화 후 대칭구간 2P(0<=Z<=2) 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "표준정규분포"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_STANDARDIZATION",
      "why": "정규분포 > 표준정규분포"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "표준정규분포",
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
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "두 확률변수 $X,Y$가 각각 정규분포 $\\mathrm{N}(15,4^2)$, $\\mathrm{N}(30,4^2)$을 따를 때, $P(X\\le 17)=P(Y\\ge k)$이다. 이때 상수 $k$의 값은?",
    "choices": [
      "$28$",
      "$29$",
      "$30$",
      "$32$",
      "$34$"
    ],
    "answer": "①",
    "solution": "$P(X\\le 17)=P\\left(Z\\le\\dfrac{17-15}{4}\\right)=P(Z\\le 0.5)$이고, $P(Y\\ge k)=P\\left(Z\\ge\\dfrac{k-30}{4}\\right)$이다.\n대칭성에 의해 $P(Z\\le 0.5)=P(Z\\ge -0.5)$이므로 $\\dfrac{k-30}{4}=-0.5\\implies k=28$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 두 정규분포의 왼쪽·오른쪽 꼬리확률 일치 조건을 표준화와 대칭성으로 푸는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "P(X<=17)=P(Z<=0.5)=P(Z>=-0.5) 대칭성으로 (k-30)/4=-0.5를 풀어 k=28 산출",
    "decisiveStep": "P(Z<=0.5)=P(Z>=-0.5) 부호 반전 대칭 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "표준정규분포"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_STANDARDIZATION",
      "why": "정규분포 > 표준정규분포"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q07",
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
            "term": "상수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "표준화",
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
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "SAMPLE_MEAN",
    "category": "통계적 추정 > 모집단과 표본",
    "tags": [
      "통계",
      "통계적 추정",
      "모집단과 표본",
      "표본평균"
    ],
    "content": "정규분포 $\\mathrm{N}(205, 10^2)$을 따르는 모집단에서 크기가 $n$인 표본을 임의추출할 때, 표본평균 $\\overline{X}$에 대하여 $P(\\overline{X}\\le 202)=0.0668$이다. 아래 표준정규분포표를 이용하여 $n$의 값을 구하면?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$9$",
      "$16$",
      "$20$",
      "$25$",
      "$36$"
    ],
    "answer": "④",
    "solution": "표본평균 $\\overline{X}$는 $\\mathrm{N}\\left(205, \\left(\\dfrac{10}{\\sqrt{n}}\\right)^2\\right)$을 따른다.\n$P(\\overline{X}\\le 202)=0.0668=0.5-0.4332$이므로 표준화 값이 $-1.5$이다.\n$$\\frac{202-205}{10/\\sqrt{n}}=-1.5\\implies -\\frac{3\\sqrt{n}}{10}=-1.5\\implies \\sqrt{n}=5\\implies n=25$$\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본평균의 왼쪽 꼬리확률 조건에서 표준점수를 찾고 표본크기 n을 역산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "표본평균 확률 0.0668에서 z=-1.5를 얻어 (202-205)/(10/sqrt(n))=-1.5로 n=25 역산",
    "decisiveStep": "표본평균 표준화 z=-1.5 방정식 풀이",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모집단과 표본",
      "l4": "표본평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "모집단과 표본 > 표본평균"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q08",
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
            "term": "표준정규분포",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "자연수",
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "어느 자격증 실기 시험의 제한 시간은 $70$분이고, 응시자들의 시험 소요 시간은 평균이 $62$분, 표준편차가 $8$분인 정규분포를 따른다고 한다. 임의로 선택한 한 응시자가 제한 시간 이내에 시험을 마칠 확률을 아래 표준정규분포표를 이용하여 구하면?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.1587$",
      "$0.3413$",
      "$0.8413$",
      "$0.9332$",
      "$0.9772$"
    ],
    "answer": "③",
    "solution": "소요 시간을 $X\\sim\\mathrm{N}(62, 8^2)$이라 하면 $70$분의 표준점수는 $z=\\dfrac{70-62}{8}=1.0$이다.\n따라서 $P(X\\le 70)=P(Z\\le 1.0)=0.5+0.3413=0.8413$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실생활 정규분포 문제를 표준화해 제한 시간 이하의 누적확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "소요 시간 70분을 z=1.0으로 표준화하여 P(Z<=1.0)=0.5+0.3413=0.8413 계산",
    "decisiveStep": "z=1.0 표준화 및 누적확률 0.5+0.3413 합산",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "정규분포 > 정규분포 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "표준정규분포",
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
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "$4$ 이상의 자연수 $n$에 대하여 확률변수 $X$가 이항분포 $\\mathrm{B}(n,p)$를 따르고 다음 조건을 만족시킬 때, $V(X)$의 값은?\n\n\n(가) $E\\left(\\dfrac{X}{n}+p\\right)=1$\n(나) $P(X=3)=P(X=5)$",
    "choices": [
      "$\\frac{1}{4}$",
      "$\\frac{1}{2}$",
      "$1$",
      "$\\frac{3}{2}$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $E\\left(\\dfrac{X}{n}+p\\right)=\\dfrac{np}{n}+p=2p=1$이므로 $p=\\dfrac{1}{2}$이다.\n조건 (나)에서 $n=4$이면 $P(X=5)=0\\ne P(X=3)$이므로 $n\\ge 5$이고, $p=\\dfrac{1}{2}$일 때 ${}_n\\mathrm{C}_3={}_n\\mathrm{C}_5$이므로 $n=3+5=8$이다.\n따라서 $V(X)=8\\times\\dfrac{1}{2}\\times\\dfrac{1}{2}=2$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선형기댓값 조건으로 p를 구하고 이항확률 대칭 조건으로 n을 결정한 뒤 분산을 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "E(X/n+p)=2p=1로 p=1/2를 구하고 P(X=3)=P(X=5)에서 n=8을 도출해 V(X)=2 계산",
    "decisiveStep": "p=1/2 확정 후 이항계수 대칭성 nC3=nC5 => n=8 도출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "평균·분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포 > 평균·분산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "분산",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "기댓값",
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포의 확률"
    ],
    "content": "이항분포 $\\mathrm{B}\\left(n,\\dfrac{1}{4}\\right)$을 따르는 확률변수 $X$에 대하여 $X$의 표준편차가 $3$일 때,\n$$P(X=0)+5P(X=1)+5^2 P(X=2)+\\cdots+5^n P(X=n)$$\n의 값은?",
    "choices": [
      "$2^{48}$",
      "$3^{48}$",
      "$2^{24}$",
      "$2^{36}$",
      "$5^{48}$"
    ],
    "answer": "①",
    "solution": "$V(X)=n\\times\\dfrac{1}{4}\\times\\dfrac{3}{4}=\\dfrac{3n}{16}=3^2=9$이므로 $n=48$이다.\n이항정리에 의해\n$$\\sum_{k=0}^{48} 5^k P(X=k)=\\sum_{k=0}^{48}\\binom{48}{k}\\left(\\frac{5}{4}\\right)^k\\left(\\frac{3}{4}\\right)^{48-k}=\\left(\\frac{5}{4}+\\frac{3}{4}\\right)^{48}=2^{48}$$\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표준편차 조건으로 n을 구한 뒤 이항분포 확률과 이항정리를 결합해 가중 급수를 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "표준편차 3으로 n=48을 구하고 이항정리로 sum 5^k P(X=k)=(5/4+3/4)^48=2^48 계산",
    "decisiveStep": "급수를 (5/4+3/4)^n 이항전개로 역변환",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "이항분포의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PROBABILITY",
      "why": "이항분포 > 이항분포의 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "FORMULA_LINK",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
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
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이항정리",
            "src": "stem"
          },
          {
            "term": "이항분포",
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
    "conceptClusterKey": "RANDOM_VARIABLE",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "확률밀도함수"
    ],
    "content": "연속확률변수 $X$가 취하는 값의 범위는 $0\\le X\\le 3$이고, 확률변수 $X$의 확률밀도함수가\n$$f(x)=\\begin{cases} 4mx & (0\\le x\\le 1) \\\\ -2m(x-3) & (1<x\\le 3) \\end{cases}$$\n이다. $P(m\\le X\\le 6m)$의 값은? (단, $m$은 양의 상수이다.)",
    "choices": [
      "$\\dfrac{17}{54}$",
      "$\\dfrac{35}{108}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{37}{108}$",
      "$\\dfrac{19}{54}$"
    ],
    "answer": "②",
    "solution": "$0\\le x\\le 1$에서 삼각형 넓이는 $\\dfrac{1}{2}\\times 1\\times 4m=2m$이고, $1<x\\le 3$에서 삼각형 넓이는 $\\dfrac{1}{2}\\times 2\\times 4m=4m$이다.\n전체 넓이가 $1$이므로 $2m+4m=6m=1\\implies m=\\dfrac{1}{6}$이다.\n구간 $[m, 6m]=\\left[\\dfrac{1}{6}, 1\\right]$은 $0\\le x\\le 1$에 속하며 $f(x)=\\dfrac{2}{3}x$이므로\n$$P\\left(\\frac{1}{6}\\le X\\le 1\\right)=\\int_{1/6}^1 \\frac{2}{3}x\\,dx = \\left[\\frac{x^2}{3}\\right]_{1/6}^1 = \\frac{1}{3}-\\frac{1}{108}=\\frac{35}{108}$$\n이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률변수와 확률분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별 확률밀도함수에서 상수 m을 먼저 정하고 m에 의존하는 구간의 확률을 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "두 삼각형 넓이 합 6m=1로 m=1/6을 구한 뒤 [1/6, 1] 구간 정적분으로 35/108 산출",
    "decisiveStep": "m=1/6 결정 후 [1/6, 1]이 첫째 구간에 포함됨을 확인",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "확률변수와 확률분포",
      "l4": "확률밀도함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_CONTINUOUS_RANDOM_VARIABLE_DENSITY",
      "why": "확률변수와 확률분포 > 확률밀도함수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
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
            "term": "넓이",
            "src": "stem"
          },
          {
            "term": "정적분",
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
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "SAMPLE_MEAN",
    "category": "통계적 추정 > 모집단과 표본",
    "tags": [
      "통계",
      "통계적 추정",
      "모집단과 표본",
      "표본평균"
    ],
    "content": "모집단의 확률변수 $X$의 확률분포를 표로 나타내면 아래와 같다. 이 모집단에서 크기가 $9$인 표본을 임의추출하여 구한 표본평균 $\\overline{X}$에 대하여 $V(12\\overline{X}-3)$의 값은?\n\n\n| $X$ | $1$ | $2$ | $3$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $\\dfrac{1}{2}$ | $a$ | $\\dfrac{1}{4}$ | $1$ |",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "④",
    "solution": "확률의 합이 $1$이므로 $\\dfrac{1}{2}+a+\\dfrac{1}{4}=1\\implies a=\\dfrac{1}{4}$이다.\n따라서 $E(X)=1\\cdot\\dfrac{1}{2}+2\\cdot\\dfrac{1}{4}+3\\cdot\\dfrac{1}{4}=\\dfrac{7}{4}$, $E(X^2)=1^2\\cdot\\dfrac{1}{2}+2^2\\cdot\\dfrac{1}{4}+3^2\\cdot\\dfrac{1}{4}=\\dfrac{15}{4}$이므로\n$$V(X)=\\frac{15}{4}-\\left(\\frac{7}{4}\\right)^2=\\frac{60-49}{16}=\\frac{11}{16}$$\n이다. 표본크기 $9$에 대해 $V(\\overline{X})=\\dfrac{V(X)}{9}=\\dfrac{11}{144}$이므로\n$$V(12\\overline{X}-3)=12^2 V(\\overline{X})=144\\times\\frac{11}{144}=11$$\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모집단 확률분포표에서 모분산을 먼저 구한 뒤 표본평균과 일차변환의 분산을 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "모집단 분포에서 V(X)=11/16을 구해 표본평균 분산 11/144와 V(12Xbar-3)=11 산출",
    "decisiveStep": "V(Xbar)=V(X)/9 및 V(12Xbar-3)=144V(Xbar) 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모집단과 표본",
      "l4": "표본평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "모집단과 표본 > 표본평균"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률분포표",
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
        "method": [
          {
            "term": "분산",
            "src": "stem"
          },
          {
            "term": "표본평균",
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "$1$회의 시행에서 $4$점을 얻거나 $1$점을 잃는 게임에서 $4$점을 얻을 확률이 $\\dfrac{1}{5}$이고 $1$점을 잃을 확률이 $\\dfrac{4}{5}$이다. 이 게임을 $0$점에서 시작하여 $400$회를 독립적으로 시행했을 때, 점수가 $120$점 이상일 확률의 근삿값을 아래 표준정규분포표를 이용하여 구하면? (단, 정규분포로 근사할 때 연속성 보정은 하지 않는다.)\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |\n| $2.5$ | $0.4938$ |\n| $3.0$ | $0.4987$ |",
    "choices": [
      "$0.0003$",
      "$0.0008$",
      "$0.0013$",
      "$0.0062$",
      "$0.0228$"
    ],
    "answer": "③",
    "solution": "$400$회 중 $4$점을 얻은 횟수를 $H$라 하면 $H\\sim\\mathrm{B}\\left(400,\\dfrac{1}{5}\\right)$이고, 총점 $S=4H-(400-H)=5H-400$이다.\n$S\\ge 120\\iff 5H-400\\ge 120\\iff H\\ge 104$이다.\n$E(H)=400\\times\\dfrac{1}{5}=80$, $V(H)=400\\times\\dfrac{1}{5}\\times\\dfrac{4}{5}=64$, $\\sigma(H)=8$이므로 정규근사 $\\mathrm{N}(80, 8^2)$에서\n$$P(H\\ge 104)\\approx P\\left(Z\\ge\\frac{104-80}{8}\\right)=P(Z\\ge 3.0)=0.5-0.4987=0.0013$$\n이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "득실 점수 조건을 이항분포 횟수 부등식으로 전환한 뒤 정규근사와 표준화를 수행하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "총점 S=5H-400>=120을 H>=104로 변환해 B(400,1/5) 정규근사로 P(Z>=3.0)=0.0013 계산",
    "decisiveStep": "점수 조건 S>=120을 성공 횟수 H>=104로 변환",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "정규분포 > 정규분포 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "시행",
            "src": "stem"
          },
          {
            "term": "표준정규분포",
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
            "term": "이항분포",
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "SAMPLE_MEAN",
    "category": "통계적 추정 > 모집단과 표본",
    "tags": [
      "통계",
      "통계적 추정",
      "모집단과 표본",
      "표본분포"
    ],
    "content": "어느 과수원에서 수확하는 멜론 한 통의 무게는 평균이 $1200\\,\\mathrm{g}$, 표준편차가 $40\\,\\mathrm{g}$인 정규분포를 따른다고 한다. 멜론 $16$통을 임의추출하여 상자에 담아 판매할 때, $16$통의 총무게가 $19.44\\,\\mathrm{kg}$ 이상이면 특상품으로 분류한다. 임의의 한 상자가 특상품으로 분류될 확률을 아래 표준정규분포표를 이용하여 구하면? (단, 상자의 무게는 고려하지 않는다.)\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.0668$",
      "$0.1587$",
      "$0.1915$",
      "$0.4332$",
      "$0.9332$"
    ],
    "answer": "①",
    "solution": "$16$통의 총무게를 $T=16\\overline{X}$라 하면 $E(T)=16\\times 1200=19200\\,\\mathrm{g}$, $\\sigma(T)=40\\sqrt{16}=160\\,\\mathrm{g}$이다.\n$19.44\\,\\mathrm{kg}=19440\\,\\mathrm{g}$이므로 표준화하면 $z=\\dfrac{19440-19200}{160}=\\dfrac{240}{160}=1.5$이다.\n따라서 $P(T\\ge 19440)=P(Z\\ge 1.5)=0.5-0.4332=0.0668$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "16개 표본 총합의 평균과 표준편차를 구하고 kg을 g으로 단위를 맞추어 표준화하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "16통 총무게 T의 평균 19200g, 표준편차 40*sqrt(16)=160g을 구해 z=1.5 확률 0.0668 계산",
    "decisiveStep": "표본 합 표준편차 sigma*sqrt(n)=160g 및 단위 통일(g)",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모집단과 표본",
      "l4": "표본분포"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "모집단과 표본 > 표본분포"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "표준정규분포",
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
            "term": "표본평균",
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "$24$ 이하의 음이 아닌 모든 정수 $n$에 대하여 확률변수 $X$의 확률질량함수가 $P(X=3n+2)={}_{24}\\mathrm{C}_n\\left(\\dfrac{1}{4}\\right)^n\\left(\\dfrac{3}{4}\\right)^{24-n}$일 때, $E(X-2)$의 값은?",
    "choices": [
      "$12$",
      "$18$",
      "$20$",
      "$24$",
      "$30$"
    ],
    "answer": "②",
    "solution": "$N\\sim\\mathrm{B}\\left(24,\\dfrac{1}{4}\\right)$이라 하면 $X=3N+2$이므로 $X-2=3N$이다.\n$E(N)=24\\times\\dfrac{1}{4}=6$이므로 $E(X-2)=3E(N)=3\\times 6=18$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률질량함수의 변량 3n+2를 이항분포 변수 N의 일차식으로 치환해 평균을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "N~B(24, 1/4)에 대해 X=3N+2로 치환하고 E(X-2)=3E(N)=18 계산",
    "decisiveStep": "X=3N+2 치환으로 E(X-2)=3E(N) 도출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "평균·분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포 > 평균·분산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률질량함수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "평균",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "기댓값",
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "일렬 배열"
    ],
    "content": "가로 $3$칸, 세로 $3$칸인 정사각형 격자의 모든 격자선 구간이 도로이다. 왼쪽 아래 꼭짓점을 $\\mathrm{A}$, 오른쪽 위 꼭짓점을 $\\mathrm{B}$라 한다. 이 도로망을 따라 $\\mathrm{A}$지점에서 출발하여 $\\mathrm{B}$지점까지 최단 거리로 가는 경로 중에서 임의로 한 경로를 택할 때, 택한 경로에서 진행 방향을 바꾼 횟수를 확률변수 $X$라 하자. $P(X=1)+P(X=3)+P(X=5)=\\dfrac{q}{p}$일 때, $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "가로 $3$칸($R$), 세로 $3$칸($U$)을 배열하는 전체 최단 경로의 수는 $\\dfrac{6!}{3!3!}=20$이다.\n방향을 바꾼 횟수가 $t$번이면 연속된 같은 방향 묶음이 $t+1$개이다.\n- $X=1$ ($2$묶음): $R^3U^3$, $U^3R^3$의 $2$가지\n- $X=3$ ($4$묶음): $R$을 $2$묶음($1+2,2+1$의 $2$가지), $U$를 $2$묶음($1+2,2+1$의 $2$가지)으로 나누어 번갈아 배열하므로 $2\\times 2\\times 2=8$가지\n- $X=5$ ($6$묶음): $R$과 $U$를 각각 $1+1+1$로 나누어 번갈아 배열하므로 $2\\times 1\\times 1=2$가지\n따라서 구하는 확률은 $\\dfrac{2+8+2}{20}=\\dfrac{12}{20}=\\dfrac{3}{5}$이므로 $p=5, q=3$이고 $p+q=8$이다.\n따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "왼쪽 아래 모서리 A에서 오른쪽 위 모서리 B까지 가로 3칸, 세로 3칸으로 이루어진 직사각형 격자 도로망",
      "constructionSpec": {
        "family": "grid-path-v1",
        "caption": "왼쪽 아래 모서리 A에서 오른쪽 위 모서리 B까지 가로 3칸, 세로 3칸으로 이루어진 직사각형 격자 도로망",
        "sourceQuote": "그림과 같이 가로 3칸, 세로 3칸의 직사각형 모양으로 연결된 도로망이 있다.",
        "grid": {
          "cols": 3,
          "rows": 3,
          "start": "A",
          "end": "B"
        },
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 표·곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "family": "grid-path-v1",
        "caption": "왼쪽 아래 모서리 A에서 오른쪽 위 모서리 B까지 가로 3칸, 세로 3칸으로 이루어진 직사각형 격자 도로망",
        "sourceQuote": "그림과 같이 가로 3칸, 세로 3칸의 직사각형 모양으로 연결된 도로망이 있다.",
        "grid": {
          "cols": 3,
          "rows": 3,
          "start": "A",
          "end": "B"
        },
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "격자 최단경로의 방향 전환 횟수를 가로·세로 이동 묶음의 교대 분할 개수로 환산해 확률을 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "3x3 격자 최단경로 20가지 중 방향 전환 1·3·5회(2, 4, 6묶음) 경로 수 2+8+2=12를 세어 확률 3/5 및 합 8 산출",
    "decisiveStep": "방향 전환 t회 <=> 교대 블록 (t+1)개 분할 카운팅",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순열 > 일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "경로",
            "src": "stem"
          },
          {
            "term": "확률변수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "같은것이있는순열",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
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
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "SAMPLE_MEAN",
    "category": "통계적 추정 > 모집단과 표본",
    "tags": [
      "통계",
      "통계적 추정",
      "모집단과 표본",
      "표본분포"
    ],
    "content": "어느 제과점에서 만든 마카롱 한 개의 무게 $X$는 평균이 $30$, 표준편차가 $\\sigma$인 정규분포를 따른다고 한다. $P(k\\le X\\le 30)=0.4772$일 때, 이 제과점에서 만든 마카롱 중에서 $25$개의 표본을 임의추출하여 구한 표본평균 $\\overline{X}$가 $k+\\dfrac{9}{5}\\sigma$ 이하일 확률을 아래 표준정규분포표를 이용하여 구하면? (단, $k$는 상수이고, 무게의 단위는 $\\mathrm{g}$이다.)\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.0013$",
      "$0.0228$",
      "$0.0668$",
      "$0.1587$",
      "$0.8413$"
    ],
    "answer": "④",
    "solution": "$P(k\\le X\\le 30)=0.4772=P(0\\le Z\\le 2.0)$이므로 $k=30-2\\sigma$이다.\n표본크기가 $25$이므로 표본평균 $\\overline{X}$의 평균은 $30$, 표준편차는 $\\dfrac{\\sigma}{5}$이다.\n경계 $k+\\dfrac{9}{5}\\sigma = 30-2\\sigma+\\dfrac{9}{5}\\sigma = 30-\\dfrac{1}{5}\\sigma$의 표준화 값은 $z=\\dfrac{-\\sigma/5}{\\sigma/5}=-1.0$이다.\n따라서 $P\\left(\\overline{X}\\le k+\\dfrac{9}{5}\\sigma\\right)=P(Z\\le -1.0)=0.5-0.3413=0.1587$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모집단 확률 조건으로 미지수 k를 표준편차 식으로 나타낸 뒤 표본평균의 표준화로 확률을 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "P(k<=X<=30)=0.4772에서 k=30-2sigma를 구하고 표본평균 표준편차 sigma/5로 z=-1.0 확률 0.1587 계산",
    "decisiveStep": "k=30-2sigma 및 경계 30-sigma/5의 표준화 z=-1.0 산출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모집단과 표본",
      "l4": "표본분포"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "모집단과 표본 > 표본분포"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q18",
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
            "term": "표준정규분포",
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
    "id": 19,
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "[서술형 1] 이산확률변수 $X$의 확률분포가 다음 표와 같을 때, 다음을 구하시오.\n\n\n| $X$ | $1$ | $2$ | $3$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $\\dfrac{1}{4}$ | $a$ | $\\dfrac{1}{2}$ | $1$ |\n\n\n(1) $a$의 값을 구하시오. [3점]\n(2) $E(X)$, $V(X)$, $\\sigma(X)$를 구하시오. [3점]",
    "choices": [],
    "answer": "$a=\\dfrac{1}{4},\\ E(X)=\\dfrac{9}{4},\\ V(X)=\\dfrac{11}{16},\\ \\sigma(X)=\\dfrac{\\sqrt{11}}{4}$",
    "solution": "(1) 확률의 합은 $1$이므로 $\\dfrac{1}{4}+a+\\dfrac{1}{2}=1\\implies a=\\dfrac{1}{4}$이다.\n\n\n(2) 평균과 제곱의 평균을 구하면\n$$E(X)=1\\cdot\\frac{1}{4}+2\\cdot\\frac{1}{4}+3\\cdot\\frac{1}{2}=\\frac{9}{4},\\quad E(X^2)=1^2\\cdot\\frac{1}{4}+2^2\\cdot\\frac{1}{4}+3^2\\cdot\\frac{1}{2}=\\frac{23}{4}$$\n이므로 분산과 표준편차는\n$$V(X)=\\frac{23}{4}-\\left(\\frac{9}{4}\\right)^2=\\frac{92-81}{16}=\\frac{11}{16},\\quad \\sigma(X)=\\sqrt{\\frac{11}{16}}=\\frac{\\sqrt{11}}{4}$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기댓값과 분산 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률분포표의 미지수를 정하고 평균·분산·표준편차를 차례로 구하는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "확률 합=1로 a=1/4를 구하고 E(X)=9/4, V(X)=11/16, sigma(X)=sqrt(11)/4 계산",
    "decisiveStep": "a=1/4 결정 후 E(X^2)-{E(X)}^2=11/16 산출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "기댓값과 분산",
      "l4": "분산·표준편차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
      "why": "기댓값과 분산 > 분산·표준편차"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "확률분포표",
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
            "term": "표준편차",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "기댓값",
            "src": "stem"
          },
          {
            "term": "분산",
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "[서술형 2] 정규분포를 따르는 두 확률변수 $X,Y$의 확률밀도함수를 각각 $f(x), g(x)$라 할 때, 모든 실수 $x$에 대하여 $g(x)=f(x-6)$이다. $P(X\\le 18)=P(Y\\ge 18)$이고, $P(12\\le X\\le 16)-P(20\\le Y\\le 21)=0.4332$일 때, $P(11\\le X\\le 13)$의 값을 아래 표준정규분포표를 이용하여 구하시오.\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [],
    "answer": "$0.1359$",
    "solution": "$g(x)=f(x-6)$이므로 $Y$는 $X+6$과 같은 분포를 따른다. 따라서 $P(Y\\ge 18)=P(X+6\\ge 18)=P(X\\ge 12)$이다.\n$P(X\\le 18)=P(X\\ge 12)$이므로 $X$의 평균은 $\\mu=\\dfrac{12+18}{2}=15$이다.\n또 $P(20\\le Y\\le 21)=P(14\\le X\\le 15)$이고, $\\mu=15$에 대한 대칭성에 의해 $P(14\\le X\\le 15)=P(15\\le X\\le 16)$이므로\n$$P(12\\le X\\le 16)-P(20\\le Y\\le 21)=P(12\\le X\\le 16)-P(15\\le X\\le 16)=P(12\\le X\\le 15)=0.4332$$\n이다. 표에서 $P(0\\le Z\\le 1.5)=0.4332$이므로 $\\dfrac{15-12}{\\sigma}=1.5\\implies \\sigma=2$이다.\n따라서 $X\\sim\\mathrm{N}(15, 2^2)$이므로\n$$P(11\\le X\\le 13)=P(-2.0\\le Z\\le -1.0)=0.4772-0.3413=0.1359$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률밀도함수의 평행이동과 대칭성을 연쇄 적용해 미지의 평균과 표준편차를 모두 구하고 구간 확률을 계산하는 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "평행이동 Y=X+6으로 평균 15를 구하고 대칭성으로 P(12<=X<=15)=0.4332에서 sigma=2를 도출해 P(11<=X<=13)=0.1359 계산",
    "decisiveStep": "P(20<=Y<=21)=P(14<=X<=15)=P(15<=X<=16) 대칭 치환",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "정규분포 > 정규분포 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "확률밀도함수",
            "src": "stem"
          },
          {
            "term": "표준정규분포",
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "[서술형 3] $1,1,2,2,3,5$가 하나씩 적혀 있는 $6$개의 공이 들어 있는 주머니가 있다. 이 주머니에서 임의로 $2$개의 공을 동시에 꺼내어 공에 적혀 있는 수를 확인한 후 다시 주머니에 넣는 시행을 $162$번 반복할 때, 꺼낸 두 개의 공에 적혀 있는 숫자의 합이 $3$ 이하인 횟수를 확률변수 $X$라 하자. $P(45\\le X\\le 60)$의 근삿값을 아래 표준정규분포표를 이용하여 구하시오. (단, 정규분포로 근사할 때 연속성 보정은 하지 않는다.)\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [],
    "answer": "$0.7745$",
    "solution": "$1$회 시행에서 전체 경우의 수는 $\\binom{6}{2}=15$이고, 두 수의 합이 $3$ 이하인 경우는 $(1,1)$ ($\\binom{2}{2}=1$가지)와 $(1,2)$ ($2\\times 2=4$가지)이므로 성공 확률은 $p=\\dfrac{1+4}{15}=\\dfrac{1}{3}$이다.\n따라서 $X\\sim\\mathrm{B}\\left(162,\\dfrac{1}{3}\\right)$이므로 $E(X)=162\\times\\dfrac{1}{3}=54$, $V(X)=162\\times\\dfrac{1}{3}\\times\\dfrac{2}{3}=36$, $\\sigma(X)=6$이다.\n정규근사로 $\\mathrm{N}(54, 6^2)$을 따르면\n$$P(45\\le X\\le 60)\\approx P(-1.5\\le Z\\le 1.0)=0.4332+0.3413=0.7745$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동일 숫자가 포함된 공 뽑기에서 조합으로 성공확률을 구한 뒤 이항분포의 정규근사로 구간확률을 서술하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "합<=3 확률 p=1/3을 구해 B(162, 1/3)를 N(54, 6^2)로 정규근사 후 P(-1.5<=Z<=1.0)=0.7745 계산",
    "decisiveStep": "조합 카운팅 p=5/15=1/3 및 정규근사 N(54, 6^2) 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "정규분포 > 정규분포 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_순천고_2학기_중간_고2_확률과통계_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "시행",
            "src": "stem"
          },
          {
            "term": "표준정규분포",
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
            "term": "이항분포",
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
