/* 2023학년도 강남여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "23_강남여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_강남여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "23_강남여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_강남여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 25,
  "totalScore": 100.0,
  "generatedAt": "2026-12-01"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "두 다항식 $A=2x^3-x^2+3x-1$, $B=-x^3+ax^2-5x+4$에 대하여 $A-2B$의 $x^2$의 계수가 $5$일 때, 상수 $a$의 값은? [3.5점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-2$",
      "$2$",
      "$3$"
    ],
    "answer": "②",
    "solution": "$A-2B=(2x^3-x^2+3x-1)-2(-x^3+ax^2-5x+4)=4x^3+(-1-2a)x^2+13x-9$\n$x^2$의 계수가 $5$이므로 $-1-2a=5 \\implies -2a=6 \\implies a=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 차 $A-2B$에서 $x^2$의 계수 조건으로 미정계수를 역산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$A-2B=4x^3+(-1-2a)x^2+13x-9$를 정리해 $-1-2a=5$를 푼다.",
    "decisiveStep": "$-1-2a=5$에서 $a=-3$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$A-2B=4x^3+(-1-2a)x^2+13x-9$를 정리해 $-1-2a=5$를 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수가 $5$일 때, 상수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-x^2+3x-1$",
            "evidenceType": "IMPLIED",
            "justification": "동류항끼리 정리해 x^2의 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^3-x^2+3x-1$"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^2$의 계수가 $5$일 때"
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
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "수치대입법"
    ],
    "content": "등식 $3x^2+2x-4=a+b(x+1)+c(x+1)(x-1)$이 $x$에 대한 항등식일 때, 세 상수 $a$, $b$, $c$에 대하여 $a-b+c$의 값은? [3.5점]",
    "choices": [
      "$-4$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "주어진 항등식의 양변에\n$x=-1$을 대입하면 $3-2-4=a \\implies a=-3$\n$x=1$을 대입하면 $3+2-4=a+2b \\implies 1=-3+2b \\implies b=2$\n양변의 $x^2$의 계수를 비교하면 $c=3$이다.\n따라서 $a-b+c=-3-2+3=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 미정계수법 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 및 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 수치대입법과 최고차항 계수 비교를 결합해 세 미정계수의 식의 값을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x=-1$, $x=1$을 대입하고 $x^2$의 계수를 비교해 $a=-3, b=2, c=3$을 구한다.",
    "decisiveStep": "$a-b+c=-3-2+3=-2$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=-1$, $x=1$을 대입하고 $x^2$의 계수를 비교해 $a=-3, b=2, c=3$을 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a-b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식의 양변에",
            "evidenceType": "IMPLIED",
            "justification": "x=-1, 1을 대입하고 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $3x^2+2x-4=a+b(x+1)+c(x+1)(x-1)$이"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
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
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=x^3-2x^2+ax+4$를 $x-2$로 나누었을 때의 나머지가 $10$일 때, $P(x)$를 $x+1$로 나누었을 때의 나머지는? [3.5점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$0$",
      "$2$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $P(2)=10$이므로\n$2^3-2\\cdot 2^2+2a+4=10 \\implies 2a+4=10 \\implies a=3$\n따라서 $P(x)=x^3-2x^2+3x+4$이므로 $x+1$로 나누었을 때의 나머지는\n$P(-1)=(-1)^3-2(-1)^2+3(-1)+4=-1-2-3+4=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 두 번 적용만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리를 이용해 삼차다항식의 미정계수를 구한 뒤 다른 일차식으로 나눈 나머지를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$P(2)=10$에서 $a=3$을 구하고 $P(-1)$을 계산한다.",
    "decisiveStep": "$P(-1)=-1-2-3+4=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(2)=10$에서 $a=3$을 구하고 $P(-1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(2)=10$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3-2x^2+ax+4$를"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $10$일 때"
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
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "서로 같은 복소수"
    ],
    "content": "등식 $(2x+y)+(x-3y)i=5-i$를 만족시키는 두 실수 $x$, $y$에 대하여 $x^2+y^2$의 값은? (단, $i=\\sqrt{-1}$) [3.5점]",
    "choices": [
      "$5$",
      "$6$",
      "$8$",
      "$10$",
      "$13$"
    ],
    "answer": "①",
    "solution": "복소수가 서로 같을 조건에 의하여\n$2x+y=5$, $x-3y=-1$\n두 식을 연립하여 풀면 $7y=7 \\implies y=1$, $x=2$이다.\n따라서 $x^2+y^2=2^2+1^2=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 상등 조건으로 연립일차방정식을 풀어 제곱합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$2x+y=5$와 $x-3y=-1$을 연립해 $x=2, y=1$을 구한다.",
    "decisiveStep": "$x^2+y^2=2^2+1^2=5$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$2x+y=5$와 $x-3y=-1$을 연립해 $x=2, y=1$을 구한다."
    },
    "crossConceptKeys": [
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$x^2+y^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "실수부분",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "복소수 상등으로 실수부분과 허수부분을 비교함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(2x+y)+(x-3y)i=5-i$를 만족시키는"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $x$, $y$에 대하여"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "이차함수 $y=x^2-2ax+a+6$의 그래프가 직선 $y=2x-1$에 접하도록 하는 모든 실수 $a$의 값의 합은? [3.5점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$5$"
    ],
    "answer": "②",
    "solution": "이차함수의 그래프와 직선이 접하므로 방정식\n$x^2-2ax+a+6=2x-1 \\implies x^2-2(a+1)x+(a+7)=0$\n의 판별식 $\\dfrac{D}{4}=(a+1)^2-(a+7)=a^2+a-6=(a+3)(a-2)=0$\n따라서 $a=-3$ 또는 $a=2$이므로 모든 실수 $a$의 값의 합은 $-3+2=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 접선 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 D=0 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프와 직선이 접할 조건을 판별식으로 세워 가능한 모든 상수의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-2ax+a+6=2x-1$을 정리한 방정식의 판별식 $\\frac{D}{4}=0$을 푼다.",
    "decisiveStep": "$a^2+a-6=(a+3)(a-2)=0$에서 합 $-1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-2ax+a+6=2x-1$을 정리한 방정식의 판별식 $\\frac{D}{4}=0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "의 판별식 $\\dfrac{D}{4}=(a+1)^2-(a+7)=a^2+a-6=(a+3)(a-2)=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2ax+a+6$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "직선 $y=2x-1$에 접하도록 하는"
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
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "이차함수 $y=-x^2+4x+a$의 그래프와 직선 $y=x+3$의 한 교점의 $x$좌표가 $2$일 때, 이 이차함수의 최댓값은? (단, $a$는 상수이다.) [3.5점]",
    "choices": [
      "$1$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "③",
    "solution": "교점의 $x$좌표가 $2$이므로 직선 $y=x+3$ 위의 점의 $y$좌표는 $2+3=5$이다.\n이 점 $(2, 5)$가 이차함수 $y=-x^2+4x+a$의 그래프 위에 있으므로\n$-2^2+4\\cdot 2+a=5 \\implies 4+a=5 \\implies a=1$\n따라서 $y=-x^2+4x+1=-(x-2)^2+5$이므로 구하는 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "교점 좌표를 이용한 이차함수 최댓값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 대입 및 표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수와 직선의 한 교점의 $x$좌표로부터 미정계수를 구해 최댓값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "교점 $(2, 5)$를 $y=-x^2+4x+a$에 대입해 $a=1$을 구한 뒤 표준형으로 바꾼다.",
    "decisiveStep": "$y=-(x-2)^2+5$에서 최댓값 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "교점 $(2, 5)$를 $y=-x^2+4x+a$에 대입해 $a=1$을 구한 뒤 표준형으로 바꾼다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이 이차함수의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "한 교점의 $x$좌표가 $2$일 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+4x+a$의 그래프와 직선 $y=x+3$의"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "한 교점의 $x$좌표가 $2$일 때"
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
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "고차식 전개"
    ],
    "content": "다항식 $x(x-2)(x+2)(x+4)=x^4+4x^3+ax^2+bx+c$가 $x$에 대한 항등식일 때, 상수 $a$, $b$, $c$에 대하여 $a-b+c$의 값은? [3.5점]",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "③",
    "solution": "주어진 항등식의 양변에 $x=-1$을 대입하면\n$(-1)(-3)(1)(3)=(-1)^4+4(-1)^3+a(-1)^2+b(-1)+c$\n$9=1-4+a-b+c \\implies a-b+c=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차 항등식 계수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=-1 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱 항등식에서 $x=-1$ 대입 또는 공통부분 치환 전개로 계수의 교대합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "항등식 양변에 $x=-1$을 대입하여 $(-3)(-1)(1)(3)=1-4+a-b+c$를 푼다.",
    "decisiveStep": "$9=a-b+c-3$에서 $a-b+c=12$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "항등식 양변에 $x=-1$을 대입하여 $(-3)(-1)(1)(3)=1-4+a-b+c$를 푼다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a-b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "주어진 항등식의 양변에 $x=-1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=-1을 대입해 a-b+c의 값을 바로 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x(x-2)(x+2)(x+4)=x^4+4x^3+ax^2+bx+c$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때"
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
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "삼차다항식 $P(x)=x^3+ax^2+bx+c$를 $x+1$, $x-1$, $x-2$로 나누었을 때의 나머지가 모두 $4$일 때, $a+b+c$의 값은? [3.5점]",
    "choices": [
      "$-3$",
      "$-1$",
      "$0$",
      "$1$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "$P(-1)=P(1)=P(2)=4$이므로 $P(x)-4$는 $x+1, x-1, x-2$를 모두 인수로 갖는다.\n$P(x)$의 최고차항의 계수가 $1$이므로\n$P(x)=(x+1)(x-1)(x-2)+4=x^3-2x^2-x+6$\n따라서 $a=-2$, $b=-1$, $c=6$이므로 $a+b+c=-2+(-1)+6=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리를 이용한 삼차다항식 구성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 식 작성만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 일차식으로 나눈 나머지가 모두 같은 삼차다항식을 인수정리로 구성해 계수 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)-4=(x+1)(x-1)(x-2)$로 식을 세운 뒤 $x=1$을 대입하거나 전개한다.",
    "decisiveStep": "$P(x)=x^3-2x^2-x+6$에서 $a+b+c=-2-1+6=3$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(x)-4=(x+1)(x-1)(x-2)$로 식을 세운 뒤 $x=1$을 대입하거나 전개한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(x)-4$는 $x+1, x-1, x-2$를 모두 인수로 갖는다.",
            "evidenceType": "IMPLIED",
            "justification": "나머지가 같은 조건을 인수정리로 변환해 식을 세움"
          }
        ],
        "given": [
          {
            "term": "삼차식",
            "src": "stem",
            "quote": "삼차다항식 $P(x)=x^3+ax^2+bx+c$를"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 모두 $4$일 때"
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
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "다항식 $P(x)=x^4+x^3-7x^2-x+6$을 인수분해하였을 때, $P(x)$의 최고차항의 계수가 $1$인 모든 일차인수의 합은? [3.5점]",
    "choices": [
      "$4x-3$",
      "$4x-1$",
      "$4x$",
      "$4x+3$",
      "$4x+1$"
    ],
    "answer": "⑤",
    "solution": "$P(1)=1+1-7-1+6=0$, $P(-1)=1-1-7+1+6=0$이므로 $P(x)$는 $(x-1)(x+1)=x^2-1$을 인수로 갖는다.\n$P(x)$를 $x^2-1$로 나누면\n$P(x)=(x^2-1)(x^2+x-6)=(x+1)(x-1)(x-2)(x+3)$\n따라서 최고차항의 계수가 $1$인 모든 일차인수의 합은\n$(x+1)+(x-1)+(x-2)+(x+3)=4x+1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차식 인수분해와 일차인수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 일차식 덧셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 인수정리와 조립제법으로 네 일차식의 곱으로 인수분해한 뒤 모든 일차인수의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(1)=P(-1)=P(2)=P(-3)=0$을 이용해 $P(x)=(x+1)(x-1)(x-2)(x+3)$으로 인수분해한다.",
    "decisiveStep": "$(x+1)+(x-1)+(x-2)+(x+3)=4x+1$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$P(1)=P(-1)=P(2)=P(-3)=0$을 이용해 $P(x)=(x+1)(x-1)(x-2)(x+3)$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 일차인수의 합은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다항식 $P(x)=x^4+x^3-7x^2-x+6$을 인수분해하였을 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^4+x^3-7x^2-x+6$을"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "인수로 갖는다."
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
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_BASIC",
    "conceptClusterKey": "H15-SA-04-COMPLEX_BASIC",
    "category": "복소수 > 복소수의 뜻",
    "tags": [
      "복소수",
      "복소수의 뜻",
      "실수부·허수부"
    ],
    "content": "복소수 $z=x(2+i)-4(1-2i)$에 대하여 $z^2<0$이 되도록 하는 실수 $x$의 값은? (단, $i=\\sqrt{-1}$) [3.9점]",
    "choices": [
      "$-8$",
      "$-2$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$z=(2x-4)+(x+8)i$\n$z^2<0$이려면 $z$가 순허수이어야 하므로 $2x-4=0$이고 $x+8\\ne 0$이어야 한다.\n따라서 $x=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 제곱이 음의 실수가 될 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "순허수 조건 판정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 제곱이 음의 실수가 되는 조건이 순허수 조건과 동치임을 이용해 미지수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=(2x-4)+(x+8)i$에서 $z^2<0$이 되려면 실수부분이 $0$이고 허수부분이 $0$이 아니어야 한다.",
    "decisiveStep": "$2x-4=0$에서 $x=2$를 구하고 $x+8=10\\ne 0$을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z=(2x-4)+(x+8)i$에서 $z^2<0$이 되려면 실수부분이 $0$이고 허수부분이 $0$이 아니어야 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "$z^2<0$이려면 $z$가 순허수이어야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=x(2+i)-4(1-2i)$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$의 값은?"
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
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.9,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-DISCRIMINANT",
    "conceptClusterKey": "H15-SA-05-DISCRIMINANT",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "다음 <보기>의 $x$에 대한 이차방정식 중 실수 $k$의 값에 관계없이 항상 실근을 갖는 것만을 있는 대로 고른 것은? [3.9점]\n<보기>\nㄱ. $x^2-4kx+4k^2-1=0$\nㄴ. $x^2+2kx+k^2+2=0$\nㄷ. $(k^2+1)x^2-2kx-1=0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $\\dfrac{D}{4}=(-2k)^2-(4k^2-1)=1>0$이므로 항상 서로 다른 두 실근을 갖는다.\nㄴ. $\\dfrac{D}{4}=k^2-(k^2+2)=-2<0$이므로 항상 허근을 갖는다.\nㄷ. $k^2+1\\ne 0$이고 $\\dfrac{D}{4}=(-k)^2-(k^2+1)(-1)=2k^2+1>0$이므로 항상 서로 다른 두 실근을 갖는다.\n따라서 항상 실근을 갖는 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "매개변수 이차방정식의 실근 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부호 판정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "매개변수 $k$가 포함된 여러 이차방정식 중 $k$의 값에 관계없이 항상 실근을 갖는 방정식을 판별식으로 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "각 이차방정식의 판별식 $\\frac{D}{4}$를 계산해 항상 $0$ 이상인지 판정한다.",
    "decisiveStep": "ㄱ($1>0$), ㄷ($2k^2+1>0$)은 항상 실근을 갖고 ㄴ($-2<0$)은 허근을 가짐을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "각 이차방정식의 판별식 $\\frac{D}{4}$를 계산해 항상 $0$ 이상인지 판정한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "항상 실근을 갖는 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "ㄱ. $\\dfrac{D}{4}=(-2k)^2-(4k^2-1)=1>0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "각 방정식의 판별식 부호를 계산해 실근 여부를 판별함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 중"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값에 관계없이"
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
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "이차방정식 $x^2-3x+k=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^3+\\beta^3=9$를 만족시키는 상수 $k$의 값은? [4.0점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=k$이다.\n$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=3^3-3k\\cdot 3=27-9k=9$\n따라서 $9k=18 \\implies k=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 세제곱 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 세제곱 합이 주어졌을 때 근과 계수의 관계로 상수항을 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=3, \\alpha\\beta=k$를 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다.",
    "decisiveStep": "$27-9k=9$에서 $k=2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=3, \\alpha\\beta=k$를 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $k$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 조건을 만족하는 상수항 k를 구함"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=k$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+k=0$의"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=3^3-3k\\cdot 3=27-9k=9$"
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
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "$x+y=4$를 만족시키는 실수 $x$, $y$에 대하여 $-1\\le x\\le 3$일 때, $x^2+y^2$의 최댓값과 최솟값의 합은? [4.0점]",
    "choices": [
      "$26$",
      "$28$",
      "$32$",
      "$34$",
      "$36$"
    ],
    "answer": "④",
    "solution": "$y=4-x$이므로\n$x^2+y^2=x^2+(4-x)^2=2x^2-8x+16=2(x-2)^2+8$\n$-1\\le x\\le 3$에서 $x=2$일 때 최솟값은 $8$이고,\n$x=-1$일 때 최댓값은 $2(-1-2)^2+8=26$이다.\n따라서 최댓값과 최솟값의 합은 $26+8=34$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조건식이 있는 이차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "문자 소거 및 표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차관계식이 주어진 두 변수의 제곱합을 일변수 이차함수로 나타내어 제한 구간에서 최댓값과 최솟값의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=4-x$를 대입해 $x^2+y^2=2(x-2)^2+8$로 정리한 뒤 $-1\\le x\\le 3$에서 최대·최소를 구한다.",
    "decisiveStep": "최댓값 $26$, 최솟값 $8$을 구해 합 $34$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$y=4-x$를 대입해 $x^2+y^2=2(x-2)^2+8$로 정리한 뒤 $-1\\le x\\le 3$에서 최대·최소를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "최댓값과 최솟값의 합은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$x^2+y^2=x^2+(4-x)^2=2x^2-8x+16=2(x-2)^2+8$",
            "evidenceType": "IMPLIED",
            "justification": "y를 소거한 뒤 완전제곱식으로 변형해 최대·최소를 구함"
          }
        ],
        "given": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $x$, $y$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$x^2+y^2$의 최댓값과 최솟값의 합은?"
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
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "인수분해형"
    ],
    "content": "사차방정식 $x^4+x^3-x^2-7x-6=0$의 두 허근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^3+\\beta^3$의 값은? [4.0점]",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$-8$",
      "$-10$"
    ],
    "answer": "①",
    "solution": "$P(x)=x^4+x^3-x^2-7x-6$이라 하면 $P(2)=16+8-4-14-6=0$, $P(-1)=1-1-1+7-6=0$이다.\n조립제법을 이용하면 $(x-2)(x+1)(x^2+2x+3)=0$\n$x^2+2x+3=0$의 판별식 $\\dfrac{D}{4}=1-3=-2<0$이므로 두 허근 $\\alpha, \\beta$는 $x^2+2x+3=0$의 두 근이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=-2$, $\\alpha\\beta=3$이므로\n$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=(-2)^3-3\\cdot 3\\cdot(-2)=-8+18=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차방정식 인수분해와 허근 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 후 근과 계수의 관계 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차방정식을 인수분해하여 실근과 허근을 분리한 뒤 두 허근의 세제곱 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=2, x=-1$로 조립제법해 $(x-2)(x+1)(x^2+2x+3)=0$을 얻고 $x^2+2x+3=0$에 근과 계수의 관계를 적용한다.",
    "decisiveStep": "$\\alpha+\\beta=-2, \\alpha\\beta=3$에서 $\\alpha^3+\\beta^3=(-2)^3-3\\cdot 3\\cdot(-2)=10$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$x=2, x=-1$로 조립제법해 $(x-2)(x+1)(x^2+2x+3)=0$을 얻고 $x^2+2x+3=0$에 근과 계수의 관계를 적용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\alpha^3+\\beta^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 이용하면 $(x-2)(x+1)(x^2+2x+3)=0$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "사차방정식",
            "src": "stem",
            "quote": "사차방정식 $x^4+x^3-x^2-7x-6=0$의"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "두 허근을 $\\alpha$, $\\beta$라 할 때"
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
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "복소수 $z=a+bi$ ($a, b$는 $0$이 아닌 실수)에 대하여 $z^2+2z$가 실수일 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$이고, $\\bar{z}$는 $z$의 켤레복소수이다.) [4.0점]\n<보기>\nㄱ. $z+\\bar{z}=-2$\nㄴ. $z\\bar{z}>1$\nㄷ. $(z+1)^2>0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "$z^2+2z$가 실수이므로 $\\overline{z^2+2z}=z^2+2z$, 즉 $\\bar{z}^2+2\\bar{z}=z^2+2z$이다.\n$(z^2-\\bar{z}^2)+2(z-\\bar{z})=(z-\\bar{z})(z+\\bar{z}+2)=0$\n$b\\ne 0$이므로 $z\\ne \\bar{z}$이고, 따라서 $z+\\bar{z}=-2$이다. (ㄱ 참)\n$z+\\bar{z}=2a=-2 \\implies a=-1$이므로 $z\\bar{z}=a^2+b^2=1+b^2>1$이다. (ㄴ 참)\n$z+1=bi$이므로 $(z+1)^2=-b^2<0$이다. (ㄷ 거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 켤레복소수 실수 조건 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 항등식 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2+2z$가 실수라는 조건으로부터 켤레복소수의 합과 곱의 범위를 추론하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z^2+2z=\\bar{z}^2+2\\bar{z}$를 $(z-\\bar{z})(z+\\bar{z}+2)=0$으로 인수분해해 $z+\\bar{z}=-2$를 도출한다.",
    "decisiveStep": "$a=-1, b\\ne 0$이므로 $z\\bar{z}=1+b^2>1$은 참이고 $(z+1)^2=-b^2<0$은 거짓임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z^2+2z=\\bar{z}^2+2\\bar{z}$를 $(z-\\bar{z})(z+\\bar{z}+2)=0$으로 인수분해해 $z+\\bar{z}=-2$를 도출한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\bar{z}$는 $z$의 켤레복소수이다."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$(z^2-\\bar{z}^2)+2(z-\\bar{z})=(z-\\bar{z})(z+\\bar{z}+2)=0$",
            "evidenceType": "IMPLIED",
            "justification": "z^2+2z와 그 켤레복소수가 같음을 이용해 인수분해함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$z^2+2z$가 실수일 때"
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
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "conceptClusterKey": "H15-SA-07-SUBSTITUTION_SYSTEM",
    "category": "여러 가지 방정식 > 연립방정식",
    "tags": [
      "여러 가지 방정식",
      "연립방정식",
      "대칭식 활용"
    ],
    "content": "$x+y=1$, $x^2+y^2=-1$일 때, $x^{2024}+y^{2024}$의 값은? [4.1점]",
    "choices": [
      "$-1$",
      "$-2$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$(x+y)^2=x^2+2xy+y^2$에서 $1^2=-1+2xy \\implies xy=1$이다.\n따라서 $x, y$는 이차방정식 $t^2-t+1=0$의 두 근이므로\n$(t+1)(t^2-t+1)=t^3+1=0$에서 $x^3=-1, y^3=-1$, 즉 $x^6=1, y^6=1$이다.\n$2024=6\\cdot 337+2$이므로\n$x^{2024}+y^{2024}=(x^6)^{337}x^2+(y^6)^{337}y^2=x^2+y^2=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허근의 주기성을 이용한 고차 거듭제곱 합 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 구성 및 6주기 차수 축소만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭 연립방정식 $x+y=1, x^2+y^2=-1$의 두 복소수 해가 $t^2-t+1=0$의 근임을 이용해 $2024$제곱의 합을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$xy=1$을 구해 $x, y$가 $t^2-t+1=0$의 두 근이므로 $x^3=y^3=-1$, $x^6=y^6=1$임을 도출한다.",
    "decisiveStep": "$2024=6\\cdot 337+2$에서 $x^{2024}+y^{2024}=x^2+y^2=-1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "대칭식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
      "why": "$xy=1$을 구해 $x, y$가 $t^2-t+1=0$의 두 근이므로 $x^3=y^3=-1$, $x^6=y^6=1$임을 도출한다."
    },
    "crossConceptKeys": [
      "CC_SYMMETRIC_POLYNOMIAL_REDUCTION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x^{2024}+y^{2024}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "$x^6=1, y^6=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "t^3=-1로부터 6제곱 주기성을 도출해 지수를 축소함"
          }
        ],
        "given": [
          {
            "term": "대칭식",
            "src": "stem",
            "quote": "$x+y=1$, $x^2+y^2=-1$일 때",
            "evidenceType": "IMPLIED",
            "justification": "두 변수의 합과 제곱합 대칭식이 주어짐"
          }
        ],
        "condition": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "이차방정식 $t^2-t+1=0$의 두 근이므로"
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
    "id": 17,
    "sourceQid": "17",
    "sourceQuestionNo": "17",
    "displayNo": "17",
    "sourceOrdinal": 17,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "아래 그림과 같이 $3\\,\\text{m}$ 높이에서 공을 던졌더니 포물선 모양을 그리며 날아가 가장 높이 올라갔을 때의 높이가 $12\\,\\text{m}$였고, 던진 지점 바로 아래로부터 수평거리 $9\\,\\text{m}$인 지면의 지점에 떨어졌다. 공이 가장 높이 올라갔을 때, 던진 지점으로부터의 수평거리 $k$의 값은? [4.1점]",
    "choices": [
      "$9\\sqrt{3}-18$",
      "$18\\sqrt{3}-18$",
      "$18\\sqrt{3}-27$",
      "$27-9\\sqrt{3}$",
      "$27\\sqrt{3}-18$"
    ],
    "answer": "③",
    "solution": "던진 지점의 바로 아래 지면을 원점 $(0, 0)$이라 하면 던진 지점은 $(0, 3)$, 떨어진 지점은 $(9, 0)$, 최고점은 $(k, 12)$ ($0<k<9$)이다.\n이차함수 식을 $y=a(x-k)^2+12$라 하면\n$(0, 3)$ 대입: $ak^2+12=3 \\implies ak^2=-9$\n$(9, 0)$ 대입: $a(9-k)^2+12=0 \\implies a(9-k)^2=-12$\n두 식을 변끼리 나누면 $\\dfrac{(9-k)^2}{k^2}=\\dfrac{12}{9}=\\dfrac{4}{3}$이고 $0<k<9$이므로\n$\\dfrac{9-k}{k}=\\dfrac{2}{\\sqrt{3}} \\implies 9\\sqrt{3}-\\sqrt{3}k=2k \\implies (2+\\sqrt{3})k=9\\sqrt{3}$\n따라서 $k=\\dfrac{9\\sqrt{3}}{2+\\sqrt{3}}=9\\sqrt{3}(2-\\sqrt{3})=18\\sqrt{3}-27$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "지면과 높이 3m 출발점, 최고점 12m, 착지점 9m가 표시된 포물선 궤적 실생활 도형은 전용 실생활 삽화 작도 명세를 기술한다.",
      "spec": "수평 지면선 위 x=0 지점에서 높이 '3m' 수직선 꼭대기에서 출발하여 최고점 높이 '12m'(수직 점선 및 수평거리 'k' 표기)를 거쳐 지면 위 거리 '9m' 지점에 도달하는 위로 볼록한 포물선 궤적(파란색 실선)을 그린다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 꼭짓점 식 대입 및 분수식 풀이만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 궤적에서 시작점과 착지점, 최고점 높이 조건으로 꼭짓점의 수평거리 $k$에 대한 비례 방정식을 세워 푸는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$y=a(x-k)^2+12$에 $(0, 3)$과 $(9, 0)$을 대입한 두 식을 나누어 $\\frac{9-k}{k}=\\frac{2}{\\sqrt{3}}$을 푼다.",
    "decisiveStep": "$(2+\\sqrt{3})k=9\\sqrt{3}$을 유리화해 $k=18\\sqrt{3}-27$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$y=a(x-k)^2+12$에 $(0, 3)$과 $(9, 0)$을 대입한 두 식을 나누어 $\\frac{9-k}{k}=\\frac{2}{\\sqrt{3}}$을 푼다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "수평거리 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "이차함수 식을 $y=a(x-k)^2+12$라 하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "포물선",
            "src": "stem",
            "quote": "포물선 모양을 그리며"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "가장 높이 올라갔을 때의 높이가 $12\\,\\text{m}$였고",
            "evidenceType": "IMPLIED",
            "justification": "포물선 궤적의 최고점 높이가 12m인 조건"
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
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "등식 $\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\dfrac{1}{i^3}+\\cdots+\\dfrac{1}{i^n}=-1-i$가 성립하도록 하는 $100$ 이하의 자연수 $n$의 개수는? (단, $i=\\sqrt{-1}$이다.) [4.1점]",
    "choices": [
      "$20$",
      "$22$",
      "$24$",
      "$25$",
      "$26$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{1}{i}=-i$, $\\dfrac{1}{i^2}=-1$, $\\dfrac{1}{i^3}=i$, $\\dfrac{1}{i^4}=1$이므로 연속한 $4$개 항의 합은 $-i-1+i+1=0$이다.\n$n=1$일 때 $-i$, $n=2$일 때 $-1-i$, $n=3$일 때 $-1$, $n=4$일 때 $0$이고 이후 $4$개 주기로 반복된다.\n따라서 등식이 성립하는 $n$은 $n=4k-2$ ($k$는 자연수) 꼴이므로 $100$ 이하의 자연수는 $2, 6, 10, \\dots, 98$로 총 $25$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 역수 거듭제곱 합 조건 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 부분합 확인만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "허수단위 $i$의 역수 거듭제곱의 부분합이 특정 복소수 $-1-i$가 되도록 하는 $100$ 이하의 자연수 $n$의 주기와 개수를 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$n=1, 2, 3, 4$일 때의 부분합 $-i, -1-i, -1, 0$의 $4$주기를 확인한다.",
    "decisiveStep": "$n=4k-2$ ($1\\le n\\le 100$)를 만족하는 자연수 $n$의 개수 $25$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$n=1, 2, 3, 4$일 때의 부분합 $-i, -1-i, -1, 0$의 $4$주기를 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $n$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "거듭제곱",
            "src": "solution",
            "quote": "이후 $4$개 주기로 반복된다.",
            "evidenceType": "IMPLIED",
            "justification": "i의 역수 거듭제곱 부분합의 4주기를 이용함"
          }
        ],
        "given": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$이다."
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $\\dfrac{1}{i}+\\dfrac{1}{i^2}+\\dfrac{1}{i^3}+\\cdots+\\dfrac{1}{i^n}=-1-i$가 성립하도록 하는"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "두 이차함수 $y=f(x)$, $y=g(x)$의 그래프가 아래 그림과 같을 때, 방정식 $f(x)-g(x)=0$의 $\\beta$ 이외의 근은? (단, 점 $P$는 포물선 $y=f(x)$의 꼭짓점이고, $f(x)$, $g(x)$의 $x^2$의 계수는 각각 $1$, $-2$이다.) [4.1점]",
    "choices": [
      "$\\dfrac{\\alpha+\\beta}{2}$",
      "$\\dfrac{\\alpha+2\\beta}{3}$",
      "$\\dfrac{3\\alpha+\\beta}{4}$",
      "$\\dfrac{\\alpha+3\\beta}{4}$",
      "$\\dfrac{2\\alpha+\\beta}{3}$"
    ],
    "answer": "⑤",
    "solution": "그래프에서 $y=f(x)$의 두 $x$절편이 $\\alpha, \\beta$이고 $x^2$의 계수가 $1$이므로 $f(x)=(x-\\alpha)(x-\\beta)$이다.\n포물선 $y=f(x)$의 꼭짓점 $P$의 $x$좌표는 $\\dfrac{\\alpha+\\beta}{2}$이므로, $y=g(x)$의 두 $x$절편은 $\\dfrac{\\alpha+\\beta}{2}$와 $\\beta$이다.\n$g(x)$의 $x^2$의 계수가 $-2$이므로 $g(x)=-2\\left(x-\\dfrac{\\alpha+\\beta}{2}\\right)(x-\\beta)$이다.\n따라서\n$f(x)-g(x)=(x-\\beta)\\left\\{(x-\\alpha)+2\\left(x-\\dfrac{\\alpha+\\beta}{2}\\right)\\right\\}=(x-\\beta)(3x-2\\alpha-\\beta)=0$\n이므로 $\\beta$ 이외의 근은 $x=\\dfrac{2\\alpha+\\beta}{3}$이다.",
    "questionPlan": {
      "status": "OK",
      "engine": "polynomial-spike-v1",
      "plotType": "2D_FUNCTION_PLOT",
      "domain": [
        -2,
        6
      ],
      "range": [
        -4,
        6
      ],
      "curves": [
        {
          "id": "f",
          "expr": "(x - 0)*(x - 4)",
          "color": "#111111",
          "label": "y = f(x)"
        },
        {
          "id": "g",
          "expr": "-2*(x - 2)*(x - 4)",
          "color": "#2563eb",
          "label": "y = g(x)"
        }
      ],
      "points": [
        {
          "x": 0,
          "y": 0,
          "label": "α"
        },
        {
          "x": 2,
          "y": 0,
          "label": "P의 x좌표"
        },
        {
          "x": 4,
          "y": 0,
          "label": "β"
        },
        {
          "x": 2,
          "y": -4,
          "label": "P"
        }
      ]
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x절편을 이용한 두 이차함수 식 작성 및 인수분해만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차함수의 그래프에서 꼭짓점과 $x$절편 관계를 읽어 식을 세운 뒤 방정식 $f(x)-g(x)=0$의 나머지 한 근을 $\\alpha, \\beta$로 나타내는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=(x-\\alpha)(x-\\beta)$와 $g(x)=-2\\left(x-\\frac{\\alpha+\\beta}{2}\\right)(x-\\beta)$를 세워 $f(x)-g(x)=0$을 인수분해한다.",
    "decisiveStep": "$(x-\\beta)(3x-2\\alpha-\\beta)=0$에서 $\\beta$ 이외의 근 $\\dfrac{2\\alpha+\\beta}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$f(x)=(x-\\alpha)(x-\\beta)$와 $g(x)=-2\\left(x-\\frac{\\alpha+\\beta}{2}\\right)(x-\\beta)$를 세워 $f(x)-g(x)=0$을 인수분해한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "방정식 $f(x)-g(x)=0$의 $\\beta$ 이외의 근은?",
            "evidenceType": "IMPLIED",
            "justification": "방정식의 나머지 한 실근을 alpha, beta로 나타냄"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$f(x)=(x-\\alpha)(x-\\beta)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "공통인수 x-beta로 묶어 인수분해함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $y=f(x)$, $y=g(x)$의 그래프가"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "점 $P$는 포물선 $y=f(x)$의 꼭짓점이고"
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
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-13",
    "subUnitKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "conceptClusterKey": "H15-SA-13-QUADRATIC_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "조건식 활용"
    ],
    "content": "두 포물선 $C_1: y=x^2-6x+4$, $C_2: y=-x^2+2x+4$가 두 점 $A$, $B$에서 만난다. $y$축에 평행하고 두 점 $A$, $B$ 사이를 지나는 직선을 그어 두 포물선 $C_1$, $C_2$와 만나는 점을 각각 $P$, $Q$라 할 때, 사각형 $APBQ$의 넓이의 최댓값은? [4.1점]",
    "choices": [
      "$12$",
      "$16$",
      "$20$",
      "$24$",
      "$32$"
    ],
    "answer": "②",
    "solution": "두 포물선의 교점의 $x$좌표는 $x^2-6x+4=-x^2+2x+4 \\implies 2x^2-8x=0 \\implies x=0$ 또는 $x=4$이다.\n$0<t<4$인 직선 $x=t$에 대하여 두 점 $P, Q$ 사이의 거리는\n$\\overline{PQ}=(-t^2+2t+4)-(t^2-6t+4)=-2t^2+8t=-2(t-2)^2+8$\n따라서 $t=2$일 때 $\\overline{PQ}$의 최댓값은 $8$이다.\n사각형 $APBQ$의 넓이는 $\\triangle APB+\\triangle AQB=\\dfrac{1}{2}\\cdot\\overline{PQ}\\cdot(4-0)=2\\overline{PQ}$이므로 넓이의 최댓값은 $2\\cdot 8=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 포물선 사이 사각형 넓이 최대 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "교점 계산 후 선분 길이 이차함수 최대화만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 포물선의 두 교점 사이에 내접하는 사각형 $APBQ$의 넓이를 $y$축에 평행한 선분의 길이 최댓값으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 포물선의 교점 $x=0, 4$를 구하고 선분 $PQ$의 길이 $-2t^2+8t$의 최댓값 $8$을 구한다.",
    "decisiveStep": "사각형 넓이 $\\dfrac{1}{2}\\cdot\\overline{PQ}\\cdot(4-0)=2\\overline{PQ}$의 최댓값 $16$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "두 포물선의 교점 $x=0, 4$를 구하고 선분 $PQ$의 길이 $-2t^2+8t$의 최댓값 $8$을 구한다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "사각형 $APBQ$의 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$t=2$일 때 $\\overline{PQ}$의 최댓값은 $8$이다.",
            "evidenceType": "IMPLIED",
            "justification": "선분 PQ의 길이를 완전제곱식으로 변형해 최댓값을 구함"
          }
        ],
        "given": [
          {
            "term": "포물선",
            "src": "stem",
            "quote": "두 포물선 $C_1: y=x^2-6x+4$, $C_2: y=-x^2+2x+4$가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "두 포물선의 교점의 $x$좌표는"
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
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "모든 실수 $x$에 대하여 두 이차다항식 $P(x)$, $Q(x)$가 다음 조건을 만족시킨다. [4.2점]\n(가) $P(x)+Q(x)=2$\n(나) $P(x)^3+Q(x)^3=6x^4-12x^3+6x^2+2$\n$P(x)$의 최고차항의 계수가 양수일 때, $P(2)+Q(1)$의 값은?",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$P(x)^3+Q(x)^3=\\{P(x)+Q(x)\\}^3-3P(x)Q(x)\\{P(x)+Q(x)\\}=8-6P(x)Q(x)$\n조건 (나)와 비교하면\n$8-6P(x)Q(x)=6x^4-12x^3+6x^2+2 \\implies P(x)Q(x)=-x^4+2x^3-x^2+1$\n$P(x)Q(x)=1-x^2(x-1)^2=(1+x^2-x)(1-x^2+x)=(x^2-x+1)(-x^2+x+1)$\n두 인수의 합이 $2$이고 $P(x)$의 최고차항의 계수가 양수이므로\n$P(x)=x^2-x+1$, $Q(x)=-x^2+x+1$\n따라서 $P(2)+Q(1)=(4-2+1)+(-1+1+1)=3+1=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 곱셈공식 변형과 인수분해 고난도 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 합 변형 및 합차 인수분해만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이차다항식의 합과 세제곱 합의 항등식으로부터 곱 $P(x)Q(x)$를 역산하고 인수분해해 $P(x), Q(x)$를 결정하는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$(P+Q)^3-3PQ(P+Q)=P^3+Q^3$에서 $P(x)Q(x)=1-x^2(x-1)^2$을 구해 합차 공식으로 인수분해한다.",
    "decisiveStep": "$P(x)=x^2-x+1, Q(x)=-x^2+x+1$을 확정하고 $P(2)+Q(1)=3+1=4$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$(P+Q)^3-3PQ(P+Q)=P^3+Q^3$에서 $P(x)Q(x)=1-x^2(x-1)^2$을 구해 합차 공식으로 인수분해한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_POSITIVE_REAL",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q21",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$P(2)+Q(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$P(x)^3+Q(x)^3=\\{P(x)+Q(x)\\}^3-3P(x)Q(x)\\{P(x)+Q(x)\\}=8-6P(x)Q(x)$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 공식을 변형해 P(x)Q(x)를 구함"
          }
        ],
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "두 이차다항식 $P(x)$, $Q(x)$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 대해 성립하는 항등식 조건"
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
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-06",
    "subUnitKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "conceptClusterKey": "H15-SA-06-ROOT_COEFFICIENT_RELATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근의 합·곱"
    ],
    "content": "이차방정식 $3x^2-9x+5=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값을 이차방정식의 근과 계수의 관계를 이용하여 구하는 풀이 과정과 답을 서술하시오. [5점]",
    "choices": [],
    "answer": "$\\dfrac{17}{5}$",
    "solution": "이차방정식 $3x^2-9x+5=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=\\dfrac{5}{3}$이다.\n따라서\n$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}=\\dfrac{\\alpha^2+\\beta^2}{\\alpha\\beta}=\\dfrac{(\\alpha+\\beta)^2-2\\alpha\\beta}{\\alpha\\beta}=\\dfrac{3^2-2\\cdot\\dfrac{5}{3}}{\\dfrac{5}{3}}=\\dfrac{\\dfrac{17}{3}}{\\dfrac{5}{3}}=\\dfrac{17}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분 및 대칭식 변형만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근에 대하여 근과 계수의 관계를 이용해 대칭식 $\\frac{\\beta}{\\alpha}+\\frac{\\alpha}{\\beta}$의 값을 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$\\alpha+\\beta=3, \\alpha\\beta=\\frac{5}{3}$를 구하고 $\\frac{\\alpha^2+\\beta^2}{\\alpha\\beta}$를 계산한다.",
    "decisiveStep": "$\\dfrac{9-\\frac{10}{3}}{\\frac{5}{3}}=\\dfrac{17}{5}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=3, \\alpha\\beta=\\frac{5}{3}$를 구하고 $\\frac{\\alpha^2+\\beta^2}{\\alpha\\beta}$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\beta}{\\alpha}+\\dfrac{\\alpha}{\\beta}$의 값을"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "stem",
            "quote": "근과 계수의 관계를 이용하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $3x^2-9x+5=0$의"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 근을 $\\alpha$, $\\beta$라 할 때",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 두 근이 주어짐"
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
    "sourceQid": "23",
    "sourceQuestionNo": "23",
    "displayNo": "23",
    "sourceOrdinal": 23,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "conceptClusterKey": "H15-SA-05-EQUATION_FUNCTION_RELATION",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "이차함수 $y=ax^2$의 그래프와 직선 $y=3x+4$가 서로 다른 두 점 $A(-1, 1)$, $B(m, n)$에서 만날 때, $a+m+n$의 값을 구하는 풀이 과정과 답을 서술하시오. [5점]",
    "choices": [],
    "answer": "$21$",
    "solution": "점 $A(-1, 1)$이 이차함수 $y=ax^2$의 그래프 위의 점이므로 $1=a(-1)^2 \\implies a=1$이다.\n이차함수 $y=x^2$과 직선 $y=3x+4$의 교점의 $x$좌표는\n$x^2=3x+4 \\implies x^2-3x-4=(x-4)(x+1)=0 \\implies x=-1$ 또는 $x=4$\n점 $B(m, n)$은 $A$와 다른 교점이므로 $m=4$, $n=4^2=16$이다.\n따라서 $a+m+n=1+4+16=21$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 교점 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 대입 및 이차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 한 교점의 좌표로부터 이차항의 계수를 결정하고 나머지 교점의 좌표를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "점 $(-1, 1)$을 대입해 $a=1$을 구하고 방정식 $x^2=3x+4$를 풀어 $B(4, 16)$을 구한다.",
    "decisiveStep": "$a=1, m=4, n=16$에서 $a+m+n=21$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "점 $(-1, 1)$을 대입해 $a=1$을 구하고 방정식 $x^2=3x+4$를 풀어 $B(4, 16)$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q23",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+m+n$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "교점의 $x$좌표는",
            "evidenceType": "IMPLIED",
            "justification": "연립방정식을 풀어 나머지 교점의 좌표를 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=ax^2$의 그래프와 직선 $y=3x+4$가"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점 $A(-1, 1)$, $B(m, n)$에서 만날 때"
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
    "sourceQid": "24",
    "sourceQuestionNo": "24",
    "displayNo": "24",
    "sourceOrdinal": 24,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "다항식 $f(x)$를 $x+1$로 나누었을 때의 몫은 $Q(x)$, 나머지는 $-3$이고, $Q(x)$를 $x-3$으로 나누었을 때의 나머지는 $4$이다. $f(x)$를 $(x+1)(x-3)$으로 나누었을 때의 나머지를 $ax+b$라 할 때, 두 상수 $a$, $b$의 값을 구하는 풀이 과정과 답을 서술하시오. [5점]",
    "choices": [],
    "answer": "$a=4$, $b=1$",
    "solution": "나눗셈의 관계식에 의하여 $f(x)=(x+1)Q(x)-3$이고, $Q(x)=(x-3)Q_1(x)+4$이다.\n이를 대입하면\n$f(x)=(x+1)\\{(x-3)Q_1(x)+4\\}-3=(x+1)(x-3)Q_1(x)+4(x+1)-3$\n$=(x+1)(x-3)Q_1(x)+4x+1$\n따라서 나머지는 $4x+1$이므로 $a=4$, $b=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "몫의 나머지정리 연쇄 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 연쇄 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈의 몫 $Q(x)$에 대한 나머지정리를 연쇄 적용해 이차식으로 나눈 나머지의 계수를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=(x+1)Q(x)-3$에 $Q(x)=(x-3)Q_1(x)+4$를 대입해 정리한다.",
    "decisiveStep": "$f(x)=(x+1)(x-3)Q_1(x)+4x+1$에서 $a=4, b=1$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x)=(x+1)Q(x)-3$에 $Q(x)=(x-3)Q_1(x)+4$를 대입해 정리한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q24",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $ax+b$라 할 때"
          }
        ],
        "method": [
          {
            "term": "다항식의나눗셈",
            "src": "solution",
            "quote": "나눗셈의 관계식에 의하여",
            "evidenceType": "IMPLIED",
            "justification": "몫 Q(x)의 나눗셈 관계식을 연쇄 대입함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x+1$로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지는 $-3$이고"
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
    "sourceQid": "25",
    "sourceQuestionNo": "25",
    "displayNo": "25",
    "sourceOrdinal": 25,
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-EQUATION_APPLICATION",
    "conceptClusterKey": "H15-SA-07-EQUATION_APPLICATION",
    "category": "여러 가지 방정식 > 방정식의 활용",
    "tags": [
      "여러 가지 방정식",
      "방정식의 활용",
      "근의 조건"
    ],
    "content": "방정식 $x^3=1$의 한 허근을 $\\omega$라 할 때, 자연수 $n$에 대하여 함수 $f(n)$을\n$f(n)=\\dfrac{\\omega^n}{\\omega^{2n}+1}$\n이라 하자. $f(1)+f(2)+f(3)+\\cdots+f(22)$의 값을 구하는 풀이 과정과 답을 서술하시오. [5점]",
    "choices": [],
    "answer": "$-\\dfrac{23}{2}$",
    "solution": "$\\omega^3=1$이고 $\\omega^2+\\omega+1=0$이므로\n$f(1)=\\dfrac{\\omega}{\\omega^2+1}=\\dfrac{\\omega}{-\\omega}=-1$\n$f(2)=\\dfrac{\\omega^2}{\\omega^4+1}=\\dfrac{\\omega^2}{\\omega+1}=\\dfrac{\\omega^2}{-\\omega^2}=-1$\n$f(3)=\\dfrac{\\omega^3}{\\omega^6+1}=\\dfrac{1}{1+1}=\\dfrac{1}{2}$\n$\\omega^3=1$이므로 $f(n+3)=f(n)$이 성립하고 $f(1)+f(2)+f(3)=-1-1+\\dfrac{1}{2}=-\\dfrac{3}{2}$이다.\n$22=3\\cdot 7+1$이므로\n$f(1)+f(2)+\\cdots+f(22)=7\\left(-\\dfrac{3}{2}\\right)+f(1)=-\\dfrac{21}{2}-1=-\\dfrac{23}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근과 주기 함수 합 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3주기 합산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식 $x^3=1$의 허근 $\\omega$의 3주기성을 이용해 분수 수열 $f(n)=\\frac{\\omega^n}{\\omega^{2n}+1}$의 합을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$\\omega^3=1$과 $\\omega^2+\\omega+1=0$을 이용해 $f(1)=-1, f(2)=-1, f(3)=\\frac{1}{2}$의 3주기를 구한다.",
    "decisiveStep": "$22=3\\cdot 7+1$에서 $7\\left(-\\frac{3}{2}\\right)+(-1)=-\\frac{23}{2}$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$\\omega^3=1$과 $\\omega^2+\\omega+1=0$을 이용해 $f(1)=-1, f(2)=-1, f(3)=\\frac{1}{2}$의 3주기를 구한다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_강남여고_1학기_중간_고1_유사2_Q25",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$f(1)+f(2)+f(3)+\\cdots+f(22)$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $\\omega$라 할 때",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "방정식 $x^3=1$의"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$에 대하여"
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
