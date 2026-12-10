/* 2021학년도 효천고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_효천고_1학기_중간_고1_유사2";
window.examDisplayTitle = "21_효천고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "21_효천고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/21_효천고_1학기_중간_고1_기출.js",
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
    "points": 5.1,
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
    "content": "다항식 $(2x^3-3x^2+5x-4)-2(x^3-2x^2+x-3)$을 계산한 식의 모든 항의 계수(상수항 포함)의 합은? [5.1점]",
    "choices": [
      "$12$",
      "$10$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": "④",
    "solution": "$(2x^3-3x^2+5x-4)-2(x^3-2x^2+x-3)=(2-2)x^3+(-3+4)x^2+(5-2)x+(-4+6)=x^2+3x+2$이다.\n따라서 모든 항의 계수의 합은 $1+3+2=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈과 계수 합 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 뺄셈과 실수배를 동류항 정리로 계산한 뒤 모든 항의 계수 합을 구하는 문항이다.",
    "primaryMethod": "$(2x^3-3x^2+5x-4)-2(x^3-2x^2+x-3)$을 정리한 뒤 $x=1$을 대입하거나 계수를 더한다.",
    "decisiveStep": "계산 결과 $x^2+3x+2$의 모든 계수의 합은 $1+3+2=6$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$(2x^3-3x^2+5x-4)-2(x^3-2x^2+x-3)$을 정리한 뒤 $x=1$을 대입하거나 계수를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(2x^3-3x^2+5x-4)-2(x^3-2x^2+x-3)$을"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "계수(상수항 포함)의 합은?"
          }
        ],
        "method": [
          {
            "term": "계수",
            "src": "solution",
            "quote": "모든 항의 계수의 합은 $1+3+2=6$이다.",
            "evidenceType": "IMPLIED",
            "justification": "동류항 정리 후 각 항의 계수를 더함"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "solution",
            "quote": "$(2x^3-3x^2+5x-4)-2(x^3-2x^2+x-3)=(2-2)x^3",
            "evidenceType": "IMPLIED",
            "justification": "다항식의 뺄셈을 동류항끼리 계산함"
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
    "id": 2,
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 4.9,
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
    "content": "$x-y=4$, $xy=3$일 때, $x^3-y^3$의 값은? [4.9점]",
    "choices": [
      "$64$",
      "$76$",
      "$88$",
      "$96$",
      "$100$"
    ],
    "answer": "⑤",
    "solution": "$x^3-y^3=(x-y)^3+3xy(x-y)=4^3+3\\cdot 3\\cdot 4=64+36=100$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식의 변형 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 대입만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 수의 차와 곱이 주어졌을 때 곱셈공식 변형으로 세제곱의 차를 구하는 기본 문항이다.",
    "primaryMethod": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 대입한다.",
    "decisiveStep": "$4^3+3\\cdot 3\\cdot 4=64+36=100$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^3-y^3=(x-y)^3+3xy(x-y)$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x-y=4$,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$x^3-y^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3-y^3=(x-y)^3+3xy(x-y)",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 변형 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "stem",
            "quote": "$xy=3$일 때,"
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
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_ROOT_RECONSTRUCT",
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "최고차항의 계수가 $1$인 삼차다항식 $f(x)$가 $f(-2)=f(0)=f(1)=4$를 만족시킬 때, $f(2)$의 값은? [5.2점]",
    "choices": [
      "$4$",
      "$6$",
      "$8$",
      "$10$",
      "$12$"
    ],
    "answer": "⑤",
    "solution": "$f(x)-4$는 최고차항의 계수가 $1$인 삼차다항식이고 $-2, 0, 1$을 근으로 가지므로\n$f(x)-4=x(x+2)(x-1) \\implies f(x)=x(x+2)(x-1)+4$이다.\n따라서 $f(2)=2\\cdot 4\\cdot 1+4=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리를 이용한 삼차다항식 작성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 꼴 설정과 대입으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 세 함숫값이 같을 때 인수정리로 다항식을 세워 함숫값을 구하는 문항이다.",
    "primaryMethod": "$f(-2)=f(0)=f(1)=4$로부터 $f(x)=x(x+2)(x-1)+4$를 세운다.",
    "decisiveStep": "$f(2)=2\\cdot 4\\cdot 1+4=12$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(-2)=f(0)=f(1)=4$로부터 $f(x)=x(x+2)(x-1)+4$를 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $f(x)$가 $f(-2)=f(0)=f(1)=4$를"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(2)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$f(x)-4=x(x+2)(x-1)",
            "evidenceType": "IMPLIED",
            "justification": "f(x)-4=0의 세 근으로부터 인수분해 식을 세움"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$-2, 0, 1$을 근으로 가지므로",
            "evidenceType": "IMPLIED",
            "justification": "세 함숫값이 같음을 이용해 일차 인수를 결정함"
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
    "points": 4.8,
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
    "content": "다항식 $f(x)$를 $2x-1$로 나누었을 때의 몫을 $Q(x)$, 나머지를 $R$이라 할 때, $f(x)$를 $x-\\dfrac{1}{2}$로 나누었을 때의 몫과 나머지를 차례대로 나열한 것은? [4.8점]",
    "choices": [
      "$\\dfrac{1}{2}Q(x)$, $R$",
      "$2Q(x)$, $R$",
      "$2Q(x)$, $2R$",
      "$Q(x)$, $\\dfrac{1}{2}R$",
      "$2Q(x)$, $\\dfrac{1}{2}R$"
    ],
    "answer": "②",
    "solution": "$f(x)=(2x-1)Q(x)+R=2\\left(x-\\dfrac{1}{2}\\right)Q(x)+R=\\left(x-\\dfrac{1}{2}\\right)\\cdot 2Q(x)+R$이다.\n따라서 $f(x)$를 $x-\\dfrac{1}{2}$로 나누었을 때의 몫은 $2Q(x)$, 나머지는 $R$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈의 항등식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 상수배 변형으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 항등식에서 나누는 일차식의 상수배 변형에 따른 몫과 나머지의 변화를 판정하는 문항이다.",
    "primaryMethod": "$f(x)=(2x-1)Q(x)+R$을 $x-\\dfrac{1}{2}$로 묶어 변형한다.",
    "decisiveStep": "$f(x)=\\left(x-\\dfrac{1}{2}\\right)\\cdot 2Q(x)+R$이므로 몫은 $2Q(x)$, 나머지는 $R$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "$f(x)=(2x-1)Q(x)+R$을 $x-\\dfrac{1}{2}$로 묶어 변형한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $2x-1$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 차례대로 나열한 것은?"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$f(x)=(2x-1)Q(x)+R=2\\left(x-\\dfrac{1}{2}\\right)Q(x)+R",
            "evidenceType": "IMPLIED",
            "justification": "나눗셈 항등식의 식을 재배열해 몫과 나머지를 구함"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "solution",
            "quote": "나누었을 때의 몫은 $2Q(x)$, 나머지는 $R$이다.",
            "evidenceType": "IMPLIED",
            "justification": "일차식의 1/2배에 따라 몫이 2배가 됨을 확인함"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 5.1,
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
    "category": "인수분해 > 공통인수",
    "tags": [
      "인수분해",
      "공통인수",
      "단계적 인수분해"
    ],
    "content": "다항식 $(x-2y+4)(x-2y-2)+9$를 인수분해한 것은? [5.1점]",
    "choices": [
      "$(x-2y+1)^2$",
      "$(x-2y-1)^2$",
      "$(x-2y+3)^2$",
      "$(x-2y+1)(x-2y-1)$",
      "$(x+2y+1)^2$"
    ],
    "answer": "①",
    "solution": "$x-2y=t$로 치환하면\n$(t+4)(t-2)+9=t^2+2t-8+9=t^2+2t+1=(t+1)^2=(x-2y+1)^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "공통부분 치환 인수분해 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "치환과 완전제곱식 정리로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "공통부분 $x-2y$를 치환해 전개한 뒤 완전제곱식으로 인수분해하는 문항이다.",
    "primaryMethod": "$t=x-2y$로 치환해 $(t+4)(t-2)+9=t^2+2t+1=(t+1)^2$으로 정리한다.",
    "decisiveStep": "$(x-2y+1)^2$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "공통인수",
      "l4": "단계적 인수분해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "$t=x-2y$로 치환해 $(t+4)(t-2)+9=t^2+2t+1=(t+1)^2$으로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x-2y+4)(x-2y-2)+9$를"
          }
        ],
        "goal": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "인수분해한 것은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$x-2y=t$로 치환하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=t^2+2t+1=(t+1)^2=(x-2y+1)^2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "전개된 이차식을 완전제곱식으로 인수분해함"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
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
    "content": "복소수 $\\dfrac{3+i}{1-i}$를 $a+bi$ 꼴로 나타낼 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [4.9점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "①",
    "solution": "$\\dfrac{3+i}{1-i}=\\dfrac{(3+i)(1+i)}{(1-i)(1+i)}=\\dfrac{2+4i}{2}=1+2i$이므로 $a=1$, $b=2$이다.\n따라서 $a+b=1+2=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 나눗셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 나눗셈을 $a+bi$ 꼴로 정리해 실수부분과 허수부분의 합을 구하는 기본 문항이다.",
    "primaryMethod": "분모와 분자에 $1+i$를 곱해 실수화한다.",
    "decisiveStep": "$\\dfrac{(3+i)(1+i)}{2}=1+2i$에서 $a=1$, $b=2$이므로 $a+b=3$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "분모와 분자에 $1+i$를 곱해 실수화한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $\\dfrac{3+i}{1-i}$를 $a+bi$ 꼴로 나타낼 때,"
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
            "quote": "$\\dfrac{3+i}{1-i}=\\dfrac{(3+i)(1+i)}{(1-i)(1+i)}=\\dfrac{2+4i}{2}=1+2i$이므로",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 분모를 실수화함"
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
    "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
    "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
    "rpmPrimaryRecordId": "H1-RPM-023"
  },
  {
    "id": 7,
    "sourceQid": "7",
    "sourceQuestionNo": "7",
    "displayNo": "7",
    "sourceOrdinal": 7,
    "points": 5.2,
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
    "content": "$x$에 대한 이차방정식 $x^2-2kx+k^2-2k+4=0$이 서로 다른 두 허근을 가질 때, 실수 $k$의 값의 범위는? [5.2점]",
    "choices": [
      "$k<1$",
      "$k<2$",
      "$k>2$",
      "$k\\le 2$",
      "$k\\ge 2$"
    ],
    "answer": "②",
    "solution": "서로 다른 두 허근을 가지므로 판별식 $\\dfrac{D}{4}=(-k)^2-(k^2-2k+4)=2k-4<0 \\implies k<2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 판별식 부등식 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 허근을 가질 조건을 판별식 $D<0$으로 구하는 기본 문항이다.",
    "primaryMethod": "판별식 $D/4=k^2-(k^2-2k+4)<0$을 푼다.",
    "decisiveStep": "$2k-4<0 \\implies k<2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D/4=k^2-(k^2-2k+4)<0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2-2kx+k^2-2k+4=0$이"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $k$의 값의 범위는?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-k)^2-(k^2-2k+4)=2k-4<0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "서로 다른 두 허근을 가질 때,"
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
    "id": 8,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 4.8,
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
      "근으로 방정식 구성"
    ],
    "content": "$1+3i$, $1-3i$를 두 근으로 하고 $x^2$의 계수가 $2$인 이차방정식은? (단, $i=\\sqrt{-1}$) [4.8점]",
    "choices": [
      "$2x^2+4x+20=0$",
      "$2x^2-4x-20=0$",
      "$2x^2-2x+10=0$",
      "$2x^2-4x+16=0$",
      "$2x^2-4x+20=0$"
    ],
    "answer": "⑤",
    "solution": "두 근의 합은 $(1+3i)+(1-3i)=2$, 곱은 $(1+3i)(1-3i)=1+9=10$이다.\n따라서 $x^2$의 계수가 $2$인 이차방정식은 $2(x^2-2x+10)=2x^2-4x+20=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 복소수 근으로 이차방정식을 세우는 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계 적용으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 켤레복소수를 근으로 하고 $x^2$의 계수가 $2$인 이차방정식을 세우는 문항이다.",
    "primaryMethod": "두 근의 합 $2$, 곱 $10$을 이용해 $2(x^2-2x+10)=0$을 세운다.",
    "decisiveStep": "$2x^2-4x+20=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "두 근의 합 $2$, 곱 $10$을 이용해 $2(x^2-2x+10)=0$을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$1+3i$, $1-3i$를 두 근으로 하고",
            "evidenceType": "IMPLIED",
            "justification": "두 켤레복소수 근이 주어짐"
          }
        ],
        "goal": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2$의 계수가 $2$인 이차방정식은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "두 근의 합은 $(1+3i)+(1-3i)=2$,",
            "evidenceType": "IMPLIED",
            "justification": "두 근의 합과 곱으로 이차방정식을 작성함"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "곱은 $(1+3i)(1-3i)=1+9=10$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 근의 곱이 10임을 계산함"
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
    "points": 5.1,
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
    "content": "이차함수 $y=x^2-5x+4$의 그래프와 직선 $y=-x+k$가 한 점에서 만날 때, 실수 $k$의 값은? [5.1점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "①",
    "solution": "$x^2-5x+4=-x+k$에서 $x^2-4x+4-k=0$이 중근을 가져야 하므로\n판별식 $\\dfrac{D}{4}=(-2)^2-(4-k)=k=0$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 접선 조건 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선이 한 점에서 만날 조건을 판별식 $D=0$으로 구하는 기본 문항이다.",
    "primaryMethod": "$x^2-5x+4=-x+k$의 판별식 $D/4=0$을 푼다.",
    "decisiveStep": "$x^2-4x+4-k=0$에서 $D/4=4-(4-k)=k=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-5x+4=-x+k$의 판별식 $D/4=0$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-5x+4$의 그래프와 직선 $y=-x+k$가"
          }
        ],
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $k$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(-2)^2-(4-k)=k=0$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "이 중근을 가져야 하므로",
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.9,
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
    "content": "어느 물체를 지면으로부터 $3\\text{ m}$ 높이에서 위로 쏘아 올렸을 때, $x$초 후 지면으로부터 물체의 높이 $y\\text{ m}$는 $y=-2x^2+8x+3$으로 나타낼 수 있다고 한다. 이 물체가 가장 높이 올라갔을 때의 높이는? [4.9점]",
    "choices": [
      "$9\\text{ m}$",
      "$10\\text{ m}$",
      "$11\\text{ m}$",
      "$12\\text{ m}$",
      "$13\\text{ m}$"
    ],
    "answer": "③",
    "solution": "$y=-2x^2+8x+3=-2(x-2)^2+11$이므로 $x=2$일 때 최댓값은 $11\\text{ m}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 최댓값 실생활 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 정리만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "물체의 높이를 나타내는 위로 볼록한 이차함수의 최댓값을 구하는 실생활 문항이다.",
    "primaryMethod": "표준형 $y=-2(x-2)^2+11$로 변형한다.",
    "decisiveStep": "$x=2$일 때 최댓값 $11\\text{ m}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "표준형 $y=-2(x-2)^2+11$로 변형한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "$y=-2x^2+8x+3$으로 나타낼 수 있다고 한다.",
            "evidenceType": "IMPLIED",
            "justification": "높이 식이 x에 대한 이차함수임"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "solution",
            "quote": "최댓값은 $11\\text{ m}$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-2(x-2)^2+11$이므로",
            "evidenceType": "IMPLIED",
            "justification": "완전제곱식 꼴로 변형해 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "꼭짓점",
            "src": "solution",
            "quote": "$x=2$일 때 최댓값은 $11\\text{ m}$이다.",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 x=2에서 최대 높이에 도달함"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 3.9,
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
    "content": "$x=\\sqrt{3}+1$, $y=\\sqrt{3}-1$일 때, $x^3+y^3$의 값은? [3.9점]",
    "choices": [
      "$12\\sqrt{3}$",
      "$14\\sqrt{3}$",
      "$16\\sqrt{3}$",
      "$18\\sqrt{3}$",
      "$24\\sqrt{3}$"
    ],
    "answer": "①",
    "solution": "$x+y=(\\sqrt{3}+1)+(\\sqrt{3}-1)=2\\sqrt{3}$, $xy=(\\sqrt{3}+1)(\\sqrt{3}-1)=3-1=2$이다.\n따라서 $x^3+y^3=(x+y)^3-3xy(x+y)=(2\\sqrt{3})^3-3\\cdot 2\\cdot 2\\sqrt{3}=24\\sqrt{3}-12\\sqrt{3}=12\\sqrt{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "무리수의 대칭식과 곱셈공식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합과 곱 계산 후 공식 대입으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레 무리수의 합과 곱을 먼저 구해 세제곱의 합을 계산하는 문항이다.",
    "primaryMethod": "$x+y=2\\sqrt{3}$, $xy=2$를 $x^3+y^3=(x+y)^3-3xy(x+y)$에 대입한다.",
    "decisiveStep": "$(2\\sqrt{3})^3-3\\cdot 2\\cdot 2\\sqrt{3}=24\\sqrt{3}-12\\sqrt{3}=12\\sqrt{3}$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x+y=2\\sqrt{3}$, $xy=2$를 $x^3+y^3=(x+y)^3-3xy(x+y)$에 대입한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "합",
            "src": "solution",
            "quote": "$x+y=(\\sqrt{3}+1)+(\\sqrt{3}-1)=2\\sqrt{3}$,",
            "evidenceType": "IMPLIED",
            "justification": "두 무리수의 합을 먼저 구함"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x^3+y^3$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^3+y^3=(x+y)^3-3xy(x+y)",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 합 변형 공식을 적용함"
          }
        ],
        "condition": [
          {
            "term": "곱",
            "src": "solution",
            "quote": "$xy=(\\sqrt{3}+1)(\\sqrt{3}-1)=3-1=2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 무리수의 곱을 구함"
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
    "id": 12,
    "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
    "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4.2,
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
    "content": "부피가 $(x^3+8x^2+21x+18)\\pi$인 원기둥의 밑면의 반지름의 길이와 높이가 각각 $x$의 계수가 $1$인 일차식이다. 이 원기둥의 겉넓이가 $2\\pi(x+a)(bx+5)$일 때, 두 상수 $a$, $b$에 대하여 $a+b$의 값은? (단, $x>0$) [4.2점]",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "③",
    "solution": "$P(x)=x^3+8x^2+21x+18$이라 하면 $P(-2)=-8+32-42+18=0$이므로 조립제법으로 인수분해하면\n$x^3+8x^2+21x+18=(x+2)(x^2+6x+9)=(x+2)(x+3)^2$이다.\n원기둥의 부피는 $\\pi r^2 h$이므로 반지름은 $r=x+3$, 높이는 $h=x+2$이다.\n원기둥의 겉넓이는 $2\\pi r^2+2\\pi rh=2\\pi r(r+h)=2\\pi(x+3)(2x+5)$이다.\n따라서 $a=3$, $b=2$이므로 $a+b=3+2=5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차다항식 인수분해와 원기둥 겉넓이를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해와 겉넓이 공식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "원기둥의 부피 다항식을 인수분해해 반지름과 높이를 구한 뒤 겉넓이 식의 미정계수를 구하는 문항이다.",
    "primaryMethod": "$x^3+8x^2+21x+18=(x+2)(x+3)^2$으로 인수분해해 $r=x+3$, $h=x+2$를 구하고 겉넓이 $2\\pi r(r+h)$를 세운다.",
    "decisiveStep": "겉넓이 $2\\pi(x+3)(2x+5)$에서 $a=3$, $b=2$이므로 $a+b=5$이다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x^3+8x^2+21x+18=(x+2)(x+3)^2$으로 인수분해해 $r=x+3$, $h=x+2$를 구하고 겉넓이 $2\\pi r(r+h)$를 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "solution",
            "quote": "$P(x)=x^3+8x^2+21x+18$이라 하면",
            "evidenceType": "IMPLIED",
            "justification": "부피 식이 x에 대한 삼차다항식임"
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
            "term": "조립제법",
            "src": "solution",
            "quote": "조립제법으로 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "stem",
            "quote": "이 원기둥의 겉넓이가 $2\\pi(x+a)(bx+5)$일 때,",
            "evidenceType": "IMPLIED",
            "justification": "원기둥 겉넓이 공식과 계수를 비교함"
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
      "사칙연산"
    ],
    "content": "등식 $\\left(\\dfrac{6x}{1+\\sqrt{-3}}+\\dfrac{6y}{1-\\sqrt{-3}}\\right)^2=-12$를 만족시키는 두 실수 $x$, $y$ ($x<y$)에 대하여 $y-x$의 값은? [4.1점]",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$",
      "$\\dfrac{5}{3}$"
    ],
    "answer": "④",
    "solution": "$z=\\dfrac{6x}{1+\\sqrt{3}i}+\\dfrac{6y}{1-\\sqrt{3}i}=\\dfrac{6x(1-\\sqrt{3}i)+6y(1+\\sqrt{3}i)}{4}=\\dfrac{3(x+y)}{2}+\\dfrac{3\\sqrt{3}(y-x)}{2}i$이다.\n$z^2=-12<0$이므로 $z$는 순허수여야 한다.\n실수부분이 $0$이므로 $x+y=0 \\implies x=-y$이고, $x<y$이므로 $y>0$이다.\n그러면 $z=3\\sqrt{3}yi$이고 $z^2=-27y^2=-12 \\implies y^2=\\dfrac{4}{9}$이므로 $y=\\dfrac{2}{3}$, $x=-\\dfrac{2}{3}$이다.\n따라서 $y-x=\\dfrac{2}{3}-\\left(-\\dfrac{2}{3}\\right)=\\dfrac{4}{3}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 실수화와 순허수 조건을 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화와 순허수 판별만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 분수식의 합을 정리한 뒤 제곱이 음의 실수인 조건(순허수 조건)과 대소 조건으로 두 실수를 구하는 문항이다.",
    "primaryMethod": "분모를 실수화해 $\\dfrac{3(x+y)+3\\sqrt{3}(y-x)i}{2}$를 얻고 실수부분 $=0$, 허수부분 제곱 $=12$를 푼다.",
    "decisiveStep": "$x+y=0$이고 $(3\\sqrt{3}y)^2=12 \\implies y^2=\\dfrac{4}{9}$에서 $x<y$이므로 $y=\\dfrac{2}{3}$, $x=-\\dfrac{2}{3}$, $y-x=\\dfrac{4}{3}$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "분모를 실수화해 $\\dfrac{3(x+y)+3\\sqrt{3}(y-x)i}{2}$를 얻고 실수부분 $=0$, 허수부분 제곱 $=12$를 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "등식 $\\left(\\dfrac{6x}{1+\\sqrt{-3}}+\\dfrac{6y}{1-\\sqrt{-3}}\\right)^2=-12$를 만족시키는"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$y-x$의 값은?"
          }
        ],
        "method": [
          {
            "term": "순허수",
            "src": "solution",
            "quote": "$z$는 순허수여야 한다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$z=\\dfrac{6x}{1+\\sqrt{3}i}+\\dfrac{6y}{1-\\sqrt{3}i}=\\dfrac{6x(1-\\sqrt{3}i)+6y(1+\\sqrt{3}i)}{4}",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수로 통분 및 실수화함"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 3.8,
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
    "content": "일차함수 $y=f(x)$의 그래프는 점 $(6, 0)$을 지나고, 이차함수 $y=g(x)$의 그래프는 직선 $x=6$을 축으로 한다. 두 함수 $y=f(x)$와 $y=g(x)$의 그래프가 만나는 서로 다른 두 점의 $x$좌표가 각각 $2$, $12$일 때, 방정식 $f(x)+|g(x)|=0$의 서로 다른 실근의 개수는? (단, 두 함수 $f(x)$, $g(x)$의 최고차항의 계수는 양수이다.) [3.8점]",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "③",
    "solution": "$f(x)=m(x-6)$, $g(x)=a(x-6)^2+q$ ($m,a>0$)라 하자. 두 교점의 $x$좌표가 $2,12$이므로 $g(x)-f(x)=a(x-2)(x-12)$이다. 양변의 $x$의 계수를 비교하면 $-12a-m=-14a$여서 $m=2a$이다. 따라서 $f(x)=2a(x-6)$, $g(x)=a((x-6)^2-24)$이다.\n\n$g(x)\\le0$일 때는 $g(x)=f(x)$여야 한다. 후보 $2,12$ 중 $g(2)<0$이므로 $2$만 성립한다. $g(x)\\ge0$일 때는 $g(x)=-f(x)$여야 한다. $g(x)+f(x)=ax(x-10)$이므로 후보는 $0,10$이고, $g(0)=12a>0$, $g(10)=-8a<0$이므로 $0$만 성립한다. 따라서 실근은 $0,2$ 두 개이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 절댓값 부호와 두 그래프의 대소 비교로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차함수와 이차함수의 대칭축 및 교점 위치 정보로부터 방정식 $|g(x)|=-f(x)$의 실근 개수를 그래프 대소 관계로 추론하는 문항이다.",
    "primaryMethod": "$f(x)=m(x-6)$ ($m>0$)과 $g(x)=a(x-6)^2+q$ ($a>0$)의 교점 $x=2, 12$로부터 $x<12$에서의 부호와 대소를 비교한다.",
    "decisiveStep": "$x>6$에서는 $-f(x)<0$이라 실근이 없고, $x\\le 6$에서 $x=2$와 $x<2$의 한 점에서 만나 총 $2$개이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "도형·함수 결합"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(x)=m(x-6)$ ($m>0$)과 $g(x)=a(x-6)^2+q$ ($a>0$)의 교점 $x=2, 12$로부터 $x<12$에서의 부호와 대소를 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=g(x)$의 그래프는 직선 $x=6$을 축으로 한다."
          }
        ],
        "goal": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "서로 다른 실근의 개수는?"
          }
        ],
        "method": [
          {
            "term": "대칭성",
            "src": "stem",
            "quote": "직선 $x=6$을 축으로 한다.",
            "evidenceType": "IMPLIED",
            "justification": "이차함수의 대칭축 x=6과 두 교점을 이용해 구간별 부호를 판별함"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "stem",
            "quote": "만나는 서로 다른 두 점의 $x$좌표가 각각 $2$, $12$일 때,"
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
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_THEOREM_REDUCE",
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 3.5,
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
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "$x$에 대한 다항식 $ax^7+bx^6+1$이 $x^2-x-1$로 나누어떨어지도록 하는 두 정수 $a$, $b$에 대하여 $a$의 값은? [3.5점]",
    "choices": [
      "$-13$",
      "$-8$",
      "$-5$",
      "$5$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$x^2-x-1=0$을 만족시키는 $x$에 대하여 $x^2=x+1$이므로 차수를 차례로 낮추면\n$x^3=x^2+x=2x+1$, $x^4=2x^2+x=3x+2$, $x^5=3x^2+2x=5x+3$,\n$x^6=5x^2+3x=8x+5$, $x^7=8x^2+5x=13x+8$이다.\n$ax^7+bx^6+1$을 $x^2-x-1$로 나눈 나머지가 $0$이므로\n$a(13x+8)+b(8x+5)+1=(13a+8b)x+(8a+5b+1)=0$이 항등식이다.\n따라서 $13a+8b=0$, $8a+5b=-1$이고, 첫 식에 $5$, 둘째 식에 $8$을 곱해 빼면\n$(65-64)a=0-(-8) \\implies a=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "차수 내림을 이용한 고차다항식 나눗셈 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "점화식 차수 축소와 연립방정식으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^2=x+1$ 차수 내림을 반복해 $7$차 다항식이 $x^2-x-1$로 나누어떨어질 정수 계수를 구하는 문항이다.",
    "primaryMethod": "$x^2=x+1$을 거듭 적용해 $x^6=8x+5$, $x^7=13x+8$을 구하고 항등식 계수를 $0$으로 둔다.",
    "decisiveStep": "$13a+8b=0$, $8a+5b+1=0$을 연립해 $a=8$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x^2=x+1$을 거듭 적용해 $x^6=8x+5$, $x^7=13x+8$을 구하고 항등식 계수를 $0$으로 둔다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $ax^7+bx^6+1$이 $x^2-x-1$로"
          }
        ],
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "$a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나눈 나머지가 $0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x^2=x+1을 대입해 고차항의 나머지를 일차식으로 축소함"
          }
        ],
        "condition": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "이 항등식이다.",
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
    "id": 16,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_NESTED_DIVISION",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 3.5,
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
    "content": "삼차다항식 $f(x)$는 $x^2-1$로 나누어떨어지고, $f(x^3+1)$을 $x^2-1$로 나누었을 때의 나머지는 $3x+6$이다. $f(3)$의 값은? [3.5점]",
    "choices": [
      "$36$",
      "$48$",
      "$54$",
      "$60$",
      "$72$"
    ],
    "answer": "②",
    "solution": "$f(x)$가 $x^2-1$로 나누어떨어지는 삼차다항식이므로 $f(x)=(x^2-1)(ax+b)$ ($a\\ne 0$)라 하자.\n$f(x^3+1)=(x^2-1)Q(x)+3x+6$에 $x=1$, $x=-1$을 각각 대입하면\n$f(2)=9$, $f(0)=3$이다.\n$f(0)=-b=3 \\implies b=-3$이고, $f(2)=(4-1)(2a-3)=9 \\implies 2a-3=3 \\implies a=3$이다.\n따라서 $f(x)=(x^2-1)(3x-3)$이므로 $f(3)=(9-1)(9-3)=8\\cdot 6=48$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 합성식 나머지정리를 결합한 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 미정계수 결정으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식의 인수정리 조건과 합성식 $f(x^3+1)$의 나머지정리를 결합해 다항식을 결정하는 문항이다.",
    "primaryMethod": "$f(x)=(x^2-1)(ax+b)$로 놓고 $f(x^3+1)$에 $x=1, -1$을 대입해 $f(2)=9$, $f(0)=3$을 얻는다.",
    "decisiveStep": "$f(0)=-b=3 \\implies b=-3$, $f(2)=3(2a-3)=9 \\implies a=3$에서 $f(3)=48$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$f(x)=(x^2-1)(ax+b)$로 놓고 $f(x^3+1)$에 $x=1, -1$을 대입해 $f(2)=9$, $f(0)=3$을 얻는다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $f(x)$는 $x^2-1$로 나누어떨어지고,"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$x=1$, $x=-1$을 각각 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x^2-1의 두 근을 대입해 f(2)와 f(0)의 값을 구함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$f(x)=(x^2-1)(ax+b)$",
            "evidenceType": "IMPLIED",
            "justification": "x^2-1로 나누어떨어짐을 이용해 f(x)의 식을 세움"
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
    "points": 3.1,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": true,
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
    "content": "$xyz=36$이고 $\\dfrac{1}{x}+\\dfrac{1}{z}=\\dfrac{2}{y}$를 만족시키는 세 자연수 $x$, $y$, $z$에 대하여 $x+y+z$의 값은? (단, $x>y>z$) [3.1점]",
    "choices": [
      "$9$",
      "$10$",
      "$11$",
      "$12$",
      "$13$"
    ],
    "answer": "③",
    "solution": "$\\dfrac{1}{x}+\\dfrac{1}{z}=\\dfrac{2}{y}$에서 $y(x+z)=2xz$이다.\n$x>y>z\\ge 1$인 자연수이고 $xyz=36$이므로 $y$는 $36$의 약수 중 $2\\le y\\le 6$인 수이다.\n(i) $y=2$일 때: $xz=18$, $x+z=18$ (자연수해 없음)\n(ii) $y=3$일 때: $xz=12$, $3(x+z)=24 \\implies x+z=8$이므로 $(x, z)=(6, 2)$ ($x>y>z$ 만족)\n(iii) $y=4$일 때: $xz=9$, $4(x+z)=18$ (자연수해 없음)\n(iv) $y=6$일 때: $xz=6$인데 $x>6>z$인 약수 쌍이 없다.\n따라서 $(x, y, z)=(6, 3, 2)$이고 $x+y+z=6+3+2=11$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "자연수 조건의 연립 부정방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "약수 분류와 합·곱 확인으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "자연수 부정방정식 $xyz=36$과 역수 등식 $\\dfrac{1}{x}+\\dfrac{1}{z}=\\dfrac{2}{y}$를 만족하는 유일한 순서쌍을 찾는 문항이다.",
    "primaryMethod": "$y(x+z)=2xz$와 $xyz=36$ ($x>y>z$)에서 $y$가 $36$의 약수임을 이용해 경우를 나눈다.",
    "decisiveStep": "$y=3$일 때 $xz=12$, $x+z=8$에서 $(x,y,z)=(6,3,2)$만 성립하므로 $x+y+z=11$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "연립방정식",
      "l4": "대칭식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
      "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
      "why": "$y(x+z)=2xz$와 $xyz=36$ ($x>y>z$)에서 $y$가 $36$의 약수임을 이용해 경우를 나눈다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$xyz=36$이고 $\\dfrac{1}{x}+\\dfrac{1}{z}=\\dfrac{2}{y}$를 만족시키는"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$x+y+z$의 값은?"
          }
        ],
        "method": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "세 자연수 $x$, $y$, $z$에 대하여"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "solution",
            "quote": "$y$는 $36$의 약수 중 $2\\le y\\le 6$인 수이다.",
            "evidenceType": "IMPLIED",
            "justification": "x>y>z 및 xyz=36 조건으로 y의 후보 범위를 좁힘"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_SYSTEM_EQUATION",
    "templateKey": "TPL_H1_SYSTEM_BRANCH_COMMON_ROOT",
    "rpmPrimaryRecordId": "H1-RPM-042"
  },
  {
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 3.9,
    "questionType": "객관식",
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
    "content": "삼차다항식 $P(x)=x^3-3x^2+2x+5$를 복소수의 범위에서 인수분해하면 $(x-p)(x-q)(x-r)$일 때, $\\dfrac{1}{p+q}+\\dfrac{1}{q+r}+\\dfrac{1}{r+p}$의 값은? [3.9점]",
    "choices": [
      "$\\dfrac{4}{3}$",
      "$1$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$"
    ],
    "answer": "②",
    "solution": "삼차방정식 $x^3-3x^2+2x+5=0$의 세 근이 $p, q, r$이므로 근과 계수의 관계에서\n$p+q+r=3$, $pq+qr+rp=2$이다.\n따라서 $p+q=3-r$, $q+r=3-p$, $r+p=3-q$이다.\n구하는 식은 $\\dfrac{1}{3-r}+\\dfrac{1}{3-p}+\\dfrac{1}{3-q}=\\dfrac{(3-p)(3-q)+(3-q)(3-r)+(3-r)(3-p)}{(3-p)(3-q)(3-r)}$이다.\n분자는 $27-6(p+q+r)+(pq+qr+rp)=27-18+2=11$이고,\n분모는 $P(3)=3^3-3\\cdot 3^2+2\\cdot 3+5=11$이다.\n따라서 구하는 값은 $\\dfrac{11}{11}=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근과 계수의 관계 대칭식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "통분과 P(3) 항등식 대입으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 세 근 $p, q, r$에 대해 $p+q=3-r$ 치환을 이용해 대칭 분수식의 합을 구하는 문항이다.",
    "primaryMethod": "$p+q+r=3$을 이용해 $\\dfrac{1}{3-p}+\\dfrac{1}{3-q}+\\dfrac{1}{3-r}$로 바꾼 뒤 통분하고 $P(3)$을 분모로 쓴다.",
    "decisiveStep": "분자 $(3-p)(3-q)+(3-q)(3-r)+(3-r)(3-p)=11$, 분모 $P(3)=11$이므로 합은 $1$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$p+q+r=3$을 이용해 $\\dfrac{1}{3-p}+\\dfrac{1}{3-q}+\\dfrac{1}{3-r}$로 바꾼 뒤 통분하고 $P(3)$을 분모로 쓴다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $P(x)=x^3-3x^2+2x+5$를"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$\\dfrac{1}{p+q}+\\dfrac{1}{q+r}+\\dfrac{1}{r+p}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "복소수의 범위에서 인수분해하면 $(x-p)(x-q)(x-r)$일 때,"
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
    "id": 19,
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 5,
    "questionType": "서술형",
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
    "content": "다음 등식이 $x$에 대한 항등식이 되도록 세 상수 $a$, $b$, $c$의 값을 구하고, 그 과정을 서술하시오. [5점]\n$2x^2-3x+7=a(x-1)(x+1)+b(x-1)+c$",
    "choices": [],
    "answer": "$a=2$, $b=-3$, $c=6$",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로\n양변에 $x=1$을 대입하면 $2-3+7=c \\implies c=6$이다.\n양변에 $x=-1$을 대입하면 $2+3+7=-2b+6 \\implies -2b=6 \\implies b=-3$이다.\n양변의 $x^2$의 계수를 비교하면 $a=2$이다.\n따라서 $a=2$, $b=-3$, $c=6$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차 항등식의 미정계수 결정 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 계수비교로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 항등식에서 수치대입법과 계수비교법을 적절히 결합해 세 상수를 구하는 서술형 문항이다.",
    "primaryMethod": "$x=1$, $x=-1$ 대입과 최고차항 계수 비교로 $a, b, c$를 구한다.",
    "decisiveStep": "$a=2$, $b=-3$, $c=6$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$x=1$, $x=-1$ 대입과 최고차항 계수 비교로 $a, b, c$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q19",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "등식이 $x$에 대한 항등식이 되도록"
          }
        ],
        "goal": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "세 상수 $a$, $b$, $c$의 값을 구하고,"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=1$을 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "x=1, -1을 대입해 c와 b를 순차적으로 구함"
          }
        ],
        "condition": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "양변의 $x^2$의 계수를 비교하면 $a=2$이다.",
            "evidenceType": "IMPLIED",
            "justification": "최고차항 계수를 비교해 a를 구함"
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
    "id": 20,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_NESTED_DIVISION",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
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
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "삼차다항식 $f(x)$가 다음 조건을 만족시킨다.\n(가) $f(2)=3$\n(나) $f(x)$를 $(x-2)^2$으로 나누었을 때의 몫과 나머지가 같다.\n$f(x)$를 $(x-2)^3$으로 나누었을 때의 나머지를 $R(x)$라 하자. $R(0)=R(3)$일 때, $R(x)$를 구하고 그 과정을 서술하시오. [5점]",
    "choices": [],
    "answer": "$R(x)=3x^2-9x+9$",
    "solution": "조건 (나)에서 $f(x)$가 삼차다항식이므로 $(x-2)^2$으로 나눈 몫과 나머지는 모두 일차식 $ax+b$ ($a\\ne 0$)이다.\n조건 (가)에서 $f(2)=2a+b=3 \\implies ax+b=a(x-2)+3$이다.\n따라서 $f(x)=(x-2)^2\\{a(x-2)+3\\}+a(x-2)+3=a(x-2)^3+3(x-2)^2+a(x-2)+3$이다.\n그러므로 $f(x)$를 $(x-2)^3$으로 나눈 나머지는 $R(x)=3(x-2)^2+a(x-2)+3$이다.\n$R(0)=R(3)$이므로 $3(-2)^2-2a+3=3(1)^2+a+3 \\implies 15-2a=a+6 \\implies a=3$이다.\n따라서 $R(x)=3(x-2)^2+3(x-2)+3=3x^2-9x+9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "거듭제곱식 나눗셈의 나머지 구조를 다루는 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나눗셈 항등식 전개와 수치 대입으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식을 $(x-2)^2$으로 나눈 몫과 나머지가 같다는 조건에서 $(x-2)^3$으로 나눈 나머지 $R(x)$를 구하는 서술형 문항이다.",
    "primaryMethod": "몫과 나머지를 $a(x-2)+3$으로 설정해 $f(x)=a(x-2)^3+3(x-2)^2+a(x-2)+3$을 얻고 $R(0)=R(3)$을 푼다.",
    "decisiveStep": "$15-2a=a+6 \\implies a=3$에서 $R(x)=3x^2-9x+9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "몫과 나머지를 $a(x-2)+3$으로 설정해 $f(x)=a(x-2)^3+3(x-2)^2+a(x-2)+3$을 얻고 $R(0)=R(3)$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q20",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "삼차다항식 $f(x)$가"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$R(x)$를 구하고"
          }
        ],
        "method": [
          {
            "term": "항등식",
            "src": "solution",
            "quote": "$f(x)=(x-2)^2\\{a(x-2)+3\\}+a(x-2)+3=a(x-2)^3+3(x-2)^2+a(x-2)+3$이다.",
            "evidenceType": "IMPLIED",
            "justification": "몫과 나머지가 같은 식을 (x-2)^3 나눗셈 꼴로 재구성함"
          }
        ],
        "condition": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "조건 (가)에서 $f(2)=2a+b=3",
            "evidenceType": "IMPLIED",
            "justification": "f(2)=3 조건으로 일차식 상수항을 줄임"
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
    "content": "함수 $f(x)=|x^2-2x-3|$의 그래프와 직선 $y=x+k$가 서로 다른 세 점에서 만나도록 하는 모든 실수 $k$의 값의 합을 구하고, 그 과정을 서술하시오. [4점]",
    "choices": [],
    "answer": "$\\dfrac{17}{4}$",
    "solution": "$x^2-2x-3=(x+1)(x-3)$이므로 $-1<x<3$일 때 $f(x)=-x^2+2x+3$, $x\\le -1$ 또는 $x\\ge 3$일 때 $f(x)=x^2-2x-3$이다.\n기울기가 $1$인 직선 $y=x+k$가 $y=f(x)$의 그래프와 서로 다른 세 점에서 만나는 경우는 다음 두 가지이다.\n(i) 직선이 점 $(-1, 0)$을 지날 때: $0=-1+k \\implies k=1$.\n(이때 교점의 $x$좌표는 $-1, 2, 4$로 서로 다른 $3$개이다.)\n(ii) 직선이 $-1<x<3$에서 곡선 $y=-x^2+2x+3$에 접할 때:\n$-x^2+2x+3=x+k \\implies x^2-x+k-3=0$의 판별식 $D=1-4(k-3)=13-4k=0 \\implies k=\\dfrac{13}{4}$.\n(이때 접점 $x=\\dfrac{1}{2}$과 $x<-1$, $x>3$에서 각각 $1$개씩 만나 총 $3$개이다.)\n따라서 모든 실수 $k$의 값의 합은 $1+\\dfrac{13}{4}=\\dfrac{17}{4}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "절댓값 이차함수와 직선의 교점 개수 조건 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "경계점 통과와 접선 판별식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "절댓값이 포함된 이차함수와 직선이 서로 다른 세 점에서 만나는 조건을 꼭짓점·절편 통과와 접선으로 나누어 구하는 서술형 문항이다.",
    "primaryMethod": "기울기 $1$인 직선 $y=x+k$가 $(-1, 0)$을 지날 때와 위로 볼록한 구간 $y=-x^2+2x+3$에 접할 때를 구한다.",
    "decisiveStep": "$k=1$과 $k=\\dfrac{13}{4}$를 구해 합 $\\dfrac{17}{4}$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "기울기 $1$인 직선 $y=x+k$가 $(-1, 0)$을 지날 때와 위로 볼록한 구간 $y=-x^2+2x+3$에 접할 때를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $f(x)=|x^2-2x-3|$의 그래프와 직선 $y=x+k$가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "모든 실수 $k$의 값의 합을 구하고,"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=1-4(k-3)=13-4k=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "교점",
            "src": "solution",
            "quote": "(이때 교점의 $x$좌표는 $-1, 2, 4$로 서로 다른 $3$개이다.)",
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
    "rpmPrimaryRecordId": "H1-RPM-035"
  },
  {
    "id": 22,
    "problemTypeKey": "PT_H1_POLY_DIVISION",
    "templateKey": "TPL_H1_POLY_DIVISION_IDENTITY",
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
    "standardUnitKey": "H15-SA-02",
    "subUnitKey": "H15-SA-02-REMAINDER_FACTOR",
    "conceptClusterKey": "H15-SA-02-REMAINDER_FACTOR",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "고차식 조건"
    ],
    "content": "$x^2$의 계수가 $a$인 이차다항식 $f(x)$를 $x+1$로 나누었을 때의 몫이 $Q_1(x)$, 나머지가 $a$이고, $x^2$의 계수가 $b$인 이차다항식 $g(x)$를 $x+2$로 나누었을 때의 몫이 $Q_2(x)$, 나머지가 $b$이다. $x^2=-1$의 한 근 $w$에 대하여 $Q_1(w^3+2w^2+w)=2$, $Q_2(w^3+w^2+w)=2$일 때, $xf(x)+xg(x)$를 $x^2+3x+2$로 나누었을 때의 몫과 나머지를 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "몫: $(a+b)x+4$, 나머지: $(a+b-6)x-8$",
    "solution": "$w^2=-1$이므로 $w^3=-w$이다.\n$w^3+2w^2+w=-w-2+w=-2$, $w^3+w^2+w=-w-1+w=-1$이므로 $Q_1(-2)=2$, $Q_2(-1)=2$이다.\n$f(x)=(x+1)Q_1(x)+a$에서 $Q_1(x)=ax+k$라 하면 $Q_1(-2)=-2a+k=2 \\implies k=2a+2$이므로\n$f(x)=(x+1)(ax+2a+2)+a=ax^2+(3a+2)x+(3a+2)$이다.\n$g(x)=(x+2)Q_2(x)+b$에서 $Q_2(x)=bx+m$이라 하면 $Q_2(-1)=-b+m=2 \\implies m=b+2$이므로\n$g(x)=(x+2)(bx+b+2)+b=bx^2+(3b+2)x+(3b+4)$이다.\n$H(x)=xf(x)+xg(x)=(a+b)x^3+(3a+3b+4)x^2+(3a+3b+6)x$라 하자.\n$x^2+3x+2=(x+1)(x+2)$로 나눈 몫을 $(a+b)x+c$, 나머지를 $px+q$라 하면\n$H(-1)=-f(-1)-g(-1)=-a-(b+2)=-a-b-2=-p+q$,\n$H(-2)=-2f(-2)-2g(-2)=-2(a-2)-2b=-2a-2b+4=-2p+q$이다.\n두 식을 빼면 $p=a+b-6$, $q=-8$이므로 나머지는 $(a+b-6)x-8$이다.\n또한 $H(x)=(x^2+3x+2)\\{(a+b)x+c\\}+(a+b-6)x-8$에서 $x^2$의 계수를 비교하면 $3(a+b)+c=3a+3b+4 \\implies c=4$이다.\n따라서 몫은 $(a+b)x+4$, 나머지는 $(a+b-6)x-8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 차수 축소와 다항식 나눗셈 항등식을 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치 대입과 계수 비교로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 $w^2=-1$의 차수 축소로 $Q_1, Q_2$의 함숫값을 구한 뒤, $xf(x)+xg(x)$를 이차식으로 나눈 몫과 나머지를 구하는 서술형 문항이다.",
    "primaryMethod": "$w^3+2w^2+w=-2$, $w^3+w^2+w=-1$을 이용해 $Q_1(-2)=2$, $Q_2(-1)=2$를 구하고 나머지정리를 적용한다.",
    "decisiveStep": "나머지 $(a+b-6)x-8$과 $x^2$ 계수 비교로 몫 $(a+b)x+4$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$w^3+2w^2+w=-2$, $w^3+w^2+w=-1$을 이용해 $Q_1(-2)=2$, $Q_2(-1)=2$를 구하고 나머지정리를 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_효천고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "이차다항식 $f(x)$를 $x+1$로 나누었을 때의"
          }
        ],
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "몫과 나머지를 구하고,"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$H(-1)=-f(-1)-g(-1)=-a-(b+2)=-a-b-2=-p+q$,",
            "evidenceType": "IMPLIED",
            "justification": "x^2+3x+2의 두 근 -1, -2를 대입해 나머지를 구함"
          }
        ],
        "condition": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$x^2$의 계수를 비교하면 $3(a+b)+c=3a+3b+4",
            "evidenceType": "IMPLIED",
            "justification": "이차항 계수 비교로 몫의 상수항 c를 결정함"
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
