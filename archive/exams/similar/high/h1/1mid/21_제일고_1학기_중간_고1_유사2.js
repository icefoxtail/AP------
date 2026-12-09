/* 2021학년도 제일고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_제일고_1학기_중간_고1_유사2";
window.examDisplayTitle = "21_제일고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "21_제일고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/21_제일고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2015",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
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
    "points": 3.7,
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
      "고차식 전개"
    ],
    "content": "다항식 $(x+1)(x^2-x+1)(x-2)^3$의 전개식에서 $x^3$의 계수는? [3.7점]",
    "choices": [
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$",
      "$-6$"
    ],
    "answer": "④",
    "solution": "$(x+1)(x^2-x+1)=x^3+1$이고 $(x-2)^3=x^3-6x^2+12x-8$이다.\n따라서 $(x^3+1)(x^3-6x^2+12x-8)$의 전개식에서 $x^3$의 계수는 $1\\cdot(-8)+1\\cdot 1=-7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개식에서 특정 항의 계수를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 적용과 계수 추출로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "곱셈공식으로 $(x+1)(x^2-x+1)$을 $x^3+1$로 먼저 간단히 한 뒤 $(x-2)^3$과 곱해 $x^3$의 계수를 찾는 문항이다.",
    "primaryMethod": "$(x+1)(x^2-x+1)=x^3+1$과 $(x-2)^3=x^3-6x^2+12x-8$을 곱해 $x^3$ 항만 추출한다.",
    "decisiveStep": "$x^3\\cdot(-8)+1\\cdot x^3=-7x^3$에서 계수 $-7$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$(x+1)(x^2-x+1)=x^3+1$과 $(x-2)^3=x^3-6x^2+12x-8$을 곱해 $x^3$ 항만 추출한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x+1)(x^2-x+1)(x-2)^3$의 전개식에서"
          }
        ],
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^3$의 계수는?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(x+1)(x^2-x+1)=x^3+1$이고",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합과 차 공식을 적용해 전개식을 단순화함"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "$x^3$의 계수는 $1\\cdot(-8)+1\\cdot 1=-7$이다.",
            "evidenceType": "NAMED"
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
    "rpmPrimaryRecordId": "H1-RPM-004"
  },
  {
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.9,
    "questionType": "객관식",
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
      "수의 계산"
    ],
    "content": "$4^5=1024$임을 이용하여 $3(4^4+4^3+4^2+4+1)$을 계산하면? [3.9점]",
    "choices": [
      "$1021$",
      "$1022$",
      "$1023$",
      "$1024$",
      "$1025$"
    ],
    "answer": "③",
    "solution": "$(x-1)(x^4+x^3+x^2+x+1)=x^5-1$에 $x=4$를 대입하면\n$(4-1)(4^4+4^3+4^2+4+1)=4^5-1$이다.\n따라서 $3(4^4+4^3+4^2+4+1)=1024-1=1023$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해 공식을 활용한 수의 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치 대입으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "인수분해 항등식 $(x-1)(x^4+x^3+x^2+x+1)=x^5-1$에 $x=4$를 대입해 수의 합을 계산하는 문항이다.",
    "primaryMethod": "$3=4-1$임을 이용해 $3(4^4+4^3+4^2+4+1)=4^5-1$로 바꾼다.",
    "decisiveStep": "$4^5-1=1024-1=1023$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$3=4-1$임을 이용해 $3(4^4+4^3+4^2+4+1)=4^5-1$로 바꾼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "solution",
            "quote": "$(x-1)(x^4+x^3+x^2+x+1)=x^5-1$에",
            "evidenceType": "IMPLIED",
            "justification": "거듭제곱 차의 인수분해 항등식을 이용함"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$3(4^4+4^3+4^2+4+1)$을 계산하면?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$x=4$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 항등식에 x=4를 대입해 계산함"
          }
        ],
        "condition": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$(x-1)(x^4+x^3+x^2+x+1)=x^5-1$에",
            "evidenceType": "IMPLIED",
            "justification": "x^5-1 인수분해 공식을 적용함"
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
    "rpmPrimaryRecordId": "H1-RPM-018"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.6,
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
    "content": "$x^2-5x+3=0$일 때, $x^3+\\dfrac{27}{x^3}$의 값은? [4.6점]",
    "choices": [
      "$70$",
      "$75$",
      "$80$",
      "$85$",
      "$90$"
    ],
    "answer": "③",
    "solution": "$x=0$은 방정식을 만족하지 않으므로 $x\\ne 0$이다. 양변을 $x$로 나누면 $x-5+\\dfrac{3}{x}=0 \\implies x+\\dfrac{3}{x}=5$이다.\n따라서 $x^3+\\dfrac{27}{x^3}=\\left(x+\\dfrac{3}{x}\\right)^3-3\\cdot x\\cdot\\dfrac{3}{x}\\left(x+\\dfrac{3}{x}\\right)=5^3-9\\cdot 5=125-45=80$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식 조건과 곱셈공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "양변 나눗셈과 세제곱의 합 공식으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 양변을 $x$로 나누어 $x+\\dfrac{3}{x}$의 값을 구한 뒤 세제곱의 합을 계산하는 문항이다.",
    "primaryMethod": "$x\\ne 0$이므로 양변을 $x$로 나누어 $x+\\dfrac{3}{x}=5$를 구하고 곱셈공식 변형에 대입한다.",
    "decisiveStep": "$5^3-3\\cdot 3\\cdot 5=125-45=80$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x\\ne 0$이므로 양변을 $x$로 나누어 $x+\\dfrac{3}{x}=5$를 구하고 곱셈공식 변형에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$x^2-5x+3=0$일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x^3+\\dfrac{27}{x^3}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "=\\left(x+\\dfrac{3}{x}\\right)^3-3\\cdot x\\cdot\\dfrac{3}{x}\\left(x+\\dfrac{3}{x}\\right)",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 변형 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "합",
            "src": "solution",
            "quote": "x+\\dfrac{3}{x}=5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "양변을 x로 나누어 합 x+3/x를 구함"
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 5.2,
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
    "content": "다항식 $3x^3+x^2-2x+5$를 $3x-2$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $Q(2)+R$의 값은? [5.2점]",
    "choices": [
      "$7$",
      "$8$",
      "$9$",
      "$10$",
      "$11$"
    ],
    "answer": "⑤",
    "solution": "$x-\\dfrac{2}{3}$에 대하여 조립제법을 이용하면\n$3x^3+x^2-2x+5=\\left(x-\\dfrac{2}{3}\\right)(3x^2+3x)+5=(3x-2)(x^2+x)+5$이다.\n따라서 몫은 $Q(x)=x^2+x$, 나머지는 $R=5$이므로 $Q(2)+R=(4+2)+5=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법의 몫 보정 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 계수 보정만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $1$이 아닌 일차식으로 나눌 때 조립제법의 몫을 보정해 몫과 나머지를 구하는 문항이다.",
    "primaryMethod": "$x-\\dfrac{2}{3}$에 대한 조립제법을 시행한 뒤 얻은 몫 $3x^2+3x$를 $3$으로 나눈다.",
    "decisiveStep": "$Q(x)=x^2+x$, $R=5$를 구해 $Q(2)+R=6+5=11$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$x-\\dfrac{2}{3}$에 대한 조립제법을 시행한 뒤 얻은 몫 $3x^2+3x$를 $3$으로 나눈다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $3x^3+x^2-2x+5$를 $3x-2$로"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$Q(2)+R$의 값은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법을 이용하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지를 $R$이라 할 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-005"
  },
  {
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 4.4,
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
      "수치대입법"
    ],
    "content": "등식 $(2x-1)^5=a_0+a_1x+a_2x^2+a_3x^3+a_4x^4+a_5x^5$이 $x$에 대한 항등식일 때, $a_1+a_3+a_5$의 값은? (단, $a_0$, $a_1$, $\\cdots$, $a_5$는 상수이다.) [4.4점]",
    "choices": [
      "$121$",
      "$122$",
      "$123$",
      "$244$",
      "$245$"
    ],
    "answer": "②",
    "solution": "양변에 $x=1$을 대입하면 $1^5=1=a_0+a_1+a_2+a_3+a_4+a_5$이고,\n$x=-1$을 대입하면 $(-3)^5=-243=a_0-a_1+a_2-a_3+a_4-a_5$이다.\n두 식을 변끼리 빼면 $2(a_1+a_3+a_5)=1-(-243)=244$이므로 $a_1+a_3+a_5=122$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "항등식 수치대입법 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "x=1, -1 대입으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식에 $x=1$과 $x=-1$을 대입해 홀수차 항의 계수 합만 분리해 구하는 문항이다.",
    "primaryMethod": "양변에 $x=1$과 $x=-1$을 대입한 두 식을 뺀 뒤 $2$로 나눈다.",
    "decisiveStep": "$\\dfrac{1-(-243)}{2}=122$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "양변에 $x=1$과 $x=-1$을 대입한 두 식을 뺀 뒤 $2$로 나눈다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "이 $x$에 대한 항등식일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a_1+a_3+a_5$의 값은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1과 x=-1을 대입한 식을 빼서 홀수차 계수 합을 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a_5$는 상수이다.)"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-008"
  },
  {
    "id": 6,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 5.2,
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
    "content": "다항식 $f(x)$를 $(x-2)^2$으로 나눈 나머지가 $4x-5$이고, $x+1$로 나눈 나머지가 $9$일 때, $f(x)$를 $(x-2)^2(x+1)$로 나눈 나머지를 $R(x)$라 하자. $R(1)$의 값은? [5.2점]",
    "choices": [
      "$-1$",
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": "③",
    "solution": "$R(x)$는 이차 이하의 다항식이고 $(x-2)^2$으로 나눈 나머지가 $4x-5$이므로\n$R(x)=a(x-2)^2+4x-5$로 놓을 수 있다.\n$f(-1)=R(-1)=9a-4-5=9a-9=9$에서 $9a=18 \\implies a=2$이다.\n따라서 $R(x)=2(x-2)^2+4x-5$이므로 $R(1)=2(1-2)^2+4\\cdot 1-5=2-1=1$이다.",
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
    "primaryMethod": "$R(x)=a(x-2)^2+4x-5$로 놓고 $R(-1)=9$로 $a$를 결정한다.",
    "decisiveStep": "$9a-9=9 \\implies a=2$에서 $R(1)=2(1-2)^2+4-5=1$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=a(x-2)^2+4x-5$로 놓고 $R(-1)=9$로 $a$를 결정한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $(x-2)^2$으로 나눈 나머지가"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$R(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$f(-1)=R(-1)=9a-4-5=9a-9=9$에서",
            "evidenceType": "IMPLIED",
            "justification": "x+1로 나눈 나머지가 f(-1)임을 적용함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나눈 나머지를 $R(x)$라 하자."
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
    "points": 4.4,
    "questionType": "객관식",
    "layoutTag": "stack",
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
      "제곱식"
    ],
    "content": "다음 중 다항식의 인수분해가 옳지 않은 것은? [4.4점]",
    "choices": [
      "$a^3+27b^3=(a+3b)(a^2-3ab+9b^2)$",
      "$x^3-3x^2+3x-1=(x-1)^3$",
      "$(x^2+2x)^2-2(x^2+2x)-3=(x+3)(x-1)(x+1)^2$",
      "$x^2-4y^2+4y-1=(x+2y-1)(x-2y-1)$",
      "$x^4+4x^2+16=(x^2+2x+4)(x^2-2x+4)$"
    ],
    "answer": "④",
    "solution": "① $a^3+(3b)^3=(a+3b)(a^2-3ab+9b^2)$ (옳음)\n② $(x-1)^3$ (옳음)\n③ $(x^2+2x-3)(x^2+2x+1)=(x+3)(x-1)(x+1)^2$ (옳음)\n④ $x^2-(4y^2-4y+1)=x^2-(2y-1)^2=(x+2y-1)(x-2y+1)$이다. 따라서 ④는 옳지 않다.\n⑤ $(x^2+4)^2-(2x)^2=(x^2+2x+4)(x^2-2x+4)$ (옳음)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해 공식 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 확인과 항 묶기 인수분해로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "치환·항 묶기·합차·복이차식 등 다섯 가지 인수분해 공식의 정오를 판별하는 문항이다.",
    "primaryMethod": "각 선택지의 좌변을 인수분해하거나 우변을 전개해 부호 오류를 찾는다.",
    "decisiveStep": "$x^2-4y^2+4y-1=x^2-(2y-1)^2=(x+2y-1)(x-2y+1)$이므로 ④번이 틀리다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "제곱식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "각 선택지의 좌변을 인수분해하거나 우변을 전개해 부호 오류를 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식의 인수분해가"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "다항식의 인수분해가"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$x^2-(4y^2-4y+1)=x^2-(2y-1)^2=(x+2y-1)(x-2y+1)$이다.",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식과 합차 공식을 결합해 인수분해함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "rpmPrimaryRecordId": "H1-RPM-015"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "$x$에 대한 삼차방정식 $x^3-(a+6)x^2+7ax-a^2=0$이 서로 다른 세 실근을 갖도록 하는 모든 자연수 $a$의 값의 합은? [3.7점]",
    "choices": [
      "$26$",
      "$31$",
      "$36$",
      "$40$",
      "$45$"
    ],
    "answer": "②",
    "solution": "$x=a$를 대입하면 $a^3-(a+6)a^2+7a^2-a^2=0$이므로 $x-a$를 인수로 갖는다.\n조립제법으로 인수분해하면 $(x-a)(x^2-6x+a)=0$이다.\n서로 다른 세 실근을 가지려면 $x^2-6x+a=0$이 $a$가 아닌 서로 다른 두 실근을 가져야 한다.\n(i) 판별식 $\\dfrac{D}{4}=9-a>0 \\implies a<9$\n(ii) $x=a$가 $x^2-6x+a=0$의 근이 아니어야 하므로 $a^2-6a+a=a(a-5)\\ne 0 \\implies a\\ne 0, 5$\n따라서 가능한 자연수 $a$는 $1, 2, 3, 4, 6, 7, 8$이고 그 합은 $1+2+3+4+6+7+8=31$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 서로 다른 세 실근 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 판별식·근 배제 조건으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수로 분해한 뒤 중근이 생기지 않도록 이차방정식의 판별식과 근 공유 배제 조건을 함께 적용하는 문항이다.",
    "primaryMethod": "$x=a$를 대입해 $(x-a)(x^2-6x+a)=0$으로 분해하고 $D/4>0$ 및 $a^2-6a+a\\ne 0$을 푼다.",
    "decisiveStep": "$a<9$ 중 $a\\ne 5$를 제외한 자연수 $a=1,2,3,4,6,7,8$의 합은 $31$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=a$를 대입해 $(x-a)(x^2-6x+a)=0$으로 분해하고 $D/4>0$ 및 $a^2-6a+a\\ne 0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "$x$에 대한 삼차방정식 $x^3-(a+6)x^2+7ax-a^2=0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 자연수 $a$의 값의 합은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면 $(x-a)(x^2-6x+a)=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=9-a>0",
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
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.9,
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
      "수의 계산"
    ],
    "content": "$\\sqrt{11\\times 13\\times 15\\times 17+16}$의 값은? [4.9점]",
    "choices": [
      "$191$",
      "$193$",
      "$195$",
      "$197$",
      "$199$"
    ],
    "answer": "①",
    "solution": "$x=14$라 놓으면\n$11\\times 13\\times 15\\times 17+16=(x-3)(x-1)(x+1)(x+3)+16=(x^2-9)(x^2-1)+16=x^4-10x^2+25=(x^2-5)^2$이다.\n$x^2-5=14^2-5=191>0$이므로 $\\sqrt{(x^2-5)^2}=191$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 완전제곱식을 이용한 수의 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식과 완전제곱식 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭적인 네 수의 곱과 상수의 합을 가운데 수로 치환해 완전제곱식으로 변형하는 문항이다.",
    "primaryMethod": "$x=14$로 치환해 $(x-3)(x-1)(x+1)(x+3)+16=(x^2-5)^2$으로 정리한다.",
    "decisiveStep": "$14^2-5=196-5=191$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$x=14$로 치환해 $(x-3)(x-1)(x+1)(x+3)+16=(x^2-5)^2$으로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$\\sqrt{11\\times 13\\times 15\\times 17+16}$의 값은?"
          }
        ],
        "goal": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=(x^2-5)^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "근호 안의 식을 완전제곱식으로 변형함"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x=14$라 놓으면",
            "evidenceType": "IMPLIED",
            "justification": "가운데 수 14를 x로 치환해 대칭 구조를 만듦"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "solution",
            "quote": "$\\sqrt{(x^2-5)^2}=191$이다.",
            "evidenceType": "IMPLIED",
            "justification": "양수 제곱근의 값을 자연수로 구함"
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
    "rpmPrimaryRecordId": "H1-RPM-018"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$일 때, $z^{430}+z^{432}$의 값은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$-1-i$",
      "$-1+i$",
      "$1-i$",
      "$1+i$",
      "$2i$"
    ],
    "answer": "④",
    "solution": "$z^2=\\dfrac{(1-i)^2}{2}=-i$, $z^4=-1$, $z^8=1$이다.\n$430=8\\times 53+6$, $432=8\\times 54$이므로\n$z^{430}=z^6=z^4\\cdot z^2=(-1)(-i)=i$, $z^{432}=1$이다.\n따라서 $z^{430}+z^{432}=1+i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 주기성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 계산과 8주기 적용으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$의 $8$주기 성질을 이용해 두 고차 거듭제곱의 합을 구하는 문항이다.",
    "primaryMethod": "$z^2=-i$, $z^4=-1$, $z^8=1$을 이용해 $z^{430}=z^6=i$, $z^{432}=1$을 구한다.",
    "decisiveStep": "$z^{430}+z^{432}=1+i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z^2=-i$, $z^4=-1$, $z^8=1$을 이용해 $z^{430}=z^6=i$, $z^{432}=1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1-i}{\\sqrt{2}}$일 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$z^{430}+z^{432}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$z^4=-1$, $z^8=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "z^8=1인 주기 8을 이용해 거듭제곱을 줄임"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.1,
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
    "content": "등식 $(2+i)z+(1-i)\\overline{z}=3+3i$를 만족시키는 복소수 $z$는? (단, $\\overline{z}$는 $z$의 켤레복소수이고 $i=\\sqrt{-1}$이다.) [4.1점]",
    "choices": [
      "$1+3i$",
      "$2+3i$",
      "$3-3i$",
      "$3+2i$",
      "$3+3i$"
    ],
    "answer": "⑤",
    "solution": "$z=a+bi$ ($a$, $b$는 실수)라 하면 $\\overline{z}=a-bi$이다.\n좌변에 대입하면 $(2+i)(a+bi)+(1-i)(a-bi)=(2a-b+a-b)+(a+2b-a-b)i=(3a-2b)+bi$이다.\n우변 $3+3i$와 같으므로 $b=3$, $3a-2b=3 \\implies 3a-6=3 \\implies a=3$이다.\n따라서 $z=3+3i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수가 서로 같을 조건을 적용하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 비교만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $z$와 $\\overline{z}$가 함께 포함된 등식에서 $z=a+bi$를 대입해 복소수 상등 조건으로 $z$를 구하는 문항이다.",
    "primaryMethod": "$z=a+bi$, $\\overline{z}=a-bi$ ($a, b$는 실수)를 대입하고 실수부분과 허수부분을 각각 비교한다.",
    "decisiveStep": "$3a-2b=3$, $b=3$을 풀어 $a=3$, $b=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$z=a+bi$, $\\overline{z}=a-bi$ ($a, b$는 실수)를 대입하고 실수부분과 허수부분을 각각 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $(2+i)z+(1-i)\\overline{z}=3+3i$를 만족시키는"
          }
        ],
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$는?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "우변 $3+3i$와 같으므로 $b=3$, $3a-2b=3",
            "evidenceType": "IMPLIED",
            "justification": "양변의 실수부분과 허수부분을 비교함"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "$\\overline{z}$는 $z$의 켤레복소수이고"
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "복소수 $z=(1+i)x^2-(5+6i)x+6+8i$에 대하여 $z^2$이 음의 실수가 되도록 하는 실수 $x$의 값을 $a$, 그때의 $z$의 허수부분을 $b$라 할 때, $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.5점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$z=(x^2-5x+6)+(x^2-6x+8)i=(x-2)(x-3)+(x-2)(x-4)i$이다.\n$z^2$이 음의 실수가 되려면 $z$가 순허수여야 하므로 실수부분은 $0$이고 허수부분은 $0$이 아니어야 한다.\n$(x-2)(x-3)=0$에서 $x=2$ 또는 $x=3$인데, $x=2$이면 허수부분도 $0$이 되므로 $a=3$이다.\n$x=3$일 때 $z$의 허수부분은 $b=(3-2)(3-4)=-1$이다.\n따라서 $a+b=3+(-1)=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 순허수 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수부·허수부 인수분해로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z^2$이 음의 실수일 조건이 $z$의 순허수 조건임을 이용해 실수 $x$와 허수부분을 구하는 문항이다.",
    "primaryMethod": "$z$를 실수부분과 허수부분으로 정리한 뒤 실수부분 $=0$, 허수부분 $\\ne 0$을 푼다.",
    "decisiveStep": "$(x-2)(x-3)=0$에서 허수부분 $(x-2)(x-4)\\ne 0$이므로 $a=3$, $b=-1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "서로 같은 복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$z$를 실수부분과 허수부분으로 정리한 뒤 실수부분 $=0$, 허수부분 $\\ne 0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=(1+i)x^2-(5+6i)x+6+8i$에 대하여"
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
            "term": "순허수",
            "src": "solution",
            "quote": "$z$가 순허수여야 하므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허수부분",
            "src": "stem",
            "quote": "그때의 $z$의 허수부분을 $b$라 할 때,"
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
    "rpmPrimaryRecordId": "H1-RPM-022"
  },
  {
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 4.3,
    "questionType": "객관식",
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
    "content": "이차방정식 $x^2+2(k-2)x+k^2+ak+4=0$이 실수 $k$의 값에 관계없이 항상 중근을 갖도록 하는 실수를 $a$, 이차방정식 $x^2-4x-2b=0$이 실근을 갖도록 하는 가장 작은 정수를 $b$라 할 때, $a+b$의 값은? [4.3점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "①",
    "solution": "첫째 방정식이 항상 중근을 가지므로 $\\dfrac{D_1}{4}=(k-2)^2-(k^2+ak+4)=(-4-a)k=0$이 $k$에 대한 항등식이다.\n따라서 $-4-a=0 \\implies a=-4$이다.\n둘째 방정식이 실근을 가지므로 $\\dfrac{D_2}{4}=(-2)^2-(-2b)=4+2b\\ge 0 \\implies b\\ge -2$이다.\n가장 작은 정수 $b$는 $-2$이므로 $a+b=-4+(-2)=-6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차방정식의 판별식 조건을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 항등식과 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 중근 조건과 실근 조건의 두 판별식을 결합해 상수의 합을 구하는 문항이다.",
    "primaryMethod": "첫 방정식의 판별식 $D_1/4=0$을 $k$에 대한 항등식으로 풀어 $a$를 구하고, 둘째 방정식의 $D_2/4\\ge 0$에서 최소 정수 $b$를 구한다.",
    "decisiveStep": "$a=-4$, $b=-2$를 구해 $a+b=-6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "첫 방정식의 판별식 $D_1/4=0$을 $k$에 대한 항등식으로 풀어 $a$를 구하고, 둘째 방정식의 $D_2/4\\ge 0$에서 최소 정수 $b$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+2(k-2)x+k^2+ak+4=0$이"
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
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D_1}{4}=(k-2)^2-(k^2+ak+4)=(-4-a)k=0$이",
            "evidenceType": "IMPLIED",
            "justification": "중근과 실근 조건에 각각 판별식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$k$에 대한 항등식이다.",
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.1,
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
    "category": "이차방정식과 이차함수 > 그래프와 근",
    "tags": [
      "이차방정식과 이차함수",
      "그래프와 근",
      "x축과의 교점"
    ],
    "content": "이차함수 $y=2x^2+ax-12$의 그래프가 $x$축과 서로 다른 두 점 $A(-2, 0)$, $B(b, 0)$에서 만날 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? [4.1점]",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "⑤",
    "solution": "이차방정식 $2x^2+ax-12=0$의 두 근이 $-2$, $b$이다.\n근과 계수의 관계에서 $(-2)\\cdot b=\\dfrac{-12}{2}=-6 \\implies b=3$이고,\n$-2+3=-\\dfrac{a}{2} \\implies a=-2$이다.\n따라서 $a+b=-2+3=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선 $x$절편과 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수 그래프와 $x$축의 두 교점 좌표를 근과 계수의 관계로 연결해 계수와 좌표를 구하는 문항이다.",
    "primaryMethod": "$2x^2+ax-12=0$의 두 근이 $-2$, $b$임을 이용해 두 근의 곱과 합을 구한다.",
    "decisiveStep": "$(-2)b=-6 \\implies b=3$, $-2+3=-\\dfrac{a}{2} \\implies a=-2$이므로 $a+b=1$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "그래프와 근",
      "l4": "x축과의 교점"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_GRAPH_RELATION_GEOMETRY",
      "why": "$2x^2+ax-12=0$의 두 근이 $-2$, $b$임을 이용해 두 근의 곱과 합을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=2x^2+ax-12$의 그래프가"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $(-2)\\cdot b=\\dfrac{-12}{2}=-6",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "서로 다른 두 점 $A(-2, 0)$, $B(b, 0)$에서 만날 때,",
            "evidenceType": "IMPLIED",
            "justification": "x축 교점의 x좌표가 이차방정식의 두 근임"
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
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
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
    "content": "$0$이 아닌 두 실수 $a$, $b$에 대하여 $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$일 때, 복소수 $\\sqrt{a}+\\sqrt{-b}+\\sqrt{-ab}+\\sqrt{\\dfrac{b}{a}}$의 허수부분은? (단, $i=\\sqrt{-1}$) [4.6점]",
    "choices": [
      "$\\sqrt{\\dfrac{b}{a}}$",
      "$\\sqrt{-\\dfrac{b}{a}}$",
      "$\\sqrt{-b}$",
      "$\\sqrt{-ab}$",
      "$\\sqrt{-b}+\\sqrt{-ab}$"
    ],
    "answer": "②",
    "solution": "$a\\ne 0$, $b\\ne 0$이고 $\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$이므로 $a>0$, $b<0$이다.\n따라서 $-b>0$, $-ab>0$, $\\dfrac{b}{a}<0$이다.\n그러므로 $\\sqrt{a}$, $\\sqrt{-b}$, $\\sqrt{-ab}$는 모두 양의 실수이고, $\\sqrt{\\dfrac{b}{a}}=\\sqrt{-\\dfrac{b}{a}}\\,i$는 순허수이다.\n따라서 주어진 복소수의 허수부분은 $\\sqrt{-\\dfrac{b}{a}}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "음수의 제곱근 부호 조건과 허수부분 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 판정과 근호 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "음수의 제곱근 나눗셈 조건으로부터 두 실수의 부호를 판정하고 복소수의 허수부분을 구하는 문항이다.",
    "primaryMethod": "$\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$에서 $a>0$, $b<0$을 판단해 네 항의 실수·허수 여부를 구분한다.",
    "decisiveStep": "$\\sqrt{a}$, $\\sqrt{-b}$, $\\sqrt{-ab}$는 모두 양의 실수이고 $\\sqrt{\\dfrac{b}{a}}=\\sqrt{-\\dfrac{b}{a}}\\,i$만 순허수이므로 허수부분은 $\\sqrt{-\\dfrac{b}{a}}$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "$\\dfrac{\\sqrt{a}}{\\sqrt{b}}=-\\sqrt{\\dfrac{a}{b}}$에서 $a>0$, $b<0$을 판단해 네 항의 실수·허수 여부를 구분한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $\\sqrt{a}+\\sqrt{-b}+\\sqrt{-ab}+\\sqrt{\\dfrac{b}{a}}$의"
          }
        ],
        "goal": [
          {
            "term": "허수부분",
            "src": "stem",
            "quote": "허수부분은?"
          }
        ],
        "method": [
          {
            "term": "허수단위",
            "src": "solution",
            "quote": "$\\sqrt{\\dfrac{b}{a}}=\\sqrt{-\\dfrac{b}{a}}\\,i$는 순허수이다.",
            "evidenceType": "IMPLIED",
            "justification": "음수의 제곱근을 허수단위 i를 사용해 실수부와 허수부로 분리함"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$0$이 아닌 두 실수 $a$, $b$에 대하여"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.7,
    "questionType": "객관식",
    "layoutTag": "stack",
    "wide": true,
    "variationType": "ADVANCED",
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
      "도형·함수 결합"
    ],
    "content": "이차함수 $y=4-x^2$의 그래프가 직선 $y=kx$ ($k>0$)와 서로 다른 두 점 $A$, $B$에서 만나고, 점 $A$에서 $x$축에 내린 수선의 발을 $A'$, 점 $B$에서 $x$축에 내린 수선의 발을 $B'$이라 하자. 두 삼각형 $OAA'$과 $OBB'$의 넓이의 비가 $1:4$가 되도록 하는 양수 $k$의 값은? (단, 점 $A$의 $x$좌표는 점 $B$의 $x$좌표보다 크고, $O$는 원점이다.) [4.7점]",
    "choices": [
      "$\\sqrt{2}$",
      "$\\sqrt{3}$",
      "$2$",
      "$\\sqrt{5}$",
      "$\\sqrt{6}$"
    ],
    "answer": "①",
    "solution": "직선 $y=kx$ ($k>0$)가 원점을 지나므로 점 $A$는 제1사분면, 점 $B$는 제3사분면에 있다.\n두 직각삼각형 $OAA'$과 $OBB'$은 닮음이고 넓이의 비가 $1:4$이므로 닮음비는 $1:2$이다.\n따라서 점 $A$의 $x$좌표를 $t$ ($t>0$)라 하면 점 $B$의 $x$좌표는 $-2t$이다.\n$4-x^2=kx \\implies x^2+kx-4=0$의 두 근이 $t$, $-2t$이므로 근과 계수의 관계에 의해\n$t\\cdot(-2t)=-4 \\implies t^2=2 \\implies t=\\sqrt{2}$이고,\n$t+(-2t)=-t=-k \\implies k=t=\\sqrt{2}$이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "직각삼각형의 닮음비와 근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 원점을 지나는 직선의 두 교점이 만드는 닮은 두 직각삼각형의 넓이 비로부터 직선의 기울기를 구하는 문항이다.",
    "primaryMethod": "넓이 비 $1:4$에서 닮음비 $1:2$를 얻어 두 교점의 $x$좌표를 $t$, $-2t$ ($t>0$)로 두고 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$x^2+kx-4=0$의 두 근이 $t$, $-2t$이므로 $-2t^2=-4 \\implies t=\\sqrt{2}$이고 $k=t=\\sqrt{2}$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "도형·함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "넓이 비 $1:4$에서 닮음비 $1:2$를 얻어 두 교점의 $x$좌표를 $t$, $-2t$ ($t>0$)로 두고 근과 계수의 관계를 쓴다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직각삼각형",
            "src": "solution",
            "quote": "두 직각삼각형 $OAA'$과 $OBB'$은 닮음이고",
            "evidenceType": "NAMED"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "양수 $k$의 값은?"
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
            "term": "비",
            "src": "stem",
            "quote": "넓이의 비가 $1:4$가 되도록 하는"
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
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "$x$의 값의 범위가 $1\\le x\\le k$일 때, 이차함수 $y=-2x^2-4x+k+5$의 최솟값이 $-9$이다. 이 범위에서 이 이차함수의 최댓값은? [4.6점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "범위가 $1\\le x\\le k$이므로 $k\\ge1$이다.\n$f(x)=-2x^2-4x+k+5$라 하자.\n$f(x)=-2(x+1)^2+k+7$이다.\n$x\\ge1$에서는 $x$가 커질수록 $(x+1)^2$도 커지므로 $f(x)$는 감소한다.\n따라서 최솟값은 $x=k$에서, 최댓값은 $x=1$에서 나온다.\n최솟값 조건을 대입하면 $-2k^2-4k+k+5=-9$이다.\n$-2k^2-3k+14=0$이다.\n$2k^2+3k-14=0$이다.\n$(2k+7)(k-2)=0$이다.\n$k=-\\dfrac72$ 또는 $k=2$이다.\n$k\\ge1$이므로 $k=2$이다.\n따라서 최댓값은 $f(1)=-2-4+2+5=1$이므로 정답은 ②이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "제한 구간 이차함수의 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭축 위치 판별과 이차방정식 풀이로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭축이 구간 왼쪽에 있는 위로 볼록한 이차함수의 최솟값 조건으로 구간 끝점 $k$를 구한 뒤 최댓값을 구하는 문항이다.",
    "primaryMethod": "대칭축 $x=-1$이 $[1, k]$ 왼쪽이므로 $x=k$에서 최솟값 $-9$이 됨을 이용해 $k$를 구한다.",
    "decisiveStep": "$-2k^2-3k+5=-9 \\implies (2k+7)(k-2)=0$에서 $k\\ge1$이므로 $k=2$를 얻고 최댓값 $f(1)=1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "대칭축 $x=-1$이 $[1, k]$ 왼쪽이므로 $x=k$에서 최솟값 $-9$이 됨을 이용해 $k$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-2x^2-4x+k+5$의"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "이 이차함수의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=-2(x+1)^2+k+7$이다.",
            "evidenceType": "IMPLIED",
            "justification": "표준형으로 변형해 대칭축이 구간 왼쪽에 있음을 확인함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $-9$이다."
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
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
    "content": "$-2\\le x\\le 2$일 때, 이차함수 $f(x)=-x^2+2mx+m^2+2m$의 최솟값이 $-1$이 되도록 하는 정수 $m$의 값은? [4.9점]",
    "choices": [
      "$3$",
      "$2$",
      "$1$",
      "$-1$",
      "$-3$"
    ],
    "answer": "①",
    "solution": "$f(x)=-(x-m)^2+2m^2+2m$은 위로 볼록하므로 구간 $[-2, 2]$의 중점 $x=0$을 기준으로 최솟값의 위치가 나뉜다.\n(i) $m\\ge 0$일 때: $x=-2$에서 최솟값을 가지므로\n$f(-2)=-4-4m+m^2+2m=m^2-2m-4=-1 \\implies m^2-2m-3=(m-3)(m+1)=0$이다.\n$m\\ge 0$이므로 $m=3$이다.\n(ii) $m<0$일 때: $x=2$에서 최솟값을 가지므로\n$f(2)=-4+4m+m^2+2m=m^2+6m-4=-1 \\implies m^2+6m-3=0$인데, 이를 만족하는 정수 $m$은 없다.\n따라서 구하는 정수 $m$의 값은 $3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "축이 움직이는 이차함수의 제한 구간 최솟값 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "축의 위치 경우 나누기로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "위로 볼록한 이차함수의 대칭축 $x=m$과 구간 중점 $0$의 대소에 따라 최솟값 위치를 나누어 푸는 문항이다.",
    "primaryMethod": "$m\\ge 0$일 때 $f(-2)=-1$과 $m<0$일 때 $f(2)=-1$을 각각 풀어 정수 $m$을 찾는다.",
    "decisiveStep": "$m\\ge 0$에서 $m^2-2m-3=0 \\implies m=3$을 얻고, $m<0$에서는 정수해가 없음을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$m\\ge 0$일 때 $f(-2)=-1$과 $m<0$일 때 $f(2)=-1$을 각각 풀어 정수 $m$을 찾는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-x^2+2mx+m^2+2m$의"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "구간 $[-2, 2]$의 중점 $x=0$을 기준으로 최솟값의 위치가 나뉜다.",
            "evidenceType": "IMPLIED",
            "justification": "포물선의 대칭성을 이용해 구간 중점 기준으로 경우를 나눔"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $-1$이 되도록 하는"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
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
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "가로, 세로, 높이의 길이가 각각 $a$, $b$, $c$인 직육면체의 겉넓이가 $44$이고, 모든 모서리의 길이의 합이 $48$이다. 이 직육면체의 대각선의 길이를 구하는 풀이 과정과 답을 서술하시오. [4.5점]",
    "choices": [],
    "answer": "$10$",
    "solution": "겉넓이가 $44$이므로 $2(ab+bc+ca)=44$이고,\n모든 모서리의 길이의 합이 $48$이므로 $4(a+b+c)=48 \\implies a+b+c=12$이다.\n$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=12^2-44=144-44=100$이다.\n따라서 직육면체의 대각선의 길이는 $\\sqrt{a^2+b^2+c^2}=\\sqrt{100}=10$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형을 활용한 직육면체 대각선 길이 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "삼변수 제곱합 공식으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직육면체의 겉넓이와 모서리 길이의 합을 곱셈공식 변형에 적용해 대각선의 길이를 구하는 서술형 문항이다.",
    "primaryMethod": "$a+b+c=12$, $2(ab+bc+ca)=44$를 $(a+b+c)^2-2(ab+bc+ca)$에 대입한다.",
    "decisiveStep": "$a^2+b^2+c^2=144-44=100$에서 대각선의 길이 $\\sqrt{100}=10$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$a+b+c=12$, $2(ab+bc+ca)=44$를 $(a+b+c)^2-2(ab+bc+ca)$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 모서리의 길이의 합이 $48$이다."
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "solution",
            "quote": "$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=12^2-44=144-44=100$이다.",
            "evidenceType": "IMPLIED",
            "justification": "대각선 길이의 제곱인 세 변 제곱합을 구함"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$a^2+b^2+c^2=(a+b+c)^2-2(ab+bc+ca)=12^2-44=144-44=100$이다.",
            "evidenceType": "IMPLIED",
            "justification": "삼변수 합의 제곱 공식을 변형해 적용함"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "겉넓이가 $44$이고,",
            "evidenceType": "IMPLIED",
            "justification": "직육면체 겉넓이 관계식을 세움"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 5.5,
    "questionType": "서술형",
    "layoutTag": "stack",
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
    "content": "다항식 $x^4-3x^3-6x^2+3x+1$을 인수분해하면 $(x^2+ax-b)(x^2+cx+d)$로 나타낼 수 있다. $a+b+c+d$의 값을 구하고, 그 과정을 서술하시오. (단, $a$, $b$, $c$, $d$는 정수이다.) [5.5점]",
    "choices": [],
    "answer": "$-3$",
    "solution": "$x^4-3x^3-6x^2+3x+1=x^2\\left(x^2+\\dfrac{1}{x^2}-3\\left(x-\\dfrac{1}{x}\\right)-6\\right)$이다.\n$t=x-\\dfrac{1}{x}$라 하면 $x^2+\\dfrac{1}{x^2}=t^2+2$이므로\n$x^2(t^2-3t-4)=x^2(t-4)(t+1)=x\\left(x-\\dfrac{1}{x}-4\\right)\\cdot x\\left(x-\\dfrac{1}{x}+1\\right)=(x^2-4x-1)(x^2+x-1)$이다.\n따라서 $(a, b, c, d)=(-4, 1, 1, -1)$ (또는 $(1, 1, -4, -1)$)이고, 어느 경우든 $a+b+c+d=-4+1+1-1=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상반 사차다항식 인수분해 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "역수 치환과 이차식 인수분해로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "부호 교대 상반 사차식을 $x-\\dfrac{1}{x}$ 치환으로 두 이차식의 곱으로 인수분해하는 서술형 문항이다.",
    "primaryMethod": "$x^2$으로 묶은 뒤 $t=x-\\dfrac{1}{x}$로 치환해 $t^2-3t-4=(t-4)(t+1)$로 인수분해한다.",
    "decisiveStep": "$(x^2-4x-1)(x^2+x-1)$에서 $a=-4, b=1, c=1, d=-1$을 구해 합 $-3$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^2$으로 묶은 뒤 $t=x-\\dfrac{1}{x}$로 치환해 $t^2-3t-4=(t-4)(t+1)$로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4-3x^3-6x^2+3x+1$을"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+b+c+d$의 값을 구하고,"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x-\\dfrac{1}{x}$라 하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해하면 $(x^2+ax-b)(x^2+cx+d)$로"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
    "rpmPrimaryRecordId": "H1-RPM-017"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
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
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2-5x-k$의 그래프가 직선 $y=-x+2$보다 항상 위쪽에 있도록 하는 정수 $k$의 최댓값을 구하는 풀이 과정과 답을 서술하시오. [4점]",
    "choices": [],
    "answer": "$-7$",
    "solution": "모든 실수 $x$에 대하여 $x^2-5x-k>-x+2$, 즉 $x^2-4x-k-2>0$이 성립해야 한다.\n아래로 볼록한 이차함수가 항상 $x$축 위에 있어야 하므로 방정식 $x^2-4x-k-2=0$의 판별식\n$\\dfrac{D}{4}=(-2)^2-(-k-2)=k+6<0 \\implies k<-6$이다.\n따라서 정수 $k$의 최댓값은 $-7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 위치관계 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 부등식 풀이로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선이 직선보다 항상 위쪽에 있을 조건을 판별식 $D<0$으로 풀어 정수 최댓값을 구하는 서술형 문항이다.",
    "primaryMethod": "모든 실수 $x$에 대하여 $x^2-5x-k>-x+2$가 성립하도록 판별식 $D/4<0$을 세운다.",
    "decisiveStep": "$x^2-4x-k-2>0$에서 $D/4=k+6<0 \\implies k<-6$이므로 정수 $k$의 최댓값은 $-7$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "모든 실수 $x$에 대하여 $x^2-5x-k>-x+2$가 성립하도록 판별식 $D/4<0$을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-5x-k$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "정수 $k$의 최댓값을 구하는"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D}{4}=(-2)^2-(-k-2)=k+6<0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "부등식",
            "src": "solution",
            "quote": "모든 실수 $x$에 대하여 $x^2-5x-k>-x+2$,",
            "evidenceType": "IMPLIED",
            "justification": "그래프가 직선보다 항상 위쪽에 있다는 조건을 이차부등식으로 세움"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 6,
    "questionType": "서술형",
    "layoutTag": "stack",
    "wide": true,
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
    "content": "봉사동아리 학생들이 성금을 마련하기 위해 크로와플을 만들어 팔기로 하였다. 한 개당 $1200$원의 이익을 남기고 팔면 하루에 $40$개를 팔 수 있는데, 한 개당 이익금을 $100$원씩 줄일 때마다 하루에 $5$개씩 더 팔린다고 한다. 하루의 총 이익금이 최대일 때, 하루에 팔리는 크로와플의 개수를 구하고 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "$50$개",
    "solution": "한 개당 이익금을 $100x$원 줄이면 하루 판매량은 $(40+5x)$개이다.\n하루의 총 이익금을 $P(x)$라 하면\n$P(x)=(1200-100x)(40+5x)=500(12-x)(8+x)=-500(x^2-4x-96)=-500(x-2)^2+50000$이다.\n따라서 $x=2$일 때 하루의 총 이익금이 최대이고, 이때 하루에 팔리는 크로와플의 개수는 $40+5\\cdot 2=50$개이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최댓값을 활용한 실생활 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이익금 인하 횟수를 변수로 두고 이차함수의 최댓값에서 판매 개수를 구하는 서술형 문항이다.",
    "primaryMethod": "$100x$원 인하 시 판매량 $40+5x$개로 총 이익금 $P(x)=500(12-x)(8+x)$를 세운다.",
    "decisiveStep": "$P(x)=-500(x-2)^2+50000$에서 $x=2$일 때 최대이므로 판매량은 $40+10=50$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "$100x$원 인하 시 판매량 $40+5x$개로 총 이익금 $P(x)=500(12-x)(8+x)$를 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_제일고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "=-500(x-2)^2+50000$이다.",
            "evidenceType": "IMPLIED",
            "justification": "총 이익금을 x에 대한 이차함수로 세움"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "하루의 총 이익금이 최대일 때,"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-500(x-2)^2+50000$이다.",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식으로 변형해 최대 이익 시점 x=2를 찾음"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "$P(x)=(1200-100x)(40+5x)",
            "evidenceType": "IMPLIED",
            "justification": "개당 이익금과 판매량의 곱으로 총 이익금을 구함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038"
  }
];
