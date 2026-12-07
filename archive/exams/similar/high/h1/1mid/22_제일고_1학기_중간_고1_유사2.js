/* 2022학년도 제일고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "22_제일고_1학기_중간_고1_유사2";
window.examDisplayTitle = "22_제일고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "22_제일고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/22_제일고_1학기_중간_고1_기출.js",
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
    "points": 4.1,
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
    "content": "다항식 $A$를 $x^2-2x+3$으로 나누었더니 몫이 $2x-3$이고 나머지가 $4x-1$이었다. 이때 다항식 $A$의 $x^2$의 계수와 $x$의 계수의 합은? [4.1점]",
    "choices": [
      "$9$",
      "$7$",
      "$5$",
      "$-5$",
      "$-9$"
    ],
    "answer": "①",
    "solution": "$A=(x^2-2x+3)(2x-3)+(4x-1)$\n$=2x^3-7x^2+12x-9+4x-1=2x^3-7x^2+16x-10$이다.\n따라서 $x^2$의 계수는 $-7$, $x$의 계수는 $16$이므로 합은 $-7+16=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 나눗셈 항등식 전개 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수 합 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 나눗셈 항등식으로 $A$를 구한 뒤 $x^2$과 $x$의 계수의 합을 구하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$A=(x^2-2x+3)(2x-3)+(4x-1)$을 전개해 $x^2$과 $x$의 계수를 더한다.",
    "decisiveStep": "$A=2x^3-7x^2+16x-10$에서 $-7+16=9$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "다항식을 일차식으로 나누기"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$A=(x^2-2x+3)(2x-3)+(4x-1)$을 전개해 $x^2$과 $x$의 계수를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $A$를 $x^2-2x+3$으로 나누었더니"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x^2$의 계수와 $x$의 계수의 합은?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "stem",
            "quote": "다항식 $A$를",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 관계식을 전개해 동류항 계수를 구함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지가 $4x-1$이었다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY"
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
    "content": "다음 중 다항식 $x^4+2x^3-x^2+2x+1$의 인수인 것은? [4.2점]",
    "choices": [
      "$x^2+x+1$",
      "$x^2-2x+1$",
      "$x^2-x+1$",
      "$x^2+2x+1$",
      "$x^2-3x+1$"
    ],
    "answer": "③",
    "solution": "$x^4+2x^3-x^2+2x+1=x^2\\left(x^2+\\dfrac{1}{x^2}+2\\left(x+\\dfrac{1}{x}\\right)-1\\right)$\n$=x^2\\left\\{\\left(x+\\dfrac{1}{x}\\right)^2+2\\left(x+\\dfrac{1}{x}\\right)-3\\right\\}=x^2\\left(x+\\dfrac{1}{x}+3\\right)\\left(x+\\dfrac{1}{x}-1\\right)$\n$=(x^2+3x+1)(x^2-x+1)$이다.\n따라서 인수인 것은 ③ $x^2-x+1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "상반식 형태의 사차다항식 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대칭 치환 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상반방정식 꼴 사차다항식을 $x^2$으로 묶어 $x+\\dfrac{1}{x}$로 치환해 이차식의 곱으로 인수분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2\\left\\{\\left(x+\\dfrac{1}{x}\\right)^2+2\\left(x+\\dfrac{1}{x}\\right)-3\\right\\}$으로 변형해 인수분해한다.",
    "decisiveStep": "$(x^2+3x+1)(x^2-x+1)$을 얻어 선지에서 $x^2-x+1$을 찾는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x^2\\left\\{\\left(x+\\dfrac{1}{x}\\right)^2+2\\left(x+\\dfrac{1}{x}\\right)-3\\right\\}$으로 변형해 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $x^4+2x^3-x^2+2x+1$의"
          }
        ],
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수인 것은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "의 인수인 것은?",
            "evidenceType": "IMPLIED",
            "justification": "$x^2$으로 묶어 $x+\\frac{1}{x}$ 치환으로 인수분해함"
          }
        ],
        "condition": [
          {
            "term": "사차식",
            "src": "stem",
            "quote": "$x^4+2x^3-x^2+2x+1$의"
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
    "rpmPrimaryRecordId": "H1-RPM-014"
  },
  {
    "id": 3,
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 4.3,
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
    "content": "다음은 조립제법을 이용하여 $(3x^3-4x^2+7x-2)\\div(3x-1)$의 몫과 나머지를 구하는 과정이다. $3x^3-4x^2+7x-2=\\left(x-\\dfrac{1}{3}\\right)(3x^2-3x+6)+\\text{(마)}=(3x-1)\\times\\text{(라)}+\\text{(마)}$일 때, 빈칸 (가)~(마)에 알맞은 것으로 옳은 것은? [4.3점]\n\n$$\\begin{array}{r|rrrr}\\text{(가)}&3&\\text{(나)}&7&-2\\\\&&1&\\text{(다)}&2\\\\\\hline&3&-3&6&\\text{(마)}\\end{array}$$",
    "choices": [
      "(가) $-\\dfrac{1}{3}$",
      "(나) $4$",
      "(다) $1$",
      "(라) $3x^2-3x+6$",
      "(마) $0$"
    ],
    "answer": "⑤",
    "solution": "$3x-1=3\\left(x-\\dfrac{1}{3}\\right)$이므로 (가) $=\\dfrac{1}{3}$, (나) $=-4$이다.\n$3\\times\\dfrac{1}{3}=1$, $-4+1=-3$, (다) $=(-3)\\times\\dfrac{1}{3}=-1$, $7-1=6$, $6\\times\\dfrac{1}{3}=2$, (마) $=-2+2=0$이다.\n또한 몫 (라) $=\\dfrac{1}{3}(3x^2-3x+6)=x^2-x+2$이다.\n따라서 옳은 것은 ⑤ (마) $0$이다.",
    "questionPlan": {
      "status": "ENGINE_CAPABILITY_PENDING",
      "reason": "조립제법 표 안에 빈칸 (가), (나), (다), (마)가 배치된 도식 작도가 필요하다.",
      "constructionSpec": {
        "figureType": "synthetic_division_table",
        "divisorLabel": "(가)",
        "row1Coefficients": [
          "3",
          "(나)",
          "7",
          "-2"
        ],
        "row2Products": [
          "",
          "1",
          "(다)",
          "2"
        ],
        "row3Results": [
          "3",
          "-3",
          "6",
          "(마)"
        ],
        "style": "standard Korean synthetic division L-bracket layout"
      }
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 수치 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차항 계수가 $3$인 일차식으로 나눈 조립제법의 빈칸과 몫 변환을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "$3x-1=3\\left(x-\\dfrac{1}{3}\\right)$이므로 (가) $=\\dfrac{1}{3}$로 조립제법을 수행해 각 빈칸을 확인한다.",
    "decisiveStep": "(마)가 $0$임을 확인하고 몫 (라)는 $x^2-x+2$임을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$3x-1=3\\left(x-\\dfrac{1}{3}\\right)$이므로 (가) $=\\dfrac{1}{3}$로 조립제법을 수행해 각 빈칸을 확인한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "조립제법",
            "src": "stem",
            "quote": "다음은 조립제법을 이용하여"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "알맞은 것으로 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "조립제법",
            "src": "stem",
            "quote": "조립제법을 이용하여",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "의 몫과 나머지를 구하는 과정이다."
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
    "id": 4,
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 4.4,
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
    "content": "다음 중 옳지 않은 것은? [4.4점]",
    "choices": [
      "$(x+y)^3=x^3+3x^2y+3xy^2-y^3$",
      "$(x-y)(x^2+xy+y^2)=x^3-y^3$",
      "$(x+y+z)^2=x^2+y^2+z^2+2xy+2yz+2zx$",
      "$x^3+y^3=(x+y)^3-3xy(x+y)$",
      "$(x^2+xy+y^2)(x^2-xy+y^2)=x^4+x^2y^2+y^4$"
    ],
    "answer": "①",
    "solution": "$(x+y)^3=x^3+3x^2y+3xy^2+y^3$이므로 ①은 $+y^3$이 아닌 $-y^3$으로 적혀 옳지 않다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 판별 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대조만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다섯 개의 곱셈공식과 변형 공식 중 세제곱 전개식의 부호 오류를 찾는 문항이다.",
    "level": "하",
    "primaryMethod": "$(x+y)^3$의 전개식에서 $y^3$항의 부호를 확인한다.",
    "decisiveStep": "$(x+y)^3=x^3+3x^2y+3xy^2+y^3$이므로 ①이 옳지 않음을 확인한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$(x+y)^3$의 전개식에서 $y^3$항의 부호를 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "으로 적혀 옳지 않다.",
            "evidenceType": "IMPLIED",
            "justification": "곱셈공식과 변형 공식을 대조해 부호 오류를 판별함"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "다음 중 옳지 않은 것은?"
          }
        ],
        "method": [
          {
            "term": "공식",
            "src": "solution",
            "quote": "으로 적혀 옳지 않다.",
            "evidenceType": "IMPLIED",
            "justification": "세제곱 합 전개 공식을 대조함"
          }
        ],
        "condition": [
          {
            "term": "부호",
            "src": "solution",
            "quote": "으로 적혀 옳지 않다.",
            "evidenceType": "IMPLIED",
            "justification": "마지막 항의 부호 오류를 확인함"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC"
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
    "standardUnitKey": "H15-SA-03",
    "subUnitKey": "H15-SA-03-FACTORIZATION",
    "conceptClusterKey": "H15-SA-03-FACTORIZATION",
    "category": "인수분해 > 인수분해 공식",
    "tags": [
      "인수분해",
      "인수분해 공식",
      "이차식"
    ],
    "content": "$x^2-xy-2y^2+2x+5y-3$의 인수로 알맞은 것은? [4.4점]",
    "choices": [
      "$x-y+1$",
      "$x+2y-3$",
      "$x-2y-3$",
      "$x+y+1$",
      "$x-2y+3$"
    ],
    "answer": "⑤",
    "solution": "$x$에 대하여 내림차순으로 정리하면\n$x^2+(-y+2)x-(2y^2-5y+3)=x^2+(-y+2)x-(2y-3)(y-1)$\n$=(x+y-1)(x-2y+3)$이다.\n따라서 인수로 알맞은 것은 ⑤ $x-2y+3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 이차식의 내림차순 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "내림차순 정리와 교차곱 인수분해만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식을 한 문자에 대해 내림차순으로 정리해 두 일차식의 곱으로 인수분해하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x$에 대하여 내림차순으로 정리하고 상수항(y식)을 먼저 인수분해한 뒤 $x$자 교차곱을 적용한다.",
    "decisiveStep": "$(x+y-1)(x-2y+3)$으로 인수분해해 ⑤ $x-2y+3$을 찾는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$x$에 대하여 내림차순으로 정리하고 상수항(y식)을 먼저 인수분해한 뒤 $x$자 교차곱을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "$x^2-xy-2y^2+2x+5y-3$의"
          }
        ],
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "인수로 알맞은 것은?"
          }
        ],
        "method": [
          {
            "term": "내림차순",
            "src": "solution",
            "quote": "$x$에 대하여 내림차순으로 정리하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "정리하면",
            "evidenceType": "IMPLIED",
            "justification": "상수항의 y에 대한 이차식을 먼저 인수분해함"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "방정식 $x^3=1$의 한 허근을 $u$라 할 때, <보기>에서 옳은 것만을 있는 대로 고른 것은? (단, $\\overline{u}$는 $u$의 켤레복소수이다.) [4.5점]\n<보기>\nㄱ. $u^2+u+1=0$\nㄴ. $\\dfrac{1}{u}=u^2$\nㄷ. $\\dfrac{1}{u+1}+\\dfrac{1}{\\overline{u}+1}=-1$",
    "choices": [
      "ㄱ",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "②",
    "solution": "$x^3-1=(x-1)(x^2+x+1)=0$이므로 $u, \\overline{u}$는 $x^2+x+1=0$의 두 허근이다.\nㄱ. $u^2+u+1=0$ (참)\nㄴ. $u^3=1$이므로 $\\dfrac{1}{u}=u^2$ (참)\nㄷ. $\\dfrac{1}{u+1}+\\dfrac{1}{\\overline{u}+1}=\\dfrac{2+(u+\\overline{u})}{1+(u+\\overline{u})+u\\overline{u}}=\\dfrac{2-1}{1-1+1}=1\\neq -1$ (거짓)\n따라서 옳은 것은 ㄱ, ㄴ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근 $u$의 성질 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=1$의 허근 $u$의 성질과 분수식 값을 판별하는 <보기> 문항이다.",
    "level": "중",
    "primaryMethod": "$u^2+u+1=0$, $u^3=1$, $u+\\overline{u}=-1$, $u\\overline{u}=1$을 이용해 ㄱ, ㄴ, ㄷ을 검증한다.",
    "decisiveStep": "ㄷ이 $\\dfrac{2-1}{1-1+1}=1\\neq -1$임을 확인해 ㄱ, ㄴ만 옳음을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$u^2+u+1=0$, $u^3=1$, $u+\\overline{u}=-1$, $u\\overline{u}=1$을 이용해 ㄱ, ㄴ, ㄷ을 검증한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "방정식",
            "src": "stem",
            "quote": "방정식 $x^3=1$의 한 허근을 $u$라 할 때,"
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
            "src": "stem",
            "quote": "의 켤레복소수이다.)",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $u$라 할 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 4.6,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "$x$에 대한 삼차방정식 $x^3-(a+1)x^2+(2a+1)x-a^2-a=0$의 서로 다른 실근의 개수를 $f(a)$라 할 때, $f(-2)+f(-1)+f(0)+f(1)+f(2)$의 값은? [4.6점]",
    "choices": [
      "$9$",
      "$8$",
      "$7$",
      "$6$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$x=a$를 대입하면 $a^3-(a+1)a^2+(2a+1)a-a^2-a=0$이므로\n$(x-a)(x^2-x+a+1)=0$으로 인수분해된다.\n$x=a$를 $x^2-x+a+1=0$에 대입하면 $a^2+1\\neq 0$이므로 $x=a$와 중복되는 근은 없다.\n이차방정식 $x^2-x+a+1=0$의 판별식은 $D=1-4(a+1)=-4a-3$이다.\n$a=-2, -1$일 때 $D>0$이므로 $f(-2)=f(-1)=3$,\n$a=0, 1, 2$일 때 $D<0$이므로 $f(0)=f(1)=f(2)=1$이다.\n따라서 $f(-2)+f(-1)+f(0)+f(1)+f(2)=3+3+1+1+1=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 실근 개수 함수를 판별식으로 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 판별식 부호 판정만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수정리로 분해한 뒤 $a$의 값에 따라 이차방정식의 실근 개수를 판별식으로 세는 문항이다.",
    "level": "중",
    "primaryMethod": "$(x-a)(x^2-x+a+1)=0$으로 인수분해하고 $x=a$가 이차식의 근이 아님을 확인한 뒤 판별식 $D=-4a-3$의 부호를 본다.",
    "decisiveStep": "$a=-2, -1$일 때 $f(a)=3$, $a=0, 1, 2$일 때 $f(a)=1$이므로 합 $9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$(x-a)(x^2-x+a+1)=0$으로 인수분해하고 $x=a$가 이차식의 근이 아님을 확인한 뒤 판별식 $D=-4a-3$의 부호를 본다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [
      "COND_REAL_ROOTS"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "$x$에 대한 삼차방정식 $x^3-(a+1)x^2+(2a+1)x-a^2-a=0$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$f(-2)+f(-1)+f(0)+f(1)+f(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "의 판별식은 $D=1-4(a+1)=-4a-3$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수를 $f(a)$라 할 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039"
  },
  {
    "id": 8,
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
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
    "content": "두 이차다항식 $P(x)$, $Q(x)$가 다음 조건을 만족시킨다.\n(가) 모든 실수 $x$에 대하여 $P(x)+Q(x)=0$\n(나) $P(x)Q(x)$는 $x^2-9$로 나누어떨어진다.\n$P(0)=9$일 때, $Q(4)$의 값은? [4.7점]",
    "choices": [
      "$-7$",
      "$5$",
      "$7$",
      "$9$",
      "$11$"
    ],
    "answer": "③",
    "solution": "(가)에서 $Q(x)=-P(x)$이므로 (나)의 $P(x)Q(x)=-\\{P(x)\\}^2$이 $x^2-9=(x-3)(x+3)$으로 나누어떨어진다.\n따라서 $P(3)=0$, $P(-3)=0$이고 $P(x)$는 이차다항식이므로 $P(x)=a(x^2-9)$ ($a\\neq 0$)이다.\n$P(0)=-9a=9 \\implies a=-1$이므로 $P(x)=-x^2+9$, $Q(x)=x^2-9$이다.\n그러므로 $Q(4)=4^2-9=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 인수정리와 항등 조건을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 확정과 함숫값 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차다항식의 항등 조건 $P+Q=0$과 나눗셈 조건으로 $P(x), Q(x)$를 유일하게 결정하는 문항이다.",
    "level": "중",
    "primaryMethod": "$Q(x)=-P(x)$이므로 $-\\{P(x)\\}^2$이 $x^2-9$로 나누어떨어져 $P(x)$가 $x^2-9$를 인수로 가짐을 보인다.",
    "decisiveStep": "$P(x)=a(x^2-9)$에 $P(0)=9$를 대입해 $a=-1$, $Q(4)=4^2-9=7$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$Q(x)=-P(x)$이므로 $-\\{P(x)\\}^2$이 $x^2-9$로 나누어떨어져 $P(x)$가 $x^2-9$를 인수로 가짐을 보인다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 이차다항식 $P(x)$, $Q(x)$가 다음 조건을 만족시킨다."
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$Q(4)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "이므로 $P(x)=a(x^2-9)$",
            "evidenceType": "IMPLIED",
            "justification": "$\\{P(x)\\}^2$이 $x^2-9$의 배수이므로 $P(x)$가 $x^2-9$를 인수로 가짐을 이용함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "모든 실수 $x$에 대하여 $P(x)+Q(x)=0$"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM"
  },
  {
    "id": 9,
    "sourceQid": "9",
    "sourceQuestionNo": "9",
    "displayNo": "9",
    "sourceOrdinal": 9,
    "points": 4.8,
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
    "content": "다항식 $1+x+2x^2+3x^3+\\cdots+9x^9$을 $x-1$로 나누었을 때의 몫을 $Q(x)$라 하자. $Q(x)$를 $x+1$로 나누었을 때의 나머지는? [4.8점]",
    "choices": [
      "$15$",
      "$20$",
      "$25$",
      "$30$",
      "$35$"
    ],
    "answer": "③",
    "solution": "$P(x)=1+x+2x^2+\\cdots+9x^9=(x-1)Q(x)+R$이라 하자.\n$x=1$을 대입하면 $R=P(1)=1+(1+2+\\cdots+9)=1+45=46$이다.\n$x=-1$을 대입하면 $P(-1)=1+(-1+2-3+4-5+6-7+8-9)=1-5=-4$이므로\n$-4=-2Q(-1)+46 \\implies 2Q(-1)=50 \\implies Q(-1)=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식에 수치대입법으로 몫의 나머지를 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=1, -1$ 대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리를 이용해 $R=P(1)$을 먼저 구하고 $x=-1$을 대입해 몫의 나머지 $Q(-1)$을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(x)=(x-1)Q(x)+P(1)$에 $x=-1$을 대입해 $Q(-1)$을 구한다.",
    "decisiveStep": "$P(1)=46$, $P(-1)=-4$를 구해 $-4=-2Q(-1)+46 \\implies Q(-1)=25$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$P(x)=(x-1)Q(x)+P(1)$에 $x=-1$을 대입해 $Q(-1)$을 구한다."
    },
    "crossConceptKeys": [
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $1+x+2x^2+3x^3+\\cdots+9x^9$을"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "항등식에 $x=1$과 $x=-1$을 차례로 대입해 $Q(-1)$을 구함"
          }
        ],
        "condition": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "몫을 $Q(x)$라 하자."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_NESTED_DIVISION"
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
      "실수부·허수부"
    ],
    "content": "다음 중 옳은 것은? (단, $i=\\sqrt{-1}$) [4.2점]",
    "choices": [
      "$\\dfrac{1}{3+i}$의 허수부분은 $\\dfrac{1}{10}i$이다.",
      "$a$, $b$가 실수일 때 $a=0$이면 $a+bi$는 순허수이다.",
      "$\\sqrt{-2}\\sqrt{-8}=4$이다.",
      "$\\dfrac{\\sqrt{8}}{\\sqrt{-2}}=2i$이다.",
      "$(1-i)^2=-2i$이다."
    ],
    "answer": "⑤",
    "solution": "① $\\dfrac{1}{3+i}=\\dfrac{3-i}{10}$의 허수부분은 $-\\dfrac{1}{10}$이다. (거짓)\n② $b=0$이면 $0$이므로 순허수가 아니다. (거짓)\n③ $\\sqrt{-2}\\sqrt{-8}=-\\sqrt{16}=-4$이다. (거짓)\n④ $\\dfrac{\\sqrt{8}}{\\sqrt{-2}}=-\\sqrt{\\dfrac{8}{-2}}=-2i$이다. (거짓)\n⑤ $(1-i)^2=1-2i+i^2=-2i$이다. (참)",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 음수의 제곱근 개념 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "정의와 계산 규칙 대조만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 허수부분, 순허수 조건, 음수의 제곱근 계산 규칙을 판별하는 문항이다.",
    "level": "하",
    "primaryMethod": "각 선지의 복소수 정의와 음수 제곱근 부호 규칙을 확인한다.",
    "decisiveStep": "$(1-i)^2=1-2i+i^2=-2i$만 참임을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 뜻",
      "l4": "실수부·허수부"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "각 선지의 복소수 정의와 음수 제곱근 부호 규칙을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "solution",
            "quote": "의 허수부분은",
            "evidenceType": "IMPLIED",
            "justification": "복소수의 실수부분·허수부분과 음수의 제곱근 규칙을 판별함"
          }
        ],
        "goal": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "다음 중 옳은 것은?"
          }
        ],
        "method": [
          {
            "term": "허수부분",
            "src": "solution",
            "quote": "의 허수부분은 $-\\dfrac{1}{10}$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "순허수가 아니다."
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION"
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
    "standardUnitKey": "H15-SA-04",
    "subUnitKey": "H15-SA-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H15-SA-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "복소수 조건"
    ],
    "content": "$x=\\dfrac{1-\\sqrt{3}i}{2}$일 때, $3x^3-2x^2+4x+1$의 값은? (단, $i=\\sqrt{-1}$) [4.7점]",
    "choices": [
      "$-1-\\sqrt{3}i$",
      "$-1+\\sqrt{3}i$",
      "$1+\\sqrt{3}i$",
      "$1-\\sqrt{3}i$",
      "$2-\\sqrt{3}i$"
    ],
    "answer": "④",
    "solution": "$2x-1=-\\sqrt{3}i$의 양변을 제곱하면 $4x^2-4x+1=-3 \\implies x^2-x+1=0$이다.\n양변에 $x+1$을 곱하면 $x^3+1=0 \\implies x^3=-1$이다.\n따라서 $3x^3-2x^2+4x+1=3(-1)-2(x-1)+4x+1=2x=1-\\sqrt{3}i$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 근의 이차방정식을 이용한 고차식 값 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "제곱 소거와 차수 축소만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 복소수 $x$가 만족시키는 이차방정식 $x^2-x+1=0$을 구해 고차식의 차수를 낮추는 문항이다.",
    "level": "중",
    "primaryMethod": "$2x-1=-\\sqrt{3}i$를 제곱해 $x^2-x+1=0$과 $x^3=-1$을 얻고 식을 일차식으로 줄인다.",
    "decisiveStep": "$3x^3-2x^2+4x+1=2x=1-\\sqrt{3}i$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "복소수 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_REAL_IMAG_CONSTRAINT",
      "why": "$2x-1=-\\sqrt{3}i$를 제곱해 $x^2-x+1=0$과 $x^3=-1$을 얻고 식을 일차식으로 줄인다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$x=\\dfrac{1-\\sqrt{3}i}{2}$일 때,"
          }
        ],
        "goal": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "$3x^3-2x^2+4x+1$의 값은?"
          }
        ],
        "method": [
          {
            "term": "이차방정식",
            "src": "solution",
            "quote": "양변을 제곱하면 $4x^2-4x+1=-3 \\implies x^2-x+1=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "허수를 단독으로 남긴 뒤 제곱해 이차방정식을 유도함"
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
    "hold": ""
  },
  {
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.4,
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
    "content": "$0$이 아닌 복소수 $z$에 대하여 다음 <보기> 중 항상 실수인 것만을 있는 대로 고른 것은? (단, $\\overline{z}$는 $z$의 켤레복소수이다.) [4.4점]\n<보기>\nㄱ. $z+\\overline{z}$   ㄴ. $z-\\overline{z}$   ㄷ. $(z-\\overline{z})i$\nㄹ. $\\dfrac{z}{\\overline{z}}$   ㅁ. $z^3+\\overline{z}^3$",
    "choices": [
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄷ, ㅁ",
      "ㄴ, ㄷ, ㅁ",
      "ㄱ, ㄹ, ㅁ"
    ],
    "answer": "③",
    "solution": "$z=a+bi$ ($a, b$는 실수)라 하자.\nㄱ. $z+\\overline{z}=2a$ (항상 실수)\nㄴ. $z-\\overline{z}=2bi$ ($b\\neq 0$이면 순허수)\nㄷ. $(z-\\overline{z})i=2bi\\cdot i=-2b$ (항상 실수)\nㄹ. $z=1+i$일 때 $\\dfrac{1+i}{1-i}=i$ (허수 가능)\nㅁ. $\\overline{z^3+\\overline{z}^3}=\\overline{z}^3+z^3$ (항상 실수)\n따라서 항상 실수인 것은 ㄱ, ㄷ, ㅁ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수와 켤레복소수의 실수 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$a+bi$ 대입과 켤레 성질 확인만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수와 켤레복소수로 이루어진 5개 식 중 항상 실수인 것만 골라내는 문항이다.",
    "level": "중",
    "primaryMethod": "켤레복소수를 취해 원래 식과 같아지는지 확인한다.",
    "decisiveStep": "ㄱ, ㄷ, ㅁ은 항상 실수이고 ㄴ, ㄹ은 허수가 될 수 있음을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "켤레복소수를 취해 원래 식과 같아지는지 확인한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$0$이 아닌 복소수 $z$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "항상 실수인 것만을 있는 대로 고른 것은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "는 $z$의 켤레복소수이다.)",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "판정",
            "src": "stem",
            "quote": "있는 대로 고른 것은?"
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
    "id": 13,
    "sourceQid": "13",
    "sourceQuestionNo": "13",
    "displayNo": "13",
    "sourceOrdinal": 13,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "$f(x)=x^2-5x+8$일 때, 이차방정식 $f(3x-2)=0$의 두 근의 합은? [3.7점]",
    "choices": [
      "$-3$",
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": "④",
    "solution": "$f(x)=0$의 두 근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의해 $\\alpha+\\beta=5$이다.\n$f(3x-2)=0$의 두 근은 $3x-2=\\alpha$ 또는 $3x-2=\\beta$에서 $x=\\dfrac{\\alpha+2}{3}, \\dfrac{\\beta+2}{3}$이다.\n따라서 두 근의 합은 $\\dfrac{\\alpha+\\beta+4}{3}=\\dfrac{5+4}{3}=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "합성 이차방정식의 두 근의 합을 구하는 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 치환과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$f(x)=0$의 두 근 $\\alpha, \\beta$로부터 $f(3x-2)=0$의 두 근의 합을 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$3x-2=\\alpha, \\beta$에서 두 근을 $\\dfrac{\\alpha+2}{3}, \\dfrac{\\beta+2}{3}$으로 나타내고 $\\alpha+\\beta=5$를 대입한다.",
    "decisiveStep": "$\\dfrac{\\alpha+\\beta+4}{3}=\\dfrac{5+4}{3}=3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$3x-2=\\alpha, \\beta$에서 두 근을 $\\dfrac{\\alpha+2}{3}, \\dfrac{\\beta+2}{3}$으로 나타내고 $\\alpha+\\beta=5$를 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $f(3x-2)=0$의"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "두 근의 합은?"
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
            "term": "이차함수",
            "src": "stem",
            "quote": "$f(x)=x^2-5x+8$일 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "이차식 $3x^2-6x+5$를 복소수의 범위에서 인수분해하면? [3.8점]",
    "choices": [
      "$3\\left(x+\\dfrac{3+\\sqrt{6}i}{3}\\right)\\left(x+\\dfrac{3-\\sqrt{6}i}{3}\\right)$",
      "$\\left(x-\\dfrac{3+\\sqrt{6}i}{3}\\right)\\left(x-\\dfrac{3-\\sqrt{6}i}{3}\\right)$",
      "$3\\left(x-\\dfrac{3+\\sqrt{6}i}{3}\\right)\\left(x+\\dfrac{3-\\sqrt{6}i}{3}\\right)$",
      "$3\\left(x-\\dfrac{3+\\sqrt{15}i}{3}\\right)\\left(x-\\dfrac{3-\\sqrt{15}i}{3}\\right)$",
      "$3\\left(x-\\dfrac{3+\\sqrt{6}i}{3}\\right)\\left(x-\\dfrac{3-\\sqrt{6}i}{3}\\right)$"
    ],
    "answer": "⑤",
    "solution": "$3x^2-6x+5=0$의 근은 근의 공식에 의해 $x=\\dfrac{3\\pm\\sqrt{9-15}}{3}=\\dfrac{3\\pm\\sqrt{6}i}{3}$이다.\n따라서 복소수 범위에서 인수분해하면\n$3\\left(x-\\dfrac{3+\\sqrt{6}i}{3}\\right)\\left(x-\\dfrac{3-\\sqrt{6}i}{3}\\right)$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차식의 복소수 범위 인수분해 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근의 공식 적용만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 허근을 근의 공식으로 구해 복소수 범위에서 인수분해하는 문항이다.",
    "level": "하",
    "primaryMethod": "$3x^2-6x+5=0$의 두 근 $\\dfrac{3\\pm\\sqrt{6}i}{3}$을 구해 $3(x-\\alpha)(x-\\beta)$ 꼴로 쓴다.",
    "decisiveStep": "최고차항 계수 $3$과 부호에 유의해 $3\\left(x-\\dfrac{3+\\sqrt{6}i}{3}\\right)\\left(x-\\dfrac{3-\\sqrt{6}i}{3}\\right)$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "$3x^2-6x+5=0$의 두 근 $\\dfrac{3\\pm\\sqrt{6}i}{3}$을 구해 $3(x-\\alpha)(x-\\beta)$ 꼴로 쓴다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "이차식 $3x^2-6x+5$를"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "복소수의 범위에서 인수분해하면?"
          }
        ],
        "method": [
          {
            "term": "근의공식",
            "src": "solution",
            "quote": "근의 공식에 의해",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수의 범위에서"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION"
  },
  {
    "id": 15,
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "이차방정식 $x^2-3x+5=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2-4\\alpha+7}+\\dfrac{1}{\\beta^2-4\\beta+7}$의 값은? [4.5점]",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": "④",
    "solution": "$\\alpha, \\beta$가 $x^2-3x+5=0$의 근이므로 $\\alpha^2-3\\alpha+5=0$, $\\beta^2-3\\beta+5=0$이고 $\\alpha+\\beta=3, \\alpha\\beta=5$이다.\n따라서 $\\alpha^2-4\\alpha+7=(\\alpha^2-3\\alpha+5)-\\alpha+2=2-\\alpha$, 마찬가지로 $\\beta^2-4\\beta+7=2-\\beta$이다.\n그러므로 $\\dfrac{1}{2-\\alpha}+\\dfrac{1}{2-\\beta}=\\dfrac{4-(\\alpha+\\beta)}{4-2(\\alpha+\\beta)+\\alpha\\beta}=\\dfrac{4-3}{4-6+5}=\\dfrac{1}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 근의 대입과 차수 축소를 이용한 분수식 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 축소와 통분만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 근 관계식 $\\alpha^2-3\\alpha+5=0$을 이용해 이차 분모를 일차식으로 낮춘 뒤 통분하는 문항이다.",
    "level": "중",
    "primaryMethod": "$\\alpha^2-4\\alpha+7=2-\\alpha$로 차수를 낮춘 후 $\\dfrac{1}{2-\\alpha}+\\dfrac{1}{2-\\beta}$를 통분한다.",
    "decisiveStep": "$\\dfrac{4-(\\alpha+\\beta)}{4-2(\\alpha+\\beta)+\\alpha\\beta}=\\dfrac{4-3}{4-6+5}=\\dfrac{1}{3}$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$\\alpha^2-4\\alpha+7=2-\\alpha$로 차수를 낮춘 후 $\\dfrac{1}{2-\\alpha}+\\dfrac{1}{2-\\beta}$를 통분한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3x+5=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{1}{\\alpha^2-4\\alpha+7}+\\dfrac{1}{\\beta^2-4\\beta+7}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "이고 $\\alpha+\\beta=3, \\alpha\\beta=5$이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차 분모를 일차식으로 낮춘 뒤 근과 계수의 관계를 적용함"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "두 근을 $\\alpha$, $\\beta$라 할 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
  },
  {
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "grid",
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
    "content": "이차방정식 $x^2-(2k+1)x+2k+2=0$의 두 근의 차가 $2$일 때, 모든 실수 $k$의 값의 곱은? [4.3점]",
    "choices": [
      "$-\\dfrac{13}{4}$",
      "$-\\dfrac{11}{4}$",
      "$-\\dfrac{9}{4}$",
      "$\\dfrac{9}{4}$",
      "$\\dfrac{11}{4}$"
    ],
    "answer": "②",
    "solution": "두 근을 $\\alpha, \\beta$라 하면 근과 계수의 관계에 의해 $\\alpha+\\beta=2k+1$, $\\alpha\\beta=2k+2$이다.\n$(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta=(2k+1)^2-4(2k+2)=4$이므로\n$4k^2-4k-7=4 \\implies 4k^2-4k-11=0$이다.\n판별식 $D/4=4+44=48>0$이므로 두 근은 모두 실수이고, 모든 실수 $k$의 값의 곱은 $-\\dfrac{11}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 근의 차와 근과 계수의 관계를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형과 근과 계수의 관계만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 근의 차 조건을 $(\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$로 정리해 가능한 모든 $k$의 곱을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$(2k+1)^2-4(2k+2)=4$를 정리해 $k$에 대한 이차방정식을 만든다.",
    "decisiveStep": "$4k^2-4k-11=0$이 서로 다른 두 실근을 가짐을 확인하고 곱 $-\\dfrac{11}{4}$를 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근의 합·곱"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE",
      "why": "$(2k+1)^2-4(2k+2)=4$를 정리해 $k$에 대한 이차방정식을 만든다."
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
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-(2k+1)x+2k+2=0$의"
          }
        ],
        "goal": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 곱은?"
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
            "term": "차",
            "src": "stem",
            "quote": "두 근의 차가 $2$일 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_SYMMETRIC_VALUE"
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
    "content": "$1\\le x\\le 3$에서 이차함수 $f(x)=x^2-2ax+4a-3$의 최솟값이 $-1$일 때, 모든 실수 $a$의 값의 합은? [5.2점]",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "②",
    "solution": "$f(x)=(x-a)^2-a^2+4a-3$이다.\n(i) $a<1$일 때, 최솟값은 $f(1)=2a-2=-1 \\implies a=\\dfrac{1}{2}$ ($<1$이므로 성립).\n(ii) $1\\le a\\le 3$일 때, 최솟값은 $f(a)=-a^2+4a-3=-1 \\implies a^2-4a+2=0 \\implies a=2\\pm\\sqrt{2}$ (모두 구간 $1\\le a\\le 3$ 밖이므로 성립하지 않음).\n(iii) $a>3$일 때, 최솟값은 $f(3)=6-2a=-1 \\implies a=\\dfrac{7}{2}$ ($>3$이므로 성립).\n따라서 모든 실수 $a$의 값의 합은 $\\dfrac{1}{2}+\\dfrac{7}{2}=4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "미지수 축에 따른 이차함수 구간 최솟값 경우분류 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "3구간 경우분류만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "축 $x=a$의 위치에 따라 구간 $[1, 3]$에서의 최솟값을 $3$가지 경우로 나누어 범위 내 실수 $a$를 가려내는 고난도 문항이다.",
    "level": "상",
    "primaryMethod": "$a<1$, $1\\le a\\le 3$, $a>3$으로 나누어 최솟값이 $-1$이 되는 $a$를 찾고 각 구간의 부등식 조건을 확인한다.",
    "decisiveStep": "$a=\\dfrac{1}{2}$과 $a=\\dfrac{7}{2}$만 각 구간 조건을 만족시켜 합 $4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$a<1$, $1\\le a\\le 3$, $a>3$으로 나누어 최솟값이 $-1$이 되는 $a$를 찾고 각 구간의 부등식 조건을 확인한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-2ax+4a-3$의"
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
            "term": "경우분류",
            "src": "solution",
            "quote": "일 때, 최솟값은 $f(1)=2a-2=-1",
            "evidenceType": "IMPLIED",
            "justification": "축 $x=a$의 위치에 따라 3개 구간으로 나누어 최솟값을 구함"
          }
        ],
        "condition": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "최솟값이 $-1$일 때,"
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
    "points": 5.2,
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
      "접선 조건"
    ],
    "content": "점 $(0, 5)$를 지나는 직선 $y=ax+b$가 이차함수 $f(x)=-x^2+2x+4$의 그래프와 한 점에서 접하고, 이차함수 $g(x)=x^2+4x+6$의 그래프와 서로 다른 두 점에서 만날 때, $a+b$의 값은? [5.2점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$9$"
    ],
    "answer": "④",
    "solution": "직선이 $(0, 5)$를 지나므로 $b=5$이다.\n$y=ax+5$가 $f(x)=-x^2+2x+4$와 접하므로 $x^2+(a-2)x+1=0$의 판별식 $D_1=(a-2)^2-4=0 \\implies a=0$ 또는 $a=4$이다.\n한편 $y=ax+5$가 $g(x)=x^2+4x+6$과 서로 다른 두 점에서 만나므로 $x^2+(4-a)x+1=0$의 판별식 $D_2=(4-a)^2-4>0$이어야 한다.\n$a=4$이면 $D_2=-4<0$이고, $a=0$이면 $D_2=12>0$이므로 $a=0$이다.\n따라서 $a+b=0+5=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 이차함수와 직선의 접선·교점 판별식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "두 판별식 조건 연립만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한 이차함수와의 접선 조건에서 두 후보를 구한 뒤 다른 이차함수와의 두 교점 조건으로 유일한 $a$를 가려내는 문항이다.",
    "level": "상",
    "primaryMethod": "$b=5$를 구하고 $f(x)$와의 접선 조건에서 $a=0, 4$를 얻은 뒤 $g(x)$와 두 점에서 만나는지 판별식으로 확인한다.",
    "decisiveStep": "$a=4$일 때 $D_2=-4<0$으로 탈락하고 $a=0$만 성립하므로 $a+b=5$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$b=5$를 구하고 $f(x)$와의 접선 조건에서 $a=0, 4$를 얻은 뒤 $g(x)$와 두 점에서 만나는지 판별식으로 확인한다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=ax+b$가"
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
            "quote": "판별식 $D_1=(a-2)^2-4=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "한 점에서 접하고,"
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
    "points": 3,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "삼차방정식 $x^3-2x^2+3x-4=0$의 세 근을 $\\alpha$, $\\beta$, $\\gamma$라 할 때, $\\dfrac{2}{\\alpha}$, $\\dfrac{2}{\\beta}$, $\\dfrac{2}{\\gamma}$를 세 근으로 하고 $x^3$의 계수가 $2$인 삼차방정식을 구하시오. [3점]",
    "choices": [],
    "answer": "$2x^3-3x^2+4x-4=0$",
    "solution": "구하는 삼차방정식의 한 근을 $y=\\dfrac{2}{x}$라 하면 $x=\\dfrac{2}{y}$이다.\n주어진 방정식에 대입하면 $\\left(\\dfrac{2}{y}\\right)^3-2\\left(\\dfrac{2}{y}\\right)^2+3\\left(\\dfrac{2}{y}\\right)-4=0$,\n즉 $\\dfrac{8}{y^3}-\\dfrac{8}{y^2}+\\dfrac{6}{y}-4=0$이다.\n양변에 $-\\dfrac{y^3}{2}$을 곱하여 정리하면 $2y^3-3y^2+4y-4=0$이다.\n따라서 구하는 삼차방정식은 $2x^3-3x^2+4x-4=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 근의 변환 공식 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환 대입과 식 정리만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 세 근 $\\alpha, \\beta, \\gamma$에 대해 $\\dfrac{2}{\\alpha}, \\dfrac{2}{\\beta}, \\dfrac{2}{\\gamma}$를 세 근으로 하는 방정식을 치환으로 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$y=\\dfrac{2}{x}$, 즉 $x=\\dfrac{2}{y}$를 주어진 방정식에 대입해 정리한다.",
    "decisiveStep": "$\\dfrac{8}{y^3}-\\dfrac{8}{y^2}+\\dfrac{6}{y}-4=0$을 정리해 $2x^3-3x^2+4x-4=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$y=\\dfrac{2}{x}$, 즉 $x=\\dfrac{2}{y}$를 주어진 방정식에 대입해 정리한다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-2x^2+3x-4=0$의 세 근을"
          }
        ],
        "goal": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식을 구하시오."
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "라 하면 $x=\\dfrac{2}{y}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "$y=\\frac{2}{x}$ 치환을 이용해 새 삼차방정식을 직접 유도함"
          }
        ],
        "condition": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x^3$의 계수가 $2$인"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_DEGREE_EQUATION_TRANSFORM"
  },
  {
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 7,
    "questionType": "서술형",
    "layoutTag": "grid",
    "wide": true,
    "variationType": "ADVANCED",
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
    "content": "삼차방정식 $x^3-3x^2-3x-4=0$의 한 허근을 $w$라 할 때, 다음 물음에 답하시오.\n(1) $w^{2025}+w^{2024}+w^{2023}+\\cdots+w^2+w+1$의 값을 구하시오. [3점]\n(2) 계수가 실수인 이차식 $f(x)$가 다음 조건을 만족시킬 때, $f(x)$를 구하시오. [4점]\n(가) $\\overline{w}f(w)=3$ (나) $f(0)=3$",
    "choices": [],
    "answer": "(1) $1$; (2) $f(x)=3x^2+6x+3$",
    "solution": "$x=4$를 대입하면 $64-48-12-4=0$이므로 $x^3-3x^2-3x-4=(x-4)(x^2+x+1)=0$이다.\n따라서 허근 $w$는 $w^2+w+1=0$, $w^3=1$을 만족시킨다.\n(1) 연속한 세 항의 합 $1+w+w^2=0$이고 전체 항의 개수가 $2026=3\\times 675+1$이므로 남는 첫 항 $1$만 남아 구하는 값은 $1$이다.\n(2) $w\\overline{w}=1$이므로 (가)에서 $f(w)=\\dfrac{3}{\\overline{w}}=3w$이다.\n즉 $f(x)-3x=0$은 $w$와 $\\overline{w}$를 근으로 가지므로 $f(x)-3x=a(x^2+x+1)$ ($a\\neq 0$)이라 놓을 수 있다.\n(나)에서 $f(0)=a=3$이므로 $f(x)=3(x^2+x+1)+3x=3x^2+6x+3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식 허근의 주기와 이차식 결정 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수분해와 켤레근 성질만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식 인수분해로 허근 $w$의 주기($w^3=1$)를 찾고 $\\overline{w}f(w)=3$을 이차식 인수정리로 연결하는 최고난도 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "$(x-4)(x^2+x+1)=0$에서 $w^3=1, w^2+w+1=0$을 얻고 $\\overline{w}=w^2=\\dfrac{1}{w}$을 이용해 $f(w)-3w=0$을 세운다.",
    "decisiveStep": "$f(x)-3x=a(x^2+x+1)$에 $f(0)=3$을 대입해 $a=3$, $f(x)=3x^2+6x+3$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$(x-4)(x^2+x+1)=0$에서 $w^3=1, w^2+w+1=0$을 얻고 $\\overline{w}=w^2=\\dfrac{1}{w}$을 이용해 $f(w)-3w=0$을 세운다."
    },
    "crossConceptKeys": [
      "CC_FACTORIZATION",
      "CC_COMPLEX_CONJUGATE_PROPERTIES",
      "CC_CUBIC_OMEGA_PROPERTIES"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-3x^2-3x-4=0$의 한 허근을 $w$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "$f(x)$를 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "이므로 $x^3-3x^2-3x-4=(x-4)(x^2+x+1)=0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "조립제법으로 인수분해해 허근의 주기 조건을 도출함"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "한 허근을 $w$라 할 때,"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-039"
  },
  {
    "id": 21,
    "sourceQid": "21",
    "sourceQuestionNo": "21",
    "displayNo": "21",
    "sourceOrdinal": 21,
    "points": 5,
    "questionType": "서술형",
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
    "content": "두 실수 $a$, $b$에 대하여 $i+2i^2+3i^3+4i^4+\\cdots+102i^{102}=a+bi$일 때, $b-a$의 값을 구하시오. (단, $i=\\sqrt{-1}$) [5점]",
    "choices": [],
    "answer": "$103$",
    "solution": "음이 아닌 정수 $m$에 대하여 연속한 $4$개 항의 합은\n$(4m+1)i+(4m+2)(-1)+(4m+3)(-i)+(4m+4)(1)=2-2i$로 일정하다.\n$102=4\\times 25+2$이므로\n$a+bi=25(2-2i)+101i^{101}+102i^{102}=50-50i+101i-102=-52+51i$이다.\n따라서 $a=-52$, $b=51$이므로 $b-a=51-(-52)=103$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "$i$의 거듭제곱과 계수 규칙 합 계산 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4항 묶음 상수 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$k\\cdot i^k$ 형태의 급수를 4항씩 묶어 항상 $2-2i$가 됨을 이용해 $102$항의 합을 구하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "연속한 $4$항 $(4m+1)i+(4m+2)i^2+(4m+3)i^3+(4m+4)i^4=2-2i$임을 이용한다.",
    "decisiveStep": "$25(2-2i)+101i-102=-52+51i$에서 $b-a=51-(-52)=103$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "연속한 $4$항 $(4m+1)i+(4m+2)i^2+(4m+3)i^3+(4m+4)i^4=2-2i$임을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_INTEGER",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$i+2i^2+3i^3+4i^4+\\cdots+102i^{102}=a+bi$일 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$b-a$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "연속한 $4$개 항의 합은",
            "evidenceType": "IMPLIED",
            "justification": "$i$의 거듭제곱 주기 4로 묶어 각 묶음의 합이 $2-2i$로 일정함을 이용함"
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
    "id": 22,
    "sourceQid": "22",
    "sourceQuestionNo": "22",
    "displayNo": "22",
    "sourceOrdinal": 22,
    "points": 5,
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
    "content": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때, 함수 $y=f(x)$의 그래프와 $x$축의 교점의 좌표를 각각 $(\\alpha, 0)$, $(\\beta, 0)$이라 하자. 이때 $\\alpha-\\beta$의 값을 구하시오. (단, $\\alpha>\\beta$) [5점]\n(가) 모든 실수 $x$에 대하여 $f(1-x)=f(1+x)$이다.\n(나) $-3\\le x\\le 3$일 때, 함수 $f(x)$의 최댓값은 $16$, 최솟값은 $0$이다.\n(다) 이차함수 $y=f(x)$의 그래프와 직선 $y=-4x+24$는 접한다.",
    "choices": [],
    "answer": "$8$",
    "solution": "(가)에 의해 $f(x)$의 대칭축은 $x=1$이므로 $f(x)=a(x-1)^2+q$ ($a\\neq 0$)라 하자.\n구간 $-3\\le x\\le 3$에서 축 $x=1$에서 가장 먼 경계는 $x=-3$이다.\n(i) $a>0$이면 최솟값 $f(1)=q=0$, 최댓값 $f(-3)=16a=16 \\implies a=1$이므로 $f(x)=(x-1)^2$이다.\n$x^2-2x+1=-4x+24 \\implies x^2+2x-23=0$의 판별식 $D/4=1+23=24\\neq 0$이므로 접하지 않는다.\n(ii) $a<0$이면 최댓값 $f(1)=q=16$, 최솟값 $f(-3)=16a+16=0 \\implies a=-1$이므로 $f(x)=-(x-1)^2+16$이다.\n$-(x-1)^2+16=-4x+24 \\implies x^2-6x+9=(x-3)^2=0$이므로 접한다.\n따라서 $f(x)=-(x-1)^2+16=0$에서 $x-1=\\pm 4$, 즉 $\\alpha=5, \\beta=-3$이므로 $\\alpha-\\beta=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 대칭성, 구간 최대·최소, 접선 조건 결합 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "위로/아래로 볼록 경우분류와 판별식 확인만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "대칭성, 구간 최대·최소, 직선과의 접선 조건을 모두 만족하는 이차함수를 결정해 $x$절편 사이의 거리를 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "대칭축 $x=1$을 기준으로 아래로 볼록과 위로 볼록 두 경우의 식을 세우고 $y=-4x+24$와 접하는 경우를 찾는다.",
    "decisiveStep": "$f(x)=-(x-1)^2+16$일 때 $x^2-6x+9=0$으로 접하므로 $\\alpha=5, \\beta=-3$, $\\alpha-\\beta=8$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "대칭축 $x=1$을 기준으로 아래로 볼록과 위로 볼록 두 경우의 식을 세우고 $y=-4x+24$와 접하는 경우를 찾는다."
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
      "questionUid": "22_제일고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=f(x)$가 다음 조건을 모두 만족시킬 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$\\alpha-\\beta$의 값을 구하시오."
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "solution",
            "quote": "에 의해 $f(x)$의 대칭축은 $x=1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "대칭 조건과 구간 최대·최소, 판별식 접선 조건을 결합함"
          }
        ],
        "condition": [
          {
            "term": "접함",
            "src": "stem",
            "quote": "직선 $y=-4x+24$는 접한다."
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
    "rpmPrimaryRecordId": "H1-RPM-036",
    "solutionPlanRef": "archive/tools/geometry-equation/production/plans/22_제일고_1학기_중간_고1_유사2/q22-solution.plan.json",
    "solutionImage": "assets/images/22_제일고_1학기_중간_고1_유사2/q22-solution.svg",
    "solutionImageSize": "full"
  }
];
