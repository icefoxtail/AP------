/* 2023학년도 순천고 고2 2학기 중간고사 확률과 통계 유사시험지 */
window.examTitle = "23_순천고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_순천고_2학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_순천고_2학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_순천고_2학기_중간_고2_확률과통계.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-11-25"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.6,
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
    "content": "확률변수 $X$가 이항분포 $\\mathrm{B}(45, p)$를 따르고 $E(X)=15$일 때, $V(X)$의 값은?",
    "choices": [
      "$5$",
      "$10$",
      "$12$",
      "$15$",
      "$20$"
    ],
    "answer": "②",
    "solution": "$X\\sim\\mathrm{B}(45,p)$이므로 $E(X)=45p=15$에서 $p=\\dfrac{1}{3}$이다.\n따라서 $V(X)=45\\times\\dfrac{1}{3}\\times\\left(1-\\dfrac{1}{3}\\right)=15\\times\\dfrac{2}{3}=10$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포의 평균 공식으로 p를 구한 뒤 바로 분산 공식에 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "E(X)=45p=15에서 p=1/3을 구하고 V(X)=45*(1/3)*(2/3)=10 계산",
    "decisiveStep": "45p=15로 p=1/3 결정",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q01",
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
            "term": "분산",
            "src": "stem"
          }
        ],
        "method": [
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
    "content": "다음은 이산확률변수 $X$의 확률분포를 나타낸 표이다. $X$의 평균이 $45$일 때, 상수 $k$의 값은? (단, $a$는 상수이다.)\n\n\n| $X$ | $k$ | $3k$ | $5k$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $a$ | $3a$ | $a$ | $1$ |",
    "choices": [
      "$5$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "④",
    "solution": "확률의 총합이 $1$이므로 $a+3a+a=5a=1\\implies a=\\dfrac{1}{5}$이다.\n따라서 $E(X)=k\\cdot a+3k\\cdot(3a)+5k\\cdot a=15ka=15k\\times\\dfrac{1}{5}=3k$이다.\n$3k=45$이므로 $k=15$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "확률분포표의 미지수 a를 먼저 정하고 평균 조건으로 변량 계수 k를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "확률 합 5a=1로 a=1/5를 구하고 E(X)=3k=45에서 k=15 계산",
    "decisiveStep": "5a=1 및 E(X)=15ka=3k 도출",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률분포표",
            "src": "stem"
          },
          {
            "term": "평균",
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
    "conceptClusterKey": "RANDOM_VARIABLE",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "확률밀도함수"
    ],
    "content": "연속확률변수 $X$가 취하는 값의 범위가 $0\\le X\\le 10$이고, 확률변수 $X$의 확률밀도함수 $y=f(x)$의 그래프는 구간 $[0,10]$에서 점 $(0,0),(a,b),(10,0)$을 이 순서대로 선분으로 이은 것이다. 단, $0<a<10$이다. $P(0\\le X\\le a)=\\dfrac{3}{5}$일 때, $a-b$의 값은? (단, $a$, $b$는 상수이다.)",
    "choices": [
      "$\\dfrac{27}{5}$",
      "$\\dfrac{28}{5}$",
      "$\\dfrac{29}{5}$",
      "$6$",
      "$\\dfrac{31}{5}$"
    ],
    "answer": "③",
    "solution": "그림에서 $y=f(x)$의 그래프는 세 점 $(0,0)$, $(a,b)$, $(10,0)$을 꼭짓점으로 하는 삼각형이므로 전체 넓이가 $1$이어야 한다.\n$$\\frac{1}{2}\\times 10\\times b=1\\implies b=\\frac{1}{5}$$\n또한 $P(0\\le X\\le a)$는 밑변 $a$, 높이 $b$인 왼쪽 삼각형의 넓이이므로\n$$\\frac{1}{2}\\times a\\times b=\\frac{3}{5}\\implies \\frac{1}{2}\\times a\\times\\frac{1}{5}=\\frac{3}{5}\\implies a=6$$\n따라서 $a-b=6-\\dfrac{1}{5}=\\dfrac{29}{5}$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ATTACHED",
      "capability": "piecewise-polynomial-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천고_2학기_중간_고2_확률과통계_유사/q3-problem.plan.json",
      "reason": "밑변이 원점부터 x축의 10까지이고 꼭짓점의 좌표가 (a,b)인 삼각형 개형이다."
    },
    "image": "assets/images/23_순천고_2학기_중간_고2_확률과통계_유사/q3-problem.svg",
    "imageAlt": "밑변이 원점부터 x축의 10까지이고 꼭짓점의 좌표가 (a,b)인 삼각형 개형이다.",
    "imageCaption": "확률밀도함수의 삼각형 개형",
    "imageSize": "large",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "piecewise-polynomial-spike-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천고_2학기_중간_고2_확률과통계_유사/q3-solution.plan.json",
      "reason": "전체 밑변은 10, 높이는 1/5이다. 색칠한 왼쪽 삼각형은 밑변 6과 넓이 3/5이다."
    },
    "solutionImage": "assets/images/23_순천고_2학기_중간_고2_확률과통계_유사/q3-solution.svg",
    "solutionImageAlt": "전체 밑변은 10, 높이는 1/5이다. 색칠한 왼쪽 삼각형은 밑변 6과 넓이 3/5이다.",
    "solutionImageCaption": "넓이가 3/5인 왼쪽 삼각형",
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 확률밀도함수 그래프에서 전체 넓이 1 조건과 부분 구간 넓이 조건을 연립해 두 상수를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "전체 삼각형 넓이 5b=1로 b=1/5를 구하고 왼쪽 삼각형 넓이 ab/2=3/5로 a=6을 구해 a-b=29/5 산출",
    "decisiveStep": "전체 넓이 1과 부분 넓이 3/5 연립",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률밀도함수",
            "src": "stem"
          },
          {
            "term": "그래프",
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
            "term": "넓이",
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
    "points": 3.6,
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
    "content": "확률변수 $X$가 정규분포 $\\mathrm{N}(60, 4^2)$을 따를 때, 확률 $P(54\\le X\\le 68)$을 아래 표준정규분포표를 이용하여 구한 것은?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.9104$",
      "$0.8185$",
      "$0.7745$",
      "$0.6687$",
      "$0.6247$"
    ],
    "answer": "①",
    "solution": "$Z=\\dfrac{X-60}{4}$로 표준화하면 $X=54$일 때 $Z=-1.5$, $X=68$일 때 $Z=2.0$이다.\n따라서\n$$P(54\\le X\\le 68)=P(-1.5\\le Z\\le 2.0)=P(0\\le Z\\le 1.5)+P(0\\le Z\\le 2.0)=0.4332+0.4772=0.9104$$\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "stat-chart-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천고_2학기_중간_고2_확률과통계_유사/q4-solution.plan.json",
      "reason": "왼쪽 파란 영역이 0.4332, 오른쪽 주황 영역이 0.4772이다."
    },
    "solutionImage": "assets/images/23_순천고_2학기_중간_고2_확률과통계_유사/q4-solution.svg",
    "solutionImageAlt": "왼쪽 파란 영역이 0.4332, 오른쪽 주황 영역이 0.4772이다.",
    "solutionImageCaption": "표준화한 구간을 0에서 나눈 넓이",
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정규분포의 양 끝값을 표준화하여 표준정규분포표의 두 값을 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "구간 [54,68]을 Z=(X-60)/4로 표준화하여 [-1.5, 2.0] 넓이 0.4332+0.4772=0.9104 계산",
    "decisiveStep": "표준화 구간 [-1.5, 2.0]의 대칭 분할 합산",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q04",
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
    "content": "확률변수 $X$가 이항분포 $\\mathrm{B}\\left(225, \\dfrac{1}{5}\\right)$을 따를 때, 확률 $P(X\\ge 54)$를 연속성 보정 없이 정규분포로 근사하여 아래 표로 구한 값은?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.4332$",
      "$0.3413$",
      "$0.1587$",
      "$0.0668$",
      "$0.0228$"
    ],
    "answer": "④",
    "solution": "$X\\sim\\mathrm{B}\\left(225,\\dfrac{1}{5}\\right)$이므로 $E(X)=225\\times\\dfrac{1}{5}=45$, $V(X)=225\\times\\dfrac{1}{5}\\times\\dfrac{4}{5}=36$, $\\sigma(X)=6$이다.\n시행 횟수가 크므로 $X$를 근사적으로 $\\mathrm{N}(45, 6^2)$으로 보면\n$$P(X\\ge 54)\\approx P\\left(Z\\ge\\frac{54-45}{6}\\right)=P(Z\\ge 1.5)=0.5-0.4332=0.0668$$\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "stat-chart-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천고_2학기_중간_고2_확률과통계_유사/q5-solution.plan.json",
      "reason": "평균 45, 표준편차 6으로 근사한 곡선에서 54, 즉 표준화 값 1.5부터 오른쪽 넓이가 0.0668이다."
    },
    "solutionImage": "assets/images/23_순천고_2학기_중간_고2_확률과통계_유사/q5-solution.svg",
    "solutionImageAlt": "평균 45, 표준편차 6으로 근사한 곡선에서 54, 즉 표준화 값 1.5부터 오른쪽 넓이가 0.0668이다.",
    "solutionImageCaption": "정규근사에서 54 이상인 오른쪽 꼬리",
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포의 평균과 표준편차를 구해 정규분포로 근사하고 표준정규분포표로 확률을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "B(225, 1/5)를 N(45, 6^2)로 정규근사한 뒤 z=1.5 오른쪽 꼬리확률 0.0668 계산",
    "decisiveStep": "정규근사 N(45, 6^2) 변환 및 z=1.5 표준화",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항분포",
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.8,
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
    "content": "어느 공장에서 생산하는 빵 한 개의 무게는 평균이 $80\\,\\mathrm{g}$이고 표준편차가 $6\\,\\mathrm{g}$인 정규분포를 따른다고 한다. 이 빵에서 $9$개를 임의추출할 때, 빵의 무게의 평균이 $77\\,\\mathrm{g}$ 이상일 확률을 아래 표준정규분포표를 이용하여 구한 것은?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.9332$",
      "$0.8413$",
      "$0.6915$",
      "$0.4332$",
      "$0.0668$"
    ],
    "answer": "①",
    "solution": "표본의 크기가 $n=9$이므로 표본평균 $\\overline{X}$는 정규분포 $\\mathrm{N}\\left(80, \\left(\\dfrac{6}{\\sqrt{9}}\\right)^2\\right)=\\mathrm{N}(80, 2^2)$을 따른다.\n따라서\n$$P(\\overline{X}\\ge 77)=P\\left(Z\\ge\\frac{77-80}{2}\\right)=P(Z\\ge -1.5)=0.5+0.4332=0.9332$$\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "stat-chart-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천고_2학기_중간_고2_확률과통계_유사/q6-solution.plan.json",
      "reason": "파란 77부터 80까지의 넓이 0.4332와 주황 80 이상 넓이 0.5를 합한다."
    },
    "solutionImage": "assets/images/23_순천고_2학기_중간_고2_확률과통계_유사/q6-solution.svg",
    "solutionImageAlt": "파란 77부터 80까지의 넓이 0.4332와 주황 80 이상 넓이 0.5를 합한다.",
    "solutionImageCaption": "표본평균 77 이상인 영역",
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본크기 9에 따른 표본평균의 표준편차를 구해 정규분포 확률을 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "표본평균 분포 N(80, 2^2)을 구한 뒤 z=-1.5 이상 확률 0.5+0.4332=0.9332 계산",
    "decisiveStep": "표본평균 표준편차 sigma/sqrt(n)=6/3=2 적용",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q06",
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
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.1,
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
      "확률질량함수"
    ],
    "content": "확률변수 $X$는 $1,2,3,4$의 값을 가지고 $P(X\\le k)=ak^2$ ($k=1,2,3,4$이고 $a$는 상수)일 때, $P(X=3)$의 값은?",
    "choices": [
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{16}$",
      "$\\dfrac{7}{16}$"
    ],
    "answer": "④",
    "solution": "$X$의 최댓값이 $4$이므로 $P(X\\le 4)=1$이다. $k=4$를 대입하면 $16a=1$에서 $a=\\dfrac{1}{16}$이다.\n따라서 $P(X=3)=P(X\\le 3)-P(X\\le 2)=9a-4a=5a=\\dfrac{5}{16}$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률변수와 확률분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "누적확률의 최댓값이 1임을 이용해 상수를 정하고 두 누적확률의 차로 특정 값의 확률을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "P(X<=4)=16a=1로 a=1/16을 구하고 P(X=3)=P(X<=3)-P(X<=2)=5/16 계산",
    "decisiveStep": "누적확률 차 F(3)-F(2)=5a 산출",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "확률변수와 확률분포",
      "l4": "확률질량함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
      "why": "확률변수와 확률분포 > 확률질량함수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q07",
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
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률질량함수",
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
    "variationType": "CONDITION",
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
      "확률질량함수"
    ],
    "content": "남학생 $5$명과 여학생 $3$명 중에서 임의로 $2$명의 대표를 뽑을 때, 뽑힌 남학생의 수를 확률변수 $X$라 하자. 이때 옳은 설명만을 <보기>에서 있는 대로 고른 것은?\n\n<보기>\nㄱ. $X$는 이산확률변수이다.\nㄴ. $X$의 확률질량함수는 $P(X=x)=\\dfrac{{}_5\\mathrm{C}_x\\times {}_3\\mathrm{C}_{2-x}}{{}_8\\mathrm{C}_3}$ ($x=0,1,2$)이다.\nㄷ. 여학생이 적어도 한 명 뽑힐 확률은 $\\dfrac{15}{28}$이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $X$는 $0,1,2$와 같이 셀 수 있는 값을 가지므로 이산확률변수이다. (참)\nㄴ. $8$명 중 $2$명을 뽑으므로 전체 경우의 수는 ${}_8\\mathrm{C}_2=28$이어야 하며, 분모가 ${}_8\\mathrm{C}_3$인 식은 잘못되었다. (거짓)\nㄷ. 여학생이 적어도 한 명 뽑힐 확률은 여사건(남학생만 $2$명)을 빼면 $1-\\dfrac{{}_5\\mathrm{C}_2}{{}_8\\mathrm{C}_2}=1-\\dfrac{10}{28}=\\dfrac{9}{14}$이므로 거짓이다.\n따라서 옳은 것은 ㄱ뿐이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률변수와 확률분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이산확률변수 정의, 조합 기반 확률질량함수 식의 정확성, 여사건 확률까지 세 보기를 판별하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "표본공간 8C2와 여사건 확률 9/14를 확인하여 ㄱ만 참이고 ㄴ·ㄷ은 거짓임을 판별",
    "decisiveStep": "분모 8C2 확인 및 여사건 확률 1-10/28=9/14 계산",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "확률변수와 확률분포",
      "l4": "확률질량함수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
      "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
      "why": "확률변수와 확률분포 > 확률질량함수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q08",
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
            "term": "명제",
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
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "파란 구슬 $3$개, 노란 구슬 $3$개가 들어 있는 주머니에서 임의로 $2$개의 구슬을 동시에 꺼낼 때, 꺼낸 구슬 중에서 파란 구슬의 개수를 확률변수 $X$라 하자. 이때 $X$의 표준편차는?",
    "choices": [
      "$\\dfrac{2\\sqrt{3}}{5}$",
      "$\\dfrac{\\sqrt{10}}{5}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2\\sqrt{2}}{5}$",
      "$\\dfrac{\\sqrt{5}}{5}$"
    ],
    "answer": "②",
    "solution": "$6$개의 구슬 중 $2$개를 꺼내는 전체 경우의 수는 $\\binom{6}{2}=15$이다.\n$X=0,1,2$에 대한 확률은\n$$P(X=0)=\\frac{\\binom{3}{2}}{15}=\\frac{1}{5},\\quad P(X=1)=\\frac{\\binom{3}{1}\\binom{3}{1}}{15}=\\frac{3}{5},\\quad P(X=2)=\\frac{\\binom{3}{2}}{15}=\\frac{1}{5}$$\n따라서 $E(X)=0\\cdot\\dfrac{1}{5}+1\\cdot\\dfrac{3}{5}+2\\cdot\\dfrac{1}{5}=1$, $E(X^2)=0\\cdot\\dfrac{1}{5}+1\\cdot\\dfrac{3}{5}+4\\cdot\\dfrac{1}{5}=\\dfrac{7}{5}$이므로\n$$V(X)=\\frac{7}{5}-1^2=\\frac{2}{5}\\implies \\sigma(X)=\\sqrt{\\frac{2}{5}}=\\frac{\\sqrt{10}}{5}$$\n이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "기댓값과 분산 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합으로 이산확률분포표를 직접 작성하고 기댓값·분산·표준편차를 순차적으로 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "조합으로 파란 구슬 개수 분포 (1/5, 3/5, 1/5)를 구해 E(X)=1, V(X)=2/5로 표준편차 sqrt(10)/5 계산",
    "decisiveStep": "분산 2/5에서 양의 제곱근 sqrt(10)/5 유리화",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "시행",
            "src": "stem"
          },
          {
            "term": "확률변수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "표준편차",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "조합",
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
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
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
      "분산·표준편차"
    ],
    "content": "확률변수 $X$에 대하여 $E(X)=3$, $V(X)=4$이고, 확률변수 $Y=aX+b$에 대하여 $E(Y)=14$, $V(Y)=36$이다. 이때 상수 $a$, $b$에 대하여 $ab$의 값은? (단, $a>0$)",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$12$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$V(Y)=a^2 V(X)=4a^2=36$에서 $a^2=9$이고 $a>0$이므로 $a=3$이다.\n또 $E(Y)=aE(X)+b=3(3)+b=14$에서 $b=5$이다.\n따라서 $ab=3\\times 5=15$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "일차변환된 확률변수의 평균과 분산 식을 연립해 두 상수의 곱을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "4a^2=36(a>0)에서 a=3을 구하고 3a+b=14에서 b=5를 구해 ab=15 산출",
    "decisiveStep": "분산 변환 a^2*V(X)=36으로 양수 a=3 결정",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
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
            "term": "곱",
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
    "id": 11,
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
    "content": "수직선의 원점 위에 점 $\\mathrm{P}$가 있다. 한 개의 동전을 던져서 앞면이 나오면 양의 방향으로 $3$만큼, 뒷면이 나오면 음의 방향으로 $1$만큼 점 $\\mathrm{P}$를 이동시킨다고 하자. 동전을 $16$번 던진 후 점 $\\mathrm{P}$의 좌표를 $X$라 할 때, 확률변수 $X$의 분산은?",
    "choices": [
      "$80$",
      "$64$",
      "$48$",
      "$32$",
      "$16$"
    ],
    "answer": "②",
    "solution": "$16$번 중 앞면이 나온 횟수를 $H$라 하면 $H\\sim\\mathrm{B}\\left(16,\\dfrac{1}{2}\\right)$이므로 $V(H)=16\\times\\dfrac{1}{2}\\times\\dfrac{1}{2}=4$이다.\n점 $\\mathrm{P}$의 좌표는 $X=3H-(16-H)=4H-16$이므로\n$$V(X)=V(4H-16)=4^2 V(H)=16\\times 4=64$$\n이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "수직선 위 이동 좌표를 이항분포 확률변수 H의 일차식으로 나타낸 뒤 분산을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "앞면 횟수 H~B(16, 1/2)에 대해 좌표 X=4H-16으로 두고 V(X)=16V(H)=64 계산",
    "decisiveStep": "위치 X=4H-16 일차식 변환",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "시행",
            "src": "stem"
          },
          {
            "term": "좌표",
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "표준정규분포 $\\mathrm{N}(0,1)$을 따르는 확률변수 $Z$에 대하여 $P(-2\\le Z\\le 3)=a$, $P(0\\le Z\\le 3)=b$라 할 때, $P(Z\\ge 2)$를 $a$, $b$를 이용하여 나타낸 것은?",
    "choices": [
      "$1-a+b$",
      "$\\dfrac{1}{2}-a+2b$",
      "$1-2a+b$",
      "$\\dfrac{1}{2}-a+b$",
      "$\\dfrac{1}{2}+a-b$"
    ],
    "answer": "④",
    "solution": "$P(-2\\le Z\\le 3)=P(-2\\le Z\\le 0)+P(0\\le Z\\le 3)=P(-2\\le Z\\le 0)+b=a$이므로 $P(-2\\le Z\\le 0)=a-b$이다.\n표준정규분포의 대칭성에 의해 $P(0\\le Z\\le 2)=P(-2\\le Z\\le 0)=a-b$이다.\n따라서\n$$P(Z\\ge 2)=\\frac{1}{2}-P(0\\le Z\\le 2)=\\frac{1}{2}-(a-b)=\\frac{1}{2}-a+b$$\n이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "표준정규분포의 대칭성과 구간 분할을 이용해 오른쪽 꼬리확률을 문자식으로 표현하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "P(-2<=Z<=0)=a-b와 대칭성으로 P(0<=Z<=2)=a-b를 구해 1/2에서 빼 1/2-a+b 도출",
    "decisiveStep": "P(0<=Z<=2)=P(-2<=Z<=0)=a-b 대칭 전환",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q12",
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
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "어느 회사에서 생산하는 무선 이어폰을 완전히 충전했을 때 연속 재생 시간은 평균이 $240$분, 표준편차가 $20$분인 정규분포를 따른다고 한다. 이 제품 한 대를 임의로 선택할 때, 연속 재생 시간이 $a$분 이상일 확률이 $0.9332$이다. $a$의 값을 아래 표준정규분포표를 이용하여 구한 것은?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$210$",
      "$220$",
      "$230$",
      "$250$",
      "$270$"
    ],
    "answer": "①",
    "solution": "연속 재생 시간을 $X\\sim\\mathrm{N}(240, 20^2)$이라 하자.\n$P(X\\ge a)=0.9332=0.5+0.4332$이므로 표준정규분포에서 $P(Z\\ge -1.5)=0.9332$이다.\n따라서 $\\dfrac{a-240}{20}=-1.5\\implies a-240=-30\\implies a=210$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "stat-chart-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천고_2학기_중간_고2_확률과통계_유사/q13-solution.plan.json",
      "reason": "평균 240의 왼쪽 표준화 값 −1.5에서 시작해 오른쪽으로 색칠한다. 이에 해당하는 시간은 210분이다."
    },
    "solutionImage": "assets/images/23_순천고_2학기_중간_고2_확률과통계_유사/q13-solution.svg",
    "solutionImageAlt": "평균 240의 왼쪽 표준화 값 −1.5에서 시작해 오른쪽으로 색칠한다. 이에 해당하는 시간은 210분이다.",
    "solutionImageCaption": "오른쪽 넓이 0.9332에 대응하는 지점",
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "0.5보다 큰 오른쪽 꼬리확률을 표준정규분포표에서 음수 z값으로 역변환해 경계값을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "P(X>=a)=0.9332=0.5+0.4332에서 표준점수 z=-1.5를 얻어 a=210 역산",
    "decisiveStep": "오른쪽 꼬리확률 0.9332 <=> Z>=-1.5 대응",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q13",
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
            "term": "상수",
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "정규분포를 따르는 두 확률변수 $X$, $Y$의 확률밀도함수를 각각 $f(x)$, $g(x)$라 할 때, 두 함수 $f(x)$, $g(x)$가 다음 조건을 만족시킨다.\n\n\n(가) $f(3)=f(11)$\n(나) 모든 실수 $x$에 대하여 $g(x)=f(x-3)$이다.\n\n\n$P(X\\le 10)-P(X\\le 4)=0.8664$일 때, $P(Y\\le 12)$의 값을 아래 표준정규분포표를 이용하여 구한 것은?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.6915$",
      "$0.7734$",
      "$0.8413$",
      "$0.9332$",
      "$0.9772$"
    ],
    "answer": "③",
    "solution": "조건 (가)에서 $f(3)=f(11)$이므로 $X$의 평균은 $\\mu_X=\\dfrac{3+11}{2}=7$이다.\n$P(4\\le X\\le 10)=0.8664=2\\times 0.4332$이므로 $P(-1.5\\le Z\\le 1.5)=0.8664$에서 $10-7=1.5\\sigma_X\\implies \\sigma_X=2$이다.\n조건 (나)의 $g(x)=f(x-3)$은 $f(x)$의 그래프를 $x$축 방향으로 $+3$만큼 평행이동한 것이므로 $Y\\sim\\mathrm{N}(10, 2^2)$이다.\n따라서 $P(Y\\le 12)=P\\left(Z\\le\\dfrac{12-10}{2}\\right)=P(Z\\le 1.0)=0.5+0.3413=0.8413$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정규분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "stat-chart-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천고_2학기_중간_고2_확률과통계_유사/q14-solution.plan.json",
      "reason": "평균이 7인 f(x)와 평균이 10인 g(x)는 같은 폭이다. 주황은 g(x)에서 12 이하인 영역이다."
    },
    "solutionImage": "assets/images/23_순천고_2학기_중간_고2_확률과통계_유사/q14-solution.svg",
    "solutionImageAlt": "평균이 7인 f(x)와 평균이 10인 g(x)는 같은 폭이다. 주황은 g(x)에서 12 이하인 영역이다.",
    "solutionImageCaption": "정규분포 곡선을 오른쪽으로 3만큼 이동",
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 조건과 구간 확률로 원 정규분포를 결정한 뒤 함수의 평행이동으로 새 확률변수의 분포를 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "f(3)=f(11)로 평균 7과 대칭구간 확률 0.8664로 표준편차 2를 구한 뒤 평행이동 Y~N(10,2^2)에서 P(Y<=12)=0.8413 산출",
    "decisiveStep": "g(x)=f(x-3) 평행이동으로 평균 7+3=10 확정",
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
    "integrationPattern": "FORMULA_LINK",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정규분포",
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
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "어느 제과점에서는 쿠키 $2$개, 마들렌 $2$개, 휘낭시에 $2$개를 상자에 넣은 선물 세트를 판매하려고 한다. 이 제과점에서 만든 쿠키, 마들렌, 휘낭시에 중에서 각각 임의로 $1$개를 택할 때, 모양이 규격에 미달할 확률이 각각 $\\dfrac{1}{4}$, $\\dfrac{1}{5}$, $\\dfrac{1}{6}$이라고 한다. 이 선물 세트 $192$개 중에서 규격에 미달하는 제품이 하나도 들어 있지 않은 선물 세트가 $57$개 이상일 확률을 정규분포로 근사하여 아래 표로 구한 값은? (단, 상자는 규격에 미달하지 않고, 모든 제품의 규격 미달 여부는 서로 독립으로 보며, 연속성 보정은 하지 않는다.)\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.0062$",
      "$0.0228$",
      "$0.0432$",
      "$0.0548$",
      "$0.0668$"
    ],
    "answer": "⑤",
    "solution": "한 세트의 $6$개 제품이 모두 규격을 충족할 확률은\n$$p=\\left(1-\\frac{1}{4}\\right)^2\\left(1-\\frac{1}{5}\\right)^2\\left(1-\\frac{1}{6}\\right)^2=\\left(\\frac{3}{4}\\times\\frac{4}{5}\\times\\frac{5}{6}\\right)^2=\\left(\\frac{1}{2}\\right)^2=\\frac{1}{4}$$\n이다. 따라서 합격 세트 수 $X$는 $\\mathrm{B}\\left(192,\\dfrac{1}{4}\\right)$을 따르므로 $E(X)=192\\times\\dfrac{1}{4}=48$, $V(X)=192\\times\\dfrac{1}{4}\\times\\dfrac{3}{4}=36$, $\\sigma(X)=6$이다.\n정규근사로 $\\mathrm{N}(48, 6^2)$을 따르면\n$$P(X\\ge 57)\\approx P\\left(Z\\ge\\frac{57-48}{6}\\right)=P(Z\\ge 1.5)=0.5-0.4332=0.0668$$\n이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "독립사건의 곱셈정리로 세트당 합격 확률을 먼저 구한 뒤 이항분포의 정규근사로 확률을 구하는 다단계 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "6개 제품 모두 합격할 확률 p=1/4를 구해 B(192,1/4)를 N(48,6^2)로 근사 후 P(Z>=1.5)=0.0668 계산",
    "decisiveStep": "한 세트 합격 확률 p=(3/4*4/5*5/6)^2=1/4 도출",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률",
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
            "term": "독립시행",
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
  },
  {
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 5,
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
    "content": "두 이산확률변수 $X$와 $Y$가 가지는 값이 각각 $1$부터 $15$까지의 자연수이고, 모든 $k=1,2,\\ldots,15$에 대하여 $P(Y=k)=\\dfrac{1}{3}P(X=k)+\\dfrac{2}{45}$이다. $E(X)=11$일 때, $E(Y)$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "④",
    "solution": "기댓값의 정의에 의해\n$$E(Y)=\\sum_{k=1}^{15} k P(Y=k)=\\frac{1}{3}\\sum_{k=1}^{15} k P(X=k)+\\frac{2}{45}\\sum_{k=1}^{15} k$$\n이다. 여기서 $\\sum_{k=1}^{15} k P(X=k)=E(X)=11$이고 $\\sum_{k=1}^{15} k=\\dfrac{15\\times 16}{2}=120$이므로\n$$E(Y)=\\frac{1}{3}\\times 11+\\frac{2}{45}\\times 120=\\frac{11}{3}+\\frac{16}{3}=\\frac{27}{3}=9$$\n이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "확률질량함수 사이의 선형 관계식과 자연수의 합 공식을 결합하여 기댓값을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "E(Y) 시그마 식을 E(X)/3과 (2/45)*sum(k)로 분리해 11/3+16/3=9 계산",
    "decisiveStep": "확률질량함수 관계식을 시그마 기댓값에 선형 대입",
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
    "integrationPattern": "FORMULA_LINK",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률질량함수",
            "src": "stem"
          },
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
          },
          {
            "term": "수열의합",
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
    "content": "빨간 공 $2$개, 노란 공 $3$개, 파란 공 $2$개가 들어 있는 주머니에서 임의로 $3$개의 공을 동시에 꺼내어 색을 확인한 후 다시 넣는 시행에서 꺼낸 $3$개의 공이 두 종류의 색이면 $700$원씩 받는다고 할 때, $210$회의 시행에서 받는 금액의 기댓값은? (단, 한 번의 시행에서 꺼낸 $3$개의 공이 한 종류 또는 세 종류의 색일 때는 돈을 받지 않는다.)",
    "choices": [
      "$92400$원",
      "$84000$원",
      "$77000$원",
      "$66000$원",
      "$46200$원"
    ],
    "answer": "①",
    "solution": "$7$개 중 $3$개를 꺼내는 전체 경우의 수는 $\\binom{7}{3}=35$이다.\n- 한 종류의 색인 경우: 노란 공만 $3$개 꺼내는 $\\binom{3}{3}=1$가지\n- 세 종류의 색인 경우: 각 색에서 $1$개씩 꺼내는 $2\\times 3\\times 2=12$가지\n따라서 정확히 두 종류의 색인 경우는 $35-1-12=22$가지이므로 $1$회 시행에서 상금을 받을 확률은 $\\dfrac{22}{35}$이다.\n그러므로 $210$회 시행에서 받는 총 금액의 기댓값은 $210\\times 700\\times\\dfrac{22}{35}=6\\times 700\\times 22=92400$원이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "조합과 여사건으로 1회 성공확률을 구한 뒤 반복 이항시행 상금의 기댓값을 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "여사건(1색 1가지, 3색 12가지)으로 2색 확률 22/35를 구해 210*700*(22/35)=92400원 계산",
    "decisiveStep": "정확히 두 색 경우의 수 35-1-12=22 산출",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "시행",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "기댓값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "조합",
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
    "content": "어느 지역에서 가구당 한 달 동안 전력 사용량은 평균이 $300$이고 표준편차가 $\\sigma$인 정규분포를 따른다고 한다. 이 지역에서 임의로 추출한 $36$가구의 한 달 동안 전력 사용량의 표본평균을 $\\overline{X}$라 할 때, $P(\\overline{X}\\ge 5\\sigma)=0.8413$이다. 확률 $P\\left(\\overline{X}\\le\\dfrac{9000}{31}\\right)$을 아래 표준정규분포표를 이용하여 구한 것은? (단, 전력 사용량의 단위는 $\\mathrm{kWh}$이다.)\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.1915$ |\n| $1.0$ | $0.3413$ |\n| $1.5$ | $0.4332$ |\n| $2.0$ | $0.4772$ |",
    "choices": [
      "$0.0228$",
      "$0.0668$",
      "$0.1587$",
      "$0.3085$",
      "$0.3413$"
    ],
    "answer": "③",
    "solution": "표본크기 $n=36$이므로 표본평균 $\\overline{X}$는 $\\mathrm{N}\\left(300, \\left(\\dfrac{\\sigma}{6}\\right)^2\\right)$을 따른다.\n$P(\\overline{X}\\ge 5\\sigma)=0.8413=0.5+0.3413$이므로 표준화 값이 $-1.0$이다.\n$$\\frac{5\\sigma-300}{\\sigma/6}=-1\\implies 30\\sigma-1800=-\\sigma\\implies 31\\sigma=1800\\implies \\sigma=\\frac{1800}{31}$$\n따라서 $\\dfrac{\\sigma}{6}=\\dfrac{300}{31}$이고, $\\overline{X}=\\dfrac{9000}{31}$을 표준화하면\n$$z=\\frac{\\frac{9000}{31}-300}{\\frac{300}{31}}=\\frac{-\\frac{300}{31}}{\\frac{300}{31}}=-1.0$$\n이므로 $P\\left(\\overline{X}\\le\\dfrac{9000}{31}\\right)=P(Z\\le -1.0)=0.5-0.3413=0.1587$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "모집단과 표본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "ATTACHED",
      "capability": "stat-chart-figure-v1",
      "path": "archive/tools/geometry-equation/production/plans/23_순천고_2학기_중간_고2_확률과통계_유사/q18-solution.plan.json",
      "reason": "주어진 오른쪽 주황 영역은 0.8413이고, 같은 기준선 왼쪽의 파란 영역은 0.1587이다."
    },
    "solutionImage": "assets/images/23_순천고_2학기_중간_고2_확률과통계_유사/q18-solution.svg",
    "solutionImageAlt": "주어진 오른쪽 주황 영역은 0.8413이고, 같은 기준선 왼쪽의 파란 영역은 0.1587이다.",
    "solutionImageCaption": "표준화 값 −1을 경계로 나눈 두 넓이",
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표본평균의 확률 조건에서 모표준편차 sigma를 먼저 방정식으로 역산한 뒤 다른 경계의 누적확률을 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "표본평균 조건 (5sigma-300)/(sigma/6)=-1로 sigma=1800/31을 구한 뒤 9000/31을 표준화해 0.1587 계산",
    "decisiveStep": "(5sigma-300)/(sigma/6)=-1 방정식으로 sigma 역산",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q18",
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5.1,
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
    "content": "주머니 $\\mathrm{A}$에는 숫자 $1,2,3$이 하나씩 적힌 $3$개의 공이 들어 있고, 주머니 $\\mathrm{B}$에는 숫자 $1,2,3,4$가 하나씩 적힌 $4$개의 공이 들어 있다. 두 주머니 $\\mathrm{A}$, $\\mathrm{B}$와 한 개의 주사위를 사용하여 다음 시행을 한다.\n\n<div class=\"question-note-box\">주사위를 한 번 던져 나온 눈의 수가 $6$의 약수이면 주머니 $\\mathrm{A}$에서 임의로 $2$개의 공을 동시에 꺼내고, $6$의 약수가 아니면 주머니 $\\mathrm{B}$에서 임의로 $2$개의 공을 동시에 꺼낸다. 꺼낸 $2$개의 공에 적혀 있는 수의 차의 절댓값을 기록한 후, 공을 꺼낸 주머니에 이 $2$개의 공을 다시 넣는다.</div>\n\n이 시행을 $2$번 반복하여 기록한 두 수의 평균을 $\\overline{X}$라 할 때, $P\\left(\\overline{X}=\\dfrac{3}{2}\\right)$의 값은?",
    "choices": [
      "$\\dfrac{7}{27}$",
      "$\\dfrac{10}{27}$",
      "$\\dfrac{11}{27}$",
      "$\\dfrac{13}{27}$",
      "$\\dfrac{14}{27}$"
    ],
    "answer": "③",
    "solution": "$6$의 약수는 $1,2,3,6$의 $4$개이므로 $P(\\mathrm{A})=\\dfrac{4}{6}=\\dfrac{2}{3}$, $P(\\mathrm{B})=\\dfrac{1}{3}$이다.\n한 번의 시행에서 기록한 두 수의 차를 $D$라 하면:\n- 주머니 $\\mathrm{A}$($3$쌍): 차가 $1$인 경우는 $2$쌍, 차가 $2$인 경우는 $1$쌍\n- 주머니 $\\mathrm{B}$($6$쌍): 차가 $1$인 경우는 $3$쌍, 차가 $2$인 경우는 $2$쌍\n따라서\n$$P(D=1)=\\frac{2}{3}\\times\\frac{2}{3}+\\frac{1}{3}\\times\\frac{3}{6}=\\frac{4}{9}+\\frac{1}{6}=\\frac{11}{18},\\quad P(D=2)=\\frac{2}{3}\\times\\frac{1}{3}+\\frac{1}{3}\\times\\frac{2}{6}=\\frac{2}{9}+\\frac{1}{9}=\\frac{1}{3}$$\n이다. $2$번 시행에서 $\\overline{X}=\\dfrac{D_1+D_2}{2}=\\dfrac{3}{2}$이려면 $(D_1,D_2)=(1,2)$ 또는 $(2,1)$이어야 하므로\n$$P\\left(\\overline{X}=\\frac{3}{2}\\right)=2\\times\\frac{11}{18}\\times\\frac{1}{3}=\\frac{11}{27}$$\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "주사위 눈 조건에 따른 주머니별 확률을 전확률 정리로 결합한 뒤 2회 독립시행 표본평균이 특정 값이 될 확률을 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "주머니 선택 전확률로 P(D=1)=11/18, P(D=2)=1/3을 구하고 순서쌍 (1,2),(2,1) 독립시행 확률 11/27 계산",
    "decisiveStep": "전확률 정리로 P(D=1), P(D=2) 산출 및 순서쌍 2가지 합산",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "시행",
            "src": "stem"
          },
          {
            "term": "표본평균",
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
    "content": "서술형 1. 서로 다른 두 개의 동전을 던지는 시행을 $120$번 반복할 때, 두 동전 모두 앞면이 나오는 횟수를 확률변수 $X$라 하자. 이때 확률변수 $Y=4X-15$의 평균을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$105$",
    "solution": "서로 다른 두 동전을 $1$번 던져 모두 앞면이 나올 확률은 $\\dfrac{1}{2}\\times\\dfrac{1}{2}=\\dfrac{1}{4}$이므로 $X\\sim\\mathrm{B}\\left(120,\\dfrac{1}{4}\\right)$이다.\n따라서 $E(X)=120\\times\\dfrac{1}{4}=30$이고, 기댓값의 선형성에 의해\n$$E(Y)=E(4X-15)=4E(X)-15=4\\times 30-15=105$$\n이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항분포 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항분포의 평균을 구한 뒤 일차변환 기댓값 공식을 적용하는 기초 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "B(120, 1/4)의 평균 E(X)=30을 구한 뒤 E(4X-15)=4E(X)-15=105 계산",
    "decisiveStep": "E(4X-15)=4E(X)-15 선형성 적용",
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
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q20",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "시행",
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
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "기댓값"
    ],
    "content": "서술형 2. $1$학년 $3$명과 $2$학년 $2$명을 임의로 한 줄로 세우고 앞에서부터 $1,2,3,4,5$의 번호를 부여한다. $1$학년이 받은 번호 중 가장 작은 수를 $X$라 할 때, $E(aX-4)=11$이 되도록 하는 상수 $a$의 값을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$10$",
    "solution": "$2$학년이 $2$명이므로 $1$학년이 처음 나오는 번호 $X$는 $1,2,3$만 가능하다.\n- $P(X=1)=\\dfrac{3}{5}=\\dfrac{6}{10}$\n- $P(X=2)=\\dfrac{2}{5}\\times\\dfrac{3}{4}=\\dfrac{3}{10}$\n- $P(X=3)=\\dfrac{2}{5}\\times\\dfrac{1}{4}=\\dfrac{1}{10}$\n따라서 $E(X)=1\\times\\dfrac{6}{10}+2\\times\\dfrac{3}{10}+3\\times\\dfrac{1}{10}=\\dfrac{15}{10}=\\dfrac{3}{2}$이다.\n$E(aX-4)=aE(X)-4=\\dfrac{3}{2}a-4=11$이므로 $\\dfrac{3}{2}a=15$, 즉 $a=10$이다.",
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
    "difficultyReason": "일렬 배열에서 특정 학년이 처음 등장하는 순번의 확률분포를 직접 구해 기댓값 방정식을 푸는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "최초 1학년 위치 X=1,2,3의 확률을 구해 E(X)=3/2를 산출하고 (3/2)a-4=11에서 a=10 계산",
    "decisiveStep": "X=1,2,3 확률분포 작성 및 E(X)=3/2 산출",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "확률변수",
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
            "term": "기댓값",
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
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "서술형 3. $1$부터 $5$까지의 자연수가 하나씩 적혀 있는 $5$개의 공이 들어 있는 주머니가 있다. 이 주머니에서 임의로 $1$개의 공을 꺼내 적혀 있는 수를 확인한 후 다시 넣는 시행을 $3$번 반복하여 확인한 $3$개의 수의 합을 확률변수 $X$라 하자. $V(aX+5)=96$일 때, 음수 $a$의 값을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$-4$",
    "solution": "$1$회 시행에서 꺼낸 공의 수를 $T$라 하면 $T$는 $1,2,3,4,5$를 각각 $\\dfrac{1}{5}$의 확률로 가진다.\n$$E(T)=\\frac{1+2+3+4+5}{5}=3,\\quad E(T^2)=\\frac{1^2+2^2+3^2+4^2+5^2}{5}=\\frac{55}{5}=11$$\n이므로 $V(T)=11-3^2=2$이다.\n$3$번의 시행이 서로 독립이므로 $X=T_1+T_2+T_3$의 분산은 $V(X)=3V(T)=6$이다.\n$V(aX+5)=a^2 V(X)=6a^2=96$에서 $a^2=16$이고, $a<0$이므로 $a=-4$이다.",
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
    "difficultyReason": "1회 복원추출의 분산을 구한 뒤 독립 반복 시행 합의 분산 가법성과 음수 계수 조건을 적용하는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "1회 추출 T의 분산 V(T)=2를 구해 3회 합 V(X)=6 산출 후 6a^2=96(a<0)에서 a=-4 도출",
    "decisiveStep": "독립 시행 합 X=T1+T2+T3의 분산 가법성 V(X)=3V(T)=6 적용",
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
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_순천고_2학기_중간_고2_확률과통계_유사_Q22",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "시행",
            "src": "stem"
          },
          {
            "term": "확률변수",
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
            "term": "분산",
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
  }
];
