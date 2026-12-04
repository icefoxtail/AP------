/* 2022학년도 복성고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_복성고_1학기_중간_고1_유사2";
window.examDisplayTitle = "22_복성고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "22_복성고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/22_복성고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100.0,
  "generatedAt": "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-COORDINATE_METRIC",
    "conceptClusterKey": "H15-SA-09-COORDINATE_METRIC",
    "category": "평면좌표 > 두 점 사이의 거리",
    "tags": [
      "평면좌표",
      "두 점 사이의 거리",
      "거리 공식"
    ],
    "content": "두 점 $\\mathrm{A}(a, -2)$, $\\mathrm{B}(3, 4)$ 사이의 거리가 $3\\sqrt{5}$일 때, 모든 실수 $a$의 값의 합은? [3점]",
    "choices": [
      "$6$",
      "$3$",
      "$9$",
      "$0$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "두 점 사이의 거리 공식에 의해 $(3-a)^2+\\{4-(-2)\\}^2=(3\\sqrt{5})^2$이다.\n$(a-3)^2+36=45 \\implies (a-3)^2=9$이므로 $a-3=\\pm 3$, 즉 $a=6$ 또는 $a=0$이다.\n따라서 모든 실수 $a$의 값의 합은 $6+0=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 점 사이의 거리 공식을 적용하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "거리 공식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 점 사이의 거리 공식으로 미지수 $a$에 대한 이차방정식을 세우고 모든 $a$의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$\\overline{\\mathrm{AB}}^2=(3-a)^2+6^2=45$를 풀어 두 실수 $a$의 합을 구한다.",
    "decisiveStep": "$(a-3)^2=9$에서 $a=6$ 또는 $a=0$을 구해 합 $6$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "두 점 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_DISTANCE",
      "templateKey": "TPL_COORD_DISTANCE_DIRECT",
      "why": "$\\overline{\\mathrm{AB}}^2=(3-a)^2+6^2=45$를 풀어 두 실수 $a$의 합을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $\\mathrm{A}(a, -2)$, $\\mathrm{B}(3, 4)$ 사이의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리가 $3\\sqrt{5}$일 때,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 합은?"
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
    "points": 3.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-11",
    "subUnitKey": "H15-SA-11-CIRCLE_EQUATION",
    "conceptClusterKey": "H15-SA-11-CIRCLE_EQUATION",
    "category": "원의 방정식 > 원의 방정식",
    "tags": [
      "원의 방정식",
      "원의 방정식",
      "일반형에서 원 찾기"
    ],
    "content": "방정식 $x^2+y^2-6x+4y+k=0$이 나타내는 도형이 반지름의 길이가 $3$인 원일 때, 중심의 좌표를 $(a, b)$라 하자. $a+b+k$의 값은? (단, $k$는 상수이다.) [3점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "⑤",
    "solution": "주어진 방정식을 표준형으로 변형하면 $(x-3)^2+(y+2)^2=13-k$이다.\n반지름의 길이가 $3$이므로 $13-k=3^2=9 \\implies k=4$이고, 중심의 좌표는 $(3, -2)$이다.\n따라서 $a=3, b=-2, k=4$이므로 $a+b+k=3-2+4=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "원의 일반형에서 중심과 반지름을 구하는 순수 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원의 일반형을 표준형으로 고쳐 중심의 좌표와 미지수 $k$를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "완전제곱식으로 변형해 $(x-3)^2+(y+2)^2=13-k$를 얻고 반지름 조건을 적용한다.",
    "decisiveStep": "$13-k=9$에서 $k=4$, 중심 $(3, -2)$를 구해 $a+b+k=5$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "원의 방정식",
      "l3": "원의 방정식",
      "l4": "일반형에서 원 찾기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_CIRCLE_EQUATION",
      "templateKey": "TM_CIRCLE_EXISTENCE_CONDITION",
      "why": "완전제곱식으로 변형해 $(x-3)^2+(y+2)^2=13-k$를 얻고 반지름 조건을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "원",
            "src": "stem",
            "quote": "반지름의 길이가 $3$인 원일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "주어진 방정식을 표준형으로 변형하면",
            "evidenceType": "IMPLIED",
            "justification": "원의 일반형을 완전제곱식으로 정리해 중심과 반지름을 구함"
          }
        ],
        "condition": [
          {
            "term": "중심",
            "src": "stem",
            "quote": "중심의 좌표를 $(a, b)$라 하자."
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
    "wide": true,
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
    "content": "두 다항식 $A=x^2-2xy+3y^2$, $B=2x^2+xy-y^2$에 대하여 $3A-2B$는? [3.5점]",
    "choices": [
      "$x^2-8xy+11y^2$",
      "$-x^2-4xy+7y^2$",
      "$-x^2-8xy+7y^2$",
      "$-x^2-8xy+11y^2$",
      "$x^2+8xy-11y^2$"
    ],
    "answer": "④",
    "solution": "$3A-2B=3(x^2-2xy+3y^2)-2(2x^2+xy-y^2)$\n$=(3x^2-6xy+9y^2)-(4x^2+2xy-2y^2)=-x^2-8xy+11y^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 사칙연산 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 실수배와 뺄셈을 동류항끼리 정리하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$3A$와 $2B$를 각각 계산한 뒤 동류항끼리 뺀다.",
    "decisiveStep": "$(3-4)x^2+(-6-2)xy+(9+2)y^2=-x^2-8xy+11y^2$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$3A$와 $2B$를 각각 계산한 뒤 동류항끼리 뺀다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=x^2-2xy+3y^2$,"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$3A-2B$는?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=x^2-2xy+3y^2$,",
            "evidenceType": "IMPLIED",
            "justification": "분배법칙과 동류항 정리를 적용함"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$3A-2B$는?"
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
    "wide": true,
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
      "미정계수법"
    ],
    "content": "등식 $(2x+a)(bx-3)=6x^2+cx-12$가 $x$에 대한 항등식일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [3.5점]",
    "choices": [
      "$7$",
      "$9$",
      "$11$",
      "$13$",
      "$15$"
    ],
    "answer": "④",
    "solution": "좌변을 전개하면 $2bx^2+(ab-6)x-3a=6x^2+cx-12$이다.\n양변의 계수를 비교하면 $2b=6 \\implies b=3$, $-3a=-12 \\implies a=4$, $c=ab-6=12-6=6$이다.\n따라서 $a+b+c=4+3+6=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 미정계수법 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식의 곱을 전개해 항등식의 계수비교법으로 미정계수를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌변을 전개한 $2bx^2+(ab-6)x-3a$와 우변의 계수를 비교한다.",
    "decisiveStep": "$b=3, a=4, c=6$을 구해 $a+b+c=13$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "좌변을 전개한 $2bx^2+(ab-6)x-3a$와 우변의 계수를 비교한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "양변의 계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "전개 후 동류항의 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$, $b$, $c$에 대하여"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-LINE_EQUATION",
    "conceptClusterKey": "H15-SA-10-LINE_EQUATION",
    "category": "직선의 방정식 > 직선의 방정식",
    "tags": [
      "직선의 방정식",
      "직선의 방정식",
      "한 점과 기울기"
    ],
    "content": "직선 $2x-y+5=0$에 평행하고 점 $(1, -3)$을 지나는 직선의 방정식을 $y=f(x)$라 할 때, $f(4)$의 값은? [4점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "⑤",
    "solution": "직선 $2x-y+5=0$, 즉 $y=2x+5$와 평행하므로 구하는 직선의 기울기는 $2$이다.\n점 $(1, -3)$을 지나므로 $y=2(x-1)-3=2x-5$이다.\n따라서 $f(x)=2x-5$이고 $f(4)=2\\cdot 4-5=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행 조건과 한 점을 이용한 직선의 방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 추출과 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 직선과 평행한 직선의 기울기를 구해 한 점을 지나는 직선의 방정식을 세우는 문항이다.",
    "level": "하",
    "primaryMethod": "직선 $2x-y+5=0$의 기울기 $2$를 구해 점 $(1, -3)$을 지나는 직선을 세운다.",
    "decisiveStep": "$f(x)=2x-5$에 $x=4$를 대입해 $f(4)=3$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "직선의 방정식",
      "l4": "한 점과 기울기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_EQUATION",
      "templateKey": "TPL_LINE_POINT_SLOPE",
      "why": "직선 $2x-y+5=0$의 기울기 $2$를 구해 점 $(1, -3)$을 지나는 직선을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $2x-y+5=0$에 평행하고"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(4)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "기울기",
            "src": "solution",
            "quote": "구하는 직선의 기울기는 $2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행하고 점 $(1, -3)$을 지나는"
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
    "points": 4.0,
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
      "곱셈공식"
    ],
    "content": "$x+y=3$, $x^3+y^3=9$일 때, $xy$의 값은? [4점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로\n$9=3^3-3xy\\cdot 3=27-9xy$이다.\n따라서 $9xy=18 \\implies xy=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식의 변형을 이용한 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입과 일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식의 변형에서 $x+y$와 $x^3+y^3$이 주어졌을 때 $xy$를 역산하는 문항이다.",
    "level": "하",
    "primaryMethod": "$x^3+y^3=(x+y)^3-3xy(x+y)$에 $x+y=3$, $x^3+y^3=9$를 대입해 $xy$를 푼다.",
    "decisiveStep": "$9=27-9xy$에서 $xy=2$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3+y^3=(x+y)^3-3xy(x+y)$에 $x+y=3$, $x^3+y^3=9$를 대입해 $xy$를 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=3$,"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$xy$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 변형 공식을 이용해 $xy$를 역산함"
          }
        ],
        "condition": [
          {
            "term": "거듭제곱합",
            "src": "stem",
            "quote": "$x^3+y^3=9$일 때,"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
      "인수 판정"
    ],
    "content": "다음 중 다항식 $x^4-x^3-7x^2+x+6$의 인수가 아닌 것은? [4.5점]",
    "choices": [
      "$x-1$",
      "$x+1$",
      "$x+2$",
      "$x-2$",
      "$x-3$"
    ],
    "answer": "④",
    "solution": "$P(x)=x^4-x^3-7x^2+x+6$이라 하면 $P(1)=1-1-7+1+6=0$, $P(-1)=1+1-7-1+6=0$이다.\n조립제법으로 $(x-1)(x+1)=x^2-1$로 나누면 몫이 $x^2-x-6=(x+2)(x-3)$이다.\n따라서 $P(x)=(x-1)(x+1)(x+2)(x-3)$이므로 인수가 아닌 것은 ④ $x-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차다항식의 인수정리 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리와 조립제법을 이용해 사차다항식을 인수분해하고 인수가 아닌 일차식을 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1, -1$을 대입해 $0$이 됨을 확인하고 조립제법으로 $(x-1)(x+1)(x+2)(x-3)$으로 인수분해한다.",
    "decisiveStep": "네 일차 인수에 $x-2$가 포함되지 않음을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=1, -1$을 대입해 $0$이 됨을 확인하고 조립제법으로 $(x-1)(x+1)(x+2)(x-3)$으로 인수분해한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4-x^3-7x^2+x+6$의"
          }
        ],
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수가 아닌 것은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법으로 $(x-1)(x+1)=x^2-1$로 나누면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "다음 중 다항식 $x^4-x^3-7x^2+x+6$의 인수가 아닌 것은?"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "평면좌표",
      "선분의 내분·외분",
      "내분점"
    ],
    "content": "다음은 좌표평면 위의 도형에 대한 설명이다. <보기>에서 항상 옳은 것의 개수는? [4.5점]\n<보기>\nㄱ. 선분 $\\mathrm{AB}$를 $1:3$으로 외분하는 점은 선분 $\\mathrm{BA}$를 $3:1$로 외분하는 점과 같다.\nㄴ. 두 점 $\\mathrm{A}(x_1, y_1)$, $\\mathrm{B}(x_2, y_2)$를 잇는 선분 $\\mathrm{AB}$의 중점의 좌표는 $\\left(\\dfrac{x_1+x_2}{2}, \\dfrac{y_1+y_2}{2}\\right)$이다.\nㄷ. 방정식 $x^2+y^2-2x+4y+5=0$은 반지름의 길이가 $1$인 원을 나타낸다.\nㄹ. 서로 수직인 두 직선의 기울기의 곱은 항상 $-1$이다.",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "ㄱ. $\\mathrm{A}$에서의 거리 비가 $1:3$인 외분점은 $\\mathrm{B}$에서의 거리 비가 $3:1$인 외분점과 같으므로 참이다.\nㄴ. 중점은 선분 $\\mathrm{AB}$의 $1:1$ 내분점이므로 참이다.\nㄷ. $(x-1)^2+(y+2)^2=0$이므로 원이 아니라 한 점 $(1, -2)$를 나타낸다. (거짓)\nㄹ. $x=0$과 $y=0$처럼 축에 평행한 두 직선은 수직이지만 한 직선의 기울기가 정의되지 않는다. (거짓)\n따라서 항상 옳은 것은 ㄱ, ㄴ의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "좌표평면 도형 개념의 참·거짓 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의 대조와 반례 제시만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "내분·외분, 원의 방정식 조건, 수직 조건 등 좌표평면 기본 개념의 반례를 정확히 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "각 명제의 정의와 예외(반지름 $0$, 수직인 좌표축 직선)를 점검해 참인 명제를 센다.",
    "decisiveStep": "ㄷ은 점 $(1, -2)$를 나타내고 ㄹ은 $x$축과 $y$축에 평행한 직선이 반례이므로 ㄱ, ㄴ만 옳음을 확인한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "각 명제의 정의와 예외(반지름 $0$, 수직인 좌표축 직선)를 점검해 참인 명제를 센다."
    },
    "crossConceptKeys": [
      "CC_PYTHAGOREAN_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "다음은 좌표평면 위의 도형에 대한 설명이다."
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "항상 옳은 것의 개수는?"
          }
        ],
        "method": [
          {
            "term": "반례",
            "src": "solution",
            "quote": "한 직선의 기울기가 정의되지 않는다.",
            "evidenceType": "IMPLIED",
            "justification": "표준형 변형과 기울기 미정의 직선 반례로 거짓 명제를 판별함"
          }
        ],
        "condition": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "으로 외분하는 점은"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "사칙연산"
    ],
    "content": "$\\dfrac{3+i}{1-2i}=a+bi$를 만족시키는 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$\\dfrac{4}{5}$",
      "$\\dfrac{6}{5}$",
      "$\\dfrac{7}{5}$",
      "$\\dfrac{8}{5}$",
      "$2$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{3+i}{1-2i}=\\dfrac{(3+i)(1+2i)}{(1-2i)(1+2i)}=\\dfrac{3+6i+i+2i^2}{1+4}=\\dfrac{1+7i}{5}=\\dfrac{1}{5}+\\dfrac{7}{5}i$이다.\n$a, b$가 실수이므로 $a=\\dfrac{1}{5}$, $b=\\dfrac{7}{5}$이고 $a+b=\\dfrac{8}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 나눗셈의 실수화 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 곱셈만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 나눗셈을 분모의 실수화로 정리해 실수부분과 허수부분의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "분자·분모에 $1+2i$를 곱해 $a+bi$ 꼴로 정리한다.",
    "decisiveStep": "$\\dfrac{1+7i}{5}$에서 $a=\\dfrac{1}{5}, b=\\dfrac{7}{5}$을 구해 $a+b=\\dfrac{8}{5}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "분자·분모에 $1+2i$를 곱해 $a+bi$ 꼴로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$\\dfrac{3+i}{1-2i}=a+bi$를 만족시키는"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "(1-2i)(1+2i)",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 실수화함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$, $b$에 대하여"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "conceptClusterKey": "H15-SA-09-TRIANGLE_CENTROID_AREA",
    "category": "평면좌표 > 삼각형의 무게중심",
    "tags": [
      "평면좌표",
      "삼각형의 무게중심",
      "좌표로 무게중심"
    ],
    "content": "세 점 $\\mathrm{A}(1, 4)$, $\\mathrm{B}(-2, 1)$, $\\mathrm{C}(p, q)$를 꼭짓점으로 하는 삼각형 $\\mathrm{ABC}$의 세 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$를 $3:1$로 내분하는 점을 각각 $\\mathrm{D}$, $\\mathrm{E}$, $\\mathrm{F}$라 하자. 삼각형 $\\mathrm{DEF}$의 무게중심의 좌표가 $(2, 1)$일 때, $p+q$의 값은? [4.5점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "②",
    "solution": "삼각형 $\\mathrm{ABC}$의 세 변을 같은 비 $3:1$로 내분하는 점 $\\mathrm{D}, \\mathrm{E}, \\mathrm{F}$를 꼭짓점으로 하는 삼각형 $\\mathrm{DEF}$의 무게중심은 삼각형 $\\mathrm{ABC}$의 무게중심과 같다.\n따라서 $\\dfrac{1+(-2)+p}{3}=2 \\implies p=7$, $\\dfrac{4+1+q}{3}=1 \\implies q=-2$이다.\n그러므로 $p+q=7+(-2)=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형의 무게중심 보존 성질을 이용한 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "무게중심 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변을 같은 비($3:1$)로 내분한 삼각형의 무게중심이 원래 삼각형의 무게중심과 같음을 이용해 역으로 꼭짓점을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\triangle\\mathrm{DEF}$의 무게중심과 $\\triangle\\mathrm{ABC}$의 무게중심이 일치함을 이용해 $p, q$를 구한다.",
    "decisiveStep": "$\\dfrac{1-2+p}{3}=2, \\dfrac{4+1+q}{3}=1$에서 $p=7, q=-2$를 구해 $p+q=5$를 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "삼각형의 무게중심",
      "l4": "좌표로 무게중심"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_CENTROID",
      "templateKey": "TPL_CENTROID_DIRECT",
      "why": "$\\triangle\\mathrm{DEF}$의 무게중심과 $\\triangle\\mathrm{ABC}$의 무게중심이 일치함을 이용해 $p, q$를 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{ABC}$의 세 변 $\\mathrm{AB}$, $\\mathrm{BC}$, $\\mathrm{CA}$를"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$p+q$의 값은?"
          }
        ],
        "method": [
          {
            "term": "무게중심",
            "src": "solution",
            "quote": "삼각형 $\\mathrm{DEF}$의 무게중심은 삼각형 $\\mathrm{ABC}$의 무게중심과 같다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "$3:1$로 내분하는 점을"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "다항식 $P(x)$를 $x+1$로 나누었을 때의 나머지는 $-5$이고, $x-2$로 나누었을 때의 나머지는 $4$이다. $P(x)$를 $x^2-x-2$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(k)=10$을 만족시키는 상수 $k$의 값은? [4.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "③",
    "solution": "$x^2-x-2=(x+1)(x-2)$이므로 몫을 $Q(x)$, 나머지를 $R(x)=ax+b$ ($a, b$는 상수)라 하자.\n나머지정리에 의해 $P(-1)=-a+b=-5$, $P(2)=2a+b=4$이다.\n두 식을 빼면 $3a=9 \\implies a=3$, $b=-2$이므로 $R(x)=3x-2$이다.\n$R(k)=3k-2=10$에서 $3k=12 \\implies k=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 이용해 일차식 나머지 $R(x)$를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식과 일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식으로 나눈 나머지 $R(x)$를 나머지정리로 구한 뒤 $R(k)=10$이 되는 $k$를 역산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$R(x)=ax+b$로 두고 $P(-1)=-5, P(2)=4$를 연립해 $R(x)$를 구한 뒤 $R(k)=10$을 푼다.",
    "decisiveStep": "$R(x)=3x-2$를 구하고 $3k-2=10$에서 $k=4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=ax+b$로 두고 $P(-1)=-5, P(2)=4$를 연립해 $R(x)$를 구한 뒤 $R(k)=10$을 푼다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x+1$로 나누었을 때의 나머지는 $-5$이고,"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 할 때,"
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
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-DISTANCE_ANGLE",
    "conceptClusterKey": "H15-SA-10-DISTANCE_ANGLE",
    "category": "직선의 방정식 > 점과 직선 사이의 거리",
    "tags": [
      "직선의 방정식",
      "점과 직선 사이의 거리",
      "거리 공식"
    ],
    "content": "평행한 두 직선 $4x-3y+2=0$, $8x+ay+k=0$ 사이의 거리가 $3$일 때, 가능한 모든 상수 $k$의 값의 합은? (단, $a$는 상수이다.) [4.7점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "두 직선이 평행하므로 $\\dfrac{8}{4}=\\dfrac{a}{-3} \\implies a=-6$이다.\n둘째 직선을 $2$로 나누면 $4x-3y+\\dfrac{k}{2}=0$이다.\n평행한 두 직선 사이의 거리가 $3$이므로 $\\dfrac{\\left|\\dfrac{k}{2}-2\\right|}{\\sqrt{4^2+(-3)^2}}=3$, 즉 $\\left|\\dfrac{k}{2}-2\\right|=15$이다.\n$\\dfrac{k}{2}-2=\\pm 15$에서 $k=34$ 또는 $k=-26$이므로 합은 $34+(-26)=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "평행한 두 직선 사이의 거리 공식을 적용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "평행 조건과 절댓값 방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행 조건으로 미지수 $a$를 먼저 확정한 뒤 평행한 두 직선 사이의 거리 공식으로 $k$의 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "평행 조건으로 $a=-6$을 구하고, $4x-3y+\\dfrac{k}{2}=0$과 $4x-3y+2=0$ 사이의 거리 공식을 적용한다.",
    "decisiveStep": "$\\left|\\dfrac{k}{2}-2\\right|=15$에서 $k=34$ 또는 $k=-26$을 구해 합 $8$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "점과 직선 사이의 거리",
      "l4": "거리 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_POINT_LINE_DISTANCE",
      "templateKey": "TPL_POINT_LINE_DISTANCE_DIRECT",
      "why": "평행 조건으로 $a=-6$을 구하고, $4x-3y+\\dfrac{k}{2}=0$과 $4x-3y+2=0$ 사이의 거리 공식을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "평행한 두 직선 $4x-3y+2=0$,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 상수 $k$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "사이의 거리가 $3$일 때,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "평행",
            "src": "stem",
            "quote": "평행한 두 직선"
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "$a$, $b$가 자연수이고 $n$이 $150$ 이하의 자연수일 때, $x^2-3x-n=(x+a)(x-b)$의 꼴로 인수분해되도록 하는 자연수 $n$의 개수는? [5점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "①",
    "solution": "$(x+a)(x-b)=x^2+(a-b)x-ab$이므로 $a-b=-3$, $n=ab$이다.\n즉 $b=a+3$이고 $n=a(a+3)\\le 150$이다.\n$a=10$일 때 $10\\times 13=130\\le 150$, $a=11$일 때 $11\\times 14=154>150$이므로 가능한 자연수 $a$는 $1, 2, \\cdots, 10$이고 각각 서로 다른 $n$이 대응된다.\n따라서 자연수 $n$의 개수는 $10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 계수 인수분해 조건을 부등식으로 세어내는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "계수비교와 자연수 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "정수 인수분해 조건을 $b=a+3, n=a(a+3)$의 부정방정식 조건으로 변환해 자연수 개수를 세는 문항이다.",
    "level": "상",
    "primaryMethod": "우변을 전개한 $x^2+(a-b)x-ab$와 계수를 비교해 $b=a+3, n=a(a+3)$을 얻는다.",
    "decisiveStep": "$a(a+3)\\le 150$을 만족시키는 자연수 $a$가 $1$부터 $10$까지 $10$개임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "우변을 전개한 $x^2+(a-b)x-ab$와 계수를 비교해 $b=a+3, n=a(a+3)$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x^2-3x-n=(x+a)(x-b)$의 꼴로"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $n$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "이므로 $a-b=-3$, $n=ab$이다.",
            "evidenceType": "IMPLIED",
            "justification": "전개식과 계수를 비교해 $n=a(a+3)$을 도출함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$a$, $b$가 자연수이고"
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "평면좌표",
      "선분의 내분·외분",
      "외분점"
    ],
    "content": "좌표평면 위의 두 직선 $l_1: y=x+1$, $l_2: y=x+4$가 있다. 다음은 직선 $l_1$, $l_2$ 위의 임의의 점 $\\mathrm{P}$, $\\mathrm{Q}$에 대하여 선분 $\\mathrm{PQ}$를 $2:1$로 외분하는 점 $\\mathrm{R}$이 직선 $y=x+\\text{(다)}$ 위의 점임을 보이는 과정이다.\n두 점 $\\mathrm{P}$, $\\mathrm{Q}$는 직선 $l_1$, $l_2$ 위의 점이므로 임의의 실수 $a$, $b$에 대하여 $\\mathrm{P}(a, \\text{(가)})$, $\\mathrm{Q}(b, \\text{(나)})$로 놓자. 선분 $\\mathrm{PQ}$를 $2:1$로 외분하는 점 $\\mathrm{R}$의 좌표는 $(2b-a, 2b-a+\\text{(다)})$이므로 점 $\\mathrm{R}$은 직선 $y=x+\\text{(다)}$ 위의 점이다.\n(가), (나)에 알맞은 식을 각각 $f(a)$, $g(b)$라 하고 (다)에 알맞은 상수를 $k$라 할 때, $f(2)+g(-1)+k$의 값은? [5점]",
    "choices": [
      "$11$",
      "$13$",
      "$15$",
      "$17$",
      "$19$"
    ],
    "answer": "②",
    "solution": "점 $\\mathrm{P}(a, a+1)$은 $l_1$ 위의 점이므로 $f(a)=a+1$이고, 점 $\\mathrm{Q}(b, b+4)$는 $l_2$ 위의 점이므로 $g(b)=b+4$이다.\n선분 $\\mathrm{PQ}$를 $2:1$로 외분하는 점 $\\mathrm{R}$의 $y$좌표는\n$\\dfrac{2(b+4)-1(a+1)}{2-1}=2b-a+7$이므로 (다)에 알맞은 상수는 $k=7$이다.\n따라서 $f(2)+g(-1)+k=(2+1)+(-1+4)+7=3+3+7=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 공식을 이용한 자취 빈칸 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "외분점 공식 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "평행한 두 직선 위의 임의의 점을 $2:1$로 외분하는 점의 자취 방정식을 빈칸 추론으로 완성하는 문항이다.",
    "level": "중",
    "primaryMethod": "외분점 공식으로 $\\mathrm{R}$의 좌표를 $a, b$로 표현해 직선 $y=x+k$의 상수 $k$를 찾는다.",
    "decisiveStep": "$f(a)=a+1, g(b)=b+4, k=7$을 구해 $f(2)+g(-1)+k=3+3+7=13$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_EXTERNAL",
      "why": "외분점 공식으로 $\\mathrm{R}$의 좌표를 $a, b$로 표현해 직선 $y=x+k$의 상수 $k$를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "좌표평면 위의 두 직선 $l_1: y=x+1$,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$f(2)+g(-1)+k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "로 외분하는 점 $\\mathrm{R}$의 좌표는",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "stem",
            "quote": "임의의 점 $\\mathrm{P}$, $\\mathrm{Q}$에 대하여"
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
    "points": 5.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "직선의 방정식",
      "두 직선의 위치 관계",
      "수직"
    ],
    "content": "두 점 $(1, a)$, $(4, 2a+3)$을 지나는 직선이 직선 $ax+3y+5=0$과 수직일 때, 모든 실수 $a$의 값의 곱은? [5점]",
    "choices": [
      "$-12$",
      "$-9$",
      "$-6$",
      "$3$",
      "$9$"
    ],
    "answer": "②",
    "solution": "두 점 $(1, a)$, $(4, 2a+3)$을 지나는 직선의 기울기는 $\\dfrac{(2a+3)-a}{4-1}=\\dfrac{a+3}{3}$이다.\n직선 $ax+3y+5=0$, 즉 $y=-\\dfrac{a}{3}x-\\dfrac{5}{3}$의 기울기는 $-\\dfrac{a}{3}$이다.\n두 직선이 수직이므로 $\\dfrac{a+3}{3}\\cdot\\left(-\\dfrac{a}{3}\\right)=-1 \\implies a^2+3a-9=0$이다.\n판별식 $D=9+36=45>0$이므로 두 근은 모두 실수이고, 근과 계수의 관계에 의해 모든 실수 $a$의 값의 곱은 $-9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 직선의 수직 조건을 이용한 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "기울기 곱 조건과 판별식 확인만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 직선의 수직 조건을 이차방정식으로 세워 가능한 모든 실수 $a$의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "두 직선의 기울기 $\\dfrac{a+3}{3}$과 $-\\dfrac{a}{3}$의 곱이 $-1$임을 이용한다.",
    "decisiveStep": "$a^2+3a-9=0$이 서로 다른 두 실근을 가짐을 확인하고 근과 계수의 관계로 곱 $-9$를 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "두 직선의 기울기 $\\dfrac{a+3}{3}$과 $-\\dfrac{a}{3}$의 곱이 $-1$임을 이용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "점",
            "src": "stem",
            "quote": "두 점 $(1, a)$, $(4, 2a+3)$을 지나는 직선이"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 실수 $a$의 값의 곱은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "직각",
            "src": "stem",
            "quote": "과 수직일 때,"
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
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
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
      "복소수 조건"
    ],
    "content": "다음 중 옳은 것만을 <보기>에서 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$) [5.3점]\n<보기>\nㄱ. $\\sqrt{-3}\\sqrt{-12}=-6$이다.\nㄴ. $i+i^2+i^3+\\cdots+i^{2022}=-1+i$이다.\nㄷ. 복소수 $z$에 대하여 $z+\\overline{z}=0$이면 $z$는 순허수이다. (단, $\\overline{z}$는 $z$의 켤레복소수)",
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $\\sqrt{-3}\\sqrt{-12}=(\\sqrt{3}i)(\\sqrt{12}i)=6i^2=-6$이므로 참이다.\nㄴ. $i+i^2+i^3+i^4=0$이고 $2022=4\\times 505+2$이므로 $i+i^2=i-1=-1+i$이다. (참)\nㄷ. $z=0$일 때 $z+\\overline{z}=0$이지만 $0$은 실수이므로 거짓이다.\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 기본 성질과 음수의 제곱근 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의와 주기성 및 반례 확인만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 연산, $i$의 거듭제곱 합, 켤레복소수 조건 $z+\\overline{z}=0$의 반례($z=0$)를 종합 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "음수 제곱근 부호 규칙과 $i$의 주기 $4$ 성질을 적용하고 $z=0$ 반례로 ㄷ을 검증한다.",
    "decisiveStep": "ㄱ, ㄴ은 참이고 ㄷ은 $z=0$일 때 성립하지 않음을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "음수 제곱근 부호 규칙과 $i$의 주기 $4$ 성질을 적용하고 $z=0$ 반례로 ㄷ을 검증한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 <보기>에서 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "이고 $2022=4\\times 505+2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "$i$의 거듭제곱 주기 4와 $z=0$ 반례를 이용해 판정함"
          }
        ],
        "condition": [
          {
            "term": "순허수",
            "src": "stem",
            "quote": "$z$는 순허수이다."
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
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "$x$에 대한 다항식 $x^n(x^2+ax+b)$를 $(x-3)^2$으로 나누었을 때의 나머지가 $3^n(x-3)$일 때, 상수 $a$, $b$에 대하여 $ab$의 값은? (단, $n$은 자연수이다.) [5.5점]",
    "choices": [
      "$-36$",
      "$-33$",
      "$-30$",
      "$-27$",
      "$-24$"
    ],
    "answer": "③",
    "solution": "$x^n(x^2+ax+b)=(x-3)^2Q(x)+3^n(x-3)$이라 하자.\n양변에 $x=3$을 대입하면 $3^n(9+3a+b)=0 \\implies b=-3a-9$이다.\n따라서 $x^2+ax+b=x^2+ax-3a-9=(x-3)(x+a+3)$이다.\n원래 식의 양변을 $x-3$으로 나누면 $x^n(x+a+3)=(x-3)Q(x)+3^n$이다.\n다시 $x=3$을 대입하면 $3^n(3+a+3)=3^n \\implies a+6=1 \\implies a=-5$이고 $b=-3(-5)-9=6$이다.\n따라서 $ab=(-5)\\times 6=-30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식으로 나눈 나머지정리 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 항등식 약분만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 후 $(x-3)$으로 양변을 약분해 한 번 더 $x=3$을 대입하는 고난도 나머지정리 문항이다.",
    "level": "상",
    "primaryMethod": "$x=3$ 대입으로 $b=-3a-9$를 구해 $(x-3)$으로 약분한 뒤 다시 $x=3$을 대입한다.",
    "decisiveStep": "$3^n(a+6)=3^n$에서 $a=-5, b=6$을 구해 $ab=-30$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$x=3$ 대입으로 $b=-3a-9$를 구해 $(x-3)$으로 약분한 뒤 다시 $x=3$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x$에 대한 다항식 $x^n(x^2+ax+b)$를"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$ab$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(x-3)(x+a+3)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수정리로 $x-3$을 묶어낸 뒤 양변을 약분함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $3^n(x-3)$일 때,"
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
    "points": 5.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "평면좌표",
      "선분의 내분·외분",
      "외분점"
    ],
    "content": "좌표평면 위의 점 $\\mathrm{A}(0, 1)$이 있다. 이차함수 $f(x)=\\dfrac{1}{2}x^2$의 그래프 위의 점 $\\mathrm{P}\\left(t, \\dfrac{t^2}{2}\\right)$ ($t>0$)를 지나고 기울기가 $t$인 직선이 $x$축과 만나는 점을 $\\mathrm{Q}$라 하자. 선분 $\\mathrm{QA}$를 $2:1$로 외분하는 점 $\\mathrm{R}$이 함수 $y=f(x)$의 그래프 위의 점일 때, 삼각형 $\\mathrm{RQP}$의 넓이는? [5.8점]",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "⑤",
    "solution": "점 $\\mathrm{P}\\left(t, \\dfrac{t^2}{2}\\right)$를 지나고 기울기가 $t$인 직선의 방정식은 $y=t(x-t)+\\dfrac{t^2}{2}=tx-\\dfrac{t^2}{2}$이다.\n$y=0$을 대입하면 $x=\\dfrac{t}{2}$이므로 $\\mathrm{Q}\\left(\\dfrac{t}{2}, 0\\right)$이다.\n선분 $\\mathrm{QA}$를 $2:1$로 외분하는 점 $\\mathrm{R}$의 좌표는 $\\left(\\dfrac{2\\cdot 0-1\\cdot\\frac{t}{2}}{2-1}, \\dfrac{2\\cdot 1-1\\cdot 0}{2-1}\\right)=\\left(-\\dfrac{t}{2}, 2\\right)$이다.\n점 $\\mathrm{R}$이 $y=\\dfrac{1}{2}x^2$ 위의 점이므로 $2=\\dfrac{1}{2}\\left(-\\dfrac{t}{2}\\right)^2=\\dfrac{t^2}{8} \\implies t^2=16$, $t>0$이므로 $t=4$이다.\n따라서 $\\mathrm{P}(4, 8)$, $\\mathrm{Q}(2, 0)$, $\\mathrm{R}(-2, 2)$이므로 삼각형 $\\mathrm{RQP}$의 넓이는\n$\\dfrac{1}{2}|(-2-2)(8-0)-(4-2)(2-0)|=\\dfrac{1}{2}|-32-4|=18$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 위의 점과 외분점 좌표를 이용한 삼각형 넓이 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "좌표 대입과 신발끈 공식만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 접선, $x$절편, 선분의 $2:1$ 외분점, 그래프 위의 점 조건을 연쇄 결합해 삼각형 넓이를 구하는 최고난도 문항이다.",
    "level": "상",
    "primaryMethod": "접선 $y=tx-\\dfrac{t^2}{2}$에서 $Q\\left(\\dfrac{t}{2}, 0\\right)$을 구하고, $\\mathrm{QA}$의 $2:1$ 외분점 $R\\left(-\\dfrac{t}{2}, 2\\right)$을 $y=\\dfrac{1}{2}x^2$에 대입한다.",
    "decisiveStep": "$\\dfrac{1}{2}\\left(-\\dfrac{t}{2}\\right)^2=2$에서 $t=4$를 구해 $\\triangle\\mathrm{RQP}$의 넓이 $18$을 얻는다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "외분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_EXTERNAL",
      "why": "접선 $y=tx-\\dfrac{t^2}{2}$에서 $Q\\left(\\dfrac{t}{2}, 0\\right)$을 구하고, $\\mathrm{QA}$의 $2:1$ 외분점 $R\\left(-\\dfrac{t}{2}, 2\\right)$을 $y=\\dfrac{1}{2}x^2$에 대입한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=\\dfrac{1}{2}x^2$의 그래프 위의 점"
          }
        ],
        "goal": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "삼각형 $\\mathrm{RQP}$의 넓이는?"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "로 외분하는 점 $\\mathrm{R}$이",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "기울기가 $t$인 직선이"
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
    "points": 3.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "$x^4+3x^2+4$를 인수분해하는 과정을 서술하시오. [3점]",
    "choices": [],
    "answer": "$(x^2+x+2)(x^2-x+2)$",
    "solution": "$x^4+3x^2+4=(x^4+4x^2+4)-x^2=(x^2+2)^2-x^2$\n$=(x^2+x+2)(x^2-x+2)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복이차식의 완전제곱식 차 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해가 바로 되지 않는 복이차식 $x^4+3x^2+4$를 $A^2-B^2$ 꼴로 변형해 인수분해하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$x^4+4x^2+4-x^2=(x^2+2)^2-x^2$으로 변형한 뒤 합차 공식을 적용한다.",
    "decisiveStep": "$(x^2+2+x)(x^2+2-x)=(x^2+x+2)(x^2-x+2)$로 인수분해한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^4+4x^2+4-x^2=(x^2+2)^2-x^2$으로 변형한 뒤 합차 공식을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복이차식",
            "src": "stem",
            "quote": "$x^4+3x^2+4$를"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(x^2+2)^2-x^2",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식의 차 형태로 변형해 합차 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x^4+3x^2+4$를"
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
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-09",
    "subUnitKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "conceptClusterKey": "H15-SA-09-GEOMETRY_APPLICATION",
    "category": "평면좌표 > 선분의 내분·외분",
    "tags": [
      "평면좌표",
      "선분의 내분·외분",
      "내분점"
    ],
    "content": "좌표평면 위의 두 점 $\\mathrm{A}$, $\\mathrm{B}$에 대하여 선분 $\\mathrm{AB}$를 $3:2$로 내분하는 점을 $\\mathrm{P}$, $3:2$로 외분하는 점을 $\\mathrm{Q}$라 할 때, 점 $\\mathrm{B}$는 선분 $\\mathrm{PQ}$를 (1) $m:n$으로 (2) 내분/외분하는 점이다. 위의 상황을 (3) 그림으로 표현하고 (1), (2), (3)에 들어갈 내용을 차례대로 서술하시오. (단, $m$, $n$은 서로소인 자연수이다.) [4점]",
    "choices": [],
    "answer": "(1) $1:5$, (2) 내분, (3) $\\mathrm{A}-\\mathrm{P}-\\mathrm{B}-\\mathrm{Q}$ 순서로 한 직선 위에 $\\overline{\\mathrm{AP}}:\\overline{\\mathrm{PB}}:\\overline{\\mathrm{BQ}}=3:2:10$이 되도록 표시한 그림",
    "solution": "선분 $\\mathrm{AB}$의 길이를 $5k$ ($k>0$)라 하면 $\\mathrm{P}$는 $\\mathrm{AB}$를 $3:2$로 내분하므로 $\\overline{\\mathrm{AP}}=3k$, $\\overline{\\mathrm{PB}}=2k$이다.\n$\\mathrm{Q}$는 $\\mathrm{AB}$를 $3:2$로 외분하므로 $\\overline{\\mathrm{AQ}}:\\overline{\\mathrm{BQ}}=3:2$이고 $\\mathrm{Q}$는 $\\mathrm{B}$의 바깥쪽 연장선 위에 있다.\n$\\overline{\\mathrm{AQ}}-\\overline{\\mathrm{BQ}}=\\overline{\\mathrm{AB}}=5k$이므로 $\\overline{\\mathrm{AQ}}=15k$, $\\overline{\\mathrm{BQ}}=10k$이다.\n따라서 한 직선 위에 $\\mathrm{A}-\\mathrm{P}-\\mathrm{B}-\\mathrm{Q}$ 순으로 놓이고 $\\overline{\\mathrm{PB}}:\\overline{\\mathrm{BQ}}=2k:10k=1:5$이다.\n그러므로 (1) $1:5$, (2) 내분이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "발문 자체에는 그림이 주어지지 않고 학생이 그림을 서술하는 문항이다."
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "직선 위에 A-P-B-Q 네 점이 거리비 3:2:10으로 배치된 수직선 모범답안 도식이 필요하다.",
      "constructionSpec": {
        "figureType": "collinear_segment_division",
        "points": {
          "A": 0,
          "P": 3,
          "B": 5,
          "Q": 15
        },
        "labels": [
          "A",
          "P",
          "B",
          "Q"
        ],
        "ratioArcs": [
          "A-P: 3",
          "P-B: 2",
          "B-Q: 10"
        ],
        "style": "horizontal line with tick marks and ratio arcs"
      }
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 $\\mathrm{AB}$의 내분점과 외분점의 위치를 수직선 도식으로 나타내고 점 $\\mathrm{B}$의 새로운 내분비를 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\mathrm{A}(0), \\mathrm{B}(5)$로 두어 $\\mathrm{P}(3), \\mathrm{Q}(15)$를 구하고 $\\overline{\\mathrm{PB}}:\\overline{\\mathrm{BQ}}=2:10=1:5$를 찾는다.",
    "decisiveStep": "점 $\\mathrm{B}$가 선분 $\\mathrm{PQ}$ 위에 있고 $\\overline{\\mathrm{PB}}:\\overline{\\mathrm{BQ}}=1:5$이므로 $1:5$ 내분점임을 밝힌다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "평면좌표",
      "l3": "선분의 내분·외분",
      "l4": "내분점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_COORD_SECTION",
      "templateKey": "TPL_SECTION_INTERNAL",
      "why": "$\\mathrm{A}(0), \\mathrm{B}(5)$로 두어 $\\mathrm{P}(3), \\mathrm{Q}(15)$를 구하고 $\\overline{\\mathrm{PB}}:\\overline{\\mathrm{BQ}}=2:10=1:5$를 찾는다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "선분 $\\mathrm{AB}$를 $3:2$로 내분하는 점을 $\\mathrm{P}$,"
          }
        ],
        "goal": [
          {
            "term": "내분",
            "src": "stem",
            "quote": "점 $\\mathrm{B}$는 선분 $\\mathrm{PQ}$를"
          }
        ],
        "method": [
          {
            "term": "외분",
            "src": "stem",
            "quote": "$3:2$로 외분하는 점을 $\\mathrm{Q}$라 할 때,",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "은 서로소인 자연수이다.)"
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
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-10",
    "subUnitKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "conceptClusterKey": "H15-SA-10-PARALLEL_PERPENDICULAR",
    "category": "직선의 방정식 > 두 직선의 위치 관계",
    "tags": [
      "직선의 방정식",
      "두 직선의 위치 관계",
      "수직"
    ],
    "content": "좌표평면 위의 세 직선 $y=4x$, $y=-\\dfrac{1}{4}x$, $y=mx+5$로 둘러싸인 도형이 이등변삼각형일 때, 양수 $m$의 값을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$\\dfrac{3}{5}$",
    "solution": "두 직선 $y=4x$와 $y=-\\dfrac{1}{4}x$의 기울기의 곱이 $4\\cdot\\left(-\\dfrac{1}{4}\\right)=-1$이므로 두 직선은 원점 $\\mathrm{O}$에서 수직으로 만난다.\n따라서 세 직선으로 둘러싸인 도형이 이등변삼각형이 되려면 $\\angle\\mathrm{O}=90^\\circ$인 직각이등변삼각형이어야 하므로 $\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OB}}$이다.\n직선 $y=mx+5$가 $y=4x$, $y=-\\dfrac{1}{4}x$와 만나는 점을 각각 $\\mathrm{A}(a, 4a)$, $\\mathrm{B}(b, -\\frac{1}{4}b)$라 하면, $m>0$이고 $y$절편이 $5>0$이므로 $a>0, b<0$이다.\n$\\overline{\\mathrm{OA}}^2=17a^2$, $\\overline{\\mathrm{OB}}^2=\\dfrac{17}{16}b^2$이 같으므로 $b=-4a$이다.\n따라서 $\\mathrm{A}(a, 4a)$, $\\mathrm{B}(-4a, a)$를 지나는 직선의 기울기 $m=\\dfrac{4a-a}{a-(-4a)}=\\dfrac{3}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수직인 두 직선과 이등변삼각형 조건을 이용한 기울기 계산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직각이등변삼각형 좌표 설정과 기울기 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수직인 두 직선과 세 번째 직선이 이루는 직각이등변삼각형 조건에서 양수 기울기 $m$을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$y=4x$와 $y=-\\dfrac{1}{4}x$가 원점에서 수직임을 파악해 직각이등변삼각형의 꼭짓점 $\\mathrm{A}(a, 4a), \\mathrm{B}(-4a, a)$를 잡는다.",
    "decisiveStep": "$\\overline{\\mathrm{OA}}=\\overline{\\mathrm{OB}}$일 때 직선 $\\mathrm{AB}$의 기울기 $m=\\dfrac{4a-a}{a-(-4a)}=\\dfrac{3}{5}$을 구한다.",
    "rpm": {
      "majorUnit": "도형의 방정식",
      "midUnit": "직선의 방정식",
      "l3": "두 직선의 위치 관계",
      "l4": "수직"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_LINE_RELATION",
      "templateKey": "TPL_RELATION_PERPENDICULAR_PARAMETER",
      "why": "$y=4x$와 $y=-\\dfrac{1}{4}x$가 원점에서 수직임을 파악해 직각이등변삼각형의 꼭짓점 $\\mathrm{A}(a, 4a), \\mathrm{B}(-4a, a)$를 잡는다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "좌표평면 위의 세 직선 $y=4x$,"
          }
        ],
        "goal": [
          {
            "term": "기울기",
            "src": "stem",
            "quote": "양수 $m$의 값을 구하는 과정을 서술하시오.",
            "evidenceType": "IMPLIED",
            "justification": "이등변삼각형 조건을 만족시키는 직선의 기울기 $m$을 구함"
          }
        ],
        "method": [
          {
            "term": "직각",
            "src": "solution",
            "quote": "원점 $\\mathrm{O}$에서 수직으로 만난다.",
            "evidenceType": "IMPLIED",
            "justification": "두 직선이 수직이므로 직각이등변삼각형임을 이용함"
          }
        ],
        "condition": [
          {
            "term": "이등변삼각형",
            "src": "stem",
            "quote": "둘러싸인 도형이 이등변삼각형일 때,"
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
    "points": 7.0,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_DIVISION",
    "category": "다항식의 연산 > 다항식의 나눗셈",
    "tags": [
      "다항식의 연산",
      "다항식의 나눗셈",
      "다항식을 일차식으로 나누기"
    ],
    "content": "다항식 $f(x)$에 대하여 $f(x^2)$을 $f(x)$로 나누었을 때의 몫이 $x^2+3x+3$이고 나머지가 $-6$일 때, 이를 만족시키는 다항식 $f(x)$에 대하여 $f(-2)$의 값을 구하는 과정을 서술하시오. [7점]",
    "choices": [],
    "answer": "$13$",
    "solution": "$f(x)$를 $n$차 다항식이라 하면 $f(x^2)$은 $2n$차 다항식이고, 몫이 $2$차식이므로 $2n-n=2 \\implies n=2$이다.\n$f(x)=kx^2+ax+b$ ($k\\neq 0$)라 하면 $f(x^2)=kx^4+ax^2+b=(kx^2+ax+b)(x^2+3x+3)-6$이다.\n우변의 최고차항은 $kx^4$으로 일치하고, $x^3$의 계수는 $3k+a=0 \\implies a=-3k$이다.\n$x$의 계수는 $3a+3b=0 \\implies b=-a=3k$이다.\n$x^2$의 계수를 비교하면 $a=3k+3a+b \\implies -3k=3k-9k+3k=-3k$ (항등), 상수항을 비교하면 $b=3b-6 \\implies 2b=6 \\implies b=3$이다.\n따라서 $3k=3 \\implies k=1$, $a=-3$, $b=3$이므로 $f(x)=x^2-3x+3$이다.\n그러므로 $f(-2)=(-2)^2-3(-2)+3=4+6+3=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 다항식 나눗셈의 차수 추론과 계수비교 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 결정과 항등식 계수비교만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 $f(x)$의 차수를 먼저 추론한 뒤 항등식의 계수비교로 $f(x)$를 유일하게 결정하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)$를 $n$차 다항식이라 할 때 $2n-n=2$에서 $f(x)$가 이차식임을 확정하고 $f(x)=x^2+ax+b$를 대입한다.",
    "decisiveStep": "$f(x)=x^2-3x+3$을 구해 $f(-2)=13$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$f(x)$를 $n$차 다항식이라 할 때 $2n-n=2$에서 $f(x)$가 이차식임을 확정하고 $f(x)=x^2+ax+b$를 대입한다."
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_복성고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(-2)$의 값을 구하는 과정을 서술하시오."
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "차수를 결정한 뒤 양변의 동류항 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $-6$일 때,"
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
