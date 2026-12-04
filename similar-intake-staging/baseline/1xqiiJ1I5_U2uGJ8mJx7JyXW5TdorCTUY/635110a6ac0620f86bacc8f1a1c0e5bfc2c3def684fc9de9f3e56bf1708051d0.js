/* 2025학년도 금당고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "25_금당고_1학기_중간_고1_유사2";
window.examDisplayTitle = "25_금당고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "25_금당고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/25_금당고_1학기_중간_고1_기출.js",
  "examFolder": "1mid",
  "grade": "고1",
  "curriculum": "2022",
  "generationMode": "EXAM_FOLLOWUP",
  "difficultyProfile": "SOURCE_BALANCED",
  "round": 2,
  "questionCount": 22,
  "totalScore": 100,
  "generatedAt": "2026-11-28"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "켤레복소수"
    ],
    "content": "복소수 $z$의 켤레복소수 $\\overline{z}$가 $3-5i$일 때, $z+2\\overline{z}$의 값은? (단, $i=\\sqrt{-1}$) (3.5점)",
    "choices": [
      "$9+5i$",
      "$9-5i$",
      "$3-10i$",
      "$-9-5i$",
      "$9+10i$"
    ],
    "answer": "②",
    "solution": "$\\overline{z}=3-5i$이므로 $z=3+5i$\n따라서 $z+2\\overline{z}=(3+5i)+2(3-5i)=9-5i$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수의 뜻과 덧셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레 변환과 동류항 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "주어진 켤레복소수 $\\overline{z}$로부터 원래 복소수 $z$를 구한 뒤 $z+2\\overline{z}$를 계산하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$\\overline{z}=3-5i$로부터 $z=3+5i$를 구해 $z+2\\overline{z}$를 계산한다.",
    "decisiveStep": "$(3+5i)+2(3-5i)=9-5i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "켤레복소수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_NORM",
      "why": "$\\overline{z}=3-5i$로부터 $z=3+5i$를 구해 $z+2\\overline{z}$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q01",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$z+2\\overline{z}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "stem",
            "quote": "켤레복소수 $\\overline{z}$가 $3-5i$일 때"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z$의"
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
    "sourceQid": "2",
    "sourceQuestionNo": "2",
    "displayNo": "2",
    "sourceOrdinal": 2,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "다항식 $(2x-1)(4x^2+ax+b)$를 전개한 식이 $8x^3-1$일 때, 상수 $a, b$에 대하여 $a+b$의 값은? (3.5점)",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "②",
    "solution": "$8x^3-1=(2x)^3-1^3=(2x-1)(4x^2+2x+1)$\n따라서 $a=2, b=1$이므로 $a+b=2+1=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "세제곱 차 곱셈공식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "공식 비교만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 차 곱셈공식을 역으로 이용해 전개 결과 $8x^3-1$로부터 인수의 계수 $a, b$를 구하는 문항이다.",
    "level": "하",
    "primaryMethod": "$8x^3-1=(2x-1)(4x^2+2x+1)$과 계수를 비교해 $a=2, b=1$을 구한다.",
    "decisiveStep": "$a+b=2+1=3$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$8x^3-1=(2x-1)(4x^2+2x+1)$과 계수를 비교해 $a=2, b=1$을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$8x^3-1=(2x)^3-1^3=(2x-1)(4x^2+2x+1)$",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 공식을 적용해 계수를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(2x-1)(4x^2+ax+b)$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$에 대하여"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 덧셈과 뺄셈",
    "tags": [
      "다항식의 연산",
      "다항식의 덧셈과 뺄셈",
      "다항식의 덧셈·뺄셈"
    ],
    "content": "두 다항식 $A=2x^2-xy+y^2$, $B=x^2+2xy-y^2$에 대하여 다항식 $3A-2B-(A-B)$를 간단히 한 식의 모든 항의 계수의 합은? (3.5점)",
    "choices": [
      "$2$",
      "$4$",
      "$6$",
      "$8$",
      "$10$"
    ],
    "answer": "①",
    "solution": "$3A-2B-(A-B)=2A-B=2(2x^2-xy+y^2)-(x^2+2xy-y^2)=3x^2-4xy+3y^2$\n따라서 모든 항의 계수의 합은 $3-4+3=2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 덧셈·뺄셈 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "동류항 정리 후 계수 합산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 덧셈·뺄셈 식 $3A-2B-(A-B)$를 먼저 $2A-B$로 간단히 한 뒤 모든 항의 계수 합을 구한다.",
    "level": "하",
    "primaryMethod": "$3A-2B-(A-B)=2A-B$를 계산한 식 $3x^2-4xy+3y^2$에서 계수를 더한다.",
    "decisiveStep": "$3-4+3=2$를 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$3A-2B-(A-B)=2A-B$를 계산한 식 $3x^2-4xy+3y^2$에서 계수를 더한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "모든 항의 계수의 합은?"
          }
        ],
        "method": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 다항식 $A=2x^2-xy+y^2$, $B=x^2+2xy-y^2$"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $3A-2B-(A-B)$"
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
    "sourceQid": "4",
    "sourceQuestionNo": "4",
    "displayNo": "4",
    "sourceOrdinal": 4,
    "points": 3.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "$(4-3i)-\\overline{(2+5i)}$의 값은? (단, $i=\\sqrt{-1}$) (3.5점)",
    "choices": [
      "$2-8i$",
      "$2+8i$",
      "$6-2i$",
      "$2-2i$",
      "$2+2i$"
    ],
    "answer": "⑤",
    "solution": "$(4-3i)-\\overline{(2+5i)}=(4-3i)-(2-5i)=(4-2)+(-3+5)i=2+2i$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수의 뺄셈과 켤레복소수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "켤레 변환 후 뺄셈 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "켤레복소수 변환 후 복소수의 뺄셈을 수행하는 기본 연산 문항이다.",
    "level": "하",
    "primaryMethod": "$\\overline{2+5i}=2-5i$로 바꾼 뒤 실수부분과 허수부분끼리 뺀다.",
    "decisiveStep": "$(4-3i)-(2-5i)=2+2i$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "$\\overline{2+5i}=2-5i$로 바꾼 뒤 실수부분과 허수부분끼리 뺀다."
    },
    "crossConceptKeys": [
      "CC_COMPLEX_CONJUGATE_PROPERTIES"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$(4-3i)-\\overline{(2+5i)}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$(4-3i)-\\overline{(2+5i)}=(4-3i)-(2-5i)=(4-2)+(-3+5)i=2+2i$",
            "evidenceType": "IMPLIED",
            "justification": "켤레복소수 변환 후 차를 구함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "$(4-3i)-\\overline{(2+5i)}$"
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
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.7,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_GRAPH",
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "이차함수 $y=x^2-2x+5$의 그래프와 직선 $y=2x+1$의 서로 다른 교점의 개수는? (3.7점)",
    "choices": [
      "$0$",
      "$1$",
      "$2$",
      "$3$",
      "$4$"
    ],
    "answer": "②",
    "solution": "$x^2-2x+5=2x+1\\implies x^2-4x+4=0\\implies (x-2)^2=0$\n중근 $x=2$를 가지므로 서로 다른 교점의 개수는 $1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수와 직선의 교점 개수 판별 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "연립방정식 완전제곱 확인만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수의 그래프와 직선을 연립해 판별식으로 교점의 개수를 판정하는 기본 문항이다.",
    "level": "하",
    "primaryMethod": "$x^2-2x+5=2x+1$을 정리한 $x^2-4x+4=0$의 판별식 $D=0$임을 확인한다.",
    "decisiveStep": "중근을 가지므로 교점의 개수는 $1$개임을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "$x^2-2x+5=2x+1$을 정리한 $x^2-4x+4=0$의 판별식 $D=0$임을 확인한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_DOUBLE_ROOT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "서로 다른 교점의 개수는?"
          }
        ],
        "method": [
          {
            "term": "중근",
            "src": "solution",
            "quote": "중근 $x=2$를 가지므로",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2-2x+5$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=2x+1$"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $P(x)=x^3+ax^2-3x+4$를 $x+1$로 나누었을 때의 나머지가 $8$이다. $P(x)$를 $x-2$로 나누었을 때의 나머지는? (단, $a$는 실수) (3.7점)",
    "choices": [
      "$10$",
      "$12$",
      "$14$",
      "$16$",
      "$18$"
    ],
    "answer": "③",
    "solution": "나머지정리에 의하여 $P(-1)=-1+a+3+4=a+6=8\\implies a=2$\n따라서 $P(x)=x^3+2x^2-3x+4$이므로 구하는 나머지는 $P(2)=8+8-6+4=14$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입 두 번만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "일차식으로 나눈 나머지 조건으로 미정계수 $a$를 구한 뒤 다른 일차식으로 나눈 나머지를 계산하는 문항이다.",
    "level": "중",
    "primaryMethod": "$P(-1)=8$에서 $a=2$를 구해 $P(2)$를 계산한다.",
    "decisiveStep": "$P(2)=8+8-6+4=14$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(-1)=8$에서 $a=2$를 구해 $P(2)$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x-2$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "나머지정리에 의하여 $P(-1)=-1+a+3+4=a+6=8\\implies a=2$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2-3x+4$"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "$a$는 실수"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "고차식 전개"
    ],
    "content": "다항식 $(2x-1)(x^2+ax-3)$의 전개식에서 $x^2$의 계수가 $5$일 때, $x$의 계수는? (단, $a$는 상수) (3.8점)",
    "choices": [
      "$-11$",
      "$-9$",
      "$-7$",
      "$-5$",
      "$-3$"
    ],
    "answer": "②",
    "solution": "전개식에서 $x^2$항은 $2x\\cdot ax+(-1)\\cdot x^2=(2a-1)x^2$이므로 $2a-1=5\\implies a=3$\n$x$항은 $2x\\cdot(-3)+(-1)\\cdot ax=(-6-a)x$이므로 $x$의 계수는 $-6-3=-9$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개 계수 역산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차항·일차항 계수 추출만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식의 곱에서 $x^2$의 계수 조건으로 미정계수 $a$를 역산한 뒤 $x$의 계수를 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$x^2$의 계수 $2a-1=5$에서 $a=3$을 구해 $x$의 계수 $-6-a$를 계산한다.",
    "decisiveStep": "$x$의 계수 $-6-3=-9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "고차식 전개"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "$x^2$의 계수 $2a-1=5$에서 $a=3$을 구해 $x$의 계수 $-6-a$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "$x$의 계수는?"
          }
        ],
        "method": [
          {
            "term": "전개",
            "src": "stem",
            "quote": "전개식에서"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(2x-1)(x^2+ax-3)$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "$a$는 상수"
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
    "points": 3.8,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "수치대입법"
    ],
    "content": "다항식 $(x^3-2x^2+4x-3)(2x+3)$을 전개하였을 때, $x$의 홀수 차수 항의 계수의 합은? (3.8점)",
    "choices": [
      "$-5$",
      "$0$",
      "$3$",
      "$5$",
      "$10$"
    ],
    "answer": "④",
    "solution": "$f(x)=(x^3-2x^2+4x-3)(2x+3)=a_4x^4+a_3x^3+a_2x^2+a_1x+a_0$라 하면\n$f(1)=a_4+a_3+a_2+a_1+a_0=(1-2+4-3)(2+3)=0$\n$f(-1)=a_4-a_3+a_2-a_1+a_0=(-1-2-4-3)(-2+3)=-10$\n두 식을 빼면 $2(a_3+a_1)=10\\implies a_3+a_1=5$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법을 이용한 홀수 차수 계수 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "$x=1, -1$ 대입 후 차 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 곱을 직접 전개하지 않고 $x=1$과 $x=-1$을 대입해 홀수 차수 항의 계수 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=(x^3-2x^2+4x-3)(2x+3)$에 $x=1, -1$을 대입해 $\\frac{f(1)-f(-1)}{2}$를 계산한다.",
    "decisiveStep": "$f(1)=0$, $f(-1)=-10$으로부터 홀수 차수 계수의 합 $5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "$f(x)=(x^3-2x^2+4x-3)(2x+3)$에 $x=1, -1$을 대입해 $\\frac{f(1)-f(-1)}{2}$를 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "계수",
            "src": "stem",
            "quote": "홀수 차수 항의 계수의 합은?"
          }
        ],
        "method": [
          {
            "term": "수치대입법",
            "src": "solution",
            "quote": "$f(1)=a_4+a_3+a_2+a_1+a_0=(1-2+4-3)(2+3)=0$",
            "evidenceType": "IMPLIED",
            "justification": "x=1과 x=-1을 대입하여 홀수 차수 계수 합을 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $(x^3-2x^2+4x-3)(2x+3)$"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-03",
    "subUnitKey": "H22-C-03-FACTORIZATION",
    "conceptClusterKey": "H22-C-03-FACTORIZATION",
    "category": "인수분해 > 인수분해의 활용",
    "tags": [
      "인수분해",
      "인수분해의 활용",
      "수의 계산"
    ],
    "content": "$N=23^3-4\\times 23^2-11\\times 23+30$이라 할 때, 자연수 $N$의 양의 약수의 개수는? (4.0점)",
    "choices": [
      "$24$",
      "$36$",
      "$48$",
      "$60$",
      "$72$"
    ],
    "answer": "③",
    "solution": "$P(x)=x^3-4x^2-11x+30$이라 하면 $P(2)=8-16-22+30=0$\n조립제법을 이용하면 $P(x)=(x-2)(x^2-2x-15)=(x-2)(x-5)(x+3)$\n$x=23$을 대입하면 $N=21\\times 18\\times 26=(3\\cdot 7)\\times(2\\cdot 3^2)\\times(2\\cdot 13)=2^2\\times 3^3\\times 7\\times 13$\n따라서 양의 약수의 개수는 $(2+1)(3+1)(1+1)(1+1)=48$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 인수분해를 이용한 약수의 개수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법 인수분해와 소인수분해만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "수의 식을 삼차다항식으로 치환해 인수정리로 인수분해한 뒤 소인수분해를 통해 약수의 개수를 구한다.",
    "level": "중",
    "primaryMethod": "$23=x$로 두고 $x^3-4x^2-11x+30=(x-2)(x-5)(x+3)$으로 인수분해한다.",
    "decisiveStep": "$N=21\\times 18\\times 26=2^2\\cdot 3^3\\cdot 7\\cdot 13$에서 약수의 개수 $3\\cdot 4\\cdot 2\\cdot 2=48$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해의 활용",
      "l4": "수의 계산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_APPLICATION",
      "why": "$23=x$로 두고 $x^3-4x^2-11x+30=(x-2)(x-5)(x+3)$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "개수",
            "src": "stem",
            "quote": "자연수 $N$의 양의 약수의 개수는?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "$P(x)=(x-2)(x^2-2x-15)=(x-2)(x-5)(x+3)$",
            "evidenceType": "IMPLIED",
            "justification": "삼차다항식을 인수분해하여 수의 소인수분해를 구함"
          }
        ],
        "given": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $N$의"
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
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "복소수 $\\dfrac{a-2i}{2+i}$의 실수부분에서 허수부분을 뺀 값이 $4$일 때, 실수 $a$의 값은? (단, $i=\\sqrt{-1}$) (4.0점)",
    "choices": [
      "$3$",
      "$4$",
      "$5$",
      "$6$",
      "$7$"
    ],
    "answer": "④",
    "solution": "$\\dfrac{a-2i}{2+i}=\\dfrac{(a-2i)(2-i)}{(2+i)(2-i)}=\\dfrac{(2a-2)+(-a-4)i}{5}$\n실수부분이 $\\dfrac{2a-2}{5}$, 허수부분이 $\\dfrac{-a-4}{5}$이므로\n$\\dfrac{2a-2}{5}-\\dfrac{-a-4}{5}=\\dfrac{3a+2}{5}=4\\implies 3a+2=20\\implies a=6$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 실수화와 실수부·허수부 계산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "분모 실수화 후 일차방정식 풀이만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수의 나눗셈에서 분모의 실수화 후 실수부분과 허수부분의 차 조건으로 미지수를 구한다.",
    "level": "중",
    "primaryMethod": "분모 $2+i$를 실수화해 실수부분 $\\frac{2a-2}{5}$와 허수부분 $\\frac{-a-4}{5}$를 구한 뒤 차를 $4$로 둔다.",
    "decisiveStep": "$\\frac{3a+2}{5}=4$에서 $a=6$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "분모 $2+i$를 실수화해 실수부분 $\\frac{2a-2}{5}$와 허수부분 $\\frac{-a-4}{5}$를 구한 뒤 차를 $4$로 둔다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "실수 $a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "실수부분",
            "src": "stem",
            "quote": "실수부분에서 허수부분을 뺀 값이 $4$일 때"
          },
          {
            "term": "허수부분",
            "src": "stem",
            "quote": "실수부분에서 허수부분을 뺀 값이 $4$일 때"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $\\dfrac{a-2i}{2+i}$의"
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
    "id": 11,
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4.0,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 이차방정식의 근",
    "tags": [
      "이차방정식",
      "이차방정식의 근",
      "판별식"
    ],
    "content": "이차방정식 $x^2-(2k+a)x+k^2-4k+b=0$이 실수 $k$의 값에 관계없이 항상 중근을 가지도록 하는 두 실수 $a, b$에 대하여 $a+b$의 값은? (4.0점)",
    "choices": [
      "$-3$",
      "$-2$",
      "$-1$",
      "$0$",
      "$1$"
    ],
    "answer": "④",
    "solution": "항상 중근을 가지므로 판별식 $D=(2k+a)^2-4(k^2-4k+b)=(4a+16)k+(a^2-4b)=0$\n실수 $k$의 값에 관계없이 성립해야 하므로 $4a+16=0\\implies a=-4$, $a^2-4b=0\\implies b=4$\n따라서 $a+b=-4+4=0$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "중근 조건과 항등식 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식의 $k$ 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "중근 조건 $D=0$이 실수 $k$에 대한 항등식이 되도록 미정계수 $a, b$를 결정한다.",
    "level": "중",
    "primaryMethod": "판별식 $D=(4a+16)k+(a^2-4b)=0$에서 $k$의 계수와 상수항을 $0$으로 둔다.",
    "decisiveStep": "$a=-4, b=4$를 구하여 $a+b=0$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D=(4a+16)k+(a^2-4b)=0$에서 $k$의 계수와 상수항을 $0$으로 둔다."
    },
    "crossConceptKeys": [
      "CC_DISCRIMINANT",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_DOUBLE_ROOT",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(2k+a)^2-4(k^2-4k+b)=(4a+16)k+(a^2-4b)=0$",
            "evidenceType": "NAMED"
          },
          {
            "term": "항등식",
            "src": "solution",
            "quote": "실수 $k$의 값에 관계없이 성립해야 하므로",
            "evidenceType": "IMPLIED",
            "justification": "k에 대한 항등식 조건을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-(2k+a)x+k^2-4k+b=0$"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "항상 중근을 가지도록 하는"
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
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 나머지정리",
    "tags": [
      "항등식과 나머지정리",
      "나머지정리",
      "일차식으로 나눈 나머지"
    ],
    "content": "다항식 $f(x)$를 $x^2-5x+6$으로 나누었을 때의 나머지가 $x+3$이고, $x-1$로 나누었을 때의 나머지가 $10$이다. 다항식 $f(x)$를 $(x-1)(x-2)(x-3)$으로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(x)$를 $x+2$로 나누었을 때의 나머지는? (4.0점)",
    "choices": [
      "$61$",
      "$63$",
      "$65$",
      "$67$",
      "$69$"
    ],
    "answer": "①",
    "solution": "$x^2-5x+6=(x-2)(x-3)$이므로 $R(x)$를 $(x-2)(x-3)$으로 나눈 나머지는 $x+3$이다.\n따라서 $R(x)=a(x-2)(x-3)+x+3$이라 둘 수 있다.\n$R(1)=f(1)=10$이므로 $a(-1)(-2)+1+3=10\\implies 2a=6\\implies a=3$\n그러므로 $R(x)=3(x-2)(x-3)+x+3$이고, 구하는 나머지는 $R(-2)=3(-4)(-5)-2+3=61$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 나눗셈 나머지 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "나머지 식 설정과 수치대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차식으로 나눈 나머지와 일차식으로 나눈 나머지를 결합해 삼차식으로 나눈 나머지 $R(x)$를 구한 뒤 $R(-2)$를 계산한다.",
    "level": "중",
    "primaryMethod": "$R(x)=a(x-2)(x-3)+x+3$으로 두고 $R(1)=f(1)=10$을 대입해 $a=3$을 구한다.",
    "decisiveStep": "$R(x)=3(x-2)(x-3)+x+3$에서 $R(-2)=61$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$R(x)=a(x-2)(x-3)+x+3$으로 두고 $R(1)=f(1)=10$을 대입해 $a=3$을 구한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$R(x)$를 $x+2$로 나누었을 때의 나머지는?"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "$R(1)=f(1)=10$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x-1로 나눈 나머지 조건으로 미정계수 a를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2-5x+6$으로 나누었을 때의 나머지가 $x+3$이고"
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
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "복소수 $z=\\dfrac{1+i}{1-i}$에 대하여 $z+\\dfrac{1}{z}+z^2+\\dfrac{1}{z^2}+z^3+\\dfrac{1}{z^3}+\\cdots+z^{35}+\\dfrac{1}{z^{35}}$의 값은? (단, $i=\\sqrt{-1}$) (4.2점)",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "$z=\\dfrac{1+i}{1-i}=\\dfrac{(1+i)^2}{2}=i$이므로 $\\dfrac{1}{z}=-i$이다.\n$z+\\dfrac{1}{z}=0$, $z^2+\\dfrac{1}{z^2}=-2$, $z^3+\\dfrac{1}{z^3}=0$, $z^4+\\dfrac{1}{z^4}=2$이므로 연속한 $4$개 쌍의 합은 $0$이다.\n$35=4\\times 8+3$이므로 구하는 값은 $0+(-2)+0=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 거듭제곱의 주기성 합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "4주기 소거 계산만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$z=\\frac{1+i}{1-i}=i$의 $4$주기성을 이용해 $z^k+\\frac{1}{z^k}$의 $35$항 합을 구하는 문항이다.",
    "level": "중",
    "primaryMethod": "$z=i$에서 $z^k+\\frac{1}{z^k}$가 $0, -2, 0, 2$를 주기로 반복됨을 확인하고 $35=4\\times 8+3$을 적용한다.",
    "decisiveStep": "앞의 $32$개 쌍의 합 $0$에 $k=33, 34, 35$의 합 $0+(-2)+0=-2$를 더한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$z=i$에서 $z^k+\\frac{1}{z^k}$가 $0, -2, 0, 2$를 주기로 반복됨을 확인하고 $35=4\\times 8+3$을 적용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "의 값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "연속한 $4$개 쌍의 합은 $0$이다.",
            "evidenceType": "IMPLIED",
            "justification": "z=i의 4주기성을 이용해 4쌍씩 소거함"
          }
        ],
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{1+i}{1-i}$에 대하여"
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
    "id": 14,
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-06",
    "subUnitKey": "H22-C-06-HIGHER_INEQUALITY",
    "conceptClusterKey": "H22-C-06-HIGHER_INEQUALITY",
    "category": "여러 가지 부등식 > 이차부등식",
    "tags": [
      "여러 가지 부등식",
      "이차부등식",
      "근의 위치와 해"
    ],
    "content": "이차방정식 $x^2+2nx-7n+6=0$의 한 근은 $2$보다 작고, 다른 한 근은 $2$보다 크도록 하는 정수 $n$의 최솟값은? (4.2점)",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "①",
    "solution": "$f(x)=x^2+2nx-7n+6$이라 하면 아래로 볼록한 포물선의 두 $x$절편 사이에 $2$가 있어야 하므로 $f(2)<0$이어야 한다.\n$f(2)=4+4n-7n+6=10-3n<0\\implies n>\\dfrac{10}{3}$\n따라서 정수 $n$의 최솟값은 $4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식 근의 분리 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "8",
          "-22"
        ],
        "domain": [
          -11,
          3
        ],
        "viewport": [
          -12,
          4,
          -40,
          10
        ],
        "requiredPoints": [
          {
            "id": "P",
            "x": 2,
            "y": -2
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "n=4일 때 f(2)=-2<0이므로 2보다 작은 근과 2보다 큰 근을 갖는다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식의 두 근 사이에 특정 수 $2$가 위치할 조건($f(2)<0$)으로 정수 $n$의 최솟값을 구한다.",
    "level": "중",
    "primaryMethod": "$f(x)=x^2+2nx-7n+6$에서 두 근 사이에 $2$가 있으려면 $f(2)<0$이어야 함을 이용한다.",
    "decisiveStep": "$10-3n<0$에서 $n>\\frac{10}{3}$이므로 정수 $n$의 최솟값 $4$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 부등식",
      "l3": "이차부등식",
      "l4": "근의 위치와 해"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_INEQUALITY",
      "templateKey": "TPL_H1_QUADRATIC_INEQUALITY_SIGN_INTERVAL",
      "why": "$f(x)=x^2+2nx-7n+6$에서 두 근 사이에 $2$가 있으려면 $f(2)<0$이어야 함을 이용한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_INTEGER"
    ],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "정수",
            "src": "stem",
            "quote": "정수 $n$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "이차함수",
            "src": "solution",
            "quote": "$f(x)=x^2+2nx-7n+6$이라 하면 아래로 볼록한 포물선의",
            "evidenceType": "IMPLIED",
            "justification": "이차함수 그래프의 함숫값 부호로 근의 분리를 판정함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2+2nx-7n+6=0$"
          }
        ],
        "condition": [
          {
            "term": "실근",
            "src": "stem",
            "quote": "한 근은 $2$보다 작고, 다른 한 근은 $2$보다 크도록"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 항등식",
    "tags": [
      "항등식과 나머지정리",
      "항등식",
      "미정계수법"
    ],
    "content": "다항식 $f(x)$가 모든 실수 $x$에 대하여 등식 $3f(x)f(-x)=f(x^2)$을 만족시킬 때, &lt;보기&gt;에서 옳은 것만을 있는 대로 고른 것은? (4.3점)<br>&lt;보기&gt;<br>ㄱ. $f(0)=0$ 또는 $f(0)=\\dfrac{1}{3}$<br>ㄴ. $f(x)$가 $x-1$을 인수로 갖지 않으면 $f(x)-\\dfrac{1}{3}$은 $x+1$을 인수로 갖는다.<br>ㄷ. 차수가 $2$이고 최고차항의 계수가 $\\dfrac{1}{3}$인 $f(x)$의 개수는 $4$이다.",
    "choices": [
      "ㄱ",
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "answer": "⑤",
    "solution": "ㄱ. $x=0$을 대입하면 $3\\{f(0)\\}^2=f(0)\\implies f(0)=0$ 또는 $f(0)=\\dfrac{1}{3}$ (참)\nㄴ. $x=1$을 대입하면 $3f(1)f(-1)=f(1)$이고 $f(1)\\ne 0$이므로 $f(-1)=\\dfrac{1}{3}$이다. 즉 $f(x)-\\dfrac{1}{3}$은 $x+1$을 인수로 갖는다. (참)\nㄷ. $f(x)=\\dfrac{1}{3}x^2+ax+b$라 하면 $3\\left\\{\\left(\\dfrac{1}{3}x^2+b\\right)^2-a^2x^2\\right\\}=\\dfrac{1}{3}x^4+(2b-3a^2)x^2+3b^2=\\dfrac{1}{3}x^4+ax^2+b$\n$3b^2=b\\implies b=0$ 또는 $b=\\dfrac{1}{3}$\n$b=0$이면 $-3a^2=a\\implies a=0, -\\dfrac{1}{3}$ ($2$개), $b=\\dfrac{1}{3}$이면 $\\dfrac{2}{3}-3a^2=a\\implies (3a-1)(3a+2)=0\\implies a=\\dfrac{1}{3}, -\\dfrac{2}{3}$ ($2$개)로 총 $4$개 (참)\n따라서 옳은 것은 ㄱ, ㄴ, ㄷ이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 항등식 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입과 계수 비교만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "항등식 $3f(x)f(-x)=f(x^2)$에서 수치대입과 이차다항식 계수 비교로 세 명제의 참·거짓을 판별한다.",
    "level": "상",
    "primaryMethod": "$x=0, 1$을 대입해 ㄱ, ㄴ을 검증하고 $f(x)=\\frac{1}{3}x^2+ax+b$의 계수 비교로 $4$개를 찾는다.",
    "decisiveStep": "$b=0$일 때 $2$개, $b=\\frac{1}{3}$일 때 $2$개로 총 $4$개가 존재해 ㄱ, ㄴ, ㄷ 모두 참임을 밝힌다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "미정계수법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
      "why": "$x=0, 1$을 대입해 ㄱ, ㄴ을 검증하고 $f(x)=\\frac{1}{3}x^2+ax+b$의 계수 비교로 $4$개를 찾는다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [
      "COND_FOR_ALL_REAL_X",
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "DEEP_COMPOSITE",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x+1$을 인수로 갖는다."
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "$3b^2=b\\implies b=0$ 또는 $b=\\dfrac{1}{3}$",
            "evidenceType": "IMPLIED",
            "justification": "이차식 대입 후 계수를 비교해 가능한 개수를 구함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$가 모든 실수 $x$에 대하여"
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
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_EQUATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_EQUATION",
    "category": "이차방정식 > 근과 계수의 관계",
    "tags": [
      "이차방정식",
      "근과 계수의 관계",
      "근으로 방정식 구성"
    ],
    "content": "$x$에 대한 이차방정식 $x^2-3ax+a+2=0$의 두 근 $\\alpha, \\beta$가 다음 조건을 만족시킬 때, $a+b+c$의 값은? (4.3점)<br>(가) $\\alpha^2\\beta+\\alpha\\beta^2=24$, $\\alpha\\beta>0$<br>(나) 두 수 $a-2, a+2$를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식은 $x^2+bx+c=0$이다.",
    "choices": [
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$",
      "$-1$"
    ],
    "answer": "④",
    "solution": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3a$, $\\alpha\\beta=a+2$\n조건 (가)에서 $\\alpha\\beta(\\alpha+\\beta)=3a(a+2)=24\\implies a^2+2a-8=(a+4)(a-2)=0$\n$\\alpha\\beta=a+2>0$이므로 $a=2$\n조건 (나)의 두 근은 $0, 4$이므로 $x(x-4)=x^2-4x=0\\implies b=-4, c=0$\n따라서 $a+b+c=2+(-4)+0=-2$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "근과 계수의 관계와 이차방정식 작성 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "부호 조건 필터링과 방정식 작성만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근과 계수의 관계와 부호 조건 $\\alpha\\beta>0$으로 $a$를 결정한 뒤 새로운 두 근으로 이차방정식 계수를 구한다.",
    "level": "상",
    "primaryMethod": "$\\alpha\\beta(\\alpha+\\beta)=3a(a+2)=24$를 풀어 $a+2>0$인 $a=2$를 찾고 $0, 4$를 근으로 하는 방정식을 세운다.",
    "decisiveStep": "$x^2-4x=0$에서 $b=-4, c=0$을 구해 $a+b+c=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha\\beta(\\alpha+\\beta)=3a(a+2)=24$를 풀어 $a+2>0$인 $a=2$를 찾고 $0, 4$를 근으로 하는 방정식을 세운다."
    },
    "crossConceptKeys": [
      "CC_VIETA_FORMULAS_QUADRATIC"
    ],
    "conditionKeys": [],
    "integrationPattern": "SEQUENTIAL",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$a+b+c$의 값은?"
          }
        ],
        "method": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에 의하여 $\\alpha+\\beta=3a$, $\\alpha\\beta=a+2$",
            "evidenceType": "NAMED"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-3ax+a+2=0$의 두 근"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "solution",
            "quote": "$\\alpha\\beta=a+2>0$이므로 $a=2$",
            "evidenceType": "IMPLIED",
            "justification": "두 근의 곱이 양수라는 조건으로 a=-4를 배제함"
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
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-01",
    "subUnitKey": "H22-C-01-POLYNOMIAL_BASIC",
    "conceptClusterKey": "H22-C-01-POLYNOMIAL_BASIC",
    "category": "다항식의 연산 > 다항식의 곱셈",
    "tags": [
      "다항식의 연산",
      "다항식의 곱셈",
      "곱셈공식"
    ],
    "content": "$0$이 아닌 실수 $x$에 대하여 $x^2-4x+1=0$일 때, $x^5+\\dfrac{1}{x^5}$의 값은? (4.5점)",
    "choices": [
      "$716$",
      "$718$",
      "$720$",
      "$722$",
      "$724$"
    ],
    "answer": "⑤",
    "solution": "$x\\ne 0$이므로 양변을 $x$로 나누면 $x+\\dfrac{1}{x}=4$\n$x^2+\\dfrac{1}{x^2}=4^2-2=14$, $x^3+\\dfrac{1}{x^3}=4^3-3(4)=52$\n따라서 $x^5+\\dfrac{1}{x^5}=\\left(x^2+\\dfrac{1}{x^2}\\right)\\left(x^3+\\dfrac{1}{x^3}\\right)-\\left(x+\\dfrac{1}{x}\\right)=14\\times 52-4=724$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "역수 합의 고차식 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "곱셈공식 변형 대입만으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식을 $x$로 나누어 $x+\\frac{1}{x}=4$를 얻은 뒤 제곱·세제곱 식을 조합해 $x^5+\\frac{1}{x^5}$을 계산한다.",
    "level": "상",
    "primaryMethod": "$x^2+\\frac{1}{x^2}=14$, $x^3+\\frac{1}{x^3}=52$를 구해 $(x^2+\\frac{1}{x^2})(x^3+\\frac{1}{x^3})-(x+\\frac{1}{x})$를 계산한다.",
    "decisiveStep": "$14\\times 52-4=724$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$x^2+\\frac{1}{x^2}=14$, $x^3+\\frac{1}{x^3}=52$를 구해 $(x^2+\\frac{1}{x^2})(x^3+\\frac{1}{x^3})-(x+\\frac{1}{x})$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [
      "COND_REAL_COEFFICIENT"
    ],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "식의값",
            "src": "stem",
            "quote": "$x^5+\\dfrac{1}{x^5}$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$x^5+\\dfrac{1}{x^5}=\\left(x^2+\\dfrac{1}{x^2}\\right)\\left(x^3+\\dfrac{1}{x^3}\\right)-\\left(x+\\dfrac{1}{x}\\right)=14\\times 52-4=724$",
            "evidenceType": "IMPLIED",
            "justification": "제곱식과 세제곱식의 곱으로 5차 대칭식을 계산함"
          }
        ],
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x^2-4x+1=0$일 때"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "grid",
    "wide": false,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-04",
    "subUnitKey": "H22-C-04-COMPLEX_OPERATION",
    "conceptClusterKey": "H22-C-04-COMPLEX_OPERATION",
    "category": "복소수 > i의 거듭제곱",
    "tags": [
      "복소수",
      "i의 거듭제곱",
      "주기성"
    ],
    "content": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^n+\\left(\\dfrac{1-\\sqrt{3}i}{2}\\right)^n=0$을 만족시키는 자연수 $n$의 최솟값은? (단, $i=\\sqrt{-1}$) (4.5점)",
    "choices": [
      "$4$",
      "$8$",
      "$12$",
      "$16$",
      "$20$"
    ],
    "answer": "③",
    "solution": "$w_1=\\dfrac{1+i}{\\sqrt{2}}$, $w_2=\\dfrac{1-\\sqrt{3}i}{2}$라 하면 $w_1^2=i, w_1^4=-1, w_1^8=1$이고, $w_2^3=-1, w_2^6=1$이다.\n$w_1^n=-w_2^n$이 성립하려면 실수부분과 허수부분 비교에서 둘 다 실수 $\\pm 1$의 값을 가져야 한다.\n(i) $w_1^n=1, w_2^n=-1$: $n$은 $8$의 배수(짝수)이면서 $n\\equiv 3\\pmod 6$(홀수)이어야 하므로 불가능하다.\n(ii) $w_1^n=-1, w_2^n=1$: $n\\equiv 4\\pmod 8$이면서 $n$은 $6$의 배수여야 하므로 최소 자연수는 $n=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "두 복소수의 주기성 결합 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "8주기와 6주기의 공배수 판별만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "서로 다른 주기($8$주기와 $6$주기)를 가지는 두 복소수 거듭제곱의 합이 $0$이 되는 최소 자연수 $n$을 구한다.",
    "level": "상",
    "primaryMethod": "$w_1^n=-w_2^n$이 되려면 둘 다 실수 $\\pm 1$이어야 함을 밝히고 $n\\equiv 4\\pmod 8$과 $n\\equiv 0\\pmod 6$의 공통 최솟값을 찾는다.",
    "decisiveStep": "$n=12$에서 $w_1^{12}=-1, w_2^{12}=1$로 합이 $0$이 됨을 확인한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "i의 거듭제곱",
      "l4": "주기성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_POWER_ROOT",
      "templateKey": "TPL_H1_COMPLEX_I_PERIOD",
      "why": "$w_1^n=-w_2^n$이 되려면 둘 다 실수 $\\pm 1$이어야 함을 밝히고 $n\\equiv 4\\pmod 8$과 $n\\equiv 0\\pmod 6$의 공통 최솟값을 찾는다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_NATURAL_NUMBER"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "자연수 $n$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$w_1^2=i, w_1^4=-1, w_1^8=1$이고, $w_2^3=-1, w_2^6=1$이다.",
            "evidenceType": "IMPLIED",
            "justification": "두 복소수의 주기성을 비교해 합이 0이 되는 n을 찾음"
          }
        ],
        "given": [
          {
            "term": "거듭제곱",
            "src": "stem",
            "quote": "$\\left(\\dfrac{1+i}{\\sqrt{2}}\\right)^n+\\left(\\dfrac{1-\\sqrt{3}i}{2}\\right)^n=0$"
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
    "sourceQid": "19",
    "sourceQuestionNo": "19",
    "displayNo": "19",
    "sourceOrdinal": 19,
    "points": 4.5,
    "questionType": "단답형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "인수 판정"
    ],
    "content": "[단답형 1] 다음 조건을 만족시키는 모든 이차다항식 $P(x)$의 합을 $T(x)$라 할 때, $T(x)$를 $x-1$로 나누었을 때의 나머지를 구하시오. (4.5점)<br>(가) $P(1)P(-1)=0$<br>(나) 사차다항식 $P(x)\\{P(x)-1\\}$은 $x(x-3)$으로 나누어떨어진다.",
    "choices": [],
    "answer": "$3$",
    "solution": "조건 (나)에서 $P(0)=0$ 또는 $1$, $P(3)=0$ 또는 $1$이고, 조건 (가)에서 $P(1)=0$ 또는 $P(-1)=0$이다.\n(i) $P(0)=0, P(3)=0$: $P(1)=0$ 또는 $P(-1)=0$이면 이차다항식이 될 수 없다.\n(ii) $P(0)=1, P(3)=1$: $P(x)=ax(x-3)+1$에서 $P(1)=0\\implies P_1(x)=\\dfrac{1}{2}x(x-3)+1$, $P(-1)=0\\implies P_2(x)=-\\dfrac{1}{4}x(x-3)+1$\n(iii) $P(0)=0, P(3)=1$: $P(1)=0\\implies P_3(x)=\\dfrac{1}{6}x(x-1)$, $P(-1)=0\\implies P_4(x)=\\dfrac{1}{12}x(x+1)$\n(iv) $P(0)=1, P(3)=0$: $P(1)=0\\implies P_5(x)=\\dfrac{1}{3}(x-1)(x-3)$, $P(-1)=0\\implies P_6(x)=-\\dfrac{1}{3}(x+1)(x-3)$\n따라서 $T(1)=0+\\dfrac{3}{2}+0+\\dfrac{1}{6}+0+\\dfrac{4}{3}=3$",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차다항식 조건 결정 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "함숫값 조합 6개 분류와 대입만으로 완결된다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나눗셈 조건 $P(x)\\{P(x)-1\\}$과 근 조건 $P(1)P(-1)=0$을 만족하는 모든 이차다항식 $6$개를 케이스 분류해 합한 뒤 $T(1)$을 구한다.",
    "level": "상",
    "primaryMethod": "$(P(0), P(3))$의 $4$가지 경우와 $P(1)=0$ 또는 $P(-1)=0$을 조합해 $6$개의 이차다항식을 찾는다.",
    "decisiveStep": "$T(1)=P_2(1)+P_4(1)+P_6(1)=\\frac{3}{2}+\\frac{1}{6}+\\frac{4}{3}=3$을 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "인수 판정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$(P(0), P(3))$의 $4$가지 경우와 $P(1)=0$ 또는 $P(-1)=0$을 조합해 $6$개의 이차다항식을 찾는다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER"
    ],
    "conditionKeys": [],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q19",
      "format": "단답형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$T(x)$를 $x-1$로 나누었을 때의 나머지를 구하시오."
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "stem",
            "quote": "$x(x-3)$으로 나누어떨어진다."
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "모든 이차다항식 $P(x)$의 합을 $T(x)$라 할 때"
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
    "id": 20,
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.5,
    "questionType": "객관식",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "$k>0$을 만족시키는 실수 $k$에 대하여 이차함수 $f(x)=-x^2+4x+k$의 그래프와 직선 $y=x+2$가 서로 다른 두 점 $(\\alpha, f(\\alpha)), (\\beta, f(\\beta))$ ($\\alpha<\\beta$)에서 만난다. $\\alpha<x<\\beta$에서 함수 $f(x)$의 최댓값이 $10$일 때, $\\alpha \\le x \\le \\beta$에서 함수 $f(x)$의 최솟값은? (4.5점)",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answer": "①",
    "solution": "$-x^2+4x+k=x+2\\implies h(x)=x^2-3x+2-k=0$\n$h(2)=4-6+2-k=-k<0$이므로 항상 $\\alpha<2<\\beta$이다.\n$f(x)=-(x-2)^2+k+4$이므로 $\\alpha<x<\\beta$에서의 최댓값은 $f(2)=k+4=10\\implies k=6$\n$x^2-3x-4=(x+1)(x-4)=0$이므로 $\\alpha=-1, \\beta=4$\n따라서 $-1\\le x\\le 4$에서 최솟값은 축 $x=2$에서 가장 먼 $x=-1$일 때 $f(-1)=-1-4+6=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선 교점 구간의 최대·최소 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "-1",
          "4",
          "6"
        ],
        "domain": [
          -1,
          4
        ],
        "viewport": [
          -2,
          5,
          0,
          12
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            -1,
            4
          ]
        },
        "requiredPoints": [
          {
            "id": "A",
            "x": -1,
            "y": 1
          },
          {
            "id": "V",
            "x": 2,
            "y": 10
          },
          {
            "id": "B",
            "x": 4,
            "y": 6
          }
        ],
        "overlays": [
          {
            "kind": "line",
            "coefficients": [
              "1",
              "2"
            ],
            "label": "y=x+2"
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "k=6일 때 교점은 x=-1, 4이며 구간 [-1, 4]에서 최댓값 10, 최솟값 1을 갖는다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차함수와 직선의 두 교점 사이에 꼭짓점이 위치함을 확인해 최댓값으로부터 $k$를 구한 뒤 구간 최솟값을 구한다.",
    "level": "상",
    "primaryMethod": "교점 방정식에서 $k>0$일 때 $\\alpha<2<\\beta$임을 보이고 $f(2)=10$에서 $k=6$을 구해 $\\alpha=-1, \\beta=4$를 얻는다.",
    "decisiveStep": "꼭짓점에서 더 먼 $x=-1$에서의 최솟값 $f(-1)=1$을 구한다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "교점 방정식에서 $k>0$일 때 $\\alpha<2<\\beta$임을 보이고 $f(2)=10$에서 $k=6$을 구해 $\\alpha=-1, \\beta=4$를 얻는다."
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
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "goal": [
          {
            "term": "최솟값",
            "src": "stem",
            "quote": "함수 $f(x)$의 최솟값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=-(x-2)^2+k+4$이므로",
            "evidenceType": "IMPLIED",
            "justification": "꼭짓점 좌표를 구해 최댓값 조건을 적용함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-x^2+4x+k$의 그래프"
          },
          {
            "term": "직선",
            "src": "stem",
            "quote": "직선 $y=x+2$가"
          }
        ],
        "condition": [
          {
            "term": "양수",
            "src": "stem",
            "quote": "$k>0$을 만족시키는"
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
    "points": 8.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "CONFIRMATION",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-02",
    "subUnitKey": "H22-C-02-CORE",
    "conceptClusterKey": "H22-C-02-CORE",
    "category": "항등식과 나머지정리 > 인수정리",
    "tags": [
      "항등식과 나머지정리",
      "인수정리",
      "미정계수 결정"
    ],
    "content": "[서·논술형 1] 다항식 $f(x)=x^3-2x^2+ax+b$가 $(x-2)^2$으로 나누어떨어질 때, 상수 $a, b$의 값을 구하고 $f(x)$를 $x+1$로 나누었을 때의 나머지를 풀이과정과 함께 서술하시오. (8.0점)",
    "choices": [],
    "answer": "$a=-4, b=8$, 나머지 $9$",
    "solution": "$f(x)$가 $(x-2)^2$으로 나누어떨어지므로 $f(x)=(x-2)^2(x+c)$ ($c$는 상수)라 둘 수 있다.\n우변을 전개하면 $(x^2-4x+4)(x+c)=x^3+(c-4)x^2+(4-4c)x+4c$\n계수를 비교하면 $c-4=-2\\implies c=2$\n따라서 $a=4-4(2)=-4$, $b=4(2)=8$\n$f(x)=x^3-2x^2-4x+8$을 $x+1$로 나눈 나머지는 $f(-1)=-1-2+4+8=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리 및 미정계수 결정 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개 계수 비교와 수치대입만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차다항식이 $(x-2)^2$으로 나누어떨어질 조건을 항등식 전개로 풀어 계수를 구하고 나머지정리를 적용하는 서술형 문항이다.",
    "level": "중",
    "primaryMethod": "$f(x)=(x-2)^2(x+c)$로 두고 $x^2$의 계수 비교로 $c=2$를 구해 $a, b$와 $f(-1)$을 계산한다.",
    "decisiveStep": "$a=-4, b=8$을 구하여 $f(-1)=9$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$f(x)=(x-2)^2(x+c)$로 두고 $x^2$의 계수 비교로 $c=2$를 구해 $a, b$와 $f(-1)$을 계산한다."
    },
    "crossConceptKeys": [
      "CC_REMAINDER_THEOREM",
      "CC_FACTOR_THEOREM",
      "CC_IDENTITY_IN_PARAMETER",
      "CC_COEFFICIENT_COMPARISON"
    ],
    "conditionKeys": [],
    "integrationPattern": "INTERDEPENDENT",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "$x+1$로 나누었을 때의 나머지를 풀이과정과 함께 서술하시오."
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면 $c-4=-2\\implies c=2$",
            "evidenceType": "IMPLIED",
            "justification": "인수정리 식을 전개해 계수를 비교함"
          }
        ],
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)=x^3-2x^2+ax+b$"
          }
        ],
        "condition": [
          {
            "term": "상수",
            "src": "stem",
            "quote": "상수 $a, b$의 값을 구하고"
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
    "points": 12.0,
    "questionType": "서술형",
    "layoutTag": "wide",
    "wide": true,
    "variationType": "ADVANCED",
    "standardCourse": "공통수학1",
    "courseKey": "공통수학1",
    "curriculum": "2022",
    "standardUnitKey": "H22-C-05",
    "subUnitKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "conceptClusterKey": "H22-C-05-QUADRATIC_FUNCTION_APPLICATION",
    "category": "이차방정식과 이차함수 > 최대·최소",
    "tags": [
      "이차방정식과 이차함수",
      "최대·최소",
      "구간 최대·최소"
    ],
    "content": "[서·논술형 2] $1 \\le x \\le 4$에서 정의된 이차함수 $f(x)=x^2-2ax+2a^2-5$의 최솟값이 $4$일 때, 함수 $f(x)$의 최댓값을 풀이과정과 함께 서술하시오. (단, $a$는 양수이며, $a$의 값에 따른 경우를 나누어 서술할 것.) (12.0점)",
    "choices": [],
    "answer": "$8$",
    "solution": "$f(x)=(x-a)^2+a^2-5$이므로 축은 $x=a$ ($a>0$)이다.\n(i) $0<a<1$일 때: 구간에서 증가하므로 최솟값은 $f(1)=2a^2-2a-4=4\\implies a^2-a-4=0$\n$a=\\dfrac{1\\pm\\sqrt{17}}{2}$는 $0<a<1$에 속하지 않으므로 모순이다.\n(ii) $1\\le a\\le 4$일 때: 최솟값은 $f(a)=a^2-5=4\\implies a=3$ ($a>0$, $1\\le 3\\le 4$ 성립).\n(iii) $a>4$일 때: 구간에서 감소하므로 최솟값은 $f(4)=2a^2-8a+11=4\\implies 2a^2-8a+7=0$\n$a=\\dfrac{4\\pm\\sqrt{2}}{2}<4$이므로 모순이다.\n따라서 $a=3$이고, $1\\le x\\le 4$에서 최댓값은 축 $x=3$에서 가장 먼 $x=1$일 때 $f(1)=1-6+18-5=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "동적 축 이차함수 케이스 분류 문항으로 발문 그림이 불필요하다."
    },
    "solutionPlan": {
      "capability": "polynomial-spike-v1",
      "graphPlan": {
        "family": "polynomial",
        "coefficients": [
          "1",
          "-6",
          "13"
        ],
        "domain": [
          1,
          4
        ],
        "viewport": [
          0,
          5,
          2,
          10
        ],
        "sourceDomain": {
          "kind": "INTERVAL",
          "range": [
            1,
            4
          ]
        },
        "requiredPoints": [
          {
            "id": "A",
            "x": 1,
            "y": 8
          },
          {
            "id": "V",
            "x": 3,
            "y": 4
          },
          {
            "id": "B",
            "x": 4,
            "y": 5
          }
        ]
      },
      "coordinatePlacement": "PANEL",
      "caption": "a=3일 때 구간 [1, 4]에서 최솟값 f(3)=4, 최댓값 f(1)=8을 갖는다."
    },
    "difficultyBucket": 5,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "양수 $a$의 범위를 $0<a<1$, $1\\le a\\le 4$, $a>4$로 나누어 최솟값 조건을 검정한 뒤 최댓값을 구하는 서술형 문항이다.",
    "level": "상",
    "primaryMethod": "축 $x=a$의 구간 $[1, 4]$ 기준 위치에 따라 $3$가지 경우로 나누어 최솟값이 $4$인 $a=3$을 유일하게 확정한다.",
    "decisiveStep": "$a=3$에서 구간 $[1, 4]$의 최댓값 $f(1)=8$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "축 $x=a$의 구간 $[1, 4]$ 기준 위치에 따라 $3$가지 경우로 나누어 최솟값이 $4$인 $a=3$을 유일하게 확정한다."
    },
    "crossConceptKeys": [
      "CC_QUADRATIC_EXTREMUM"
    ],
    "conditionKeys": [
      "COND_POSITIVE_REAL",
      "COND_RESTRICTED_INTERVAL"
    ],
    "integrationPattern": "CASE_BRANCH",
    "item4slot": {
      "questionUid": "25_금당고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "함수 $f(x)$의 최댓값을 풀이과정과 함께 서술하시오."
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=(x-a)^2+a^2-5$이므로",
            "evidenceType": "IMPLIED",
            "justification": "축 x=a의 위치를 비교하기 위해 완전제곱식으로 변형함"
          }
        ],
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-2ax+2a^2-5$의 최솟값이 $4$일 때"
          }
        ],
        "condition": [
          {
            "term": "정의역제한",
            "src": "stem",
            "quote": "$1 \\le x \\le 4$에서"
          },
          {
            "term": "양수",
            "src": "stem",
            "quote": "$a$는 양수이며"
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
