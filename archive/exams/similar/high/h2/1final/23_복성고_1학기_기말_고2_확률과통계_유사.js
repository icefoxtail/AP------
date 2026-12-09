/* 2023학년도 복성고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "23_복성고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "23_복성고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_복성고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/23_복성고_1학기_기말_고2_확률과통계.js",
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
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "CC_COMBINATION_CASE_SUM",
    "category": "조합 > 조합의 활용",
    "tags": [
      "경우의 수",
      "조합",
      "조합의 활용",
      "조건을 만족하는 뽑기"
    ],
    "content": "백합 $5$송이와 튤립 $4$송이가 들어 있는 꽃바구니에서 임의로 꽃 $4$송이를 동시에 꺼낼 때, 백합이 튤립보다 많을 경우의 수는? [3.9점]",
    "choices": [
      "$30$",
      "$40$",
      "$42$",
      "$45$",
      "$50$"
    ],
    "answer": "④",
    "solution": "꽃 $9$송이는 서로 다른 송이로 구별한다. $4$송이를 뽑아 백합이 튤립보다 많으려면 (백합, 튤립)의 개수가 $(3, 1)$ 또는 $(4, 0)$이어야 한다. $$\\binom{5}{3}\\binom{4}{1} + \\binom{5}{4}\\binom{4}{0} = 10\\times 4 + 5\\times 1 = 45$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조합의 활용 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 꽃의 개수 조건을 (3,1)과 (4,0) 두 경우로 바로 나누어 조합을 계산하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "백합이 튤립보다 많은 (3,1), (4,0) 두 경우로 나누어 조합의 곱 C(5,3)C(4,1)+C(5,4)C(4,0)=45를 구한다",
    "decisiveStep": "(백합, 튤립) 개수 순서쌍 (3,1)과 (4,0) 분류",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "조합",
      "l3": "조합의 활용",
      "l4": "조건을 만족하는 뽑기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "서로 다른 두 집단에서 개수 대소 조건을 만족하는 조합 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "조합",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "개수",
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
    "hold": "",
    "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
    "templateKey": "TPL_COMBINATION_SELECTION",
    "rpmPrimaryRecordId": "H2-PS-RPM-003"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_DICE_PAIR_INEQUALITY_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "주사위 순서쌍 확률"
    ],
    "content": "한 개의 주사위를 차례로 두 번 던질 때, 첫 번째 나온 눈의 수가 두 번째 나온 눈의 수보다 $2$ 이상 클 확률은? [4.1점]",
    "choices": [
      "$\\dfrac{2}{9}$",
      "$\\dfrac{5}{18}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{7}{18}$",
      "$\\dfrac{4}{9}$"
    ],
    "answer": "②",
    "solution": "전체 순서쌍 $(x, y)$의 개수는 $6\\times 6=36$이다. $x\\ge y+2$를 만족하는 경우는 $y=1$일 때 $x\\in\\{3, 4, 5, 6\\}$($4$개), $y=2$일 때 $x\\in\\{4, 5, 6\\}$($3$개), $y=3$일 때 $x\\in\\{5, 6\\}$($2$개), $y=4$일 때 $x=6$($1$개)이다. 따라서 구하는 확률은 $\\dfrac{4+3+2+1}{36}=\\dfrac{10}{36}=\\dfrac{5}{18}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "36개 표본공간에서 차가 2 이상인 순서쌍을 기준 변수별로 빠짐없이 세어 확률을 구하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "두 번째 눈 y=1,2,3,4별로 x>=y+2인 순서쌍 개수 4+3+2+1=10을 세어 10/36=5/18을 구한다",
    "decisiveStep": "y 값에 따른 부등식 x>=y+2 순서쌍 직접 나열",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "주사위 순서쌍 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "동일 확률 표본공간에서 조건부등식 순서쌍 비율 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "순서쌍",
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
            "term": "원소나열법",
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
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_NON_ADJACENT_PERM_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "순열과 이웃하지 않을 확률"
    ],
    "content": "여섯 개의 알파벳 $\\mathrm{A, B, C, D, E, F}$를 모두 사용하여 일렬로 배열할 때, 모음끼리 이웃하지 않도록 배열될 확률을 기약분수 $\\dfrac{a}{b}$로 나타낼 때, $a+b$의 값은? [4.3점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "전체 배열의 수는 $6!=720$가지이다. 모음 $\\mathrm{A, E}$가 이웃하는 배열의 수는 두 모음을 한 묶음으로 보아 $5!\\times 2!=240$가지이다. 모음끼리 이웃하지 않는 배열의 수는 $720-240=480$가지이므로 구하는 확률은 $$\\dfrac{480}{720}=\\dfrac{2}{3}$$ 따라서 $a=2, b=3$이므로 $a+b=5$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "모음 두 개가 이웃하는 경우를 여사건으로 처리해 전체 순열에서 빼면 간단히 확률이 구해진다",
    "level": "하",
    "primaryMethod": "전체 순열 6!에서 두 모음이 이웃하는 순열 5!2!를 빼서 이웃하지 않을 확률 2/3을 구한다",
    "decisiveStep": "여사건(모음 이웃) 5!×2! 계산 후 전체 6!에서 차감",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "순열과 이웃하지 않을 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "이웃하지 않음 조건이 포함된 순열의 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "순열",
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
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "기약분수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
    "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
    "rpmPrimaryRecordId": "H2-PS-RPM-001"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_AT_LEAST_ONE_END_COMPLEMENT",
    "category": "확률의 덧셈정리 > 여사건의 확률",
    "tags": [
      "확률",
      "확률의 덧셈정리",
      "여사건의 확률",
      "적어도 한쪽 끝 배치"
    ],
    "content": "$6$명의 학생 $\\mathrm{A, B, C, D, E, F}$를 일렬로 세울 때, $\\mathrm{A}$ 또는 $\\mathrm{B}$ 중에서 적어도 한 명이 한쪽 끝에 오도록 세울 확률을 기약분수 $\\dfrac{a}{b}$로 나타낼 때, $a+b$의 값은? [4점]",
    "choices": [
      "$6$",
      "$7$",
      "$8$",
      "$9$",
      "$10$"
    ],
    "answer": "③",
    "solution": "전체 배열의 수는 $6!=720$가지이다. 여사건인 양쪽 끝에 $\\mathrm{A, B}$가 모두 오지 않는 배열은 양 끝에 $\\mathrm{C, D, E, F}$ 중 서로 다른 두 명을 배치하는 $4\\times 3$가지와 가운데 $4$명을 세우는 $4!$가지의 곱이므로 $12\\times 24=288$가지이다. 따라서 구하는 확률은 $$1-\\dfrac{288}{720}=1-\\dfrac{2}{5}=\\dfrac{3}{5}$$ $a=3, b=5$이므로 $a+b=8$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "여사건의 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "적어도 한 명이 양 끝에 오는 사건을 양 끝 모두 나머지 4명 중 배치하는 여사건으로 바꾸어 계산한다",
    "level": "하",
    "primaryMethod": "양 끝에 A, B가 모두 오지 않는 여사건 경우의 수 4×3×4!=288을 이용해 확률 1-2/5=3/5를 구한다",
    "decisiveStep": "여사건(양쪽 끝 모두 C,D,E,F) 확률 288/720 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 덧셈정리",
      "l3": "여사건의 확률",
      "l4": "적어도 한쪽 끝 배치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "적어도 조건을 여사건의 확률로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "순열",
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
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "순열",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "기약분수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
    "rpmPrimaryRecordId": "H2-PS-RPM-014"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "H15-PS-03-PROBABILITY_BASIC",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "원 위의 점과 삼각형"
    ],
    "content": "다음 그림과 같이 한 원 위에 $10$개의 점이 같은 간격으로 놓여 있다. 이들 중 서로 다른 세 점을 택하여 삼각형을 만들 때, 직각삼각형이 될 확률은? [4.2점]",
    "choices": [
      "$\\dfrac{5}{12}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{15}$"
    ],
    "answer": "②",
    "solution": "원 위의 $10$개 점 중 세 점을 택하는 전체 경우의 수는 $\\binom{10}{3}=120$이다. 원에 내접하는 직각삼각형이 되려면 한 변이 원의 지름이어야 한다. 서로 마주 보는 지름의 양 끝점 쌍은 $5$개이고, 각 쌍마다 나머지 한 꼭짓점을 나머지 $8$개 점 중에서 고를 수 있으므로 직각삼각형은 $5\\times 8=40$개이다. 따라서 구하는 확률은 $\\dfrac{40}{120}=\\dfrac{1}{3}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "원 둘레 위에 같은 간격으로 놓인 10개의 점과 내접 직각삼각형 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q05"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 경우의 수·기하 배치 설명은 발문 도식/도형과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q05"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원주각 성질에 의해 직각삼각형의 빗변이 지름임을 파악하면 지름 쌍과 나머지 점의 곱으로 바로 계산된다",
    "level": "하",
    "primaryMethod": "지름의 양 끝점 쌍 5개와 나머지 8개 꼭짓점의 곱 40을 전체 삼각형 수 C(10,3)=120으로 나누어 1/3을 구한다",
    "decisiveStep": "직각삼각형 빗변=원의 지름 조건으로 지름 쌍 5개 × 나머지 8점 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "원 위의 점과 삼각형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_COMBINATION_SELECTION",
      "why": "원 위의 등간격 점에서 기하 조건을 만족하는 삼각형 선택 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem"
          },
          {
            "term": "삼각형",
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
          }
        ],
        "condition": []
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012",
    "image": "assets/images/23_복성고_1학기_기말_고2_확률과통계_유사/q5-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_복성고_1학기_기말_고2_확률과통계_유사/q5-problem.plan.json",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/23_복성고_1학기_기말_고2_확률과통계_유사/q5-solution.plan.json",
    "solutionImage": "assets/images/23_복성고_1학기_기말_고2_확률과통계_유사/q5-solution.svg",
    "solutionImageSize": "full"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_DEF_DIRECT",
    "category": "조건부확률 > 조건부확률의 계산",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 계산",
      "정의식 직접 적용"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A\\cap B)=\\dfrac{1}{12}$, $P(B\\mid A)=\\dfrac{1}{3}$일 때, $P(A)$의 값은? [4.5점]",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "⑤",
    "solution": "조건부확률의 정의에 의해 $P(B\\mid A)=\\dfrac{P(A\\cap B)}{P(A)}$이므로 $$\\dfrac{1}{3}=\\dfrac{\\frac{1}{12}}{P(A)} \\implies P(A)=\\dfrac{1}{12}\\times 3=\\dfrac{1}{4}$$ 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 계산 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조건부확률의 기본 정의식에 주어진 두 수를 그대로 대입해 역산하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "조건부확률 정의 P(B|A)=P(A∩B)/P(A)에 1/3과 1/12를 대입해 P(A)=1/4을 구한다",
    "decisiveStep": "P(A)=P(A∩B)/P(B|A) 식 변형",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 계산",
      "l4": "정의식 직접 적용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "조건부확률의 정의식에 값을 대입해 사건 확률 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q06",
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
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_SUBSET_EVENT",
    "category": "조건부확률 > 조건부확률의 계산",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 계산",
      "포함관계와 조건부확률"
    ],
    "content": "두 사건 $A, B$에 대하여 $P(A)=\\dfrac{1}{5}$, $P(B)=\\dfrac{3}{4}$, $A\\subset B$일 때, $P(A\\mid B)$의 값은? [4.5점]",
    "choices": [
      "$\\dfrac{7}{15}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{4}{15}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "④",
    "solution": "$A\\subset B$이므로 $A\\cap B=A$이고 $P(A\\cap B)=P(A)=\\dfrac{1}{5}$이다. 따라서 $$P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}=\\dfrac{\\frac{1}{5}}{\\frac{3}{4}}=\\dfrac{4}{15}$$ 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 계산 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "집합의 포함관계 A⊂B를 A∩B=A로 해석한 뒤 조건부확률 정의식에 대입하는 기본 문항이다",
    "level": "하",
    "primaryMethod": "포함관계 A⊂B에서 P(A∩B)=P(A)=1/5을 얻어 조건부확률 P(A|B)=4/15를 계산한다",
    "decisiveStep": "A⊂B로부터 A∩B=A 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 계산",
      "l4": "포함관계와 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "사건의 포함관계를 이용한 교사건 확률과 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q07",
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
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "H15-PS-01-COMBINATION",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "함수의 개수와 확률"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에서 가능한 함수 $f:X\\to X$ 중 하나를 임의로 선택할 때, 다음 두 조건을 만족할 확률을 구하여 기약분수 $\\dfrac{a}{b}$로 나타낼 때, $a+b$의 값은? [4.3점]\n(가) 함수 $f$의 치역의 원소의 개수는 $2$이다.\n(나) 집합 $X$의 임의의 두 원소 $x_1, x_2$에 대하여 $x_1\\lt x_2$이면 $f(x_1)\\le f(x_2)$이다.",
    "choices": [
      "$629$",
      "$631$",
      "$633$",
      "$635$",
      "$637$"
    ],
    "answer": "③",
    "solution": "전체 함수의 개수는 $5^5=3125$이다. 치역의 원소의 개수가 $2$이므로 공역 $X$에서 서로 다른 두 원소 $u<v$를 택하는 경우는 $\\binom{5}{2}=10$가지이다. 조건 (나)에 의해 함숫값은 앞쪽에서 $u$, 뒤쪽에서 $v$가 나오며, $u$와 $v$가 모두 적어도 한 번은 선택되어야 하므로 $u$에서 $v$로 바뀌는 경계 위치는 $4$가지가 가능하다. 따라서 조건을 만족하는 함수의 개수는 $10\\times 4=40$이다. 구하는 확률은 $\\dfrac{40}{3125}=\\dfrac{8}{625}$이므로 $a+b=8+625=633$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 함수 수 5^5과 치역 원소 2개를 모두 포함하는 단조 비감소 함수 개수를 정확히 세고 기약분수로 약분해야 한다",
    "level": "중",
    "primaryMethod": "치역 두 원소 선택 C(5,2)=10과 단조비감소 분할 4가지의 곱 40을 전체 함수 수 5^5=3125로 나누어 8/625를 구한다",
    "decisiveStep": "치역 크기 2인 비감소 함수 수를 C(5,2)×4로 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "함수의 개수와 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "치역 크기 제한이 있는 비감소 함수의 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "src": "stem"
          },
          {
            "term": "함수",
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
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "중복순열",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "기약분수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_FUNCTION_COUNTING",
    "templateKey": "TPL_FUNCTION_COUNT_VALUE_RESTRICTION_AND_ORDER"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENT_SAMPLE_SPACE_SIZE",
    "category": "사건의 독립과 종속 > 사건의 독립",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "사건의 독립",
      "표본공간 크기와 집합 연산"
    ],
    "content": "각 근원사건이 같은 확률로 일어나는 유한 표본공간에서 두 사건 $A, B$에 대하여 $n(A)=6$, $n(B)=12$, $n(A\\cap B)=3$이고 두 사건 $A, B$가 서로 독립일 때, $n\\big((A\\cup B)^c\\big)$의 값은? [4.5점]",
    "choices": [
      "$6$",
      "$9$",
      "$12$",
      "$15$",
      "$18$"
    ],
    "answer": "②",
    "solution": "표본공간의 원소 개수를 $N$이라 하면 두 사건 $A, B$가 서로 독립이므로 $$P(A\\cap B)=P(A)P(B) \\implies \\dfrac{3}{N}=\\dfrac{6}{N}\\cdot\\dfrac{12}{N}$$ $3N=72$에서 $N=24$이다. $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)=6+12-3=15$이므로 $$n\\big((A\\cup B)^c\\big)=24-15=9$$ 따라서 정답은 ②이다.",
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
    "difficultyReason": "사건의 원소 수만 주어진 상황에서 독립 정의식을 세워 표본공간 전체 원소 수 N을 역산해야 한다",
    "level": "중",
    "primaryMethod": "표본공간 크기 N을 두어 독립 조건 3/N=(6/N)(12/N)에서 N=24를 구하고 포함배제로 여사건 원소 수 9를 계산한다",
    "decisiveStep": "독립 등식 P(A∩B)=P(A)P(B)로 전체 원소 수 N=24 결정",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "사건의 독립",
      "l4": "표본공간 크기와 집합 연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립 조건을 이용한 표본공간 원소 수 결정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          }
        ],
        "goal": [
          {
            "term": "개수",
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
            "term": "방정식",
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
    "problemTypeKey": "PT_EVENT_INDEPENDENCE",
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-017"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENT_TABLE_CONDITIONAL",
    "category": "사건의 독립과 종속 > 독립과 조건부확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립과 조건부확률",
      "분할표와 독립"
    ],
    "content": "다음 표는 어느 동아리에서 $40$명의 회원을 대상으로 선호하는 체험 활동을 조사한 것이다.\n\n<table class=\"question-table\"><thead><tr><th></th><th>숲 체험</th><th>도자기 체험</th><th>합계</th></tr></thead><tbody><tr><th>남자</th><td>$a$</td><td>$b$</td><td>$24$</td></tr><tr><th>여자</th><td>$c$</td><td>$d$</td><td>$16$</td></tr><tr><th>합계</th><td>$25$</td><td>$15$</td><td>$40$</td></tr></tbody></table>\n\n(단위: 명)\n\n\n여자인 사건과 도자기 체험을 선호하는 사건이 서로 독립일 때, 회원 중에서 임의로 $1$명을 뽑는 경우 도자기 체험을 좋아하는 사람일 때, 여자일 확률은? (단, $a, b, c, d$는 상수이다.) [4.3점]",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "②",
    "solution": "여자인 사건을 $F$, 도자기 체험을 선호하는 사건을 $C$라 하면 표에서 $P(F)=\\dfrac{16}{40}=\\dfrac{2}{5}$이다. 두 사건 $F$와 $C$가 서로 독립이고 $P(C)=\\dfrac{15}{40}>0$이므로 $$P(F\\mid C)=P(F)=\\dfrac{2}{5}$$ 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립과 조건부확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "표 안의 미지수 a,b,c,d를 구하지 않고 독립 정의 P(F|C)=P(F)만 짚어내면 합계 비율로 즉시 답이 나온다",
    "level": "하",
    "primaryMethod": "표의 합계에서 P(F)=16/40=2/5를 읽고 독립 조건 P(F|C)=P(F)를 바로 적용해 2/5를 구한다",
    "decisiveStep": "독립 성질 P(F|C)=P(F) 적용으로 미지수 d 계산 생략",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립과 조건부확률",
      "l4": "분할표와 독립"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "분할표에서 독립 성질 P(F|C)=P(F) 적용"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q10",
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
            "term": "조건부확률",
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
    "hold": "",
    "problemTypeKey": "PT_EVENT_INDEPENDENCE",
    "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
    "rpmPrimaryRecordId": "H2-PS-RPM-017"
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
    "conceptClusterKey": "CC_BAYES_POPULATION_UNKNOWN",
    "category": "조건부확률 > 조건부확률의 활용",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 활용",
      "비율과 미지수 역산"
    ],
    "content": "어느 고등학교의 진로상담실에서 지난 한 달 동안 $1$학년, $2$학년 학생 총 $40$명이 상담을 받았고, 이 중에서 $1$학년은 남학생의 비율이 $50\\%$, $2$학년은 남학생의 비율이 $25\\%$이었다. 상담받은 학생 중에서 임의로 뽑은 $1$명이 남학생일 때, 그 학생이 $1$학년일 확률이 $\\dfrac{4}{7}$이다. 상담받은 $1$학년 남학생은 몇 명인가? [4점]",
    "choices": [
      "$4$명",
      "$6$명",
      "$8$명",
      "$10$명",
      "$12$명"
    ],
    "answer": "③",
    "solution": "$1$학년 학생 수를 $x$명이라 하면 $2$학년 학생 수는 $(40-x)$명이다. $1$학년 남학생은 $0.5x$명, $2$학년 남학생은 $0.25(40-x)$명이고, 남학생 중 $1$학년일 확률이 $\\dfrac{4}{7}$이므로 $$\\dfrac{0.5x}{0.5x+0.25(40-x)}=\\dfrac{4}{7} \\implies \\dfrac{0.5x}{0.25x+10}=\\dfrac{4}{7}$$ $3.5x=x+40$에서 $2.5x=40$, 즉 $x=16$이다. 따라서 $1$학년 남학생 수는 $0.5\\times 16=8$명이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 활용 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "전체 학년별 인원이 주어지지 않아 미지수 x를 설정한 뒤 조건부확률 방정식을 풀어 1학년 남학생 수를 구해야 한다",
    "level": "중",
    "primaryMethod": "1학년 학생 수 x를 미지수로 두고 사후확률 0.5x/(0.25x+10)=4/7을 풀어 x=16, 1학년 남학생 8명을 구한다",
    "decisiveStep": "조건부확률 비례식 0.5x/(0.25x+10)=4/7 세우기",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 활용",
      "l4": "비율과 미지수 역산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "사후 조건부확률 값으로부터 집단 인원수 역산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q11",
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
            "term": "값",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "방정식",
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
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
    "rpmPrimaryRecordId": "H2-PS-RPM-066"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_STEP_MARKOV_WEATHER",
    "category": "조건부확률 > 확률의 곱셈정리",
    "tags": [
      "확률",
      "조건부확률",
      "확률의 곱셈정리",
      "2단계 전이 확률"
    ],
    "content": "다음 날의 날씨는 직전 날의 날씨에만 영향을 받으며, 아래 표의 확률이 매일 같다. 오늘 비가 왔을 때, 모레도 비가 올 확률을 기약분수 $\\dfrac{a}{b}$로 나타낼 때, $a+b$의 값은? [3.9점]\n\n<table class=\"question-table\"><thead><tr><th>현재 / 다음 날</th><th>비가 옴</th><th>비가 안 옴</th></tr></thead><tbody><tr><th>비가 옴</th><td>$50\\%$</td><td>$50\\%$</td></tr><tr><th>비가 안 옴</th><td>$20\\%$</td><td>$80\\%$</td></tr></tbody></table>",
    "choices": [
      "$11$",
      "$23$",
      "$25$",
      "$27$",
      "$29$"
    ],
    "answer": "④",
    "solution": "오늘 비가 온 조건에서 모레 비가 오는 경우는 내일 날씨에 따라 두 가지로 나뉜다. 내일 비가 오고 모레 비가 올 확률은 $0.5\\times 0.5=0.25$이다. 내일 비가 안 오고 모레 비가 올 확률은 $0.5\\times 0.2=0.10$이다. 두 경우는 배반이므로 구하는 확률은 $$0.25+0.10=0.35=\\dfrac{7}{20}$$ 따라서 $a=7, b=20$이므로 $a+b=27$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 곱셈정리 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "오늘에서 모레로 가는 두 가지 중간 날씨 경로를 곱셈정리로 각각 구해 더해야 한다",
    "level": "중",
    "primaryMethod": "내일 비가 오는 경로(0.5×0.5)와 안 오는 경로(0.5×0.2)를 더해 모레 비가 올 확률 7/20을 구한다",
    "decisiveStep": "내일 날씨 두 경로로 분해 후 확률 곱의 합산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "확률의 곱셈정리",
      "l4": "2단계 전이 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "2단계 날씨 전이 표에서 두 경로의 전확률 합산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q12",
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
            "term": "전확률",
            "src": "stem"
          },
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "기약분수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_FAIR_LOTTERY_ORDER_INVARIANCE",
    "category": "조건부확률 > 확률의 곱셈정리",
    "tags": [
      "확률",
      "조건부확률",
      "확률의 곱셈정리",
      "제비뽑기 순서 무관성"
    ],
    "content": "민수네 동아리 회원 $12$명 중에서 대표 $3$명을 제비뽑기로 정하기로 하였다. 차례로 첫 번째에 민수가 뽑고 두 번째에 지훈이가 뽑을 때, 지훈이가 대표로 뽑힐 확률을 기약분수 $\\dfrac{a}{b}$로 나타낼 때, $a+b$의 값은? [4.5점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "①",
    "solution": "제비뽑기로 $12$명 중 $3$명의 대표를 공정하게 정할 때, 뽑는 순서와 관계없이 특정 학생 지훈이가 대표로 뽑힐 확률은 $\\dfrac{3}{12}=\\dfrac{1}{4}$이다. (직접 계산하면 $\\dfrac{3}{12}\\cdot\\dfrac{2}{11}+\\dfrac{9}{12}\\cdot\\dfrac{3}{11}=\\dfrac{6+27}{132}=\\dfrac{33}{132}=\\dfrac{1}{4}$이다.) 따라서 $a=1, b=4$이므로 $a+b=5$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 곱셈정리 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제비뽑기의 순서 대칭성으로 바로 3/12를 구하거나 첫 번째 결과에 따른 두 경우를 합산하면 해결된다",
    "level": "하",
    "primaryMethod": "비복원 제비뽑기의 대칭성(또는 첫 번째 당첨/낙첨 분할 계산)으로 두 번째 뽑는 지훈이의 당첨 확률 3/12=1/4을 구한다",
    "decisiveStep": "뽑는 순서에 무관한 주변확률 3/12=1/4 확인",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "확률의 곱셈정리",
      "l4": "제비뽑기 순서 무관성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "비복원 제비뽑기에서 두 번째 차례의 당첨 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q13",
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
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "기약분수",
            "src": "stem"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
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
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_GRID_REPEATED_TRIAL_PROB",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "최단경로와 독립시행"
    ],
    "content": "주사위를 한 번 던져 $1$ 또는 $2$의 눈이 나오면 오른쪽으로 한 칸, $3$ 이상의 눈이 나오면 위로 한 칸 움직이는 놀이가 있다. 모든 모서리를 이동할 수 있는 격자에서 점 $P$는 점 $A$의 오른쪽으로 $3$칸, 위로 $2$칸에 있다. 주사위를 독립적으로 반복해 던질 때, $A$에서 출발하여 $P$에 도착할 확률을 기약분수 $\\dfrac{a}{b}$로 나타낼 때, $a+b$의 값은? [5점]",
    "choices": [
      "$281$",
      "$283$",
      "$285$",
      "$287$",
      "$289$"
    ],
    "answer": "②",
    "solution": "한 번 던져 오른쪽으로 갈 확률은 $\\dfrac{2}{6}=\\dfrac{1}{3}$, 위로 갈 확률은 $\\dfrac{4}{6}=\\dfrac{2}{3}$이다. $A$에서 $P$까지 가려면 오른쪽으로 $3$칸, 위로 $2$칸을 이동해야 하므로 총 $5$번의 시행 중 오른쪽 이동이 $3$번, 위로 이동이 $2$번 나와야 한다. 따라서 구하는 확률은 독립시행의 확률에 의해 $$\\binom{5}{3}\\left(\\dfrac{1}{3}\\right)^3\\left(\\dfrac{2}{3}\\right)^2 = 10\\cdot\\dfrac{1}{27}\\cdot\\dfrac{4}{9} = \\dfrac{40}{243}$$ $a=40, b=243$이므로 $a+b=283$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "가로 3칸, 세로 2칸 직사각형 격자에서 왼쪽 아래 A와 오른쪽 위 P의 최단경로 격자 그림이 필요하다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q14"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 경우의 수·기하 배치 설명은 발문 도식/도형과 연동된다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q14"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "그림에서 오른쪽 3칸·위쪽 2칸 이동 횟수를 읽고 독립시행의 확률 공식에 대입해 계산해야 한다",
    "level": "중",
    "primaryMethod": "오른쪽 확률 1/3, 위쪽 확률 2/3을 읽고 총 5회 중 오른쪽 3회, 위쪽 2회인 독립시행 확률 C(5,3)(1/3)^3(2/3)^2=40/243을 계산한다",
    "decisiveStep": "격자 크기(가로 3, 세로 2) 판독 후 독립시행 확률 식 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "최단경로와 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "격자 이동에서의 독립시행 확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q14",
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
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
    "rpmPrimaryRecordId": "H2-PS-RPM-018",
    "image": "assets/images/23_복성고_1학기_기말_고2_확률과통계_유사/q14-problem.svg",
    "imageSizeOverride": "full",
    "imageScale": 100,
    "problemPlanRef": "archive/tools/geometry-equation/production/plans/23_복성고_1학기_기말_고2_확률과통계_유사/q14-problem.plan.json"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "category": "조건부확률 > 확률의 곱셈정리",
    "tags": [
      "확률",
      "조건부확률",
      "확률의 곱셈정리",
      "비복원 추출 두 번째 시행"
    ],
    "content": "주머니에 흰 공 $6$개와 검은 공 $1$개가 들어 있다. 이 주머니에서 $2$개의 공을 임의로 꺼낸 후 되돌려 넣지 않고, 다시 $2$개의 공을 임의로 꺼낼 때, 두 번째에 꺼낸 $2$개의 공이 모두 흰 공일 확률은? [5점]",
    "choices": [
      "$\\dfrac{3}{7}$",
      "$\\dfrac{4}{7}$",
      "$\\dfrac{5}{7}$",
      "$\\dfrac{11}{14}$",
      "$\\dfrac{6}{7}$"
    ],
    "answer": "③",
    "solution": "처음 꺼낸 $2$개의 공의 색에 따라 두 경우로 나눈다. (i) 처음 $2$개가 모두 흰 공일 확률은 $\\dfrac{\\binom{6}{2}}{\\binom{7}{2}}=\\dfrac{15}{21}=\\dfrac{5}{7}$이고, 이때 남은 $5$개 중 흰 공 $4$개에서 $2$개 모두 흰 공을 뽑을 확률은 $\\dfrac{\\binom{4}{2}}{\\binom{5}{2}}=\\dfrac{6}{10}=\\dfrac{3}{5}$이다. (ii) 처음에 흰 공 $1$개와 검은 공 $1$개를 뽑을 확률은 $\\dfrac{\\binom{6}{1}\\binom{1}{1}}{\\binom{7}{2}}=\\dfrac{6}{21}=\\dfrac{2}{7}$이고, 이때 남은 $5$개가 모두 흰 공이므로 두 번째도 모두 흰 공일 확률은 $1$이다. 따라서 구하는 확률은 $$\\dfrac{5}{7}\\cdot\\dfrac{3}{5}+\\dfrac{2}{7}\\cdot 1=\\dfrac{3}{7}+\\dfrac{2}{7}=\\dfrac{5}{7}$$ 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 곱셈정리 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "첫 번째 추출에서 검은 공 포함 여부에 따라 두 가지 경우로 나누고 비복원 조건을 반영해 계산해야 한다",
    "level": "중",
    "primaryMethod": "첫 회에 (흰2) 또는 (흰1, 검1)을 뽑는 두 경우로 나누어 두 번째 2개 모두 흰 공일 확률 5/7를 계산한다",
    "decisiveStep": "첫 번째 추출 결과에 따른 2가지 경우 분류 및 조건부확률 곱 합산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "확률의 곱셈정리",
      "l4": "비복원 추출 두 번째 시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "비복원 추출에서 두 번째 추출 결과의 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q15",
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
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_CONDITIONAL_PARTIAL_DERANGEMENT",
    "category": "조건부확률 > 조건부확률의 활용",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 활용",
      "부분 교란순열 확률"
    ],
    "content": "다섯 명의 학생 $\\mathrm{A, B, C, D, E}$가 각각 자신의 수학 노트를 한 권씩 꺼내어 $5$권을 섞어 놓고, 한 권씩 임의로 선택한다. $\\mathrm{E}$가 먼저 $\\mathrm{A}$의 노트를 선택하였을 때, 나머지 네 학생이 아무도 자신의 노트를 선택하지 못할 확률은? [5점]",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{11}{24}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{13}{24}$"
    ],
    "answer": "③",
    "solution": "$\\mathrm{E}$가 $\\mathrm{A}$의 노트를 선택한 뒤에는 나머지 네 학생 $\\mathrm{A, B, C, D}$에게 노트 $\\mathrm{B, C, D, E}$를 하나씩 배정하는 $4!=24$가지가 같은 확률로 일어난다. $\\mathrm{A}$의 노트는 이미 $\\mathrm{E}$가 선택했으므로 $\\mathrm{A}$는 항상 자신의 노트를 고르지 않는다. 따라서 $\\mathrm{B, C, D}$ 중 적어도 한 명이 자신의 노트를 선택하는 여사건의 경우의 수를 포함배제의 원리로 구하면 $$\\binom{3}{1}\\cdot 3! - \\binom{3}{2}\\cdot 2! + \\binom{3}{3}\\cdot 1! = 18 - 6 + 1 = 13$$ 아무도 자신의 노트를 선택하지 못할 경우의 수는 $24-13=11$가지이므로 구하는 확률은 $\\dfrac{11}{24}$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 활용 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전 교란순열이 아니라 A의 노트가 이미 제외된 상태에서 나머지 3명(B, C, D)에 대해서만 자기 선택 금지 조건을 포함배제로 처리해야 한다",
    "level": "상",
    "primaryMethod": "E가 A의 노트를 뽑은 뒤 남은 4!가지 중 B,C,D 중 자기 노트를 뽑는 13가지를 포함배제로 빼서 11/24을 구한다",
    "decisiveStep": "A는 자기 노트가 이미 없음을 파악하고 B,C,D에 대한 포함배제 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 활용",
      "l4": "부분 교란순열 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "한 명이 타인의 것을 선택한 조건 아래 나머지 교란순열 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "순열",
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
          },
          {
            "term": "포함배제의원리",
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
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_LAST_DEFECTIVE_POSITION_PROB",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "불량품 검사 순서 확률"
    ],
    "content": "$12$개의 제품 중 $3$개의 불량품이 들어 있다. $12$개 제품의 검사 순서를 모든 순서가 같은 가능성을 갖도록 임의로 정한 뒤 하나씩 차례로 검사하여 불량품을 찾아내려고 할 때, $7$번째 검사에서 마지막 불량품이 발견될 확률은? [5점]",
    "choices": [
      "$\\dfrac{3}{22}$",
      "$\\dfrac{5}{44}$",
      "$\\dfrac{1}{11}$",
      "$\\dfrac{3}{44}$",
      "$\\dfrac{1}{22}$"
    ],
    "answer": "④",
    "solution": "$12$개의 검사 순서 중 불량품 $3$개가 놓일 위치를 고르는 전체 경우의 수는 $\\binom{12}{3}=220$가지이다. $7$번째 검사에서 마지막 불량품이 발견되려면 $7$번째 자리가 불량품이고 앞의 $1\\sim 6$번째 자리 중 $2$자리가 불량품이어야 하므로 경우의 수는 $\\binom{6}{2}=15$가지이다. 따라서 구하는 확률은 $\\dfrac{15}{220}=\\dfrac{3}{44}$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "마지막 불량품이 7번째에 나오는 사건을 앞선 6회 중 2회·7번째 1회 배치 조합으로 전환해 계산한다",
    "level": "중",
    "primaryMethod": "전체 불량품 3개 배치 C(12,3)=220 중 7번째 고정 및 앞 6자리에서 2개 배치 C(6,2)=15의 비 3/44를 구한다",
    "decisiveStep": "7번째 불량품 고정 후 1~6번째 중 2개 선택 C(6,2) 모델링",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "불량품 검사 순서 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "검사 순서 위치 조합을 이용한 마지막 불량품 발견 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "조합",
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
    "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
    "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
    "rpmPrimaryRecordId": "H2-PS-RPM-012"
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_PARITY_SUM_INDEPENDENT_TRIAL",
    "category": "사건의 독립과 종속 > 독립시행의 확률",
    "tags": [
      "확률",
      "사건의 독립과 종속",
      "독립시행의 확률",
      "홀짝 조건과 독립시행"
    ],
    "content": "세 정수 $a, b, c$의 짝수 여부가 서로 독립이고, 각각 짝수일 확률이 $\\dfrac{1}{4}$일 때, $a+b+c$의 값이 짝수일 확률은? [5점]",
    "choices": [
      "$\\dfrac{1}{64}$",
      "$\\dfrac{5}{16}$",
      "$\\dfrac{3}{8}$",
      "$\\dfrac{7}{16}$",
      "$\\dfrac{9}{16}$"
    ],
    "answer": "④",
    "solution": "각 정수가 짝수일 확률은 $\\dfrac{1}{4}$, 홀수일 확률은 $\\dfrac{3}{4}$이다. $a+b+c$가 짝수이려면 홀수인 정수가 $0$개 또는 $2$개이어야 한다. (i) 모두 짝수일 확률: $\\left(\\dfrac{1}{4}\\right)^3=\\dfrac{1}{64}$ (ii) 짝수 $1$개, 홀수 $2$개일 확률: $\\binom{3}{1}\\left(\\dfrac{1}{4}\\right)\\left(\\dfrac{3}{4}\\right)^2=\\dfrac{27}{64}$ 두 경우는 배반이므로 구하는 확률은 $\\dfrac{1}{64}+\\dfrac{27}{64}=\\dfrac{28}{64}=\\dfrac{7}{16}$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "세 정수의 합의 홀짝성을 홀수의 개수(0개 또는 2개)로 번역한 뒤 독립시행 확률을 합산해야 한다",
    "level": "중",
    "primaryMethod": "세 수의 합이 짝수가 되는 홀수 0개와 홀수 2개 두 경우를 독립시행 확률로 각각 구해 합산한다",
    "decisiveStep": "a+b+c 짝수 조건을 홀수 개수 0개 또는 2개로 분류",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "사건의 독립과 종속",
      "l3": "독립시행의 확률",
      "l4": "홀짝 조건과 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "독립인 세 정수의 홀짝성 합의 짝수 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정수",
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
            "term": "독립시행",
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
    "hold": "",
    "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
    "templateKey": "TPL_INDEPENDENT_TRIAL_STATE_PARITY"
  },
  {
    "id": 19,
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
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
    "conceptClusterKey": "CC_UMBRELLA_COMPLEMENT_MULTIPLICATION",
    "category": "조건부확률 > 확률의 곱셈정리",
    "tags": [
      "확률",
      "조건부확률",
      "확률의 곱셈정리",
      "연속 시행과 여사건"
    ],
    "content": "비가 오는 날 서점, 카페, 도서관을 차례로 들러 집에 돌아온 민지가 각 장소에 우산을 가지고 도착했을 때 그곳에 우산을 놓고 올 확률은 매번 $\\dfrac{1}{4}$로 같다. 민지가 집으로 돌아오는 동안 방문한 곳에 우산을 놓고 왔을 확률을 구하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{37}{64}$",
    "solution": "우산을 한 번이라도 놓고 오는 사건의 여사건은 서점, 카페, 도서관 세 장소 모두에서 우산을 놓고 오지 않는 사건이다. 각 장소에 우산을 가지고 도착했을 때 놓고 오지 않을 확률은 $1-\\dfrac{1}{4}=\\dfrac{3}{4}$이다. 앞 장소에서 우산을 잃어버리지 않은 조건에서 다음 장소에서도 잃어버리지 않을 확률이 $\\dfrac{3}{4}$이므로, 곱셈정리에 의해 세 곳 모두에서 놓고 오지 않을 확률은 $$\\left(\\dfrac{3}{4}\\right)^3=\\dfrac{27}{64}$$ 따라서 구하는 확률은 $$1-\\dfrac{27}{64}=\\dfrac{37}{64}$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 곱셈정리 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "우산을 가지고 도착한 조건에서만 다음 분실이 일어나는 구조에서 세 곳 모두 유지하는 여사건을 서술해야 한다",
    "level": "중",
    "primaryMethod": "적어도 한 곳에 놓고 올 여사건인 세 장소 모두 지니고 나올 확률 (3/4)^3=27/64를 곱셈정리로 구해 1에서 뺀다",
    "decisiveStep": "세 장소 모두 놓고 오지 않는 여사건 설정 및 곱셈정리 (3/4)^3",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "확률의 곱셈정리",
      "l4": "연속 시행과 여사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE",
      "why": "조건부확률의 곱셈정리와 여사건을 이용한 연속 시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "서술형",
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
            "term": "여사건",
            "src": "stem"
          },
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
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_BRANCH_REVERSE"
  },
  {
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "conceptClusterKey": "CC_EVEN_PRODUCT_CONDITIONAL",
    "category": "조건부확률 > 조건부확률의 계산",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률의 계산",
      "두 수의 곱의 홀짝과 조건부확률"
    ],
    "content": "지수는 $1, 2, 3, 4, 5, 6$의 숫자가 각각 하나씩 적힌 $6$장의 카드를 갖고 있고, 태훈이는 $7, 8, 9, 10$의 숫자가 각각 하나씩 적힌 $4$장의 카드를 갖고 있다. 두 사람이 각자의 카드 중에서 임의로 한 장씩 카드를 뽑을 때, 뽑은 두 카드에 적힌 두 수의 곱이 짝수일 때 태훈이가 뽑은 카드에 적힌 수가 홀수일 확률을 구하시오. [10점]",
    "choices": [],
    "answer": "$\\dfrac{1}{3}$",
    "solution": "지수의 카드 $6$장 중 홀수는 $3$장($1, 3, 5$), 짝수는 $3$장($2, 4, 6$)이고, 태훈이의 카드 $4$장 중 홀수는 $2$장($7, 9$), 짝수는 $2$장($8, 10$)이다. 두 사람이 한 장씩 뽑는 전체 경우는 $6\\times 4=24$가지이다. 두 수의 곱이 홀수인 경우는 두 수 모두 홀수일 때인 $3\\times 2=6$가지이므로, 곱이 짝수인 경우는 $24-6=18$가지이다. 곱이 짝수인 경우 중에서 태훈이가 뽑은 수가 홀수이려면 지수가 짝수를 뽑아야 하므로 그 경우의 수는 $3\\times 2=6$가지이다. 따라서 구하는 조건부확률은 $\\dfrac{6}{18}=\\dfrac{1}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률의 계산 경우의 수·확률 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱이 짝수인 사건의 경우의 수를 여사건으로 먼저 구한 뒤 교사건(지수 짝수, 태훈 홀수)과의 비를 계산하는 서술형 문항이다",
    "level": "중",
    "primaryMethod": "전체 24가지 중 곱이 홀수인 6가지를 뺀 18가지를 분모로 두고 지수 짝수·태훈 홀수 6가지를 분자로 두어 1/3을 구한다",
    "decisiveStep": "곱이 짝수인 표본공간 크기 24-6=18 및 교사건 3×2=6 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률의 계산",
      "l4": "두 수의 곱의 홀짝과 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "곱이 짝수인 사건을 조건으로 한 조건부확률 서술"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_복성고_1학기_기말_고2_확률과통계_유사_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "사건",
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
            "term": "여사건",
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
    "hold": "",
    "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
    "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
    "rpmPrimaryRecordId": "H2-PS-RPM-015"
  }
];
