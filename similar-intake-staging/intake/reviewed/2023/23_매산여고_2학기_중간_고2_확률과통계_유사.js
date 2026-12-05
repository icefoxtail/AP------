/* 2023학년도 매산여고 고2 2학기 중간고사 확률과 통계 유사시험지 */
window.examTitle = "23_매산여고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_매산여고_2학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_매산여고_2학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_매산여고_2학기_중간_고2_확률과통계.js",
  "examFolder": "2mid",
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
    "points": 4.1,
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
    "content": "서로 다른 두 개의 주사위를 동시에 던지는 시행을 $162$번 반복할 때, 두 눈의 수의 차가 $4$가 되는 횟수를 확률변수 $X$라 하자. 이때 $X$의 평균과 표준편차의 합은?",
    "choices": [
      "$18$",
      "$20$",
      "$22$",
      "$24$",
      "$26$"
    ],
    "answer": "③",
    "solution": "두 눈의 수의 차가 $4$인 경우는 $(1,5),(5,1),(2,6),(6,2)$의 $4$가지이고 전체 경우는 $36$가지이므로 한 번의 시행에서 일어날 확률은 $p=\\dfrac{4}{36}=\\dfrac{1}{9}$이다.\n따라서 $X\\sim\\mathrm{B}\\left(162,\\dfrac{1}{9}\\right)$이므로\n$$E(X)=162\\times\\frac{1}{9}=18,\\quad V(X)=162\\times\\frac{1}{9}\\times\\frac{8}{9}=16$$\n이고 $\\sigma(X)=\\sqrt{16}=4$이다. 따라서 평균과 표준편차의 합은 $18+4=22$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "한 번의 시행 확률을 구해 이항분포 B(n, p)의 평균과 표준편차를 공식으로 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "주사위 차 4 사건 확률 p=1/9를 구해 B(162, 1/9)의 평균 18과 표준편차 4 합산",
    "decisiveStep": "E(X)=18, V(X)=16으로부터 sigma(X)=4 도출",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q01",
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
    "points": 3.9,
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
    "content": "확률변수 $X$가 이항분포 $\\mathrm{B}\\left(48,\\dfrac{1}{4}\\right)$을 따를 때, $X^2$의 평균은?",
    "choices": [
      "$153$",
      "$155$",
      "$157$",
      "$159$",
      "$161$"
    ],
    "answer": "①",
    "solution": "$X\\sim\\mathrm{B}\\left(48,\\dfrac{1}{4}\\right)$이므로 $E(X)=48\\times\\dfrac{1}{4}=12$, $V(X)=48\\times\\dfrac{1}{4}\\times\\dfrac{3}{4}=9$이다.\n따라서 $E(X^2)=V(X)+\\{E(X)\\}^2=9+12^2=9+144=153$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "이항분포의 평균과 분산을 공식으로 구한 뒤 E(X^2)=V(X)+{E(X)}^2에 대입하는 단순 계산 문항이다.",
    "level": "하",
    "primaryMethod": "이항분포 B(48, 1/4)에서 E(X)=12, V(X)=9를 구해 E(X^2)=V(X)+{E(X)}^2=153 계산",
    "decisiveStep": "E(X^2)=9+12^2=153 산출",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q02",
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
      "이항분포의 확률"
    ],
    "content": "어느 농구 선수의 자유투 성공률이 $\\dfrac{1}{4}$이다. 이 선수가 자유투를 $4$번 시도하여 $3$번 이상 성공할 확률은?",
    "choices": [
      "$\\dfrac{7}{256}$",
      "$\\dfrac{9}{256}$",
      "$\\dfrac{11}{256}$",
      "$\\dfrac{13}{256}$",
      "$\\dfrac{15}{256}$"
    ],
    "answer": "④",
    "solution": "$4$번 중 성공한 횟수를 $X$라 하면 $X\\sim\\mathrm{B}\\left(4,\\dfrac{1}{4}\\right)$이다.\n$3$번 이상 성공할 확률은 $P(X=3)+P(X=4)$이므로\n$$P(X=3)=\\binom{4}{3}\\left(\\frac{1}{4}\\right)^3\\left(\\frac{3}{4}\\right)=\\frac{12}{256},\\quad P(X=4)=\\left(\\frac{1}{4}\\right)^4=\\frac{1}{256}$$\n따라서 구하는 확률은 $\\dfrac{12}{256}+\\dfrac{1}{256}=\\dfrac{13}{256}$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "이항분포 B(4, 1/4)에서 두 사건의 독립시행 확률을 직접 계산하여 더하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "독립시행 확률 공식으로 P(X=3)=12/256과 P(X=4)=1/256을 각각 구해 합산",
    "decisiveStep": "P(X>=3)=P(X=3)+P(X=4)=13/256 계산",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q03",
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
            "term": "독립시행",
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
    "id": 4,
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
    "content": "흰 공 $3$개, 검은 공 $2$개가 들어 있는 상자에서 임의로 $2$개의 공을 동시에 꺼내어 색을 확인하고 다시 넣는 시행을 $100$회 반복할 때, 꺼낸 $2$개의 공의 색이 모두 같게 나오는 횟수를 확률변수 $X$라 하자. 이때 $\\sigma(3X+1)$은?",
    "choices": [
      "$5\\sqrt{6}$",
      "$6\\sqrt{6}$",
      "$7\\sqrt{6}$",
      "$8\\sqrt{6}$",
      "$9\\sqrt{6}$"
    ],
    "answer": "②",
    "solution": "$5$개의 공 중 $2$개를 동시에 꺼낼 때 색이 같은 경우의 수는 $\\binom{3}{2}+\\binom{2}{2}=3+1=4$이고, 전체 경우의 수는 $\\binom{5}{2}=10$이므로 한 번의 시행에서 색이 같을 확률은 $p=\\dfrac{4}{10}=\\dfrac{2}{5}$이다.\n따라서 $X\\sim\\mathrm{B}\\left(100,\\dfrac{2}{5}\\right)$이므로 $V(X)=100\\times\\dfrac{2}{5}\\times\\dfrac{3}{5}=24$이고 $\\sigma(X)=\\sqrt{24}=2\\sqrt{6}$이다.\n그러므로 $\\sigma(3X+1)=3\\sigma(X)=3\\times 2\\sqrt{6}=6\\sqrt{6}$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "조합으로 성공확률을 구해 이항분포의 표준편차와 일차변환 표준편차 성질을 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "복원추출 성공확률 p=2/5를 구해 V(X)=24 산출 후 sigma(3X+1)=3sigma(X)=6sqrt(6) 계산",
    "decisiveStep": "sigma(3X+1)=3sigma(X) 성질 적용",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q04",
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
            "term": "이항분포",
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
    "id": 5,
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
    "content": "정규분포 $\\mathrm{N}(m,\\sigma^2)$을 따르는 확률변수 $X$에 대하여 $P(X<4+a)=P(X>10-b)$이다. $E(3X-2)=103$, $V(3X-2)=144$일 때, $a-b+\\sigma$의 값은? (단, $\\sigma>0$이고, $a$, $b$는 상수이다.)",
    "choices": [
      "$52$",
      "$54$",
      "$56$",
      "$58$",
      "$60$"
    ],
    "answer": "⑤",
    "solution": "$E(3X-2)=3m-2=103$에서 $3m=105$이므로 $m=35$이고,\n$V(3X-2)=9\\sigma^2=144$에서 $\\sigma^2=16$이므로 $\\sigma=4$ ($\\sigma>0$)이다.\n정규분포의 확률밀도함수는 $x=m$에 대하여 대칭이므로 $P(X<4+a)=P(X>10-b)$에서 두 수 $4+a$와 $10-b$의 평균이 $m=35$이다.\n즉, $(4+a)+(10-b)=2\\times 35=70$이므로 $a-b=56$이다.\n따라서 $a-b+\\sigma=56+4=60$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "평균·분산의 일차변환 성질과 정규분포 곡선의 대칭성을 결합하여 상수의 차를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "일차변환 평균·분산으로 m=35, sigma=4를 구하고 정규곡선 대칭성으로 (4+a)+(10-b)=70 도출",
    "decisiveStep": "(4+a)+(10-b)=2m 대칭식 적용",
    "rpm": {
      "majorUnit": "통계",
      "midUnit": "확률분포",
      "l3": "정규분포",
      "l4": "정규분포 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
      "templateKey": "TPL_NORMAL_STANDARDIZATION",
      "why": "정규분포 > 정규분포 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q05",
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
            "term": "분산",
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
    "content": "두 확률변수 $X$, $Y$는 각각 정규분포 $\\mathrm{N}(m,8^2)$, $\\mathrm{N}(5,\\sigma^2)$을 따른다. 두 확률변수 $X$, $Y$의 확률밀도함수를 각각 $f(x)$, $g(x)$라 할 때, $f$의 그래프의 꼭짓점은 $g$의 그래프의 꼭짓점보다 왼쪽에 있고, $g$의 최댓값은 $f$의 최댓값보다 크다. 자연수 $m$, $\\sigma$의 값으로 가능한 모든 순서쌍 $(m,\\sigma)$의 개수는?",
    "choices": [
      "$28$",
      "$30$",
      "$32$",
      "$35$",
      "$36$"
    ],
    "answer": "①",
    "solution": "발문에서 $y=f(x)$의 대칭축 $x=m$이 $y=g(x)$의 대칭축 $x=5$보다 왼쪽에 있으므로 $m<5$이다.\n$m$은 자연수이므로 $m\\in\\{1,2,3,4\\}$의 $4$가지이다.\n또 $y=g(x)$의 그래프가 $y=f(x)$보다 가운데가 더 높고 폭이 좁으므로 표준편차가 더 작아 $\\sigma<8$이다.\n$\\sigma$는 자연수이므로 $\\sigma\\in\\{1,2,3,4,5,6,7\\}$의 $7$가지이다.\n따라서 가능한 순서쌍 $(m,\\sigma)$의 개수는 $4\\times 7=28$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "x=m을 대칭축으로 하는 넓고 낮은 정규분포 곡선 y=f(x)와 x=5를 대칭축으로 하는 좁고 높은 정규분포 곡선 y=g(x)가 그려진 그래프",
      "constructionSpec": {
        "family": "normal-curve-comparison-v1",
        "caption": "x=m을 대칭축으로 하는 넓고 낮은 정규분포 곡선 y=f(x)와 x=5를 대칭축으로 하는 좁고 높은 정규분포 곡선 y=g(x)가 그려진 그래프",
        "sourceQuote": "두 함수 y=f(x), y=g(x)의 그래프는 그림과 같다.",
        "curves": [
          {
            "label": "y=f(x)",
            "meanLabel": "m",
            "position": "left",
            "peak": "lower",
            "spread": "wider"
          },
          {
            "label": "y=g(x)",
            "meanLabel": "5",
            "position": "right",
            "peak": "higher",
            "spread": "narrower"
          }
        ],
        "sourceQid": "Q06"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 확률분포 곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "family": "normal-curve-comparison-v1",
        "caption": "x=m을 대칭축으로 하는 넓고 낮은 정규분포 곡선 y=f(x)와 x=5를 대칭축으로 하는 좁고 높은 정규분포 곡선 y=g(x)가 그려진 그래프",
        "sourceQuote": "두 함수 y=f(x), y=g(x)의 그래프는 그림과 같다.",
        "curves": [
          {
            "label": "y=f(x)",
            "meanLabel": "m",
            "position": "left",
            "peak": "lower",
            "spread": "wider"
          },
          {
            "label": "y=g(x)",
            "meanLabel": "5",
            "position": "right",
            "peak": "higher",
            "spread": "narrower"
          }
        ],
        "sourceQid": "Q06"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 정규분포 곡선의 대칭축과 표준편차 크기를 그래프에서 해석해 자연수 순서쌍을 세는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "정규곡선의 대칭축 위치(m<5)와 봉우리 높이·폭(sigma<8)을 읽어 자연수 순서쌍 개수 4*7=28 산출",
    "decisiveStep": "m<5, sigma<8 부등식 조건 판독",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q06",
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
          },
          {
            "term": "그래프",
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
            "term": "곱의법칙",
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
    "content": "정규분포 $\\mathrm{N}(m,\\sigma^2)$을 따르는 확률변수 $X$에 대하여 $P(m-\\sigma\\le X\\le m+2\\sigma)=a$, $P(m-2\\sigma\\le X\\le m+2\\sigma)=b$라 할 때, $P(m-\\sigma\\le X\\le m+\\sigma)$를 $a$, $b$를 사용하여 나타낸 것은?",
    "choices": [
      "$2b-a$",
      "$a-b$",
      "$2a-b$",
      "$a+b$",
      "$b-2a$"
    ],
    "answer": "③",
    "solution": "두 구간 $[m-2\\sigma, m+2\\sigma]$와 $[m-\\sigma, m+2\\sigma]$의 차로부터\n$$P(m-2\\sigma\\le X<m-\\sigma)=b-a$$\n이다. 정규분포 곡선은 $x=m$에 대하여 대칭이므로\n$$P(m+\\sigma<X\\le m+2\\sigma)=P(m-2\\sigma\\le X<m-\\sigma)=b-a$$\n따라서\n$$P(m-\\sigma\\le X\\le m+\\sigma)=a-P(m+\\sigma<X\\le m+2\\sigma)=a-(b-a)=2a-b$$\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "주어진 두 구간의 확률 차와 정규분포의 좌우 대칭성을 이용해 대칭 구간의 확률을 문자로 표현하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "구간 차로 왼쪽 꼬리 확률 b-a를 구한 뒤 대칭성으로 오른쪽 구간 확률을 빼 2a-b 도출",
    "decisiveStep": "P(m+sigma<X<=m+2sigma)=b-a 대칭 치환",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q07",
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
    "points": 3.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONCEPT",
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
    "content": "다음은 실생활에서 나타나는 확률변수에 대한 설명이다. `<보기>`에서 옳은 것만을 있는 대로 고른 것은?\n\n\n> **<보기>**\n> ㄱ. 어느 학교 학생들의 하루 스마트폰 사용 시간은 이산확률변수이다.\n> ㄴ. 어느 마라톤 대회 참가자가 완주하는 데 걸린 시간은 연속확률변수이다.\n> ㄷ. 주사위 $1$개를 $5$번 던져서 $6$의 눈이 나오는 횟수는 이산확률변수이다.",
    "choices": [
      "ㄱ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. 하루 스마트폰 사용 시간은 어떤 구간에 속하는 모든 실숫값을 가질 수 있으므로 이산확률변수가 아니라 연속확률변수이다. (거짓)\nㄴ. 마라톤 완주 시간은 연속적인 구간의 실숫값을 가지므로 연속확률변수이다. (참)\nㄷ. $6$의 눈이 나오는 횟수는 $0,1,2,3,4,5$로 셀 수 있으므로 이산확률변수이다. (참)\n따라서 옳은 것은 ㄴ, ㄷ이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "실생활 사례가 이산확률변수인지 연속확률변수인지 개념 정의만으로 즉시 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "시간 측정값(연속)과 횟수 계수값(이산)의 정의에 따라 ㄱ 거짓, ㄴ·ㄷ 참 판별",
    "decisiveStep": "값의 가산성 여부로 이산·연속 구분",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q08",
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "conceptClusterKey": "RANDOM_VARIABLE",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "이산확률변수"
    ],
    "content": "이산확률변수 $X$의 확률분포표가 다음과 같을 때, `<보기>`에서 옳은 것만을 있는 대로 고른 것은?\n\n\n| $X$ | $1$ | $2$ | $3$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $\\dfrac{1}{6}$ | $a$ | $\\dfrac{1}{3}$ | $b$ |\n\n\n> **<보기>**\n> ㄱ. $b$의 값은 $1$이다.\n> ㄴ. $a$의 값은 $\\dfrac{1}{2}$이다.\n> ㄷ. $X$의 평균은 $\\dfrac{11}{6}$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "확률분포표에서 모든 확률의 총합은 $1$이므로 $b=1$이다. (ㄱ 참)\n또 $\\dfrac{1}{6}+a+\\dfrac{1}{3}=1$이므로 $a=1-\\dfrac{1}{2}=\\dfrac{1}{2}$이다. (ㄴ 참)\n한편 $E(X)=1\\times\\dfrac{1}{6}+2\\times\\dfrac{1}{2}+3\\times\\dfrac{1}{3}=\\dfrac{1}{6}+1+1=\\dfrac{13}{6}$이므로 ㄷ은 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "확률의 총합이 1임을 이용해 미지수를 정하고 이산확률변수의 평균을 계산해 보기를 판정하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "확률 총합 b=1로 a=1/2를 구하고 기대값 13/6을 계산해 보기 ㄱ, ㄴ 참 판별",
    "decisiveStep": "1/6+a+1/3=1에서 a=1/2 산출 및 E(X)=13/6 확인",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q09",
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
            "term": "명제",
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
    "id": 10,
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.3,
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
    "content": "빨간 공 $4$개와 파란 공 $2$개가 들어 있는 주머니에서 임의로 공 $2$개를 동시에 꺼낼 때, 나오는 파란 공의 개수를 확률변수 $X$라 하자. $E(15X-2)$의 값은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$6$개의 공 중 $2$개를 동시에 꺼내는 전체 경우의 수는 $\\binom{6}{2}=15$이다.\n파란 공의 개수 $X$가 가질 수 있는 값은 $0,1,2$이며 각 확률은\n$$P(X=0)=\\frac{\\binom{4}{2}}{15}=\\frac{6}{15},\\quad P(X=1)=\\frac{\\binom{4}{1}\\binom{2}{1}}{15}=\\frac{8}{15},\\quad P(X=2)=\\frac{\\binom{2}{2}}{15}=\\frac{1}{15}$$\n따라서 $E(X)=0\\times\\dfrac{6}{15}+1\\times\\dfrac{8}{15}+2\\times\\dfrac{1}{15}=\\dfrac{10}{15}=\\dfrac{2}{3}$이므로\n$$E(15X-2)=15E(X)-2=15\\times\\frac{2}{3}-2=8$$\n이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "조합으로 이산확률변수의 확률분포와 평균을 구한 뒤 일차변환 평균 공식에 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "조합으로 파란 공 개수 X의 확률분포를 구해 E(X)=2/3 산출 후 E(15X-2)=8 계산",
    "decisiveStep": "E(X)=2/3 및 E(15X-2)=15E(X)-2 적용",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q10",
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
            "term": "평균",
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
    "points": 3.4,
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
    "content": "이산확률변수 $X$에 대하여 $E(X)=5$, $V(X)=12$일 때, $E(aX+b)=32$, $V(bX-4)=48$을 만족시키는 두 양수 $a$, $b$에 대하여 $a\\times b$의 값은?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$V(bX-4)=b^2 V(X)=12b^2=48$에서 $b^2=4$이고 $b>0$이므로 $b=2$이다.\n또 $E(aX+b)=aE(X)+b=5a+2=32$에서 $5a=30$이므로 $a=6$이다.\n따라서 $a\\times b=6\\times 2=12$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "기댓값과 분산의 선형변환 공식을 연립해 두 양수 계수를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분산 변환 12b^2=48에서 b=2를 구하고 평균 변환 5a+2=32에서 a=6을 구해 곱 12 산출",
    "decisiveStep": "V(bX-4)=b^2 V(X)에서 양수 b=2 결정",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q11",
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "STRUCTURAL",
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
    "content": "$X$가 이산확률변수일 때, 다음 `[증명]`은 $E((X-2m)^2)$을 전개하여 정리하는 과정의 일부분이다. $A+B=f(m)$이라고 할 때, $f(1)$의 값은?\n\n\n> **[증명]**\n> $E((X-2m)^2)$\n> $=(x_1-2m)^2p_1+(x_2-2m)^2p_2+\\cdots+(x_n-2m)^2p_n$\n> $=(x_1^2p_1+x_2^2p_2+\\cdots+x_n^2p_n)-[A](x_1p_1+x_2p_2+\\cdots+x_np_n)+4m^2(p_1+p_2+\\cdots+p_n)$\n> $=(x_1^2p_1+x_2^2p_2+\\cdots+x_n^2p_n)-4m\\times E(X)+[B]$",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$(x_i-2m)^2 p_i = x_i^2 p_i - 4m x_i p_i + 4m^2 p_i$이므로 각 항을 모두 더하면\n$$\\sum_{i=1}^{n}(x_i-2m)^2 p_i = \\sum_{i=1}^{n} x_i^2 p_i - 4m\\sum_{i=1}^{n} x_i p_i + 4m^2\\sum_{i=1}^{n} p_i$$\n이다. 여기서 $\\sum_{i=1}^{n} p_i = 1$이므로 주어진 식과 비교하면 $A=4m$, $B=4m^2$이다.\n따라서 $f(m)=A+B=4m^2+4m$이므로 $f(1)=4(1)^2+4(1)=8$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "분산 유도 과정을 변형한 식을 항별로 전개하고 확률의 총합이 1임을 이용해 빈칸 식을 추론하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "(x_i-2m)^2p_i 전개 계수와 확률합=1을 이용해 A=4m, B=4m^2을 구하고 f(1)=8 산출",
    "decisiveStep": "sum(p_i)=1을 적용해 B=4m^2 확정",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "이산확률변수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "stem"
          },
          {
            "term": "항등식",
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
    "points": 3.9,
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
    "content": "확률변수 $X$에 대하여 $E(3X-2)=10$, $V(3X-2)=45$일 때, $E(X^2)$의 값은?",
    "choices": [
      "$19$",
      "$21$",
      "$23$",
      "$25$",
      "$27$"
    ],
    "answer": "②",
    "solution": "$E(3X-2)=3E(X)-2=10$에서 $E(X)=4$이고,\n$V(3X-2)=3^2 V(X)=45$에서 $V(X)=5$이다.\n따라서 $E(X^2)=V(X)+\\{E(X)\\}^2=5+4^2=21$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "일차변환의 평균과 분산에서 원 확률변수의 평균과 분산을 역산하여 이차모멘트를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "E(3X-2)=10, V(3X-2)=45에서 E(X)=4, V(X)=5를 구해 E(X^2)=21 계산",
    "decisiveStep": "E(X^2)=V(X)+{E(X)}^2=5+16=21 산출",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q13",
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
            "term": "평균",
            "src": "stem"
          }
        ],
        "method": [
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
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
      "확률질량함수"
    ],
    "content": "확률변수 $X$가 가지는 값이 $0,1,2,3,4$이고, $P(X\\ge k)=1-\\dfrac{k^2}{20}$ $(k=0,1,2,3,4)$일 때, $E(X^2)$의 값은?",
    "choices": [
      "$\\dfrac{13}{2}$",
      "$7$",
      "$\\dfrac{15}{2}$",
      "$8$",
      "$\\dfrac{17}{2}$"
    ],
    "answer": "③",
    "solution": "$k=0,1,2,3$에 대하여 $P(X=k)=P(X\\ge k)-P(X\\ge k+1)$이므로\n$$P(X=k)=\\left(1-\\frac{k^2}{20}\\right)-\\left(1-\\frac{(k+1)^2}{20}\\right)=\\frac{2k+1}{20}$$\n이다. 즉 $P(X=0)=\\dfrac{1}{20}$, $P(X=1)=\\dfrac{3}{20}$, $P(X=2)=\\dfrac{5}{20}$, $P(X=3)=\\dfrac{7}{20}$이고, $P(X=4)=P(X\\ge 4)=1-\\dfrac{16}{20}=\\dfrac{4}{20}$이다.\n따라서\n$$E(X^2)=\\frac{0^2\\cdot 1+1^2\\cdot 3+2^2\\cdot 5+3^2\\cdot 7+4^2\\cdot 4}{20}=\\frac{0+3+20+63+64}{20}=\\frac{150}{20}=\\frac{15}{2}$$\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "누적확률 식에서 개별 확률질량함수를 복원하고 끝값의 확률을 정확히 분리해 E(X^2)을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "누적확률 차 P(X>=k)-P(X>=k+1)로 확률질량함수를 복원해 E(X^2)=15/2 계산",
    "decisiveStep": "경계값 P(X=4)=P(X>=4)=4/20 분리 처리",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q14",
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
            "term": "평균",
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
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "RANDOM_VARIABLE",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "확률질량함수"
    ],
    "content": "상자 안에 숫자 $1,2,3$이 적힌 공이 각각 $2$개씩 모두 $6$개가 들어 있다. 이 상자에서 임의로 $3$개의 공을 동시에 꺼낼 때, $3$개의 공에 적힌 숫자의 합을 확률변수 $X$라 하자. 직선 $y=9x-\\dfrac{X}{2}$와 곡선 $y=-Xx^2-X$이 만나지 않을 확률은?",
    "choices": [
      "$\\dfrac{3}{10}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{7}{10}$"
    ],
    "answer": "①",
    "solution": "두 식을 연립하면 $9x-\\dfrac{X}{2}=-Xx^2-X$, 즉 $Xx^2+9x+\\dfrac{X}{2}=0$이다.\n$X\\ge 4>0$이므로 이는 이차방정식이고, 직선과 곡선이 만나지 않으려면 판별식 $D$가 $D<0$이어야 한다.\n$$D=9^2-4X\\cdot\\frac{X}{2}=81-2X^2<0\\implies X^2>\\frac{81}{2}=40.5$$\n공 $3$개의 합 $X$는 정수이며 최댓값이 $2+3+3=8$이므로 가능한 값은 $X=7$ 또는 $X=8$이다.\n전체 경우의 수는 $\\binom{6}{3}=20$이다.\n- $X=8$인 경우: $(3,3,2)$를 뽑는 경우로 $\\binom{2}{2}\\binom{2}{1}=2$가지\n- $X=7$인 경우: $(3,3,1)$ 또는 $(3,2,2)$를 뽑는 경우로 $\\binom{2}{2}\\binom{2}{1}+\\binom{2}{1}\\binom{2}{2}=2+2=4$가지\n따라서 구하는 확률은 $\\dfrac{2+4}{20}=\\dfrac{6}{20}=\\dfrac{3}{10}$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "이차함수와 직선의 위치 관계(판별식) 조건을 확률변수의 값 범위로 변환하고 조합으로 경우를 세는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "연립이차방정식 판별식 81-2X^2<0으로 X=7,8을 특정한 뒤 조합으로 확률 3/10 계산",
    "decisiveStep": "D=81-2X^2<0에서 정수 합 X in {7,8} 추출",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "시행",
            "src": "stem"
          },
          {
            "term": "직선",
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
            "term": "판별식",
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
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "숫자 $1,2,3,\\ldots,n$이 하나씩 적힌 카드가 각각 $1$장, $2$장, $3$장, $\\ldots$, $n$장씩 있다. 이 중에서 임의로 $1$장의 카드를 뽑을 때, 카드에 적힌 숫자를 확률변수 $X$라 하자. $X$의 평균이 $7$일 때, $X$의 분산은?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "카드의 총 개수는 $1+2+\\cdots+n=\\dfrac{n(n+1)}{2}$이므로 $P(X=k)=\\dfrac{2k}{n(n+1)}$ ($k=1,2,\\ldots,n$)이다.\n따라서\n$$E(X)=\\sum_{k=1}^{n} k\\cdot\\frac{2k}{n(n+1)}=\\frac{2}{n(n+1)}\\cdot\\frac{n(n+1)(2n+1)}{6}=\\frac{2n+1}{3}$$\n이므로 $\\dfrac{2n+1}{3}=7$에서 $n=10$이다.\n또\n$$E(X^2)=\\sum_{k=1}^{n} k^2\\cdot\\frac{2k}{n(n+1)}=\\frac{2}{n(n+1)}\\left\\{\\frac{n(n+1)}{2}\\right\\}^2=\\frac{n(n+1)}{2}$$\n이므로 $n=10$일 때 $E(X^2)=\\dfrac{10\\times 11}{2}=55$이다.\n그러므로 $V(X)=E(X^2)-\\{E(X)\\}^2=55-7^2=55-49=6$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "수열의 합(시그마 거듭제곱 공식)을 이용해 미지수 n을 구하고 이차모멘트와 분산을 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "거듭제곱의 합 공식으로 E(X)=(2n+1)/3=7에서 n=10을 구한 뒤 E(X^2)=55로 분산 6 산출",
    "decisiveStep": "E(X)=(2n+1)/3 및 E(X^2)=n(n+1)/2 일반식 도출",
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
    "integrationPattern": "FORMULA_LINK",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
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
            "term": "수열의합",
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
    "content": "둘레의 길이가 $16$인 직사각형이 여러 개 있다. 이 직사각형들의 가로의 길이를 확률변수 $X$라 할 때, $E(X)=5$, $V(X)=3$이다. 이 직사각형의 넓이의 평균은?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "둘레의 길이가 $16$이므로 가로의 길이가 $X$일 때 세로의 길이는 $8-X$이다.\n따라서 직사각형의 넓이는 $X(8-X)=8X-X^2$이다.\n이때 $E(X^2)=V(X)+\\{E(X)\\}^2=3+5^2=28$이므로 넓이의 평균은\n$$E(8X-X^2)=8E(X)-E(X^2)=8\\times 5-28=40-28=12$$\n이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "도형 조건으로 넓이를 확률변수의 이차식으로 표현하고 기댓값의 선형성과 이차모멘트를 결합하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "넓이를 8X-X^2으로 세운 뒤 E(X^2)=V(X)+{E(X)}^2=28을 대입해 넓이 평균 12 계산",
    "decisiveStep": "E(8X-X^2)=8E(X)-E(X^2) 기댓값 선형성 적용",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형",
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
            "term": "넓이",
            "src": "stem"
          },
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
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "RANDOM_VARIABLE",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "이산확률변수"
    ],
    "content": "검은 구슬 $4$개, 흰 구슬 $3$개가 들어 있는 주머니에서 임의로 한 개의 구슬을 꺼내는 시행을 반복할 때, 흰 구슬이 $2$개가 나올 때까지의 시행 횟수를 확률변수 $X$라 하자. 이때, $P(X\\ge 5)$의 값은? (단, 꺼낸 구슬은 다시 넣지 않는다.)",
    "choices": [
      "$\\dfrac{8}{35}$",
      "$\\dfrac{9}{35}$",
      "$\\dfrac{11}{35}$",
      "$\\dfrac{13}{35}$",
      "$\\dfrac{16}{35}$"
    ],
    "answer": "④",
    "solution": "흰 구슬이 두 번째로 나오는 시행 횟수 $X$가 $X\\ge 5$인 사건은 처음 $4$번의 시행에서 꺼낸 구슬 중 흰 구슬이 $1$개 이하인 사건과 같다.\n전체 $7$개 중 처음 $4$개를 꺼내는 경우의 수는 $\\binom{7}{4}=35$가지이다.\n- 처음 $4$개 중 흰 구슬이 $0$개인 경우: $\\binom{4}{4}=1$가지\n- 처음 $4$개 중 흰 구슬이 $1$개인 경우: $\\binom{3}{1}\\binom{4}{3}=3\\times 4=12$가지\n따라서 $P(X\\ge 5)=\\dfrac{1+12}{35}=\\dfrac{13}{35}$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "비복원 추출에서 종료 시점 부등식 X>=5를 앞선 4회 추출의 원소 개수 조건으로 재해석하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "사건 X>=5를 처음 4회 추출 중 흰 구슬 1개 이하 사건으로 치환해 조합으로 확률 13/35 산출",
    "decisiveStep": "X>=5 <=> 처음 4회 흰 구슬 0개 또는 1개 동치 전환",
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
    "integrationPattern": "EQUIVALENT_REFORMULATION",
    "item4slot": {
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q18",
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
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4,
    "questionType": "단답형",
    "layoutTag": "essay",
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
    "content": "연속확률변수 $X$의 확률밀도함수가\n$$f(x)=\\begin{cases} kx & (0\\le x\\le 4) \\\\ k(8-x)&(4<x\\le8)\\\\0&(\\text{그 밖의 }x)\\end{cases}$$\n일 때, $k$의 값과 $P(2\\le X\\le 4)$의 값을 각각 구하여라. (단, $k$는 상수이다.)",
    "choices": [],
    "answer": "$k=\\dfrac{1}{16},\\ P(2\\le X\\le 4)=\\dfrac{3}{8}$",
    "solution": "$y=f(x)$의 그래프는 세 점 $(0,0)$, $(4,4k)$, $(8,0)$을 꼭짓점으로 하는 삼각형이므로 전체 넓이가 $1$이어야 한다.\n$$\\frac{1}{2}\\times 8\\times 4k=16k=1\\implies k=\\frac{1}{16}$$\n따라서 $f(2)=2k=\\dfrac{1}{8}$, $f(4)=4k=\\dfrac{1}{4}$이므로 구간 $[2,4]$에서의 넓이는 사다리꼴 넓이로\n$$P(2\\le X\\le 4)=\\frac{1}{2}\\left(\\frac{1}{8}+\\frac{1}{4}\\right)\\times(4-2)=\\frac{3}{8}$$\n이다. 따라서 $k=\\dfrac{1}{16}$, $P(2\\le X\\le 4)=\\dfrac{3}{8}$이다.",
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
    "difficultyReason": "구간별 일차함수로 정의된 확률밀도함수의 전체 넓이 1 조건과 부분 구간 사다리꼴 넓이를 구하는 중 난이도 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "삼각형 전체 넓이 16k=1로 k=1/16을 구하고 사다리꼴 넓이로 P(2<=X<=4)=3/8 계산",
    "decisiveStep": "삼각형 넓이 16k=1 및 [2,4] 사다리꼴 넓이 계산",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q19",
      "format": "단답형",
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
          },
          {
            "term": "확률",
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
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4,
    "questionType": "단답형",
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
    "content": "어느 게임에서는 한 개의 주사위를 던져서 $4$ 이하의 눈이 나오면 $2$점을 얻고, $5$ 이상의 눈이 나오면 $5$점을 얻는다. 주사위를 $180$번 독립적으로 던져 얻은 총점의 기댓값을 $a$, 총점의 분산을 $b$라 할 때, $a+b$의 값을 구하시오.",
    "choices": [],
    "answer": "$900$",
    "solution": "주사위를 $1$번 던져 얻는 점수를 $S$라 하면 $P(S=2)=\\dfrac{4}{6}=\\dfrac{2}{3}$, $P(S=5)=\\dfrac{2}{6}=\\dfrac{1}{3}$이다.\n따라서 $1$회 시행의 평균과 분산은\n$$E(S)=2\\times\\frac{2}{3}+5\\times\\frac{1}{3}=3,\\quad E(S^2)=2^2\\times\\frac{2}{3}+5^2\\times\\frac{1}{3}=\\frac{33}{3}=11$$\n$$V(S)=11-3^2=2$$\n이다. $180$번의 시행은 서로 독립이므로 총점의 평균과 분산은 $a=180\\times 3=540$, $b=180\\times 2=360$이다.\n따라서 $a+b=540+360=900$이다.",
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
    "difficultyReason": "1회 시행 점수의 평균·분산을 구한 뒤 반복 독립시행 총점의 평균과 분산을 계산하는 중 난이도 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "1회 점수 S의 평균 3과 분산 2를 구해 180회 독립시행 합산 평균 540, 분산 360으로 a+b=900 계산",
    "decisiveStep": "독립시행 180회 총점의 평균=180E(S), 분산=180V(S) 적용",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q20",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "주사위",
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
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "확률변수 $X$의 확률질량함수가 $P(X=x)=\\dfrac{2x+1}{a}$ $(x=1,2,3,4)$일 때, 다음 물음에 답하시오.\n\n\n(1) 확률변수 $X$의 확률분포표를 다음 `<표>`를 이용하여 작성하시오. [3점]\n\n\n| $X$ | | $\\cdots$ | | 합계 |\n|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | | $\\cdots$ | | |\n\n\n(2) 위에서 작성한 표를 이용하여 $V(X)$를 구하시오. [7점]",
    "choices": [],
    "answer": "$P(X=1)=\\dfrac{1}{8},\\ P(X=2)=\\dfrac{5}{24},\\ P(X=3)=\\dfrac{7}{24},\\ P(X=4)=\\dfrac{3}{8},\\ V(X)=\\dfrac{155}{144}$",
    "solution": "(1) 모든 확률의 합이 $1$이므로\n$$\\frac{3}{a}+\\frac{5}{a}+\\frac{7}{a}+\\frac{9}{a}=\\frac{24}{a}=1\\implies a=24$$\n따라서 완성된 확률분포표는 다음과 같다.\n\n\n| $X$ | $1$ | $2$ | $3$ | $4$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $\\dfrac{1}{8}$ | $\\dfrac{5}{24}$ | $\\dfrac{7}{24}$ | $\\dfrac{3}{8}$ | $1$ |\n\n\n(2) 평균과 제곱의 평균을 구하면\n$$E(X)=\\frac{1\\cdot 3+2\\cdot 5+3\\cdot 7+4\\cdot 9}{24}=\\frac{70}{24}=\\frac{35}{12}$$\n$$E(X^2)=\\frac{1^2\\cdot 3+2^2\\cdot 5+3^2\\cdot 7+4^2\\cdot 9}{24}=\\frac{230}{24}=\\frac{115}{12}$$\n이므로 분산은\n$$V(X)=E(X^2)-\\{E(X)\\}^2=\\frac{115}{12}-\\left(\\frac{35}{12}\\right)^2=\\frac{1380-1225}{144}=\\frac{155}{144}$$\n이다.",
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
    "difficultyReason": "확률질량함수로부터 확률분포표를 직접 작성하고 단계적으로 기댓값, 이차모멘트, 분산을 서술하는 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "확률 총합으로 a=24를 정해 확률분포표를 완성하고 E(X)=35/12, E(X^2)=115/12로 V(X)=155/144 계산",
    "decisiveStep": "a=24 확정 후 E(X^2)-{E(X)}^2=155/144 산출",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "확률질량함수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률분포표",
            "src": "stem"
          },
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
    "content": "수열 $\\{a_k\\}$에 대하여\n$$a_k=k^2\\binom{180}{k}\\left(\\frac{1}{3}\\right)^k\\left(\\frac{2}{3}\\right)^{180-k}\\quad (k=0,1,2,\\ldots,180)$$\n이라고 정의하자. $\\displaystyle\\sum_{k=0}^{180} a_k$의 값을 풀이 과정과 함께 구하시오.",
    "choices": [],
    "answer": "$3640$",
    "solution": "이항분포 $\\mathrm{B}\\left(180,\\dfrac{1}{3}\\right)$을 따르는 확률변수 $X$에 대하여 확률질량함수는\n$$P(X=k)=\\binom{180}{k}\\left(\\frac{1}{3}\\right)^k\\left(\\frac{2}{3}\\right)^{180-k}\\quad (k=0,1,2,\\ldots,180)$$\n이다. 따라서 구하는 급수는\n$$\\sum_{k=0}^{180} a_k=\\sum_{k=0}^{180} k^2 P(X=k)=E(X^2)$$\n이다. 이때 $E(X)=180\\times\\dfrac{1}{3}=60$, $V(X)=180\\times\\dfrac{1}{3}\\times\\dfrac{2}{3}=40$이므로\n$$\\sum_{k=0}^{180} a_k=E(X^2)=V(X)+\\{E(X)\\}^2=40+60^2=3640$$\n이다.",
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
    "difficultyReason": "이항계수가 포함된 급수를 이항분포 B(180, 1/3)의 이차모멘트 E(X^2)로 치환해 서술하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "일반항 급수를 B(180, 1/3)의 E(X^2)으로 해석하고 V(X)+{E(X)}^2=40+3600=3640 계산",
    "decisiveStep": "급수 합을 이항분포 E(X^2)으로 치환",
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
      "questionUid": "23_매산여고_2학기_중간_고2_확률과통계_유사_Q22",
      "format": "서술형",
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
  }
];
