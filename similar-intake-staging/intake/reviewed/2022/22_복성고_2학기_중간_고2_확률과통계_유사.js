/* 2022학년도 복성고 고2 2학기 중간고사 확률과 통계 유사시험지 */
window.examTitle = "22_복성고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "22_복성고_2학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_복성고_2학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/2mid/22_복성고_2학기_중간_고2_확률과통계.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 20,
  "totalScore": 100.0,
  "generatedAt": "2026-11-25"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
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
      "기댓값"
    ],
    "content": "※(1~2번) $1, 5, 9, 13$의 숫자가 각 면에 하나씩 적혀 있는 정사면체 주사위를 한 번 던지는 시행에서 바닥에 닿는 면을 제외한 세 면의 숫자의 합을 확률변수 $X$라 하자.\n\n\n1. 확률변수 $X$의 평균은?",
    "choices": [
      "$21$",
      "$19$",
      "$23$",
      "$25$",
      "$28$"
    ],
    "answer": "①",
    "solution": "정사면체의 네 면에 적힌 수의 합은 $1+5+9+13=28$이다.\n바닥에 닿는 면의 숫자를 $D$라 하면 $X=28-D$이고 $D$는 $1,5,9,13$을 각각 $\\dfrac{1}{4}$의 확률로 가진다.\n$E(D)=\\dfrac{1+5+9+13}{4}=7$이므로 $E(X)=28-E(D)=28-7=21$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "정사면체 네 면의 합에서 바닥 면의 기댓값을 빼서 세 면의 합의 평균을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "네 면의 합 28에서 바닥 면 D의 평균 7을 빼 X=28-D의 평균 21 계산",
    "decisiveStep": "X=28-D 관계식과 E(D)=7 산출",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q01",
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
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "※(1~2번) $1, 5, 9, 13$의 숫자가 각 면에 하나씩 적혀 있는 정사면체 주사위를 한 번 던지는 시행에서 바닥에 닿는 면을 제외한 세 면의 숫자의 합을 확률변수 $X$라 하자.\n\n\n2. 확률변수 $X$의 분산은?",
    "choices": [
      "$10$",
      "$15$",
      "$20$",
      "$25$",
      "$30$"
    ],
    "answer": "③",
    "solution": "$X$가 가지는 값은 $27, 23, 19, 15$이고 각 확률은 $\\dfrac{1}{4}$이며 $E(X)=21$이다.\n따라서\n$$V(X)=\\frac{(27-21)^2+(23-21)^2+(19-21)^2+(15-21)^2}{4}=\\frac{36+4+4+36}{4}=\\frac{80}{4}=20$$\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "동일 확률을 가지는 4개 이산값의 편차 제곱 평균으로 분산을 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "네 값 27,23,19,15의 평균 21에 대한 편차 제곱 평균 (36+4+4+36)/4=20 계산",
    "decisiveStep": "편차 제곱의 평균 V(X)=80/4=20 산출",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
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
    "content": "확률변수 $Z$가 표준정규분포 $\\mathrm{N}(0,1)$을 따를 때, 표준점수 $T=20Z+100$이라 하자. 어느 시험에서 세 영역 $A, B, C$의 점수는 정규분포를 따르고, 어느 학생의 원점수와 각 영역의 평균, 표준편차는 표와 같다. 원점수에 대한 표준점수가 가장 큰 영역의 표준점수는?\n\n\n| 구분 | $A$ | $B$ | $C$ |\n|:---:|:---:|:---:|:---:|\n| 원점수 | $76$ | $65$ | $63$ |\n| 평균 | $60$ | $55$ | $45$ |\n| 표준편차 | $20$ | $10$ | $15$ |",
    "choices": [
      "$112$",
      "$116$",
      "$118$",
      "$120$",
      "$124$"
    ],
    "answer": "⑤",
    "solution": "각 영역의 표준점수 $Z$와 환산 점수 $T=20Z+100$을 구하면:\n- $A$ 영역: $Z_A=\\dfrac{76-60}{20}=0.8\\implies T_A=20(0.8)+100=116$\n- $B$ 영역: $Z_B=\\dfrac{65-55}{10}=1.0\\implies T_B=20(1.0)+100=120$\n- $C$ 영역: $Z_C=\\dfrac{63-45}{15}=1.2\\implies T_C=20(1.2)+100=124$\n따라서 표준점수가 가장 큰 영역은 $C$이며, 그 점수는 $124$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "세 영역의 원점수를 각각 표준화한 뒤 선형 변환된 표준점수의 최댓값을 비교하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "세 영역 원점수를 표준화해 Z_A=0.8, Z_B=1.0, Z_C=1.2를 구하고 최대 표준점수 T_C=124 산출",
    "decisiveStep": "표준점수 Z=(원점수-평균)/표준편차 비교",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q03",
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
            "term": "최댓값",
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
    "content": "사과 $10$개의 무게의 평균을 구했더니 $210\\,\\mathrm{g}$이었다. 여기에 사과 $1$개를 추가하여 $11$개의 무게의 평균을 구했더니 $212\\,\\mathrm{g}$이 되었다. 새로 추가된 사과 $1$개의 무게는?",
    "choices": [
      "$222\\,\\mathrm{g}$",
      "$232\\,\\mathrm{g}$",
      "$220\\,\\mathrm{g}$",
      "$230\\,\\mathrm{g}$",
      "$242\\,\\mathrm{g}$"
    ],
    "answer": "②",
    "solution": "처음 $10$개의 총무게는 $10\\times 210=2100\\,\\mathrm{g}$이고, $11$개의 총무게는 $11\\times 212=2332\\,\\mathrm{g}$이다.\n따라서 추가된 사과 $1$개의 무게는 $2332-2100=232\\,\\mathrm{g}$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "평균과 개수의 곱으로 총합을 구해 추가된 1개 자료의 값을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "추가 후 총합 11*212=2332에서 기존 총합 10*210=2100을 빼 232g 계산",
    "decisiveStep": "총합의 차 2332-2100=232 산출",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q04",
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
            "term": "상수",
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
    "content": "다음은 $A, B, C$ 세 명의 학생이 다섯 번에 걸쳐 치른 수학 수행평가 점수이다. $A, B, C$ 세 학생의 점수의 표준편차를 순서대로 $a, b, c$라 할 때, $a, b, c$의 대소 관계로 옳은 것은?\n\n\n$$\\begin{gathered} A : 7, 8, 9, 10, 11 \\\\ B : 8, 8, 9, 9, 11 \\\\ C : 8, 8, 9, 10, 10 \\end{gathered}$$",
    "choices": [
      "$a<b<c$",
      "$b<c<a$",
      "$c<a<b$",
      "$c<b<a$",
      "$a<c<b$"
    ],
    "answer": "④",
    "solution": "세 학생의 평균은 모두 $9$이다. 각 학생의 편차 제곱의 합을 구하면:\n- $A$: $(-2)^2+(-1)^2+0^2+1^2+2^2=10$\n- $B$: $(-1)^2+(-1)^2+0^2+0^2+2^2=6$\n- $C$: $(-1)^2+(-1)^2+0^2+1^2+1^2=4$\n자료 수가 모두 $5$개로 같으므로 분산과 표준편차의 대소 순서는 $c<b<a$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "평균이 같은 세 자료의 편차 제곱 합을 계산해 표준편차의 대소를 비교하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "평균이 모두 9임을 확인하고 편차 제곱 합 10, 6, 4를 비교해 c<b<a 도출",
    "decisiveStep": "편차 제곱 합 4<6<10 비교",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q05",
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
            "term": "부등식",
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "content": "이항분포 $\\mathrm{B}\\left(80, \\dfrac{1}{2}\\right)$을 따르는 확률변수 $X$의 평균과 분산을 차례대로 구하면?",
    "choices": [
      "$40, 20$",
      "$40, 10$",
      "$20, 40$",
      "$50, 20$",
      "$40, 25$"
    ],
    "answer": "①",
    "solution": "$E(X)=np=80\\times\\dfrac{1}{2}=40$, $V(X)=np(1-p)=80\\times\\dfrac{1}{2}\\times\\dfrac{1}{2}=20$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "이항분포의 평균과 분산을 기본 공식에 대입해 바로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이항분포 B(80, 1/2)의 평균 np=40과 분산 np(1-p)=20 직접 계산",
    "decisiveStep": "np=40, np(1-p)=20 공식 적용",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q06",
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
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "content": "연속확률변수 $X$의 확률밀도함수가 $f(x)=2ax$ $(0\\le x\\le 3)$일 때, 상수 $a$의 값은?",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{12}$",
      "$\\dfrac{2}{9}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "②",
    "solution": "$0\\le x\\le 3$에서 $f(x)=2ax$와 $x$축이 이루는 삼각형의 밑변은 $3$, 높이는 $f(3)=6a$이므로\n$$\\frac{1}{2}\\times 3\\times 6a = 9a = 1\\implies a=\\frac{1}{9}$$\n이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "일차함수 확률밀도함수의 전체 삼각형 넓이가 1임을 이용해 상수를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "밑변 3, 높이 6a 삼각형 넓이 9a=1에서 상수 a=1/9 산출",
    "decisiveStep": "삼각형 넓이 (1/2)*3*(6a)=1 등식 풀이",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q07",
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "연속확률변수 $X$가 정규분포 $\\mathrm{N}\\left(n, \\dfrac{n^2}{9}\\right)$을 따를 때, $P(n\\le X\\le 160)=P(0\\le Z\\le 1)$을 만족시키는 자연수 $n$의 값은? (단, 확률변수 $Z$는 표준정규분포를 따른다.)",
    "choices": [
      "$80$",
      "$100$",
      "$120$",
      "$140$",
      "$150$"
    ],
    "answer": "③",
    "solution": "$n$이 자연수이므로 $X$의 표준편차는 $\\sqrt{\\dfrac{n^2}{9}}=\\dfrac{n}{3}$이다.\n평균 $n$을 표준화하면 $0$이므로, $P(n\\le X\\le 160)=P\\left(0\\le Z\\le\\dfrac{160-n}{n/3}\\right)=P(0\\le Z\\le 1)$이다.\n따라서 $\\dfrac{160-n}{n/3}=1\\implies 480-3n=n\\implies 4n=480\\implies n=120$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "평균과 표준편차가 모두 미지수 n으로 주어진 정규분포를 표준화해 일차방정식으로 n을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "표준편차 n/3으로 상한 160을 표준화한 (160-n)/(n/3)=1을 풀어 자연수 n=120 산출",
    "decisiveStep": "표준편차 n/3 도출 및 표준화 상한 1 등치",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q08",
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
          },
          {
            "term": "일차방정식",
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
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "기댓값"
    ],
    "content": "확률변수 $X$의 확률분포표가 아래와 같을 때, 확률변수 $4X+3$의 평균은?\n\n\n| $X$ | $0$ | $1$ | $2$ | $3$ | 합계 |\n|:---:|:---:|:---:|:---:|:---:|:---:|\n| $P(X=x)$ | $\\dfrac{3}{20}$ | $\\dfrac{7}{20}$ | $\\dfrac{7}{20}$ | $\\dfrac{3}{20}$ | $1$ |",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "확률분포표에서 $E(X)=0\\cdot\\dfrac{3}{20}+1\\cdot\\dfrac{7}{20}+2\\cdot\\dfrac{7}{20}+3\\cdot\\dfrac{3}{20}=\\dfrac{30}{20}=\\dfrac{3}{2}$이다.\n따라서 $E(4X+3)=4E(X)+3=4\\times\\dfrac{3}{2}+3=6+3=9$이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "확률분포표에서 평균을 구한 뒤 일차변환 평균 공식을 적용하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "확률분포표에서 대칭성 또는 직접 계산으로 E(X)=3/2를 구해 E(4X+3)=9 계산",
    "decisiveStep": "E(X)=3/2 산출 및 E(4X+3)=4E(X)+3 적용",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q09",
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
    "conceptClusterKey": "EXPECTATION_VARIANCE",
    "category": "확률분포 > 기댓값과 분산",
    "tags": [
      "통계",
      "확률분포",
      "기댓값과 분산",
      "분산·표준편차"
    ],
    "content": "자료 $3, 5, 8, a, b$의 평균이 $6$, 분산이 $8$일 때, $a^2+b^2$의 값은?",
    "choices": [
      "$110$",
      "$114$",
      "$118$",
      "$122$",
      "$126$"
    ],
    "answer": "④",
    "solution": "$5$개 자료의 평균이 $6$이므로 $3+5+8+a+b=30\\implies a+b=14$이다.\n분산이 $8$이므로 편차 제곱의 합은 $5\\times 8=40$이다.\n$$(3-6)^2+(5-6)^2+(8-6)^2+(a-6)^2+(b-6)^2=40$$\n$$9+1+4+(a-6)^2+(b-6)^2=40\\implies (a-6)^2+(b-6)^2=26$$\n전개하면 $a^2+b^2-12(a+b)+72=26$이므로 $a+b=14$를 대입하면 $a^2+b^2=26+168-72=122$이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "미지수가 포함된 자료의 평균과 분산 조건을 곱셈공식 변형으로 연립해 제곱의 합을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "평균 6으로 a+b=14를 구하고 분산 8의 편차 제곱 합 40을 전개해 a^2+b^2=122 계산",
    "decisiveStep": "(a-6)^2+(b-6)^2=26 전개 후 a+b=14 대입",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q10",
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
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "분산",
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "주머니에 노란색 공 $x$개를 포함한 공 $60$개가 들어 있다. 이 주머니에서 임의로 공 $1$개를 꺼내어 색을 확인하고 다시 넣는 시행을 $15$번 반복하였다. 노란색 공이 나오는 횟수의 평균이 $5$일 때, 노란색 공의 개수 $x$는?",
    "choices": [
      "$20$",
      "$15$",
      "$25$",
      "$30$",
      "$12$"
    ],
    "answer": "①",
    "solution": "한 번 꺼낼 때 노란색 공이 나올 확률은 $\\dfrac{x}{60}$이므로 $15$번 반복한 횟수 $X$는 $\\mathrm{B}\\left(15,\\dfrac{x}{60}\\right)$을 따른다.\n따라서 $E(X)=15\\times\\dfrac{x}{60}=\\dfrac{x}{4}=5$이므로 $x=20$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "복원추출 횟수의 이항분포 평균 np=5로부터 주머니 속 특정 공의 개수를 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "이항분포 평균 15*(x/60)=5를 풀어 노란색 공 개수 x=20 산출",
    "decisiveStep": "15*(x/60)=5 일차방정식 풀이",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q11",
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
    "conceptClusterKey": "RANDOM_VARIABLE",
    "category": "확률분포 > 확률변수와 확률분포",
    "tags": [
      "통계",
      "확률분포",
      "확률변수와 확률분포",
      "확률밀도함수"
    ],
    "content": "연속확률변수 $X$의 확률밀도함수가 $f(x)=k|x-2|$ $(0\\le x\\le 3)$일 때, $P(0<X<2)$의 값은?",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{7}{10}$"
    ],
    "answer": "②",
    "solution": "$0\\le x\\le 2$에서는 밑변 $2$, 높이 $f(0)=2k$인 삼각형이므로 넓이는 $\\dfrac{1}{2}\\times 2\\times 2k=2k$이다.\n$2\\le x\\le 3$에서는 밑변 $1$, 높이 $f(3)=k$인 삼각형이므로 넓이는 $\\dfrac{1}{2}\\times 1\\times k=\\dfrac{k}{2}$이다.\n전체 넓이가 $1$이므로 $2k+\\dfrac{k}{2}=\\dfrac{5}{2}k=1\\implies k=\\dfrac{2}{5}$이다.\n따라서 $P(0<X<2)=2k=\\dfrac{4}{5}$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "절댓값이 포함된 V자형 확률밀도함수를 두 삼각형으로 나누어 전체 넓이 1 조건으로 구간 확률을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "x=2 기준 좌우 두 삼각형 넓이 합 5k/2=1로 k=2/5를 구해 왼쪽 넓이 4/5 계산",
    "decisiveStep": "절댓값 구간 분할로 두 삼각형 넓이 합=1 수립",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q12",
      "format": "객관식",
      "slots": {
        "given": [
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
          }
        ],
        "method": [
          {
            "term": "넓이",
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "어느 제과점에서 판매하는 식빵 한 개의 무게는 평균이 $400\\,\\mathrm{g}$, 표준편차가 $10\\,\\mathrm{g}$인 정규분포를 따른다고 한다. 이 제과점에서 판매하는 식빵 한 개를 임의로 택할 때, 무게가 $380\\,\\mathrm{g}$ 이상 $410\\,\\mathrm{g}$ 이하일 확률을 아래 표준정규분포표를 이용하여 구하면?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.0$ | $0.3413$ |\n| $2.0$ | $0.4772$ |\n| $3.0$ | $0.4987$ |",
    "choices": [
      "$0.6826$",
      "$0.7745$",
      "$0.8185$",
      "$0.9107$",
      "$0.9544$"
    ],
    "answer": "③",
    "solution": "식빵 무게를 $X\\sim\\mathrm{N}(400, 10^2)$이라 하면 $380$과 $410$의 표준점수는 각각 $z_1=-2.0$, $z_2=1.0$이다.\n따라서\n$$P(380\\le X\\le 410)=P(-2.0\\le Z\\le 1.0)=0.4772+0.3413=0.8185$$\n이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "실생활 정규분포 구간의 양 끝값을 표준화해 표준정규분포표 값을 더하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "380과 410을 표준화하여 [-2.0, 1.0] 확률 0.4772+0.3413=0.8185 계산",
    "decisiveStep": "z1=-2.0, z2=1.0 표준화 및 합산",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q13",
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
    "id": 14,
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "확률변수 $X$와 $Y$가 평균이 $0$이고 표준편차가 각각 $a$와 $b$인 정규분포를 따를 때, `<보기>`에서 옳은 것만을 있는 대로 고른 것은?\n\n\n> **<보기>**\n> ㄱ. $P(0\\le X\\le 1)>P(1\\le X\\le 2)$\n> ㄴ. $P(-a\\le X\\le 0)=P(0\\le Y\\le b)$\n> ㄷ. $P(-2\\le X\\le 2)=P(-3\\le Y\\le 3)$이면 $a<b$이다.",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. 평균이 $0$인 정규분포의 확률밀도함수는 $x\\ge 0$에서 감소하므로 길이가 $1$인 두 구간 $[0,1]$과 $[1,2]$에서 $P(0\\le X\\le 1)>P(1\\le X\\le 2)$이다. (참)\nㄴ. 표준화하면 $P(-a\\le X\\le 0)=P(-1\\le Z\\le 0)$이고 $P(0\\le Y\\le b)=P(0\\le Z\\le 1)$이며 대칭성에 의해 서로 같다. (참)\nㄷ. 표준화하면 $P(-2/a\\le Z\\le 2/a)=P(-3/b\\le Z\\le 3/b)$이므로 $\\dfrac{2}{a}=\\dfrac{3}{b}$, 즉 $b=\\dfrac{3}{2}a>a$이다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "정규분포 밀도함수의 단조성·대칭성과 두 정규분포의 표준화 폭 비교를 모두 판정하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "정규곡선의 단조감소성, 1시그마 대칭성, 표준화 구간 일치 조건 2/a=3/b를 검증해 ㄱ, ㄴ, ㄷ 모두 참 판별",
    "decisiveStep": "표준화 대칭구간 2/a=3/b => b=1.5a>a 도출",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q14",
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
            "term": "명제",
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "content": "어느 대학 입학 시험에 응시한 $1000$명의 점수 분포는 평균이 $250$점, 표준편차가 $20$점인 정규분포를 따른다고 한다. 모집 정원이 $67$명일 때, 아래 표준정규분포표를 이용하여 구한 합격 최저 점수는?\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.0$ | $0.341$ |\n| $1.5$ | $0.433$ |\n| $2.0$ | $0.477$ |",
    "choices": [
      "$265$",
      "$270$",
      "$275$",
      "$280$",
      "$290$"
    ],
    "answer": "④",
    "solution": "정원 $67$명은 전체 $1000$명의 상위 $\\dfrac{67}{1000}=0.067$에 해당한다.\n표준정규분포표에서 $P(Z\\ge 1.5)=0.5-0.433=0.067$이므로 합격 최저 점수의 표준점수는 $z=1.5$이다.\n따라서 $\\dfrac{x-250}{20}=1.5\\implies x=250+30=280$점이다.\n따라서 정답은 ④이다.",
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
    "difficultyReason": "합격 인원 비율을 오른쪽 꼬리확률로 바꾸어 표준정규분포표에서 최저 점수를 역산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "상위 비율 0.067에 대응하는 z=1.5를 표준정규분포표에서 찾아 최저 점수 280 역산",
    "decisiveStep": "0.5-0.433=0.067에서 z=1.5 대응",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q15",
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
      "분산·표준편차"
    ],
    "content": "확률변수 $X$에 대하여 확률변수 $Y$를 $Y=2X+3$이라 할 때, $E(Y)=7$, $V(Y)=8$이다. 이때 $E(15X^2)$의 값은?",
    "choices": [
      "$90$",
      "$60$",
      "$75$",
      "$105$",
      "$120$"
    ],
    "answer": "①",
    "solution": "$E(Y)=2E(X)+3=7$에서 $E(X)=2$이고, $V(Y)=2^2 V(X)=8$에서 $V(X)=2$이다.\n따라서 $E(X^2)=V(X)+\\{E(X)\\}^2=2+2^2=6$이므로 $E(15X^2)=15\\times 6=90$이다.\n따라서 정답은 ①이다.",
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
    "difficultyReason": "일차변환된 변수의 평균과 분산에서 원 변수의 이차모멘트를 구해 상수배를 계산하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "E(X)=2, V(X)=2를 역산해 E(X^2)=6을 구하고 E(15X^2)=90 계산",
    "decisiveStep": "E(X^2)=V(X)+{E(X)}^2=6 산출",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q16",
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
      "분산·표준편차"
    ],
    "content": "이산확률변수 $X$에 대하여 $E(X)=8$, $V(X)=9$일 때, $E(aX+b)=35$, $V(bX+a)=81$을 만족시키는 두 양수 $a$, $b$에 대하여 $a+b$의 값은?",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$V(bX+a)=b^2 V(X)=9b^2=81$에서 $b^2=9$이고 $b>0$이므로 $b=3$이다.\n또 $E(aX+b)=aE(X)+b=8a+3=35$에서 $8a=32$이므로 $a=4$이다.\n따라서 $a+b=4+3=7$이다.\n따라서 정답은 ②이다.",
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
    "difficultyReason": "두 일차변환의 평균과 분산 조건을 연립해 두 양수 계수의 합을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "9b^2=81에서 b=3을 구하고 8a+3=35에서 a=4를 구해 a+b=7 산출",
    "decisiveStep": "V(bX+a)=b^2*V(X)=81로 양수 b=3 확정",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q17",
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
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "표준정규분포"
    ],
    "content": "두 확률변수 $X$와 $Y$는 각각 정규분포 $\\mathrm{N}(0, 3^2)$과 $\\mathrm{N}(4, 1^2)$을 따른다. 실수 $a, b$에 대하여 두 확률 $P(X<a)$와 $P(Y<b+4)$가 같을 때, $a$와 $b$ 사이의 관계식은?",
    "choices": [
      "$a=b-4$",
      "$a=b+4$",
      "$a=3b$",
      "$a=b$",
      "$a=9b$"
    ],
    "answer": "③",
    "solution": "$P(X<a)=P\\left(Z<\\dfrac{a}{3}\\right)$이고 $P(Y<b+4)=P\\left(Z<\\dfrac{b+4-4}{1}\\right)=P(Z<b)$이다.\n두 누적확률이 같으므로 표준점수가 같아 $\\dfrac{a}{3}=b$, 즉 $a=3b$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "서로 다른 두 정규분포의 누적확률이 같을 조건으로부터 두 문자의 관계식을 구하는 중 난이도 문항이다.",
    "level": "중",
    "primaryMethod": "두 정규분포의 왼쪽 누적확률 일치를 표준점수 등식 a/3=b로 변환해 a=3b 도출",
    "decisiveStep": "표준점수 a/3=b 일치 조건",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q18",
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
            "term": "등식",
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
    "conceptClusterKey": "BINOMIAL_DISTRIBUTION",
    "category": "확률분포 > 이항분포",
    "tags": [
      "통계",
      "확률분포",
      "이항분포",
      "평균·분산"
    ],
    "content": "[서술형1] 어느 공장의 제품은 $5$개 중 $1$개의 비율로 불량품이 있고, 이 제품을 포장하는 상자는 $4$개 중 $1$개의 비율로 불량품이 있다고 한다. 각 제품과 포장 상자의 합격 여부는 서로 독립이며, 서로 다른 상자의 포장 결과도 서로 독립이라고 하자. $625$상자 각각에 제품을 $2$개씩 넣어 포장할 때, 제품과 포장 상자 모두 합격품인 상자의 개수를 확률변수 $X$라 하자. 이때 $X$의 분산을 구하는 풀이 과정과 답을 서술하시오.",
    "choices": [],
    "answer": "$156$",
    "solution": "제품 $1$개의 합격 확률은 $1-\\dfrac{1}{5}=\\dfrac{4}{5}$이고, 포장 상자 $1$개의 합격 확률은 $1-\\dfrac{1}{4}=\\dfrac{3}{4}$이다.\n한 상자에 들어 있는 제품 $2$개와 상자 $1$개가 모두 합격품일 확률은 독립 조건에 의해\n$$p=\\frac{4}{5}\\times\\frac{4}{5}\\times\\frac{3}{4}=\\frac{12}{25}$$\n이다. 따라서 $X\\sim\\mathrm{B}\\left(625,\\dfrac{12}{25}\\right)$이므로\n$$V(X)=625\\times\\frac{12}{25}\\times\\frac{13}{25}=12\\times 13=156$$\n이다.",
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
    "difficultyReason": "제품 2개와 상자 1개의 독립 합격 확률을 곱해 상자당 성공확률을 구한 뒤 이항분포의 분산을 계산하는 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "한 상자 완전 합격 확률 p=(4/5)^2*(3/4)=12/25를 구하고 B(625, 12/25)의 분산 156 계산",
    "decisiveStep": "독립사건 곱셈정리로 1상자 합격률 p=12/25 산출",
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
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q19",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "확률",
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
          }
        ],
        "method": [
          {
            "term": "독립사건",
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
    "subUnitKey": "H15-PS-05-BINOMIAL_NORMAL",
    "conceptClusterKey": "NORMAL_DISTRIBUTION",
    "category": "확률분포 > 정규분포",
    "tags": [
      "통계",
      "확률분포",
      "정규분포",
      "정규분포 확률"
    ],
    "content": "[서술형2] 확률변수 $X$가 이항분포 $\\mathrm{B}(n,p)$를 따를 때, $n$이 충분히 크면 $X$는 근사적으로 정규분포 $\\mathrm{N}(np, npq)$를 따른다. (단, $p+q=1$)\n연속성 보정은 하지 않고 위 사실과 아래 표준정규분포표를 이용하여 다음 식의 근삿값을 구하시오.\n\n\n$${}_{400}\\mathrm{C}_{72}\\left(\\frac{1}{5}\\right)^{72}\\left(\\frac{4}{5}\\right)^{328}+{}_{400}\\mathrm{C}_{73}\\left(\\frac{1}{5}\\right)^{73}\\left(\\frac{4}{5}\\right)^{327}+\\cdots+{}_{400}\\mathrm{C}_{96}\\left(\\frac{1}{5}\\right)^{96}\\left(\\frac{4}{5}\\right)^{304}$$\n\n\n| $z$ | $P(0\\le Z\\le z)$ |\n|:---:|:---:|\n| $1.0$ | $0.3413$ |\n| $2.0$ | $0.4772$ |\n| $3.0$ | $0.4987$ |",
    "choices": [],
    "answer": "$0.8185$",
    "solution": "$X\\sim\\mathrm{B}\\left(400,\\dfrac{1}{5}\\right)$이라 하면 주어진 합은 $P(72\\le X\\le 96)$이다.\n$E(X)=400\\times\\dfrac{1}{5}=80$, $V(X)=400\\times\\dfrac{1}{5}\\times\\dfrac{4}{5}=64$, $\\sigma(X)=8$이므로 $X$는 근사적으로 $\\mathrm{N}(80, 8^2)$을 따른다.\n양 끝값을 표준화하면 $z_1=\\dfrac{72-80}{8}=-1.0$, $z_2=\\dfrac{96-80}{8}=2.0$이므로\n$$P(72\\le X\\le 96)\\approx P(-1.0\\le Z\\le 2.0)=0.3413+0.4772=0.8185$$\n이다.",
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
    "difficultyReason": "이항확률의 부분합을 이항분포 구간확률로 해석한 뒤 정규분포 근사와 표준화를 거쳐 근삿값을 서술하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "이항계수 급수를 B(400, 1/5)로 해석해 N(80, 8^2) 정규근사 후 P(-1<=Z<=2)=0.8185 계산",
    "decisiveStep": "급수 합=P(72<=X<=96) 변환 및 N(80,8^2) 정규근사",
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
    "integrationPattern": "EQUIVALENT_REFORMULATION",
    "item4slot": {
      "questionUid": "22_복성고_2학기_중간_고2_확률과통계_유사_Q20",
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
  }
];
