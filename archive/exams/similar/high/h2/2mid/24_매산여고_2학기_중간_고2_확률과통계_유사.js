/* 2024학년도 매산여고 고2 2학기 중간고사 확률과 통계 유사시험지 */
window.examTitle = "24_매산여고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "24_매산여고_2학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "24_매산여고_2학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/2mid/24_매산여고_2학기_중간_고2_확률과통계.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 23,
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "흰 공 $5$개, 검은 공 $2$개가 들어 있는 주머니에서 임의로 $3$개의 공을 동시에 꺼낼 때, 흰 공이 적어도 한 개 나올 확률을 구하면?",
    "choices": [
      "$0$",
      "$1$",
      "$\\dfrac{1}{7}$",
      "$\\dfrac{2}{7}$",
      "$\\dfrac{3}{7}$"
    ],
    "answer": "②",
    "solution": "흰 공이 하나도 나오지 않으려면 꺼낸 $3$개의 공이 모두 검은 공이어야 하나, 검은 공은 $2$개뿐이므로 그러한 사건은 불가능한 사건이다.\n따라서 여사건의 확률이 $0$이므로 구하는 확률은 $1-0=1$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "추출 개수가 검은 공 수보다 커서 전사건이 됨을 여사건으로 판별하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "검은 공 2개보다 많은 3개를 꺼내므로 여사건이 공사건(확률 0)임을 이용해 전사건 확률 1 산출",
    "decisiveStep": "검은 공만 3개 꺼내는 사건이 불가능하므로 여사건 확률 0 확인",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 여사건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "COMPLEMENT",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q01",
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CONDITIONAL_PROBABILITY",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "아래 표는 어느 학교의 $\\mathrm{A}, \\mathrm{B}$ 두 학급 학생들에 대하여 통학 수단을 조사하여 나타낸 것이다. 두 학급 전체 $60$명의 학생 중에서 임의로 뽑은 한 명이 지하철로 통학하는 학생이었을 때, 그 학생이 $\\mathrm{A}$학급 학생일 확률을 구하면?\n\n<div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>학급</th><th>지하철</th><th>버스</th></tr></thead><tbody><tr><td>A</td><td>10</td><td>18</td></tr><tr><td>B</td><td>15</td><td>17</td></tr></tbody></table></div>",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{10}$"
    ],
    "answer": "④",
    "solution": "표에서 지하철로 통학하는 학생은 모두 $25$명이고, 그중 $\\mathrm{A}$학급 학생은 $10$명이다.\n따라서 구하는 조건부확률은 $\\dfrac{10}{25}=\\dfrac{2}{5}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "A, B 두 학급 60명의 통학 수단(지하철, 버스) 분할표",
      "constructionSpec": {
        "figureType": "table",
        "description": "A, B 두 학급 60명의 통학 수단(지하철, 버스) 분할표",
        "rows": [
          {
            "학급": "A",
            "지하철": 10,
            "버스": 18,
            "합계": 28
          },
          {
            "학급": "B",
            "지하철": 15,
            "버스": 17,
            "합계": 32
          },
          {
            "학급": "합계",
            "지하철": 25,
            "버스": 35,
            "합계": 60
          }
        ],
        "sourceQid": "Q02"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 표·곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "table",
        "description": "A, B 두 학급 60명의 통학 수단(지하철, 버스) 분할표",
        "rows": [
          {
            "학급": "A",
            "지하철": 10,
            "버스": 18,
            "합계": 28
          },
          {
            "학급": "B",
            "지하철": 15,
            "버스": 17,
            "합계": 32
          },
          {
            "학급": "합계",
            "지하철": 25,
            "버스": 35,
            "합계": 60
          }
        ],
        "sourceQid": "Q02"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이원 분할표에서 조건 사건과 교사건 도수를 읽어 바로 조건부확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분할표에서 지하철 통학자 25명 중 A학급 10명의 비율 10/25=2/5로 조건부확률 계산",
    "decisiveStep": "P(A|지하철)=10/25=2/5 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "조건부확률 > 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "분할표",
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
            "term": "조건부확률",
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "INDEPENDENCE",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립사건의 확률"
    ],
    "content": "두 사건 $A, B$가 서로 독립이고 $P(A)+P(B)=1$, $P(A\\cap B^c)=\\dfrac{1}{16}$일 때, $P(B)$의 값은? (단, $B^c$은 $B$의 여사건이다.)",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{5}{6}$"
    ],
    "answer": "③",
    "solution": "$P(A)=p$라 하면 $P(B)=1-p$이므로 $P(B^c)=1-P(B)=p$이다.\n두 사건 $A, B$가 서로 독립이면 $A$와 $B^c$도 서로 독립이므로\n$$P(A\\cap B^c)=P(A)P(B^c)=p^2=\\frac{1}{16}$$\n$p>0$이므로 $p=\\dfrac{1}{4}$이고, $P(B)=1-\\dfrac{1}{4}=\\dfrac{3}{4}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립사건과 여사건 성질을 결합해 이차방정식 p^2=1/16으로 확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "A와 B^c의 독립성과 P(B^c)=P(A)=p를 이용해 p^2=1/16에서 P(B)=3/4 산출",
    "decisiveStep": "P(A)P(B^c)=p^2=1/16에서 p=1/4 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립사건의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "사건의 독립 > 독립사건의 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INDEPENDENCE"
    ],
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q03",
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
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "독립사건",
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
    "conceptClusterKey": "BINOMIAL_DIST",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "한 개의 동전을 $60$번 던질 때, 앞면이 나오는 횟수를 확률변수 $X$라 하자. $X$의 분산 $V(X)$의 값을 구하면?",
    "choices": [
      "$15$",
      "$30$",
      "$\\dfrac{15}{2}$",
      "$10$",
      "$20$"
    ],
    "answer": "①",
    "solution": "$X\\sim B\\left(60, \\dfrac{1}{2}\\right)$이므로 $V(X)=60\\cdot\\dfrac{1}{2}\\cdot\\dfrac{1}{2}=15$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "동전 반복 시행에서 이항분포 분산 공식 npq를 바로 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이항분포 B(60, 1/2)의 분산 공식 V(X)=npq=60*(1/2)*(1/2)=15 적용",
    "decisiveStep": "V(X)=60*(1/4)=15 계산",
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
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q04",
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
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "DISCRETE_RV",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "확률질량함수"
    ],
    "content": "확률변수 $X$의 확률질량함수가 $P(X=x)=\\dfrac{2a-x}{22}$ $(x=1, 2, 3, 4)$일 때, 상수 $a$의 값을 구하면?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$",
      "$4$"
    ],
    "answer": "⑤",
    "solution": "확률의 총합이 $1$이므로\n$$\\sum_{x=1}^{4}\\frac{2a-x}{22}=\\frac{8a-(1+2+3+4)}{22}=\\frac{8a-10}{22}=1$$\n$8a-10=22 \\implies 8a=32 \\implies a=4$이다. (이때 각 확률은 $\\dfrac{7}{22}, \\dfrac{6}{22}, \\dfrac{5}{22}, \\dfrac{4}{22}$로 모두 양수이다.)\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "이산확률변수 확률질량함수의 총합이 1임을 이용해 일차방정식으로 상수를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "확률질량함수 총합 (8a-10)/22=1을 풀어 상수 a=4 산출",
    "decisiveStep": "8a-10=22에서 a=4 계산",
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
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q05",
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
            "term": "상수",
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
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "DISCRETE_RV",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "이산확률변수"
    ],
    "content": "어느 고등학교에 남학생 $3$명과 여학생 $6$명으로 구성된 교육 봉사 동아리가 있다. 이 동아리에서 $3$명을 임의로 뽑으려고 한다. 뽑힌 학생 중에서 남학생 수를 확률변수 $X$라고 할 때, 남학생이 $2$명 이상 뽑힐 확률은 $\\dfrac{b}{a}$이다. $a+b$의 값을 구하면? (단, $a, b$는 서로소인 자연수)",
    "choices": [
      "$101$",
      "$103$",
      "$105$",
      "$107$",
      "$109$"
    ],
    "answer": "②",
    "solution": "$9$명 중 $3$명을 뽑는 전체 경우의 수는 ${}_9\\mathrm{C}_3=84$이다.\n남학생이 $2$명 이상 뽑히는 경우는 $X=2$ 또는 $X=3$이므로\n- $X=2$: ${}_3\\mathrm{C}_2\\cdot {}_6\\mathrm{C}_1=3\\times 6=18$가지\n- $X=3$: ${}_3\\mathrm{C}_3\\cdot {}_6\\mathrm{C}_0=1$가지\n따라서 $P(X\\ge 2)=\\dfrac{18+1}{84}=\\dfrac{19}{84}$이므로 $a=84, b=19$이고 $a+b=103$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "조합을 이용해 이산확률변수의 구간 확률 P(X>=2)를 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "비복원 추출 조합 9C3=84 중 X=2,3 경우의 수 19로 확률 19/84를 구해 a+b=103 산출",
    "decisiveStep": "(3C2*6C1+3C3)/9C3 = 19/84 계산",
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
    "crossConceptKeys": [
      "COUNTING"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q06",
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
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "조합",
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
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "기댓값"
    ],
    "content": "확률변수 $X$의 확률분포를 표로 나타내면 다음과 같다. $E(X)$를 구하면?\n\n<div class=\"question-table-wrap\"><table class=\"question-table\"><thead><tr><th>$x$</th><th>$1$</th><th>$3$</th><th>$5$</th><th>$7$</th></tr></thead><tbody><tr><td>$P(X=x)$</td><td>$a$</td><td>$\\dfrac16$</td><td>$a$</td><td>$\\dfrac13$</td></tr></tbody></table></div>",
    "choices": [
      "$\\dfrac{10}{3}$",
      "$\\dfrac{11}{3}$",
      "$4$",
      "$\\dfrac{13}{3}$",
      "$\\dfrac{14}{3}$"
    ],
    "answer": "④",
    "solution": "표에서 확률의 총합이 $1$이므로 $a+\\dfrac{1}{6}+a+\\dfrac{1}{3}=1$, 즉 $2a=\\dfrac{1}{2}$에서 $a=\\dfrac{1}{4}$이다.\n따라서\n$$E(X)=1\\cdot\\frac{1}{4}+3\\cdot\\frac{1}{6}+5\\cdot\\frac{1}{4}+7\\cdot\\frac{1}{3}=\\frac{6}{4}+\\frac{1}{2}+\\frac{7}{3}=2+\\frac{7}{3}=\\frac{13}{3}$$\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "X=1,3,5,7에 대응하는 확률이 각각 a, 1/6, a, 1/3인 확률분포표",
      "constructionSpec": {
        "figureType": "table",
        "description": "X=1,3,5,7에 대응하는 확률이 각각 a, 1/6, a, 1/3인 확률분포표",
        "rows": [
          {
            "X": 1,
            "P": "a"
          },
          {
            "X": 3,
            "P": "1/6"
          },
          {
            "X": 5,
            "P": "a"
          },
          {
            "X": 7,
            "P": "1/3"
          },
          {
            "합계": 1
          }
        ],
        "sourceQid": "Q07"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 표·곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "table",
        "description": "X=1,3,5,7에 대응하는 확률이 각각 a, 1/6, a, 1/3인 확률분포표",
        "rows": [
          {
            "X": 1,
            "P": "a"
          },
          {
            "X": 3,
            "P": "1/6"
          },
          {
            "X": 5,
            "P": "a"
          },
          {
            "X": 7,
            "P": "1/3"
          },
          {
            "합계": 1
          }
        ],
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률분포표의 미지 확률을 총합 1 조건으로 구한 뒤 기댓값을 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "확률분포표 총합 2a+1/2=1에서 a=1/4를 구한 뒤 기댓값 13/3 계산",
    "decisiveStep": "a=1/4 결정 후 E(X)=13/3 산출",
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
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q07",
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
            "term": "평균",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "평균",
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CONDITIONAL_PROBABILITY",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A)=\\dfrac{1}{5}$, $P(B)=\\dfrac{3}{5}$, $P(B\\mid A)=\\dfrac{1}{2}$일 때, $P(B^c\\mid A^c)$의 값을 구하면? (단, $A^c$은 $A$의 여사건이다.)",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "①",
    "solution": "$P(A\\cap B)=P(A)P(B\\mid A)=\\dfrac{1}{5}\\cdot\\dfrac{1}{2}=\\dfrac{1}{10}$이므로\n$$P(A\\cup B)=\\frac{1}{5}+\\frac{3}{5}-\\frac{1}{10}=\\frac{7}{10}$$\n따라서 $P(A^c\\cap B^c)=1-P(A\\cup B)=\\dfrac{3}{10}$이고 $P(A^c)=\\dfrac{4}{5}$이므로\n$$P(B^c\\mid A^c)=\\frac{P(A^c\\cap B^c)}{P(A^c)}=\\frac{\\frac{3}{10}}{\\frac{4}{5}}=\\frac{3}{8}$$\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "확률의 곱셈정리, 덧셈정리, 드모르간 법칙을 연결해 여사건 조건부확률을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "곱셈정리로 P(A n B)=1/10을 구한 뒤 드모르간 법칙 P(A^c n B^c)=1-P(A U B)=3/10으로 P(B^c|A^c)=3/8 산출",
    "decisiveStep": "P(A U B)=7/10에서 P(A^c n B^c)=3/10 도출 후 4/5로 나누어 3/8 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "조건부확률 > 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "COMPLEMENT",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q08",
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
            "term": "조건부확률",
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반사건"
    ],
    "content": "두 사건 $A, B$에 대하여 $A$와 $B^c$는 서로 배반사건이고 $P(A)=\\dfrac{1}{4}$, $P(A^c\\cap B)=\\dfrac{1}{6}$일 때, $P(B^c)$의 값을 구하면? (단, $A^c$은 $A$의 여사건, $B^c$은 $B$의 여사건이다.)",
    "choices": [
      "$\\dfrac{5}{12}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{7}{12}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": "③",
    "solution": "$A$와 $B^c$가 서로 배반사건이므로 $A\\cap B^c=\\varnothing$, 즉 $A\\subset B$이다.\n따라서 $B=A\\cup(A^c\\cap B)$이고 두 사건 $A$와 $A^c\\cap B$는 서로 배반이므로\n$$P(B)=P(A)+P(A^c\\cap B)=\\frac{1}{4}+\\frac{1}{6}=\\frac{5}{12}$$\n그러므로 $P(B^c)=1-\\dfrac{5}{12}=\\dfrac{7}{12}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "배반사건 조건을 집합 포함 관계 A subset B로 해석해 확률의 덧셈정리를 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "A와 B^c 배반 조건에서 A subset B를 도출해 P(B)=1/4+1/6=5/12, P(B^c)=7/12 계산",
    "decisiveStep": "A subset B를 이용해 P(B)=P(A)+P(A^c n B)=5/12 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 배반사건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MUTUALLY_EXCLUSIVE"
    ],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q09",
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
            "term": "확률의덧셈정리",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "배반사건",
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
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반사건"
    ],
    "content": "$1$부터 $30$까지의 자연수 중 하나를 같은 확률로 선택하여 $n$이라 한다. $x$에 대한 이차방정식 $6x^2-5nx+n^2=0$의 정수해가 존재할 확률을 구하면?",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": "⑤",
    "solution": "$6x^2-5nx+n^2=(2x-n)(3x-n)=0$의 두 근은 $x=\\dfrac{n}{2}$ 또는 $x=\\dfrac{n}{3}$이다.\n정수해가 존재하려면 $n$이 $2$의 배수 또는 $3$의 배수여야 한다.\n$30$ 이하의 자연수 중 $2$의 배수는 $15$개, $3$의 배수는 $10$개, $6$의 배수는 $5$개이므로 조건을 만족하는 $n$의 개수는\n$$15+10-5=20$$\n따라서 구하는 확률은 $\\dfrac{20}{30}=\\dfrac{2}{3}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식 정수해 조건을 배수 합집합으로 바꾸어 포함배제로 확률을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "이차방정식을 (2x-n)(3x-n)=0으로 인수분해해 2 또는 3의 배수 개수를 포함배제로 세어 2/3 계산",
    "decisiveStep": "정수해 조건을 n이 2의 배수 또는 3의 배수(20개)로 변환",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "확률의 덧셈정리 > 배반사건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DIVISIBILITY"
    ],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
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
            "term": "포함배제의원리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CONDITIONAL_PROBABILITY",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "주머니 $\\mathrm{A}$에는 흰 공 $4$개와 검은 공 $1$개가 들어 있고, 주머니 $\\mathrm{B}$에는 흰 공 $1$개와 검은 공 $4$개가 들어 있다. 한 개의 주사위를 한 번 던져서 나오는 눈의 수가 $6$이면 주머니 $\\mathrm{A}$에서 임의로 한 개의 공을 꺼내고, 나오는 눈의 수가 $6$이 아니면 주머니 $\\mathrm{B}$에서 임의로 한 개의 공을 꺼낸다. 이 시행에서 꺼낸 공이 흰 공일 때, 이 공이 주머니 $\\mathrm{A}$에서 꺼낸 공일 확률을 $\\dfrac{n}{m}$이라 하자. 이때 두 상수의 합 $m+n$의 값을 구하면? (단, $m$과 $n$은 서로소인 자연수)",
    "choices": [
      "$11$",
      "$13$",
      "$14$",
      "$15$",
      "$17$"
    ],
    "answer": "②",
    "solution": "흰 공이 나오는 사건을 $W$라 하면\n$$P(A\\cap W)=\\frac{1}{6}\\cdot\\frac{4}{5}=\\frac{4}{30},\\quad P(B\\cap W)=\\frac{5}{6}\\cdot\\frac{1}{5}=\\frac{5}{30}$$\n따라서 $P(W)=\\dfrac{4}{30}+\\dfrac{5}{30}=\\dfrac{9}{30}$이므로 구하는 조건부확률은\n$$P(A\\mid W)=\\frac{4/30}{9/30}=\\frac{4}{9}$$\n$m=9, n=4$이므로 $m+n=13$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 단계 시행에서 흰 공이 나왔을 때 선택된 주머니를 역추적하는 베이즈 조건부확률 표준 문항이다.",
    "level": "중",
    "primaryMethod": "주사위 눈 조건에 따른 두 주머니 흰 공 확률 4/30, 5/30으로 사후확률 P(A|W)=4/9 산출",
    "decisiveStep": "P(A n W)=4/30, P(W)=9/30에서 4/9 도출 후 m+n=13 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "조건부확률 > 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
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
          }
        ],
        "method": [
          {
            "term": "조건부확률",
            "src": "stem"
          },
          {
            "term": "전확률",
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "INDEPENDENCE",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립 판정"
    ],
    "content": "어느 고등학교 $1$, $2$학년 학생들을 대상으로 스터디 카페 이용 경험에 대하여 조사하였더니, $1$학년 학생 중에서 이용 경험이 없는 학생은 $60$명이고, $2$학년 학생 중에서 이용 경험이 있는 학생은 $30$명, 없는 학생은 $60$명이었다. 조사한 학생 중에서 임의로 택한 $1$명의 학생이 $1$학년 학생인 사건과 스터디 카페 이용 경험이 있는 학생인 사건이 서로 독립일 때, 스터디 카페 이용 경험이 있는 $1$학년 학생 수를 구하면?",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$45$"
    ],
    "answer": "④",
    "solution": "이용 경험이 있는 $1$학년 학생 수를 $x$라 하면 전체 학생 수는 $x+60+30+60=x+150$, $1$학년 학생 수는 $x+60$, 이용 경험이 있는 학생 수는 $x+30$이다.\n두 사건이 서로 독립이므로\n$$\\frac{x}{x+150}=\\frac{x+60}{x+150}\\cdot\\frac{x+30}{x+150}$$\n$x(x+150)=(x+60)(x+30) \\implies x^2+150x=x^2+90x+1800 \\implies 60x=1800 \\implies x=30$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "문장제 분할표에서 미지수 도수를 두고 독립사건 정의식 P(A n B)=P(A)P(B)로 방정식을 푸는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "분할표 미지수 x에 독립 조건 x(x+150)=(x+60)(x+30)을 적용해 x=30 산출",
    "decisiveStep": "60x=1800에서 x=30 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "사건의 독립 > 독립 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INDEPENDENCE"
    ],
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "분할표",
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
            "term": "독립사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "독립사건",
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "INDEPENDENCE",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립사건의 확률"
    ],
    "content": "한 개의 주사위를 던지는 시행에서 짝수의 눈이 나오는 사건을 $A$라 하자. 이 시행의 사건 $B$에 대하여 다음 <조건>을 만족시키는 모든 사건 $B$의 개수를 구하면?\n\n\n> **<조건>**\n> (가) $P(A\\cup B)=\\dfrac{5}{6}$\n> (나) 두 사건 $A$와 $B$는 서로 독립이다.",
    "choices": [
      "$9$",
      "$6$",
      "$8$",
      "$12$",
      "$16$"
    ],
    "answer": "①",
    "solution": "$A=\\{2, 4, 6\\}$이므로 $P(A)=\\dfrac{1}{2}$이다.\n두 사건 $A$와 $B$가 서로 독립이므로 $P(A\\cap B)=P(A)P(B)=\\dfrac{1}{2}P(B)$이다.\n조건 (가)에 의해\n$$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)=\\frac{1}{2}+\\frac{1}{2}P(B)=\\frac{5}{6}$$\n이므로 $P(B)=\\dfrac{2}{3}$이고 $P(A\\cap B)=\\dfrac{1}{2}\\cdot\\dfrac{2}{3}=\\dfrac{1}{3}$이다.\n따라서 $n(B)=6\\cdot\\dfrac{2}{3}=4$, $n(A\\cap B)=6\\cdot\\dfrac{1}{3}=2$이므로 사건 $B$는 $A=\\{2,4,6\\}$에서 $2$개, $A^c=\\{1,3,5\\}$에서 $2$개를 택하여 만들 수 있어 그 개수는\n$${}_3\\mathrm{C}_2\\cdot {}_3\\mathrm{C}_2=3\\times 3=9$$\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립사건의 합사건 확률에서 원소 개수를 역산해 조합으로 사건의 개수를 세는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "독립 조건으로 P(B)=2/3, P(A n B)=1/3을 구하고 n(B)=4, n(A n B)=2인 사건 B 개수 3C2*3C2=9 산출",
    "decisiveStep": "n(A n B)=2, n(B)=4 결정 후 3C2*3C2=9 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립",
      "l4": "독립사건의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "사건의 독립 > 독립사건의 확률"
    },
    "crossConceptKeys": [
      "COUNTING"
    ],
    "conditionKeys": [
      "COND_INDEPENDENCE"
    ],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "주사위",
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
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "독립사건",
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
      "기댓값"
    ],
    "content": "흰 공 $4$개, 검은 공 $2$개, 파란 공 $2$개가 들어 있는 주머니에서 임의로 $4$개의 공을 동시에 꺼낼 때, 나오는 흰 공의 개수를 확률변수 $X$라 하자. 이때 $E\\left(\\dfrac{3}{2}X+4\\right)$는?",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$8$개의 공 중 흰 공이 $4$개이므로 임의로 $4$개를 꺼낼 때 나오는 흰 공 개수의 기댓값은\n$$E(X)=4\\cdot\\frac{4}{8}=2$$\n따라서 $E\\left(\\dfrac{3}{2}X+4\\right)=\\dfrac{3}{2}E(X)+4=\\dfrac{3}{2}\\cdot 2+4=7$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "비복원 추출 표본의 기댓값과 선형변환 평균 성질을 결합해 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "초기하분포 평균 E(X)=4*(4/8)=2를 구한 뒤 일차변환 평균 (3/2)E(X)+4=7 계산",
    "decisiveStep": "E(X)=2에서 E((3/2)X+4)=7 산출",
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
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q14",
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
            "term": "평균",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "평균",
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
    "conceptClusterKey": "BINOMIAL_DIST",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포의 확률"
    ],
    "content": "한 개의 주사위를 $8$번 던질 때 홀수의 눈이 $6$번 이상 나올 확률을 구하면?",
    "choices": [
      "$\\dfrac{29}{256}$",
      "$\\dfrac{31}{256}$",
      "$\\dfrac{33}{256}$",
      "$\\dfrac{35}{256}$",
      "$\\dfrac{37}{256}$"
    ],
    "answer": "⑤",
    "solution": "홀수의 눈이 나오는 횟수를 $X$라 하면 $X\\sim B\\left(8, \\dfrac{1}{2}\\right)$이다.\n$$P(X\\ge 6)=\\frac{{}_8\\mathrm{C}_6+{}_8\\mathrm{C}_7+{}_8\\mathrm{C}_8}{2^8}=\\frac{28+8+1}{256}=\\frac{37}{256}$$\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "이항분포 B(8,1/2)에서 X>=6인 세 항의 확률을 합산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "이항분포 B(8, 1/2)에서 P(X>=6)=(8C6+8C7+8C8)/2^8=37/256 계산",
    "decisiveStep": "(28+8+1)/256 = 37/256 산출",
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
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "content": "이산확률변수 $X$의 확률질량함수가 $P(X=x)=\\begin{cases} a & (x=0) \\\\ \\dfrac{1}{x}+b & (x=1, 2) \\end{cases}$이고, $5P(X=0)=P(X=1)+P(X=2)$가 성립할 때, 확률변수 $X$에 대하여 $-3V(2X-5)$의 값을 구하면?",
    "choices": [
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "①",
    "solution": "확률의 총합이 $1$이므로 $a+(1+b)+\\left(\\dfrac{1}{2}+b\\right)=1 \\implies a+2b=-\\dfrac{1}{2}$이다.\n또 $5a=\\dfrac{3}{2}+2b$이므로 두 식을 연립해 $2b=5a-\\dfrac{3}{2}$를 대입하면 $6a=1$, 즉 $a=\\dfrac{1}{6}$, $b=-\\dfrac{1}{3}$이다.\n따라서 $P(X=0)=\\dfrac{1}{6}, P(X=1)=\\dfrac{2}{3}, P(X=2)=\\dfrac{1}{6}$이다.\n$E(X)=1\\cdot\\dfrac{2}{3}+2\\cdot\\dfrac{1}{6}=1$, $E(X^2)=1\\cdot\\dfrac{2}{3}+4\\cdot\\dfrac{1}{6}=\\dfrac{4}{3}$이므로 $V(X)=\\dfrac{4}{3}-1^2=\\dfrac{1}{3}$이다.\n그러므로 $-3V(2X-5)=-3\\cdot 2^2 V(X)=-12\\cdot\\dfrac{1}{3}=-4$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "확률질량함수 미정계수 연립 결정 후 분산을 구하고 일차변환 분산 공식을 적용하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "확률 총합 1과 5P(X=0)=P(1)+P(2)를 연립해 a=1/6, b=-1/3을 구하고 -3*4*V(X)=-4 계산",
    "decisiveStep": "V(X)=1/3 산출 후 -3*4*(1/3)=-4 도출",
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
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q16",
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
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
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
    "conceptClusterKey": "DISCRETE_RV",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "확률질량함수"
    ],
    "content": "확률변수 $X$의 확률질량함수가 $P(X=x)=\\dfrac{a}{x(x+1)}$ $(x=4, 5, 6, \\ldots, 29)$일 때, $P(X=10)+P(X=11)+\\cdots+P(X=19)$의 값을 구하면? (단, $a$는 상수이다.)",
    "choices": [
      "$\\dfrac{1}{13}$",
      "$\\dfrac{2}{13}$",
      "$\\dfrac{4}{13}$",
      "$\\dfrac{3}{13}$",
      "$\\dfrac{5}{13}$"
    ],
    "answer": "④",
    "solution": "부분분수 분해를 이용하면 전체 확률의 합이 $1$이므로\n$$a\\sum_{x=4}^{29}\\left(\\frac{1}{x}-\\frac{1}{x+1}\\right)=a\\left(\\frac{1}{4}-\\frac{1}{30}\\right)=a\\cdot\\frac{13}{60}=1 \\implies a=\\frac{60}{13}$$\n같은 방법으로 구하는 확률은\n$$a\\sum_{x=10}^{19}\\left(\\frac{1}{x}-\\frac{1}{x+1}\\right)=\\frac{60}{13}\\left(\\frac{1}{10}-\\frac{1}{20}\\right)=\\frac{60}{13}\\cdot\\frac{1}{20}=\\frac{3}{13}$$\n이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "부분분수 소거를 두 번 연속 적용해 상수 a와 구간 확률을 모두 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "부분분수 소거로 상수 a=60/13을 구한 뒤 x=10..19 구간 합 3/13 계산",
    "decisiveStep": "(1/4-1/30)a=1에서 a=60/13 결정 후 (1/10-1/20)a=3/13 산출",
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
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q17",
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
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "확률 계산"
    ],
    "content": "한 개의 주사위를 두 번 던져서 나오는 눈의 수를 차례로 $a, b$라 할 때, 두 함수 $f(x), g(x)$는 $f(x)=ax^2+6bx+a$, $g(x)=bx^2+2ax$이다. 이때 모든 실수 $x$에 대하여 $f(x)>g(x)$일 확률을 구하면?",
    "choices": [
      "$\\dfrac{2}{9}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{5}{18}$",
      "$\\dfrac{11}{36}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "②",
    "solution": "$f(x)-g(x)=(a-b)x^2+(6b-2a)x+a>0$이 모든 실수 $x$에서 성립하려면 $a-b>0$이고 판별식 $\\dfrac{D}{4}=(3b-a)^2-a(a-b)<0$이어야 한다.\n$$\\frac{D}{4}=9b^2-6ab+a^2-a^2+ab=b(9b-5a)<0$$\n$b>0$이므로 $5a>9b$, 즉 $a>\\dfrac{9}{5}b$이고 이때 $a>b$는 자동으로 성립한다.\n- $b=1$: $a\\ge 2$ ($5$개)\n- $b=2$: $a\\ge 4$ ($3$개)\n- $b=3$: $a\\ge 6$ ($1$개)\n- $b\\ge 4$: $0$개\n따라서 순서쌍은 $5+3+1=9$개이고 구하는 확률은 $\\dfrac{9}{36}=\\dfrac{1}{4}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절대이차부등식의 판별식 조건을 부등식 영역으로 정리해 주사위 순서쌍을 세는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "이차부등식 항상 성립 조건 a>b와 판별식 b(9b-5a)<0에서 5a>9b 순서쌍 9개를 세어 9/36=1/4 계산",
    "decisiveStep": "5a>9b 조건으로 b=1,2,3별 순서쌍 9개 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 확률 계산"
    },
    "crossConceptKeys": [
      "COUNTING"
    ],
    "conditionKeys": [],
    "integrationPattern": "INEQUALITY_SOLVE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q18",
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
            "term": "판별식",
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CONDITIONAL_PROBABILITY",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "$2$ 이상 $52$ 이하의 모든 짝수인 $26$개의 자연수 중에서 임의로 서로 다른 두 개의 수를 선택한다. 선택한 두 개의 수의 곱이 $100$의 배수일 때, 두 수의 합이 $70$ 이상일 확률을 $\\dfrac{n}{m}$이라 하자. 이때, 두 상수의 합 $m+n$의 값을 구하면? (단, $m$과 $n$은 서로소인 자연수)",
    "choices": [
      "$44$",
      "$46$",
      "$48$",
      "$50$",
      "$52$"
    ],
    "answer": "③",
    "solution": "$26$개의 짝수 중 $5$의 배수는 $10, 20, 30, 40, 50$이고 그중 $50$만 $5^2$을 인수로 갖는다.\n두 짝수의 곱이 $100=2^2\\cdot 5^2$의 배수인 쌍은\n- $50$과 나머지 짝수 $25$개 중 하나를 고르는 $25$쌍\n- $\\{10, 20, 30, 40\\}$에서 $2$개를 고르는 ${}_4\\mathrm{C}_2=6$쌍\n으로 모두 $31$쌍이다.\n이 중 합이 $70$ 미만인 쌍은 $(2,50), (4,50), \\dots, (18,50)$의 $9$쌍과 $(10,20), (10,30), (10,40), (20,30), (20,40)$의 $5$쌍, 모두 $14$쌍이다.\n따라서 합이 $70$ 이상인 쌍은 $31-14=17$쌍이므로 구하는 조건부확률은 $\\dfrac{17}{31}$이다.\n$m=31, n=17$이므로 $m+n=48$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "100의 배수 조건을 소인수 5의 개수로 분류하고 합 제한을 여사건으로 세어 조건부확률을 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "곱이 100의 배수인 31쌍에서 합이 70 미만인 14쌍을 여사건으로 제외해 조건부확률 17/31, m+n=48 계산",
    "decisiveStep": "분모 31쌍 중 합>=70인 17쌍 산출 후 m+n=48 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "조건부확률 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "조건부확률 > 조건부확률 계산"
    },
    "crossConceptKeys": [
      "COUNTING"
    ],
    "conditionKeys": [
      "COND_DIVISIBILITY"
    ],
    "integrationPattern": "COMPLEMENT",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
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
            "term": "조건부확률",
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
    "conceptClusterKey": "INDEPENDENT_TRIALS",
    "category": "조건부확률 > 독립시행",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행",
      "반복 시행의 확률"
    ],
    "content": "한 개의 주사위를 사용하여 다음 규칙에 따라 점수를 얻는 시행을 한다.\n\n\n> (가) 주사위를 한 번 던져서 나온 눈의 수가 $3$의 배수이면 $\\mathrm{A}$는 $3$점을 얻고, $\\mathrm{B}$는 $1$점을 잃는다.\n> (나) 주사위를 한 번 던져서 나온 눈의 수가 $3$의 배수가 아니면 $\\mathrm{A}$는 $1$점을 얻고, $\\mathrm{B}$는 $3$점을 얻는다.\n\n\n이 시행을 $4$번 반복할 때, $\\mathrm{B}$가 얻은 점수의 합이 $\\mathrm{A}$가 얻은 점수의 합보다 클 확률을 구하면?",
    "choices": [
      "$\\dfrac{10}{27}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{14}{27}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{16}{27}$"
    ],
    "answer": "⑤",
    "solution": "$4$번 중 $3$의 배수가 나오는 횟수를 $X$라 하면 $X\\sim B\\left(4, \\dfrac{1}{3}\\right)$이다.\n$\\mathrm{A}$의 점수는 $3X+(4-X)=2X+4$, $\\mathrm{B}$의 점수는 $-X+3(4-X)=12-4X$이다.\n$12-4X>2X+4 \\implies 6X<8$, 즉 $X\\le 1$이다.\n따라서\n$$P(X\\le 1)=\\left(\\frac{2}{3}\\right)^4+{}_4\\mathrm{C}_1\\left(\\frac{1}{3}\\right)\\left(\\frac{2}{3}\\right)^3=\\frac{16+32}{81}=\\frac{48}{81}=\\frac{16}{27}$$\n이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "점수 합 부등식을 독립시행 횟수 부등식으로 환원하여 이항확률을 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "3의 배수 횟수 X~B(4,1/3)로 점수 부등식 12-4X>2X+4를 풀어 X<=1 독립시행 확률 16/27 산출",
    "decisiveStep": "6X<8에서 X<=1 도출 후 P(X=0)+P(X=1)=16/27 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행",
      "l4": "반복 시행의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "독립시행 > 반복 시행의 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "INEQUALITY_SOLVE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "부등식",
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
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-RANDOM_VARIABLE",
    "conceptClusterKey": "DISCRETE_RV",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "확률질량함수"
    ],
    "content": "[서술형 1] 불량품 $3$개가 포함된 $9$개의 제품 중에서 임의로 $2$개의 제품을 택할 때, 나오는 불량품의 개수를 확률변수 $X$라 하자. 다음을 구하는 풀이과정과 답을 서술하시오.\n(1) $X$의 확률질량함수를 구하시오.\n(2) $X$의 확률분포를 표로 나타내는 풀이과정과 답을 서술하시오.\n(3) $X$의 평균을 구하시오.",
    "choices": [],
    "answer": "$P(0)=\\dfrac{5}{12}, P(1)=\\dfrac{1}{2}, P(2)=\\dfrac{1}{12}$, $E(X)=\\dfrac{2}{3}$",
    "solution": "(1) 불량품 $3$개, 정상품 $6$개 중 $2$개를 뽑으므로\n$$P(X=x)=\\frac{{}_3\\mathrm{C}_x\\cdot {}_6\\mathrm{C}_{2-x}}{{}_9\\mathrm{C}_2}\\quad (x=0, 1, 2)$$\n(2) ${}_9\\mathrm{C}_2=36$이므로\n- $P(X=0)=\\dfrac{{}_3\\mathrm{C}_0\\cdot {}_6\\mathrm{C}_2}{36}=\\dfrac{15}{36}=\\dfrac{5}{12}$\n- $P(X=1)=\\dfrac{{}_3\\mathrm{C}_1\\cdot {}_6\\mathrm{C}_1}{36}=\\dfrac{18}{36}=\\dfrac{1}{2}$\n- $P(X=2)=\\dfrac{{}_3\\mathrm{C}_2\\cdot {}_6\\mathrm{C}_0}{36}=\\dfrac{3}{36}=\\dfrac{1}{12}$\n\n\n| $X$ | $0$ | $1$ | $2$ | 합계 |\n| :---: | :---: | :---: | :---: | :---: |\n| $P(X=x)$ | $\\dfrac{5}{12}$ | $\\dfrac{1}{2}$ | $\\dfrac{1}{12}$ | $1$ |\n\n\n(3) $E(X)=0\\cdot\\dfrac{5}{12}+1\\cdot\\dfrac{1}{2}+2\\cdot\\dfrac{1}{12}=\\dfrac{1}{2}+\\dfrac{1}{6}=\\dfrac{2}{3}$이다.",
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
    "difficultyReason": "초기하분포 확률질량함수 작성, 확률분포표 완성, 기댓값 계산을 단계별로 서술하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "조합으로 확률질량함수 (3Cx*6C(2-x))/9C2를 세워 표를 작성하고 기댓값 2/3 계산",
    "decisiveStep": "각 확률 5/12, 1/2, 1/12 산출 후 E(X)=2/3 도출",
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
    "crossConceptKeys": [
      "EXPECTATION_VARIANCE"
    ],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "확률질량함수",
            "src": "stem"
          },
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
            "term": "평균",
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
    "content": "[서술형 2] 이산확률변수 $X$가 $P(X=3)=1-P(X=0)$, $0<P(X=0)<1$, $\\{E(X)\\}^2=4V(X)$를 만족시킨다. 다음을 구하는 풀이과정과 답을 서술하시오.\n(1) 확률변수 $X$가 가질 수 있는 값을 구하시오.\n(2) 확률 $P(X=3)$의 값을 구하고 풀이과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$X=0, 3$, $P(X=3)=\\dfrac{4}{5}$",
    "solution": "(1) $P(X=0)+P(X=3)=1$이고 $0<P(X=0)<1$이므로 $X$가 가질 수 있는 값은 $0$과 $3$이다.\n(2) $p=P(X=3)$이라 하면 $P(X=0)=1-p$ ($0<p<1$)이다.\n$E(X)=0\\cdot(1-p)+3p=3p$, $E(X^2)=9p$이므로\n$$V(X)=9p-(3p)^2=9p(1-p)$$\n$\\{E(X)\\}^2=4V(X)$에서 $9p^2=36p(1-p)$이고 $p>0$이므로 양변을 $9p$로 나누면\n$$p=4(1-p) \\implies 5p=4 \\implies p=\\frac{4}{5}$$\n따라서 $P(X=3)=\\dfrac{4}{5}$이다.",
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
    "difficultyReason": "확률의 합 조건으로 이산확률변수 값 집합을 추론한 뒤 평균과 분산 관계식을 푸는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "P(X=0)+P(X=3)=1로 표본값을 0,3으로 확정하고 {E(X)}^2=4V(X)에서 P(X=3)=4/5 산출",
    "decisiveStep": "9p^2=36p(1-p)에서 p=4/5 계산",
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
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "확률변수",
            "src": "stem"
          },
          {
            "term": "방정식",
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
            "term": "평균",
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
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-05",
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "BINOMIAL_DIST",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "[서술형 3] 수직선의 원점에 점 $\\mathrm{P}$가 있다. 한 개의 주사위를 $2$번 던지는 시행에서 나오는 눈의 수의 차의 절댓값이 $6$의 약수이면 점 $\\mathrm{P}$를 양의 방향으로 $1$만큼 이동시키고, $6$의 약수가 아니면 점 $\\mathrm{P}$를 음의 방향으로 $2$만큼 이동시킨다. 이 시행을 서로 독립적으로 $45$회 반복한 후 점 $\\mathrm{P}$의 좌표를 확률변수 $X$라 할 때, $E(X^2)$의 값을 구하고 그 과정을 자세히 서술하시오.",
    "choices": [],
    "answer": "90",
    "solution": "주사위 두 눈의 수의 차의 절댓값은 $0$ 이상 $5$ 이하이므로 $6$의 약수인 차는 $1, 2, 3$이다.\n차 $1$: $10$가지, 차 $2$: $8$가지, 차 $3$: $6$가지이므로 한 시행에서 양의 방향으로 이동할 확률은 $\\dfrac{10+8+6}{36}=\\dfrac{24}{36}=\\dfrac{2}{3}$이다.\n$45$회 중 양의 방향으로 이동한 횟수를 $Y$라 하면 $Y\\sim B\\left(45, \\dfrac{2}{3}\\right)$이므로 $E(Y)=30$, $V(Y)=45\\cdot\\dfrac{2}{3}\\cdot\\dfrac{1}{3}=10$이다.\n점 $\\mathrm{P}$의 좌표는 $X=1\\cdot Y-2(45-Y)=3Y-90$이므로\n$$E(X)=3E(Y)-90=90-90=0,\\quad V(X)=3^2 V(Y)=9\\cdot 10=90$$\n따라서 $E(X^2)=V(X)+\\{E(X)\\}^2=90+0^2=90$이다.",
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
    "difficultyReason": "주사위 차 약수 확률 계산, 이항분포 좌표 변환, 제곱의 평균 공식을 모두 결합한 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "차 1,2,3 확률 2/3로 Y~B(45,2/3)를 세우고 X=3Y-90의 평균 0과 분산 90에서 E(X^2)=90 산출",
    "decisiveStep": "X=3Y-90 변환 후 E(X)=0, V(X)=90에서 E(X^2)=90 도출",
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
    "crossConceptKeys": [
      "EXPECTATION_VARIANCE"
    ],
    "conditionKeys": [
      "COND_DIVISIBILITY"
    ],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "questionUid": "24_매산여고_2학기_중간_고2_확률과통계_유사_Q23",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "주사위",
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
            "term": "평균",
            "src": "stem"
          },
          {
            "term": "분산",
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
  }
];
