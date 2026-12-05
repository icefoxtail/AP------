/* 2023학년도 금당고 고2 2학기 중간고사 확률과 통계 유사시험지 */
window.examTitle = "23_금당고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_금당고_2학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_금당고_2학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_금당고_2학기_중간_고2_확률과통계.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 18,
  "totalScore": 100.0,
  "generatedAt": "2026-11-24"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.2,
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
    "content": "두 사건 $A, B$에 대하여 $P(A)=\\dfrac{1}{3}$, $P(B)=\\dfrac{3}{4}$, $P(A\\cup B)=\\dfrac{5}{6}$일 때, $P(A\\cap B)$의 값은?",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{5}{12}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "확률의 덧셈정리에 의해\n$$P(A\\cap B)=P(A)+P(B)-P(A\\cup B)=\\frac{1}{3}+\\frac{3}{4}-\\frac{5}{6}=\\frac{4+9-10}{12}=\\frac{3}{12}=\\frac{1}{4}$$\n따라서 정답은 ②이다.",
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
    "difficultyReason": "확률의 덧셈정리 공식에 세 확률을 직접 대입해 교사건 확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "확률의 덧셈정리 P(A n B)=P(A)+P(B)-P(A U B)에 대입해 1/4 계산",
    "decisiveStep": "1/3+3/4-5/6 = 1/4 산출",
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
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q01",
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "중복·원순열"
    ],
    "content": "$7$명의 학생이 원탁에 둘러앉는 모든 경우의 수는?",
    "choices": [
      "$120$",
      "$240$",
      "$360$",
      "$720$",
      "$1440$"
    ],
    "answer": "④",
    "solution": "서로 다른 $7$명이 원탁에 둘러앉는 원순열의 수는 $(7-1)!=6!=720$이다.\n따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7명의 기본 원순열 공식 (n-1)!을 바로 적용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "원순열 공식 (7-1)!=6!=720 적용",
    "decisiveStep": "6!=720 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_CIRCULAR_ARRANGEMENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원",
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
            "term": "원순열",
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
    "points": 4.4,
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
    "content": "상자 안에 파란색 공 $5$개와 빨간색 공 $3$개가 들어 있다. 상자에서 임의로 공 $2$개를 동시에 택할 때, 적어도 $1$개는 파란색 공일 확률은?",
    "choices": [
      "$\\dfrac{25}{28}$",
      "$\\dfrac{23}{28}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{13}{14}$",
      "$\\dfrac{27}{28}$"
    ],
    "answer": "①",
    "solution": "전체 경우의 수는 ${}_8\\mathrm{C}_2=28$이고, $2$개 모두 빨간색 공일 경우의 수는 ${}_3\\mathrm{C}_2=3$이다.\n여사건의 확률을 이용하면 구하는 확률은 $1-\\dfrac{3}{28}=\\dfrac{25}{28}$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "적어도 하나 조건을 여사건 조합으로 간단히 처리하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "전체 8C2=28 중 모두 빨간 공 3C2=3을 여사건으로 빼서 25/28 산출",
    "decisiveStep": "1 - 3/28 = 25/28 계산",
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
    "crossConceptKeys": [
      "COUNTING"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPLEMENT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q03",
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
    "id": 4,
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "일렬 배열"
    ],
    "content": "모든 격자선이 도로인 가로 $5$칸, 세로 $2$칸 격자에서 $\\mathrm A$는 왼쪽 아래, $\\mathrm B$는 오른쪽 위 꼭짓점이다. $\\mathrm P$는 $\\mathrm A$에서 오른쪽으로 $3$칸, 위쪽으로 $1$칸에 있다. 이 도로망을 따라 $\\mathrm{A}$지점에서 출발하여 $\\mathrm{P}$지점을 거쳐 $\\mathrm{B}$지점까지 최단 거리로 가는 경우의 수는?",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "도로망은 가로 $5$칸, 세로 $2$칸이고 $\\mathrm{P}$는 $\\mathrm{A}$에서 오른쪽으로 $3$칸, 위쪽으로 $1$칸 떨어진 지점이다.\n$\\mathrm{A}\\to\\mathrm{P}$ 최단경로의 수는 $\\dfrac{4!}{3!1!}=4$이고, $\\mathrm{P}\\to\\mathrm{B}$ 최단경로의 수는 $\\dfrac{3!}{2!1!}=3$이다.\n따라서 곱의 법칙에 의해 구하는 경우의 수는 $4\\times 3=12$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "가로 5칸, 세로 2칸의 직사각형 격자 도로망. 왼쪽 아래 꼭짓점 A(0,0), 오른쪽 위 꼭짓점 B(5,2), 중간 지점 P(3,1) 표시",
      "constructionSpec": {
        "figureType": "grid_path",
        "description": "가로 5칸, 세로 2칸의 직사각형 격자 도로망. 왼쪽 아래 꼭짓점 A(0,0), 오른쪽 위 꼭짓점 B(5,2), 중간 지점 P(3,1) 표시",
        "grid": {
          "cols": 5,
          "rows": 2,
          "A": [
            0,
            0
          ],
          "P": [
            3,
            1
          ],
          "B": [
            5,
            2
          ]
        },
        "sourceQid": "Q04"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 확률분포 곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "grid_path",
        "description": "가로 5칸, 세로 2칸의 직사각형 격자 도로망. 왼쪽 아래 꼭짓점 A(0,0), 오른쪽 위 꼭짓점 B(5,2), 중간 지점 P(3,1) 표시",
        "grid": {
          "cols": 5,
          "rows": 2,
          "A": [
            0,
            0
          ],
          "P": [
            3,
            1
          ],
          "B": [
            5,
            2
          ]
        },
        "sourceQid": "Q04"
      }
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "경유지 P를 지나는 직사각형 격자 최단경로 수를 같은 것이 있는 순열과 곱의 법칙으로 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "5x2 격자에서 A->P(4!/3!=4)와 P->B(3!/2!=3)를 곱의 법칙으로 곱해 12 계산",
    "decisiveStep": "4 * 3 = 12 산출",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순열 > 일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SHORTEST_PATH"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "격자점",
            "src": "stem"
          },
          {
            "term": "점",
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
            "term": "최단경로",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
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
    "points": 4.8,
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
    "content": "순천금당고등학교 매점을 이용하는 고객 중에서 $\\dfrac{2}{5}$는 $2$학년 학생이고, $\\dfrac{1}{2}$은 매점에서 빵을 구입하는 학생이며, $\\dfrac{7}{10}$은 $2$학년 학생이거나 매점에서 빵을 구입하는 학생이라고 한다. 매점을 이용하는 고객 중에서 임의로 한 명을 택할 때, 그 사람이 $2$학년 학생이고 빵을 구입했을 확률은?",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{3}{20}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{5}$"
    ],
    "answer": "⑤",
    "solution": "$2$학년 학생인 사건을 $A$, 빵을 구입하는 사건을 $B$라 하면\n$$P(A\\cap B)=P(A)+P(B)-P(A\\cup B)=\\frac{2}{5}+\\frac{1}{2}-\\frac{7}{10}=\\frac{4+5-7}{10}=\\frac{2}{10}=\\frac{1}{5}$$\n따라서 정답은 ⑤이다.",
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
    "difficultyReason": "실생활 문장에서 두 사건과 합사건 확률을 추출해 교사건 확률을 구하는 기초 문항이다.",
    "level": "중",
    "primaryMethod": "문장제 사건에 확률의 덧셈정리 2/5+1/2-7/10=1/5 적용",
    "decisiveStep": "(4+5-7)/10 = 1/5 계산",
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
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q05",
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
    "points": 4.8,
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
    "content": "두 집합 $X=\\{a, b, c\\}$, $Y=\\{1, 2, 3, 4, 5, 6\\}$에 대하여 $X$에서 $Y$로의 함수 중에서 임의로 하나를 택할 때, 그 함수가 일대일함수일 확률은?",
    "choices": [
      "$\\dfrac{4}{9}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{7}{9}$",
      "$\\dfrac{8}{9}$"
    ],
    "answer": "②",
    "solution": "$X$에서 $Y$로의 전체 함수의 개수는 $6^3=216$이고, 일대일함수의 개수는 ${}_6\\mathrm{P}_3=6\\times 5\\times 4=120$이다.\n따라서 구하는 확률은 $\\dfrac{120}{216}=\\dfrac{5}{9}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "함수의 개수(중복순열)와 일대일함수 개수(순열)의 비로 확률을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "전체 함수 6^3=216 중 일대일함수 6P3=120의 비 5/9 계산",
    "decisiveStep": "120/216 = 5/9 약분",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q06",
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
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복순열",
            "src": "stem"
          },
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
    "id": 7,
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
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
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 덧셈정리",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 덧셈정리",
      "여사건"
    ],
    "content": "빨간 공 $2$개, 초록 공 $4$개, 파란 공 $4$개가 들어 있는 주머니에서 임의로 $3$개의 공을 동시에 꺼낼 때, 꺼낸 $3$개의 공 중에서 어떤 두 공이 같은 색일 확률은?",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{7}{10}$",
      "$\\dfrac{13}{15}$",
      "$\\dfrac{11}{15}$",
      "$\\dfrac{4}{5}$"
    ],
    "answer": "④",
    "solution": "전체 경우의 수는 ${}_{10}\\mathrm{C}_3=120$이다.\n세 공의 색이 모두 다른 경우의 수는 $2\\times 4\\times 4=32$이므로 여사건의 확률을 이용하면\n$$1-\\frac{32}{120}=1-\\frac{4}{15}=\\frac{11}{15}$$\n따라서 정답은 ④이다.",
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
    "difficultyReason": "적어도 두 공이 같은 색일 확률을 모두 다른 색 여사건으로 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "전체 10C3=120 중 세 공 색이 모두 다른 2*4*4=32를 여사건으로 빼서 11/15 산출",
    "decisiveStep": "1 - 32/120 = 11/15 계산",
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
    "crossConceptKeys": [
      "COUNTING"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPLEMENT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q07",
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
    "id": 8,
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "BINOMIAL",
    "category": "이항정리 > 이항계수",
    "tags": [
      "경우의 수",
      "이항정리",
      "이항계수",
      "조합 항등식"
    ],
    "content": "다음 그림과 같은 파스칼의 삼각형을 이용하여 ${}_3\\mathrm{C}_0+{}_4\\mathrm{C}_1+{}_5\\mathrm{C}_2+\\cdots+{}_{18}\\mathrm{C}_{15}$의 값과 같은 것을 고르면?",
    "choices": [
      "${}_{19}\\mathrm{C}_{15}$",
      "${}_{18}\\mathrm{C}_{15}$",
      "${}_{19}\\mathrm{C}_{14}$",
      "${}_{20}\\mathrm{C}_{15}$",
      "${}_{20}\\mathrm{C}_{16}$"
    ],
    "answer": "①",
    "solution": "${}_k\\mathrm{C}_{k-3}={}_k\\mathrm{C}_3$이므로 주어진 합은\n$${}_3\\mathrm{C}_3+{}_4\\mathrm{C}_3+{}_5\\mathrm{C}_3+\\cdots+{}_{18}\\mathrm{C}_3={}_{19}\\mathrm{C}_4={}_{19}\\mathrm{C}_{15}$$\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "이항계수 nCr을 삼각형 모양으로 배열한 파스칼의 삼각형 (n=0~6 행 표시)",
      "constructionSpec": {
        "figureType": "pascals_triangle",
        "description": "이항계수 nCr을 삼각형 모양으로 배열한 파스칼의 삼각형 (n=0~6 행 표시)",
        "rows": 7,
        "sourceQid": "Q08"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 확률분포 곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "pascals_triangle",
        "description": "이항계수 nCr을 삼각형 모양으로 배열한 파스칼의 삼각형 (n=0~6 행 표시)",
        "rows": 7,
        "sourceQid": "Q08"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합 대칭성으로 아래첨자를 3으로 맞춘 뒤 파스칼 삼각형 합 공식을 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "대칭성 kC(k-3)=kC3으로 통일한 뒤 하키스틱 항등식으로 19C4=19C15 산출",
    "decisiveStep": "sum_{k=3}^{18} kC3 = 19C4 = 19C15 도출",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 > 조합 항등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이항정리",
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
            "term": "이항정리",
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "BINOMIAL",
    "category": "이항정리 > 이항계수",
    "tags": [
      "경우의 수",
      "이항정리",
      "이항계수",
      "이항계수의 성질"
    ],
    "content": "$\\displaystyle\\log_5\\left({}_{20}\\mathrm{C}_0+4\\,{}_{20}\\mathrm{C}_1+4^2\\,{}_{20}\\mathrm{C}_2+\\cdots+4^{20}\\,{}_{20}\\mathrm{C}_{20}\\right)$의 값은?",
    "choices": [
      "$10$",
      "$15$",
      "$20$",
      "$25$",
      "$30$"
    ],
    "answer": "③",
    "solution": "이항정리에 의해\n$$\\sum_{k=0}^{20} 4^k\\,{}_{20}\\mathrm{C}_k=(1+4)^{20}=5^{20}$$\n따라서 $\\log_5 5^{20}=20$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항계수 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항계수 거듭제곱의 가중합을 (1+x)^n 꼴로 역변환하여 로그값을 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "이항계수 합 sum 4^k*20Ck = (1+4)^20 = 5^20에 로그를 취해 20 산출",
    "decisiveStep": "(1+4)^20 = 5^20 변환 후 log_5(5^20)=20 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "이항계수의 성질"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 > 이항계수의 성질"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "로그",
            "src": "stem"
          },
          {
            "term": "이항정리",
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
            "term": "이항정리",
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
    "points": 5.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "중복·원순열"
    ],
    "content": "오른쪽 그림과 같이 밑면이 한 변의 길이가 $3\\mathrm{\\,cm}$인 정사각형이고 높이가 $5\\mathrm{\\,cm}$인 정사각기둥의 $6$개의 면에 서로 다른 $6$가지 색을 모두 사용하여 색칠을 하려고 한다. 각 면에는 한 가지 색만 칠하고, 회전하여 일치하는 것은 같은 것으로 볼 때 이 정사각기둥의 각 면에 색칠을 하는 경우의 수는?",
    "choices": [
      "$45$",
      "$60$",
      "$120$",
      "$180$",
      "$90$"
    ],
    "answer": "⑤",
    "solution": "정사각기둥을 고정해 놓고 $6$개의 면에 서로 다른 $6$가지 색을 칠하는 경우의 수는 $6!=720$이다.\n밑면이 정사각형이고 높이가 $5\\mathrm{\\,cm}$로 밑변과 다르므로, 정사각기둥을 자기 자신으로 옮기는 회전은 윗면·아랫면을 유지하는 $4$가지($0^\\circ, 90^\\circ, 180^\\circ, 270^\\circ$)와 윗면·아랫면을 뒤집는 $4$가지, 모두 $8$가지이다.\n따라서 구하는 경우의 수는 $\\dfrac{720}{8}=90$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "밑면이 한 변의 길이 3cm인 정사각형이고 높이가 5cm인 정사각기둥 입체도형",
      "constructionSpec": {
        "figureType": "3d_solid",
        "description": "밑면이 한 변의 길이 3cm인 정사각형이고 높이가 5cm인 정사각기둥 입체도형",
        "dimensions": {
          "width": "3cm",
          "depth": "3cm",
          "height": "5cm"
        },
        "sourceQid": "Q10"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 확률분포 곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "3d_solid",
        "description": "밑면이 한 변의 길이 3cm인 정사각형이고 높이가 5cm인 정사각기둥 입체도형",
        "dimensions": {
          "width": "3cm",
          "depth": "3cm",
          "height": "5cm"
        },
        "sourceQid": "Q10"
      }
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정사각기둥의 회전 대칭 개수 8을 파악하여 다면체 색칠 중복을 제거하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "정사각기둥 6면 배색 6!=720을 회전 대칭군 크기 8로 나누어 90 산출",
    "decisiveStep": "정사각기둥 회전 대칭 8가지 파악 후 720/8=90 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "입체도형",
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
            "term": "원순열",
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
    "id": 11,
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 5.4,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_COEFFICIENT",
    "conceptClusterKey": "BINOMIAL",
    "category": "이항정리 > 이항계수",
    "tags": [
      "경우의 수",
      "이항정리",
      "이항계수",
      "조합 항등식"
    ],
    "content": "$(1+x)+(1+x)^2+\\cdots+(1+x)^n$의 전개식에서 $x^3$의 계수가 $210$일 때, 자연수 $n$의 값은?",
    "choices": [
      "$8$",
      "$9$",
      "$10$",
      "$11$",
      "$12$"
    ],
    "answer": "②",
    "solution": "$(1+x)^k$의 전개식에서 $x^3$의 계수는 ${}_k\\mathrm{C}_3$ ($k\\ge 3$)이므로 전체 $x^3$의 계수는\n$${}_3\\mathrm{C}_3+{}_4\\mathrm{C}_3+\\cdots+{}_n\\mathrm{C}_3={}_{n+1}\\mathrm{C}_4=210$$\n${}_{10}\\mathrm{C}_4=\\dfrac{10\\cdot 9\\cdot 8\\cdot 7}{24}=210$이므로 $n+1=10$, 즉 $n=9$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항계수 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항식 거듭제곱 합의 특정 항 계수를 조합 항등식으로 합쳐 자연수 n을 역산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "각 항의 x^3 계수 합을 하키스틱 항등식 (n+1)C4=210으로 묶어 n=9 산출",
    "decisiveStep": "(n+1)C4=210=10C4에서 n=9 도출",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항계수",
      "l4": "조합 항등식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_COEFFICIENT_IDENTITY",
      "why": "이항계수 > 조합 항등식"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem"
          },
          {
            "term": "계수",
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
            "term": "이항정리",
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
    "id": 12,
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 5.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "일렬 배열"
    ],
    "content": "모양과 크기가 모두 같은 노란 공 $2$개, 파란 공 $2$개, 빨간 공 $4$개를 일렬로 나열할 때, 노란 공 사이에 $2$개의 공이 놓이도록 나열하는 방법의 수는?",
    "choices": [
      "$60$",
      "$65$",
      "$70$",
      "$75$",
      "$80$"
    ],
    "answer": "④",
    "solution": "전체 $8$개의 자리 중 노란 공이 $i$번째와 $(i+3)$번째에 놓이면 그 사이에 $2$개의 공이 들어간다.\n$i+3\\le 8$이므로 $i=1, 2, 3, 4, 5$의 $5$가지이다.\n남은 $6$자리에 파란 공 $2$개와 빨간 공 $4$개를 나열하는 경우의 수는 $\\dfrac{6!}{2!4!}=15$이다.\n따라서 구하는 방법의 수는 $5\\times 15=75$이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "특정 두 원소 사이의 간격을 먼저 배치한 뒤 나머지 원소에 같은 것이 있는 순열을 적용하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "노란 공 2개의 간격 위치 5가지와 나머지 6자리 같은 것이 있는 순열 6!/(2!4!)=15를 곱해 75 산출",
    "decisiveStep": "5 * 15 = 75 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순열 > 일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q12",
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
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "같은것이있는순열",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자리제한",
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
    "points": 5.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "일렬 배열"
    ],
    "content": "$1, 2, 3, 4, 5, 6, 7$의 $7$개의 숫자를 일렬로 모두 나열할 때, 다음 두 조건을 모두 만족시키도록 나열하는 경우의 수는?\n\n\n> (가) 홀수끼리는 큰 숫자가 오른쪽에 오도록 나열한다.\n> (나) 소수끼리는 큰 숫자가 오른쪽에 오도록 나열한다.",
    "choices": [
      "$84$",
      "$72$",
      "$64$",
      "$48$",
      "$42$"
    ],
    "answer": "①",
    "solution": "조건 (가)에 의해 $1, 3, 5, 7$은 이 순서로, 조건 (나)에 의해 $2, 3, 5, 7$은 이 순서로 놓여야 한다.\n따라서 $\\{1, 2, 3, 5, 7\\}$의 상대적 순서는 $1$과 $2$가 모두 $3$보다 앞, $3<5<7$이므로 $(1,2,3,5,7)$ 또는 $(2,1,3,5,7)$의 $2$가지이다.\n$7$개의 자리 중 이 $5$개의 수가 들어갈 자리를 고르는 방법은 ${}_7\\mathrm{C}_5=21$가지이고, 남은 두 자리에 $4, 6$을 배열하는 방법은 $2!=2$가지이다.\n따라서 구하는 경우의 수는 $2\\times 21\\times 2=84$이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 부분집합의 크기순 제약이 교차하는 원소들의 상대적 순서를 분류해 조합으로 배치하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "홀수·소수 공통 순서 제약으로 {1,2,3,5,7} 상대순서 2가지에 자리선택 7C5와 4,6 배열 2!을 곱해 84 산출",
    "decisiveStep": "상대순서 2가지 * 7C5 * 2! = 84 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "일렬 배열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": "TPL_PERMUTATION_STANDARD_CONSTRAINT",
      "why": "순열 > 일렬 배열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_ORDER_FIXED"
    ],
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q13",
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
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "조합",
            "src": "stem"
          },
          {
            "term": "곱의법칙",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "홀수",
            "src": "stem"
          },
          {
            "term": "소수",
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
    "points": 5.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-02",
    "subUnitKey": "H15-PS-02-BINOMIAL_BASIC",
    "conceptClusterKey": "BINOMIAL",
    "category": "이항정리 > 이항정리",
    "tags": [
      "경우의 수",
      "이항정리",
      "특정 항의 계수"
    ],
    "content": "$x$에 대한 두 다항식 $9\\{(a+x)^n-(a-x)^n\\}$과 $2x^2(a+x)^n$의 전개식에서 $x^{n-1}$의 계수가 서로 같게 되는 순서쌍 $(n, a)$에 대하여 $n+a$의 값은? (단, $a$는 자연수이고 $n$은 $3$ 이상의 자연수이다.)",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "③",
    "solution": "$9\\{(a+x)^n-(a-x)^n\\}$의 전개식에서 $x^{n-1}$의 계수는 $9na\\{1-(-1)^{n-1}\\}$이므로 $n$이 홀수이면 $0$, $n$이 짝수이면 $18na$이다.\n$2x^2(a+x)^n$의 전개식에서 $x^{n-1}$의 계수는 $2\\,{}_n\\mathrm{C}_3 a^3>0$이므로 $n$은 짝수($n\\ge 4$)여야 한다.\n$$18na=2\\cdot\\frac{n(n-1)(n-2)}{6}a^3 \\implies (n-1)(n-2)a^2=54$$\n- $n=4$: $3\\cdot 2\\cdot a^2=54 \\implies a^2=9 \\implies a=3$\n- $n=6$: $5\\cdot 4\\cdot a^2=54$ (자연수 해 없음)\n- $n=8$이면 $42a^2=54$이므로 자연수 해가 없고, 짝수 $n\\ge10$이면 $(n-1)(n-2)a^2\\ge72>54$이다.\n따라서 $(n, a)=(4, 3)$이므로 $n+a=7$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이항정리 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이항전개 계수의 기우성 판별과 자연수 부정방정식 풀이를 결합한 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "x^(n-1) 계수 비교에서 n 짝수 조건과 부정방정식 (n-1)(n-2)a^2=54를 풀어 (4,3) 산출",
    "decisiveStep": "(n-1)(n-2)a^2=54에서 n=4, a=3 유일해 결정",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "이항정리",
      "l3": "이항정리",
      "l4": "특정 항의 계수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_BINOMIAL_THEOREM",
      "templateKey": "TPL_BINOMIAL_TERM_COEFFICIENT",
      "why": "이항정리 > 특정 항의 계수"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_PARITY"
    ],
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem"
          },
          {
            "term": "계수",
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
            "term": "이항정리",
            "src": "stem"
          },
          {
            "term": "계수비교",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem"
          },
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
    "id": 15,
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "중복·원순열"
    ],
    "content": "$5$개의 숫자 $1, 2, 3, 4, 5$에서 중복을 허락하여 $4$개의 숫자를 택한 후 일렬로 나열하여 만들 수 있는 네 자리 자연수 중에서 각 자리에 숫자 $3$이 이웃하여 나타나지 않는 짝수인 자연수의 개수는?",
    "choices": [],
    "answer": "232",
    "solution": "네 자리 수 $d_1d_2d_3d_4$가 짝수이므로 일의 자리 $d_4$는 $2, 4$ 중 $2$가지이고, 나머지 자리는 각 $5$가지이므로 전체 짝수는 $5^3\\times 2=250$개이다.\n$d_4\\ne 3$이므로 숫자 $3$이 이웃하는 경우는 $d_1=d_2=3$인 사건 $A$ 또는 $d_2=d_3=3$인 사건 $B$뿐이다.\n$n(A)=5\\times 2=10$, $n(B)=5\\times 2=10$, $n(A\\cap B)=2$ ($3332, 3334$)이므로 $n(A\\cup B)=10+10-2=18$이다.\n따라서 구하는 자연수의 개수는 $250-18=232$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중복순열 짝수에서 이웃 금지 조건을 포함배제 여사건으로 처리하는 상 난이도 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "네 자리 짝수 250개에서 33이 포함되는 경우를 포함배제(10+10-2=18)로 빼서 232 산출",
    "decisiveStep": "250 - (10+10-2) = 232 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NON_ADJACENT"
    ],
    "integrationPattern": "COMPLEMENT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q15",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "자연수",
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
            "term": "중복순열",
            "src": "stem"
          },
          {
            "term": "포함배제의원리",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "짝수",
            "src": "stem"
          },
          {
            "term": "이웃하지않음",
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
    "points": 5,
    "questionType": "단답형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "중복·원순열"
    ],
    "content": "집합 $U=\\{x\\mid x\\text{는 }7\\text{ 이하의 자연수}\\}$의 공집합이 아닌 서로 다른 세 부분집합 $A, B, C$가 다음 두 조건을 만족시킨다.\n\n\n> (가) $A\\cap B=\\{5, 6\\}$, $(A\\cup B)\\cap C=\\varnothing$\n> (나) $(A\\cup B\\cup C)^c=\\{7\\}$\n\n\n세 집합 $A, B, C$로 이루어진 순서삼중쌍 $(A, B, C)$의 개수는?",
    "choices": [],
    "answer": "64",
    "solution": "$7$은 어느 집합에도 속하지 않고, $5, 6$은 $A$와 $B$에 모두 속하며 $C$에는 속하지 않는다.\n나머지 원소 $1, 2, 3, 4$는 각각 $A\\setminus B$, $B\\setminus A$, $C$ 중 정확히 한 곳에만 속해야 하므로 전체 배정 방법은 $3^4=81$가지이다.\n이 중 $C=\\varnothing$인 경우는 $1\\sim 4$가 모두 $A$ 또는 $B$로 가는 $2^4=16$가지이고, $A=B$인 경우는 $A=B=\\{5, 6\\}$인 $1$가지($1\\sim 4$ 모두 $C$로 가는 경우)이다.\n($A, B$는 $5, 6$을 포함하고 $C$는 포함하지 않으므로 $A\\ne C, B\\ne C$는 자동 성립한다.)\n따라서 구하는 개수는 $81-16-1=64$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "벤 다이어그램 영역 분할에 중복순열을 적용하고 공집합·상등 예외를 제거하는 상 난이도 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "원소 1..4를 세 영역에 배정하는 3^4=81에서 C=공집합(2^4=16)과 A=B(1)을 제외해 64 산출",
    "decisiveStep": "3^4 - 2^4 - 1 = 64 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "COMPLEMENT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q16",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "부분집합",
            "src": "stem"
          },
          {
            "term": "원소",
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
            "term": "중복순열",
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
    "id": 17,
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 8,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-PERMUTATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 순열",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "순열",
      "중복·원순열"
    ],
    "content": "<서술형 1> 네 학생 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}$에게 영국, 일본, 미국, 프랑스 중에서 가장 여행하고 싶은 한 나라를 선택하도록 하였다. 이 결과 학생들이 선택한 나라에 영국과 일본이 모두 포함되도록 선택하는 방법의 수는? (단, 모든 학생은 한 개의 나라를 선택하였다.)",
    "choices": [],
    "answer": "110",
    "solution": "네 학생이 각각 $4$개의 나라 중 하나를 택하는 전체 경우의 수는 $4^4=256$이다.\n- 영국이 선택되지 않는 경우의 수: $3^4=81$\n- 일본이 선택되지 않는 경우의 수: $3^4=81$\n- 영국과 일본이 모두 선택되지 않는 경우의 수: $2^4=16$\n포함배제의 원리에 의해 구하는 방법의 수는\n$$256-81-81+16=110$$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "순열 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "필수 포함 대상 2개를 여사건과 포함배제의 원리로 세는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "전체 중복순열 4^4=256에서 영국·일본 누락 여사건을 포함배제(81+81-16)로 빼서 110 산출",
    "decisiveStep": "4^4 - 2*3^4 + 2^4 = 110 계산",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "순열",
      "l4": "중복·원순열"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_ARRANGEMENT",
      "templateKey": null,
      "why": "순열 > 중복·원순열"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "COMPLEMENT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q17",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "집합",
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
            "term": "중복순열",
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
    "hold": ""
  },
  {
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 12,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "NUMERIC",
    "standardCourse": "확률과 통계",
    "courseKey": "H15-PS",
    "curriculum": "2015",
    "standardUnitKey": "H15-PS-01",
    "subUnitKey": "H15-PS-01-COMBINATION",
    "conceptClusterKey": "COUNTING",
    "category": "순열과 조합 > 중복조합",
    "tags": [
      "경우의 수",
      "순열과 조합",
      "중복조합",
      "중복을 허용한 선택"
    ],
    "content": "<서술형 2> 두 집합 $X=\\{1, 2, 3, 4\\}$, $Y=\\{1, 2, 3, 4, 5, 6, 7, 8\\}$에 대하여 다음 두 조건을 모두 만족시키는 함수 $f:X\\to Y$의 개수를 풀이과정과 함께 구하시오.\n\n\n> (가) $f(1)\\le f(2)\\le f(3)\\le f(4)$\n> (나) $f(1)\\times f(4)$는 홀수이고, $f(2)+f(3)$은 짝수이다.",
    "choices": [],
    "answer": "50",
    "solution": "조건 (나)에서 $f(1)f(4)$가 홀수이므로 $f(1), f(4)$는 모두 홀수이고, $f(2)+f(3)$이 짝수이므로 $f(2), f(3)$의 홀짝이 같다.\n$Y$의 원소 중 홀수는 $\\{1,3,5,7\\}$의 $4$개, 짝수는 $\\{2,4,6,8\\}$의 $4$개이다.\n(i) $f(2), f(3)$이 모두 홀수인 경우: 네 함숫값이 모두 홀수이므로 ${}_4\\mathrm{H}_4={}_7\\mathrm{C}_4=35$가지이다.\n(ii) $f(2), f(3)$이 모두 짝수인 경우: $f(1)=p, f(4)=q$라 하면 $p\\le f(2)\\le f(3)\\le q$이고, 구간 $[p, q]$ 안의 짝수 개수를 $m$이라 할 때 선택 수는 ${}_m\\mathrm{H}_2={}_{m+1}\\mathrm{C}_2$이다.\n- $(p,q)=(1,3), (3,5), (5,7)$: $m=1 \\implies {}_2\\mathrm{C}_2=1$가지씩 ($3$가지)\n- $(p,q)=(1,5), (3,7)$: $m=2 \\implies {}_3\\mathrm{C}_2=3$가지씩 ($6$가지)\n- $(p,q)=(1,7)$: $m=3 \\implies {}_4\\mathrm{C}_2=6$가지\n따라서 이 경우는 $3+6+6=15$가지이다.\n그러므로 조건을 만족시키는 함수의 개수는 $35+15=50$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중복조합 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "단조증가 함수에 기우성 조건을 결합하여 양 끝값 구간별 중복조합을 합산하는 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "f(2),f(3)의 홀짝 분류 후 모두 홀수인 4H4=35와 모두 짝수인 양끝 (p,q)별 mH2 합 15를 더해 50 산출",
    "decisiveStep": "홀수 경우 35와 짝수 경우 15의 합 50 도출",
    "rpm": {
      "majorUnit": "경우의 수",
      "midUnit": "순열과 조합",
      "l3": "중복조합",
      "l4": "중복을 허용한 선택"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COUNTING_SELECTION_DISTRIBUTION",
      "templateKey": "TPL_REPEATED_COMBINATION_DISTRIBUTION",
      "why": "중복조합 > 중복을 허용한 선택"
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_MONOTONIC_ORDER",
      "COND_PARITY"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_금당고_2학기_중간_고2_확률과통계_유사_Q18",
      "format": "서술형",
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
            "term": "개수",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "중복조합",
            "src": "stem"
          },
          {
            "term": "경우분류",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "홀수",
            "src": "stem"
          },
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
  }
];
