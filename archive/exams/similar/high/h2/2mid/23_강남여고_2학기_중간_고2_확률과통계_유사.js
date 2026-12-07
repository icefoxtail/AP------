/* 2023학년도 강남여고 고2 2학기 중간고사 확률과 통계 유사시험지 */
window.examTitle = "23_강남여고_2학기_중간_고2_확률과통계_유사";
window.examDisplayTitle = "23_강남여고_2학기_중간_고2_확률과통계_유사";
window.examMeta = {
  "stem": "23_강남여고_2학기_중간_고2_확률과통계_유사",
  "sourceArchiveFile": "original/high/h2/2mid/23_강남여고_2학기_중간_고2_확률과통계.js",
  "examFolder": "2mid",
  "grade": "고2",
  "subject": "확률과 통계",
  "curriculum": "2015",
  "questionCount": 25,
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
    "content": "감기 환자 $60$명에게 새로 개발한 약을 투여한 결과 $42$명의 증상이 호전되었다. 어떤 감기 환자에게 이 약을 투여할 때, 증상이 호전될 확률을 이 자료의 상대도수로 추정한 값은?",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{7}{10}$",
      "$\\dfrac{4}{5}$",
      "$\\dfrac{3}{4}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "②",
    "solution": "전체 $60$명의 환자 중 증상이 호전된 환자가 $42$명이므로 통계적 확률은 $\\dfrac{42}{60}=\\dfrac{7}{10}$이다.\n따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "관측된 전체 시행 횟수와 사건 발생 횟수의 비로 통계적 확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "전체 60명 중 호전 42명의 상대도수 42/60=7/10으로 통계적 확률 계산",
    "decisiveStep": "42/60=7/10 약분",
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
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q01",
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
            "term": "통계적확률",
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
    "conceptClusterKey": "INDEPENDENCE",
    "category": "조건부확률 > 사건의 독립",
    "tags": [
      "확률",
      "조건부확률",
      "사건의 독립",
      "독립사건의 확률"
    ],
    "content": "두 사건 $A, B$가 서로 독립이고 $P(A)=\\dfrac{3}{4}$, $P(A\\cap B)=\\dfrac{3}{20}$일 때, $P(B)$의 값은?",
    "choices": [
      "$\\dfrac{1}{10}$",
      "$\\dfrac{3}{20}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{3}{10}$"
    ],
    "answer": "④",
    "solution": "두 사건 $A, B$가 서로 독립이므로 $P(A\\cap B)=P(A)P(B)$이다.\n$$\\frac{3}{20}=\\frac{3}{4}P(B) \\implies P(B)=\\frac{3}{20}\\cdot\\frac{4}{3}=\\frac{1}{5}$$\n따라서 정답은 ④이다.",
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
    "difficultyReason": "독립사건의 곱셈 공식 P(A n B)=P(A)P(B)에 수치를 바로 대입하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "독립사건 정의식 P(A n B)=P(A)P(B)에 3/20=(3/4)P(B)를 대입해 P(B)=1/5 산출",
    "decisiveStep": "(3/20)*(4/3)=1/5 계산",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q02",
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
    "conceptClusterKey": "CONDITIONAL_PROBABILITY",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "어느 학급에서 지역 축제의 공연 참가 여부를 조사하였더니 다음 표와 같다. 이 학급에서 임의로 택한 한 명이 공연에 참가한 학생일 때, 그 학생이 남학생일 확률은?\n\n\n| | 참가 | 불참 | 합계 |\n| :---: | :---: | :---: | :---: |\n| 남자 | $15$ | $9$ | $24$ |\n| 여자 | $10$ | $6$ | $16$ |\n| 합계 | $25$ | $15$ | $40$ |",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{7}{12}$",
      "$\\dfrac{5}{8}$",
      "$\\dfrac{11}{20}$"
    ],
    "answer": "①",
    "solution": "공연에 참가한 학생 수는 $25$명이고 그중 남학생은 $15$명이므로 구하는 조건부확률은 $\\dfrac{15}{25}=\\dfrac{3}{5}$이다.\n따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 분할표에서 조건 집단과 교집합 도수를 읽어 조건부확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "분할표의 참가자 합계 25명 중 남학생 15명의 비율 15/25=3/5로 조건부확률 산출",
    "decisiveStep": "15/25=3/5 계산",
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
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q03",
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CONDITIONAL_PROBABILITY",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "주머니에 파란색 지우개 $5$개와 흰색 지우개 $3$개가 들어 있다. 이 주머니에서 동시에 꺼낸 두 지우개의 색이 같을 때, 이 지우개가 흰색일 확률은?",
    "choices": [
      "$\\dfrac{1}{13}$",
      "$\\dfrac{2}{13}$",
      "$\\dfrac{4}{13}$",
      "$\\dfrac{5}{13}$",
      "$\\dfrac{3}{13}$"
    ],
    "answer": "⑤",
    "solution": "두 지우개의 색이 같은 경우의 수는 ${}_5\\mathrm{C}_2+{}_3\\mathrm{C}_2=10+3=13$이고, 모두 흰색인 경우의 수는 ${}_3\\mathrm{C}_2=3$이다.\n따라서 구하는 조건부확률은 $\\dfrac{3}{13}$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "동색 추출 경우의 수를 조합으로 세어 조건부확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "같은 색 조합수 5C2+3C2=13 중 흰색 조합수 3C2=3의 비 3/13으로 조건부확률 계산",
    "decisiveStep": "3/(10+3) = 3/13 산출",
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
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q04",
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
            "term": "조합",
            "src": "stem"
          },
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
    "id": 5,
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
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
      "배반사건"
    ],
    "content": "두 사건 $A, B$가 서로 배반사건이고 $P(A)=\\dfrac{1}{4}$, $P(B)=\\dfrac{1}{7}$일 때, $P(A\\cup B)$의 값은?",
    "choices": [
      "$\\dfrac{5}{28}$",
      "$\\dfrac{9}{28}$",
      "$\\dfrac{11}{28}$",
      "$\\dfrac{13}{28}$",
      "$\\dfrac{15}{28}$"
    ],
    "answer": "③",
    "solution": "$A$와 $B$가 서로 배반사건이므로 $P(A\\cup B)=P(A)+P(B)=\\dfrac{1}{4}+\\dfrac{1}{7}=\\dfrac{11}{28}$이다.\n따라서 정답은 ③이다.",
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
    "difficultyReason": "배반사건의 합사건 확률을 덧셈정리로 바로 계산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "배반사건 덧셈정리 P(A U B)=P(A)+P(B)=1/4+1/7=11/28 적용",
    "decisiveStep": "1/4+1/7=11/28 계산",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q05",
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
    "id": 6,
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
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
      "표본공간과 사건"
    ],
    "content": "서로 다른 두 개의 주사위를 동시에 던질 때, 나오는 두 눈의 수의 차가 $4$일 확률은?",
    "choices": [
      "$\\dfrac{1}{18}$",
      "$\\dfrac{1}{9}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{2}{9}$",
      "$\\dfrac{1}{4}$"
    ],
    "answer": "②",
    "solution": "전체 경우의 수는 $36$이고, 두 눈의 수의 차가 $4$인 순서쌍은 $(1,5), (5,1), (2,6), (6,2)$의 $4$가지이다.\n따라서 구하는 확률은 $\\dfrac{4}{36}=\\dfrac{1}{9}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 주사위 순서쌍에서 차가 4인 경우를 직접 나열해 확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "주사위 36개 순서쌍 중 차가 4인 4쌍 (1,5),(5,1),(2,6),(6,2)를 세어 4/36=1/9 산출",
    "decisiveStep": "순서쌍 4개 나열 후 4/36=1/9 계산",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "표본공간과 사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 표본공간과 사건"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q06",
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
            "term": "확률",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "사건",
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
    "points": 3.5,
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
    "content": "$1$부터 $10$까지의 자연수가 각각 적힌 $10$장의 카드 중에서 임의로 $3$장을 동시에 뽑을 때, 카드에 적힌 수가 모두 짝수일 확률은?",
    "choices": [
      "$\\dfrac{1}{24}$",
      "$\\dfrac{1}{18}$",
      "$\\dfrac{1}{15}$",
      "$\\dfrac{1}{12}$",
      "$\\dfrac{1}{10}$"
    ],
    "answer": "④",
    "solution": "$1$부터 $10$까지 짝수는 $2, 4, 6, 8, 10$의 $5$장이므로 구하는 확률은\n$$\\frac{{}_5\\mathrm{C}_3}{{}_{10}\\mathrm{C}_3}=\\frac{10}{120}=\\frac{1}{12}$$\n이다. 따라서 정답은 ④이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조합을 이용해 모두 짝수가 뽑힐 수학적 확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "전체 조합 10C3=120 중 짝수 5장에서 3장 뽑는 조합 5C3=10의 비 1/12 계산",
    "decisiveStep": "5C3/10C3 = 10/120 = 1/12 산출",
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
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q07",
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
    "points": 3.5,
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
    "content": "$\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}, \\mathrm{E}, \\mathrm{F}$의 $6$명이 일렬로 설 때, $\\mathrm{A}$가 $\\mathrm{B}$와 $\\mathrm{C}$ 모두보다 앞에 서게 될 확률이 $\\dfrac{q}{p}$이다. 서로소인 두 자연수 $p, q$에 대하여 $p+q$의 값은?",
    "choices": [
      "$3$",
      "$5$",
      "$4$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$ 세 사람의 상대적 순서 $3!=6$가지가 모두 같은 확률로 나타나고, 그중 $\\mathrm{A}$가 맨 앞에 오는 경우는 $2$가지이므로 확률은 $\\dfrac{2}{6}=\\dfrac{1}{3}$이다.\n$p=3, q=1$이므로 $p+q=4$이다. 따라서 정답은 ③이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "확률의 기본 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일렬 배열에서 특정 세 사람 간의 상대적 순서 대칭성을 이용하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "A,B,C 세 사람의 상대적 순서 대칭성으로 A가 맨 앞일 확률 1/3을 구해 p+q=4 산출",
    "decisiveStep": "3명 중 A가 맨 앞일 확률 1/3 도출",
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
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q08",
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
          }
        ],
        "method": [
          {
            "term": "대칭성",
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
    "id": 9,
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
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
    "content": "파란 공 $6$개, 빨간 공 $4$개가 들어 있는 주머니에서 갑과 을이 순서대로 공을 임의로 하나씩 꺼낼 때, 을이 빨간 공을 꺼낼 확률은? (단, 꺼낸 공은 다시 넣지 않는다.)",
    "choices": [
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{5}$",
      "$\\dfrac{7}{10}$"
    ],
    "answer": "①",
    "solution": "갑이 빨간 공을 꺼내고 을도 빨간 공을 꺼낼 확률은 $\\dfrac{4}{10}\\cdot\\dfrac{3}{9}=\\dfrac{12}{90}$이고,\n갑이 파란 공을 꺼내고 을이 빨간 공을 꺼낼 확률은 $\\dfrac{6}{10}\\cdot\\dfrac{4}{9}=\\dfrac{24}{90}$이다.\n따라서 구하는 확률은 $\\dfrac{12+24}{90}=\\dfrac{36}{90}=\\dfrac{2}{5}$이다. 따라서 정답은 ①이다.",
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
    "difficultyReason": "비복원 추출에서 앞 사람의 결과에 따라 경우를 나누어 확률을 더하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "갑의 결과(빨강/파랑)별 조건부확률을 전확률 정리로 합산해 36/90=2/5 산출",
    "decisiveStep": "(4/10)(3/9)+(6/10)(4/9)=2/5 계산",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q09",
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
            "term": "비복원추출",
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
    "standardUnitKey": "H15-PS-04",
    "subUnitKey": "H15-PS-04-CONDITIONAL_PROBABILITY",
    "conceptClusterKey": "CONDITIONAL_PROBABILITY",
    "category": "조건부확률 > 조건부확률",
    "tags": [
      "확률",
      "조건부확률",
      "조건부확률 계산"
    ],
    "content": "두 사건 $A, B$가 다음 조건을 만족시킬 때, 사건 $A$가 일어날 확률은 $\\dfrac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)\n\n\n> **<보기>**\n> (가) 두 사건 $A, B$가 동시에 일어날 확률은 $\\dfrac{2}{9}$이다.\n> (나) 사건 $A$가 일어났을 때, 사건 $B$가 일어날 확률은 $\\dfrac{4}{9}$이다.",
    "choices": [
      "$7$",
      "$6$",
      "$5$",
      "$4$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "확률의 곱셈정리 $P(A\\cap B)=P(A)P(B\\mid A)$에 대입하면\n$$\\frac{2}{9}=P(A)\\cdot\\frac{4}{9} \\implies P(A)=\\frac{1}{2}$$\n따라서 $p=2, q=1$이므로 $p+q=3$이다. 따라서 정답은 ⑤이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "교사건 확률과 조건부확률이 주어졌을 때 곱셈정리로 P(A)를 역산하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "곱셈정리 P(A n B)=P(A)P(B|A)에 2/9=P(A)*(4/9)를 대입해 P(A)=1/2, p+q=3 산출",
    "decisiveStep": "(2/9)/(4/9)=1/2에서 p+q=3 도출",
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
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q10",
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
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "확률의곱셈정리",
            "src": "stem"
          },
          {
            "term": "조건부확률",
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
    "content": "세 학생 $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}$ 중 두 학생이 교실 문단속을 하기로 하고 가위바위보로 정하려고 한다. 세 학생이 동시에 가위바위보를 한 번 할 때, 승자가 한 명도 없을 확률이 $p$이고, 승자가 정확히 $2$명일 확률이 $q$이다. $p+q$의 값은?",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{4}{9}$",
      "$\\dfrac{5}{9}$",
      "$\\dfrac{7}{9}$"
    ],
    "answer": "②",
    "solution": "전체 경우의 수는 $3^3=27$이다.\n승자가 한 명도 없는 경우는 세 학생이 모두 같은 것을 내는 $3$가지와 모두 다른 것을 내는 $3!=6$가지로 $9$가지이므로 $p=\\dfrac{9}{27}=\\dfrac{1}{3}$이다.\n승자가 정확히 $2$명인 경우는 패자가 될 $1$명을 고르는 ${}_3\\mathrm{C}_1=3$가지에 패자가 내는 손 모양 $3$가지를 곱한 $9$가지이므로 $q=\\dfrac{9}{27}=\\dfrac{1}{3}$이다.\n따라서 $p+q=\\dfrac{1}{3}+\\dfrac{1}{3}=\\dfrac{2}{3}$이다. 따라서 정답은 ②이다.",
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
    "difficultyReason": "세 사람의 가위바위보 표본공간에서 무승부 사건과 2명 승리 사건을 각각 세어 합산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "3명 가위바위보 27가지 중 무승부 9가지(p=1/3)와 2명 승리 9가지(q=1/3)를 세어 p+q=2/3 계산",
    "decisiveStep": "무승부 9가지, 2명 승리 9가지 도출 후 합 2/3 산출",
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
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q11",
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
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "stem"
          },
          {
            "term": "중복순열",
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
    "subUnitKey": "H15-PS-04-CONDITIONAL_BASIC",
    "conceptClusterKey": "INDEPENDENT_TRIALS",
    "category": "조건부확률 > 독립시행",
    "tags": [
      "확률",
      "조건부확률",
      "독립시행",
      "반복 시행의 확률"
    ],
    "content": "한 개의 주사위를 $4$회 던졌을 때, $6$의 약수의 눈이 $3$회 나올 확률은?",
    "choices": [
      "$\\dfrac{32}{81}$",
      "$\\dfrac{16}{81}$",
      "$\\dfrac{8}{27}$",
      "$\\dfrac{40}{81}$",
      "$\\dfrac{16}{27}$"
    ],
    "answer": "①",
    "solution": "$6$의 약수는 $1, 2, 3, 6$의 $4$개이므로 한 번의 시행에서 나올 확률은 $\\dfrac{4}{6}=\\dfrac{2}{3}$이다.\n따라서 독립시행의 확률에 의해\n$${}_4\\mathrm{C}_3\\left(\\frac{2}{3}\\right)^3\\left(\\frac{1}{3}\\right)^1=4\\cdot\\frac{8}{27}\\cdot\\frac{1}{3}=\\frac{32}{81}$$\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "독립시행 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주사위 4회 독립시행 공식에 성공확률 2/3를 대입해 계산하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "성공확률 2/3인 4회 독립시행에서 3회 성공 확률 4C3*(2/3)^3*(1/3)=32/81 계산",
    "decisiveStep": "4*(8/27)*(1/3)=32/81 산출",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q12",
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
    "content": "노란 공 $3$개, 흰 공 $3$개, 검은 공 $4$개가 들어 있는 주머니에서 임의로 $3$개의 공을 동시에 꺼낼 때, 꺼낸 $3$개의 공 중에서 어떤 두 공이 같은 색일 확률은 $\\dfrac{q}{p}$이다. 서로소인 두 자연수 $p, q$에 대하여 $p+q$의 값은?",
    "choices": [
      "$13$",
      "$15$",
      "$16$",
      "$17$",
      "$19$"
    ],
    "answer": "④",
    "solution": "전체 경우의 수는 ${}_{10}\\mathrm{C}_3=120$이다.\n여사건은 세 공의 색이 모두 다른 경우이므로 $3\\times 3\\times 4=36$가지이다.\n따라서 구하는 확률은 $1-\\dfrac{36}{120}=1-\\dfrac{3}{10}=\\dfrac{7}{10}$이다.\n$p=10, q=7$이므로 $p+q=17$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "같은 색 공이 적어도 두 개 포함될 확률을 모두 다른 색의 여사건으로 구하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "전체 10C3=120에서 모두 다른 색 3*3*4=36을 여사건으로 빼서 7/10, p+q=17 산출",
    "decisiveStep": "1 - 36/120 = 7/10 계산",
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
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q13",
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
            "term": "합",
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
    "content": "어느 학급의 학생 $40$명 중에서 야구 경기를 관람한 경험이 있는 학생은 $15$명이고 축구 경기를 관람한 경험이 있는 학생은 $22$명이다. 또한 야구 경기 또는 축구 경기를 관람한 경험이 있는 학생은 $28$명이다. 이 학급의 학생 중에서 임의로 한 명을 택할 때, 그 학생이 야구 경기와 축구 경기를 모두 관람한 경험이 있는 학생일 확률은?",
    "choices": [
      "$\\dfrac{3}{20}$",
      "$\\dfrac{7}{40}$",
      "$\\dfrac{9}{40}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{11}{40}$"
    ],
    "answer": "③",
    "solution": "야구와 축구를 모두 관람한 학생 수를 $n$이라 하면 $15+22-n=28 \\implies n=9$이다.\n따라서 구하는 확률은 $\\dfrac{9}{40}$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "두 사건의 합사건 원소 수에서 교사건 원소 수를 역산해 확률을 구하는 기초 문항이다.",
    "level": "하",
    "primaryMethod": "포함배제 15+22-n=28로 교집합 인원 9명을 구해 확률 9/40 산출",
    "decisiveStep": "15+22-28=9에서 9/40 계산",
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
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q14",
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
    "content": "원 위에 서로 다른 $8$개의 점이 있다. 두 점을 양 끝으로 하는 서로 다른 선분 $2$개를 선택할 때, 두 선분의 교점이 원의 내부에 있을 확률은?",
    "choices": [
      "$\\dfrac{1}{9}$",
      "$\\dfrac{4}{27}$",
      "$\\dfrac{2}{9}$",
      "$\\dfrac{7}{27}$",
      "$\\dfrac{5}{27}$"
    ],
    "answer": "⑤",
    "solution": "원 위의 $8$개의 점으로 만들 수 있는 선분은 ${}_8\\mathrm{C}_2=28$개이고, 이 중 서로 다른 $2$개를 택하는 전체 경우의 수는 ${}_{28}\\mathrm{C}_2=378$이다.\n두 현이 원의 내부에서 만나려면 원 위의 서로 다른 $4$개의 점을 선택해 그 대각선 쌍을 이루어야 하므로 내부에서 만나는 경우의 수는 ${}_8\\mathrm{C}_4=70$이다.\n따라서 구하는 확률은 $\\dfrac{70}{378}=\\dfrac{5}{27}$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "원 내부 교점을 원 위 4개 점 선택과 일대일 대응시켜 확률을 계산하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "전체 선분 쌍 28C2=378 중 원 내부 교점 현 쌍 8C4=70의 비 70/378=5/27 계산",
    "decisiveStep": "8C4 / 28C2 = 70/378 = 5/27 산출",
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
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem"
          },
          {
            "term": "선분",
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
    "id": 16,
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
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
    "content": "음식점을 이용한 학생 $60$명 중에서 $35$명은 남학생, $25$명은 여학생이고 남학생의 $20\\%$와 여학생의 $40\\%$가 분식을 먹은 학생이다. 이 $60$명의 학생 중에서 임의로 한 명을 선택할 때, 이 학생이 분식을 먹은 학생일 확률은?",
    "choices": [
      "$\\dfrac{3}{20}$",
      "$\\dfrac{17}{60}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{19}{60}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "②",
    "solution": "분식을 먹은 남학생은 $35\\times 0.2=7$명, 여학생은 $25\\times 0.4=10$명으로 모두 $17$명이다.\n따라서 구하는 확률은 $\\dfrac{17}{60}$이다. 따라서 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건부확률 개념·계산 중심 문항으로 별도 도형·그래프 없이 발문 조건이 완결된다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "확률분포·경우의 수 계산 절차만으로 해설이 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "남학생과 여학생의 비율을 각각 곱해 더하는 전확률 계산 기초 문항이다.",
    "level": "하",
    "primaryMethod": "남녀별 비율로 분식을 먹은 인원 7+10=17명을 구해 전체 60명 대비 확률 17/60 계산",
    "decisiveStep": "(35*0.2 + 25*0.4)/60 = 17/60 산출",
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
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q16",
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
    "points": 4,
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
    "content": "어느 동아리의 구성원은 $1$학년 남학생이 $(x+7)$명, $2$학년 남학생이 $5$명, $1$학년 여학생이 $12$명, $2$학년 여학생이 $x$명이다. 이 동아리의 학생 중 임의로 한 명을 선택할 때, 선택된 학생이 남학생인 사건과 $2$학년인 사건이 서로 독립일 때, 자연수 $x$의 값은?",
    "choices": [
      "$3$",
      "$4$",
      "$6$",
      "$5$",
      "$7$"
    ],
    "answer": "④",
    "solution": "전체 학생 수는 $(x+7)+5+12+x=2x+24$명이고, 남학생은 $x+12$명, $2$학년은 $x+5$명, $2$학년 남학생은 $5$명이다.\n독립 조건 $P(M\\cap S)=P(M)P(S)$에 의해\n$$\\frac{5}{2x+24}=\\frac{x+12}{2x+24}\\cdot\\frac{x+5}{2x+24}$$\n$5(2x+24)=(x+12)(x+5) \\implies 10x+120=x^2+17x+60 \\implies x^2+7x-60=(x+12)(x-5)=0$\n$x$는 자연수이므로 $x=5$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "문자로 주어진 인원 분할표에서 독립사건 관계식을 이차방정식으로 풀어 자연수 x를 구하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "동아리 인원수 표에 독립 조건 P(M n S)=P(M)P(S)를 세워 이차방정식 x^2+7x-60=0에서 x=5 계산",
    "decisiveStep": "(x+12)(x-5)=0에서 자연수 해 x=5 도출",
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
      "COND_INDEPENDENCE",
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q17",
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
            "term": "이차방정식",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "독립사건",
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
    "id": 18,
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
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
    "content": "배구 리그 우승 팀 결정전은 7전 4선승제이며, 4차전까지 두 팀은 각각 2승 2패이다. $\\mathrm{A}$팀이 $7$차전에서 최종 우승할 확률은? (단, 매 경기에 무승부는 없고, 이후 경기 결과는 서로 독립이며 각 경기에서 두 팀이 이길 확률은 각각 $1/2$이다.)",
    "choices": [
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{3}{16}$",
      "$\\dfrac{5}{16}$",
      "$\\dfrac{3}{8}$"
    ],
    "answer": "①",
    "solution": "중계 화면에서 $4$차전까지 $\\mathrm{A}$팀 $2$승, $\\mathrm{B}$팀 $2$승인 상태이다.\n$7$차전에서 $\\mathrm{A}$팀이 최종 우승하려면 $5, 6$차전에서 $\\mathrm{A}$팀이 $1$승 $1$패를 기록해 $6$차전까지 $3$승 $3$패가 된 뒤, $7$차전에서 $\\mathrm{A}$팀이 승리해야 한다.\n따라서 구하는 확률은\n$${}_2\\mathrm{C}_1\\left(\\frac{1}{2}\\right)^1\\left(\\frac{1}{2}\\right)^1\\cdot\\frac{1}{2}=\\frac{1}{2}\\cdot\\frac{1}{2}=\\frac{1}{4}$$\n이다. 따라서 정답은 ①이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "배구 리그 7전 4선승제 우승 결정전 중계 화면: 4차전까지 A팀 2승, B팀 2승 표시",
      "constructionSpec": {
        "figureType": "scoreboard",
        "description": "배구 리그 7전 4선승제 우승 결정전 중계 화면: 4차전까지 A팀 2승, B팀 2승 표시",
        "state": {
          "round": 4,
          "A_wins": 2,
          "B_wins": 2
        },
        "sourceQid": "Q18"
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 표·곡선·도형 해석은 발문 시각 요소와 연동된다.",
      "constructionSpec": {
        "figureType": "scoreboard",
        "description": "배구 리그 7전 4선승제 우승 결정전 중계 화면: 4차전까지 A팀 2승, B팀 2승 표시",
        "state": {
          "round": 4,
          "A_wins": 2,
          "B_wins": 2
        },
        "sourceQid": "Q18"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "7차전 최종 우승 조건을 6차전 동률 + 7차전 승리로 분리해 독립시행 확률을 곱하는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "4차전 2승2패 상황에서 5,6차전 1승1패 후 7차전 승리 조건에 독립시행 확률 (1/2)*(1/2)=1/4 적용",
    "decisiveStep": "5,6차전 2C1*(1/2)^2=1/2와 7차전 1/2의 곱 1/4 산출",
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
    "integrationPattern": "MULTI_STEP",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q18",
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
    "content": "흰 공 $2$개와 검은 공 $6$개가 들어 있는 주머니가 있다. 한 개의 주사위를 한 번 던져서 나온 눈의 수가 $3$의 배수이면 이 주머니에서 임의로 $3$개의 공을 동시에 꺼내고, $3$의 배수가 아니면 이 주머니에서 임의로 $2$개의 공을 동시에 꺼낼 때, 꺼낸 공 중 흰 공이 $2$개일 확률은 $\\dfrac{q}{p}$이다. 서로소인 두 자연수 $p, q$에 대하여 $p+q$의 값은?",
    "choices": [
      "$83$",
      "$86$",
      "$89$",
      "$91$",
      "$95$"
    ],
    "answer": "③",
    "solution": "$3$의 배수 눈이 나올 확률은 $\\dfrac{1}{3}$, 아닐 확률은 $\\dfrac{2}{3}$이다.\n- $3$의 배수일 때($3$개 추출): 흰 공 $2$개일 확률은 $\\dfrac{{}_2\\mathrm{C}_2\\cdot {}_6\\mathrm{C}_1}{{}_8\\mathrm{C}_3}=\\dfrac{6}{56}=\\dfrac{3}{28}$이다.\n- $3$의 배수가 아닐 때($2$개 추출): 흰 공 $2$개일 확률은 $\\dfrac{{}_2\\mathrm{C}_2}{{}_8\\mathrm{C}_2}=\\dfrac{1}{28}$이다.\n따라서 구하는 확률은\n$$\\frac{1}{3}\\cdot\\frac{3}{28}+\\frac{2}{3}\\cdot\\frac{1}{28}=\\frac{5}{84}$$\n$p=84, q=5$이므로 $p+q=89$이다. 따라서 정답은 ③이다.",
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
    "difficultyReason": "1단계 주사위 결과에 따라 2단계 추출 표본 크기가 달라지는 전확률 계산 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "주사위 눈에 따라 3개 또는 2개 추출로 나누어 전확률 (1/3)(3/28)+(2/3)(1/28)=5/84 계산",
    "decisiveStep": "경우별 조합 확률 3/28, 1/28에 가중치 1/3, 2/3 곱해 5/84 산출",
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
    "crossConceptKeys": [
      "COUNTING"
    ],
    "conditionKeys": [
      "COND_DIVISIBILITY"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q19",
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
            "term": "전확률",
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
    "points": 4.5,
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
    "content": "다음은 '인간제로'라는 게임의 규칙이다.\n\n\n> **<보기>**\n> [규칙1] $4$명으로 한 모둠을 만들고 그중 $3$명을 $\\mathrm{A}$조, 나머지 $1$명을 $\\mathrm{B}$조라고 한다.\n> [규칙2] $\\mathrm{A}$조는 준비된 의자에 각각 앉고, $\\mathrm{B}$조는 그 앞에 선다.\n> [규칙3] $\\mathrm{B}$조가 $0, 1, 2, 3$ 중에서 하나를 같은 확률로, $\\mathrm A$조의 행동과 독립적으로 골라 외치면 그와 동시에 의자에 앉은 $\\mathrm{A}$조 세 사람은 각각 임의로 일어나거나 그대로 앉아 있는다.\n> [규칙4] 만약 $\\mathrm{B}$조가 외친 수와 의자에서 일어난 사람의 수가 같으면 $\\mathrm{B}$조가 이기고, 다르면 $\\mathrm{A}$조가 이긴다.\n\n\n게임을 $1$번 할 때, $\\mathrm{A}$조가 이길 확률은 $\\dfrac{q}{p}$이다. $p+q$의 값은? (단, $p$와 $q$는 서로소인 자연수이다.)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$\\mathrm{B}$조가 $0, 1, 2, 3$을 외칠 확률은 각각 $\\dfrac{1}{4}$이고, $\\mathrm{A}$조에서 일어난 사람이 $0, 1, 2, 3$명일 확률은 각각 $\\dfrac{1}{8}, \\dfrac{3}{8}, \\dfrac{3}{8}, \\dfrac{1}{8}$이다.\n$\\mathrm{B}$조가 이길 확률은\n$$\\frac{1}{4}\\left(\\frac{1}{8}+\\frac{3}{8}+\\frac{3}{8}+\\frac{1}{8}\\right)=\\frac{1}{4}$$\n따라서 $\\mathrm{A}$조가 이길 확률은 $1-\\dfrac{1}{4}=\\dfrac{3}{4}$이므로 $p=4, q=3$이고 $p+q=7$이다. 따라서 정답은 ⑤이다.",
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
    "difficultyReason": "3명의 독립 선택 확률과 4가지 외침 확률의 일치 확률을 여사건으로 처리하는 표준 문항이다.",
    "level": "중",
    "primaryMethod": "여사건인 B조 승리 확률 1/4을 구해 A조 승리 확률 3/4, p+q=7 산출",
    "decisiveStep": "1 - (1/4)*(1/8+3/8+3/8+1/8) = 3/4 도출",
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
      "INDEPENDENT_TRIALS"
    ],
    "conditionKeys": [],
    "integrationPattern": "COMPLEMENT",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q20",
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
            "term": "합",
            "src": "stem"
          }
        ],
        "method": [
          {
            "term": "여사건",
            "src": "stem"
          },
          {
            "term": "독립시행",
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
    "id": 21,
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
    "conceptClusterKey": "PROBABILITY",
    "category": "확률의 뜻과 활용 > 확률의 기본",
    "tags": [
      "확률",
      "확률의 뜻과 활용",
      "확률의 기본",
      "표본공간과 사건"
    ],
    "content": "좌표평면 위에 세 점 $\\mathrm{A}(1, 1)$, $\\mathrm{B}(7, 1)$, $\\mathrm{C}(1, 4)$를 꼭짓점으로 하는 삼각형 $\\mathrm{ABC}$가 있다. $1$부터 $6$까지의 자연수가 하나씩 적혀 있는 $6$개의 공이 들어 있는 주머니에서 공을 임의로 한 개씩 두 번 꺼낼 때, 나오는 공에 적힌 수를 차례로 $a, b$라 하자. 점 $\\mathrm{D}(a, b)$가 삼각형 $\\mathrm{ABC}$의 세 변 위에 있을 확률은? (단, 한 번 꺼낸 공은 주머니에 다시 넣지 않는다.)",
    "choices": [
      "$\\dfrac{1}{5}$",
      "$\\dfrac{4}{15}$",
      "$\\dfrac{7}{30}$",
      "$\\dfrac{3}{10}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "④",
    "solution": "비복원으로 $2$번 꺼내므로 전체 순서쌍 $(a, b)$는 $6\\times 5=30$개이고 $a\\ne b$이다.\n- 변 $\\mathrm{AC}$ ($x=1, 1\\le y\\le 4$): $(1,2), (1,3), (1,4)$의 $3$개이다.\n- 변 $\\mathrm{AB}$ ($y=1, 1\\le x\\le 7$): $(2,1), (3,1), (4,1), (5,1), (6,1)$의 $5$개이다.\n- 변 $\\mathrm{BC}$ ($x+2y=9, 1\\le x\\le 6$): $(5,2), (3,3), (1,4)$ 중 $a\\ne b$이고 중복되지 않은 점은 $(5,2)$의 $1$개이다.\n따라서 조건을 만족시키는 점은 $3+5+1=9$개이므로 구하는 확률은 $\\dfrac{9}{30}=\\dfrac{3}{10}$이다. 따라서 정답은 ④이다.",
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
    "difficultyReason": "직각삼각형 세 변 방정식 위의 격자점을 비복원 제약과 꼭짓점 중복을 피해 세는 상 난이도 문항이다.",
    "level": "상",
    "primaryMethod": "전체 30개 중 a!=b 제약 하에 세 변 AC(3개), AB(5개), BC(1개) 위 격자점을 세어 9/30=3/10 계산",
    "decisiveStep": "중복 및 a=b 제외 후 세 변 위 격자점 9개 도출",
    "rpm": {
      "majorUnit": "확률",
      "midUnit": "확률의 뜻과 활용",
      "l3": "확률의 기본",
      "l4": "표본공간과 사건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_PROBABILITY_PROPERTIES_APPLICATION",
      "templateKey": "TPL_PROBABILITY_BASIC_COUNT_RATIO",
      "why": "확률의 기본 > 표본공간과 사건"
    },
    "crossConceptKeys": [
      "COUNTING"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q21",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "src": "stem"
          },
          {
            "term": "격자점",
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
            "term": "비복원추출",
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
    "id": 22,
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "[서술형 1] $\\mathrm{A}, \\mathrm{B}, \\mathrm{C}, \\mathrm{D}, \\mathrm{E}, \\mathrm{F}$ 여섯 명의 사람이 일렬로 앉을 때, $\\mathrm{A}, \\mathrm{B}$가 서로 이웃하여 앉을 확률은 $a$이고, 위의 여섯 사람이 원형으로 앉을 때, $\\mathrm{A}, \\mathrm{B}$가 서로 이웃하여 앉을 확률은 $b$이다. $a+b$의 값을 구하시오. (단, 회전하여 일치하는 것은 같은 것으로 본다.)",
    "choices": [],
    "answer": "$\\dfrac{11}{15}$",
    "solution": "1) 일렬로 앉는 경우: 전체 $6!=720$가지 중 $\\mathrm{A}, \\mathrm{B}$를 한 묶음으로 묶으면 $5!\\times 2!=240$가지이므로 $a=\\dfrac{240}{720}=\\dfrac{1}{3}$이다.\n2) 원형으로 앉는 경우: 전체 $(6-1)!=5!=120$가지 중 $\\mathrm{A}, \\mathrm{B}$를 한 묶음으로 묶으면 $(5-1)!\\times 2!=48$가지이므로 $b=\\dfrac{48}{120}=\\dfrac{2}{5}$이다.\n따라서 $a+b=\\dfrac{1}{3}+\\dfrac{2}{5}=\\dfrac{11}{15}$이다.",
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
    "difficultyReason": "직선 배열과 원형 배열에서의 이웃 확률을 각각 계산해 합산하는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "6명 직선순열 이웃 확률 a=1/3과 원순열 이웃 확률 b=2/5를 각각 구해 합 11/15 산출",
    "decisiveStep": "a=1/3, b=2/5 계산 후 합 11/15 도출",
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
    "conditionKeys": [
      "COND_ADJACENT",
      "COND_CIRCULAR_ARRANGEMENT"
    ],
    "integrationPattern": "CASE_SPLIT",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "원",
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
            "term": "순열",
            "src": "stem"
          },
          {
            "term": "원순열",
            "src": "stem"
          }
        ],
        "condition": [
          {
            "term": "이웃",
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
    "id": 23,
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "[서술형 2] $P(A^c)=\\dfrac{4}{15}$, $P(A\\mid B)=\\dfrac{1}{3}$, $P(A^c\\cap B^c)=\\dfrac{1}{5}$이 성립할 때, $P(B\\mid A)$의 값을 구하시오.",
    "choices": [],
    "answer": "$\\dfrac{1}{22}$",
    "solution": "$P(A)=1-\\dfrac{4}{15}=\\dfrac{11}{15}$이고, 드모르간 법칙에 의해 $P(A\\cup B)=1-P(A^c\\cap B^c)=1-\\dfrac{1}{5}=\\dfrac{4}{5}=\\dfrac{12}{15}$이다.\n$P(A\\cap B)=x$라 두면 $P(A\\mid B)=\\dfrac{x}{P(B)}=\\dfrac{1}{3}$이므로 $P(B)=3x$이다.\n확률의 덧셈정리에 대입하면 $\\dfrac{12}{15}=\\dfrac{11}{15}+3x-x \\implies 2x=\\dfrac{1}{15} \\implies x=\\dfrac{1}{30}$이다.\n따라서 $P(B\\mid A)=\\dfrac{P(A\\cap B)}{P(A)}=\\dfrac{1/30}{11/15}=\\dfrac{1}{22}$이다.",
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
    "difficultyReason": "여사건, 드모르간 법칙, 덧셈정리, 조건부확률을 연립해 역조건부확률을 구하는 상 난이도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "드모르간 법칙으로 P(A U B)=4/5를 구하고 P(A n B)=x, P(B)=3x를 덧셈정리에 대입해 P(B|A)=1/22 산출",
    "decisiveStep": "12/15 = 11/15 + 2x에서 x=1/30 도출 후 (1/30)/(11/15)=1/22 계산",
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
    "integrationPattern": "EQUATION_SOLVE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q23",
      "format": "서술형",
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
    "id": 24,
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "[서술형 3] 다음 표는 어느 회사에서 $40$명의 직원을 대상으로 선호하는 야유회 장소를 조사한 것이다.\n\n\n| (단위: 명) | 강화도 | 설악산 | 합계 |\n| :---: | :---: | :---: | :---: |\n| 남자 | $a$ | $b$ | $25$ |\n| 여자 | $c$ | $d$ | $15$ |\n| 합계 | $24$ | $16$ | $40$ |\n\n\n직원 중에서 임의로 $1$명을 뽑을 때, 여자인 사건과 설악산을 선호하는 사람인 사건이 서로 독립이다. $d$의 값과 $a, b, c$의 값을 각각 구하시오. (단, $a, b, c, d$는 상수)",
    "choices": [],
    "answer": "$a=15, b=10, c=9, d=6$",
    "solution": "여자인 사건을 $F$, 설악산을 선호하는 사건을 $S$라 하면 두 사건이 서로 독립이므로 $P(F\\cap S)=P(F)P(S)$이다.\n$$\\frac{d}{40}=\\frac{15}{40}\\cdot\\frac{16}{40} \\implies d=\\frac{15\\times 16}{40}=6$$\n행과 열의 합에서 $c=15-6=9$, $b=16-6=10$, $a=25-10=15$이다. (실제로 $a+c=15+9=24$로 일치한다.)\n따라서 $a=15, b=10, c=9, d=6$이다.",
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
    "difficultyReason": "분할표에서 독립 조건으로 교집합 칸을 먼저 구하고 합계로 나머지 칸을 채우는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "독립 조건 d/40=(15/40)(16/40)으로 d=6을 구한 뒤 행·열 합으로 a=15, b=10, c=9 산출",
    "decisiveStep": "d=6 결정 후 나머지 빈칸 역산",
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
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q24",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "분할표",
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
    "id": 25,
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "[서술형 4] $1, 2, 3, 4, 5, 6$이 하나씩 적힌 공 $6$개가 들어 있는 주머니에서 공을 $1$개씩 네 번 꺼내어 적힌 숫자를 확인한다. 꺼낸 순서대로 공에 적힌 숫자를 $a, b, c, d$라 할 때, $a>d, b>d, c>d$를 만족할 확률을 구하시오. (단, 꺼낸 공은 다시 넣지 않는다.)",
    "choices": [],
    "answer": "$\\dfrac{1}{4}$",
    "solution": "비복원으로 꺼낸 네 수 $a, b, c, d$는 서로 다르므로 그중 최솟값은 유일하다.\n이 최솟값이 $a, b, c, d$ 네 자리 중 어느 자리에 올 확률도 대칭성에 의해 모두 같으므로 $d$가 최솟값일 확률은 $\\dfrac{1}{4}$이다.",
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
    "difficultyReason": "비복원 추출 4개 수의 크기 부등식 조건을 최솟값 위치 대칭성으로 해석해 푸는 표준 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "서로 다른 네 수에서 최솟값이 네 번째 자리 d에 놓일 대칭성 확률 1/4 산출",
    "decisiveStep": "a,b,c,d 중 최솟값이 d일 확률 1/4 도출",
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
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_SYMMETRY"
    ],
    "integrationPattern": "REINTERPRETATION",
    "item4slot": {
      "questionUid": "23_강남여고_2학기_중간_고2_확률과통계_유사_Q25",
      "format": "서술형",
      "slots": {
        "given": [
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
            "term": "대칭성",
            "src": "stem"
          },
          {
            "term": "비복원추출",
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
