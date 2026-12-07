/* 2023학년도 제일고 고2 2학기 중간고사 확률과 통계 유사시험지 */
window.examTitle = "23_제일고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_제일고_2학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_제일고_2학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_제일고_2학기_중간_고2_확률과통계.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 24,
  "totalScore": 100.0,
  "generatedAt": "2026-11-25"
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
    "variationType": "CONTEXT",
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
    "content": "`<보기>`에서 이산확률변수를 모두 고른 것은?\n\n\n> **<보기>**\n> ㄱ. 어느 도서관의 하루 방문자 수\n> ㄴ. 서울의 한 달간 강수량\n> ㄷ. 임의로 택한 신생아의 키(연속적인 측정값으로 본다)\n> ㄹ. 주사위 $1$개를 $15$번 던질 때 $1$의 눈이 나오는 횟수\n> ㅁ. 어느 공장에서 생산된 건전지의 수명",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ, ㅁ",
      "ㄱ, ㄷ, ㄹ",
      "ㄷ, ㄹ, ㅁ"
    ],
    "answer": "②",
    "solution": "ㄱ의 하루 방문자 수와 ㄹ의 $1$의 눈이 나오는 횟수는 $0,1,2,\\ldots$와 같이 셀 수 있는 값을 가지므로 이산확률변수이다.\n반면 ㄴ의 강수량, ㄷ의 키, ㅁ의 건전지 수명은 어떤 구간에 속하는 모든 실숫값을 가질 수 있으므로 연속확률변수이다.\n따라서 이산확률변수는 ㄱ, ㄹ이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "여러 실생활 변량 중 셀 수 있는 이산확률변수를 정의에 따라 고르는 기초 개념 문항이다.",
    "level": "하",
    "primaryMethod": "도서관 방문자 수·주사위 횟수(가산)와 강수량·키·수명(연속 측정)을 구분해 ㄱ, ㄹ 선택",
    "decisiveStep": "값의 가산성 여부로 이산·연속 분류",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q01",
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
            "term": "이산확률변수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "이산확률변수",
            "src": "stem"
          },
          {
            "term": "연속확률변수",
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
    "points": 3.5,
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
    "content": "어느 웹사이트는 $4$번에 $1$번 꼴로 접속이 지연된다. 오늘 서로 독립인 $32$번의 접속 시도를 했을 때, 접속이 지연된 횟수를 $X$라 하자. 이때 $E(X)+V(X)$의 값은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "④",
    "solution": "$X\\sim\\mathrm{B}\\left(32,\\dfrac{1}{4}\\right)$이므로 $E(X)=32\\times\\dfrac{1}{4}=8$, $V(X)=32\\times\\dfrac{1}{4}\\times\\dfrac{3}{4}=6$이다.\n따라서 $E(X)+V(X)=8+6=14$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "이항분포 B(32, 1/4)의 평균과 분산을 공식에 대입해 바로 합산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "B(32, 1/4)의 평균 E(X)=8과 분산 V(X)=6을 구해 합 14 계산",
    "decisiveStep": "E(X)=np=8, V(X)=npq=6 산출",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q02",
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
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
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
    "content": "연속확률변수 $X$의 확률밀도함수가 $f(x)=3ax$ $(0\\le x\\le 2)$일 때, 상수 $a$의 값은?",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "①",
    "solution": "$y=3ax$ ($0\\le x\\le 2$)와 $x$축이 이루는 도형은 밑변이 $2$, 높이가 $6a$인 삼각형이므로 전체 넓이가 $1$이어야 한다.\n$$\\frac{1}{2}\\times 2\\times 6a = 6a = 1\\implies a=\\frac{1}{6}$$\n따라서 정답은 ①이다.",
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
    "difficultyReason": "원점을 지나는 일차함수 확률밀도함수의 삼각형 넓이가 1임을 이용해 상수를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "삼각형 넓이 (1/2)*2*(6a)=1에서 상수 a=1/6 산출",
    "decisiveStep": "확률밀도함수 전체 넓이 6a=1 등식 수립",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q03",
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
    "points": 3.5,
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
    "content": "확률변수 $Z$가 표준정규분포 $\\mathrm{N}(0,1)$을 따를 때, 아래 표준정규분포표를 이용하여 $P(-1.5\\le Z\\le 1.0)$의 값을 구하면?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.19$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [
      "$0.53$",
      "$0.62$",
      "$0.77$",
      "$0.82$",
      "$0.91$"
    ],
    "answer": "③",
    "solution": "표준정규분포의 대칭성에 의해 $P(-1.5\\le Z\\le 0)=P(0\\le Z\\le 1.5)=0.43$이다.\n따라서 $P(-1.5\\le Z\\le 1.0)=P(-1.5\\le Z\\le 0)+P(0\\le Z\\le 1.0)=0.43+0.34=0.77$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "음수부터 양수까지의 표준정규분포 확률을 표에서 두 값을 읽어 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "표준정규분포 대칭성으로 [-1.5,0]과 [0,1.0] 확률 0.43+0.34=0.77 계산",
    "decisiveStep": "P(-1.5<=Z<=0)=P(0<=Z<=1.5) 대칭 변환",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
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
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "공정한 동전 한 개를 독립적으로 $4$번 던져서 앞면이 나오는 횟수를 확률변수 $X$라 할 때, 확률변수 $Y=2X+1$의 평균과 분산의 합 $E(Y)+V(Y)$는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$X\\sim\\mathrm{B}\\left(4,\\dfrac{1}{2}\\right)$이므로 $E(X)=4\\times\\dfrac{1}{2}=2$, $V(X)=4\\times\\dfrac{1}{2}\\times\\dfrac{1}{2}=1$이다.\n따라서 $E(Y)=2E(X)+1=5$, $V(Y)=2^2 V(X)=4$이므로 $E(Y)+V(Y)=5+4=9$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "동전 이항분포의 평균·분산을 구하고 일차변환 공식을 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "B(4,1/2)에서 E(X)=2, V(X)=1을 구하고 Y=2X+1의 평균 5와 분산 4를 더해 9 산출",
    "decisiveStep": "E(2X+1)=2E(X)+1, V(2X+1)=4V(X) 변환 적용",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q05",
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
    "content": "확률변수 $X$의 확률질량함수가 $P(X=x)=\\dfrac{k}{x(x+1)}$ $(x=1,2,3,\\ldots,11)$일 때, $P(X=1)$의 값은? (단, $k$는 상수이다.)",
    "choices": [
      "$\\dfrac{5}{11}$",
      "$\\dfrac{6}{11}$",
      "$\\dfrac{7}{11}$",
      "$\\dfrac{8}{11}$",
      "$\\dfrac{9}{11}$"
    ],
    "answer": "②",
    "solution": "확률의 총합이 $1$이므로 부분분수 분해를 이용하면\n$$\\sum_{x=1}^{11}\\frac{k}{x(x+1)}=k\\sum_{x=1}^{11}\\left(\\frac{1}{x}-\\frac{1}{x+1}\\right)=k\\left(1-\\frac{1}{12}\\right)=\\frac{11}{12}k=1$$\n따라서 $k=\\dfrac{12}{11}$이므로 $P(X=1)=\\dfrac{k}{1\\times 2}=\\dfrac{1}{2}\\times\\dfrac{12}{11}=\\dfrac{6}{11}$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "부분분수 분해로 확률질량함수의 총합을 계산해 상수 k를 결정하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "부분분수 소거합 (11/12)k=1로 k=12/11을 구하고 P(X=1)=6/11 계산",
    "decisiveStep": "1/{x(x+1)}=1/x-1/(x+1) 망원급수 합 11/12 도출",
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
    "integrationPattern": "FORMULA_LINK",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q06",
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
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "부분분수",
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "확률변수 $X$가 이항분포 $\\mathrm{B}(n,p)$를 따르고 $E(X)=24$, $E(X^2)=592$일 때, $n$의 값은?",
    "choices": [
      "$72$",
      "$76$",
      "$80$",
      "$96$",
      "$108$"
    ],
    "answer": "①",
    "solution": "$V(X)=E(X^2)-\\{E(X)\\}^2=592-24^2=592-576=16$이다.\n$np=24$이고 $np(1-p)=16$이므로 $1-p=\\dfrac{16}{24}=\\dfrac{2}{3}$, 즉 $p=\\dfrac{1}{3}$이다.\n따라서 $n\\times\\dfrac{1}{3}=24$에서 $n=72$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "이차모멘트에서 분산을 먼저 구한 뒤 이항분포의 평균·분산 비로 시행 횟수 n을 역산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "V(X)=592-24^2=16을 구한 뒤 1-p=16/24=2/3에서 p=1/3, n=72 역산",
    "decisiveStep": "V(X)=E(X^2)-{E(X)}^2=16 계산 후 V(X)/E(X)=1-p 적용",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q07",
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
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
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
    "content": "확률변수 $X$에 대하여 $E(3X-1)=5$, $E((X-1)^2)=4$일 때, $V(1-3X)$의 값은?",
    "choices": [
      "$9$",
      "$18$",
      "$24$",
      "$27$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$E(3X-1)=3E(X)-1=5$에서 $E(X)=2$이다.\n또 $E((X-1)^2)=E(X^2)-2E(X)+1=E(X^2)-4+1=4$이므로 $E(X^2)=7$이다.\n따라서 $V(X)=E(X^2)-\\{E(X)\\}^2=7-2^2=3$이므로 $V(1-3X)=(-3)^2 V(X)=9\\times 3=27$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "제곱식의 기댓값을 전개해 원 확률변수의 이차모멘트와 분산을 구하고 일차변환 분산을 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "E(X)=2와 E((X-1)^2)=4 전개로 E(X^2)=7, V(X)=3을 구해 V(1-3X)=27 계산",
    "decisiveStep": "E((X-1)^2)=E(X^2)-2E(X)+1 전개",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q08",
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
    "content": "$0<p<1$인 실수 $p$에 대하여 확률변수 $X$가 이항분포 $\\mathrm{B}(64, p)$를 따르고 $P(X=63)=64P(X=64)$를 만족시킬 때, $E(X)+\\sigma(X)$의 값은?",
    "choices": [
      "$32$",
      "$34$",
      "$36$",
      "$38$",
      "$40$"
    ],
    "answer": "③",
    "solution": "$P(X=63)=\\binom{64}{63}p^{63}(1-p)=64p^{63}(1-p)$이고 $P(X=64)=p^{64}$이다.\n$64p^{63}(1-p)=64p^{64}$ ($p\\ne 0$)에서 $1-p=p$, 즉 $p=\\dfrac{1}{2}$이다.\n따라서 $E(X)=64\\times\\dfrac{1}{2}=32$, $V(X)=64\\times\\dfrac{1}{2}\\times\\dfrac{1}{2}=16$, $\\sigma(X)=4$이므로 $E(X)+\\sigma(X)=32+4=36$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "이항분포의 두 인접 확률 관계식에서 성공확률 p를 구하고 평균과 표준편차를 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "확률질량함수 등식 64p^{63}(1-p)=64p^{64}에서 p=1/2를 구해 E(X)=32, sigma(X)=4 합산 36 산출",
    "decisiveStep": "P(X=63)=64P(X=64)에서 p=1/2 결정",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q09",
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "확률변수 $X$의 확률질량함수가 $P(X=x)=\\binom{90}{x}\\dfrac{2^{90-x}}{3^{90}}$ $(x=0,1,2,\\ldots,90)$일 때, $V\\left(\\dfrac{1}{2}X+5\\right)$의 값은?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "$\\dfrac{2^{90-x}}{3^{90}}=\\left(\\dfrac{1}{3}\\right)^x\\left(\\dfrac{2}{3}\\right)^{90-x}$이므로 $X\\sim\\mathrm{B}\\left(90,\\dfrac{1}{3}\\right)$이다.\n따라서 $V(X)=90\\times\\dfrac{1}{3}\\times\\dfrac{2}{3}=20$이므로 $V\\left(\\dfrac{1}{2}X+5\\right)=\\left(\\dfrac{1}{2}\\right)^2 V(X)=\\dfrac{1}{4}\\times 20=5$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "변형된 지수 분수꼴의 확률질량함수로부터 이항분포의 모수를 읽어 일차변환 분산을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "확률질량함수를 B(90, 1/3)으로 인식해 V(X)=20을 구하고 V(X/2+5)=5 계산",
    "decisiveStep": "2^{90-x}/3^{90}을 (1/3)^x(2/3)^{90-x}로 변형",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q10",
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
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
    "content": "다음 중 $-2\\le x\\le 2$에서 정의된 확률밀도함수가 될 수 있는 것은?",
    "choices": [
      "$f(x)=\\dfrac{1}{4}|x|$",
      "$g(x)=\\dfrac{1}{4}x$",
      "$h(x)=\\dfrac{1}{2}$",
      "$i(x)=\\dfrac{1}{4}(x+1)$",
      "$j(x)=\\dfrac{1}{2}(2-x)$"
    ],
    "answer": "①",
    "solution": "확률밀도함수는 구간 $[-2,2]$에서 항상 $0$ 이상이고 그래프와 $x$축 사이의 전체 넓이가 $1$이어야 한다.\n- ② $g(x)$와 ④ $i(x)$는 구간 내에 음수인 부분이 있으므로 탈락이다.\n- ③ $h(x)=\\dfrac{1}{2}$의 넓이는 $\\dfrac{1}{2}\\times 4=2\\ne 1$이다.\n- ⑤ $j(x)=\\dfrac{1}{2}(2-x)$의 넓이는 $\\dfrac{1}{2}\\times 4\\times 2=4\\ne 1$이다.\n- ① $f(x)=\\dfrac{1}{4}|x|$는 항상 $0$ 이상이며, 좌우 두 삼각형의 넓이 합이 $2\\times\\left(\\dfrac{1}{2}\\times 2\\times\\dfrac{1}{2}\\right)=1$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "주어진 5개 함수의 부호와 구간 넓이를 하나씩 점검해 확률밀도함수의 성질을 만족하는 함수를 고르는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "[-2,2]에서 비음수 조건과 전체 넓이 1 조건을 검증해 f(x)=|x|/4 선택",
    "decisiveStep": "비음수 여부 및 정적분 넓이 1 동시 검증",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "함수",
            "src": "stem"
          },
          {
            "term": "구간",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률밀도함수",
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "두 확률변수 $X$, $Y$가 각각 정규분포 $\\mathrm{N}(40, 25)$, $\\mathrm{N}(70, 36)$을 따를 때, $P(30\\le X\\le 35)=P(k\\le Y\\le 82)$를 만족시키는 상수 $k$의 값은?",
    "choices": [
      "$72$",
      "$73$",
      "$74$",
      "$76$",
      "$82$"
    ],
    "answer": "④",
    "solution": "$X\\sim\\mathrm{N}(40, 5^2)$이므로 $P(30\\le X\\le 35)=P(-2\\le Z\\le -1)=P(1\\le Z\\le 2)$이다.\n$Y\\sim\\mathrm{N}(70, 6^2)$이므로 $P(k\\le Y\\le 82)=P\\left(\\dfrac{k-70}{6}\\le Z\\le 2\\right)$이다.\n두 확률이 같으려면 $\\dfrac{k-70}{6}=1$이어야 하므로 $k=76$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "서로 다른 두 정규분포 구간을 표준화하고 대칭성을 이용해 미지의 구간 끝값을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "[-2,-1]을 대칭성으로 [1,2]로 바꾼 뒤 (k-70)/6=1을 풀어 k=76 산출",
    "decisiveStep": "P(-2<=Z<=-1)=P(1<=Z<=2) 대칭 치환",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q12",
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
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "어느 고등학교 $2$학년 학생 $600$명의 몸무게는 평균이 $62\\,\\mathrm{kg}$, 표준편차가 $5\\,\\mathrm{kg}$인 정규분포를 따른다고 할 때, 아래 표준정규분포표를 이용하여 몸무게가 $57\\,\\mathrm{kg}$ 이하인 예상 학생 수를 어림하면?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.19$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [
      "$78$",
      "$84$",
      "$90$",
      "$96$",
      "$102$"
    ],
    "answer": "④",
    "solution": "몸무게를 $X\\sim\\mathrm{N}(62, 5^2)$이라 하면 $57\\,\\mathrm{kg}$의 표준점수는 $z=\\dfrac{57-62}{5}=-1.0$이다.\n$P(X\\le 57)=P(Z\\le -1.0)=0.5-0.34=0.16$이므로 구하는 학생 수는 $600\\times 0.16=96$명이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "실생활 정규분포 변량을 표준화해 해당 비율과 전체 인원수를 곱하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "57을 표준화해 P(Z<=-1)=0.16을 구하고 전체 600명을 곱해 96명 산출",
    "decisiveStep": "표준화 z=-1 및 왼쪽 꼬리확률 0.5-0.34=0.16 계산",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q13",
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "어느 회사에서 생산하는 생수 한 병의 용량은 평균이 $500\\,\\mathrm{mL}$, 표준편차가 $4\\,\\mathrm{mL}$인 정규분포를 따른다고 한다. 이 회사에서 생산한 생수 한 병의 용량이 $506\\,\\mathrm{mL}$ 이상일 확률을 아래 표준정규분포표를 이용하여 구하면?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.19$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [
      "$0.02$",
      "$0.05$",
      "$0.07$",
      "$0.16$",
      "$0.43$"
    ],
    "answer": "③",
    "solution": "생수 용량을 $X\\sim\\mathrm{N}(500, 4^2)$이라 하면 $506\\,\\mathrm{mL}$의 표준점수는 $z=\\dfrac{506-500}{4}=1.5$이다.\n따라서 $P(X\\ge 506)=P(Z\\ge 1.5)=0.5-0.43=0.07$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "주어진 정규분포의 오른쪽 꼬리 확률을 표준화와 표 조회로 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "506을 표준화해 z=1.5를 얻고 오른쪽 꼬리확률 0.5-0.43=0.07 계산",
    "decisiveStep": "P(Z>=1.5)=0.5-P(0<=Z<=1.5) 적용",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q14",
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "확률변수 $X$가 정규분포 $\\mathrm{N}(50, 25)$를 따를 때, 함수 $F(x)=P(X\\le x)$에 대하여 $F(x+16)-F(x)$의 값이 최대가 되도록 하는 $x$의 값은?",
    "choices": [
      "$34$",
      "$36$",
      "$38$",
      "$40$",
      "$42$"
    ],
    "answer": "⑤",
    "solution": "$F(x+16)-F(x)=P(x<X\\le x+16)$은 길이가 $16$인 구간의 확률이다.\n정규분포 곡선은 평균 $50$에 대하여 대칭이고 평균에서 가장 높으므로, 구간의 중점 $\\dfrac{x+(x+16)}{2}=x+8$이 평균 $50$과 일치할 때 확률이 최대이다.\n따라서 $x+8=50$에서 $x=42$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "정규분포 곡선의 단봉 대칭성을 이용해 길이가 일정한 구간의 확률이 최대가 되는 위치를 찾는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "구간 (x, x+16]의 중점 x+8을 평균 50과 일치시켜 최댓값 조건 x=42 도출",
    "decisiveStep": "일정 길이 구간확률 최대 <=> 구간 중점=평균",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q15",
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
            "term": "최댓값",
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.8,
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
    "content": "어느 사격 선수가 표적을 맞힐 확률이 $\\dfrac{4}{5}$이다. 이 선수가 서로 독립적으로 $400$발을 쏠 때, 아래 표준정규분포표를 이용하여 $332$발 이상 표적을 맞힐 확률을 연속성 보정 없이 정규분포로 근사하면?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.19$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [
      "$0.07$",
      "$0.08$",
      "$0.16$",
      "$0.43$",
      "$0.93$"
    ],
    "answer": "①",
    "solution": "맞힌 횟수 $X$는 $\\mathrm{B}\\left(400,\\dfrac{4}{5}\\right)$를 따르므로 $E(X)=400\\times\\dfrac{4}{5}=320$, $V(X)=400\\times\\dfrac{4}{5}\\times\\dfrac{1}{5}=64$, $\\sigma(X)=8$이다.\n따라서 $X$는 근사적으로 $\\mathrm{N}(320, 8^2)$을 따르므로\n$$P(X\\ge 332)\\approx P\\left(Z\\ge\\frac{332-320}{8}\\right)=P(Z\\ge 1.5)=0.5-0.43=0.07$$\n이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "시행 횟수가 큰 이항분포를 정규분포로 근사하여 표준정규분포표로 확률을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "B(400, 4/5)를 N(320, 8^2)로 정규근사한 뒤 z=1.5 오른쪽 확률 0.07 계산",
    "decisiveStep": "E(X)=320, sigma(X)=8 산출 후 정규근사 표준화",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q16",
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
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "흰 공 $3$개, 검은 공 $x$개가 들어 있는 주머니에서 임의로 $1$개의 공을 꺼내어 색을 확인하고 다시 넣는 시행을 $n$번 반복할 때, 검은 공이 나오는 횟수를 확률변수 $X$라 하자. 확률변수 $X$의 평균이 $12$, 분산이 $3$일 때, 자연수 $n$의 값은?",
    "choices": [
      "$12$",
      "$16$",
      "$18$",
      "$20$",
      "$24$"
    ],
    "answer": "②",
    "solution": "검은 공이 나올 확률을 $p$라 하면 $X\\sim\\mathrm{B}(n,p)$이고 $np=12$, $np(1-p)=3$이다.\n두 식을 나누면 $1-p=\\dfrac{3}{12}=\\dfrac{1}{4}$이므로 $p=\\dfrac{3}{4}$이다.\n따라서 $n\\times\\dfrac{3}{4}=12$에서 $n=16$이다. (이때 $\\dfrac{x}{x+3}=\\dfrac{3}{4}$에서 $x=9$로 자연수 조건을 만족한다.)\n따라서 정답은 ②이다.",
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
    "difficultyReason": "복원추출 이항분포의 평균과 분산 조건을 연립해 시행 횟수 n을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "np=12와 np(1-p)=3을 나누어 p=3/4를 구한 뒤 시행 횟수 n=16 역산",
    "decisiveStep": "1-p=V(X)/E(X)=1/4 도출",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "시행",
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
            "term": "연립방정식",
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
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3.8,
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
    "content": "어느 대학교 도서관의 전체 도서 중 $20\\%$가 과학 도서라고 한다. 도서를 한 권 뽑아 종류를 기록하고 되돌려 놓는 시행을 독립적으로 $1600$번 반복할 때, 과학 도서가 나오는 횟수가 $336$ 이상 $352$ 이하일 확률을 연속성 보정 없이 정규분포로 근사하면?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.19$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [
      "$0.07$",
      "$0.09$",
      "$0.12$",
      "$0.14$",
      "$0.16$"
    ],
    "answer": "④",
    "solution": "과학 도서의 수 $X$는 $\\mathrm{B}(1600, 0.2)$를 따르므로 $E(X)=1600\\times 0.2=320$, $V(X)=1600\\times 0.2\\times 0.8=256$, $\\sigma(X)=16$이다.\n정규근사로 $\\mathrm{N}(320, 16^2)$을 따르면 $336$과 $352$의 표준점수는 각각 $1.0$, $2.0$이므로\n$$P(336\\le X\\le 352)\\approx P(1.0\\le Z\\le 2.0)=0.48-0.34=0.14$$\n이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "표본 이항분포를 정규분포로 근사한 뒤 양쪽 양수 구간의 차로 확률을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "B(1600, 0.2)를 N(320, 16^2)로 정규근사해 P(1<=Z<=2)=0.48-0.34=0.14 계산",
    "decisiveStep": "평균 320, 표준편차 16 산출 및 [1,2] 구간 차 계산",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q18",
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
    "content": "$\\displaystyle\\sum_{x=0}^{12}x^2\\binom{12}{x}\\left(\\frac{1}{3}\\right)^x\\left(\\frac{2}{3}\\right)^{12-x}$의 값은?",
    "choices": [
      "$16$",
      "$\\dfrac{52}{3}$",
      "$\\dfrac{56}{3}$",
      "$20$",
      "$\\dfrac{64}{3}$"
    ],
    "answer": "③",
    "solution": "$X\\sim\\mathrm{B}\\left(12,\\dfrac{1}{3}\\right)$이라 하면 주어진 급수는 $E(X^2)$과 같다.\n$E(X)=12\\times\\dfrac{1}{3}=4$, $V(X)=12\\times\\dfrac{1}{3}\\times\\dfrac{2}{3}=\\dfrac{8}{3}$이므로\n$$E(X^2)=V(X)+\\{E(X)\\}^2=\\frac{8}{3}+4^2=\\frac{8}{3}+16=\\frac{56}{3}$$\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "이항분포 확률질량함수가 포함된 x^2 급수를 이차모멘트 E(X^2)으로 해석해 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "이항계수 급수를 B(12, 1/3)의 E(X^2)으로 치환해 8/3+16=56/3 계산",
    "decisiveStep": "급수 합=E(X^2)=V(X)+{E(X)}^2 변환",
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
    "integrationPattern": "EQUIVALENT_REFORMULATION",
    "item4slot": {
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "수열",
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
    "content": "원점 $\\mathrm{O}$를 출발하여 좌표평면 위를 움직이는 점 $\\mathrm{P}(x,y)$가 있다. 각 면에 $1,2,3,4$가 적힌 정사면체를 던져서 $4$의 눈이 나오면 $x$축의 양의 방향으로 $3$만큼, 그 이외의 눈이 나오면 $y$축의 양의 방향으로 $2$만큼 움직인다. 정사면체를 $16$회 던질 때, 점 $\\mathrm{P}$의 좌표 $(x,y)$의 기댓값은?",
    "choices": [
      "$(8, 16)$",
      "$(8, 24)$",
      "$(12, 16)$",
      "$(12, 20)$",
      "$(12, 24)$"
    ],
    "answer": "⑤",
    "solution": "$4$의 눈이 나온 횟수를 $K$라 하면 $K\\sim\\mathrm{B}\\left(16,\\dfrac{1}{4}\\right)$이므로 $E(K)=16\\times\\dfrac{1}{4}=4$이다.\n점 $\\mathrm{P}$의 좌표는 $x=3K$, $y=2(16-K)$이므로\n$$E(x)=3E(K)=3\\times 4=12,\\quad E(y)=2(16-E(K))=2\\times 12=24$$\n이다. 따라서 점 $\\mathrm{P}$의 좌표의 기댓값은 $(12, 24)$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "평면 위 이동 좌표를 이항분포 횟수의 일차식으로 나타내어 x좌표와 y좌표의 기댓값을 각각 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "4의 눈 횟수 K~B(16, 1/4)의 평균 4로 x=3K, y=2(16-K)의 기댓값 (12, 24) 산출",
    "decisiveStep": "x=3K, y=2(16-K) 좌표 표현 및 기댓값 선형성 적용",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q20",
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
            "term": "기댓값",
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "한 개의 주사위를 $n$번 던져 나온 눈의 수가 $3$의 배수인 횟수를 확률변수 $X$라 하자. $P\\left(\\left|X-\\dfrac{n}{3}\\right|\\le 10\\right)\\ge 0.96$을 만족시키는 자연수 $n$의 최댓값을 이항분포를 연속성 보정 없이 정규분포로 근사하여 구한 것은? (단, 각 던지기는 독립이고 $n\\ge40$이며, $P(|Z|\\le2)=0.96$으로 계산한다.)\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.19$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [
      "$112$",
      "$113$",
      "$114$",
      "$120$",
      "$128$"
    ],
    "answer": "①",
    "solution": "$X\\sim\\mathrm{B}\\left(n,\\dfrac{1}{3}\\right)$이므로 $E(X)=\\dfrac{n}{3}$, $V(X)=\\dfrac{2n}{9}$, $\\sigma(X)=\\dfrac{\\sqrt{2n}}{3}$이다.\n$n\\ge 40$이므로 $X$를 $\\mathrm{N}\\left(\\dfrac{n}{3}, \\left(\\dfrac{\\sqrt{2n}}{3}\\right)^2\\right)$으로 근사하면\n$$P\\left(\\left|X-\\frac{n}{3}\\right|\\le 10\\right)\\approx P\\left(|Z|\\le\\frac{10}{\\sigma(X)}\\right)\\ge 0.96=P(|Z|\\le 2.0)$$\n이어야 한다. 따라서 $\\dfrac{10}{\\sigma(X)}\\ge 2.0\\implies \\sigma(X)=\\dfrac{\\sqrt{2n}}{3}\\le 5$이므로\n$$\\sqrt{2n}\\le 15\\implies 2n\\le 225\\implies n\\le 112.5$$\n이다. 그러므로 자연수 $n$의 최댓값은 $112$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "이항분포의 정규근사에서 중심 대칭 구간 확률이 0.96 이상일 조건을 표준편차의 부등식으로 바꾸어 자연수 n의 최댓값을 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "표준화 반폭 10/(sqrt(2n)/3)>=2.0 부등식을 풀어 n<=112.5에서 최댓값 112 산출",
    "decisiveStep": "P(|Z|<=2.0)=0.96으로 sigma(X)<=5 부등식 도출",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "표준정규분포",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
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
    "content": "빨간 공 $4$개와 파란 공 $2$개가 들어 있는 주머니에서 임의로 $2$개의 공을 동시에 꺼낼 때, 꺼낸 빨간 공의 개수를 확률변수 $X$라 하자. 다음 물음에 답하는 과정을 서술하시오.\n\n\n(1) $X$의 확률분포를 표로 나타내시오.\n(2) 확률변수 $X$의 확률질량함수를 쓰시오.\n(3) 평균 $E(X)$와 분산 $V(X)$를 구하시오.",
    "choices": [],
    "answer": "$P(X=0)=\\dfrac{1}{15},\\ P(X=1)=\\dfrac{8}{15},\\ P(X=2)=\\dfrac{2}{5};\\ E(X)=\\dfrac{4}{3},\\ V(X)=\\dfrac{16}{45}$",
    "solution": "전체 경우의 수는 $\\binom{6}{2}=15$이고 $X$의 값은 $0,1,2$이다.\n\n\n(1) 확률분포표:\n\n\n| $X$ | $0$ | $1$ | $2$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $\\dfrac{1}{15}$ | $\\dfrac{8}{15}$ | $\\dfrac{2}{5}$ | $1$ |\n\n\n(2) 확률질량함수는 $P(X=x)=\\dfrac{\\binom{4}{x}\\binom{2}{2-x}}{\\binom{6}{2}}$ $(x=0,1,2)$이다.\n\n\n(3) 평균과 제곱의 평균을 구하면\n$$E(X)=0\\cdot\\frac{1}{15}+1\\cdot\\frac{8}{15}+2\\cdot\\frac{6}{15}=\\frac{20}{15}=\\frac{4}{3}$$\n$$E(X^2)=0^2\\cdot\\frac{1}{15}+1^2\\cdot\\frac{8}{15}+2^2\\cdot\\frac{6}{15}=\\frac{32}{15}$$\n이므로 분산은\n$$V(X)=\\frac{32}{15}-\\left(\\frac{4}{3}\\right)^2=\\frac{96-80}{45}=\\frac{16}{45}$$\n이다.",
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
    "difficultyReason": "비복원 추출 확률분포표를 작성하고 확률질량함수, 평균, 분산을 단계적으로 서술하는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "조합으로 확률분포표와 확률질량함수를 작성하고 E(X)=4/3, V(X)=16/45 순차 계산",
    "decisiveStep": "분포표 작성 후 E(X^2)-{E(X)}^2=16/45 산출",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q22",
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
            "term": "확률분포표",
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
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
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
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "content": "어느 시험에서 전체 응시자의 시험 점수를 확률변수 $X$라 하자. $X$의 평균이 $m$점, 표준편차가 $\\sigma$점일 때, $H=50+12\\left(\\dfrac{X-m}{\\sigma}\\right)$를 표준점수라 한다. 다음 물음에 답하는 과정을 서술하시오.\n\n\n(1) 표준점수 $H$의 평균을 구하시오.\n(2) 표준점수 $H$의 표준편차를 구하시오.\n(3) 전체 응시자의 시험 점수의 평균이 $60$점, 표준편차가 $15$점일 때, 시험 점수가 $82.5$점인 응시자의 표준점수는 몇 점인지 구하시오.",
    "choices": [],
    "answer": "(1) $50$, (2) $12$, (3) $68$점",
    "solution": "$Z=\\dfrac{X-m}{\\sigma}$라 하면 $E(Z)=0$, $\\sigma(Z)=1$이고 $H=50+12Z$이다.\n(1) $E(H)=50+12E(Z)=50+0=50$\n(2) $\\sigma(H)=|12|\\sigma(Z)=12\\times 1=12$\n(3) $m=60$, $\\sigma=15$, $X=82.5$를 대입하면 $Z=\\dfrac{82.5-60}{15}=\\dfrac{22.5}{15}=1.5$이므로\n$$H=50+12\\times 1.5=50+18=68$$\n따라서 표준점수는 $68$점이다.",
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
    "difficultyReason": "표준화된 변수의 일차변환으로 정의된 표준점수의 평균·표준편차와 실제 점수의 환산값을 구하는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "표준화 변수 Z의 평균 0, 표준편차 1로 E(H)=50, sigma(H)=12를 구하고 X=82.5 대입해 68점 계산",
    "decisiveStep": "Z=(X-m)/sigma에 대해 E(Z)=0, sigma(Z)=1 적용",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q23",
      "format": "서답형",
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
            "term": "평균",
            "src": "stem"
          },
          {
            "term": "표준편차",
            "src": "stem"
          },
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
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "content": "어느 공장에서 생산되는 제품의 길이는 평균이 $70\\,\\mathrm{mm}$, 표준편차가 $3\\,\\mathrm{mm}$인 정규분포를 따른다고 한다. 이 공장에서 생산된 제품의 검사 과정에서 길이가 $64\\,\\mathrm{mm}$ 미만이거나 $76\\,\\mathrm{mm}$ 초과인 것은 불량품으로 판정한다. 제품의 길이는 서로 독립이며 이항분포는 연속성 보정 없이 정규분포로 근사한다. 아래 표를 이용하여 생산된 제품 $3750$개 중에서 불량품의 개수가 $162$개 이상일 확률을 구하는 과정을 서술하시오.\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $0.5$ | $0.19$ |\n| $1.0$ | $0.34$ |\n| $1.5$ | $0.43$ |\n| $2.0$ | $0.48$ |",
    "choices": [],
    "answer": "$0.16$",
    "solution": "제품 길이를 $X\\sim\\mathrm{N}(70, 3^2)$이라 하면 $64=70-2\\times 3$, $76=70+2\\times 3$이므로 제품 한 개가 불량품일 확률은\n$$p=P(X<64)+P(X>76)=P(Z<-2.0)+P(Z>2.0)=2(0.5-0.48)=0.04$$\n이다. $3750$개 중 불량품의 개수를 $Y$라 하면 $Y\\sim\\mathrm{B}(3750, 0.04)$이므로\n$$E(Y)=3750\\times 0.04=150,\\quad V(Y)=3750\\times 0.04\\times 0.96=144,\\quad \\sigma(Y)=12$$\n이다. 따라서 $Y$를 근사적으로 $\\mathrm{N}(150, 12^2)$으로 보면\n$$P(Y\\ge 162)\\approx P\\left(Z\\ge\\frac{162-150}{12}\\right)=P(Z\\ge 1.0)=0.5-0.34=0.16$$\n이다.",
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
    "difficultyReason": "정규분포에서 불량 확률을 먼저 구한 뒤 그 불량률을 모수로 하는 이항분포를 다시 정규근사해 확률을 구하는 2단계 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "정규분포 양쪽 꼬리로 불량률 p=0.04를 구해 B(3750, 0.04)를 N(150, 12^2)로 근사 후 P(Z>=1)=0.16 계산",
    "decisiveStep": "불량률 p=0.04 산출 후 B(3750, 0.04)->N(150, 12^2) 2단계 정규근사",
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
      "questionUid": "23_제일고_2학기_중간_고2_확률과통계_유사_Q24",
      "format": "서답형",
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
  }
];
