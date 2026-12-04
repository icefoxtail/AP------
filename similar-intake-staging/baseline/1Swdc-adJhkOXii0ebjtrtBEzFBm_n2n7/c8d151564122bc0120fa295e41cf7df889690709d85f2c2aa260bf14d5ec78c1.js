/* 2023학년도 부영여고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "23_부영여고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_부영여고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "23_부영여고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_부영여고_1학기_중간_고1_기출.js",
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
    "points": 3.8,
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
    "content": "두 다항식 $A=3x^2-4x+2$, $B=2x^2+3x-5$에 대하여 다항식 $3A-(2A+B)$를 간단히 하면? [3.8점]",
    "choices": [
      "$x^2-x-3$",
      "$x^2-7x-3$",
      "$x^2+7x+7$",
      "$x^2-7x+7$",
      "$5x^2-x-3$"
    ],
    "answer": "④",
    "solution": "$3A-(2A+B)=A-B=(3x^2-4x+2)-(2x^2+3x-5)=x^2-7x+7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 단순화 후 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 일차결합 $3A-(2A+B)$를 먼저 간단히 한 뒤 $A-B$를 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$3A-(2A+B)=A-B$로 식을 단순화한 뒤 동류항끼리 뺀다.",
    "decisiveStep": "$(3x^2-4x+2)-(2x^2+3x-5)=x^2-7x+7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$3A-(2A+B)=A-B$로 식을 단순화한 뒤 동류항끼리 뺀다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $3A-(2A+B)$를 간단히 하면?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=3x^2-4x+2$",
            "evidenceType": "IMPLIED",
            "justification": "괄호를 풀어 A-B로 단순화한 뒤 동류항을 정리함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=3x^2-4x+2$"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $3A-(2A+B)$를 간단히 하면?"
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
    "points": 3.8,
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
    "content": "모든 실수 $x$에 대하여 등식 $a(x+1)^2+b(x+1)+c=2x^2+3x+4$가 항상 성립할 때, 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [3.8점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": "②",
    "solution": "좌변을 전개하면 $ax^2+(2a+b)x+(a+b+c)=2x^2+3x+4$이다.\n계수를 비교하면 $a=2$, $2a+b=4+b=3 \\implies b=-1$, $a+b+c=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 계수 비교 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 및 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$(x+1)$의 거듭제곱 형태로 전개된 항등식에서 세 미정계수의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "좌변을 전개해 계수 비교하거나 $x=-1, 0, 1$을 대입해 $a, b, c$를 구한다.",
    "decisiveStep": "$a=2, b=-1, c=3$을 구해 $a+b+c=4$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "좌변을 전개해 계수 비교하거나 $x=-1, 0, 1$을 대입해 $a, b, c$를 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q02",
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
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면 $a=2$",
            "evidenceType": "IMPLIED",
            "justification": "전개식과 우변의 동류항 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $a(x+1)^2+b(x+1)+c=2x^2+3x+4$가"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 대해 항상 성립하는 항등식 조건"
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
    "points": 3.8,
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
    "content": "다항식 $f(x)=x^3+px^2+qx+6$이 $(x-2)(x+1)$로 나누어떨어질 때, 두 상수 $p$, $q$에 대하여 $pq$의 값은? [3.8점]",
    "choices": [
      "$-8$",
      "$-4$",
      "$-2$",
      "$4$",
      "$6$"
    ],
    "answer": "②",
    "solution": "인수정리에 의하여 $f(2)=0$, $f(-1)=0$이므로\n$f(2)=8+4p+2q+6=0 \\implies 2p+q=-7$\n$f(-1)=-1+p-q+6=0 \\implies p-q=-5$\n두 식을 더하면 $3p=-12 \\implies p=-4$, $q=1$이다.\n따라서 $pq=(-4)\\cdot 1=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 인수정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 대입 및 연립방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식이 이차식 $(x-2)(x+1)$로 나누어떨어질 때 인수정리로 두 미정계수의 곱을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$f(2)=0$과 $f(-1)=0$을 연립하여 $p, q$를 구한다.",
    "decisiveStep": "$2p+q=-7$과 $p-q=-5$를 연립해 $p=-4, q=1$을 구하고 $pq=-4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(2)=0$과 $f(-1)=0$을 연립하여 $p, q$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$pq$의 값은?",
            "evidenceType": "IMPLIED",
            "justification": "두 상수 p, q의 곱을 구함"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의하여 $f(2)=0$, $f(-1)=0$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^3+px^2+qx+6$이"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$(x-2)(x+1)$로 나누어떨어질 때",
            "evidenceType": "IMPLIED",
            "justification": "이차식으로 나누어떨어지는 인수 조건"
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
    "points": 3.9,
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
    "content": "다음은 다항식 $6x^3+x^2+bx-5$를 $x-a$로 나누는 조립제법의 과정이다. 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [3.9점]\n<조립제법>\n$a$ | $6 \\quad 1 \\quad b \\quad -5$\n$\\underline{\\quad\\quad 6a \\quad 4a \\quad 4a}$\n$\\quad\\ 6 \\quad 4 \\quad\\ 4 \\quad\\ c$",
    "choices": [
      "$-\\dfrac{3}{2}$",
      "$-1$",
      "$-\\dfrac{1}{2}$",
      "$\\dfrac{1}{2}$",
      "$1$"
    ],
    "answer": "③",
    "solution": "조립제법의 과정에서 $1+6a=4$이므로 $6a=3 \\implies a=\\dfrac{1}{2}$이다.\n따라서 $4a=2$이므로 $b+2=4 \\implies b=2$이고,\n$-5+4a=-5+2=-3=c$이다.\n그러므로 $a+b+c=\\dfrac{1}{2}+2+(-3)=-\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 역추적 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 덧셈 관계식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "조립제법 표의 빈칸 관계로부터 나누는 수와 다항식의 계수, 나머지를 역추적하여 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$6a=3$에서 $a=\\frac{1}{2}$을 구한 뒤 차례로 $b=2, c=-3$을 역산한다.",
    "decisiveStep": "$a+b+c=\\frac{1}{2}+2+(-3)=-\\frac{1}{2}$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$6a=3$에서 $a=\\frac{1}{2}$을 구한 뒤 차례로 $b=2, c=-3$을 역산한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_VARIABLE_SIGN"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q04",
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
            "term": "조립제법",
            "src": "stem",
            "quote": "조립제법의 과정이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $6x^3+x^2+bx-5$를"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "조립제법의 과정에서 $1+6a=4$이므로",
            "evidenceType": "IMPLIED",
            "justification": "조립제법 표의 계수 관계를 이용해 미지수를 구함"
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
    "points": 3.9,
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
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "$(3-2i)(2+i)+i^3=a+bi$일 때, 두 실수 $a$, $b$에 대하여 $a-b$의 값은? (단, $i=\\sqrt{-1}$) [3.9점]",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$4$",
      "$2$"
    ],
    "answer": "①",
    "solution": "$(3-2i)(2+i)+i^3=(6+3i-4i-2i^2)+(-i)=(8-i)-i=8-2i=a+bi$\n따라서 $a=8$, $b=-2$이므로 $a-b=8-(-2)=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 사칙연산 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 및 동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 곱셈과 허수단위 거듭제곱이 포함된 식을 정리해 실수부분과 허수부분의 차를 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$(3-2i)(2+i)+i^3=8-i-i=8-2i$로 정리한다.",
    "decisiveStep": "$a=8, b=-2$를 구해 $a-b=10$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$(3-2i)(2+i)+i^3=8-i-i=8-2i$로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "따라서 $a=8$, $b=-2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "복소수 상등으로 실수부분과 허수부분을 비교함"
          }
        ],
        "given": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a$, $b$에 대하여"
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
    "points": 3.9,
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
    "content": "이차방정식 $x^2-6x+2a-1=0$이 실근을 갖도록 하는 실수 $a$의 최댓값은? [3.9점]",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$2$",
      "$1$"
    ],
    "answer": "①",
    "solution": "실근을 가지려면 판별식 $D\\ge 0$이어야 하므로\n$\\dfrac{D}{4}=(-3)^2-(2a-1)=10-2a\\ge 0 \\implies a\\le 5$\n따라서 실수 $a$의 최댓값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 실근 판별식 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 실근을 가질 조건을 판별식 부등식으로 세워 실수 매개변수의 최댓값을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "짝수 판별식 $\\frac{D}{4}=(-3)^2-(2a-1)\\ge 0$을 푼다.",
    "decisiveStep": "$10-2a\\ge 0$에서 $a\\le 5$를 구해 최댓값 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "짝수 판별식 $\\frac{D}{4}=(-3)^2-(2a-1)\\ge 0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "실수 $a$의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D\\ge 0$이어야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-6x+2a-1=0$이"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "실근을 갖도록 하는"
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
    "content": "이차방정식 $x^2-3x-2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\alpha^3+\\beta^3+\\alpha+\\beta$의 값은? [4.0점]",
    "choices": [
      "$42$",
      "$44$",
      "$46$",
      "$48$",
      "$50$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=-2$이다.\n$\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)=3^3-3(-2)(3)=27+18=45$\n따라서 $\\alpha^3+\\beta^3+\\alpha+\\beta=45+3=48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 세제곱 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근에 대하여 근과 계수의 관계를 이용해 $\\alpha^3+\\beta^3+\\alpha+\\beta$의 값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=3, \\alpha\\beta=-2$를 구하고 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다.",
    "decisiveStep": "$45+3=48$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha+\\beta=3, \\alpha\\beta=-2$를 구하고 $\\alpha^3+\\beta^3=(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\alpha^3+\\beta^3+\\alpha+\\beta$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=-2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x-2=0$의"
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
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
      "구간 최대·최소"
    ],
    "content": "$-1\\le x\\le 4$일 때, 이차함수 $y=-x^2+4x+3$의 최댓값을 $M$, 최솟값을 $m$이라 하자. $M-m$의 값은? [4.1점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$y=-x^2+4x+3=-(x-2)^2+7$\n$-1\\le x\\le 4$에서 축 $x=2$가 구간에 속하므로 $x=2$일 때 최댓값 $M=7$이다.\n양 끝점 중 축에서 더 먼 $x=-1$일 때 최솟값 $m=-(-1-2)^2+7=-2$이다.\n따라서 $M-m=7-(-2)=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변형 후 함숫값 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 $[-1, 4]$에서 위로 볼록한 이차함수의 최댓값과 최솟값의 차를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-(x-2)^2+7$의 축 $x=2$가 구간에 속하므로 최댓값 $7$, 최솟값 $f(-1)=-2$를 구한다.",
    "decisiveStep": "$M-m=7-(-2)=9$를 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-(x-2)^2+7$의 축 $x=2$가 구간에 속하므로 최댓값 $7$, 최솟값 $f(-1)=-2$를 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$M-m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-x^2+4x+3=-(x-2)^2+7$",
            "evidenceType": "IMPLIED",
            "justification": "이차함수를 표준형으로 변형해 축과 최대·최소를 구함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+4x+3$의"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값을 $M$, 최솟값을 $m$이라 하자."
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
    "points": 4.6,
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
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "식의 값"
    ],
    "content": "$a=1+\\sqrt{2}$, $b=1-\\sqrt{2}$일 때, $a^5+b^5+a^2b^3+a^3b^2$의 값은? [4.6점]",
    "choices": [
      "$48$",
      "$56$",
      "$64$",
      "$72$",
      "$84$"
    ],
    "answer": "⑤",
    "solution": "$a^5+b^5+a^2b^3+a^3b^2=a^3(a^2+b^2)+b^3(a^2+b^2)=(a^3+b^3)(a^2+b^2)$\n$a+b=(1+\\sqrt{2})+(1-\\sqrt{2})=2$, $ab=(1+\\sqrt{2})(1-\\sqrt{2})=-1$이므로\n$a^2+b^2=(a+b)^2-2ab=2^2-2(-1)=6$\n$a^3+b^3=(a+b)^3-3ab(a+b)=2^3-3(-1)(2)=8+6=14$\n따라서 구하는 값은 $14\\cdot 6=84$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 곱셈공식 변형 식의 값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 후 대칭식 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯째제곱이 포함된 복잡한 대칭식을 인수분해하여 합과 곱의 거듭제곱으로 간단히 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$a^5+b^5+a^2b^3+a^3b^2=a^2(a^3+b^3)+b^2(a^3+b^3)$? 아니 $a^3(a^2+b^2)+b^3(a^2+b^2)=(a^3+b^3)(a^2+b^2)$로 인수분해한다!",
    "decisiveStep": "$a+b=2, ab=-1$에서 $(a^3+b^3)(a^2+b^2)=14\\cdot 6=84$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$a^5+b^5+a^2b^3+a^3b^2=a^2(a^3+b^3)+b^2(a^3+b^3)$? 아니 $a^3(a^2+b^2)+b^3(a^2+b^2)=(a^3+b^3)(a^2+b^2)$로 인수분해한다!"
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a^5+b^5+a^2b^3+a^3b^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "따라서 구하는 값은 $14\\cdot 6=84$이다.",
            "evidenceType": "IMPLIED",
            "justification": "공통인수로 묶어 대칭식의 곱으로 인수분해함"
          }
        ],
        "given": [
          {
            "term": "무리수",
            "src": "stem",
            "quote": "$a=1+\\sqrt{2}$, $b=1-\\sqrt{2}$일 때",
            "evidenceType": "IMPLIED",
            "justification": "무리수가 포함된 두 수가 주어짐"
          }
        ],
        "condition": [
          {
            "term": "대칭식",
            "src": "solution",
            "quote": "$a^2+b^2=(a+b)^2-2ab=2^2-2(-1)=6$"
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
    "points": 4.6,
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
    "content": "$1003^{10}$을 $250$으로 나누었을 때의 나머지는? [4.6점]",
    "choices": [
      "$9$",
      "$27$",
      "$39$",
      "$49$",
      "$81$"
    ],
    "answer": "④",
    "solution": "$x=1000$이라 하면 $250=\\dfrac{x}{4}$이고, 다항식 $(x+3)^{10}$을 $x$로 나눈 나머지는 $3^{10}$이므로\n$(x+3)^{10}=xQ(x)+3^{10}$\n$x=1000=250\\cdot 4$를 대입하면 $1003^{10}=250\\cdot 4Q(1000)+3^{10}$이다.\n여기서 $3^{10}=(3^5)^2=243^2=(250-7)^2=250(250-14)+49$이므로\n$1003^{10}$을 $250$으로 나누었을 때의 나머지는 $49$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리를 이용한 수의 나눗셈 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 항등식과 거듭제곱 분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수의 거듭제곱을 다항식 나머지정리 관점으로 치환하여 나눗셈의 나머지를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x=1000$으로 두고 $(x+3)^{10}$을 $\\frac{x}{4}$로 나눈 나머지를 $(3)^{10}$의 나머지로 환원한다.",
    "decisiveStep": "$3^{10}=243^2=(250-7)^2$을 $250$으로 나눈 나머지 $49$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=1000$으로 두고 $(x+3)^{10}$을 $\\frac{x}{4}$로 나눈 나머지를 $(3)^{10}$의 나머지로 환원한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$250$으로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x=1000$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "1000을 x로 치환해 다항식 나머지정리를 적용함"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$1003^{10}$을"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$250$으로 나누었을 때의 나머지는?"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "세 변의 길이가 $a$, $b$, $c$인 삼각형 $ABC$가 다음 조건을 만족시킬 때, 삼각형 $ABC$의 둘레의 길이는? [4.6점]\n(가) $a^2-2a-15=0$이고 $b=12$이다.\n(나) $a^3+a^2b+ab^2+b^3-(a+b)c^2=0$",
    "choices": [
      "$24$",
      "$30$",
      "$32$",
      "$36$",
      "$40$"
    ],
    "answer": "②",
    "solution": "조건 (가)에서 $(a-5)(a+3)=0$이고 $a>0$이므로 $a=5$이다.\n조건 (나)의 좌변을 인수분해하면\n$a^2(a+b)+b^2(a+b)-c^2(a+b)=(a+b)(a^2+b^2-c^2)=0$\n$a+b>0$이므로 $a^2+b^2=c^2$이다.\n$a=5, b=12$이므로 $c=\\sqrt{5^2+12^2}=13$이다.\n따라서 삼각형 $ABC$의 둘레의 길이는 $5+12+13=30$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼각형 변의 길이 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 피타고라스 정리 적용만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형의 세 변에 관한 방정식과 고차 조건식을 인수분해하여 직각삼각형의 둘레의 길이를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "조건 (가)에서 $a=5$를 구하고 조건 (나)를 $(a+b)(a^2+b^2-c^2)=0$으로 인수분해해 피타고라스 정리를 적용한다.",
    "decisiveStep": "$a=5, b=12$에서 피타고라스 정리로 $c=13$을 구해 둘레 $30$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "조건 (가)에서 $a=5$를 구하고 조건 (나)를 $(a+b)(a^2+b^2-c^2)=0$으로 인수분해해 피타고라스 정리를 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "둘레",
            "src": "stem",
            "quote": "삼각형 $ABC$의 둘레의 길이는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "조건 (나)의 좌변을 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "삼각형",
            "src": "stem",
            "quote": "세 변의 길이가 $a$, $b$, $c$인 삼각형 $ABC$가"
          }
        ],
        "condition": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$a^2-2a-15=0$이고"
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
    "wide": false,
    "variationType": "ADVANCED",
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
    "content": "복소수 $z$와 그 켤레복소수 $\\bar{z}$에 대하여 $(2-i)z+\\bar{z}=5-3i$가 성립할 때, $z^3-3z^2+2z+7$의 값은? (단, $i=\\sqrt{-1}$) [4.7점]",
    "choices": [
      "$3-i$",
      "$3+i$",
      "$4-i$",
      "$4+i$",
      "$5-i$"
    ],
    "answer": "③",
    "solution": "$z=a+bi$ ($a, b$는 실수)라 하면 $\\bar{z}=a-bi$이므로\n$(2-i)(a+bi)+(a-bi)=(2a+b+a)+(2b-a-b)i=(3a+b)+(-a+b)i=5-3i$\n복소수가 서로 같을 조건에 의하여 $3a+b=5$, $-a+b=-3$이다.\n두 식을 빼면 $4a=8 \\implies a=2$, $b=-1$이므로 $z=2-i$이다.\n$z-2=-i$의 양변을 제곱하면 $z^2-4z+4=-1 \\implies z^2-4z+5=0$이다.\n따라서\n$z^3-3z^2+2z+7=(z+1)(z^2-4z+5)+z+2=z+2=(2-i)+2=4-i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 방정식과 차수 내림 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 상등 및 이차식 나눗셈 차수 내림만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 방정식으로 $z$를 먼저 결정한 뒤 $z$가 만족하는 이차방정식을 세워 다항식의 차수를 낮추어 값을 구하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$z=a+bi$를 $(2-i)z+\\bar{z}=5-3i$에 대입해 $z=2-i$를 구하고 $(z-2)^2=-1$로 $z^2=4z-5$를 얻는다.",
    "decisiveStep": "$z^3-3z^2+2z+7=(z+1)(z^2-4z+5)+z+2=z+2=4-i$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z=a+bi$를 $(2-i)z+\\bar{z}=5-3i$에 대입해 $z=2-i$를 구하고 $(z-2)^2=-1$로 $z^2=4z-5$를 얻는다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$z^3-3z^2+2z+7$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "그 켤레복소수 $\\bar{z}$에 대하여",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$와"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "solution",
            "quote": "복소수가 서로 같을 조건에 의하여"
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
    "points": 4.7,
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
    "content": "직선 $y=2x+k$가 이차함수 $y=2x^2+8x+1$의 그래프와는 만나고, 이차함수 $y=x^2-2x+5$의 그래프와는 만나지 않도록 하는 정수 $k$의 개수는? [4.7점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "②",
    "solution": "1) 직선 $y=2x+k$가 $y=2x^2+8x+1$과 만나므로 $2x^2+6x+1-k=0$의 판별식\n$\\dfrac{D_1}{4}=3^2-2(1-k)=7+2k\\ge 0 \\implies k\\ge -\\dfrac{7}{2}$\n2) 직선 $y=2x+k$가 $y=x^2-2x+5$와 만나지 않으므로 $x^2-4x+5-k=0$의 판별식\n$\\dfrac{D_2}{4}=(-2)^2-(5-k)=-1+k<0 \\implies k<1$\n따라서 $-\\dfrac{7}{2}\\le k<1$이므로 정수 $k$는 $-3, -2, -1, 0$으로 $4$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 두 포물선의 위치 관계 연립 부등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 연립만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선이 한 이차함수와는 만나고 다른 이차함수와는 만나지 않을 조건을 두 판별식 부등식의 연립으로 푸는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x^2+6x+1-k=0$의 $D_1\\ge 0$과 $x^2-4x+5-k=0$의 $D_2<0$을 연립한다.",
    "decisiveStep": "$-\\frac{7}{2}\\le k<1$을 만족하는 정수 $k=-3, -2, -1, 0$의 개수 $4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$2x^2+6x+1-k=0$의 $D_1\\ge 0$과 $x^2-4x+5-k=0$의 $D_2<0$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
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
            "quote": "판별식",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x+k$가"
          }
        ],
        "condition": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2+8x+1$의 그래프와는 만나고"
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
    "points": 4.8,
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
    "content": "이차방정식 $x^2-6x+2k+1=0$의 두 근이 모두 $2$보다 크도록 하는 실수 $k$의 값의 범위가 $a<k\\le b$일 때, $a+b$의 값은? [4.8점]",
    "choices": [
      "$\\dfrac{11}{2}$",
      "$\\dfrac{13}{2}$",
      "$7$",
      "$\\dfrac{15}{2}$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$f(x)=x^2-6x+2k+1$이라 하면 그래프의 축은 $x=3>2$이다.\n두 근(중근 포함)이 모두 $2$보다 크려면\n1) 판별식: $\\dfrac{D}{4}=9-(2k+1)=8-2k\\ge 0 \\implies k\\le 4$\n2) 경계값: $f(2)=4-12+2k+1=2k-7>0 \\implies k>\\dfrac{7}{2}$\n따라서 $\\dfrac{7}{2}<k\\le 4$이므로 $a=\\dfrac{7}{2}$, $b=4$이고 $a+b=\\dfrac{15}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 근의 분리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 경계값 부등식만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근이 모두 $2$보다 클 조건을 판별식, 축, 경계값으로 구해 범위의 양 끝값의 합을 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=x^2-6x+2k+1$에서 축 $x=3>2$, $\\frac{D}{4}\\ge 0$, $f(2)>0$을 연립한다.",
    "decisiveStep": "$\\frac{7}{2}<k\\le 4$에서 $a+b=\\frac{7}{2}+4=\\frac{15}{2}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$f(x)=x^2-6x+2k+1$에서 축 $x=3>2$, $\\frac{D}{4}\\ge 0$, $f(2)>0$을 연립한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "1) 판별식:",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-6x+2k+1=0$의"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값의 범위가 $a<k\\le b$일 때"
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
    "points": 5.1,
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
    "content": "점 $P(a, b)$가 점 $A(0, 6)$에서 점 $B(2, 0)$까지 선분 $AB$ 위를 움직일 때, $a^2+2b$의 최솟값은? [5.1점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$6$",
      "$12$"
    ],
    "answer": "③",
    "solution": "두 점 $A(0, 6), B(2, 0)$을 지나는 직선의 방정식은 $y=-3x+6$이므로 $b=-3a+6$ ($0\\le a\\le 2$)이다.\n$a^2+2b=a^2+2(-3a+6)=a^2-6a+12=(a-3)^2+3$\n$0\\le a\\le 2$에서 축 $a=3$이 구간의 오른쪽에 있으므로 $a=2$일 때 최솟값은 $(2-3)^2+3=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선분 위 점의 이차식 최솟값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직선식 대입 및 표준형 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선분 위를 움직이는 점 $P(a, b)$의 좌표 조건을 이용해 이차식 $a^2+2b$의 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$b=-3a+6$ ($0\\le a\\le 2$)를 대입해 $a^2+2b=(a-3)^2+3$의 최솟값을 구한다.",
    "decisiveStep": "축 $a=3$이 구간 밖에 있으므로 $a=2$일 때 최솟값 $4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$b=-3a+6$ ($0\\le a\\le 2$)를 대입해 $a^2+2b=(a-3)^2+3$의 최솟값을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$a^2+2b$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$a^2+2b=a^2+2(-3a+6)=a^2-6a+12=(a-3)^2+3$",
            "evidenceType": "IMPLIED",
            "justification": "b를 a로 나타낸 뒤 완전제곱식으로 최솟값을 구함"
          }
        ],
        "given": [
          {
            "term": "선분",
            "src": "stem",
            "quote": "선분 $AB$ 위를 움직일 때"
          }
        ],
        "condition": [
          {
            "term": "좌표",
            "src": "solution",
            "quote": "직선의 방정식은 $y=-3x+6$이므로",
            "evidenceType": "IMPLIED",
            "justification": "선분 AB 위의 점 조건으로 b=-3a+6과 0<=a<=2를 얻음"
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
    "points": 5.2,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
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
    "content": "이차함수 $y=x^2$의 그래프와 직선 $y=x+k$ ($k>0$)가 만나는 두 점을 $A$, $B$라 하고, 두 점 $A$, $B$에서 $x$축에 내린 수선의 발을 각각 $C$, $D$라 하자. 두 삼각형 $AOC$, $BOD$의 넓이를 각각 $S_1$, $S_2$라 할 때, $S_2-S_1=20$을 만족시키는 양수 $k$의 값은? (단, $O$는 원점이고, 점 $A$는 제$2$사분면, 점 $B$는 제$1$사분면 위의 점이다.) [5.2점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "⑤",
    "solution": "두 점 $A, B$의 $x$좌표를 각각 $\\alpha, \\beta$ ($\\alpha<0<\\beta$)라 하면 $\\alpha, \\beta$는 $x^2-x-k=0$의 두 근이므로\n$\\alpha+\\beta=1$, $\\alpha\\beta=-k$\n$S_1=\\dfrac{1}{2}(-\\alpha)\\alpha^2=-\\dfrac{1}{2}\\alpha^3$, $S_2=\\dfrac{1}{2}\\beta\\cdot\\beta^2=\\dfrac{1}{2}\\beta^3$이므로\n$S_2-S_1=\\dfrac{1}{2}(\\alpha^3+\\beta^3)=\\dfrac{1}{2}\\{(\\alpha+\\beta)^3-3\\alpha\\beta(\\alpha+\\beta)\\}=\\dfrac{1}{2}(1+3k)$\n$\\dfrac{1+3k}{2}=20 \\implies 1+3k=40 \\implies k=13$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선 교점 삼각형 넓이 차 심화 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 세제곱 합 계산만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 $y=x^2$과 직선 $y=x+k$의 두 교점이 만드는 두 직각삼각형의 넓이 차 $S_2-S_1$을 근과 계수의 관계로 $k$의 일차식으로 도출하는 심화 문항이다.",
    "level": "상",
    "primaryMethod": "$x^2-x-k=0$의 두 근 $\\alpha<0<\\beta$에 대해 $S_2-S_1=\\frac{1}{2}(\\alpha^3+\\beta^3)=\\frac{1+3k}{2}$을 구한다.",
    "decisiveStep": "$\\dfrac{1+3k}{2}=20$에서 $k=13$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-x-k=0$의 두 근 $\\alpha<0<\\beta$에 대해 $S_2-S_1=\\frac{1}{2}(\\alpha^3+\\beta^3)=\\frac{1+3k}{2}$을 구한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "양수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\alpha+\\beta=1$, $\\alpha\\beta=-k$",
            "evidenceType": "IMPLIED",
            "justification": "두 교점 x좌표에 근과 계수의 관계를 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2$의 그래프와 직선 $y=x+k$"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "넓이를 각각 $S_1$, $S_2$라 할 때"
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
    "points": 5.2,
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
    "content": "다항식 $P(x)$를 $x^2-4$로 나누었을 때의 나머지가 $3x-5$일 때, $P(x)$를 $x-2$로 나눈 나머지와 $x+2$로 나눈 나머지의 합은? [5.2점]",
    "choices": [
      "$-10$",
      "$-5$",
      "$0$",
      "$5$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$P(x)=(x^2-4)Q(x)+3x-5$라 하면\n$x-2$로 나눈 나머지는 $P(2)=3(2)-5=1$\n$x+2$로 나눈 나머지는 $P(-2)=3(-2)-5=-11$\n따라서 두 나머지의 합은 $1+(-11)=-10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 응용 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=2, -2 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식으로 나눈 나머지가 주어졌을 때 일차식으로 나눈 나머지를 나머지정리로 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=(x^2-4)Q(x)+3x-5$에 $x=2$와 $x=-2$를 대입해 $P(2)+P(-2)$를 구한다.",
    "decisiveStep": "$P(2)=1$, $P(-2)=-11$을 구해 합 $-10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(x)=(x^2-4)Q(x)+3x-5$에 $x=2$와 $x=-2$를 대입해 $P(2)+P(-2)$를 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "나머지의 합은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$x-2$로 나눈 나머지는 $P(2)=3(2)-5=1$",
            "evidenceType": "IMPLIED",
            "justification": "나머지정리로 각 일차식의 나머지를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x^2-4$로 나누었을 때의"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $3x-5$일 때"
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
    "points": 5.3,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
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
    "content": "다항식 $2x^3+ax^2+(2a-2)x+12$가 정수 계수를 갖는 세 일차식의 곱으로 인수분해될 때, 정수 $a$의 개수는? [5.3점]",
    "choices": [
      "$6$",
      "$4$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "①",
    "solution": "$P(x)=2x^3+ax^2+(2a-2)x+12$라 하면 $a$에 관계없이 $P(-2)=-16+4a-2(2a-2)+12=0$이므로 $x+2$를 인수로 갖는다.\n조립제법으로 나누면 $P(x)=(x+2)\\{2x^2+(a-4)x+6\\}$이다.\n$2x^2+(a-4)x+6$이 정수 계수를 갖는 두 일차식의 곱 $(x+p)(2x+q)$ ($p, q$는 정수)로 인수분해되려면 $pq=6$이고 $a-4=2p+q$이어야 한다.\n$(p, q)$가 $(1, 6), (6, 1), (2, 3), (3, 2)$일 때 $2p+q$는 각각 $8, 13, 7, 8$이고,\n부호가 반대인 경우 각각 $-8, -13, -7, -8$이다.\n따라서 서로 다른 $a-4$의 값은 $\\pm 7, \\pm 8, \\pm 13$으로 $6$개이므로 정수 $a$의 개수도 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정수 계수 삼차식 인수분해 고난도 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 분리 및 약수 조합 계수만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "미정계수 $a$가 포함된 삼차다항식에서 $a$가 소거되는 근을 먼저 찾아 이차식을 분리한 뒤 정수 계수 일차식 인수분해 조건으로 가능한 모든 정수 $a$의 개수를 세는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$P(-2)=0$임을 확인해 $P(x)=(x+2)\\{2x^2+(a-4)x+6\\}$으로 분해하고 이차식이 정수 계수로 인수분해되는 경우를 모두 찾는다.",
    "decisiveStep": "$(x+p)(2x+q)$에서 $pq=6$인 정수 쌍에 대해 $2p+q=\\pm 7, \\pm 8, \\pm 13$의 $6$개임을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$P(-2)=0$임을 확인해 $P(x)=(x+2)\\{2x^2+(a-4)x+6\\}$으로 분해하고 이차식이 정수 계수로 인수분해되는 경우를 모두 찾는다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_EXACT_INT_COUNT"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "정수 $a$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법으로 나누면 $P(x)=(x+2)\\{2x^2+(a-4)x+6\\}$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $2x^3+ax^2+(2a-2)x+12$가"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "정수 계수를 갖는 세 일차식의 곱으로 인수분해될 때"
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
    "layoutTag": "wide",
    "wide": true,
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
      "몫과 나머지"
    ],
    "content": "다항식 $x^3-x^2-2x+a$가 $x^2-3x+4$로 나누어떨어질 때, 상수 $a$의 값을 구하는 과정과 정답을 서술하시오. [4점]",
    "choices": [],
    "answer": "$8$",
    "solution": "$x^3-x^2-2x+a$가 $x^2-3x+4$로 나누어떨어지므로 몫을 $x+k$라 하면\n$x^3-x^2-2x+a=(x^2-3x+4)(x+k)=x^3+(k-3)x^2+(4-3k)x+4k$\n계수를 비교하면 $k-3=-1 \\implies k=2$ ($4-3(2)=-2$ 만족)이다.\n따라서 $a=4k=4\\cdot 2=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 나눗셈 미정계수 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "몫 설정 후 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식이 이차식으로 나누어떨어질 때 일차식 몫을 설정해 전개 계수 비교로 미정계수를 구하는 서술형 문항이다.",
    "level": "하",
    "primaryMethod": "$x^3-x^2+2x+a=(x^2-3x+4)(x+k)$로 두고 $x^2$과 $x$의 계수를 비교한다.",
    "decisiveStep": "$k-3=-1 \\implies k=2$를 구하고 $a=4k=8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$x^3-x^2+2x+a=(x^2-3x+4)(x+k)$로 두고 $x^2$과 $x$의 계수를 비교한다."
    },
    "crossConceptKeys": [
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "상수 $a$의 값을 구하는",
            "evidenceType": "IMPLIED",
            "justification": "나누어떨어지는 상수항 a를 구함"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면 $k-3=-1 \\implies k=2$",
            "evidenceType": "IMPLIED",
            "justification": "전개식과 원래 식의 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^3-x^2-2x+a$가"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x^2-3x+4$로 나누어떨어질 때",
            "evidenceType": "IMPLIED",
            "justification": "이차식으로 나누어떨어지는 인수 조건"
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
    "points": 5.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "식의 값"
    ],
    "content": "다항식 $P(x)=(x+1)(x+3)(x+5)(x+7)+k$가 최고차항의 계수가 $1$인 이차식 $f(x)$의 제곱 $\\{f(x)\\}^2$으로 나타내어질 때, 상수 $k$와 $f(1)$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$k=16$, $f(1)=20$",
    "solution": "$t=x^2+8x$라 하면\n$P(x)=\\{(x+1)(x+7)\\}\\{(x+3)(x+5)\\}+k=(t+7)(t+15)+k=t^2+22t+105+k$\n이 식이 $t$에 대한 완전제곱식이 되어야 하므로 $105+k=11^2=121 \\implies k=16$이다.\n따라서 $P(x)=(t+11)^2=(x^2+8x+11)^2$이므로 $f(x)=x^2+8x+11$이고,\n$f(1)=1+8+11=20$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환 완전제곱식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 후 완전제곱식 조건 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 일차식의 곱에 상수를 더한 식이 이차식의 완전제곱이 되도록 상수 $k$와 이차식 $f(1)$을 결정하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$t=x^2+8x$로 치환하여 $(t+7)(t+15)+k$가 완전제곱식이 되도록 $k$를 구한다.",
    "decisiveStep": "$t^2+22t+105+k$가 완전제곱식이 되도록 $k=16$을 구해 $f(x)=x^2+8x+11$, $f(1)=20$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "식의 값"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$t=x^2+8x$로 치환하여 $(t+7)(t+15)+k$가 완전제곱식이 되도록 $k$를 구한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(1)$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2+8x$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분을 t로 치환하여 완전제곱식 조건을 적용함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=(x+1)(x+3)(x+5)(x+7)+k$가"
          }
        ],
        "condition": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 이차식 $f(x)$의 제곱"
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
      "근으로 방정식 구성"
    ],
    "content": "이차방정식 $x^2+6x+a=0$의 두 근을 $\\alpha$, $\\beta$ ($\\alpha>\\beta$)라 하자. 이차방정식 $x^2+bx-24=0$의 두 근이 $\\alpha+\\beta$와 $\\alpha-\\beta$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값을 구하는 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$7$",
    "solution": "이차방정식 $x^2+6x+a=0$에서 근과 계수의 관계에 의하여 $\\alpha+\\beta=-6$, $\\alpha\\beta=a$이다.\n이차방정식 $x^2+bx-24=0$의 두 근이 $\\alpha+\\beta=-6$과 $\\alpha-\\beta$이므로\n두 근의 곱에서 $(-6)(\\alpha-\\beta)=-24 \\implies \\alpha-\\beta=4$\n두 근의 합에서 $-b=-6+4=-2 \\implies b=2$\n또한 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$이므로 $4^2=(-6)^2-4a \\implies 4a=20 \\implies a=5$이다.\n따라서 $a+b=5+2=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 결합 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근의 합과 차를 두 근으로 갖는 새로운 이차방정식으로부터 두 방정식의 계수를 연립해 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha+\\beta=-6$과 두 번째 방정식의 곱 $(\\alpha+\\beta)(\\alpha-\\beta)=-24$에서 $\\alpha-\\beta=4$를 구한다.",
    "decisiveStep": "$b=-\\{(-6)+4\\}=2$, $a=\\alpha\\beta=\\frac{(-6)^2-4^2}{4}=5$를 구해 $a+b=7$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha+\\beta=-6$과 두 번째 방정식의 곱 $(\\alpha+\\beta)(\\alpha-\\beta)=-24$에서 $\\alpha-\\beta=4$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값을 구하는"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=-6$, $\\alpha\\beta=a$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+6x+a=0$의"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "두 실수 $a$, $b$에 대하여"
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
    "points": 6.0,
    "questionType": "서술형",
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
      "구간 최대·최소"
    ],
    "content": "$0\\le x\\le 2$에서 이차함수 $y=x^2-2kx+3k+2$의 최솟값이 $2$가 되도록 하는 모든 실수 $k$의 값의 합을 구하는 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$4$",
    "solution": "$y=x^2-2kx+3k+2=(x-k)^2-k^2+3k+2$이므로 축은 $x=k$이다.\n1) $k<0$일 때: $x=0$에서 최솟값 $3k+2=2 \\implies k=0$ ($k<0$에 모순)\n2) $0\\le k\\le 2$일 때: $x=k$에서 최솟값 $-k^2+3k+2=2 \\implies k(k-3)=0$\n$0\\le k\\le 2$이므로 $k=0$이다.\n3) $k>2$일 때: $x=2$에서 최솟값 $4-4k+3k+2=6-k=2 \\implies k=4$ ($k>2$ 만족)\n따라서 모든 실수 $k$의 값의 합은 $0+4=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 축 이차함수 최솟값 역산 고난도 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "세 구간 경우 분류 계산만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제한된 구간 $[0, 2]$와 동적 축 $x=k$의 위치 관계를 $3$개 구간으로 분류하여 최솟값이 $3$이 되는 모든 실수 $k$의 합을 구하는 고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$k<0$, $0\\le k\\le 2$, $k>2$로 나누어 각 구간 최솟값 방정식을 풀고 범위 조건을 확인한다.",
    "decisiveStep": "$0\\le k\\le 2$에서 $k=0$, $k>2$에서 $k=4$가 적합함을 확인해 합 $4$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$k<0$, $0\\le k\\le 2$, $k>2$로 나누어 각 구간 최솟값 방정식을 풀고 범위 조건을 확인한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_부영여고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합을 구하는"
          }
        ],
        "method": [
          {
            "term": "경우분류",
            "src": "solution",
            "quote": "1) $k<0$일 때:",
            "evidenceType": "IMPLIED",
            "justification": "축 x=k와 구간 [0, 2]의 위치 관계로 3가지 경우를 분류함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2kx+3k+2$의"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $2$가 되도록 하는"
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
