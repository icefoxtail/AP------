/* 2022학년도 효천고 고2 1학기 기말고사 확률과 통계 유사시험지 */
window.examTitle = "22_효천고_1학기_기말_고2_확률과통계_유사";
window.examDisplayTitle = "22_효천고_1학기_기말_고2_확률과통계_유사";
window.examMeta = {
  "stem": "22_효천고_1학기_기말_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/1final/22_효천고_1학기_기말_고2_확률과통계.js",
  "examFolder": "1final",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 24,
  "totalScore": 100.0,
  "generatedAt": "2026-11-24"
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
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_DICE_DISJOINT_EVENT_PICK",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "배반사건 찾기"
    ],
    "content": "한 개의 주사위를 던져서 홀수 눈이 나오는 사건을 $A$라 할 때, 사건 $A$와 서로 배반인 사건은? [3점]",
    "choices": [
      "${2, 4, 6}$",
      "${3, 5}$",
      "${1, 2, 4}$",
      "${1}$",
      "${1, 2, 3}$"
    ],
    "answer": "①",
    "solution": "$A=\\{1, 3, 5\\}$이므로 $A$와 교집합이 공집합인 사건은 짝수 눈의 사건 ${2, 4, 6}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사건 A의 원소를 나열해 교집합이 공집합인 선지를 바로 찾는 기초 문항이다",
    "level": "하",
    "primaryMethod": "홀수 눈 사건 A=\\{1,3,5\\}와 교집합이 공집합인 사건 {2,4,6}을 고른다",
    "decisiveStep": "A∩B=∅인 여사건 집합 판별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "배반사건 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "주사위 시행에서 주어진 사건과 배반인 사건 고르기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "배반사건",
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
            "term": "교집합",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "홀수",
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_URN_TWO_COLORS_ONE_EACH",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "조합을 이용한 추출 확률"
    ],
    "content": "그림과 같이 흰 공 $4$개와 검은 공 $3$개가 들어 있는 주머니에서 임의로 $2$개의 공을 동시에 꺼낼 때, 흰 공과 검은 공을 각각 $1$개씩 뽑을 확률은? [3점]",
    "choices": [
      "$\\dfrac{1}{7}$",
      "$\\dfrac{2}{7}$",
      "$\\dfrac{3}{7}$",
      "$\\dfrac{4}{7}$",
      "$\\dfrac{5}{7}$"
    ],
    "answer": "④",
    "solution": "전체 경우의 수는 ${}_7\\mathrm{C}_2=21$이고, 흰 공 $1$개와 검은 공 $1$개를 뽑는 경우의 수는 ${}_4\\mathrm{C}_1\\times{}_3\\mathrm{C}_1=12$이다. 따라서 구하는 확률은 $\\dfrac{12}{21}=\\dfrac{4}{7}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "흰 공 4개와 검은 공 3개가 들어 있는 주머니 도식 그림이 필요하다.",
      "constructionSpec": {
        "kind": "DIAGRAM_v1",
        "sourceQid": "Q02"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_v1",
        "sourceQid": "Q02"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 집단에서 1개씩 뽑는 조합의 곱을 전체 조합 수로 나누는 기초 문항이다",
    "level": "하",
    "primaryMethod": "전체 7C2=21가지 중 흰 공 1개·검은 공 1개인 4C1×3C1=12가지의 비율 4/7을 구한다",
    "decisiveStep": "조합 비율 4C1·3C1 / 7C2 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "조합을 이용한 추출 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "두 색 공이 든 주머니에서 각 1개씩 뽑을 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q02",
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_WAY_TABLE_CONDITIONAL_DIRECT",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "표에서 조건부확률 구하기"
    ],
    "content": "어느 동아리 학생 $30$명을 대상으로 좋아하는 피자 도우와 토핑을 조사하여 표로 나타내었다. 이 학생들 중에서 임의로 택한 $1$명이 페퍼로니 피자를 좋아한다고 했을 때, 씬 도우를 좋아할 확률은? [3점]\n\n\n\n\n\t페퍼로니\n\t치즈\n\t합계\n\t씬 도우\n\t$8$\n\t$7$\n\t$15$\n\t오리지널 도우\n\t$10$\n\t$5$\n\t$15$\n\t합계\n\t$18$\n\t$12$\n\t$30$",
    "choices": [
      "$\\dfrac{4}{9}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{7}{15}$"
    ],
    "answer": "①",
    "solution": "페퍼로니를 좋아하는 학생은 $18$명이고, 그중 씬 도우를 좋아하는 학생은 $8$명이므로 구하는 조건부확률은 $\\dfrac{8}{18}=\\dfrac{4}{9}$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교차표의 해당 열 합계와 교집합 칸을 읽어 바로 분수를 구하는 기초 문항이다",
    "level": "하",
    "primaryMethod": "분할표의 페퍼로니 열 합계 18명 중 씬 도우 8명의 비율 4/9를 구한다",
    "decisiveStep": "조건 사건(페퍼로니 합계 18)을 분모로 한 교차표 비율 산출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "표에서 조건부확률 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "분할표에서 직접 조건부확률 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "조건부확률",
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
            "term": "정의",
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
    "points": 3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INDEPENDENT_COMPLEMENT_PROB",
    "category": "조건부확률 > 사건의 독립과 종속",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립과 종속",
      "독립사건과 여사건 확률"
    ],
    "content": "서로 독립인 두 사건 $A$, $B$에 대하여 $P(A)=\\dfrac{2}{3}$, $P(A\\cap B)=\\dfrac{2}{5}$일 때, $P(B^c)$의 값은? (단, $B^c$는 $B$의 여사건이다.) [3점]",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{7}{15}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "④",
    "solution": "두 사건 $A, B$가 서로 독립이므로 $P(A\\cap B)=P(A)P(B)$에서 $\\dfrac{2}{5}=\\dfrac{2}{3}P(B) \\implies P(B)=\\dfrac{3}{5}$이다. 따라서 $P(B^c)=1-\\dfrac{3}{5}=\\dfrac{2}{5}$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립과 종속 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립사건 정의식으로 P(B)를 구한 뒤 1에서 빼서 여사건 확률을 구하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "독립 조건 P(A)P(B)=2/5에서 P(B)=3/5을 구하고 여사건 P(B^c)=2/5를 계산한다",
    "decisiveStep": "독립사건 곱셈식으로 P(B) 산출 후 여사건 변환",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립과 종속",
      "l4": "독립사건과 여사건 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립인 두 사건에서 여사건의 확률 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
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
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "CC_ADJACENT_GROUP_PERMUTATION_PROB",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "이웃하는 순열의 확률"
    ],
    "content": "남학생 $4$명과 여학생 $3$명을 임의로 일렬로 세울 때, 여학생 $3$명이 모두 이웃하게 배열될 확률은? [4점]",
    "choices": [
      "$\\dfrac{1}{7}$",
      "$\\dfrac{2}{7}$",
      "$\\dfrac{3}{7}$",
      "$\\dfrac{4}{7}$",
      "$\\dfrac{5}{7}$"
    ],
    "answer": "①",
    "solution": "전체 배열의 수는 $7!$이고, 여학생 $3$명을 한 묶음으로 보아 일렬로 세우는 경우의 수는 $5!\\times 3!$이다. 따라서 구하는 확률은 $\\dfrac{5!\\times 3!}{7!}=\\dfrac{6}{7\\times 6}=\\dfrac{1}{7}$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이웃하는 대상들을 한 묶음으로 취급하는 표준 순열 확률 문항이다",
    "level": "중",
    "primaryMethod": "여학생 3명을 1묶음으로 묶은 순열 5!×3!을 전체 7!로 나누어 1/7을 구한다",
    "decisiveStep": "이웃 조건을 한 묶음 처리한 5!×3! 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "이웃하는 순열의 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "특정 집단이 모두 이웃하게 일렬 배열될 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q05",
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
            "term": "순열",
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
    "conceptClusterKey": "CC_AT_LEAST_ONE_PERSON_SELECTED",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건과 조합 확률"
    ],
    "content": "$a, b$를 포함한 $7$명 중에서 임의로 $3$명을 동시에 뽑을 때, $a$ 또는 $b$가 뽑힐 확률은? [4점]",
    "choices": [
      "$\\dfrac{4}{7}$",
      "$\\dfrac{19}{35}$",
      "$\\dfrac{5}{7}$",
      "$\\dfrac{23}{35}$",
      "$\\dfrac{27}{35}$"
    ],
    "answer": "③",
    "solution": "전체 경우의 수는 ${}_7\\mathrm{C}_3=35$이고, $a$와 $b$가 모두 뽑히지 않는 경우의 수는 나머지 $5$명 중 $3$명을 뽑는 ${}_5\\mathrm{C}_3=10$이다. 따라서 여사건에 의해 구하는 확률은 $1-\\dfrac{10}{35}=\\dfrac{25}{35}=\\dfrac{5}{7}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "또는 조건의 여사건을 이용해 나머지 인원 조합을 빼는 기본 문항이다",
    "level": "중",
    "primaryMethod": "전체 7C3=35에서 a, b가 모두 제외되는 5C3=10을 여사건으로 빼 5/7을 구한다",
    "decisiveStep": "a 또는 b 포함의 여사건(둘 다 미포함 5C3) 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "여사건과 조합 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "두 명 중 적어도 한 명이 뽑힐 확률을 여사건으로 계산"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q06",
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_SUBSET_PRODUCT_EVEN_PROB",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "곱이 짝수가 될 확률"
    ],
    "content": "집합 $S=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$의 원소가 $3$개인 부분집합 중에서 임의로 한 개를 택할 때, 이 부분집합의 모든 원소의 곱이 짝수일 확률은? [4점]",
    "choices": [
      "$\\dfrac{1}{14}$",
      "$\\dfrac{3}{14}$",
      "$\\dfrac{11}{14}$",
      "$\\dfrac{12}{14}$",
      "$\\dfrac{13}{14}$"
    ],
    "answer": "⑤",
    "solution": "전체 부분집합의 수는 ${}_8\\mathrm{C}_3=56$이다. 모든 원소의 곱이 홀수이려면 $3$개의 원소가 모두 홀수(${1, 3, 5, 7}$)여야 하므로 그 경우의 수는 ${}_4\\mathrm{C}_3=4$이다. 따라서 곱이 짝수일 확률은 여사건에 의해 $1-\\dfrac{4}{56}=\\dfrac{52}{56}=\\dfrac{13}{14}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱이 짝수일 조건의 여사건이 모든 원소가 홀수인 경우임을 이용해 간단히 구하는 기본 문항이다",
    "level": "중",
    "primaryMethod": "전체 8C3=56에서 모두 홀수인 부분집합 4C3=4를 여사건으로 빼 13/14를 구한다",
    "decisiveStep": "곱이 짝수인 사건의 여사건이 세 수 모두 홀수임을 판별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "곱이 짝수가 될 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "부분집합 원소들의 곱이 짝수일 여사건 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "집합",
            "src": "stem"
          },
          {
            "term": "부분집합",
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
            "term": "여사건",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "짝수",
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_LINEAR_EQ_INTEGER_ROOT_CARDS",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "방정식의 해 조건과 확률"
    ],
    "content": "$1$부터 $6$까지의 자연수가 하나씩 적힌 $6$장의 카드에서 복원 없이 순서대로 $2$장의 카드를 꺼낼 때, 꺼낸 순서대로 카드에 적힌 수를 $a, b$라 하자. 일차방정식 $ax-2b=0$의 해가 정수일 확률은? [4점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{7}{15}$",
      "$\\dfrac{8}{15}$",
      "$\\dfrac{3}{5}$"
    ],
    "answer": "③",
    "solution": "전체 경우의 수는 $6\\times 5=30$이다. 해 $x=\\dfrac{2b}{a}$가 정수이려면 $a$가 $2b$의 약수($a\\ne b$)여야 한다.\n\n\n* $a=1$: $b\\in\\{2,3,4,5,6\\}$ ($5$가지)\n* $a=2$: $b\\in\\{1,3,4,5,6\\}$ ($5$가지)\n* $a=3$: $b\\in\\{6\\}$ ($1$가지)\n* $a=4$: $b\\in\\{2,6\\}$ ($2$가지)\n* $a=5$: 없음 ($0$가지)\n* $a=6$: $b\\in\\{3\\}$ ($1$가지) 합계 $14$가지이므로 구하는 확률은 $\\dfrac{14}{30}=\\dfrac{7}{15}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "해 x=2b/a가 정수가 되는 조건을 a=1부터 6까지 나누어 비복원 순서쌍을 빠짐없이 세어야 하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "x=2b/a가 정수가 되는 비복원 순서쌍 (a,b) 14개를 a=1..6별로 세어 14/30=7/15를 구한다",
    "decisiveStep": "비복원 조건 a!=b 하에 a가 2b의 약수인 순서쌍 계수",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "방정식의 해 조건과 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "비복원 추출 두 수로 만든 일차방정식이 정수해를 가질 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "일차방정식",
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
          }
        ],
        "condition": [
          {
            "term": "정수",
            "src": "stem"
          },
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_TWO_CLASSES_SAME_GROUP_PROB_PROD",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "확률 조건으로 미지 인원 구하기"
    ],
    "content": "$1$반과 $2$반 학생으로만 구성된 어느 동아리 회원 $9$명 중에서 대표 $2$명을 동시에 뽑을 때, 같은 반 학생이 뽑힐 확률이 $\\dfrac{4}{9}$이다. 이 동아리 회원 중 $1$반과 $2$반 학생 수의 곱은? [4점]",
    "choices": [
      "$18$",
      "$20$",
      "$14$",
      "$22$",
      "$24$"
    ],
    "answer": "②",
    "solution": "$1$반 학생 수를 $x$, $2$반 학생 수를 $9-x$라 하자. 전체 경우의 수는 ${}_9\\mathrm{C}_2=36$이고 같은 반 학생 $2$명이 뽑히는 경우의 수는 $36\\times\\dfrac{4}{9}=16$이다. 따라서 ${}_x\\mathrm{C}2+{}{9-x}\\mathrm{C}_2=16$에서 $$\\dfrac{x(x-1)+(9-x)(8-x)}{2}=16 \\implies 2x^2-18x+72=32 \\implies x^2-9x+20=0$$ 이므로 $(x-4)(x-5)=0$에서 두 반의 학생 수는 $4$명과 $5$명이다. 따라서 학생 수의 곱은 $4\\times 5=20$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "같은 반이 뽑히는 경우의 수를 조합의 합으로 세워 이차방정식을 푸는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "xC2+(9-x)C2=16 방정식 x^2-9x+20=0에서 두 반 인원 4, 5를 구해 곱 20을 계산한다",
    "decisiveStep": "같은 반 확률 4/9를 이용해 조합 합 xC2+(9-x)C2=16 입식",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "확률 조건으로 미지 인원 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "같은 반 대표 2명이 뽑힐 확률로 두 반 인원수의 곱 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q09",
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
            "term": "곱",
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
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_URN_TWO_BLUE_SOLVE_N",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "확률로 주머니 공 개수 구하기"
    ],
    "content": "주머니 속에 모양과 크기가 같은 $n$개의 빨간 공과 $5$개의 파란 공이 들어 있다. 이 주머니에서 임의로 $2$개의 공을 동시에 꺼낼 때, $2$개 모두 파란 공일 확률이 $\\dfrac{2}{9}$이다. 자연수 $n$의 값은? [4점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "전체 공의 개수는 $n+5$개이므로 $$\\dfrac{{}_5\\mathrm{C}2}{{}{n+5}\\mathrm{C}_2}=\\dfrac{20}{(n+5)(n+4)}=\\dfrac{2}{9} \\implies (n+5)(n+4)=90=10\\times 9$$ 이다. 따라서 $n=5$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합 비율 방정식을 이차방정식 (n+5)(n+4)=90으로 정리해 자연수 n을 구하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "조합 비율 5C2/(n+5)C2=2/9에서 (n+5)(n+4)=90을 풀어 n=5를 구한다",
    "decisiveStep": "연속 두 자연수의 곱 (n+5)(n+4)=90 풀이",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "확률로 주머니 공 개수 구하기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "두 공 모두 같은 색일 확률로부터 미지 공 개수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q10",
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
            "term": "방정식",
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
    "conceptClusterKey": "CC_FUNCTION_PRODUCT_ORDER_COND_PROB",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "함수 조건의 조건부확률"
    ],
    "content": "집합 $X=\\{1, 2, 3, 4, 5\\}$에 대하여 $X$에서 $X$로의 함수 중에서 임의로 뽑은 함수 $f$가 $f(1)f(2)=3$일 때, $f(2)<f(3)<f(4)$일 확률은? [4점]",
    "choices": [
      "$\\dfrac{6}{50}$",
      "$\\dfrac{4}{25}$",
      "$\\dfrac{7}{50}$",
      "$\\dfrac{9}{50}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "③",
    "solution": "$f(1)f(2)=3$인 경우는 $(f(1), f(2))=(1, 3)$ 또는 $(3, 1)$이고 $f(3), f(4), f(5)$는 각각 $5$가지씩이므로 조건을 만족하는 함수는 $2\\times 5^3=250$개이다. 이 중 $f(2)<f(3)<f(4)$를 만족하는 경우는\n\n\n* $f(2)=3$ ($f(1)=1$): $f(3)<f(4)$를 ${4, 5}$에서 고르는 ${}_2\\mathrm{C}_2=1$가지, $f(5)$는 $5$가지 $\\implies 5$개\n* $f(2)=1$ ($f(1)=3$): $f(3)<f(4)$를 ${2, 3, 4, 5}$에서 고르는 ${}_4\\mathrm{C}_2=6$가지, $f(5)$는 $5$가지 $\\implies 30$개 따라서 구하는 확률은 $\\dfrac{35}{250}=\\dfrac{7}{50}$이다. 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "f(1)f(2)=3을 만족하는 두 가지 f(2) 값별로 f(3)<f(4)의 선택 개수를 나누어 세어야 하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "f(1)f(2)=3인 250개 함수 중 f(2)=3(5개)과 f(2)=1(30개)의 f(2)<f(3)<f(4) 경우를 세어 7/50을 구한다",
    "decisiveStep": "f(2) 값(1 또는 3)에 따라 f(3)<f(4) 선택 조합이 4C2와 2C2로 갈림을 분류",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "함수 조건의 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "함숫값 곱 조건이 주어졌을 때 대소 관계 조건을 만족할 조건부확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q11",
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_DAY_MARKOV_WEATHER_PROB",
    "category": "조건부확률 > 확률의 곱셈정리",
    "tags": [
      "확률",
      "조건부확률",
      "확률의 곱셈정리",
      "이틀 뒤 날씨 확률"
    ],
    "content": "어느 지역의 장마철 날씨를 조사한 결과, 비가 온 날의 다음 날에 비가 올 확률은 $0.6$이고 비가 오지 않은 날의 다음 날에 비가 올 확률은 $0.3$이었다. 다음 날의 강수 확률은 그 직전 날의 강수 여부에만 의존한다고 하자. 장마철의 어느 월요일에 비가 왔을 때, 수요일에 비가 오지 않을 확률은? [4점]",
    "choices": [
      "$0.50$",
      "$0.52$",
      "$0.51$",
      "$0.53$",
      "$0.54$"
    ],
    "answer": "②",
    "solution": "월요일에 비가 왔으므로 화요일과 수요일의 날씨를 나누면\n\n\n* (화: 비, 수: 비 안 옴): $0.6\\times 0.4=0.24$\n* (화: 비 안 옴, 수: 비 안 옴): $0.4\\times 0.7=0.28$ 따라서 수요일에 비가 오지 않을 확률은 $0.24+0.28=0.52$이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 곱셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "화요일에 비가 오는 경우와 오지 않는 경우 두 경로로 나누어 확률을 곱하고 더하는 표준 문항이다",
    "level": "중",
    "primaryMethod": "화요일 강수 여부에 따라 (비→맑음 0.6×0.4)와 (맑음→맑음 0.4×0.7)을 합산해 0.52를 구한다",
    "decisiveStep": "중간 시점(화요일) 상태별 전확률 분기 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "확률의 곱셈정리",
      "l4": "이틀 뒤 날씨 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "전날 날씨에 따른 다음 날 날씨 확률로 이틀 뒤 확률 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q12",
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
            "term": "전확률",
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_SERIES_TIED_1_1_WIN_PROB",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "7전 4선승제 우승 확률"
    ],
    "content": "$7$번의 경기 중 $4$번을 먼저 이기는 팀이 우승하는 시리즈에 A, B 두 팀이 출전하였다. B팀이 A팀을 이길 확률은 $\\dfrac{1}{4}$이고 각 경기의 승패는 서로 독립이며 비기는 경우는 없다. A팀과 B팀이 각각 $1$번씩 이겼을 때, B팀이 최종 우승할 확률이 $\\dfrac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [4점]",
    "choices": [
      "$565$",
      "$563$",
      "$567$",
      "$569$",
      "$571$"
    ],
    "answer": "①",
    "solution": "남은 경기에서 B팀이 A팀보다 먼저 $3$승을 거두어야 한다. ($P(B)=\\dfrac{1}{4}$, $P(A)=\\dfrac{3}{4}$)\n\n\n* 추가 $3$경기 만에 B 우승: $\\left(\\dfrac{1}{4}\\right)^3=\\dfrac{1}{64}=\\dfrac{8}{512}$\n* 추가 $4$경기 만에 B 우승: ${}_3\\mathrm{C}_2\\left(\\dfrac{1}{4}\\right)^2\\left(\\dfrac{3}{4}\\right)\\cdot\\dfrac{1}{4}=\\dfrac{9}{256}=\\dfrac{18}{512}$\n* 추가 $5$경기 만에 B 우승: ${}_4\\mathrm{C}_2\\left(\\dfrac{1}{4}\\right)^2\\left(\\dfrac{3}{4}\\right)^2\\cdot\\dfrac{1}{4}=\\dfrac{54}{1024}=\\dfrac{27}{512}$ 합하면 $\\dfrac{8+18+27}{512}=\\dfrac{53}{512}$이므로 $p+q=512+53=565$이다. 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남은 3승 달성 경로를 추가 3경기·4경기·5경기 종료로 나누어 각각 독립시행 확률을 계산해 합산해야 하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "1승 1패 이후 B팀이 3, 4, 5경기 만에 3승을 선취할 독립시행 확률을 합해 53/512를 구한다",
    "decisiveStep": "마지막 경기를 B 승으로 고정한 추가 3·4·5경기 종료 케이스 분류",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "7전 4선승제 우승 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "1승 1패 상황에서 B팀이 4선승을 먼저 달성할 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q13",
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
            "term": "값",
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
        "condition": [
          {
            "term": "서로소",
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_COIN_HEADS_GE_TAILS_PROB",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "동전 앞뒤 횟수 비교 확률"
    ],
    "content": "한 개의 동전을 $4$번 던질 때, 앞면이 나오는 횟수가 뒷면이 나오는 횟수보다 크거나 같을 확률은? [4점]",
    "choices": [
      "$\\dfrac{5}{16}$",
      "$\\dfrac{7}{16}$",
      "$\\dfrac{9}{16}$",
      "$\\dfrac{13}{16}$",
      "$\\dfrac{11}{16}$"
    ],
    "answer": "⑤",
    "solution": "앞면이 나오는 횟수가 $2, 3, 4$번인 경우이므로 구하는 확률은 $${}_4\\mathrm{C}_2\\left(\\dfrac{1}{2}\\right)^4 + {}_4\\mathrm{C}_3\\left(\\dfrac{1}{2}\\right)^4 + {}_4\\mathrm{C}_4\\left(\\dfrac{1}{2}\\right)^4 = \\dfrac{6+4+1}{16}=\\dfrac{11}{16}$$ 이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "앞면 횟수가 2 이상인 세 경우의 이항계수를 합해 2^4으로 나누는 기본 문항이다",
    "level": "중",
    "primaryMethod": "4회 시행 중 앞면이 2, 3, 4회 나오는 독립시행 확률 합 (6+4+1)/16=11/16을 구한다",
    "decisiveStep": "앞면 >= 뒷면 조건을 앞면 횟수 >= 2로 환산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "동전 앞뒤 횟수 비교 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "동전 반복 시행에서 앞면 횟수가 뒷면 이상일 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q14",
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_PROB_DEFINITIONS_MULTI_CHECK",
    "category": "확률의 뜻과 활용 > 확률의 뜻과 기본 성질",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 뜻과 기본 성질",
      "확률과 독립시행 개념 참거짓"
    ],
    "content": "다음 <보기>의 설명 중 옳은 것의 개수는? [4점]\n< 보 기 >\nㄱ. 표본공간 $S$의 각 근원사건이 일어날 가능성이 같을 때, 사건 $A$의 수학적 확률은 $P(A)=\\dfrac{n(A)}{n(S)}$이다.\nㄴ. 한 개의 주사위를 $n$번 던져 $1$의 눈이 나온 횟수를 $r_n$이라 하면 $n$이 한없이 커질 때, 상대도수 $\\dfrac{r_n}{n}$은 $\\dfrac{1}{6}$에 가까워진다.\nㄷ. 임의의 두 사건 $A, B$에 대하여 $P(A)=P(A\\cap B)+P(A\\cap B^c)$가 성립한다.\nㄹ. 임의의 두 사건 $A, B$에 대하여 $P(A\\cup B)=P(A)+P(B)$가 성립한다.\nㅁ. 당첨 제비 $3$개가 포함된 $15$개의 제비에서 임의로 $1$개씩 $3$번 복원 없이 뽑는 시행은 독립시행이다.",
    "choices": [
      "$2$",
      "$3$",
      "$1$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "ㄱ. 수학적 확률의 정의이다. (참) ㄴ. 통계적 확률의 큰수의 법칙 성질이다. (참) ㄷ. $A=(A\\cap B)\\cup(A\\cap B^c)$이고 두 사건은 배반이므로 성립한다. (참) ㄹ. $A, B$가 배반사건일 때만 성립한다. (거짓) ㅁ. 비복원 추출은 앞의 결과가 다음 확률에 영향을 주므로 독립시행이 아니다. (거짓) 따라서 옳은 것은 ㄱ, ㄴ, ㄷ의 $3$개이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 뜻과 기본 성질 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수학적 확률, 통계적 확률, 사건 분할, 덧셈정리, 독립시행의 5가지 기본 개념을 빠짐없이 판별하는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "수학적·통계적 확률 정의(ㄱ,ㄴ 참), 전확률 분할(ㄷ 참), 배반·비복원 조건 오류(ㄹ,ㅁ 거짓)로 3개를 판정한다",
    "decisiveStep": "수학적 확률의 근원사건 동등성 조건과 비복원 추출의 종속성 판별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 뜻과 기본 성질",
      "l4": "확률과 독립시행 개념 참거짓"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "확률의 정의, 덧셈정리, 독립시행 개념에 대한 종합 진위 판정"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q15",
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
          },
          {
            "term": "수학적확률",
            "src": "stem"
          },
          {
            "term": "통계적확률",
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
            "term": "정의",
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
    "points": 4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_COMPLEMENT_INDEPENDENCE_PROOF",
    "category": "조건부확률 > 사건의 독립과 종속",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립과 종속",
      "여사건의 독립성 증명 빈칸"
    ],
    "content": "다음은 두 사건 $A, B$가 서로 독립이면 두 사건 $A, B^c$도 서로 독립임을 증명하는 과정이다. ①~⑤에 들어갈 내용으로 옳지 않은 것은? (단, $0<P(B)<1$) [4점]\n< 증 명 >\n$A=(A\\cap B)\\cup(A\\cap B^c)$이고 $(A\\cap B)\\cap(A\\cap B^c)=\\varnothing$이므로\n$P(A)=P(A\\cap B)+$ ①\n두 사건 $A, B$가 서로 독립이므로 $P(A\\cap B)=$ ②이다.\n따라서 $P(A\\cap B^c)=P(A)-$ ③ $=P(A)(1-P(B))=$ ④이다.\n그러므로 $P(A\\cap B^c)=$ ⑤이므로 두 사건 $A, B^c$는 서로 독립이다.",
    "choices": [
      "$P(A\\cap B^c)$",
      "$P(A)P(B)$",
      "$P(A)P(B)$",
      "$P(A^c)P(B^c)$",
      "$P(A)P(B^c)$"
    ],
    "answer": "④",
    "solution": "① $P(A\\cap B^c)$, ② $P(A)P(B)$, ③ $P(A)P(B)$가 맞고, $P(A)(1-P(B))=P(A)P(B^c)$이므로 ④에 들어갈 알맞은 식은 $P(A^c)P(B^c)$가 아니라 $P(A)P(B^c)$이다. 따라서 옳지 않은 것은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립과 종속 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "독립사건 여사건 증명의 각 등식 단계를 따라가며 잘못된 식을 찾는 중위권 개념 문항이다",
    "level": "상",
    "primaryMethod": "P(A∩B^c)=P(A)-P(A)P(B)=P(A)P(B^c) 전개 과정에서 ④의 잘못된 식 P(A^c)P(B^c)를 가려낸다",
    "decisiveStep": "P(A)(1-P(B))를 P(A)P(B^c)로 바르게 변형하는 단계 검증",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립과 종속",
      "l4": "여사건의 독립성 증명 빈칸"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "독립사건과 여사건의 독립성 증명 과정 빈칸 판별"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "독립사건",
            "src": "stem"
          },
          {
            "term": "여사건",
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
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_TRIANGLE_MOD3_REPEATED_TRIAL",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "정삼각형 꼭짓점 이동과 독립시행"
    ],
    "content": "한 변의 길이가 $1$이고 꼭짓점이 시계 반대 방향으로 $\\mathrm{A,B,C}$ 순서인 정삼각형의 꼭짓점 $\\mathrm{A}$에서 출발하여 변을 따라 움직이는 점 $\\mathrm{P}$가 있다. 서로 다른 $2$개의 주사위를 동시에 던질 때마다 다음 규칙에 따라 점 $\\mathrm{P}$를 이동시킬 때, $3$번 던진 후 점 $\\mathrm{P}$가 점 $\\mathrm{A}$ 또는 점 $\\mathrm{C}$에 위치할 확률은? [5점]\n(가) 나오는 두 눈의 수의 곱이 짝수이면 시계 반대 방향으로 $1$만큼 움직인다.\n(나) 나오는 두 눈의 수의 곱이 홀수이면 시계 방향으로 $1$만큼 움직인다.",
    "choices": [
      "$\\dfrac{9}{64}$",
      "$\\dfrac{15}{64}$",
      "$\\dfrac{27}{64}$",
      "$\\dfrac{49}{64}$",
      "$\\dfrac{37}{64}$"
    ],
    "answer": "⑤",
    "solution": "두 주사위 눈의 곱이 홀수일 확률은 $\\dfrac{3}{6}\\times\\dfrac{3}{6}=\\dfrac{1}{4}$, 짝수일 확률은 $\\dfrac{3}{4}$이다. $3$번 중 시계 반대 방향($+1$) 이동 횟수를 $k$ ($0\\le k\\le 3$)라 하면 순이동은 $k-(3-k)=2k-3$이다. $\\mathrm{A}=0, \\mathrm{B}=1, \\mathrm{C}=2$ (시계 반대 방향)라 할 때 점 $\\mathrm{B}$에 도착할 조건은 $2k-3\\equiv 1\\pmod 3$, 즉 $2k\\equiv 1\\pmod 3$이므로 $k=2$뿐이다. $P(k=2)={}_3\\mathrm{C}_2\\left(\\dfrac{3}{4}\\right)^2\\left(\\dfrac{1}{4}\\right)=\\dfrac{27}{64}$이므로, 점 $\\mathrm{A}$ 또는 $\\mathrm{C}$에 위치할 확률은 여사건에 의해 $1-\\dfrac{27}{64}=\\dfrac{37}{64}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "한 변의 길이가 1인 정삼각형 ABC와 꼭짓점 A에서 변을 따라 움직이는 점 P 도형이 필요하다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q17"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "PLANE_FIGURE_v1",
        "sourceQid": "Q17"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 주사위 곱의 짝수·홀수 확률 3/4, 1/4을 구하고 3주기 순이동 합동식으로 여사건(점 B)만 제외해 계산하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "순이동 2k-3 ≡ 1 (mod 3)에서 점 B 도착이 k=2뿐임을 구해 여사건 1-27/64=37/64를 계산한다",
    "decisiveStep": "점 A 또는 C 도착의 여사건인 점 B 도착 횟수 k=2 판별",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "정삼각형 꼭짓점 이동과 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "정삼각형 둘레를 두 주사위 곱의 홀짝에 따라 이동하는 독립시행 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "정삼각형",
            "src": "stem"
          },
          {
            "term": "주사위",
            "src": "stem"
          },
          {
            "term": "꼭짓점",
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
          }
        ],
        "condition": [
          {
            "term": "짝수",
            "src": "stem"
          },
          {
            "term": "홀수",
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_TWO_DEPTS_FEMALE_COUNT_COND",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "비율과 인원수 조건부확률"
    ],
    "content": "어느 회사의 전체 직원은 $200$명이고 모든 직원은 두 부서 A, B 중 한 부서에 속해 있다. A부서는 전체 직원의 $35\\%$, B부서는 전체 직원의 $65\\%$로 구성되어 있고, A부서 직원의 $60\\%$가 여성이다. 회사 전체 직원 중 임의로 택한 $1$명이 B부서 직원일 때, 남성일 확률이 $0.4$이다. 이 회사의 전체 직원 중 여성은 몇 명인가? [5점]",
    "choices": [
      "$116$",
      "$120$",
      "$118$",
      "$122$",
      "$124$"
    ],
    "answer": "②",
    "solution": "A부서 직원은 $200\\times 0.35=70$명이고 그중 여성은 $70\\times 0.60=42$명이다. B부서 직원은 $200\\times 0.65=130$명이고 B부서 내 여성 비율은 $1-0.4=0.6$이므로 B부서 여성은 $130\\times 0.60=78$명이다. 따라서 전체 여성 직원은 $42+78=120$명이다. 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부서별 인원과 조건부확률의 여사건 비율을 차례로 곱해 전체 여성 인원을 구하는 표준 문장제 문항이다",
    "level": "중",
    "primaryMethod": "A부서 여성 70×0.6=42명과 B부서 여성 130×(1-0.4)=78명을 더해 총 120명을 구한다",
    "decisiveStep": "조건부확률 P(남성|B)=0.4의 여사건 P(여성|B)=0.6 활용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "비율과 인원수 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "부서별 비율과 조건부확률로부터 전체 특정 성별 인원수 구하기"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "확률",
            "src": "stem"
          },
          {
            "term": "조건부확률",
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
            "term": "여사건",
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
    "hold": ""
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
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_ADDITION",
    "conceptClusterKey": "CC_POWER_UNITS_DIGIT_PERIOD_PROB",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "일의 자리 주기성과 여사건 확률"
    ],
    "content": "자연수 전체의 집합을 정의역으로 하는 함수 $f$를 $f(x)=(7^x\\text{의 일의 자리의 수})$라 하자. $1$부터 $10$까지의 자연수가 하나씩 적힌 $10$장의 카드 중에서 임의로 $2$장의 카드를 동시에 뽑을 때, 카드에 적힌 두 수를 $a, b$라 하자. $f(a)\\ne f(b)$일 확률은? [5점]",
    "choices": [
      "$\\dfrac{34}{45}$",
      "$\\dfrac{7}{9}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{38}{45}$",
      "$\\dfrac{37}{45}$"
    ],
    "answer": "⑤",
    "solution": "$7^x$의 일의 자리 숫자는 $7, 9, 3, 1$이 주기 $4$로 반복된다. $1$부터 $10$까지의 자연수에서 $f(x)$의 값별 개수는\n\n\n* $7$ ($x=1, 5, 9$): $3$개\n* $9$ ($x=2, 6, 10$): $3$개\n* $3$ ($x=3, 7$): $2$개\n* $1$ ($x=4, 8$): $2$개 전체 경우의 수는 ${}_{10}\\mathrm{C}_2=45$이고, $f(a)=f(b)$인 경우의 수는 ${}_3\\mathrm{C}_2+{}_3\\mathrm{C}_2+{}_2\\mathrm{C}_2+{}_2\\mathrm{C}_2=3+3+1+1=8$이다. 따라서 $f(a)\\ne f(b)$일 확률은 여사건에 의해 $1-\\dfrac{8}{45}=\\dfrac{37}{45}$이다. 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 덧셈정리 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7의 거듭제곱 일의 자리 4주기로 각 값의 빈도를 분류하고 여사건으로 같은 값이 뽑힐 확률을 빼는 중위권 문항이다",
    "level": "중",
    "primaryMethod": "7^x의 일의 자리 4주기(7,9,3,1)의 빈도 3,3,2,2로 f(a)=f(b)인 8가지를 여사건에서 빼 37/45를 구한다",
    "decisiveStep": "주기 4인 일의 자리 분포 (3,3,2,2) 파악 후 여사건 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 덧셈정리",
      "l4": "일의 자리 주기성과 여사건 확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_EVENT_RELATION_COMPLEMENT_ADDITION",
      "why": "거듭제곱 일의 자리의 주기성을 이용한 함숫값 불일치 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem"
          },
          {
            "term": "함수",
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
    "id": 20,
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-03",
    "subUnitKey": "H15-PS-03-PROBABILITY_BASIC",
    "conceptClusterKey": "CC_THREE_DICE_RANGE_GE_MEDIAN",
    "category": "확률의 뜻과 활용 > 수학적 확률",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "수학적 확률",
      "최댓값·최솟값 차와 나머지 수 부등식"
    ],
    "content": "한 개의 주사위를 $3$번 던져서 나오는 눈의 수를 순서대로 $a, b, c$라 하자. 나올 수 있는 모든 순서쌍 $(a, b, c)$ 중 임의로 하나를 택할 때, $a, b, c$ 중 가장 큰 수와 가장 작은 수의 차보다 나머지 하나의 수가 작거나 같을 확률이 $\\dfrac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.) [5점]",
    "choices": [
      "$103$",
      "$105$",
      "$109$",
      "$107$",
      "$111$"
    ],
    "answer": "④",
    "solution": "세 수 $a, b, c$를 크기 순으로 나열한 것을 $x\\le y\\le z$라 하면 조건은 $z-x\\ge y$, 즉 $x+y\\le z$이다. $z$의 값($1\\le z\\le 6$)에 따라 $x+y\\le z$인 $(x, y, z)$의 순서쌍 개수를 세자.\n\n\n* $z=1$: 불가 ($0$개)\n* $z=2$: $(1,1,2)\\times 3$ $\\implies 3$가지\n* $z=3$: $(1,1,3)\\times 3$, $(1,2,3)\\times 6$ $\\implies 9$가지\n* $z=4$: $(1,1,4)\\times 3$, $(1,2,4)\\times 6$, $(1,3,4)\\times 6$, $(2,2,4)\\times 3$ $\\implies 18$가지\n* $z=5$: $(1,1,5)\\times 3$, $(1,2,5)\\times 6$, $(1,3,5)\\times 6$, $(1,4,5)\\times 6$, $(2,2,5)\\times 3$, $(2,3,5)\\times 6$ $\\implies 30$가지\n* $z=6$: $(1,1,6)\\times 3$, $(1,2,6)\\times 6$, $(1,3,6)\\times 6$, $(1,4,6)\\times 6$, $(1,5,6)\\times 6$, $(2,2,6)\\times 3$, $(2,3,6)\\times 6$, $(2,4,6)\\times 6$, $(3,3,6)\\times 3$ $\\implies 45$가지 합계 $3+9+18+30+45=105$가지이므로 구하는 확률은 $\\dfrac{105}{216}=\\dfrac{35}{72}$이고, $p+q=72+35=107$이다. 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수학적 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 수의 크기 순서대로 부등식 x+y<=z를 세우고 z 값에 따라 같은 수·다른 수 배열 개수를 모두 합산해야 하는 중상 난도 문항이다",
    "level": "상",
    "primaryMethod": "세 눈을 x<=y<=z로 정렬해 조건 z-x>=y를 x+y<=z로 바꾸고 z=2..6별 순서쌍 105개를 세어 35/72를 구한다",
    "decisiveStep": "조건 z-x>=y를 x+y<=z로 변환 후 z별 배열 수 계수",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "수학적 확률",
      "l4": "최댓값·최솟값 차와 나머지 수 부등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "주사위 3개 눈에서 최댓값-최솟값과 중앙값의 부등식 조건 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q20",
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
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "순열",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "서로소",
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
  },
  {
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-INDEPENDENCE",
    "conceptClusterKey": "CC_INTERVAL_EVENT_INDEPENDENCE_SUM",
    "category": "조건부확률 > 사건의 독립과 종속",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립과 종속",
      "부분집합 이동 사건과 독립 조건"
    ],
    "content": "[서술형 1] 표본공간 $S=\\{1, 2, 3, \\cdots, 12\\}$에서 각 근원사건이 일어날 확률은 같다. $S$의 부분집합인 두 사건 $A_n=\\{n,n+1,n+2\\}$ ($1\\le n\\le 10$)와 $B=\\{1, 4, 9, 12\\}$가 서로 독립이 되도록 하는 모든 자연수 $n$의 값의 합을 구하시오. [4점]",
    "choices": [],
    "answer": "$44$",
    "solution": "$P(A_n)=\\dfrac{3}{12}=\\dfrac{1}{4}$, $P(B)=\\dfrac{4}{12}=\\dfrac{1}{3}$이므로 독립이 되려면 $P(A_n\\cap B)=\\dfrac{1}{4}\\cdot\\dfrac{1}{3}=\\dfrac{1}{12}$, 즉 $n(A_n\\cap B)=1$이어야 한다. $1\\le n\\le 10$에 대하여 $n(A_n\\cap B)=1$인 경우는 $n=1, 2, 3, 4, 7, 8, 9, 10$ ($n=5, 6$일 때는 교집합이 공집합)이다. 따라서 모든 자연수 $n$의 값의 합은 $1+2+3+4+7+8+9+10=44$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사건의 독립과 종속 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 사건의 독립 조건을 교집합 원소 개수 n(An∩B)=1로 바꾸고 1<=n<=10에서 성립하는 n을 모두 찾아 합산해야 하는 중상 난도 서술형 문항이다",
    "level": "상",
    "primaryMethod": "P(An)P(B)=1/12에서 교집합 원소 수 n(An∩B)=1 조건을 구해 n=5, 6을 제외한 합 44를 계산한다",
    "decisiveStep": "독립 조건 P(An∩B)=1/12를 원소 개수 1개로 환산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "사건의 독립과 종속",
      "l4": "부분집합 이동 사건과 독립 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_EVENT_INDEPENDENCE",
      "templateKey": "TPL_EVENT_INDEPENDENCE_JUDGMENT",
      "why": "연속된 3개 자연수 사건이 주어진 사건과 독립이 되는 n의 합"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q21",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "표본공간",
            "src": "stem"
          },
          {
            "term": "부분집합",
            "src": "stem"
          },
          {
            "term": "사건",
            "src": "stem"
          },
          {
            "term": "독립사건",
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
            "term": "교집합",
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
    "points": 4,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_TWO_STAGE_ADMISSION_BINOMIAL",
    "category": "조건부확률 > 독립시행의 확률",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행의 확률",
      "2단계 합격 확률과 독립시행"
    ],
    "content": "[서술형 2] 어느 대학교는 수시모집과 정시모집으로 입학생을 선발하며, 수시모집에 합격한 학생은 정시모집에 지원할 수 없다. 한 학생이 수시모집에 합격할 확률은 $\\dfrac{1}{2}$이고, 수시모집에 불합격하여 정시모집에 지원한 학생이 정시모집에 합격할 조건부확률은 $\\dfrac{1}{4}$이다. $3$명의 학생이 모두 수시모집에 지원하고 불합격한 학생은 다시 정시모집에 지원할 때, $3$명 중 $2$명이 최종 합격할 확률을 구하시오. (단, 각 학생이 합격하는 사건은 서로 독립이다.) [4점]",
    "choices": [],
    "answer": "$\\dfrac{225}{512}$",
    "solution": "한 학생이 최종 합격할 확률 $p$는 수시 합격 확률과 수시 불합격 후 정시 합격 확률의 합이므로 $$p=\\dfrac{1}{2}+\\left(1-\\dfrac{1}{2}\\right)\\cdot\\dfrac{1}{4}=\\dfrac{1}{2}+\\dfrac{1}{8}=\\dfrac{5}{8}$$ 이다. $3$명 중 $2$명이 합격할 확률은 독립시행의 확률에 의해 $${}_3\\mathrm{C}_2\\left(\\dfrac{5}{8}\\right)^2\\left(\\dfrac{3}{8}\\right)=3\\times\\dfrac{25}{64}\\times\\dfrac{3}{8}=\\dfrac{225}{512}$$ 이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행의 확률 확률·통계 계산 중심 문항으로 별도 도형 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 전개 및 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1명의 최종 합격 확률을 수시와 재도전 정시의 배반합으로 구한 뒤 3명의 독립시행에 적용하는 표준 서술형 문항이다",
    "level": "중",
    "primaryMethod": "1인 최종 합격 확률 p=1/2+(1/2)(1/4)=5/8을 구한 뒤 3명 중 2명 합격 독립시행 확률 225/512를 계산한다",
    "decisiveStep": "수시·정시 2단계 합격 확률 p=5/8 산출 후 독립시행 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "독립시행의 확률",
      "l4": "2단계 합격 확률과 독립시행"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "2단계 전형 합격 확률을 구한 뒤 여러 명의 합격자 수 확률"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q22",
      "format": "서답형",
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
            "term": "전확률",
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
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONDITION",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CC_URN_TO_COIN_BAYES_COND_PROB",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "시행 분기와 베이즈 정리"
    ],
    "content": "[서술형 3] 그림과 같이 주머니에 $1, 2, 3, 4$의 숫자가 하나씩 적혀 있는 $4$개의 공이 들어 있다. 이 주머니에서 임의로 $2$개의 공을 동시에 꺼낼 때, 꺼낸 두 공에 적힌 수의 곱이 $3$의 배수이면 $1$개의 동전을 $2$번 던지고, $3$의 배수가 아니면 $1$개의 동전을 $3$번 던진다. 동전의 앞면이 $2$번 나왔을 때, 꺼낸 두 공에 적힌 수의 곱이 $3$의 배수일 확률을 구하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{2}{5}$",
    "solution": "주머니에서 $2$개의 공을 꺼내는 전체 경우의 수는 ${}_4\\mathrm{C}_2=6$이고, 곱이 $3$의 배수인 경우는 $3$이 포함된 ${1,3}, {2,3}, {3,4}$의 $3$가지이므로 확률은 $P(M)=\\dfrac{3}{6}=\\dfrac{1}{2}$, $P(M^c)=\\dfrac{1}{2}$이다. 동전의 앞면이 $2$번 나오는 사건을 $E$라 하면\n\n\n* $P(M\\cap E)=\\dfrac{1}{2}\\times\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{8}$\n* $P(M^c\\cap E)=\\dfrac{1}{2}\\times{}_3\\mathrm{C}_2\\left(\\dfrac{1}{2}\\right)^3=\\dfrac{3}{16}$ 따라서 구하는 조건부확률은 $$P(M|E)=\\dfrac{\\frac{1}{8}}{\\frac{1}{8}+\\frac{3}{16}}=\\dfrac{2}{2+3}=\\dfrac{2}{5}$$ 이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "1, 2, 3, 4의 숫자가 하나씩 적혀 있는 4개의 공이 들어 있는 주머니 도식 그림이 필요하다.",
      "constructionSpec": {
        "kind": "DIAGRAM_v1",
        "sourceQid": "Q23"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "DIAGRAM_v1",
        "sourceQid": "Q23"
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "1단계 조합 확률로 동전 던지기 횟수를 분기한 뒤 독립시행 확률을 구해 베이즈 조건부확률을 계산해야 하는 중상 난도 서술형 문항이다",
    "level": "상",
    "primaryMethod": "곱이 3의 배수일 확률 1/2에 따른 동전 2회(1/8)와 3회(3/16)의 앞면 2회 확률로 베이즈 조건부확률 2/5를 구한다",
    "decisiveStep": "1단계 추출 결과별 동전 시행 횟수 분기 후 베이즈 정리 적용",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "시행 분기와 베이즈 정리"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CONDITIONAL_PROBABILITY",
      "templateKey": "TPL_CONDITIONAL_PROBABILITY_DIRECT",
      "why": "공 추출 결과에 따라 동전 횟수가 달라지는 시행의 역조건부확률"
    },
    "crossConceptKeys": [
      "CC_INDEPENDENT_TRIAL"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q23",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "조건부확률",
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
            "term": "전확률",
            "src": "stem"
          },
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
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 6,
    "questionType": "서답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "CC_GAME_TABLE_OVERLAP_ROUND_COND_PROB",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "게임 규칙과 라운드 조건부확률"
    ],
    "content": "[서술형 4] 두 사람 $A, B$가 $2$행 $6$열로 이루어진 게임 표에 $O, X$를 그리는 게임을 한다. <게임 규칙>에 따라 게임을 하여 $A$가 이겼을 때, $3$라운드만 진행하고 게임이 끝났을 확률을 구하는 과정을 서술하시오. [6점]\n\n\n(1) 표에서 $A$는 $1$행 왼쪽 끝($1$번 칸)부터 오른쪽으로, $B$는 $2$행 오른쪽 끝($6$번 칸)부터 왼쪽으로 $O$ 또는 $X$를 채운다.\n(2) $A, B$는 $1$라운드부터 매 라운드마다 각자 공정한 동전 $1$개를 서로 독립적으로 던진다. 홀수 라운드에는 $O$만 채우고 짝수 라운드에는 $X$만 채운다. 이때 앞면이 나오면 $2$칸, 뒷면이 나오면 $1$칸만큼 채운다.\n(3) 특정 라운드에서 $1$행과 $2$행의 채워진 칸이 같은 열에서 수직으로 겹치면(즉, 두 사람이 채운 누적 칸 수의 합이 $7$ 이상이 되면) 그 라운드까지 채운 $1$행과 $2$행의 $O$의 개수를 세어 더 많은 쪽이 이기고, 같으면 비긴다.\n(4) 게임은 경우에 따라 최소 $2$라운드부터 최대 $4$라운드까지 진행된다.",
    "choices": [],
    "answer": "$\\dfrac{7}{9}$",
    "solution": "$r$라운드 후 $A, B$가 채운 누적 칸 수를 각각 $S_A, S_B$라 하면, 겹침 조건은 $S_A+S_B\\ge 7$이다. 매 라운드 $(A, B)$ 동전 결과 $4$가지 중 $A$가 이기는 경우를 라운드별로 세자.\n\n\n* $2$라운드 종료($S_A+S_B\\ge 7$): $O$는 $1$라운드에만 채우므로 $1$라운드가 $(2, 1)$이어야 하고, $2$라운드는 $(2, 2)$여야 $S_A+S_B=7\\ge 7$이 된다. 따라서 $1$가지(확률 $\\dfrac{1}{16}=\\dfrac{4}{64}$)이다.\n* $3$라운드 종료($2$라운드까지 $S_A+S_B\\le 6$, $3$라운드에서 $7$ 이상): · $1$라운드 $(2, 1)$: $2$라운드는 $(2, 1), (1, 2), (1, 1)$의 $3$가지이고, 각 경우 $3$라운드에서 $(2, 2), (2, 1), (1, 1)$일 때 $A$가 이기므로 $3\\times 3=9$가지이다. · $1$라운드 $(1, 1)$: $2$라운드가 $(2, 2), (2, 1), (1, 2), (1, 1)$일 때 모두 $3$라운드에서 $(2, 1)$이 나오면 누적 합이 $7$ 이상이고 $A$의 $O$가 $1$개 더 많아 이기므로 $4$가지이다. · $1$라운드 $(2, 2)$: $2$라운드가 $(1, 1)$이고 $3$라운드가 $(2, 1)$일 때 $1$가지이다. 따라서 $3$라운드 종료 $A$ 승리는 $9+4+1=14$가지(확률 $\\dfrac{14}{64}$)이다.\n* $4$라운드 종료: $3$라운드까지 $S_A+S_B\\le 6$이려면 $1, 2, 3$라운드가 모두 $(1, 1)$이어야 하므로 $O$의 개수가 같고, $4$라운드는 $X$만 채워 $A$가 이기는 경우는 없다. 따라서 구하는 조건부확률은 $\\dfrac{\\frac{14}{64}}{\\frac{4}{64}+\\frac{14}{64}}=\\dfrac{14}{18}=\\dfrac{7}{9}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "1행과 2행 각 6칸으로 이루어져 A와 B가 반대 방향에서 진행하는 게임 표 도식이 필요하다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q24"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 도식·확률분포 위치 설명은 발문 그림과 연동된다.",
      "constructionSpec": {
        "kind": "GRID_DIAGRAM_v1",
        "sourceQid": "Q24"
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매 라운드 4가지 동전 결과 조합에 따른 누적 칸 수 종료 조건과 홀수 라운드 O 개수 우위를 모두 추적해야 하는 최고난도 서술형 문항이다",
    "level": "상",
    "primaryMethod": "누적 칸 수 합 7 이상에서 종료되는 규칙을 분석해 2라운드(1/16)와 3라운드(14/64) A 승리 확률로 조건부확률 7/9를 구한다",
    "decisiveStep": "라운드별 누적 칸 수 합>=7 종료 조건과 홀수 라운드 O 개수 차 분리",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "조건부확률",
      "l3": "조건부확률",
      "l4": "게임 규칙과 라운드 조건부확률"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_REPEATED_TRIALS",
      "templateKey": "TPL_INDEPENDENT_TRIAL_PROBABILITY",
      "why": "동전 결과에 따른 표 채우기 게임에서 승리 시 종료 라운드 조건부확률"
    },
    "crossConceptKeys": [
      "CC_CONDITIONAL_PROBABILITY"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_효천고_1학기_기말_고2_확률과통계_유사_Q24",
      "format": "서답형",
      "slots": {
        "given": [
          {
            "term": "조건부확률",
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
    "hold": ""
  }
];
