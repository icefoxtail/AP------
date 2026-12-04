/* 2023학년도 여천고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "23_여천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "23_여천고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "23_여천고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/23_여천고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 23,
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
    "points": 4.1,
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
    "content": "두 다항식 $A$, $B$에 대하여 $2A+B=5x^2+xy-3y^2$, $A-2B=5x^2-7xy+y^2$일 때, $A+B=ax^2+bxy+cy^2$이다. $a+b+c$의 값은? (단, $a$, $b$, $c$는 상수이다.) [4.1점]",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$-1$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "$2(2A+B)+(A-2B)=5A=15x^2-5xy-5y^2$이므로 $A=3x^2-xy-y^2$이다.\n$B=(5x^2+xy-3y^2)-2(3x^2-xy-y^2)=-x^2+3xy-y^2$이다.\n따라서 $A+B=2x^2+2xy-2y^2$이므로 $a=2, b=2, c=-2$이고 $a+b+c=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 연립 연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 일차결합 $2A+B$와 $A-2B$를 연립하여 $A+B$의 계수 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "주어진 두 식을 연립해 $A, B$를 구한 뒤 $A+B$의 계수를 더한다.",
    "decisiveStep": "$A=3x^2-xy-y^2$, $B=-x^2+3xy-y^2$에서 $A+B=2x^2+2xy-2y^2$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "주어진 두 식을 연립해 $A, B$를 구한 뒤 $A+B$의 계수를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q01",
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
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "연립방정식",
            "src": "solution",
            "quote": "$2(2A+B)+(A-2B)=5A=15x^2-5xy-5y^2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "두 다항식 관계를 연립해 A와 B를 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$, $b$, $c$는 상수이다."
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
    "points": 4.2,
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
    "content": "복소수 $z=(1+i)a^2-(5+3i)a+4+2i$에 대하여 $z^2$이 양의 실수가 되도록 하는 실수 $a$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "실수부분과 허수부분으로 정리하면 $z=(a^2-5a+4)+(a^2-3a+2)i=(a-1)(a-4)+(a-1)(a-2)i$이다.\n$z^2$이 양의 실수가 되려면 $z$는 $0$이 아닌 실수여야 하므로 허수부분이 $0$이고 실수부분이 $0$이 아니어야 한다.\n$(a-1)(a-2)=0$에서 $a=1$ 또는 $a=2$인데, $a=1$이면 $z=0$이므로 제외한다.\n$a=2$이면 $z=-2$로 $z^2=4>0$을 만족하므로 $a=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 제곱의 양의 실수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 분리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2$이 양의 실수가 되려면 $z$가 $0$이 아닌 실수여야 하므로 허수부분$=0$이면서 실수부분$\\neq 0$인 $a$를 가려내는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=(a^2-5a+4)+(a^2-3a+2)i$에서 허수부분$=0$인 $a=1, 2$ 중 실수부분$\\neq 0$인 $a=2$를 택한다.",
    "decisiveStep": "$a=1$일 때 $z=0$이 되어 $z^2=0$이므로 제외하고 $a=2$만 남긴다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z=(a^2-5a+4)+(a^2-3a+2)i$에서 허수부분$=0$인 $a=1, 2$ 중 실수부분$\\neq 0$인 $a=2$를 택한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(1+i)a^2-(5+3i)a+4+2i$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(a-1)(a-4)+(a-1)(a-2)i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "실수부와 허수부를 인수분해해 0이 되는 값을 찾음"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "$z^2$이 양의 실수가 되도록 하는"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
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
      "다항식을 일차식으로 나누기"
    ],
    "content": "다항식 $P(x)$를 $x-\\dfrac{1}{4}$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $r$이라 할 때, $xP(x)$를 $4x-1$로 나누었을 때의 몫과 나머지를 바르게 나타낸 것은? (단, $r$는 상수이다.) [4.2점]",
    "choices": [
      "몫: $\\dfrac{1}{4}xQ(x)$, 나머지: $r$",
      "몫: $\\dfrac{1}{4}xQ(x)+r$, 나머지: $\\dfrac{1}{4}r$",
      "몫: $4xQ(x)+r$, 나머지: $\\dfrac{1}{4}r$",
      "몫: $\\dfrac{1}{4}xQ(x)+\\dfrac{1}{4}r$, 나머지: $r$",
      "몫: $\\dfrac{1}{4}xQ(x)+\\dfrac{1}{4}r$, 나머지: $\\dfrac{1}{4}r$"
    ],
    "answer": "⑤",
    "solution": "나눗셈 항등식에 의하여 $P(x)=\\left(x-\\dfrac{1}{4}\\right)Q(x)+r$이다.\n양변에 $x$를 곱하면\n$xP(x)=x\\left(x-\\dfrac{1}{4}\\right)Q(x)+rx=\\dfrac{1}{4}(4x-1)xQ(x)+\\dfrac{r}{4}(4x-1)+\\dfrac{1}{4}r$\n$=(4x-1)\\left\\{\\dfrac{1}{4}xQ(x)+\\dfrac{1}{4}r\\right\\}+\\dfrac{1}{4}r$\n따라서 몫은 $\\dfrac{1}{4}xQ(x)+\\dfrac{1}{4}r$, 나머지는 $\\dfrac{1}{4}r$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 항등식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 변형만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x-\\frac{1}{4}$로 나눈 몫과 나머지에서 $xP(x)$를 $4x-1$로 나눈 몫과 나머지로 항등식을 변형하는 문항이다.",
    "level": "중",
    "primaryMethod": "$xP(x)=x\\left(x-\\frac{1}{4}\\right)Q(x)+rx$를 $4x-1$로 묶어 몫과 상수 나머지를 분리한다.",
    "decisiveStep": "$rx=\\frac{r}{4}(4x-1)+\\frac{1}{4}r$로 변형해 몫 $\\frac{1}{4}xQ(x)+\\frac{1}{4}r$, 나머지 $\\frac{1}{4}r$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$xP(x)=x\\left(x-\\frac{1}{4}\\right)Q(x)+rx$를 $4x-1$로 묶어 몫과 상수 나머지를 분리한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $x-\\dfrac{1}{4}$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 바르게 나타낸 것은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "나눗셈 항등식에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$xP(x)$를 $4x-1$로 나누었을 때의"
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
    "points": 4.2,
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
    "content": "$x+y=-2$, $x^3+y^3=-26$일 때, $xy$의 값은? [4.2점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-3$",
      "$3$",
      "$6$"
    ],
    "answer": "③",
    "solution": "곱셈 공식의 변형에 의하여 $x^3+y^3=(x+y)^3-3xy(x+y)$이다.\n$-26=(-2)^3-3xy(-2)=-8+6xy$이므로 $6xy=-18$, 즉 $xy=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈 공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x+y$와 $x^3+y^3$의 값이 주어졌을 때 세제곱 합 곱셈공식 변형으로 $xy$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^3+y^3=(x+y)^3-3xy(x+y)$에 주어진 값을 대입해 $xy$를 구한다.",
    "decisiveStep": "$-26=-8+6xy$에서 $xy=-3$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3+y^3=(x+y)^3-3xy(x+y)$에 주어진 값을 대입해 $xy$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "대칭식",
            "src": "stem",
            "quote": "$x+y=-2$, $x^3+y^3=-26$일 때"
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
            "quote": "곱셈 공식의 변형에 의하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y=-2$"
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
    "points": 3.7,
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
    "content": "다항식 $f(x)=2x^3+x^2-5x+a$가 $x+2$를 인수로 갖고 $f(x)=(x+2)g(x)$일 때, $g(2)$의 값은? (단, $a$는 상수이다.) [3.7점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$x+2$를 인수로 가지므로 인수정리에 의하여 $f(-2)=-16+4+10+a=a-2=0 \\implies a=2$이다.\n따라서 $f(x)=2x^3+x^2-5x+2$이고, $x=2$를 대입하면 $f(2)=16+4-10+2=12=4g(2)$이므로 $g(2)=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 인수정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수정리로 $a$를 먼저 확정한 뒤 항등식 $f(2)=4g(2)$를 이용해 몫의 함숫값 $g(2)$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(-2)=0$으로 $a=2$를 구하고 $f(2)=(2+2)g(2)$에 대입해 $g(2)=3$을 얻는다.",
    "decisiveStep": "$f(2)=12=4g(2)$에서 $g(2)=3$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(-2)=0$으로 $a=2$를 구하고 $f(2)=(2+2)g(2)$에 대입해 $g(2)=3$을 얻는다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=2x^3+x^2-5x+a$가"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$g(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리에 의하여 $f(-2)=-16+4+10+a=a-2=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x+2$를 인수로 갖고"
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
    "points": 4.2,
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
    "content": "$i+2i^2+3i^3+\\cdots+10i^{10}=a+bi$일 때, 두 실수 $a$, $b$에 대하여 $a-b$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$-11$",
      "$-1$",
      "$1$",
      "$6$",
      "$11$"
    ],
    "answer": "①",
    "solution": "$i+2i^2+3i^3+4i^4=i-2-3i+4=2-2i$, $5i^5+6i^6+7i^7+8i^8=5i-6-7i+8=2-2i$, $9i^9+10i^{10}=9i-10$이다.\n따라서 $(2-2i)+(2-2i)+(-10+9i)=-6+5i$이므로 $a=-6$, $b=5$이고 $a-b=-11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 거듭제곱 급수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 묶음 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "계수가 $1$씩 커지는 허수단위 거듭제곱 10개 항의 합을 4개씩 묶어 규칙성으로 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "연속된 4개 항의 합이 항상 $2-2i$임을 이용해 처음 8항과 나머지 2항을 더한다.",
    "decisiveStep": "$(2-2i)+(2-2i)+(-10+9i)=-6+5i$에서 $a-b=-11$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "연속된 4개 항의 합이 항상 $2-2i$임을 이용해 처음 8항과 나머지 2항을 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$i+2i^2+3i^3+\\cdots+10i^{10}=a+bi$일 때"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$5i^5+6i^6+7i^7+8i^8=5i-6-7i+8=2-2i$",
            "evidenceType": "IMPLIED",
            "justification": "i의 4주기 성질을 이용해 4개 항씩 묶어 계산함"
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
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.2,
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
    "content": "복소수 $z=\\sqrt{-2}\\sqrt{-8}+\\dfrac{\\sqrt{-27}}{\\sqrt{3}}-\\dfrac{\\sqrt{24}}{\\sqrt{-6}}$일 때, $z\\overline{z}$의 값은? (단, $\\overline{z}$는 $z$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [4.2점]",
    "choices": [
      "$17$",
      "$25$",
      "$29$",
      "$34$",
      "$41$"
    ],
    "answer": "⑤",
    "solution": "$\\sqrt{-2}\\sqrt{-8}=(\\sqrt{2}i)(2\\sqrt{2}i)=-4$, $\\dfrac{\\sqrt{-27}}{\\sqrt{3}}=3i$, $\\dfrac{\\sqrt{24}}{\\sqrt{-6}}=\\dfrac{2\\sqrt{6}}{\\sqrt{6}i}=-2i$이다.\n따라서 $z=-4+3i-(-2i)=-4+5i$이므로 $z\\overline{z}=(-4)^2+5^2=41$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근과 켤레복소수 곱 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 변환만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수 제곱근의 곱셈·나눗셈을 정리해 복소수 $z$를 구한 뒤 $z\\overline{z}$를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=-4+3i-(-2i)=-4+5i$로 정리하고 $z\\overline{z}=(-4)^2+5^2$을 계산한다.",
    "decisiveStep": "$z=-4+5i$에서 $z\\overline{z}=16+25=41$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z=-4+3i-(-2i)=-4+5i$로 정리하고 $z\\overline{z}=(-4)^2+5^2$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\sqrt{-2}\\sqrt{-8}+\\dfrac{\\sqrt{-27}}{\\sqrt{3}}-\\dfrac{\\sqrt{24}}{\\sqrt{-6}}$일 때"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$z\\overline{z}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{z}$는 $z$의 켤레복소수이고",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "$i=\\sqrt{-1}$이다."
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
    "points": 4.2,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "$2a^3-a^2b-b^3=53$을 만족시키는 두 자연수 $a$, $b$에 대하여 $a+b$의 값은? [4.2점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "좌변을 인수분해하면 $2a^3-a^2b-b^3=(a-b)(2a^2+ab+b^2)=53$이다.\n$a, b$가 자연수이므로 $2a^2+ab+b^2\\ge 4$이고 $53$은 소수이므로 $a-b=1$, $2a^2+ab+b^2=53$이어야 한다.\n$a=b+1$을 대입하면 $2(b+1)^2+(b+1)b+b^2=4b^2+5b+2=53 \\implies (b-3)(4b+17)=0$이다.\n$b$는 자연수이므로 $b=3, a=4$이고 $a+b=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차 부정방정식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 소인수분해 조건만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차식 부정방정식 $2a^3-a^2b-b^3=53$을 $(a-b)(2a^2+ab+b^2)=53$으로 인수분해해 소수 약수 조건으로 자연수 해를 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "좌변을 $(a-b)(2a^2+ab+b^2)$로 인수분해하고 $53$이 소수이며 $2a^2+ab+b^2\\ge 4$임을 이용한다.",
    "decisiveStep": "$a-b=1, 2a^2+ab+b^2=53$을 연립해 $a=4, b=3$을 구하고 $a+b=7$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "좌변을 $(a-b)(2a^2+ab+b^2)$로 인수분해하고 $53$이 소수이며 $2a^2+ab+b^2\\ge 4$임을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$2a^3-a^2b-b^3=53$을 만족시키는"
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
            "term": "인수분해",
            "src": "solution",
            "quote": "좌변을 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "두 자연수 $a$, $b$에 대하여"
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
    "points": 4.2,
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
    "content": "$3^6-1$을 자연수 $n$으로 나누었을 때, 다음 중 나누어떨어지지 않는 자연수 $n$은? [4.2점]",
    "choices": [
      "$7$",
      "$8$",
      "$13$",
      "$14$",
      "$15$"
    ],
    "answer": "⑤",
    "solution": "$3^6-1=(3^3-1)(3^3+1)=(3-1)(3^2+3+1)(3+1)(3^2-3+1)=2\\cdot 13\\cdot 4\\cdot 7=8\\cdot 7\\cdot 13$이다.\n따라서 $7, 8, 13, 14(=2\\cdot 7)$는 모두 $3^6-1$의 약수이지만 $15(=3\\cdot 5)$로는 나누어떨어지지 않는다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 수의 약수 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수의 거듭제곱 차 $3^6-1$을 합차와 세제곱 공식으로 인수분해해 나누어떨어지지 않는 약수를 판별하는 문항이다.",
    "level": "중",
    "primaryMethod": "$3^6-1=(3^3-1)(3^3+1)=(3-1)(3^2+3+1)(3+1)(3^2-3+1)=2\\cdot 13\\cdot 4\\cdot 7$로 분해한다.",
    "decisiveStep": "$3^6-1=8\\cdot 7\\cdot 13$에 인수 $3, 5$가 없어 $15$로 나누어떨어지지 않음을 판정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$3^6-1=(3^3-1)(3^3+1)=(3-1)(3^2+3+1)(3+1)(3^2-3+1)=2\\cdot 13\\cdot 4\\cdot 7$로 분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$3^6-1$을 자연수 $n$으로 나누었을 때"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "나누어떨어지지 않는 자연수 $n$은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "=(3^3-1)(3^3+1)=(3-1)(3^2+3+1)(3+1)(3^2-3+1)",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 공식을 적용해 3^6-1을 소인수들의 곱으로 분해함"
          }
        ],
        "condition": [
          {
            "term": "약수",
            "src": "solution",
            "quote": "약수이지만",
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.2,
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
    "content": "<보기>에서 서로 다른 두 허근을 갖는 이차방정식만을 있는 대로 고른 것은? [4.2점]\n<보기>\nㄱ. $2x^2-3x+2=0$\nㄴ. $4x^2-4x+1=0$\nㄷ. $x^2+2x-5=0$\nㄹ. $3x^2-4x+2=0$",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄹ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "answer": "③",
    "solution": "각 이차방정식의 판별식을 구하면\nㄱ. $D=(-3)^2-4\\cdot 2\\cdot 2=-7<0$ (서로 다른 두 허근)\nㄴ. $\\dfrac{D}{4}=(-2)^2-4\\cdot 1=0$ (중근)\nㄷ. $\\dfrac{D}{4}=1^2-1\\cdot(-5)=6>0$ (서로 다른 두 실근)\nㄹ. $\\dfrac{D}{4}=(-2)^2-3\\cdot 2=-2<0$ (서로 다른 두 허근)\n따라서 서로 다른 두 허근을 갖는 것은 ㄱ, ㄹ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 근의 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부호 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "네 개의 이차방정식의 판별식 부호를 계산해 서로 다른 두 허근을 갖는 방정식만 골라내는 문항이다.",
    "level": "중",
    "primaryMethod": "각 방정식의 판별식 $D<0$ 여부를 확인한다.",
    "decisiveStep": "ㄱ($D=-7<0$)과 ㄹ($D/4=-2<0$)만 음수임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "각 방정식의 판별식 $D<0$ 여부를 확인한다."
    },
    "crossConceptKeys": [
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식만을 있는 대로 고른 것은?"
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
            "term": "판별식",
            "src": "solution",
            "quote": "각 이차방정식의 판별식을 구하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 두 허근을 갖는"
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
    "points": 4.2,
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
    "content": "이차방정식 $x^2-3x-2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{\\alpha}{\\beta+1}+\\dfrac{\\beta}{\\alpha+1}$의 값은? [4.2점]",
    "choices": [
      "$6$",
      "$8$",
      "$10$",
      "$12$",
      "$14$"
    ],
    "answer": "②",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3$, $\\alpha\\beta=-2$이므로 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=9-2(-2)=13$이다.\n주어진 식을 통분하면\n$\\dfrac{\\alpha}{\\beta+1}+\\dfrac{\\beta}{\\alpha+1}=\\dfrac{\\alpha(\\alpha+1)+\\beta(\\beta+1)}{(\\alpha+1)(\\beta+1)}=\\dfrac{(\\alpha^2+\\beta^2)+(\\alpha+\\beta)}{\\alpha\\beta+(\\alpha+\\beta)+1}=\\dfrac{13+3}{-2+3+1}=\\dfrac{16}{2}=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 분수식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 대칭식 변형만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근에 대한 대칭 분수식 $\\frac{\\alpha}{\\beta+1}+\\frac{\\beta}{\\alpha+1}$을 통분하여 근과 계수의 관계로 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "통분 후 분자 $(\\alpha^2+\\beta^2)+(\\alpha+\\beta)$와 분모 $\\alpha\\beta+(\\alpha+\\beta)+1$에 합과 곱을 대입한다.",
    "decisiveStep": "$\\frac{13+3}{-2+3+1}=\\frac{16}{2}=8$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "통분 후 분자 $(\\alpha^2+\\beta^2)+(\\alpha+\\beta)$와 분모 $\\alpha\\beta+(\\alpha+\\beta)+1$에 합과 곱을 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x-2=0$의 두 근을"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$\\dfrac{\\alpha}{\\beta+1}+\\dfrac{\\beta}{\\alpha+1}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
          },
          {
            "term": "통분",
            "src": "solution",
            "quote": "주어진 식을 통분하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$\\alpha+\\beta=3$"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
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
      "허근"
    ],
    "content": "실수 $a$, $b$에 대하여 $x$에 대한 이차방정식 $x^2+ax+b=0$의 한 근이 $1-2i$이다. $x$에 대한 이차방정식 $mx^2+nx+1=0$의 두 근이 $a$, $b$일 때, 실수 $m$, $n$에 대하여 $m+n$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$-\\dfrac{1}{5}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{3}{5}$",
      "$1$"
    ],
    "answer": "②",
    "solution": "$a, b$가 실수이고 한 근이 $1-2i$이므로 다른 한 근은 $1+2i$이다.\n근과 계수의 관계에 의하여 $-a=(1-2i)+(1+2i)=2 \\implies a=-2$, $b=(1-2i)(1+2i)=5$이다.\n두 근이 $-2, 5$인 이차방정식은 $(x+2)(x-5)=x^2-3x-10=0$이고, 양변을 $-10$으로 나누면 $-\\dfrac{1}{10}x^2+\\dfrac{3}{10}x+1=0$이다.\n따라서 $m=-\\dfrac{1}{10}$, $n=\\dfrac{3}{10}$이므로 $m+n=\\dfrac{1}{5}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "실수 계수 이차방정식 켤레근 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레근과 이차방정식 작성만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "실수 계수 이차방정식의 켤레복소수 근으로 $a, b$를 구한 뒤 이를 두 근으로 하는 새 이차방정식의 계수를 찾는 문항이다.",
    "level": "중",
    "primaryMethod": "켤레근 $1+2i$로 $a=-2, b=5$를 구하고 $(x+2)(x-5)=0$의 상수항을 $1$로 맞춘다.",
    "decisiveStep": "$-\\frac{1}{10}x^2+\\frac{3}{10}x+1=0$에서 $m+n=\\frac{1}{5}$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "켤레근 $1+2i$로 $a=-2, b=5$를 구하고 $(x+2)(x-5)=0$의 상수항을 $1$로 맞춘다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+ax+b=0$의 한 근이 $1-2i$이다."
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$m+n$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.2,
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
      "x축과의 교점"
    ],
    "content": "이차함수 $y=2x^2+ax+b$의 그래프와 직선 $y=x+3$이 서로 다른 두 점에서 만나고 두 교점의 $x$좌표가 $-1$과 $3$일 때, 상수 $a$, $b$에 대하여 $a-b$의 값은? [4.2점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "①",
    "solution": "두 식을 연립하면 $2x^2+ax+b=x+3 \\implies 2x^2+(a-1)x+(b-3)=0$이다.\n두 근이 $-1, 3$이므로 근과 계수의 관계에 의하여\n$-1+3=-\\dfrac{a-1}{2} \\implies a-1=-4 \\implies a=-3$\n$(-1)\\cdot 3=\\dfrac{b-3}{2} \\implies b-3=-6 \\implies b=-3$\n따라서 $a-b=-3-(-3)=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선 교점 계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차항 계수가 $2$인 이차함수와 직선의 두 교점의 $x$좌표가 주어졌을 때 근과 계수의 관계로 $a-b$를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "연립방정식 $2x^2+(a-1)x+(b-3)=0$의 두 근이 $-1, 3$임을 이용한다.",
    "decisiveStep": "합 $2=-\\frac{a-1}{2}$, 곱 $-3=\\frac{b-3}{2}$에서 $a=-3, b=-3$을 구해 $a-b=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "연립방정식 $2x^2+(a-1)x+(b-3)=0$의 두 근이 $-1, 3$임을 이용한다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_SIMULTANEOUS_EQUATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2+ax+b$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$a-b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여",
            "evidenceType": "NAMED"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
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
    "content": "점 $(1, 3)$을 지나고 이차함수 $y=-x^2+2x+1$의 그래프에 접하는 두 직선 중 기울기가 양수인 직선의 방정식은? [4.2점]",
    "choices": [
      "$y=x+2$",
      "$y=2x-1$",
      "$y=2x$",
      "$y=2x+1$",
      "$y=3x$"
    ],
    "answer": "④",
    "solution": "점 $(1, 3)$을 지나고 기울기가 $m$인 직선 $y=m(x-1)+3$이 $y=-x^2+2x+1$에 접하므로\n$-x^2+2x+1=mx-m+3 \\implies x^2+(m-2)x+(2-m)=0$\n판별식 $D=(m-2)^2-4(2-m)=(m-2)(m+2)=0$에서 $m=2$ 또는 $m=-2$이다.\n기울기가 양수이므로 $m=2$이고, 직선의 방정식은 $y=2(x-1)+3=2x+1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "외부 점 포물선 접선 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 풀이만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "외부 점 $(1, 3)$을 지나고 위로 볼록한 이차함수에 접하는 두 직선 중 기울기가 양수인 접선의 방정식을 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "$y=m(x-1)+3$과 $y=-x^2+2x+1$을 연립해 판별식 $D=0$에서 $m>0$인 값을 택한다.",
    "decisiveStep": "$(m-2)(m+2)=0$에서 양수 기울기 $m=2$를 선택해 $y=2x+1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$y=m(x-1)+3$과 $y=-x^2+2x+1$을 연립해 판별식 $D=0$에서 $m>0$인 값을 택한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+2x+1$의 그래프에"
          }
        ],
        "goal": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선의 방정식은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(m-2)^2-4(2-m)=(m-2)(m+2)=0$에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "그래프에 접하는"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "기울기가 양수인"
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
    "points": 4.2,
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
    "content": "$-1\\le x\\le 2$에서 이차함수 $y=-2x^2+4x+k$의 최댓값이 $7$일 때, 이 범위에서 이차함수의 최솟값은? (단, $k$는 상수이다.) [4.2점]",
    "choices": [
      "$-5$",
      "$-3$",
      "$-2$",
      "$-1$",
      "$1$"
    ],
    "answer": "④",
    "solution": "$y=-2(x-1)^2+k+2$의 축 $x=1$이 구간 $-1\\le x\\le 2$ 안에 있고 위로 볼록하므로 최댓값은 $k+2=7 \\implies k=5$이다.\n최솟값은 축에서 더 먼 구간의 끝점 $x=-1$에서 가지므로 $-2(-1-1)^2+7=-8+7=-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 제한 구간 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 제한 범위 최댓값 조건으로부터 미정계수 $k$를 구한 뒤 구간의 끝점에서 최솟값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$y=-2(x-1)^2+k+2$에서 최댓값 $k+2=7$로 $k=5$를 구하고 $x=-1$에서 최솟값을 구한다.",
    "decisiveStep": "축 $x=1$에서 가장 먼 $x=-1$을 대입해 최솟값 $-1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$y=-2(x-1)^2+k+2$에서 최댓값 $k+2=7$로 $k=5$를 구하고 $x=-1$에서 최솟값을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2+4x+k$의 최댓값이 $7$일 때"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이차함수의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$y=-2(x-1)^2+k+2$의",
            "evidenceType": "IMPLIED",
            "justification": "표준형 변환으로 축과 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$-1\\le x\\le 2$에서"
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
    "points": 4.2,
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
    "content": "이차함수 $y=x^2-2(a+3)x+a^2+27$의 그래프가 $x$축과 만나지 않도록 하는 자연수 $a$의 개수는? [4.2점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "②",
    "solution": "$x$축과 만나지 않으므로 이차방정식 $x^2-2(a+3)x+a^2+27=0$의 판별식 $D<0$이어야 한다.\n$\\dfrac{D}{4}=(a+3)^2-(a^2+27)=6a-18<0 \\implies a<3$\n따라서 자연수 $a$는 $1, 2$의 $2$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 x축 비접촉 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수가 $x$축과 만나지 않도록 하는 판별식 부등식 $D/4<0$을 풀어 자연수 $a$의 개수를 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$D/4=(a+3)^2-(a^2+27)<0$에서 $a<3$을 구한다.",
    "decisiveStep": "$6a-18<0 \\implies a<3$을 만족하는 자연수 $a=1, 2$의 개수 $2$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "판별식과 위치"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$D/4=(a+3)^2-(a^2+27)<0$에서 $a<3$을 구한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2(a+3)x+a^2+27$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $a$의 개수는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D<0$이어야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $a$의 개수는?"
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
    "points": 4.2,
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
      "x축과의 교점"
    ],
    "content": "최고차항의 계수가 $2$인 이차함수 $y=f(x)$의 그래프가 $x$축과 서로 다른 두 점 $(\\alpha, 0)$, $(\\beta, 0)$에서 만나고 $\\alpha+\\beta=6$이다. 이 그래프의 꼭짓점이 직선 $y=-x+1$ 위에 있을 때, $f(1)$의 값은? [4.2점]",
    "choices": [
      "$-2$",
      "$0$",
      "$2$",
      "$4$",
      "$6$"
    ],
    "answer": "⑤",
    "solution": "이차함수 그래프의 축은 $x=\\dfrac{\\alpha+\\beta}{2}=3$이고, 꼭짓점이 직선 $y=-x+1$ 위에 있으므로 꼭짓점의 좌표는 $(3, -3+1)=(3, -2)$이다.\n최고차항의 계수가 $2$이므로 $f(x)=2(x-3)^2-2$이고 $f(1)=2(1-3)^2-2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 대칭축과 꼭짓점 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "표준형 작성과 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$절편 합의 절반이 대칭축임을 이용해 직선 위의 꼭짓점 좌표를 결정하고 이차함수 식을 세워 함숫값을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "축 $x=\\frac{\\alpha+\\beta}{2}=3$에서 꼭짓점 $(3, -2)$를 구해 $f(x)=2(x-3)^2-2$를 세운다.",
    "decisiveStep": "$f(1)=2(1-3)^2-2=6$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "축 $x=\\frac{\\alpha+\\beta}{2}=3$에서 꼭짓점 $(3, -2)$를 구해 $f(x)=2(x-3)^2-2$를 세운다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC",
      "CC_COMPLETE_SQUARE"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "이차함수 그래프의 축은 $x=\\dfrac{\\alpha+\\beta}{2}=3$이고",
            "evidenceType": "IMPLIED",
            "justification": "x절편의 중점으로 대칭축을 구함"
          }
        ],
        "condition": [
          {
            "term": "최고차항",
            "src": "stem",
            "quote": "최고차항의 계수가 $2$인"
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
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "두 이차함수 $f(x)=x^2+ax+b$, $g(x)=-x^2+cx+d$에 대하여 함수 $y=f(x)$의 그래프는 $x$축과 만나지 않고, 두 함수 $y=f(x)$와 $y=g(x)$의 그래프는 제$1$사분면과 제$2$사분면에서 각각 한 점씩 만난다. <보기>에서 옳은 것만을 있는 대로 고른 것은? [4.2점]\n<보기>\nㄱ. $a^2-4b<0$\nㄴ. $f(0)>g(0)$\nㄷ. $(a-c)^2-8(b-d)>0$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "④",
    "solution": "ㄱ. $y=f(x)$의 그래프가 $x$축과 만나지 않으므로 $a^2-4b<0$이다. (참)\nㄴ. $f(x)-g(x)=2x^2+(a-c)x+(b-d)=0$의 두 실근이 양수와 음수이므로 두 근의 곱 $\\dfrac{b-d}{2}<0 \\implies b<d$, 즉 $f(0)<g(0)$이다. (거짓)\nㄷ. $f(x)-g(x)=0$이 서로 다른 두 실근을 가지므로 판별식 $D=(a-c)^2-8(b-d)>0$이다. (참)\n따라서 옳은 것은 ㄱ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수 교점과 판별식 보기 판정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 비접촉 조건과 두 이차함수의 제1·2사분면 교점 조건(근의 부호와 판별식)을 결합해 참인 명제를 가리는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "ㄱ은 $f(x)=0$의 판별식, ㄴ과 ㄷ은 $f(x)-g(x)=0$의 두 근의 부호(곱$<0$)와 판별식($>0$)으로 판정한다.",
    "decisiveStep": "제1·2사분면 교점에서 $x_1x_2=\\frac{b-d}{2}<0 \\implies f(0)<g(0)$임을 보여 ㄴ이 거짓임을 밝힌다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "ㄱ은 $f(x)=0$의 판별식, ㄴ과 ㄷ은 $f(x)-g(x)=0$의 두 근의 부호(곱$<0$)와 판별식($>0$)으로 판정한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DISTINCT_REAL_ROOTS",
      "COND_POSITIVE_REAL",
      "COND_NEGATIVE"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "두 이차함수 $f(x)=x^2+ax+b$, $g(x)=-x^2+cx+d$에 대하여"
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
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(a-c)^2-8(b-d)>0$이다.",
            "evidenceType": "NAMED"
          },
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "두 근의 곱 $\\dfrac{b-d}{2}<0",
            "evidenceType": "IMPLIED",
            "justification": "교점 x좌표의 부호 조건을 두 근의 곱으로 해석함"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "solution",
            "quote": "서로 다른 두 실근을 가지므로"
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
    "points": 5.0,
    "questionType": "단답형",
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
    "content": "다항식 $P(x)$를 $(x+1)^2$으로 나누었을 때의 나머지는 $3x+1$이고, $x-1$로 나누었을 때의 나머지는 $8$이다. 이때 $P(x)$를 $(x+1)^2(x-1)$로 나누었을 때의 나머지를 구하시오. [5.0점]",
    "choices": [],
    "answer": "$x^2+5x+2$",
    "solution": "$P(x)$를 $(x+1)^2(x-1)$로 나눈 나머지를 $R(x)$라 하면, $(x+1)^2$으로 나눈 나머지가 $3x+1$이므로 $R(x)=a(x+1)^2+3x+1$ ($a$는 상수)라 놓을 수 있다.\n나머지정리에 의하여 $P(1)=R(1)=4a+4=8$이므로 $a=1$이다.\n따라서 구하는 나머지는 $(x+1)^2+3x+1=x^2+5x+2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 제수 나머지정리 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 꼴 설정과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "완전제곱식 $(x+1)^2$과 일차식 $(x-1)$의 곱으로 나눈 나머지를 미지수 하나로 설정해 구하는 문항이다.",
    "level": "상",
    "primaryMethod": "나머지를 $a(x+1)^2+3x+1$로 놓고 $x=1$을 대입해 $a=1$을 구한다.",
    "decisiveStep": "$4a+4=8 \\implies a=1$을 구해 $x^2+5x+2$를 전개한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "나머지를 $a(x+1)^2+3x+1$로 놓고 $x=1$을 대입해 $a=1$을 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q19",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $(x+1)^2$으로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나누었을 때의 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(1)=R(1)=4a+4=8$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "다항식의나눗셈",
            "src": "stem",
            "quote": "$(x+1)^2(x-1)$로 나누었을 때의"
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
    "questionType": "단답형",
    "layoutTag": "essay",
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
      "x축과의 교점"
    ],
    "content": "이차함수 $f(x)=ax^2+bx+c$가 다음 조건을 만족시킬 때, $f(0)$의 값을 구하시오. (단, $a$, $b$, $c$는 상수이다.) [5.0점]\n(가) $f(-2)=f(4)$\n(나) 함수 $y=f(x)$의 그래프의 꼭짓점의 $y$좌표는 $-8$이다.\n(다) 함수 $y=f(x)$의 그래프가 $x$축과 두 점 $P$, $Q$에서 만나고 $\\overline{PQ}=4$이다.",
    "choices": [],
    "answer": "$-6$",
    "solution": "(가)에서 축은 $x=\\dfrac{-2+4}{2}=1$이고, (나)에서 꼭짓점은 $(1, -8)$이므로 $f(x)=a(x-1)^2-8$이다.\n(다)에서 $\\overline{PQ}=4$이므로 $x$축과 만나는 두 점의 $x$좌표는 $1-2=-1$, $1+2=3$이다.\n$f(3)=4a-8=0 \\implies a=2$이므로 $f(x)=2(x-1)^2-8$이고, $f(0)=2(1)-8=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 조건 결정 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축과 표준형 작성만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭성, 꼭짓점 $y$좌표, $x$축 절편 거리 세 조건을 결합해 이차함수 $f(x)$를 완성하고 $f(0)$을 구하는 단답형 문항이다.",
    "level": "상",
    "primaryMethod": "$f(-2)=f(4)$에서 축 $x=1$을 구하고 $\\overline{PQ}=4$로 $x$절편 $-1, 3$을 찾아 $f(x)=2(x-1)^2-8$을 결정한다.",
    "decisiveStep": "$f(3)=4a-8=0 \\implies a=2$를 구해 $f(0)=-6$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$f(-2)=f(4)$에서 축 $x=1$을 구하고 $\\overline{PQ}=4$로 $x$절편 $-1, 3$을 찾아 $f(x)=2(x-1)^2-8$을 결정한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q20",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=ax^2+bx+c$가"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$f(0)$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "(가)에서 축은 $x=\\dfrac{-2+4}{2}=1$이고",
            "evidenceType": "IMPLIED",
            "justification": "함숫값이 같은 두 점의 중점으로 대칭축을 구함"
          }
        ],
        "condition": [
          {
            "term": "거리",
            "src": "stem",
            "quote": "$\\overline{PQ}=4$이다."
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "$x(x+2)(x+4)(x+6)+16$을 인수분해하고, 이를 이용하여 $11\\times 13\\times 15\\times 17+16$이 어떤 자연수의 제곱인지 서술하시오. [5.0점]",
    "choices": [],
    "answer": "$(x^2+6x+4)^2$, $191^2$",
    "solution": "주어진 식을 짝지어 전개하면 $\\{x(x+6)\\}\\{(x+2)(x+4)\\}+16=(x^2+6x)(x^2+6x+8)+16$이다.\n$x^2+6x=t$라 하면 $t(t+8)+16=t^2+8t+16=(t+4)^2=(x^2+6x+4)^2$이다.\n여기에 $x=11$을 대입하면 $11\\times 13\\times 15\\times 17+16=(11^2+6\\cdot 11+4)^2=191^2$이므로 자연수 $191$의 제곱이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환 인수분해와 수 계산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공차가 $2$인 네 항의 곱과 $16$의 합을 치환으로 인수분해하고 큰 수의 제곱근을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2+6x=t$로 치환하여 $(t+4)^2$으로 인수분해한 뒤 $x=11$을 대입한다.",
    "decisiveStep": "$(x^2+6x+4)^2$에 $x=11$을 대입해 $191^2$임을 보인다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^2+6x=t$로 치환하여 $(t+4)^2$으로 인수분해한 뒤 $x=11$을 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$x(x+2)(x+4)(x+6)+16$을"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하고,"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x^2+6x=t$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통부분을 t로 치환하여 완전제곱식으로 인수분해함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "어떤 자연수의 제곱인지 서술하시오."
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
    "questionType": "단답형",
    "layoutTag": "essay",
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
    "content": "최고차항의 계수가 $a$ ($a>0$)인 이차함수 $f(x)$가 다음 조건을 만족시킬 때, $100a$의 값을 구하시오. [5.0점]\n(가) 직선 $y=ax+10$과 함수 $y=f(x)$의 그래프가 만나는 두 점의 $x$좌표는 $1$과 $5$이다.\n(나) $1\\le x\\le 5$에서 $f(x)$의 최솟값은 $4$이다.",
    "choices": [],
    "answer": "$480$",
    "solution": "(가)에 의하여 $f(x)-(ax+10)=a(x-1)(x-5)$이므로\n$f(x)=a(x^2-6x+5)+ax+10=ax^2-5ax+5a+10=a\\left(x-\\dfrac{5}{2}\\right)^2-\\dfrac{5}{4}a+10$이다.\n$a>0$이고 축 $x=\\dfrac{5}{2}$가 구간 $1\\le x\\le 5$ 안에 있으므로 최솟값은 $-\\dfrac{5}{4}a+10=4$이다.\n따라서 $\\dfrac{5}{4}a=6 \\implies a=\\dfrac{24}{5}$이므로 $100a=480$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선·직선 교점과 구간 최솟값 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 식 작성과 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점으로부터 $f(x)$의 식을 $a$로 매개화한 뒤 제한 구간 최솟값 조건으로 $a$를 결정하는 문항이다.",
    "level": "상",
    "primaryMethod": "$f(x)=a(x-1)(x-5)+ax+10$을 표준형으로 고쳐 축 $x=\\frac{5}{2}$에서의 최솟값이 $4$임을 이용한다.",
    "decisiveStep": "$-\\frac{5}{4}a+10=4 \\implies a=\\frac{24}{5}$를 구해 $100a=480$을 계산한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=a(x-1)(x-5)+ax+10$을 표준형으로 고쳐 축 $x=\\frac{5}{2}$에서의 최솟값이 $4$임을 이용한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q22",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)$가 다음 조건을 만족시킬 때"
          }
        ],
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$100a$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=a\\left(x-\\dfrac{5}{2}\\right)^2-\\dfrac{5}{4}a+10$이다.",
            "evidenceType": "IMPLIED",
            "justification": "f(x)를 표준형으로 변환해 꼭짓점에서 최솟값을 구함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "$f(x)$의 최솟값은 $4$이다."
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
    "questionType": "단답형",
    "layoutTag": "essay",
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
    "content": "길이가 $4\\text{cm}$인 막대 $16$개를 빈틈없이 연결하여 만들 수 있는 직사각형의 넓이의 최댓값을 구하시오. [5.0점]",
    "choices": [],
    "answer": "$256$",
    "solution": "가로의 한 변에 놓은 막대 개수를 $x$개, 세로의 한 변에 놓은 막대 개수를 $y$개라 하면 $2(x+y)=16 \\implies x+y=8$ ($1\\le x\\le 7$, $x$는 자연수)이다.\n직사각형의 넓이는 $(4x)(4y)=16x(8-x)=-16(x-4)^2+256$이므로 $x=4$일 때 최댓값은 $256$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직사각형 넓이 최대·최소 활용 단답형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 표준형 변환만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일정 길이 막대의 개수를 가로·세로에 배분하여 넓이 이차함수를 세우고 최대 넓이를 구하는 단답형 문항이다.",
    "level": "중",
    "primaryMethod": "가로 막대 수를 $x$개, 세로 막대 수를 $8-x$개로 두어 넓이 $16x(8-x)$의 최댓값을 구한다.",
    "decisiveStep": "$-16(x-4)^2+256$에서 $x=4$일 때 최대 넓이 $256$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "가로 막대 수를 $x$개, 세로 막대 수를 $8-x$개로 두어 넓이 $16x(8-x)$의 최댓값을 구한다."
    },
    "crossConceptKeys": [
      "CC_GEOMETRIC_AREA_VOLUME_FORMULA",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "23_여천고_1학기_중간_고1_유사2_Q23",
      "format": "단답형",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "만들 수 있는 직사각형의 넓이의 최댓값을 구하시오."
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "넓이의 최댓값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-16(x-4)^2+256$이므로",
            "evidenceType": "IMPLIED",
            "justification": "넓이 식을 완전제곱식으로 변형해 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "$x$는 자연수)이다."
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
