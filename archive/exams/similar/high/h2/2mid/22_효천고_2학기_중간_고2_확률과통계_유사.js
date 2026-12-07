/* 2022학년도 효천고 고2 2학기 중간고사 확률과 통계 유사시험지 */
window.examTitle = "22_효천고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "22_효천고_2학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_효천고_2학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_효천고_2학기_중간_고2_확률과통계.js",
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "1. 다음 확률변수 중 이산확률변수인 것은?",
    "choices": [
      "어느 도시의 하루 동안 내린 강수량",
      "주사위 $1$개를 $20$번 던질 때, $6$의 눈이 나오는 횟수",
      "어느 마라톤 선수가 완주하는 데 걸린 시간",
      "어느 지역 성인 남성의 키",
      "어느 공장에서 생산된 형광등의 수명"
    ],
    "answer": "②",
    "solution": "강수량, 시간, 키, 수명은 어떤 구간의 모든 실숫값을 가질 수 있는 연속확률변수이다.\n$6$의 눈이 나오는 횟수는 $0,1,2,\\ldots,20$과 같이 셀 수 있으므로 이산확률변수이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "실생활 사례 5개 중 셀 수 있는 이산확률변수를 고르는 기초 개념 문항이다.",
    "level": "하",
    "primaryMethod": "측정 연속값(강수량·시간·키·수명)과 가산 횟수(주사위 눈 횟수)를 구분해 ② 선택",
    "decisiveStep": "값의 가산성으로 이산확률변수 판별",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q01",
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
    "hold": "",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
    "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-020"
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포의 확률"
    ],
    "content": "2. 한 개의 동전을 $3$번 던지는 시행에서 앞면이 나오는 횟수를 확률변수 $X$라 할 때, $P(X\\ge 1)$의 값은?",
    "choices": [
      "$\\dfrac{7}{8}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{8}$"
    ],
    "answer": "①",
    "solution": "$X\\ge 1$의 여사건은 앞면이 한 번도 나오지 않는 사건 $X=0$이므로\n$$P(X\\ge 1)=1-P(X=0)=1-\\left(\\frac{1}{2}\\right)^3=1-\\frac{1}{8}=\\frac{7}{8}$$\n이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "동전 3회 던지기에서 적어도 1회 앞면 확률을 여사건으로 바로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "여사건 P(X=0)=1/8을 1에서 빼 P(X>=1)=7/8 계산",
    "decisiveStep": "P(X>=1)=1-P(X=0) 여사건 적용",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q02",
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
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_PROBABILITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-024"
  },
  {
    "id": 3,
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3,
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
    "content": "3. 확률변수 $X$에 대하여 $E(X)=18$, $V(X)=9$일 때, 확률변수 $Y=\\dfrac{2}{3}X+3$의 평균과 분산의 합은?",
    "choices": [
      "$15$",
      "$19$",
      "$21$",
      "$23$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$E(Y)=\\dfrac{2}{3}E(X)+3=\\dfrac{2}{3}\\times 18+3=15$, $V(Y)=\\left(\\dfrac{2}{3}\\right)^2 V(X)=\\dfrac{4}{9}\\times 9=4$이다.\n따라서 $E(Y)+V(Y)=15+4=19$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "일차변환된 확률변수의 평균과 분산을 공식에 대입해 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "일차변환 공식으로 E(Y)=15, V(Y)=4를 구해 합 19 산출",
    "decisiveStep": "E(aX+b)=aE(X)+b, V(aX+b)=a^2V(X) 동시 적용",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q03",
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
    "hold": "",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-023"
  },
  {
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "4. 어느 양궁 선수가 과녁을 명중시킬 확률은 $0.7$이라고 한다. 이 선수가 $60$번 활을 쏠 때, 명중한 횟수를 $X$라 하자. $E(X)$의 값은?",
    "choices": [
      "$36$",
      "$40$",
      "$42$",
      "$45$",
      "$48$"
    ],
    "answer": "③",
    "solution": "$X\\sim\\mathrm{B}(60, 0.7)$이므로 $E(X)=60\\times 0.7=42$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "반복 독립시행의 성공 횟수가 따르는 이항분포의 평균을 바로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이항분포 B(60, 0.7)의 평균 np=60*0.7=42 계산",
    "decisiveStep": "E(X)=np=42 공식 적용",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률",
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
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "rpmPrimaryRecordId": "H2-PS-RPM-025"
  },
  {
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONDITION",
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
    "content": "5. 다음 내용 중 틀린 것을 고르면?",
    "choices": [
      "연속확률변수 $X$에 대하여 $P(a\\le X\\le b)=P(a<X<b)$가 성립한다. (단, $a,b$는 실수)",
      "서로 다른 동전 $2$개를 던지는 시행을 $40$번 반복할 때, 두 동전 모두 앞면이 나오는 횟수 $X$는 이항분포 $\\mathrm{B}\\left(40,\\dfrac{1}{4}\\right)$을 따른다.",
      "확률변수 $X$가 이항분포 $\\mathrm{B}(6,p)$를 따를 때, $X$의 확률질량함수는 $P(X=x)={}_6\\mathrm{C}_x p^x(1-p)^{6-x}$ ($x=0,1,\\ldots,6$)이다.",
      "평균 $m$이 일정하고 표준편차 $\\sigma$가 클수록 정규분포 곡선의 가운데 부분의 높이는 낮아지고 옆으로 퍼진다.",
      "표준편차 $\\sigma$값이 일정하고 평균 $m$의 값이 달라지면 정규분포 곡선의 모양과 대칭축의 위치가 모두 변한다."
    ],
    "answer": "⑤",
    "solution": "①~④는 모두 옳은 설명이다.\n⑤ 표준편차 $\\sigma$가 일정하면 정규분포 곡선의 모양은 변하지 않고 평균 $m$에 따라 대칭축의 위치만 좌우로 이동한다. 따라서 틀린 것은 ⑤이다.",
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
    "difficultyReason": "연속확률변수, 이항분포, 정규분포 곡선의 기본 성질에 관한 진위를 판별하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "연속확률변수·이항분포·정규곡선 성질을 점검해 표준편차 일정 시 곡선 모양 불변을 어긴 ⑤ 판별",
    "decisiveStep": "표준편차 일정 시 정규곡선 모양 불변 성질 확인",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q05",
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
            "term": "명제",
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
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-027"
  },
  {
    "id": 6,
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
    "content": "6. 확률변수 $X$의 확률질량함수가 $P(X=x)=\\dfrac{x+a}{14}$ $(x=0,1,2,3)$일 때, $P(X=2)$의 값은? (단, $a$는 상수이다.)",
    "choices": [
      "$\\dfrac{3}{14}$",
      "$\\dfrac{2}{7}$",
      "$\\dfrac{5}{14}$",
      "$\\dfrac{3}{7}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "확률의 총합이 $1$이므로 $\\dfrac{a+(1+a)+(2+a)+(3+a)}{14}=\\dfrac{6+4a}{14}=1$에서 $4a=8$, 즉 $a=2$이다.\n따라서 $P(X=2)=\\dfrac{2+2}{14}=\\dfrac{4}{14}=\\dfrac{2}{7}$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "확률질량함수의 총합이 1임을 이용해 미지수 a를 구하고 특정 확률값을 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "확률 총합 (6+4a)/14=1로 a=2를 구하고 P(X=2)=4/14=2/7 계산",
    "decisiveStep": "sum P(X=x)=1에서 a=2 결정",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q06",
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
    "hold": "",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
    "templateKey": "TPL_DISCRETE_RANDOM_VARIABLE_DISTRIBUTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-021"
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
    "conceptClusterKey": "RANDOM_VARIABLE",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "확률밀도함수"
    ],
    "content": "7. 연속확률변수 $X$의 확률밀도함수 $y=f(x)$의 그래프가 세 점 $\\left(0,\\dfrac{1}{5}\\right)$, $(2, k)$, $(4, 0)$을 차례로 잇는 선분으로 이루어져 있고 $[0,4]$ 밖에서 $f(x)=0$일 때, $P(1\\le X\\le 3)=\\dfrac{q}{p}$이다. $p-q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)\n\n(그림의 세로 길이는 실제 크기에 비례하지 않는다.)",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$[0,2]$ 구간의 사다리꼴 넓이는 $\\dfrac{1}{2}\\left(\\dfrac{1}{5}+k\\right)\\times 2=\\dfrac{1}{5}+k$이고, $[2,4]$ 구간의 삼각형 넓이는 $\\dfrac{1}{2}\\times 2\\times k=k$이다.\n전체 넓이가 $1$이므로 $\\dfrac{1}{5}+2k=1\\implies k=\\dfrac{2}{5}$이다.\n$x=1$에서의 함숫값은 $\\dfrac{\\frac{1}{5}+\\frac{2}{5}}{2}=\\dfrac{3}{10}$이므로 $[0,1]$ 구간의 넓이는 $\\dfrac{1}{2}\\left(\\dfrac{1}{5}+\\dfrac{3}{10}\\right)\\times 1=\\dfrac{1}{4}$이다.\n또 $x=3$에서의 함숫값은 $\\dfrac{\\frac{2}{5}+0}{2}=\\dfrac{1}{5}$이므로 $[3,4]$ 구간의 넓이는 $\\dfrac{1}{2}\\times 1\\times\\dfrac{1}{5}=\\dfrac{1}{10}$이다.\n따라서 $P(1\\le X\\le 3)=1-\\dfrac{1}{4}-\\dfrac{1}{10}=\\dfrac{13}{20}$이므로 $p=20, q=13$이고 $p-q=7$이다.\n따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "세 점 (0, 1/5), (2, k), (4, 0)을 순서대로 잇는 꺾은선 모양의 확률밀도함수 y=f(x) 그래프",
      "constructionSpec": {
        "family": "pdf-piecewise-linear-v1",
        "caption": "세 점 (0, 1/5), (2, k), (4, 0)을 순서대로 잇는 꺾은선 모양의 확률밀도함수 y=f(x) 그래프",
        "sourceQuote": "연속확률변수 X의 확률밀도함수 y=f(x)의 그래프가 그림과 같이",
        "points": [
          [
            "0",
            "1/5"
          ],
          [
            "2",
            "k"
          ],
          [
            "4",
            "0"
          ]
        ],
        "sourceQid": "Q07"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 표·곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "family": "pdf-piecewise-linear-v1",
        "caption": "세 점 (0, 1/5), (2, k), (4, 0)을 순서대로 잇는 꺾은선 모양의 확률밀도함수 y=f(x) 그래프",
        "sourceQuote": "연속확률변수 X의 확률밀도함수 y=f(x)의 그래프가 그림과 같이",
        "points": [
          [
            "0",
            "1/5"
          ],
          [
            "2",
            "k"
          ],
          [
            "4",
            "0"
          ]
        ],
        "sourceQid": "Q07"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "꺾은선 확률밀도함수에서 전체 넓이로 꼭짓점 높이 k를 먼저 구하고 양쪽 구간의 사다리꼴·삼각형 넓이를 빼서 구간 확률을 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "전체 넓이 1/5+2k=1로 k=2/5를 구하고 양 끝 여분 넓이 1/4과 1/10을 1에서 빼 13/20 및 차 7 산출",
    "decisiveStep": "사다리꼴+삼각형 넓이=1로 k=2/5 산출 및 양 끝 여분 넓이 차감",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q07",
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
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_RANDOM_VARIABLE_DISTRIBUTION",
    "templateKey": "TPL_CONTINUOUS_RANDOM_VARIABLE_DENSITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-065",
    "image": "assets/images/22_효천고_2학기_중간_고2_확률과통계_유사/q7-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/22_효천고_2학기_중간_고2_확률과통계_유사/q7-problem.plan.json",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_효천고_2학기_중간_고2_확률과통계_유사/q7-solution.plan.json",
    "solutionImage": "assets/images/22_효천고_2학기_중간_고2_확률과통계_유사/q7-solution.svg",
    "solutionImageSize": "full"
  },
  {
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "content": "8. 확률변수 $X$의 확률분포표가 아래와 같을 때, $E(9X-1)$의 값은?\n\n\n<table class=\"question-table\"><thead><tr><th>$X$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>합계</th></tr></thead><tbody><tr><th>$P(X=x)$</th><td>$a$</td><td>$\\dfrac{1}{3}$</td><td>$2a$</td><td>$b$</td></tr></tbody></table>",
    "choices": [
      "$17$",
      "$19$",
      "$20$",
      "$21$",
      "$26$"
    ],
    "answer": "②",
    "solution": "확률의 총합은 $b=1$이므로 $a+\\dfrac{1}{3}+2a=1\\implies 3a=\\dfrac{2}{3}\\implies a=\\dfrac{2}{9}$이다.\n따라서 $E(X)=1\\cdot\\dfrac{2}{9}+2\\cdot\\dfrac{3}{9}+3\\cdot\\dfrac{4}{9}=\\dfrac{20}{9}$이므로 $E(9X-1)=9E(X)-1=20-1=19$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "확률분포표의 미지수를 확률 총합 1로 정하고 일차변환 기댓값을 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "3a+1/3=1에서 a=2/9를 구해 E(X)=20/9 산출 후 E(9X-1)=19 계산",
    "decisiveStep": "a=2/9 결정 및 E(9X-1)=9E(X)-1 선형 변환",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q08",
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
    "hold": "",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "templateKey": "TPL_EXPECTATION_TRANSFORM",
    "rpmPrimaryRecordId": "H2-PS-RPM-022"
  },
  {
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "content": "9. 각 면에 $1,1,2,2,2,3$의 숫자가 각각 하나씩 적힌 정육면체 모양의 주사위가 있다. 이 주사위를 던져서 나온 눈의 수를 확률변수 $X$라 할 때, $V(6X+5)$의 값은?",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "④",
    "solution": "$P(X=1)=\\dfrac{2}{6}$, $P(X=2)=\\dfrac{3}{6}$, $P(X=3)=\\dfrac{1}{6}$이므로\n$$E(X)=\\frac{1\\cdot 2+2\\cdot 3+3\\cdot 1}{6}=\\frac{11}{6},\\quad E(X^2)=\\frac{1^2\\cdot 2+2^2\\cdot 3+3^2\\cdot 1}{6}=\\frac{23}{6}$$\n이다. 따라서 $V(X)=\\dfrac{23}{6}-\\left(\\dfrac{11}{6}\\right)^2=\\dfrac{138-121}{36}=\\dfrac{17}{36}$이므로 $V(6X+5)=6^2 V(X)=36\\times\\dfrac{17}{36}=17$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "각 면의 빈도로 확률분포를 세워 분산을 계산하고 일차변환 분산 공식을 적용하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "주사위 눈 확률분포로 E(X)=11/6, V(X)=17/36을 구하고 V(6X+5)=36V(X)=17 계산",
    "decisiveStep": "V(X)=17/36 산출 및 V(6X+5)=36V(X) 적용",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q09",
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
    "hold": "",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-023"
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
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "10. 이항분포 $\\mathrm{B}(n,p)$를 따르는 확률변수 $X$에 대하여 $X$의 평균이 $8$이고 분산이 $6$일 때, $n+12p$의 값은?",
    "choices": [
      "$27$",
      "$29$",
      "$31$",
      "$33$",
      "$35$"
    ],
    "answer": "⑤",
    "solution": "$np=8$, $np(1-p)=6$이므로 $1-p=\\dfrac{6}{8}=\\dfrac{3}{4}$, 즉 $p=\\dfrac{1}{4}$이다.\n따라서 $n\\times\\dfrac{1}{4}=8$에서 $n=32$이므로 $n+12p=32+12\\times\\dfrac{1}{4}=32+3=35$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "이항분포의 평균과 분산을 연립해 모수 n과 p를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "np=8, np(1-p)=6을 나누어 p=1/4, n=32를 구하고 n+12p=35 계산",
    "decisiveStep": "1-p=6/8=3/4에서 p=1/4, n=32 역산",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q10",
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
            "term": "연립방정식",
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
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "rpmPrimaryRecordId": "H2-PS-RPM-025"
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "이항분포의 확률"
    ],
    "content": "11. 확률변수 $X$가 이항분포 $\\mathrm{B}(9,p)$ $(0<p<1)$를 따르고 $P(X=4)=\\dfrac{4}{5}P(X=5)$가 성립할 때, $E(11X)$의 값은?",
    "choices": [
      "$45$",
      "$50$",
      "$55$",
      "$60$",
      "$65$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{P(X=4)}{P(X=5)}=\\dfrac{{}_9\\mathrm{C}_4 p^4(1-p)^5}{{}_9\\mathrm{C}_5 p^5(1-p)^4}=\\dfrac{1-p}{p}=\\dfrac{4}{5}$이다.\n따라서 $5(1-p)=4p\\implies 9p=5\\implies p=\\dfrac{5}{9}$이다.\n그러므로 $E(11X)=11E(X)=11\\times 9\\times\\dfrac{5}{9}=55$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "이항분포의 두 인접 확률의 비에서 성공확률 p를 구하고 기댓값의 상수배를 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "P(X=4)/P(X=5)=(1-p)/p=4/5에서 p=5/9를 구하고 E(11X)=55 계산",
    "decisiveStep": "9C4=9C5 대칭성을 이용한 확률비 (1-p)/p=4/5 도출",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q11",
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
          }
        ],
        "method": [
          {
            "term": "이항분포",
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
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_PROBABILITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-024"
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
    "content": "12. 확률변수 $X$가 정규분포 $\\mathrm{N}(20, 16)$을 따를 때, 아래 표준정규분포표를 이용하여 $P(X\\le 14)$를 구하면?\n\n\n<table class=\"question-table\"><thead><tr><th>$z$</th><th>$P(0\\le Z\\le z)$</th></tr></thead><tbody><tr><th>$0.5$</th><td>$0.1915$</td></tr><tr><th>$1.0$</th><td>$0.3413$</td></tr><tr><th>$1.5$</th><td>$0.4332$</td></tr><tr><th>$2.0$</th><td>$0.4772$</td></tr><tr><th>$2.5$</th><td>$0.4938$</td></tr></tbody></table>",
    "choices": [
      "$0.0668$",
      "$0.1587$",
      "$0.3085$",
      "$0.4332$",
      "$0.9332$"
    ],
    "answer": "①",
    "solution": "$X\\sim\\mathrm{N}(20, 4^2)$이므로 $14$의 표준점수는 $z=\\dfrac{14-20}{4}=-1.5$이다.\n따라서 $P(X\\le 14)=P(Z\\le -1.5)=0.5-0.4332=0.0668$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "정규분포의 분산 16에서 표준편차 4를 읽어 표준화하고 왼쪽 꼬리확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "N(20, 4^2)에서 14를 z=-1.5로 표준화해 왼쪽 꼬리확률 0.5-0.4332=0.0668 계산",
    "decisiveStep": "표준화 z=-1.5 및 대칭 꼬리확률 0.5-0.4332 계산",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q12",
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
    "hold": "",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_STANDARDIZATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-026",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_효천고_2학기_중간_고2_확률과통계_유사/q12-solution.plan.json",
    "solutionImage": "assets/images/22_효천고_2학기_중간_고2_확률과통계_유사/q12-solution.svg",
    "solutionImageCaption": "그림의 가로축 x는 표준점수 z를 나타낸다.",
    "solutionImageSize": "full"
  },
  {
    "id": 13,
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4,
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
    "content": "13. 어느 고등학교에서 통학 버스를 이용하는 학생의 비율이 $20\\%$라고 한다. 학생을 독립적으로 복원추출하여 $400$번 뽑을 때, 통학 버스를 이용하는 학생이 $76$명 이상 $92$명 이하일 확률의 근삿값을 아래 표를 이용하여 구하면? (단, 정규분포로 근사할 때 연속성 보정은 하지 않는다.)\n\n\n<table class=\"question-table\"><thead><tr><th>$z$</th><th>$P(0\\le Z\\le z)$</th></tr></thead><tbody><tr><th>$0.5$</th><td>$0.1915$</td></tr><tr><th>$1.0$</th><td>$0.3413$</td></tr><tr><th>$1.5$</th><td>$0.4332$</td></tr><tr><th>$2.0$</th><td>$0.4772$</td></tr><tr><th>$2.5$</th><td>$0.4938$</td></tr></tbody></table>",
    "choices": [
      "$0.2417$",
      "$0.4332$",
      "$0.6247$",
      "$0.6687$",
      "$0.8185$"
    ],
    "answer": "③",
    "solution": "통학 버스를 이용하는 학생 수 $X$는 $\\mathrm{B}(400, 0.2)$를 따르므로 $E(X)=80$, $V(X)=400\\times 0.2\\times 0.8=64$, $\\sigma(X)=8$이다.\n정규근사 $\\mathrm{N}(80, 8^2)$에서 $z_1=\\dfrac{76-80}{8}=-0.5$, $z_2=\\dfrac{92-80}{8}=1.5$이므로\n$$P(76\\le X\\le 92)\\approx P(-0.5\\le Z\\le 1.5)=0.1915+0.4332=0.6247$$\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "실생활 이항분포를 정규분포로 근사하여 표준정규분포표로 구간 확률을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "B(400, 0.2)를 N(80, 8^2)로 정규근사해 P(-0.5<=Z<=1.5)=0.1915+0.4332=0.6247 계산",
    "decisiveStep": "평균 80, 표준편차 8 산출 및 [-0.5, 1.5] 구간 합산",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q13",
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
    "hold": "",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_NORMAL_RELATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-067",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_효천고_2학기_중간_고2_확률과통계_유사/q13-solution.plan.json",
    "solutionImage": "assets/images/22_효천고_2학기_중간_고2_확률과통계_유사/q13-solution.svg",
    "solutionImageCaption": "그림의 가로축 x는 표준점수 z를 나타낸다.",
    "solutionImageSize": "full"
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
    "subUnitKey": "H15-PS-05-PROBABILITY_DISTRIBUTION",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "14. 어느 고등학교 $2$학년 학생들의 영어 성적은 평균이 $68$점이고 표준편차가 $10$점인 정규분포를 따른다고 한다. 상위 $5\\%$에 들어가는 학생은 최소 몇 점 이상이어야 하는지 구하면? (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(0\\le Z\\le 1.65)=0.45$로 계산한다.)",
    "choices": [
      "$80.5$",
      "$81.5$",
      "$82.5$",
      "$83.5$",
      "$84.5$"
    ],
    "answer": "⑤",
    "solution": "상위 $5\\%$는 오른쪽 꼬리 확률 $0.05$에 해당하므로 $P(Z\\ge 1.65)=0.5-0.45=0.05$에서 표준점수는 $z=1.65$이다.\n따라서 $\\dfrac{x-68}{10}=1.65\\implies x=68+16.5=84.5$점이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "상위 비율 조건을 표준정규분포 경계 z값으로 바꾸어 원점수를 역산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "상위 5% 대응 표준점수 z=1.65를 이용해 최저 점수 68+10*1.65=84.5 역산",
    "decisiveStep": "P(Z>=1.65)=0.05에서 (x-68)/10=1.65 수립",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q14",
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
            "term": "최솟값",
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
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-027"
  },
  {
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "content": "15. 두 확률변수 $X,Y$가 각각 정규분포 $\\mathrm{N}(12, 5^2)$, $\\mathrm{N}(30, 4^2)$을 따르고 $P(7\\le X\\le k)=P(k\\le Y\\le 34)$일 때, 상수 $k$의 값은?",
    "choices": [
      "$19$",
      "$20$",
      "$21$",
      "$22$",
      "$23$"
    ],
    "answer": "④",
    "solution": "두 확률을 각각 표준화하면 $P\\left(-1\\le Z\\le\\dfrac{k-12}{5}\\right)=P\\left(\\dfrac{k-30}{4}\\le Z\\le 1\\right)$이다.\n표준정규분포의 대칭성에 의해 우변은 $P\\left(-1\\le Z\\le\\dfrac{30-k}{4}\\right)$와 같다. 두 확률이 같으면 양쪽 구간의 오른쪽 끝도 같으므로\n$$\\frac{k-12}{5}=-\\frac{k-30}{4}\\implies 4(k-12)=-5(k-30)\\implies 9k=198\\implies k=22$$\n이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "서로 다른 두 정규분포 구간을 표준화해 대칭성으로 미지수 k의 일차방정식을 세우는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "양변을 표준화해 [-1, (k-12)/5]와 [(k-30)/4, 1]의 대칭 조건 (k-12)/5=-(k-30)/4로 k=22 산출",
    "decisiveStep": "표준화 양쪽 끝값의 대칭 부호 반전 등식 수립",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q15",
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
    "hold": "",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_STANDARDIZATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-026"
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
    "content": "16. 주사위를 한 번 던질 때 나오는 눈의 수 $a$에 대하여 이차방정식 $x^2-2ax+4a-3=0$의 서로 다른 실근의 개수를 확률변수 $X$라 할 때, $E(3X+5)$의 값은?",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "③",
    "solution": "이차방정식의 판별식 $\\dfrac{D}{4}=a^2-4a+3=(a-1)(a-3)$의 부호에 따라:\n- $a=2$: $D<0\\implies X=0$ ($1$가지)\n- $a=1, 3$: $D=0\\implies X=1$ ($2$가지)\n- $a=4, 5, 6$: $D>0\\implies X=2$ ($3$가지)\n따라서 $E(X)=0\\cdot\\dfrac{1}{6}+1\\cdot\\dfrac{2}{6}+2\\cdot\\dfrac{3}{6}=\\dfrac{8}{6}=\\dfrac{4}{3}$이므로 $E(3X+5)=3E(X)+5=4+5=9$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "이차방정식의 판별식 부호를 주사위 눈별로 분류해 확률분포를 만들고 일차변환 기댓값을 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "판별식 (a-1)(a-3)의 부호로 X=0,1,2 확률분포를 구해 E(X)=4/3, E(3X+5)=9 산출",
    "decisiveStep": "주사위 눈별 판별식 부호 분류로 X 분포 작성",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "이차방정식",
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
            "term": "판별식",
            "src": "stem"
          },
          {
            "term": "기댓값",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "templateKey": "TPL_EXPECTATION_TRANSFORM",
    "rpmPrimaryRecordId": "H2-PS-RPM-022"
  },
  {
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 5,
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
    "content": "17. 원점 $\\mathrm{O}$를 출발하여 수직선 위를 움직이는 점 $\\mathrm{P}$가 있다. 주사위를 던져 $6$의 약수의 눈이 나오면 점 $\\mathrm{P}$를 양의 방향으로 $2$만큼, $6$의 약수가 아닌 눈이 나오면 음의 방향으로 $1$만큼 이동시키는 시행을 한다. 이 시행을 $45$번 반복한 후, 점 $\\mathrm{P}$의 좌표를 확률변수 $X$라 할 때, $V(X)$의 값은?",
    "choices": [
      "$30$",
      "$90$",
      "$120$",
      "$180$",
      "$270$"
    ],
    "answer": "②",
    "solution": "$6$의 약수는 $1,2,3,6$의 $4$개이므로 한 번의 시행에서 나올 확률은 $\\dfrac{4}{6}=\\dfrac{2}{3}$이다.\n$45$번 중 $6$의 약수가 나온 횟수를 $H$라 하면 $H\\sim\\mathrm{B}\\left(45,\\dfrac{2}{3}\\right)$이므로 $V(H)=45\\times\\dfrac{2}{3}\\times\\dfrac{1}{3}=10$이다.\n점 $\\mathrm{P}$의 좌표는 $X=2H-(45-H)=3H-45$이므로 $V(X)=3^2 V(H)=9\\times 10=90$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "수직선 위 이동 좌표를 이항분포 확률변수 H의 일차식으로 나타내어 분산을 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "6의 약수 횟수 H~B(45, 2/3)로 좌표 X=3H-45를 세우고 V(X)=9V(H)=90 계산",
    "decisiveStep": "좌표 X=2H-(45-H)=3H-45 변환",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q17",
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
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "rpmPrimaryRecordId": "H2-PS-RPM-025"
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 5,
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
    "content": "18. 다음 식의 값을 구하면?\n\n\n$$1\\times 2\\,{}_{32}\\mathrm{C}_1\\left(\\frac{1}{4}\\right)\\left(\\frac{3}{4}\\right)^{31}+2\\times 3\\,{}_{32}\\mathrm{C}_2\\left(\\frac{1}{4}\\right)^2\\left(\\frac{3}{4}\\right)^{30}+\\cdots+32\\times 33\\,{}_{32}\\mathrm{C}_{32}\\left(\\frac{1}{4}\\right)^{32}$$",
    "choices": [
      "$70$",
      "$74$",
      "$78$",
      "$82$",
      "$86$"
    ],
    "answer": "③",
    "solution": "$X\\sim\\mathrm{B}\\left(32,\\dfrac{1}{4}\\right)$이라 하면 주어진 합은 $\\sum_{k=0}^{32} k(k+1)P(X=k)=E(X^2+X)$이다.\n$E(X)=32\\times\\dfrac{1}{4}=8$, $V(X)=32\\times\\dfrac{1}{4}\\times\\dfrac{3}{4}=6$이므로 $E(X^2)=V(X)+\\{E(X)\\}^2=6+8^2=70$이다.\n따라서 구하는 값은 $E(X^2)+E(X)=70+8=78$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "이항계수 곱이 포함된 급수를 이항분포 B(32, 1/4)의 E{X(X+1)}으로 환원해 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "급수를 B(32, 1/4)의 E{X(X+1)}=E(X^2)+E(X)로 해석해 70+8=78 계산",
    "decisiveStep": "k(k+1) 급수=E(X^2)+E(X) 치환",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q18",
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
    "hold": "",
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "rpmPrimaryRecordId": "H2-PS-RPM-025"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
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
    "content": "19. 어느 가요제 지원자 $300$명의 평가 점수가 평균이 $70$점이고 표준편차가 $12$점인 정규분포를 따른다고 한다. 점수가 높은 순서대로 상위 $48$명이 예선을 통과한다고 할 때, 이 정규분포로 추정한 통과 최저 점수는? (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(0\\le Z\\le 1.0)=0.34$로 계산한다.)",
    "choices": [
      "$76$",
      "$78$",
      "$80$",
      "$82$",
      "$84$"
    ],
    "answer": "④",
    "solution": "통과 비율은 $\\dfrac{48}{300}=0.16$이므로 $P(Z\\ge 1.0)=0.5-0.34=0.16$에서 최저 점수의 표준점수는 $z=1.0$이다.\n따라서 $\\dfrac{x-70}{12}=1.0\\implies x=70+12=82$점이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "예선 통과 비율을 오른쪽 꼬리확률로 변환해 표준화 식에서 최저 통과 점수를 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "통과 비율 48/300=0.16에 대응하는 z=1.0을 찾아 최저 점수 70+12=82 역산",
    "decisiveStep": "0.5-0.34=0.16에서 표준점수 z=1.0 결정",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q19",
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
            "term": "최솟값",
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
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-027"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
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
    "content": "20. 두 확률변수 $X,Y$는 각각 정규분포 $\\mathrm{N}(10, 3^2)$, $\\mathrm{N}(m, 3^2)$을 따른다. 이때 각각의 확률밀도함수 $f(x)$와 $g(x)$가 다음 조건을 만족시킬 때, $P(Y\\le 25)=P(Z\\le a)$를 만족시키는 상수 $a$의 값은? (단, $Z$는 표준정규분포를 따르는 확률변수이다.)\n\n\n(가) $P(X\\le 10)\\ge P(Y\\ge 22)$\n(나) $f(13)=g(22)$",
    "choices": [
      "$0.5$",
      "$1$",
      "$1.5$",
      "$2$",
      "$2.5$"
    ],
    "answer": "④",
    "solution": "두 정규분포의 표준편차가 모두 $3$이므로 조건 (나)의 $f(13)=g(22)$에서 $|13-10|=|22-m|$, 즉 $m=19$ 또는 $m=25$이다.\n조건 (가)에서 $P(X\\le 10)=\\dfrac{1}{2}\\ge P(Y\\ge 22)$이므로 $m\\le 22$여야 한다. 따라서 $m=19$이다.\n그러므로 $P(Y\\le 25)=P\\left(Z\\le\\dfrac{25-19}{3}\\right)=P(Z\\le 2)$이므로 $a=2$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "표준편차가 같은 두 정규곡선의 밀도 일치 조건과 확률 부등식 조건을 결합해 미지의 평균을 정하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "표준편차 동일 조건으로 f(13)=g(22)에서 |22-m|=3을 얻고 부등식 조건으로 m=19를 택해 a=2 산출",
    "decisiveStep": "표준편차 3 일치 => 평균 거리 등치 및 P(Y>=22)<=1/2로 m=19 선택",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q20",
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
            "term": "상수",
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
    "hold": "",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-027"
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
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
    "content": "[서술형 1] 확률변수 $X$의 확률분포표가 아래와 같고 $E(X)=\\dfrac{3}{2}$일 때, $V(X)=\\dfrac{q}{p}$에 대하여 $p+q$의 값을 구하시오. (단, $p, q$는 서로소인 자연수이다.)\n\n\n<table class=\"question-table\"><thead><tr><th>$X$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>합계</th></tr></thead><tbody><tr><th>$P(X=x)$</th><td>$\\dfrac{1}{4}$</td><td>$a$</td><td>$\\dfrac{1}{3}$</td><td>$b$</td><td>$1$</td></tr></tbody></table>",
    "choices": [],
    "answer": "$13$",
    "solution": "확률의 합이 $1$이므로 $\\dfrac{1}{4}+a+\\dfrac{1}{3}+b=1\\implies a+b=\\dfrac{5}{12}$이다.\n평균 조건에서 $a+2\\cdot\\dfrac{1}{3}+3b=\\dfrac{3}{2}\\implies a+3b=\\dfrac{5}{6}$이다.\n두 식을 빼면 $2b=\\dfrac{5}{12}\\implies b=\\dfrac{5}{24}$, $a=\\dfrac{5}{24}$이다.\n따라서 $E(X^2)=0+1^2\\cdot\\dfrac{5}{24}+2^2\\cdot\\dfrac{1}{3}+3^2\\cdot\\dfrac{5}{24}=\\dfrac{5+32+45}{24}=\\dfrac{41}{12}$이므로\n$$V(X)=\\frac{41}{12}-\\left(\\frac{3}{2}\\right)^2=\\frac{41-27}{12}=\\frac{14}{12}=\\frac{7}{6}$$\n이다. 그러므로 $p=6, q=7$이고 $p+q=13$이다.",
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
    "difficultyReason": "확률분포표의 두 미지수를 확률 합과 기댓값 조건으로 연립해 구한 뒤 분산을 계산하는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "확률 합=1과 E(X)=3/2를 연립해 a=b=5/24를 구하고 V(X)=7/6에서 p+q=13 계산",
    "decisiveStep": "a+b=5/12와 a+3b=5/6 연립방정식 풀이",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q21",
      "format": "서답형",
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
            "term": "연립방정식",
            "src": "stem"
          },
          {
            "term": "분산",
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
    "hold": "",
    "problemTypeKey": "PT_EXPECTATION_VARIANCE",
    "templateKey": "TPL_VARIANCE_STANDARD_DEVIATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-023"
  },
  {
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "[서술형 2] 이항분포 $\\mathrm{B}(n,p)$를 따르는 확률변수 $X$가 다음 조건을 만족시킨다.\n\n\n(가) $P(X=2)=9P(X=3)$\n(나) $E(X)=\\dfrac{3}{4}$\n\n\n$V\\left(\\dfrac{1}{p}X-n\\right)+n$의 값을 구하시오. (단, $n$은 $3$ 이상의 자연수이다.)",
    "choices": [],
    "answer": "$12$",
    "solution": "조건 (가)에서 $\\dfrac{P(X=2)}{P(X=3)}=\\dfrac{{}_n\\mathrm{C}_2 p^2(1-p)^{n-2}}{{}_n\\mathrm{C}_3 p^3(1-p)^{n-3}}=\\dfrac{3}{n-2}\\cdot\\dfrac{1-p}{p}=9$이므로 $\\dfrac{1-p}{p}=3(n-2)$, 즉 $\\dfrac{1}{p}=3n-5$이다.\n조건 (나)의 $np=\\dfrac{3}{4}$에서 $\\dfrac{1}{p}=\\dfrac{4n}{3}$이므로 $\\dfrac{4n}{3}=3n-5\\implies 4n=9n-15\\implies n=3$, $p=\\dfrac{1}{4}$이다.\n따라서 $V(X)=3\\times\\dfrac{1}{4}\\times\\dfrac{3}{4}=\\dfrac{9}{16}$이고 $V\\left(\\dfrac{1}{p}X-n\\right)=\\dfrac{1}{p^2}V(X)=16\\times\\dfrac{9}{16}=9$이므로 구하는 값은 $9+3=12$이다.",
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
    "difficultyReason": "이항확률 비와 기댓값 조건을 연립해 미지의 n, p를 먼저 구한 뒤 일차변환 분산을 계산하는 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "P(X=2)/P(X=3)=9와 np=3/4를 연립해 n=3, p=1/4를 구하고 V(X/p-n)+n=12 산출",
    "decisiveStep": "1/p=3n-5와 1/p=4n/3 연립으로 n=3 확정",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q22",
      "format": "서답형",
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
            "term": "연립방정식",
            "src": "stem"
          },
          {
            "term": "분산",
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
    "problemTypeKey": "PT_BINOMIAL_DISTRIBUTION",
    "templateKey": "TPL_BINOMIAL_PARAMETER_MOMENTS",
    "rpmPrimaryRecordId": "H2-PS-RPM-025"
  },
  {
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "[서술형 3] 어느 과수원에서 수확한 배 한 개의 무게는 표준편차가 $20\\,\\mathrm{g}$인 정규분포를 따른다. 이 과수원에서 수확한 배 중에서 한 개를 임의로 선택할 때, 그 무게가 $436\\,\\mathrm{g}$ 이상일 확률과 $464\\,\\mathrm{g}$ 이상일 확률의 합이 $1$이다. 배 한 개를 임의로 선택할 때, 무게가 $a\\,\\mathrm{g}$ 이상일 확률이 $0.0668$이 되도록 하는 상수 $a$의 값을 구하시오. (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(0\\le Z\\le 1.5)=0.4332$로 계산한다.)",
    "choices": [],
    "answer": "$480$",
    "solution": "배의 무게를 $X\\sim\\mathrm{N}(m, 20^2)$이라 하면 $P(X\\ge 436)+P(X\\ge 464)=1$이므로 두 수 $436$과 $464$는 평균 $m$에 대하여 대칭이다.\n따라서 $m=\\dfrac{436+464}{2}=450\\,\\mathrm{g}$이다.\n또 $P(X\\ge a)=0.0668=0.5-0.4332=P(Z\\ge 1.5)$이므로 $\\dfrac{a-450}{20}=1.5\\implies a=450+30=480$이다.",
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
    "difficultyReason": "정규분포의 대칭성으로 미지의 평균을 먼저 구한 뒤 표준화로 꼬리확률 경계값을 구하는 중 난이도 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "꼬리확률 합 1 조건으로 평균 m=450을 구하고 P(X>=a)=0.0668에 z=1.5를 적용해 a=480 계산",
    "decisiveStep": "P(X>=436)+P(X>=464)=1 => 평균 m=(436+464)/2=450 도출",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q23",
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
            "term": "상수",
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
    "hold": "",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-027"
  },
  {
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "[서술형 4] 확률변수 $X$가 평균이 $m$, 표준편차가 $3$인 정규분포를 따른다고 할 때, 실수 전체에서 정의된 함수 $f(t)=P(t\\le X\\le t+a)$에 대하여 $f(m+a)+f(m+2a)+f(m+3a)+\\cdots=0.1587$이다. $a$의 값과 $f(t)$의 최댓값을 구하시오. (단, 표준정규분포를 따르는 확률변수 $Z$에 대하여 $P(0\\le Z\\le 0.5)=0.1915$, $P(0\\le Z\\le 1.0)=0.3413$으로 계산한다.)",
    "choices": [],
    "answer": "$a=3$, 최댓값 $=0.3830$",
    "solution": "만약 $a\\le0$이면 $f(t)=0$이므로 주어진 합이 양수라는 조건에 어긋난다. 따라서 $a>0$이다. $f(m+a)+f(m+2a)+\\cdots = P(X\\ge m+a)=0.1587$ ($a>0$)이다.\n$0.1587=0.5-0.3413=P(Z\\ge 1.0)$이므로 $\\dfrac{(m+a)-m}{3}=\\dfrac{a}{3}=1.0\\implies a=3$이다.\n따라서 $f(t)=P(t\\le X\\le t+3)$이며, 길이 $3$인 구간이 평균 $m$을 중심으로 대칭일 때 확률이 최대이므로\n$$\\max f(t)=P\\left(m-\\frac{3}{2}\\le X\\le m+\\frac{3}{2}\\right)=P(-0.5\\le Z\\le 0.5)=2\\times 0.1915=0.3830$$\n이다.",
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
    "difficultyReason": "구간확률 함수의 무한합을 반직선 꼬리확률로 해석해 구간 길이 a를 구하고 평균 중심 구간 확률 최댓값을 구하는 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "연속 구간 무한합을 P(X>=m+a)=0.1587로 해석해 a=3을 구하고 평균 중심 대칭구간 확률 0.3830 산출",
    "decisiveStep": "sum f(m+ka)=P(X>=m+a) 변환으로 a=3 확정",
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
      "questionUid": "22_효천고_2학기_중간_고2_확률과통계_유사_Q24",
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
            "term": "상수",
            "src": "stem"
          },
          {
            "term": "최댓값",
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
    "hold": "",
    "problemTypeKey": "PT_NORMAL_DISTRIBUTION",
    "templateKey": "TPL_NORMAL_DISTRIBUTION_APPLICATION",
    "rpmPrimaryRecordId": "H2-PS-RPM-027"
  }
];
