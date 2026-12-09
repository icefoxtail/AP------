/* 2023학년도 팔마고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "23_팔마고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "23_팔마고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_팔마고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/23_팔마고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 24,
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
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_VARIANCE_PMF",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포의 분산"
    ],
    "content": "이산확률변수 $X$의 확률질량함수가 $P(X=x)=\\binom{90}{x}\\left(\\dfrac{1}{3}\\right)^x\\left(\\dfrac{2}{3}\\right)^{90-x},(x=0, 1, 2, \\dots, 90)$일 때, $X$의 분산은? [4점]",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$40$"
    ],
    "answer": "②",
    "solution": "확률변수 $X$는 이항분포 $B\\left(90, \\dfrac{1}{3}\\right)$을 따르므로 $$V(X)=90\\times\\dfrac{1}{3}\\times\\left(1-\\dfrac{1}{3}\\right)=90\\times\\dfrac{1}{3}\\times\\dfrac{2}{3}=20$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 확률질량함수에서 이항분포의 n과 p를 읽고 np(1-p) 공식에 바로 대입하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "확률질량함수에서 B(90, 1/3)을 읽어 분산 np(1-p)=20을 구한다",
    "decisiveStep": "PMF 꼴에서 n=90, p=1/3 식별",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "이항분포의 분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "확률질량함수로 주어진 이항분포의 분산 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률질량함수",
            "src": "stem"
          },
          {
            "term": "이항분포",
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
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION"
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
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_LINEAR_MEAN",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포와 일차변환 평균"
    ],
    "content": "확률변수 $X$가 이항분포 $B\\left(20, \\dfrac{1}{4}\\right)$을 따를 때, 확률변수 $Y=4X-3$의 평균 $E(Y)$의 값은? [4점]",
    "choices": [
      "$13$",
      "$15$",
      "$17$",
      "$19$",
      "$21$"
    ],
    "answer": "③",
    "solution": "$E(X)=20\\times\\dfrac{1}{4}=5$이므로 $$E(Y)=E(4X-3)=4E(X)-3=4\\cdot 5-3=17$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포의 평균 np를 구하고 일차변환 평균 공식에 그대로 대입하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "E(X)=20×1/4=5를 구한 뒤 선형변환 성질 E(4X-3)=4E(X)-3=17을 적용한다",
    "decisiveStep": "E(X)=np 계산 후 E(aX+b)=aE(X)+b 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "이항분포와 일차변환 평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포 확률변수의 일차변환 평균 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q02",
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
    "templateKey": "TPL_EXPECTATION_TRANSFORM",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "conceptClusterKey": "CC_LINEAR_TRANS_MEAN_SD",
    "category": "확률분포 > 이산확률변수의 기댓값과 표준편차",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 기댓값과 표준편차",
      "aX+b의 평균과 표준편차"
    ],
    "content": "확률변수 $X$에 대하여 $E(X)=\\dfrac{1}{3}$, $\\sigma(X)=3$일 때, $E(-6X+5)+\\sigma(-6X+5)$의 값은? [4점]",
    "choices": [
      "$15$",
      "$18$",
      "$21$",
      "$24$",
      "$27$"
    ],
    "answer": "③",
    "solution": "$E(-6X+5)=-6E(X)+5=-6\\cdot\\dfrac{1}{3}+5=3$이고, $\\sigma(-6X+5)=|-6|\\sigma(X)=6\\cdot 3=18$이다. 따라서 $E(-6X+5)+\\sigma(-6X+5)=3+18=21$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 기댓값과 표준편차 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차변환의 평균과 표준편차 공식에 주어진 값을 바로 대입하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "E(-6X+5)=-6E(X)+5=3과 σ(-6X+5)=|-6|σ(X)=18을 구해 더한다",
    "decisiveStep": "음수 계수 -6에 절댓값을 씌워 표준편차 변환",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 기댓값과 표준편차",
      "l4": "aX+b의 평균과 표준편차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_EXPECTATION_TRANSFORM",
      "why": "음수 계수 일차변환의 평균과 표준편차 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q03",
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
    "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "CC_SAMPLE_MEAN_EXPECTATION",
    "category": "통계적 추정 > 모평균과 표본평균",
    "tags": [
      "통계",
      "통계적 추정",
      "모평균과 표본평균",
      "표본평균의 평균"
    ],
    "content": "상자에 $1, 2, 2, 5$가 각각 적힌 $4$개의 공이 들어 있다. 이 상자에서 $2$개의 공을 임의추출하여 공에 적힌 숫자의 평균을 $\\bar{X}$라 하자. $E(\\bar{X})$의 값은? [4점]",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{5}{2}$",
      "$3$",
      "$\\dfrac{7}{2}$",
      "$4$"
    ],
    "answer": "②",
    "solution": "모집단 ${1, 2, 2, 5}$의 모평균은 $m=\\dfrac{1+2+2+5}{4}=\\dfrac{10}{4}=\\dfrac{5}{2}$이다. 표본평균의 기댓값은 모평균과 같으므로 $E(\\bar{X})=m=\\dfrac{5}{2}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모평균과 표본평균 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본을 추출해 직접 분포표를 만들지 않고 E(Xbar)=m 성질로 모평균만 구하면 해결되는 기초 문항이다",
    "level": "하",
    "primaryMethod": "표본평균의 기댓값 E(Xbar)=m 성질을 이용해 모집단 {1,2,2,5}의 평균 5/2를 구한다",
    "decisiveStep": "E(Xbar) = m 관계 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모평균과 표본평균",
      "l4": "표본평균의 평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "표본평균의 기댓값과 모평균 일치 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "모집단",
            "src": "stem"
          },
          {
            "term": "표본평균",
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
    "hold": "",
    "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
    "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION"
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_DISCRETE_TABLE_VARIANCE",
    "category": "확률분포 > 이산확률변수의 분산",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 분산",
      "확률분포표에서 분산 구하기"
    ],
    "content": "이산확률변수 $X$의 확률분포가 아래의 표와 같을 때, $X$의 분산 $V(X)$의 값은? [4.3점]\n\n| $X$ | $0$ | $1$ | $2$ | 합계 |\n| ----- | ----- | ----- | ----- | ----- |\n| $P(X=x)$ | $\\dfrac{1}{4}$ | $\\dfrac{1}{2}$ | $\\dfrac{1}{4}$ | $1$ |",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$1$",
      "$\\dfrac{5}{4}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": "①",
    "solution": "$E(X)=0\\cdot\\dfrac{1}{4}+1\\cdot\\dfrac{1}{2}+2\\cdot\\dfrac{1}{4}=1$이고 $$E(X^2)=0^2\\cdot\\dfrac{1}{4}+1^2\\cdot\\dfrac{1}{2}+2^2\\cdot\\dfrac{1}{4}=\\dfrac{1}{2}+1=\\dfrac{3}{2}$$ 따라서 $V(X)=E(X^2)-{E(X)}^2=\\dfrac{3}{2}-1^2=\\dfrac{1}{2}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 분산 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률분포표에서 평균과 제곱의 평균을 각각 계산해 분산 공식에 대입하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "분포표에서 E(X)=1과 E(X^2)=3/2를 계산해 분산 V(X)=E(X^2)-E(X)^2=1/2을 구한다",
    "decisiveStep": "V(X)=E(X^2)-{E(X)}^2 공식 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 분산",
      "l4": "확률분포표에서 분산 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
      "why": "이산확률분포표에서 분산 직접 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률분포",
            "src": "stem"
          },
          {
            "term": "이산확률변수",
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
    "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE"
  },
  {
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "CC_SERIES_HALFWAY_WIN_PROB",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "5전 3선승제 우승 확률"
    ],
    "content": "$A, B$ 두 배구팀이 $5$차전의 경기를 갖는데 먼저 $3$승을 하는 팀이 우승한다고 한다. $A$팀이 매 경기를 승리할 확률이 $\\dfrac{1}{4}$이고 $2$차전까지의 경기 결과 $A$팀이 $1$승 $1$패를 기록했을 때, $A$팀이 우승할 확률은? (단, 매 경기에 무승부는 없고 각 경기 결과는 서로 독립이다.) [4.3점]",
    "choices": [
      "$\\dfrac{3}{32}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{5}{32}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{7}{32}$"
    ],
    "answer": "③",
    "solution": "$2$차전까지 $1$승 $1$패이므로 $A$팀이 우승하려면 남은 $3, 4, 5$차전에서 $B$팀보다 먼저 $2$승을 거두어야 한다. (i) $4$차전에서 우승하는 경우($3, 4$차전 모두 승): $\\left(\\dfrac{1}{4}\\right)^2=\\dfrac{1}{16}=\\dfrac{4}{64}$ (ii) $5$차전에서 우승하는 경우($3, 4$차전 $1$승 $1$패, $5$차전 승): $\\binom{2}{1}\\left(\\dfrac{1}{4}\\right)\\left(\\dfrac{3}{4}\\right)\\cdot\\dfrac{1}{4}=\\dfrac{6}{64}$ 따라서 구하는 확률은 $\\dfrac{4}{64}+\\dfrac{6}{64}=\\dfrac{10}{64}=\\dfrac{5}{32}$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "우승 결정 시점(4차전 또는 5차전)에 따라 마지막 경기를 승리로 고정하고 앞선 경기의 승패 조합을 계산해야 한다",
    "level": "중",
    "primaryMethod": "1승 1패 상태에서 4차전 우승(4/64)과 5차전 우승(6/64)을 독립시행으로 나누어 더한다",
    "decisiveStep": "4차전 우승과 5차전 우승 경로 분리",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "5전 3선승제 우승 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "진행 중인 5전 3선승제 경기에서 우승 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q06",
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
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS"
  },
  {
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "CC_RANDOM_WALK_POS_COORD",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "수직선 이동 좌표 조건 확률"
    ],
    "content": "수직선 위를 움직이는 점 $P$가 원점 $O$에 놓여 있다. 점 $P$는 한 개의 주사위를 던져 $6$의 약수의 눈이 나오면 양의 방향으로 $2$만큼, $6$의 약수가 아닌 눈이 나오면 음의 방향으로 $1$만큼 이동한다. 주사위를 $4$번 던질 때, 점 $P$의 좌표가 양수일 확률은? [4.3점]",
    "choices": [
      "$\\dfrac{25}{27}$",
      "$\\dfrac{8}{9}$",
      "$\\dfrac{23}{27}$",
      "$\\dfrac{7}{9}$",
      "$\\dfrac{16}{27}$"
    ],
    "answer": "②",
    "solution": "$6$의 약수의 눈($1, 2, 3, 6$)이 나올 확률은 $\\dfrac{4}{6}=\\dfrac{2}{3}$이고, $4$번 중 이 눈이 나온 횟수를 $X$라 하면 $X\\sim B\\left(4, \\dfrac{2}{3}\\right)$이다. 점 $P$의 좌표는 $2X-(4-X)=3X-4$이므로 양수 조건은 $3X-4>0$, 즉 $X\\ge 2$이다. 여사건 $X=0, 1$의 확률은 $$P(X=0)+P(X=1)=\\left(\\dfrac{1}{3}\\right)^4+\\binom{4}{1}\\left(\\dfrac{2}{3}\\right)\\left(\\dfrac{1}{3}\\right)^3=\\dfrac{1+8}{81}=\\dfrac{1}{9}$$ 따라서 구하는 확률은 $1-\\dfrac{1}{9}=\\dfrac{8}{9}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "수직선 위 원점 O에서 주사위 눈의 약수 조건에 따라 이동하는 점 P의 위치 관계 도식이 필요하다.",
      "constructionSpec": {
        "kind": "DIAGRAM_v1",
        "sourceQid": "Q07"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 경우의 수·기하 배치 설명은 발문 도식/도형과 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_v1",
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이동 횟수 X에 대한 좌표 식을 세워 부등식을 푼 뒤 독립시행 확률(또는 여사건)을 계산해야 한다",
    "level": "중",
    "primaryMethod": "최종 좌표 3X-4>0에서 X>=2 조건을 얻고 여사건 X=0,1의 확률 1/9를 1에서 빼서 8/9를 구한다",
    "decisiveStep": "좌표 식 2X-(4-X)=3X-4>0 부등식 풀이",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "수직선 이동 좌표 조건 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "수직선 이동 후 양수 좌표 조건을 만족하는 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "좌표",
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
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "부등식",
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
    "hold": "",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_NORMAL_SYMMETRY_MEAN",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 곡선의 대칭성"
    ],
    "content": "확률변수 $X$가 정규분포 $N(m, \\sigma^2)$을 따르고 $P(X\\le 18)=P(X\\ge 30)$일 때, $m\\times P(X\\ge m)$의 값은? [4.3점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$14$"
    ],
    "answer": "④",
    "solution": "정규분포 곡선은 평균 $x=m$에 대하여 대칭이므로 $m=\\dfrac{18+30}{2}=24$이다. 또 $P(X\\ge m)=\\dfrac{1}{2}$이므로 $m\\times P(X\\ge m)=24\\times\\dfrac{1}{2}=12$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정규분포의 대칭성으로 두 경계값의 중점이 평균임을 파악하면 바로 계산되는 기본 문항이다",
    "level": "하",
    "primaryMethod": "정규분포의 대칭성으로 평균 m=(18+30)/2=24를 구하고 P(X>=m)=1/2을 곱해 12를 구한다",
    "decisiveStep": "P(X<=18)=P(X>=30)에서 대칭 중심 m=24 도출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 곡선의 대칭성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "정규분포의 대칭성을 이용한 모평균 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q08",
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
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_NORMAL_CDF_DIFF_STD",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준화를 이용한 확률 계산"
    ],
    "content": "확률변수 $X$가 정규분포 $N(60, 9)$를 따를 때, 함수 $F(x)=P(X\\le x)$에 대하여 제시된 표준정규분포표를 이용하여 $F(63)-F(54)$의 값을 구한 것은? [4.3점]\n\n| $z$ | $P(0\\le Z\\le z)$ |\n| ----- | ----- |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.6247$",
      "$0.6687$",
      "$0.7745$",
      "$0.8185$",
      "$0.9104$"
    ],
    "answer": "④",
    "solution": "$X\\sim N(60, 3^2)$이므로 $Z=\\dfrac{X-60}{3}$로 표준화하면 $$F(63)-F(54)=P(54\\le X\\le 63)=P(-2.0\\le Z\\le 1.0)=0.4772+0.3413=0.8185$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분산 9로부터 표준편차 3을 읽고 두 경계값을 표준화해 표의 두 확률을 더하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "F(63)-F(54)=P(54<=X<=63)을 Z=(X-60)/3으로 표준화해 P(-2<=Z<=1)=0.8185를 구한다",
    "decisiveStep": "분산 9에서 표준편차 3을 읽어 표준화",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "표준화를 이용한 확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_STANDARDIZATION",
      "why": "정규분포의 표준화와 표준정규분포표 읽기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "표준편차",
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
    "hold": "",
    "templateKey": "TPL_NORMAL_STANDARDIZATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION"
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
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-CONFIDENCE_INTERVAL",
    "conceptClusterKey": "CC_CI_LENGTH_MIN_SAMPLE_SIZE",
    "category": "통계적 추정 > 모평균의 추정",
    "tags": [
      "통계",
      "통계적 추정",
      "모평균의 추정",
      "신뢰구간 길이와 표본의 크기"
    ],
    "content": "어느 영화에 대한 관람객의 평점은 모평균이 $m$점, 모표준편차가 $4$점인 정규분포를 따른다고 한다. 모평균 $m$을 신뢰도 $95\\%$로 추정할 때, 신뢰구간의 길이가 $1.96$ 이하가 되기 위한 표본의 크기 $n$의 최솟값은? (단, $Z$가 표준정규분포를 따르는 확률변수일 때, $P(|Z|\\le 1.96)=0.95$로 계산한다.) [4.3점]",
    "choices": [
      "$16$",
      "$32$",
      "$49$",
      "$56$",
      "$64$"
    ],
    "answer": "⑤",
    "solution": "신뢰도 $95\\%$의 신뢰구간 길이는 $2\\times 1.96\\times\\dfrac{4}{\\sqrt{n}}$이므로 $$2\\times 1.96\\times\\dfrac{4}{\\sqrt{n}}\\le 1.96 \\implies \\dfrac{8}{\\sqrt{n}}\\le 1 \\implies \\sqrt{n}\\ge 8 \\implies n\\ge 64$$ 따라서 표본의 크기 $n$의 최솟값은 $64$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모평균의 추정 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "신뢰구간 길이 공식에 1.96과 모표준편차 4를 대입해 부등식을 풀면 바로 최소 표본 크기가 나온다",
    "level": "하",
    "primaryMethod": "신뢰구간 길이 부등식 2×1.96×4/sqrt(n) <= 1.96을 풀어 n>=64를 구한다",
    "decisiveStep": "신뢰구간 길이 공식 2×1.96×σ/sqrt(n) <= 1.96 설정",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모평균의 추정",
      "l4": "신뢰구간 길이와 표본의 크기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_STATISTICAL_ESTIMATION",
      "templateKey": "TPL_CONFIDENCE_INTERVAL_SAMPLE_SIZE",
      "why": "신뢰구간 길이 제한을 만족하는 최소 표본 크기 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "모표준편차",
            "src": "stem"
          },
          {
            "term": "신뢰구간",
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
            "term": "부등식",
            "src": "stem"
          },
          {
            "term": "공식",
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
    "templateKey": "TPL_CONFIDENCE_INTERVAL_SAMPLE_SIZE",
    "problemTypeKey": "PT_STATISTICAL_ESTIMATION"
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
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEP_COMPLEMENT_IDENTITIES",
    "category": "사건의 독립과 종속 > 독립사건의 성질",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립사건의 성질",
      "독립과 여사건 항등식"
    ],
    "content": "공사건이 아닌 두 사건 $A, B$가 서로 독립이고 $P(B)<1$일 때, 다음 보기 중 옳은 것만을 있는 대로 고른 것은? [4.3점]\n<보기>\nㄱ. $P(A\\mid B^c)=P(A)$\nㄴ. $P(A^c\\cup B^c)=1-P(A)P(B)$\nㄷ. $P(A\\cup B)-P(A)=P(A^c)P(B)$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $A$와 $B$가 독립이면 $A$와 $B^c$도 독립이므로 $P(A\\mid B^c)=P(A)$이다. (참) ㄴ. $P(A^c\\cup B^c)=1-P(A\\cap B)=1-P(A)P(B)$이다. (참) ㄷ. $P(A\\cup B)-P(A)=P(B)-P(A\\cap B)=P(B)(1-P(A))=P(A^c)P(B)$이다. (참) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ 모두이므로 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립사건의 성질 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립사건과 여사건의 독립성, 드모르간 법칙, 덧셈정리를 보기별로 확인하는 기본 성질 문항이다",
    "level": "중",
    "primaryMethod": "독립사건의 여사건 독립성(ㄱ), 드모르간 법칙(ㄴ), 덧셈정리(ㄷ)를 적용해 세 등식이 모두 참임을 보인다",
    "decisiveStep": "P(A∩B)=P(A)P(B)를 여사건·합사건 항등식에 대입",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립사건의 성질",
      "l4": "독립과 여사건 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "두 사건의 독립성에서 파생되는 확률 항등식 진위 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q11",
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
            "term": "판정",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "독립사건",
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
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE"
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_PDF_ABS_PIECEWISE_PROB",
    "category": "확률분포 > 연속확률변수",
    "tags": [
      "통계",
      "확률분포",
      "연속확률변수",
      "확률밀도함수의 성질과 확률"
    ],
    "content": "연속확률변수 $X$의 확률밀도함수가 $f(x)=k|x|+2k,(-1\\le x\\le 2)$일 때, 확률 $P(0\\le X\\le 1)$의 값은? (단, $k\\ne 0$이다.) [4.3점]",
    "choices": [
      "$\\dfrac{5}{17}$",
      "$\\dfrac{6}{17}$",
      "$\\dfrac{7}{17}$",
      "$\\dfrac{8}{17}$",
      "$\\dfrac{9}{17}$"
    ],
    "answer": "①",
    "solution": "확률밀도함수는 음이 아니므로 $k>0$이다.\n$f(-1)=3k$, $f(0)=2k$, $f(1)=3k$, $f(2)=4k$이다.\n구간 $[-1,0]$과 $[0,2]$에서 그래프는 각각 선분이므로 넓이는 사다리꼴 넓이로 계산한다.\n전체 넓이가 $1$이므로\n$\\dfrac{3k+2k}{2}\\cdot1+\\dfrac{2k+4k}{2}\\cdot2=1$이다.\n$\\dfrac52k+6k=\\dfrac{17}{2}k=1$에서 $k=\\dfrac2{17}$이다.\n구간 $[0,1]$ 아래의 넓이도 사다리꼴이므로\n$P(0\\le X\\le1)=\\dfrac{2k+3k}{2}\\cdot1=\\dfrac52\\cdot\\dfrac2{17}=\\dfrac5{17}$이다.\n정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연속확률변수 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "x=0에서 절댓값을 풀어 두 구간의 넓이(또는 정적분) 합을 1로 두고 k를 정한 뒤 [0,1] 확률을 구해야 한다",
    "level": "중",
    "primaryMethod": "x=0을 기준으로 [-1,0]과 [0,2] 넓이 합 (17/2)k=1에서 k=2/17을 구하고 [0,1] 넓이 5/17을 계산한다",
    "decisiveStep": "절댓값 경계 x=0 기준 전체 넓이=1 방정식 풀이",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "연속확률변수",
      "l4": "확률밀도함수의 성질과 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_CONTINUOUS_RANDOM_VARIABLE_DENSITY",
      "why": "절댓값 포함 확률밀도함수의 상수 결정 및 구간 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q12",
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
            "term": "절댓값",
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
            "term": "절댓값",
            "src": "stem"
          },
          {
            "term": "적분",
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
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_팔마고_1학기_기말_고2_확률과통계_유사/q12-solution.plan.json",
    "solutionImage": "assets/images/23_팔마고_1학기_기말_고2_확률과통계_유사/q12-solution.svg",
    "templateKey": "TPL_CONTINUOUS_RANDOM_VARIABLE_DENSITY",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "CC_COIN_SCORE_NORMAL_APPROX",
    "category": "확률분포 > 이항분포와 정규분포의 관계",
    "tags": [
      "통계",
      "확률분포",
      "이항분포와 정규분포의 관계",
      "점수 계산과 정규분포 근사"
    ],
    "content": "동전 $1$개를 던져서 앞면이 나오면 $4$점을 얻고, 뒷면이 나오면 $2$점을 잃는 게임을 하였다. 공정한 동전 $1$개를 독립적으로 $100$번 던진 후, 최종 점수가 $160$점 이상이 될 확률을 연속성 보정 없이 정규분포로 근사한 값은? [4.3점]\n\n| $z$ | $P(0\\le Z\\le z)$ |\n| ----- | ----- |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.9772$",
      "$0.8413$",
      "$0.1587$",
      "$0.0228$",
      "$0.0114$"
    ],
    "answer": "④",
    "solution": "앞면이 나온 횟수를 $X$라 하면 $X\\sim B\\left(100, \\dfrac{1}{2}\\right)$이므로 근사적으로 $N(50, 5^2)$을 따른다. 최종 점수는 $4X-2(100-X)=6X-200$이므로 $6X-200\\ge 160$에서 $X\\ge 60$이다. 표준화하면 $Z=\\dfrac{60-50}{5}=2.0$이므로 $$P(X\\ge 60)\\approx P(Z\\ge 2.0)=0.5-0.4772=0.0228$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포와 정규분포의 관계 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점수 조건을 앞면 횟수 X의 부등식으로 변환한 뒤 이항분포 B(100, 1/2)를 N(50, 5^2)로 근사해 표준화해야 한다",
    "level": "중",
    "primaryMethod": "앞면 횟수 X~B(100, 1/2)를 N(50, 5^2)로 근사하고 점수 부등식 6X-200>=160을 X>=60으로 바꾸어 Z>=2.0 확률을 구한다",
    "decisiveStep": "점수 식 6X-200>=160으로부터 X>=60 도출 및 정규근사",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포와 정규분포의 관계",
      "l4": "점수 계산과 정규분포 근사"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "동전 점수 게임의 이항분포를 정규분포로 근사해 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q13",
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
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "정규분포",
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
    "hold": "",
    "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION"
  },
  {
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "CC_BINOMIAL_NORMAL_INV_BOUND",
    "category": "확률분포 > 이항분포와 정규분포의 관계",
    "tags": [
      "통계",
      "확률분포",
      "이항분포와 정규분포의 관계",
      "확률 조건에서 경계값 역산"
    ],
    "content": "어느 고등학교 학생들을 대상으로 학교생활에 대한 만족도를 조사하였더니 전체 학생 중에서 $80\\%$가 만족한다고 응답하였다. 이 학교에서 만족할 확률이 $0.8$인 응답을 독립적으로 $400$개 얻었다고 가정한다. 이때 학교생활에 만족한다고 응답한 학생이 $324$명 이상 $k$명 이하일 확률을 연속성 보정 없이 정규분포로 근사한 값이 $0.2417$이다. 이때, 제시된 표준정규분포표를 이용하여 상수 $k$의 값을 구한 것은? [4.3점]\n\n| $z$ | $P(0\\le Z\\le z)$ |\n| ----- | ----- |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$328$",
      "$332$",
      "$336$",
      "$340$",
      "$344$"
    ],
    "answer": "②",
    "solution": "만족한다고 응답한 학생 수를 $X$라 하면 $X\\sim B(400, 0.8)$이므로 $E(X)=320$, $V(X)=64=8^2$에서 근사적으로 $N(320, 8^2)$을 따른다. $324$를 표준화하면 $Z=\\dfrac{324-320}{8}=0.5$이므로 $P(0.5\\le Z\\le z_k)=0.2417$에서 $$P(0\\le Z\\le z_k)=0.1915+0.2417=0.4332 \\implies z_k=1.5$$ 따라서 $\\dfrac{k-320}{8}=1.5$이므로 $k=332$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포와 정규분포의 관계 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포를 정규분포로 근사해 하한 324를 표준화하고 표의 누적 확률을 더해 상한 표준화 값 1.5를 찾아야 한다",
    "level": "중",
    "primaryMethod": "X~B(400, 0.8)을 N(320, 8^2)로 근사하고 P(0.5<=Z<=z_k)=0.2417에서 z_k=1.5를 읽어 k=332를 구한다",
    "decisiveStep": "표 확률 합산 0.1915+0.2417=0.4332로 상한 z=1.5 역추적",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포와 정규분포의 관계",
      "l4": "확률 조건에서 경계값 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "이항분포의 정규근사 확률로부터 상한값 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "상수",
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
            "term": "정규분포",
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
    "hold": "",
    "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION"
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
    "subUnitKey": "H15-PS-06-CONFIDENCE_INTERVAL",
    "conceptClusterKey": "CC_CI_RADIUS_TO_CONF_LEVEL",
    "category": "통계적 추정 > 모평균의 추정",
    "tags": [
      "통계",
      "통계적 추정",
      "모평균의 추정",
      "신뢰구간에서 신뢰도 역산"
    ],
    "content": "정규분포 $N(m, 4)$를 따르는 모집단에서 표본 $100$개를 임의추출하여 표본평균을 측정하였더니 $20$이었다. 모평균 $m$에 대한 신뢰도 $\\alpha\\%$의 신뢰구간이 $19.7\\le m\\le 20.3$일 때, 제시된 표준정규분포표를 이용하여 상수 $\\alpha$의 값을 구한 것은? [4.7점]\n\n| $z$ | $P(0\\le Z\\le z)$ |\n| ----- | ----- |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$68.26$",
      "$77.45$",
      "$81.85$",
      "$86.64$",
      "$95.44$"
    ],
    "answer": "④",
    "solution": "모표준편차 $\\sigma=2$, 표본 크기 $n=100$이므로 $\\dfrac{\\sigma}{\\sqrt{n}}=\\dfrac{2}{10}=0.2$이다. 신뢰구간 $19.7\\le m\\le 20.3$의 반지름이 $0.3$이므로 신뢰상수 $k$에 대해 $k\\cdot 0.2=0.3$, 즉 $k=1.5$이다. 따라서 신뢰도는 $P(|Z|\\le 1.5)=2\\times 0.4332=0.8664$이므로 $\\alpha=86.64$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모평균의 추정 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "신뢰구간의 반지름으로 신뢰상수 k=1.5를 구한 뒤 표준정규분포표 확률을 2배해 백분율로 환산해야 한다",
    "level": "중",
    "primaryMethod": "신뢰구간 반지름 0.3 = k(2/10)에서 신뢰상수 k=1.5를 구하고 2P(0<=Z<=1.5)=86.64%를 구한다",
    "decisiveStep": "분산 4에서 σ=2 확인 후 오차한계 0.3=k·0.2로 k=1.5 산출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모평균의 추정",
      "l4": "신뢰구간에서 신뢰도 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_STATISTICAL_ESTIMATION",
      "templateKey": "TPL_POPULATION_MEAN_ESTIMATION",
      "why": "주어진 신뢰구간 반지름으로부터 신뢰도 백분율 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q15",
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
            "term": "신뢰구간",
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
    "hold": "",
    "templateKey": "TPL_CONFIDENCE_INTERVAL_SAMPLE_SIZE",
    "problemTypeKey": "PT_STATISTICAL_ESTIMATION"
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
    "conceptClusterKey": "CC_TOP_PERCENT_STD_DEV_CUTOFF",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "상위 백분율과 표준편차·점수 구하기"
    ],
    "content": "어느 자격시험에 응시한 수험생의 점수는 정규분포 $N(60, \\sigma^2)$을 따른다고 한다. 이 자격시험에서 상위 $15\\%$에 해당하는 점수가 $65.2$점일 때, 상위 $10\\%$에 해당하는 점수를 $x$라 하자. $\\sigma+x$의 값은? (단, $Z$가 표준정규분포를 따르는 확률변수일 때, $P(0\\le Z\\le 1.04)=0.35$, $P(0\\le Z\\le 1.28)=0.4$로 계산한다.) [4.7점]",
    "choices": [
      "$69.2$",
      "$70.3$",
      "$70.9$",
      "$71.2$",
      "$71.4$"
    ],
    "answer": "⑤",
    "solution": "상위 $15\\%$이면 평균에서 해당 점수까지의 확률이 $0.5-0.15=0.35$이므로 표준화 값은 $1.04$이다. $$\\dfrac{65.2-60}{\\sigma}=1.04 \\implies \\sigma=5$$ 상위 $10\\%$이면 평균에서 $x$까지의 확률이 $0.4$이므로 표준화 값은 $1.28$이다. $$\\dfrac{x-60}{5}=1.28 \\implies x=66.4$$ 따라서 $\\sigma+x=5+66.4=71.4$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상위 비율을 평균 기준 누적확률로 바꾸어 두 번의 표준화 방정식을 순차적으로 풀어야 한다",
    "level": "중",
    "primaryMethod": "상위 15%(z=1.04)로 σ=5를 구한 뒤 상위 10%(z=1.28)로 커트라인 점수 x=66.4를 구해 합 71.4를 계산한다",
    "decisiveStep": "상위 비율을 0.5-비율로 바꾸어 대응 z값(1.04, 1.28) 매칭",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "상위 백분율과 표준편차·점수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_STANDARDIZATION",
      "why": "상위 백분율 조건 두 개를 표준화해 모표준편차와 점수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q16",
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
    "hold": "",
    "templateKey": "TPL_NORMAL_STANDARDIZATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "CC_MOVING_MEAN_NORMAL_MAX_PROB",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "모평균 변화에 따른 구간 확률 성질"
    ],
    "content": "연속확률변수 $X$가 정규분포 $N(k, 4^2)$을 따를 때, 함수 $f(k)=P(0\\le X\\le 12)$에 대한 설명으로 옳은 것만을 보기에서 있는 대로 고른 것은? [4.7점]\n<보기>\nㄱ. $f(0)=f(12)$\nㄴ. 임의의 실수 $k$에 대하여 $f(k)=f(6-k)$이다.\nㄷ. 함수 $f(k)$는 $k=6$일 때 최댓값을 갖는다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ"
    ],
    "answer": "③",
    "solution": "정규분포 $N(k, 4^2)$의 확률밀도함수는 $x=k$에 대하여 대칭이고, 구간 $[0, 12]$의 중점은 $6$이다. ㄱ. $f(0)=P\\left(0\\le Z\\le 3\\right)$이고 $f(12)=P\\left(-3\\le Z\\le 0\\right)$이므로 $f(0)=f(12)$이다. (참) ㄴ. 대칭 중심이 $k=6$이므로 $f(k)=f(12-k)$가 성립하며, $f(k)=f(6-k)$는 일반적으로 성립하지 않는다. (거짓) ㄷ. 표준화한 구간의 길이는 $3$이고, 중심의 원점까지 거리를 $s=|(6-k)/4|$라 하자.\n대칭에 의해 이 구간을 $[s-1.5,s+1.5]$로 생각할 수 있다.\n오른쪽으로 작은 길이 $\\delta>0$만큼 옮기면 $[s-1.5,s-1.5+\\delta]$의 넓이가 빠지고 $[s+1.5,s+1.5+\\delta]$의 넓이가 더해진다.\n$0\\le u\\le\\delta$에서 $|s-1.5+u|\\le|s+1.5+u|$이므로 빠지는 쪽의 정규곡선 높이가 더 크다.\n$s+u>0$에서는 엄격히 크므로 같은 폭의 구간은 중심이 멀어질수록 넓이가 작아진다.\n따라서 $s=0$, 즉 $k=6$일 때 $P(-1.5\\le Z\\le1.5)$로 최댓값을 갖는다. (참) 따라서 옳은 것은 ㄱ, ㄷ이므로 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모평균 k가 변할 때 고정 구간 [0, 12]에 들어갈 확률의 대칭 중심이 6임을 파악해 6-k와 12-k를 구별해야 한다",
    "level": "중",
    "primaryMethod": "고정 구간 [0,12]의 중심 6과 평균 k의 거리 |k-6|에 따라 대칭성 f(k)=f(12-k)와 최댓값 위치 k=6을 판정한다",
    "decisiveStep": "구간 [0, 12] 중심 6에 대한 대칭식 f(k)=f(12-k) 파악",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "모평균 변화에 따른 구간 확률 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "모평균 k에 따른 고정 구간 정규확률 함수의 대칭성과 최댓값 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "함수",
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
          },
          {
            "term": "표준화",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "conceptClusterKey": "CC_SUM_OF_FOUR_NORMAL_DEFECT",
    "category": "통계적 추정 > 표본평균의 분포",
    "tags": [
      "통계",
      "통계적 추정",
      "표본평균의 분포",
      "표본합의 정규분포와 불량 판정"
    ],
    "content": "어느 공장에서 생산하는 비누 한 개의 무게는 평균이 $50\\,\\mathrm{g}$이고 표준편차가 $5\\,\\mathrm{g}$인 정규분포를 따른다고 한다. 이 공장에서 판매하는 비누 한 상자에는 이 공장에서 임의추출한 비누 $4$개가 들어 있고 무게의 합이 $x\\,\\mathrm{g}$ 미만이면 불량품으로 판정한다고 한다. 이 공장에서 판매하는 비누 상자 $1$개를 임의로 선택할 때, 선택한 한 상자가 불량품으로 판정될 확률이 $0.0668$이다. 제시된 표준정규분포표를 이용하여 $x$의 값을 구한 것은? (단, 비누 상자의 무게는 고려하지 않는다.) [4.7점]\n\n| $z$ | $P(0\\le Z\\le z)$ |\n| ----- | ----- |\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$185$",
      "$190$",
      "$195$",
      "$200$",
      "$215$"
    ],
    "answer": "①",
    "solution": "비누 $4$개의 무게의 합을 $S=X_1+X_2+X_3+X_4$라 하면 $E(S)=4\\cdot 50=200$, $V(S)=4\\cdot 5^2=100=10^2$이므로 $S\\sim N(200, 10^2)$이다. $P(S<x)=0.0668$에서 $P(0\\le Z\\le 1.5)=0.4332$이므로 $x$의 표준화 값은 $-1.5$이다. 따라서 $\\dfrac{x-200}{10}=-1.5$에서 $x=185$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "표본평균의 분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "4개 무게의 합 S의 표준편차가 4×5가 아니라 √4×5=10임을 정확히 구한 뒤 왼쪽 꼬리 확률로 표준화해야 한다",
    "level": "중",
    "primaryMethod": "4개 무게의 합 S~N(200, 10^2) 분포를 구하고 왼쪽 꼬리확률 0.0668에 대응하는 z=-1.5로 x=185를 구한다",
    "decisiveStep": "표본합 분산 V(S)=4σ^2=10^2 계산 및 표준화 z=-1.5",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "표본평균의 분포",
      "l4": "표본합의 정규분포와 불량 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "독립 추출된 4개 확률변수의 합의 분포와 꼬리 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q18",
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
    "hold": "",
    "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
    "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "CC_TWO_SAMPLE_MEANS_EQUAL_TAIL",
    "category": "통계적 추정 > 표본평균의 분포",
    "tags": [
      "통계",
      "통계적 추정",
      "표본평균의 분포",
      "두 표본평균 확률 비교"
    ],
    "content": "어느 농장에서 수확한 사과의 무게는 정규분포 $N(4m, 12^2)$을 따르고, 배의 무게는 정규분포 $N(m, 8^2)$을 따른다고 한다. 이 농장에서 수확한 사과와 배 중에서 임의로 $16$개씩 택할 때, 택한 사과 $16$개의 평균 무게가 $k$ 이상일 확률과 배 $16$개의 평균 무게가 $k$ 이하일 확률이 같다. 이때 $\\dfrac{k}{m}$의 값은? (단, $m, k$는 $0$보다 큰 실수이다.) [4.7점]",
    "choices": [
      "$\\dfrac{11}{5}$",
      "$\\dfrac{12}{5}$",
      "$\\dfrac{13}{5}$",
      "$\\dfrac{14}{5}$",
      "$3$"
    ],
    "answer": "①",
    "solution": "사과 $16$개의 표본평균을 $\\bar{X}$, 배 $16$개의 표본평균을 $\\bar{Y}$라 하면 $$\\bar{X}\\sim N\\left(4m, \\left(\\dfrac{12}{4}\\right)^2\\right)=N(4m, 3^2), \\qquad \\bar{Y}\\sim N\\left(m, \\left(\\dfrac{8}{4}\\right)^2\\right)=N(m, 2^2)$$ $P(\\bar{X}\\ge k)=P(\\bar{Y}\\le k)$이므로 두 경계값의 표준화 값의 합이 $0$이다. $$\\dfrac{k-4m}{3}+\\dfrac{k-m}{2}=0 \\implies 2(k-4m)+3(k-m)=0 \\implies 5k=11m \\implies \\dfrac{k}{m}=\\dfrac{11}{5}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "표본평균의 분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 표본평균의 표준편차를 √16으로 나누어 구한 뒤 오른쪽·왼쪽 꼬리 확률이 같을 때 표준화 값의 부호가 반대임을 이용해야 한다",
    "level": "중",
    "primaryMethod": "두 표본평균 Xbar~N(4m, 3^2), Ybar~N(m, 2^2)의 표준화 값 합이 0이라는 식 (k-4m)/3+(k-m)/2=0을 푼다",
    "decisiveStep": "P(Xbar>=k)=P(Ybar<=k)를 두 표준화 z값의 합=0으로 전환",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "표본평균의 분포",
      "l4": "두 표본평균 확률 비교"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "두 정규 모집단에서 추출한 표본평균들의 꼬리 확률 일치 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q19",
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
            "term": "표준화",
            "src": "stem"
          },
          {
            "term": "일차방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem"
          },
          {
            "term": "실수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
    "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 3,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_FIRST_EVEN_CARD_PMF",
    "category": "확률분포 > 이산확률변수의 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 확률분포",
      "비복원 추출 확률분포표"
    ],
    "content": "한 쪽 면에만 $1, 2, 3, 4, 5$의 숫자가 하나씩 적혀 있는 $5$장의 카드가 숫자가 보이지 않도록 놓여 있다. 이 $5$장의 카드에서 임의로 한 장씩 카드를 뒤집어 카드에 적힌 수를 확인할 때, 처음으로 짝수가 적혀 있는 카드를 뒤집을 때까지 뒤집은 카드의 총 개수를 확률변수 $X$라 하자. 아래 확률분포표에 제시된 $b, c$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, 뒤집은 카드는 다시 뒤집지 않는다.) [3점]\n\n| $X$ | $1$ | $2$ | $3$ | $4$ | 합계 |\n| ----- | ----- | ----- | ----- | ----- | ----- |\n| $P(X=x)$ | $a$ | $b$ | $c$ | $d$ | $1$ |",
    "choices": [],
    "answer": "$b=\\dfrac{3}{10}$, $c=\\dfrac{1}{5}$",
    "solution": "홀수 카드는 $1, 3, 5$의 $3$장, 짝수 카드는 $2, 4$의 $2$장이다. $X=2$는 첫 번째에 홀수, 두 번째에 짝수를 뒤집는 사건이므로 $$b=\\dfrac{3}{5}\\times\\dfrac{2}{4}=\\dfrac{3}{10}$$ $X=3$은 첫 번째와 두 번째에 홀수, 세 번째에 짝수를 뒤집는 사건이므로 $$c=\\dfrac{3}{5}\\times\\dfrac{2}{4}\\times\\dfrac{2}{3}=\\dfrac{1}{5}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 확률분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "비복원 추출에서 처음으로 짝수가 나오는 순서별 확률을 곱셈정리로 구해 표를 채우는 기본 서술형 문항이다",
    "level": "중",
    "primaryMethod": "홀수 3장·짝수 2장 비복원 추출에서 첫 짝수가 2번째, 3번째에 나올 확률 b=3/10, c=1/5를 계산한다",
    "decisiveStep": "비복원 조건에 따른 분모·분자 감소 곱셈정리 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 확률분포",
      "l4": "비복원 추출 확률분포표"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
      "why": "비복원 추출 시행 횟수 확률변수의 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이산확률변수",
            "src": "stem"
          },
          {
            "term": "확률분포",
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
    "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_FIRST_EVEN_CARD_VARIANCE",
    "category": "확률분포 > 이산확률변수의 분산",
    "tags": [
      "통계",
      "확률분포",
      "이산확률변수의 분산",
      "확률분포표를 이용한 분산 서술"
    ],
    "content": "앞 문항(Q20)의 확률변수 $X$에 대하여 분산 $V(X)$의 값을 구하고, 그 풀이 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$1$",
    "solution": "$a=P(X=1)=\\dfrac{2}{5}$, $b=\\dfrac{3}{10}$, $c=\\dfrac{1}{5}$, $d=P(X=4)=1-\\left(\\dfrac{2}{5}+\\dfrac{3}{10}+\\dfrac{1}{5}\\right)=\\dfrac{1}{10}$이다. $$\\begin{aligned} E(X) &= 1\\cdot\\dfrac{4}{10}+2\\cdot\\dfrac{3}{10}+3\\cdot\\dfrac{2}{10}+4\\cdot\\dfrac{1}{10}=\\dfrac{20}{10}=2 \\\\ E(X^2) &= 1^2\\cdot\\dfrac{4}{10}+2^2\\cdot\\dfrac{3}{10}+3^2\\cdot\\dfrac{2}{10}+4^2\\cdot\\dfrac{1}{10}=\\dfrac{4+12+18+16}{10}=5 \\end{aligned}$$ 따라서 $V(X)=E(X^2)-{E(X)}^2=5-2^2=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이산확률변수의 분산 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "앞 문항의 확률분포표를 완성해 평균과 제곱의 평균을 계산하고 분산 공식에 대입하는 기본 서술형 문항이다",
    "level": "중",
    "primaryMethod": "완성된 확률분포표에서 E(X)=2와 E(X^2)=5를 구해 V(X)=5-2^2=1을 계산한다",
    "decisiveStep": "a, d까지 확정 후 E(X)와 E(X^2) 계산",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이산확률변수의 분산",
      "l4": "확률분포표를 이용한 분산 서술"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
      "why": "확률분포표 완성 후 평균과 분산 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q21",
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
    "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_RECURRENCE_PMF_SUM_ONE",
    "category": "확률분포 > 확률질량함수의 성질",
    "tags": [
      "통계",
      "확률분포",
      "확률질량함수의 성질",
      "점화식과 확률의 총합"
    ],
    "content": "확률변수 $X$의 확률질량함수가 $P(X=x)=p_x,(x=1, 2, 3, 4)$이고 $p_{x+1}-p_x=\\dfrac{x}{20},(x=1, 2, 3)$을 만족한다. $P(X=1)=p_1$의 값을 구하고, 그 풀이 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$\\dfrac{1}{8}$",
    "solution": "주어진 점화식에서 각 확률을 $p_1$으로 나타내면 $$p_2=p_1+\\dfrac{1}{20}, \\quad p_3=p_2+\\dfrac{2}{20}=p_1+\\dfrac{3}{20}, \\quad p_4=p_3+\\dfrac{3}{20}=p_1+\\dfrac{6}{20}$$ 확률의 총합이 $1$이므로 $$p_1+\\left(p_1+\\dfrac{1}{20}\\right)+\\left(p_1+\\dfrac{3}{20}\\right)+\\left(p_1+\\dfrac{6}{20}\\right)=4p_1+\\dfrac{10}{20}=1$$ $4p_1=\\dfrac{1}{2}$이므로 $p_1=\\dfrac{1}{8}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률질량함수의 성질 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점화식을 차례로 적용해 p2, p3, p4를 p1의 식으로 바꾸고 전체 합 1 조건으로 일차방정식을 푸는 서술형 문항이다",
    "level": "중",
    "primaryMethod": "점화식 p_{x+1}-p_x=x/20으로 p2, p3, p4를 p1으로 나타내고 총합 4p1+1/2=1에서 p1=1/8을 구한다",
    "decisiveStep": "모든 확률을 p1으로 표현 후 확률 총합=1 방정식 풀이",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "확률질량함수의 성질",
      "l4": "점화식과 확률의 총합"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
      "why": "점화식으로 주어진 확률질량함수의 초기 확률 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "확률질량함수",
            "src": "stem"
          },
          {
            "term": "이산확률변수",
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
            "term": "대입",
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
    "hold": "",
    "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION"
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 3,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "CC_DISCRETE_QUAD_INEQ_PROB",
    "category": "확률분포 > 확률질량함수의 성질",
    "tags": [
      "통계",
      "확률분포",
      "확률질량함수의 성질",
      "부등식 사건의 확률 계산"
    ],
    "content": "앞 문항(Q22)의 확률변수 $X$에 대하여 $P(X^2-5X+6\\le 0)$의 값을 구하고, 그 풀이 과정을 서술하시오. [3점]",
    "choices": [],
    "answer": "$\\dfrac{9}{20}$",
    "solution": "$X^2-5X+6=(X-2)(X-3)\\le 0$에서 $2\\le X\\le 3$이다. $p_1=\\dfrac{1}{8}$이므로 $p_2=\\dfrac{1}{8}+\\dfrac{1}{20}$, $p_3=\\dfrac{1}{8}+\\dfrac{3}{20}$이다. 따라서 구하는 확률은 $$P(2\\le X\\le 3)=p_2+p_3=\\left(\\dfrac{1}{8}+\\dfrac{1}{20}\\right)+\\left(\\dfrac{1}{8}+\\dfrac{3}{20}\\right)=\\dfrac{1}{4}+\\dfrac{1}{5}=\\dfrac{9}{20}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률질량함수의 성질 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차부등식을 풀어 해당하는 이산확률변수 값 X=2, 3을 찾고 각 확률을 더하는 기본 서술형 문항이다",
    "level": "중",
    "primaryMethod": "이차부등식 (X-2)(X-3)<=0을 만족하는 X=2, 3의 확률 p2+p3=9/20을 계산한다",
    "decisiveStep": "부등식 해 2<=X<=3과 이산값 X=2, 3 대응",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "확률질량함수의 성질",
      "l4": "부등식 사건의 확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
      "why": "이차부등식으로 주어진 이산확률변수 사건의 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이산확률변수",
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
    "hold": "",
    "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION"
  },
  {
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 3.5,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-CONFIDENCE_INTERVAL",
    "conceptClusterKey": "CC_CI_LEN_TO_SAMPLE_MEAN_SD",
    "category": "통계적 추정 > 모평균의 추정",
    "tags": [
      "통계",
      "통계적 추정",
      "모평균의 추정",
      "신뢰구간의 길이와 표본평균의 표준편차"
    ],
    "content": "정규분포 $N(m, \\sigma^2)$을 따르는 모집단에서 크기가 $n$인 표본을 임의추출하여 그 표본평균을 $\\bar{X}$라 하자. 모평균 $m$의 신뢰도 $95\\%$의 신뢰구간을 $a\\le m\\le b$라 할 때, $b-a=15.68$이다. 제시된 표준정규분포표를 이용하여 표본평균의 표준편차 $\\sigma(\\bar{X})$의 값을 구하고, 그 풀이 과정을 서술하시오. (단, $Z$가 표준정규분포를 따르는 확률변수일 때 $P(0\\le Z\\le 1.96)=0.4750$, $P(0\\le Z\\le 2.0)=0.4772$로 계산한다.) [3.5점]\n\n| $z$ | $P(0\\le Z\\le z)$ |\n| ----- | ----- |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $1.96$ | $0.4750$ |\n| $2.0$ | $0.4772$ |",
    "choices": [],
    "answer": "$4$",
    "solution": "신뢰도 $95\\%$에 해당하는 신뢰상수는 $2P(0\\le Z\\le 1.96)=0.95$에서 $1.96$이다. 모평균 $m$의 $95\\%$ 신뢰구간의 길이는 $2\\times 1.96\\times\\dfrac{\\sigma}{\\sqrt{n}}=2\\times 1.96\\times\\sigma(\\bar{X})$이므로 $$3.92\\,\\sigma(\\bar{X})=15.68 \\implies \\sigma(\\bar{X})=\\dfrac{15.68}{3.92}=4$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모평균의 추정 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "신뢰도 95% 신뢰상수 1.96을 표에서 확인하고 신뢰구간 길이 공식에 대입해 σ(Xbar)를 구하는 기본 서술형 문항이다",
    "level": "중",
    "primaryMethod": "95% 신뢰구간 길이 공식 2×1.96×σ(Xbar)=15.68을 풀어 표본평균의 표준편차 4를 구한다",
    "decisiveStep": "σ/sqrt(n) = σ(Xbar) 치환 및 길이 공식 대입",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모평균의 추정",
      "l4": "신뢰구간의 길이와 표본평균의 표준편차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_STATISTICAL_ESTIMATION",
      "templateKey": "TPL_CONFIDENCE_INTERVAL_SAMPLE_SIZE",
      "why": "신뢰구간 길이에서 표본평균의 표준편차 직접 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_팔마고_1학기_기말_고2_확률과통계_유사_Q24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "정규분포",
            "src": "stem"
          },
          {
            "term": "신뢰구간",
            "src": "stem"
          },
          {
            "term": "표본평균",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "표준편차",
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
    "hold": "",
    "templateKey": "TPL_CONFIDENCE_INTERVAL_SAMPLE_SIZE",
    "problemTypeKey": "PT_STATISTICAL_ESTIMATION"
  }
];
