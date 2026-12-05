/* 2023학년도 매산고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "23_매산고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "23_매산고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_매산고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/23_매산고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 20,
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENT_INTERSECTION_DIRECT",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립사건의 확률"
    ],
    "content": "두 사건 $A, B$가 서로 독립이고 $P(A)=0.6$, $P(B)=0.4$일 때, $P(A\\cap B)$의 값은? [3.7점]",
    "choices": [
      "$0.16$",
      "$0.18$",
      "$0.20$",
      "$0.24$",
      "$0.30$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} P(A\\cap B) &= P(A)P(B) = 0.6\\times 0.4 = 0.24 \\end{aligned}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "서로 독립인 두 사건의 확률을 바로 곱하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "독립사건의 곱셈 공식 P(A∩B)=P(A)P(B)에 0.6과 0.4를 대입해 0.24를 구한다",
    "decisiveStep": "P(A∩B) = 0.6 × 0.4 = 0.24 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립사건의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립사건 교집합 확률 직접 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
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
            "term": "교집합",
            "src": "stem"
          },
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_MEAN_VAR_PRODUCT",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "확률변수 $X$가 이항분포 $B\\left(150, \\dfrac{1}{5}\\right)$을 따를 때, $X$의 평균 $E(X)$와 분산 $V(X)$에 대하여 $E(X)\\times V(X)$의 값은? [3.8점]",
    "choices": [
      "$680$",
      "$720$",
      "$740$",
      "$750$",
      "$780$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} E(X) &= 150\\times\\dfrac{1}{5} = 30 \\\\ V(X) &= 150\\times\\dfrac{1}{5}\\times\\dfrac{4}{5} = 24 \\\\ \\therefore E(X)\\times V(X) &= 30\\times 24 = 720 \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포의 평균과 분산 공식에 n=150, p=1/5를 대입해 곱하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "이항분포 B(150, 1/5)의 평균 np=30과 분산 np(1-p)=24를 구해 곱 720을 계산한다",
    "decisiveStep": "E(X)=30, V(X)=24 산출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "평균·분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포 평균과 분산 공식 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q02",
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
    "id": 3,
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_NORMAL_SYMMETRY_MEAN",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "확률변수 $X$가 정규분포 $N(m, \\sigma^2)$을 따를 때, $P(X\\le 8)=P(X\\ge 20)$을 만족하는 $m$의 값은? [3.8점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} \\text{정규분포 곡선의 대칭성: } & m = \\dfrac{8+20}{2} = 14 \\end{aligned}$$ 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "정규분포 곡선의 대칭축이 평균 m임을 이용해 두 경계의 평균을 구하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "정규분포의 평균 m에 대한 좌우 대칭성으로 m=(8+20)/2=14를 구한다",
    "decisiveStep": "양 끝 꼬리 확률이 같으므로 두 경계 8, 20의 중점이 평균 m임을 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "정규분포 밀도함수 대칭성으로 평균 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률변수",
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
            "term": "공식",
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
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "CC_SAMPLE_MEAN_MOMENTS_FIND_N",
    "category": "통계적 추정 > 모집단과 표본",
    "tags": [
      "통계",
      "통계적 추정",
      "모집단과 표본",
      "표본평균"
    ],
    "content": "모평균이 $m$, 모표준편차가 $4$인 모집단에서 크기가 $n$인 표본을 임의추출할 때, $E(\\overline{X})=18$, $\\sigma(\\overline{X})=\\dfrac{1}{2}$이다. 이때 $m+n$의 값은? [3.9점]",
    "choices": [
      "$82$",
      "$84$",
      "$86$",
      "$88$",
      "$90$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} E(\\overline{X}) &= m = 18 \\\\ \\sigma(\\overline{X}) &= \\dfrac{4}{\\sqrt{n}} = \\dfrac{1}{2} \\implies \\sqrt{n} = 8 \\implies n = 64 \\\\ \\therefore m+n &= 18+64 = 82 \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본평균의 평균 및 표준편차 공식으로 모평균과 표본 크기를 바로 구하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "표본평균의 기댓값 E(X̄)=m=18과 표준편차 4/√n=1/2에서 n=64를 구해 합 82를 얻는다",
    "decisiveStep": "σ(X̄) = σ/√n = 4/√n = 1/2에서 표본 크기 n=64 계산",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모집단과 표본",
      "l4": "표본평균"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "표본평균의 기댓값과 표준편차 공식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본평균",
            "src": "stem"
          },
          {
            "term": "모표준편차",
            "src": "stem"
          },
          {
            "term": "기댓값",
            "src": "stem"
          },
          {
            "term": "표준편차",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "표본의크기",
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "conceptClusterKey": "CC_REDUCED_SPACE_TWO_DICE",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "한 개의 주사위를 두 번 던진다. $3$의 눈이 한 번도 나오지 않았을 때, 나온 두 눈의 수의 합이 $5$의 배수가 될 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{3}{25}$",
      "$\\dfrac{4}{25}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{6}{25}$",
      "$\\dfrac{7}{25}$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} &3\\text{의 눈이 나오지 않은 표본공간: } {1,2,4,5,6}\\times{1,2,4,5,6};(25\\text{가지}) \\\\ &\\text{합이 5의 배수(5 또는 10): } (1,4),(4,1),(4,6),(5,5),(6,4);(5\\text{가지}) \\\\ &\\therefore P = \\dfrac{5}{25} = \\dfrac{1}{5} \\end{aligned}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "3을 제외한 25가지 표본공간에서 합이 5의 배수인 순서쌍만 정확히 골라내야 한다",
    "level": "중",
    "primaryMethod": "3이 제외된 5×5=25개 순서쌍에서 합이 5 또는 10인 5개 순서쌍의 비율 1/5을 구한다",
    "decisiveStep": "표본공간을 {1,2,4,5,6}^2 (25가지)로 축소해 합 5, 10 열거",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "축소 표본공간에서의 조건부확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "배수",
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
            "term": "원소나열법",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "제외",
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
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "conceptClusterKey": "CC_DISCRETE_STD_EQ_MEAN",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "이산확률변수 $X$의 확률분포를 표로 나타내면 다음과 같다.\n\n\n| $X$ | $0$ | $a$ | $4$ | 계 |\n| :---: | :---: | :---: | :---: | :---: |\n| $P(X=x)$ | $\\dfrac{1}{4}$ | $\\dfrac{1}{2}$ | $b$ | $1$ |\n\n\n$\\sigma(X)=E(X)$일 때, $E(X^2)-E(X)$의 값은? (단, $0<a<4$) [4.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} &\\dfrac{1}{4}+\\dfrac{1}{2}+b = 1 \\implies b = \\dfrac{1}{4} \\\\ &E(X) = \\dfrac{a}{2}+4\\cdot\\dfrac{1}{4} = \\dfrac{a+2}{2}, \\quad E(X^2) = \\dfrac{a^2}{2}+16\\cdot\\dfrac{1}{4} = \\dfrac{a^2+8}{2} \\\\ &\\sigma(X)=E(X) \\implies V(X)=E(X)^2 \\implies E(X^2)=2E(X)^2 \\\\ &\\dfrac{a^2+8}{2} = \\dfrac{(a+2)^2}{2} \\implies 4a = 4 \\implies a = 1 \\\\ &E(X)=\\dfrac{3}{2},; E(X^2)=\\dfrac{9}{2} \\implies E(X^2)-E(X) = 3 \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기댓값과 분산 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표에서 b를 구한 뒤 표준편차=평균 조건을 제곱평균 관계식 E(X^2)=2E(X)^2으로 풀어 미지수 a를 결정해야 한다",
    "level": "중",
    "primaryMethod": "확률 합=1로 b=1/4을 구하고 σ(X)=E(X)를 E(X^2)=2E(X)^2으로 변형해 a=1, E(X^2)-E(X)=3을 구한다",
    "decisiveStep": "V(X)=E(X^2)-E(X)^2=E(X)^2에서 E(X^2)=2E(X)^2 방정식 수립",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "기댓값과 분산",
      "l4": "분산·표준편차"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EXPECTATION_VARIANCE",
      "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
      "why": "이산확률변수 평균·표준편차 일치 방정식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률분포표",
            "src": "stem"
          },
          {
            "term": "기댓값",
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
            "term": "일차방정식",
            "src": "stem"
          },
          {
            "term": "공식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "구간",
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
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENT_CONDITIONAL_UNION",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립사건의 확률"
    ],
    "content": "두 사건 $A$와 $B$가 서로 독립이고 $P(A\\cup B)=\\dfrac{5}{8}$, $P(A\\mid B)+P(A\\mid B^C)=\\dfrac{1}{2}$일 때, $P(B^C)$의 값은? [4.3점]",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} &A, B\\text{ 독립} \\implies P(A\\mid B)=P(A\\mid B^C)=P(A) \\\\ &2P(A) = \\dfrac{1}{2} \\implies P(A) = \\dfrac{1}{4} \\\\ &P(A\\cup B) = P(A)+P(B)-P(A)P(B) = \\dfrac{1}{4}+\\dfrac{3}{4}P(B) = \\dfrac{5}{8} \\\\ &\\dfrac{3}{4}P(B) = \\dfrac{3}{8} \\implies P(B) = \\dfrac{1}{2} \\implies P(B^C) = \\dfrac{1}{2} \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립일 때 조건부확률 두 항이 모두 P(A)와 같음을 이용해 P(A)를 먼저 구하고 덧셈정리에 대입해야 한다",
    "level": "중",
    "primaryMethod": "독립성에 의해 P(A|B)=P(A|B^C)=P(A)=1/4을 구한 뒤 합사건 식에 대입해 P(B)=1/2, P(B^C)=1/2를 얻는다",
    "decisiveStep": "P(A|B)+P(A|B^C)=2P(A)와 P(A∪B)=P(A)+P(B)-P(A)P(B) 연립",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립사건의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립사건 조건부확률과 합사건 연립"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "합집합",
            "src": "stem"
          },
          {
            "term": "조건부확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "여집합",
            "src": "stem"
          },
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
            "term": "확률의덧셈정리",
            "src": "stem"
          },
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_TWO_BINOMIAL_VARIANCE_INEQUALITY",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "한 개의 주사위를 $36$번 던질 때, $3$의 배수의 눈이 나오는 횟수를 $X$라 하고, 한 개의 동전을 $n$번 던질 때 앞면이 나오는 횟수를 확률변수 $Y$라 하자. $Y$의 분산이 $X$의 분산보다 작게 되도록 하는 자연수 $n$의 최댓값을 구하면? [4.4점]",
    "choices": [
      "$31$",
      "$30$",
      "$32$",
      "$33$",
      "$34$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} X &\\sim B\\left(36, \\dfrac{1}{3}\\right) \\implies V(X) = 36\\times\\dfrac{1}{3}\\times\\dfrac{2}{3} = 8 \\\\ Y &\\sim B\\left(n, \\dfrac{1}{2}\\right) \\implies V(Y) = \\dfrac{n}{4} \\\\ \\dfrac{n}{4} &< 8 \\implies n < 32 \\implies \\max n = 31 \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이항분포의 분산을 각각 구해 엄격 부등식 n/4<8을 만족하는 최대 자연수를 찾아야 한다",
    "level": "중",
    "primaryMethod": "B(36, 1/3)의 분산 V(X)=8과 B(n, 1/2)의 분산 n/4의 부등식 n/4<8에서 최대 자연수 n=31을 구한다",
    "decisiveStep": "n/4 < 8 엄격 부등식에서 n=31 결정",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "평균·분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "두 이항분포의 분산 대소 비교 부등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "배수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "최댓값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "일차부등식",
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
    "conceptClusterKey": "CC_NORMAL_INVERSE_QUANTILE_MEAN",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "확률변수 $X$가 평균이 $m$이고 표준편차가 $4$인 정규분포를 따르고, $P(X\\le 52)=0.2420$일 때, $m$의 값을 아래의 표준정규분포표를 이용하여 구한 것은? [4.4점]\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n| :---: | :---: |\n| $0.5$ | $0.1915$ |\n| $0.6$ | $0.2257$ |\n| $0.7$ | $0.2580$ |\n| $0.8$ | $0.2881$ |",
    "choices": [
      "$53.2$",
      "$54.0$",
      "$54.4$",
      "$54.8$",
      "$55.2$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} P(0\\le Z\\le 0.7) &= 0.2580 \\implies P(Z\\le -0.7) = 0.5-0.2580 = 0.2420 \\\\ \\dfrac{52-m}{4} &= -0.7 \\implies 52-m = -2.8 \\implies m = 54.8 \\end{aligned}$$ 따라서 정답은 ④이다.",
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
    "difficultyReason": "확률 0.2420으로부터 0.5와의 차 0.2580을 표에서 찾고 음의 z값을 표준화식에 대입해야 한다",
    "level": "중",
    "primaryMethod": "표에서 P(0≤Z≤0.7)=0.2580임을 읽어 z=-0.7을 찾고 표준화식 (52-m)/4=-0.7로 m=54.8을 구한다",
    "decisiveStep": "0.5 - 0.2420 = 0.2580에서 표준화 값 z = -0.7 도출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "표준정규분포"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_STANDARDIZATION",
      "why": "표준정규분포표 역산으로 모평균 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표준정규분포",
            "src": "stem"
          },
          {
            "term": "확률",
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
            "term": "표준화",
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
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-ESTIMATION_BASIC",
    "conceptClusterKey": "CC_SAMPLE_SUM_NORMAL_PROB",
    "category": "통계적 추정 > 모집단과 표본",
    "tags": [
      "통계",
      "통계적 추정",
      "모집단과 표본",
      "표본분포"
    ],
    "content": "정규분포 $N(40, 12^2)$을 따르는 모집단에서 크기가 $16$인 표본을 임의추출하여 그 합을 확률변수 $X$라 할 때, $P(568\\le X\\le 712)$를 아래의 표준정규분포표를 활용하여 구한 것은? [4.5점]\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n| :---: | :---: |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |\n| $2.5$ | $0.4938$ |",
    "choices": [
      "$0.6826$",
      "$0.7745$",
      "$0.8664$",
      "$0.9104$",
      "$0.9544$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} E(X) &= 16\\times 40 = 640, \\quad \\sigma(X) = \\sqrt{16}\\times 12 = 48 \\\\ P(568\\le X\\le 712) &= P\\left(\\dfrac{568-640}{48}\\le Z\\le \\dfrac{712-640}{48}\\right) = P(-1.5\\le Z\\le 1.5) \\\\ &= 2\\times 0.4332 = 0.8664 \\end{aligned}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본평균이 아니라 표본합 X=nX̄의 평균 n·m과 표준편차 √n·σ를 구해 표준화해야 한다",
    "level": "중",
    "primaryMethod": "크기 16인 표본의 합 X~N(640, 48^2)을 구해 표준화 구간 [-1.5, 1.5]의 확률 0.8664를 계산한다",
    "decisiveStep": "표본합의 표준편차 √16 · 12 = 48 산출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모집단과 표본",
      "l4": "표본분포"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_SAMPLE_MEAN_DISTRIBUTION",
      "templateKey": "TPL_SAMPLE_MEAN_DISTRIBUTION",
      "why": "표본합 분포의 정규분포 표준화"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본",
            "src": "stem"
          },
          {
            "term": "표본의크기",
            "src": "stem"
          },
          {
            "term": "모표준편차",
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
    "hold": ""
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
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-CONFIDENCE_INTERVAL",
    "conceptClusterKey": "CC_CONFIDENCE_INTERVAL_LENGTH",
    "category": "통계적 추정 > 모평균 추정",
    "tags": [
      "통계",
      "통계적 추정",
      "모평균 추정",
      "신뢰구간"
    ],
    "content": "평균이 $m$, 표준편차가 $15$인 정규분포를 따르는 모집단에서 크기가 $225$인 표본을 임의추출하여 얻은 표본평균이 $\\overline{x}$일 때, 모평균 $m$에 대한 신뢰도 $95\\%$의 신뢰구간이 $a\\le m\\le b$이다. $b-a=l$이라 할 때, $25l$의 값은? (단, $Z$가 표준정규분포를 따르는 확률변수일 때 $P(0\\le Z\\le 1.96)=0.475$로 계산한다.) [4.6점]",
    "choices": [
      "$98$",
      "$96$",
      "$97$",
      "$99$",
      "$100$"
    ],
    "answer": "①",
    "solution": "$$\\begin{aligned} l &= 2\\times 1.96\\times\\dfrac{15}{\\sqrt{225}} = 3.92\\times 1 = 3.92 \\\\ \\therefore 25l &= 25\\times 3.92 = 98 \\end{aligned}$$ 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모평균 추정 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "신뢰도 95%에 대응하는 z=1.96을 확인하고 신뢰구간 길이 공식에 대입해 25배를 구해야 한다",
    "level": "중",
    "primaryMethod": "95% 신뢰구간 길이 l=2×1.96×(15/√225)=3.92를 구해 25l=98을 계산한다",
    "decisiveStep": "신뢰구간 길이 2·1.96·(15/15) = 3.92 산출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모평균 추정",
      "l4": "신뢰구간"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_STATISTICAL_ESTIMATION",
      "templateKey": "TPL_POPULATION_MEAN_ESTIMATION",
      "why": "95% 신뢰구간 길이 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "신뢰구간",
            "src": "stem"
          },
          {
            "term": "표본의크기",
            "src": "stem"
          },
          {
            "term": "모표준편차",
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
            "term": "공식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "신뢰도",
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
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_FIRST_HIT_RANDOM_WALK",
    "category": "조건부확률 > 독립시행",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행",
      "반복 시행의 확률"
    ],
    "content": "$A, B$ 두 사람이 각각 $5$개씩 공을 가지고 다음 시행을 한다.\n\n\n> $A, B$ 두 사람이 주사위를 한 번씩 던져 나온 눈의 수가 $4$ 이상인 사람은 상대방으로부터 공을 한 개 받는다.\n\n\n각 시행 후 $A$가 가진 공의 개수를 세었을 때, $n$번째 시행 후 센 공의 개수가 처음으로 $4$가 될 확률은 $\\dfrac{5}{64}$이다. $n$의 값은? (단, $n$은 $5$ 이하의 자연수이다.) [4.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$$\\begin{aligned} &A\\text{의 공 개수 변화량 } +1,; -1,; 0\\text{의 확률은 각각 } \\dfrac{1}{4},; \\dfrac{1}{4},; \\dfrac{1}{2}\\text{이다.} \\\\ &n=1:; (-1) \\implies \\dfrac{1}{4} \\\\ &n=2:; (0, -1) \\implies \\dfrac{1}{2}\\cdot\\dfrac{1}{4} = \\dfrac{1}{8} \\\\ &n=3:; (0, 0, -1),; (+1, -1, -1) \\implies \\left(\\dfrac{1}{4}+\\dfrac{1}{16}\\right)\\cdot\\dfrac{1}{4} = \\dfrac{5}{64} \\end{aligned}$$ 같은 방식으로 $n=4,5$일 때에는 최초 도달 확률이 각각 $\\dfrac{7}{128}$, $\\dfrac{21}{512}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매 회차 +1, 0, -1 상태 전이 확률을 구하고 중간에 목표치에 조기 도달하지 않는 경로만 추려 확률을 합산해야 하는 고난도 문항이다",
    "level": "상",
    "primaryMethod": "한 회당 A 공 수 변화(+1: 1/4, -1: 1/4, 0: 1/2)에서 5개 미만 없이 n회째 처음 4개가 되는 경로 확률을 비교해 n=3을 구한다",
    "decisiveStep": "중간에 4개가 되지 않는 유효 경로만 나열해 n=3일 때 5/64 일치 확인",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행",
      "l4": "반복 시행의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "무작위 보행 최초 도달 시행 횟수 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "독립시행",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "자연수",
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
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "경계조건",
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
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_BINOMIAL_COORDINATE_DISTANCE_VAR",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "좌표평면의 원점에 점 $P$가 있다. 한 개의 주사위를 사용하여 다음 시행을 한다.\n\n\n> 주사위를 한 번 던져 나온 눈의 수가\n> $3$의 배수이면 점 $P$를 $x$축 방향으로 $4$만큼,\n> $3$의 배수가 아니면 점 $P$를 $y$축 방향으로 $3$만큼 이동시킨다.\n\n\n이 시행을 $45$번 반복하여 이동된 점 $P$와 직선 $4x+3y=0$ 사이의 거리를 확률변수 $X$라 할 때, $V(X)=\\dfrac{p}{q}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [4.8점]",
    "choices": [
      "$100$",
      "$101$",
      "$102$",
      "$103$",
      "$104$"
    ],
    "answer": "④",
    "solution": "$$\\begin{aligned} K &\\sim B\\left(45, \\dfrac{1}{3}\\right) \\implies V(K) = 45\\times\\dfrac{1}{3}\\times\\dfrac{2}{3} = 10 \\\\ P &= (4K, 3(45-K)) \\\\ X &= \\dfrac{|4(4K)+3\\cdot 3(45-K)|}{\\sqrt{4^2+3^2}} = \\dfrac{7K+405}{5} \\\\ V(X) &= \\left(\\dfrac{7}{5}\\right)^2 V(K) = \\dfrac{49}{25}\\times 10 = \\dfrac{98}{5} \\\\ \\therefore p+q &= 98+5 = 103 \\end{aligned}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "좌표평면 원점에서 주사위 눈 조건에 따라 이동하는 점 P의 경로 좌표 그림이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q13"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 경우의 수·기하 배치 설명은 발문 도식/도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_GRAPH_v1",
        "sourceQid": "Q13"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점의 좌표를 이항분포 변수 K로 나타내고 점과 직선 사이 거리 공식의 절댓값이 항상 양수임을 확인해 분산을 계산해야 한다",
    "level": "상",
    "primaryMethod": "3의 배수 횟수 K~B(45, 1/3)로 점 P와 직선 4x+3y=0 사이 거리 X=(7K+405)/5를 표현해 V(X)=98/5를 구한다",
    "decisiveStep": "점과 직선 사이 거리 공식으로 X를 K의 일차식 (7K+405)/5로 단순화",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "평균·분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이항분포 일차식 변환의 분산 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "좌표",
            "src": "stem"
          },
          {
            "term": "직선의방정식",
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
            "term": "점과직선사이의거리",
            "src": "stem"
          },
          {
            "term": "확률변수의일차식",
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_NORMAL_TWO_QUANTILES_SYSTEM",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "어느 고등학교의 학생 $1000$명의 수학 시험 점수는 정규분포를 따른다고 한다. 이 학교의 학생 중에서 수학 시험 점수가 $80$점 이상인 학생이 $23$명, $74$점 이상이고 $80$점 미만인 학생이 $44$명이다. 이 고등학교의 평균과 표준편차를 각각 $m, \\sigma$라 할 때, $m-\\sigma$의 값은? (단, $Z$가 표준정규분포를 따르는 확률변수일 때, $P(0\\le Z\\le 1.5)=0.433$, $P(0\\le Z\\le 2)=0.477$로 계산한다.) [4.9점]",
    "choices": [
      "$40$",
      "$44$",
      "$46$",
      "$48$",
      "$52$"
    ],
    "answer": "②",
    "solution": "$$\\begin{aligned} P(X\\ge 80) &= 0.023 = 0.5-0.477 \\implies \\dfrac{80-m}{\\sigma} = 2 \\\\ P(X\\ge 74) &= 0.067 = 0.5-0.433 \\implies \\dfrac{74-m}{\\sigma} = 1.5 \\\\ \\dfrac{6}{\\sigma} &= 0.5 \\implies \\sigma = 12, \\quad m = 80 - 24 = 56 \\\\ \\therefore m-\\sigma &= 56-12 = 44 \\end{aligned}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 인원수 비율을 누적 꼬리 확률로 환산해 표준정규분포표에서 두 z값을 찾고 연립방정식을 풀어야 한다",
    "level": "상",
    "primaryMethod": "상위 비율 0.023(z=2)과 0.067(z=1.5)로 두 표준화 식을 연립해 σ=12, m=56, m-σ=44를 구한다",
    "decisiveStep": "(80-m)/σ=2와 (74-m)/σ=1.5 연립방정식 풀이",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "표준정규분포"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "두 구간 비율로 정규분포 평균과 표준편차 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "비율",
            "src": "stem"
          },
          {
            "term": "표준정규분포",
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
            "term": "연립일차방정식",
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONTEXT",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-06",
    "subUnitKey": "H15-PS-06-CONFIDENCE_INTERVAL",
    "conceptClusterKey": "CC_TWO_CONFIDENCE_INTERVALS_TOUCH",
    "category": "통계적 추정 > 모평균 추정",
    "tags": [
      "통계",
      "통계적 추정",
      "모평균 추정",
      "신뢰구간"
    ],
    "content": "어느 도시의 성인 $1$명의 하루 스마트폰 사용 시간은 모평균이 $m$, 모표준편차가 $\\sigma$인 정규분포를 따른다고 한다. 이 도시의 성인 중에서 $n$명을 임의추출하여 구한 사용 시간의 표본평균이 $4$일 때, 이 결과를 이용하여 구한 모평균 $m$에 대한 신뢰도 $95\\%$의 신뢰구간은 $a\\le m\\le b$이다. 이 모집단에서 다시 $n$명을 추출하여 구한 사용 시간의 표본평균이 $6.27$일 때, 이 결과를 이용하여 구한 모평균 $m$에 대한 신뢰도 $99\\%$의 신뢰구간은 $b\\le m\\le c$이다. $a+c$의 값은? (단, 단위는 시간이고, $Z$가 표준정규분포를 따르는 확률변수일 때, $P(0\\le Z\\le 1.96)=0.475$, $P(0\\le Z\\le 2.58)=0.495$로 계산한다.) [4.9점]",
    "choices": [
      "$9.58$",
      "$10.08$",
      "$10.27$",
      "$10.48$",
      "$10.58$"
    ],
    "answer": "⑤",
    "solution": "$$\\begin{aligned} s &= \\dfrac{\\sigma}{\\sqrt{n}}\\text{라 하면 } b = 4+1.96s = 6.27-2.58s \\\\ 4.54s &= 2.27 \\implies s = 0.5 \\\\ a &= 4-1.96(0.5) = 3.02, \\quad c = 6.27+2.58(0.5) = 7.56 \\\\ \\therefore a+c &= 3.02+7.56 = 10.58 \\end{aligned}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모평균 추정 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "95%와 99% 신뢰구간의 끝점이 b에서 맞닿음을 이용해 표준오차 σ/√n을 구한 뒤 양 끝점 합을 계산해야 한다",
    "level": "상",
    "primaryMethod": "95% 신뢰구간 상한 4+1.96s와 99% 신뢰구간 하한 6.27-2.58s 일치 조건으로 s=0.5를 구해 a+c=10.58을 계산한다",
    "decisiveStep": "공유 경계 b에서 4+1.96s = 6.27-2.58s 방정식으로 표준오차 s=0.5 산출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "통계적 추정",
      "l3": "모평균 추정",
      "l4": "신뢰구간"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_STATISTICAL_ESTIMATION",
      "templateKey": "TPL_POPULATION_MEAN_ESTIMATION",
      "why": "서로 다른 신뢰도의 두 신뢰구간 경계 일치 조건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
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
        "condition": [
          {
            "term": "신뢰도",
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
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_COIN_SCORE_CONDITIONAL_DIVISIBILITY",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "[단답형 1] 한 개의 동전을 사용하여 다음 규칙에 따라 점수를 얻는 시행을 한다.\n\n\n> 동전을 한 번 던져 앞면이 나오면 $2$점, 뒷면이 나오면 $1$점을 얻는다.\n\n\n이 시행을 $5$번 반복하여 얻은 점수의 합이 홀수일 때, 이 점수의 합이 $3$의 배수일 확률을 구하시오. [4점]",
    "choices": [],
    "answer": "$\\dfrac{5}{16}$",
    "solution": "$$\\begin{aligned} &\\text{앞면 횟수를 } H\\text{라 하면 점수의 합은 } 2H+(5-H)=5+H \\\\ &5+H\\text{가 홀수} \\iff H\\in\\{0, 2, 4\\} \\implies {}{5}\\mathrm{C}{0}+{}{5}\\mathrm{C}{2}+{}{5}\\mathrm{C}{4} = 1+10+5 = 16\\text{가지} \\\\ &5+H\\text{가 3의 배수} \\iff H=4 \\implies {}{5}\\mathrm{C}{4} = 5\\text{가지} \\\\ &\\therefore P = \\dfrac{5}{16} \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점수 합을 앞면 횟수 H의 식으로 세워 홀수 조건과 3의 배수 조건을 만족하는 H의 경우의 수를 비교해야 한다",
    "level": "중",
    "primaryMethod": "총점 5+H가 홀수인 H∈{0,2,4}의 16가지 중 3의 배수인 H=4의 5가지 비율 5/16을 구한다",
    "decisiveStep": "앞면 횟수 H=0, 2, 4별 경우의 수 합 16 중 H=4인 5가지 분리",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "동전 독립시행 점수 조건부확률"
    },
    "crossConceptKeys": [
      "CC_INDEPENDENT_TRIALS"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "독립시행",
            "src": "stem"
          },
          {
            "term": "홀수",
            "src": "stem"
          },
          {
            "term": "배수",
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
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_QUADRATIC_INEQUALITY_BINOMIAL",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "[단답형 2] 한 개의 주사위를 던져 나온 눈의 수를 $k$라 할 때, 모든 실수 $x$에 대하여 부등식 $x^2+2kx+1\\ge 6x$를 만족시키는 사건을 $A$라 하자. 한 개의 주사위를 $n$회 던지는 독립시행에서 사건 $A$가 일어나는 횟수를 확률변수 $X$라 할 때, $E(X)=40$이다. $n-V(X)$의 값을 구하시오. [5점]",
    "choices": [],
    "answer": "$60$",
    "solution": "$$\\begin{aligned} &x^2+(2k-6)x+1 \\ge 0 ;(\\text{모든 실수 } x) \\iff \\dfrac{D}{4} = (k-3)^2 - 1 \\le 0 \\\\ &2 \\le k \\le 4 \\implies k\\in\\{2, 3, 4\\} \\implies P(A) = \\dfrac{3}{6} = \\dfrac{1}{2} \\\\ &E(X) = \\dfrac{n}{2} = 40 \\implies n = 80, \\quad V(X) = 80\\times\\dfrac{1}{2}\\times\\dfrac{1}{2} = 20 \\\\ &\\therefore n-V(X) = 80-20 = 60 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절대부등식의 판별식 조건을 풀어 주사위 성공확률 1/2을 먼저 구한 뒤 이항분포 평균·분산으로 연결해야 한다",
    "level": "상",
    "primaryMethod": "이차부등식 판별식 (k-3)^2-1≤0으로 P(A)=1/2을 구하고 E(X)=n/2=40에서 n=80, V(X)=20을 얻는다",
    "decisiveStep": "절대부등식 판별식 조건 2≤k≤4에서 사건 확률 1/2 산출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "이항분포",
      "l4": "평균·분산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
      "why": "이차부등식 성립 조건과 이항분포 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q17",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "이차부등식",
            "src": "stem"
          },
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "기댓값",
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
            "term": "판별식",
            "src": "stem"
          },
          {
            "term": "공식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "항상성립",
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
    "hold": ""
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "CC_NORMAL_TO_BINOMIAL_NORMAL_APPROX",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "[단답형 3] 어느 회사의 직원 $2500$명을 대상으로 조사한 하루 운동 시간은 직원별로 평균이 $60$분, 표준편차가 $10$분인 정규분포를 따르며, 각 직원의 하루 운동 시간은 서로 독립이라고 한다. 이 $2500$명의 직원 중 임의로 택한 한 직원의 하루 운동 시간이 $80$분 이상일 확률은 $p_1$이다. 또, 이 $2500$명의 직원 중에서 운동 시간이 $80$분 이상인 사람이 $n$명 이상일 확률은 $p_2$이다. 이항분포를 연속성 보정 없이 정규분포로 근사하고 주어진 표준정규분포표의 수치로 확률을 계산할 때 $p_1=p_2$가 되도록 하는 자연수 $n$의 값을 구하시오. (단, $Z$가 표준정규분포를 따르는 확률변수일 때, $P(0\\le Z\\le 1.0)=0.34$, $P(0\\le Z\\le 2)=0.48$로 계산한다.) [6점]",
    "choices": [],
    "answer": "$64$",
    "solution": "$$\\begin{aligned} p_1 &= P\\left(Z\\ge\\dfrac{80-60}{10}\\right) = P(Z\\ge 2) = 0.5-0.48 = 0.02 \\\\ Y &\\sim B(2500, 0.02) \\implies E(Y) = 50,; V(Y) = 2500\\times 0.02\\times 0.98 = 49 = 7^2 \\\\ p_2 &\\approx P\\left(Z\\ge\\dfrac{n-50}{7}\\right) = P(Z\\ge 2) \\implies \\dfrac{n-50}{7} = 2 \\implies n = 64 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1단계 정규분포에서 얻은 확률 0.02를 2단계 이항분포의 성공확률로 넘겨 다시 정규근사로 표준화해야 한다",
    "level": "상",
    "primaryMethod": "정규분포에서 p1=P(Z≥2)=0.02를 구하고 B(2500, 0.02)를 N(50, 7^2)로 근사해 (n-50)/7=2로부터 n=64를 구한다",
    "decisiveStep": "개인 확률 p1=0.02를 이항분포 B(2500, 0.02)의 모수로 연결해 N(50, 7^2) 근사",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
      "why": "정규분포 확률과 이항분포의 정규근사 결합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q18",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "이항분포",
            "src": "stem"
          },
          {
            "term": "표준정규분포",
            "src": "stem"
          },
          {
            "term": "확률",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "자연수",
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
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_ORDERED_GAP_CONDITIONAL",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "[서술형 1] $1$부터 $9$까지의 자연수가 하나씩 적힌 $9$장의 카드 중에서 임의로 $3$장의 카드를 동시에 뽑는다. 뽑은 $3$장의 카드에 적힌 수를 작은 것부터 크기 순서대로 $a, b, c$라 하자. $b-a\\ge 3$일 때, $c-a\\ge 7$일 확률은 $\\dfrac{q}{p}$이다. $p+q$의 값을 구하는 과정을 서술하시오. (단, $p$와 $q$는 서로소인 자연수이다.) [10점]",
    "choices": [],
    "answer": "$48$",
    "solution": "$$\\begin{aligned} &b-a\\ge 3\\text{인 조합 } (a, b, c)\\text{의 개수:} \\\\ &a=1:; 5+4+3+2+1=15,; a=2:; 10,; a=3:; 6,; a=4:; 3,; a=5:; 1 \\implies \\text{총 } 35\\text{가지} \\\\ &\\text{이 중 } c-a\\ge 7\\text{인 경우:} \\\\ &a=1, c=8:; b\\in\\{4,5,6,7\\};(4),\\quad a=1, c=9:; b\\in\\{4,5,6,7,8\\};(5) \\\\ &a=2, c=9:; b\\in\\{5,6,7,8\\};(4) \\implies \\text{총 } 13\\text{가지} \\\\ &\\therefore P = \\dfrac{13}{35} \\implies p+q = 35+13 = 48 \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 수의 대소와 차 조건 b-a≥3을 만족하는 표본공간을 경우 분류로 세고 c-a≥7 조건까지 겹쳐 세어야 한다",
    "level": "상",
    "primaryMethod": "b-a≥3을 만족하는 35개 순서쌍을 a=1..5별로 세고 그중 c-a≥7인 13가지를 골라 p+q=48을 구한다",
    "decisiveStep": "순서 조건 1≤a≤b-3<c-3≤6에서 b-a≥3 전체 35가지와 c-a≥7인 13가지 열거",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "부등식 간격 조건하의 조합 조건부확률"
    },
    "crossConceptKeys": [
      "CC_COMBINATORICS_COUNTING"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "순서",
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
            "term": "중복불허",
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
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 10,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "CC_NORMAL_SLIDING_WINDOW_SYMMETRY",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "[서술형 2] [10.0점] 확률변수 $X$가 평균이 $m$, 표준편차가 $\\sigma$인 정규분포를 따를 때, 실수 전체의 집합에서 정의된 함수 $f(t)=P(t\\le X\\le t+4)$에 대하여 $f(t)$는 아래의 조건을 만족한다. 아래 물음에 답하시오.\n\n\n> (가) $m$은 자연수이다.\n> (나) $f(4)<f(14)<f(8)$\n\n\n(1) $f(t)$가 최대가 되는 $t$의 값을 $m$에 관한 식으로 나타내시오. (2.0점)\n(2) 임의의 실수 $t_1, t_2$에 대하여 $f(t_1)<f(t_2)$일 필요충분조건은 $|m-\\square|>|m-\\square|$이다. 빈칸을 완성하시오. (3.0점)\n(3) (가), (나)를 만족시키는 자연수 $m$의 값을 구하시오. (2.0점)\n\n\n(4) $f(4)=\\alpha$, $f(14)=\\beta$일 때, $f(6)+f(16)$을 $\\alpha, \\beta$로 나타내는 과정을 서술하시오. (3.0점)",
    "choices": [],
    "answer": "(1) $m-2$; (2) $t_1+2$, $t_2+2$; (3) $12$; (4) $\\alpha+\\beta$",
    "solution": "$$\\begin{aligned} \\text{(1) } & \\text{구간 } [t, t+4]\\text{의 중심 } t+2=m \\implies t = m-2 \\\\ \\text{(2) } & |m-(t_1+2)| > |m-(t_2+2)| \\implies \\text{빈칸: } t_1+2,; t_2+2 \\\\ \\text{(3) } & |m-6|>|m-16|>|m-10| \\implies 11 < m < 13 \\implies m = 12 ;(\\text{자연수}) \\\\ \\text{(4) } & m=12\\text{에서 } f(16)=f(4)=\\alpha,; f(6)=f(14)=\\beta \\implies f(6)+f(16) = \\alpha+\\beta \\end{aligned}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정규분포 밀도함수의 단봉 대칭성을 거리 절댓값 부등식으로 정식화해 자연수 m을 결정하고 대칭 구간 확률을 연결해야 하는 고난도 서술형이다",
    "level": "상",
    "primaryMethod": "길이 4인 구간 확률 f(t)가 구간 중심 t+2와 평균 m의 거리 |m-(t+2)|의 감소함수임을 이용해 m=12와 대칭합 α+β를 구한다",
    "decisiveStep": "구간 중심 t+2와 평균 m의 거리 부등식으로 11<m<13 도출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
      "why": "고정 길이 구간 정규분포 확률 함수의 대칭성 해석"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_매산고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "절댓값부등식",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "성립조건",
            "src": "stem"
          },
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "식의값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "부등식의성질",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "대칭성",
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
