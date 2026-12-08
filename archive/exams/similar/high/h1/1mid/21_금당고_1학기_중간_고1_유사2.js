/* 2021학년도 금당고 고1 1학기 중간고사 발전형 유사시험지 (유사2) */
window.examTitle = "21_금당고_1학기_중간_고1_유사2";
window.examDisplayTitle = "21_금당고_1학기_중간_고1_유사2";
window.examMeta = {
  "stem": "21_금당고_1학기_중간_고1_유사2",
  "sourceArchiveFile": "original/high/h1/1mid/21_금당고_1학기_중간_고1_기출.js",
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
    "points": 3.6,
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
    "content": "두 다항식 $A$, $B$에 대하여 $A-B=x^2-3xy+2y^2$, $A+2B=4x^2+3xy-y^2$일 때, $2A-B$는? [3.6점]",
    "choices": [
      "$3x^2-4xy+y^2$",
      "$3x^2-4xy+3y^2$",
      "$3x^2+4xy+3y^2$",
      "$x^2-4xy+3y^2$",
      "$3x^2-2xy+3y^2$"
    ],
    "answer": "②",
    "solution": "$(A+2B)-(A-B)=3B=3x^2+6xy-3y^2$이므로 $B=x^2+2xy-y^2$이다.\n따라서 $A=(x^2-3xy+2y^2)+(x^2+2xy-y^2)=2x^2-xy+y^2$이다.\n$2A-B=2(2x^2-xy+y^2)-(x^2+2xy-y^2)=3x^2-4xy+3y^2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 연립과 덧셈·뺄셈 순수 연산 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "식 변형만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 이변수 다항식의 일차결합 조건으로부터 개별 다항식을 복원해 목표식을 구하는 문항이다.",
    "primaryMethod": "주어진 두 등식을 연립해 $A$, $B$를 각각 구한 뒤 $2A-B$를 계산한다.",
    "decisiveStep": "$A=2x^2-xy+y^2$, $B=x^2+2xy-y^2$을 구해 $2A-B=3x^2-4xy+3y^2$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 덧셈과 뺄셈",
      "l4": "다항식의 덧셈·뺄셈"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_OPERATION_EXPANSION",
      "templateKey": "TPL_H1_POLY_OPERATION_DIRECT",
      "why": "주어진 두 등식을 연립해 $A$, $B$를 각각 구한 뒤 $2A-B$를 계산한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q01",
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
            "term": "차",
            "src": "stem",
            "quote": "$2A-B$는?"
          }
        ],
        "method": [
          {
            "term": "소거",
            "src": "solution",
            "quote": "$(A+2B)-(A-B)=3B=3x^2+6xy-3y^2$이므로",
            "evidenceType": "IMPLIED",
            "justification": "두 식을 빼서 A를 소거해 B를 먼저 구함"
          }
        ],
        "condition": [
          {
            "term": "등식",
            "src": "stem",
            "quote": "$A-B=x^2-3xy+2y^2$,"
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
    "points": 3.6,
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
    "content": "등식 $a(x-1)^2+b(x-1)+c=2x^2-5x+4$가 $x$에 대한 항등식일 때, 상수 $a$, $b$, $c$에 대하여 $a+b+c$의 값은? [3.6점]",
    "choices": [
      "$2$",
      "$3$",
      "$4$",
      "$5$",
      "$6$"
    ],
    "answer": "①",
    "solution": "주어진 등식이 $x$에 대한 항등식이므로 양변에 $x=2$를 대입하면\n$a(2-1)^2+b(2-1)+c=2\\cdot 2^2-5\\cdot 2+4$\n$a+b+c=8-10+4=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "수치대입법을 활용하는 순수 항등식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대입 계산만으로 완결된다."
    },
    "difficultyBucket": 1,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차 항등식에 적절한 수치를 대입해 계수의 합 $a+b+c$를 한 번에 구하는 문항이다.",
    "primaryMethod": "항등식에 $x=2$를 대입해 $a+b+c$의 값을 바로 구한다.",
    "decisiveStep": "$x=2$를 대입하면 좌변이 $a+b+c$, 우변이 $8-10+4=2$가 된다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "항등식",
      "l4": "수치대입법"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
      "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
      "why": "항등식에 $x=2$를 대입해 $a+b+c$의 값을 바로 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q02",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "항등식",
            "src": "stem",
            "quote": "가 $x$에 대한 항등식일 때,"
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
            "term": "수치대입법",
            "src": "solution",
            "quote": "양변에 $x=2$를 대입하면",
            "evidenceType": "IMPLIED",
            "justification": "괄호가 1이 되는 x=2를 대입해 계수 합을 바로 구함"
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
    "hold": "",
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_SPECIAL_VALUE",
    "rpmPrimaryRecordId": "H1-RPM-008"
  },
  {
    "id": 3,
    "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
    "templateKey": "TPL_H1_REMAINDER_DIRECT_SUBSTITUTION",
    "sourceQid": "3",
    "sourceQuestionNo": "3",
    "displayNo": "3",
    "sourceOrdinal": 3,
    "points": 3.6,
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
    "content": "다항식 $P(x)=x^3+ax^2+bx+2$가 $x-1$로 나누어떨어지고, $x+2$로 나누었을 때의 나머지가 $-18$일 때, $P(x)$를 $x-2$로 나누었을 때의 나머지는? (단, $a$, $b$는 상수이다.) [3.6점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "⑤",
    "solution": "인수정리와 나머지정리에 의해 $P(1)=1+a+b+2=0 \\implies a+b=-3$이고,\n$P(-2)=-8+4a-2b+2=-18 \\implies 2a-b=-6$이다.\n두 식을 더하면 $3a=-9 \\implies a=-3$, $b=0$이다.\n따라서 $P(x)=x^3-3x^2+2$이므로 $x-2$로 나눈 나머지는 $P(2)=8-12+2=-2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "나머지정리와 인수정리 기본 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "함숫값 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "나머지정리로 미정계수를 구한 뒤 또 다른 일차식으로 나눈 나머지를 구하는 문항이다.",
    "primaryMethod": "$P(1)=0$, $P(-2)=-18$을 연립해 $a$, $b$를 정하고 $P(2)$를 구한다.",
    "decisiveStep": "$a=-3$, $b=0$을 구해 $P(2)=8-12+2=-2$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "일차식으로 나눈 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(1)=0$, $P(-2)=-18$을 연립해 $a$, $b$를 정하고 $P(2)$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q03",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^3+ax^2+bx+2$가"
          }
        ],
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
            "quote": "인수정리와 나머지정리에 의해 $P(1)=1+a+b+2=0",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "인수정리와 나머지정리에 의해",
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
    "category": "복소수 > 복소수의 연산",
    "tags": [
      "복소수",
      "복소수의 연산",
      "사칙연산"
    ],
    "content": "복소수 $z=\\dfrac{a+3i}{1-2i}$의 실수부분과 허수부분이 서로 같을 때, 실수 $a$의 값은? (단, $i=\\sqrt{-1}$) [3.6점]",
    "choices": [
      "$-11$",
      "$-10$",
      "$-9$",
      "$-8$",
      "$-7$"
    ],
    "answer": "③",
    "solution": "$z=\\dfrac{(a+3i)(1+2i)}{(1-2i)(1+2i)}=\\dfrac{(a-6)+(2a+3)i}{5}$이다.\n실수부분과 허수부분이 서로 같으므로 $\\dfrac{a-6}{5}=\\dfrac{2a+3}{5}$에서 $a-6=2a+3$, 즉 $a=-9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "복소수 분수식 정리와 계수 비교 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 계산만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "복소수 나눗셈을 정리한 뒤 실수부분과 허수부분이 같을 조건을 세우는 문항이다.",
    "primaryMethod": "분모와 분자에 $1+2i$를 곱해 $a+bi$ 꼴로 정리한다.",
    "decisiveStep": "$a-6=2a+3$을 풀어 $a=-9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "복소수",
      "l3": "복소수의 연산",
      "l4": "사칙연산"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_OPERATION",
      "templateKey": "TPL_H1_COMPLEX_COMPONENT_OPERATION",
      "why": "분모와 분자에 $1+2i$를 곱해 $a+bi$ 꼴로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q04",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "복소수",
            "src": "stem",
            "quote": "복소수 $z=\\dfrac{a+3i}{1-2i}$의"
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
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$z=\\dfrac{(a+3i)(1+2i)}{(1-2i)(1+2i)}",
            "evidenceType": "IMPLIED",
            "justification": "분모의 켤레복소수를 곱해 분모를 실수로 만듦"
          }
        ],
        "condition": [
          {
            "term": "허수부분",
            "src": "stem",
            "quote": "실수부분과 허수부분이 서로 같을 때,"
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
    "id": 5,
    "sourceQid": "5",
    "sourceQuestionNo": "5",
    "displayNo": "5",
    "sourceOrdinal": 5,
    "points": 3.6,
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
    "content": "$x$에 대한 이차방정식 $x^2-2(k-1)x+k^2-3k+5=0$이 중근 $\\alpha$를 가질 때, $k+\\alpha$의 값은? (단, $k$는 상수이다.) [3.6점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "④",
    "solution": "이차방정식이 중근을 가지므로 판별식 $\\dfrac{D}{4}=(k-1)^2-(k^2-3k+5)=k-4=0$에서 $k=4$이다.\n$k=4$를 대입하면 $x^2-6x+9=(x-3)^2=0$이므로 중근은 $\\alpha=3$이다.\n따라서 $k+\\alpha=4+3=7$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 중근 조건을 적용하는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식과 인수분해로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이차방정식이 중근을 갖도록 하는 상수와 그때의 중근을 함께 구하는 문항이다.",
    "primaryMethod": "판별식 $D/4=0$으로 $k$를 구한 뒤 방정식을 풀어 중근 $\\alpha$를 구한다.",
    "decisiveStep": "$(k-1)^2-(k^2-3k+5)=k-4=0$에서 $k=4$, $\\alpha=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "이차방정식의 근",
      "l4": "판별식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_DISCRIMINANT",
      "templateKey": "TPL_H1_DISCRIMINANT_ROOT_EXISTENCE",
      "why": "판별식 $D/4=0$으로 $k$를 구한 뒤 방정식을 풀어 중근 $\\alpha$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q05",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "$x$에 대한 이차방정식 $x^2-2(k-1)x+k^2-3k+5=0$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$k+\\alpha$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=(k-1)^2-(k^2-3k+5)=k-4=0$에서",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "중근",
            "src": "stem",
            "quote": "중근 $\\alpha$를 가질 때,"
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
    "id": 6,
    "sourceQid": "6",
    "sourceQuestionNo": "6",
    "displayNo": "6",
    "sourceOrdinal": 6,
    "points": 3.6,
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
    "content": "이차함수 $f(x)=-2x^2+8x+k$의 최댓값이 $11$일 때, $k+f(1)$의 값은? (단, $k$는 상수이다.) [3.6점]",
    "choices": [
      "$10$",
      "$11$",
      "$12$",
      "$13$",
      "$14$"
    ],
    "answer": "③",
    "solution": "$f(x)=-2(x-2)^2+k+8$이므로 $x=2$에서 최댓값 $k+8$을 갖는다.\n$k+8=11$에서 $k=3$이고, $f(1)=-2+8+3=9$이다.\n따라서 $k+f(1)=3+9=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수의 표준형 변형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식 정리로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "최댓값 조건으로부터 미정계수를 결정한 뒤 지정된 점의 함숫값을 구하는 문항이다.",
    "primaryMethod": "표준형 $y=-2(x-2)^2+k+8$에서 최댓값 조건으로 $k$를 구한다.",
    "decisiveStep": "$k+8=11 \\implies k=3$을 구해 $f(1)=9$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "표준형 $y=-2(x-2)^2+k+8$에서 최댓값 조건으로 $k$를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q06",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=-2x^2+8x+k$의"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$k+f(1)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "$f(x)=-2(x-2)^2+k+8$이므로",
            "evidenceType": "IMPLIED",
            "justification": "이차식을 완전제곱식 꼴로 변형해 최댓값을 구함"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "최댓값이 $11$일 때,"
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
    "points": 3.6,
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
    "content": "$x$에 대한 삼차방정식 $x^3+ax^2+(a-1)x-12=0$의 한 근이 $2$일 때, 나머지 두 근을 $\\alpha$, $\\beta$라 하자. $\\alpha^2+\\beta^2$의 값은? (단, $a$는 상수이다.) [3.6점]",
    "choices": [
      "$-9$",
      "$-6$",
      "$-4$",
      "$-3$",
      "$3$"
    ],
    "answer": "④",
    "solution": "$x=2$를 대입하면 $8+4a+2(a-1)-12=6a-6=0$이므로 $a=1$이다.\n방정식 $x^3+x^2-12=0$을 인수분해하면 $(x-2)(x^2+3x+6)=0$이다.\n나머지 두 근 $\\alpha$, $\\beta$는 $x^2+3x+6=0$의 두 근이므로 $\\alpha+\\beta=-3$, $\\alpha\\beta=6$이다.\n따라서 $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=(-3)^2-2\\cdot 6=-3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 근과 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "대수 전개만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식의 한 근으로 미정계수를 정한 뒤 나머지 두 근의 제곱합을 구하는 문항이다.",
    "primaryMethod": "$x=2$를 대입해 $a$를 구하고 $(x-2)$로 인수분해한 이차식에서 근과 계수의 관계를 쓴다.",
    "decisiveStep": "$a=1$일 때 나머지 두 근이 $x^2+3x+6=0$의 근이므로 $\\alpha^2+\\beta^2=(-3)^2-2\\cdot 6=-3$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "인수분해형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_FACTOR_ROOT",
      "why": "$x=2$를 대입해 $a$를 구하고 $(x-2)$로 인수분해한 이차식에서 근과 계수의 관계를 쓴다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q07",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "$x$에 대한 삼차방정식 $x^3+ax^2+(a-1)x-12=0$의"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수분해",
            "src": "solution",
            "quote": "방정식 $x^3+x^2-12=0$을 인수분해하면",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "$\\alpha+\\beta=-3$, $\\alpha\\beta=6$이다.",
            "evidenceType": "IMPLIED",
            "justification": "이차방정식의 근과 계수의 관계로 합과 곱을 구함"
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
    "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
    "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
    "sourceQid": "8",
    "sourceQuestionNo": "8",
    "displayNo": "8",
    "sourceOrdinal": 8,
    "points": 3.8,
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
    "content": "계수가 모두 실수인 이차방정식 $x^2+ax+b=0$의 한 근이 $\\dfrac{5}{1+2i}$일 때, 두 실수 $a$, $b$에 대하여 $a+b$의 값은? (단, $i=\\sqrt{-1}$) [3.8점]",
    "choices": [
      "$2$",
      "$3$",
      "$5$",
      "$7$",
      "$9$"
    ],
    "answer": "②",
    "solution": "$\\dfrac{5}{1+2i}=\\dfrac{5(1-2i)}{1+4}=1-2i$이다.\n계수가 모두 실수이므로 다른 한 근은 켤레복소수 $1+2i$이다.\n근과 계수의 관계에 의해 $(1-2i)+(1+2i)=2=-a \\implies a=-2$, $(1-2i)(1+2i)=5=b$이다.\n따라서 $a+b=-2+5=3$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "켤레복소수 근을 다루는 순수 복소수·방정식 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "실수화와 근과 계수의 관계로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "분수 꼴로 주어진 허근을 정리하고 실계수 방정식의 켤레근 성질을 적용하는 문항이다.",
    "primaryMethod": "한 근 $\\dfrac{5}{1+2i}=1-2i$의 켤레복소수 $1+2i$가 다른 근임을 이용한다.",
    "decisiveStep": "두 근의 합 $2=-a$, 곱 $5=b$에서 $a+b=3$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "복소수 근",
      "l4": "허근"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_COMPLEX_CONDITION_EQUATION",
      "templateKey": "TPL_H1_COMPLEX_CONJUGATE_ROOT_EQUATION",
      "why": "한 근 $\\dfrac{5}{1+2i}=1-2i$의 켤레복소수 $1+2i$가 다른 근임을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q08",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "계수가 모두 실수인 이차방정식 $x^2+ax+b=0$의"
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
            "quote": "다른 한 근은 켤레복소수 $1+2i$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "실수",
            "src": "stem",
            "quote": "계수가 모두 실수인"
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
    "points": 3.8,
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
    "content": "$x$, $y$에 대한 이차식 $x^2+xy-2y^2+4x+ky+3$이 $x$, $y$에 대한 두 일차식의 곱으로 인수분해될 때, 양수 $k$의 값은? [3.8점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "①",
    "solution": "$x^2+xy-2y^2=(x+2y)(x-y)$이므로 $(x+2y+a)(x-y+b)$로 인수분해된다고 하자.\n전개하면 $x^2+xy-2y^2+(a+b)x+(2b-a)y+ab$이므로 $a+b=4$, $ab=3$, $k=2b-a$이다.\n$a+b=4$, $ab=3$에서 $(a, b)=(1, 3)$ 또는 $(3, 1)$이다.\n이때 $k=2b-a$는 각각 $5$, $-1$이므로 양수 $k$의 값은 $5$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이변수 이차식의 인수분해 조건 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "전개와 계수 비교로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "이변수 이차식이 두 일차식의 곱으로 인수분해될 조건으로부터 미정계수를 역산하는 문항이다.",
    "primaryMethod": "이차항을 인수분해한 $(x+2y+a)(x-y+b)$를 전개해 계수를 비교한다.",
    "decisiveStep": "$ab=3$, $a+b=4$에서 $(a,b)=(1,3)$ 또는 $(3,1)$이고 양수 $k=2b-a=5$를 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "인수분해",
      "l3": "인수분해 공식",
      "l4": "이차식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FACTORIZATION",
      "templateKey": "TPL_H1_FACTORIZATION_STANDARD",
      "why": "이차항을 인수분해한 $(x+2y+a)(x-y+b)$를 전개해 계수를 비교한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q09",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차식",
            "src": "stem",
            "quote": "$x$, $y$에 대한 이차식 $x^2+xy-2y^2+4x+ky+3$이"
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
            "term": "계수비교",
            "src": "solution",
            "quote": "$a+b=4$, $ab=3$, $k=2b-a$이다.",
            "evidenceType": "IMPLIED",
            "justification": "인수분해 꼴을 전개하여 각 항의 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "인수분해",
            "src": "stem",
            "quote": "두 일차식의 곱으로 인수분해될 때,"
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
    "id": 10,
    "sourceQid": "10",
    "sourceQuestionNo": "10",
    "displayNo": "10",
    "sourceOrdinal": 10,
    "points": 4,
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
      "접선 조건"
    ],
    "content": "실수 $k$의 값에 관계없이 이차함수 $y=x^2+(2k-a)x+k^2-2k+b$의 그래프가 직선 $y=4x-3k$에 항상 접할 때, 두 실수 $a$, $b$에 대하여 $a+4b$의 값은? [4점]",
    "choices": [
      "$-6$",
      "$-5$",
      "$-4$",
      "$-3$",
      "$-2$"
    ],
    "answer": "③",
    "solution": "두 식을 연립하면 $x^2+(2k-a-4)x+k^2+k+b=0$이다.\n항상 접하므로 판별식 $D=(2k-a-4)^2-4(k^2+k+b)=0$이다.\n정리하면 $-4(a+5)k+(a+4)^2-4b=0$이 $k$에 대한 항등식이다.\n따라서 $a+5=0 \\implies a=-5$이고, $(-5+4)^2-4b=0 \\implies b=\\dfrac{1}{4}$이다.\n그러므로 $a+4b=-5+1=-4$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "포물선과 직선의 접선 조건을 항등식으로 푸는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 전개만으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "포물선과 직선의 접선 조건을 $k$에 대한 항등식으로 해석하는 문항이다.",
    "primaryMethod": "연립한 이차방정식의 판별식 $D=0$을 $k$에 대해 내림차순으로 정리한다.",
    "decisiveStep": "$-4(a+5)k+(a+4)^2-4b=0$이 항등식이므로 $a=-5$, $b=\\dfrac{1}{4}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "접선 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "연립한 이차방정식의 판별식 $D=0$을 $k$에 대해 내림차순으로 정리한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q10",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=x^2+(2k-a)x+k^2-2k+b$의 그래프가"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$a+4b$의 값은?"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $D=(2k-a-4)^2-4(k^2+k+b)=0$이다.",
            "evidenceType": "NAMED"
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
    "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
    "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
    "rpmPrimaryRecordId": "H1-RPM-036"
  },
  {
    "id": 11,
    "problemTypeKey": "PT_H1_FACTOR_THEOREM",
    "templateKey": "TPL_H1_FACTOR_THEOREM_RESTORE",
    "sourceQid": "11",
    "sourceQuestionNo": "11",
    "displayNo": "11",
    "sourceOrdinal": 11,
    "points": 4,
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
    "content": "이차다항식 $P(x)$와 일차다항식 $Q(x)$가 다음 조건을 만족시킨다.\n(가) 모든 실수 $x$에 대하여 $P(x)Q(x)$는 $x^2-1$과 $x-2$로 각각 나누어떨어진다.\n(나) $P(2)=6$이고 $Q(0)=-2$이다.\n이때 $P(3)+Q(3)$의 값은? [4점]",
    "choices": [
      "$17$",
      "$18$",
      "$19$",
      "$20$",
      "$21$"
    ],
    "answer": "①",
    "solution": "조건 (가)에서 $P(x)Q(x)$는 $(x+1)(x-1)(x-2)$로 나누어떨어진다.\n$P(x)$는 이차식, $Q(x)$는 일차식이고 조건 (나)에서 $P(2)=6 \\ne 0$이므로 $Q(2)=0$이어야 한다.\n따라서 $Q(x)=m(x-2)$라 하면 $Q(0)=-2m=-2$에서 $m=1$, 즉 $Q(x)=x-2$이다.\n그러면 $P(x)$는 $x^2-1$을 인수로 가지므로 $P(x)=a(x^2-1)$이라 할 수 있다.\n$P(2)=3a=6$에서 $a=2$이므로 $P(x)=2(x^2-1)$이다.\n따라서 $P(3)+Q(3)=2(9-1)+(3-2)=16+1=17$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "인수정리와 다항식 차수 조건을 이용한 추론 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "인수 배분 논리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "두 다항식의 차수와 인수정리 조건을 결합해 다항식 $P(x)$, $Q(x)$를 결정하는 문항이다.",
    "primaryMethod": "$P(2)=6 \\ne 0$이므로 $Q(x)$가 $x-2$를 인수로 갖고, $P(x)$가 $x^2-1$을 인수로 가짐을 판단한다.",
    "decisiveStep": "$Q(x)=x-2$, $P(x)=2(x^2-1)$을 확정해 $P(3)+Q(3)=16+1=17$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$P(2)=6 \\ne 0$이므로 $Q(x)$가 $x-2$를 인수로 갖고, $P(x)$가 $x^2-1$을 인수로 가짐을 판단한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q11",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "이차다항식 $P(x)$와 일차다항식 $Q(x)$가"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$P(3)+Q(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$P(2)=6 \\ne 0$이므로 $Q(2)=0$이어야 한다.",
            "evidenceType": "IMPLIED",
            "justification": "곱의 근 2가 P(2)≠0에 의해 Q(x)의 인수임을 판정함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "solution",
            "quote": "$P(x)$는 $x^2-1$을 인수로 가지므로",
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
    "id": 12,
    "sourceQid": "12",
    "sourceQuestionNo": "12",
    "displayNo": "12",
    "sourceOrdinal": 12,
    "points": 4,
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
      "조건식 활용"
    ],
    "content": "한쪽은 기존의 긴 벽을 이용하고, 나머지 세 면과 내부 칸막이 $2$개를 길이가 $180\\text{ m}$인 철망으로 둘러싸서 합동인 $3$개의 직사각형 모양의 꽃밭을 벽을 따라 한 줄로 배치한다. 각 꽃밭의 한 변은 벽에 붙이고, 내부 칸막이는 모두 벽에 수직하게 둔다. 꽃밭 전체 넓이의 최댓값은? (단, 벽의 길이는 충분하며 철망의 두께는 생각하지 않는다.) [4점]",
    "choices": [
      "$1800\\text{ m}^2$",
      "$2025\\text{ m}^2$",
      "$2250\\text{ m}^2$",
      "$2400\\text{ m}^2$",
      "$2700\\text{ m}^2$"
    ],
    "answer": "②",
    "solution": "벽과 평행한 가로 길이를 $w\\text{ m}$, 세로 길이를 $h\\text{ m}$ ($w>0$, $h>0$)라 하면 세로 철망이 $4$개 필요하므로 $w+4h=180$, 즉 $w=180-4h$이다.\n꽃밭 전체의 넓이를 $S\\text{ m}^2$라 하면\n$S=wh=(180-4h)h=-4h^2+180h=-4\\left(h-\\dfrac{45}{2}\\right)^2+2025$이다.\n$h=\\dfrac{45}{2}$일 때 $w=90>0$이므로 전체 넓이의 최댓값은 $2025\\text{ m}^2$이다.",
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "이차함수 완전제곱식 정리만으로 완결된다."
    },
    "difficultyBucket": 2,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "한쪽 벽면을 활용하고 3칸으로 나눈 직사각형 꽃밭의 넓이 최댓값을 구하는 문항이다.",
    "primaryMethod": "전체 가로 길이를 $w$, 세로 길이를 $h$로 두고 철망 길이 관계식 $w+4h=180$을 세운다.",
    "decisiveStep": "$S=(180-4h)h=-4(h-\\frac{45}{2})^2+2025$에서 최댓값 $2025$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "조건식 활용"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
      "why": "전체 가로 길이를 $w$, 세로 길이를 $h$로 두고 철망 길이 관계식 $w+4h=180$을 세운다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q12",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "직사각형",
            "src": "stem",
            "quote": "합동인 $3$개의 직사각형 모양의 꽃밭을"
          }
        ],
        "goal": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "꽃밭 전체 넓이의 최댓값은?"
          }
        ],
        "method": [
          {
            "term": "완전제곱식",
            "src": "solution",
            "quote": "=-4\\left(h-\\dfrac{45}{2}\\right)^2+2025$이다.",
            "evidenceType": "IMPLIED",
            "justification": "넓이를 h에 대한 이차함수로 나타낸 뒤 완전제곱식으로 변형함"
          }
        ],
        "condition": [
          {
            "term": "넓이",
            "src": "solution",
            "quote": "꽃밭 전체의 넓이를 $S\\text{ m}^2$라 하면",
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
    "templateKey": "TPL_H1_QUADRATIC_EXTREMA_MODEL",
    "rpmPrimaryRecordId": "H1-RPM-038"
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
    "standardUnitKey": "H15-SA-07",
    "subUnitKey": "H15-SA-07-HIGHER_EQUATION",
    "conceptClusterKey": "H15-SA-07-HIGHER_EQUATION",
    "category": "여러 가지 방정식 > 삼차·사차방정식",
    "tags": [
      "여러 가지 방정식",
      "삼차·사차방정식",
      "치환형"
    ],
    "content": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때, $\\dfrac{1}{\\omega^4+3\\omega^2+2}=a\\omega+b$를 만족시키는 두 실수 $a$, $b$에 대하여 $b-a$의 값은? [4.2점]",
    "choices": [
      "$-\\dfrac{1}{3}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{2}{3}$",
      "$1$",
      "$\\dfrac{4}{3}$"
    ],
    "answer": "④",
    "solution": "$\\omega^3=-1$이고 $\\omega^2-\\omega+1=0$이므로 $\\omega^4=-\\omega$, $\\omega^2=\\omega-1$이다.\n분모는 $\\omega^4+3\\omega^2+2=-\\omega+3(\\omega-1)+2=2\\omega-1$이다.\n이차방정식 $x^2-x+1=0$의 두 근이 $\\omega$, $\\bar{\\omega}$이므로 $\\omega+\\bar{\\omega}=1$, $\\omega\\bar{\\omega}=1$이다.\n따라서 $\\dfrac{1}{2\\omega-1}=\\dfrac{2\\bar{\\omega}-1}{(2\\omega-1)(2\\bar{\\omega}-1)}=\\dfrac{2(1-\\omega)-1}{4\\omega\\bar{\\omega}-2(\\omega+\\bar{\\omega})+1}=\\dfrac{1-2\\omega}{3}=-\\dfrac{2}{3}\\omega+\\dfrac{1}{3}$이다.\n실수 $a$, $b$에 대하여 $a=-\\dfrac{2}{3}$, $b=\\dfrac{1}{3}$이므로 $b-a=\\dfrac{1}{3}-\\left(-\\dfrac{2}{3}\\right)=1$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 허근 성질을 다루는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 내림과 켤레복소수 정리로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3=-1$의 허근 $\\omega$의 성질을 이용해 분모 차수를 낮추고 켤레복소수로 실수화하는 문항이다.",
    "primaryMethod": "$\\omega^3=-1$, $\\omega^2=\\omega-1$로 분모를 $2\\omega-1$로 줄인 뒤 $\\omega+\\bar{\\omega}=1$, $\\omega\\bar{\\omega}=1$을 이용한다.",
    "decisiveStep": "$\\dfrac{1}{2\\omega-1}=\\dfrac{2\\bar{\\omega}-1}{3}=-\\dfrac{2}{3}\\omega+\\dfrac{1}{3}$에서 $b-a=1$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "삼차·사차방정식",
      "l4": "치환형"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
      "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
      "why": "$\\omega^3=-1$, $\\omega^2=\\omega-1$로 분모를 $2\\omega-1$로 줄인 뒤 $\\omega+\\bar{\\omega}=1$, $\\omega\\bar{\\omega}=1$을 이용한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q13",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "허근",
            "src": "stem",
            "quote": "방정식 $x^3+1=0$의 한 허근을 $\\omega$라 할 때,"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$b-a$의 값은?"
          }
        ],
        "method": [
          {
            "term": "켤레복소수",
            "src": "solution",
            "quote": "$\\dfrac{1}{2\\omega-1}=\\dfrac{2\\bar{\\omega}-1}{(2\\omega-1)(2\\bar{\\omega}-1)}",
            "evidenceType": "IMPLIED",
            "justification": "분모·분자에 켤레식을 곱해 분모를 실수화함"
          }
        ],
        "condition": [
          {
            "term": "주기",
            "src": "solution",
            "quote": "$\\omega^3=-1$이고",
            "evidenceType": "IMPLIED",
            "justification": "세제곱이 -1인 성질로 4차항의 차수를 낮춤"
          }
        ]
      },
      "reasons": {},
      "steps": [],
      "scenarioNote": ""
    },
    "hold": "",
    "problemTypeKey": "PT_H1_HIGHER_DEGREE_EQUATION",
    "templateKey": "TPL_H1_HIGHER_SUBSTITUTION_REDUCTION",
    "rpmPrimaryRecordId": "H1-RPM-040"
  },
  {
    "id": 14,
    "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
    "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
    "sourceQid": "14",
    "sourceQuestionNo": "14",
    "displayNo": "14",
    "sourceOrdinal": 14,
    "points": 4.2,
    "questionType": "객관식",
    "layoutTag": "stack",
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
    "content": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때, $\\dfrac{1}{\\alpha^2-3\\alpha+4}$과 $\\dfrac{1}{\\beta^2-3\\beta+4}$을 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식을 $x^2+px+q=0$이라 하자. $p+q$의 값은? [4.2점]",
    "choices": [
      "$-1$",
      "$-\\dfrac{5}{7}$",
      "$-\\dfrac{9}{14}$",
      "$-\\dfrac{1}{2}$",
      "$-\\dfrac{3}{7}$"
    ],
    "answer": "④",
    "solution": "$\\alpha^2-4\\alpha+2=0$이므로 $\\alpha^2-3\\alpha+4=(\\alpha^2-4\\alpha+2)+\\alpha+2=\\alpha+2$이고, 마찬가지로 $\\beta^2-3\\beta+4=\\beta+2$이다.\n근과 계수의 관계에서 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이므로\n$(\\alpha+2)+(\\beta+2)=8$, $(\\alpha+2)(\\beta+2)=\\alpha\\beta+2(\\alpha+\\beta)+4=2+8+4=14$이다.\n새로운 두 근 $\\dfrac{1}{\\alpha+2}$, $\\dfrac{1}{\\beta+2}$의 합은 $\\dfrac{(\\alpha+2)+(\\beta+2)}{(\\alpha+2)(\\beta+2)}=\\dfrac{8}{14}=\\dfrac{4}{7}$, 곱은 $\\dfrac{1}{14}$이다.\n따라서 $p=-\\dfrac{4}{7}$, $q=\\dfrac{1}{14}$이므로 $p+q=-\\dfrac{4}{7}+\\dfrac{1}{14}=-\\dfrac{1}{2}$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "이차방정식의 근과 계수의 관계 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 내림과 대칭식 계산으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "근의 방정식으로 분수식의 차수를 낮춘 뒤 새로운 이차방정식의 계수를 구하는 문항이다.",
    "primaryMethod": "$\\alpha^2-3\\alpha+4=\\alpha+2$로 줄이고 $\\dfrac{1}{\\alpha+2}$, $\\dfrac{1}{\\beta+2}$의 합과 곱을 구한다.",
    "decisiveStep": "두 근의 합 $\\dfrac{4}{7}=-p$, 곱 $\\dfrac{1}{14}=q$에서 $p+q=-\\dfrac{1}{2}$을 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식",
      "l3": "근과 계수의 관계",
      "l4": "근으로 방정식 구성"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_ROOT_COEFFICIENT_RELATION",
      "templateKey": "TPL_H1_VIETA_TRANSFORMED_ROOT",
      "why": "$\\alpha^2-3\\alpha+4=\\alpha+2$로 줄이고 $\\dfrac{1}{\\alpha+2}$, $\\dfrac{1}{\\beta+2}$의 합과 곱을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q14",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차방정식",
            "src": "stem",
            "quote": "이차방정식 $x^2-4x+2=0$의 두 근을 $\\alpha$, $\\beta$라 할 때,"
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
            "term": "근과계수의관계",
            "src": "solution",
            "quote": "근과 계수의 관계에서 $\\alpha+\\beta=4$, $\\alpha\\beta=2$이므로",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$\\alpha^2-3\\alpha+4=(\\alpha^2-4\\alpha+2)+\\alpha+2=\\alpha+2$이고,",
            "evidenceType": "IMPLIED",
            "justification": "방정식을 이용해 이차식을 일차식으로 차수 내림함"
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
    "templateKey": "TPL_H1_REMAINDER_COMPOSITE_DIVISOR",
    "rpmPrimaryRecordId": "H1-RPM-010",
    "sourceQid": "15",
    "sourceQuestionNo": "15",
    "displayNo": "15",
    "sourceOrdinal": 15,
    "points": 4.3,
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
    "content": "다항식 $f(x)$를 $x^2+x+1$로 나누었을 때의 나머지가 $2x+k$이고, $x-1$로 나누었을 때의 나머지가 $10$이다. $f(x)$를 $x^3-1$로 나누었을 때의 나머지를 $R(x)$라 할 때, $R(0)=4$가 되도록 하는 상수 $k$의 값은? [4.3점]",
    "choices": [
      "$-2$",
      "$-1$",
      "$0$",
      "$1$",
      "$2$"
    ],
    "answer": "⑤",
    "solution": "$x^3-1=(x-1)(x^2+x+1)$이므로 $f(x)$를 $x^3-1$로 나눈 몫을 $Q(x)$라 하면\n$f(x)=(x-1)(x^2+x+1)Q(x)+a(x^2+x+1)+2x+k$로 놓을 수 있다.\n즉, $R(x)=a(x^2+x+1)+2x+k$이다.\n$R(0)=a+k=4$이고, $f(1)=R(1)=3a+2+k=10 \\implies 3a+k=8$이다.\n두 식을 빼면 $2a=4 \\implies a=2$이므로 $k=2$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차식 나눗셈의 나머지 구조를 다루는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "항등식과 연립방정식으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x^3-1$로 나눈 나머지 $R(x)$의 상수항 조건으로부터 일차 나머지 식의 미정계수를 역산하는 문항이다.",
    "primaryMethod": "$R(x)=a(x^2+x+1)+2x+k$로 놓고 $R(0)=4$, $R(1)=10$을 연립한다.",
    "decisiveStep": "$a+k=4$, $3a+k=8$에서 $a=2$, $k=2$를 구한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "나머지정리",
      "l4": "고차식 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_REMAINDER_THEOREM",
      "templateKey": null,
      "why": "$R(x)=a(x^2+x+1)+2x+k$로 놓고 $R(0)=4$, $R(1)=10$을 연립한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q15",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $f(x)$를 $x^2+x+1$로 나누었을 때의"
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
            "quote": "$f(1)=R(1)=3a+2+k=10",
            "evidenceType": "IMPLIED",
            "justification": "x-1로 나눈 나머지가 f(1)임을 적용함"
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
    "id": 16,
    "sourceQid": "16",
    "sourceQuestionNo": "16",
    "displayNo": "16",
    "sourceOrdinal": 16,
    "points": 4.3,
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
    "content": "삼차방정식 $x^3-7x^2+(m+10)x-2m=0$의 세 근 $\\alpha$, $\\beta$, $\\gamma$가 모두 서로 다른 자연수일 때, $\\alpha^2+\\beta^2+\\gamma^2+m$의 값은? (단, $m$은 상수이다.) [4.3점]",
    "choices": [
      "$25$",
      "$26$",
      "$27$",
      "$28$",
      "$29$"
    ],
    "answer": "①",
    "solution": "$x=2$를 대입하면 $8-28+2m+20-2m=0$이므로 $x-2$를 인수로 갖는다.\n인수분해하면 $(x-2)(x^2-5x+m)=0$이다.\n세 근이 모두 서로 다른 자연수이므로 $x^2-5x+m=0$의 두 근은 $2$가 아닌 서로 다른 두 자연수이고 그 합은 $5$이다.\n합이 $5$인 두 자연수 쌍은 $(1, 4)$와 $(2, 3)$뿐인데, $2$와 달라야 하므로 두 근은 $1$, $4$이다.\n따라서 세 근은 $1$, $2$, $4$이고 $m=1\\cdot 4=4$이다.\n그러므로 $\\alpha^2+\\beta^2+\\gamma^2+m=1^2+2^2+4^2+4=25$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "삼차방정식의 자연수 근 조건을 판별하는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "조립제법과 부정방정식 판별로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "삼차방정식을 인수정리로 분해한 뒤 서로 다른 자연수 근 조건으로 유일한 해를 판별하는 문항이다.",
    "primaryMethod": "$x=2$가 근임을 찾아 $(x-2)(x^2-5x+m)=0$으로 인수분해한다.",
    "decisiveStep": "합이 $5$이고 $2$와 다른 두 자연수는 $1$, $4$뿐이므로 $m=4$이고 제곱합과의 합은 $25$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "여러 가지 방정식",
      "l3": "방정식의 활용",
      "l4": "근의 조건"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "$x=2$가 근임을 찾아 $(x-2)(x^2-5x+m)=0$으로 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q16",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "삼차방정식",
            "src": "stem",
            "quote": "삼차방정식 $x^3-7x^2+(m+10)x-2m=0$의"
          }
        ],
        "goal": [
          {
            "term": "제곱합",
            "src": "stem",
            "quote": "$\\alpha^2+\\beta^2+\\gamma^2+m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "인수정리",
            "src": "solution",
            "quote": "$x=2$를 대입하면 $8-28+2m+20-2m=0$이므로",
            "evidenceType": "IMPLIED",
            "justification": "m이 소거되는 x=2를 대입해 일차 인수를 찾음"
          }
        ],
        "condition": [
          {
            "term": "자연수",
            "src": "stem",
            "quote": "모두 서로 다른 자연수일 때,"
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
    "points": 4.3,
    "questionType": "객관식",
    "layoutTag": "stack",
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
    "content": "모든 실수 $x$에 대하여 두 이차다항식 $P(x)$, $Q(x)$가 다음 조건을 만족시킨다.\n(가) $P(x)-Q(x)=2$\n(나) $\\{P(x)\\}^3-\\{Q(x)\\}^3=6x^4-12x^3+6x^2+2$\n$P(x)$의 최고차항의 계수가 양수일 때, $P(2)+Q(3)$의 값은? [4.3점]",
    "choices": [
      "$4$",
      "$5$",
      "$6$",
      "$7$",
      "$8$"
    ],
    "answer": "⑤",
    "solution": "$\\{P(x)\\}^3-\\{Q(x)\\}^3=\\{P(x)-Q(x)\\}^3+3P(x)Q(x)\\{P(x)-Q(x)\\}$에 $P(x)-Q(x)=2$를 대입하면\n$8+6P(x)Q(x)=6x^4-12x^3+6x^2+2$\n$6P(x)Q(x)=6(x^4-2x^3+x^2-1)=6\\{(x^2-x)^2-1\\}$\n따라서 $P(x)Q(x)=(x^2-x+1)(x^2-x-1)$이다.\n두 이차다항식의 차가 $2$이고 $P(x)$의 최고차항의 계수가 양수이므로 $P(x)=x^2-x+1$, $Q(x)=x^2-x-1$이다.\n그러므로 $P(2)+Q(3)=(4-2+1)+(9-3-1)=3+5=8$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식의 곱셈공식 변형과 인수분해 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "합차 공식 인수분해로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "세제곱의 차 곱셈공식 변형으로 두 이차다항식의 곱을 구해 다항식을 결정하는 문항이다.",
    "primaryMethod": "$P^3-Q^3=(P-Q)^3+3PQ(P-Q)$를 이용해 $P(x)Q(x)$를 구하고 인수분해한다.",
    "decisiveStep": "$P(x)Q(x)=(x^2-x+1)(x^2-x-1)$에서 $P(x)=x^2-x+1$, $Q(x)=x^2-x-1$을 확정한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 곱셈",
      "l4": "곱셈공식"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_FORMULA_SYMMETRIC",
      "templateKey": "TPL_H1_FORMULA_SYMMETRIC",
      "why": "$P^3-Q^3=(P-Q)^3+3PQ(P-Q)$를 이용해 $P(x)Q(x)$를 구하고 인수분해한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q17",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "두 이차다항식 $P(x)$, $Q(x)$가"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$P(2)+Q(3)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "곱셈공식",
            "src": "solution",
            "quote": "$\\{P(x)\\}^3-\\{Q(x)\\}^3=\\{P(x)-Q(x)\\}^3+3P(x)Q(x)\\{P(x)-Q(x)\\}$에",
            "evidenceType": "IMPLIED",
            "justification": "세제곱의 차 변형 공식을 적용해 곱 P(x)Q(x)를 구함"
          }
        ],
        "condition": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$P(x)-Q(x)=2$"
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
    "id": 18,
    "sourceQid": "18",
    "sourceQuestionNo": "18",
    "displayNo": "18",
    "sourceOrdinal": 18,
    "points": 4.4,
    "questionType": "객관식",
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
    "content": "함수 $f(x)=\\begin{cases}-x^2-4x+1 & (x<0)\\\\x^2-2x+3 & (x\\ge 0)\\end{cases}$에 대하여 $g(x)=\\{f(x)\\}^2-6f(x)+4$라 하자. $-3\\le x\\le 3$에서 $g(x)$의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M-m$의 값은? [4.4점]",
    "choices": [
      "$5$",
      "$6$",
      "$7$",
      "$8$",
      "$9$"
    ],
    "answer": "⑤",
    "solution": "$t=f(x)$라 놓자.\n(i) $-3\\le x<0$일 때, $f(x)=-(x+2)^2+5$이므로 $x=-2$에서 최댓값 $5$, $x=-3$에서 $f(-3)=4$, $x\\to 0^-$에서 $1$에 가까워져 $1<f(x)\\le 5$이다.\n(ii) $0\\le x\\le 3$일 때, $f(x)=(x-1)^2+2$이므로 $x=1$에서 최솟값 $2$, $x=3$에서 최댓값 $6$이 되어 $2\\le f(x)\\le 6$이다.\n따라서 $-3\\le x\\le 3$에서 $t$의 값의 범위는 $1<t\\le 6$이다.\n$g(x)=t^2-6t+4=(t-3)^2-5$ ($1<t\\le 6$)이므로 $t=3$일 때 최솟값 $m=-5$, $t=6$일 때 최댓값 $M=4$이다.\n따라서 $M-m=4-(-5)=9$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 이차함수의 치역과 합성 이차함수의 최대·최소 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "구간별 표준형 정리로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "구간별로 정의된 이차함수의 치역을 먼저 구한 뒤 합성된 이차식의 최댓값과 최솟값의 차를 구하는 문항이다.",
    "primaryMethod": "$t=f(x)$로 치환해 $-3\\le x\\le 3$에서의 치역 $1<t\\le 6$을 구하고 $t^2-6t+4$의 최대·최소를 구한다.",
    "decisiveStep": "$1<t\\le 6$에서 $t=3$일 때 최솟값 $-5$, $t=6$일 때 최댓값 $4$이므로 $M-m=9$이다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$t=f(x)$로 치환해 $-3\\le x\\le 3$에서의 치역 $1<t\\le 6$을 구하고 $t^2-6t+4$의 최대·최소를 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q18",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "함수 $f(x)=\\begin{cases}-x^2-4x+1 & (x<0)\\\\x^2-2x+3 & (x\\ge 0)\\end{cases}$에 대하여"
          }
        ],
        "goal": [
          {
            "term": "차",
            "src": "stem",
            "quote": "$M-m$의 값은?"
          }
        ],
        "method": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=f(x)$라 놓자.",
            "evidenceType": "IMPLIED",
            "justification": "f(x)를 t로 치환해 치역을 먼저 구한 뒤 최대·최소를 구함"
          }
        ],
        "condition": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "$-3\\le x\\le 3$에서"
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
    "points": 4.7,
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
    "content": "두 양수 $p$, $q$에 대하여 이차함수 $f(x)=x^2-2px+q$의 그래프가 $x$축에 접하고, $-p\\le x\\le p$에서 $f(x)$의 최댓값이 $36$일 때, $p+q$의 값은? [4.7점]",
    "choices": [
      "$8$",
      "$10$",
      "$12$",
      "$14$",
      "$16$"
    ],
    "answer": "③",
    "solution": "$y=f(x)$의 그래프가 $x$축에 접하므로 판별식 $\\dfrac{D}{4}=p^2-q=0 \\implies q=p^2$이다.\n따라서 $f(x)=x^2-2px+p^2=(x-p)^2$이다.\n아래로 볼록한 이차함수의 꼭짓점이 $x=p$이므로 구간 $-p\\le x\\le p$에서 최댓값은 축에서 가장 먼 $x=-p$에서 갖는다.\n$f(-p)=(-2p)^2=4p^2=36$에서 $p^2=9$이고 $p>0$이므로 $p=3$이다.\n$q=p^2=9$이므로 $p+q=3+9=12$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "접선 조건과 제한 구간 최댓값을 결합한 이차함수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "완전제곱식과 구간 대칭성으로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "$x$축 접선 조건으로 이차함수를 완전제곱식으로 고정하고 제한 구간에서의 최댓값으로 미지수를 결정하는 문항이다.",
    "primaryMethod": "$D/4=p^2-q=0$에서 $f(x)=(x-p)^2$임을 얻고 $[-p, p]$의 최댓값 $f(-p)=4p^2=36$을 푼다.",
    "decisiveStep": "$p=3$, $q=9$를 구해 $p+q=12$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "최대·최소",
      "l4": "구간 최대·최소"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_EXTREMA",
      "templateKey": "TPL_H1_QUADRATIC_EXTREMA_VERTEX_INTERVAL",
      "why": "$D/4=p^2-q=0$에서 $f(x)=(x-p)^2$임을 얻고 $[-p, p]$의 최댓값 $f(-p)=4p^2=36$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q19",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $f(x)=x^2-2px+q$의 그래프가"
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
            "term": "판별식",
            "src": "solution",
            "quote": "판별식 $\\dfrac{D}{4}=p^2-q=0 \\implies q=p^2$이다.",
            "evidenceType": "NAMED"
          }
        ],
        "condition": [
          {
            "term": "최댓값",
            "src": "stem",
            "quote": "$f(x)$의 최댓값이 $36$일 때,"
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
    "id": 20,
    "problemTypeKey": "PT_H1_POLY_IDENTITY_COEFFICIENT",
    "templateKey": "TPL_H1_IDENTITY_COEFFICIENT_COMPARE",
    "sourceQid": "20",
    "sourceQuestionNo": "20",
    "displayNo": "20",
    "sourceOrdinal": 20,
    "points": 4.8,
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
    "content": "$2$보다 큰 자연수 $k$에 대하여 다항식 $P(x)=x^4-(n-1)x^3+(2n-4)x^2-(n-1)x+1$이 $x^2-kx+1$을 인수로 가질 때의 자연수 $n$을 $f(k)$라 하자. 이때 $f(6)+f(4)$의 값은? [4.8점]",
    "choices": [
      "$14$",
      "$16$",
      "$18$",
      "$20$",
      "$22$"
    ],
    "answer": "②",
    "solution": "상수항이 $1$이고 최고차항 계수가 $1$인 사차식 $P(x)$가 $x^2-kx+1$을 인수로 가지므로 다른 인수를 $x^2+ax+1$이라 하자.\n$(x^2-kx+1)(x^2+ax+1)=x^4+(a-k)x^3+(2-ak)x^2+(a-k)x+1$이다.\n계수를 비교하면 $a-k=-(n-1) \\implies a=k-n+1$이고,\n$2-ak=2n-4$에 대입하면 $2-k(k-n+1)=2n-4$이다.\n정리하면 $n(k-2)=k^2+k-6=(k-2)(k+3)$이다.\n$k>2$이므로 $n=f(k)=k+3$이다.\n따라서 $f(6)+f(4)=(6+3)+(4+3)=9+7=16$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "사차 상반다항식의 인수 조건을 계수비교로 푸는 순수 대수 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 전개와 인수분해로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "상반 사차다항식이 특정 이차식을 인수로 가질 조건으로부터 $n$과 $k$의 관계식을 도출하는 문항이다.",
    "primaryMethod": "나머지 인수를 $x^2+ax+1$로 두고 전개해 $n(k-2)=(k-2)(k+3)$을 유도한다.",
    "decisiveStep": "$k>2$이므로 $f(k)=k+3$을 얻어 $f(6)+f(4)=9+7=16$을 계산한다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "항등식과 나머지정리",
      "l3": "인수정리",
      "l4": "미정계수 결정"
    },
    "ptTplCandidate": {
      "problemTypeKey": null,
      "templateKey": null,
      "why": "나머지 인수를 $x^2+ax+1$로 두고 전개해 $n(k-2)=(k-2)(k+3)$을 유도한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q20",
      "format": "객관식",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "다항식 $P(x)=x^4-(n-1)x^3+(2n-4)x^2-(n-1)x+1$이"
          }
        ],
        "goal": [
          {
            "term": "합",
            "src": "stem",
            "quote": "$f(6)+f(4)$의 값은?"
          }
        ],
        "method": [
          {
            "term": "계수비교",
            "src": "solution",
            "quote": "계수를 비교하면 $a-k=-(n-1)",
            "evidenceType": "IMPLIED",
            "justification": "사차식을 두 이차식의 곱으로 전개해 계수를 비교함"
          }
        ],
        "condition": [
          {
            "term": "인수",
            "src": "stem",
            "quote": "$x^2-kx+1$을 인수로 가질 때의"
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
    "points": 10,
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
    "category": "이차방정식과 이차함수 > 직선과 포물선",
    "tags": [
      "이차방정식과 이차함수",
      "직선과 포물선",
      "교점 개수"
    ],
    "content": "직선 $y=2kx-1$은 이차함수 $y=-x^2+(2k+2)x-k+3$의 그래프와 서로 다른 두 점에서 만나고, 이차함수 $y=x^2+6kx+2k^2+3k+1$의 그래프와는 만나지 않는다.\n(1) 이를 만족시키는 실수 $k$의 값의 범위를 구하고, 그 과정을 서술하시오. [4점]\n(2) (1)에서 구한 범위의 정수 $k$ 중 최댓값에 대하여, $1\\le x\\le 4$에서 함수 $y=-(x^2-4x)^2+2k(x^2-4x)+5$의 최댓값과 최솟값의 합을 구하고, 그 과정을 서술하시오. [6점]",
    "choices": [],
    "answer": "(1) $-\\dfrac{1}{2}<k<2$ (2) $-14$",
    "solution": "(1) $-x^2+(2k+2)x-k+3=2kx-1$에서 $x^2-2x+k-4=0$이 서로 다른 두 실근을 가지므로\n$\\dfrac{D_1}{4}=1-(k-4)=5-k>0 \\implies k<5$이다.\n$x^2+6kx+2k^2+3k+1=2kx-1$에서 $x^2+4kx+2k^2+3k+2=0$이 실근을 갖지 않으므로\n$\\dfrac{D_2}{4}=4k^2-(2k^2+3k+2)=2k^2-3k-2<0 \\implies (2k+1)(k-2)<0 \\implies -\\dfrac{1}{2}<k<2$이다.\n두 범위의 공통 부분은 $-\\dfrac{1}{2}<k<2$이다.\n(2) $-\\dfrac{1}{2}<k<2$인 정수 $k$는 $0$, $1$이므로 최댓값은 $k=1$이다.\n$t=x^2-4x=(x-2)^2-4$라 하면 $1\\le x\\le 4$에서 $x=2$일 때 최솟값 $-4$, $x=4$일 때 최댓값 $0$이므로 $-4\\le t\\le 0$이다.\n$y=-t^2+2t+5=-(t-1)^2+6$ ($-4\\le t\\le 0$)이므로\n$t=0$일 때 최댓값 $5$, $t=-4$일 때 최솟값 $-16-8+5=-19$이다.\n따라서 최댓값과 최솟값의 합은 $5+(-19)=-14$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "직선과 포물선의 위치관계 및 치환을 통한 사차함수 최대·최소 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "판별식 연립과 치환 범위 분석으로 완결된다."
    },
    "difficultyBucket": 3,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "직선과 두 포물선의 위치 관계로 $k$의 범위를 구하고, 정수 $k$일 때 치환을 통해 사차함수의 최대·최소를 구하는 문항이다.",
    "primaryMethod": "(1) 두 판별식 부등식의 공통 범위를 구하고 (2) $k=1$일 때 $t=x^2-4x$의 범위에서 최댓값과 최솟값을 구한다.",
    "decisiveStep": "(1) $-\\dfrac{1}{2}<k<2$에서 정수 최댓값 $k=1$을 택해 (2) $-4\\le t\\le 0$에서 $5+(-19)=-14$를 얻는다.",
    "rpm": {
      "majorUnit": "방정식과 부등식",
      "midUnit": "이차방정식과 이차함수",
      "l3": "직선과 포물선",
      "l4": "교점 개수"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_QUADRATIC_GRAPH_INTERSECTION",
      "templateKey": "TPL_H1_QUADRATIC_INTERSECTION_TANGENCY",
      "why": "(1) 두 판별식 부등식의 공통 범위를 구하고 (2) $k=1$일 때 $t=x^2-4x$의 범위에서 최댓값과 최솟값을 구한다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q21",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "이차함수",
            "src": "stem",
            "quote": "이차함수 $y=-x^2+(2k+2)x-k+3$의 그래프와"
          }
        ],
        "goal": [
          {
            "term": "범위",
            "src": "stem",
            "quote": "실수 $k$의 값의 범위를 구하고,"
          }
        ],
        "method": [
          {
            "term": "판별식",
            "src": "solution",
            "quote": "$\\dfrac{D_1}{4}=1-(k-4)=5-k>0",
            "evidenceType": "IMPLIED",
            "justification": "서로 다른 두 점 및 만나지 않음 조건을 판별식 부등식으로 세움"
          }
        ],
        "condition": [
          {
            "term": "치환",
            "src": "solution",
            "quote": "$t=x^2-4x=(x-2)^2-4$라 하면",
            "evidenceType": "IMPLIED",
            "justification": "공통 부분 x^2-4x를 t로 치환해 이차함수의 최대·최소를 구함"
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
    "points": 10,
    "questionType": "서술형",
    "layoutTag": "stack",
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
    "content": "최고차항의 계수가 $1$인 다항식 $f(x)$가 다음 조건을 만족시킨다.\n(가) $f(x)$를 다항식 $g(x)$로 나누었을 때의 몫은 $g(x)-x^2$이고, 나머지는 $g(x)-x^2+2x$이다.\n(나) $f(x)$를 $x-1$로 나누었을 때의 나머지는 $1$이다.\n$f(4)$의 값을 구하고, 그 과정을 서술하시오. [10점]",
    "choices": [],
    "answer": "$46$",
    "solution": "나머지 $R(x)=g(x)-x^2+2x$의 차수는 나누는 식 $g(x)$의 차수보다 작아야 한다.\n만약 $g(x)$가 삼차 이상이거나 일차 이하이면 $g(x)-x^2+2x$의 차수가 $g(x)$의 차수 이상이 되어 모순이다.\n따라서 $g(x)$는 $x^2$의 계수가 $1$인 이차다항식이므로 $g(x)=x^2+ax+b$ ($a$, $b$는 상수)라 둘 수 있다.\n그러면 몫은 $Q(x)=g(x)-x^2=ax+b$, 나머지는 $R(x)=(a+2)x+b$이다.\n$f(x)=g(x)Q(x)+R(x)=(x^2+ax+b)(ax+b)+(a+2)x+b$에서 $a=0$이라면 $f(1)=b^2+2b+2=1$이므로 $b=-1$이다. 이때 $f(x)$의 최고차항 계수는 $-1$이어서 모순이다. 따라서 $a\\ne0$이고 $f(x)$의 최고차항 계수는 $a$이므로 $a=1$이다.\n조건 (나)에서 $f(1)=1$이므로\n$(1+1+b)(1+b)+3+b=1 \\implies (b+2)(b+1)+b+2=0 \\implies b^2+4b+4=(b+2)^2=0$에서 $b=-2$이다.\n따라서 $f(x)=(x^2+x-2)(x-2)+3x-2$이므로 $f(4)=(16+4-2)(4-2)+12-2=36+10=46$이다.",
    "questionPlan": {
      "status": "EXEMPT",
      "reason": "다항식 나눗셈의 차수 조건과 나머지정리를 결합한 서술형 문항이다."
    },
    "solutionPlan": {
      "status": "EXEMPT",
      "reason": "차수 추론과 이차방정식 중근 풀이로 완결된다."
    },
    "difficultyBucket": 4,
    "difficultyConfidence": "high",
    "difficultyBoundaryFlag": "NONE",
    "difficultyReason": "다항식 나눗셈의 차수 조건으로 $g(x)$의 차수와 최고차항을 결정하고, 나머지정리로 중근 방정식을 풀어 다항식을 확정하는 서술형 문항이다.",
    "primaryMethod": "나머지의 차수가 $g(x)$보다 작아야 하므로 $g(x)=x^2+ax+b$로 두고 $f(1)=1$을 푼다.",
    "decisiveStep": "$a=1$을 구한 뒤 $b^2+4b+4=(b+2)^2=0$에서 $b=-2$를 유일하게 결정해 $f(4)=46$을 얻는다.",
    "rpm": {
      "majorUnit": "다항식",
      "midUnit": "다항식의 연산",
      "l3": "다항식의 나눗셈",
      "l4": "몫과 나머지"
    },
    "ptTplCandidate": {
      "problemTypeKey": "PT_H1_POLY_DIVISION",
      "templateKey": "TPL_H1_POLY_DIVISION_EXECUTION",
      "why": "나머지의 차수가 $g(x)$보다 작아야 하므로 $g(x)=x^2+ax+b$로 두고 $f(1)=1$을 푼다."
    },
    "crossConceptKeys": [],
    "conditionKeys": [],
    "integrationPattern": "NONE",
    "item4slot": {
      "questionUid": "21_금당고_1학기_중간_고1_유사2_Q22",
      "format": "서술형",
      "slots": {
        "given": [
          {
            "term": "다항식",
            "src": "stem",
            "quote": "최고차항의 계수가 $1$인 다항식 $f(x)$가"
          }
        ],
        "goal": [
          {
            "term": "함숫값",
            "src": "stem",
            "quote": "$f(4)$의 값을 구하고,"
          }
        ],
        "method": [
          {
            "term": "나머지정리",
            "src": "solution",
            "quote": "조건 (나)에서 $f(1)=1$이므로",
            "evidenceType": "IMPLIED",
            "justification": "x-1로 나눈 나머지가 f(1)임을 적용함"
          }
        ],
        "condition": [
          {
            "term": "나머지",
            "src": "stem",
            "quote": "나머지는 $g(x)-x^2+2x$이다."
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
  }
];
