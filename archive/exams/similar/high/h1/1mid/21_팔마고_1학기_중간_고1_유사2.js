/* 2021학년도 팔마고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_팔마고_1학기_중간_고1_유사2";
window.examDisplayTitle = "21_팔마고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "21_팔마고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/21_팔마고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 21,
  "totalScore": 100.0,
  "generatedAt": "2026-12-03"
};

window.questionBank = [
  {
    "id": 1,
    "sourceQid": "1",
    "sourceQuestionNo": "1",
    "displayNo": "1",
    "sourceOrdinal": 1,
    "points": 4.6,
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
      "몫과 나머지"
    ],
    "content": "다항식 $P(x)=x^3-3x^2+5x+1$을 $x^2-2x+2$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R(x)$라 하고, $P(x)$를 $x-2$로 나누었을 때의 몫을 $S(x)$라 하자. $Q(1)+R(1)+S(1)$의 값은? [4.6점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "⑤",
    "solution": "$x^3-3x^2+5x+1=(x^2-2x+2)(x-1)+(x+3)$이므로 $Q(x)=x-1$, $R(x)=x+3$이다.\n또한 $x-2$에 대해 조립제법을 시행하면 $P(x)=(x-2)(x^2-x+3)+7$이므로 $S(x)=x^2-x+3$이다.\n따라서 $Q(1)+R(1)+S(1)=0+4+3=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 몫과 나머지 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈과 조립제법으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 이차식과 일차식으로 각각 나눈 몫과 나머지를 구해 함숫값 합을 계산하는 문항이다.",
    "primaryMethod": "다항식 직접 나눗셈으로 $Q(x)$, $R(x)$를 구하고 조립제법으로 $S(x)$를 구한다.",
    "decisiveStep": "$Q(x)=x-1$, $R(x)=x+3$, $S(x)=x^2-x+3$에서 $Q(1)+R(1)+S(1)=0+4+3=7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "다항식 직접 나눗셈으로 $Q(x)$, $R(x)$를 구하고 조립제법으로 $S(x)$를 구한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3-3x^2+5x+1$을 $x^2-2x+2$로"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$Q(1)+R(1)+S(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 시행하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R(x)$라 하고,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
    "rpmPrimaryRecordId": "H1-RPM-006"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.9,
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
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "식 $\\dfrac{(2022+\\sqrt{2023})^3+(2022-\\sqrt{2023})^3}{2022}$의 값을 $A$라 할 때, 자연수 $A$의 일의 자리 숫자는? [4.9점]",
    "choices": [
      "$0$",
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answer": "④",
    "solution": "$a=2022$, $b=\\sqrt{2023}$이라 하면\n$(a+b)^3+(a-b)^3=2a^3+6ab^2=2a(a^2+3b^2)$이므로 $A=2(2022^2+3\\cdot 2023)$이다.\n$2022^2$의 일의 자리 숫자는 $2^2=4$이고, $3\\cdot 2023$의 일의 자리 숫자는 $3\\cdot 3=9$이다.\n따라서 $2\\times(4+9)=26$에서 $A$의 일의 자리 숫자는 $6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식을 활용한 수의 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 일의 자리 계산으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "큰 수의 세제곱 합을 문자 치환과 곱셈공식으로 정리해 자연수의 일의 자리 숫자를 구하는 문항이다.",
    "primaryMethod": "$a=2022$, $b=\\sqrt{2023}$으로 치환해 $\\dfrac{(a+b)^3+(a-b)^3}{a}=2(a^2+3b^2)$으로 간단히 한다.",
    "decisiveStep": "$2(2022^2+3\\cdot 2023)$의 일의 자리 숫자가 $2(4+9)=26$의 일의 자리인 $6$임을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$a=2022$, $b=\\sqrt{2023}$으로 치환해 $\\dfrac{(a+b)^3+(a-b)^3}{a}=2(a^2+3b^2)$으로 간단히 한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $A$의 일의 자리 숫자는?"
          }
        ],
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $A$의 일의 자리 숫자는?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$a=2022$, $b=\\sqrt{2023}$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "큰 수를 문자로 치환해 세제곱의 합 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "=2a^3+6ab^2=2a(a^2+3b^2)$이므로",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 전개 공식으로 무리수 홀수차 항을 소거함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
    "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
    "rpmPrimaryRecordId": "H1-RPM-003"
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-IDENTITY",
    "conceptClusterKey": "H15-SA-02-IDENTITY",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "모든 실수 $x$에 대하여 등식 $3x^2+ax-8=(bx-2)(x+c)$가 성립할 때, 세 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [4.2점]",
    "choices": [
      "$15$",
      "$17$",
      "$19$",
      "$21$",
      "$23$"
    ],
    "answer": "②",
    "solution": "우변을 전개하면 $bx^2+(bc-2)x-2c$이다.\n계수를 비교하면 $b=3$, $-2c=-8 \\implies c=4$, $a=bc-2=12-2=10$이다.\n따라서 $a+b+c=10+3+4=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식의 계수비교법 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 항등식의 우변을 전개해 계수비교법으로 세 상수의 합을 구하는 기본 문항이다.",
    "primaryMethod": "$(bx-2)(x+c)=bx^2+(bc-2)x-2c$를 좌변과 비교한다.",
    "decisiveStep": "$b=3$, $c=4$, $a=10$을 구해 $a+b+c=17$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$(bx-2)(x+c)=bx^2+(bc-2)x-2c$를 좌변과 비교한다."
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
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 등식 $3x^2+ax-8=(bx-2)(x+c)$가 성립할 때,",
            "evidenceType": "IMPLIED",
            "justification": "모든 실수 x에 성립하는 항등식 조건이 주어짐"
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
            "quote": "계수를 비교하면 $b=3$,",
            "evidenceType": "IMPLIED",
            "justification": "우변 전개 후 동류항 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "세 상수 $a$, $b$, $c$에 대하여"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "rpmPrimaryRecordId": "H1-RPM-007"
  },
  {
    "id": 4,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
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
    "content": "다항식 $P(x)$를 $(x-2)^2$으로 나누었을 때의 나머지는 $3x-1$이고, $x+1$로 나누었을 때의 나머지는 $14$이다. $P(x)$를 $(x-2)^2(x+1)$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(0)$의 값은? [4.7점]",
    "choices": [
      "$5$",
      "$7$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answer": "②",
    "solution": "$R(x)$는 이차 이하이므로 $(x-2)^2$으로 나눈 나머지가 $3x-1$이라는 조건에서\n$R(x)=a(x-2)^2+3x-1$로 놓을 수 있다.\n$P(-1)=R(-1)=9a-3-1=9a-4=14$에서 $9a=18 \\implies a=2$이다.\n따라서 $R(x)=2(x-2)^2+3x-1$이므로 $R(0)=2(-2)^2-1=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 나눗셈의 나머지정리 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 꼴 설정과 수치 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "제곱식과 일차식의 곱으로 나눈 나머지를 미정계수 1개 형태로 설정하고 나머지정리로 결정하는 문항이다.",
    "primaryMethod": "$R(x)=a(x-2)^2+3x-1$로 놓고 $R(-1)=14$로 $a$를 결정한다.",
    "decisiveStep": "$9a-4=14 \\implies a=2$에서 $R(0)=2(-2)^2-1=7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=a(x-2)^2+3x-1$로 놓고 $R(-1)=14$로 $a$를 결정한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)$를 $(x-2)^2$으로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(0)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$P(-1)=R(-1)=9a-3-1=9a-4=14$에서",
            "evidenceType": "IMPLIED",
            "justification": "x+1로 나눈 나머지가 P(-1)임을 적용함"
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
    "id": 5,
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_ROOT",
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "stack",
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
      "미정계수 결정"
    ],
    "content": "다항식 $f(x)=x^4+ax^2+b$가 다음 조건을 모두 만족시킬 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? [4.6점]\n(가) $f(x)$는 $x-2$로 나누어떨어진다.\n(나) $x^2-5$는 $f(x)$의 인수이다.",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "조건 (가)에서 $f(2)=16+4a+b=0$이다.\n조건 (나)에서 $x^2-5$가 $f(x)$의 인수이므로 $x^2=5$를 대입하면 $25+5a+b=0$이다.\n두 식을 빼면 $9+a=0 \\implies a=-9$이고, $b=-16-4(-9)=20$이다.\n따라서 $a+b=-9+20=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리를 이용한 미정계수 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 연립방정식으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "사차 우함수형 다항식의 인수정리 두 조건을 연립해 두 미정계수를 구하는 문항이다.",
    "primaryMethod": "$f(2)=0$과 $x^2=5$일 때 $f(x)=0$임을 연립한다.",
    "decisiveStep": "$16+4a+b=0$, $25+5a+b=0$에서 $a=-9$, $b=20$을 구해 $a+b=11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(2)=0$과 $x^2=5$일 때 $f(x)=0$임을 연립한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^4+ax^2+b$가"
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
            "term": "인수정리",
            "src": "solution",
            "quote": "조건 (가)에서 $f(2)=16+4a+b=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "x-2와 x^2-5가 인수라는 조건에 수치 대입을 적용함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x^2-5$는 $f(x)$의 인수이다."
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
    "points": 4.9,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "이차함수 $f(x)=x^2+3x-1$과 서로 다른 두 실수 $a$, $b$가 $f(a)=b$, $f(b)=a$를 만족시킬 때, 이차함수 $y=(x-a)(x-b)$의 최솟값은? [4.9점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "③",
    "solution": "$a^2+3a-1=b$, $b^2+3b-1=a$이다.\n두 식을 빼면 $(a^2-b^2)+3(a-b)=-(a-b)$이고 $a\\ne b$이므로 $(a+b)+3=-1 \\implies a+b=-4$이다.\n두 식을 더하면 $(a^2+b^2)+3(a+b)-2=a+b$이므로 $(a+b)^2-2ab+2(a+b)-2=0$이다.\n$a+b=-4$를 대입하면 $16-2ab-8-2=0 \\implies ab=3$이다.\n따라서 $y=(x-a)(x-b)=x^2-(a+b)x+ab=x^2+4x+3=(x+2)^2-1$이므로 최솟값은 $-1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 연립식과 이차함수의 최솟값을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립식 변형과 표준형 정리로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(a)=b$, $f(b)=a$ 대칭 조건을 빼고 더해서 $a+b$와 $ab$를 구한 뒤 이차함수의 최솟값을 구하는 문항이다.",
    "primaryMethod": "$f(a)-f(b)=b-a$를 $(a-b)$로 나누어 $a+b=-4$를 구하고, $f(a)+f(b)=a+b$에서 $ab=3$을 구한다.",
    "decisiveStep": "$y=(x-a)(x-b)=x^2+4x+3=(x+2)^2-1$에서 최솟값 $-1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(a)-f(b)=b-a$를 $(a-b)$로 나누어 $a+b=-4$를 구하고, $f(a)+f(b)=a+b$에서 $ab=3$을 구한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2+3x-1$과"
          }
        ],
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "이차함수 $y=(x-a)(x-b)$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "두 식을 빼면 $(a^2-b^2)+3(a-b)=-(a-b)$이고",
            "evidenceType": "IMPLIED",
            "justification": "f(a)=b, f(b)=a의 대칭 구조를 차와 합으로 정리해 a+b, ab를 구함"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=x^2+4x+3=(x+2)^2-1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차함수를 완전제곱식으로 변형해 최솟값을 구함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.9,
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
    "content": "복소수 $z=\\dfrac{1+3i}{1-i}$일 때, $z^3+z^2+3z-2$의 값은? (단, $i=\\sqrt{-1}$) [4.9점]",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "③",
    "solution": "$z=\\dfrac{(1+3i)(1+i)}{1^2+1^2}=\\dfrac{-2+4i}{2}=-1+2i$이다.\n$z+1=2i$의 양변을 제곱하면 $z^2+2z+1=-4 \\implies z^2+2z+5=0$이다.\n$z^3+z^2+3z-2=(z-1)(z^2+2z+5)+3$이므로 구하는 값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수화와 식의 값 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 유도와 다항식 나눗셈으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수를 실수화한 뒤 만족하는 이차방정식을 유도해 삼차식의 차수를 낮추어 계산하는 문항이다.",
    "primaryMethod": "$z=-1+2i$에서 $z^2+2z+5=0$을 유도하고 다항식을 나눈다.",
    "decisiveStep": "$z^3+z^2+3z-2=(z-1)(z^2+2z+5)+3=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z=-1+2i$에서 $z^2+2z+5=0$을 유도하고 다항식을 나눈다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1+3i}{1-i}$일 때,"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$z^3+z^2+3z-2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$z=\\dfrac{(1+3i)(1+i)}{1^2+1^2}=\\dfrac{-2+4i}{2}=-1+2i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 z를 정리함"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "solution",
            "quote": "z^2+2z+5=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "유도한 이차방정식=0을 이용해 삼차식의 차수를 낮춤"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-023"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.8,
    "questionType": "객관식",
    "layoutTag": "stack",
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
    "content": "복소수 $z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)에 대하여 $z^2-2z$가 실수일 때, 다음 <보기> 중 옳은 것만을 있는 대로 고른 것은? (단, $i=\\sqrt{-1}$이고 $\\overline{z}$는 $z$의 켤레복소수이다.) [4.8점]\n<보기>\nㄱ. $z+\\overline{z}=2$\nㄴ. $z\\overline{z}>1$\nㄷ. $\\overline{z^2-2z}=z^2-2z$",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ"
    ],
    "answer": "①",
    "solution": "$z^2-2z=(a+bi)^2-2(a+bi)=(a^2-b^2-2a)+2b(a-1)i$이다.\n$z^2-2z$가 실수이고 $b\\ne 0$이므로 $2b(a-1)=0 \\implies a=1$이다.\nㄱ. $z+\\overline{z}=2a=2$ (참)\nㄴ. $z\\overline{z}=a^2+b^2=1+b^2$이고 $b\\ne 0$이므로 $1+b^2>1$이다. (참)\nㄷ. $z^2-2z$가 실수이므로 그 켤레복소수는 자기 자신과 같다. (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 실수 조건과 켤레복소수 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수부분 0 조건과 켤레복소수 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2-2z$가 실수일 조건으로부터 $z$의 실수부분을 결정한 뒤 켤레복소수 명제들의 참·거짓을 판별하는 문항이다.",
    "primaryMethod": "$z=a+bi$ ($b\\ne 0$)에 대해 $z^2-2z$의 허수부분 $2b(a-1)=0$에서 $a=1$을 도출한다.",
    "decisiveStep": "$a=1$이므로 $z+\\overline{z}=2$, $z\\overline{z}=1+b^2>1$, $\\overline{z^2-2z}=z^2-2z$가 모두 참이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z=a+bi$ ($b\\ne 0$)에 대해 $z^2-2z$의 허수부분 $2b(a-1)=0$에서 $a=1$을 도출한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=a+bi$ ($a$, $b$는 $0$이 아닌 실수)에 대하여"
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
            "term": "허수부분",
            "src": "solution",
            "quote": "$z^2-2z$가 실수이고 $b\\ne 0$이므로 $2b(a-1)=0",
            "evidenceType": "IMPLIED",
            "justification": "실수 조건에 의해 허수부분=0을 적용함"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{z}$는 $z$의 켤레복소수이다.)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
    "rpmPrimaryRecordId": "H1-RPM-024"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-QUADRATIC_SOLVING",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "인수분해·근의 공식"
    ],
    "content": "다음 중 복소수의 범위에서 이차식의 인수분해가 바르게 이루어진 것은? [4.5점]",
    "choices": [
      "$x^2+9=(x+3)(x-3)$",
      "$x^2+2x+3=(x+1-\\sqrt{2}i)(x-1+\\sqrt{2}i)$",
      "$x^2-2x+5=(x-1-2i)(x-1+2i)$",
      "$2x^2-2x+1=\\left(x-\\dfrac{1+i}{2}\\right)\\left(x-\\dfrac{1-i}{2}\\right)$",
      "$x^2+4x+5=(x+2+i)(x-2-i)$"
    ],
    "answer": "③",
    "solution": "① $x^2+9=(x+3i)(x-3i)$\n② $x^2+2x+3=0$의 두 근이 $-1\\pm\\sqrt{2}i$이므로 $(x+1-\\sqrt{2}i)(x+1+\\sqrt{2}i)$\n③ $x^2-2x+5=0$의 두 근이 $1\\pm 2i$이므로 $(x-1-2i)(x-1+2i)$ (옳음)\n④ $x^2$의 계수 $2$가 누락되었다.\n⑤ $x^2+4x+5=0$의 두 근이 $-2\\pm i$이므로 $(x+2+i)(x+2-i)$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 범위에서의 이차식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 공식 확인으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 공식을 이용해 이차식을 복소수 범위에서 바르게 인수분해한 것을 고르는 문항이다.",
    "primaryMethod": "각 선택지의 이차식 $=0$의 두 근을 구해 $a(x-\\alpha)(x-\\beta)$ 꼴을 확인한다.",
    "decisiveStep": "$x^2-2x+5=0$의 두 근이 $1\\pm 2i$이므로 $(x-1-2i)(x-1+2i)$가 옳다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "인수분해·근의 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "각 선택지의 이차식 $=0$의 두 근을 구해 $a(x-\\alpha)(x-\\beta)$ 꼴을 확인한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "복소수의 범위에서 이차식의 인수분해가"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "바르게 이루어진 것은?"
          }
        ],
        "method": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수의 범위에서"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$x^2-2x+5=0$의 두 근이 $1\\pm 2i$이므로 $(x-1-2i)(x-1+2i)$",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 두 허근을 이용해 일차식의 곱으로 분해함"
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
    "content": "두 실수 $a$, $b$에 대하여 $\\dfrac{1}{i}+\\dfrac{2}{i^2}+\\dfrac{3}{i^3}+\\dfrac{4}{i^4}+\\cdots+\\dfrac{2022}{i^{2022}}=a+bi$일 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$-2023$",
      "$-2022$",
      "$-2021$",
      "$2021$",
      "$2023$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{4k+1}{i}+\\dfrac{4k+2}{i^2}+\\dfrac{4k+3}{i^3}+\\dfrac{4k+4}{i^4}=-(4k+1)i-(4k+2)+(4k+3)i+(4k+4)=2+2i$이다.\n$2022=4\\times 505+2$이므로 처음부터 $4$개씩 $505$묶음을 더하면 $505(2+2i)=1010+1010i$이다.\n남은 두 항은 $\\dfrac{2021}{i^{2021}}+\\dfrac{2022}{i^{2022}}=\\dfrac{2021}{i}+\\dfrac{2022}{-1}=-2021i-2022$이다.\n모두 더하면 $(1010-2022)+(1010-2021)i=-1012-1011i$이므로 $a=-1012$, $b=-1011$이다.\n따라서 $a+b=-2023$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$i$의 거듭제곱 역수 가중합 주기 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4개 묶음 주기성 계산으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$i$의 거듭제곱 역수 가중합에서 연속된 $4$개 항의 합이 $2+2i$로 일정함을 이용해 $2022$항 합을 구하는 문항이다.",
    "primaryMethod": "$4$개씩 묶어 합이 $2+2i$임을 구한 뒤 $2022=4\\times 505+2$로 나머지 두 항을 더한다.",
    "decisiveStep": "$505(2+2i)-2021i-2022=-1012-1011i$에서 $a+b=-2023$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$4$개씩 묶어 합이 $2+2i$임을 구한 뒤 $2022=4\\times 505+2$로 나머지 두 항을 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "=a+bi$일 때,",
            "evidenceType": "IMPLIED",
            "justification": "복소수 합의 결과를 a+bi로 나타냄"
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
            "term": "주기",
            "src": "solution",
            "quote": "처음부터 $4$개씩 $505$묶음을 더하면",
            "evidenceType": "IMPLIED",
            "justification": "i의 4주기 성질로 4개 항의 합이 2+2i로 일정함을 이용함"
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
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "이차함수 $y=x^2+mx+2$의 그래프와 직선 $y=3x+n$의 두 교점의 $x$좌표가 각각 $-1$, $3$일 때, 실수 $m$, $n$에 대하여 $m-n$의 값은? [4.6점]",
    "choices": [
      "$-6$",
      "$-4$",
      "$-2$",
      "$2$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$x^2+mx+2=3x+n$에서 $x^2+(m-3)x+2-n=0$의 두 근이 $-1$, $3$이다.\n근과 계수의 관계에 의해\n$-1+3=-(m-3) \\implies m=1$, $(-1)\\cdot 3=2-n \\implies n=5$이다.\n따라서 $m-n=1-5=-4$이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점의 $x$좌표를 연립방정식의 두 근으로 두고 계수를 구하는 문항이다.",
    "primaryMethod": "$x^2+(m-3)x+2-n=0$의 두 근이 $-1$, $3$임을 이용해 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$3-m=2 \\implies m=1$, $2-n=-3 \\implies n=5$이므로 $m-n=-4$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2+(m-3)x+2-n=0$의 두 근이 $-1$, $3$임을 이용해 근과 계수의 관계를 쓴다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+mx+2$의 그래프와 직선 $y=3x+n$의"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$m-n$의 값은?"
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
            "term": "교점",
            "src": "stem",
            "quote": "두 교점의 $x$좌표가 각각 $-1$, $3$일 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-035"
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.6,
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
    "content": "$a<0$일 때, $\\dfrac{\\sqrt{3a}\\sqrt{-3a}+\\sqrt{-3a}\\sqrt{-3a}}{3a}-\\dfrac{\\sqrt{a}}{\\sqrt{-a}}+\\dfrac{\\sqrt{a^2}}{\\sqrt{(-a)^2}}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [4.6점]",
    "choices": [
      "$0$",
      "$-2$",
      "$2i$",
      "$-2i$",
      "$-2-2i$"
    ],
    "answer": "④",
    "solution": "$a<0$이므로 $-a>0$, $-3a>0$이다.\n$\\sqrt{3a}\\sqrt{-3a}=(\\sqrt{-3a}\\,i)\\sqrt{-3a}=-3ai$, $\\sqrt{-3a}\\sqrt{-3a}=-3a$이므로 첫째 항은 $\\dfrac{-3ai-3a}{3a}=-i-1$이다.\n둘째 항은 $-\\dfrac{\\sqrt{-a}\\,i}{\\sqrt{-a}}=-i$이고, 셋째 항은 $\\dfrac{-a}{-a}=1$이다.\n따라서 구하는 식은 $(-i-1)-i+1=-2i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 연산 부호 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "허수단위 변환과 절댓값 처리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$a<0$ 조건에서 음수의 제곱근과 제곱의 제곱근 부호를 판정해 복소수 식을 간단히 하는 문항이다.",
    "primaryMethod": "$a<0$이므로 $\\sqrt{3a}=\\sqrt{-3a}\\,i$, $\\sqrt{a}=\\sqrt{-a}\\,i$, $\\sqrt{a^2}=-a$를 적용한다.",
    "decisiveStep": "$(-i-1)-i+1=-2i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "$a<0$이므로 $\\sqrt{3a}=\\sqrt{-3a}\\,i$, $\\sqrt{a}=\\sqrt{-a}\\,i$, $\\sqrt{a^2}=-a$를 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$a<0$일 때,"
          }
        ],
        "goal": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "$(-i-1)-i+1=-2i$이다.",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근 식을 간단히 정리한 복소수를 구함"
          }
        ],
        "method": [
          {
            "term": "허수단위",
            "src": "solution",
            "quote": "$\\sqrt{3a}\\sqrt{-3a}=(\\sqrt{-3a}\\,i)\\sqrt{-3a}=-3ai$,",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i로 변환해 계산함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "solution",
            "quote": "$-a>0$, $-3a>0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "a<0 조건으로부터 근호 안 식의 부호를 판정함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
    "rpmPrimaryRecordId": "H1-RPM-026"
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
      "주기성"
    ],
    "content": "$n$이 홀수인 자연수일 때, $\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^{2n}+\\left(\\dfrac{\\sqrt{2}}{1+i}\\right)^{2n}$을 간단히 하면? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$0$",
      "$2i$",
      "$-2i$",
      "$2$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=\\dfrac{2i}{2}=i$이고, $\\dfrac{\\sqrt{2}}{1+i}=\\dfrac{1-i}{\\sqrt{2}}$이므로 $\\left(\\dfrac{\\sqrt{2}}{1+i}\\right)^2=\\dfrac{-2i}{2}=-i$이다.\n따라서 주어진 식은 $i^n+(-i)^n$이다.\n$n$이 홀수이므로 $(-i)^n=-i^n$이 되어 $i^n+(-i)^n=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 거듭제곱과 홀수 지수 성질 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 계산과 부호 상쇄로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 복소수의 제곱이 각각 $i$와 $-i$임을 이용해 홀수 자연수 $n$에 대한 거듭제곱의 합을 구하는 문항이다.",
    "primaryMethod": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=i$, $\\left(\\dfrac{\\sqrt{2}}{1+i}\\right)^2=-i$임을 이용해 $i^n+(-i)^n$을 계산한다.",
    "decisiveStep": "$n$이 홀수이므로 $(-i)^n=-i^n$이 되어 $i^n+(-i)^n=0$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^2=i$, $\\left(\\dfrac{\\sqrt{2}}{1+i}\\right)^2=-i$임을 이용해 $i^n+(-i)^n$을 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "$n$이 홀수인 자연수일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "solution",
            "quote": "주어진 식은 $i^n+(-i)^n$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 복소수 거듭제곱의 합을 간단히 함"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$\\dfrac{\\sqrt{2}}{1+i}=\\dfrac{1-i}{\\sqrt{2}}$이므로",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 분모를 실수화함"
          }
        ],
        "condition": [
          {
            "term": "허수단위",
            "src": "stem",
            "quote": "(단, $i=\\sqrt{-1}$)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
    "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
    "rpmPrimaryRecordId": "H1-RPM-025"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3,
    "questionType": "서술형",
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
    "content": "세 다항식 $A=2x^2-x+3$, $B=-x^2+2x-1$, $C=x^2-3x+2$에 대하여 $2(A-B)-(A-3B+C)$를 계산하시오. [3점]",
    "choices": [],
    "answer": "$4x$",
    "solution": "$2(A-B)-(A-3B+C)=2A-2B-A+3B-C=A+B-C$이다.\n$A+B-C=(2x^2-x+3)+(-x^2+2x-1)-(x^2-3x+2)=(2-1-1)x^2+(-1+2+3)x+(3-1-2)=4x$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈과 뺄셈 기본 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세 다항식의 일차결합을 먼저 간단히 정리한 뒤 동류항을 계산하는 서술형 문항이다.",
    "primaryMethod": "$2(A-B)-(A-3B+C)=A+B-C$로 정리해 대입한다.",
    "decisiveStep": "$(2-1-1)x^2+(-1+2+3)x+(3-1-2)=4x$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$2(A-B)-(A-3B+C)=A+B-C$로 정리해 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q14",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "세 다항식 $A=2x^2-x+3$, $B=-x^2+2x-1$, $C=x^2-3x+2$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$2(A-B)-(A-3B+C)$를 계산하시오."
          }
        ],
        "method": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$2(A-B)-(A-3B+C)=2A-2B-A+3B-C=A+B-C$이다.",
            "evidenceType": "IMPLIED",
            "justification": "문자식을 간단히 정리한 뒤 동류항을 계산함"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "=(2-1-1)x^2+(-1+2+3)x+(3-1-2)=4x$이다.",
            "evidenceType": "IMPLIED",
            "justification": "각 차수의 계수를 합산함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
    "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
    "rpmPrimaryRecordId": "H1-RPM-002"
  },
  {
    "id": 15,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 5,
    "questionType": "서술형",
    "layoutTag": "stack",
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
    "content": "자연수 $n$에 대하여 가로의 길이가 $n^3+4n^2+5n+2$, 세로의 길이가 $n^2+3n+2$인 직사각형 모양의 바닥이 있다. 한 변의 길이가 $n+1$인 정사각형 모양의 타일로 이 바닥 전체를 겹치지 않게 빈틈없이 깔려고 한다. 이때 필요한 타일의 개수를 인수분해한 식으로 나타내시오. [5점]",
    "choices": [],
    "answer": "$(n+1)(n+2)^2$",
    "solution": "가로의 길이를 인수분해하면 $n^3+4n^2+5n+2=(n+1)(n^2+3n+2)=(n+1)^2(n+2)$이다.\n세로의 길이를 인수분해하면 $n^2+3n+2=(n+1)(n+2)$이다.\n한 변의 길이가 $n+1$인 정사각형 타일은 가로에 $(n+1)(n+2)$개, 세로에 $(n+2)$개 들어가므로\n필요한 타일의 개수는 $(n+1)(n+2)\\cdot(n+2)=(n+1)(n+2)^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해를 활용한 타일 개수 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직사각형 바닥의 가로와 세로 길이를 나타내는 다항식을 인수분해해 정사각형 타일 한 변으로 나눈 몫의 곱을 구하는 서술형 문항이다.",
    "primaryMethod": "가로와 세로를 $(n+1)$ 인수로 분해해 각각 $(n+1)$로 나눈 개수를 곱한다.",
    "decisiveStep": "가로 $(n+1)^2(n+2)$, 세로 $(n+1)(n+2)$이므로 필요한 타일 개수는 $(n+1)(n+2)^2$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "가로와 세로를 $(n+1)$ 인수로 분해해 각각 $(n+1)$로 나눈 개수를 곱한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q15",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "직사각형 모양의 바닥이 있다."
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해한 식으로 나타내시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "가로의 길이를 인수분해하면 $n^3+4n^2+5n+2=(n+1)(n^2+3n+2)=(n+1)^2(n+2)$이다.",
            "evidenceType": "NAMED"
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
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "수학(상)",
    "courseKey": "수학(상)",
    "curriculum": "2015",
    "standardUnitKey": "H15-SA-05",
    "subUnitKey": "H15-SA-05-QUADRATIC_SOLVING",
    "conceptClusterKey": "H15-SA-05-QUADRATIC_SOLVING",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "인수분해·근의 공식"
    ],
    "content": "이차방정식 $x^2+(a-3)x+3a=0$의 한 근이 $-2$일 때, 다른 한 근을 $\\alpha$라 하자. $a+\\alpha$의 값을 구하시오. (단, $a$는 상수이다.) [4점]",
    "choices": [],
    "answer": "$5$",
    "solution": "$x=-2$를 대입하면 $(-2)^2-2(a-3)+3a=a+10=0 \\implies a=-10$이다.\n$a=-10$을 대입하면 $x^2-13x-30=(x+2)(x-15)=0$이므로 다른 한 근은 $\\alpha=15$이다.\n따라서 $a+\\alpha=-10+15=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 계수 결정 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입과 인수분해로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 한 근으로 미정계수를 구한 뒤 다른 한 근을 구해 합산하는 서술형 문항이다.",
    "primaryMethod": "$x=-2$를 대입해 $a=-10$을 구하고 방정식을 인수분해해 $\\alpha=15$를 찾는다.",
    "decisiveStep": "$a=-10$, $\\alpha=15$이므로 $a+\\alpha=5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "인수분해·근의 공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=-2$를 대입해 $a=-10$을 구하고 방정식을 인수분해해 $\\alpha=15$를 찾는다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q16",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+(a-3)x+3a=0$의 한 근이 $-2$일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+\\alpha$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$x^2-13x-30=(x+2)(x-15)=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "a를 대입한 뒤 이차식을 인수분해해 다른 근을 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "(단, $a$는 상수이다.)"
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
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "grid",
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
    "content": "$x$에 대한 이차방정식 $x^2-(2a+m)x+a^2+2a+n=0$이 실수 $a$의 값에 관계없이 항상 중근을 가질 때, 두 실수 $m$, $n$에 대하여 $m+n$의 값을 구하시오. [4점]",
    "choices": [],
    "answer": "$3$",
    "solution": "항상 중근을 가지므로 판별식 $D=(2a+m)^2-4(a^2+2a+n)=0$이다.\n전개하여 $a$에 대해 정리하면 $(4m-8)a+m^2-4n=0$이다.\n$a$에 대한 항등식이므로 $4m-8=0 \\implies m=2$이고, $2^2-4n=0 \\implies n=1$이다.\n따라서 $m+n=2+1=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 조건과 항등식을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 정리와 항등식 계수 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 $a$의 값에 관계없이 항상 중근을 가질 조건을 판별식 항등식으로 푸는 서술형 문항이다.",
    "primaryMethod": "판별식 $D=0$을 $a$에 대해 내림차순으로 정리해 계수를 $0$으로 둔다.",
    "decisiveStep": "$(4m-8)a+m^2-4n=0$에서 $m=2$, $n=1$을 구해 $m+n=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D=0$을 $a$에 대해 내림차순으로 정리해 계수를 $0$으로 둔다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q17",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2-(2a+m)x+a^2+2a+n=0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$m+n$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(2a+m)^2-4(a^2+2a+n)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$a$에 대한 항등식이므로",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
    "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
    "rpmPrimaryRecordId": "H1-RPM-028"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4,
    "questionType": "서술형",
    "layoutTag": "grid",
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
      "접선 조건"
    ],
    "content": "이차함수 $y=x^2-4x+7$의 그래프 위의 점 $(1, 4)$에서 이 그래프에 접하는 직선의 방정식이 $y=ax+b$일 때, $a+b$의 값을 구하시오. (단, $a$, $b$는 상수이다.) [4점]",
    "choices": [],
    "answer": "$4$",
    "solution": "직선 $y=ax+b$가 점 $(1, 4)$를 지나므로 $a+b=4 \\implies b=4-a$이다.\n$x^2-4x+7=ax+4-a$에서 $x^2-(a+4)x+a+3=0$이 중근을 가져야 한다.\n판별식 $D=(a+4)^2-4(a+3)=a^2+4a+4=(a+2)^2=0$이므로 $a=-2$이다.\n따라서 $b=4-(-2)=6$이므로 $a+b=-2+6=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 위의 점에서의 접선 방정식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 중근 조건으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선 위의 한 점에서 접하는 직선의 방정식을 판별식 $D=0$으로 구하는 서술형 문항이다.",
    "primaryMethod": "$(1, 4)$를 지나는 직선 $y=ax+4-a$와 포물선을 연립해 판별식 $D=0$을 푼다.",
    "decisiveStep": "$(a+2)^2=0$에서 $a=-2$, $b=6$을 구해 $a+b=4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$(1, 4)$를 지나는 직선 $y=ax+4-a$와 포물선을 연립해 판별식 $D=0$을 푼다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q18",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-4x+7$의 그래프 위의 점 $(1, 4)$에서"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(a+4)^2-4(a+3)=a^2+4a+4=(a+2)^2=0$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "이 중근을 가져야 한다.",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-036"
  },
  {
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 7,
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
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "조건식"
    ],
    "content": "삼각형 $ABC$의 세 변의 길이를 $a$, $b$, $c$라 하자. 등식 $a^4-b^4+c^4+2a^2c^2=0$이 성립할 때, 삼각형 $ABC$는 어떤 삼각형인지 풀이 과정과 함께 말하시오. [7점]",
    "choices": [],
    "answer": "빗변의 길이가 $b$인 직각삼각형 ($\\angle B=90^\\circ$)",
    "solution": "주어진 식을 정리하면 $(a^4+2a^2c^2+c^4)-b^4=(a^2+c^2)^2-(b^2)^2=0$이다.\n합차 공식으로 인수분해하면 $(a^2+c^2+b^2)(a^2+c^2-b^2)=0$이다.\n$a, b, c>0$이므로 $a^2+b^2+c^2>0$이고, 따라서 $a^2+c^2-b^2=0 \\implies b^2=a^2+c^2$이다.\n그러므로 삼각형 $ABC$는 $\\angle B=90^\\circ$ (또는 빗변의 길이가 $b$)인 직각삼각형이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해를 이용한 삼각형 판별 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식과 합차 공식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼각형 세 변의 사차 관계식을 완전제곱식과 합차 공식으로 인수분해해 직각삼각형임을 판별하는 서술형 문항이다.",
    "primaryMethod": "$a^4+2a^2c^2+c^4-b^4=(a^2+c^2)^2-b^4$으로 묶어 인수분해한다.",
    "decisiveStep": "$(a^2+c^2+b^2)(a^2+c^2-b^2)=0$에서 $a^2+c^2=b^2$이므로 $\\angle B=90^\\circ$인 직각삼각형이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "조건식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$a^4+2a^2c^2+c^4-b^4=(a^2+c^2)^2-b^4$으로 묶어 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $a^4-b^4+c^4+2a^2c^2=0$이 성립할 때,"
          }
        ],
        "goal": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "인 직각삼각형이다.",
            "evidenceType": "NAMED"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "합차 공식으로 인수분해하면 $(a^2+c^2+b^2)(a^2+c^2-b^2)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$(a^4+2a^2c^2+c^4)-b^4=(a^2+c^2)^2-(b^2)^2=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "네 항을 완전제곱식과 제곱의 차 형태로 묶음"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "rpmPrimaryRecordId": "H1-RPM-020"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "stack",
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
    "content": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때, 함수 $y=f(x)$의 그래프와 $x$축의 교점의 $x$좌표들의 합을 구하고 그 과정을 서술하시오. [7점]\n(가) 모든 실수 $x$에 대하여 $f(3-x)=f(3+x)$이다.\n(나) $2\\le x\\le 6$에서 함수 $y=f(x)$의 최댓값은 $11$, 최솟값은 $-7$이다.\n(다) 이차함수 $y=f(x)$의 그래프와 직선 $y=4x+1$은 접한다.",
    "choices": [],
    "answer": "$6$",
    "solution": "조건 (가)에서 $y=f(x)$의 그래프는 직선 $x=3$에 대하여 대칭이므로 $f(x)=a(x-3)^2+q$ ($a\\ne 0$)라 하자.\n(i) $a>0$일 때: $2\\le x\\le 6$에서 $x=3$일 때 최솟값 $q=-7$, $x=6$일 때 최댓값 $9a-7=11 \\implies a=2$이다.\n이때 $f(x)=2x^2-12x+11$이고 $2x^2-12x+11=4x+1 \\implies x^2-8x+5=0$은 $D/4=16-5\\ne 0$이므로 접하지 않는다.\n(ii) $a<0$일 때: $2\\le x\\le 6$에서 $x=3$일 때 최댓값 $q=11$, $x=6$일 때 최솟값 $9a+11=-7 \\implies a=-2$이다.\n이때 $f(x)=-2(x-3)^2+11=-2x^2+12x-7$이고 $-2x^2+12x-7=4x+1 \\implies 2(x-2)^2=0$으로 접한다.\n$-2x^2+12x-7=0$의 판별식 $D/4=36-14=22>0$이므로 $x$축과 서로 다른 두 점에서 만나고, 두 $x$좌표의 합은 $\\dfrac{-12}{-2}=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "선대칭, 제한 구간 최대·최소, 접선 조건을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 경우 나누기와 접선 판별식으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "선대칭 조건과 제한 구간 최대·최소로 최고차항 부호별 두 후보를 세운 뒤 직선과의 접선 조건으로 함수를 확정하는 서술형 문항이다.",
    "primaryMethod": "$f(x)=a(x-3)^2+q$로 놓고 $a>0$, $a<0$ 두 경우 중 $y=4x+1$과 접하는 경우를 찾는다.",
    "decisiveStep": "$a=-2, q=11$일 때 $-2x^2+12x-7=4x+1 \\implies 2(x-2)^2=0$으로 접하므로 $x$축 교점 합은 $6$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$f(x)=a(x-3)^2+q$로 놓고 $a>0$, $a<0$ 두 경우 중 $y=4x+1$과 접하는 경우를 찾는다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x$좌표들의 합을 구하고"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "직선 $x=3$에 대하여 대칭이므로",
            "evidenceType": "IMPLIED",
            "justification": "f(3-x)=f(3+x)로부터 대칭축 x=3을 도출함"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D/4=36-14=22>0$이므로",
            "evidenceType": "NAMED"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
    "rpmPrimaryRecordId": "H1-RPM-037"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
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
    "content": "이차함수 $y=x^2+ax-2a-8$의 그래프는 실수 $a$의 값에 관계없이 항상 점 $P$를 지난다. 점 $P$가 이 이차함수 그래프의 꼭짓점일 때, 이 이차함수의 그래프가 $x$축과 만나는 두 점의 $x$좌표를 $\\alpha$, $\\beta$ ($\\alpha>\\beta$)라 하자. $a+\\alpha-\\beta$의 값을 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$0$",
    "solution": "$y=x^2+ax-2a-8$을 $a$에 대하여 정리하면 $(x-2)a+(x^2-y-8)=0$이다.\n$a$의 값에 관계없이 항상 성립하므로 $x-2=0$, $x^2-y-8=0$에서 정점은 $P(2, -4)$이다.\n한편 $y=\\left(x+\\dfrac{a}{2}\\right)^2-\\dfrac{a^2}{4}-2a-8$의 꼭짓점이 $P(2, -4)$이므로 $-\\dfrac{a}{2}=2 \\implies a=-4$이다.\n따라서 $y=x^2-4x=x(x-4)$이므로 $\\alpha=4$, $\\beta=0$이다.\n그러므로 $a+\\alpha-\\beta=-4+4-0=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "정점 항등식과 꼭짓점·절편을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 정점 도출과 인수분해로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식으로 이차함수의 정점을 구하고 그 정점이 꼭짓점일 때 $x$절편을 구하는 서술형 문항이다.",
    "primaryMethod": "$a$에 대해 정리해 정점 $P(2, -4)$를 구하고, 꼭짓점 좌표 비교로 $a=-4$를 결정한다.",
    "decisiveStep": "$y=x^2-4x$의 $x$절편 $\\alpha=4$, $\\beta=0$을 구해 $a+\\alpha-\\beta=-4+4-0=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$a$에 대해 정리해 정점 $P(2, -4)$를 구하고, 꼭짓점 좌표 비교로 $a=-4$를 결정한다."
    },
    "crossConceptKeys": [
      "CC_COMPLETE_SQUARE",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "21_팔마고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+ax-2a-8$의 그래프는"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+\\alpha-\\beta$의 값을 구하고"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$(x-2)a+(x^2-y-8)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "a에 대한 항등식으로 정리해 정점 P(2,-4)를 구함"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "src": "stem",
            "quote": "점 $P$가 이 이차함수 그래프의 꼭짓점일 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
    "rpmPrimaryRecordId": "H1-RPM-033"
  }
];
