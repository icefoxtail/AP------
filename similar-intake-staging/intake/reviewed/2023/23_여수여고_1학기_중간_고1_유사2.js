/* 2023학년도 여수여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "23_여수여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_여수여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "23_여수여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_여수여고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 90.3,
  "generatedAt": "2026-12-02"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 3.3,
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
    "content": "두 다항식 $A$, $B$에 대하여 $A+B=3x^2+2xy-y^2$, $A-B=x^2-4xy+5y^2$일 때, $3A-B$를 간단히 하면? [3.3점]",
    "choices": [
      "$5x^2-2xy+9y^2$",
      "$5x^2-6xy+5y^2$",
      "$4x^2-6xy+9y^2$",
      "$5x^2-6xy+9y^2$",
      "$5x^2+6xy+9y^2$"
    ],
    "answer": "④",
    "solution": "두 식을 변끼리 더하면 $2A=4x^2-2xy+4y^2 \\implies A=2x^2-xy+2y^2$이다.\n두 식을 변끼리 빼면 $2B=2x^2+6xy-6y^2 \\implies B=x^2+3xy-3y^2$이다.\n따라서 $3A-B=3(2x^2-xy+2y^2)-(x^2+3xy-3y^2)=5x^2-6xy+9y^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 연립 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 합 $A+B$와 차 $A-B$로부터 $A$, $B$를 각각 구한 뒤 $3A-B$를 계산하는 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 두 식을 더하고 빼서 $A, B$를 구한 뒤 $3A-B$에 대입한다.",
    "decisiveStep": "$A=2x^2-xy+2y^2$, $B=x^2+3xy-3y^2$을 구해 $3A-B=5x^2-6xy+9y^2$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "주어진 두 식을 더하고 빼서 $A, B$를 구한 뒤 $3A-B$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A$, $B$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$3A-B$를 간단히 하면?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "두 식을 변끼리 더하면",
            "evidenceType": "IMPLIED",
            "justification": "A+B와 A-B를 연립하여 A와 B를 구함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$A+B=3x^2+2xy-y^2$"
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
    "standardUnitKey": "H15-SA-01",
    "subUnitKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H15-SA-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$x+y=3$, $x^3+y^3=9$일 때, $x^2+y^2$의 값은? [3.5점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "②",
    "solution": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로 $9=3^3-3xy\\cdot 3=27-9xy$에서 $9xy=18$, 즉 $xy=2$이다.\n따라서 $x^2+y^2=(x+y)^2-2xy=3^2-2\\cdot 2=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y$와 $x^3+y^3$이 주어졌을 때 먼저 $xy$를 구한 뒤 $x^2+y^2$의 값을 계산하는 역산형 곱셈공식 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3+y^3=(x+y)^3-3xy(x+y)$에서 $xy=2$를 구하고 $x^2+y^2=(x+y)^2-2xy$를 계산한다.",
    "decisiveStep": "$9=27-9xy \\implies xy=2$를 구해 $x^2+y^2=9-4=5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3+y^3=(x+y)^3-3xy(x+y)$에서 $xy=2$를 구하고 $x^2+y^2=(x+y)^2-2xy$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "stem",
            "quote": "$x+y=3$, $x^3+y^3=9$일 때"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^2+y^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3+y^3=(x+y)^3-3xy(x+y)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 변형 공식으로 xy를 먼저 구함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=3$"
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
    "points": 3.7,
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
      "미정계수법"
    ],
    "content": "$(3x-2)(x^2-2x+a)=3x^3+bx^2+cx-10$이 $x$에 대한 항등식일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [3.7점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "②",
    "solution": "좌변을 전개하면 $(3x-2)(x^2-2x+a)=3x^3-8x^2+(3a+4)x-2a$이다.\n양변의 계수를 비교하면 $-2a=-10 \\implies a=5$, $b=-8$, $c=3\\cdot 5+4=19$이다.\n따라서 $a+b+c=5+(-8)+19=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개와 항등식 계수비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식과 이차식의 곱을 전개한 항등식에서 상수항 비교로 $a$를 먼저 정한 뒤 $b, c$의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "상수항 $-2a=-10$에서 $a=5$를 구하고 전개해 $b=-8, c=19$를 찾는다.",
    "decisiveStep": "$a=5, b=-8, c=19$를 구해 $a+b+c=16$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "상수항 $-2a=-10$에서 $a=5$를 구하고 전개해 $b=-8, c=19$를 찾는다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$(3x-2)(x^2-2x+a)=3x^3+bx^2+cx-10$이"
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
            "justification": "전개식과 우변의 동류항 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식일 때",
            "evidenceType": "NAMED"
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
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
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
    "content": "다항식 $A=x^4-2x^3+3x^2-x+4$를 $B=x^2-2$로 나누었을 때의 나머지는? [4.0점]",
    "choices": [
      "$-5x+10$",
      "$-3x+14$",
      "$-5x+14$",
      "$5x+14$",
      "$-5x+6$"
    ],
    "answer": "③",
    "solution": "나눈 몫을 $Q(x)$, 나머지를 $ax+b$라 하면 $x^4-2x^3+3x^2-x+4=(x^2-2)Q(x)+ax+b$이다.\n$x^2=2$를 대입하면 $2^2-2(2x)+3(2)-x+4=ax+b$, 즉 $-5x+14=ax+b$이다.\n따라서 구하는 나머지는 $-5x+14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 나머지 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 나눗셈 나머지 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차다항식을 이차식 $x^2-2$로 나눈 나머지를 직접 나눗셈 또는 $x^2=2$ 대입으로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "나눗셈 항등식에서 $x^2=2$를 대입해 일차 이하의 나머지 $-5x+14$를 구한다.",
    "decisiveStep": "$2^2-2\\cdot 2x+3\\cdot 2-x+4=-5x+14$로 차수를 낮추어 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "나눗셈 항등식에서 $x^2=2$를 대입해 일차 이하의 나머지 $-5x+14$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $A=x^4-2x^3+3x^2-x+4$를"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$x^4-2x^3+3x^2-x+4=(x^2-2)Q(x)+ax+b$이다.",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식에 x^2=2를 대입해 나머지를 구함"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$B=x^2-2$로 나누었을 때의"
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
    "points": 4.3,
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
      "고차식 조건"
    ],
    "content": "다항식 $P(x)$를 $x-a$로 나누었을 때의 나머지가 $R$이고, $x+a$로 나누었을 때의 나머지가 $-R$일 때, 다항식 $xP(x)$를 $x^2-a^2$으로 나누었을 때의 나머지를 $T(x)$라 하자. 이때 $T(x)$에 대한 식으로 항상 옳은 것은? (단, $a\\neq 0$이고 $a$, $R$은 상수이다.) [4.3점]",
    "choices": [
      "$Rx$",
      "$aRx$",
      "$aR$",
      "$-aR$",
      "$R$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $P(a)=R$, $P(-a)=-R$이다.\n$T(x)=mx+n$ ($m, n$은 상수)라 하면 $xP(x)=(x^2-a^2)Q(x)+mx+n$이다.\n$x=a$를 대입하면 $ma+n=aP(a)=aR$, $x=-a$를 대입하면 $-ma+n=-aP(-a)=aR$이다.\n두 식을 더하면 $2n=2aR \\implies n=aR$이고, 빼면 $2ma=0 \\implies m=0$ ($a\\neq 0$)이다.\n따라서 $T(x)=aR$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 제수 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리 조건 $P(a)=R$, $P(-a)=-R$로부터 $xP(x)$를 $x^2-a^2$으로 나눈 나머지 $T(x)$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$T(x)=mx+n$으로 두고 $x=a$, $x=-a$를 대입해 연립방정식을 푼다.",
    "decisiveStep": "$ma+n=aR$과 $-ma+n=aR$을 연립해 $m=0, n=aR$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$T(x)=mx+n$으로 두고 $x=a$, $x=-a$를 대입해 연립방정식을 푼다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-a$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "이때 $T(x)$는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(a)=R$, $P(-a)=-R$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$, $R$은 상수이다."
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
    "points": 3.7,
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
      "미정계수법"
    ],
    "content": "<보기>에서 $x$에 대한 항등식인 것만을 있는 대로 고른 것은? [3.7점]\n<보기>\nㄱ. $(x+1)^2-(x-1)^2=4x$\nㄴ. $2(x-3)+x=3(x-2)$\nㄷ. $(x+2)(x-1)=x^2+x+2$\nㄹ. $x^3-1=(x-1)(x^2+x+1)$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $(x^2+2x+1)-(x^2-2x+1)=4x$이므로 항등식이다.\nㄴ. $2x-6+x=3x-6=3(x-2)$이므로 항등식이다.\nㄷ. $(x+2)(x-1)=x^2+x-2\\neq x^2+x+2$이므로 항등식이 아니다.\nㄹ. $(x-1)(x^2+x+1)=x^3-1$이므로 항등식이다.\n따라서 항등식인 것은 ㄱ, ㄴ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 판별 보기 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 등식들을 전개·정리해 좌변과 우변이 모든 $x$에 대해 일치하는 항등식만을 모두 골라내는 문항이다.",
    "level": "중",
    "primaryMethod": "각 등식의 좌변을 전개하여 우변의 동류항 계수와 상수항이 일치하는지 확인한다.",
    "decisiveStep": "ㄷ에서 상수항이 $-2\\neq 2$임을 확인해 거짓으로 걸러내고 ㄱ, ㄴ, ㄹ을 선택한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "각 등식의 좌변을 전개하여 우변의 동류항 계수와 상수항이 일치하는지 확인한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식인 것만을"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "solution",
            "quote": "$(x+2)(x-1)=x^2+x-2\\neq x^2+x+2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "좌변을 전개해 우변과 일치하는지 확인함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "$x$에 대한 항등식인 것만을",
            "evidenceType": "NAMED"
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
    "points": 4.3,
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
    "content": "모든 실수 $x$에 대하여 등식 $2x^3-3x^2+5x+1=a(x-1)^3+b(x-1)^2+c(x-1)+d$가 성립할 때, 상수 $a$, $b$, $c$, $d$에 대하여 $2a+b-c+d$의 값은? [4.3점]",
    "choices": [
      "$3$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "$2x^3-3x^2+5x+1$을 $x-1$로 조립제법을 연속으로 3번 나누면\n1차 나눗셈: $2x^3-3x^2+5x+1=(x-1)(2x^2-x+4)+5 \\implies d=5$\n2차 나눗셈: $2x^2-x+4=(x-1)(2x+1)+5 \\implies c=5$\n3차 나눗셈: $2x+1=(x-1)\\cdot 2+3 \\implies b=3$, $a=2$\n따라서 $2a+b-c+d=2\\cdot 2+3-5+5=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "연조립제법 항등식 계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연속 조립제법만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식을 $(x-1)$의 내림차순 항등식으로 나타낸 뒤 연조립제법으로 계수를 구해 선형결합 값을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1$에 대한 연조립제법을 세 번 적용해 $a=2, b=3, c=5, d=5$를 차례로 구한다.",
    "decisiveStep": "$2a+b-c+d=4+3-5+5=7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=1$에 대한 연조립제법을 세 번 적용해 $a=2, b=3, c=5, d=5$를 차례로 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_REMAINDER_THEOREM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $2x^3-3x^2+5x+1=a(x-1)^3+b(x-1)^2+c(x-1)+d$가"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$2a+b-c+d$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 연속으로 3번 나누면",
            "evidenceType": "NAMED"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "최고차항의 계수가 $1$인 삼차식 $P(x)$가 다음 조건을 만족시킬 때, $P(3)$의 값은? [4.5점]\n(가) $P(x)+2x$는 $(x-1)(x+1)$로 나누어떨어진다.\n(나) $P(x+1)$을 $x-1$로 나누었을 때의 나머지는 $5$이다.",
    "choices": [
      "$22$",
      "$26$",
      "$30$",
      "$34$",
      "$38$"
    ],
    "answer": "②",
    "solution": "(가)에서 최고차항 계수가 $1$인 삼차식 $P(x)+2x$가 $(x-1)(x+1)$로 나누어떨어지므로\n$P(x)+2x=(x-1)(x+1)(x+k)$ ($k$는 상수)라 놓을 수 있다.\n(나)에서 나머지정리에 의하여 $P(1+1)=P(2)=5$이므로\n$P(2)+4=(2-1)(2+1)(2+k) \\implies 9=3(2+k) \\implies k=1$이다.\n따라서 $P(x)=(x^2-1)(x+1)-2x$이므로 $P(3)=(9-1)(3+1)-6=26$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 인수정리 및 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 설정과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$P(x)+2x$의 인수분해 식을 세운 뒤 나머지정리 조건 $P(2)=5$로 미정계수를 확정해 $P(3)$을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$P(x)+2x=(x-1)(x+1)(x+k)$로 놓고 (나)에서 얻은 $P(2)=5$를 대입해 $k=1$을 구한다.",
    "decisiveStep": "$P(2)+4=3(2+k)=9 \\implies k=1$을 구해 $P(3)=8\\cdot 4-6=26$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(x)+2x=(x-1)(x+1)(x+k)$로 놓고 (나)에서 얻은 $P(2)=5$를 대입해 $k=1$을 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차식 $P(x)$가"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$P(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$(x-1)(x+1)$로 나누어떨어지므로",
            "evidenceType": "IMPLIED",
            "justification": "나누어떨어지는 이차식을 인수로 설정함"
          },
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(1+1)=P(2)=5$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "최고차항",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인"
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
    "points": 4.0,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "다항식 $2x^2+5xy+2y^2+3x+3y+1$을 인수분해하면 $(2x+ay+b)(x+cy+d)$가 된다. 네 정수 $a$, $b$, $c$, $d$에 대하여 $ab+cd$의 값은? [4.0점]",
    "choices": [
      "$3$",
      "$1$",
      "$0$",
      "$-1$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "$x$에 대하여 내림차순으로 정리하면 $2x^2+(5y+3)x+(2y^2+3y+1)=2x^2+(5y+3)x+(2y+1)(y+1)$이다.\n$2(2y+1)+1(y+1)=5y+3$이므로 $(2x+y+1)(x+2y+1)$로 인수분해된다.\n따라서 $a=1, b=1, c=2, d=1$이므로 $ab+cd=1\\cdot 1+2\\cdot 1=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 문자 이차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내림차순 정리와 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2$의 계수가 $2$인 두 문자 이차식을 $x$에 대해 내림차순 정리하여 두 일차식의 곱으로 인수분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x^2+(5y+3)x+(2y+1)(y+1)$을 대각선 곱으로 인수분해한다.",
    "decisiveStep": "$(2x+y+1)(x+2y+1)$을 구해 $a=1, b=1, c=2, d=1$로부터 $ab+cd=3$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$2x^2+(5y+3)x+(2y+1)(y+1)$을 대각선 곱으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^2+5xy+2y^2+3x+3y+1$을"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$ab+cd$의 값은?"
          }
        ],
        "method": [
          {
            "term": "내림차순",
            "src": "solution",
            "quote": "$x$에 대하여 내림차순으로 정리하면",
            "evidenceType": "NAMED"
          },
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "네 상수 $a$, $b$, $c$, $d$에 대하여"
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
    "points": 4.0,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "삼차식 $2x^3+ax^2+bx+6$이 두 일차식 $2x-1$과 $x+2$를 인수로 가질 때, 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.0점]",
    "choices": [
      "$-6$",
      "$-8$",
      "$-10$",
      "$-12$",
      "$-14$"
    ],
    "answer": "⑤",
    "solution": "나머지 일차인수를 $x+k$라 하면 $2x^3+ax^2+bx+6=(2x-1)(x+2)(x+k)$이다.\n상수항을 비교하면 $-2k=6 \\implies k=-3$이다.\n전개하면 $(2x^2+3x-2)(x-3)=2x^3-3x^2-11x+6$이므로 $a=-3$, $b=-11$이다.\n따라서 $a+b=-3+(-11)=-14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 인수 조건 미정계수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "상수항 비교와 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식의 두 일차인수와 상수항으로부터 나머지 일차인수 $(x-3)$을 먼저 찾고 전개하여 $a+b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(2x-1)(x+2)(x+k)$의 상수항 $-2k=6$에서 $k=-3$을 구해 전개한다.",
    "decisiveStep": "$(2x^2+3x-2)(x-3)=2x^3-3x^2-11x+6$에서 $a=-3, b=-11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$(2x-1)(x+2)(x+k)$의 상수항 $-2k=6$에서 $k=-3$을 구해 전개한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차식 $2x^3+ax^2+bx+6$이"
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
            "term": "인수",
            "src": "stem",
            "quote": "두 일차식 $2x-1$과 $x+2$를 인수로 가질 때",
            "evidenceType": "NAMED"
          },
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "상수항을 비교하면",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 식의 상수항과 전개 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a$, $b$에 대하여"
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
    "points": 3.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
      "주기성"
    ],
    "content": "$\\sqrt{-3}\\sqrt{-12}-\\dfrac{\\sqrt{20}}{\\sqrt{-5}}+\\dfrac{\\sqrt{-24}}{\\sqrt{-6}}=a+bi$를 만족시키는 실수 $a$, $b$에 대하여 $a^2+b^2$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{-3}\\sqrt{-12}=(\\sqrt{3}i)(2\\sqrt{3}i)=-6$, $\\dfrac{\\sqrt{20}}{\\sqrt{-5}}=\\dfrac{2\\sqrt{5}}{\\sqrt{5}i}=-2i$, $\\dfrac{\\sqrt{-24}}{\\sqrt{-6}}=\\dfrac{2\\sqrt{6}i}{\\sqrt{6}i}=2$이다.\n따라서 $-6-(-2i)+2=-4+2i$이므로 $a=-4$, $b=2$이고 $a^2+b^2=(-4)^2+2^2=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 사칙연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 변환과 실수화만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 제곱근의 곱셈과 나눗셈 부호 성질을 적용해 복소수 $a+bi$를 정리하고 $a^2+b^2$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "각 근호를 $i$로 고쳐 $-6+2i+2=-4+2i$로 정리한다.",
    "decisiveStep": "$a=-4, b=2$를 구해 $a^2+b^2=20$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "각 근호를 $i$로 고쳐 $-6+2i+2=-4+2i$로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "근호",
            "src": "stem",
            "quote": "$\\sqrt{-3}\\sqrt{-12}-\\dfrac{\\sqrt{20}}{\\sqrt{-5}}+\\dfrac{\\sqrt{-24}}{\\sqrt{-6}}=a+bi$를"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a^2+b^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i로 나타내어 계산함"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.3,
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
      "켤레복소수"
    ],
    "content": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여 <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $z$의 실수부분과 허수부분은 모두 $0$이 아니다.) [4.3점]\n<보기>\nㄱ. $z^2+(\\overline{z})^2$은 실수이다.\nㄴ. $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}$는 순허수이다.\nㄷ. $\\omega=\\dfrac{-1+\\sqrt{3}i}{2}$일 때, $\\omega^4+\\omega^2+1=1$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ"
    ],
    "answer": "①",
    "solution": "ㄱ. $\\overline{z^2+(\\overline{z})^2}=(\\overline{z})^2+z^2$이므로 자기 자신의 켤레복소수와 같아 항상 실수이다. (참)\nㄴ. $\\dfrac{z}{\\overline{z}}+\\dfrac{\\overline{z}}{z}=\\dfrac{z^2+(\\overline{z})^2}{z\\overline{z}}$이고 분자·분모가 모두 실수이므로 실수이다. (거짓)\nㄷ. $\\omega^2+\\omega+1=0$이고 $\\omega^3=1$이므로 $\\omega^4+\\omega^2+1=\\omega+\\omega^2+1=0\\neq 1$이다. (거짓)\n따라서 옳은 것은 ㄱ뿐이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 성질과 세제곱근 허근 보기 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 성질과 방정식 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 성질과 허근 $\\omega=\\frac{-1+\\sqrt{3}i}{2}$의 주기 $\\omega^3=1$을 판별해 참인 보기만 고르는 문항이다.",
    "level": "중",
    "primaryMethod": "ㄱ, ㄴ에 켤레복소수 성질을 적용하고 ㄷ에서 $\\omega^3=1, \\omega^2+\\omega+1=0$을 대입한다.",
    "decisiveStep": "ㄴ이 순허수가 아닌 실수이고 ㄷ의 식이 $0\\neq 1$임을 밝혀 ㄱ만 참임을 판정한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "ㄱ, ㄴ에 켤레복소수 성질을 적용하고 ㄷ에서 $\\omega^3=1, \\omega^2+\\omega+1=0$을 대입한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$와 그 켤레복소수 $\\overline{z}$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳은 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "자기 자신의 켤레복소수와 같아",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "분자·분모가 모두 실수이므로 실수이다."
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
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "$x$에 대한 이차방정식 $x^2-2(a-2)x+a^2-6a+12=0$이 중근 $\\alpha$를 가질 때, $a+\\alpha$의 값은? (단, $a$는 상수이다.) [3.5점]",
    "choices": [
      "$2$",
      "$4$",
      "$5$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "중근을 가지므로 판별식 $\\dfrac{D}{4}=(a-2)^2-(a^2-6a+12)=2a-8=0 \\implies a=4$이다.\n$a=4$를 대입하면 $x^2-4x+4=(x-2)^2=0$이므로 중근은 $\\alpha=2$이다.\n따라서 $a+\\alpha=4+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 중근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 완전제곱식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건으로 상수 $a$를 구한 뒤 그때의 중근 $\\alpha$까지 직접 구해 $a+\\alpha$를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "판별식 $D/4=(a-2)^2-(a^2-6a+12)=0$에서 $a=4$를 구하고 방정식의 중근 $\\alpha=2$를 구한다.",
    "decisiveStep": "$a=4$를 대입한 $(x-2)^2=0$에서 $\\alpha=2$를 얻어 $a+\\alpha=6$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D/4=(a-2)^2-(a^2-6a+12)=0$에서 $a=4$를 구하고 방정식의 중근 $\\alpha=2$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2(a-2)x+a^2-6a+12=0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+\\alpha$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(a-2)^2-(a^2-6a+12)=2a-8=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근 $\\alpha$를 가질 때"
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
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_ROOT",
    "conceptClusterKey": "H15-SA-04-COMPLEX_ROOT",
    "category": "이차방정식 > 복소수 근",
    "tags": [
      "이차방정식",
      "복소수 근",
      "계수 조건"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-(2a+b-3)x+ab=0$의 두 실근의 절댓값이 같고 부호가 다를 때, 나올 수 있는 실수 $ab$의 값들의 합은? (단, $a$는 자연수이고, 두 근의 곱은 $-20$보다 크다.) [5.0점]",
    "choices": [
      "$-11$",
      "$-15$",
      "$-20$",
      "$-29$",
      "$-31$"
    ],
    "answer": "①",
    "solution": "두 실근의 절댓값이 같고 부호가 다르므로 두 근의 합은 $0$이고 곱은 음수이다.\n따라서 $2a+b-3=0 \\implies b=3-2a$이고 $-20<ab<0$이다.\n$ab=a(3-2a)$이므로 $-20<a(3-2a)<0$을 만족시키는 자연수 $a$를 구하면\n$a=1$일 때 $ab=1$ (부적합), $a=2$일 때 $ab=-2$, $a=3$일 때 $ab=-9$, $a\\ge 4$일 때 $ab\\le -20$ (부적합)이다.\n따라서 가능한 $ab$의 값들의 합은 $-2+(-9)=-11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 실근 부호 및 자연수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 자연수 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 실근의 합이 $0$이고 곱이 음수인 조건에 범위 제한($>-20$)과 자연수 $a$ 조건을 결합해 가능한 모든 $ab$의 합을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "합 $2a+b-3=0$에서 $b=3-2a$를 구하고 $-20<a(3-2a)<0$을 만족하는 자연수 $a$를 찾는다.",
    "decisiveStep": "$a=2, 3$만 조건을 만족함을 확인해 $ab=-2, -9$의 합 $-11$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "계수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": null,
      "why": "합 $2a+b-3=0$에서 $b=3-2a$를 구하고 $-20<a(3-2a)<0$을 만족하는 자연수 $a$를 찾는다."
    },
    "crossConceptKeys": [
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_NATURAL_NUMBER",
      "COND_NEGATIVE",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-(2a+b-3)x+ab=0$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "실수 $ab$의 값들의 합은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "두 근의 합은 $0$이고 곱은 음수이다.",
            "evidenceType": "IMPLIED",
            "justification": "근과 계수의 관계로 합=0, 곱<0 조건을 세움"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$a$는 자연수이고"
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
    "points": 3.8,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "판별식과 위치"
    ],
    "content": "$x$에 대한 이차함수 $y=x^2-2(a-k)x+a^2+6a+m$의 그래프가 실수 $a$의 값에 관계없이 항상 $x$축에 접할 때, 두 상수 $k$, $m$에 대하여 $k+m$의 값은? [3.8점]",
    "choices": [
      "$6$",
      "$3$",
      "$0$",
      "$-3$",
      "$-6$"
    ],
    "answer": "①",
    "solution": "$x$축에 접하므로 이차방정식 $x^2-2(a-k)x+a^2+6a+m=0$의 판별식 $D=0$이다.\n$\\dfrac{D}{4}=(a-k)^2-(a^2+6a+m)=(-2k-6)a+(k^2-m)=0$\n실수 $a$의 값에 관계없이 항상 성립하므로 $-2k-6=0$, $k^2-m=0$에서 $k=-3$, $m=9$이다.\n따라서 $k+m=-3+9=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 접선과 항등식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 항등식 계수비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 접선 조건 $D/4=0$을 실수 $a$에 대한 항등식으로 해석하여 두 상수 $k, m$을 동시에 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$D/4=(a-k)^2-(a^2+6a+m)=0$을 $a$에 대해 정리한 뒤 계수비교법을 적용한다.",
    "decisiveStep": "$(-2k-6)a+(k^2-m)=0$에서 $k=-3, m=9$를 구해 $k+m=6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$D/4=(a-k)^2-(a^2+6a+m)=0$을 $a$에 대해 정리한 뒤 계수비교법을 적용한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2(a-k)x+a^2+6a+m$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$k+m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=0$이다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $a$의 값에 관계없이 항상 성립하므로",
            "evidenceType": "IMPLIED",
            "justification": "a에 대한 항등식 계수비교로 k와 m을 구함"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "항상 $x$축에 접할 때"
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
    "points": 4.7,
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
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "다음 그림은 $x<-2$ 또는 $x>4$일 때 $f(x)=x^2-2x-8$이고, $-2\\le x\\le 4$일 때 $f(x)=-x^2+2x+8$인 함수 $y=f(x)$의 그래프이다. 직선 $y=x+k$가 함수 $y=f(x)$의 그래프와 서로 다른 네 점에서 만나도록 하는 정수 $k$의 개수는? [4.7점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "직선 $y=x+k$가 함수 $y=f(x)$의 그래프와 서로 다른 네 점에서 만나려면 직선이 점 $(-2, 0)$을 지날 때보다 위에 있고, $-2\\le x\\le 4$ 구간의 곡선 $y=-x^2+2x+8$에 접할 때보다 아래에 있어야 한다.\n(i) 점 $(-2, 0)$을 지날 때: $0=-2+k \\implies k=2$\n(ii) $y=-x^2+2x+8$과 $y=x+k$가 접할 때: $x^2-x+k-8=0$의 판별식 $D=1-4(k-8)=33-4k=0 \\implies k=\\dfrac{33}{4}$ (접점의 $x$좌표는 $\\dfrac{1}{2}$로 구간 안이다.)\n따라서 $2<k<\\dfrac{33}{4}$이므로 정수 $k$는 $3, 4, 5, 6, 7, 8$의 $6$개이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "구간별 이차함수 y=|x^2-2x-8| (x절편 -2, 4, 꼭짓점 (1, 9)) 그래프가 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "xRange": [
          -4,
          6
        ],
        "yRange": [
          -2,
          12
        ],
        "curves": [
          "y=abs(x^2-2x-8)"
        ],
        "markedPoints": [
          [
            -2,
            0
          ],
          [
            4,
            0
          ],
          [
            1,
            9
          ]
        ]
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 점 (-2,0) 통과 직선과 접선 경계는 발문 그래프와 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "lines": [
          "y=x+2",
          "y=x+8.25"
        ]
      }
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값 이차함수 그래프 $y=|x^2-2x-8|$과 기울기 $1$인 직선의 교점 개수가 4개가 되는 $y$절편 $k$의 경계(정점 통과와 접선)를 모두 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "직선이 $(-2, 0)$을 지날 때($k=2$)와 위로 볼록한 부분에 접할 때($k=\\frac{33}{4}$) 사이의 정수 $k$를 센다.",
    "decisiveStep": "$2<k<\\frac{33}{4}$를 구해 정수 $k \\in \\{3, 4, 5, 6, 7, 8\\}$의 개수 $6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "직선이 $(-2, 0)$을 지날 때($k=2$)와 위로 볼록한 부분에 접할 때($k=\\frac{33}{4}$) 사이의 정수 $k$를 센다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_EXACT_INT_COUNT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $y=f(x)$의 그래프이다."
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 $k$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=1-4(k-8)=33-4k=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "solution",
            "quote": "곡선 $y=-x^2+2x+8$에 접할 때보다"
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
    "points": 5.6,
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
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "접선 조건"
    ],
    "content": "폭이 $8\\text{m}$이고 높이가 $4\\text{m}$인 포물선 모양의 조형물이 있다. 조형물이 지면과 만나는 두 지점을 각각 $A$, $B$라 하고, 선분 $AB$를 $B$ 쪽으로 연장한 직선 위에서 $B$로부터 $1\\text{m}$ 떨어진 점 $C$에서 지면 위의 조형물에 접하도록 레이저를 쏘아 올릴 때, 이 레이저가 조형물의 꼭짓점 바로 위를 지나는 지점의 지면으로부터의 높이는 몇 $\\text{m}$인가? [5.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$\\dfrac{9}{2}$",
      "$5$",
      "$\\dfrac{11}{2}$"
    ],
    "answer": "④",
    "solution": "지면 선분 $AB$의 중점을 원점 $(0, 0)$으로 잡으면 $A(-4, 0), B(4, 0), C(5, 0)$이고 포물선의 꼭짓점은 $(0, 4)$이므로 포물선의 방정식은 $y=-\\dfrac{1}{4}x^2+4$이다.\n점 $C(5, 0)$을 지나고 기울기가 $m$인 직선 $y=m(x-5)$가 포물선에 접하므로\n$-\\dfrac{1}{4}x^2+4=m(x-5) \\implies x^2+4mx-(20m+16)=0$\n판별식 $\\dfrac{D}{4}=4m^2+20m+16=4(m+1)(m+4)=0$에서 $m=-1$ 또는 $m=-4$이다.\n접점의 $x$좌표 $-2m$이 $-4<x<4$에 속해야 하므로 $m=-1$ (접점 $(2, 3)$)이다.\n따라서 레이저 직선의 방정식은 $y=-x+5$이므로 $x=0$일 때의 높이는 $5\\text{m}$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "폭 8m, 높이 4m인 포물선 조형물과 지면 점 A, B, B에서 1m 떨어진 점 C에서 쏜 접선 레이저 도형이 필요하다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "xRange": [
          -5,
          6
        ],
        "yRange": [
          -0.5,
          6
        ],
        "curves": [
          "y=-0.25*x^2+4"
        ],
        "lines": [
          "y=-x+5 (from [5,0] to [0,5])"
        ],
        "markedPoints": [
          [
            -4,
            0
          ],
          [
            4,
            0
          ],
          [
            5,
            0
          ],
          [
            2,
            3
          ],
          [
            0,
            4
          ],
          [
            0,
            5
          ]
        ],
        "dimensions": {
          "AB": "8m",
          "BC": "1m",
          "vertexHeight": "4m"
        }
      }
    },
    "solutionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "해설의 원점 좌표 설정 및 접점 (2, 3), 축 위 높이 5m는 발문 도형과 연동된다.",
      "constructionSpec": {
        "kind": "COORDINATE_CURVE_v1",
        "axes": true,
        "markedPoints": [
          [
            2,
            3
          ],
          [
            0,
            5
          ]
        ]
      }
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "medium",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 조형물을 좌표평면에 옮겨 식을 세우고 외부 점 $C(5, 0)$에서 그은 접선 방정식을 구해 대칭축 위 통과 높이를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "포물선을 $y=-\\frac{1}{4}x^2+4$로 두고 $C(5, 0)$을 지나는 직선 $y=m(x-5)$와 연립해 $D=0$을 푼다.",
    "decisiveStep": "$m=-1$을 확정해 직선 $y=-x+5$를 구하고 $x=0$에서의 높이 $5\\text{m}$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "포물선을 $y=-\\frac{1}{4}x^2+4$로 두고 $C(5, 0)$을 지나는 직선 $y=m(x-5)$와 연립해 $D=0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "포물선",
            "src": "stem",
            "quote": "포물선 모양의 조형물이 있다."
          }
        ],
        "goal": [
          {
            "term": "높이",
            "src": "stem",
            "quote": "지면으로부터의 높이는 몇 $\\text{m}$인가?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=4m^2+20m+16=4(m+1)(m+4)=0$에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접선",
            "src": "solution",
            "quote": "레이저 직선의 방정식은 $y=-x+5$이므로",
            "evidenceType": "IMPLIED",
            "justification": "조형물에 접하는 직선의 방정식을 구함"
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
    "points": 5.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
      "구간 최대·최소"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-2kx+k^2-k+3=0$이 두 실근 $\\alpha$, $\\beta$를 가질 때, $\\alpha^3+\\beta^3-2k^3+4k$의 최솟값은? (단, $k$는 실수이다.) [5.5점]",
    "choices": [
      "$0$",
      "$6$",
      "$12$",
      "$18$",
      "$24$"
    ],
    "answer": "③",
    "solution": "이차방정식이 두 실근을 가지므로 판별식 $\\dfrac{D}{4}=k^2-(k^2-k+3)=k-3\\ge 0 \\implies k\\ge 3$이다.\n근과 계수의 관계에 의하여 $\\alpha+\\beta=2k$, $\\alpha\\beta=k^2-k+3$이므로\n$\\alpha^3+\\beta^3-2k^3+4k=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)-2k^3+4k$\n$=8k^3-6k(k^2-k+3)-2k^3+4k=6k^2-14k=6\\left(k-\\dfrac{7}{6}\\right)^2-\\dfrac{49}{6}$\n$k\\ge 3$에서 축 $k=\\dfrac{7}{6}$이 구간 왼쪽에 있으므로 $k=3$일 때 최솟값은 $6\\cdot 3^2-14\\cdot 3=54-42=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실근 판별식 범위와 이차식 최솟값 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 및 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 실근 존재 조건으로 $k \\ge 3$ 범위를 먼저 구한 뒤 $\\alpha^3+\\beta^3-2k^3+4k$를 $k$에 대한 이차식으로 정리해 제한 범위 최솟값을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$D/4=k-3 \\ge 0$에서 $k \\ge 3$을 구하고 식을 $6k^2-14k$로 정리해 경계 $k=3$에서 최솟값을 구한다.",
    "decisiveStep": "축 $k=\\frac{7}{6}<3$이므로 $k=3$에서 최솟값 $6\\cdot 9-14\\cdot 3=12$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$D/4=k-3 \\ge 0$에서 $k \\ge 3$을 구하고 식을 $6k^2-14k$로 정리해 경계 $k=3$에서 최솟값을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-2kx+k^2-k+3=0$이"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$\\alpha^3+\\beta^3-2k^3+4k$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=k^2-(k^2-k+3)=k-3\\ge 0",
            "evidenceType": "NAMED"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 실근 $\\alpha$, $\\beta$를 가질 때"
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
    "points": 4.0,
    "questionType": "서술형",
    "layoutTag": "essay",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "공통인수 묶기"
    ],
    "content": "[서술형 1번] 다음 인수분해 공식의 빈칸을 완성하고, 이를 이용하여 (6)~(8)의 다항식을 인수분해하시오. [각 0.5점, 4.0점]\n(1) $x^3+3x^2y+3xy^2+y^3 =$\n(2) $x^3-3x^2y+3xy^2-y^3 =$\n(3) $x^2+y^2+z^2+2xy+2yz+2zx =$\n(4) $x^3+y^3 =$\n(5) $x^3-y^3 =$\n(6) $x^2+9y^2+4z^2-6xy-12yz+4zx$\n(7) $27x^3+27x^2+9x+1$\n(8) $8x^3-27$",
    "choices": [],
    "answer": "(1) $(x+y)^3$ (2) $(x-y)^3$ (3) $(x+y+z)^2$ (4) $(x+y)(x^2-xy+y^2)$ (5) $(x-y)(x^2+xy+y^2)$ (6) $(x-3y+2z)^2$ (7) $(3x+1)^3$ (8) $(2x-3)(4x^2+6x+9)$",
    "solution": "(1) $(x+y)^3$\n(2) $(x-y)^3$\n(3) $(x+y+z)^2$\n(4) $(x+y)(x^2-xy+y^2)$\n(5) $(x-y)(x^2+xy+y^2)$\n(6) $x^2+(-3y)^2+(2z)^2+2x(-3y)+2(-3y)(2z)+2(2z)x=(x-3y+2z)^2$\n(7) $(3x)^3+3(3x)^2\\cdot 1+3(3x)\\cdot 1^2+1^3=(3x+1)^3$\n(8) $(2x)^3-3^3=(2x-3)(4x^2+6x+9)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식 완성 및 적용 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차 및 세 문자 이차식의 기본 인수분해 공식을 완성하고 계수와 부호가 바뀐 다항식에 적용하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "곱셈·인수분해 기본 공식을 서술한 뒤 각 항의 거듭제곱 꼴을 맞추어 (6)~(8)을 인수분해한다.",
    "decisiveStep": "(6)의 부호 조합 $(x-3y+2z)^2$, (7)의 $(3x+1)^3$, (8)의 $(2x-3)(4x^2+6x+9)$를 정확히 작성한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "공통인수 묶기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "곱셈·인수분해 기본 공식을 서술한 뒤 각 항의 거듭제곱 꼴을 맞추어 (6)~(8)을 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "(6)~(8)의 다항식을 인수분해하시오."
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다항식을 인수분해하시오."
          }
        ],
        "method": [
          {
            "term": "공식",
            "src": "stem",
            "quote": "인수분해 공식의 빈칸을 완성하고",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(x-3y+2z)^2",
            "evidenceType": "IMPLIED",
            "justification": "세 문자 합의 제곱 공식을 적용함"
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
    "points": 6.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
      "고차식 조건"
    ],
    "content": "[서술형 2번] 최고차항의 계수가 $1$인 삼차식 $P(x)$에 대하여 $P(1)=2$, $P(2)=4$, $P(3)=6$일 때, $P(x)$를 $(x-2)(2x-6)$으로 나누었을 때의 몫과 나머지를 구하시오. [6.0점]",
    "choices": [],
    "answer": "몫: $\\dfrac{1}{2}x-\\dfrac{1}{2}$, 나머지: $2x$",
    "solution": "$P(1)-2=0$, $P(2)-4=0$, $P(3)-6=0$이므로 다항식 $P(x)-2x$는 $x-1, x-2, x-3$을 모두 인수로 갖는다.\n$P(x)$의 최고차항 계수가 $1$이므로 $P(x)-2x=(x-1)(x-2)(x-3)$, 즉 $P(x)=(x-1)(x-2)(x-3)+2x$이다.\n$(x-2)(2x-6)=2(x-2)(x-3)$이므로\n$P(x)=2(x-2)(x-3)\\cdot\\dfrac{1}{2}(x-1)+2x=(x-2)(2x-6)\\left(\\dfrac{1}{2}x-\\dfrac{1}{2}\\right)+2x$\n나머지 $2x$의 차수가 이차식 $(x-2)(2x-6)$보다 작으므로 몫은 $\\dfrac{1}{2}x-\\dfrac{1}{2}$, 나머지는 $2x$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 인수정리 및 나눗셈 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 변형만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 함숫값 규칙 $P(k)=2k$로부터 $P(x)-2x=(x-1)(x-2)(x-3)$을 구성하고 $(x-2)(2x-6)$으로 나눈 몫과 나머지를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "인수정리로 $P(x)=(x-1)(x-2)(x-3)+2x$를 세우고 $2(x-2)(x-3)$으로 묶어 몫과 나머지를 분리한다.",
    "decisiveStep": "$P(x)=(x-2)(2x-6)\\cdot\\frac{1}{2}(x-1)+2x$에서 몫 $\\frac{1}{2}x-\\frac{1}{2}$과 나머지 $2x$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "인수정리로 $P(x)=(x-1)(x-2)(x-3)+2x$를 세우고 $2(x-2)(x-3)$으로 묶어 몫과 나머지를 분리한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차식 $P(x)$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "모두 인수로 갖는다.",
            "evidenceType": "IMPLIED",
            "justification": "P(x)-2x=0의 세 근 1, 2, 3을 이용해 인수정리를 적용함"
          }
        ],
        "condition": [
          {
            "term": "최고차항",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "essay",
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
    "content": "[서술형 3번] 수진이와 현우가 이차방정식 $x^2+ax+b=0$ ($a$, $b$는 실수)의 근을 구하려고 한다. 수진이는 $x$의 계수를 잘못 보고 풀어 두 근 $2+3i$, $2-3i$를 얻었고, 현우는 상수항을 잘못 보고 풀어 두 근 $-3+i$, $-3-i$를 얻었다. 이차방정식 $x^2+ax+b=0$의 올바른 두 근을 구하시오. (단, $i=\\sqrt{-1}$) [5.0점]",
    "choices": [],
    "answer": "$-3 \\pm 2i$",
    "solution": "수진이는 상수항 $b$를 바르게 보았으므로 두 근의 곱에서 $b=(2+3i)(2-3i)=4+9=13$이다.\n현우는 $x$의 계수 $a$를 바르게 보았으므로 두 근의 합에서 $-a=(-3+i)+(-3-i)=-6 \\implies a=6$이다.\n따라서 올바른 이차방정식은 $x^2+6x+13=0$이고, 근의 공식에 의하여\n$x=-3\\pm\\sqrt{3^2-13}=-3\\pm 2i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 계수 오독 복원 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 근의 공식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "잘못 보고 푼 두 학생의 결과에서 각각 올바른 상수항과 일차항 계수를 복원해 올바른 복소수 근을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "수진이의 두 근의 곱으로 $b=13$, 현우의 두 근의 합으로 $a=6$을 구한 뒤 근의 공식을 적용한다.",
    "decisiveStep": "$x^2+6x+13=0$에 근의 공식을 적용해 올바른 두 근 $-3\\pm 2i$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "수진이의 두 근의 곱으로 $b=13$, 현우의 두 근의 합으로 $a=6$을 구한 뒤 근의 공식을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여수여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+ax+b=0$"
          }
        ],
        "goal": [
          {
            "term": "허근",
            "src": "solution",
            "quote": "-3\\pm 2i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "올바른 이차방정식의 두 허근을 구함"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "두 근의 곱에서",
            "evidenceType": "IMPLIED",
            "justification": "올바로 본 계수를 근과 계수의 관계로 복원함"
          },
          {
            "term": "근의공식",
            "src": "solution",
            "quote": "근의 공식에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a$, $b$는 실수"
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
